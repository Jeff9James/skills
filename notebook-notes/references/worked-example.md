# Worked examples: source → notes

Two before/after pairs. The first is chemistry (the subject of the real samples, so the output is high-confidence). The second shows the transfer to another subject (physics); that style is **inferred** from the universal habits, since the samples contain no physics.

The "output" blocks are Notebook-Markdown, exactly what you would write into `notes.md`.

---

## A. Chemistry: lecture transcript → notes

### Input (noisy auto-caption transcript, cleaned only of timestamps)

> okay guys so now we come to a very important topic hydrogen bonding, this comes in every exam. so what is hydrogen bonding, see you have hydrogen which is already bonded to a highly electronegative atom, and only three atoms are allowed, fluorine oxygen and nitrogen, remember FON. so this hydrogen becomes partially positive and gets attracted to the lone pair of another molecules F O or N. take water for example, oxygen is more electronegative so it pulls the electron density, hydrogen becomes delta plus, oxygen delta minus, and the delta plus hydrogen of one water attracts the lone pair on oxygen of the next water. now why only FON? because they are small and highly electronegative. chlorine is also electronegative but it is big so there is no hydrogen bond in HCl. now types of hydrogen bonding, two types, intermolecular between two different molecules like water water or HF HF and this increases boiling point and melting point, then intramolecular within the same molecule like ortho nitrophenol, and here the boiling point is lower than para nitrophenol because there is no bonding between molecules, so it's steam volatile. and strength, F H F is the strongest then O H O then N H N. now the exception, boiling points of group 16 hydrides, H2S H2Se H2Te increase as size increases but water is way higher because of H-bond, you'll find the table in the textbook.

### Output

```
# Ch.5 Chem Bonding
__Hydrogen bond:__ attraction b/w H (already covalently bonded to F, O or N) & the L.P of F/O/N of a 2nd molecule. Drawn as dotted line H···O. (FON)
Ex. H_{2}O: O is more electro-ve than H, so it pulls e^{-} density towards itself ∴ H turns δ+ & O turns δ−. This δ+ H attracts L.P of O of the next H_{2}O → 'H-bond'.
Only F, O, N cuz they are small + highly electro-ve ∴ H gets very δ+. Cl is electro-ve too BUT it's big, so NO H-bond in HCl !!
@L<2 types> __Types of H-bond:__
① Intermolecular: b/w 2 diff molecules, ex. H_{2}O···H_{2}O, HF···HF → B.P & M.P ↑ (molecules stick together).
② Intramolecular: within the same molecule, ex. o-nitrophenol. No H-bond b/w molecules ∴ B.P ↓ than p-nitrophenol (steam volatile).
__Strength:__ F–H···F > O–H···O > N–H···N
==Exception Ex:== B.P of group 16 hydrides
H_{2}S → H_{2}Te B.P ↑ cuz size ↑, BUT H_{2}O is way higher than the trend, only cuz of H-bond. read txtbk table.
```

### What happened, and why (apply the same moves to any source)

| Source said | Notes did | Rule |
|---|---|---|
| "okay guys so now we come to a very important topic… comes in every exam" | Dropped the filler. The "important" flag is carried by `!!` on the HCl surprise and by CAPS `NO`. | Delete lecture chatter; transfer *emphasis*, not words. [style §5] |
| "hydrogen bonding" is the topic | `__Hydrogen bond:__` run-in heading, definition on the same line, no header line. | Run-in headings [§1] |
| "highly electronegative", "partially positive/negative", "delta plus" | `electro-ve`, `δ+`, `δ−`, `e^{-}` | Shorthand table [§3] |
| "take water for example, … pulls the electron density…" | `Ex. H₂O:` with the mechanism compressed to clauses joined by `so` and `∴`. | `Ex.` + reasoning chain [§7–8] |
| "why only FON? because they are small…" | `Only F, O, N cuz …` then `Cl … BUT it's big`. The teacher's contrast became a `BUT`. | `cuz`, `BUT` as the engine [§5, §7] |
| "two types" | Margin tag `2 types` + circled ①②, each a sentence with an example and a consequence arrow. | Circled enumeration for parallel types [§6] |
| "F H F is the strongest then O H O then N H N" | `F–H···F > O–H···O > N–H···N` | Orderings with `>` [§4] |
| "the exception … you'll find the table in the textbook" | `==Exception Ex:==` and `read txtbk table.` The table itself is not reproduced. | `Exception Ex:` + self-pointers [§7, §9] |
| "remember FON" | Kept as `(FON)`, a mnemonic the teacher gave. | Keep teacher mnemonics |
| Nothing about diagrams in the transcript | In the full page a small `ascii` sketch of the H₂O dipoles can be added (`diagram-recipes.md` §4). | Draw instead of describe |

Things you must **not** do with this transcript: write "Hydrogen bonding is an attractive interaction that occurs when…", use bullets for the two types, add a closing sentence, or reproduce the group-16 table in full.

**Fill warning:** this demo output is ONE concept block, which is only part of a page. The student's real pages hold 2–4 blocks like this (see style-guide §2: [S05] = Z-calcs + bond-angle argument + VSEPR rules + a 12-row table on one page). In a real chapter, start the next concept on the next ruled line and keep the page full; never let one topic drift onto its own page. See SKILL.md "Coverage and density contract".

---

## B. Physics (inferred style): textbook paragraph → notes

### Input (textbook paragraph, abridged)

> Newton's second law of motion states that the rate of change of momentum of a body is directly proportional to the net external force applied to it and takes place in the direction of the force. For a body of constant mass this reduces to F = ma, where F is the net force in newtons, m is the mass in kilograms and a is the acceleration in metres per second squared. Worked example 4.3: A 2 kg block is acted on by a net force of 10 N. Find its acceleration. … Note that F = ma holds only when the mass is constant; for systems of varying mass such as a rocket one must use F = dp/dt.

### Output

```
# Ch.4 Laws of Motion
__Newton's 2nd law:__ rate of change of momentum of a body ∝ net force on it, & it happens in the dir. of the force.
[[F_{net} = ma]]  (m constant)
F in N (1 N = force that gives 1 kg an acc. of 1 m/s²). F & a are vectors ∴ a has same dir. as F_{net}.
Ex. 2 kg block, F_{net} = 10 N → a = F/m = 10/2 = 5 m/s² ∴ speed ↑ by 5 m/s every sec.
Ex. same block, F = 10 N BUT friction = 4 N → F_{net} = 10 − 4 = 6 N ∴ a = 6/2 = 3 m/s².
==F = ma ONLY if m is constant== ∴ for a rocket (m ↓) use F = dp/dt.
```

What carried over from the chemistry samples: run-in heading, boxed formula with its condition, symbols/units glossed right after, `Ex.` lines with numbers and a `∴` verdict, `BUT` for the catch, `ONLY` in CAPS, double underline on the one rule to remember, `∝`, `↑ ↓`, `acc.`/`dir.` abbreviations in the student's pattern.

What was **not** invented: no new symbols, no colour coding, no summary line. A free-body diagram would be added as an `svg` sketch only if the source emphasises forces on the block (`diagram-recipes.md` §9).
