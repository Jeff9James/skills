# The drawing engine

Plain JavaScript on a canvas, 1920 x 1080, no libraries. Files load in this order and share one global scope, so **every name you add must be new** (start chapter helpers with `ch01`, `ch02`...):
`lib.js` pens and maths, `look.js` your hero, `chars.js` characters, `sets.js` and `places.js` places and props, `timing.js` word times (made by a tool, never edit), `kit.js` time helpers, `stage.js` camera and light helpers, `props.js` things only this film needs, `ch01.js`, `ch02.js`... the shots. Add every new chapter file to `index.html` between the SHOTS marks.

When you are not sure how a function works, read it. Each one is a few lines.

## A shot
```js
sh(3, say(3, 'back') - .1, (t, tt, a, b) => {            // from line 3 to just before the word "back"
  ck(t, [[a, 960, 620, 1.1], [b, 1000, 560, 1.4]], () => { // camera keys: [time, x, y, zoom, tilt]
    BEDROOM(); bed(...BR.bed, 1);
    yo(act([[a, { m: 'flat' }, .01], [a + .6, { m: 'grin', lid: .1 }, .3]], tt, { x: 1300, y: 1000, s: 1.1 }), tt);
  });
});
```
- `t` = exact time (24 a second), for the camera and money counters. `tt` = time on twos (12 a second), for everything characters and props do. `a`, `b` = start and end of the shot.
- In `sh(a, b, ...)` a whole number is a line of the script, anything else is a second. The next shot must start with **exactly the same expression** this one ends with, or there is a hole (magenta frame).
- Camera moves use `t`, never `tt`, or they stutter.
- Keep the tilt in `ck` small (up to 2): its edge check does not count tilt. For a real turn or a world bigger than the painted one use `const [x, y, z, r] = track(t, keys); cam(x, y, z, r, () => {...})` and fill the whole view yourself.
- Things that hang in front of the camera (`ticket`) are drawn after `ck()`, not inside it.

## Time
| | |
|---|---|
| `say(n, 'word')` | when that word is spoken in line n, the first time it comes in that line. Lower case, no punctuation: "you're" is `youre` |
| `ln(n)` | `[start, end]` of line n |
| `after('word', t)`, `wt('word', k)` | first time after second t, k-th time in the film |
| `seg(t, a, b)` 0 to 1 straight, `go(t, a, b)` soft, `slide(t, a, d)` fast then slow | progress |
| `pop(t, a)` appears with a bounce, `pulse(t, a, d)` up and down once, `spring(t, a, damping, speed)` wobble after a hit | accents |
| `track(t, [[time, v1, v2], ...])` | smooth path for any numbers |

Never type a second by hand. A new voice moves every word.

## Pens
`shape(points, fill, o)`, `line(points, width, colour, o)`, `rect(x, y, w, h, fill, o)`, `rrect(x, y, w, h, r, fill, o)`, `ell(x, y, rx, ry, fill, o)`, `text(s, x, y, size, colour, o)`.
Options: `line` ink width (8 near, 5 small, 0 none), `lc` line colour, `sm: true` smooth curve, `sm: false` hard corners, `dot: { a, g0, dir, col }` halftone shade (a = strength, g0 = where it starts 0 to 1, dir = direction), `pen: {...}` ball pen strokes (hero only), `off: 0` no print shift, `seed` another wobble, `taper` thin ends.
`text` options: `font: 'Sign'` (default), `'SignThin'`, `'Pen'`; `ls` letter spacing; `al: 'left'`; `rot`.
`at(x, y, scale, rotation, () => {...})` moves the origin. `layer(name, x, y, w, h, f)` paints still scenery once: the name must change when the picture changes.
Colours: `C.*` (ink, cream, paper, must, coral, green, mint, pink, brown, tan, plum, dark, leaf), `I.*` (wall, wood, wood2, yel, red, green, sage, rose, steel, conc, night). `C.B0` to `C.B4` are the hero only.

## The hero
`yo(p, tt, { mid, top })`. Position `x, y` = floor between the feet, `s` size.
| p | |
|---|---|
| `h` | head turn -1 left, 0 to us, 1 right |
| `lx, ly` | where the eyes look, -1 to 1 |
| `lid` | 0 wide open, .5 tired, 1 closed |
| `by, bl, br` | eyebrows up, left angle, right angle |
| `m` | smirk, grin, flat, frown, wob, o, yell |
| `tilt, lean, sq, hip` | head tilt, body lean, squash (1 = normal), hips down |
| `L: [x, y], R: [x, y]` | **put the hands on this point of the page.** Always use this when somebody holds or touches something |
| `lh, rh` | fist, grip, flat, open, point |
| `le, re` | 1 or -1: which way the elbow bends |
| `legs: 0` | no legs (behind a table, in a bed) |
| `la, ra` | hands as an offset from the shoulder, when no `L` / `R` is given |
| `lf, rf` | feet, offset from x, y. `ll: 1, rl: 1` bends that knee the other way |
| `beard` 0 to 1, `sleeve` colour | time has passed, another shirt |
| `hat, shades, mask, suit` | dressing up, see `you()` in chars.js |
| `rot` | whole body turned |

`act(keys, tt, base)` animates it: `[[time, { changes }, seconds], ...]`, each key keeps what came before. Spread it **first** and put fixed things after it: `yo({ ...act(...), x: 900 })`, because `act()` returns a full pose with x = 0. Or give x, y, s in `base`, as in the sample.
`...walk(tt, full cycles a second, length)` gives legs and arms of a walk (length is 62 if left out). Move x at about **4 x length x cycles x s** pixels a second or the feet slide.
**Holding things.** Two hooks draw something together with the character. Inside them 0, 0 is the floor between the feet and everything is already scaled by `s`, so do not use page points there. A hand is `[[x, y], angle]` in those same units.
| | behind the near arm | over everything |
|---|---|---|
| hero, `yo(p, tt, { mid, top })` | `mid(left, right)`: only the FAR hand exists yet. That is `right` when h >= 0, `left` when h < 0 | `top(left, right)` |
| others, `pe({ mid, top })` | `mid(far)` | `top(near, far)`: near is the left hand when d is 1, the right hand when d is -1 |
```js
yo({ x: 900, y: 1000, s: 1, L: [790, 790], lh: 'grip' }, tt, { top: left => { at(left[0][0], left[0][1] - 40, 1, 0, () => mug(0, 30, 1)); refinger(left); } });
```
After drawing a held thing, `refinger(hand)` draws the fingers on top of it (`refinger(hand, skin)` for other people). A hand close to the lens: `arm(x, y, fromX, fromY, size, 'grip', { bx, by })`, bx and by push the elbow out.

There is no ready view from behind. For one, draw a round head in `C.B1` with the hair on top.

## Other people
`folk(i, x, y, s, o, tt)` = one of 8 ready people. `pe({ shape, coat, skin, hat, nose, ... , x, y, s, d }, tt)` = your own. shape: tri, box, pear, thin, round. nose: big, long, ball, up. hat: a name from `HATS`. Also hair, bun, glasses, stache, tie, apron, cape, shirt. `d` 1 looks right, -1 left. `walk: tt * 1.4` walks. L, R, lh, rh, m, lid, lx, ly, by, tilt as above.
`clerk(p, tt)` is a tired man with a clipboard who is never impressed. Make your own running character the same way.

## Places
Painted from x -300 to 2300, y -60 to 1180. The camera cannot look past that edge unless you pass `free = 1` to `ck`.
- Home: `BEDROOM()` (bed, nightstand, wardrobe positions in `BR`), `LIVING()`, `KITCHEN()`. With 1 inside they are fake rooms in a shop.
- Shop: `AISLE()` with `inAisle(x, k)` to place people in depth, `BACKST()`, `WAREH()`, `CAFE([['SOUP', '$4']])`, `WASH()`, `STAFF()`, `ROOF(night)`.
- Outside and big: `OUTS(night, 'NAME')`, `MALL()`, `HALL()` with `hallDoor(k)`, `VOID()` bare concrete, `ATTIC()`.
- `DINER`, `BANK`, `STORE`, `BED` have `.back()` and front parts.
- Your own: `ROOM('ch02shed', { wall, wall2, pat: 'tile' | 'dot', fy: floorY, floor, skirt }, () => { still things })`.
- Bed: `bed(x, y, s, { up, c, who })` with `headBed(pose, tt)` inside `who`, `bedTop` from above, `bedFront` from the foot end.

## Sizes, with s = 1
| | |
|---|---|
| hero | 525 high to the top of the head, hair adds 60 to 130. Shoulders 306 above the floor, 88 apart. An arm reaches 160 from the shoulder. A target closer than 60 folds the arm oddly |
| other people | about 500 to 620 high |
| bed | 860 long, 370 high, head on the left. Middle of the pillow is 300 left of x and 214 above y |
| wardrobe 352 x 716, sofa 580 x 262, table and desk about 200 high, nightstand 140 x 170, floor lamp 480 high, mug 64 high | |
| text | capital letters are about 0.7 of the size |
A head and a sign in the same place is the most common mistake: work out both boxes first.

## Arguments you will need
`bed(x, y, s, { up: height of the duvet, k: 0 no duvet, c, who })`, `headBed(pose, tt)`, `bedTop(x, y, s, { e: start of the duvet, br: breathing, c, who, on })`.
`bedFront(tt, pose, e, { h, hands: 1, over, c, bits, prop })`: always in the middle of the page, e = height of the duvet edge (about 800). Wrap it in `at()` to move it.
`sofa(x, y, s, colour, () => things on it)`, `shelf(x, y, width, rows)`, `table(x, y, width, s, colour)` (y = table top), `desk(x, y, s, { pc: 1 })` (y = floor), `wardrobe(x, y, s, open 0 to 1, () => inside)`, `sign(x, y, w, h, 'TEXT' or ['TWO', 'LINES'], { rot, fill, line })`, `box(x, y, w, h, { c, lab })`, `cake` and `tuba(x, y, s)`, y = floor.
`beam(topLeft, topRight, bottomRight, bottomLeft, yTop, yBottom, strength)`, `framed(x, y, w, h, () => {...}, colour)`, `stamp(x, y, s, rot, 'PAID', k, colour)`, `coin(x, y, r, label)`, `clockW(x, y, r, hour, minute)`.

## Props
sofa, table, desk, shelf, wardrobe(x, y, s, open), nstand, flamp, tlamp, lamp, stool, box, cart, bagY, car, forklift, torch, clockW(x, y, r, hour, minute), alarm, mug, bottle, pan, cake, balls, plantP, plant(x, y, s, growth), folder, cash, coin, envelope, napkin, ptag, sign, arrow, tvset, console1, cabinet, coffeeMaker, polo, tinyPencil, pillow, tuba, cinder, `hallDoor(k)`. `penLine(points, k, width, { col })` and `penText(s, x, y, size, k, { col })` write themselves in the hero's colour: pass `col` when somebody else holds the pen.
Money and time: `ticket(k, '$195', 'DAY 13', { head, t, kick, bad })`, `receipt(x, y, s, r, rows, k)`, `till(...)`, `stamp(...)`.

## Light and air
`glow(x, y, r, 'r,g,b', a)`, `beam(...)` window light, `lit([[x, y, r, colour], ...], darkColour)` real darkness with lamps in it, `night(a)`, `dim`, `veil`, `shadow(x, y, r)`, `dust`, `speed` lines, `rays`, `ink(a)` fade to black, `fgHeads` dark heads close to the lens, `framed(x, y, w, h, f)` a picture in a frame.

## Traps
- A name used twice, or a `const` used before its file is loaded, stops the whole page. Run `gaps.py` after every edit.
- `for (const [x, y] of ...)` hides functions with the same name. Never call a variable `at`, `line`, `text`, `box`, `bed`, `hand`, `X`, `W`, `H`, `C`, `I`, `S`.
- An arm that crosses the face hides the joke. Bring it from below.
- Close up, drawn hands are the weak spot. Look at them at full size.
- `NO WORD ... IN LINE ...` in the output means the word is not in that line: fix it, or the timing is wrong. `after()` and `wt()` look through the whole film, so they can find the word in a later line without a warning.
