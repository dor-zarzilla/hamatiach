// Yoav, known as Kipi: the head he has in his own games, on this game's skeleton.
import { INK, TAU, S, L, F, B, P, circ, rect, cloud, curl, rng, lerp, clamp, sprite, blit, dots, text } from './ink.js?v=a2ddd640';
import { fig, shoe } from './rig.js?v=a2ddd640';
const SKIN = '#e8a982', SKIN2 = '#c27c63', LIT = '#f8c9a2', HAIR = '#2b2031', HAIR2 = '#574559', GREY = '#b8aab6', BEARD = '#3a2a35';

// mood: brow (−1 angry … 1 surprised), eye (0 closed … 1.5 bulging), look [x,y], mouth name, tilt
export const MOODS = {
  calm: { brow: 0, eye: .82, mouth: 'flat' }, smirk: { brow: .25, asym: .5, eye: .8, mouth: 'smirk' }, wow: { brow: 1, eye: 1.5, mouth: 'o' },
  grin: { brow: .4, eye: .95, mouth: 'grin' }, angry: { brow: -1, eye: .8, mouth: 'grit' }, disgust: { brow: -.6, asym: .7, eye: .62, mouth: 'wavy' },
  talk: { brow: .3, eye: .95, mouth: 'talk' }, sad: { brow: .5, sad: 1, eye: .8, mouth: 'frown' }, bliss: { brow: .8, eye: 1.35, mouth: 'awe', tears: 1 }, wink: { brow: .4, eye: .9, wink: 1, mouth: 'smirk' },
  // playing: one face per mouth shape, and worse ones for two at once
  rest: { brow: .25, eye: .8, mouth: 'rest', harp: 1 }, oo: { brow: 1, eye: 1.05, cross: 1, mouth: 'oo', harp: 1 }, ah: { brow: 1.25, eye: 1.6, mouth: 'ah', harp: 1 }, ee: { brow: -.75, eye: 1.35, mouth: 'ee', harp: 1 },
  ooah: { brow: 1, asym: .9, eye: 1.5, wild: .5, mouth: 'ooah', harp: 1 }, ooee: { brow: .6, asym: 1.2, eye: 1.45, wild: -.75, mouth: 'ooee', harp: 1 }, ahee: { brow: .9, asym: -.8, eye: 1.6, cross: 1, mouth: 'ahee', harp: 1 }, all: { brow: 1.4, eye: 1.7, cross: 1, wild: .4, mouth: 'ah', harp: 1 }
};

function hairTop(g) {
  const r = rng(77), cs = [];
  for (let i = 0; i < 46; i++) { const a = r.range(-Math.PI * 1.02, .02), k = Math.sqrt(r()) * .95; cs.push([Math.cos(a) * 104 * k + r.range(-6, 6), -122 + Math.sin(a) * 118 * k, r.range(20, 33)]); }
  for (let i = -4; i <= 4; i++) cs.push([i * 21 + r.range(-4, 4), -106 - (16 - i * i) * .9 + r.range(-4, 5), r.range(15, 21)]);
  cs.push([-104, -120, 24], [104, -122, 24], [-112, -146, 22], [113, -150, 22]);
  cloud(g, cs, HAIR, 5);
  // stray loops breaking the silhouette
  for (let i = 0; i < 26; i++) { const a = r.range(-Math.PI * 1.03, .03), x = Math.cos(a) * r.range(112, 126), y = -122 + Math.sin(a) * r.range(108, 126); curl(g, x, y, r.range(8, 16), r() * TAU, r.range(.6, .95), 4.4, INK, r() < .5 ? 1 : -1); }
  // curl texture
  for (const [x, y, q] of cs) for (let k = 0; k < 2; k++) {
    const c = r(), col = c < .52 ? HAIR2 : c < .72 ? '#7b6678' : c < .82 ? GREY : INK;
    curl(g, x + r.range(-9, 9), y + r.range(-9, 9), q * r.range(.45, .85), r() * TAU, r.range(.7, 1.35), r.range(2.6, 4.6), col, r() < .5 ? 1 : -1);
  }
  // rim light, upper left
  for (let i = 0; i < 18; i++) { const a = r.range(-Math.PI * .98, -Math.PI * .45); curl(g, Math.cos(a) * 104, -120 + Math.sin(a) * 104, r.range(8, 14), a - 1.2, .42, 4, '#ffb97e'); }
  for (let i = 0; i < 12; i++) { const a = r.range(-.75, .05); curl(g, Math.cos(a) * 106, -120 + Math.sin(a) * 102, r.range(8, 13), a - 1.2, .42, 4, '#4fd0d8'); }
}
function hairBack(g) { const r = rng(5), cs = []; for (let i = 0; i < 16; i++) cs.push([r.range(-72, 72), r.range(56, 128), r.range(16, 25)]); cloud(g, cs, '#1f1726', 5); for (const [x, y, q] of cs) curl(g, x, y, q * .75, r() * TAU, 1.1, 3.4, HAIR2); }

function mouth(g, k, t, talk) {
  const x = t * 16, U = (d, f, lw, i) => S(g, d, f, lw, i); g.save(); g.translate(x, 0);
  const teeth = (x, y, w, h, n) => { F(g, rect(x, y, w, h, 3), '#fff6e6'); for (let i = 1; i < n; i++) L(g, `M${x + w / n * i} ${y + 1} L${x + w / n * i} ${y + h - 1}`, 2, '#b9a2a0'); }, LIP = '#c9635f';
  const big = { oo: [1.3, 1.25], ah: [1.3, 1.16], ee: [1.12, 1.2], ooah: [1.3, 1.15], ooee: [1.12, 1.15], ahee: [1.12, 1.18] }[k]; if (big) { g.save(); g.translate(0, 68); g.scale(...big); g.translate(0, -68); }
  if (k === 'rest') { U('M-19 74 C-8 69 8 69 19 74 C20 88 8 93 0 93 C-8 93 -20 88 -19 74Z', '#5b1426', 5, () => teeth(-20, 70, 40, 9, 5)); }
  else if (k === 'oo') { for (const s of [-1, 1]) { B(g, [s * 40, 58, s * 31, 78, s * 37, 100], 7, SKIN2); B(g, [s * 25, 66, s * 19, 82, s * 25, 98], 5, SKIN2); } S(g, circ(0, 83, 21, 23), LIP, 5.5, g => { F(g, circ(-6, 74, 8, 5), '#ee9a92'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; L(g, `M${Math.cos(a) * 13} ${83 + Math.sin(a) * 14} L${Math.cos(a) * 20} ${83 + Math.sin(a) * 22}`, 2.4, '#94413f'); } }); S(g, circ(0, 83, 9, 11), '#5b1426', 4); }
  else if (k === 'ah') U('M-31 70 C-20 60 20 60 31 70 C41 104 28 146 0 147 C-28 146 -41 104 -31 70Z', '#5b1426', 6, g => { teeth(-32, 60, 64, 17, 7); S(g, circ(0, 143, 25, 26), '#e0566c', 4); B(g, [0, 124, 1, 136, 0, 146], 4, '#a9324a'); S(g, circ(0, 88, 5, 9), '#d8566a', 3); });
  else if (k === 'ee') { U('M-58 68 C-30 76 30 76 58 66 C60 86 48 104 0 105 C-48 104 -60 86 -58 68Z', '#5b1426', 6, g => { teeth(-60, 66, 120, 19, 11); teeth(-54, 88, 108, 19, 9); L(g, 'M-58 86 L58 86', 4); }); for (const s of [-1, 1]) { B(g, [s * 62, 56, s * 72, 70, s * 64, 86], 6, SKIN2); L(g, `M${s * 57} 62 C${s * 66} 66 ${s * 66} 74 ${s * 61} 80`, 4); } }
  else if (k === 'ooah') { U('M-16 72 C4 60 30 62 36 78 C42 108 26 134 8 134 C-10 134 -24 98 -16 72Z', '#5b1426', 6, g => { teeth(-14, 62, 52, 14, 5); S(g, 'M4 150 C-8 120 12 104 26 112 C40 122 34 150 20 156Z', '#e0566c', 4); }); }
  else if (k === 'ooee') { U('M-54 84 C-30 62 0 82 20 72 C34 62 52 60 56 72 C52 96 26 98 4 96 C-16 94 -36 108 -54 84Z', '#5b1426', 6, g => teeth(-56, 66, 116, 16, 10)); S(g, 'M-34 90 C-36 104 -34 126 -20 128 C-6 128 -6 106 -10 94Z', '#e0566c', 5, g => L(g, 'M-21 96 L-20 120', 3, '#a9324a')); }
  else if (k === 'ahee') { U('M-54 66 C-28 58 28 58 54 66 C58 102 34 138 0 138 C-34 138 -58 102 -54 66Z', '#5b1426', 6, g => { teeth(-56, 58, 112, 17, 10); teeth(-34, 124, 68, 16, 6); S(g, circ(0, 122, 28, 17), '#e0566c', 4); }); }
  if (big) g.restore();
  else if (k === 'talk') { const o = 6 + 13 * Math.abs(Math.sin(talk * 9)) * (.6 + .4 * Math.sin(talk * 5.3)); U(circ(0, 77, 20, o), '#5b1426', 4, g => { F(g, circ(0, 77 + o * .9, 15, 8), '#d8566a'); F(g, rect(-14, 77 - o - 4, 28, 8), '#fff6e6'); }); }
  else if (k === 'o') U(circ(0, 82, 15, 19), '#5b1426', 4.5, g => F(g, circ(0, 99, 13, 9), '#d8566a'));
  else if (k === 'awe') U('M-27 68 C-15 60 15 60 27 68 C28 98 14 112 0 112 C-14 112 -28 98 -27 68Z', '#5b1426', 4.5, g => { F(g, rect(-24, 58, 48, 13), '#fff6e6'); F(g, circ(0, 112, 20, 14), '#d8566a'); });
  else if (k === 'grin') U('M-36 68 C-16 76 16 76 36 66 C34 92 18 102 0 102 C-18 102 -33 92 -36 68Z', '#5b1426', 4.5, g => { F(g, 'M-40 62 L40 60 L36 84 C16 88 -16 88 -36 84Z', '#fff6e6'); for (let i = -2; i <= 2; i++) L(g, `M${i * 11} 70 L${i * 10.5} 87`, 1.6, '#a88'); });
  else if (k === 'grit') U('M-30 72 C-14 66 14 66 30 72 C32 84 28 92 22 92 L-22 92 C-28 92 -32 84 -30 72Z', '#fff6e6', 4.5, g => { L(g, 'M-30 81 L30 81', 2.4); for (let i = -2; i <= 2; i++) L(g, `M${i * 11} 68 L${i * 11} 94`, 2); });
  else if (k === 'wavy') { L(g, 'M-28 82 C-20 72 -13 74 -7 81 C-1 88 8 86 13 79 C18 73 24 75 29 81', 6); B(g, [-14, 92, 0, 96, 14, 92], 4, SKIN2); }
  else if (k === 'frown') { L(g, 'M-24 86 C-14 74 14 74 24 86', 6); B(g, [-12, 93, 0, 90, 12, 93], 4, SKIN2); }
  else if (k === 'smirk') { S(g, 'M-24 78 C-8 72 -2 78 4 76 C14 74 24 72 33 62 C32 80 16 90 2 90 C-10 90 -20 86 -24 78Z', '#c9635f', 0); L(g, 'M-26 78 C-10 82 14 82 34 61', 5.5); L(g, 'M32 55 C38 58 40 63 39 69', 3.4); }
  else { S(g, 'M-24 77 C-12 70 -5 74 0 74 C5 74 12 70 24 77 C14 91 -14 91 -24 77Z', '#c9635f', 0); L(g, 'M-26 78 C-10 81 10 81 26 78', 5); }
  g.restore();
}

function eye(g, x, y, sd, m, t, blink) {
  const o = clamp((m.wink && sd > 0 ? 0 : m.eye * (1 + (m.wild || 0) * sd * .55)) * (1 - blink), 0, 1.75), w = 25 + Math.max(0, m.eye - 1.2) * 9, h = 15 * o; g.save(); g.translate(x, y);
  // tired bag and socket shade
  F(g, circ(0, 1, w + 6, 19), '#cf8b70'); B(g, [-w + 4, 15, 0, 24, w - 2, 15], 4.5, SKIN2);
  if (o < .1) { B(g, [-w, 0, 0, 8, w, -2], 7); L(g, `M${sd * w} -1 L${sd * (w + 8)} -7`, 3); g.restore(); return; }
  S(g, `M${-w} 2 C${-w * .5} ${-h * 1.25} ${w * .5} ${-h * 1.25} ${w} 0 C${w * .5} ${h * 1.05} ${-w * .5} ${h * 1.05} ${-w} 2Z`, '#fffaf0', 0, g => {
    const lx = m.cross ? -sd * 9 : (m.look ? m.look[0] : t * .5) * 9, ly = (m.look ? m.look[1] : 0) * 6, r = m.eye > 1.2 ? 8.6 : 10.5;
    F(g, circ(lx, ly, r), INK); F(g, circ(lx, ly, r - 2.2), '#8a6a3c'); F(g, circ(lx, ly + 2, r - 4.5), '#b99a55'); F(g, circ(lx, ly, r * .46), INK); F(g, circ(lx - 3, ly - 4, 2.8), '#fff');
    g.globalAlpha = .3; F(g, rect(-w, -h - 6, w * 2, h * .62 + 6), '#7a5570'); g.globalAlpha = 1;
  });
  B(g, [-w - 3, 4, -w * .5, -h * .86, w * .4, -h * .94, w + 4, 1], 8); B(g, [-w * .7, h * .62 + 1, 0, h * .84, w * .8, h * .5 + 1], 3);
  L(g, `M${sd * (w + 1)} 0 L${sd * (w + 9)} -4`, 2.6); L(g, `M${sd * (w + 1)} 5 L${sd * (w + 9)} 6`, 2.2);
  g.restore();
}

// Head centred near (0,0); chin at 140, hair to −260.
export function head(g, m, o = {}) {
  const t = o.turn || 0, tk = o.talk || 0, bl = o.blink || 0, sq = o.sway || 0, bn = o.beanie;
  g.save(); g.translate(-t * 8, 0); blit(g, sprite('yb', 260, 330, 1.5, hairBack), 0, 0); g.restore();
  // ears
  for (const sd of [-1, 1]) { const k = 1 + sd * t * -.35; if (k < .75 && Math.abs(t) > .8) continue; g.save(); g.translate(sd * 80 - t * 13, 2); g.scale(sd * k, 1); S(g, 'M-6 -26 C10 -40 26 -28 23 -6 C21 12 12 26 -2 28Z', SKIN, 5, g => F(g, 'M-6 10 L30 -4 L20 40 L-10 40Z', SKIN2)); B(g, [2, -20, 14, -14, 10, 2, 3, 6], 4); g.restore(); }
  if (t > -.8) { const ex = -96 - t * 13; S(g, circ(ex + 3, 39, 9.5, 11), null, 7.5); L(g, `M${ex - 4} 32 A9.5 11 0 1 0 ${ex + 12} 37`, 4, '#dfe7ee'); }
  // face
  S(g, 'M-80 -84 C-88 -26 -84 30 -73 68 C-60 110 -30 140 0 142 C30 140 60 110 73 68 C84 30 88 -26 80 -84 C70 -134 -70 -134 -80 -84Z', SKIN, 6, g => {
    F(g, 'M95 -140 L95 160 L10 160 C52 120 62 60 57 6 C52 -40 60 -90 44 -140Z', SKIN2); // shadow side
    F(g, circ(-40 + t * 10, -58, 26, 13, -.2), LIT); F(g, circ(-50 + t * 10, 34, 13, 8, .3), LIT);
    // shaved sides
    for (const sd of [-1, 1]) { g.save(); g.scale(sd, 1); F(g, 'M60 -140 C64 -96 66 -66 68 -36 L64 -22 L95 -14 L95 -140Z', sd > 0 ? '#6b4d5a' : '#8d6a70'); dots(g, 58, -112, 36, 100, 6, 1.5, 1.5, HAIR); g.restore(); }
    // beard
    F(g, 'M-96 -34 L-73 -32 C-73 6 -70 26 -54 46 C-46 56 -40 66 -40 84 C-34 100 -20 106 0 106 C20 106 34 100 40 84 C40 66 46 56 54 46 C70 26 73 6 73 -32 L96 -34 L96 170 L-96 170Z', BEARD);
    F(g, 'M95 -40 L95 160 L14 160 C54 128 62 60 60 20 L74 -34Z', '#241827');
    const r = rng(9); for (let i = 0; i < 74; i++) { const a = r.range(.12, Math.PI - .12), k = r.range(.8, 1.03), x = Math.cos(a) * 76 * k, y = 34 + Math.sin(a) * 100 * k, mid = Math.abs(x) < 34; B(g, [x, y, x * .97 + r.range(-3, 3), y + 7, x * .92, y + r.range(11, 16)], r.range(1.8, 3), r() < (mid ? .62 : .2) ? GREY : r() < .5 ? '#6d525c' : INK); }
  });
  g.save(); g.translate(t * 17, 0);
  // forehead lines
  const br = m.brow || 0; if (br > .3) for (let i = 0; i < 3; i++) B(g, [-36 + i * 3, -76 - i * 12, 0, -81 - i * 12, 36 - i * 3, -75 - i * 12], 2.2 + br, SKIN2); if (br < -.4) { L(g, 'M-7 -46 L-4 -28', 3.4, '#8f4f48'); L(g, 'M8 -46 L5 -28', 3.4, '#8f4f48'); }
  eye(g, -35, -13, -1, m, t, bl); eye(g, 36, -13, 1, m, t, bl);
  for (const sd of [-1, 1]) { // brows
    const as = (m.asym || 0) * sd, y = -39 - (br * 15 + as * 13) - (m.eye > 1.2 ? 5 : 0), inn = br < 0 ? -br * 14 : (m.sad ? -14 : 0);
    B(g, [sd * 9, y + inn, sd * 30, y - 8, sd * 50, y - 5, sd * 65, y + 7 + (m.sad ? 6 : 0)], 13, HAIR);
  }
  // nose
  F(g, 'M8 -20 C14 10 24 26 21 38 C18 48 4 48 0 47 L6 20Z', SKIN2); B(g, [-7, -14, -10, 8, -15, 24, -19, 36], 4.4); B(g, [-19, 34, -22, 45, -12, 47], 5); B(g, [-12, 46, 0, 52, 12, 46], 5.6); B(g, [12, 46, 23, 44, 20, 32], 5); F(g, circ(-3, 28, 5, 9, .2), LIT);
  F(g, circ(34, 24, 2.4), '#7d4a44'); F(g, circ(-52, 14, 1.8), '#7d4a44');
  g.restore();
  mouth(g, m.mouth, t, tk);
  g.save(); g.translate(t * 17, m.mouth === 'grin' || m.mouth === 'awe' ? -3 : 0);
  for (const sd of [-1, 1]) { g.save(); g.scale(sd, 1); S(g, 'M3 55 C14 51 30 54 41 64 C49 71 51 80 48 89 C42 80 32 73 20 71 C12 70 6 68 3 64Z', BEARD, 3); for (let i = 0; i < 5; i++) B(g, [8 + i * 8, 57 + i * 2, 14 + i * 8, 61 + i * 3, 18 + i * 8, 69 + i * 3], 2, i % 3 ? '#6d525c' : GREY); g.restore(); }
  if (['flat', 'smirk', 'wavy', 'frown', 'grit', 'rest'].includes(m.mouth)) S(g, 'M-9 95 C-4 92 4 92 9 95 L5 109 L-5 109Z', BEARD, 0);
  g.restore();
  if (m.harp) harp(g, t * 16 + (m.mouth === 'ee' ? 0 : 0), o.pl ?? 9, m.mouth);
  if (m.tears) for (const sd of [-1, 1]) S(g, `M${sd * 40 + t * 17 - 5} 8 C${sd * 46 + t * 17} 34 ${sd * 48 + t * 17} 50 ${sd * 46 + t * 17} 62 C${sd * 44 + t * 17} 68 ${sd * 38 + t * 17} 66 ${sd * 38 + t * 17} 58Z`, '#8fe3f5', 2.6);
  // hair or beanie
  if (bn) beanie(g, t); else { g.save(); g.translate(t * 3, -92); g.transform(1, 0, sq * .35, 1 + (o.bounce || 0) * .06, 0, 0); g.translate(0, 92); blit(g, sprite('yh', 320, 580, 1.6, hairTop), 0, 0); g.restore(); }
  if (o.lamp) { g.save(); g.translate(t * 20, 0); S(g, 'M-92 -88 C-50 -108 50 -108 92 -88 L92 -72 C50 -92 -50 -92 -92 -72Z', '#e0344f', 4.5); S(g, rect(-24, -114, 48, 34, 10), '#2c2740', 4.5); S(g, circ(0, -97, 14), '#fff6cf', 4); F(g, circ(-4, -101, 5), '#fff'); g.restore(); }
}
// The jaw harp: a steel keyhole frame against the teeth, a tongue that shivers, a finger that plucks.
// k = seconds since the last pluck.
function harp(g, x, k, mo) {
  const sw = Math.sin(k * 78) * 17 * Math.exp(-k * 4.2), hit = k < .13 ? 1 - k / .13 : 0; g.save(); g.translate(x + 26, mo === 'oo' ? 84 : 74); g.scale(.8, .8); g.rotate(Math.sin(k * 60) * .05 * Math.exp(-k * 7));
  for (const [w, c] of [[14, INK], [6.5, '#cfdcec']]) L(g, 'M-10 -5 L34 -6 C50 -38 94 -27 92 2 C94 31 50 38 34 8 L-10 6', w, c); L(g, 'M44 -16 C54 -26 72 -26 80 -16', 3, '#fff');
  for (const [w, c] of [[9, INK], [4, '#ffd23f']]) L(g, `M92 1 L24 1 C10 1 0 ${1 + sw * .4} -4 ${1 + sw} L-12 ${-16 + sw}`, w, c);
  if (k < .7) for (let i = 0; i < 3; i++) { const q = k * 2.4 - i * .22; if (q < 0 || q > 1) continue; g.globalAlpha = 1 - q; for (const s of [-1, 1]) L(g, `M${s * (46 + q * 90) + 20} ${-26 - q * 30} C${s * (66 + q * 106) + 20} -8 ${s * (66 + q * 106) + 20} 14 ${s * (46 + q * 90) + 20} ${32 + q * 30}`, 7 - q * 3, '#5ee0c0'); } g.globalAlpha = 1;
  const off = clamp(k / .05, 0, 1) * (1 - clamp((k - .42) / .3, 0, 1)); g.translate(-46 - off * 96, 4 + off * 62); g.rotate(-.3 - off * .75); S(g, 'M-72 108 C-78 66 -62 44 -40 38 L-9 -6 C-2 -16 14 -9 9 5 L-7 40 C6 48 12 66 4 112Z', SKIN, 5.5, g => F(g, 'M-20 44 L34 34 L34 120 L-34 120Z', SKIN2)); L(g, 'M-38 42 C-28 48 -18 58 -16 68 M-54 56 C-42 60 -36 68 -34 80', 3.6); g.restore();
}
function beanie(g, t) {
  S(g, 'M-94 -72 C-104 -150 -70 -214 0 -216 C70 -214 104 -150 94 -72Z', '#231c33', 6, g => { F(g, 'M30 -230 C70 -180 72 -110 60 -60 L120 -60 L120 -230Z', '#150f22'); });
  S(g, 'M-98 -118 C-50 -134 50 -134 98 -118 L98 -62 C50 -80 -50 -80 -98 -62Z', '#2f2645', 6);
  text(g, 'VEGAN', t * 12, -106, 40, '#fff6e6', { ltr: 1, sx: 1.25 }); text(g, 'FOR ALL ANIMALS', t * 12, -82, 14, '#fff6e6', { ltr: 1 });
}

// the moods this game asks for, in his own faces
export const YM = { calm: MOODS.calm, happy: MOODS.grin, soft: MOODS.smirk, sip: MOODS.bliss, smirk: MOODS.smirk, shock: MOODS.wow, twitch: MOODS.disgust, grit: MOODS.angry, hurt: { brow: .5, sad: 1, eye: .05, mouth: 'grit' }, rage: { brow: -1.15, eye: 1.6, wild: .3, mouth: 'ahee' }, rest: MOODS.rest, oo: MOODS.oo, ah: MOODS.ah, ee: MOODS.ee, all: MOODS.all };
export const YOAV = {
  skin: SKIN, skin2: SKIN2, pants: '#3a4a8c', pants2: '#232b52', pantsHi: '#6478c8', sleeve: '#332d54', sleeve2: '#1a1630', sleeveHi: '#5e568c', cuff: '#fff0d4', wide: 1, hs: .37, neck: 50, hx: 6, hand: 13.5, aw: 26, lw: 30, stance: 22, al: 54, shoe: shoe('#fff4e0', '#a8a3bd', '#e0344f'),
  head(g, p) { if (p.shiver) g.translate((Math.random() - .5) * 9, (Math.random() - .5) * 9); head(g, YM[p.mood] || YM.calm, { turn: p.turn ?? .7, lamp: 1, sway: p.sway || 0, bounce: p.bounce || 0, pl: p.pl }); },
  torso(g) {
    S(g, 'M-33 12 C-42 -36 -40 -80 -26 -97 L24 -97 C40 -80 42 -36 32 12 C12 20 -14 20 -33 12Z', '#332d54', 5.5, g => { F(g, 'M-50 30 L-50 -110 L-24 -110 C-34 -60 -28 -20 -16 30Z', '#1a1630'); S(g, 'M6 -104 C20 -66 18 -20 12 24 L52 24 L44 -100Z', '#221d3c', 3); L(g, 'M2 -104 C15 -66 13 -20 7 22', 13); L(g, 'M2 -104 C15 -66 13 -20 7 22', 7, '#fff0d4'); B(g, [30, -78, 36, -40, 29, 2], 4, '#5e568c'); S(g, 'M-26 -26 L-6 -24 L-7 2 L-27 0Z', '#251f42', 3); });
    cloud(g, [[-26, -94, 12], [-12, -100, 12], [4, -101, 11], [18, -98, 11], [28, -92, 10]], '#fff0d4', 4);
  }
};
export const yoav = (g, p) => fig(g, YOAV, p);
// What he finds in the rubbish: a vase somebody was mad enough to throw out.
export function vase(g, x, y, a = 0, k = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); S(g, 'M-9 -36 L9 -36 C6 -22 26 -14 22 8 C20 20 13 26 10 30 L-10 30 C-13 26 -20 20 -22 8 C-26 -14 -6 -22 -9 -36Z', '#25b7a8', 4.5, g => { F(g, 'M4 -40 L30 -40 L30 40 L2 40 C14 20 14 -10 4 -40Z', '#157a78'); F(g, rect(-30, -4, 60, 11), '#fff0d4'); for (let i = -2; i < 3; i++) F(g, circ(i * 10, 1.5, 3), '#e0344f'); B(g, [-15, -8, -12, -18, -5, -26], 4, '#8ff0e0'); L(g, 'M-4 14 l6 5 l-4 5 l6 6', 2.6, '#fff0d4'); }); S(g, rect(-14, -42, 28, 8, 3), '#ffd23f', 4); S(g, rect(-14, 28, 28, 7, 3), '#ffd23f', 4); g.restore(); }
