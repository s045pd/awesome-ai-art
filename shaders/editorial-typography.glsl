// The picture is only type: a grid of letters whose size follows the light,
// two colours, no lines and no gradients.
vec3 style(vec2 p) {
  const float W = 13.;
  vec2 g = vec2(W, W * 1.12), cell = floor(p / g), f = (p - (cell + .5) * g) / g;
  Surf s = surf((cell + .5) * g);
  float t = s.mask > .5 ? .30 + .95 * tone(s) : 0.;
  if (s.mask <= .5) t = .12;                                    // quiet full stops in the field
  float i = mod(cell.x + cell.y * 2., 6.);
  vec2 q = f / max(t, .01) * .92 + .5;
  float ink = all(greaterThan(q, vec2(0.02))) && all(lessThan(q, vec2(.98)))
    ? textureLod(uGlyph, vec2((i + q.x) / 6., q.y), t > .6 ? 0. : 1.).r : 0.;
  if (s.mask <= .5) ink = 1. - smoothstep(.05, .09, length(f));
  float sh = s.mask > .5 ? 0. : aa(.5, softShadow(p, 1.));
  vec3 red = mix(vec3(.90, .10, .13), vec3(.70, .04, .09), sh);
  return mix(red, vec3(1., .98, .95), smoothstep(.35, .65, ink) * (s.mask <= .5 ? .55 : 1.));
}
