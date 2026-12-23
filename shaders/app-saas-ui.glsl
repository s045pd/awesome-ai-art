// Soft clay, the onboarding-screen look: wrapped light, a tinted bounce from
// below, no black anywhere, and one very wide shadow.
vec3 style(vec2 p) {
  vec2 sz = uRes / uUnit;
  vec3 col = mix(vec3(.72, .93, .85), vec3(.84, .97, .92), p.y / sz.y);
  vec2 c = p - sz * vec2(.5, .52);
  col = mix(col, vec3(.90, .99, .95), smoothstep(262., 258., length(c)));
  col *= mix(vec3(1), vec3(.45, .74, .70), softShadow(p, 4.5) * .8 + softShadow(p, 2.5) * .25);
  Surf s = surf(p);
  vec3 base = s.part < .25 ? vec3(1., .985, .96) : s.part < .75 ? vec3(1., .77, .66) : vec3(1., .86, .47);
  float wrap = clamp(dot(s.n, normalize(KEY)) * .55 + .50, 0., 1.);
  vec3 lit = base * mix(vec3(.60, .70, .80), vec3(1.05), smoothstep(0., .95, wrap));
  lit += vec3(.42, .82, .68) * max(-s.n.y, 0.) * .20;
  lit += vec3(1) * pow(max(dot(s.n, normalize(vec3(-.4, .62, .68))), 0.), 26.) * .30;
  lit += base * pow(1. - s.n.z, 3.) * .16;
  return mix(col, lit, s.mask);
}
