// Three-ink risograph. Each ink has its own dot screen angle and is printed a
// few units out of register; overlaps multiply like real translucent ink.
float dots(vec2 p, float angle, float cell, float ink) {
  vec2 q = rot(angle) * p / cell, f = fract(q) - .5;
  float r = sqrt(clamp(ink, 0., 1.)) * .74;
  return 1. - smoothstep(r - .07, r + .07, length(f));
}
vec3 style(vec2 p) {
  vec2 c = uRes / uUnit * .5;
  vec3 col = vec3(.965, .945, .895);
  float grain = .82 + .18 * noise(p * .9) + .1 * (hash(floor(p * 1.3)) - .5);
  float sun = 1. - smoothstep(228., 230., length(p - vec2(c.x, c.y + 30.)));
  col *= mix(vec3(1), vec3(1., .82, .12), sun * grain);

  vec2 pp = p + vec2(4, -3), pb = p - vec2(3, -2);
  Surf a = surf(pp), b = surf(pb);
  float pinkInk = a.mask * smoothstep(1.02, .12, tone(a)) * 1.05;
  float blueInk = b.mask * smoothstep(.58, .06, tone(b)) * 1.1 + (1. - b.mask) * softShadow(pb, 2.) * .75;
  float knock = b.mask * (1. - sun * .55);
  col = mix(col, vec3(.965, .945, .895), knock * .9);
  col *= mix(vec3(1), vec3(1., .28, .56), dots(pp, .26, 8., pinkInk) * grain);
  col *= mix(vec3(1), vec3(.06, .33, .72), dots(pb, 1.31, 8., blueInk) * grain);
  return col;
}
