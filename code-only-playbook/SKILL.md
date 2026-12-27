---
name: code-only-playbook
description: "Use when the user wants a motion spot, short film, 3D shot or browser game made by code that draws every frame, with no video model. Copy-ready prompts and the working rules from wluha's Opus 5.6 playbook: stills before movement, grey boxes before detail, short pieces with a strict check before the long render, no full human faces in films, one tiny job per agent. Not for editing footage that already exists."
license: MIT
---

# Code-Only Playbook

You are the client with strong opinions; the model is the studio. No video model anywhere: the code draws every frame, so a fix is a line you change and re-render, not a whole clip you roll the dice on again.

Every prompt below is copied word for word from wluha's "Opus 5.6 Playbook" (22 December 2026, https://x.com/cryptowluha/status/2135348319060631932) or the post it embeds. Fill the brackets. Where the prompts came from and what was left out: [references/coverage.md](references/coverage.md).

Companion skill: `motion-studio` is the build loop (engine choice, one clock, probes, sound, export). This one is how to ask for the piece and how to direct the notes.

## Pick the piece

| The ask | Length | What it is good at | Where it breaks |
|---|---|---|---|
| Motion spot | 10 to 15 s | the easiest win, minutes of work | nothing much, if you keep it to one idea |
| Short film | 30 s to 3 min | toys and objects carry a story | faces, dialogue, crowds acting |
| 3D shot | one shot, 10 to 20 s | the biggest jump in quality | a boring grey box, plastic surfaces |
| Browser game | playable in a tab | the game answers back, so it can fix itself | scope, features bolted on at the end |

## The rules that decide whether this works

1. **Get the stills right before you ask for movement.** One finished frame per shot, side by side, approved before anything animates. This saves more time than any other rule here.
2. **Grey-box the shot first.** Camera and blocks, no snow, no materials. If the shot is boring in grey boxes, no amount of snow will save it.
3. **Render in short pieces and run the strict check on each piece before the long render.** The check is a second agent that did not build the film, looking for feet that don't touch the ground, hands through bodies, things that vanish after a cut, eyes that change colour. Running that check after the long render is the mistake the thread's own film made: 38 pieces rendered, 15 redone.
4. **Keep full human faces out of films.** Silhouettes, objects, water, light, space, people small or from behind. Acting comes from eyelids and a tilt of the head, not a modelled face.
5. **One idea per shot, two or three loud colours, movement that starts fast and lands softly.** Almost nothing should just cut: let one object turn into the next.
6. **Real movement beats described movement.** Film a real thing on a phone and give its exact motion to a letter or an object. Never type "smooth and dynamic animation".
7. **You write the words.** Headlines, jokes, captions and the logo come from you. Where a line is missing, put `[TEXT]` and fill it yourself.
8. **For multi-agent builds, give each agent one tiny job.** Trees only. Water only. One agent per job, plus a tester that hunts for what is broken.
9. **Give notes like a director, in three piles:** what to push, what to kill, what to leave alone. "Make it better" is not a note.
10. **Start on medium effort.** Go to max only when you can see the difference; it is slow, expensive and only worth it on what people will actually watch.

## Step 1: put the house rules in the project once

Write these into the project file the model reads every turn (`CLAUDE.md` in Claude Code, `AGENTS.md` elsewhere) so you never repeat them per prompt.

```
House rules for anything visual:
- Everything is made with code. No stock, no downloaded models, images or sounds unless I give them to you.
- Stills first. Show me one finished frame per shot before anything moves.
- Keep every timing in one file. Picture and sound both read from it.
- Look at your own frames before you show me. If something looks like plastic or like a template, redo it.
- I write the headlines. Where you need one and don't have it, put [TEXT].
- No close-ups of human faces.
- Small, fast previews while we work. Full quality only at the end.
```

## Step 2: ask for the piece

### A motion spot: 12 seconds, one idea

```
Make a 12-second motion spot for [PRODUCT]. 1920x1080, 60 fps, code only, export an MP4.

The one thing people should remember: [THE SHOW SOLD OUT IN A MINUTE].
Four shots, three seconds each. No plain cuts: an object from one shot turns into the next shot.
Colors: [#5B4BFF, #C6FF4A, #F4F3EF]. One font: [NAME], very big.
Movement: quick start, soft landing, 15 to 20 frames per move. Heavy things squash a little when they land.
Every line of text stands still for at least one full second.
Text, word for word: [YOUR LINES].

First show me four stills, one per shot. Wait for my OK, then animate.
When it's done, pull 12 frames from the video and fix the two weakest.
```

### Movement taken from a phone video

```
I'm attaching a phone video: [A TENNIS BALL BOUNCING ON MY FLOOR].

Follow the ball frame by frame. Save its height, speed and squash to a file.
Give that exact movement to one letter in the word [BOUNCE].
The neighbors react: half the height, two frames later.
Put my video on the left and the type on the right, on the same clock, so I can compare.
```

### A short film with no camera

```
Make a 45-second film with code only. No image, video or music generators.

It's about [ONE MOMENT: THE LAST LIGHT GOING OUT IN A SMALL TOWN].
Five shots at most. Each one has to show something the last one didn't.
Tell it with light, weather, objects and places. People only from behind or far away.

Start with one still per shot, side by side. Redo the weakest before anything moves.
Every camera move needs a reason. If you can't name it, lock the camera.
Write the sound yourself and change shots on the sound.

Send me the film plus one line per shot: what it's there for.
```

### A cartoon, with the strict check built in

```
Make a 30 to 40 second cartoon about two toys. Code only: no Blender, no video model, no downloaded models, textures or music.

The story fits in two sentences: [A WIND-UP ROBOT IS ALMOST OUT OF POWER. HE SPENDS THE LAST OF IT ON SOMEBODY ELSE.]
No voice and no words on screen. I should understand it with the sound off.

Acting: big eyes and heavy eyelids. Every feeling is eyelids plus a tilt of the head.
Camera: one slow move per shot.
Sound takes its timing from the same code that moves the characters, so every step lands on its sound.

Before the long render, give rough clips to a second agent that didn't build the film. Its only job is to find:
feet that don't touch the ground, hands that go through bodies, things that vanish after a cut, eyes that change color.
Fix that list. Then render.
```

### An overnight run

Add this when you will not be awake to answer questions, and plug the laptop in: a job that dies at 4 a.m. on battery is a wasted night.

```
I'm going to bed. You have until [8:00] and nobody will answer questions, so make the creative calls yourself.
Work only in this folder. Don't publish, send, buy or delete anything outside it.
Always keep a version that plays. Save a copy before every big change.
For the last hour, nothing new. Final render and checks only.
Leave me a short note: what to watch first, what you threw away, what's still weak.
```

## Step 3: 3D, from grey box to hero

Order is fixed: grey boxes and camera, then light, then materials, then small details. Half of the effort goes into the one hero object.

```
Build a 3D scene: [A NIGHT TRAIN CROSSING A SNOWY VIADUCT]. One camera move, 20 seconds.

Before you build, write down eight things that make the real one look real
(snow stuck between the rails, dirty windows, lamp light inside the smoke).
Then work in this order: grey boxes and camera, light, materials, small details.
Show me the grey version first.

Half of the effort goes into one hero object: [THE TRAIN].
Zoom into three random spots at 200%. Anything that looks like plastic gets redone.
```

## Step 4: one tiny job per agent

Use this when the piece is too big for one run: a whole street, a whole city, a scene with many independent parts.

```
Split this into a small team of subagents. One agent, one narrow job: [trees only / water only / sound only].
Build the tester first: something that moves through the world on its own and writes down
where it gets stuck, what flickers and what loads slowly.
The builders fix what's on that list, nothing else.
At the end, two agents get a single mission: make it faster.
```

The team that rebuilt Manhattan ran more than 100 agents this way: one did nothing but trees, one tested all 670 bike docks, one wrote a robot cyclist that rode around looking for places to get stuck, and two agents only ever got "make it faster", which took the wait before you can ride from 48 seconds to under 20.

## Step 5: browser games

A game is the best homework for a coding model because the game answers back: it can press the buttons, watch what happens, and fix what felt wrong. So make it play its own game.

```
Build a browser game: [YOU'RE A PAPER PLANE OVER A CITY AT NIGHT]. You have 60 minutes.
One mechanic, and it has to feel good: [DIVE TO GAIN SPEED, CLIMB TO SPEND IT].
No game engine, no downloaded models, images or sounds.

First 15 minutes: an ugly version I could already play.
Then write a bot that plays it. Watch the bot, fix the worst thing you see, repeat.
Last 10 minutes: no new features. Only bugs and smoothness.

Finish with the controls and the three weakest spots.
```

If the game should feel new rather than good, change the input:

```
Add a second way to play: my webcam.
Leaning left and right steers, crouching speeds up, standing up brakes.
Start with a 5-second calibration that shows me what you see.
Nothing gets recorded or sent anywhere. If there's no camera, the keyboard still works.
```

## Step 6: make it look expensive

The first version will be good. That is the trap, because most people stop there.

**Paste the picky-audience snippet into the first prompt.** Alex Albert shared this as the text he adds to his own 3D and video prompts:

```
I want this to be at the level of quality where someone who does this for a living would be impressed. You have as many hours as you need and I'd like you to take your time. I won't be around to answer questions so make the creative calls yourself.

Start by studying references of the real thing and get a rough version working end to end. Then spend most of your time looking at what you made and improving it. Render it, zoom in, and compare it to your references. Check back-to-back frames for flicker and strange motion. If it's interactive, play with it like I would. Fix whatever looks worst and then look again.

I'll notice small details like if one tree or the water in the background looks fake. If something still looks off after a few tweaks, it's fine to throw it out and rebuild it.

When you think you're done, treat that as your first draft. Have a fresh subagent critique the frames like a picky expert would and then take another full pass.

Use quick previews while you work and leave enough time for a really sharp final render. Look over that final version too and tell me what's still weak or what you couldn't check.
```

**Then give notes in three piles:**

```
Good base. Second version, please.

Push: [the water. I want light going through the wave, not only on top of it]
Kill: [the floating rocks on the left, the second logo]
Leave alone: [the camera, the colors, the ending]

Put the old and the new version side by side. If the old one wins anywhere, bring that part back.
```

Anthropic's dinosaur took about 40 notes in that shape over 32 hours. Compare old and new frames rather than trusting a feeling.

**When you cannot say what is wrong,** the whole prompt is:

```
Make visuals look better.
```

It sounds like a joke. In Anthropic's tests it improved most visuals, because the model keeps things simple until it is asked for more. It costs 15 to 40% more output tokens and more time, so spend it on what people will actually see.

**Show, don't explain.** A screenshot of a colour palette, one frame from a film you love, ten seconds of phone video. One picture beats a paragraph of adjectives.

## Step 7: check the piece against the known failures

- **Faces.** Keep people small, far away or turned around, or use toys. A modelled human face still comes out cursed.
- **Words.** Write your own headlines and jokes and hand them over. Asked for copy, it is bad.
- **Lighthouses.** It loves them. If one appears and you did not order it, cut it.
- **Taste in ads.** A glossy brand film with no direction from you is where this still loses to a model with more taste. Direction is your job.
- **Max effort by default.** Slow and expensive for gains you may not see. Medium first.

## What it costs

Reported runs: an alpine train scene at 10.5 minutes and $3.17; a pixel-art flight simulator at 25 minutes and $7.85; a first-person falcon hunt at 44 minutes and $13. Three different people, three different projects, all about 30 cents a minute, so roughly $18 an hour on the API. Treat it as an order of magnitude, not a price list: it tells you whether you are about to spend $3 or $100.

On a subscription you pay in limits instead, which is the better deal while you have them. Ask for a time budget in the prompt either way (`You have 60 minutes`), and keep previews small so the budget goes on the final render.

## Reporting back

Say what was rendered, at what size and length, what still looks weak, and what you could not check. If a piece was redone, say which and why. Never claim a frame was checked if you did not look at it.
