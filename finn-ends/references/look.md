# The look

An old printed comic that moves. Thick wobbly ink, flat colour printed slightly off the line, halftone dots for shade, paper grain, soft dark corners.

## The one rule that makes it work
**One colour belongs to YOU and to nothing else.** The hero is drawn like a ball pen doodle in one colour: skin, hair, clothes, even the outline. Everyone else has black ink, big noses and skin and earth colours. You find the hero in half a second in a crowd of 40. So no sky, water, screen or shirt may use that colour. Windows are pale green, water is pale mint, night is violet.

Give the user their own hero before anything else: `world/look.js` holds the colour and the hair (`curl`, `spikes`, `bun`, `tuft`, or a function you write). A new channel should not go out with the sample hero. Blue, purple and pink stand out best. If the user wants green, orange or yellow, say that it will get lost between the plants, blankets and lamps, and if they still want it, recolour those: `I.sage`, `I.green`, `C.leaf`, `C.green`, `C.mint` (or the oranges) in `lib.js` and `places.js`, plus the coats in `CROWD`. A few leaves and signs have fixed colours, look at your stills.

## Colour
- Each place gets 3 or 4 colours of its own: sand and rose bedroom, green shop, orange diner, grey corridor.
- Far things are paler with thinner lines. Near things are dark and cut off by the frame.
- One light source per scene. Night is not a dark film over the picture: draw the scene, then `lit([...])` with lamps in it, then `glow()` on each lamp.

## Every picture has
1. a back (wall, window, skyline), a middle (the action) and something close in front (a plant, a shoulder, a table edge);
2. at least 5 small things that belong there;
3. a floor under every foot, a table under every cup, and `shadow()` under whatever stands;
4. hands that really touch what they hold;
5. one clear thing to look at.

## Words in the picture
Only on real objects: signs, screens, tickets, calendars, price tags. No captions, no subtitles, and never the sentence the voice is saying. Signs are readable, not cut off, not covered. When money or time is the point, use `ticket()` or `receipt()`.

## Characters
- Look first, then move, go a little too far, settle, blink. `act()` does the overshoot.
- The mouth does not follow the words. Moods do: `smirk`, `grin`, `flat`, `frown`, `wob`, `o`, `yell`.
- Extras always do something small: chew, turn, blink, stare at you.
- Seated people need their lap hidden (blanket, table, laptop) or a side view. A standing pose on a sofa looks broken.

## Camera and rhythm
| | Aim for |
|---|---|
| new picture or a clear new action | every 2.5 to 4.5 s, faster in the first minute |
| pictures a minute | 8 to 11 at least, 16 in the first minute |
| longest shot | 6 s, unless the stillness is the joke |
| camera moving | about 70% of the time, toward the next thing being said |
| changes that pass THROUGH something | about half: a wall, a door that swings over the lens, a box that fills the frame, the dark |
| camera / characters | 24 drawings a second / 12 a second. That mix makes it feel hand made and smooth |

Vary the size: hands that fill the frame, a wide crowd, from above, inside a cupboard, over a shoulder. **The one failure to avoid is the hero standing in front of a set and talking.**

## Jokes in the picture
Every sentence gets its own staged joke, and the joke is not a drawing of the sentence. Voice: "the fridge is in another room." Weak: the hero looks at a fridge. Good: the camera travels through the wall and the fridge glows like treasure.
Sums are shown as things: 365 boxes, not "365". Count them for real in the code.

Copy the craft, never somebody's work. Do not use another channel's mascot, sentences, jokes, thumbnails or titles, and do not draw real people's likeness.
