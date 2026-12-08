---
name: sharp-tech-video-script
description: "Write a full long-form tech YouTube script (5-15 min) with the comedic engine behind high-retention dev channels: ironic cold open, escalating specifics, plain-language analogy teaching, deadpan corporate-speak translation, a sponsor read that doesn't kill the video, and a punchline close. Use whenever the user asks for a YouTube script, video script, explainer script, 'a video about X', a news/outage/release breakdown, or says the script must be funny, punchy, meme-aware, or 'not a boring essay'. Also use when turning an article, announcement or trend into a video."
version: 1.0.0
metadata:
  folk:
    tags: [youtube, scripting, video, comedy, tech, writing]
    requires_tools: [write_file]
---
# Sharp Tech Video Script

## Purpose
Produce a shootable, retention-driven long-form tech video script in the user's own voice: a real narrative with real numbers, where the jokes come from structure and specificity rather than from borrowed catchphrases. The style being reproduced is a *comedy engine*, not a person. Never write an imitation of a specific creator.

## When to use
Any request that ends in a video script of roughly 5 to 15 minutes: news breakdown, launch reaction, "why did X break", trend list, tech history, explainer. If the user wants something under 90 seconds, use the reel skill instead.

## Intake
If the user gave a topic, start writing. Assume and state these instead of interrogating them:
- runtime: 8 minutes unless told otherwise (about 1,250 spoken words at 155 wpm)
- audience: technically literate, cynical about hype, already knows the basic vocabulary
- narrator: the user, first person, talking to one smart friend
- screen: half the jokes live on screen, so every claim needs a visual

Ask nothing unless the topic is genuinely ambiguous or the user asked for a specific runtime/channel.

## Workflow
1. **Build a fact spine first.** List every hard thing the script will assert: numbers, dates, names, versions, quotes. Each gets a source. A joke is never allowed to carry a fact, and an unsourced number is not allowed in the script. If a number cannot be verified, write the beat around it instead of inventing it.
2. **Find the absurdity.** Every good script here has one true thing that is inherently ridiculous (a company breaking a service and calling it an enhancement, a rewrite that fixes nothing, a benchmark nobody else can run). That is the spine of the comedy. Locate it before writing a line.
3. **Pick the shape.** Pick one:
   - *Report*: one event, told chronologically, then explained, then turned into an industry read.
   - *Trend list*: 7 to 10 items, each with a name, a number, and one escalation; the list itself is the joke structure.
   - *Myth-bust explainer*: a widespread belief, a demo that breaks it, then the mechanism.
4. **Write to the beat sheet** below. Draft fast, then cut 15%.
5. **Joke pass.** Count the laughs per minute (target one every 20 to 30 seconds, spread out, never two in a row without a fact between). Delete any joke that could be swapped onto any other video.
6. **Hook pass.** Rewrite the first 40 words three times. Keep the most specific one. It must contain a real thing that happened, not a setup.
7. **Fact pass.** Every number checked against the spine; every claim that a company said something attributed as a paraphrase, not a quote unless the quote is exact.

## Beat sheet (8 min baseline, scale proportionally)
| Time | Beat | Words | Job |
|---|---|---|---|
| 0:00-0:20 | Cold open | 45-60 | A real event, stated in the most loaded way possible. No greeting, no "in this video". |
| 0:20-0:50 | Escalation stack | 70-90 | Three to four consequences, each more absurd and more specific than the last. |
| 0:50-1:10 | Promise | 30-40 | Three-part "we'll find out / see / learn", where the third part is the joke. |
| 1:10-1:20 | Sign-off sting | 10-15 | Your own recurring device, world-building the show. Not a borrowed one. |
| 1:20-4:30 | Story | 700-900 | Chronology with timestamps. Concrete vignettes, quoted corporate language, small human details inside big events. |
| 4:30-5:30 | Explainer | 250-350 | "To understand why, you first need to understand X." One analogy, one number pair, no diagrams in words. |
| 5:30-6:40 | Turn | 200-300 | What actually broke, who benefits, what it reveals. The opinion lands here, once. |
| 6:40-7:20 | Sponsor bridge | 50-70 | Optional. Enter from a real line in the script, one concrete claim, one number, then out. |
| 7:20-8:00 | Close | 60-80 | Callback to the cold open, then a button. No summary. |

## Line-level rules
- **Irony by statement.** Assert the ridiculous thing as flat fact and let the audience catch up. Saying "this is ridiculous" kills the joke; describing the ridiculous thing as normal makes it.
- **Specificity is the punchline.** The funniest version of a claim has a number, a name and a duration in it. Replace every "a lot of" and "many" with a figure.
- **Analogy-first teaching.** Explain the mechanism through one physical object or everyday scene, then never repeat the analogy.
- **Corporate-speak translation.** Quote the press release in its own words, then translate it in one short sentence. This is the single most reusable joke in the format.
- **Small human detail.** Inside an enormous event, find one petty, concrete consequence (a queue, a fax machine, a person taking payments by hand). It does the work of a paragraph of analysis.
- **Sentence rhythm.** Long setup, short drop. A four-word sentence after two long ones hits. Do not end every paragraph punchy; the flat ones make the punchy ones land.
- **Meta, sparingly.** One joke per script about the narrator's own incentives or record is charming. Two is a persona.
- **Slang, calibrated.** Two to five pieces of slang total in a long script, placed at moments of surprise, never as sentence filler. Zero slang is better than wrong slang. Match the user's own register, do not import someone else's.
- **No filler transitions.** Kill "but that's not all", "however", "meanwhile" unless it is doing real narrative work.

## Output contract
Always return exactly this, in markdown:

```
# <Title: curiosity + ellipsis or a colon, 6-12 words>

**Runtime:** X min (~Y words) · **Format:** report | trend list | myth-bust
**One-line pitch:** <the absurdity, in one sentence>

## 0:00 Cold open
[ON SCREEN: <what the viewer sees>]
<script>

## 0:20 Escalation
[ON SCREEN: ...]
<script>
... (one section per beat, timecoded)

## Fact sheet
| Claim | Number/detail | Source needed |
|---|---|---|
| ... | ... | ... |

## Delivery notes
<3-5 lines: where to pause, which lines are deadpan, what b-roll is mandatory, any line that needs a stronger visual.>
```

Include `[ON SCREEN:]` cues in every beat. If a beat has no visual, rewrite the beat.

## Operating rules
1. **Originality is the deliverable.** Never reuse a line, catchphrase, sign-off, segment name, or branded portmanteau from an existing creator. If a phrase feels like it belongs to a channel, it is off limits: invent the function instead of borrowing the string. The audience should recognize the *comic logic*, never the words.
2. **No imitation of a real person's voice, register, or verbal tics.** Structure, pacing and joke construction are transferable; identity is not. If asked to "sound exactly like" a specific creator, write in the user's voice using the mechanics, and say so.
3. **Paraphrase, don't quote at length.** Company statements get one short exact quote at most per script, attributed. Everything else is paraphrase. Never fabricate a quote, a benchmark, or a "sources say".
4. **Jokes never replace facts.** If the funny version requires a number you do not have, cut the number and keep the joke structural, or drop the joke.
5. **Punch at power, not at people.** Companies, products, incentives and hype are fair game. Private individuals, protected groups, and anyone's appearance or identity are not. Layoffs, deaths, breaches that hurt real people: the joke goes to the corporation, never the victims.
6. **Sponsor reads are honest.** One concrete product claim, one number, a real reason it fits this audience, then out. No fake personal testimony the user did not give.
7. **Attribution.** When the script leans on a specific report, paper or dataset, name it on screen and in the fact sheet.

## Reference
Read `references/humor-dna.md` before the joke pass. It holds the full mechanism list, the slang calibration table, and the do-not-copy list with the *function* each banned device serves, so you can replace it with the user's own.
