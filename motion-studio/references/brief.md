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

## The five entry points

Five prompts arrive as one line each, with a tool named in the first sentence. Keep that sentence: it names the studio the person wants, and this skill has no step of its own for choosing one.

| Entry point | Brief lines it fills | Steps that carry it | What it asks for that the skill does not have |
|---|---|---|---|
| Launch video, 10 s, 1080x1350, loop, sound on | Frame, First and last frame, Sound | 5, because frame 0 has to work as a poster, which is what "start mid-action" means; 7 for the loop seam; 8 for the sound | reading the product page for its facts and palette; one real feature of a real product; the no-real-brands rule has no exception for the brand the film is for |
| Cut my footage, under 45 s | Frame, for the limit | none | the whole job. The skill says it is not for footage that is already shot, and it has no cut list, no captions and no punch-ins |
| 3D loop, 8 s | Idea, Material, Light, Motion, First and last frame | 5, 6, 7 | nothing. "Show me the grey blockout first, then finish it" is steps 5 and 6 written as one sentence |
| Score a video | Sound | 8, for the score and the hits on the picture | finding the contacts and cuts in a file someone else made; an export that leaves the picture alone, since step 9 renders it again from frames |
| Brand kit | Frame | 1 and 5, for a title card and an end card | the lower third, the transition, the chart, a kit that is reused across films, reading the website for its brand, and a handover that delivers the kit and not only one film |

### What each gap would need

- **Reading a page.** A step 0 that opens the link, writes down the facts the film will state and the colours it will use, and a check at handover that every colour on screen came from that list. Without it, "use only facts and colours from it" can be claimed but not honoured.
- **A real product.** Real screens, which this skill has no route to capture, and an exception to the no-real-brands rule when the film belongs to that brand. Neither exists, so a launch film here is for an invented product until someone adds both.
- **Footage that is already shot.** A step before any render: a cut list with an in and an out time for every cut and the reason for it, approved before the render. Then captions timed to the speech, and punch-ins as a second framing over a frame range.
- **Scoring an existing film.** A frame-analysis step that outputs the contact and cut times, and a mux export (`ffmpeg -i film.mp4 -i score.wav -c:v copy`) instead of step 9's render from frames.
- **A reusable kit.** A step that builds named components once, a project layout that reuses them, and a handover that delivers the kit and the film together.
