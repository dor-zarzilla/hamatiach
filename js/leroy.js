// Leroy. One big parametric head for the close-ups, the same head small for the street.
import { INK, TAU, S, L, F, B, circ, rect, cloud, rng, lerp, clamp, sprite, blit, dots, text, P, curl } from './ink.js?v=a2ddd640';
import { fig, shoe } from './rig.js?v=a2ddd640';
const SK = '#e2ab88', SK2 = '#b97f6a', LIT = '#f5cbaa', HAIR = '#2a1f2b', HAIR2 = '#5b4550';
export const MOODS = {
  calm: { brow: 0, eye: .56, mouth: 'flat' }, happy: { brow: .45, eye: .5, mouth: 'grin', cheek: 1 }, soft: { brow: .4, eye: .42, mouth: 'smile', cheek: 1 }, sip: { brow: .5, eye: .08, mouth: 'pucker', cheek: 1 },
  shock: { brow: 1.1, eye: 1.45, mouth: 'o' }, twitch: { brow: -.35, asym: .7, eye: .95, mouth: 'wavy' }, grit: { brow: -1, eye: .64, mouth: 'grit', red: .35 }, rage: { brow: -1.2, eye: 1.3, mouth: 'roar', red: 1, vein: 1 }, hurt: { brow: .4, sad: 1, eye: .06, mouth: 'grit' }, smirk: { brow: .1, asym: .6, eye: .55, mouth: 'smirk' }
};
const i2 = p => p[1] < -155 ? '#7a5a4c' : '#3d2b2c';
const mix = (a, b, t) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
// Drawn in three-quarter view facing right, from his real proportions: tall broad forehead, square jaw,
// straight slim nose, deep-set dark eyes with long lashes, chin patch apart from the moustache, one ear showing.
function eye(g, x, y, w, near, m, sk2, lit) {
  const o = clamp(m.eye, 0, 1.6), h = 11.5 * o, d = near ? -1 : 1; g.save(); g.translate(x, y);
  F(g, circ(0, -2, w + 5, 13), sk2 + '66'); B(g, [-w + 5, 13, 1, 18, w - 4, 11], 2.2, sk2);
  if (m.cheek) for (let i = 0; i < 2; i++) if (near) B(g, [-w - 6, 1 + i * 5, -w - 13, 0 + i * 8, -w - 19, -3 + i * 11], 2.4, sk2); // laugh lines
  if (o < .12) { B(g, m.cheek ? [-w, 5, 0, -5, w, 4] : [-w - 2, 3, 0, 7, w + 2, 2], 7); g.restore(); return; }
  S(g, `M${-w} 4 C${-w * .55} ${-h * 1.15} ${w * .4} ${-h * 1.25} ${w} 2 C${w * .5} ${h * .95} ${-w * .5} ${h * 1.05} ${-w} 4Z`, '#f6e6da', 0, g => {
    const lx = (m.look ? m.look[0] : .35) * 8, ly = (m.look ? m.look[1] : 0) * 5, r = m.eye > 1.2 ? 6.4 : 9; F(g, circ(lx, ly, r), INK); F(g, circ(lx, ly + .5, r - 2.4), '#4f3020'); F(g, circ(lx, ly, r * .5), INK); F(g, circ(lx - 2.6, ly - 3, 2.4), '#fff');
    if (m.red > .6) L(g, `M${d * w} 3 l${-d * 8} -3 l${-d * 4} 4 M${d * w} 5 l${-d * 7} 3`, 1.5, '#e0344f'); g.globalAlpha = .3; F(g, rect(-w, -h - 6, w * 2, h * .55 + 6), '#7a4a50'); g.globalAlpha = 1;
  });
  B(g, [-w - 6, 8, -w * .55, -h * .78, w * .3, -h * .95, w + 4, 2], 8); B(g, [-w * .7, h * .62 + 2, 0, h * .8, w * .8, h * .5 + 1], 2.6); L(g, near ? `M${-w - 3} 6 L${-w - 8} 6` : `M${w + 2} 2 L${w + 6} 1`, 2.6); if (m.eye < 1.1) B(g, [-w - 3, -h * .3 - 3, -w * .2, -h - 6, w * .8, -h - 2], 3, sk2);
  g.restore();
}
function mouth(g, k) { // centre of the lips at (18, 66)
  g.save(); g.translate(19, 68);
  if (k === 'roar') S(g, 'M-42 -14 C-16 -28 20 -27 42 -12 C52 18 40 52 2 54 C-36 54 -52 20 -42 -14Z', '#5b1426', 6, g => { F(g, 'M-46 -30 L46 -30 L38 -2 C18 4 -18 4 -38 -2Z', '#fff6e6'); for (let i = -3; i <= 3; i++) L(g, `M${i * 10.5} -26 L${i * 10} 2`, 2, '#b98'); F(g, circ(4, 50, 28, 22), '#d8566a'); L(g, 'M4 30 L4 50', 3, '#a83a52'); });
  else if (k === 'grin') { S(g, 'M-34 -9 C-14 -4 16 -5 34 -13 C32 10 18 22 2 22 C-16 22 -30 12 -34 -9Z', '#5b1426', 4.6, g => { F(g, 'M-36 -14 L36 -18 L31 3 C14 8 -14 8 -31 4Z', '#fff6e6'); for (let i = -2; i <= 2; i++) L(g, `M${i * 10} -8 L${i * 9.6} 7`, 1.5, '#b99'); }); B(g, [-24, 17, 0, 28, 25, 15], 7, '#cf6f68'); B(g, [-39, -16, -44, -6, -41, 4], 3.4); }
  else if (k === 'grit') S(g, 'M-34 -9 C-14 -15 14 -16 34 -10 C36 6 30 15 24 15 L-24 16 C-30 16 -36 7 -34 -9Z', '#fff6e6', 5, g => { L(g, 'M-34 3 L34 2', 2.4); for (let i = -2; i <= 2; i++) L(g, `M${i * 12} -14 L${i * 12} 17`, 2.1); });
  else if (k === 'o') S(g, circ(0, 5, 15, 19), '#5b1426', 5, g => F(g, circ(0, 22, 13, 9), '#d8566a'));
  else if (k === 'pucker') { S(g, circ(4, 1, 11, 9), '#cf6f68', 4.5); L(g, 'M-2 1 L10 1', 3); }
  else if (k === 'wavy') { S(g, 'M-26 0 C-10 -8 8 -8 28 -2 C18 16 -14 16 -26 0Z', '#cf6f68', 0); L(g, 'M-29 2 C-20 -7 -13 -5 -7 1 C-1 8 8 6 13 0 C18 -6 24 -4 31 2', 6); }
  else { g.scale(1.14, 1.12); const c = { smirk: 'M-28 2 C-10 6 14 4 34 -13', smile: 'M-31 -5 C-14 8 14 7 32 -8' }[k] || 'M-29 4 C-12 -1 10 -2 31 1'; S(g, 'M-24 1 C-10 -9 -2 -5 3 -7 C9 -5 18 -8 28 -1Z', '#b9605c', 0); S(g, 'M-23 3 C-8 5 12 4 26 0 C20 17 -14 18 -23 3Z', '#d98078', 0); F(g, circ(3, 8, 10, 2.6), '#eda79a'); L(g, c, 4.8); L(g, 'M-14 17 C-4 21 10 21 19 16', 3, '#9c5a50'); if (k === 'smile' || k === 'smirk') B(g, [36, -18, 41, -10, 39, 0], 3.2); }
  g.restore();
}
export function head(g, m) {
  const rd = m.red || 0, sk = mix(SK, '#f2694f', rd * .62), sk2 = mix(SK2, '#b8323f', rd * .7), lit = mix(LIT, '#ffa07a', rd * .7), r = rng(12), J = m.mouth === 'roar' ? 24 : m.mouth === 'grin' ? 3 : 0;
  const HB = '#3d2b2c', HB2 = '#7a5a4c', HB3 = '#a58468', grey = mix('#a48a80', '#a04a48', rd * .6), grey2 = mix('#7f6762', '#7a2838', rd * .6);
  // the strip carries on down the back of the skull
  S(g, 'M-92 -112 C-108 -96 -115 -64 -112 -30 C-114 -4 -110 20 -102 36 L-80 34 L-82 -100Z', HB, 5, g => { const q = rng(8); for (let i = 0; i < 22; i++) curl(g, q.range(-114, -88), q.range(-118, 40), q.range(4, 8), q() * TAU, .8, 2.6, q() < .5 ? HB2 : INK); });
  // skull and jaw
  const FACE = `M-82 -122 C-64 -144 -26 -153 12 -151 C48 -149 80 -134 92 -104 C99 -84 98 -62 98 -46 C104 -38 100 -28 97 -18 C101 0 101 18 97 36 C94 54 91 ${68 + J * .5} 83 ${86 + J} C75 ${106 + J} 60 ${123 + J} 40 ${129 + J} C22 ${133 + J} -8 ${133 + J} -28 ${127 + J} C-52 ${119 + J} -70 ${106 + J * .8} -78 ${86 + J * .5} C-85 ${67 + J * .3} -90 50 -91 28 C-97 0 -103 -30 -104 -60 C-105 -90 -98 -106 -82 -122Z`;
  S(g, FACE, sk, 6.5, g => {
    F(g, 'M-110 -170 L-34 -170 C-50 -130 -62 -100 -62 -52 C-62 0 -58 60 -30 104 C-10 132 10 140 30 150 L-120 160Z', sk2 + '88');
    F(g, 'M-120 -170 L36 -170 L30 -148 C-6 -146 -34 -128 -46 -98 C-54 -74 -50 -46 -62 -26 L-70 26 L-120 30Z', grey); F(g, 'M-120 -170 L-54 -170 C-80 -130 -88 -80 -86 30 L-120 30Z', grey2); // shaved side
    g.save(); g.clip(P('M-120 -170 L36 -170 L30 -148 C-6 -146 -34 -128 -46 -98 C-54 -74 -50 -46 -62 -26 L-70 26 L-120 30Z')); dots(g, -110, -160, 150, 190, 5, 1.05, 1.45, '#5a4442'); g.restore();
    F(g, circ(36, -106, 42, 22, .12), lit); F(g, circ(24, -78, 40, 9, .05), lit + '77'); F(g, circ(-24, 10, 20, 8, .3), lit + '88'); F(g, circ(82, 6, 8, 12), lit + '88');
    if (m.cheek) { F(g, circ(-26, 24, 20, 13), '#f0806a77'); F(g, circ(80, 20, 13, 12), '#f0806a77'); }
    // stubble: sideburn, jaw, throat, upper lip
    const ST = `M-120 -14 L-68 -14 C-66 14 -62 32 -46 42 C-34 48 -26 36 -14 30 L52 30 C64 34 74 40 84 34 L112 20 L112 190 L-120 190Z`; F(g, ST, 'rgba(84,62,66,.34)'); g.save(); g.clip(P(ST)); F(g, `M-30 ${92 + J} C0 ${84 + J} 50 ${84 + J} 76 ${90 + J} L70 160 L-50 160Z`, 'rgba(60,42,50,.28)'); g.strokeStyle = 'rgba(48,34,40,.5)'; g.lineWidth = 1.7; g.beginPath(); for (let i = 0; i < 1100; i++) { const x = r.range(-96, 100), y = r.range(-14, 160); if (x > -20 && x < 58 && y < 92 && y > 46) continue; if (y < 50 && r() < .45) continue; g.moveTo(x, y); g.lineTo(x - x * .015, y + 2.2); } g.stroke(); g.restore();
  });
  // ear, big and low, in front of the shaved side
  S(g, 'M-78 -40 C-88 -58 -112 -56 -115 -32 C-117 -10 -108 12 -98 26 C-90 34 -80 28 -78 12Z', mix(sk, '#f08a70', .3), 5.5, g => F(g, 'M-120 -10 L-92 0 L-80 40 L-120 40Z', sk2)); B(g, [-84, -38, -100, -42, -105, -24, -100, -8], 4.6); B(g, [-88, -24, -97, -14, -90, 0, -94, 12], 4, sk2);
  // forehead
  const br = m.brow || 0; for (let i = 0; i < (Math.abs(br) > .6 ? 3 : 1); i++) B(g, [-20 + i * 8, -78 - i * 13, 24, -83 - i * 13, 74 - i * 6, -77 - i * 13], 1.4 + Math.abs(br) * 1.6, sk2);
  if (br < -.3) { L(g, 'M24 -58 C27 -50 27 -44 25 -38', 3.6, sk2); L(g, 'M42 -58 C39 -50 40 -44 42 -40', 3.6, sk2); } if (m.vein) { L(g, 'M-32 -110 L-22 -100 L-27 -90 L-14 -83 M-22 -100 L-10 -105', 4.6, '#8c1f36'); L(g, 'M82 -104 L74 -94 L80 -86', 4.6, '#8c1f36'); }
  eye(g, -18, -25, 21, 1, m, sk2, lit); eye(g, 66, -25, 17, 0, m, sk2, lit);
  // brows: thick, low, nearly meeting
  { const u = br * 9 - 5, k = br < 0 ? -br * 11 : 0, sd = m.sad ? 11 : 0, as = (m.asym || 0) * 11, wd = m.eye > 1.2 ? 4 : 0; B(g, [20, -45 - u + k - sd - as * .2, 0, -54 - u - as - wd + k * .3, -26, -55 - u - as - wd, -54, -40 - u - as + sd * .6], 16, HB); B(g, [45, -45 - u + k - sd, 62, -54 - u - wd + k * .3, 80, -54 - u - wd, 97, -43 - u + sd * .4], 14.5, HB); }
  // nose: slim and straight. One clean line from the far brow to the tip, a small wing, no bulb
  F(g, 'M24 -38 C22 -20 18 -4 13 10 C9 17 7 24 10 30 C15 34 20 32 26 31 C24 22 27 4 33 -14 C35 -24 34 -32 33 -40Z', sk2 + '99');
  F(g, 'M36 -36 C38 -18 41 0 46 13 C47 20 41 23 36 19 C32 6 32 -16 33 -34Z', lit); if (rd < .5) F(g, circ(42, 20, 11, 8), '#ec94804d');
  B(g, [43, -38, 45, -22, 50, -5, 57, 10, 60, 22, 53, 32, 43, 35], 4.4); B(g, [45, 34, 37, 39, 29, 35], 4.2); B(g, [29, 35, 21, 32, 13, 34, 7, 28, 9, 17], 4); F(g, circ(22, 31, 4.6, 2.1, -.1), INK); B(g, [24, -30, 21, -18, 18, -8], 2.6, sk2);
  F(g, circ(-34, 44, 2.6), '#7d4a44'); F(g, circ(-46, -76, 2.2), '#7d4a44'); F(g, circ(82, 40, 2), '#7d4a44');
  if (m.cheek || m.mouth === 'roar') { B(g, [-14, 30, -30, 44, -33, 62], 4, sk2); B(g, [66, 28, 76, 42, 76, 58], 3.6, sk2); }
  // moustache in two thin halves, then the lips, then the chin patch on its own
  const my = m.mouth === 'roar' ? -8 : m.mouth === 'grin' ? -3 : 0, mw = m.mouth === 'roar' ? 6 : m.mouth === 'grin' || m.mouth === 'smile' ? 5 : 0;
  mouth(g, m.mouth);
  const tuft = (n, f, w0, seed) => { const q = rng(seed); for (let i = 0; i < n; i++) { const [x, y, dx, dy] = f(q); B(g, [x, y, x + dx * .5, y + dy * .5, x + dx, y + dy], q.range(w0 * .7, w0 * 1.3), q() < .1 ? '#5f463e' : q() < .5 ? '#241a1e' : HB); } };
  const mb = my - 2, eL = -23 - mw, eR = 60 + mw * .7;
  F(g, `M20 ${43 + mb} C8 ${41 + mb} -8 ${47 + mb} ${eL + 6} ${58 + mb} C${eL - 2} ${66 + mb} ${eL - 5} ${76 + mb} ${eL - 3} ${88 + mb} L${eL + 5} ${86 + mb} C${eL + 5} ${76 + mb} ${eL + 10} ${69 + mb} -8 ${64 + mb} C4 ${60 + mb} 14 ${60 + mb} 22 ${62 + mb} C32 ${59 + mb} 44 ${60 + mb} 52 ${65 + mb} C${eR - 4} ${70 + mb} ${eR - 2} ${76 + mb} ${eR - 3} ${84 + mb} L${eR + 3} ${85 + mb} C${eR + 5} ${74 + mb} ${eR + 2} ${62 + mb} ${eR - 6} ${54 + mb} C46 ${44 + mb} 36 ${41 + mb} 26 ${43 + mb}Z`, HB + 'c0');
  tuft(74, q => { const u = q(), x = lerp(eL + 2, eR - 2, u), d = Math.abs(u - .52) * 2; return [x, 42 + mb + d * d * 15 + q() * 9, (u - .52) * 7, 7 + q() * 4]; }, 2.3, 21); tuft(16, q => [eL + q.range(-3, 5), 64 + mb + q() * 24, 0, 7], 2, 23); tuft(13, q => [eR + q.range(-4, 3), 62 + mb + q() * 22, 0, 7], 2, 24);
  const cy = m.mouth === 'roar' ? 118 : m.mouth === 'o' ? 95 : m.mouth === 'grin' ? 93 : 87; F(g, `M0 ${cy} C12 ${cy - 5} 30 ${cy - 5} 43 ${cy} C53 ${cy + 8} 54 ${cy + 20} 45 ${cy + 31} C32 ${cy + 38} 10 ${cy + 38} -2 ${cy + 30} C-12 ${cy + 20} -9 ${cy + 8} 0 ${cy}Z`, '#2c1f22'); tuft(54, q => { const a = q() * TAU, k = Math.sqrt(q()); return [22 + Math.cos(a) * 30 * k, cy + 13 + Math.sin(a) * 19 * k, Math.cos(a) * 3, 9]; }, 2.6, 25);
  // the thin mohawk: a narrow wispy crest, front tuft falling on the forehead
  S(g, 'M-66 -136 C-50 -158 -22 -169 12 -169 C40 -168 62 -160 76 -146 C86 -136 90 -124 86 -114 C82 -122 77 -122 74 -110 C69 -124 62 -126 58 -114 C54 -128 46 -134 36 -138 C4 -150 -34 -150 -66 -136Z', HB, 4.6, g => { const q = rng(6); for (let i = 0; i < 40; i++) { const u = i / 39, x = lerp(-62, 78, u), y = -140 - Math.sin(u * 2.7 + .35) * 24; B(g, [x - 10, y + q.range(4, 10), x + 4, y + q.range(-3, 3), x + 18, y + q.range(2, 10)], q.range(1.6, 3), i % 3 ? HB2 : HB3); } });
  for (const p of [[70, -140, 88, -136, 96, -122], [62, -128, 66, -114, 60, -104], [48, -134, 50, -120, 44, -112], [82, -130, 86, -112, 80, -102], [-30, -160, -40, -168, -52, -168], [4, -167, -4, -176, -16, -178], [36, -166, 30, -175, 20, -177]]) B(g, p, 3.4, i2(p));
}
const hs = (n, t) => sprite('lh' + n, 270, 440, 1.25, g => head(g, MOODS[n]));
const LEO = (g, x, y, s) => { const r = rng(3); S(g, 'M-34 -16 C-20 -24 22 -24 34 -14 C40 2 30 20 18 22 L-22 22 C-36 18 -40 0 -34 -16Z', '#d79a5e', 5, g => { F(g, 'M8 -30 L50 -30 L50 30 L16 30Z', '#a86c44'); for (let i = 0; i < 16; i++) { const x = r.range(-34, 34), y = r.range(-18, 20); S(g, circ(x, y, r.range(3, 5.4), r.range(2.6, 4)), '#7a4526', 2.6, null, '#2b1a20'); } }); L(g, 'M-28 -8 C-10 -14 14 -14 28 -7', 3.4); S(g, rect(16, -12, 7, 11, 2), '#ffd23f', 2.6); };
export const LEROY = {
  skin: SK, skin2: SK2, pants: '#7c4a50', pants2: '#543039', pantsHi: '#a8696a', sleeve: '#423c5e', sleeve2: '#2a2542', sleeveHi: '#6d6694', cuff: '#38324f', ring: 1, wide: 1.12, hs: .43, neck: 52, hx: 6, hand: 15, aw: 30, lw: 34, stance: 24, al: 55,
  shoe: shoe('#2d2740', '#201b30', '#c9bfe0', { boot: 1 }),
  head(g, p) { const c = hs(p.mood || 'calm', p.turn ?? .55); if (p.shiver) g.translate((Math.random() - .5) * 9, (Math.random() - .5) * 9); blit(g, c, 0, 0); },
  torso(g, p) {
    S(g, 'M-34 12 C-44 -34 -42 -78 -28 -96 L26 -96 C42 -78 44 -34 34 12 C12 20 -14 20 -34 12Z', '#423c5e', 5.5, g => {
      F(g, 'M-50 30 L-50 -110 L-24 -110 C-34 -60 -30 -20 -18 30Z', '#2a2542'); B(g, [30, -80, 38, -40, 30, 4], 5, '#6d6694'); L(g, 'M-34 4 C-12 12 14 12 34 4', 3);
      // boot print on the chest, under his own title
      g.save(); g.translate(8, -40); text(g, 'המטיח!', 0, -29, 21, '#fff4dc', { rot: -.04 }); g.translate(0, 6); S(g, 'M-11 -22 L5 -22 L6 2 C16 5 24 8 23 17 L-12 17Z', '#fff4dc', 0); F(g, rect(-13, 13, 37, 5), '#fff4dc'); for (let i = 0; i < 4; i++) L(g, `M-2 ${-18 + i * 6} L7 ${-17 + i * 6}`, 2, '#423c5e'); g.restore();
    });
    S(g, 'M-34 -92 C-38 -112 34 -114 36 -92 C26 -78 -22 -76 -34 -92Z', '#352f4e', 5, g => B(g, [-28, -98, 0, -106, 30, -98], 4, '#6d6694')); L(g, 'M4 -84 L2 -58 M16 -84 L18 -62', 3.2, '#d9d2ec');
    L(g, 'M26 -92 C10 -56 -8 -34 -20 -14', 9); L(g, 'M26 -92 C10 -56 -8 -34 -20 -14', 4.4, '#5a5376'); g.save(); g.translate(-4, 0); g.rotate(-.12); g.scale(.86, .86); LEO(g); g.restore();
    S(g, circ(-26, 32, 0), null, 0);
  }
};
export const leroy = (g, p) => fig(g, LEROY, p);
export function cup(g, x, y, a = 0, k = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); S(g, 'M-15 -20 L15 -20 L11 20 L-11 20Z', '#fff4dc', 4.5, g => { F(g, 'M4 -24 L20 -24 L16 24 L2 24Z', '#d9c4ae'); F(g, rect(-16, -8, 32, 16), '#c8683c'); }); S(g, rect(-18, -27, 36, 9, 3), '#3a2a35', 4); g.restore(); }
// Bust for the close-ups.
export function bust(g, mood, o = {}) {
  S(g, 'M-210 430 C-214 296 -186 230 -122 204 C-84 188 -56 176 -48 150 L48 150 C56 176 84 188 122 204 C186 230 214 296 210 430Z', '#423c5e', 7, g => { F(g, 'M60 150 C110 200 120 300 100 440 L240 440 L240 150Z', '#2a2542'); B(g, [-190, 280, -166, 236, -120, 214], 8, '#6d6694'); text(g, 'המטיח!', 0, 330, 84, '#fff4dc', { rot: -.03 }); });
  S(g, 'M-46 96 L-52 176 C-20 210 20 210 52 176 L46 96Z', SK2, 5); S(g, 'M-112 196 C-100 160 -70 150 -50 158 C-26 206 26 206 50 158 C70 150 100 160 112 196 C70 250 -70 250 -112 196Z', '#352f4e', 7); L(g, 'M-24 226 L-30 300 M26 226 L34 290', 6, '#d9d2ec'); L(g, 'M120 206 C40 300 -60 380 -130 440', 24); L(g, 'M120 206 C40 300 -60 380 -130 440', 15, '#5a5376');
  g.save(); if (o.shiver) g.translate((Math.random() - .5) * o.shiver, (Math.random() - .5) * o.shiver); g.rotate(o.tilt || 0); blit(g, sprite('lb' + mood + (o.turn || 0), 270, 440, 2.2, g => head(g, MOODS[mood])), 0, 0); g.restore();
}
