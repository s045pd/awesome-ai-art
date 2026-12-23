// Copperplate footer: cream lines on cobalt. Line width carries the tone,
// lines bend with the surface normal, and the hand wobble redraws at 8 fps.
float hatch(float v, float w) { return 1. - smoothstep(w - .16, w + .16, abs(fract(v) - .5) * 2.); }
vec3 style(vec2 p) {
  float k = floor(uTime * 8.);
  vec2 sz = uRes / uUnit;
  vec2 q = p + (vec2(noise(p * .05 + k * 3.7), noise(p * .05 - k * 2.3)) - .5) * 2.;
  Surf s = surf(q);
  float t = tone(s);
  float sky = noise(vec2(p.x * .006 + uTime * .05, p.y * .018)) * .7 + noise(vec2(p.x * .02, p.y * .05)) * .3;
  float bgw = p.y / sz.y > .3 ? .05 + .62 * smoothstep(.42, .78, sky) : .22 + .3 * noise(p * vec2(.02, .3));
  float l = hatch(q.y / 5.4, bgw * (1. - softShadow(q, 1.5)));
  float along = (q.y - s.n.y * 34. + s.n.x * s.n.x * 10.) / 4.6;
  float a = hatch(along, .06 + .86 * smoothstep(.12, .95, t));
  float b = hatch((q.x + s.n.x * 26. + q.y * .5) / 5.2, .92 - .75 * smoothstep(.42, .12, t));
  float ink = mix(l, a * mix(b, 1., smoothstep(.2, .45, t)), smoothstep(.4, .6, s.mask));
  float rim = 0.;
  for (int i = 0; i < 8; i++) { float r = float(i) * .7854; rim = max(rim, abs(surf(q + vec2(cos(r), sin(r)) * 1.8).mask - s.mask)); }
  ink = max(ink, smoothstep(.3, .7, rim));
  return mix(vec3(.075, .16, .62), vec3(.98, .945, .85), ink);
}
