// Comic-ink drawing helpers shared by every scene. Everything in the game is drawn with these.
export const INK = '#140d22', TAU = Math.PI * 2;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const outBack = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);

export function rng(seed) {
  let a = seed >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r();
  r.int = (a, b) => Math.floor(r.range(a, b + 1));
  r.pick = l => l[Math.floor(r() * l.length)];
  r.shuffle = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  return r;
}

// d is an SVG path string, or a flat [x,y,...] list that becomes a smooth closed curve.
const pathCache = new Map();
export function P(d) {
  if (d instanceof Path2D) return d;
  if (typeof d === 'string') { let p = pathCache.get(d); if (!p) { p = new Path2D(d); if (pathCache.size < 4000) pathCache.set(d, p); } return p; }
  return smooth(d, true);
}
export function smooth(a, closed) {
  const p = new Path2D(), n = a.length / 2, X = i => a[((i % n + n) % n) * 2], Y = i => a[((i % n + n) % n) * 2 + 1];
  const ix = i => closed ? i : clamp(i, 0, n - 1);
  p.moveTo(X(0), Y(0));
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const x0 = X(ix(i - 1)), y0 = Y(ix(i - 1)), x1 = X(i), y1 = Y(i), x2 = X(ix(i + 1)), y2 = Y(ix(i + 1)), x3 = X(ix(i + 2)), y3 = Y(ix(i + 2));
    p.bezierCurveTo(x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6, x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6, x2, y2);
  }
  if (closed) p.closePath();
  return p;
}
// Filled, inked shape. `inside` draws clipped to the shape (shadow planes, labels, texture).
export function S(g, d, fill, lw = 4, inside, ink = INK) {
  const p = P(d);
  g.lineJoin = g.lineCap = 'round';
  if (fill) { g.fillStyle = fill; g.fill(p); }
  if (inside) { g.save(); g.clip(p); inside(g); g.restore(); }
  if (lw) { g.strokeStyle = ink; g.lineWidth = lw; g.stroke(p); }
  return p;
}
export const L = (g, d, lw = 3, col = INK) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = lw; g.stroke(typeof d === 'string' ? P(d) : smooth(d, false)); };
export const F = (g, d, col) => { g.fillStyle = col; g.fill(P(d)); };
export const rect = (x, y, w, h, r = 0) => { const p = new Path2D(); r ? p.roundRect(x, y, w, h, r) : p.rect(x, y, w, h); return p; };
export const circ = (x, y, r, ry = r, a = 0) => { const p = new Path2D(); p.ellipse(x, y, Math.max(.01, r), Math.max(.01, ry), a, 0, TAU); return p; };
// Tapered brush stroke: thick in the middle, pointed at the ends.
export function B(g, a, w, col = INK) {
  const n = a.length / 2, st = 6, pts = [];
  const at = (i, k) => a[clamp(i, 0, n - 1) * 2 + k];
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < st; j++) {
    const t = j / st, q = k => { const p0 = at(i - 1, k), p1 = at(i, k), p2 = at(i + 1, k), p3 = at(i + 2, k); return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
    pts.push([q(0), q(1)]);
  }
  pts.push([at(n - 1, 0), at(n - 1, 1)]);
  const l = [], r = [];
  pts.forEach((p, i) => {
    const b = pts[Math.min(i + 1, pts.length - 1)], c = pts[Math.max(i - 1, 0)], dx = b[0] - c[0], dy = b[1] - c[1], m = Math.hypot(dx, dy) || 1;
    const k = w / 2 * Math.pow(Math.sin(Math.PI * (.06 + .88 * i / (pts.length - 1))), .7);
    l.push([p[0] - dy / m * k, p[1] + dx / m * k]); r.unshift([p[0] + dy / m * k, p[1] - dx / m * k]);
  });
  g.fillStyle = col; g.beginPath(); l.concat(r).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
}
// Union of circles with one clean outline: hair, trees, smoke, clouds.
export function cloud(g, cs, fill, lw = 4, ink = INK) {
  g.fillStyle = ink; for (const [x, y, r] of cs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of cs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
}
export function curl(g, x, y, r, a, turns, lw, col, dir = 1) {
  g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  const n = 14; for (let i = 0; i <= n; i++) { const t = i / n, q = a + dir * t * turns * TAU, k = r * (1 - t * .72); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * k, y + Math.sin(q) * k); }
  g.stroke();
}
export function hatch(g, x, y, w, h, gap, lw, col = INK, slope = .7) {
  g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
  for (let i = -h; i < w; i += gap) { g.moveTo(x + i, y + h); g.lineTo(x + i + h * slope, y); }
  g.stroke();
}
export function dots(g, x, y, w, h, gap, r0, r1, col) {
  g.fillStyle = col; g.beginPath(); let row = 0;
  for (let j = 0; j < h; j += gap * .87, row++) for (let i = (row % 2) * gap / 2; i < w; i += gap) { const r = lerp(r0, r1, j / h); if (r > .2) { g.moveTo(x + i + r, y + j); g.arc(x + i, y + j, r, 0, TAU); } }
  g.fill();
}
export function text(g, s, x, y, size, col, o = {}) {
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.sx) g.scale(o.sx, 1);
  g.font = `${o.w || 700} ${size}px ${o.font || 'Karantina'},'Rubik',sans-serif`; g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle'; g.direction = o.ltr ? 'ltr' : 'rtl';
  if (o.stroke) { g.lineJoin = 'round'; g.strokeStyle = o.stroke; g.lineWidth = o.lw || size * .16; g.strokeText(s, 0, 0); }
  g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
}
export function starburst(n, r0, r1, seed = 1) {
  const r = rng(seed), p = new Path2D();
  for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, k = (i % 2 ? r0 : r1) * r.range(.86, 1.12); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k * .8); }
  p.closePath(); return p;
}
const sprites = new Map();
// Draw once to an offscreen canvas centred on (0,0), then blit. The browser may wipe these canvases at any
// time (GPU reset, sleep, low memory), so each one remembers how to draw itself and can be checked and redrawn.
export function sprite(key, w, h, scale, draw) {
  let c = sprites.get(key);
  if (!c) {
    c = document.createElement('canvas'); c.width = Math.ceil(w * scale); c.height = Math.ceil(h * scale); c.lw = w; c.lh = h;
    c.redraw = () => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.save(); g.scale(scale, scale); g.translate(w / 2, h / 2); draw(g); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,.03)'; g.fillRect(0, 0, 2, 2); }; // faint corner mark: proof of life
    c.addEventListener('contextrestored', c.redraw); c.redraw(); sprites.set(key, c);
  }
  return c;
}
let probe, turn = 0; const alive = c => { probe ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); probe.clearRect(0, 0, 1, 1); probe.drawImage(c, 0, 0, 1, 1, 0, 0, 1, 1); return probe.getImageData(0, 0, 1, 1).data[3] > 0; };
// Checks one sprite per call; if it has been wiped, the rest usually have too, so all of them are redrawn.
export function guardSprites(all) { const l = [...sprites.values()]; if (!l.length) return false; if (!all && alive(l[turn++ % l.length])) return false; let n = 0; for (const c of l) if (!alive(c)) { c.redraw(); n++; } return n; }
export const fresh = c => { if (!alive(c)) c.redraw(); return c; };
export const blit = (g, c, x = 0, y = 0, k = 1) => g.drawImage(c, x - c.lw * k / 2, y - c.lh * k / 2, c.lw * k, c.lh * k);
export const dropSprites = prefix => { for (const k of sprites.keys()) if (k.startsWith(prefix)) sprites.delete(k); };
