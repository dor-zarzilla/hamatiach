// Two people, two screens. Each side keeps publishing one small object (where I am, what is mine, what you have not
// confirmed yet) and reads the other side's latest. Two ways to carry it:
//   room - inside Claude, between people who are signed in and may open this page
//   peer - on an ordinary web site, straight from browser to browser, found by a four letter code
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ', wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
export const newCode = () => Array.from({ length: 4 }, () => ABC[Math.random() * ABC.length | 0]).join('');
export const inClaude = () => !!window.claude?.use || /claude/.test(location.hostname);
let room; export const getRoom = () => room ||= window.claude?.use ? window.claude.use('room').catch(() => null) : Promise.resolve(null);
// two STUN servers to find a direct way, and PeerJS's own free relays (the ones it uses by default) for networks where there is none
const TURN = ['eu-0', 'us-0'].flatMap(k => [`turn:${k}.turn.peerjs.com:3478`, `turn:${k}.turn.peerjs.com:3478?transport=tcp`]);
const ICE = [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }, { urls: TURN, username: 'peerjs', credential: 'peerjsp' }];
export async function available() { if (inClaude()) return (await wait(getRoom(), 12000)) ? 'room' : null; return typeof RTCPeerConnection === 'function' && /^http/.test(location.protocol) ? 'peer' : null; }
// the lobby: who is waiting for a friend right now, so nobody has to type a code
export async function waiting(fn) { const R = await getRoom(); return R ? R.onPeers(({ peers }) => fn(peers.filter(p => !p.sameTab && /^[A-Z]{4}$/.test(p.presence?.open?.c || '')).slice(0, 4).map(p => p.presence.open.c)), () => fn([])) : null; }
export function offer(code) { room?.then(R => R?.presence({ open: code ? { c: code } : null })).catch(() => { }); }
// h: { peer(obj), up(), down(why) }
export async function open(kind, host, code, h) { return kind === 'room' ? openRoom(host, code, h) : openPeer(host, code, h); }
async function openRoom(host, code, h) {
  const R = await getRoom(); if (!R) throw new Error('no room'); const ch = await R.join('coop-' + code.toLowerCase()); let last = {}, who = null, closed = false, stop;
  const read = v => { if (closed) return; const l = (v?.peers || []).filter(p => !p.sameTab && p.presence?.app === 'hm' && p.presence.r === (host ? 'g' : 'h')); let p = l.find(p => p.peer === who); if (!p) { if (who) { who = null; h.down('left'); if (!host) return; } p = l[0]; if (!p) return; who = p.peer; h.up(); } h.peer(p.presence); };
  stop = ch.onPeers(read); return { max: 3300, every: 1 / 20, send(o) { last = o; try { const q = ch.presence({ ...o, app: 'hm', r: host ? 'h' : 'g' }); q?.catch?.(() => { }); } catch { } }, close() { closed = true; try { ch.presence({ app: null, r: null, d: null }); } catch { } try { stop?.(); } catch { } try { ch.leave(); } catch { } } };
}
function lib() { return window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = ok; s.onerror = () => no(new Error('peerjs')); document.head.append(s); }); }
async function openPeer(host, code, h) {
  await lib(); const id = 'hamatiach-' + code.toLowerCase(), opt = { config: { iceServers: ICE }, ...(window.PEER_SERVER || {}) }, P = host ? new window.Peer(id, opt) : new window.Peer(opt); let c = null, closed = false, seen = 0, live = false;
  const down = w => { if (!closed && live) { live = false; h.down(w); } }, wire = q => { q.on('open', () => { c = q; live = true; seen = performance.now(); h.up(); }); q.on('data', d => { seen = performance.now(); if (q === c) h.peer(d); }); q.on('close', () => q === c && down('left')); q.on('error', () => q === c && down('error')); };
  await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('timeout')), 15000); P.on('error', e => { if (e.type === 'peer-unavailable') h.miss?.(); clearTimeout(t); no(e); }); P.on('open', () => { clearTimeout(t); ok(); }); });
  P.on('disconnected', () => { if (!closed) try { P.reconnect(); } catch { } }); if (host) P.on('connection', q => { if (c && c.open) { q.on('open', () => q.close()); return; } wire(q); }); else wire(P.connect(id, { reliable: false, serialization: 'json' }));
  const iv = setInterval(() => { if (live && performance.now() - seen > 14000) down('silent'); }, 1000); return { max: 14000, every: 1 / 30, send(o) { if (c?.open) try { c.send(o); } catch { } }, close() { closed = true; clearInterval(iv); try { P.destroy(); } catch { } } };
}
