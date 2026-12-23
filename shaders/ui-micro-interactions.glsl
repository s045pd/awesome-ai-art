// A field of toggles. Every dot springs to the size the light asks for, and
// ripples pass through it: one on a timer, one from your pointer.
float box(vec2 p, float b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float ripple(float d, float age) { float x = d - age * 420.; return exp(-x * x / 1800.) * exp(-age * 1.1); }
vec3 style(vec2 p) {
  const float C = 12.;
  vec2 cell = floor(p / C), m = (cell + .5) * C, f = p - m;
  Surf s = surf(m);
  vec2 c = uRes / uUnit * .5;
  float r = ripple(length(m - c), mod(uTime, 3.2));
  float near = uPointer.z * smoothstep(110., 0., length(m - uPointer.xy));
  float on = step(.5, s.mask);
  float size = mix(1.3 + 2.4 * softShadow(m, 2.), mix(5.7, 2.2, tone(s)), on);
  size = clamp(size + r * 2.4 + near * 3.2, .8, 5.7);
  float d = box(f, size, mix(size, 2.2, on));
  vec3 bg = vec3(.80, .97, .28), ink = vec3(.07, .10, .06);
  vec3 col = mix(bg, mix(ink, vec3(.36, .20, .95), clamp(near + r * .9, 0., 1.)), 1. - smoothstep(-.6, .6, d));
  return col;
}
