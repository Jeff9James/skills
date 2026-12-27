# Coverage and sources

What this skill was built from, what was copied, and what was not.

## The source

wluha (@cryptowluha), "Opus 5.6 Playbook: Turn Claude Into Your Motion Design, 3D and Game Studio", posted 22 December 2026.

- Post: https://x.com/cryptowluha/status/2135348319060631932
- The post is a link to an X article, id 2135319159462318080.

## How the text was retrieved

The article body is not in the post text. Two fetches were used:

1. `POST https://xtomd.com/api/markdown` with the post URL. This returned the prose of all ten sections but **dropped every prompt block**, which is why the first pass looked complete and had no prompts in it.
2. `GET https://api.fxtwitter.com/status/2135348319060631932`, which returns the article as structured blocks (`tweet.article.content.blocks` plus an `entityMap`). The prompts live in `entityMap` entries of type `MARKDOWN`, referenced from `atomic` blocks. Reading those gave every prompt verbatim.

Both were fetched 27 December 2026. If the article is edited after that date, the prompts here are the 22 December version.

## What is copied word for word

Every code block in `SKILL.md`:

- House rules (section 02 of the article).
- 12-second motion spot (03).
- Phone-video movement (03).
- 45-second short film (04).
- Overnight run (04).
- 30 to 40 second cartoon with the strict check (04).
- 3D scene, grey boxes first (05).
- Subagent team, one tiny job each (05).
- Browser game (06).
- Webcam as a second control (06).
- Director notes in three piles (07).
- "Make visuals look better." (07).
- The picky-audience snippet (07), which the article points at as a separate post. Copied from that post: https://x.com/alexalbert__/status/2135109365401309225 (Alex Albert, Anthropic).

The failure list in Step 7 comes from the article's section 08, which quotes Theo's post https://x.com/theo/status/2135116259197145310 (sucks at modelling humans, obsession with lighthouses, bad at writing copy), plus the article's own note on taste in ads and max effort.

## What is paraphrased

- The cost figures in "What it costs" are the article's table (section 09), kept as numbers and rounded the same way.
- The Manhattan team numbers in Step 4 are the article's summary of Anmol Tukrel's post.
- The rules list at the top reorders and sharpens the article's own advice; it adds no claim the article does not make.

## What was left out

- The 18 embedded demo posts (the pelican film, the ticket spot, the surfing game, the neon shooter, xQc's mouse, the snow globes, the train comparison, the dinosaur and so on). They are evidence that the results are real, not instructions. IDs, in case they are wanted later: 2135100921264971953, 2135113217105895428, 2135144344218734999, 2135153900714160129, 2135125370705944919, 2135183081891836262, 2135309432024183027, 2135097194029949001, 2135116628467810666, 2135147978532737435, 2135116148907888835, 2135137966590984366, 2135111025188065743, 2135110195638628677, 2135212480498639228, 2135145199773073510, 2135099285721289000, 2135104418165211159.
- The article's closing "what I'd make this week" list (section 10), which is a practice plan rather than a rule.
- The promotional note about doubled usage limits until 3 January. That is time-bound and will be stale.

## Not tested

No piece was built with this skill as part of writing it. The prompts and rules are the article's, not verified by me. The one claim I can vouch for is the retrieval above: the prompts here match the article's own prompt blocks.
