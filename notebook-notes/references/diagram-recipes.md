# Diagram recipes

The student draws instead of describing. If a concept is spatial, structural or has electrons in orbitals, draw it. Every recipe below renders with `scripts/render_notebook.py` (all snippets were render-tested). Each diagram sits right after the sentence that introduces it and carries an **arrow label** (`→ Trigonal planar`, `→ ground state`), never "Figure 1".

Contents: 1 Orbital boxes · 2 Bohr atoms · 3 MO energy diagram · 4 Lewis dot structures · 5 Orbital lobes and overlap · 6 VSEPR sketches · 7 Hybrid lobes · 8 Tables · 9 Other subjects · 10 Sizing rules

---

## 1. Orbital-box diagrams: ` ```orbitals `

One row per line. A group is `label[box][box]…`; the label (written before the first `[`) is drawn under the group. `[↑↓]` = paired, `[↑ ]` = single, `[ ]` = empty. Text before/after groups (names, `→ ground state`) is drawn beside the row. Separate tokens with spaces.

```orbitals
Be : 1s[↑↓] 2s[↑↓] 2p[ ][ ][ ]  → ground state
Be* : 1s[↑↓] 2s[↑ ] 2p[↑ ][ ][ ]  → excited state
sp : sp[↑ ][↑ ]  2p[ ][ ]  → hybrid orbitals
```

Habits to keep:
- Show **ground state → excited state → hybrid row** as three stacked rows for any hybridization example. Mark the promoted electron by the `*` on the symbol (`Be*`, `B*`, `C*`) [S04, S08, S10].
- Group `2p` as three boxes (`px py pz` implied); label sub-orbitals only when it matters (`2p[↑ ][↑ ][ ]` with `px py pz` in the sentence).
- Hybrid rows are labelled `sp³ sp³ sp³ sp³` per box when asked to show each: `sp^{3}[↑ ] sp^{3}[↑ ] sp^{3}[↑ ] sp^{3}[↑ ]`.
- For σ/π bond-formation drawings (N₂: one p–p σ, two p–p π) show each atom as its own row: `1st N : 2s[↑↓] 2p[↑ ][↑ ][↑ ]` / `2nd N : …`, then say which p overlaps head-on and which side-on in the next line [S04].

## 2. Bohr atoms: ` ```bohr `

One diagram per line: `label : shell electrons, comma separated | nucleus text`. The label can contain `^{2+}` etc. Diagrams flow in a row and wrap.

```bohr
Na : 2,8,1 | 11p
Na^{+} : 2,8 | 11p
Cl : 2,8,7 | 17p
Cl^{-} : 2,8,8 | 17p
```

Use to show *why* an ion has its charge (protons vs electrons) and the inert-gas state after transfer [S01]. At most four per row; keep to ≤ 3 shells (beyond that, write the configuration `2,8,18,…` in words).

## 3. MO energy diagram: ` ```mo `

One **energy row per line, highest energy first**. Three cells separated by `|`: `left atom's AO | molecular orbital | right atom's AO`. A cell is `label[box][box]…`; labels may contain spaces (`π2px π2py[↑][↑]`). The renderer adds the "increasing energy" axis and draws dashed connectors from each AO row to the nearest MO row above and below. Override with `link <AO row>: <MO rows>` (1-based, counting rows top to bottom) when an AO group feeds more than the neighbours.

H₂ (1s only):

```mo
 | σ*1s[ ] |
1s[↑ ] | | 1s[↑ ]
 | σ1s[↑↓] |
```

N₂ (E.C ≤ 14 order: π2p below σ2pz; 1s core omitted):

```mo
 | σ*2pz[ ] |
 | π*2px π*2py[ ][ ] |
2p[↑ ][↑ ][↑ ] | | 2p[↑ ][↑ ][↑ ]
 | σ2pz[↑↓] |
 | π2px π2py[↑↓][↑↓] |
 | σ*2s[↑↓] |
2s[↑↓] | | 2s[↑↓]
 | σ2s[↑↓] |
link 3: 1,2,4,5
link 7: 6,8
```

Rules from the samples [S12]: AO boxes at both sides, MO boxes in the middle, antibonding above bonding, filled by Aufbau + Pauli + Hund; the electron configuration line (`σ1s²σ*1s²σ2s²…`) and `B.O. = (N_B − N_A)/2` go directly below, plus `diamagnetic`/`paramagnetic`. For O₂/F₂ swap the order: σ2pz drops below π2p (`E.C > 14` case).

## 4. Lewis dot structures: ` ```ascii `

Typed monospace is the closest portable approximation to the student's pen dots. Shared pair = `:`; lone pairs = `··` above/below the atom. Always put the **line structure next to it**, because the student does [S01].

```ascii
     ··
 H : O : H      H–O–H
     ··

 :N:::N:        N≡N

   ··   ··
  :O::C::O:     O=C=O
   ··   ··
```

For crowded structures (CCl₄, SF₆, PCl₅) or when the dots must look hand-drawn, use an `svg` block (lines for bonds, small filled circles for dots) or give just the line structure plus the electron count in words.

## 5. Orbital lobes and overlap: ` ```svg `

s = circle, p = two ellipses along the axis, signs ⊕/⊖ inside lobes. Use `stroke="currentColor"` and `fill="none"` so the ink colour follows the page. Keep text inside the viewBox (leave ≥ 70 px right of any label start).

s–p axial overlap (σ):

```svg
<svg width="320" height="84" viewBox="0 0 320 84" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
  <circle cx="70" cy="42" r="24"/>
  <ellipse cx="136" cy="42" rx="40" ry="17"/>
  <ellipse cx="216" cy="42" rx="40" ry="17"/>
  <g stroke="none" font-size="16" text-anchor="middle"><text x="62" y="48">⊕</text><text x="130" y="48">⊕</text><text x="222" y="48">⊖</text></g>
  <line x1="20" y1="42" x2="270" y2="42" stroke-dasharray="3 4" stroke-width="1"/>
  <text x="104" y="80" stroke="none" font-size="15" text-anchor="middle">σ</text>
</svg>
```

p–p parallel (side-on) overlap (π):

```svg
<svg width="330" height="112" viewBox="0 0 330 112" fill="none" stroke="currentColor" stroke-width="1.6">
  <ellipse cx="96" cy="32" rx="14" ry="24"/><ellipse cx="96" cy="84" rx="14" ry="24"/>
  <ellipse cx="128" cy="32" rx="14" ry="24"/><ellipse cx="128" cy="84" rx="14" ry="24"/>
  <g stroke="none" font-size="16" text-anchor="middle"><text x="96" y="38">⊕</text><text x="128" y="38">⊕</text><text x="96" y="90">⊖</text><text x="128" y="90">⊖</text></g>
  <path d="M170 58 h46"/><path d="M210 52 l8 6 l-8 6"/>
  <text x="226" y="63" stroke="none" font-size="16">π bond</text>
</svg>
```

Rules shown in the samples: σ lies on the internuclear axis; π is side-on above and below it; only same-sign lobes overlap (⊕ with ⊕); show the destructive case by drawing ⊕ against ⊖ with `NOT overlap` beside it [S03, S07].

## 6. VSEPR sketches: ` ```svg `

Simple stick figure, central atom letter, bonds as lines **starting just off the letter**, lone pair as a small oval with two dots, label by arrow [S05].

```svg
<svg width="320" height="112" viewBox="0 0 320 112" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
  <ellipse cx="90" cy="14" rx="9" ry="6"/><circle cx="87" cy="14" r="1.4" fill="currentColor"/><circle cx="93" cy="14" r="1.4" fill="currentColor"/>
  <line x1="88" y1="42" x2="52" y2="88"/><line x1="90" y1="42" x2="94" y2="96"/><line x1="92" y1="42" x2="136" y2="86"/>
  <g stroke="none" font-size="17" text-anchor="middle"><text x="90" y="36">N</text><text x="46" y="104">H</text><text x="96" y="110">H</text><text x="142" y="102">H</text></g>
  <path d="M170 52 h40"/><path d="M204 46 l8 6 l-8 6"/>
  <text x="220" y="58" stroke="none" font-size="16">Pyramidal</text>
</svg>
```

Adapt: remove the oval and use two H for linear/bent shapes (angles drawn roughly, never to scale). Put the matching row in the Z/B.P/L.P table (§8) when more than two geometries are compared.

## 7. Hybrid lobes

One big lobe and one small lobe meeting at the nucleus [S10]. Draw as two ellipses touching at the centre, label `big lobe` / `small lobe`:

```svg
<svg width="330" height="64" viewBox="0 0 330 64" fill="none" stroke="currentColor" stroke-width="1.6">
  <ellipse cx="190" cy="32" rx="52" ry="22"/><ellipse cx="124" cy="32" rx="16" ry="9"/>
  <circle cx="140" cy="32" r="1.8" fill="currentColor"/>
  <text x="200" y="38" stroke="none" font-size="14" text-anchor="middle">big lobe</text>
  <text x="124" y="56" stroke="none" font-size="12" text-anchor="middle">small lobe</text>
</svg>
```

## 8. Tables

Plain pipe tables. Few words per cell. Use `—〃—` for "same as above/same as geometry". Example from [S05]:

```
| Z | BP | LP | Geometry | Shape |
|---|---|---|---|---|
| 4 | 4 | 0 | Tetrahedral (CH_{4}) | —〃— |
| 4 | 3 | 1 | Tetrahedral (NH_{3}) | Pyramidal |
| 4 | 2 | 2 | Tetrahedral (H_{2}O) | Bent/v-shape/angular |
```

A tiny result-lookup goes in a table or a margin tag: `Z=2→sp  Z=3→sp²  Z=4→sp³  Z=5→sp³d  Z=6→sp³d²` [S08].

## 9. Other subjects

- **Vectors/forces:** `svg` with `<line>` + small arrowhead `<path d="M0 0 l-8 -4 m8 4 l-8 4"/>`, labels `F`, `mg`, `N` in the same pen; one object per sketch.
- **Cycles/processes:** `→` chains in text; use an `svg` loop only if the source emphasises the cycle.
- **Labelled biology diagrams:** outline shape in `svg`, leader lines to labels placed at the right edge.
- **Graphs:** axes as two lines with arrowheads, curve as one `<path>`, axis labels in plain text, key points marked with small circles; never gridlines.
- **Code:** short snippets in an `ascii` block.

## 10. Sizing rules

- Typical diagram height: 2–6 ruled lines (56–168 px). MO diagrams may take ~14–17 lines; give them a page share and keep text around them minimal.
- The renderer rounds each block to whole ruled lines, so you don't need to match 28 px multiples.
- ≤ 3 diagrams per page; every diagram earns its place by replacing a sentence the student would have drawn instead of written.
- Width ≤ 330 px for side-by-side feel, up to 640 px for full-width (MO). Keep fonts 12–17 px in SVG text.
