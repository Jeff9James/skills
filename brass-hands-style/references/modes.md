# Modes - eight proven layouts

Pick ONE mode per piece. Each recipe lists canvas, palette, layout, type, textures and signature
moves. Colours refer to token names in `assets/tokens.json`. Sizes are given as a share of the
canvas's SHORT side so they survive any export size (1% of short side = 1u).

Contents: 1 Archive collage - 2 Collage + dark card - 3 Technical poster - 4 Mono-ink -
5 Field - 6 Inspect view - 7 Product-metaphor deck - 8 Editorial cards

---

## 1. Archive collage  (announcement tiles, covers, "explore" imagery)
- **Canvas** 4:5 (1080x1350) or 1:1.
- **Palette** ground `bone`; ASCII ink `ascii-gray`; accent `coral` (one panel only); supports `sky-dust` panel, `olive-black` panel, desaturated grey-blue photo.
- **Layout** Full-bleed ASCII terrain field behind everything. On top, 5-6 flat rectangular fragments of unequal size scattered on an invisible 12-col grid, never aligned in rows: (a) coral panel with large serif text overrunning and clipped by the panel; (b) a glitch-split abstract panel (teal / grey / lavender / orange hard colour blocks); (c) a mountain photo split into shifted slices, plus a thin 1-slice sliver of the same photo bleeding off the left edge; (d) sky-blue code panel with scanlines, code cropped mid-line; (e) dark olive panel holding a line-scanned or dot-matrix botanical. At least two fragments bleed off the canvas edge. Overlap order matters: small fragments sit on top of the field, panels never overlap each other by more than ~15%.
- **Type** Serif only inside the coral panel, ~7.5u, tone-on-tone (`#EBD9C4` on coral). Code in mono ~1.1u. No other text.
- **Textures** `bitmap_fx.py ascii --source terrain` (bone ground, ascii-gray); `glitch --vbands 4 --bands 3` on photos; `dots` for the botanical; paper grain 0.03.
- **Signature** Text is cut by its container, but the first ~60% of each line stays readable.
- Working starting point: `assets/template-collage-card.html` (remove the card).

## 2. Collage + dark card  (product launch tile, signup, CTA)
- **Canvas** 1:1 or 4:5.
- Mode 1 as the *background*, toned down (field opacity ~.85, fragments partly hidden), with ONE dark card (`warm-black`) covering ~45% of the canvas, offset left or right of centre, never dead-centre.
- **Card contents** top: grotesk headline 7-8u, 3 lines max, sentence case ending in a full stop; below: one-sentence grey body (`soft-gray`, ~2u); middle/bottom-right: a binary-digit (`--charset binary`) or ASCII rendering of an organic creature (moth, butterfly, tulip) in dim grey, allowed to bleed off the card edge; bottom-left: orange CTA block (`orange-deep`, grotesk 500, flat, no radius). The CTA is the only saturated object on the card.
- Working template: `assets/template-collage-card.html`.

## 3. Technical poster  (numbered series, manifestos, "Poster No. 00X")
- **Canvas** 4:5 (1080x1350). **Palette** ground `paper-cool`, ink `poster-ink`, accent `chartreuse` (tag only).
- **Layout** Six corner-metadata items: three across the top, the identical three mirrored across the bottom; second line of each is indented ~2.5em (`BRAND` / `  DESCRIPTOR`, `POSTER` / `  NO. 004`, `NETWORK` / `  CITY`). A `[004]` tag (chartreuse block, mono-display) sits left, above the title. Title: mono-display, UPPERCASE, left-aligned, 4-5 lines, ~5.5-6.5u, filling the left ~60%. A hairline engraved diagram (sphere with meridians, lettered construction rectangle A B C D, dashed 1px) is cropped by the right edge. Three small mono text blocks sit in the lower half at *different* tops and widths (never a tidy 3-col grid). A 3x3 plot-point cluster at far left. A faint, blotchy dot-matrix field behind the lower right.
- **Type** mono-display for hero, mono for everything else, ~1u micro, +0.08em tracking.
- **Textures** grain 0.03; dot-field 22px pitch masked to a blob.
- Working template: `assets/template-technical-poster.html`.

## 4. Mono-ink  (people, music, culture, campaign posters, LED / OOH)
- **Canvas** 4:5. **Palette** ground `solar-paper`; ink `electric-blue` and its three tints ONLY; the single exception is a 6-block spectrum strip (`spectrum-strip`, ~1.2u tall) at the top-right edge.
- **Layout** Left column (~18% width): 4-5 square photo crops stacked flush, each `duotone` (shadow electric-blue to highlight paper), tight crops (eyes, hair, sun/eclipse disc). From a focal circle (dashed, ~20u) text lines radiate outward / follow circular paths, growing then fading. Straight hairline construction lines run from that circle across the page to a technical diagram (tracker, antenna, lens - drawn in dashed circles + rectangles) at lower right. The lower third is a giant outline wordmark with dotted-node construction (SVG stroke text + small circles at joints). Large numerals ("0113 - 09") bottom-left, coordinates and micro text rows (letter-spaced words) around them.
- **Textures** `duotone`; grain 0.04; no shadows (exception: when presenting as a mockup, stack 2-3 sheets with slight rotation on black and a soft shadow).
- **Signature** Everything is one ink. If you reach for a second colour, don't - use a tint.

## 5. Field  (quotes, philosophy posters, multi-language editorial)
- **Canvas** A-series portrait 1:1.414 (1240x1754). **Palette** the `olive-scale` background (out-of-focus), dots `cream-dot`, amber bokeh `amber`.
- **Layout** Background: a heavily blurred film photograph (olive/black with amber and white bokeh), grain 0.07. Two bitmap botanicals in cream dots (`dots --cell 10 --levels 4`), one upper-left, one lower-right, staggered and partly off-axis. 3-4 small text blocks (3-6 lines each) in grotesk, UPPERCASE, +0.08em tracking, cream, ~1.5u; block positions follow the diagonal between the flowers; the bottom-most block is right-aligned. Corner micro-meta: author/brand top-left, date top-right.
- **Contrast** soft/blurred ground vs crisp hard-edged dots is the whole trick: never blur the dots, never sharpen the ground.
- **Language** Works in any script; set the copy in the user's language.
- No procedural bokeh yet? Blur 6-10 radial-gradient blobs (olive, amber, off-white) with `filter: blur(60px)` over `olive-black`.

## 6. Inspect view  (developer tools, UI case studies, "how it's built")
- **Canvas** 4:5. **Palette** ground `void`; overlay colours from `inspect-overlay`.
- **Layout** A UI screenshot/mock exploded into isometric layers (CSS 3D: `rotateX(58deg) rotateZ(-32deg)`, layers separated along Z). Every layer gets a 1px outline in its role colour, four 5px square corner handles, and a hatched extrusion on the visible side faces. Role colours: nav/chrome `green`, headings `pink`, labels/meta `red`, body `yellow`. Pills (mono 600, ~1.1u, filled role colour, black text) are tied to layers by leader lines and carry real-looking specs: `Inter 13/20 - 530`, `h1#hero-title 528x106 z 189`, `63 x 17`.
- The underlying UI text stays legible at ~50% white, the overlay is the star.

## 7. Product-metaphor deck  (decks, one-pagers, storytelling)
- **Canvas** 16:9 (1920x1080). **Palette** `warm-black`, `cream`, `signal-orange`, one `sky-dust`/light-blue label pill. Slides alternate dark / cream / orange so the deck pulses.
- **Layout** Each slide = ONE physical object that stands for the product concept (email -> envelope, stamp, ticket, folder; payments -> ledger, coin; logistics -> waybill, crate), drawn flat with hairline outlines, plus circular seal/sticker details (the one place a subtle iridescent gradient is allowed) carrying serial text (`CITY - 2026 - STATUS-ONLINE`). Pair it with a half-cropped code/terminal block in mono on the cream slide, a pixel-square glyph (orange/brown squares radiating thin lines) on the dark slide, and a grotesk line of <= 5 words (7-9u) with a 2-sentence paragraph (1.6u).
- **Rule** Repeat the same three colours and the same 2 object types across slides - cohesion comes from the system, not decoration.

## 8. Editorial research cards  (science, research, AI-for-X, reports)
- **Canvas** two 3:4 cards side by side on `gallery` (or one card alone).
- **Card A** a `violet` strip on the left with a giant, cropped, rotated serif wordmark in `lavender` and tiny white mono readouts (`STAGE`, `SPAN 00:05:18`, `RES 0xBEFC`, rows of 2-letter labels); overlapped by a `card-white` card holding large serif body copy (~5u) and a mono caption `FIGURE 1.30`; below it a `salmon` image field of dotted rings (navy + white dots) with small blue squares carrying score tags.
- **Card B** `mint` card: top row = black pill label (`CASUALTY`) + mono breadcrumb + index number + brand; serif headline (~7.5u) in which two or three words are replaced by **inline texture chips** (pink / violet pixel-texture rectangles, `.bh-chip`); a large violet image with green bounding boxes and confidence numbers (`0.96`, `0.84`); a 2-line sans caption at the foot.
- **Rule** Serif for the idea, mono for the instrument, saturated colour only on panels, never on text.
