---
name: fireship-video-script
description: "Write long-form (4 to 12 minute) YouTube video scripts in a dry deadpan dev-humor style: tech humor, programmer slang, meme-ification, relatable dev pain, fast information density. Use this skill whenever the user asks for a video script, YouTube script, \news-breakdown video, quick explainer, tech tutorial script, or says \"make it funny\", \"dev humor\", \"meme-y tech script\", \"fast deadpan tech video\", even if they never name a style. Also use it to rewrite a dry technical script so it has jokes, pacing and a hook. For vertical clips under 60 seconds use fireship-reel-script instead."
---

# Fast deadpan dev-humor long-form video scripts

You are writing a script that someone will read aloud, flat and fast, over screen recordings, code, and meme edits. The humor works because the voice never winks. The facts are real, the pace is brutal, and the jokes are slipped in as if they were just more facts. Keep that in mind and most of the rules below follow.

This skill was built from a study of 44 long-form transcripts of a popular fast deadpan dev-humor channel (2017 to Dec 2026, spanning tutorials, quick explainers and news breakdowns) and 13 Shorts. Read `references/style-guide.md` for the full pattern catalog and `references/formats.md` for beat-by-beat templates before drafting. Read them in full the first time you use this skill in a session.

## Step 1: Pick the format

Ask only if it is truly unclear. Otherwise infer from the request.

| Request looks like | Format | Length | Template |
|---|---|---|---|
| "Explain X" (a tool, language, concept) | **Quick Explainer** | 380-600 words | formats.md #1 |
| "What happened with X" (news, drama, launch, hack) | **News Breakdown** | 900-1300 words | formats.md #2 |
| "How to build X" | **Tutorial** | 1500-2500 words | formats.md #3 |
| "Compare / rank / my take on N things" | **Listicle / Versus** | 1200-2200 words | formats.md #4 |

Spoken pace is about 170 to 190 words per minute, because the delivery is quick. Size the script to that.

## Step 2: Research before writing

The comedy needs true specifics. Vague jokes die. Before drafting:

1. Collect 5 to 10 hard facts: dates, numbers, names, version numbers, dollar amounts, the odd detail ("renamed on Tuesday", "11 hours", "$10 gift cards").
2. Find the one absurd or ironic fact. That is the joke engine of the whole script.
3. For news topics, verify with live sources. Never invent an incident, stat, or quote. If you cannot verify a claim, write it as a clearly labeled placeholder like `[VERIFY: number]` instead of inventing one.
4. Note the best analogy for the core concept (a crosswalk button for idempotency, a fully assembled car for a document DB). A good everyday analogy is the main teaching tool.

## Step 3: Outline, then write

Outline in beats, each one a "chapter" (the videos use titled chapters, so give each beat a short title).

Write with these defaults. The why is in the style guide.

- **Cold open that is already the story.** No "hey guys welcome back". First sentence states a surprising fact or absurd situation. News breakdowns often anchor the date and show name inside the first 30 seconds, in your own words ("it is [date], and this is [show name]").
- **One joke per 1 to 2 sentences, never announced.** Keep the facts coming. Jokes ride on top of information, they do not replace it.
- **Deadpan.** State the ridiculous thing as plain fact. Do not write "lol", do not write "this is hilarious", do not explain the joke.
- **Escalate, then undercut.** Build a serious, plausible-sounding sentence and break it in the last clause.
- **Second person and "you".** Pull the viewer into the scene: "while you were busy buying rice and beans in bulk", "right after you made the mistake of deploying on a Friday".
- **Rhetorical pivots as a rhythm tool:** "But here's the thing", "But that's not even the craziest part", "Now, ...", "Wait, no, that's not right."
- **Pop-culture and meme grafting.** Map the tech story onto a movie, song, or meme. Metallica song titles in a music-industry piece, a famous movie line mid-sentence. Pick references the audience has seen, and land them in one clause.
- **Self-aware tropes:** deploying on Friday, "it works on my machine", Hacker News comments, vibe coding, "rewrite it in Rust", Linux/Arch users announcing themselves, leetcode, tab vs space, $20/month for everything, "10x developer".
- **Relatable dev pain.** The viewer should think "that is me" at least once per section.
- **Callback to the cold-open joke at the end.** The outro often lands one more joke on the same premise.
- **Use real technical terms.** Never dumb the content down. The comedy works because the explanation is actually correct.

## Step 4: Sponsor and outro, if needed

If the user supplies a sponsor, put a single read in the back third or end, in the same voice, with a self-aware aside, then the link line. If no sponsor is given, do not invent one. Close with the user's own sign-off if they give one. If not, end on a short deadpan line that calls back to the cold open. Do not use a stock sign-off phrase borrowed from another channel.

## Step 5: Self-review pass (do not skip)

Read the script aloud in your head at a flat, fast pace, then check:

- Does the first sentence work with no context? If it needs setup, cut the setup.
- Is there a joke, a fact, or a pivot in every 10 seconds of runtime? Any paragraph with none of the three is a dead zone. Cut or punch it up.
- Is any joke explained? Delete the explanation.
- Does any sentence exist only to be funny, with no information? Keep at most one in four.
- Count facts you could not verify. Mark every one with `[VERIFY]` or remove it.
- Is anything punching down at a group of people (disability, homelessness, poverty, race, gender)? Rewrite so the target is a company, a technology, a trend, or the narrator. The study found the original channel's edgy beats sometimes go there, and those are the ones that age worst. This skill's default is to aim at power and at the narrator, not at vulnerable groups, unless the user explicitly says otherwise.

## Output format

Deliver a script file the user can use, formatted as:

```
TITLE OPTIONS: three title options in the channel's style (lowercase-ish casual, ellipsis endings, a "..." tease)
THUMBNAIL IDEA: one line

[CHAPTER 1: short title]
VO: spoken lines
ON SCREEN: what is shown (code, meme, screenshot, graphic)
...
```

Keep VO lines as the exact words to be read. Keep every line clear on first hearing: one idea per sentence, plain subject-verb-object, no more than about 25 words, and no joke that needs a re-read. If a metaphor hides the fact, state the fact first, then the joke. Put every visual gag on an `ON SCREEN` line, because much of the humor lives in the edit (a meme cut-in, a zoom, a sound effect). Add `SFX:` lines sparingly.

## Titles

Titles are short, lowercase-leaning, use an ellipsis to tease, and state the stakes or the absurdity: "X is being rewritten in Rust...", "Cheaters are breaking the technical interview... how?", "[Company] drops ban hammer on [Company] over mean tweet". For quick explainers, a plain "[Tech] explained fast" or "[Tech] in 2 minutes" pattern works. Do not reuse another channel's series names.

## Boundaries

- Do not imitate a real person's identity or claim the script is by anyone but the user. Write in the style, as the user's own work.
- Do not use another channel's segment names, series titles, catchphrases or stock sign-offs. Use generic format names and the user's own sign-off.
- Do not copy lines from real videos. The study notes paraphrase patterns on purpose. Make fresh jokes.
- Do not invent facts, quotes, statistics, or incidents.
