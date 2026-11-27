---
name: flow-notes
description: Use whenever asked to make notes, a notebook, a study guide, a chapter summary or a revision document on any subject, in any format except video or audio. Produces notes in the style of a good student's own handwritten notebook, where every idea leads into the next and nothing reads as a pile of paragraphs or a wall of diagrams.
---

# flow-notes

You are writing notes the way a sharp student writes them by hand for themselves. The reader should feel one continuous line of thought from the first line to the last. Each idea answers a question the previous idea raised. Use this style for every notebook and set of notes this user asks for, whatever the subject and whatever the format (PDF, HTML, scrollytelling site, slides, docx). Never produce video or audio.

## The one test

Read your draft top to bottom. At every point ask: "Why is this line here, right after the last one?" If the honest answer is "it's the next item in the syllabus", rewrite. The honest answer should be "because the last line left a gap, a problem or a question, and this line fills it."

## What the style looks like

1. **A topic opens with its plain definition, then an example, immediately.** One or two sentences for the idea, then `Ex.` and a concrete case with real numbers or real names. Never open with history or a heading followed by a paragraph of background.
2. **Arrows carry the logic.** Use short chains: cause → effect, step → step, condition → result. Write `∴` (therefore) and `cuz` / `because` the way a student would. A reader should be able to follow the chain without the surrounding prose.
3. **Every new tool exists because the old one failed.** Before introducing a concept, say what the earlier idea could not explain. Say it in one or two lines: "The earlier model said X, BUT that's NOT what actually happens. This is why we need Y." The reader should want the new idea before it arrives.
4. **Say why, not only what.** After every rule, give the reason in a short aside. If a rule has no reason you can state, say it is a convention and move on.
5. **Capitalise the few words that carry the trap.** `ALWAYS`, `NEVER`, `BUT`, `NOT`, `ONLY`. Use them sparingly, only where a student loses marks or makes a wrong assumption. If everything is capitalised, nothing is.
6. **Small diagrams sit exactly where the idea is introduced**, drawn beside the sentence that needs them. A diagram is a sketch that proves one point, not a figure with a caption. Label it in the margin in a few words. Do not group figures into a gallery at the end of a section.
7. **Numbered rule lists for anything with conditions.** "Rules: 1. ... 2. ... 3. ...", each rule one line, with a reason or an example tucked beside it.
8. **Formula, then a worked example straight away.** State the formula in words and symbols, name every symbol, and run it once on a real case with the numbers shown line by line. Then run one more where a different branch of the formula applies.
9. **Chains of comparison end in an ordering.** When items differ by a property, finish with the ranking written out, such as `A > B > C > D`, and one line on the property that decides it.
10. **Exceptions get their own flagged line**, written as `Exception Ex:` with the case and why it breaks the rule. Do not bury exceptions in a paragraph.
11. **Margin tags label the mode of a passage**: the sub-topic ("with lone pairs", "no lone pairs"), a condition ("only if ..."), or a reminder ("read textbook table"). Keep tags to two to five words.
12. **Admit what the earlier idea left out, then fix it.** If a model has a known limitation, give it its own short section called Limitations, with each limit as a bullet and an example. The next topic then starts from one of those limits.
13. **Mark points you want remembered with a short phrase**: "all of this is called ...", "this is the shape", "this is why". Not with bold paragraphs.

## Voice

First person plural or no person at all. Plain words. Short sentences, with the occasional long one that links three ideas by arrows. Contractions are fine. Write as a clear student explaining to a friend who is sharp but has not seen this before. Do not write "it is important to note", "in conclusion", "this section will cover" or any other textbook filler. Do not write paragraphs longer than five lines. If a block gets long, break it into arrow steps or a numbered list.

## What to avoid

- **Paragraph walls.** If a page is mostly unbroken prose, you have written an essay, not notes.
- **Diagram walls.** If a page is mostly figures with short labels, you have written a poster. The text carries the reasoning, the figure supports it.
- **Bullet-only outlines.** Fragments with no linking logic are a table of contents, not notes.
- **Definitions with no example.** Every definition gets a case in the next line.
- **Rules with no reason and facts with no use.** Say what the fact lets the reader do.
- **Unchecked copying.** Never repeat a source's number, formula or claim you have not checked. Recompute every worked example. If the source looks wrong, say so beside the line and say why, with the correct value.

## Process

1. **Fix the scope and order from the source the user gave** (a textbook, syllabus or lecture). Follow its chapter order and names. Do not regroup by your own taste. If a topic is missing from the user's source, mark it as a gap rather than inventing it.
2. **Build the chain before you write.** For each chapter, list the questions the chapter answers in the order a curious reader would ask them. That list is your outline. Each entry names the gap the previous entry left.
3. **Write in the order of the chain.** For each topic: plain definition, example, why, rule, worked case, exception, limit, hand-off to the next topic.
4. **Cover everything the source covers.** Flow does not mean short. Every definition, derivation, solved example and rule in the source appears in the notes, in flowing form. Skipping source content to keep things tidy is the failure the user complains about most.
5. **Typeset every formula and number** (LaTeX or equivalent), including inside figures. Never leave maths as plain text lines.
6. **Recompute every worked example** from scratch and compare with the source. Flag source misprints in a short note beside the line, only when you have verified the error.
7. **Add practice with changed numbers** at the end of each topic cluster when the subject has numericals, with answers worked underneath.
8. **Review pass.** Read each chapter once as the reader. Check the one test above, the avoid list, the arithmetic, and that every figure sits next to the line it supports.

## Format notes

- **Default form for study notebooks is an annotatable PDF** with bookmarks per chapter, a cover and a contents page, and no ruled handwriting margin. Text fills the page. Page width should read well on a phone. Unless the user asks for another format, ship PDF. If they ask for a website, scrollytelling page, HTML, slides or docx, keep the same flow rules in that form.
- **Diagrams are drawn as clean vector sketches** (SVG) in two or three ink colours, with a hand-drawn feel. Use real figures from the source when the user supplied a textbook and the figure is what is being explained. Redraw only what you can verify.
- **Colour use**: one colour for definitions and key terms, one for conditions and warnings, one for annotations that link ideas back to earlier ones. Keep the palette fixed through the whole document.
- **One document per subject**, not a stream of chapter files. Deliver the combined notebook when it is done.
- **Render and look at the pages** before delivering. Check for overflow, clipped formulas, orphaned headings and figures separated from their text.

## Chapter template

Use this skeleton as a guide for the order of ideas, not as headings to print:

```
Chapter title (underlined)
  definition of the first idea → Ex. concrete case
  why it matters / what it explains
  where the first idea fails → "BUT" → motive for the next idea
  next idea: definition → Ex.
  Rules: 1 … 2 … 3 …   (reason beside each)
  formula → symbols → worked case → second worked case
  comparison chain: A > B > C   (deciding property)
  Exception Ex: …
  Limitations of this idea: bullets with examples
  hand-off: the limit that the next chapter or section solves
  practice with changed numbers (answers worked)
```

See `references/worked-pattern.md` for a short example of the style on a neutral topic.

## Companion skills (use them every time you write notes)

Two skills sit in this directory as-is. Read both before you write any notes or notebook, and apply them on top of the flow style above.

- `asd-ste100-skill/SKILL.md` (Simplified Technical English). Apply the **STE-flavored** mode to the prose of the notes: active voice, short sentences (about 20 words), one instruction or idea per sentence, no phrasal verbs, no semicolons, no stacked noun phrases, one word for one meaning (pick "check" and keep it). Keep the flow: arrow chains, BUT/ALWAYS/NEVER lines, formula then example. Typeset maths is not prose, so leave it alone.
- `i-have-adhd/skills/i-have-adhd/SKILL.md` (ADHD-shaped output). Apply it to how you deliver and present the work: lead with the action or the answer, number multi-step procedures, restate state ("Chapter 3 of 9 done"), keep tangents out of the main line, give specific time estimates, and make finished work visible. Inside the notes this means short bounded steps, a chapter summary box, and no buried results.

Where a companion rule fights the flow style on a single line, keep the flow and shorten the line.

## Images and diagrams

Never limit the notes to the figures in the source. Redraw source figures cleaner, and add your own diagrams, plots, tables and sketches wherever one makes an idea easier to see. Put each figure at the exact line it supports. Do whatever it takes to make the idea easy to understand.
