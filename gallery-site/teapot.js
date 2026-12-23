/* One teapot, twelve fragment shaders. Dependency-free WebGL2.
   Pass 1 rasterises the mesh into two small buffers (normals/mask, wire/shadow/height/depth).
   Pass 2 draws each style into its own vertical strip of the same picture. */
(() => {
'use strict';
const VS_MESH = `#version 300 es
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec3 aUvp;
uniform mat4 uVP; uniform mat3 uView; uniform float uYaw; uniform vec3 uEye, uFwd; uniform bool uShadow;
out vec3 vN; out vec3 vUvp; out float vH; out float vD; out vec3 vV;
void main(){
  float c=cos(uYaw), s=sin(uYaw); mat3 m=mat3(c,0,-s, 0,1,0, s,0,c);
  vec3 p=m*aPos; vH=aPos.y/3.15;
  if(uShadow){ vec3 l=vec3(-.62,1.,.42); p-=l*p.y; }
  vN=uView*(m*aNor); vV=uView*(uEye-p); vUvp=aUvp; vD=dot(p-uEye,uFwd);
  gl_Position=uVP*vec4(p,1);
}`;
const FS_MESH = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vUvp; in float vH; in float vD; in vec3 vV;
uniform bool uShadow; uniform float uDist;
layout(location=0) out vec4 A; layout(location=1) out vec4 B;
void main(){
  if(uShadow){ A=vec4(0); B=vec4(0,1,0,0); return; }
  vec3 n=normalize(vN); if(dot(n,vV)<0.) n=-n;
  vec2 g=vUvp.xy*3., w=fwidth(g); vec2 d=abs(fract(g-.5)-.5)/max(w,vec2(1e-4));
  float wire=1.-smoothstep(.5,1.6,min(d.x,d.y));
  A=vec4(n.xy*.5+.5, vUvp.z, 1.);
  B=vec4(wire, 0., vH, clamp(.5-(vD-uDist)/8.,0.,1.));
}`;
const VS_QUAD = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;

function mesh(N) {
  const { p: P, v: V } = window.TEAPOT, pos = [], nor = [], uvp = [], idx = [];
  const B = t => { const u = 1 - t; return [u * u * u, 3 * t * u * u, 3 * t * t * u, t * t * t]; };
  const D = t => { const u = 1 - t; return [-3 * u * u, 3 * u * u - 6 * t * u, 6 * t * u - 3 * t * t, 3 * t * t]; };
  for (let k = 0; k < 32; k++) {
    const lid = k >= 20 && k < 28, part = lid ? 1 : k >= 12 && k < 20 ? .5 : 0, base = pos.length / 3;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const s = i / N, t = j / N, bs = B(s), bt = B(t), ds = D(s), dt = D(t), q = [0, 0, 0], a = [0, 0, 0], b = [0, 0, 0];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) for (let x = 0; x < 3; x++) {
        const v = V[P[k * 16 + r * 4 + c] * 3 + x] * (lid && x < 2 ? 1.077 : 1);
        q[x] += bs[r] * bt[c] * v; a[x] += ds[r] * bt[c] * v; b[x] += bs[r] * dt[c] * v;
      }
      let n = [b[1] * a[2] - b[2] * a[1], b[2] * a[0] - b[0] * a[2], b[0] * a[1] - b[1] * a[0]];
      let l = Math.hypot(...n);
      if (l < 1e-6 || Math.hypot(q[0], q[1]) < 1e-5) { n = [0, 0, q[2] > 1.5 ? 1 : -1]; l = 1; }
      pos.push(q[0], q[2], -q[1]); nor.push(n[0] / l, n[2] / l, -n[1] / l); uvp.push(s, t, part);
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const v = base + i * (N + 1) + j; idx.push(v, v + 1, v + N + 2, v, v + N + 2, v + N + 1);
    }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uvp: new Float32Array(uvp), idx: new Uint16Array(idx) };
}
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };

window.createTeapot = function (canvas, order, sources) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.__CAPTURE });
  if (!gl) return null;
  const make = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p[t] = h; } gl.linkProgram(p); return p; };
  const finish = (p, name) => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(name + ': ' + (gl.getShaderInfoLog(p[gl.FRAGMENT_SHADER]) || gl.getProgramInfoLog(p)));
    p.u = new Proxy({}, { get: (o, k) => k in o ? o[k] : (o[k] = gl.getUniformLocation(p, k)) }); return p;
  };
  const MAIN = '\nvoid main(){ outColor=vec4(style(gl_FragCoord.xy/uUnit),1); }';
  const meshP = make(VS_MESH, FS_MESH), progs = order.map(id => make(VS_QUAD, sources._common + '\n' + sources[id] + MAIN));
  finish(meshP, 'mesh'); progs.forEach((p, i) => finish(p, order[i]));

  const m = mesh(12), vao = gl.createVertexArray(), empty = gl.createVertexArray();
  gl.bindVertexArray(vao);
  [m.pos, m.nor, m.uvp].forEach((a, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0); });
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW);

  const glyph = gl.createTexture();
  function drawGlyphs() {
    const c = document.createElement('canvas'); c.width = 768; c.height = 128; const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, 768, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = '900 142px Archivo, "Helvetica Neue", Arial, sans-serif';
    [...'TEAPOT'].forEach((ch, i) => { x.save(); x.beginPath(); x.rect(i * 128, 0, 128, 128); x.clip(); x.fillText(ch, i * 128 + 64, 115); x.restore(); });
    gl.bindTexture(gl.TEXTURE_2D, glyph); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  drawGlyphs(); document.fonts?.load('900 40px Archivo').then(drawGlyphs, () => {});

  let W = 0, H = 0, buf = null;
  function resize(w, h) {
    if (w === W && h === H) return; W = canvas.width = w; H = canvas.height = h;
    if (buf) { buf.t.forEach(t => gl.deleteTexture(t)); buf.r.forEach(r => gl.deleteRenderbuffer(r)); gl.deleteFramebuffer(buf.ms); buf.fb.forEach(f => gl.deleteFramebuffer(f)); }
    const samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
    const ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
    const r = [gl.RGBA8, gl.RGBA8, gl.DEPTH_COMPONENT24].map((f, i) => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, f, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, i < 2 ? gl.COLOR_ATTACHMENT0 + i : gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, b); return b; });
    const levels = Math.floor(Math.log2(Math.max(W, H))) + 1;
    const t = [], fb = [0, 1].map(i => {
      const x = gl.createTexture(); t.push(x); gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, levels, gl.RGBA8, W, H);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, i ? gl.COLOR_ATTACHMENT1 : gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return f;
    });
    buf = { ms, r, t, fb };
  }

  /* s: { yaw, pitch, time, unit (buffer px per design unit), edges: [x0..xn] in 0..1, pointer:[x,y,strength] in buffer px } */
  function render(s) {
    const asp = W / H, half = Math.tan(.2), up = [0, 1, 0];
    const fit = Math.max(1.93 / half, 3.55 / (half * asp * .95));
    const target = [.2 * Math.cos(s.yaw), 1.40, -.2 * Math.sin(s.yaw)];
    const eye = [target[0], target[1] + Math.sin(s.pitch) * fit, target[2] + Math.cos(s.pitch) * fit];
    const f = norm(sub(target, eye)), r = norm(cross(f, up)), u = cross(r, f), n = 1, fr = fit + 40;
    const view = new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1]);
    const P0 = 1 / (half * asp), P1 = 1 / half, A = -(fr + n) / (fr - n), B = -2 * fr * n / (fr - n);
    const vp = mul(new Float32Array([P0, 0, 0, 0, 0, P1, 0, 0, 0, 0, A, -1, 0, 0, B, 0]), view);
    const invV = new Float32Array([r[0], r[1], r[2], 0, u[0], u[1], u[2], 0, -f[0], -f[1], -f[2], 0, eye[0], eye[1], eye[2], 1]);
    const inv = mul(invV, new Float32Array([1 / P0, 0, 0, 0, 0, 1 / P1, 0, 0, 0, 0, 0, 1 / B, 0, 0, -1, A / B]));

    gl.bindFramebuffer(gl.FRAMEBUFFER, buf.ms); gl.viewport(0, 0, W, H); gl.disable(gl.SCISSOR_TEST);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(meshP); const q = meshP.u; gl.bindVertexArray(vao);
    gl.uniformMatrix4fv(q.uVP, false, vp); gl.uniformMatrix3fv(q.uView, false, [r[0], u[0], -f[0], r[1], u[1], -f[1], r[2], u[2], -f[2]]);
    gl.uniform1f(q.uYaw, s.yaw); gl.uniform3fv(q.uEye, eye); gl.uniform3fv(q.uFwd, f); gl.uniform1f(q.uDist, fit);
    gl.disable(gl.DEPTH_TEST); gl.uniform1i(q.uShadow, 1); gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_SHORT, 0);
    gl.enable(gl.DEPTH_TEST); gl.uniform1i(q.uShadow, 0); gl.drawElements(gl.TRIANGLES, m.idx.length, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, buf.ms);
    [0, 1].forEach(i => {
      gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, buf.fb[i]); gl.drawBuffers(i ? [gl.NONE, gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0]);
      gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, buf.t[i]); gl.generateMipmap(gl.TEXTURE_2D);
    });
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, glyph); gl.activeTexture(gl.TEXTURE0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindVertexArray(empty); gl.enable(gl.SCISSOR_TEST);
    progs.forEach((p, i) => {
      const x0 = Math.round(s.edges[i] * W), x1 = Math.round(s.edges[i + 1] * W); if (x1 <= x0) return;
      gl.scissor(x0, 0, x1 - x0, H); gl.useProgram(p); const v = p.u, ptr = s.pointer || [0, 0, 0];
      gl.uniform1i(v.uA, 0); gl.uniform1i(v.uB, 1); gl.uniform1i(v.uGlyph, 2);
      gl.uniform2f(v.uRes, W, H); gl.uniform1f(v.uUnit, s.unit); gl.uniform1f(v.uTime, s.time);
      gl.uniform3f(v.uPointer, ptr[0] / s.unit, ptr[1] / s.unit, ptr[2]); gl.uniformMatrix4fv(v.uInvVP, false, inv); gl.uniform3fv(v.uEye, eye);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
  }
  return { resize, render, gl };
};
})();
