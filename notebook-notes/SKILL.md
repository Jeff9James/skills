---
name: notebook-notes
description: Writes study notes and whole notebooks in this student's exact personal handwritten style (blue pen on narrow-ruled paper, run-in underlined headings, ∴ and → reasoning chains, "Ex." worked examples, inline orbital-box / Bohr / MO diagrams, abbreviations like cuz, B.P, L.P, c.c, and zero bullet points) from textbook URLs, YouTube lecture URLs, PDFs or pasted text, in any subject. Use this skill whenever the user asks for notes, a notebook, chapter notes, revision notes, a summary, a cheat sheet, "notes on X", or "make notes from this video/chapter/link", even if they never mention their style or this skill. Always use it instead of writing generic bulleted or headed summaries.
---

# Notebook Notes

Turn a source (textbook chapter URL, YouTube lecture URL, PDF, pasted text, or just a topic) into notes that look and read like this student wrote them by hand in their own notebook.

The student's style is not "neat bullet-point summary". It is a dense, conversational, cause-and-effect monologue with its own shorthand, reasoning symbols, drawing habits and page layout. A generic summary is a failure here even if the facts are right. The facts must come from the sources; the *form* must come from this skill.

## Fidelity contract

- **Parity target** (aim for 100%): page structure, voice, shorthand, symbols, emphasis system, enumeration habits, worked-example pattern, diagram types and placement, line density, and the look of the ruled blue-ink page.
- **Not reproducible**: the physical pen strokes and spontaneous doodles. The renderer approximates the page with a handwriting font. If the user asks, say this in one sentence; otherwise don't mention it.
- **Accuracy beats imitation.** The sample notes contain a few slips (listed in `references/style-guide.md` §12). Copy the style, never the slips, and never invent facts the sources don't support.

## Workflow

Follow these steps in order. Don't skip the reading steps: the style lives in the references, and the output is only as faithful as your calibration.

1. **Collect inputs.** Need: the source URL(s) or text, the subject, and a chapter number/title if the user gave one. If the chapter number is unknown, use the source's own number; if there is none, write the header without a number (`# Chem Bonding`). Ask a question only if there is no source and no topic at all. Otherwise proceed and state assumptions in one line at the end.
2. **Ingest the source.** Read `references/source-ingestion.md`, then fetch the content (YouTube transcript via `scripts/get_transcript.py` or your own fetch tools; web pages and PDFs via your fetch/PDF tools). If the network is blocked or the source is paywalled/unreadable, tell the user exactly what you couldn't get and ask them to paste the transcript/text or upload the PDF. Do not write notes from memory pretending they came from the source.
3. **Calibrate on the style.** Read `references/style-guide.md` fully. Read `references/diagram-recipes.md` if any concept is spatial or structural (almost always in science). If you can view images, open 3–4 pages from `assets/samples/` that are closest to the subject (`assets/samples/README.md` says what each page shows). For a worked before/after, read `references/worked-example.md`.
4. **Outline before drafting.** First the coverage inventory (contract §1): every heading, definition, rule, formula, worked example, exercise, comparison and exception in the source. Then order the concepts the way this student would: motivate (what problem or observation?) → name it → rules/definition → types → how to find/compute it → worked examples → exceptions → comparisons/orderings. Mark which concepts need a diagram, a table, a formula box or a "learn/read txtbk" pointer.
5. **Draft in Notebook-Markdown** (spec below) into `<topic>-notes.md`. One chapter per file; separate pages with `---`.
6. **Audit.** Run `python scripts/lint_notes.py <topic>-notes.md` and fix every ERROR (bullets, `##` headers, bold, emoji, textbook-register phrases, under-filled pages) and each WARN you can't justify. The lint only catches mechanics, so then go through the checklist in `references/style-guide.md` §13 by hand: tick every item of the step-4 coverage inventory off the draft, and fact-check every formula, number and example against the source. Fix, then continue.
7. **Render and look.** `python scripts/render_notebook.py <topic>-notes.md -o <topic>-notes.html --pdf <topic>-notes.pdf --png preview/` (drop `--pdf`/`--png` if Chromium isn't available). View `preview/page-1.png`, one diagram-heavy page and the page before each chapter break. Check: text sits on the ruled lines, nothing overflows, diagrams are legible, every non-final page is full to the bottom third, nothing looks like a typed report. Fix and re-render.
8. **Deliver.** Put the `.md`, `.html` and `.pdf` in the outputs folder and present them. Final message: two or three lines: what was covered, sources used, anything assumed or skipped, and an invitation to point out anything that doesn't look like their writing (then apply corrections to the rest of the session).

## Notebook-Markdown (what you write)

Plain text, one **source line = one ruled line start** (long lines wrap automatically). Everything else is shorthand the renderer understands.

| You write | It becomes |
|---|---|
| `# Ch.5 Chem Bonding` | page header: underlined, larger, first line of a chapter's first page |
| `__Hybridization:__` | single underline (every run-in heading, key term) |
| `==RULES==` | double underline (final results, key rules, the one thing to remember) |
| `[[Z = ½(V + M − c + a)]]` | boxed formula |
| `~~wrong~~` | single-line strike-through (only for deliberate corrections, rarely) |
| `{k\|text}` / `{p\|text}` | black-ink / pencil-grey text (blue is the default ink) |
| `H_{2}O`, `e^{-}`, `sp^{3}` | subscripts / superscripts (use these, not Unicode ₂ ⁻, so the handwriting font renders cleanly) |
| `->`, `<->` | → and ↔ (you may type → ↔ ∴ ∝ ≡ ⊕ ⊖ ① ② ③ ½ μ σ π directly) |
| `@L<WITH LONE PAIRS:> Ex. H₂O ...` | left-margin tag beside that line |
| blank line | one empty ruled line (use 0–1 between sections, up to 3 before a big topic change) |
| `---` | new page |
| `<!-- t=12:30 -->` | invisible source note (use it for traceability) |
| pipe table with `\|---\|` row | ruled table |
| ` ```orbitals ` block | electron-in-box diagrams (see diagram-recipes) |
| ` ```bohr ` block | Bohr atom diagrams |
| ` ```mo ` block | molecular-orbital energy diagram |
| ` ```svg ` block | any other hand-drawn-style figure as raw SVG |
| ` ```ascii ` block | monospace sketch (Lewis dots, quick layouts) |

Never use Markdown bullets (`-`, `*`, `•`), `##` headers, `**bold**` or emoji in the body. The student's notes contain none of them. Structure comes from run-in underlined headings, circled/numbered enumerations, arrows, boxes and margin tags.

## The rules that matter most

Each is explained with evidence in `references/style-guide.md`; these are the ones to hold in your head while drafting.

1. **Heading = run-in.** `__Term:__` then the definition on the same line. No standalone header lines except the chapter header.
2. **Own-words, causal voice.** Explain *why*: `cuz`, `∴`, `BUT`, `so`, `vice versa`. Short clauses, `&` for "and", "it/this" for back-reference. Never paste source sentences; never write textbook-formal prose.
3. **Phenomenon first, name second.** Describe what happens, then name it: `This → 'Valence Shell e⁻ pair repulsion theory'.` Single quotes around a technical term when first named; abbreviation follows (`'Bonding Molecular orbital' BMO`).
4. **Every concept earns an example with numbers.** `Ex.` + specific species + worked calculation + `∴` verdict. Order examples simple → complex. Close with `Exception Ex:` when one exists.
5. **Contrast is the engine.** Expected vs actual (`it should have been … BUT it IS NOT`), theory A's gap → theory B's fix (`VBT didn't mention …, but MOT does`), orderings with `>` (`single > double > triple`).
6. **Shorthand table is law.** Use the student's abbreviations (style-guide §3) consistently; introduce a new one only the way they do: full term in quotes, then the abbreviation.
7. **Emphasis system:** CAPS for one word (`NOT`, `ALWAYS`, `ONLY`, `BUT`), `!!`/`!!!` for surprises, single underline for headings, double underline for final answers/rules, box for formulas.
8. **Diagrams are inline and labelled** with arrows (`→ Trigonal planar`, `→ ground state`). Draw a diagram for every spatial/structural idea; don't describe in words what the student would draw.
9. **Density.** No intro, no recap, no "in this lecture", no filler. Roughly 350–450 words per page including formulas, 1–3 diagrams per page (approximate, from the samples). The coverage and density contract below has the enforceable numbers; it outranks any instinct to summarize.
10. **Self-directed pointers.** Where the source has a long table, exercise set or fine print, write `read txtbk table.` / `learn CCl₄, H₂O, Cl₂, H₂ molecules.` / `prev studied` rather than reproducing it.

## Coverage and density contract

The first notebooks this skill produced were rejected as too information-scarce next to the student's real pages: the style was right, the *amount* per page was wrong. The student's own pages are information-dense in the way he finds most digestible: every ruled line working, several concept blocks per page, examples stacked three to a line. Hold these while drafting:

1. **Coverage inventory first.** Before drafting, list every concept the source teaches: each heading, definition, law/rule, formula, worked example, exercise question, comparison and exception. Every item lands in the notes, or is consciously replaced by a `read txtbk …` / `learn …` pointer (long tables and fine print only). Nothing is silently dropped. Re-check the draft against this list in the audit step.
2. **Fill the page.** The student inks 34–38 of ~40 ruled lines per page. Every page except a chapter's last must be full: pull content forward, keep blank lines at 0–1 between blocks, and never page-break early or strand a half-empty page. A sparse rendered page means the draft is thin; add the missing examples, exceptions and comparisons, not whitespace.
3. **Several concept blocks per page.** One definition + one example is NOT a page; it is a third of a page. Sample [S05] holds the NH₃/H₂O Z-calcs, the 109°28′ → 107°/105° bond-angle argument, the VSEPR naming, rules ①②③ AND a 12-row Z/BP/LP/Geometry/Shape table. Aim for that much per page.
4. **Pack, don't pad.** Several examples on one line (`eg: BF₃, BeCl₂, LiCl`), orderings on one line (`L.P–L.P > L.P–B.P > B.P–B.P`), margin tags for side-facts, diagrams small (2–6 ruled lines tall). Two worked lines of the same idea go on consecutive lines, never in separate blocks.
5. **Compression benchmark.** The student's pages compress ~2–3 textbook pages into one notebook page; his own Ch.5 (Chemical Bonding) is 14 dense pages. If a heavy chapter comes out at 5–8 notebook pages, content was dropped: go back to the inventory. The notebook is a rewrite of the whole teaching, not a digest of it.

## Subjects other than chemistry

The samples are chemistry (Chemical Bonding). For any other subject keep every subject-independent habit above, use the subject's standard notation, and build any extra device from the student's primitives only (arrows, boxes, underlines, circled numbers, margin tags, ruled tables, small labelled sketches). Do not invent new decorative conventions. See `references/style-guide.md` §11.

## Edge cases

- **Several sources/lectures:** merge by concept, not by source; if they disagree, write the conflict as the student would (`(txtbk says …, sir says …)`) and keep both.
- **Long chapters:** split into `Part N` files; each starts with the chapter header, and later parts' first page begins with `Continued:`.
- **Source in another language:** write the notes in English; keep technical terms.
- **User corrections** ("I never write X", "I always draw Y"): apply to the rest of the session and tell them to add it to `references/style-guide.md` §14 (via skill-creator) to make it permanent.
- **Copyright:** the notes are paraphrase and the student's own explanation. Short quotes only; no long verbatim passages from textbooks or transcripts.

## Files in this skill

- `references/style-guide.md`: the full style bible (read first, every time)
- `references/diagram-recipes.md`: how to draw each diagram type in Notebook-Markdown
- `references/source-ingestion.md`: getting clean text out of YouTube/textbook/PDF sources
- `references/worked-example.md`: source excerpt → notes, with the transformation explained
- `scripts/render_notebook.py`: Notebook-Markdown → ruled-notebook HTML/PDF/PNG
- `scripts/get_transcript.py`: YouTube transcript fetcher with fallbacks (also parses uploaded `.vtt`/`.srt`)
- `scripts/lint_notes.py`: mechanical style lint (bullets, headers, register, missing ∴/cuz/BUT/Ex.)
- `assets/samples/`: the student's 14 real pages (upright) + `README.md` index
- `assets/example-notes.md`: a three-page test file that exercises every construct
