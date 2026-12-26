#!/usr/bin/env python3
"""motion.py — read probe.json and print the five checks from SKILL.md section 7.

  python motion.py out/probe.json
  python motion.py out/probe.json --json

The five checks, and what each one can and cannot see:

  1. Same t twice          two separate browser launches drew the same pixels.
                           Catches Date.now, Math.random, load-order state, physics that
                           depends on the order frames were drawn.
  2. Speed jumps           per-frame speed of every probe point. A jump is only allowed
                           within a frame or two of a time in studio.hits.
  3. Contact slide         how far a probe point travels while it is supposed to be
                           planted (studio.contacts). Pass is under 1% of the hero's size.
  4. Loop seam             SSIM of seek(0) against seek(duration), plus speed continuity
                           across the seam. Only meaningful for a loop.
  5. First and last frame  frame 0 is not black and has the hero on it; the last frame
                           holds for 1 to 2.5 s after the picture stops moving.

Read references/motion.md for what the numbers mean and how to fix each failure.
"""

import argparse
import json
import math
import sys
from pathlib import Path

PASS, FAIL, UNKNOWN = "PASS", "FAIL", "UNKNOWN"


# ---------------------------------------------------------------- helpers

def vec(p):
    if isinstance(p, (list, tuple)) and len(p) == 3 and all(isinstance(c, (int, float)) for c in p):
        return [float(c) for c in p]
    return None


def probe_series(frames):
    """{key: [(t, [x,y,z]), ...]} for every key whose values are 3-vectors."""
    series = {}
    for f in frames:
        for k, v in (f.get("probe") or {}).items():
            p = vec(v)
            if p is None:
                continue
            series.setdefault(k, []).append((f["t"], p))
    return series


def speeds(series, fps):
    """per-frame speed in units/second, centred on the interval."""
    out = {}
    for k, pts in series.items():
        v = []
        for i in range(len(pts) - 1):
            (t0, a), (t1, b) = pts[i], pts[i + 1]
            d = math.dist(a, b)
            dt = (t1 - t0) or (1.0 / fps)
            v.append((t0 + dt / 2, d / dt))
        out[k] = v
    return out


def median(xs):
    xs = sorted(xs)
    if not xs:
        return 0.0
    m = len(xs) // 2
    return xs[m] if len(xs) % 2 else 0.5 * (xs[m - 1] + xs[m])


def hero_size(series, meta):
    if meta.get("hero_size"):
        return float(meta["hero_size"])
    # fall back to the biggest spread of any probe key over the film
    best = 0.0
    for pts in series.values():
        for axis in range(3):
            vals = [p[axis] for _, p in pts]
            best = max(best, max(vals) - min(vals))
    return best or 1.0


def near_hit(t, hits, fps, slack=1.5):
    return any(abs(t - h) <= slack / fps for h in hits)


# ---------------------------------------------------------------- the five checks

def check_repeat(p):
    r = p.get("repeat")
    if not r:
        return UNKNOWN, "no --repeat run: determinism not tested"
    if r.get("identical"):
        return PASS, f"t={r['t']} drew identical pixels in two launches"
    return FAIL, (f"t={r['t']} differs between launches (SSIM {r.get('ssim')}). "
                  "Something in the scene depends on more than t.")


def check_speed_jumps(p, series, fps):
    sp = speeds(series, fps)
    hits = p["meta"].get("hits") or []
    if not sp:
        return UNKNOWN, "no probe points: nothing to measure"
    per_key = {}
    all_a = []
    for k, v in sp.items():
        a = [(v[i][0], abs(v[i][1] - v[i - 1][1]) * fps) for i in range(1, len(v))]
        per_key[k] = a
        all_a += [x[1] for x in a]
    if not all_a:
        return UNKNOWN, "not enough frames"
    # a jump is one frame that breaks from its neighbours, not steady acceleration:
    # free fall changes speed every frame and is not a jump. Compare each frame with the
    # median of the ten frames around it.
    # the floor is relative to how fast things move, not to the sharpest acceleration in
    # the film: a film where everything is smooth has no sharp acceleration at all, and a
    # threshold scaled to that would flag floating-point noise as a jump.
    vmax = max((v for key in sp for _, v in sp[key]), default=0.0)
    floor = 0.05 * vmax
    offenders = []
    worst_ratio = 0.0
    for k, a in per_key.items():
        vals = [x[1] for x in a]
        for i, (t, dv) in enumerate(a):
            lo, hi = max(0, i - 5), min(len(vals), i + 6)
            local = median(vals[lo:hi]) or 1e-9
            ratio = dv / local
            if dv > 8 * local and dv > floor:
                worst_ratio = max(worst_ratio, ratio)
                if not near_hit(t, hits, fps):
                    offenders.append((round(t, 3), k, round(dv, 3)))
    if offenders:
        offenders.sort()
        worst = offenders[:6]
        return FAIL, (f"{len(offenders)} speed jump(s) away from any hit "
                      f"(worst {worst_ratio:.1f}x its neighbours): "
                      + ", ".join(f"{t}s {k} {dv}" for t, k, dv in worst))
    return PASS, (f"no single-frame jump outside {len(hits)} declared hit(s) "
                  f"(sharpest was {worst_ratio:.1f}x its neighbours)")


def check_contact(p, series, fps):
    contacts = (p["meta"].get("contacts") or {})
    if not contacts:
        return UNKNOWN, "no studio.contacts: nothing is declared as planted"
    hs = hero_size(series, p["meta"])
    lines, bad = [], 0
    for key, windows in contacts.items():
        pts = series.get(key)
        if not pts:
            lines.append(f"{key}: no such probe key")
            bad += 1
            continue
        for w in windows:
            a, b = float(w[0]), float(w[1])
            inside = [(t, q) for t, q in pts if a <= t <= b]
            # sliding is horizontal. A planted thing may still settle or squash vertically.
            slide = sum(math.dist((inside[i][1][0], inside[i][1][2]), (inside[i + 1][1][0], inside[i + 1][1][2]))
                        for i in range(len(inside) - 1))
            vert = sum(abs(inside[i + 1][1][1] - inside[i][1][1]) for i in range(len(inside) - 1))
            pct = 100.0 * slide / hs if hs else 0.0
            ok = pct < 1.0
            bad += 0 if ok else 1
            lines.append(f"{key} {a:g}-{b:g}s slid {slide:.4f} m = {pct:.2f}% of hero {hs:.3g} m "
                         f"(vertical settle {vert:.4f} m, not counted)")
    return (PASS if bad == 0 else FAIL), "; ".join(lines)


def check_loop(p, series, fps):
    loop = p.get("loop")
    if not loop:
        return UNKNOWN, "no --loop run (fine if the film does not loop)"
    s = loop.get("ssim")
    ok = s is not None and s >= 0.999
    # speed continuity across the seam
    seam = "speed continuity not measurable"
    sp = speeds(series, fps)
    if sp:
        k = max(sp, key=lambda kk: len(sp[kk]))
        v = sp[k]
        if len(v) >= 4:
            before, after = v[-1][1], v[0][1]
            scale = max(before, after, 1e-6)
            jump = abs(after - before) / scale
            seam = f"speed at seam {before:.3f} -> {after:.3f} ({jump*100:.1f}% change)"
            ok = ok and jump < 0.05
    return (PASS if ok else FAIL), f"SSIM {s} (need >= 0.999); {seam}"


def check_frames(p, series, fps):
    meta = p["meta"]
    duration = float(meta["duration"])
    first = p.get("first_frame") or {}
    last = p.get("last_frame") or {}
    notes, ok = [], True

    lf = first.get("luma")
    if lf is None:
        notes.append("first frame luma unknown (no Pillow)")
    elif lf < 0.01:
        ok = False
        notes.append(f"first frame is black (luma {lf})")
    else:
        notes.append(f"first frame luma {lf}")
    if series and not any(len(v) for v in series.values()):
        ok = False
        notes.append("no probe points on frame 0: is the hero in shot?")
    if meta.get("fade_in"):
        ok = False
        notes.append("scene declares a fade in: frame 0 should be a poster, not a fade")

    # how long the last frame holds: time since anything last moved
    eps = 1e-4 * hero_size(series, meta)
    last_move = 0.0
    for pts in series.values():
        for i in range(1, len(pts)):
            if math.dist(pts[i][1], pts[i - 1][1]) > eps:
                last_move = max(last_move, pts[i][0])
    hold = duration - last_move
    want = 1.0 if meta.get("hold_required", True) else 0.0
    if hold + 1e-9 < want:
        ok = False
        notes.append(f"last frame holds {hold:.2f}s, want >= {want:.1f}s")
    elif hold > 2.5:
        notes.append(f"last frame holds {hold:.2f}s, longer than 2.5s: is there anything to read?")
    else:
        notes.append(f"last frame holds {hold:.2f}s")
    if last.get("luma") is not None:
        notes.append(f"last frame luma {last['luma']}")
    return (PASS if ok else FAIL), "; ".join(notes)


# ---------------------------------------------------------------- main

def main():
    ap = argparse.ArgumentParser(description="the five motion checks from SKILL.md section 7")
    ap.add_argument("probe", help="probe.json written by shoot.py")
    ap.add_argument("--json", action="store_true", help="machine-readable result")
    ap.add_argument("--fps", type=float, help="override the fps recorded in the probe")
    args = ap.parse_args()

    p = json.loads(Path(args.probe).read_text())
    meta = p.get("meta") or {}
    fps = args.fps or float(meta.get("fps") or 60)
    series = probe_series(p.get("frames") or [])

    checks = [
        ("1 same t twice", check_repeat(p)),
        ("2 speed jumps", check_speed_jumps(p, series, fps)),
        ("3 contact slide", check_contact(p, series, fps)),
        ("4 loop seam", check_loop(p, series, fps)),
        ("5 first/last frame", check_frames(p, series, fps)),
    ]

    if args.json:
        print(json.dumps({n: {"result": r, "detail": d} for n, (r, d) in checks}, indent=2))
    else:
        print(f"{meta.get('page', '?')}  {meta.get('width')}x{meta.get('height')}  "
              f"{fps:g} fps  {meta.get('duration')}s  "
              f"{'software' if meta.get('software') else 'gpu'}")
        print()
        for name, (r, d) in checks:
            print(f"{name:22} {r:8} {d}")
        print()
        fails = sum(1 for _, (r, _) in checks if r == FAIL)
        unknown = sum(1 for _, (r, _) in checks if r == UNKNOWN)
        print(f"{len(checks) - fails - unknown} pass, {fails} fail, {unknown} not measured")

    return 1 if any(r == FAIL for _, (r, _) in checks) else 0


if __name__ == "__main__":
    sys.exit(main())
