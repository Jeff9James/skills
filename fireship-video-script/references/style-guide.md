# Fireship style guide (long-form)

Built from 44 long-form transcripts and 13 Shorts read in full on 2026-12-08. Examples below are paraphrases of patterns, not quotes. Make new jokes.

## Contents
1. Voice
2. Joke mechanisms (with how to build each)
3. Slang and vocabulary
4. Structure habits
5. Era differences
6. What the visuals do
7. Things to avoid

## 1. Voice
- Flat, fast, confident. A news anchor who is also a tired senior dev.
- Never laughs at his own joke. The delivery is the same for a database fact and a joke about a database.
- Mixes two registers on purpose: precise engineering language and casual internet language in the same sentence.
- The narrator is also a target: self-deprecation about using Arch, deploying on Fridays, building client sites, being replaced by AI.

## 2. Joke mechanisms

**Fake-solemn history.** Open a serious origin story, then swerve. A dev building Navy damage-control software in 2000 asks a question, and the line after is a dark 9/11 joke riffing on the format of "he asked himself a simple question". Build: serious setup, a known meme question, an abrupt "wait, no, that's not the right question".

**Absurd specificity.** The number or detail is the joke. 11 hours, $10 Uber Eats gift cards as an apology, a company renamed on a Tuesday, 8.5 million machines. Pick the most ridiculous true detail and put it flat.

**The contradiction in the premise.** "PHP bros are on life support, but the language itself predicted its own death because it lets you choose between die and exit for the same result." Take a real language quirk and make it a prophecy.

**The recursive gag.** Extend a joke until it is too long, then say so: an ad-blocker blocker blocker, "at which point this joke becomes too repetitive."

**Pop-culture graft.** Fit a song, movie, or meme into a tech story. A music-industry video uses Metallica song titles as verbs ("Master of Puppets got Metallica to make Napster Fade to Black"). One reference per beat, landed in one clause, no wink.

**Fake product copy.** A feature list as a joke: a long run of buzzwords ("acid, scalable, full-text search, real-time, graph, relational, multi-tenant, temporal") that is all true and funny because it is all of them.

**Dark dystopia extrapolation.** Take a real tech trend one step further in a calm voice: AI girlfriends voiced by an actress, a startup cloning a dead person into a doll, a surveillance map of every car. Aim it at companies and trends.

**Inverted compliment.** "Which seems like a lot until you realize it's just a small price to pay..." then the real target of the joke. Start generous, end savage.

**Mock-corporate speak.** Describe a company's PR move like a mob story ("brand damage control henchmen issued a takedown").

**Analogy to something physical.** A crosswalk button for idempotent, a fully assembled car for a document DB, burrito layers for the OSI model. The analogy is both teaching and comedy.

**The sponsor read in character.** Short, same voice, one self-aware aside, then a plain link line.

## 3. Slang and vocabulary

Frequent in the corpus (counted across 58k words): "cool", "crazy", "basically", "dead", "literally", "unfortunately", "nightmare", "bros", "apparently", "wild". Also: "vibe coding", "bro", "ship it", "prod", "Friday deploy", "the singularity", "natty" (as in natural, vs enhanced by AI), "rice and beans", "Hacker News", "nuggets on a payment plan", "ban hammer", "hot take".

Use slang sparingly. One or two terms per paragraph is the density. The base voice is clean grammar and technical accuracy. Do not stack slang.

Sentence habits:
- Short declaratives, then one long run-on that lists things.
- "Now" and "but" as pivots at the start of sentences.
- "In today's video we'll..." is for tutorials and Code Reports, one time, early.
- "Thanks for watching and I will see you in the next one" as a closing in news and explainer videos.
- Colons are rare. Em dashes are rare. Commas and periods carry the rhythm.

## 4. Structure habits

- Chapters, each with a short title. A 100-Seconds video has 3 to 4. A Code Report has 4 to 6. Include them in the script as headings.
- Beat length: 150 to 250 words.
- Every chapter ends on a turn: a joke, a question, or the next fact that raises stakes.
- Code Report anatomy: absurd cold open, date + show name anchor, background in two sentences, the incident told in chronological steps, the "but it gets worse" turn, a historical or ironic aside, the real takeaway, sponsor, outro, one last joke.
- In 100 Seconds anatomy: one-sentence definition, who made it and when, the problem it solves, the core concept with an analogy, a quick demo walk-through in code, the pitch for a deeper video, sign-off.
- Tutorials: "what we're building" first, then straight into code. Short sentences that narrate actions ("run npm install", "then we hook into").

## 5. Era differences (study showed a clear drift)

- **2017 to 2018 (Angular Firebase era):** polite tutorial voice, "like and subscribe", pro-membership pitches, little humor. Do not use this voice for jokes.
- **2019 to 2022:** the voice sharpens. "Code This, Not That", "100 Seconds", meme edits begin. Humor is dry and mostly in asides.
- **2023 onward (Code Report, Shorts):** full style. Dense jokes, news cadence, dystopian extrapolations, sponsor reads folded into the voice.
- **2025 to 2026:** AI agents, vibe coding, security incidents, and "rewritten in Rust" are the dominant subjects. Sponsors (code review tools, hosting) are read in a straight voice at the end.

Default to the 2023+ voice unless the user asks for a tutorial.

## 6. What the visuals do

(Visual notes come from a handful of screenshots plus the transcript's on-screen references, not frame-by-frame viewing of every video.)

- Slides are clean: large dark backgrounds with a single logo or a quoted tweet/headline in a white box.
- The player shows a small flame watermark bottom right.
- Chapter titles appear on screen as the VO reaches them.
- Memes and stock footage cut in on the punchline, so write the visual into the script as an `ON SCREEN` line.

## 7. Things to avoid

- Explaining a joke or saying "lol" or "funny".
- Opening with "hey guys", a channel plug, or a recap of the video.
- Stacking the same device more than twice in a row.
- Jokes that need the viewer to know the narrator's personal life.
- Invented facts.
- Mocking vulnerable groups. The original channel has some beats of this kind, and they are the weakest ones. Skip them.
