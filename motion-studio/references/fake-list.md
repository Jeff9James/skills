# What gives away that it is a computer picture

Ranked by how often it is the worst thing in a frame, and how much it costs to fix. Fix the first one
that applies, render the same six frames, compare, then come back to this list.

## 1. Contact: nothing touches anything

The single biggest tell. Objects hover 2 cm above the floor, or touch it with a shadow that is a grey
oval floating beside them. The eye finds this before it finds anything else, even in a dark frame.

**How to see it:** crop 100% around every place an object meets a surface. Is there a dark line at the
join? Does the shadow start at the contact point or near it?

**Fix:** a shadow map with a tight frustum around the hero (a 200 m frustum for a 1 m object gives
2 cm shadows that read as fog), plus an ambient occlusion term, plus a 1-2 px darkening exactly at the
seam. If the shadow is still wrong, fake a contact shadow: a soft dark plane, radial falloff, following
the object.

## 2. Every surface has the same roughness

Real scenes have three or four materials and each one breaks the light differently: matte wall, glossy
wet stone, brushed metal, skin of dust. CG defaults to one plausible mid-roughness everywhere, which is
why so much of it looks like plastic.

**How to see it:** a highlight on each material. If every highlight has the same width and the same
softness, the materials are the same material.

**Fix:** set roughness per material from a real reference, then add a roughness map with visible
variation at 1-5% amplitude. Add one imperfect thing per hero surface: a fingerprint, a scratch, a dried
drip.

## 3. Motion with no weight

Things start and stop at the same speed, and nothing else reacts. Weight is: acceleration that costs
something, a settle that overshoots once, secondary motion that arrives late (cloth, cable, hair, dust),
and a ground that reacts.

**How to see it:** look at three frames around any start or stop. If the object covers the same distance
in each, it is animated, not moved.

**Fix:** give it mass in the units of the scene (kg) and derive the motion; if it is keyframed, put the
ease on the *force*, not the position: fast in, long settle, one small overshoot, rest.

## 4. Perfect edges

Every real manufactured object has a bevel: 0.5-2 mm. Without it, an edge catches no light and reads as a
knife, which is a rendering artefact nobody can name but everybody sees.

**How to see it:** the edge where two faces meet at a bright angle. A CG edge is a hard line; a real one
is a thin bright stripe.

**Fix:** bevel every edge (Blender: bevel modifier, 2 segments, 1 mm; three.js: rounded box geometry, or
a normal-map chamfer on a cheap box).

## 5. Light with no reason and no darkness

Even, shadowless light from everywhere. Nothing in the frame is dark, so nothing reads as lit.

**How to see it:** squint. Is there a clear direction? Is any part of the frame near-black?

**Fix:** one key with a stated reason ("window, 4 pm, right"), one weak fill, and let the rest fall to
near-black. Then check the exposure: blown-out white is the usual price of adding light.

## 6. Clean surfaces

No dust, no smudges, no water marks, no wear where hands go. Perfect cleanliness is impossible in the
real world and instantly reads as CG.

**Fix:** one dirt pass per surface, in the places that make sense: fingerprints at handle height, dust on
upward faces, a wet ring where a cup stood, scratches in the direction of use.

## 7. Camera that moves like a crane on rails

A perfectly smooth move at constant velocity is the giveaway of a virtual camera. Real cameras have
operator micro-motion, a settle at the end of a dolly, a slight roll, and focus that breathes.

**Fix:** add 0.1-0.3% of a slow noise to position and 0.05 deg to rotation (seeded, function of `t`), end
the move with a 0.5 s settle, and never start and stop on the same frame.

## 8. Wrong scale tells

Depth of field too deep, no atmospheric falloff, horizon too sharp, texture detail that stays the same
size with distance. The eye uses these to judge size; when they disagree the object looks like a toy.

**Fix:** pick the lens and the aperture in real numbers, compute the focus distance to the hero, and add
haze proportional to distance. A 3 m object at 10 m with a 35 mm lens is *not* sharp at infinity.

## 9. Repetition

Forty identical crates at identical angles. The brain is very good at spotting the copy.

**Fix:** seeded variation on every instance: scale ±8%, rotation ±15 deg, one of three colours, small
position jitter. And break the grid: leave a gap, turn one crate over.

## 10. Post that is either absent or doing too much

No grain and no highlight rolloff reads as "clean render"; heavy bloom, crushed blacks and a vignette
read as "Instagram filter over a clean render".

**Fix:** one filmic tone curve, a tiny grain (1-2% at 1 px), bloom only on things brighter than white,
and leave the blacks where the light put them.

## 11. Numbers that do not obey physics

Drops moving at one speed, particles that never slow, a ball that bounces to the same height, cloth that
flaps at a constant rate. Anyone who has watched water knows.

**Fix:** derive from one number (gravity, wind speed, wheel speed) and let everything else follow. Then
check with the probe: the motion numbers in `motion.md` catch the worst of it.

## 12. Silhouettes that are too simple

A sphere is a sphere. A rock is a rock because of its outline.

**Fix:** displace the vertices with seeded noise before you ever look at a material, and check the
silhouette against the background at 100%. If the outline reads as a primitive, no shader will save it.

---

## Using this list

After each look round, write the three most fake things, worst first, in this format:

```
1. contact shadow under the left wheel is a grey oval 6 cm to the right of the tyre
2. the ice has one roughness: every highlight is the same width
3. the camera decelerates into the last frame, so the end feels like a lift stopping
```

Specific enough that someone else could fix it. Then fix only number one, render the same frames, and
compare side by side. Two changes at once and you cannot tell which one worked.
