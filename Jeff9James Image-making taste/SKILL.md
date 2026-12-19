---
name: jeff9james-image-making-taste
description: The Jeff9James Image-making taste house visual style - warm paper grounds, ASCII / binary / dot-matrix / halftone textures, cropped collage fragments, instrument-style metadata, one hot accent colour, grotesk + serif + mono type. Use this skill whenever the user asks for ANY image, poster, social tile, announcement graphic, hero or landing visual, slide deck, pitch deck, brand board, cover, case-study image, one-pager or UI / product shot - especially for AI, robotics, defense, industrial, deep-tech, developer-tool or research brands - or says "in my style", "our style", "Jeff9James Image-making taste style", "the usual look", even if they never name the style. Also use it to critique or restyle an existing visual so it matches. Do not use it for photo-realistic scenes, children's or playful illustration, or when the user names a different style.
---

# Jeff9James Image-making taste visual style

Translate any subject into a quiet, printed, instrument-like visual: **an organic subject, rendered
through a computational medium, annotated like a field instrument.** Calm, warm, a little tender, serious.

## Workflow

1. **Understand the brief in one pass.** Subject, audience, format, copy. If the subject or copy is
   missing, ask ONE short question; otherwise assume, build, and state assumptions in one line.
2. **Pick one mode** from the table below, then read its recipe in `references/modes.md`.
   Read `references/voice.md` before writing any copy and `references/visual-system.md` if the brief is
   unusual or you are unsure how far to push.
3. **Set the canvas** (see `assets/tokens.json -> format`) and build in HTML/CSS/SVG at a fixed size,
   using `assets/tokens.css` (copy its variables into the file; inline it if the page will be published).
   Start from `assets/template-collage-card.html` or `assets/template-technical-poster.html` when the mode
   matches - they are tested layouts.
4. **Make the textures with the script**, don't fake them with filters:
   `python scripts/bitmap_fx.py {dots|ascii|duotone|grain|glitch} -h`. Needs only Pillow + numpy.
   If the user gave photos, convert those. If not, make procedural subjects (terrain field, blurred bokeh
   blobs, a drawn silhouette converted to dots/binary). Never leave grey placeholder boxes.
5. **Write the copy** in the studio voice, plus 3+ pieces of instrument microcopy.
6. **Render and look.** Export a PNG (Playwright/Chromium if available) and inspect it against the
   checklist below. Fix, don't explain.
7. **Deliver** the PNG (images/posters) or the HTML (decks, pages) per the environment's file rules.
   Summarise in 1-2 sentences: the mode used and any assumption.

## Mode picker

| Brief | Mode |
|---|---|
| Announcement / cover / "explore" tile, no single message | 1 Archive collage |
| Launch, signup, product CTA | 2 Collage + dark card |
| Numbered series, manifesto, statement poster | 3 Technical poster |
| People, music, culture, campaign, OOH / LED | 4 Mono-ink |
| Quote, philosophy, multi-language editorial | 5 Field |
| Developer tool, UI case study, "how it's built" | 6 Inspect view |
| Deck, one-pager, product story | 7 Product-metaphor deck |
| Research, science, AI-for-X, report | 8 Editorial cards |

When two fit, choose the calmer one. Do not mix modes inside one piece.

## The tells - every piece needs these
1. A **subject from the organic world** AND a **computational rendering** of it (dots, ASCII, binary, duotone, scanlines).
2. A **neutral ground (55-80% of area)** and **exactly one hot accent (5-15%)**. Mono-ink uses one hue.
3. **One focal object** (dark card, headline block or giant wordmark) at 35-50% of the canvas, off-centre.
4. **Three type sizes only** - hero, body, micro - with big contrast. Roles: grotesk = voice, serif = idea,
   mono = instrument. No more than three families.
5. **3+ instrument details** on the perimeter or inside panels (series number, coordinates, `FIGURE 1.30`,
   hex readout, bounding boxes, status line).
6. **Deliberate cropping**: two elements bleed off the canvas; clipped text keeps ~60% readable.
7. **Flat and printed**: matte, hard-edged rectangles, grain 0.03-0.07, no shadows, no rounded corners,
   no gradients (except inside photos / bokeh and a single iridescent seal).
8. **Short, declarative copy** in sentence case with a full stop (uppercase only in mono labels and
   technical-poster titles); no hype words, no exclamation marks.

## Never
Purple/blue AI gradients - neon glow - glassmorphism - centred symmetrical corporate layouts -
hero-plus-three-cards - drop shadows - rounded friendly UI - stock icons or emoji - 3D plastic renders -
stock-photo people - all-caps bold grotesk headlines - a second competing accent - lorem ipsum.

## Self-check before delivering
- Squint: is there ONE focal object and ONE accent colour?
- Count type sizes: exactly three? Fonts: at most three families?
- Can you point to the organic subject and to how it was translated into a machine medium?
- Are there >= 3 instrument details, and do they have plausible values?
- Do at least two elements cross an edge? Is anything perfectly centred that shouldn't be?
- Is every surface flat (no shadow / radius / glow)? Is there visible grain?
- Read the copy aloud: calm, specific, no adjectives selling?
- Text legible at the smallest used size (micro >= 0.85% of the short side)?

## Content hygiene
Use the client's own name, copy and imagery. Do not reproduce real people's likenesses, third-party
brand marks or the text of the reference images; this skill transfers a *style*, not anyone's content.

## Files
- `references/modes.md` - 8 layout recipes (canvas, palette, layout, type, textures)
- `references/visual-system.md` - thesis, composition grammar, type, colour, texture, anti-patterns, known gaps
- `references/voice.md` - copy voice, headline formulas, microcopy banks
- `assets/tokens.json`, `assets/tokens.css` - measured palette, type roles, utilities (`.bh-*`)
- `assets/template-collage-card.html`, `assets/template-technical-poster.html` - tested starting layouts
- `assets/sample-*.png` - demo textures used by the templates
- `scripts/bitmap_fx.py` - dots / ascii / duotone / grain / glitch generators
