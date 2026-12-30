// CHAPTER 1, lines 1 to 8. This is the worked example: read it before you write your own chapter.
'use strict';
// ---- things only this chapter needs (names start with the chapter) ----
const ch01box = (x, y, s = 1, r = 0, open = 0) => at(x, y, s, r, () => { rect(-92, -34, 184, 34, C.paper, { line: 6, dot: { a: .35, g0: .5 } }); rect(-92, -20, 184, 9, I.red, { line: 0, off: 0 }); if (open) shape([[-92, -34], [92, -34], [76, -150], [-76, -150]], C.paper, { line: 6, sm: false, dot: { a: .3 } }); });
const ch01slice = (x, y, s = 1, r = 0) => at(x, y, s, r, () => { shape([[-34, -30], [34, -30], [2, 52]], '#f0b92e', { line: 5, sm: false, dot: { a: .3 } }); shape([[-40, -34], [0, -46], [40, -34], [36, -20], [-36, -20]], '#b9783f', { sm: true, line: 5 }); for (const [u, v] of [[-12, -8], [13, -12], [2, 16]]) ell(u, v, 8, 7, I.red, { line: 3 }); });
const ch01room = (tt, o = {}) => { BEDROOM(); wardrobe(...BR.wd, 1, 0); nstand(...BR.ns, 1, o.lamp || 0); alarm(290, 762, .5, null, { h: o.h ?? 7, ring: o.ring }); };
const ch01PIZZA = { ...CROWD[4], hat: 'cap', hc: I.red, coat: I.red, pants: C.dark };

// 1 Monday morning. The alarm rings, the eye opens, the hand comes down on it
{ const de = say(1, 'decided') - .15;
  sh(1, de, (t, tt, a, b) => { const r = say(1, 'monday'), hit = r + .75, ringing = tt > r && tt < hit; ck(t, [[a, 640, 720, 1.5], [r + .1, 480, 720, 1.95], [b, 520, 710, 2.1]], () => {
    ch01room(tt, { ring: ringing ? tt : 0 });
    const k = go(tt, hit - .25, hit), px = lerp(640, 300, k), py = lerp(850, 676, k); // the hand lands on the clock exactly when the ringing stops
    bed(...BR.bed, 1, { up: 26, who: () => { headBed(act([[a, { lid: 1, m: 'smirk' }, .01], [r + .08, { lid: 0, m: 'o', by: 12, lx: -.5 }, .08], [hit, { lid: .55, m: 'flat', by: 0 }, .15]], tt), tt); if (tt > hit - .24) arm(px - 860, py - 930, -90, -98, .92, 'flat', { bx: -60, by: 66, tw: -30 * k }); } }); // drawn inside who(), so the blanket covers the shoulder
    if (ringing) for (let i = 0; i < 3; i++) for (const d of [-1, 1]) line([[290 + d * (64 + i * 18), 650 - i * 8], [290 + d * (78 + i * 20), 690], [290 + d * (64 + i * 18), 730 + i * 8]], 5, C.ink, { sm: true });
    beam(980, 1120, 700, 420, 270, 1150, .22); }); });
  // decided: sits up in the bed and grins at us
  sh(de, 2, (t, tt, a, b) => { const nv = say(1, 'never'); ck(t, [[a, 960, 600, 1.5], [nv, 960, 590, 1.32], [b, 960, 600, 1.42]], () => {
    BEDROOM(); nstand(430, 930, 1.1, 0); plantP(1560, 930, 1.3, tt);
    bedFront(tt, act([[a, { ly: .5, lid: .5, m: 'flat', y: 1330 }, .01], [a + .1, { y: 1130, lid: .1, ly: 0, m: 'smirk', by: 6 }, .35], [nv, { m: 'grin', tilt: -5, by: 10 }, .25], [nv + .9, { tilt: 3, lid: .3 }, .3]], tt, { x: 960, y: 1330, s: 1.5, legs: 0, h: .15 }), 800, { hands: 1 });
    beam(1100, 1260, 900, 560, -60, 1150, .2); }); }); }

// 2 seen from above: the best place in the world
sh(2, 3, (t, tt, a, b) => { const mv = say(2, 'move'), co = say(2, 'costs'); const [cx, cy, cz, cr] = track(t, [[a, 990, 600, .95, -5], [mv, 965, 470, 1.25, 0], [b, 960, 430, 1.45, 2]]); cam(cx, cy, cz, cr, () => { // a turned camera uses cam() directly
  floorTop('day'); rrect(540, 220, 840, 740, 40, I.rose, { line: 8, dot: { a: .3 } }); for (let i = 0; i < 16; i++) line([[565 + i * 53, 942], [565 + i * 53, 996]], 6, I.rose);
  for (const [x, r] of [[618, -8], [668, 6]]) at(x, 640, 1, r, () => { shape([[-20, -52], [18, -54], [22, 20], [14, 50], [-14, 50], [-22, 18]], C.B4, { ...L0, sm: true }); ell(0, 24, 13, 18, C.B0, { line: 0 }); });
  rrect(1296, 60, 200, 190, 14, I.wood, { line: 8, dot: { a: .35 } }); ell(1396, 150, 62, 62, '#ffe7a6', { line: 7, dot: { a: .25, g0: .5 } }); ell(1396, 150, 24, 24, '#fff7da', { line: 4 });
  at(1530, 700, 1, 0, () => { for (let i = 0; i < 9; i++) at(0, 0, 1, i * 40 + Math.sin(tt + i) * 2, () => shape([[10, -8], [90, -30], [180, -6], [90, 22]], i % 2 ? I.green : C.leaf, { sm: true, line: 5, dot: { a: .4 } })); ell(0, 0, 40, 40, C.paper, { line: 6 }); });
  const wig = tt > mv && tt < mv + .6 ? Math.sin(tt * 30) * 5 : 0;
  bedTop(960, 610, 1, { e: -96, br: 5 * Math.sin(tt * 2.4) + wig, who: () => yo(act([[a, { m: 'smirk', lid: .5 }, .01], [mv, { m: 'grin', lid: .2, tilt: 6 }, .2], [co, { lid: 1, m: 'smirk', tilt: -4 }, .3]], tt, { x: 0, y: 118, s: 1, h: .08, legs: 0, L: [-172, -262], R: [172, -262], lh: 'open', rh: 'open' }), tt) });
  shape([[-300, -60], [900, -60], [300, 1180], [-300, 1180]], 'rgba(255,228,150,.16)', { line: 0, off: 0 }); }); });

// 3 the text. The hero's own hands hold the phone, the words are on the screen
{ const bk = say(3, 'back') - .1, ms = "back in a year";
  sh(3, bk, (t, tt, a, b) => { ck(t, [[a, 960, 620, 1.12], [b, 960, 560, 1.4]], () => {
    BEDROOM(); wardrobe(...BR.wd, 1, 0); shape([[-300, 860], [500, 800], [960, 786], [1420, 800], [2300, 860], [2300, 1200], [-300, 1200]], I.sage, { sm: true, line: 9, dot: { a: .4, g0: .4, dir: [0, 1] } });
    const y = lerp(180, 0, eout(seg(tt, a, a + .35))) + Math.sin(tt * 2) * 3; at(0, y, 1, 0, () => {
      rrect(790, 300, 340, 600, 40, C.dark, { line: 9, dot: { col: C.cream, a: .15 } }); rrect(812, 340, 296, 520, 16, C.paper, { line: 5 }); rect(812, 340, 296, 70, I.red, { line: 4 }); text('BOSS', 960, 378, 44, C.paper, { ls: 3 });
      const n = Math.floor(seg(tt, a + .3, b - .45) * ms.length); rrect(846, 450, 240, 150, 22, C.mint, { line: 5 }); text(ms.slice(0, Math.min(n, 7)), 966, 500, 50, C.ink, { font: 'Pen' }); text(ms.slice(8, Math.max(8, n)), 966, 556, 50, C.ink, { font: 'Pen' });
      const press = pulse((tt * 5) % 1, 0, 1) * 10 * (tt < b - .45); arm(800, 760, 420, 1240, 1.5, 'grip', { by: 60 }); arm(1122, 720 + press, 1520, 1240, 1.5, 'grip', { by: 60 }); }); }); });
  // the boss reads it. The pause belongs to his face
  sh(bk, 4, (t, tt, a, b) => { const yr = say(3, 'year'); ck(t, [[a, 1010, 600, 1.15], [yr + .3, 1000, 560, 1.35], [b, 985, 530, 1.75]], () => {
    STAFF(); folk(1, 560, 1000, .95, { d: 1, walk: tt * 1.2, bob: Math.sin(tt * 7) * 2 }, tt);
    const p = act([[a, { lid: .3, ly: .6, m: 'flat', tilt: 0, by: 0 }, .01], [yr, { lid: 0, by: 12, m: 'o' }, .12], [yr + .55, { lx: .05, ly: 0, lid: .55, by: 0, m: 'flat' }, .2], [yr + 1.1, { lid: .8, tilt: 4 }, .3]], tt);
    pe({ ...p, ...CROWD[2], x: 980, y: 1100, s: 1.35, d: 1, legs: 0, tie: I.red, coat: C.plum, L: [850, 850], lh: 'flat', le: 1, R: [1130, 730], rh: 'grip', top: (n, f) => { at(f[0][0] + 6, f[0][1] - 34, 1, 8, () => { rrect(-32, -58, 64, 112, 10, C.dark, { line: 5 }); }); refinger(f, CROWD[2].skin); } }, tt);
    rect(766, 866, 488, 330, I.wood2, { line: 8, dot: { a: .45, g0: .35, dir: [0, 1] } }); rect(738, 834, 544, 36, I.wood, { line: 8, dot: { a: .3 } }); mug(1216, 836, 1.15); at(700, 1240, 1.6, 0, () => plantP(0, 0, 1.2, tt)); }); }); }

// 4 lunch: one camera move goes through the wall to the fridge
{ sh(4, 5, (t, tt, a, b) => { const lu = say(4, 'lunch'), fr = say(4, 'fridge') - .25, D = 2380; const [cx, cy, cz] = track(t, [[a, 470, 640, 1.7], [lu + .15, 520, 660, 1.6], [fr, 900, 640, 1.35], [say(4, 'another'), D + 1230, 600, 1.15], [b, D + 1420, 570, 1.4]]); cam(cx, cy, cz, 0, () => {
    if (cx < 3400) { ch01room(tt, { h: 1 }); const g = pulse(tt, lu - .1, .5); bed(...BR.bed, 1, { up: 26 + g * 20, who: () => headBed(act([[a, { lid: .6, m: 'flat' }, .01], [lu - .1, { lid: 0, m: 'o', by: 10, ly: .6 }, .12], [lu + .5, { lx: .9, ly: -.4, m: 'wob' }, .2]], tt), tt) }); for (let i = 0; i < 3; i++) if (g > 0) line([[930 + i * 34, 676 - i * 10], [950 + i * 40, 650 - i * 10 - g * 20], [944 + i * 46, 620 - i * 12 - g * 20]], 6, C.ink, { sm: true }); }
    rect(2250, -80, 130, 1300, C.brown, { line: 9, dot: { a: .5 } }); // the cut edge of the wall
    if (cx > 900) at(D, 0, 1, 0, () => { X.save(); X.beginPath(); X.rect(0, -100, 2300, 1400); X.clip(); KITCHEN(); glow(1560, 560, 620, '255,240,190', .7); // the fridge glows like treasure
      rrect(1390, 250, 340, 690, 26, C.paper, { line: 10, dot: { a: .35 } }); rect(1424, 286, 272, 400, '#fff3c8', { line: 6 }); for (const y of [410, 540]) rect(1424, y, 272, 12, I.steel, { line: 4 }); balls(1500, 398, .42, 5, { steam: 0 }); bottle(1640, 408, .8, I.red, 'JAM'); ch01slice(1500, 480, .9, 90); bottle(1610, 538, .85, C.mint, 'MILK'); for (let i = 0; i < 4; i++) ell(1470 + i * 58, 652, 25, 24, i % 2 ? I.red : C.leaf, { line: 5, dot: { a: .4 } }); shape([[1390, 250], [1250, 216], [1250, 980], [1390, 940]], C.paper, { line: 9, sm: false, dot: { a: .4 } }); rect(1398, 706, 324, 220, '#f4ead2', { line: 6 });
      X.save(); X.globalAlpha = .55; rays(1560, 470, 18, '#fff3c8', .5, t * .1, 900); X.restore(); X.restore(); });
    rect(2250, -80, 130, 1300, C.brown, { line: 9, dot: { a: .5 } }); }); }); }

// 5 the pizza guy: in through the door, and the boxes grow with every day
{ const ev = say(5, 'every') - .15;
  sh(5, ev, (t, tt, a, b) => { const st = say(5, 'straight'); ck(t, [[a, 1240, 640, 1.2], [st, 1080, 640, 1.3], [b, 900, 640, 1.5]], () => {
    BEDROOM(); nstand(...BR.ns, 1, 0); const wk = tt < st + .25, x = lerp(1900, 1210, go(tt, a, st + .3));
    bed(...BR.bed, 1, { k: 0 }); yo(act([[a, { h: .7, lx: .9, m: 'o', lid: .1, by: 8 }, .01], [st, { m: 'grin', lid: .1, ly: .1 }, .2]], tt, { x: 660, y: 950, s: 1.05, legs: 0, sq: .95, L: [600, 742], R: [lerp(760, 905, go(tt, st, st + .35)), 640], rh: 'open' }), tt); shape([[446, 752], [560, 722], [700, 712], [840, 704], [980, 726], [1130, 718], [1250, 712], [1284, 770], [1280, 858], [1100, 870], [900, 858], [680, 872], [452, 862]], I.sage, { sm: true, line: 8, seed: 9, dot: { a: .4, g0: .4, dir: [.2, 1] } }); for (const u of [640, 860, 1080]) line([[u, 734], [u - 10, 846]], 4, I.green);
    shadow(x, 1010, 120); pe({ ...ch01PIZZA, x, y: 1010, s: 1.12, d: -1, walk: wk ? tt * 1.6 : null, bob: wk ? Math.sin(tt * 16) * 3 : 0, m: 'smirk', L: [x - 200, 660], R: [x - 90, 668], lh: 'flat', rh: 'flat', mid: () => { at(-130, -306, 1, 0, () => { ch01box(0, 0, .95); }); } }, tt); }); });
  sh(ev, 6, (t, tt, a, b) => { const n = 1 + Math.floor(seg(tt, a, b - .5) * 13), wd = say(5, 'fifteen'); ck(t, [[a, 1080, 700, 1.5], [wd, 1080, 620, 1.2], [b, 1060, 560, 1.05]], () => {
    const nt = Math.floor((tt - a) * 5) & 1; ch01room(tt, { h: 1 + (tt - a) * 6, lamp: nt }); bed(...BR.bed, 1, { up: 26, who: () => headBed({ lid: .25, lx: .7, ly: -.5, m: 'grin' }, tt) });
    for (let i = 0; i < n; i++) { const q = i === n - 1 ? pop(tt, a + i * (b - a - .5) / 13, .16) : 1; ch01box(1400 + (hsh(i, 3) - .5) * 26, 960 - i * 36 - (1 - q) * 60, 1.15, (hsh(i, 7) - .5) * 5); }
    if (nt && tt < b - .5) lit([[330, 720, 700, '#ffe2a6'], [1400, 760, 500, '#a89cba']], '#5a4c86');
  });
    ticket(slide(t, a + .15), money(n * 15), 'DAY ' + n, { head: 'PIZZA', t, kick: pulse(tt % .23, 0, .23) * .4 }); }); } // the ticket hangs in front of the camera: outside ck()

// 6 a year of boxes: the camera climbs the tower, through the roof, into the clouds
sh(6, 7, (t, tt, a, b) => { const e = say(6, 'dollars'), k = go(t, a + .1, e), cy = lerp(640, -11760, k), v = Math.round(lerp(210, 5475, k) / 15) * 15, z = lerp(1.25, 1.0, k); cam(1100, cy, z, 0, () => {
  X.fillStyle = '#f3d9a4'; X.fillRect(-400, cy - 900, 3000, 1800); if (cy > -500) { ch01room(tt); bed(...BR.bed, 1, { up: 26, who: () => headBed({ lid: 0, lx: .8, ly: -.9, m: 'o' }, tt) }); rect(-320, -190, 2640, 130, I.wood2, { line: 9, dot: { a: .5 } }); shape([[-420, -190], [1000, -620], [2420, -190]], I.red, { line: 11, sm: false, dot: { a: .45 } }); shape([[1210, -330], [1250, -520], [1380, -560], [1560, -500], [1600, -300]], C.dark, { line: 7, sm: false }); }
  if (cy < -900) rays(1900, cy - 700, 26, '#f9e7bf', .6, t * .05);
  for (let i = 0; i < 46; i++) { const y = -900 - i * 260, q = .7 + hsh(i, 6) * .9; if (Math.abs(y - cy) < 900) at((i & 1 ? 1500 : 200) + hsh(i, 2) * 560 + Math.sin(tt * .5 + i) * 20, y, q, 0, () => shape([[-120, 20], [-90, -20], [-40, -24], [0, -56], [60, -30], [110, -10], [120, 20]], C.paper, { sm: true, line: 6, dot: { a: .2, g0: .5, dir: [0, 1] } })); }
  for (let i = 0; i < 365; i++) { const y = 960 - i * 35.4; if (Math.abs(y - cy) > 760) continue; const sw = Math.sin(i * .05 + tt * 1.3) * i * .08; // really 365 boxes: a sum is shown as things
    ch01box(1400 + sw + (hsh(i, 3) - .5) * 26, y, 1.15, (hsh(i, 7) - .5) * 5); }
  if (cy < -10000) { const sw = Math.sin(364 * .05 + tt * 1.3) * 29; at(1390 + sw, -11960, 1, 4 * Math.sin(tt * 3), () => { ell(0, -34, 40, 26, C.paper, { line: 6, dot: { a: .4 } }); ell(34, -62, 20, 18, C.paper, { line: 5 }); shape([[52, -64], [84, -56], [52, -50]], I.yel, { line: 4 }); ell(40, -66, 4, tt % 2 < .15 ? 1 : 4, C.ink, { line: 0 }); for (const d of [-8, 10]) line([[d, -10], [d, 8]], 5, I.yel2); }); } });
  if (k > .03 && k < .97) speed(14, .5 * Math.sin(k * Math.PI), C.paper, Math.floor(tt * 12)); ticket(1, money(Math.min(5475, v)), 'ONE YEAR', { head: 'PIZZA', t, bad: k >= 1, kick: pulse(t, e, .3) }); });

// 7 week two: the friends
sh(7, 8, (t, tt, a, b) => { const fr = say(7, 'friends') - .25; ck(t, [[a, 700, 680, 1.75], [fr, 760, 670, 1.55], [fr + .5, 900, 580, 1.0], [b, 900, 590, 1.06]], () => {
  ch01room(tt, { h: 8, lamp: 1 }); const g = i => pop(tt, a - .4 + i * .05); for (const [i, x, y, s, d] of [[0, 760, 850, .95, -1], [5, 1060, 850, .95, -1], [7, 1270, 850, 1, -1], [6, 560, 845, .9, 1]]) { const c = Math.sin(tt * 4 + i * 2); folk(i, x, y, s, { d, lx: .7, m: c > .2 ? 'o' : 'flat', bob: c * 3, [d > 0 ? 'R' : 'L']: [x + d * 70, y - 300 + c * 22], [d > 0 ? 'rh' : 'lh']: 'grip', top: (n, f) => { const h = f; at(h[0][0], h[0][1] - 26, .9, 180 + c * 10, () => ch01slice(0, 0)); } }, tt); }
  bed(...BR.bed, 1, { up: 16, who: () => headBed(act([[a, { lid: .1, lx: .4, ly: -.7, m: 'wob', by: 6 }, .01], [fr, { lx: .9, by: 12, lid: 0, m: 'o' }, .15], [fr + .8, { lx: .1, ly: 0, lid: .6, m: 'flat', by: 0 }, .25]], tt), tt) });
  ch01box(1010, 712, .8, -2, 1); ch01slice(940, 704, .7, 100); shadow(1330, 1040, 120); pe({ ...ch01PIZZA, x: 1330, y: 1040, s: 1.2, d: -1, m: 'grin', lx: .6, bob: Math.sin(tt * 6) * 3, L: [1200, 760], lh: 'open', R: [1440, 800], rh: 'fist' }, tt);
  lit([[330, 700, 900, '#ffe2a6'], [1000, 620, 900, '#e4c8a4']], '#7a6896'); glow(330, 700, 300, '255,222,140', .4); });
 });

// 8 night. The question is asked, not answered
sh(8, DUR, (t, tt, a, b) => { const yr = say(8, 'year'); ck(t, [[a, 1000, 640, 1.1], [yr, 640, 690, 1.65], [b, 600, 690, 1.85]], () => {
  ch01room(tt, { h: 2 }); at(1335, 420, 1, 0, () => { rect(-110, -130, 220, 260, C.paper, { line: 7 }); rect(-110, -130, 220, 66, I.red, { line: 6 }); text('DAY', 0, -94, 44, C.paper, { ls: 4 }); text('14', 0, 38, 130, C.ink); });
  bed(...BR.bed, 1, { up: 26 + 5 * Math.sin(tt * 2), who: () => headBed(act([[a, { lid: 1, m: 'flat' }, .01], [say(8, 'actually'), { lid: .2, lx: .2, ly: -.6 }, .2], [yr, { lid: 0, lx: .1, ly: 0, by: 8 }, .15], [yr + .9, { m: 'wob' }, .3]], tt), tt) }); ch01box(1010, 712, .8, -2); for (let i = 0; i < 9; i++) ch01box(1420 + (hsh(i, 3) - .5) * 26, 960 - i * 36, 1.1, (hsh(i, 7) - .5) * 5);
  lit([[620, 700, 520, '#cbbcd8'], [1000, 420, 600, '#7c6da6'], [910, 420, 260, '#a9a0cc']], '#352c5e'); beam(760, 1080, 900, 420, 290, 1000, .1); }); });
