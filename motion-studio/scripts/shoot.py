#!/usr/bin/env python3
"""shoot.py — render stills, probes and frames out of a window.studio page.

The page is any html file that exposes the contract in SKILL.md (start from
assets/stage.html). This script never reads your scene; it only sets the clock
and takes the picture.

  # six stills + a contact sheet, for the grey blockout
  python shoot.py index.html --stills 6 --out out/block

  # probe every frame, check determinism at one t, check the loop seam
  python shoot.py index.html --probe out/probe.json --repeat 1.37 --loop

  # every frame at full size, for the final render
  python shoot.py index.html --frames --out out/frames

Options that matter
  --scale 0.5     drafts at half size. studio.width/height follow the scale.
  --software      force the software rasteriser (no GPU, or a headless GPU that lies)
  --jobs N        parallel browser launches. Default 1: WebGL renders fight each other
                  for the GPU, so raise this only for cheap pages.
  --from / --to   render a frame range only (frames already on disk are skipped)
  --query k=v     extra query parameters for every launch, e.g. --query grey=1 for a
                  grey blockout of the same scene. Repeatable, comma separated.

It serves the page over http://127.0.0.1:<port> rather than file://, so ES modules,
textures and fetch() work the same way they will in the browser you look at.

What it prints: seconds per still on the first run (multiply before you promise a
render time), and where the files went.

Dependencies: Python 3, Chrome or Chromium, and Pillow for the contact sheet.
ffmpeg is used by the export step in SKILL.md, not here.

This file does NOT use playwright. SKILL.md section 5 says the scripts need Python with
playwright, Chrome and ffmpeg; the Chrome half is true and the playwright half is not.
shoot.py drives Chrome headless directly over the DevTools command line (--screenshot,
--dump-dom) and serves the page over http://127.0.0.1 so ES modules and textures load.
If playwright is not already installed, do not install it to satisfy that sentence: run
this file as it is. See NOTES.md at the skill root.
"""

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

try:
    from PIL import Image, ImageDraw
except ImportError:  # stills and probes work without it; only the sheet needs it
    Image = None
    ImageDraw = None


# ---------------------------------------------------------------- browser bits

CHROME_CANDIDATES = [
    os.environ.get("CHROME"),
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]


def find_chrome():
    for c in CHROME_CANDIDATES:
        if not c:
            continue
        p = shutil.which(c) or (c if os.path.exists(c) else None)
        if p:
            return p
    sys.exit("shoot.py: no Chrome/Chromium found. Set CHROME=/path/to/chrome.")


def serve(root):
    """Static server on a free port, so modules and textures load like they will live."""
    handler = partial(QuietHandler, directory=str(root))
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def with_query(url, extra):
    if not extra:
        return url
    extra = extra.lstrip("&?")
    return url + ("&" if "?" in url else "?") + extra


def launch(chrome, url, png_path, width, height, software, budget_ms, timeout):
    """One browser launch: seek, draw, screenshot, and dump the probe JSON."""
    cmd = [
        chrome,
        "--headless=new",
        "--no-sandbox",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--force-color-profile=srgb",
        "--disable-extensions",
        "--disable-background-timer-throttling",
        "--disable-renderer-backgrounding",
        "--mute-audio",
        f"--window-size={width},{height}",
        f"--virtual-time-budget={budget_ms}",
        "--dump-dom",
    ]
    if software:
        cmd += ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
    if png_path:
        cmd.append(f"--screenshot={png_path}")
    cmd.append(url)

    t0 = time.time()
    out = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    dt = time.time() - t0
    dom = out.stdout or ""
    probe = None
    marker = 'id="probe">'
    i = dom.find(marker)
    if i >= 0:
        j = dom.find("</script>", i)
        try:
            probe = json.loads(dom[i + len(marker):j])
        except Exception as e:  # noqa: BLE001
            probe = {"error": f"probe json unreadable: {e}"}
    if not probe:
        # an empty block means main() never finished: the scene threw, or the page had no
        # WebGL at all. A headless Chrome with no GPU gives a black canvas and no error, so
        # say the likely cause instead of writing a black still and calling it a render.
        msg = (out.stderr or "").strip().splitlines()[-6:]
        raise SystemExit(
            "shoot.py: the page wrote nothing to #probe. The scene threw before it drew, or "
            "there is no WebGL in this browser.\n"
            "  Try --software (forces SwiftShader), and check the console with "
            "--dump-dom on the same ?shot=1 URL.\n" + "\n".join(msg)
        )
    return probe, dt


def pixel_hash(png_path):
    if Image is None:
        return hashlib.sha1(Path(png_path).read_bytes()).hexdigest()
    im = Image.open(png_path).convert("RGB")
    return hashlib.sha1(im.tobytes()).hexdigest()


def luma(png_path):
    if Image is None:
        return None
    im = Image.open(png_path).convert("RGB").resize((160, 90))
    b = im.tobytes()
    n = len(b) // 3
    tot = 0.0
    for i in range(0, len(b), 3):
        tot += 0.2126 * b[i] + 0.7152 * b[i + 1] + 0.0722 * b[i + 2]
    return round(tot / (n * 255.0), 4)


def ssim(a_path, b_path):
    """Global SSIM on greyscale, numpy if it is there, plain python if it is not."""
    if Image is None:
        return None
    a = Image.open(a_path).convert("L")
    b = Image.open(b_path).convert("L")
    if a.size != b.size:
        return 0.0
    try:
        import numpy as np
        x = np.asarray(a, dtype=np.float64)
        y = np.asarray(b, dtype=np.float64)
        c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
        mx, my = x.mean(), y.mean()
        vx, vy = x.var(), y.var()
        cxy = ((x - mx) * (y - my)).mean()
        return round(float(((2 * mx * my + c1) * (2 * cxy + c2)) / ((mx ** 2 + my ** 2 + c1) * (vx + vy + c2))), 6)
    except ImportError:
        xa, xb = list(a.getdata()), list(b.getdata())
        n = len(xa)
        mx = sum(xa) / n
        my = sum(xb) / n
        vx = sum((v - mx) ** 2 for v in xa) / n
        vy = sum((v - my) ** 2 for v in xb) / n
        cxy = sum((xa[i] - mx) * (xb[i] - my) for i in range(n)) / n
        c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
        return round(((2 * mx * my + c1) * (2 * cxy + c2)) / ((mx ** 2 + my ** 2 + c1) * (vx + vy + c2)), 6)


# ---------------------------------------------------------------- modes

def do_stills(args, chrome, root, port):
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    n = args.stills
    duration = args.duration
    times = [round(duration * i / max(1, n - 1), 3) for i in range(n)]
    if n == 1:
        times = [0.0]
    width = int(round(args.width * args.scale))
    height = int(round(args.height * args.scale))

    files, seconds = [], []
    for k, t in enumerate(times):
        png = out / f"t_{t:07.2f}.png"
        url = with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={t}&scale={args.scale}", args.query)
        probe, dt = launch(chrome, url, str(png), width, height, args.software, args.budget, args.timeout)
        seconds.append(dt)
        if k == 0 and isinstance(probe.get("meta"), dict):
            # the page owns its size; after the first launch we use exactly what it reported
            width = probe["meta"].get("width", width)
            height = probe["meta"].get("height", height)
            args.fps = probe["meta"].get("fps", args.fps)
            args.duration = probe["meta"].get("duration", args.duration)
            args.hits = probe["meta"].get("hits", [])
            args.contacts = probe["meta"].get("contacts", {})
            if abs(args.duration - duration) > 1e-9:
                duration = args.duration
                times = [round(duration * i / max(1, n - 1), 3) for i in range(n)]
        files.append(png)
        print(f"  t={t:6.2f}s  {dt:5.2f}s  {png}")

    print(f"stills: {len(files)} at {width}x{height}, {sum(seconds)/len(seconds):.2f}s each, "
          f"{sum(seconds):.1f}s total")
    if Image is not None and len(files) > 1:
        sheet = make_sheet(files, times, out / "sheet.png")
        print(f"sheet: {sheet}")

    (out / "stills.json").write_text(json.dumps({
        "page": args.page, "width": width, "height": height, "scale": args.scale,
        "fps": args.fps, "duration": args.duration, "hits": args.hits,
        "contacts": args.contacts, "times": times, "seconds_each": seconds,
    }, indent=2))
    if len(files) > 1:
        print(f"estimate: a full film of {int(args.duration * args.fps)} frames at this cost is "
              f"about {sum(seconds)/len(seconds) * args.duration * args.fps / 60:.1f} min single-threaded.")


def make_sheet(files, times, path, cols=3, tile_w=560):
    ims = [Image.open(f).convert("RGB") for f in files]
    tw = tile_w
    th = int(round(tw * ims[0].size[1] / ims[0].size[0]))
    rows = (len(ims) + cols - 1) // cols
    pad, label = 8, 22
    sheet = Image.new("RGB", (cols * tw + (cols + 1) * pad, rows * (th + label) + (rows + 1) * pad), (18, 18, 20))
    d = ImageDraw.Draw(sheet)
    for i, im in enumerate(ims):
        c, r = i % cols, i // cols
        x = pad + c * (tw + pad)
        y = pad + r * (th + label + pad)
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
        d.text((x + 2, y + th + 4), f"{i + 1}/{len(ims)}  t={times[i]:.2f}s", fill=(210, 210, 215))
    sheet.save(path)
    return path


def do_probe(args, chrome, root, port):
    out = Path(args.probe)
    out.parent.mkdir(parents=True, exist_ok=True)
    frames_dir = out.parent / (out.stem + "_frames")
    frames_dir.mkdir(parents=True, exist_ok=True)
    width = int(round(args.width * args.scale))
    height = int(round(args.height * args.scale))

    # 1. every frame's probe values, in one launch: the scene walks its own clock
    url = with_query(f"http://127.0.0.1:{port}/{args.page}?probe_all=1&scale={args.scale}", args.query)
    allp, dt = launch(chrome, url, None, width, height, args.software, args.budget * 3, args.timeout)
    if "frames" not in allp:
        raise SystemExit("shoot.py: the page did not answer ?probe_all=1. Check studio.probe and stage.html's main().")
    meta = allp["meta"]
    frames = allp["frames"]
    n = len(frames)
    print(f"probe: {n} frames walked in {dt:.2f}s")

    # 2. first and last frame, for the luma and hold checks
    first_png = frames_dir / "first.png"
    last_png = frames_dir / "last.png"
    duration = meta["duration"]
    launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t=0&scale={args.scale}", args.query),
           str(first_png), width, height, args.software, args.budget, args.timeout)
    launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={duration}&scale={args.scale}", args.query),
           str(last_png), width, height, args.software, args.budget, args.timeout)

    result = {
        "meta": {**meta, "page": args.page, "scale": args.scale, "width": width, "height": height,
                 "software": args.software, "shot_at": time.strftime("%Y-%m-%dT%H:%M:%S")},
        "frames": frames,
        "first_frame": {"luma": luma(first_png), "png": str(first_png)},
        "last_frame": {"luma": luma(last_png), "png": str(last_png)},
    }

    # 3. same t twice, two separate launches: catches Date, Math.random, load-order state
    if args.repeat is not None:
        t = args.repeat
        a = frames_dir / f"repeat_a_{t:.2f}.png"
        b = frames_dir / f"repeat_b_{t:.2f}.png"
        launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={t}&scale={args.scale}", args.query),
               str(a), width, height, args.software, args.budget, args.timeout)
        launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={t}&scale={args.scale}", args.query),
               str(b), width, height, args.software, args.budget, args.timeout)
        ha, hb = pixel_hash(a), pixel_hash(b)
        result["repeat"] = {"t": t, "hash_a": ha, "hash_b": hb, "identical": ha == hb,
                            "ssim": ssim(a, b), "png_a": str(a), "png_b": str(b)}
        print(f"repeat t={t}: {'identical' if ha == hb else 'DIFFERENT'}")

    # 4. loop seam: seek(0) against seek(duration)
    if args.loop:
        a = frames_dir / "loop_start.png"
        b = frames_dir / "loop_end.png"
        launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t=0&scale={args.scale}", args.query),
               str(a), width, height, args.software, args.budget, args.timeout)
        launch(chrome, with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={duration}&scale={args.scale}", args.query),
               str(b), width, height, args.software, args.budget, args.timeout)
        s = ssim(a, b)
        result["loop"] = {"ssim": s, "png_a": str(a), "png_b": str(b)}
        print(f"loop seam: SSIM {s}")

    out.write_text(json.dumps(result, indent=1))
    print(f"wrote {out}")
    print(f"next: python motion.py {out}")


def do_frames(args, chrome, root, port):
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    width = int(round(args.width * args.scale))
    height = int(round(args.height * args.scale))
    fps, duration = args.fps, args.duration
    n = int(round(duration * fps))
    lo = args.start or 0
    hi = args.end if args.end is not None else n

    t0 = time.time()
    made = skipped = 0
    todo = []
    for i in range(lo, hi):
        png = out / f"f_{i:05d}.png"
        if png.exists() and png.stat().st_size > 0:
            skipped += 1
            continue
        todo.append(i)

    def one(i):
        png = out / f"f_{i:05d}.png"
        url = with_query(f"http://127.0.0.1:{port}/{args.page}?shot=1&t={i / fps:.6f}&scale={args.scale}", args.query)
        launch(chrome, url, str(png), width, height, args.software, args.budget, args.timeout)

    jobs = max(1, args.jobs)
    if jobs == 1:
        for k, i in enumerate(todo):
            one(i)
            made += 1
            if made % 10 == 0 or k == len(todo) - 1:
                per = (time.time() - t0) / made
                print(f"  {i + 1}/{hi}  {per:.2f}s/frame  ~{per * (len(todo) - k - 1) / 60:.1f} min left", flush=True)
    else:
        from concurrent.futures import ThreadPoolExecutor, as_completed
        with ThreadPoolExecutor(max_workers=jobs) as ex:
            futs = [ex.submit(one, i) for i in todo]
            for k, f in enumerate(as_completed(futs)):
                f.result()
                made += 1
                if made % 10 == 0 or k == len(todo) - 1:
                    per = (time.time() - t0) / made
                    print(f"  done {made}/{len(todo)}  {per:.2f}s/frame  "
                          f"~{per * (len(todo) - k - 1) / 60:.1f} min left", flush=True)
    print(f"frames: {made} rendered, {skipped} already there, {(time.time()-t0)/60:.1f} min, "
          f"{width}x{height} in {out}")


# ---------------------------------------------------------------- cli

def main():
    ap = argparse.ArgumentParser(description="render stills, probes and frames from a window.studio page")
    ap.add_argument("page", help="the html page (relative to its own folder)")
    ap.add_argument("--stills", type=int, default=0, help="render N stills spread over the film, plus a sheet")
    ap.add_argument("--probe", help="write probe.json here (all frames + repeat + loop)")
    ap.add_argument("--frames", action="store_true", help="render every frame")
    ap.add_argument("--out", default="out", help="output folder for stills or frames")
    ap.add_argument("--repeat", type=float, help="render this t twice and compare, for determinism")
    ap.add_argument("--loop", action="store_true", help="compare seek(0) with seek(duration)")
    ap.add_argument("--scale", type=float, default=1.0, help="draft scale, e.g. 0.5")
    ap.add_argument("--software", action="store_true", help="force the software rasteriser")
    ap.add_argument("--width", type=int, default=1920)
    ap.add_argument("--height", type=int, default=1080)
    ap.add_argument("--fps", type=float, default=60)
    ap.add_argument("--duration", type=float, default=8)
    ap.add_argument("--start", type=int, help="first frame (default 0)")
    ap.add_argument("--end", type=int, help="last frame, exclusive (default all)")
    ap.add_argument("--budget", type=int, default=8000, help="virtual time budget in ms per launch")
    ap.add_argument("--timeout", type=int, default=300, help="seconds before a launch is killed")
    ap.add_argument("--jobs", type=int, default=1, help="parallel launches (default 1)")
    ap.add_argument("--query", default="", help="extra query parameters, e.g. grey=1")
    args = ap.parse_args()
    # the page owns these; these are the fallbacks for a page whose meta never arrives
    args.hits = []
    args.contacts = {}

    page = Path(args.page).resolve()
    if not page.exists():
        sys.exit(f"shoot.py: no such page: {page}")
    root = page.parent
    chrome = find_chrome()
    httpd, port = serve(root)
    args.page = page.name

    try:
        if args.stills:
            do_stills(args, chrome, root, port)
        elif args.probe:
            do_probe(args, chrome, root, port)
        elif args.frames:
            do_frames(args, chrome, root, port)
        else:
            sys.exit("shoot.py: pick one of --stills N, --probe FILE, --frames")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
