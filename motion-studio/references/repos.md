# Repos: what to take, what it costs, how to drive it frame by frame

Read only the entries you picked. Every one of these changes; check the README and the LICENSE at the
version you pin before you install. Licences below were checked when this was written and are the
reason several of these are "look first".

Licences below come from each repo's own LICENSE file and GitHub's licence metadata, read 27 December 2026.

Two rules that save a whole day:

- **Pin the version and keep it in the project folder.** `npm i three@0.169.0 --save-exact`, or copy the
  single file into `vendor/`. A CDN tag that moves under you is a render that stops reproducing.
- **Ask once, in one message**, with the name, what it is for, the licence, and the rough size. Then
  install. Never install silently.

---

## Three.js — the default

MIT. `npm i three@0.169.0 --save-exact` (or `vendor/three.module.js`, ~1.2 MB). Everything 3D in a
browser, no build step needed: `<script type="module">` with an import map pointing at the local file.

Take it for: any 3D in a browser, instanced geometry at scale, custom shaders.
Leave it when: the shot is flat 2D (use canvas or SVG), or you need real light transport (path tracer).

Frame-by-frame driving:

```js
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);                 // never devicePixelRatio: it makes frames differ per machine
renderer.setSize(W, H, false);
renderer.setAnimationLoop(null);           // you own the clock now
studio.seek = (t) => { scene.updateMatrixWorld(true); camera.updateMatrixWorld(true); renderer.render(scene, camera); };
```

Traps: `preserveDrawingBuffer: true` or the screenshot can come back black; `renderer.setPixelRatio(1)`;
tone mapping and colour space must be set once, not per frame (`renderer.toneMapping = THREE.ACESFilmicToneMapping`,
`renderer.outputColorSpace = THREE.SRGBColorSpace`); shadow maps must be rendered in the same call as the
frame or they lag a frame behind; `InstancedMesh.instanceMatrix.needsUpdate = true` after you write it.

## pmndrs/postprocessing — the effects pass

Zlib, `npm i postprocessing` (peer: three). `EffectComposer` with `RenderPass` + `EffectPass`; has
`DepthOfFieldEffect`, `BloomEffect`, `NoiseEffect`, `VignetteEffect`, `SMAAEffect`, `ToneMappingEffect`.

Take it for: glow, focus, grain, vignette on a three.js scene.
Leave it when: the light itself is wrong. Bloom on a badly lit scene is make-up on a bruise.

Frame-by-frame: `composer.render()` inside `seek(t)`; effects that animate on their own clock
(`NoiseEffect`) take `time` — set it from `t`, never from `performance.now()`.

Traps: `EffectPass` merges effects and can silently drop one that needs a different input; depth of field
needs a depth texture (three's `WebGLRenderTarget` with `depthTexture`); `SMAAEffect` needs its two
textures from `postprocessing`'s own folder.

## three-gpu-pathtracer — product stills, slow shots

MIT (gkjohnson). Needs WebGL2 with float render targets. `PathTracer` with `setScene`, `setCamera`,
`renderSample()`, accumulate until `samples` is enough, then read the target.

Take it for: a product still, a hero frame, soft shadows and real glass.
Leave it when: no WebGL2, or you need hundreds of frames on a weak GPU. It is 10-100x slower than
raster.

Frame-by-frame: reset and re-render per frame (`pathTracer.reset()` then N samples). Each frame must get
the same sample count or the noise pattern changes and `--repeat` fails.

Traps: the licence is MIT but the BVH build is CPU-heavy at load; a 2M-triangle scene can take a minute
to prepare, once per launch — with shoot.py launching a browser per frame, that minute is paid per frame.
For pathtraced films render one long run yourself rather than through `--frames`.

## LYGIA — noise and lighting functions in your shaders

Patricio Gonzalez Vivo's glsl function library, string-based (`#include "lygia/math/rotate2d.glsl"`).
**Licence: read LICENSE before use — it is not a permissive open-source licence. It is free for
non-commercial use and commercial use needs a paid licence.** If the work is for a client or a paid
product, either buy it or write the noise yourself (value noise plus fbm is 20 lines).

Take it for: fbm, curl noise, water and foam helpers inside your own shaders.
Leave it when: paid work without the licence, or you only need one function.

Frame-by-frame: it is just source text — inline it at build time. No runtime cost.

## three.quarks — spray, sparks, smoke, dust

MIT, `npm i three.quarks`. `BatchedRenderer` + `ParticleSystem`; GPU-friendly.

Take it for: four tunable emitters (sheet, drops, mist, secondary splash), sparks, dust.
Leave it when: you need liquid that fills or pours (that is a solver, not particles).

Frame-by-frame: a particle system is time-driven; `system.update(dt)` accumulates state, which breaks
"same t, same frame". Either call `update(1/fps)` exactly once per step from a fixed start (so seek
must be sequential), or simulate once and bake positions into attributes, then read them by `t`. The
second is the honest one; the first only survives `--repeat` if you always seek in order.

## Rapier — things that fall, roll, stack

Apache-2.0, `npm i @dimforge/rapier3d-compat` (~1.5 MB wasm, `await RAPIER.init()`).

Take it for: vehicles, crates, loose bodies, joints, anything whose motion you should not invent.
Leave it when: one object moves on one curve.

Frame-by-frame: fixed step, simulate once at load, store every pose, play back by `t`.

```js
world.timestep = 1/240;
for (let i = 0; i < steps; i++) { world.step(); poses.push(readAllBodies()); }
studio.seek = (t) => { applyPose(poses[Math.round(t * 240)]); render(); };
```

Traps: `rapier3d-compat` needs the wasm inlined or served (it is, in the compat build); determinism holds
across runs on the same machine and build, not necessarily across machines; gravity −9.81 with real
masses in kg or the numbers mean nothing.

## Genesis — soft bodies, cloth, liquid, sand together

Apache-2.0 (Genesis-Embodied-AI/genesis-world). Python, PyTorch, a real GPU (CUDA or ROCm). Install is measured in
gigabytes and it brings its own torch.

Take it for: pudding, cream, cloth, granular material solved together, with real densities.
Leave it when: a fake would do, or there is no GPU. Say the install size before you start.

Frame-by-frame: bake to files (numpy `.npz` per frame or one big array), then render from the bake. Never
re-simulate per frame.

## CesiumJS — a real place at real coordinates

Apache-2.0. Free for most uses; terrain, imagery and buildings come from Cesium ion and need a free token,
and **credit must stay on screen**.

Take it for: a real city, real terrain, correct sun angle and coordinates.
Leave it when: the city is invented, or the credit cannot be shown.

Frame-by-frame: `viewer.useDefaultRenderLoop = false`, `viewer.render()`, and **wait for tiles**:
`viewer.scene.globe.tileLoadProgressEvent` plus a `when` on the camera move, or a frame comes out with
missing tiles. shoot.py's virtual time budget will not wait for network tiles on its own — poll
`viewer.scene.globe.tilesLoaded` before you draw.

## meshoptimizer / gltfpack — heavy scenes that must load

MIT. `npm i -g gltfpack` or a release binary.

```bash
gltfpack -i in.glb -o out.glb -cc -tc     # meshopt compression + texture compression
```

Traps: meshopt-compressed GLBs need `MeshoptDecoder` in three; `-tc` needs a KTX2 loader; measure
triangles and file size before and after, and look at the two pictures side by side before you accept
the simplification.

## MCP for Blender (ahujasid/mcp-for-blender) — Claude inside a live Blender

GPL-3.0 (ahujasid/mcp-for-blender). Addon in Blender plus a server; gives you scene inspection, object creation, code
execution.

Take it for: working in a scene the user already has open.
Leave it when: there is no Blender, or the work is scriptable headless. `blender -b -P build.py` needs no
MCP, no addon, no server, and is reproducible.

## Blender Skills — know-how for sand, cloth, foliage, light

A collection of small how-to files. Copy only the two to four you need into your project; do not install
the whole thing as a dependency. Read them for the recipe, then write your own script: a skill that
tells you "use a geometry nodes scatter with these three settings" is worth more than one that hands you
a .blend you cannot rebuild.

## Infinigen — plants and rooms where every copy differs

Princeton VL. **BSD-3-Clause.** Windows support is experimental at best.

Take it for: an orchard where no two trees are cousins, indoor scenes with variation.
Leave it when: one hero tree, or Windows. Generate on Linux, export GLB, bring the GLB back.

## UniRig — bones for a model that has none

VAST-AI-Research. Needs an NVIDIA card with 8 GB+. It predicts a skeleton and skin weights from a mesh.

It gives you bones, not acting. The walk, the weight shift, the late swing of a carried object are yours.
Check the GPU first and say so if it is not there.

## Unreal MCP — placing actors in a live Unreal

Several exist. The commonly linked one has not been updated since April 2025 and ships no licence file.
Treat that as "unlicensed and stale": look for a maintained fork, check its licence, and test one call
(place a cube, read its position, delete it) before building anything on it.

## GSAP — timelines, text, exact eases

Standard "no charge" licence for most uses (check current terms; Webflow owns it now and some plugins
have their own terms). `npm i gsap`.

Take it for: HTML/SVG motion design where the timing is the design.
Leave it when: physics should drive it.

Frame-by-frame: one timeline, `paused: true`, then `tl.time(t)` — never `tl.play()`.

## Lottie — light vector cartoons that must play in apps

`lottie-web` (MIT) plus the JSON format. Hand-write the JSON (or generate it) with named groups.

Take it for: flat character animation, small files, plays anywhere.
Leave it when: 3D, textures, or anything the player does not support — check the supported feature list
before you design around a feature.

Frame-by-frame: `anim.goToAndStop(t * fps, true)`.

## HyperFrames — a cut film from HTML scenes

Renders HTML scenes to frames with captions and audio. Take it for a multi-scene cut with text; leave it
for one continuous 3D shot, which you should render yourself. Read its README for the current CLI, pin
the version, and keep the scene files in the project so the cut is rebuildable.

## Tone.js — music and hits locked to the picture

MIT, `npm i tone`. `Tone.Offline` renders a buffer in Node or the browser with no realtime clock, which is
the only way to get a deterministic WAV.

```js
const buf = await Tone.Offline(async ({ transport }) => { /* schedule everything */ }, durationSec);
```

Traps: realtime `Tone.Transport` is not deterministic; schedule every note at an absolute time; the
offline render's sample rate must match the export's.

---

## If the answer is "none of them"

Plain three.js or plain HTML can do most of the table. Take no repo when one file of your own beats an
install: fewer moving parts, nothing to licence, nothing to break next month.
