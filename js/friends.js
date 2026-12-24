// The rest of the gang, each measured off a photo: Dvir, Sagi, Tula, and the little one who rides on Kipi's shoulders.
import { INK, TAU, S, L, F, B, P, circ, rect, cloud, curl, rng, lerp, dots, text, sprite, blit } from './ink.js?v=a2ddd640';
import { fig, shoe, limb } from './rig.js?v=a2ddd640';
const W = '#fff4dc';
const teeth = (g, x0, x1, y0, y1, n, c = '#d8c0b6') => { for (let i = 1; i < n; i++) { const x = lerp(x0, x1, i / n); L(g, `M${x} ${y0} L${x} ${y1}`, 1.6, c); } };
// one eye, set up by each face. m: open 0..1.3, sk2 shade, ir iris
function eye(g, x, y, w, h, near, o) {
  const s = near ? -1 : 1; g.save(); g.translate(x, y); F(g, circ(0, -3, w + 6, o.sh || 14), o.sk2 + '77');
  if (o.k === 'h') { L(g, near ? 'M-17 -11 L11 0 L-17 11' : 'M17 -11 L-11 0 L17 11', 8); g.restore(); return; }
  if (o.k === 'd') { S(g, circ(0, 0, w - 2, 15), '#fffaf0', 5); F(g, circ(near ? 6 : -7, near ? -4 : 5, 4.6), INK); g.restore(); return; }
  S(g, `M${-w} 3 C${-w * .5} ${-h * 1.25} ${w * .5} ${-h * 1.25} ${w} 2 C${w * .5} ${h} ${-w * .5} ${h} ${-w} 3Z`, '#f6e8dc', 0, g => { const lx = o.lx ?? 3; F(g, circ(lx, -1, 9.6), INK); F(g, circ(lx, 0, 6.6), o.ir || '#4f3020'); F(g, circ(lx, -1, 3.6), INK); F(g, circ(lx - 3, -4, 2.6), '#fff'); if (o.lid) F(g, rect(-w - 4, -h * 1.4, w * 2 + 8, h * 1.4 * (1 + o.lid) - h * .4), o.lidc || o.sk2); });
  if (o.lid) L(g, `M${-w - 3} ${-h * .4 + h * 1.4 * o.lid + 1} L${w + 3} ${-h * .4 + h * 1.4 * o.lid - 1}`, 7); else B(g, [-w - 5, 6, -w * .5, -h * .84, w * .4, -h * .92, w + 5, 3], o.lw || 8);
  B(g, [-w * .75, h * .7 + 1, 0, h * .9, w * .8, h * .6], 2.8, o.dk || INK); if (!o.lid) B(g, [-w - 2, -h * .4 - 4, -w * .1, -h - 6, w * .9, -h - 1], 2.8, o.sk2); B(g, [-w + 3, h + 6, 0, h + 11, w - 3, h + 5], 2.8, o.sk2);
  g.restore();
}
// ---------------------------------------------------------------- Dvir: shaved head, large low ears, one eyebrow that knows better
const D1 = '#edbd9e', D2 = '#c48670', D3 = '#ffdcc0';
function dvir(g, m, [C1, C2, C3] = [D1, D2, D3], red = 0) {
  const J = m === 'h' ? 14 : 0;
  S(g, 'M-86 -30 C-94 -46 -114 -44 -117 -18 C-120 8 -108 40 -94 46 C-84 48 -78 36 -80 14Z', red ? '#c92a35' : '#e59f86', 6, g => F(g, 'M-128 0 L-100 6 L-78 54 L-128 60Z', C2)); B(g, [-88, -28, -104, -32, -109, -8, -100, 20], 5); B(g, [-92, -10, -101, 4, -93, 24], 4, '#a8604f');
  S(g, 'M92 -40 C100 -50 114 -48 114 -24 C114 6 106 28 96 38 L90 20Z', red ? '#e23c42' : '#f0ae92', 5.5); B(g, [98, -34, 107, -30, 105, -4, 99, 14], 3.6);
  S(g, `M-98 -62 C-100 -124 -62 -176 2 -176 C66 -176 102 -128 101 -62 C102 -34 98 -8 95 20 C93 52 90 78 80 ${98 + J} C68 ${122 + J} 46 ${137 + J} 18 ${137 + J} C-12 ${137 + J} -44 ${124 + J} -62 ${100 + J} C-78 76 -84 44 -87 12 C-92 -14 -98 -36 -98 -62Z`, C1, 6.5, g => {
    F(g, `M-120 -190 L-30 -190 C-74 -150 -82 -90 -72 -30 C-66 30 -44 96 6 150 L-120 170Z`, C2 + 'aa'); F(g, 'M-120 -190 L-64 -190 C-92 -140 -92 -80 -86 -20 L-60 100 L-120 100Z', C2);
    F(g, circ(34, -122, 40, 30, .3), C3); F(g, circ(44, -134, 18, 11, .4), '#fff1e2'); F(g, circ(28, -74, 44, 11, .04), C3 + '99'); F(g, circ(74, 14, 14, 11), C3 + 'aa'); F(g, circ(-34, 22, 20, 12, .3), '#f0957f66'); F(g, circ(74, 24, 16, 11), '#f0957f66'); F(g, circ(26, 116, 22, 9), C3 + '88');
    F(g, 'M-120 20 L-78 20 C-70 60 -40 82 -20 78 C10 60 50 60 72 76 C84 64 90 40 92 20 L120 20 L120 180 L-120 180Z', 'rgba(110,90,110,.12)');
  });
  B(g, [-22, -82, 26, -90, 78, -82], 3.2, C2); B(g, [-10, -98, 28, -104, 68, -98], 2.8, C2); if (m === 'a') { L(g, 'M8 -48 L14 -30 M30 -48 L26 -30', 4, C2); }
  const o = { sk2: C2, k: m, ir: '#4a3026', sh: 17, lw: 8.5 }, h = m === 'a' ? 7.6 : 8.6; eye(g, -27, -16, 21, h, 1, o); eye(g, 58, -16, 18, h, 0, o); if (m === 'n' || m === 's') { B(g, [-50, -26, -28, -34, -4, -24], 3.4, C2); B(g, [38, -25, 58, -34, 80, -24], 3.4, C2); }
  const c = '#33262a'; if (m === 'a') { B(g, [0, -30, -26, -44, -60, -50], 13, c); B(g, [34, -30, 58, -44, 90, -50], 12, c); } else if (m === 'h') { B(g, [-2, -54, -28, -56, -60, -40], 13, c); B(g, [34, -54, 60, -56, 90, -40], 12, c); } else { B(g, [0, -38, -12, -47, -36, -46, -66, -27], 14, c); B(g, [30, -36, 48, -44, 72, -47, 92, -28], 13, c); }
  // broad straight nose
  F(g, 'M6 -26 C2 0 -10 22 -8 38 C4 48 20 44 24 40 L18 0Z', '#b3705caa'); F(g, circ(25, 27, 13, 13), C3); F(g, 'M16 -22 L27 -22 L30 20 L18 22Z', C3 + 'cc'); B(g, [6, -30, 2, -6, -4, 12], 3.6, C2); B(g, [-8, 18, -18, 32, -10, 46, 3, 43], 5.4); B(g, [1, 43, 20, 53, 40, 43], 5.8); B(g, [38, 44, 54, 43, 51, 27, 43, 16], 5.2); F(g, circ(3, 40, 4.4, 2.6), '#7a3c34'); F(g, circ(35, 40, 4, 2.4), '#7a3c34');
  B(g, [-12, 44, -28, 58, -32, 76], 3, C2); g.save(); g.translate(24, 76);
  if (m === 'h') S(g, 'M-32 -8 C-12 -20 16 -20 36 -8 C44 24 28 46 2 46 C-24 46 -40 24 -32 -8Z', '#5b1426', 6, g => { F(g, rect(-46, -26, 100, 20), '#fff9ee'); F(g, circ(4, 46, 26, 18), '#d8566a'); });
  else if (m === 'a') S(g, 'M-32 -8 C-12 -14 14 -15 36 -10 L30 16 L-26 17Z', '#fff9ee', 5.5, g => { L(g, 'M-42 3 L48 2', 2.6); teeth(g, -32, 36, -18, 20, 7, INK); }); else if (m === 'd') L(g, 'M-28 2 C-18 -8 -10 10 0 2 C10 -8 20 10 32 -2', 6.5);
  else { S(g, 'M-32 -2 C-14 -8 -4 -10 2 -7 C10 -10 22 -7 34 -5 C22 14 -12 16 -32 -2Z', '#c9776a', 0); F(g, circ(4, 6, 14, 3), '#e6a090'); B(g, m === 's' ? [-36, -1, -14, 3, 12, 2, 40, -14] : [-36, -2, -14, 1, 10, -1, 38, -8], 6); B(g, [-16, 15, 4, 20, 22, 14], 3.4, C2); }
  g.restore(); if (red) { L(g, 'M-52 -104 L-40 -90 L-46 -78 L-30 -68 M-40 -90 L-26 -98', 5, '#6b0f1e'); L(g, 'M84 -112 L74 -98 L82 -86 L74 -76', 5, '#6b0f1e'); L(g, 'M-70 60 L-58 74 L-64 88', 4.4, '#6b0f1e'); }
}
// ---------------------------------------------------------------- Sagi: black quiff, serious eyebrows, half a smile
const G1 = '#e8b08a', G2 = '#bd7a5e', G3 = '#ffd0a8', GH = '#1f191d';
function sagi(g, m) { // s half smile, h shout, n smile, d drunk
  const r = rng(3), J = m === 'h' ? 18 : 0, tip = m === 'd';
  S(g, 'M-86 -42 C-94 -58 -114 -54 -117 -30 C-120 -4 -110 26 -96 32 C-86 34 -80 22 -82 0Z', '#ee9f82', 6, g => F(g, 'M-128 -6 L-100 0 L-78 44 L-128 44Z', G2)); B(g, [-88, -40, -104, -42, -109, -20, -100, 6], 5); B(g, [-92, -22, -101, -8, -93, 12], 4, '#a8584a');
  S(g, `M-84 -108 C-60 -132 60 -134 86 -106 C94 -80 94 -48 92 -20 C95 8 94 34 90 56 C86 ${84 + J} 72 ${112 + J} 50 ${126 + J} C32 ${138 + J} -18 ${138 + J} -38 ${126 + J} C-62 ${110 + J} -80 ${84 + J} -85 54 C-88 26 -90 -6 -90 -38 C-92 -70 -92 -92 -84 -108Z`, G1, 6.5, g => {
    F(g, 'M-110 -160 L-50 -160 C-66 -100 -70 -30 -64 20 C-56 70 -34 112 0 150 L-120 160Z', G2 + '88'); F(g, circ(24, -84, 48, 20, .03), G3); F(g, circ(68, 14, 14, 9), G3); F(g, circ(-34, 18, 20, 9, .2), G3 + 'cc'); if (tip || m === 'n') { F(g, circ(-36, 24, 24, 15), '#f0666a77'); F(g, circ(70, 22, 18, 13), '#f0666a77'); }
    const ST = 'M-120 -30 L-78 -30 C-78 10 -76 34 -62 48 C-48 56 -38 46 -28 38 C-4 28 34 28 54 38 C64 46 74 46 84 34 L112 10 L112 190 L-120 190Z'; F(g, ST, 'rgba(56,38,44,.46)'); F(g, `M-46 66 C-36 40 -8 32 12 36 C32 32 58 42 66 62 C76 ${100 + J} 60 170 12 170 C-38 170 -56 ${104 + J} -46 66Z`, 'rgba(40,26,34,.42)');
    g.save(); g.clip(P(ST)); g.strokeStyle = 'rgba(26,18,26,.72)'; g.lineWidth = 1.9; g.beginPath(); for (let i = 0; i < 1900; i++) { const x = r.range(-94, 98), y = r.range(-26, 160); if (y < 40 && Math.abs(x - 10) < 60) continue; g.moveTo(x, y); g.lineTo(x - x * .02, y + 3); } g.stroke(); g.restore();
  });
  // short dark sides
  S(g, 'M-88 -20 C-98 -60 -102 -92 -90 -116 L-66 -112 C-78 -92 -78 -64 -78 -26Z', GH, 0, g => dots(g, -110, -120, 50, 110, 5, 1.2, 1.4, '#6b5a5c')); S(g, 'M92 -44 C98 -70 98 -92 90 -112 L78 -108 C88 -88 88 -66 88 -48Z', GH, 0);
  if (m === 'h') B(g, [-20, -84, 24, -92, 68, -84], 3.4, G2); const o = { sk2: G2, k: m === 'x' ? 'h' : 'n', ir: '#5a3620', lid: tip ? .55 : 0, lidc: '#d8946f', lw: 9 }, h = m === 'h' ? 13 : 9.6; eye(g, -31, -17, 21, h, 1, o); eye(g, 49, -17, 19, h, 0, { ...o, lid: tip ? .75 : 0 });
  const u = m === 'h' ? -12 : tip ? -8 : 0; if (m === 'a') { B(g, [12, -24, -14, -38, -40, -46, -66, -42], 17, GH); B(g, [24, -24, 46, -38, 66, -46, 86, -42], 16, GH); L(g, 'M12 -50 L15 -34 M27 -50 L24 -34', 4, G2); } else { B(g, [8, -34 + u, -14, -43 + u, -40, -45 + u, -66, -29 + u], 17, GH); B(g, [26, -34 + u, 46, -42 + u, 66, -42 + u, 84, -28 + u], 16, GH); }
  // nose: strong and rounded
  F(g, 'M10 -22 C6 4 -10 18 -12 32 C-4 44 14 42 20 38 L18 -4Z', '#b06a52aa'); F(g, circ(14, 20, 14, 12), G3); F(g, 'M12 -20 L23 -20 L24 14 L10 16Z', G3 + 'bb'); B(g, [6, -24, 2, -6, -4, 8], 3.4, G2); B(g, [-10, 14, -19, 26, -12, 38, 0, 35], 5.2); B(g, [-1, 36, 12, 43, 27, 35], 5.4); B(g, [26, 36, 39, 36, 38, 22, 32, 13], 5); F(g, circ(-3, 34, 4, 2.4), '#6b302a'); F(g, circ(28, 34, 4, 2.4), '#6b302a'); if (tip) F(g, circ(14, 24, 16, 13), '#f0505a55');
  // moustache and mouth
  F(g, 'M-44 70 C-38 48 -14 42 8 48 C14 44 22 44 28 46 C46 44 60 54 64 70 C52 62 34 58 12 60 C-10 58 -30 62 -44 70Z', 'rgba(26,18,26,.62)'); g.strokeStyle = GH; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 90; i++) { const x = r.range(-40, 60), y = r.range(47, 62) + Math.abs(x - 10) * .12; g.moveTo(x, y); g.lineTo(x + (x - 10) * .06, y + 4); } g.stroke();
  g.save(); g.translate(10, 72); if (m === 'h') S(g, 'M-40 -10 C-16 -24 20 -24 42 -12 C52 24 32 52 2 52 C-30 52 -50 24 -40 -10Z', '#5b1426', 6, g => { F(g, 'M-50 -30 L54 -30 L40 0 C16 6 -14 6 -36 0Z', '#fff9ee'); teeth(g, -40, 42, -26, 2, 8); F(g, circ(4, 52, 30, 20), '#d8566a'); });
  else if (m === 'a') S(g, 'M-34 -8 C-12 -15 16 -16 38 -10 L32 17 L-28 18Z', '#fff9ee', 5.5, g => { L(g, 'M-42 4 L48 2', 2.6); teeth(g, -34, 38, -18, 20, 7, INK); });
  else if (m === 'n' || tip) { S(g, 'M-38 -8 C-14 0 18 -2 42 -14 C42 12 24 26 2 26 C-20 26 -34 12 -38 -8Z', '#5b1426', 5.5, g => { F(g, 'M-44 -16 L48 -22 L38 0 C16 8 -14 8 -34 2Z', '#fff9ee'); teeth(g, -38, 42, -16, 8, 8); }); B(g, [42, -22, 50, -14, 47, -2], 4); }
  else { S(g, 'M-34 0 C-12 -8 0 -8 6 -6 C14 -9 28 -10 38 -10 C24 14 -14 16 -34 0Z', '#c06a62', 0); F(g, circ(4, 6, 16, 3), '#e09a8c'); B(g, [-38, 2, -14, 4, 12, 1, 46, -14], 6); B(g, [44, -20, 51, -12, 48, -1], 3.8); } g.restore();
  // the quiff: up from the front, higher in the middle, short at the sides
  const HR = 'M-91 -84 C-104 -116 -98 -146 -80 -158 C-80 -172 -64 -174 -58 -178 C-52 -192 -36 -188 -28 -194 C-18 -206 -6 -198 2 -203 C14 -210 22 -200 32 -200 C46 -202 52 -190 60 -186 C76 -184 80 -170 86 -162 C98 -148 100 -112 92 -88 C88 -100 84 -108 76 -112 C54 -118 34 -110 14 -108 C-14 -108 -40 -116 -62 -108 C-76 -104 -86 -96 -91 -84Z';
  S(g, HR, GH, 6.5, g => { for (const [x, y, u, v, w, c] of [[-70, -112, -84, -150, 13, '#3a3038'], [-46, -112, -52, -178, 15, '#463a44'], [-18, -110, -16, -196, 16, '#3a3038'], [12, -110, 14, -202, 15, '#54464f'], [40, -112, 46, -192, 14, '#3a3038'], [64, -114, 76, -172, 11, '#463a44']]) B(g, [x, y, (x + u) / 2 - 7, (y + v) / 2, u, v], w, c); for (let i = 0; i < 30; i++) { const u = i / 29, x = lerp(-82, 84, u), q = (u - .5) * 26; B(g, [x, -104 + r.range(-8, 2), x + q * .2 - 5, -138, x + q + r.range(-6, 6), -r.range(158, 186)], r.range(1.8, 3.4), i % 3 ? '#0c090d' : '#7a6a72'); } });
}
// ---------------------------------------------------------------- Tula: golden curls, tortoiseshell shades, a nose ring, a leaf on her arm
const T1 = '#f3c3a4', T2 = '#cc8a72', T3 = '#ffe2c8', TH = '#dda64e', TH2 = '#96652f', TH3 = '#ffe6a2';
// loose waves: every lock is a tapering brush stroke, dark ones first and the sunlit ones on top
function lock(g, x, y, s, len, w, c, r) { const a = [x, y], n = 5; for (let i = 1; i <= n; i++) a.push(x + s * (i * len * .05) + Math.sin(i * 1.9 + x) * (9 + i * 1.5), y + i / n * len); B(g, a, w, c); }
function tulaBack(g) {
  const r = rng(21), cs = []; for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const u = i / 11; cs.push([s * (66 + Math.sin(.35 + u * 2.5) * 62 + r.range(-9, 9)) - 2, -112 + u * 262, 38 - u * 12]); } for (let i = 0; i < 9; i++) cs.push([-80 + i * 20, -126 - Math.sin(i / 8 * 3.14) * 36, 34]);
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) lock(g, s * (74 + i * 13), 96 - i * 6, s * .4, 84 + i % 2 * 22, 27, INK, r); cloud(g, cs, '#d3a052', 6); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) lock(g, s * (74 + i * 13), 92 - i * 6, s * .4, 80 + i % 2 * 22, 17, '#d3a052', r);
  for (let i = 0; i < 120; i++) { const s = r() < .5 ? -1 : 1, u = r(); lock(g, s * r.range(52, 118), -128 + u * 210, s * .6, r.range(46, 92), r.range(3, 7.5), r.pick([TH, TH, '#efc264', '#8f5f2c', TH3, '#ffd77e']), r); }
}
function tula(g, m) {
  const J = m === 'h' ? 14 : 0, r = rng(8);
  S(g, 'M-78 -8 C-86 -22 -102 -20 -103 0 C-104 20 -94 40 -84 44 C-76 44 -74 34 -74 18Z', '#ee9f86', 5.5); B(g, [-80, -4, -94, -8, -96, 8, -89, 24], 4); for (const [x, y] of [[-98, 18], [-93, 32]]) { S(g, circ(x, y, 7, 6), null, 6.5); L(g, `M${x - 6} ${y - 3} A7 6 0 1 0 ${x + 6} ${y}`, 3.4, '#e8edf2'); }
  S(g, `M-80 -60 C-82 -120 -40 -138 8 -138 C58 -138 88 -116 86 -58 C88 -24 86 10 80 40 C74 ${74 + J} 56 ${110 + J} 34 ${126 + J} C20 ${136 + J} -4 ${136 + J} -18 ${126 + J} C-46 ${106 + J} -66 ${72 + J} -74 38 C-80 6 -82 -28 -80 -60Z`, T1, 6.2, g => {
    F(g, 'M-110 -150 L-46 -150 C-62 -80 -62 -10 -50 40 C-40 84 -14 116 10 144 L-120 160Z', T2 + '66'); F(g, circ(20, -92, 40, 22), T3); F(g, circ(-36, 32, 22, 13, .2), '#f08a7c77'); F(g, circ(68, 30, 16, 12), '#f08a7c77'); F(g, circ(68, 16, 11, 7), T3); F(g, circ(16, 112, 20, 8), T3); for (let i = 0; i < 12; i++) F(g, circ(r.range(-46, 72), r.range(12, 34), 1.6), '#c97a5e99');
  });
  // brows peek over the frames
  const bw = m === 'a' || m === 's' ? [[4, -56, -26, -66, -66, -60], [34, -56, 58, -67, 92, -62]] : m === 'h' ? [[2, -78, -28, -80, -64, -64], [34, -78, 60, -80, 90, -64]] : [[2, -64, -28, -74, -66, -58], [34, -64, 58, -75, 92, -60]]; for (const b of bw) B(g, b, 9, TH2);
  // round tortoiseshell sunglasses
  g.save(); if (m === 'd') { g.translate(0, 8); g.rotate(.16); } if (m === 'h') g.translate(0, -8);
  L(g, 'M-78 -26 L-90 -16', 9); for (const x of [-34, 56]) { const w = x < 0 ? 39 : 34; g.save(); g.translate(x, -14); const fr = `M${-w - 5} -24 C${-w * .55} -42 ${w * .55} -42 ${w + 5} -24 C${w + 8} 14 ${w * .72} 38 0 38 C${-w * .72} 38 ${-w - 8} 14 ${-w - 5} -24Z`; S(g, fr, '#8a4426', 5.5, g => { for (let i = 0; i < 26; i++) F(g, circ(r.range(-w - 6, w + 6), r.range(-40, 38), r.range(3, 7), r.range(2, 5), r() * 3), r() < .5 ? '#3a1c1a' : '#d8813a'); });
    S(g, `M${-w + 3} -18 C${-w * .5} -32 ${w * .5} -32 ${w - 3} -18 C${w} 12 ${w * .62} 30 0 30 C${-w * .62} 30 ${-w} 12 ${-w + 3} -18Z`, '#5e2a34', 3.6, g => { F(g, rect(-60, 2, 120, 40), '#9c4a3e'); if (m === 'a') { B(g, x < 0 ? [-18, -8, 0, -2, 18, 4] : [-18, 4, 0, -2, 18, -8], 6, '#2a1018'); F(g, circ(3, 6, 5), '#2a1018'); } F(g, 'M-30 -40 L-6 -40 L-30 30 L-50 30Z', 'rgba(255,220,190,.5)'); F(g, 'M4 -40 L12 -40 L-12 30 L-20 30Z', 'rgba(255,220,190,.3)'); }); g.restore(); }
  B(g, [2, -26, 12, -32, 24, -26], 9, '#5a2a1c'); for (const x of [-68, 84]) S(g, rect(x - 5, -37, 10, 5, 2), '#e8edf2', 2.4); g.restore();
  // nose, with the ring
  F(g, 'M10 -8 C4 12 -6 22 -6 32 C2 40 14 38 18 34Z', '#c97c66aa'); F(g, circ(20, 24, 8, 8), T3); B(g, [-5, 20, -11, 28, -6, 37, 3, 34], 4.6); B(g, [1, 35, 14, 42, 28, 34], 5); B(g, [27, 35, 37, 34, 35, 22], 4.6); L(g, 'M34 26 C46 26 46 42 34 40', 5.6); L(g, 'M34 26 C46 26 46 42 34 40', 2.8, '#ffe27a');
  // full lips, two front teeth
  g.save(); g.translate(15, 70); if (m === 'h') { S(g, 'M-30 -8 C-12 -20 14 -20 34 -8 C40 24 24 42 2 42 C-22 42 -38 24 -30 -8Z', '#5b1426', 9, g => { F(g, rect(-40, -24, 90, 20), '#fff9ee'); F(g, circ(4, 44, 24, 18), '#e0707c'); }, '#d8606a'); L(g, 'M-33 -9 C-12 -24 14 -24 37 -9 C44 28 26 47 2 47 C-24 47 -42 28 -33 -9Z', 3.4); }
  else if (m === 'a') { S(g, 'M-34 -4 C-12 -20 16 -20 38 -6 C28 22 -22 22 -34 -4Z', '#d8606a', 4.6); S(g, 'M-26 -4 C-8 -10 12 -10 30 -5 L26 9 L-20 10Z', '#fff9ee', 3.4, g => { L(g, 'M-30 2 L34 1', 2); teeth(g, -26, 30, -12, 12, 7, INK); }); }
  else if (m === 'd') { L(g, 'M-28 2 C-18 -8 -10 10 0 2 C10 -8 20 10 32 -2', 11); L(g, 'M-28 2 C-18 -8 -10 10 0 2 C10 -8 20 10 32 -2', 5, '#d8606a'); }
  else if (m === 's') { S(g, 'M-32 0 C-14 -12 -4 -12 2 -9 C10 -13 26 -14 40 -16 C30 14 -16 20 -32 0Z', '#d8606a', 4.6); B(g, [-32, 1, -8, 3, 14, -1, 42, -16], 5); F(g, circ(2, 9, 12, 3), '#f09a98'); }
  else { S(g, 'M-33 0 C-16 -14 -6 -17 1 -13 C9 -17 22 -14 38 -1 C26 20 -18 21 -33 0Z', '#d8606a', 4.6); S(g, 'M-20 -2 C-6 -7 10 -7 26 -2 C14 7 -8 7 -20 -2Z', '#5b1426', 2.6, g => { F(g, rect(-12, -10, 28, 11), '#fff9ee'); L(g, 'M2 -10 L2 2', 1.6, '#c9a8a0'); }); F(g, circ(3, 12, 13, 3), '#f09a98'); } g.restore();
  // hair on top: swept off a high forehead, falling in loose waves
  const top = 'M-86 30 C-112 -24 -112 -104 -68 -142 C-34 -174 46 -176 82 -142 C114 -110 112 -34 94 22 C96 -30 92 -66 74 -90 C58 -108 38 -120 16 -122 C-14 -122 -44 -106 -60 -78 C-76 -48 -78 -10 -86 30Z';
  S(g, top, '#d39a48', 0, g => { F(g, 'M44 -190 L130 -170 L130 30 L92 30 C100 -50 84 -100 30 -122Z', '#d3a052'); }); 
  g.save(); g.clip(P('M-130 -200 L130 -200 L130 60 L-130 60Z')); for (let i = 0; i < 34; i++) { const u = i / 33, k = u * 34; B(g, [-6 - k * .3, -124 - k * 1.15 + r.range(-2, 2), -42 - k * .8, -108 - k * .9, -68 - k * .9, -64, -84 - k * .5, 0 + r.range(-20, 26)], r.range(2.4, 5.4), [TH, '#efc264', '#a06c32', TH3, TH][i % 5]); B(g, [16 + k * .3, -124 - k * 1.15 + r.range(-2, 2), 52 + k * .8, -108 - k * .8, 78 + k * .75, -62, 92 + k * .4, -4 + r.range(-20, 24)], r.range(2.4, 5.4), ['#b98038', TH, '#8f5f2c', '#efc264', TH3][i % 5]); } g.restore();
  for (const s of [-1, 1]) for (let i = 0; i < 16; i++) lock(g, s * (82 + i * 2.2) + (s > 0 ? 6 : 0), -40 + i * 7, s * .35, r.range(80, 130), r.range(5, 10), ['#a06c32', TH, '#efc264', TH3, TH][i % 5], r);
  lock(g, 58, -98, 1, 90, 5, TH3, r); lock(g, -70, -30, -.4, 110, 5, TH3, r);
}
const headOf = (id, fn, big = 1.4) => (g, p) => { if (p.shiver) g.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8); const m = p.mood || 'n'; blit(g, sprite('fr' + id + m, 340, 470, big, g => fn(g, m)), 0, 0); };
const cap = (c, c2, l = 31, q = 1) => (g, x, y, kx, ky, back) => { const a = Math.atan2(ky - y, kx - x); g.save(); g.translate(x, y); g.rotate(a); g.scale(1, q); S(g, `M-15 -18 L${l} -17 L${l} 17 L-15 18 C-21 8 -21 -8 -15 -18Z`, back ? c2 : c, 4.6); g.restore(); };
const BODY = 'M-32 14 C-40 -34 -40 -80 -30 -98 C-16 -104 -8 -104 -6 -104 L22 -104 C26 -104 30 -102 34 -97 C42 -78 42 -34 32 14 C12 20 -14 20 -32 14Z';
export const DVIR = { id: 'dvir', boss: 1, n: 'דביר', sub: '"אין לנו קפה. יש לנו חוויה."', hp: 300, k: .89, dmg: 9, spd: 130, skin: D1, skin2: D2, pants: '#4a5a8c', pants2: '#333f68', pantsHi: '#7d8fc4', sleeve: D1, sleeve2: D2, sleeveHi: D3, hs: .37, neck: 56, wide: .66, lw: 19, aw: 15, hand: 11.5, stance: 17, shoe: (g, back) => { g.scale(.84, .84); shoe('#fff4dc', '#b7a9cc', '#2b2440')(g, back); }, head: headOf('dvir', dvir), sleeveCap: cap('#2b2636', '#19151f', 30, .74),
  torso: g => { S(g, 'M-13 -122 L20 -122 L22 -88 L-16 -88Z', D2, 5); S(g, BODY, '#2b2636', 5.5, g => { F(g, 'M-60 30 L-60 -112 L-24 -112 C-32 -60 -26 -20 -14 30Z', '#19151f'); F(g, circ(7, -106, 19, 14), D2); B(g, [28, -82, 35, -40, 29, 6], 5, '#5b5470'); B(g, [-12, -30, 2, -24, 18, -28], 3.4, '#19151f'); }); B(g, [-13, -101, 7, -88, 27, -101], 5); },
  lines: ['אין לנו קפה. יש לנו חוויה!', 'חלב רגיל?! צא מהמקום שלי!', 'זה 38 שקל. בלי המים.', 'הפוך? אני אהפוך אותך!'], hit: ['הקצף!!', 'הפולים שלי!'] };
export const TULA = { id: 'tula', boss: 1, n: 'תולה', sub: '"מישהו רוצה משהו חם?"', hp: 300, k: .74, dmg: 12, spd: 165, skin: T1, skin2: T2, pants: '#5a7ac0', pants2: '#3a5290', pantsHi: '#9ab8ee', sleeve: T1, sleeve2: T2, sleeveHi: T3, hs: .43, neck: 55, wide: 1.02, lw: 29, aw: 22, hand: 13, stance: 24, shoe: shoe('#e0344f', '#93283a', W, { boot: 1, lace: '#fff4dc' }), head: (g, p) => { blit(g, sprite('frtulaB', 380, 560, 1.4, tulaBack), 0, 0); headTula(g, p); },
  sleeveCap: (g, x, y, kx, ky, back) => { if (back) return; const a = Math.atan2(ky - y, kx - x); g.save(); g.translate(x, y); g.rotate(a); for (const [px, py, q] of [[14, 0, .5], [26, 3, -.4], [36, -2, .5]]) { g.save(); g.translate(px, py); g.rotate(q); S(g, 'M-9 0 C-4 -6 5 -6 10 0 C5 6 -4 6 -9 0Z', '#5f9a78', 2.2, null, '#2f5a48'); g.restore(); } L(g, 'M4 0 L42 0', 2, '#2f5a48'); g.restore(); },
  torso: g => { S(g, 'M-12 -124 L18 -124 L22 -86 L-16 -86Z', T2, 5); S(g, 'M-28 16 C-32 -20 -34 -52 -31 -88 L-20 -100 L30 -100 L36 -88 C38 -52 34 -20 30 16 C12 22 -12 22 -28 16Z', '#2a2f55', 5.5, g => { F(g, 'M-60 30 L-60 -112 L-20 -112 C-28 -60 -20 -20 -10 30Z', '#191c38'); F(g, circ(5, -104, 21, 15), T1); B(g, [26, -78, 31, -40, 25, 6], 5, '#5e68a8'); S(g, 'M-34 8 L36 8 L36 24 L-34 24Z', '#7a4a2e', 4); S(g, rect(0, 8, 14, 13, 2), '#ffd23f', 3); }); L(g, 'M-12 -98 L4 -58 L20 -98', 2.6); S(g, circ(4, -54, 5), '#25b7a8', 3); },
  lines: ['פותחת חלון!', 'שלושים שניות, על גבוה!', 'זה עוד קר באמצע!', 'מי הכניס מתכת?!'], hit: ['המיקרו שלי!!', 'השיער!!'] };
const headTula = headOf('tula', tula);
export const SAGI = { skin: G1, skin2: G2, pants: '#3b4468', pants2: '#272e4c', pantsHi: '#6a77a8', sleeve: '#6b4334', sleeve2: '#432820', sleeveHi: '#a8745c', cuff: '#432820', hs: .39, neck: 52, wide: 1.08, lw: 30, aw: 30, hand: 14, stance: 22, shoe: shoe('#5a2f2a', '#3a1d20', '#1a1028'), head: headOf('sagi', sagi),
  torso: g => { cloud(g, [[-26, -98, 13], [-14, -104, 12], [22, -104, 12], [32, -97, 11]], '#b7b4be', 4.5); S(g, BODY, '#6b4334', 5.5, g => { F(g, 'M-60 30 L-60 -112 L-24 -112 C-32 -60 -26 -20 -14 30Z', '#432820'); S(g, 'M-6 -110 L30 -110 L22 -40 L24 26 L-2 26 L0 -40Z', '#b7b4be', 4, g => { F(g, 'M4 -110 L24 -110 L19 -30 L20 30 L8 30 L8 -30Z', '#1f2440'); F(g, rect(8, -62, 12, 9), W); }); L(g, 'M-8 -104 L-2 -40 L-4 20 M31 -104 L24 -40 L27 20', 3.2, '#d8c8a0'); for (const [x, y] of [[-14, -84], [-14, -72]]) S(g, circ(x, y, 3.6), '#d8dce8', 2.4); L(g, 'M-26 -20 L-10 -24 M-28 -46 L-12 -50', 3, '#432820'); }); } };
export const SAGI_BOSS = { ...SAGI, id: 'sagi', boss: 1, n: 'שגיא קולה', sub: '"מה, לא רוצים לימונענע?!"', hp: 300, k: 1.02, dmg: 11, spd: 165, lines: ['עליי חברים!', 'קחי, עליי!', 'עד הבוקר!!', 'תוסיפי קצת, זה הולך עם הכל!'], hit: ['האקסלים שלי!!', 'הקרח!!'] };
// Tula from the other side: the hero moods, in her own faces
const R1 = '#e8434a', R2 = '#9c1f30', R3 = '#ff8f7a', RB = 'M-30 14 C-44 -20 -50 -68 -38 -98 C-20 -106 -8 -106 -6 -106 L24 -106 C28 -106 36 -104 42 -97 C52 -68 44 -20 32 14 C12 20 -14 20 -30 14Z';
// He was thin. Then somebody asked for regular milk twice
export const MEGA = { ...DVIR, id: 'mega', n: 'מגה דביר האדום', sub: '"עכשיו זה כפול. ארוך. אדום."', hp: 400, k: 1.5, dmg: 14, spd: 150, skin: R1, skin2: R2, sleeve: R1, sleeve2: R2, sleeveHi: R3, pants: '#3b4468', pants2: '#272e4c', pantsHi: '#6a77a8', hs: .37, neck: 50, hx: 10, wide: 1.36, lw: 33, aw: 37, al: 54, hand: 18, stance: 30, shoe: shoe('#fff4dc', '#b7a9cc', '#2b2440'), head: headOf('mega', (g, m) => dvir(g, m, [R1, R2, R3], 1), 1.8), sleeveCap: (g, x, y, kx, ky, back) => { const a = Math.atan2(ky - y, kx - x); g.save(); g.translate(x, y); g.rotate(a); S(g, 'M-15 -22 L16 -23 L10 -14 L20 -8 L11 0 L21 8 L11 15 L17 23 L-15 22 C-23 8 -23 -8 -15 -22Z', back ? '#19151f' : '#2b2636', 4.6); g.restore(); },
  torso: g => { S(g, 'M-16 -122 L24 -122 L28 -86 L-20 -86Z', R2, 5); S(g, RB, '#2b2636', 5.5, g => { F(g, 'M-60 30 L-60 -112 L-24 -112 C-34 -60 -28 -20 -14 30Z', '#19151f'); F(g, circ(7, -108, 21, 15), R2); S(g, 'M4 -92 L-4 -70 L6 -62 L-2 -44 L10 -30 L16 -48 L10 -60 L20 -74 L12 -92Z', R1, 3.6); B(g, [32, -82, 40, -46, 30, 4], 5, '#5b5470'); B(g, [-28, -62, -12, -50, 0, -56], 4, '#0d0a14'); B(g, [16, -56, 26, -50, 36, -60], 4, '#0d0a14'); B(g, [-20, -24, 0, -18, 22, -24], 3.4, '#0d0a14'); }); },
  lines: ['אין לנו קפה. יש לנו זעם!', 'חלב רגיל?! שוב?!', '38 שקל? עכשיו זה 76!', 'כפול! ארוך! אדום!'], hit: ['הקצף שלי רותח!!', 'אני אספרסו!!'] };
const SM = { calm: 's', soft: 's', happy: 'n', sip: 'n', smirk: 's', shock: 'h', hurt: 'x', rage: 'h', twitch: 'a', grit: 'a', tipsy: 'd' };
export const sagiFace = (g, m) => sagi(g, SM[m] || 's');
export const sagiHero = (g, P) => fig(g, SAGI, { ...P, mood: SM[P.mood] || 's' });
const TM = { calm: 'n', soft: 'n', happy: 's', sip: 's', smirk: 's', shock: 'h', hurt: 'h', rage: 'h', twitch: 'a', grit: 'a' };
export const tulaFace = (g, m) => TULA.head(g, { mood: TM[m] || 'n' });
export const tulaHero = (g, P) => fig(g, TULA, { ...P, mood: TM[P.mood] || 'n' });
// ---------------------------------------------------------------- the little one
const K1 = '#f6c6a4', K2 = '#d8937a', KH = '#5e3a28';
export function kidHead(g, m) { // n curious, l laughing, o wow, z eyes shut tight
  const r = rng(14), cs = []; for (let i = 0; i < 26; i++) { const a = lerp(-Math.PI * 1.22, Math.PI * .22, i / 25); cs.push([Math.cos(a) * 92 + r.range(-6, 6), -14 + Math.sin(a) * 88 + r.range(-6, 6), r.range(19, 27)]); } for (const c of [[-34, -116, 20], [-14, -128, 23], [12, -134, 24], [36, -126, 22], [54, -110, 18]]) cs.push(c); cloud(g, cs, KH, 5.5); for (const [x, y, q] of cs) { curl(g, x, y, q * .62, r() * TAU, .9, 4, r() < .5 ? '#a8714a' : '#3a2018'); curl(g, x + 3, y + 3, q * .3, r() * TAU, .8, 3, '#8a5838'); }
  S(g, 'M-72 -10 C-74 -58 -40 -76 6 -76 C50 -76 80 -56 78 -8 C84 26 72 58 44 74 C24 84 -14 84 -34 74 C-64 58 -78 28 -72 -10Z', K1, 5.5, g => { F(g, 'M-100 -90 L-44 -90 C-58 -30 -56 30 -16 90 L-100 100Z', K2 + '55'); F(g, circ(18, -50, 34, 15), '#ffe0c4'); F(g, circ(-36, 30, 20, 14), '#f58a7c88'); F(g, circ(58, 30, 16, 13), '#f58a7c88'); });
  for (const x of [-26, 42]) { if (m === 'z' || m === 'l') B(g, m === 'l' ? [x - 16, 4, x, -8, x + 16, 4] : [x - 16, -4, x, 6, x + 16, -4], 7.5); else { S(g, circ(x, -2, 13, m === 'o' ? 15 : 11), '#fffaf0', 0); F(g, circ(x + 2, -1, 9.5, m === 'o' ? 10 : 9.8), INK); F(g, circ(x + 2, 2, 6), '#4a2a1c'); F(g, circ(x - 1, -5, 3.4), '#fff'); B(g, [x - 16, 1, x - 6, m === 'o' ? -15 : -12, x + 8, m === 'o' ? -16 : -13, x + 17, -2], 5.6); L(g, `M${x + (x < 0 ? -14 : 14)} -8 l${x < 0 ? -7 : 7} -5`, 3); } B(g, [x - 15, m === 'o' ? -30 : -24, x, m === 'o' ? -36 : -29, x + 15, m === 'o' ? -30 : -24], 6, KH); }
  B(g, [2, 18, 10, 24, 18, 18], 5, '#b8604f'); F(g, circ(10, 14, 5, 4), '#ffe0c4');
  if (m === 'l') { S(g, 'M-14 34 C2 40 22 40 36 32 C34 56 20 62 10 62 C-2 62 -14 54 -14 34Z', '#6b1a2a', 5, g => { F(g, rect(-4, 28, 28, 12), '#fff'); F(g, circ(12, 62, 14, 9), '#e0707c'); }); } else if (m === 'o') S(g, circ(11, 46, 9, 12), '#6b1a2a', 5); else if (m === 'z') B(g, [-6, 44, 10, 38, 26, 44], 6); else { S(g, 'M-4 44 C2 36 8 38 11 40 C16 37 22 37 28 43 C20 54 4 55 -4 44Z', '#e0707c', 4); L(g, 'M0 44 L24 43', 2.6); }
  for (const c of [[-30, -78, 15], [-6, -84, 16], [18, -82, 15], [40, -74, 14], [-52, -62, 15], [62, -58, 13]]) { cloud(g, [c], KH, 0); curl(g, c[0], c[1], 9, c[0], .9, 4, '#a8714a'); }
}
// She sits behind his head and holds on to his hair. seat (0,0) is the back of his neck; part 0 is behind him, 1 in front.
const KID = .66; // she is two. Next to his head hers should look it
export function kid(g, m, part, o = {}) { g.save(); g.scale(KID, KID); kid_(g, m, part, o); g.restore(); }
function kid_(g, m, part, o) {
  const a = o.arms || 0, w = o.wave || 0; if (part) { for (const x of [-24, 26]) { g.save(); g.translate(x, 0); g.rotate((x < 0 ? .12 : -.08) + Math.sin(w + x) * .1); L(g, 'M0 -4 C4 16 4 34 2 50', 27); L(g, 'M0 -4 C4 16 4 34 2 50', 18.5, x < 0 ? '#e58ab8' : '#c9689a'); S(g, rect(-9, 40, 22, 10, 3), W, 4); S(g, 'M-10 48 L12 48 C22 52 30 56 28 66 L-11 66Z', '#dff5ee', 4.4, g => { F(g, rect(-14, 60, 50, 9), W); L(g, 'M4 52 L10 60 M10 52 L16 60', 3, '#e58ab8'); }); g.restore(); } return; }
  S(g, 'M-30 4 C-34 -40 -28 -66 -14 -74 L22 -74 C36 -64 40 -38 36 4Z', '#cfcad4', 5, g => { F(g, 'M-50 10 L-50 -80 L-16 -80 C-26 -40 -22 -10 -14 10Z', '#a49db0'); [['#2d5fa8', -40], ['#2f9e6e', -48], ['#ffd23f', -56], ['#e0344f', -64]].forEach(([c, y]) => F(g, rect(-50, y, 100, 8), c)); L(g, 'M6 -76 L8 6', 3.4, W); });
  for (const s of [-1, 1]) { const x0 = s < 0 ? -22 : 28, up = [s * 54 + 4, -124 - Math.sin(w * 1.3 + s) * 8], hold = [s * 30 + 8, -22]; limb(g, x0, -60, lerp(hold[0], up[0], a), lerp(hold[1], up[1], a), 32, -s, 17, s < 0 ? '#e0344f' : '#b8283f', null); S(g, circ(lerp(hold[0], up[0], a), lerp(hold[1], up[1], a), 9), K1, 4); }
  g.save(); g.translate(5, -112 + (o.bob || 0)); g.rotate(o.tilt || 0); g.scale(.52, .52); blit(g, sprite('kid' + m, 280, 400, 1.2, g => kidHead(g, m)), 0, 0); g.restore();
}
export const carryKid = (P, m, o = {}) => ({ ...P, under: g => { g.save(); g.translate(-4, -303 + (P.crouch || 0) * 34); kid(g, m, 0, o); g.restore(); }, mid: g => { g.save(); g.translate(0, -204 + (P.crouch || 0) * 34); kid(g, m, 1, o); g.restore(); } });
export const FACES = { dvir, sagi, tula, kid: kidHead };
