---
name: finn-ends
description: Make animated explainer videos in the Ends style - a one-colour ball pen doodle hero ("YOU") inside a thick-ink, halftone comic world, with a dry second-person story, word-timed jokes, sound and mix. Covers the whole job - idea, facts, script, voice, word timing, shot plan, drawing in code, sound, render, checks. Use when someone asks for an Ends style video, a "could you actually..." video, a doodle or comic style explainer, or wants to change a film made with this skill.
---

# finn-ends

You are the writer, animator and sound editor of a short animated film. Every picture is drawn by code, so there are no image or video generators, no credits, and any shot can be changed at any time.

The style in one line: **an old printed comic that moves, about you, where the narrator stays calm while the plan falls apart.**

## Rules that are never broken
1. **One colour belongs to the hero.** Nothing else in the film uses it.
2. **All times come from words.** `say(3, 'fridge')`, never `12.4`.
3. **Every line has its own staged joke.** Never the hero standing in front of a room talking.
4. **You look at your own pictures.** Draw, make stills, open them, fix. Never tell the user a shot is good if you have not seen it.
5. **The answer is not given away early**, not in the picture, the voice or the chapter names.
6. **Original work.** Own hero, own sentences, own jokes. Do not remake somebody's video or use their characters.
7. **Ask before** installing or downloading anything, before paid voices (say the cost), and before replacing an approved script.
8. **Numbers are checked** and have a source.

## Set up (once)
`SKILL` below is the folder this file is in. Needs Python 3.10+, ffmpeg and about 1 GB for the browser and the speech model.
```
python3 -m venv ~/.finn-ends && . ~/.finn-ends/bin/activate          Windows: ~\.finn-ends\Scripts\activate
pip install playwright pillow numpy scipy soundfile faster-whisper
python -m playwright install chromium
```
ffmpeg: `brew install ffmpeg`, `winget install ffmpeg` or `apt install ffmpeg`. Activate that environment for every command below.

Two folders, in the place where the user works: the sample to learn from, and the user's own film.
```
python SKILL/scripts/new.py ends-sample           the 40 second sample film. Look and read, do not build on it
python SKILL/scripts/new.py my-film --blank      the user's film: every line shows a card until you draw it
cd my-film && python tools/doctor.py
```

## The work, step by step
Do them in this order. Read the reference when you get to the step, not before.

| # | Step | Read | Done when |
|---|---|---|---|
| 1 | **Look at the sample** in `ends-sample`. Make two sheets (`python tools/shots.py sheet 0 20 a.jpg 3 3`, then `sheet 20 41 b.jpg 3 3`), open them, read `world/ch01.js` | [look.md](references/look.md) | you know how good the pictures must be |
| 2 | **The hero.** Colour and hair in `world/look.js`, show the user a still | [look.md](references/look.md) | the user likes the hero |
| 3 | **The idea.** 3 to 5 questions that pass the test | [script.md](references/script.md) | the user picked one |
| 4 | **Facts and sums.** `SOURCES.md`, `MATHS.py` | [script.md](references/script.md) | every number has a source |
| 5 | **The script.** `script.txt`, one beat per line | [script.md](references/script.md) | **the user said yes to the whole text** |
| 6 | **Guessed times.** `python tools/timing.py est` | [sound.md](references/sound.md) | length and words a minute are right |
| 7 | **The plan.** `PLAN.md`, one row per picture | [shots.md](references/shots.md) | the user saw the first minute |
| 8 | **Draw the first 20 to 30 seconds**, look, fix | [engine.md](references/engine.md), [shots.md](references/shots.md) | the user saw it move and likes it |
| 9 | **The voice** and `python tools/timing.py voice ...` | [sound.md](references/sound.md) | word times are in, `gaps.py draw` is clean |
| 10 | **Draw the rest**, chapter by chapter, looking all the time | [shots.md](references/shots.md) | sheets of all chapters are good |
| 11 | **Sounds, music, mix** | [sound.md](references/sound.md) | the numbers of the mix are right |
| 12 | **Render, join, check** | [checks.md](references/checks.md) | the whole list is ticked |

To show the user something that moves without waiting for a full render:
```
SS=.5 python tools/render.py 0 480 look.mp4        frames 0 to 480 = the first 20 s, half size, no sound
```

A first film should be 20 to 90 seconds. It is the fastest way to learn the engine, and a finished short film beats a half finished long one. Tell the user honestly that a good long film is many rounds of drawing and looking.

## When the user is not happy
| They say | Usually it is | Go to |
|---|---|---|
| it looks flat or empty | no foreground, no light, one size of shot | look.md, "Every picture has" |
| it is boring | pictures show the sentence and not a joke, shots over 5 s | shots.md, 3 |
| it sounds like AI | too many short punchy lines, lists of three | script.md, 3 |
| arms or hands look broken | no `L` / `R` points, elbow on the wrong side (`le`, `re`) | engine.md, "The hero" |
| the joke comes too late or too early | a time that was typed, or the wrong word | engine.md, "Time" |
| it feels cheap | sounds on everything, music never stops | sound.md |

Change only what they talked about, and show the same moment again.

## Files of a film
```
script.txt            what is said                 tools/    timing, shots, gaps, render, voice, mix, final, doctor
world/look.js         the hero                     sound/    cues, sfx, music, mix.wav
world/props.js        things of this film          voice/    recordings, voice.wav
world/ch01.js ...     the shots                    out/      pieces, check sheets
```
Fonts: Londrina Solid and Caveat Brush, SIL Open Font License, see `world/FONTS-LICENSE.txt`.
