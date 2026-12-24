// Keyboard, touch and gamepad become one record per player. Presses are queued, so none is lost.
import { audio } from './audio.js?v=a2ddd640';
const $ = id => document.getElementById(id);
const ONE = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'g', KeyJ: 'g', KeyX: 'k', KeyK: 'k', KeyC: 's', KeyL: 's', KeyZ: 'j', KeyI: 'j', Enter: 'g', KeyV: 'v' };
// two on one keyboard: arrows and the right hand side, letters and the left
const TWO = [{ ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', KeyL: 'g', Enter: 'g', KeyK: 'k', KeyJ: 's', KeyI: 'j', KeyV: 'v' }, { KeyA: 'l', KeyD: 'r', KeyW: 'u', KeyS: 'd', KeyF: 'g', KeyG: 'k', KeyH: 's', KeyT: 'j', KeyR: 'j' }];
let two = false; export const setTwo = v => { two = v; clear(); pad2.clear(); };
class Pad {
  constructor() { this.x = this.y = 0; this.q = []; this.fresh = null; this.any = 0; this.run = false; this.held = new Set(); this.tk = null; this.tt = 0; for (const n of ['take', 'dir', 'clear']) this[n] = this[n].bind(this); }
  // The same arrow twice, quickly, and he runs until every arrow is let go.
  tap(k) { const t = performance.now(); if (k === this.tk && t - this.tt < 320) this.run = true; this.tk = k; this.tt = t; }
  axes() { const h = this.held; this.x = (h.has('r') ? 1 : 0) - (h.has('l') ? 1 : 0); this.y = (h.has('d') ? 1 : 0) - (h.has('u') ? 1 : 0); if (!h.size) this.run = false; }
  press(k) { if ('gksj'.includes(k)) this.q.push(k); this.any++; }
  arrow(k, on) { on ? this.held.add(k) : this.held.delete(k); if (on) { this.tap(k); this.fresh = k; this.any++; } this.axes(); }
  clear() { this.held.clear(); this.x = this.y = 0; this.q.length = 0; this.fresh = null; this.run = false; }
  take(k) { const i = this.q.indexOf(k); if (i < 0) return false; this.q.splice(i, 1); return true; }
  dir() { const d = this.fresh; this.fresh = null; return d; }
  // a stick, whoever holds it
  stick(ax, ay) { this.x = Math.abs(ax) > .22 ? ax : 0; this.y = Math.abs(ay) > .22 ? ay : 0; const m = Math.hypot(ax, ay), s = m < .4 ? null : m < .55 ? this.sec : Math.abs(ax) > Math.abs(ay) ? (ax > 0 ? 'r' : 'l') : ay > 0 ? 'd' : 'u'; if (s && s !== this.sec) { if (!this.sec) this.tap(s); this.fresh = s; } if (!s && m < .22) this.run = false; this.sec = s; }
}
export const input = new Pad(), pad2 = new Pad(), press = k => input.press(k), clear = input.clear, take = input.take, dir = input.dir; export const extra = { v: null };
export const key = (code, on) => { const all = two ? TWO.map((m, i) => [m, i ? pad2 : input]) : [[ONE, input]]; let hit = false; for (const [m, p] of all) { const k = m[code]; if (!k) continue; hit = true; if (k === 'v') { if (on) extra.v?.(); } else if ('gksj'.includes(k)) { if (on) p.press(k); } else p.arrow(k, on); } return hit; };
export const touch = () => matchMedia('(pointer:coarse)').matches;
// gamepads: with two on one computer the first pad is the second player (or both have one)
const was = {}; export function pollPads() { const l = [...(navigator.getGamepads?.() || [])].filter(Boolean); l.slice(0, 2).forEach((g, i) => { const p = two ? (l.length > 1 && i === 0 ? input : pad2) : input, B = g.buttons.map(b => b.pressed), w = was[g.index] ||= { b: [], on: 0 }; let x = g.axes[0] || 0, y = g.axes[1] || 0; if (B[14]) x = -1; if (B[15]) x = 1; if (B[12]) y = -1; if (B[13]) y = 1; const on = Math.hypot(x, y) > .22; if (on || w.on) { p.stick(x, y); if (!on) p.x = p.y = 0; } w.on = on; [[0, 'j'], [1, 'g'], [2, 'k'], [3, 's'], [5, 'g'], [7, 'k']].forEach(([n, k]) => { if (B[n] && !w.b[n]) p.press(k); }); if (B[4] && !w.b[4]) extra.v?.(); if (B[9] && !w.b[9]) extra.start?.(); w.b = B; }); }
// rot: the whole page is turned on its side inside a phone that is held upright
export const turn = { rot: false }; const V2 = (dx, dy) => turn.rot ? [dy, -dx] : [dx, dy], P2 = (x, y) => turn.rot ? [y, innerWidth - x] : [x, y];
export function initPad() {
  const zone = $('zone'), st = $('stick'), nub = $('nub'); let id = null, ox = 0, oy = 0; const m = 42;
  const mv = e => { let [dx, dy] = V2(e.clientX - ox, e.clientY - oy); const d = Math.hypot(dx, dy); if (d > m) { const k = 1 - m / d, [sx, sy] = [(e.clientX - ox) * k, (e.clientY - oy) * k]; if (d > m * 1.5) { ox += sx * .5; oy += sy * .5; } dx *= m / d; dy *= m / d; } nub.style.transform = `translate(${dx}px,${dy}px)`; input.stick(dx / m, dy / m); };
  const off = e => { if (e.pointerId !== id) return; id = null; input.stick(0, 0); input.run = false; nub.style.transform = ''; st.style.left = st.style.top = st.style.bottom = ''; st.classList.remove('on'); };
  zone.addEventListener('pointerdown', e => { e.preventDefault(); audio.start(); if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch { } ox = e.clientX; oy = e.clientY; const [x, y] = P2(ox, oy), r = st.offsetWidth / 2; st.style.left = Math.max(4, x - r) + 'px'; st.style.top = y - r + 'px'; st.style.bottom = 'auto'; st.classList.add('on'); input.any++; mv(e); }); zone.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, off); zone.addEventListener('contextmenu', e => e.preventDefault());
  for (const b of document.querySelectorAll('#pad [data-k]')) { b.addEventListener('pointerdown', e => { e.preventDefault(); audio.start(); b.classList.add('on'); press(b.dataset.k); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => b.classList.remove('on')); b.addEventListener('contextmenu', e => e.preventDefault()); }
}
