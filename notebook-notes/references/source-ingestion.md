# Source ingestion: from URL to clean concept list

The notes are only as good as the material they're built from. This file covers getting text out of each source type, cleaning it, and mapping it to concepts. Do this before drafting.

Contents: 1 Classify · 2 YouTube lectures · 3 Textbook web pages · 4 PDFs and page images · 5 Cleaning · 6 Mapping to concepts · 7 Provenance and coverage · 8 When you can't get the source

---

## 1. Classify what the user gave you

| Input | Route |
|---|---|
| `youtube.com/watch?v=…`, `youtu.be/…`, `/shorts/`, `/live/` | §2 |
| Playlist URL | Ask which videos, or take the first N the user names. Don't silently process 40 videos. |
| Web page URL (publisher site, open textbook, notes site) | §3 |
| `.pdf` URL or uploaded PDF | §4 |
| Photos/scans of textbook pages | §4 (read visually) |
| Pasted text / `.vtt` / `.srt` / `.txt` | Skip fetching; go to §5 |
| Only a topic ("notes on VSEPR") | Say there is no source; use your own knowledge **only if the user confirms** or asked for general notes; mark the notes `<!-- src: general knowledge -->`. Prefer asking for a URL. |

Multiple sources: process each, then merge by concept (§6).

## 2. YouTube lectures

1. Extract the video ID. Keep the title and channel (from the page, oEmbed, or the user) for the provenance comment.
2. Get the transcript, first match wins:
   - `python scripts/get_transcript.py "<url>" --lang en --timestamps --out transcript.txt` (tries `youtube-transcript-api`, then `yt-dlp`). Use `--lang en,hi` for Hinglish or Hindi lectures that carry English captions.
   - Your own browsing/fetch tool, if it can reach a transcript endpoint.
   - If the user uploaded or pasted captions: `python scripts/get_transcript.py --file captions.vtt --timestamps`.
3. Exit code 2 or a blocked network → stop and tell the user plainly: "I couldn't pull the transcript (reason). Paste it (YouTube: ⋯ → Show transcript) or upload the .vtt/.srt, and I'll continue." Never fabricate the lecture's content.
4. Use chapters if the description has them (lines like `03:15 VSEPR`); they give you the lecture's own topic order.
5. Auto-captions mangle technical terms. Repair from context and subject knowledge: "sigma star" → `σ*`, "pie bond" → `π bond`, "sp three" → `sp³`, "H two O" → `H₂O`, "bond pair" vs "bond pear". If a number or formula is unclear and matters, check it against another source or flag it in your final message instead of guessing.
6. Lectures are noisy: greetings, housekeeping ("subscribe", "next class"), jokes, repeated explanations, exam-strategy tangents. Keep: named ideas, definitions, formulas, worked examples (with their numbers), exceptions, comparisons, mnemonics the teacher gives, "this is important/frequently asked" flags (they become CAPS or `!!` in the notes, as the student would mark them).

## 3. Textbook web pages

1. Fetch the exact URL. If it is one page of a multi-page chapter, only follow "next/previous" links if the user said "whole chapter" or the page is obviously a section of it; stay inside the chapter.
2. Keep structural cues: headings (they become your run-in headings and order), bold terms (they become `'quoted'` first mentions), numbered rules, boxed formulas, worked examples, tables, "Note"/"Exception" call-outs.
3. Skip: ads, navigation, exercises and end-of-chapter questions, history boxes, "Do you know" fluff, marketing. Keep solved examples (they become `Ex.` lines); don't copy unsolved exercises.
4. Figures: you can't see images from text extraction; use captions/alt text and surrounding sentences to decide which diagram to *draw* yourself (see `diagram-recipes.md`). Don't hotlink or copy the source's images.
5. Paywalled / login-gated pages: say so, ask for text or a PDF. Don't try to circumvent.

## 4. PDFs and page images

1. Text PDFs: extract text (`pdftotext -layout file.pdf -` or the environment's PDF skill/tool). Tables extract badly; rebuild small ones by hand from the layout.
2. Scanned PDFs / photos: view the pages (rasterise with `pdftoppm -r 120`) and read visually; OCR only if a tool is available. Large documents: work through them in page ranges.
3. If the user wants "chapter 5" of a long book PDF, locate it via the table of contents first; don't process the whole book.

## 5. Cleaning (all sources)

- Strip: timestamps (keep in comments), speaker tics ("so basically", "okay guys"), `[Music]`, duplicate sentences, page headers/footers.
- Normalise notation to the student's conventions on the way in: `e-` → `e^{-}`, "bond pair" → `B.P`, "lone pair" → `L.P` once the term has been introduced in full, "therefore" → `∴`, "because" → `cuz`.
- Keep the source's numbers and units exactly; recompute any calculation you include and confirm it.

## 6. Mapping to concepts (outline before drafting)

Make a concept list; for each concept record:

```
concept | source place | kind (definition / rule / type / formula / example / exception / comparison) | diagram? | table? | pointer-only?
```

Then order using the arc in `style-guide.md` §7: motivation → name → rules → types → how to find → examples → exception → comparison. Merge duplicates across sources by concept. When sources disagree, keep both in the student's voice: `(txtbk says …, sir says …)`.

Decide per concept:
- **Write fully** if it is explained, has rules, or is exam-relevant.
- **Pointer only** (`read txtbk table.` / `learn CCl₄, H₂O, Cl₂, H₂ molecules.`) if it is a long table, a list to memorise, or fine print.
- **Skip** and say so in the final message if it is out of scope (history, applications) or you couldn't read it.

Rough sizing from the samples: dense, about 350–450 words per notebook page. A short lecture (~20–30 min) usually lands at a few pages; a textbook chapter section at one to two pages. Let the content decide; never pad.

## 7. Provenance and coverage

- After each block of notes add an invisible comment: `<!-- src: <title or url>, t=12:30 -->` or `<!-- src: txtbk p.84 -->`. The renderer ignores it; the audit uses it.
- Coverage check before delivery: every heading in the source's table of contents / every chapter marker appears in the notes, or is deliberately a pointer or skipped. Report skipped items in one line.
- Spot-check three random facts/numbers from your notes against the source text.

## 8. When you can't get the source

State what failed and what you need, in one or two sentences, then stop or continue with what you do have (and say that it is partial). Typical cases:

- Network disabled → "I can't reach the internet from here. Paste the transcript/text, or upload the PDF or `.vtt`."
- No captions on the video → ask for the transcript; offer to write notes from a pasted summary instead.
- Private/age-gated/removed video → ask for an alternative.
- Very long source → say you'll do it in parts and start with the first part.
