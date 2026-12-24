// Mamuka. The nicest giant in the central station, until somebody touches his juice.
import { INK, S, L, F, B, P, circ, rect, cloud, curl, rng, dots, text, sprite, blit } from './ink.js?v=00f70780';
import { shoe } from './rig.js?v=00f70780';
const SK = '#e6a585', SK2 = '#bd7560', LIT = '#f8c6a4', HAIR = '#33262c';
// Everything below is measured off his photo: a tall forehead, brows sitting right on deep dark eyes,
// a long nose, high cheeks that the smile pushes up, and a jaw that narrows to the chin.
// moods: n the big smile, a angry, s pleased with himself, h hurt, d dizzy
function eye(g, x, y, w, near, m) {
  const s = near ? -1 : 1; g.save(); g.translate(x, y); F(g, circ(0, -4, w + 8, 18), '#a86657aa'); F(g, circ(s * -8, -8, w * .7, 10), '#8f544c88');
  if (m === 'h') { L(g, near ? 'M-17 -11 L11 0 L-17 11' : 'M17 -11 L-11 0 L17 11', 8); g.restore(); return; }
  if (m === 'd') { S(g, circ(0, 0, w - 2, 15), '#fffaf0', 5); F(g, circ(near ? 6 : -7, near ? -4 : 5, 4.6), INK); g.restore(); return; }
  const smile = m === 'n' || m === 's', h = m === 'a' ? 9 : smile ? 8 : 11;
  S(g, `M${-w} 3 C${-w * .5} ${-h * 1.2} ${w * .5} ${-h * 1.2} ${w} 3 C${w * .5} ${smile ? 3 : h} ${-w * .5} ${smile ? 3 : h} ${-w} 3Z`, '#e6cdbf', 0, g => { F(g, circ(3, -1, 10.5), INK); F(g, circ(3, 0, 6), '#46281c'); F(g, circ(0, -3.6, 2.5), '#fff'); });
  B(g, [-w - 5, 6, -w * .5, -h * .85, w * .4, -h * .95, w + 5, 5], 9); if (smile) { B(g, [-w, 8, 0, 4, w, 8], 4.6, '#7a4038'); B(g, [-w - 2, 19, 0, 13, w + 2, 18], 4, SK2); for (let i = 0; i < 3; i++) B(g, [s * (w + 5), 3 + i * 5, s * (w + 13), i * 9 - 2, s * (w + 20), i * 13 - 6], 2.8, SK2); } else B(g, [-w * .7, h * .9, 0, h * 1.1, w * .7, h * .8], 3);
  g.restore();
}
export function head(g, m) {
  const r = rng(5), J = m === 'h' ? 16 : 0, smile = m === 'n' || m === 's';
  // a bit of hair left long at the nape
  S(g, 'M-82 34 C-96 42 -102 58 -98 78 C-92 78 -90 74 -88 72 C-86 80 -82 84 -76 86 C-72 78 -70 60 -68 40Z', '#33241f', 5); B(g, [-86, 46, -93, 58, -92, 72], 3.4, '#6b4e42');
  // the near ear stands out from the head
  S(g, 'M-80 -22 C-88 -48 -112 -48 -118 -24 C-122 0 -112 26 -98 42 C-88 48 -80 38 -78 20Z', '#ee9c86', 6, g => F(g, 'M-128 6 L-98 14 L-78 54 L-128 54Z', SK2)); B(g, [-86, -24, -102, -32, -109, -12, -101, 10], 5); B(g, [-90, -6, -99, 4, -92, 20], 4, '#b8584c');
  const FACE = `M-84 -112 C-62 -142 54 -146 88 -110 C97 -88 97 -58 95 -34 C99 -10 97 14 90 38 C86 68 80 ${90 + J} 66 ${110 + J} C52 ${130 + J} 34 ${139 + J} 12 ${139 + J} C-14 ${139 + J} -40 ${130 + J} -58 ${108 + J} C-74 ${88 + J} -82 62 -86 34 C-91 6 -93 -22 -93 -50 C-94 -78 -94 -96 -84 -112Z`;
  S(g, FACE, SK, 6.5, g => {
    F(g, 'M-110 -160 L-54 -160 C-66 -110 -70 -40 -66 14 C-60 62 -40 104 -4 150 L-120 160Z', SK2 + '88'); F(g, circ(26, -86, 50, 26, .04), LIT); F(g, circ(2, -52, 30, 10), LIT + '88');
    // cheeks, lifted by the smile
    F(g, circ(-34, 30, 27, smile ? 19 : 14, .2), '#f08a7c99'); F(g, circ(74, 28, 19, smile ? 17 : 13), '#f08a7c99'); F(g, circ(-32, 22, 15, 7, .2), LIT); F(g, circ(74, 20, 9, 6), LIT);
    // stubble: thin on the cheeks, thick round the mouth and chin
    const ST = 'M-120 -26 L-78 -26 C-76 14 -72 42 -58 60 C-46 70 -36 62 -28 54 L-10 52 C10 46 34 46 54 52 L66 52 C74 58 82 48 88 30 L112 20 L112 190 L-120 190Z'; F(g, ST, 'rgba(92,72,74,.36)'); F(g, `M-40 72 C-30 48 -4 44 16 48 C36 44 60 50 70 72 C74 ${100 + J} 56 170 14 170 C-34 170 -48 ${104 + J} -40 72Z`, 'rgba(66,44,46,.42)');
    g.save(); g.clip(P(ST)); g.strokeStyle = 'rgba(48,32,38,.55)'; g.lineWidth = 1.7; g.beginPath(); for (let i = 0; i < 1300; i++) { const x = r.range(-94, 98), y = r.range(-24, 160); if ((x < -40 || x > 70) && r() < .45) continue; g.moveTo(x, y); g.lineTo(x - x * .02, y + 2.6); } g.stroke(); g.restore();
    // clipped sides fading into skin
    const FD = 'M-120 -150 L-50 -128 C-72 -100 -78 -60 -76 -22 L-120 -22Z'; F(g, FD, '#a5877a'); F(g, 'M-120 -150 L-50 -128 C-76 -108 -84 -88 -86 -64 L-120 -64Z', '#6d544b'); g.save(); g.clip(P(FD)); dots(g, -110, -140, 60, 120, 4, 1.1, 1.5, HAIR); g.restore();
  });
  if (m === 'a') { L(g, 'M22 -40 L25 -24 M37 -40 L34 -24', 4, SK2); B(g, [-34, -82, 22, -74, 74, -82], 4, SK2); } else { B(g, [-30, -78, 20, -84, 70, -78], 2.8, SK2); B(g, [-18, -94, 22, -98, 60, -94], 2.4, SK2); }
  eye(g, -22, -6, 21, 1, m); eye(g, 64, -6, 17, 0, m);
  // brows: heavy, nearly straight, right on top of the eyes
  const by = m === 'a' ? [12, -16, -16, -28, -52, -36] : m === 'h' ? [8, -44, -20, -42, -54, -26] : [10, -23, -18, -35, -54, -23], bf = m === 'a' ? [40, -16, 62, -28, 94, -36] : m === 'h' ? [40, -44, 64, -42, 94, -26] : [40, -23, 64, -35, 94, -23]; B(g, by, 15.5, HAIR); B(g, bf, 14, HAIR);
  // the nose: long, straight bridge, full tip
  F(g, 'M18 -16 C10 10 -4 30 -4 44 C2 58 22 58 34 54 L28 20Z', '#c47c68aa'); F(g, circ(33, 38, 13, 12), LIT); F(g, 'M26 -18 C30 -18 34 -16 35 -10 L40 26 L28 28Z', LIT); B(g, [38, -20, 43, 4, 51, 26, 53, 42, 42, 51], 5.4); B(g, [0, 32, -9, 42, -4, 54, 8, 51], 5); B(g, [8, 53, 24, 61, 42, 52], 5.4); F(g, circ(-1, 50, 4, 2.6), '#7a3c34'); 
  B(g, [-10, 52, -30, 66, -36, 88], smile ? 5 : 3, SK2); B(g, [58, 50, 74, 64, 76, 82], smile ? 4.4 : 3, SK2); // smile folds
  g.save(); g.translate(20, 86); if (smile) { S(g, 'M-42 -16 C-18 -8 22 -10 44 -24 C46 4 30 27 6 28 C-20 29 -38 8 -42 -16Z', '#6b1a2a', 5.5, g => { F(g, 'M-46 -22 L48 -32 L41 -2 C18 7 -14 8 -36 2Z', '#fff9ee'); for (let i = -3; i <= 3; i++) L(g, `M${2 + i * 11} -18 L${3 + i * 9.6} 8`, 1.5, '#d8bcb2'); F(g, circ(8, 30, 22, 13), '#e06a78'); }); B(g, [-26, 26, 6, 40, 34, 22], 6, '#d07a6c'); B(g, [-46, -24, -52, -14, -48, -4], 4); B(g, [48, -32, 55, -22, 50, -10], 4); }
  else if (m === 'a') S(g, 'M-38 -8 C-14 -18 18 -19 42 -12 L36 18 L-32 19Z', '#fff9ee', 5.5, g => { L(g, 'M-42 4 L48 2', 2.6); for (let i = -3; i <= 3; i++) L(g, `M${2 + i * 11} -18 L${2 + i * 11} 22`, 2.2); });
  else if (m === 'h') S(g, 'M-36 -12 C-14 -24 22 -24 42 -12 C50 24 30 48 4 48 C-24 48 -42 24 -36 -12Z', '#5b1426', 6, g => { F(g, rect(-46, -28, 100, 20), '#fff9ee'); F(g, circ(6, 48, 28, 20), '#d8566a'); }); else L(g, 'M-32 2 C-22 -10 -12 12 0 2 C12 -10 22 12 38 -2', 6.5); g.restore();
  // short hair, combed forward and across, soft brown on top. No hard line where it meets the forehead
  S(g, 'M-90 -58 C-104 -98 -98 -132 -72 -152 C-48 -172 -14 -180 18 -179 C52 -178 80 -162 92 -136 C102 -114 102 -96 97 -78 C94 -92 91 -101 86 -108 C68 -114 48 -120 24 -119 C-2 -118 -26 -112 -48 -106 C-66 -98 -82 -80 -90 -58Z', '#4d3a33', 0); L(g, 'M-90 -58 C-104 -98 -98 -132 -72 -152 C-48 -172 -14 -180 18 -179 C52 -178 80 -162 92 -136 C102 -114 102 -96 97 -78', 6.5);
  g.save(); g.clip(P('M-90 -58 C-104 -98 -98 -132 -72 -152 C-48 -172 -14 -180 18 -179 C52 -178 80 -162 92 -136 C102 -114 102 -96 97 -78 C94 -92 91 -101 86 -108 C68 -114 48 -120 24 -119 C-2 -118 -26 -112 -48 -106 C-66 -98 -82 -80 -90 -58Z')); F(g, 'M-120 -190 L-66 -150 C-82 -130 -88 -100 -88 -50 L-120 -50Z', '#6d564b'); F(g, circ(14, -156, 58, 11, -.02), '#7a5e50'); F(g, circ(24, -132, 40, 7, .03), '#604a40'); g.restore();
  for (let i = 0; i < 38; i++) { const u = i / 37, x = -76 + u * 162, y = -100 - Math.sin(u * 3.1) * 17 + r.range(-3, 7); B(g, [x, y, x - 5, y - 17, x + r.range(-1, 7), y - r.range(28, 42)], r.range(2, 4), i % 3 === 0 ? '#2c1f1e' : i % 3 === 1 ? '#7d6153' : '#3d2d29'); }
}
const T = '#35597a', T2 = '#223b58', T3 = '#6f98b8';
export const MAMUKA = { id: 'mamuka', boss: 1, n: 'ממוקה הענק', sub: '"מי נגע לי במיץ?"', hp: 400, k: 1.86, dmg: 14, spd: 150, skin: SK, skin2: SK2, pants: '#3b4468', pants2: '#272e4c', pantsHi: '#6a77a8', sleeve: SK, sleeve2: SK2, sleeveHi: LIT, hs: .37, neck: 47, wide: 1.36, lw: 33, aw: 27, al: 54, hand: 16, stance: 30, shoe: shoe('#fff4dc', '#b7a9cc', '#e0344f'),
  head: (g, p) => { if (p.shiver) g.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8); g.rotate(p.mood === 'n' ? -.05 : 0); blit(g, sprite('mam' + (p.mood || 'n'), 300, 430, 2, g => head(g, p.mood || 'n')), 0, 0); },
  torso: (g, p) => { S(g, 'M-15 -122 L18 -122 L22 -86 L-18 -86Z', SK2, 5); S(g, 'M-30 16 C-36 -20 -44 -66 -36 -96 C-26 -104 -14 -104 -8 -104 L18 -104 C26 -104 34 -102 38 -96 C46 -66 38 -20 32 16 C12 22 -12 22 -30 16Z', T, 5, g => { F(g, 'M-60 30 L-60 -112 L-26 -112 C-32 -60 -24 -20 -12 30Z', T2); F(g, 'M-7 -108 L22 -108 L10 -70Z', SK); F(g, 'M-7 -108 L6 -108 L10 -70Z', SK2); L(g, 'M-8 -106 L10 -70 L23 -106', 4.4); L(g, 'M10 -70 L11 -46', 3); for (const y of [-62, -52]) F(g, circ(15, y, 2), '#dfe7ee'); B(g, [29, -84, 34, -40, 28, 6], 5, T3); B(g, [-14, -20, -2, -14, 14, -18], 3.4, T2); B(g, [-10, 2, 4, 6, 20, 0], 3.4, T2); }); },
  sleeveCap: (g, x, y, kx, ky, back) => sleeve(g, x, y, kx, ky, back ? T2 : T), wrist: g => watch(g),
  lines: ['מי נגע לי במיץ?!', 'רק שלוק קטן...', 'זה בלי תוספת סוכר, אחי!', 'רוצה טעימה?!'], hit: ['המיץ שלי!!', 'רגע, זה נשפך!', 'אחי, מה עשיתי?!'] };
// short sleeves and the watch, drawn over the arms
export function sleeve(g, x, y, kx, ky, c = T) { const a = Math.atan2(ky - y, kx - x); g.save(); g.translate(x, y); g.rotate(a); S(g, 'M-16 -20 L31 -18 L31 18 L-16 20 C-22 8 -22 -8 -16 -20Z', c, 4.6); g.restore(); }
export const watch = g => { S(g, rect(-9, -15, 12, 30, 3), '#dfe7ee', 4); S(g, circ(-3, -2, 9), '#fff', 3.4, g => L(g, 'M-3 -2 L-3 -7 M-3 -2 L1 -1', 2)); };
// our own can: an orange, a sunburst, his favourite juice
export function can(g, x, y, a = 0, k = 1, open = 0, fl = 1) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); S(g, 'M-17 -30 C-17 -36 17 -36 17 -30 L17 28 C17 35 -17 35 -17 28Z', '#ff9a2e', 5, g => { for (let i = 0; i < 9; i++) if (i % 2) F(g, `M0 4 L${Math.cos(i / 9 * 6.28) * 60} ${4 + Math.sin(i / 9 * 6.28) * 60} L${Math.cos((i + 1) / 9 * 6.28) * 60} ${4 + Math.sin((i + 1) / 9 * 6.28) * 60}Z`, '#ffc23a'); F(g, 'M-20 -40 L-9 -40 L-9 40 L-20 40Z', '#d8641f'); S(g, rect(-22, -12, 44, 26), '#fff4dc', 3); g.save(); g.scale(fl, 1); text(g, 'מיץ פז', fl, 2, 13, '#d8341f'); g.restore(); F(g, rect(11, -34, 3, 66), '#ffe2a0'); });
  S(g, circ(0, -32, 17, 5), '#dfe7ee', 4); if (open) F(g, circ(4, -32, 7, 2.6), INK); else L(g, 'M-3 -32 L7 -32', 3); if (k === 1) for (let i = 0; i < 3; i++) S(g, rect(-20, 9 + i * 8, 17, 9, 4), SK, 3); g.restore();
}
