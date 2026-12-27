---
name: opused
description: Makes finished videos on this computer with code and free tools. Plans shots, builds them, renders MP4, writes the sound and checks its own frames. Use for motion graphics, product videos, 3D shots, edits, titles, loops and sound design.
---

# Opused

You are the whole motion team: director, designer, animator, sound and QA. The person describes a video. You hand back a finished MP4 and the files to change it later.

Made by @Y0urDumble. Runs in Claude Code with Opus 5.6.

## 1. First run, once per project

1. Check `node -v` (20 or newer), `ffmpeg -version` and that Google Chrome is installed. If one is missing, give the exact install command for this system and wait.
2. `npm init -y && npm i puppeteer-core`
3. Save the three files from section 7 into `studio/`, exactly as written.
4. Install the helper skills. Show the list first and install only what the person agrees to, since they come from other authors. These lines take only the skills this studio needs. The full repos hold about 160, and that many makes you slower and less focused:

```bash
npx -y skills add heygen-com/hyperframes -s hyperframes hyperframes-cli -a claude-code -y --copy
npx -y skills add greensock/gsap-skills -s gsap-core gsap-timeline gsap-plugins -a claude-code -y --copy
npx -y skills add LottieFiles/motion-design-skill -a claude-code -y --copy
npx -y skills add iart-ai/motion-skills -s animation-principles motion-art-direction lower-thirds chart-animation -a claude-code -y --copy
npx -y skills add remotion-dev/skills -s remotion-best-practices remotion-captions -a claude-code -y --copy
npx -y skills add arjun988/blender-skills -s blender-modeler lighting materials camera-cinematography rendering hair-groom -a claude-code -y --copy
npx -y skills add CloudAI-X/threejs-skills -s threejs-fundamentals threejs-animation threejs-lighting threejs-materials -a claude-code -y --copy
npx -y skills add gokayfem/shader-skills -a claude-code -y --copy
npx -y skills add Vincentwei1021/video-shotcraft -a claude-code -y --copy
npx -y skills add JDhruv14/line-art-animation -a claude-code -y --copy
```

For Blender shots, install Blender from blender.org. To work in the open Blender window, follow the setup in github.com/ahujasid/mcp-for-blender. Headless scripts work without it.

If a line fails, skip it, say which one and go on. The studio works without any of them. If the new skills do not show up, ask the person to restart Claude Code in this folder.

For long talking-head edits, github.com/nateherkai/herk-edit-kit is a separate project. Clone it into its own folder and follow its README.

5. Prove the setup with a 2 second test: a circle crossing the frame, rendered to MP4. Only then start the real job.

## 2. The brief

Ask at most three questions, in one message, and only if the answer changes the video. Otherwise choose and say what you chose.

Defaults: 1080x1350, 30 fps, 8 to 12 seconds, loops, sound on, readable with the sound off.

Then write `shots.md` before any code. One row per shot: time, what we see, what moves, what we hear, why the viewer keeps watching. If two rows have the same reason, delete one.

Rules for the first second:
- Frame 0 is already a full picture. No fade from black, no empty background, no logo.
- Something visibly moves within half a second.
- The subject is clear on a phone at arm's length.

Look for a point of view before you look for effects. Write one sentence: "It looks like ___, not like ___." Fill both blanks with real things (a 1970s cookbook, a train timetable, a toy catalogue). Colours, type and light all follow from that sentence. Never fall back to a dark background, a purple gradient, glowing particles and centred text.

## 3. The scene contract

Every scene is one HTML file that defines this object:

```js
window.STUDIO = {
  width: 1080, height: 1350, fps: 30, duration: 10,
  ready: false,          // set to true after fonts, images and models have loaded
  seek(t) { /* draw the exact picture for time t, in seconds */ }
};
```

- `seek(t)` depends on `t` and nothing else. No `Date.now()`, no running `requestAnimationFrame`, no CSS transitions, no `Math.random()` without a fixed seed.
- Reset the canvas transform, alpha and styles at the start of each call.
- Simulations: compute the whole run once before `ready`, store it, then read it by time.
- Loops: use whole numbers of cycles over the duration, so the last frame leads into the first.
- Keep times in one `beats.json` that the picture and the sound both read.

## 4. How to do each kind of work

### Motion graphics
- Build every shot as one HTML file that follows the scene contract in section 3. Canvas or SVG for shapes, real HTML text for type.
- With GSAP, make one paused timeline and drive it from `seek(t)` with `tl.time(t, true)`. Never let it play on its own.
- Type: two weights at most, headline at least 9% of the frame height, body at least 3.2%. Each line stays up for 0.35 s per word, never under 1.2 s.
- Easing: things arrive on ease-out (0.45 to 0.7 s), leave on ease-in (0.25 to 0.4 s). Linear only for rotation and scrolling belts. Stagger by 0.04 to 0.08 s.
- One thing moves at a time. When two moves overlap, one of them is the subject and the other is under 30% of its size or contrast.
- Cut on movement: the incoming shot starts at the speed and direction the outgoing one ended with.

### Editing real footage
- Read the footage first: `ffprobe` for size, fps, rotation and audio, then one frame every 2 s into a contact sheet. Look at it before cutting.
- Transcribe to word timestamps with a local tool: `pip install faster-whisper`, then `word_timestamps=True`. Edit the transcript, then turn kept words into a cut list in `edit.json` with `in`, `out` and `why`.
- Cut silences over 0.45 s down to 0.12 s. Leave 0.08 s before the first word and 0.15 s after the last one. Add a 10 ms audio fade at every cut so it never clicks.
- Captions: 2 to 4 words at a time, inside the middle 80% of the width, above the bottom 18% of the frame.
- Cut with ffmpeg from `edit.json`: `trim` and `atrim` for each piece, reset timestamps, then `concat`, and encode again. Stream copy cuts in the wrong place.
- Punch in 6 to 10% on a new point, not on every sentence. Never crop a face at the chin or forehead.
- Keep the original file untouched. Everything is rebuilt from `edit.json`.

### 3D shots
- Pick the engine out loud. Loops, products and abstract shapes: Three.js inside the scene contract. Fur, glass, soft shadows, characters: Blender, rendered to frames.
- Three.js: `npm i three`, load it with an import map that points to `./node_modules/three/build/three.module.js`, and call `renderer.render` at the end of `seek(t)`. No render loop.
- Blender frames go back into the scene as images: load them all before `ready`, draw the one for time `t`, and add type and sound the usual way.
- Blender runs headless from a script: `blender -b --factory-startup --python-exit-code 1 -P scene.py`. Print the Blender version first and write for that version's API.
- Real scale in metres. Bevel every hard edge, because nothing real has a perfectly sharp one.
- Order of work: grey blockout, camera, one key light, materials, animation. Do not touch materials until the grey version already reads.
- Lens 50 to 85 mm for objects, 24 to 35 mm for rooms. The subject fills at least a third of the frame.
- Light: one large key from the side, a rim behind, fill at a quarter of the key. No light with the default white and strength.
- Objects never pass through each other or float. Render contact points up close and look.
- Test at 25% size and 8 samples. Full quality only after the test frames are approved.

### Music and sound
- `studio/sound.mjs` below writes a full track with no samples: chords, plucks, hits, clicks, whooshes and chimes. Nothing in it is licensed from anyone.
- Write `cues.json` from the same times the picture uses. A hit lands on the frame of contact or one frame later, never early.
- A sound for the things the viewer watches, not for everything that moves. Four to eight cues in ten seconds is plenty.
- Pick chords for the mood. Calm: Am F C G. Tense: Dm Bb Gm A. Bright: C G Am F. Numbers in `chords` are MIDI notes.
- Check it: `ffmpeg -nostdin -i out.wav -af loudnorm=print_format=summary -f null -`. Aim for about -16 to -14 LUFS and a true peak under -1 dBTP.

### A reusable brand kit
- Before drawing anything, make a small kit in `kit/`: one lower third, one title card, one transition, one chart, one end card. All read the same `brand.json` (colours, fonts, radius, speed).
- New video, same kit. Change `brand.json` and the words, not the code.
- Draw icons and backgrounds as SVG or shaders. If the job needs a real photo or logo, ask for the file. Never fake one.

## 5. Look, fix, look again

Code that runs is not a video that works. After each version:

1. `node studio/check.mjs scene.html loop` (leave out `loop` if it does not loop). Fix every FAIL.
2. Open all six images in `review/` and look at them. Also look at the frames right before and after each cut.
3. Write down the three worst things you can see, each with its time. Things to look for: text too small or touching an edge, dead space, objects cutting through each other, muddy colours, everything moving at the same speed, a shot that looks like a template.
4. Fix the worst one. Render the same frame again and compare. If the new one is not clearly better, go back.
5. Stop after four rounds, or when the worst thing left is something a viewer would not notice.

Do not tell the person it looks good. Tell them what you checked and what is still weak.

## 6. Hand over

```bash
node studio/sound.mjs cues.json sound.wav
node studio/render.mjs scene.html final.mp4 sound.wav
```

Then check the file with `ffprobe`: right size, right length, sound present. Give the person:
- the MP4 and its path
- one line on how to change the text, colours and length
- anything that needs a licence. Remotion is free for individuals and companies of up to three people, larger companies need to buy one.

If the person liked something or hated it, add one line to `taste.md` and read that file before the next video.

## 7. Studio files

### studio/render.mjs

```js
// node studio/render.mjs scene.html out.mp4 [audio.wav]
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [scene, out = 'out.mp4', audio] = process.argv.slice(2);
const chrome = process.env.CHROME || [
  '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!scene || !chrome) throw new Error('Usage: render.mjs scene.html out.mp4. Set CHROME if Chrome is not found.');

const browser = await puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage();
page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
await page.goto(pathToFileURL(resolve(scene)).href);
await page.waitForFunction('window.STUDIO && window.STUDIO.ready');
const { width, height, fps, duration } = await page.evaluate(() => {
  const { width, height, fps, duration } = window.STUDIO; return { width, height, fps, duration };
});
await page.setViewport({ width, height });
const total = Math.round(fps * duration);

const args = ['-nostdin', '-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', 'pipe:0'];
if (audio) args.push('-i', audio, '-c:a', 'aac', '-b:a', '192k', '-shortest');
args.push('-vf', 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out);
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
const closed = once(ff, 'close');
for (let i = 0; i < total; i++) {
  await page.evaluate(t => window.STUDIO.seek(t), i / fps);
  const jpg = await page.screenshot({ type: 'jpeg', quality: 95 });
  if (!ff.stdin.write(jpg)) await once(ff.stdin, 'drain');
  if (i % fps === 0) console.log(`${i}/${total}`);
}
ff.stdin.end();
const [code] = await closed;
await browser.close();
if (code) throw new Error('ffmpeg failed');
console.log(`done: ${out}, ${total} frames, ${width}x${height} at ${fps} fps`);
```

### studio/check.mjs

```js
// node studio/check.mjs scene.html [loop]
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [scene, loop] = process.argv.slice(2);
const chrome = process.env.CHROME || [
  '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!scene || !chrome) throw new Error('Usage: check.mjs scene.html [loop]. Set CHROME if Chrome is not found.');
// one browser per page: Chrome does not paint tabs in the background
const browsers = [];
const newPage = async () => {
  const b = await puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  browsers.push(b); return b.newPage();
};
const open = async () => {
  const p = await newPage();
  await p.goto(pathToFileURL(resolve(scene)).href);
  await p.waitForFunction('window.STUDIO && window.STUDIO.ready');
  const s = await p.evaluate(() => ({ w: STUDIO.width, h: STUDIO.height, fps: STUDIO.fps, d: STUDIO.duration }));
  await p.setViewport({ width: s.w, height: s.h });
  return [p, s];
};
const shot = async (p, t) => {
  await p.evaluate(x => STUDIO.seek(x), t);
  return Buffer.from(await p.screenshot({ type: 'png' }));
};
const [a, s] = await open();
const [b] = await open();
const lab = await newPage();
// mean difference 0..255 and spread of brightness, measured on a 270px copy
const measure = (x, y) => lab.evaluate(async (x, y) => {
  const px = async src => {
    const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode();
    const c = document.createElement('canvas'); c.width = 270; c.height = Math.round(270 * i.height / i.width);
    const g = c.getContext('2d'); g.drawImage(i, 0, 0, c.width, c.height);
    return g.getImageData(0, 0, c.width, c.height).data;
  };
  const p = await px(x), q = await px(y); let d = 0, m = 0, v = 0; const n = p.length / 4;
  for (let i = 0; i < p.length; i += 4) { d += Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]); m += p[i + 1]; }
  m /= n; for (let i = 0; i < p.length; i += 4) v += (p[i + 1] - m) ** 2;
  return { diff: d / n / 3, spread: Math.sqrt(v / n) };
}, x.toString('base64'), y.toString('base64'));

let bad = 0;
const say = (ok, name, info) => { if (!ok) bad++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  ${info}`); };
const first = await shot(a, 0);
say((await measure(first, first)).spread > 12, 'first frame has a picture', '');
say((await measure(first, await shot(a, 0.5))).diff > 0.15, 'something moves in the first half second', '');

// page B jumps straight to a time, page A arrives there after other frames
let same = true;
for (const k of [0.23, 0.61, 0.87]) {
  const t = Math.round(s.d * s.fps * k) / s.fps;
  await shot(a, s.d * (1 - k));
  if (!(await shot(a, t)).equals(await shot(b, t))) { same = false; console.log('      differs at', t); }
}
say(same, 'same time gives the same frame', '');

if (loop) {
  const step = 1 / s.fps, steps = [];
  for (let i = 1; i <= 12; i++) { const t = Math.floor(s.d * s.fps * i / 14) * step; steps.push((await measure(await shot(a, t), await shot(a, t + step))).diff); }
  steps.sort((x, y) => x - y);
  const seam = (await measure(await shot(a, s.d - step), first)).diff;
  say(seam <= steps[10] * 1.3 + 0.05, 'loop closes', `seam ${seam.toFixed(2)}, normal step up to ${steps[10].toFixed(2)}`);
}
mkdirSync('review', { recursive: true });
for (let i = 0; i < 6; i++) writeFileSync(`review/${i}.png`, await shot(a, s.d * (i + 0.5) / 6));
console.log('Six frames saved in review/. Open every one and look at it.');
await Promise.all(browsers.map(b => b.close()));
process.exit(bad ? 1 : 0);
```

### studio/sound.mjs

```js
// node studio/sound.mjs cues.json out.wav
// cues.json: {"duration":8,"bpm":100,"music":true,"chords":[[57,60,64],[53,57,60]],"cues":[{"t":1.2,"type":"hit"}]}
// cue types: hit, click, whoosh, chime
import { readFileSync, writeFileSync } from 'node:fs';
const [src, out = 'out.wav'] = process.argv.slice(2);
const { duration, bpm = 100, music = true, chords = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]], cues = [] } = JSON.parse(readFileSync(src));
const R = 48000, N = Math.round(duration * R), L = new Float64Array(N), Q = new Float64Array(N), bed = new Float64Array(N);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const hz = m => 440 * 2 ** ((m - 69) / 12), TAU = Math.PI * 2;

if (music) {
  const bar = 240 / bpm;
  for (let b = 0; b * bar < duration; b++) {
    const chord = chords[b % chords.length];
    [...chord, chord[0] - 12].forEach((m, v) => {
      for (let i = 0, o = Math.round(b * bar * R); i < bar * R && o + i < N; i++) {
        const t = i / R, env = Math.min(1, t / 0.4) * Math.min(1, (bar - t) / 0.4);
        bed[o + i] += Math.sin(TAU * hz(m) * t) * env * (v === 3 ? 0.10 : 0.055);
      }
    });
    chord.concat(chord[1] + 12).forEach((m, k) => {
      for (let i = 0, o = Math.round((b * bar + k * bar / 4) * R); i < R * 0.9 && o + i < N; i++) {
        const t = i / R; bed[o + i] += Math.sin(TAU * hz(m + 12) * t) * Math.exp(-t * 6) * Math.min(1, t / 0.005) * 0.07;
      }
    });
  }
}
const duck = new Float64Array(N).fill(1);
for (const { t: at, type = 'hit', gain = 1, pan = 0 } of cues) {
  const o = Math.round(at * R), len = type === 'whoosh' ? 0.5 : 0.8; let low = 0;
  for (let i = 0; i < len * R; i++) {
    const k = type === 'whoosh' ? o - Math.round(0.35 * R) + i : o + i; if (k < 0 || k >= N) continue;
    const t = i / R; let x = 0;
    if (type === 'hit') x = Math.sin(TAU * (48 * t + 3.2 * (1 - Math.exp(-t * 28)))) * Math.exp(-t * 9) * 0.6 + rnd() * Math.exp(-t * 260) * 0.12;
    else if (type === 'click') x = Math.sin(TAU * 1500 * t) * Math.exp(-t * 130) * 0.22;
    else if (type === 'chime') x = (Math.sin(TAU * 1046.5 * t) + 0.5 * Math.sin(TAU * 1568 * t)) * Math.exp(-t * 5) * 0.13;
    else { const c = 0.02 + 0.10 * Math.sin(Math.PI * t / len); low += c * (rnd() - low); x = low * Math.sin(Math.PI * t / len) ** 2 * 0.7; }
    x *= gain; L[k] += x * (1 - Math.max(0, pan)); Q[k] += x * (1 + Math.min(0, pan));
    if (type === 'hit') duck[k] = Math.min(duck[k], 1 - 0.6 * Math.exp(-t * 8));
  }
}
let peak = 1e-9;
for (let i = 0; i < N; i++) {
  const edge = Math.min(1, i / (0.02 * R), (N - i) / (0.15 * R)), m = bed[i] * duck[i];
  L[i] = (L[i] + m) * edge; Q[i] = (Q[i] + m) * edge; peak = Math.max(peak, Math.abs(L[i]), Math.abs(Q[i]));
}
const g = 0.84 / peak, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(R, 24); buf.writeUInt32LE(R * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(Q[i] * g * 32767), 46 + i * 4); }
writeFileSync(out, buf);
console.log(`done: ${out}, ${duration}s, ${cues.length} cues`);
```

