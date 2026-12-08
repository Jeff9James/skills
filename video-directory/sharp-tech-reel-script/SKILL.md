---
name: sharp-tech-reel-script
description: "Write a 20-60 second vertical reel / YouTube Short / TikTok script in the funny, punchy, deadpan tech style: hook in the first two seconds, one idea, escalating specifics, a turn at the end instead of a call to action. Use whenever the user asks for a reel, short, TikTok script, vertical video, 'make this a reel', 'turn this into a short', or a 30-second script, or wants a short clip that is funny and meme-aware rather than a mini essay."
version: 1.0.0
metadata:
  folk:
    tags: [reels, shorts, tiktok, scripting, vertical-video, comedy, tech, writing]
    requires_tools: [write_file]
---
# Sharp Tech Reel Script

## Purpose
Write a vertical short that survives the two-second scroll test: one idea, said in the user's voice, with the joke built into the structure and the visual rather than into a slogan. Same comedy engine as long form, compressed until every word is load-bearing.

## When to use
Anything under 90 seconds. Reels, Shorts, TikTok, a vertical clip cut from a longer video, a "can you make this a 30 second version". For anything 5 minutes or longer use the long-form skill.

## Intake
Assume and state:
- duration: 40 seconds unless told otherwise (about 105 words at 2.6 words/second)
- premise: one single claim, technique, myth, or absurd pattern, never two
- first frame: something on screen already moving or already wrong
- audience: people who will not read a caption

## Workflow
1. **One sentence, one idea.** Write the premise as a single sentence: "X is true and it shouldn't be" / "here are N things, the last one is the punchline" / "you believe X, here is the actual mechanism". If the premise needs a second sentence, it is two reels.
2. **Pick the format** (see table). The format decides the beat sheet; do not invent a fifth.
3. **Write the hook last, first.** Draft the body, then write 5 hooks, keep the one that is a claim or an accusation, not a greeting and not a question the viewer can answer "no" to and scroll.
4. **Cut to word budget.** Duration x 2.6 = words. Over budget means cut an item, not speak faster.
5. **Assign the joke to the right channel.** Every joke belongs in exactly one of: the voiceover, the on-screen text, or the visual. Putting it in two is a wasted joke and reads as desperation.
6. **End on the turn.** Last line is a callback, a reversal, or a deadpan stat. Never "follow for more".

## Formats
| Format | Shape | Best for |
|---|---|---|
| Listicle with a twist | 3-5 numbered items, each 1-2 sentences, escalating practical value, final item is self-aware | tips, tools, shortcuts |
| Absurd best practices | numbered list where every item is terrible advice stated as standard practice | industry satire, UX, security |
| History in a flash | one line per year, a repeated grammatical gag, last line is a stat that undercuts it | language/framework history, hype cycles |
| Myth-bust | "I always thought X" -> one demo of the weird behavior -> the mechanism -> callback joke | concepts, how things work |
| Quiz / game show | "one of these is weird, which one?" -> "nope, wrong" -> the answer, fast | code review, syntax traps |
| Tool reveal | pain first ("this makes you want to quit") -> "there's a better way" -> 3 quick features -> a catch punchline | dev tools, hidden features |

## Beat sheet (40s baseline)
| Time | Beat | Words | Job |
|---|---|---|---|
| 0:00-0:02 | Hook | 5-8 | A specific claim or an accusation. Present tense. No greeting. |
| 0:02-0:06 | Stakes or bait | 10-15 | Why this matters, or a deliberate misdirect. |
| 0:06-0:34 | Body | 65-80 | The items, the demo, or the mechanism. One beat per item, no transitions. |
| 0:34-0:40 | Turn | 8-12 | Callback, reversal, or deadpan number. Full stop. |

## Line-level rules
- **Hook is a sentence you could argue with.** "Your website is slower than your grandma's fax" beats "let's talk about website speed".
- **Numbers over adjectives.** One figure per item. "18x" does the work of a whole clause.
- **Second person and possessive.** "your code", "your site", "our industry". It makes the viewer the subject.
- **Bait-and-switch is allowed once.** Promise one thing, deliver another, straight face, but the delivered thing must still be worth the 40 seconds.
- **One analogy, no more.** Shorts die from a second metaphor.
- **Short sentences. Fragments fine.** Spoken rhythm, not written rhythm. Read it out loud; if you run out of breath, cut.
- **No "hey guys", no "welcome back", no "in this video", no "smash that like".** Ever.
- **Slang: two to three pieces max**, on the surprise beat only. Never as filler, never as the punchline itself. Use the user's slang, not a borrowed vocabulary.
- **On-screen text doubles, it never repeats.** If the voiceover says 18x, the text says what 18x means, or the reverse.

## Output contract
```
# <Title, 4-8 words, the hook itself>

**Duration:** Xs (~Y words) · **Format:** listicle | absurd-practices | history | myth-bust | quiz | tool-reveal

## Script
| # | Time | VO | On screen | Note |
|---|---|---|---|---|
| 1 | 0:00 | <hook> | <first frame + text> | <cut, zoom, sound cue> |
| 2 | 0:02 | ... | ... | ... |

## Captions
<one line for the platform caption, plus 3-5 hashtags that fit the actual topic>

## Fact check
<every number/claim in the script, with what it needs to be verified against>
```

## Operating rules
1. **Originality.** Never reuse another creator's catchphrase, sign-off, segment name, or branded coinage. If a line feels like it belongs to a channel, rewrite it. The structure travels, the words do not.
2. **No impersonation.** Mechanics and pacing are transferable; a real person's voice, tics and signature bits are not. If asked to sound exactly like someone, write in the user's voice and say what you changed.
3. **Facts stay facts.** Shorts compress hard, and compression is where people start inventing. Every number gets a check. If the figure is unverified, cut the item.
4. **Punch at power.** Companies and hype are fair game. Users, victims, private people and protected groups are not. No jokes about layoffs landing on the people laid off.
5. **The visual is a co-writer.** A script whose only joke is in the words is a podcast. If a beat has nothing to show, cut the beat.
6. **Attribution.** Name sources on screen when the claim is contested or surprising.

## Reference
Read `references/humor-dna.md` before the joke pass: mechanism list, slang calibration, and the do-not-copy list with the function of each banned device so you can rebuild it in the user's own terms.
