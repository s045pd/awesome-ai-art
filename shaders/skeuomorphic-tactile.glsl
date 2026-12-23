// Hardware panel: drilled speaker grille behind, brushed aluminium with
// stretched highlights in front, one warm painted part to press.
vec3 style(vec2 p) {
  vec2 sz = uRes / uUnit;
  vec3 col = vec3(.80, .79, .765) * mix(.86, 1.08, p.y / sz.y);
  col += (noise(vec2(p.x * .012, p.y * 1.1)) - .5) * .05;
  vec2 q = p / 17.; q.x += mod(floor(q.y), 2.) * .5;
  vec2 f = fract(q) - .5;
  float hole = 1. - smoothstep(.20, .25, length(f));
  float lip = smoothstep(.36, .25, length(f + vec2(0, .06))) * (1. - hole);
  col = mix(col + lip * .13, vec3(.13, .125, .12) * (1. + .8 * smoothstep(.1, -.25, f.y)), hole);
  col *= 1. - .62 * softShadow(p, 4.) - .25 * softShadow(p, 2.);
  col *= 1. - .30 * softMask(p + vec2(-16, 20), 4.);

  Surf s = surf(p);
  float brush = (noise(vec2(s.n.x * 6., s.height * 260.)) - .5);
  float ax = s.n.x + brush * .10;
  float band = .30 + .55 * exp(-pow((ax + .42) * 3.6, 2.)) + .34 * exp(-pow((ax - .58) * 5.5, 2.)) + .16 * s.n.y;
  band += .5 * smoothstep(.55, .95, s.n.y);
  vec3 metal = vec3(.93, .935, .95) * band + brush * .07;
  float d = max(dot(s.n, normalize(KEY)), 0.);
  vec3 paint = vec3(.96, .33, .10) * (.30 + .85 * d) + pow(max(dot(s.n, normalize(vec3(-.35, .6, .75))), 0.), 60.) * .8;
  metal = mix(metal, paint, smoothstep(.7, .8, s.part));
  metal = mix(metal, vec3(.10) + .45 * pow(d, 6.), smoothstep(.2, .3, s.part) * (1. - smoothstep(.7, .8, s.part)));
  return mix(col, metal, s.mask);
}
