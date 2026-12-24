// One skeleton for everybody. Feet at (0,0), faces +x, about 320 units tall.
import { INK, S, F, L, B, circ, rect, clamp } from './ink.js?v=a2ddd640';
export const HIP = -122, SH = -208;
// Two-bone limb as an inked tube. bend: +1 knee forward, -1 elbow back.
export function limb(g, x0, y0, x1, y1, len, bend, w, col, hi, w2 = w) {
  const dx = x1 - x0, dy = y1 - y0, d = clamp(Math.hypot(dx, dy), 1, len * 1.99), a = Math.atan2(dy, dx), b = Math.acos(clamp(d / 2 / len, -1, 1)) * bend;
  const kx = x0 + Math.cos(a - b) * len, ky = y0 + Math.sin(a - b) * len, ex = x0 + Math.cos(a) * d, ey = y0 + Math.sin(a) * d;
  g.lineCap = g.lineJoin = 'round';
  for (const [k, c] of [[9, INK], [0, col]]) { g.strokeStyle = c; g.lineWidth = w + k; g.beginPath(); g.moveTo(x0, y0); g.lineTo(kx, ky); g.stroke(); g.lineWidth = w2 + k; g.beginPath(); g.moveTo(kx, ky); g.lineTo(ex, ey); g.stroke(); }
  g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(kx, ky); g.stroke();
  if (hi) { const nx = Math.sin(a) * w * .26, ny = -Math.cos(a) * w * .26; B(g, [x0 + nx, y0 + ny + 8, kx + nx, ky + ny, ex + nx, ey + ny - 6], 5, hi); }
  return [ex, ey, Math.atan2(ey - ky, ex - kx), kx, ky];
}
// sp: how he is built. p: what he is doing right now.
export function fig(g, sp, p) {
  const ph = p.ph || 0, mv = p.mv || 0, cr = p.crouch || 0, hip = HIP * (sp.leg || 1) + cr * 34 - Math.abs(Math.sin(ph)) * 7 * mv, lean = p.lean || 0, wide = sp.wide || 1;
  const foot = (o, back) => {
    if (o) return o; const q = ph + (back ? Math.PI : 0), sw = Math.sin(q), spn = (sp.stance || 20) + cr * 16;
    return [sw * 46 * mv + (back ? -spn : spn) * (1 - mv), -Math.max(0, Math.cos(q)) * 26 * mv, mv * (sw < 0 && Math.cos(q) > 0 ? .45 : -.05)];
  };
  const leg = back => {
    const [fx, fy, fr = 0] = foot(back ? p.fb : p.ff, back), hx = back ? -9 * wide : 9 * wide; const e = limb(g, hx, hip, fx, fy - 16, 57 * (sp.leg || 1), 1, sp.lw || 31, back ? sp.pants2 : sp.pants, back ? null : sp.pantsHi, (sp.lw || 31) * .9);
    g.save(); g.translate(e[0], e[1] + 16); g.rotate(fr); sp.shoe(g, back); g.restore();
  };
  const ln = Math.sin(lean), hs = (x, y) => [x * wide - (y - hip) * ln * -1 * -1, y]; // shoulders follow the lean
  const shx = -ln * (SH - HIP), shy = hip + (SH - HIP) * Math.cos(lean);
  const arm = back => {
    const sx = shx + (back ? 20 : -22) * wide, sy = shy + 14, H = back ? p.hb : p.hf, sw = Math.sin(ph + (back ? 0 : Math.PI));
    const hx = H ? H[0] : sx + 10 + sw * 38 * mv, hy = H ? H[1] : sy + 92 - Math.abs(sw) * 10 * mv;
    const e = limb(g, sx, sy, hx, hy, sp.al || 52, H && H[2] ? H[2] : -1, sp.aw || 27, back ? sp.sleeve2 : sp.sleeve, back ? null : sp.sleeveHi, (sp.aw || 27) * .92);
    sp.sleeveCap?.(g, sx, sy, e[3], e[4], back); g.save(); g.translate(e[0], e[1]); g.rotate(e[2]); if (back) sp.wrist?.(g); if (sp.cuff) S(g, rect(-8, -(sp.aw || 27) * .55, 11, (sp.aw || 27) * 1.1, 4), sp.cuff, 4); S(g, circ(10, 0, sp.hand || 14, (sp.hand || 14) * .92), back ? sp.skin2 : sp.skin, 4.5); if (!back) { L(g, 'M8 -4 L18 -3 M8 3 L18 4', 2.2); if (sp.ring) L(g, 'M13 -11 L15 -3', 4.5, '#ffd23f'); } g.restore();
    (back ? p.itemB : p.itemF)?.(g, e[0], e[1], e[2]);
  };
  const hd = () => { g.save(); g.translate(shx - ln * -34 + (sp.hx || 4) + (p.hx || 0), shy - (sp.neck || 44) + (p.hy || 0)); g.rotate(lean * .55 + (p.headR || 0)); const k = sp.hs || .42; g.scale(k, k); sp.head(g, p); g.restore(); };
  p.under?.(g);
  if (!p.armsFront) arm(true); leg(true); leg(false);
  g.save(); g.translate(0, hip); g.rotate(lean); g.scale(wide, 1); sp.torso(g, p); g.restore();
  hd(); if (p.armsFront) arm(true); p.mid?.(g); arm(false); p.over?.(g);
}
export const shoe = (c, c2, sole, o = {}) => (g, back) => {
  if (o.boot) S(g, 'M-17 -34 L15 -34 L15 -18 C24 -16 38 -14 38 0 L-18 0Z', back ? c2 : c, 4.5, g => { F(g, rect(-20, -6, 62, 8), sole); for (let i = 0; i < 3; i++) L(g, `M4 ${-30 + i * 6} L16 ${-29 + i * 6}`, 2.4, o.lace || '#fff4dc'); B(g, [-10, -30, -12, -18, -10, -10], 4, '#6d6488'); });
  else S(g, 'M-18 -18 L9 -18 C16 -13 35 -11 36 0 L-18 1Z', back ? c2 : c, 4.5, g => { F(g, rect(-20, -6, 60, 9), sole); });
};
