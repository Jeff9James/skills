# skills

All the SKILL.MDs me and my agents use.

## canvas-art-pipelines

Use when generating artwork as code (p5.js sketches), especially with third-party
canvas libraries like [p5.brush](https://github.com/acamposuribe/p5.brush), or when
verifying canvas renders headlessly.

- [`canvas-art-pipelines/SKILL.md`](canvas-art-pipelines/SKILL.md) — main skill: paint-in-draw rule for WEBGL, headless pixel verification, CDN/file:// pitfalls.
- [`canvas-art-pipelines/references/p5-brush.md`](canvas-art-pipelines/references/p5-brush.md) — verified p5.brush quirks (large-circle crash, broken custom vector fields, prefix rules) and a known-good scene recipe.

## Jeff9James Image-making taste

The Jeff9James Image-making taste house visual style - warm paper grounds, ASCII / binary / dot-matrix / halftone textures, cropped collage fragments, instrument-style metadata, one hot accent colour, grotesk + serif + mono type. Use this skill whenever the user asks for ANY image, poster, social tile, announcement graphic, hero or landing visual, slide deck, pitch deck, brand board, cover, case-study image, one-pager or UI / product shot - especially for AI, robotics, defense, industrial, deep-tech, developer-tool or research brands - or says "in my style", "our style", "Jeff9James Image-making taste style", "the usual look", even if they never name the style. Also use it to critique or restyle an existing visual so it matches. Do not use it for photo-realistic scenes, children's or playful illustration, or when the user names a different style.

- [`Jeff9James Image-making taste/`](Jeff9James%20Image-making%20taste/)

## thribb-video

Use when asked for an explainer video, an animated math or science explanation, or a script and storyboard, in a teaching style studied from the 3Blue1Brown channel. Original wording and visuals only.

- [`thribb-video/SKILL.md`](thribb-video/SKILL.md) - main skill: concrete-first openings, honest simplification, motivated notation, color-bound equations, one persistent diagram.
- [`thribb-video/references/evidence-and-coverage.md`](thribb-video/references/evidence-and-coverage.md) - what was and was not reviewed when the method was studied.

## thribb-notes

Use when asked for illustrated notes, a lesson page, or a written companion to a video, in the same studied style. Original wording and figures only.

- [`thribb-notes/SKILL.md`](thribb-notes/SKILL.md) - main skill: concrete seed, pause-and-reveal exercises, figures tied to the prose by color, honest caveats.
- [`thribb-notes/references/evidence-and-coverage.md`](thribb-notes/references/evidence-and-coverage.md) - what was and was not reviewed.

## notebook-notes

Use whenever the user asks for notes, a notebook, chapter notes, revision notes, a summary, a cheat sheet, "notes on X", or "make notes from this video/chapter/link". Writes study notes and whole notebooks in the student's exact personal handwritten style (blue pen on narrow-ruled paper, run-in underlined headings, reasoning chains, worked examples, inline diagrams, zero bullet points) from textbook URLs, YouTube lecture URLs, PDFs or pasted text, in any subject.

- [`notebook-notes/SKILL.md`](notebook-notes/SKILL.md) - main skill: fidelity contract, Notebook-Markdown spec, workflow from source to rendered ruled-page PDF.
- [`notebook-notes/references/style-guide.md`](notebook-notes/references/style-guide.md) - the full style bible derived from 14 real notebook pages.
- [`notebook-notes/references/diagram-recipes.md`](notebook-notes/references/diagram-recipes.md) - how to draw each diagram type in Notebook-Markdown.
- [`notebook-notes/references/source-ingestion.md`](notebook-notes/references/source-ingestion.md) - getting clean text out of YouTube/textbook/PDF sources.
- [`notebook-notes/references/worked-example.md`](notebook-notes/references/worked-example.md) - source excerpt to notes, with the transformation explained.
- [`notebook-notes/scripts/render_notebook.py`](notebook-notes/scripts/render_notebook.py) - Notebook-Markdown to ruled-notebook HTML/PDF/PNG.
- [`notebook-notes/scripts/lint_notes.py`](notebook-notes/scripts/lint_notes.py) - mechanical style lint.
- [`notebook-notes/scripts/get_transcript.py`](notebook-notes/scripts/get_transcript.py) - YouTube transcript fetcher with fallbacks.
- [`notebook-notes/assets/samples/`](notebook-notes/assets/samples/) - the student's 14 real pages + index.

## tastelikeme

Use when the user wants content generated in their own taste, learned from what they save (Pinterest, are.na, X bookmarks, a local folder) and refined by thumbs up/down verdicts, using the [tastelikeme](https://github.com/Unselfisheologism/tastelikeme) CLI.

- [`tastelikeme/SKILL.md`](tastelikeme/SKILL.md) - main skill: pick a source first, vision for images, matching modality, a proactive loop on the user's cadence, specific verdicts, emergent branches (never predefined), distill the rubric when told to stop.

"thribb" is an independent name. These are not official 3Blue1Brown products and make no quality or parity claim.

MIT licensed.

## blank-spec

Use when the user gives a rough or one-line brief for any kind of piece (poster, image, video, UI, writing) and you should interview them into a detailed, checkable spec before building. Uses the `tastelikeme spec` command. Inspired by the [blank-page](https://github.com/StewdioAI/stewdio-skills/tree/main/skills/blank-page) skill from StewdioAI/stewdio-skills, generalized beyond motion graphics.

- [`blank-spec/SKILL.md`](blank-spec/SKILL.md)

## finn-x-blender-mcp

Use when the user types /finn-x-blender-mcp or asks to build a 3D animation, Ricks Clips style short, Roblox/Minecraft Blender story, 4K cutaway/x-ray/map/chart shot, UI widget, or Kurzgesagt/Infographics/Stickman coded animation. Builds 4K 3D animations, motion-graphic widgets, Ricks Clips 2.5D/3D story shorts, Roblox/Minecraft Blender stories, and viral code animations using Blender MCP, Three.js/Remotion, and Claude. Not for editing existing footage, writing standalone scripts, one-off image generation, or ordinary chat.

- [`finn-x-blender-mcp/SKILL.md`](finn-x-blender-mcp/SKILL.md) - loader skill.
- [`finn-x-blender-mcp/FINN-X-BLENDER-MCP.md`](finn-x-blender-mcp/FINN-X-BLENDER-MCP.md) - full router and method.
- [`finn-x-blender-mcp/guide/`](finn-x-blender-mcp/guide/) - style modules and technique handbook.
- [`finn-x-blender-mcp/ricks-clips-studio/`](finn-x-blender-mcp/ricks-clips-studio/) - Ricks Clips studio sub-skill.

Install: `npx skills add Jeff9James/skills --skill finn-x-blender-mcp`

## fireship-video-script

Use when asked for a long-form YouTube script (news breakdown, quick explainer, tutorial, listicle) in fast deadpan dev humor with slang, memes and relatable dev pain. Original jokes only.

- [`fireship-video-script/SKILL.md`](fireship-video-script/SKILL.md) - main skill: format picker, research, cold opens, joke mechanics, self-review pass, output format.
- [`fireship-video-script/references/style-guide.md`](fireship-video-script/references/style-guide.md) - joke mechanisms, slang, structure, era differences.
- [`fireship-video-script/references/formats.md`](fireship-video-script/references/formats.md) - beat templates per format.
- [`fireship-video-script/references/evidence-and-coverage.md`](fireship-video-script/references/evidence-and-coverage.md) - what was and was not reviewed (44 long videos, 13 Shorts).

## fireship-reel-script

Use when asked for a 30-60 second Reel, Short or TikTok script in the same style: bait hook, one real technical idea, pun or twist last line.

- [`fireship-reel-script/SKILL.md`](fireship-reel-script/SKILL.md) - main skill: one-idea rule, hook types, last-line types, self-review pass.
- [`fireship-reel-script/references/short-patterns.md`](fireship-reel-script/references/short-patterns.md) - five short-form patterns, title formulas, worked example.
- [`fireship-reel-script/references/evidence-and-coverage.md`](fireship-reel-script/references/evidence-and-coverage.md) - what was and was not reviewed.

## product-design-psychology

Use when asked to apply design psychology to an interface, to audit a screen, app or launcher for perceptual, cognitive and motivational failures, or to explain why a design that "looks fine" still loses users. Turns all 41 chapters of Wouter de Bres's [Product Design Psychology](https://productdesignpsychology.com/) into checkable findings: what to look for, and the change to make. Every principle keeps its chapter number and URL. Written for refactoring, so each check produces a count, a measurement or a line of code rather than an opinion.

- [`product-design-psychology/SKILL.md`](product-design-psychology/SKILL.md) - main skill: the seven steps, the four gates, all 41 principles by part.
- [`product-design-psychology/references/launcher-audit.md`](product-design-psychology/references/launcher-audit.md) - audit recipes with commands: option counts, stray rows, terminology groups, spacing scale, touch targets, hidden gestures, empty states, interruptions.
- [`product-design-psychology/references/coverage.md`](product-design-psychology/references/coverage.md) - what was read (all 41 chapters, from the site's sitemap) and what was not.

Install: `npx skills add Jeff9James/skills --skill product-design-psychology`

## motion-studio

Use when the user asks for a cinematic 3D shot, product film, motion graphics, launch video, explainer, looping hero animation, game-like scene or "make this clip look real", or wants an existing render to look less fake. Turns one sentence into a finished short film made with code (three.js, Blender, HTML motion, physics, sound): it picks 1 to 3 repos that fit, builds on a deterministic clock, looks at its own frames, fixes the most fake thing, checks the motion with numbers, adds sound and exports an MP4. Not for editing footage that is already shot, and not for AI video generators.

- [`motion-studio/SKILL.md`](motion-studio/SKILL.md) - main skill: the brief, engine and repo choice, the one clock, grey blockout, the look loop, the five motion checks, sound, export.
- [`motion-studio/assets/stage.html`](motion-studio/assets/stage.html) - the `window.studio` page every other file depends on: `seek(t)`, `probe(t)`, `?t=` seeking, seeded random, no dependencies.
- [`motion-studio/scripts/shoot.py`](motion-studio/scripts/shoot.py) - renders stills plus a contact sheet, walks every frame for `probe.json`, renders frames for the export. Drives Chrome headless directly (no playwright install needed). `--scale`, `--software`, `--repeat`, `--loop`, `--frames`, `--query`.
- [`motion-studio/scripts/motion.py`](motion-studio/scripts/motion.py) - the five checks: same `t` twice, speed jumps, contact slide, loop seam, first and last frame.
- [`motion-studio/references/brief.md`](motion-studio/references/brief.md) - the ten-line shot brief, a worked example, the gaps people leave.
- [`motion-studio/references/repos.md`](motion-studio/references/repos.md) - each repo: take it for, leave it when, licence, install, traps, how to drive it frame by frame.
- [`motion-studio/references/fake-list.md`](motion-studio/references/fake-list.md) - what gives away a computer picture, worst first, with the fix for each.
- [`motion-studio/references/motion.md`](motion-studio/references/motion.md) - what the probe numbers mean, what good weight looks like, how to fix a failed check.
- [`motion-studio/references/sound-export.md`](motion-studio/references/sound-export.md) - the four sound layers, generating and measuring audio, the export and the file check.
- [`motion-studio/examples/briefs.md`](motion-studio/examples/briefs.md) - eighteen worked briefs, from a glass buoy in a green swell to a paper strip music box, plus the five entry-point prompts to start from: launch video, cut my footage, 3D loop, score a video, brand kit.
- [`motion-studio/NOTES.md`](motion-studio/NOTES.md) - where the shipped code departs from SKILL.md (it does not use playwright, and should not be made to), and the choices made where the SKILL is silent.

Install: `npx skills add Jeff9James/skills --skill motion-studio`

## video-directory

Use when making a video or a motion piece with code. Four skills: two studios, one channel pipeline, one worked 3D short. Plus one index of every repo the studios build on.

- [`video-directory/opused/SKILL.md`](video-directory/opused/SKILL.md) - opused: the whole motion team in one skill, from shot plan to a finished MP4 with sound, checking its own frames.
- [`video-directory/motion-studio/SKILL.md`](video-directory/motion-studio/SKILL.md) - motion-studio: brief, blockout, look, fix loop on one clock, the five motion checks, sound and export.
- [`video-directory/motion-studio/examples/briefs.md`](video-directory/motion-studio/examples/briefs.md) - eighteen worked briefs plus the five entry-point prompts.
- [`video-directory/shorts-engine/SKILL.md`](video-directory/shorts-engine/SKILL.md) - shorts-engine: the 30 day pipeline for a faceless animated science channel, from Sulfur's article. Which decision to steal from Ricks Clips, Zack D. Films and fern; how to collect and rank the first 10 uploads; the six line script; the timing maths with the worked Lamborghini numbers; the phone gate before rendering; subs per 1,000 engaged views instead of raw views; the four conditions for a longform video; the 30 day calendar; and what the free material does not include.
- [`video-directory/shorts-engine/references/numbers.md`](video-directory/shorts-engine/references/numbers.md) - every figure in the article and its images, with where each came from and the two places the text and an image count different ties.
- [`video-directory/atlas-pitch-drop/SKILL.md`](video-directory/atlas-pitch-drop/SKILL.md) - atlas-pitch-drop: Atlas's free skill, downloaded from atlasscales.app. Builds or remixes a narrated vertical 3D science short with a rigged character, practical props, timed captions and a camera that follows the action. Ships the whole editable three.js project for his 29.8 s film, plus direction, export and citation notes.
- [`video-directory/atlas-pitch-drop/SOURCE.md`](video-directory/atlas-pitch-drop/SOURCE.md) - where that ZIP came from, what is in it, and its licences.

- [`video-directory/REFERENCES.md`](video-directory/REFERENCES.md) - every repo either studio skill links to, one line each: what it does and its licence.

Install: `npx skills add Jeff9James/skills --skill shorts-engine`

Install: `npx skills add Jeff9James/skills --skill atlas-pitch-drop`

## code-only-playbook

Use when the user wants a motion spot, short film, 3D shot or browser game made by code that draws every frame, with no video model. Copy-ready prompts and the working rules from wluha's Opus 5.6 playbook: stills before movement, grey boxes before detail, short pieces with a strict check before the long render, no full human faces in films, one tiny job per agent. Companion to `motion-studio`, which is the build loop; this is how to ask for the piece and how to direct the notes.

- [`code-only-playbook/SKILL.md`](code-only-playbook/SKILL.md) - main skill: the ten rules, the steps from house rules to final check, and every prompt from the thread, verbatim.
- [`code-only-playbook/references/coverage.md`](code-only-playbook/references/coverage.md) - where the prompts came from, how they were retrieved, what was left out.

Install: `npx skills add Jeff9James/skills --skill code-only-playbook`


## finn-ends

Use when asked for an animated explainer video in the Ends style: a one-colour ball pen doodle hero inside a thick-ink, halftone comic world, with a dry second-person story, jokes staged in the picture and a voice timed word by word. Covers the whole job: idea, facts, script, voice, word timing, shot plan, every picture drawn in code, sound, render and checks. Not for editing footage that is already shot, and not for AI video generators.

- [`finn-ends/SKILL.md`](finn-ends/SKILL.md) - main skill: the eight rules that are never broken, setup, the twelve steps in order, what to do when the user is not happy, the files of a film.
- [`finn-ends/references/`](finn-ends/references/) - look, script, shots, engine, sound, checks.
- [`finn-ends/template/`](finn-ends/template/) - the working film: canvas engine, word timing, shot sheets, render, voice, mix.
- [`finn-ends/scripts/new.py`](finn-ends/scripts/new.py) - makes a new film folder from the template.

Install: `npx skills add Jeff9James/skills --skill finn-ends`
