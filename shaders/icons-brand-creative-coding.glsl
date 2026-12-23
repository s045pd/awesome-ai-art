// Contour drawing. Blurring the silhouette gives a cheap distance field, its
// iso-lines ripple outwards; inside, stripes follow a slowly turning normal.
vec3 style(vec2 p) {
  vec3 bg = vec3(1., .38, .17), dark = vec3(.17, .05, .10), pale = vec3(1., .90, .80);
  float f = softMask(p, 7.) * .30 + softMask(p, 6.) * .30 + softMask(p, 5.) * .25 + softMask(p, 4.) * .15;
  float v = f * 15. - uTime * .35;
  float w = fwidth(v) + 1e-4;
  float line = smoothstep(.30 + w, .30 - w, abs(fract(v) - .5));
  vec3 col = mix(bg, mix(pale, bg, smoothstep(.45, .0, f) * .85), line);
  Surf s = surf(p);
  vec3 dir = normalize(vec3(cos(uTime * .25), .75, sin(uTime * .25) * .4 + .4));
  float u = dot(s.n, dir) * 8. + s.part * 1.0;
  float wu = clamp(fwidth(u), 1e-4, .5);
  vec3 in_ = mix(dark, pale, smoothstep(.25 - wu, .25 + wu, abs(fract(u) - .5)));
  return mix(col, in_, smoothstep(.4, .6, s.mask));
}
