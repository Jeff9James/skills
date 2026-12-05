# Pure-Python print and poster techniques

Distilled from https://fofr.ai/posters-and-album-art-in-python (read 2026-12-01). All code-drawn,
no image models, no photos, no stock textures. Code snippets and full detail live in the private
canon repo note `NOTE_fofr_python_posters.md`; this file is the operational checklist.

## Rendering techniques

1. **Subtractive ink overprint (Beer-Lambert).** Where spot inks cross, multiply absorption
   (`r_min + (paper - r_min) * exp(-optical_density)`) instead of averaging colours. Crossings
   darken on their own; no manual third swatch.
2. **Physical reflectance bounds.** Roll all pixels smoothly into [16, 246] ([18, 242] for album
   sleeves). Zero pure-black or pure-white pixels. Charcoal ink bottoms out near RGB 22.
3. **Procedural paper height field.** Multi-scale cotton-fiber noise lit at 45-48 degrees raking
   light; ink breaks up over the height map. Watercolor: pigment granulates into valleys, dries
   with darker meniscus edges, feathers into damp fibers. Leave 40-50% bare paper.
4. **C2-tapered rotated AM halftone.** Angled circular-dot screens for glows/smoke/soft shade;
   quintic smootherstep `t**3*(t*(6t-15)+10)` tapers dot radius to zero so fades have no cutoff ring.
5. **Exact vector type.** uharfbuzz shaping + fontTools outlines into `skia.Path`
   (`AsWinding(Simplify(path))`); align by `computeTightBounds()`, never font boxes; ~2% cap-height
   overshoot on round capitals (O, C, G, Q, S). Kern from native OpenType pairs, verify true 2D gaps
   with `scipy.ndimage.distance_transform_edt` — never scanline gap minimization (crushes bowls).
6. **Boolean typography with sliver audit.** Cut/invert letters with `skia.Op`
   (`kIntersect_PathOp`, `kDifference_PathOp`); after each cut, `scipy.ndimage.label` and reject
   shards under 400 sq px (8,000 for heavy bold).
7. **Analog film/print passes (HDR float32, in optical order).** Lens blur/PSF, halation blooming
   from highlights > 0.85, film S-curve into [18, 242], clumped luminance-weighted grain (two
   Gaussian scales, strongest in mid-shadows), then print physics (38-110 LPI halftone, photocopy
   fuser streaks, selenium duotone). Rim light: EDT bevel normals + Fresnel along true silhouette
   edges; direct flash falls off 1/r^2.

## Design rules the article converged on

- 2-3 spot inks per sheet; asymmetric grids; wide active bare-paper stretches.
- One typographic gesture per poster; fuse type and image (never title parked above illustration).
- Instant fail on dark stock: WordArt outlines, drop shadows, comic skew, polygon clip-art, one
  repeated centered template.

## Review lessons

- Same-model self-critique scored a failed batch 8.5-9.2; blind cross-model review scored 3-4.
  Always run the independent critic, never only self-review.
- Do not let the critic polish away raw analog mood: automated checks catch broken geometry,
  the user decides which rough textures stay.

## Glyph/ASCII overlay on photo (learned 2026-12-05, motocross remake v7->v8)

- A glyph overlay must be bounded by the subject silhouette, never blanket the frame. Jeff on a
  full-canvas scatter: "the white ascii overlay doesnt match the motorcycle". Build a subject mask
  (planar background fit from border strips, then color-distance threshold), and start glyph runs
  only where per-cell mask coverage times darkness passes a threshold; far background gets zero.
- Runs stay short and broken (2-11 glyphs with multi-cell gaps). Unbroken 15+ chains read as
  generic ASCII texture, not as the reference's structure.
- Off-subject texture lives in a few directional "trail clouds" (gaussian ellipses anchored past
  the subject's motion axis), sparse and short-run, zeroed on the subject itself.
- When re-rendering a layer, never reuse an inpainted background: glyph ghosts survive diffusion
  inpainting. Rebuild flat backgrounds synthetically (planar gradient + low-frequency mottling +
  grain) and composite the subject back with a feathered mask.
