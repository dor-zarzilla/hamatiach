// Particles, comic sound-words and speech balloons. One pool per scene.
import { INK, TAU, S, F, L, circ, rect, text, starburst, clamp, outBack, cloud } from './ink.js?v=00f70780';
export class FX {
  constructor() { this.p = []; this.w = []; this.b = []; }
  burst(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const a = (o.a ?? -Math.PI / 2) + (Math.random() - .5) * (o.sp ?? 5), v = (o.v || 260) * (.4 + Math.random()); this.p.push({ k: o.k || 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g ?? 900, r: (o.r || 6) * (.6 + Math.random() * .8), c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c || '#fff', t: 0, l: (o.l || .8) * (.7 + Math.random() * .6), a: Math.random() * 6, va: (Math.random() - .5) * 14 }); } if (this.p.length > 260) this.p.splice(0, this.p.length - 260); }
  word(s, x, y, o = {}) { this.w.push({ s, x, y, t: 0, l: o.l || .8, z: o.z || 44, c: o.c || '#ffd23f', bg: o.bg, r: o.r ?? (Math.random() - .5) * .4, seed: Math.random() * 99 | 0 }); if (this.w.length > 7) this.w.shift(); }
  say(s, x, y, o = {}) { if (o.id) this.b = this.b.filter(b => b.id !== o.id); this.b.push({ s, x, y, t: 0, l: o.l || 1.4 + s.length * .055, ...o }); }
  update(dt) {
    for (const p of this.p) { p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; if (p.g <= 0) { p.vx *= 1 - dt * 1.5; } }
    this.p = this.p.filter(p => p.t < p.l); for (const a of [this.w, this.b]) for (const q of a) q.t += dt; this.w = this.w.filter(q => q.t < q.l); this.b = this.b.filter(q => q.t < q.l);
  }
  draw(g, st) {
    if (st) { for (const b of this.b) st.light(b.x, b.y - 70, 260, '#ffffff', .8, 130); for (const w of this.w) st.light(w.x, w.y, 170, '#ffffff', .6); }
    for (const p of this.p) {
      const k = 1 - p.t / p.l; g.save(); g.translate(p.x, p.y); g.rotate(p.a);
      if (p.k === 'puff') { g.globalAlpha = k * .75; S(g, circ(0, 0, p.r * (2 - k)), p.c, 3); }
      else if (p.k === 'coin') S(g, circ(0, 0, p.r, p.r * Math.abs(Math.cos(p.a * 2)) + 1), p.c, 2.6);
      else if (p.k === 'star') S(g, starburst(4, p.r * .35, p.r * k + 1, 1), p.c, 2);
      else if (p.k === 'bill') S(g, rect(-p.r * 1.5, -p.r * .8, p.r * 3, p.r * 1.6), p.c, 2.4);
      else if (p.k === 'heart') { g.rotate(-p.a); S(g, `M0 ${p.r} C${-p.r * 2} ${-p.r * .4} ${-p.r * .6} ${-p.r * 1.5} 0 ${-p.r * .4} C${p.r * .6} ${-p.r * 1.5} ${p.r * 2} ${-p.r * .4} 0 ${p.r}Z`, p.c, 2.6); }
      else { F(g, rect(-p.r * k, -p.r * k * .5, p.r * 2 * k, p.r * k), p.c); }
      g.restore();
    }
    for (const w of this.w) { const q = clamp(w.t / .16, 0, 1), o = clamp((w.l - w.t) / .15, 0, 1), k = outBack(q); g.save(); g.translate(w.x, w.y - w.t * 24); g.rotate(w.r); g.scale(k, k); g.globalAlpha = o; if (w.bg) { g.font = `700 ${w.z}px Karantina`; const u = g.measureText(w.s).width / 2 + w.z * .5, v = w.z * 1.05; g.save(); g.scale(1, v / u * 1.25); const p = starburst(15, u * .86, u * 1.14, w.seed); g.fillStyle = w.bg; g.fill(p); g.restore(); const q = new Path2D(); q.addPath(p, new DOMMatrix([1, 0, 0, v / u * 1.25, 0, 0])); g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = INK; g.stroke(q); } text(g, w.s, 0, 0, w.z, w.c, { stroke: INK, lw: w.z * .22 }); g.restore(); }
    for (const b of this.b) balloon(g, b.s, b.x, b.y, { k: outBack(clamp(b.t / .18, 0, 1)) * clamp((b.l - b.t) / .1, 0, 1), ...b });
  }
}
export function wrap(g, s, w) { const out = []; let l = ''; for (const q of s.split(' ')) { if (l && g.measureText(l + ' ' + q).width > w) { out.push(l); l = q; } else l = l ? l + ' ' + q : q; } out.push(l); return out; }
// Balloon whose tail tip is at (x,y). side: horizontal lean of the body.
export function balloon(g, s, x, y, o = {}) {
  const z = o.z || 25, k = o.k ?? 1; if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `600 ${z}px Rubik,sans-serif`; g.direction = 'rtl';
  const ls = wrap(g, s, o.w || 300), W = Math.max(...ls.map(l => g.measureText(l).width)) + z * 1.8, H = ls.length * z * 1.22 + z * 1.1, bx = (o.lean || 0) - W / 2, by = -H - 34;
  const c = o.bg || '#fffaf0'; g.lineJoin = 'round'; g.beginPath(); g.roundRect(bx, by, W, H, Math.min(H / 2, 26)); g.fillStyle = INK; g.save(); g.translate(5, 6); g.globalAlpha = .55; g.fill(); g.restore(); g.fillStyle = c; g.lineWidth = 5; g.strokeStyle = INK; g.fill(); g.stroke();
  const tx = clamp(0, bx + 34, bx + W - 34); g.beginPath(); g.moveTo(tx - 13, by + H - 1); g.quadraticCurveTo(tx - 4, by + H + 20, 0, 0); g.quadraticCurveTo(tx + 10, by + H + 14, tx + 15, by + H - 1); g.stroke(); g.fill(); g.fillRect(tx - 11, by + H - 5, 24, 6);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; ls.forEach((l, i) => g.fillText(l, bx + W / 2, by + z * .62 + z * .61 + i * z * 1.22)); g.restore();
}
