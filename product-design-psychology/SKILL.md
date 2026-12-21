---
name: product-design-psychology
description: Audit and refactor an interface against all 41 chapters of Wouter de Bres's Product Design Psychology (productdesignpsychology.com). Use when asked to apply design psychology to a UI, to audit a screen, app or launcher for perceptual, cognitive and motivational failures, to explain why a design that "looks fine" still loses users, or to turn the book into concrete changes. Covers first impressions, defaults, signifiers, cognitive load, pattern consistency, memory, peak-end, progress, Gestalt grouping, goals, present bias, emotional read, loss aversion, option count, attention, failure states, and the organisational failures that let all of it ship.
---

# Refactor an interface with Product Design Psychology

Source: *Product Design Psychology* by Wouter de Bres, productdesignpsychology.com. 41 numbered
chapters. Every principle below carries its chapter number and URL so you can check the original
before you argue with it. Coverage notes: [references/coverage.md](references/coverage.md).

The book is written for designers working on screens. This skill turns each chapter into two
things you can act on: what to look for in the running product, and the change to make. It is
written for you, the agent doing the refactor.

Read the whole skill before you open the code. Then work the steps in order.

## Step 1. Name the surface and the outcome

Write one line for the thing you are about to audit:

    Surface: <screen or component, file path>
    Outcome: after this screen, the person can <one concrete thing>

Not "complete checkout". The outcome is what changes for the person (chapter 21). If you cannot
write the outcome line, stop. You are about to audit a screen without knowing what it is for, and
every finding after this will be a preference.

## Step 2. Measure before you judge

A finding without a number, a count, a string or a file line is an opinion, and opinions are what
this book is against. For every claim you make, produce one of:

- a count (rows on the screen, controls before the main action, names for one concept)
- a measurement (dp, sp, contrast ratio, seconds, taps, scroll length)
- a quoted string with its resource key
- a line number in the source

Keep the measurement next to the finding. "The page is cluttered" is not a finding. "22 controls
and 5 sliders on one scroll, 9 of them permissions the feature needs" is.

For an Android/Compose codebase the recipes are in
[references/launcher-audit.md](references/launcher-audit.md). For any other stack, measure the same
things: option counts, distinct spacing values, distinct names per concept, tap target sizes,
empty and error states, and where the value first appears.

## Step 3. Run the four gates first

These four catch most real failures, and they are cheap. Run them before the 41 checks.

**Gate 1, the five-second test** (chapter 11). Show the key screen for five seconds, hide it, ask:
what is this, what can you do here, would you trust it. If a stranger cannot answer all three, the
first read is failing and nothing deeper matters yet.

**Gate 2, the silent walk** (chapter 13). Put the product in front of someone who did not build it.
Say nothing. Do not point. Every hesitation is a missing signifier. Every wrong tap is a false one.
The moment you want to explain where something is, the interface failed.

**Gate 3, the first failure test** (chapter 30). Trigger every broken and empty state. For each one
ask one question: does the person have a specific action they can take right now. "Something went
wrong" is not an action. Neither is "no apps found" with no way to rescan.

**Gate 4, the options audit** (chapter 28). Count the decisions a screen asks for: rows, tabs,
filters, modes, sliders, chips. Then ask, for each one, whether it helps the main task for most
people most of the time. Cut what does not. Move what only experts need behind a disclosure.

## Step 4. Walk the 41 checks

Work part by part, in order. For each chapter: find the surface it applies to, run the look-for,
and either record a finding or record that the surface satisfies it. A principle the product
already satisfies is not a finding. Do not pad the list to look thorough.

## Step 5. Write the audit list

One item per finding, in this shape:

    ID       short slug
    Where    screen or component, file:line
    Breaks   chapter number and URL
    Measured the number, count or string that shows it
    Change   the specific change, small enough to review

Sort by what the person using the product would feel first, not by chapter order. Keep a second
list of what you checked and found already satisfied, with the measurement that shows it. That
list is what stops the next agent from re-litigating settled decisions (chapter 37).

## Step 6. Fix in priority order, one at a time

Never as one redesign (chapter 33). Pick the worst item, fix it, measure whether it improved, then
pick the next. If you cannot name five concrete problems with evidence, you do not have a redesign
problem. Each fix keeps the rest of the product working, and each fix has its own check.

## Step 7. Re-measure and record

After each fix, re-run the measurement from its item and put both numbers in the commit message.
Where a check can be automated (counts, contrast, tap targets, terminology), automate it, because
a rule with a test behind it survives the next refactor and a rule in a document does not.

---

# Part 1. The designer's mind (chapters 0 to 10)

The failures here are yours, not the user's. They decide what you notice before the interface
chapters get a chance.

### 0. Design is a claim about how people think
https://productdesignpsychology.com/00-introduction/
Look for: any screen decision with no claim behind it. A label, a position, a default that nobody
can justify with how a person reads or acts.
Change: for the decision you are about to make, write the claim in one line ("the person looks
here first because..."). If the line is "it looks better", you are decorating.

### 1. Nobody thinks like you
https://productdesignpsychology.com/01-nobody-thinks-like-you/
Look for: labels and flows that only make sense if you already know the feature. In an app you
built, the tell is internal vocabulary in user-facing copy.
Change: name whose preference each decision serves. If it is yours, replace it with the word a
first-timer would use, or show the evidence that a real person asked for it.

### 2. You ruin your own designs
https://productdesignpsychology.com/02-you-ruin-your-own-designs/
Look for: the timid version shipped. Safe labels, hedged copy, the feature cut because "users
won't get it" with nothing behind that.
Change: before you soften a decision, ask whether the evidence says it is wrong or whether you
are protecting yourself. Keep the bolder option when the only argument against it is exposure.

### 3. Design for your ego
https://productdesignpsychology.com/03-design-for-your-ego/
Look for: feedback that produced a defence instead of a change. In code review terms, the comment
that got answered rather than fixed.
Change: run a pre-mortem in the past tense ("this screen shipped and failed, why"), then write
down the first defensive thought you had and treat it as data about you, not about the user.

### 4. Your mind lies to you
https://productdesignpsychology.com/04-your-mind-lies-to-you/
Look for: screens that feel clear because you have read them a hundred times. Fluency mistaken for
clarity.
Change: narrate the screen out loud as if new ("what is this page for, what can I do first, what
happens if I tap this"). The first place the narration goes muddy is the finding.

### 5. Taste isn't talent
https://productdesignpsychology.com/05-taste-isnt-talent/
Look for: a look you have grown used to. Repeated exposure raises your liking without improving
the work.
Change: put the screen beside three things you respect that solve the same problem. Comparison
breaks the closed loop that introspection cannot.

### 6. Creativity isn't magic
https://productdesignpsychology.com/06-creativity-isnt-magic/
Look for: exploration that is really one idea plus variations.
Change: make the bad version on purpose, in twenty minutes, and react to it. Specific wrong beats
vague right.

### 7. Deadlines make you dumb
https://productdesignpsychology.com/07-deadlines-make-you-dumb/
Look for: checks skipped under pressure, and the concern that got deferred instead of answered.
Change: ask "what do we need to check this?" and turn the worry into an estimate. An hour of
testing is usually available; the question that gets skipped is the one that would have found it.

### 8. Love at first sketch
https://productdesignpsychology.com/08-love-at-first-sketch/
Look for: every later option is a variation on the first. Fixation, not exploration.
Change: name the one assumption the first version takes for granted, then design the version where
it is false. Keep whichever survives.

### 9. Your knowledge is the problem
https://productdesignpsychology.com/09-your-knowledge-is-the-problem/
Look for: expert vocabulary on user surfaces. In an app, the strongest signal is a settings page
written for the person who built it: internal metric names, debug values, file formats.
Change: put someone with no context in front of it, say nothing, and watch where they stop. Then
rename or remove every term that only the builder knows.

### 10. You are not listening
https://productdesignpsychology.com/10-you-are-not-listening/
Look for: research, tests or feedback that only ever confirm the current direction.
Change: before you test, write down what result would change your mind, in numbers. If you cannot
write that sentence, you are documenting a decision, not testing one.

---

# Part 2. Minding the design (chapters 11 to 20)

The interface mechanics. Most refactor findings land in this part.

### 11. Pass the vibe check first
https://productdesignpsychology.com/11-pass-the-vibe-check-first/
Look for: a first screen that is technically correct and still reads as uncared-for. People judge
in about 50ms whether this looks real, and that judgement sets their patience for everything after.
Change: fix the first visual argument before the flow. Then run the five-second test beside a
direct competitor, and ask about credibility, not beauty.

### 12. Your design is rigged
https://productdesignpsychology.com/12-your-design-is-rigged/
Look for: every default opening. Pre-checked boxes, pre-filled fields, the emphasised option, the
primary button, the order of a list, the state a page opens in.
Change: for each default, ask where a person lands if they touch nothing, and whether that serves
them or you. Keep defaults that spare people work they already did; remove the ones that decide
for them.

### 13. Stop hiding what's clickable
https://productdesignpsychology.com/13-stop-hiding-whats-clickable/
Look for: actions that look like text, targets smaller than a fingertip, and controls that can be
configured into invisibility. Affordances exist whether or not you show them; signifiers are what
people can actually find.
Change: give every action a visible signifier (container, fill, border, icon plus label), keep every
target at least 48dp in both axes on touch, and clamp any user-settable size or opacity so the
control cannot be made unhittable or invisible.

### 14. Intuitive design is a lie
https://productdesignpsychology.com/14-intuitive-design-is-a-lie/
Look for: the word "intuitive" in a review, a commit or a comment. It usually means familiar to the
person who built it.
Change: replace it with "familiar to whom". If the pattern is common across apps your users already
know, you are on safe ground. If the familiarity is yours, test it or drop it.

### 15. Your UI is exhausting
https://productdesignpsychology.com/15-your-ui-is-exhausting/
Look for: screens that add work around the task. Working memory holds about four chunks; every
unexplained term, extra step and unclear hierarchy spends one.
Change: count what a person must hold in mind before they can act. Cut what the interface added for
its own convenience, and move the rest later. Put the essential thing first.

### 16. Stop breaking the pattern
https://productdesignpsychology.com/16-stop-breaking-the-pattern/
Look for: one concept with several names, one action in several positions, the same element styled
differently on different screens. Users are predicting your interface constantly; each break costs
them a recalibration.
Change: pick one word per concept and one place per action, and delete the variants. Then run the
terminology count again in a month.

### 17. Nobody remembers your UI
https://productdesignpsychology.com/17-nobody-remembers-your-ui/
Look for: steps that need recall rather than recognition. Hidden gestures, actions inside menus
people must remember exist, empty fields that expect a remembered name.
Change: show the option instead of asking for it. Every hidden gesture needs a visible signifier
somewhere, and the row that owns the feature should say the gesture in words.

### 18. Design the last moment first
https://productdesignpsychology.com/18-design-the-last-moment-first/
Look for: flows whose last screen is a flat confirmation, and flows whose most intense moment is an
error. People remember the peak and the end, not the average.
Change: design the ending on purpose. Mark where the flow hurts most and where it stops, then make
the ending say what happened and what is now true.

### 19. Fake progress is real motivation
https://productdesignpsychology.com/19-fake-progress-is-real-motivation/
Look for: setup that starts at zero. A meter that begins empty is a countdown, not a progress
mechanism.
Change: acknowledge what the person has already done as completed steps, and frame the state at
entry as incomplete rather than unbegun. Then let effort rise as the end gets close.

### 20. Layout speaks before you do
https://productdesignpsychology.com/20-layout-speaks-before-you-do/
Look for: spacing that does not distinguish "inside a group" from "between groups". If the same gap
value does both jobs, proximity is not telling the truth about what belongs together.
Change: one spacing scale, used consistently, with a strictly larger gap between groups than
within them. Then cover the text and check whether the structure alone says what goes with what.

---

# Part 3. The user's mind (chapters 21 to 30)

What people bring before they touch the product.

### 21. Users don't think in tasks
https://productdesignpsychology.com/21-users-dont-think-in-tasks/
Look for: features and settings named after the mechanism instead of the outcome. "Action Center",
"One Handed Mode", "JSON" name the system's parts.
Change: every row and page states what the person gets, not what it is made of. Keep the mechanism
name if it is the brand, but the description must name the outcome.

### 22. Users want now, not later
https://productdesignpsychology.com/22-users-want-now-not-later/
Look for: asks placed before the first moment of value. Permissions, setup, tours and forms in
front of the thing the person came for.
Change: move the first real payoff as early as you honestly can. Then move each ask after it, or
make it optional until the feature it unlocks is used.

### 23. Your users are lying to you
https://productdesignpsychology.com/23-your-users-are-lying-to-you/
Look for: design decisions justified by what someone said they would do.
Change: look for a small real cost paid (a repeated action, a configured feature, a returning
session). Intent is a signal; behaviour is the evidence.

### 24. Users react, then rationalize
https://productdesignpsychology.com/24-users-react-then-rationalize/
Look for: the first feeling the product produces. Error-red surfaces, alarms, interruptions and
demanding copy all land before any explanation can.
Change: ask for the first feeling word before asking what the person thinks. Do not ship a first
feeling you would have to argue them out of later. Reserve alarm styling for things that are
actually wrong.

### 25. Users will hate your new design
https://productdesignpsychology.com/25-users-will-hate-your-new-design/
Look for: anything you remove or move that an existing user depends on. Loss lands before gain.
Change: run a loss audit before a change ships, and keep an undo for anything that replaces a
learned state. If the loss column is heavy, the gain has to be heavy too.

### 26. Your design doesn't translate
https://productdesignpsychology.com/26-your-design-doesnt-translate/
Look for: density and empty space read as unfinished in one context and premium in another.
Change: ask "does this feel complete or incomplete" of people from the context you are shipping
into, not "do you like it".

### 27. Old habits beat better products
https://productdesignpsychology.com/27-old-habits-beat-better-products/
Look for: a switch that asks for a total replacement on day one.
Change: design for the replacement cost. Carry over what still works, and win one repeated moment
first rather than the whole habit.

### 28. More options make users quit
https://productdesignpsychology.com/28-more-options-make-users-quit/
Look for: screens where the count of decisions has grown past the main task. Every unused feature
still costs a scan.
Change: count the decisions, cut the ones that do not help most people most of the time, and move
the rest behind a disclosure that arrives when it is needed. Depth is fine; premature depth is not.

### 29. Users will ignore you
https://productdesignpsychology.com/29-users-will-ignore-you/
Look for: banners, badges, modals and prompts that interrupt. Each one spends attention the person
never agreed to give.
Change: before any interruption, answer what the person was doing and whether this is worth
stopping it. If you cannot answer the first part, cut it. Do not make a missed thing louder; make
it righter.

### 30. Your design made them quit
https://productdesignpsychology.com/30-your-design-made-them-quit/
Look for: dead ends. Empty states with no action, errors that state a fact and offer no move, a
flow that ends with nothing to do next. Repeated dead ends teach people to stop trying.
Change: give every empty and error state one specific action. Not an apology, not "try again
later": the button that does the next thing.

---

# Part 4. The organisation's mind (chapters 31 to 40)

Written for teams. In a solo or agent-built product, these become rules about how the work is
decided and recorded, and they are where the expensive mistakes hide.

### 31. You ship what your boss likes
https://productdesignpsychology.com/31-you-ship-what-your-boss-likes/
Look for: a direction that changed because someone senior reacted, not because evidence changed.
Change: ask what is driving the opinion, early, before the room acts on it. Then keep the answer.

### 32. Good design dies in meetings
https://productdesignpsychology.com/32-good-design-dies-in-meetings/
Look for: doubts that appear in private and vanish in the room.
Change: collect written reactions before discussion, and log the objections that did not win.

### 33. A redesign won't save you
https://productdesignpsychology.com/33-a-redesign-wont-save-you/
Look for: the clean-slate pitch. The planning fallacy makes the rebuild look cheaper than the
incremental fix.
Change: write five concrete problems with evidence. If you cannot, you have frustration, not a
redesign. If you can, fix the worst one and measure.

### 34. The metric is not the user
https://productdesignpsychology.com/34-the-metric-is-not-the-user/
Look for: a check that can pass without the user outcome being true. When a measure becomes the
target, it stops measuring.
Change: for every automated gate, ask what is the worst way to satisfy it. If a test can go green
while the thing it stands for is broken, the test is the finding.

### 35. The roadmap ate the user
https://productdesignpsychology.com/35-the-roadmap-ate-the-user/
Look for: work continuing because it was promised rather than because the problem still exists.
Change: hold one meeting that asks "if we started today, would this still be on the list". Answer
it with evidence.

### 36. Better ship it than admit it
https://productdesignpsychology.com/36-better-ship-it-than-admit-it/
Look for: something weak kept alive by what it already cost.
Change: ask whether you would ship it today with no history attached. If not, the history is the
only argument for it.

### 37. You design the same mistakes
https://productdesignpsychology.com/37-you-design-the-same-mistakes/
Look for: a decision being reopened with no record of why it was made.
Change: keep a decision log with the reasoning and the rejected options, and check it before you
reopen anything.

### 38. You solved the wrong problem
https://productdesignpsychology.com/38-you-solved-the-wrong-problem/
Look for: a brief accepted without a check. The frame decides which solutions are even visible.
Change: stay with the problem longer. Ask why this, why now, what is actually going wrong, and
whether the thing asked for is the symptom or the cause.

### 39. Research as alibi
https://productdesignpsychology.com/39-research-as-alibi/
Look for: research whose conclusion was decided before it started.
Change: write the failure condition first, in numbers, and give someone the job of arguing the
current direction should not ship.

### 40. Now you know too much
https://productdesignpsychology.com/40-now-you-know-too-much/
Look for: any place where knowing the psychology lets you push someone past a choice they would
not have made on clear terms. Pre-ticked consents, hidden exits, manufactured urgency, friction
that only exists to keep people in.
Change: apply one test. If the person knew exactly what you built and why, would they feel helped
or deceived. Where the answer is deceived, that is the change.

---

# Hard rules

- Never call a finding a finding without a number, a count, a string or a line.
- Never list a principle the product already satisfies as a finding. Keep a satisfied list instead.
- Never fix the whole product at once. One item, one measurement, one commit.
- Never quote the book. Cite the chapter and URL, and write the rule in your own words.
- A default, a hidden gesture and a red banner are design decisions with a cost. Say the cost.
- If a check can be automated, automate it, because the next refactor will not read this file.

# What this skill does not do

It does not replace watching a real person use the product. Chapter 9 says awareness of the curse
of knowledge does not remove it, and nothing in this file substitutes for one session with someone
who has never seen the thing. It also does not cover visual craft: type, colour, motion and
composition have their own skills. This one is about whether the design works on how people
actually think.
