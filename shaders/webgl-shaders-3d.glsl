// Chrome with a thin film: a procedural studio is reflected in the pot, and
// the film thickness shifts red, green and blue by different amounts.
float studio(vec3 r) {
  float v = .10 + .42 * smoothstep(-.4, 1., r.y);
  v += 1.5 * smoothstep(.62, .72, r.y) * smoothstep(.75, .55, abs(r.x + .1));
  v += 1.1 * smoothstep(.09, .03, abs(r.x + .74)) * smoothstep(-.5, .1, r.y);
  v += .7 * smoothstep(.06, .02, abs(r.x - .82));
  v += .35 * smoothstep(.03, .0, abs(r.y + .08 + .03 * sin(r.x * 9.)));
  return v;
}
vec3 film(float t) { return .5 + .5 * cos(6.2831 * (t + vec3(0., .33, .67))); }
vec3 style(vec2 p) {
  vec2 sz = uRes / uUnit; vec2 c = (p - sz * .5) / sz.y;
  Surf s = surf(p);
  vec3 bg = mix(vec3(.012, .012, .02), vec3(.05, .045, .09), smoothstep(.8, 0., length(c)));
  vec3 t = table(p);
  if (t.z > 0.) {
    bg += film(length(t.xy) * .22 - uTime * .05) * .16 * smoothstep(5.5, 1.2, length(t.xy));
    bg *= 1. - .85 * softShadow(p, 3.);
  }
  vec3 r = reflect(vec3(0, 0, -1), s.n);
  float fres = pow(1. - s.n.z, 2.2);
  float thick = s.n.y * .55 + s.n.x * .35 + fres * .8 + noise(p * .008 + uTime * .1) * .5 + uTime * .03;
  vec3 col = vec3(studio(r + .02), studio(r), studio(r - .02));
  col = col * mix(vec3(1.1), film(thick) * 1.7, .6) + film(thick + .15) * fres * 1.1;
  return mix(bg, col / (1. + col * .28), s.mask);
}
