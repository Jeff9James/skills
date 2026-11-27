# A short pattern in the flow-notes style

The topic here is a stand-in (pressure in liquids). It shows the shape of the writing, not content to reuse.

---

**Pressure in a liquid.** Pressure = force on a surface ÷ area of that surface, so $P = F/A$. Ex. a 50 N force on 0.25 m² gives $P = 50/0.25 = 200$ Pa.

That works for a block on a table. BUT a liquid has no single "block weight" pressing down. Cuz it flows, every layer is pressed by all the liquid above it. So the deeper you go, the more liquid sits above → pressure ↑ with depth.

This is why we need a new formula that uses depth, not force.

Take a column of liquid of height $h$ over area $A$.
- Volume = $A h$
- Mass = $\rho A h$
- Weight = $\rho A h g$
- Pressure at the bottom = weight ÷ area = $\rho g h$

∴ $P = \rho g h$ (liquid only, add atmospheric pressure if the top is open).

Ex. water ($\rho = 1000$ kg/m³) at 10 m, $g = 9.8$: $P = 1000 \times 9.8 \times 10 = 98\,000$ Pa. With the open top add $1.01\times10^5$ Pa → about $2.0\times10^5$ Pa total.

Rules (margin: **only if the liquid is at rest**):
1. Pressure depends on depth, NOT on the shape of the vessel. (the width cancels in $\rho A h g / A$)
2. Same level, same liquid → same pressure.
3. Pressure acts equally in all directions at a point.

Comparison: at the same depth, mercury > water > oil in pressure, cuz $\rho_{Hg} > \rho_{water} > \rho_{oil}$. The deciding property is density.

Exception Ex: a liquid that is accelerating (a bucket pulled upward) → rule 1 breaks, effective $g$ changes to $g + a$.

Limitation: $P = \rho g h$ assumes the liquid does not compress. For deep ocean work that is false → next topic starts from here.
