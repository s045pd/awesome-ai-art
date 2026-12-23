// 1-bit desktop: sample the scene once per fat pixel, then threshold it
// against an 8x8 Bayer matrix, exactly as a 1984 paint program would.
float bayer(ivec2 q) {
  int v = 0;
  for (int i = 0; i < 3; i++) {
    int x = (q.x >> i) & 1, y = (q.y >> i) & 1;
    v |= ((x ^ y) << (2 * (2 - i) + 1)) | (y << (2 * (2 - i)));
  }
  return (float(v) + .5) / 64.;
}
vec3 style(vec2 p) {
  const float PX = 4.;
  vec2 cell = floor(p / PX), q = (cell + .5) * PX;
  Surf s = surf(q);
  float g = .5;                                         // desktop grey = checkerboard
  if (table(q).z > 0.) g = .93;
  g = mix(g, .16, s.shadow);
  float edge = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 d = i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1);
    Surf o = surf(q + d * PX);
    edge = max(edge, step(.5, s.mask) * max(step(o.mask, .5), step(.28, abs(o.part - s.part))));
  }
  if (s.mask > .5) g = pow(tone(s), .85) * 1.04;
  float bit = step(bayer(ivec2(cell) & 7), g) * (1. - edge);
  return mix(vec3(.05, .05, .07), vec3(.98), bit);
}
