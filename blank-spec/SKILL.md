---
name: blank-spec
description: "Turn a rough idea for ANY piece (poster, image, video, UI, writing) into a detailed, checkable spec by interviewing the user, before you build anything. Use when the user gives a one-line brief, says 'make me X' with few details, asks you to recreate something from a text description, asks 'what is missing from this brief', or when a past attempt failed because the brief was vague. Uses the tastelikeme CLI (`spec` command). Inspired by the blank-page skill from StewdioAI/stewdio-skills."
---

# blank-spec

Inspired by the [blank-page](https://github.com/StewdioAI/stewdio-skills/tree/main/skills/blank-page) skill by Stewdio (Blake Shao), which expands a one-line motion brief into a full prompt. This skill keeps that idea (the blank page is the hard part, so you draw the brief out of the user instead of guessing) and drops the motion-graphics limit: it works for any kind of piece. It also keeps blank-page's rules that a brief is references plus concrete mechanisms, and that adjectives are not instructions.

You are the interviewer. The CLI holds the slots and checks completeness. It never calls a model.

Run it as: `tastelikeme --json --non-interactive spec <action>`

## Why this exists

Words lose shape. A brief like "a poster of the road to Emmaus, nice and painterly" gets you a generic poster. A spec that says where each thing sits, how big it is, what color it is and how its edge looks gets you the piece. Most misses come from slots the user never filled and you silently filled with a default.

## Procedure

1. **Pick the kind.** `poster`, `image`, `video`, `ui`, `writing`, or `generic`. If the piece mixes kinds, use the one that carries the most risk and add the other's slots by hand.
2. **Read what you already have.** Run `tastelikeme brief --request "<idea>"` if a taste store exists. Open the images it lists. Taste answers many slots (look, palette, edges) without asking. Mark those as proposed, not decided.
3. **Get the questions.** `spec questions --kind <kind>`. These are the slots.
4. **Create the file.** `spec new --kind <kind> --title "<short title>"`. It writes `<store>/specs/<slug>.md`.
5. **Fill what the user already said.** Put their own words in the slots. Do not paraphrase into adjectives.
6. **Ask for the rest, in small rounds.** At most 4 questions per round. Lead each with a proposed answer from the taste store or your best option, so they can say "yes" or correct it. Ask the slots that decide the result first: look, subject, composition, then text. Never ask something the user already answered or the store already shows.
7. **Pin every slot to something checkable.**
   - Look: name one aesthetic and point at a real thing. Never blend two.
   - Camera: the viewpoint by name (front elevation, 3/4 view, top-down, eye level), the horizon height as a percent of the image height, and which way the main planes recede. A flat front elevation and a 3/4 view of the same building are different pictures. Never leave it to a default.
   - Outlines: one of three, per element: none (colour masses only), hairline ink on named details only (give the weight as a percent of width), or a heavy outline on every shape. Say which elements get lines.
   - Rendering: vector-flat (hard edges, no grain) or textured (grain, stipple, misregistration, paper). Pick one per layer and give the grain size. Never blend the two without saying where.
   - Size and place: percent of width or height, or a named grid cell.
   - Color: hex or a plain color name, plus which one dominates.
   - Palette share: the percent of the picture each colour covers, in descending order, and where each sits ("sky 12% top-left"). Same hexes in different proportions read as a different piece.
   - Edges and texture: crisp, torn, grainy, waxy, soft, per element.
   - Figures: pose, outline shape, proportions, hands, feet. Say how the outline should wobble.
   - Text: the exact words, size, position, and where it must not go.
   - Motion: describe the mechanism ("the page is peeled from a corner"), not the adjective ("editorial").
8. **Write the checks.** Under `## checks`, 3 to 7 yes/no lines a stranger could tick on the finished piece ("staff is a separate thin line from hand to ground", "no text cut mid-word at the edge").
9. **Put dislikes in `keep_out`.** Every past dislike the user stated for this kind of piece becomes a line there.
10. **Run the gate.** `spec check --file <path>`. It exits non-zero and lists every empty slot, `[?` marker, vague word (nice, clean, modern...) and measurable slot with no number. Ask the user about each problem, fix the file, rerun. Do not build until it says ready.
11. **Decide the medium per element, before building.** In the build prompt, explicitly name the medium for each element: `ai img gen`, `code2img`, and/or `photocraft`; do not leave the choice implicit. `spec plan --file <path>` (a passing `check` also prints its summary). It flags elements code alone cannot draw (oil painting, photographic content, realistic skin, fabric folds, naturalistic anatomy, real camera looks) and elements that suit code (flat shapes, silhouette, type, halftone, torn paper). A spec can pass every completeness check and still silently demand a painting. If the plan flags image or video generation, say so to the user before building and apply their rules for AI generation (they may ban it, or allow it only for some content). Build each element in its medium and composite. Never let a code-only habit flatten a painterly element into a placeholder shape.
12. **Show the spec once.** Reply with the spec in a short form and the 1 or 2 real forks you chose a side on. The user can veto. Do not pitch or explain the method.
13. **Build from the spec only.** Do not add elements it does not name. If you hit a missing detail while building, stop and add it to the spec by asking.
14. **Verify against the checks, not a reference.** After each render, tick every line under `## checks`. Fix failures before showing the user. If you use `tastelikeme gap`, log each failed check as a gap.
15. **Keep parts.** When a piece is liked, save its reusable parts (a hooded head, a torn edge, a halftone, a stacked-text block) as code or files next to the spec. The next spec for the same kind starts from them.
16. **Turn dislikes into rules.** When the user rejects a piece and says why, add a line to that kind's `keep_out` in your next spec and tell them the rule you recorded.

## When the user hands you a reference image

A reference fills slots, it does not replace them. Before drawing, read it for the four slots that get silently defaulted most: camera, outlines, rendering (vector vs textured) and palette share. Write each into the spec in plain words and numbers, then check your first render against those four lines first. A piece that matches the content but not these four will read as "so off".

## Measure the reference, do not eyeball it

A reference gives you numbers, not adjectives. Sample the file before you write a slot, and write down what you measured.

- **Sample, do not infer.** Every number in the spec comes from the reference itself: crop each region and read its real tone distribution (mean, darkest, lightest, and the share of pixels in each band), not a guess from looking at it. "Dark blue, about 40%" is a guess. "Luminance 8 to 34, mean 18, 60% of pixels under 20" is a measurement. If you cannot sample the file, say so and mark the slot `[? unmeasured]`.
- **Give every mass a tonal structure.** A "black water mass" is almost never one flat value. Sample it and you find a grainy dark field with a lighter band where it meets the horizon, or a darker core with a soft lighter edge. Write the bands and their values. A mass that reaches the build as a single flat fill is a spec failure, not a build failure.
- **Name the ground's gradient and vignette.** If the background is not one value, say which way it runs (top to bottom, centre to edge), how far it travels in tone, and where the darkest and lightest points sit. If there is a vignette, give its reach as a percent of the width and how much it darkens.
- **Give texture a scale.** "Halftone", "grain" and "soft" are not instructions on their own. For each textured element write the screen pitch (dot or cell size in px, or as a percent of width), the grain amplitude in tone steps, and the edge softness (how many px the edge takes to fall off). A fine soft screen and a coarse crisp one are different pictures.
- **Write the contrast relationships, not just the sizes.** For each element that sits on another, give the tone of the element and the tone behind it, so the gap is a number ("figure 92 on water 18"). Say whether there is a halo at all, and if there is, its width in px and how much lighter it is. Write "no halo" when there is none.
- **Forbid invention.** The build draws only what the reference contains. No added dirt, speckles, scratches, glows, extra rules, extra text or texture the reference does not have. If the build needs something the reference does not show, it goes back into the spec as a question, not into the render.
- **Make every check measurable against the reference.** A check that can only be read against the spec's own prose is not a check. Each line under `## checks` names the reference region it is compared to and the value it must land within ("water band sits at luminance 30 to 40, as in the reference crop", "screen pitch 3px, not 8px"). When you verify, compare the render crop to the reference crop at the same scale.

Keep the crops you sampled next to the spec. The checks are re-run against them, not against your memory of the picture.

## Rules

- Keep the user's voice and wording where they gave it. Add structure, not flourish.
- A new spec stays short: one line per slot unless the slot truly needs more.
- Mark real forks as `[? your best default]`. The gate fails until each is answered.
- A reference the user attaches fills its slot. Say which slot and exactly what you take from it. Do not trace or copy it; take its principles.
- If you cannot see images, say so. Do not describe what you have not looked at.
- Never send the user's store, specs or canon anywhere public.
