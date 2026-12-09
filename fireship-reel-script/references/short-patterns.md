# Short-form patterns (fast deadpan dev humor)

Built from 13 Shorts read in full on 2026-12-08, with titles such as a FAT32 yo-mama joke, a "client got faded" payment poison pill, an image-format comparison, a memory-leak explainer, an AST explainer, 0.1+0.2 floating point, a Linux tips list, a CrowdStrike clown-site news blast. Examples are paraphrased.

## Contents
1. Measured traits
2. Pattern A: bait-and-explain
3. Pattern B: tip list
4. Pattern C: story gag
5. Pattern D: news blast
6. Pattern E: fake interview
7. Title formulas
8. Voice and slang
9. Visual notes

## 1. Measured traits
- Length: roughly 100 to 190 words per Short, about 40 to 60 seconds.
- Open: within the first sentence there is either a joke, a personal catastrophe, or a non-tech bait.
- Middle: 4 to 8 sentences of real technical content, one fact each.
- Close: a pun or twist in the last sentence in most Shorts. No call to action in any of the ones read.
- Chapters sometimes appear as on-screen titles even in a short (the AST and the juggling Shorts had them).

## 2. Pattern A: bait-and-explain
1. Hook line from a joke or a different domain.
2. The pivot: "but" or "now here's...".
3. Real explanation in 4 to 6 sentences: definition, why it exists, one example.
4. Last line puns on the topic.

Example shape: the FAT32 short opens with a yo-mama joke, tells the viewer "if you don't get that joke", then runs a fast tour: lookup table, FAT, FAT32, exFAT, NTFS, APFS, ext4, and ends with "file this away in the file system you call your brain".

Shape of a tools short: "Are you [symptom]? It sounds like [diagnosis]. Here is the panel, here is the graph line to look at, here is the next tab. Now it's up to you to fix it."

## 3. Pattern B: tip list
Hook with a non-tech trick. "Here are five [X] tricks that will change your life if you are a [role]." One sentence and one command per tip. Use numbers as on-screen titles. Ending stays flat or adds a last pun.

## 4. Pattern C: story gag
Mini-story in first person, 6 to 8 sentences: a catastrophe, a calm "I have a very particular set of skills" movie-line graft, a clever technical revenge or hack (the opacity poison pill), a tidy final image ("replaced with a friendly gaming reminder"). The technical bit is real and shown in code on screen.

## 5. Pattern D: news blast
Open on the absurd fact. "You guys remember when [event]?" Then chain of consequences, each with a number (8.5 million machines, 45% stock drop, $10 gift cards). Last line is a dark, flat extrapolation or an aimed jab at the company ("if you care about [company]'s feelings, please...").

## 6. Pattern E: fake interview
"Interviewer: what is X. You: [straight, fast explanation with analogies, like finding nouns and verbs in a sentence]." End on the flat last fact. On-screen chapter titles can mark the steps.

## 7. Title formulas
- Pun on a famous phrase or meme: "client got faded, I got paid", "real eyes realize AI lies", "I've become my own arch enemy".
- Question: "Why do computers suck at math?", "Is your memory leaking?"
- "WTF is X?" / "X vs Y vs Z".
- Number + claim: "5 life-changing Linux tips".
- Short, lowercase-leaning, ellipsis for tension.

## 8. Voice and slang
Same deadpan as the long form, with less setup. Typical words: "cool", "crazy", "literally", "basically", "nightmare". Use pop-culture grafts (a famous thriller monologue, a viral phrase, a famous comedian). One per reel.

Sentence rhythm: a run-on setup, then a one-line sting. Long list, then short punchline.

## 9. Visual notes
Based on a few screenshots and the transcripts' on-screen references, not frame-by-frame viewing of every Short:
- Code, dev tools panels, or a single logo on a dark background.
- A meme cut or a stock clip on the punchline.
- On-screen titles for chapters.
- Subtitles are probably burned in, so keep words short and sentences small.

## Worked example (fresh, not from the corpus)

Topic: idempotency.

TITLE: press the crosswalk button 40 times, see what happens
HOOK: "Pressing the elevator button 40 times doesn't make it come faster, and your API should work the same way."
1. VO: "Pressing the elevator button 40 times doesn't make it come faster, and your API should work the same way." ON SCREEN: a hand mashing a button.
2. VO: "That's called idempotency: calling something many times has the same effect as calling it once." ON SCREEN: title "IDEMPOTENT".
3. VO: "Setting a user's email to a new value is idempotent. Appending an item to a list isn't, because every click makes the list longer." ON SCREEN: two code snippets, one green check, one red x.
4. VO: "Now imagine that second one is your payment endpoint and your user has bad wifi." ON SCREEN: a spinning loader.
5. VO: "The fix is an idempotency key: the client sends a unique ID, and the server remembers it and ignores the repeats." ON SCREEN: header `Idempotency-Key: 8f2c...`.
LAST LINE: "Do that and your customers will only get charged once, which is somehow still the worst thing you can do to a subscription company."
