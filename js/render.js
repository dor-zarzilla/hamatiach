// Stage: scenes draw flat colour + ink to a 2D canvas and lights to a small one.
// A WebGL pass turns the lighting into printed halftone. Falls back to a multiply blend.
import { clamp } from './ink.js?v=00f70780';
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 R,C;uniform float D,T,F,K,W;
float dt(vec2 p){p=mat2(.866,.5,-.5,.866)*p/D;return length(fract(p)-.5);}
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 d=v-.5;float q=dot(d,d);vec2 o=d*(K+q*.006);
vec3 c=vec3(texture2D(A,v+o).r,texture2D(A,v).g,texture2D(A,v-o).b);
vec3 l=texture2D(B,v).rgb;float m=max(l.r,max(l.g,l.b));vec2 px=v*R;px.y=R.y-px.y;
float h=dt(px+C);float r=smoothstep(.16,.82,m)*.80;float lit=smoothstep(-.07,.07,r-h);
vec3 dark=c*(vec3(.20,.18,.34)+l*.55);vec3 light=c*(vec3(.30)+l*.86)+l*l*.035;
vec3 z=mix(dark,light,mix(smoothstep(.1,.9,m),lit,.62));
z*=1.-q*W;z+=(h2(px+T)-.5)*.035;z=mix(z,vec3(1.,.96,.84),F);gl_FragColor=vec4(z,1.);}`;

export class Stage {
  constructor(out) {
    this.out = out; this.scene = document.createElement('canvas'); this.lights = document.createElement('canvas');
    this.g = this.scene.getContext('2d', { alpha: false }); this.l = this.lights.getContext('2d', { alpha: false });
    this.flash = 0; this.aberr = 0; this.t = 0; this.quality = 1; this.LS = 6; this.fails = 0; this.connect(out, true);
  }
  connect(out, gl) {
    this.out = out; this.gl = this.o = null; this.lost = false; this.W = this.H = 0; const mine = () => this.out === out;
    if (gl) try { this.gl = out.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (this.gl?.isContextLost()) this.gl = null; else if (this.gl) this.initGL(); } catch { this.gl = null; }
    if (!this.gl && !gl) this.o = out.getContext('2d'); else if (!this.gl) return this.replace(false);
    out.addEventListener('webglcontextlost', e => { e.preventDefault(); if (mine() && !this.lost) { this.lost = true; this.lostAt = performance.now(); } });
    out.addEventListener('webglcontextrestored', () => { if (mine()) { this.initGL(); this.lost = false; this.W = 0; } });
  }
  // The screen canvas is dead: put a new one in its place. After repeated failures, or without WebGL, use plain 2D.
  replace(gl) { const old = this.out, c = old.cloneNode(false); old.replaceWith(c); this.connect(c, gl); this.onswap?.(this.out); }
  rescue() { if (!this.gl) return; if (!this.lost && this.gl.isContextLost()) { this.lost = true; this.lostAt = performance.now(); } if (this.lost && performance.now() - this.lostAt > 700) this.replace(++this.fails < 2); }
  initGL() {
    const gl = this.gl, pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(pr, o); }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (const k of 'ABRCDTFKW') this.u[k] = gl.getUniformLocation(pr, k);
    this.tex = [0, 1].map(i => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; });
    gl.uniform1i(this.u.A, 0); gl.uniform1i(this.u.B, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  }
  resize() {
    const w = this.out.clientWidth || innerWidth, h = this.out.clientHeight || innerHeight;
    let d = Math.min(devicePixelRatio || 1, 2); d = Math.min(d, Math.sqrt(2.6e6 * this.quality / (w * h)));
    const W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d));
    if (this.W === W && this.H === H) return; this.W = W; this.H = H; this.dpr = d; this.cw = w; this.ch = h;
    for (const c of [this.out, this.scene]) { c.width = W; c.height = H; }
    this.lights.width = Math.ceil(W / this.LS); this.lights.height = Math.ceil(H / this.LS);
  }
  // minW x minH logical units always fit; the rest of the screen shows more world. y=0 is the bottom anchor line.
  // pad: CSS pixels at the bottom covered by UI.
  begin(minW, minH, camX, anchorY, ambient, shake = 0, pad = 0) {
    this.resize(); const pp = pad * this.dpr, s = Math.min(this.W / minW, Math.max(80, this.H - pp) / minH); this.s = s; this.vw = this.W / s; this.vh = this.H / s; anchorY += pp / s;
    const sx = shake * (Math.random() - .5) * 2, sy = shake * (Math.random() - .5) * 2;
    this.camX = camX + sx; this.top = anchorY - this.vh + sy; this.left = this.camX - this.vw / 2;
    for (const [g, k] of [[this.g, s], [this.l, s / this.LS]]) { g.setTransform(k, 0, 0, k, -this.left * k, -this.top * k); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    this.l.fillStyle = ambient; this.l.fillRect(this.left - 9, this.top - 9, this.vw + 18, this.vh + 18); this.l.globalCompositeOperation = 'lighter';
    return this.g;
  }
  light(x, y, r, col, a = 1, ry = r) {
    if (x + r < this.left || x - r > this.left + this.vw) return; const l = this.l; l.save(); l.translate(x, y); l.scale(1, ry / r); l.globalAlpha = clamp(a, 0, 1);
    const q = l.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, col); q.addColorStop(.35, col + 'b0'); q.addColorStop(.7, col + '3a'); q.addColorStop(1, col + '00'); l.fillStyle = q; l.fillRect(-r, -r, 2 * r, 2 * r); l.restore();
  }
  cone(x, y, ang, len, spread, col, a = 1) {
    const l = this.l; l.save(); l.translate(x, y); l.rotate(ang); l.globalAlpha = a; const q = l.createRadialGradient(0, 0, 0, 0, 0, len); q.addColorStop(0, col); q.addColorStop(.5, col + '99'); q.addColorStop(1, col + '00'); l.fillStyle = q;
    for (const k of [1, .8, .6]) { l.globalAlpha = a * .4; l.beginPath(); l.moveTo(0, 0); l.arc(0, 0, len, -spread * k, spread * k); l.fill(); } l.restore();
  }
  toWorld(cx, cy) { const r = this.out.getBoundingClientRect(); return [this.left + (cx - r.left) * this.W / r.width / this.s, this.top + (cy - r.top) * this.H / r.height / this.s]; }
  toScreen(x, y) { return [(x - this.left) * this.s / this.W * this.cw, (y - this.top) * this.s / this.H * this.ch]; }
  end(dt, vign = .75) {
    this.t += dt; this.flash = Math.max(0, this.flash - dt * 2.4); this.aberr = Math.max(0, this.aberr - dt * .03);
    this.rescue(); if (this.lost) return;
    if (this.gl) {
      const gl = this.gl, u = this.u; gl.viewport(0, 0, this.W, this.H);
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, this.scene);
      gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, this.lights);
      gl.uniform2f(u.R, this.W, this.H); gl.uniform2f(u.C, this.left * this.s, this.top * this.s); gl.uniform1f(u.D, Math.max(4, 5.2 * this.dpr)); gl.uniform1f(u.T, this.t * 60 % 97); gl.uniform1f(u.F, Math.min(1, this.flash)); gl.uniform1f(u.K, this.aberr); gl.uniform1f(u.W, vign);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      const o = this.o; o.globalCompositeOperation = 'source-over'; o.drawImage(this.scene, 0, 0); o.globalCompositeOperation = 'multiply'; o.drawImage(this.lights, 0, 0, this.W, this.H);
      if (this.flash) { o.globalCompositeOperation = 'source-over'; o.fillStyle = `rgba(255,245,214,${Math.min(1, this.flash)})`; o.fillRect(0, 0, this.W, this.H); }
    }
  }
}
