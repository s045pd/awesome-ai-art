// Saturday-morning pop: rays, fat outlines, a halftone shadow, and time
// quantised to 12 frames a second so everything moves "on twos".
vec3 style(vec2 p) {
  float tq = floor(uTime * 12.) / 12.;
  vec2 c = uRes / uUnit * vec2(.5, .47), d = p - c;
  float a = atan(d.y, d.x) + tq * .22;
  vec3 col = mix(vec3(1., .80, .05), vec3(1., .60, .05), aa(0., sin(a * 14.)));
  col = mix(col, vec3(1., .93, .55), 1. - aa(170. + 8. * sin(tq * 9.), length(d)));
  vec2 w = vec2(noise(p * .03 + tq * 7.), noise(p * .03 - tq * 5.)) * 2.6 - 1.3;
  vec2 q = p + w;
  float sh = max(softShadow(q, 1.), 0.);
  col = mix(col, vec3(.13, .08, .16), aa(.5, sh));
  float fat = 0.;
  for (int i = 0; i < 12; i++) { float k = float(i) * .5236; fat = max(fat, surf(q + vec2(cos(k), sin(k)) * 7.).mask); }
  col = mix(col, vec3(.13, .08, .16), smoothstep(.3, .7, fat));
  Surf s = surf(q);
  float t = tone(s);
  vec3 body = s.part < .25 ? vec3(.05, .73, .78) : s.part < .75 ? vec3(1., .33, .48) : vec3(1., .98, .92);
  vec2 f = fract(rot(.785) * p / 9.) - .5;
  float dotk = 1. - smoothstep(-.06, .06, length(f) - .75 * smoothstep(.62, .18, t));
  vec3 shaded = mix(body, body * vec3(.42, .38, .62), dotk);
  shaded = mix(shaded, vec3(1), aa(.955, dot(s.n, normalize(vec3(-.5, .6, .7)))));
  float e = 0.;
  for (int i = 0; i < 8; i++) {
    float k = float(i) * .7854; Surf o = surf(q + vec2(cos(k), sin(k)) * 2.6);
    e = max(e, smoothstep(.2, .4, abs(o.part - s.part)) * o.mask);
    e = max(e, smoothstep(.04, .08, abs(o.depth - s.depth)) * o.mask);
  }
  shaded = mix(shaded, vec3(.13, .08, .16), e);
  return mix(col, shaded, smoothstep(.4, .6, s.mask));
}
