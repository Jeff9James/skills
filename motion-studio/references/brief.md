# The shot brief

Ten lines before any code. The brief is not paperwork: it is the thing you check the film against when
you have been staring at it for two hours. Every line must be checkable by looking at a frame or reading
a number.

## The ten lines

| Line | What it must contain | Fails when |
|---|---|---|
| Idea | One sentence, and something is different at the end | It describes a subject ("a van in a puddle") instead of a change ("the puddle stops being a mirror") |
| Hero | The one thing people remember, plus its real size in metres | Two heroes, or a size nobody can check ("big") |
| Frame | Size, fps, length, and where text or UI sits on top | Length decided by feel; no room reserved for the text |
| Camera | Lens in mm, height off the ground, one move with a reason | Two moves that cancel out, or a lens chosen for taste with no height |
| Light | Where the key comes from, how warm, what stays dark | "Cinematic lighting". Name the lamp, the hour, the direction |
| Material | 2 or 3 surfaces and their flaws | Every surface the same roughness; no dust, no wet edge |
| Motion | What drives it: weight, wind, engine, hand. When it hits, when it rests | Motion that is uniform, or a hit nobody can name a time for |
| Sound | 3 to 6 things we hear, and the moment each lands | "Music" as the answer to everything |
| First and last frame | Why frame 0 stops a scroll; how the end holds or loops | Frame 0 is a fade-in, or the last frame is the middle of a move |
| Done when | Three checks that can fail | "Looks good". Write checks with numbers in them |

## How to fill the gaps

Fill them yourself and say which ones you chose. The brief is where you record that, so the user can
overrule one line instead of the whole film.

Ask only when the answer changes the engine, the length, or the money:

- Blender is not installed and the shot needs photoreal cloth: that is an engine answer, ask.
- "Thirty seconds" or "three minutes" changes the whole plan, ask.
- A paid asset, a GPU rental, a plugin: money, ask.

Everything else — the lens, the hour, the colour of the ice — you choose, write down, and defend.

## Worked example

Request: *"Make me feel small in 10 seconds, drifting over a planet's rings then sinking through them."*

```
Idea      From far away the rings are one solid disc; then we are inside them and they are
          thousands of loose ice boulders, each turning on its own.
Hero      One boulder, 3 m across, close enough to fill the frame and slightly soft.
Frame     1920x1080, 60 fps, 10 s. No text on screen. Nothing to sit on top.
Camera    35 mm, 4 m above the ring plane, one slow forward drift at constant speed that
          drops through the plane at 6.2 s. The drop is the only change of direction.
Light     One hard white sun, 8 degrees above the plane, far left. Everything not facing it
          is black. The planet's shadow crosses the rings; the rings draw thin lines on it.
Material  Dirty ice: clear cores, frosted rims, grey dust in the pits. Ring particles finer
          than the boulders. Planet: pale banded gas, no specular.
Motion    The camera never accelerates. Speed is told by parallax: near ice sweeping past,
          far ice barely moving. Boulders roll at a rate set by their size, not by a timer.
Sound     Low rumble throughout, rising as we enter the rocks; small ice ticks as boulders
          pass; almost nothing at the end.
First     Frame 0: planet limb on the left third, rings edge-on as a bright line, black above.
Last      Ends inside the rocks, camera still, 1.5 s of small parallax to hold on.
Done when - no star field, no nebula, no lens flare, black is black (mean luma of the empty
            corners under 2/255)
          - nearest boulder is soft, the next one is sharp
          - a still from the middle would stop a scroll
```

Note what the brief bought: the lens and height decided the parallax; "constant speed" killed the
temptation to ease the camera; "roll rate set by size" is the line that makes the motion read as weight
instead of animation.

## The gaps people actually leave

1. **The change.** Most briefs describe a scene, not a change. If nothing is different at the end, the
   film is a screensaver and no amount of light fixes it.
2. **Real size.** Without metres the camera has no height, the lens has no meaning, and depth of field
   is guesswork. Write the metres down even when the object is invented.
3. **What stays dark.** The most common look failure is a scene with no dark area. Say which part of
   frame stays black.
4. **The moment of impact.** Any collision, landing or snap needs a time in seconds, because the sound,
   the shake and the motion check all key off it.
5. **The sound that carries.** Pick the one sound the film is built around. If the answer is music, the
   picture is probably carrying too little.
6. **Frame 0.** If frame 0 is black and fades in, the film cannot be posted as a still. Decide the poster
   frame now, when moving the camera is free.
7. **The end.** A film that stops mid-move feels cut off. Say whether the last second holds, settles,
   or loops.

## Rewriting a vague request

If the request is one line, write the brief as above and then show the user only the lines you chose
that they might disagree with: hero, light, and the end. Three lines, not ten. Ten lines of brief is
homework; three is a decision.
