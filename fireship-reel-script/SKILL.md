---
name: fireship-reel-script
description: "Write vertical short-form scripts (YouTube Shorts, Instagram Reels, TikTok, 30-60 seconds) in a fast deadpan dev-humor style: dev humor, a bait hook in the first sentence, one real technical idea explained at speed, and a pun or twist as the last line. Use this skill whenever the user asks for a reel script, short script, Shorts idea, TikTok script, \"30 second tech explainer\", \"make a short about X\", or wants meme-y programmer humor in a sub-minute format, even if they do not name a style. For videos over two minutes use fireship-video-script instead."
---

# Fast deadpan dev-humor reel scripts

A reel has one job: make the viewer stay for 45 seconds, learn one real thing, and laugh once or twice. The format is a compressed form of the long video voice: same deadpan, but the setup is a few seconds, the explanation is a handful of sentences, and the final line is a pun, a twist, or a callback.

This skill was built from 13 Shorts from a popular deadpan dev-humor channel read in full (plus 2 Shorts the author looked at in a first pass), alongside a study of 44 long videos. The patterns here are the ones that repeated. Read `references/short-patterns.md` for the full pattern list and worked beat sheets before drafting.

## Step 1: Pin down the one idea

A reel carries exactly one concept, tip, or take. If the user gives you a broad topic ("JavaScript"), pick one angle and say which. Why: 45 seconds at the target pace is 110 to 170 words, and a second idea cuts the first one's room for a joke.

Choose the type:

| Type | When | Pattern |
|---|---|---|
| **Bait-and-explain** | a concept or tool | fake-out hook, then the real explanation, then a pun close |
| **Tip list** | "N tricks" | one-line hook, N tips at one sentence each, closing line |
| **Story gag** | a joke premise with a real tech twist | mini-story, escalation, the tech reveal, closing line |
| **News blast** | something just happened | the absurd fact first, 3 beats, the dark extrapolation |
| **Fake-interview** | explain-like-a-job-interview | interviewer asks, answer escalates, ends on a sting |

## Step 2: Write the hook (first 2 seconds)

The first sentence must work on a muted, scrolling viewer who has no context. The most reliable hooks seen in the study:

- **Bait from a different domain:** start with a non-tech trick ("this cooking trick changed my life"), then pivot to tech with "but now here are five...".
- **A joke in the title and the first line** ("Yo mama so FAT32...") so the viewer knows the tone at once.
- **A personal catastrophe in one sentence** ("I built this beautiful website and then my client vanished without paying").
- **A weirdly specific claim** ("a programming skill that can change your brain chemistry").
- **A direct symptom question** ("Is your website slow, janky, or frozen?").

Do not open with "hey guys", a greeting, or the topic name alone.

## Step 3: Draft the body

- 110 to 170 words total, at fast deadpan pace.
- One fact per sentence. Each sentence moves the idea forward.
- Use one analogy, one real term, and one real number or concrete example.
- Keep one joke every 2 to 3 sentences. Put the best one in the last 8 seconds.
- Use the on-screen text for chapter beats where the idea has steps. In dev tools or code reels, write what is on screen on each line.
- Take a real technical fact all the way through. The viewer should leave able to do or explain the thing.

## Step 4: The last line

The last line is the reel's signature. Pick one:

1. **Pun on the topic** ("now you can file this useless information away in the file system you call your brain").
2. **Twist** that changes what the story meant.
3. **Callback** to the hook.
4. **Dark one-liner extrapolation** about companies or trends.
5. **Abrupt flat stop** after a real conclusion ("now it's up to you to fix it").

Never end on a call to action ("follow for more"). The observed reels do not.

## Step 5: Self-review pass

Read it out loud at pace. Time it: aim for 40 to 55 seconds, never over 60.

- Does sentence 1 work with no context and no sound? If not, rewrite it.
- Does any sentence explain a joke? Delete it.
- Is there one real, checkable technical fact? If you used a number, version, or date, verify it or mark `[VERIFY]`.
- Does the last line land? Try three alternatives and keep the best.
- Is anything punching down at a vulnerable group (disability, homelessness, poverty, race, gender)? Rewrite to aim at a company, a technology, a trend, or the narrator. The original channel sometimes does not do this, and those are the weakest jokes. This skill's default is to avoid it unless the user explicitly asks otherwise.

## Output format

```
TITLE: pun-driven, lowercase-leaning, under 60 characters (3 options)
HOOK (0-2s): line + what is on screen
BEATS:
1. VO: ...   ON SCREEN: ...
2. VO: ...   ON SCREEN: ...
...
LAST LINE: ...
EST. LENGTH: N words, about N seconds
CAPTION: one dry line plus up to 3 hashtags
```

Keep `ON SCREEN` concrete (code, dev tools panel, meme cut, text overlay). The edit carries much of the humor.

## Boundaries

- Do not claim the script is by another creator or use a real creator's name or likeness. Do not reuse another channel's series names, catchphrases or sign-offs. Keep every line clear on first hearing: one idea per sentence, plain wording, no joke that needs a re-read.
- Do not copy lines from real Shorts. Write fresh jokes.
- Do not invent technical facts or stats. Mark unverified claims.
