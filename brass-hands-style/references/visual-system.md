# Visual system - the rules under the modes

Contents: Thesis - Subject matter - Composition grammar - Typography - Colour - Texture and image
treatment - Instrument vocabulary - Anti-patterns - Known gaps

## Thesis
Every piece stacks three layers. Missing one makes it generic.

1. **An organic or analogue subject** - tulip, orchid, mountain ridge, moth/butterfly, eclipse, globe,
   a human eye. Things that were here before computers.
2. **Rendered through a computational medium** - ASCII, binary digits, dot-matrix, halftone, dither,
   scanlines, slice-glitch, duotone, code. The subject is *translated*, not decorated.
3. **Annotated like an instrument** - corner metadata, serial numbers, coordinates, hex readouts,
   figure captions, bounding boxes with confidence scores. The piece looks like it was printed by a system.

The feeling to hit: an archive of field instruments in a quiet, warm, printed world; serious, calm,
a little tender. Never loud, never "techy neon".

## Subject matter
| Use | Treatment |
|---|---|
| Botanicals (tulip, orchid, petals) | cream dot-matrix on dark, or line-scan greyscale in a dark panel |
| Mountains / ridges / sky | desaturated, cool-shifted, split into shifted slices |
| Moth / butterfly / small creature | binary or ASCII digits in dim grey on black |
| Sun / eclipse / lens | single-ink duotone disc |
| Globe / sphere / geometry | engraved hairline diagram, dashed, with lettered construction lines |
| Terrain / "weather map" | procedural ASCII field (`ascii --source terrain`) |
| Objects that stand for the product | flat envelope, stamp, ticket, folder, ledger |
| People | tight crops (eyes, hair), duotone only, never a full smiling stock portrait |
No stock-photo people, no 3D blobs, no mascots, no emoji, no isometric office illustrations.

## Composition grammar
- **One focal object** (a dark card, the headline block, or the giant wordmark) covering 35-50% of the
  canvas. Everything else is supporting fragments.
- **Asymmetry on an invisible grid.** Place on a 12-col grid, then break it: stagger tops, vary widths.
  Never centre the focal object on both axes.
- **Bleed and crop.** At least two elements cross the canvas edge. Text may be cut by its own panel or
  by the canvas, but keep ~60% of the sentence readable.
- **Scale contrast, three sizes.** Hero (6.5-9.5u), body (1.8-2.6u), micro (0.85-1.2u). Avoid the middle.
- **Fragments, not frames.** Panels are flat hard-edged rectangles. No rounded corners, no shadows, no
  borders (hairline *diagram* strokes are fine). Panels overlap by <= ~15%.
- **Metadata at the edges.** 3+ micro items on the perimeter (corners, margins). Mirror top/bottom when
  the layout is calm; scatter them when the layout is dense.
- **Negative space is a material.** Dense modes (collage) get one calm area; calm modes (technical
  poster) get one dense area (the dot field or diagram).
- **Margins** ~3.3u on poster edges; micro text sits inside them.

## Typography
Three roles, never more than three families per piece (see `assets/tokens.json`).
- **Grotesk** (Inter Tight / Neue Haas-like): headlines and UI. Weight 500, tracking -0.04em, leading
  ~0.98, sentence case, ends with a full stop. Never bold, never all-caps.
- **Serif** (Newsreader / Tiempos-like): the human voice - research statements, quiet paragraphs, big
  cropped quotes. Weight 400, leading ~1.05-1.1, tone-on-tone against its panel when decorative.
- **Mono** (IBM Plex Mono / Geist Mono): metadata, captions, code, pills. UPPERCASE for labels with
  +0.08-0.1em tracking; as-written for code. A squared mono-display is allowed as the hero on technical
  posters only.
- Details that carry the look: staggered second-line indents in metadata; `[004]` bracket tags;
  inline texture chips replacing words in a headline; text on circular paths in mono-ink pieces;
  numerals set huge (`0113 - 09`).
- Body text is short: 1-3 sentences, <= 25 words each.

## Colour
- **Formula**: neutral ground 55-80% + ONE hot accent 5-15% + muted atmospheric supports (dusty blue,
  olive, grey). Mono-ink pieces use one hue and its tints.
- **Accent behaviour**: flat blocks or single chips (coral panel, orange CTA, chartreuse tag, violet
  strip). Never as a text colour on a coloured ground except tone-on-tone serif.
- **Grounds are warm** (`bone`, `cream`) or cool-paper grey (`paper-cool`), or warm black. Never pure
  `#FFFFFF` / `#000000` backgrounds (solar-paper `#FEFDF8` and void `#08070C` are the extremes).
- Palette recipes per mode: `assets/tokens.json -> color.palette_recipes`.

## Texture and image treatment
| Look | Command / technique |
|---|---|
| Bitmap botanical | `bitmap_fx.py dots IN OUT --cell 8..12 --levels 4 --floor .15 --ink light|dark` |
| ASCII terrain ground | `bitmap_fx.py ascii --source terrain OUT --size WxH --fg ascii-gray --bg bone` |
| Binary creature | `bitmap_fx.py ascii IN OUT --charset binary --cols 64..90 --contrast 1.6..2.4` |
| Single-ink photo | `bitmap_fx.py duotone IN OUT --shadow electric-blue --highlight solar-paper` |
| Split / sliced photo | `bitmap_fx.py glitch IN OUT --vbands 4 --bands 3 --max-shift 50` |
| Line-scan / CRT panel | `glitch --lines 3 --line-alpha .35` or CSS `.bh-scan` |
| Paper / film grain | `bitmap_fx.py grain` (0.03 paper, 0.07 film) or CSS `.bh-grain` |
| Bokeh ground | blurred radial blobs, `blur(60px)`, then grain 0.07 |
Everything reads *printed*: matte, slightly rough, a little photocopied. No glow, no gloss, no glassmorphism,
no lens flare (real blurred bokeh is fine), no gradients except inside photos/bokeh and the one iridescent seal.

## Instrument vocabulary (use 3+ per piece)
`POSTER NO. 004` - `[004]` - `FIGURE 1.30` - `STATUS: ACTIVE` - `FIELD OP: NEW YORK` - `SPAN 00:05:18` -
`RES 0xBEFC` - `55 30'59.47"N / 12 47'27.64"E` - `06/27` - `REV 2.1` - `SECTOR 7` - lettered vertices A B C D -
bounding boxes with `0.96` scores - dimension tags `528x106` - layer tags `z 189` - serial seals.
Invent plausible values; never leave them as obvious lorem ipsum.

## Anti-patterns (instant "not us")
- Purple/blue AI gradients, neon glow, glassmorphism, aurora blobs.
- Centred symmetrical corporate layouts; hero + three feature cards.
- Rounded friendly cards, drop shadows, soft UI.
- Stock icons, emoji, 3D plastic renders, cartoon mascots.
- All-caps bold grotesk headlines; exclamation marks; marketing adjectives.
- A second accent colour fighting the first.
- Sharp, glossy photography with full saturation.
- Text perfectly fitted inside every box (the cropping is deliberate).

## Known gaps (update when you add references)
- Built from 8 reference images. Palette is measured; **font identities are visual guesses** - swap in
  the studio's exact fonts in `tokens.json` / `tokens.css` once known.
- The site brasshands.com carries more imagery than could be read when this skill was written (only its
  copy and structure were available). Add 10-20 more stills to `references/` and re-derive rules marked
  "estimated" (e.g. `inspect-overlay.yellow`).
- No motion rules yet (site has video). When added: slow, mechanical, stepped (12-15 fps feel), no easing bounce.
