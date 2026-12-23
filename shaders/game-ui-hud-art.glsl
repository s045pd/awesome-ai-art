// Scanner HUD. The mesh lines are the patch edges of the original 1975 model;
// a sweep, scan lines and a rim glow do the rest.
vec3 style(vec2 p) {
  vec2 sz = uRes / uUnit;
  vec3 ink = vec3(.36, 1., .78), col = vec3(.012, .055, .06);
  vec3 t = table(p);
  if (t.z > 0.) {
    vec2 g = abs(fract(t.xy / .5) - .5) / max(fwidth(t.xy / .5), 1e-4);
    float fade = smoothstep(7., 1., length(t.xy));
    col += ink * (1. - smoothstep(.4, 1.4, .5 / max(fwidth(t.x / .5), 1e-4) - max(g.x, g.y))) * .34 * fade;
    float ring = abs(length(t.xy) - mod(uTime * .9, 6.));
    col += ink * smoothstep(.10, .0, ring) * .35 * fade;
  }
  Surf s = surf(p);
  col = mix(col, vec3(.01, .10, .10) + ink * pow(1. - s.n.z, 2.) * .75, s.mask);
  col += ink * s.wire * s.mask * (.55 + .45 * s.n.z);
  float sweep = fract(uTime * .16) * 1.5 - .25, d = s.height - sweep;
  col += vec3(1., .55, .25) * s.mask * (smoothstep(.02, 0., abs(d)) + .35 * smoothstep(-.22, 0., d) * step(d, 0.));
  col += ink * .16 * softMask(p, 4.) * (1. - s.mask);
  return col * (.86 + .14 * step(.5, fract(p.y / 3.)));
}
