// Print engine: brush lines that wobble, flat fills printed slightly off the line, dot shading, pen scribble. 1920x1080 units.
'use strict';
const W = 1920, H = 1080, TAU = Math.PI * 2;
const C = { ink: '#1f1a22', cream: '#f6e9cc', paper: '#fdf7e8', must: '#e9ab35', coral: '#e5704a', green: '#2f7a66', mint: '#a9cfb6', pink: '#f2b8a0', brown: '#7a452c', tan: '#d9b27c', plum: '#5b3550', dark: '#2a2230', leaf: '#6f9a4e',
  B0: '#13246b', B1: '#2447c9', B2: '#4f7df3', B3: '#bcd2ff', B4: '#e9f0ff' }; // B* = YOU (set in look.js). Nothing else in the world may use this colour
let X = null, BOIL = 0;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, ease = k => { k = clamp(k); return k * k * (3 - 2 * k); }, eout = k => 1 - Math.pow(1 - clamp(k), 3), ein = k => Math.pow(clamp(k), 3);
const back = (k, c = 1.6) => { k = clamp(k); return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }, seg = (t, a, b) => clamp((t - a) / (b - a)), rad = d => d * Math.PI / 180;
const R = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hsh = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const n1 = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hsh(i, s), hsh(i + 1, s), u) * 2 - 1; };
// points -> dense wobbly points. sm = smooth curve through the points
function dense(p, o = {}) {
  const { closed = true, sm = false, rough = 1.5, seed = 1, step = 13 } = o, q = [], n = p.length;
  const at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), L = Math.hypot(c[0] - b[0], c[1] - b[1]), m = Math.max(1, Math.round(L / step));
    for (let j = 0; j < m; j++) { const t = j / m; if (sm) { const t2 = t * t, t3 = t2 * t; q.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]); } else q.push([lerp(b[0], c[0], t), lerp(b[1], c[1], t)]); }
  }
  if (!closed) q.push(p[n - 1]); const s = seed * 7 + BOIL * 131;
  return rough ? q.map((v, i) => [v[0] + n1(i * .45, s) * rough, v[1] + n1(i * .45, s + 50) * rough]) : q;
}
const poly = (q, closed = true) => { const P = new Path2D(); q.forEach((v, i) => i ? P.lineTo(v[0], v[1]) : P.moveTo(v[0], v[1])); if (closed) P.closePath(); return P; };
// brush line whose width breathes
function brush(q, w, col, closed, seed = 1, taper = 0) {
  const n = q.length; if (n < 2) return; const A = [], B = [];
  for (let i = 0; i < n + (closed ? 1 : 0); i++) { const v = q[i % n], a = q[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = q[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    let k = w * .5 * (1 + .34 * n1((i % n) * .23, seed * 3 + 9)); if (taper) k *= Math.pow(Math.sin(Math.PI * clamp((i + .4) / (n - .2), .02, .98)), taper); A.push([v[0] - dy * k, v[1] + dx * k]); B.push([v[0] + dy * k, v[1] - dx * k]); }
  X.fillStyle = col; X.fill(poly(A.concat(B.reverse()))); if (!closed && !taper) { X.beginPath(); X.arc(q[0][0], q[0][1], w * .45, 0, TAU); X.arc(q[n - 1][0], q[n - 1][1], w * .45, 0, TAU); X.fill(); }
}
const bbox = q => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of q) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
// printed dots, growing along direction (dx,dy): g0 = where dots start (0..1), max = biggest dot
function dots(q, P, o) { const { col = C.ink, a = .5, dir = [1, .6], g0 = .45, g1 = 1.05, gap = 10, max = .62 } = o, [x0, y0, x1, y1] = bbox(q), l = Math.hypot(...dir), dx = dir[0] / l, dy = dir[1] / l, pr = (x, y) => x * dx + y * dy;
  const c = [pr(x0, y0), pr(x1, y0), pr(x0, y1), pr(x1, y1)], lo = Math.min(...c), hi = Math.max(...c); X.save(); X.clip(P); X.globalAlpha *= a; X.fillStyle = col; X.beginPath(); let r = 0;
  for (let y = Math.floor(y0 / gap) * gap; y < y1 + gap; y += gap * .866, r++) for (let x = Math.floor(x0 / gap) * gap + (r & 1 ? gap / 2 : 0); x < x1 + gap; x += gap) { const k = clamp(((pr(x, y) - lo) / (hi - lo || 1) - g0) / (g1 - g0)); if (k > .02) { const s = gap * max * Math.sqrt(k); X.moveTo(x + s, y); X.arc(x, y, s, 0, 7); } } X.fill(); X.restore(); }
// ball pen scribble fill
function scrib(q, P, o) { const { col = C.B0, a = .5, ang = -58, gap = 9, w = 3, seed = 3, g0 = 0 } = o, [x0, y0, x1, y1] = bbox(q), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.hypot(x1 - x0, y1 - y0) / 2 + 6, c = Math.cos(rad(ang)), s = Math.sin(rad(ang)); X.save(); X.clip(P); X.globalAlpha *= a; X.strokeStyle = col; X.lineWidth = w; X.lineJoin = 'round'; X.beginPath(); let i = 0;
  for (let v = lerp(-r, r, g0); v < r; v += gap, i++) { const e = (i & 1 ? 1 : -1) * r * (1 - .1 * hsh(i, seed)), j = (hsh(i, seed + 5) - .5) * gap * .8; const px = cx + e * c - (v + j) * s, py = cy + e * s + (v + j) * c; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.stroke(); X.restore(); }
let OFF = [3, 2.5];
function shape(p, fill, o = {}) { const { line = 6, lc = C.ink, seed = 1, dot, pen, off = 1 } = o, closed = o.closed !== false, q = dense(p, { ...o, closed }), P = poly(q);
  if (fill) { X.save(); if (off) X.translate(OFF[0] * off, OFF[1] * off); X.fillStyle = fill; X.fill(P); if (dot) dots(q, P, dot); if (pen) (Array.isArray(pen) ? pen : [pen]).forEach(z => scrib(q, P, z)); X.restore(); } if (line) brush(q, line, lc, closed, seed); return P; }
const line = (p, w, col = C.ink, o = {}) => brush(dense(p, { closed: false, seed: 1, ...o }), w, col, false, o.seed || 1, o.taper || 0);
const rect = (x, y, w, h, fill, o = {}) => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, { seed: Math.round(x + y * 3), ...o });
const rrect = (x, y, w, h, r, fill, o = {}) => { const p = []; for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]]) for (let i = 0; i <= 4; i++) p.push([cx + r * Math.cos(rad(a + i * 22.5)), cy + r * Math.sin(rad(a + i * 22.5))]); return shape(p, fill, { seed: Math.round(x + y * 3), ...o }); };
const ell = (x, y, a, b, fill, o = {}) => { const p = [], n = Math.max(12, Math.round((a + b) / 9)); for (let i = 0; i < n; i++) p.push([x + a * Math.cos(i / n * TAU), y + b * Math.sin(i / n * TAU)]); return shape(p, fill, { sm: true, seed: Math.round(x * 3 + y), step: clamp((a + b) / 11, 3, 13), rough: clamp((a + b) / 60, .4, 1.5), ...o }); };
const at = (x, y, s, r, f) => { X.save(); X.translate(x, y); if (r) X.rotate(rad(r)); if (Array.isArray(s)) X.scale(s[0], s[1]); else if (s !== 1) X.scale(s, s); f(); X.restore(); };
// limb as ONE tapered curve through shoulder, elbow, hand, so joints never come apart
function limb(a, b, c, w0, w1, fill, o = {}) { const n = 16, A = [], B = [], mid = [2 * b[0] - (a[0] + c[0]) / 2, 2 * b[1] - (a[1] + c[1]) / 2], k = o.bend ?? .42, pt = t => { const qx = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * mid[0] + t * t * c[0], qy = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * mid[1] + t * t * c[1], lx = t < .5 ? lerp(a[0], b[0], t * 2) : lerp(b[0], c[0], t * 2 - 1), ly = t < .5 ? lerp(a[1], b[1], t * 2) : lerp(b[1], c[1], t * 2 - 1); return [lerp(qx, lx, k), lerp(qy, ly, k)]; };
  for (let i = 0; i <= n; i++) { const t = i / n, p = pt(t), u = pt(Math.max(0, t - .05)), v = pt(Math.min(1, t + .05)); let dx = v[0] - u[0], dy = v[1] - u[1]; const l = Math.hypot(dx, dy) || 1, w = lerp(w0, w1, t) / 2; A.push([p[0] - dy / l * w, p[1] + dx / l * w]); B.push([p[0] + dy / l * w, p[1] - dx / l * w]); }
  if (o.cap) { const u = pt(0), v = pt(.06), l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, a0 = Math.atan2(v[1] - u[1], v[0] - u[0]), cp = []; for (let i = 1; i < 6; i++) { const q = a0 - Math.PI / 2 - i / 6 * Math.PI; cp.push([u[0] + Math.cos(q) * w0 / 2, u[1] + Math.sin(q) * w0 / 2]); } B.reverse(); return shape(A.concat(B, cp), fill, { sm: false, step: 12, ...o }); }
  return shape(A.concat(B.reverse()), fill, { sm: false, step: 12, ...o }); }
// two bone reach: returns the elbow. side = +1 / -1 picks the bend direction
function ik(a, c, l1, l2, side) { let dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = (l1 + l2) * .995; if (d > m) { c = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = c[0] - a[0]; dy = c[1] - a[1]; d = m; } const u = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)) * side; return [[a[0] + dx / d * u - dy / d * h, a[1] + dy / d * u + dx / d * h], c]; }
function text(s, x, y, size, col = C.ink, o = {}) { X.save(); X.translate(x, y); if (o.rot) X.rotate(rad(o.rot)); X.font = `${o.w || ''} ${size}px "${o.font || 'Sign'}"`; X.textAlign = o.al || 'center'; X.textBaseline = 'middle'; if (o.ls) X.letterSpacing = o.ls + 'px'; if (o.sx) X.scale(o.sx, 1); if (o.shadow) { X.fillStyle = o.shadow; X.fillText(s, size * .06, size * .06); } if (o.stroke) { X.lineJoin = 'round'; X.strokeStyle = o.stroke; X.lineWidth = o.sw || size * .16; X.strokeText(s, 0, 0); } X.fillStyle = col; X.fillText(s, 0, 0); X.restore(); }
function rays(cx, cy, n, col, a, rot = 0, r = 2400) { X.save(); X.globalAlpha *= a; X.fillStyle = col; X.beginPath(); for (let i = 0; i < n; i++) { const u = rot + i / n * TAU, v = u + TAU / n / 2; X.moveTo(cx, cy); X.lineTo(cx + r * Math.cos(u), cy + r * Math.sin(u)); X.lineTo(cx + r * Math.cos(v), cy + r * Math.sin(v)); X.closePath(); } X.fill(); X.restore(); }
// cached layers for still scenery
const CACHE = {}; function cached(key, w, h, f) { if (!CACHE[key]) { const c = new OffscreenCanvas(w, h), k = X, b = BOIL; X = c.getContext('2d'); BOIL = 0; f(); X = k; BOIL = b; CACHE[key] = c; } return CACHE[key]; }
const LQ = 1.7, layer = (key, x, y, w, h, f) => X.drawImage(cached(key, Math.round(w * LQ), Math.round(h * LQ), () => { X.scale(LQ, LQ); f(); }), x, y, w, h);
// camera: looks at (cx,cy) with zoom z. depth(k) = things further away move and grow less (k 0..1)
let CAM = { x: 960, y: 540, z: 1, r: 0 };
const cam = (x, y, z, r, f) => { const o = CAM; CAM = { x, y, z, r }; X.save(); X.translate(W / 2, H / 2); if (r) X.rotate(rad(r)); X.scale(z, z); X.translate(-x, -y); f(); X.restore(); CAM = o; };
const depth = (k, f) => { const { x, y, z } = CAM; const q = 1 + (z - 1) * (.4 + .6 * k); X.save(); X.translate(x, y); X.scale(q / z, q / z); X.translate(-lerp(960, x, k), -lerp(540, y, k)); f(); X.restore(); };
// final paper pass: grain, dust, dark corners
function paperPass(fr, o = {}) { const g = cached('grain', 1024, 1024, () => { const im = X.createImageData(1024, 1024), r = R(5); for (let i = 0; i < im.data.length; i += 4) { const v = 118 + r() * 22 + (r() < .004 ? 45 : 0) - (r() < .004 ? 50 : 0); im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } X.putImageData(im, 0, 0); });
  X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .55; const k = Math.floor(fr / 3), ox = Math.floor(hsh(k, 1) * 900), oy = Math.floor(hsh(k, 2) * 900); for (let x = -ox; x < W; x += 1024) for (let y = -oy; y < H; y += 1024) X.drawImage(g, x, y); X.restore();
  X.save(); X.fillStyle = C.paper; for (let i = 0; i < 9; i++) { const q = Math.floor(fr / 5) + i * 7; X.globalAlpha = .5 * hsh(q, 9); X.beginPath(); X.arc(hsh(q, 3) * W, hsh(q, 4) * H, 1 + 2 * hsh(q, 5), 0, TAU); X.fill(); } X.restore();
  const v = X.createRadialGradient(W / 2, H * .47, H * .52, W / 2, H * .5, W * .66); v.addColorStop(0, 'rgba(40,16,24,0)'); v.addColorStop(1, `rgba(40,16,24,${o.vig ?? .42})`); X.fillStyle = v; X.fillRect(0, 0, W, H); }
