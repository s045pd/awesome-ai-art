// Toy diorama: three flat tones per part, a dark ink contour found by
// comparing neighbours, and a tiled floor from a ray/plane intersection.
vec3 part3(float part, float t) {
  vec3 base = part < .25 ? vec3(1., .42, .30) : part < .75 ? vec3(1., .80, .28) : vec3(.99, .95, .88);
  float k = t > .72 ? 1. : t > .36 ? .84 : .62;
  return mix(base * vec3(.62, .55, .85), base, (k - .5) * 2.);
}
vec3 style(vec2 p) {
  vec2 sz = uRes / uUnit;
  vec3 col = mix(vec3(.62, .84, .98), vec3(.42, .69, .95), smoothstep(.45, 1., p.y / sz.y));
  vec3 t = table(p);
  if (t.z > 0.) {
    float r = max(abs(t.x), abs(t.y));
    vec2 g = floor(t.xy / .62);
    vec3 tile = mod(g.x + g.y, 2.) < .5 ? vec3(.80, .93, .62) : vec3(.70, .87, .52);
    col = mix(tile, col, aa(3.7, r));
    col = mix(col, col * vec3(.48, .60, .78), aa(.5, softShadow(p, 1.)) * step(r, 3.7));
  }
  Surf s = surf(p);
  col = mix(col, part3(s.part, tone(s)), s.mask);
  float hi = aa(.965, dot(s.n, normalize(vec3(-.5, .55, .75))));
  col = mix(col, vec3(1), hi * s.mask);
  float e = 0.;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * .7854; Surf o = surf(p + vec2(cos(a), sin(a)) * 2.4);
    e = max(e, abs(o.mask - s.mask));
    e = max(e, min(o.mask, s.mask) * smoothstep(.2, .4, abs(o.part - s.part)));
    e = max(e, min(o.mask, s.mask) * smoothstep(.035, .07, abs(o.depth - s.depth)));
  }
  return mix(col, vec3(.16, .13, .30), smoothstep(.3, .7, e));
}
