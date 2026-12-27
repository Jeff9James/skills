---
name: shorts-engine
description: Run the 30 day pipeline for a faceless animated science channel and decide what to make next. Covers the three channels to steal a decision from, collecting and ranking the first 10 uploads, the script shape, the timing maths that makes a race or a comparison land, the pre-render gate, the first week metrics that pick the follow-up, and the rule for which Short earns a longform documentary. Use when starting, growing or auditing a faceless animated channel, or when choosing the next upload.
---

# Shorts engine

Use this when someone wants a faceless animated channel where every video takes something the viewer has heard a hundred times and shows how big, far, heavy or expensive it really is. The method comes from Sulfur's article "How to Scale a YouTube Channel With Claude in 30 Days" (@sulfursz, 25 Dec 2026, https://x.com/i/article/2136516033800556544), relayed by Atlas (@atlastwts, 26 Dec 2026, https://x.com/atlastwts/status/2136768319734575227). Neither account is involved in this skill and nothing here is official.

Work through the steps in order. Steps 1 to 6 are the first video. Steps 7 to 10 are what turns one video into a channel. Step 11 is the calendar. Step 12 tells you what the free material does not give you, so you do not promise it.

## 1. Take one decision from each channel

Watch one upload from each of these three with the sound off, then answer its question for your own video. Take the decision, not the style.

- **Ricks Clips** (https://www.youtube.com/@ricksclips3000): how few things can you put on screen and still tell the story? Two stickmen, one prop, one thing you want to know the inside of. The prop is the hook.
- **Zack D. Films** (https://www.youtube.com/@zackdfilms): what can you show that the viewer has never been able to see? The camera goes where a real one cannot: inside a lock as the key turns, under the skin as a splinter goes in.
- **fern** (https://www.youtube.com/@fern-tv): what question would the viewer still have 30 seconds after the video ends? fern spends minutes on one room because where everyone stood, what they could see and when they left all matter.

Write the three answers at the top of the project before you write anything else. A video that answers none of them is a slideshow with a voiceover.

## 2. Pick the frame, not the topic

The frame is "how big, how far, how heavy, how expensive is this, really". A topic is "the Mariana Trench". Test an idea by asking whether the answer is one number the viewer can be wrong about. If the answer is a paragraph, it is not this format.

## 3. Collect the first 10 uploads before you write one

1. Open the Shorts tab on five channels in the niche.
2. Take ten consecutive uploads from each, all with a similar amount of time to pick up views.
3. Put six columns in one sheet: title, views, upload date, duration, first spoken line, and a description of the first frame.
4. Include the losers. If a channel normally gets 40,000 and one upload does 1,200,000, both rows go in.

The losers are the point. Send an agent only the winners and it will tell you they all used captions and all opened on a face. So did the upload that got 17,000. Rank by views divided by the channel's median, not by raw views, or the biggest channel wins every row.

## 4. Pick the idea that makes people argue

Four shapes that carry a number well:

- **Escape**: could you get out in time? (A tsunami, a Lamborghini, a hill.)
- **Does it fit or turn in time?**: a cruise ship and an iceberg, seen from the top deck.
- **Race**: two ways to the same place with different constraints.
- **How long would you wait?**: a bowling ball dropped into the Mariana Trench, and when you would hear it land.

Pick the one you can compute from three numbers you can defend.

Then run the five second test: build the opening five seconds only and show it to three people. If they argue about who wins before the ending exists, finish the video. If they ask what it is about, the idea is not there yet.

## 5. Write the script in six lines

The shape the article uses for its Lamborghini short, in order:

1. The question, with both options in it.
2. The obvious choice, and let the viewer agree with it.
3. The turn: "except 30 seconds later, you drive past him again."
4. The number that explains the turn.
5. The cost the viewer forgot.
6. The consequence, in seconds.

One number per line. The whole thing should read in under 45 seconds.

Rules that keep it honest:

- The clock is a storytelling device. Say so on screen. It does not predict how a real hazard moves.
- When the subject is a real hazard, give the real safety line and link the authority (the article links the US weather service tsunami guidance). Then get back to the fiction.
- Every invented number is labelled as an assumption, on screen, next to the number.

## 6. Build it as data, not as a scene

Put the route shapes, distances, speed curves, delays, camera cues and colours in one `episode.json`. Then:

- a third racer is a data edit, not a camera rewrite;
- rerunning the first episode proves the finish times did not move.

That is the article's own instruction, and it is the difference between one video and a channel.

Two gates before you render anything:

- **The reveal rule.** The audience gets to see the whole course halfway through, not at the start. Show the shortcut in the first five seconds and you have given away the best bit.
- **The phone gate.** Open the three key stills on a phone and cover the captions. Can you still tell why the flip flop guy won? If you cannot, fix the shot before rendering. Rendering a shot that fails this is how a week disappears.

## 7. Do the timing maths

Every video in this format is a small arithmetic model. Write it down before you animate it.

```
finish = distance / speed + delay
margin = cutoff - finish
```

Worked example, the article's Lamborghini short:

| Racer | Route | Time |
|---|---|---|
| Car, clear road | 2 km of winding road | 120 s |
| On foot | 210 m straight up the hill | 140 s |
| Car, 35 s of traffic | same 2 km | 155 s |
| Cutoff | the wave | 150 s |

So the walker arrives 10 seconds early and the car is 5 seconds late, and the whole story fits in two numbers a viewer can hold.

Then find the lever: one input that flips the ending.

| Cars in the jam | Added delay | Result |
|---|---|---|
| 0 | 0 s | car 30 s early |
| 10 | 20 s | ties the walker at 140 s |
| 15 | 30 s | ties the cutoff at 150 s |
| 16 | 32 s | misses the cutoff |
| 20 | 40 s | 10 s late |

Build the lever, then let the audience find it. That is step 10.

**Then budget the frames, because this is where the machine decides the format.** A 45 second short at 30 fps is 1,350 frames.

| Renderer | Seconds per frame | One short | Ten shorts |
|---|---|---|---|
| 2D or 2.5D (three.js raster, stickman, HTML) | about 0.08 | about 2 minutes | about 18 minutes |
| Path traced 3D | about 20 | about 7.5 hours | about 75 hours |

On a small machine (1 CPU, 2 GB, no GPU) the 30 days are a 2D and 2.5D job. Keep the path tracer for one shot in the one longform video, at 720p and 24 fps, and only after a single still passes inspection. A path traced short per week is not a schedule, it is a queue that never drains.

## 8. Turn one animation into a channel

The first comment will hand you the second video. "A bike would smoke both of them" is video two, and most of it is already built.

- **Video 2, the race**: pull up a real street map, pick the same start and finish, trace each route, show the bike cutting across town while the car obeys the one way streets. Label the speeds and the signal delays as assumptions.
- **Video 3, the near miss**: open on the ship missing the ice by inches, rewind, move the moment the captain spots it back ten seconds, run both paths side by side. Get turning data for a named ship first, and if you cannot source it, keep the ship fictional and put the assumed turning radius on screen.

Keep one thing constant across all three: the overhead reveal. As soon as the camera moves, the viewer finds out whether their guess was any good. That reveal is the channel.

## 9. Read the first week, and rank by subscribers

Pull engaged views and subscribers gained for the first seven days of every eligible upload.

| Short | Engaged views | Subs gained | Subs per 1,000 |
|---|---|---|---|
| A | 200,000 | 100 | 0.5 |
| B | 40,000 | 160 | 4.0 |
| C | 12,000 | 18 | 1.5 |

B is the one to follow up, at eight times A per 1,000 engaged views, even though A has five times the views. Raw views pick what to feel good about. Subs per 1,000 engaged views pick what to make next.

Then find the cliff. If the retention graph falls off at one moment, scrub to that exact frame and name what changed: did the yellow car turn into an orange dot the same size as every other car? Fix that one thing in the next upload. One change per upload, so the next read means something.

Do not let an agent write a twelve page report on a channel with 200 views and one new subscriber.

## 10. Decide which Short earns the longform video

A Short earns the documentary when all four hold:

1. It is top three by subs per 1,000 engaged views, not by views.
2. Its retention curve has no cliff you have not already fixed.
3. The comments contain a question the Short did not answer, or a claim that you rigged it. Pin that comment. They are right, you chose the assumption.
4. The answer needs a variable the audience can argue about.

Then the longform video is where the audience picks the assumption apart. The article's example: how many cars does it take to make a Lamborghini slower than walking? Delete every other car, the Lambo wins by 20 seconds, then add one car at a time at the bottleneck at 2 seconds each.

Ship the playable version with it: sliders for queue length, seconds per car and walking speed; both finish times and the margin; a tie marked separately from a missed cutoff; a reset that restores the empty road. Put the link in the description. Next time someone says you rigged it, they can send you their settings.

## 11. Run the 30 days

| Days | Do this |
|---|---|
| 1 to 3 | Collect 50 uploads, pick 10 ideas, sketch the opening frame of each. |
| 4 to 7 | Publish 3 Shorts. Save every project. Time each build and write the time down. |
| 8 to 14 | Publish 4 more. Change the opening each time. Keep the questions people actually ask in the comments. |
| 15 to 21 | Compare the first week of every eligible upload. Make 3 follow-ups. Research the strongest unanswered question. |
| 22 to 30 | Write, animate and publish one longform video if the story holds up. Then re-pick the next 3 Shorts from what worked more than once. |

## 12. Know what the free material does not give you

Say this out loud before someone pays for anything or promises a client.

- The "full playbook" Atlas offers is sent by DM after you comment on his post. It is not in the article and not in the free ZIP.
- The article says "here is what I would paste into Claude Code" and then does not show that prompt. What it does show is the voiceover, the `episode.json` parameterisation prompt, and the interactive slider prompt. The build prompt for the Lamborghini short is missing, so write your own from steps 5 to 7.
- "The maths behind the animation" in the article is the race arithmetic in step 7. There is no camera, rig or shading maths in it. For that use `video-directory/atlas-pitch-drop` (a real three.js short with a rigged character) or `video-directory/motion-studio`.
- Nothing in the article covers sound. Use `video-directory/opused` or `motion-studio` for the score and the mix.

## What to hand back

When you finish a run, hand back: the three decisions from step 1, the sheet from step 3, the idea and its three numbers, the timing table, the built files, the three stills that passed the phone gate, and the metric you will judge it by next week. Not a plan. The video and the number.
