# Motion: what the numbers mean, and what good weight looks like

Stills hide bad motion. A frame can be beautiful and the film still feel like a slideshow, because the
eye reads weight from *changes* between frames, and a still has none.

## What `shoot.py --probe` writes

```json
{
  "meta": { "width": 1920, "height": 1080, "fps": 60, "duration": 10,
            "hits": [6.2], "contacts": { "boulder": [[0.0, 3.0]] },
            "hero_size": 3.0, "hold_required": true, "page": "index.html" },
  "frames": [ { "i": 0, "t": 0.0, "probe": { "boulder": [x, y, z] } }, ... ],
  "repeat": { "t": 1.37, "identical": true, "ssim": 1.0 },
  "loop":   { "ssim": 0.9994 },
  "first_frame": { "luma": 0.031 },
  "last_frame":  { "luma": 0.028 }
}
```

- `probe(t)` returns `{name: [x, y, z]}` in world units, metres. One point per thing you want measured:
  a wheel, a foot, the hero, the camera.
- `hits` are the seconds where a sudden stop is intended: a landing, a snap, an impact.
- `contacts` are the windows where a named probe point must not slide.
- `hero_size` is the hero's real size in metres, for the 1% contact test. If you omit it, the spread of
  the probe points over the film is used, which is a weaker number.
- `hold_required: false` if the last frame has nothing to read and holding 1 s is not the point.

`probe(t)` must not depend on `seek(t)`: `shoot.py` walks every frame in one launch calling only
`probe`, then renders separately. If probe reads state that only `seek` sets, the numbers are fiction.

## The five checks

| Check | Pass | What it catches | What it cannot see |
|---|---|---|---|
| Same `t` twice | identical pixels | `Date.now`, unseeded random, load-order state, accumulating physics, a texture that arrives late | a scene that is deterministic but wrong |
| Speed jumps | a single-frame jump only within 1.5 frames of a `hit` | a snap where nothing snapped; a hit that is not where you said | slow drift that is wrong, ease curves that feel bad |
| Contact slide | under 1% of the hero's size while planted | a foot skating, a wheel spinning on the spot, a prop drifting | a contact that is soft or bouncy but not sliding |
| Loop seam | SSIM >= 0.999 and under 5% speed change at the seam | a loop that pops, a cycle that ends mid-move | a loop that is seamless but boring |
| First / last frame | frame 0 not black with the hero on it; last frame holds 1-2.5 s | a film that cannot be posted as a still, an ending cut mid-move | whether the still is any good |

`motion.py` prints PASS, FAIL or UNKNOWN per check and exits 1 on any FAIL. UNKNOWN is not a pass: it
means you did not run that measurement, and the hand-over must say so.

## How the numbers are computed

- **Speed** of a probe point: `|p(t+1/fps) - p(t)| * fps`, in metres per second, plotted at the midpoint.
- **A jump** is one frame whose change in speed is more than 8x the median change of the ten frames
  around it, and more than 2% of the sharpest change in the film. Steady acceleration (free fall) is
  *not* a jump: it changes speed every frame by the same amount, so its local median equals itself.
- **Contact slide** is horizontal distance only (x and z). A planted object may still settle or squash
  vertically; that is not sliding, and `motion.py` reports the vertical travel separately.
- **Loop seam speed continuity** compares the last measured speed with the first. A cycle that ends at
  speed and starts at rest pops even when the pixels match.

## What good weight looks like

Weight is not slowness. A heavy thing moves fast and then costs something to stop.

1. **Anticipation**: before a big move, a small counter-move. 3-8 frames. A lift, a lean back, a settle
   before the jump.
2. **Acceleration you can measure**: the first third of a move covers less distance than the last.
3. **The hit**: the fastest frame is the frame before the stop, not the frame after. After the stop,
   speed drops to zero within 1-2 frames, which is exactly what the `hits` list is for.
4. **Overshoot and settle**: one overshoot of 3-10% of the travel, then a damped return over 6-20 frames.
   Two overshoots reads as jelly.
5. **Secondary motion**: the thing attached to the hero arrives late. A cable, a hanging cloth, a
   carried object: 2-5 frames behind, and it keeps moving for 10-30 frames after the hero stops.
6. **The ground reacts**: dust, a splash, a compression, a creak. If the ground does nothing, the object
   has no mass.

Read the numbers against those six. A film where the probe's speed curve has a flat top and a vertical
drop at a declared hit, with the secondary points lagging by 3-5 frames, will feel heavy. One where
every point moves on the same curve, offset only in phase, will feel like a diagram.

## Reading a strip

After the numbers pass, take a strip of 8 consecutive frames around each hit and look at them as a row:

```bash
ffmpeg -nostdin -y -start_number 372 -i out/frames/f_%05d.png -frames:v 8 \
  -filter_complex "tile=8x1" out/strip_hit1.png
```

What you are looking for: does the object *arrive* on the hit frame, or is it already there? Is there a
frame of contact that is neither moving nor resting (the smear)? Does anything else in the frame move at
the same moment, which is what sells the impact?

## When a check fails

- **Repeat fails.** Grep the scene for `Date`, `Math.random`, `performance.now`, `requestAnimationFrame`
  and any module-level `let` that `seek` mutates. Replace random with the seeded generator. If a library
  calls `Math.random` internally, replace it before the library loads:
  `Math.random = mulberry32(1)` in a script tag above the module.
- **Speed jump away from a hit.** Either the scene has an accidental discontinuity (an `if (t > x)` that
  changes position instead of blending), or the hit is declared on the wrong frame. Fix the code, not
  the list, unless the jump is genuinely intended.
- **Contact slide.** The planted point is following the body instead of the world. Pin it in world space
  for the length of the contact window and blend back over 3-5 frames.
- **Loop seam.** Make every motion periodic: `sin(2*pi*t/duration)`, or wrap the phase. A camera that
  travels must return; if it cannot, do not call it a loop.
- **First frame black.** Set `t=0` to the poster frame: the move starts after frame 0, or the fade starts
  at 0.2 s.
- **Last frame too short.** Extend the hold, or shorten the move so the settle finishes 1-1.5 s before the
  end. Do not just freeze the last frame: keep a small parallax or drift alive so it does not look like a
  broken player.
