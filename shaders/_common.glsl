#version 300 es
precision highp float;
// Shared by every style. The teapot is rasterised once into two small buffers
// (normals + mask, wire + shadow + height + depth); a style only decides how
// those numbers turn into ink.

uniform sampler2D uA;      // rg: view normal xy, b: part (0 body, .5 handle/spout, 1 lid), a: coverage
uniform sampler2D uB;      // r: patch wireframe, g: ground shadow, b: height 0..1, a: depth (1 near)
uniform sampler2D uGlyph;  // six glyphs in a row, only used by the type style
uniform vec2  uRes;        // drawing buffer size
uniform float uUnit;       // buffer pixels per design unit; 1 unit = 1/600 of the picture height
uniform float uTime;
uniform vec3  uPointer;    // xy in design units, z = strength 0..1
uniform mat4  uInvVP;
uniform vec3  uEye;
out vec4 outColor;

struct Surf { vec3 n; float mask, part, wire, shadow, height, depth; };

Surf surf(vec2 p) {                       // p in design units
  vec2 uv = p * uUnit / uRes;
  vec4 a = texture(uA, uv), b = texture(uB, uv);
  Surf s;
  float m = max(a.a, 1e-3);
  s.mask = a.a;
  vec2 xy = a.a > .02 ? a.rg / m * 2. - 1. : vec2(0);
  s.n = normalize(vec3(xy, sqrt(max(1. - dot(xy, xy), 0.02))));
  s.part = a.b / m; s.wire = b.r / m; s.shadow = b.g; s.height = b.b / m; s.depth = b.a / m;
  return s;
}
// blurred ground shadow / blurred silhouette, straight from the mip chain
// (nine taps, so the bilinear grid of a small mip never shows)
vec4 soft(sampler2D t, vec2 p, float lod) {
  lod = max(lod + log2(uUnit), 0.);
  vec2 uv = p * uUnit / uRes, d = exp2(lod) * .62 / uRes;
  vec4 c = vec4(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++)
    c += textureLod(t, uv + vec2(x, y) * d, lod) * float((2 - abs(x)) * (2 - abs(y)));
  return c / 16.;
}
float softShadow(vec2 p, float lod) { return soft(uB, p, lod).g; }
float softMask(vec2 p, float lod)   { return soft(uA, p, lod).a; }

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1)), f.x), f.y);
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float aa(float edge, float x) { float w = max(fwidth(x), 1e-4); return smoothstep(edge - w, edge + w, x); }

const vec3 KEY = vec3(-.48, .66, .58);
float tone(Surf s) {                      // 0 dark .. 1 light
  float d = max(dot(s.n, normalize(KEY)), 0.);
  return clamp(.10 + .78 * d + .25 * pow(d, 18.), 0., 1.);
}
// where this pixel meets the table (y = 0); z < 0 means it is above the horizon
vec3 table(vec2 p) {
  vec2 c = p * uUnit / uRes * 2. - 1.;
  vec4 f = uInvVP * vec4(c, 1, 1);
  vec3 dir = normalize(f.xyz / f.w - uEye);
  if (dir.y > -.004) return vec3(0, 0, -1);
  float t = -uEye.y / dir.y;
  return vec3((uEye + dir * t).xz, t);
}
