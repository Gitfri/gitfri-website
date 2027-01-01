(()=>{var I=`float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p), hash(p + 19.19)); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return v; }
vec3 pal(float t){ t = clamp(t, 0., 1.) * 3.; return t < 1. ? mix(c0, c1, t) : t < 2. ? mix(c1, c2, t - 1.) : mix(c2, c3, t - 2.); }`,T=["res","time","pointer","scale","grain","bend","clear","c0","c1","c2","c3"],A=`uniform float material, light;
vec3 lamp(){ float a = light * 6.2832; return normalize(vec3(cos(a) * .8, -sin(a) * .8, .75)); }
vec3 studio(vec3 d){
  float up = -d.y * .5 + .5;
  vec3 col = mix(c1 * .12, mix(c1, c2, up), smoothstep(.15, .85, up));
  float key = max(dot(d, lamp()), 0.);
  col += c3 * (smoothstep(.76, .9, key) * .75 + pow(key, 6.) * .35);
  col += c2 * smoothstep(.1, .02, abs(d.y + .12 + .1 * d.x)) * .55;
  col += c2 * smoothstep(.5, .0, abs(d.x * .8 - d.y * .5 + .6)) * .18;
  return col;
}
vec3 surface(vec3 n, vec3 pos, float t){
  vec3 v = vec3(0., 0., -1.);
  float face = clamp(-dot(n, v), 0., 1.), rim = pow(1. - face, 3.);
  float dif = max(dot(n, lamp()), 0.);
  if (material < .5) return studio(reflect(v, n)) * mix(.9, 1.25, rim);
  if (material < 1.5) { // glass: what's behind, bent, a little apart for red and blue
    vec3 b = vec3(studio(refract(v, n, .7)).r, studio(refract(v, n, .67)).g, studio(refract(v, n, .64)).b);
    return mix(b * mix(vec3(1.), c2, .35), studio(reflect(v, n)), .12 + .88 * rim) + c3 * pow(max(dot(reflect(v, n), lamp()), 0.), 60.);
  }
  if (material < 2.5) { // clay
    float soft = dif * .75 + .25 * (n.z * .5 + .5);
    return mix(c1 * .35, mix(c1, c2, soft * .6), soft) + c3 * (.1 * pow(max(dot(reflect(v, n), lamp()), 0.), 12.) + .12 * rim);
  }
  // pearl: the colour turns with the angle
  float f = face * 2.2 + n.x * .5 + n.y * .35 + t * .05;
  vec3 hue = mix(mix(c1, c2, .5 + .5 * sin(f * 3.1)), c3, .5 + .5 * sin(f * 4.3 + 1.7));
  return hue * (.55 + .5 * dif) + c3 * (.5 * pow(max(dot(reflect(v, n), lamp()), 0.), 24.) + .3 * rim);
}`,N=`mat3 turned(vec2 a){ float cx = cos(a.x), sx = sin(a.x), cy = cos(a.y), sy = sin(a.y);
  return mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); }`,M={mesh:`vec4 shade(vec2 uv, vec2 p, float t){
  float m = min(res.x, res.y);
  vec2 q = p * scale * .6 + .15 * vec2(fbm(p * 2. + t * .1), fbm(p * 2. - t * .1));
  vec3 acc = vec3(0.); float wsum = 0.;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 c = .45 * vec2(sin(t * (.3 + fi * .07) + fi * 1.7), cos(t * (.25 + fi * .05) + fi * 2.3)) * res / m;
    float w = 1. / pow(length(q - c * scale * .6) + .15, 2.6);
    acc += (i == 0 ? c0 : i == 1 ? c1 : i == 2 ? c2 : c3) * w; wsum += w;
  }
  return vec4(acc / wsum, 1.);
}`,warp:`vec4 shade(vec2 uv, vec2 p, float t){
  vec2 s = p * scale;
  vec2 q = vec2(fbm(s + t * .07), fbm(s + vec2(5.2, 1.3) - t * .05));
  vec2 r = vec2(fbm(s + 3.5 * q + vec2(1.7, 9.2) + t * .1), fbm(s + 3.5 * q + vec2(8.3, 2.8)));
  return vec4(pal(smoothstep(.15, .85, fbm(s + 4. * r))), 1.);
}`,noise:`vec4 shade(vec2 uv, vec2 p, float t){
  return vec4(pal(smoothstep(.2, .8, fbm(p * scale * 1.5 + vec2(t * .08, -t * .05)))), 1.);
}`,waves:`vec4 shade(vec2 uv, vec2 p, float t){
  float f = scale * 4.;
  return vec4(pal(.5 + .5 * sin(p.y * f + sin(p.x * f * .6 + t) * 1.6 + t * .7)), 1.);
}`,swirl:`vec4 shade(vec2 uv, vec2 p, float t){
  float r = length(p), a = atan(p.y, p.x);
  float v = sin(a * 3. + r * scale * 6. - t * 1.2 + fbm(p * 3.) * 2.);
  return vec4(pal(.5 + .5 * v * smoothstep(1.2, 0., r * .8)), 1.);
}`,rays:`vec4 shade(vec2 uv, vec2 p, float t){
  vec2 d = p - vec2(.15 * sin(t * .2), -.65 * res.y / min(res.x, res.y));
  float a = atan(d.x, d.y);
  float rays = noise(vec2(a * 6. * scale, t * .4)) * .6 + noise(vec2(a * 17. * scale, -t * .3)) * .4;
  float v = clamp(rays * smoothstep(1.8, 0., length(d)) * 1.6, 0., 1.);
  return vec4(mix(c1, mix(c2, c3, smoothstep(.7, 1., v)), smoothstep(.35, .8, v)), smoothstep(.05, .5, v));
}`,dots:`vec4 shade(vec2 uv, vec2 p, float t){
  float m = min(res.x, res.y), cell = m / (10. + scale * 10.);
  vec2 g = (p * m + .5 * res) / cell, id = floor(g), f = fract(g) - .5;
  float n = noise(id * .25 + t * .35), r = .08 + .38 * n;
  return vec4(pal(.33 + n * .67), smoothstep(r + 1.5 / cell, r, length(f)));
}`,metaballs:`vec4 shade(vec2 uv, vec2 p, float t){
  float field = 0., m = min(res.x, res.y);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(sin(t * (.4 + fi * .11) + fi * 2.1), cos(t * (.35 + fi * .09) + fi * 1.3)) * vec2(.55, .4) * res / m;
    float r = (.11 + .05 * sin(fi * 3.7)) / scale * 3.2;
    field += r * r / max(dot(p - c, p - c), 1e-4);
  }
  return vec4(pal(.33 + .67 * clamp((field - 1.) * .4, 0., 1.)), smoothstep(.9, 1.1, field));
}`,cells:`vec4 shade(vec2 uv, vec2 p, float t){
  vec2 g = p * scale * 3., id = floor(g), f = fract(g), best = vec2(0.);
  float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    float d = length(o + .5 + .4 * sin(t * .6 + 6.28 * hash2(id + o)) - f);
    if (d < d1) { d2 = d1; d1 = d; best = id + o; } else if (d < d2) d2 = d;
  }
  return vec4(pal(.25 + .75 * hash(best)), smoothstep(.0, .06, d2 - d1));
}`,glow:`vec4 shade(vec2 uv, vec2 p, float t){
  vec2 px = uv * res;
  float d = min(min(px.x, res.x - px.x), min(px.y, res.y - px.y));
  float w = min(res.x, res.y) * (.02 + .08 * scale / 4.);
  float ft = fract(atan(uv.y - .5, uv.x - .5) / 6.2832 + .5 + t * .15);
  vec3 rim = pal(.34 + .66 * (ft < .5 ? ft * 2. : 2. - ft * 2.));
  return vec4(rim, clamp(exp(-d / w) * (.85 + .15 * sin(t * 2.)) * 1.5, 0., 1.));
}`,liquid:`uniform float shine;
float pool(vec2 q, float t){
  q += .55 * vec2(noise(q * .9 + vec2(t * .16, 3.)), noise(q * .9 + vec2(7., -t * .13)));
  return noise(q * 1.1 + t * .06) + .35 * noise(q * 2.3 - t * .09);
}
vec4 shade(vec2 uv, vec2 p, float t){
  vec2 q = p * scale * .62;
  float e = .04, h = pool(q, t);
  vec2 g = vec2(pool(q + vec2(e, 0.), t) - h, pool(q + vec2(0., e), t) - h) / e;
  vec3 n = normalize(vec3(-g * 1.5, 1.));
  float band = n.y * 1.7 + n.x * .8 + h * 1.1;
  float w = .5 + .5 * sin(band * (3. + shine * 4.));
  float hard = mix(.42, .12, shine);
  vec3 col = mix(c0, c1, smoothstep(.5 - hard, .5 + hard, w));
  col = mix(col, c2, smoothstep(.62, .62 + hard * .8, w) * .85);
  float fres = pow(1. - n.z, 1.5);
  col = mix(col, c0 * .6, fres * .55);
  return vec4(col + c3 * pow(max(dot(n, normalize(vec3(-.45, -.6, .75))), 0.), mix(14., 70., shine)) * .9, 1.);
}`,silk:`float fold(vec2 q, float t){
  q += .35 * vec2(sin(q.y * 1.3 + t * .3), cos(q.x * 1.1 - t * .22));
  return sin(q.x * 1.6 + q.y * 1.1 + 1.6 * sin(q.y * .9 + t * .25) + noise(q * .8) * 2.) * .5 + .22 * sin(q.x * 3.1 - q.y * 2.3 + t * .4);
}
vec4 shade(vec2 uv, vec2 p, float t){
  vec2 q = p * scale * 1.3;
  float e = .03, h = fold(q, t);
  vec3 n = normalize(vec3((h - fold(q + vec2(e, 0.), t)) / e, (h - fold(q + vec2(0., e), t)) / e, 1.4));
  float dif = max(dot(n, normalize(vec3(-.5, -.6, .7))), 0.);
  vec3 col = mix(c0, c1, smoothstep(.05, .75, dif));
  col = mix(col, c2, smoothstep(.55, .95, dif) * .8);
  return vec4(col + c3 * pow(dif, 18.) * .45, 1.);
}`,smoke:`vec4 shade(vec2 uv, vec2 p, float t){
  vec2 q = p * scale * .9 + vec2(0., t * .16);
  vec2 k = vec2(fbm(q + t * .05), fbm(q + vec2(4.1, 8.7) - t * .06));
  float d = fbm(q + 2.6 * k + vec2(0., t * .1));
  float a = smoothstep(.3, .62, d + (k.x - .5) * .5);
  return vec4(mix(c1, mix(c2, c3, smoothstep(.55, .95, d)), smoothstep(.35, .75, k.y + .1)), a);
}`,aurora:`vec4 shade(vec2 uv, vec2 p, float t){
  vec3 col = vec3(0.); float a = 0.;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float x = p.x * scale * .7 + fi * 3.7;
    float base = .12 + fi * .07 + .2 * (noise(vec2(x * .8 + t * .08, fi * 9. + t * .05)) - .5) + .06 * sin(x * 2. + t * .3);
    float y = base - p.y;
    float tall = .25 + .4 * noise(vec2(x * 1.3 - t * .1, fi + 4.));
    float fine = .55 + .45 * noise(vec2(x * 14. + fi * 5., t * .5));
    float v = smoothstep(-.03, .02, y) * exp(-max(y, 0.) / tall * 2.2) * fine;
    col += mix(c1, mix(c2, c3, fi / 3.), clamp(y / tall, 0., 1.)) * v; a += v;
  }
  return vec4(col / max(a, 1e-3), clamp(a * .85, 0., 1.));
}`,caustics:`float web(vec2 g, float t){
  vec2 id = floor(g), f = fract(g); float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    float d = length(o + .5 + .42 * sin(t + 6.28 * hash2(id + o)) - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return pow(1. - smoothstep(0., .55, d2 - d1), 3.);
}
vec4 shade(vec2 uv, vec2 p, float t){
  vec2 q = p * scale * 1.6;
  q += .25 * vec2(sin(q.y * 1.7 + t * .5), cos(q.x * 1.5 - t * .4));
  float v = web(q, t * .7) * .75 + web(q * 1.6 + 4., t * .9) * .45;
  vec3 deep = mix(c0, c1, .35 + .65 * noise(q * .4 + t * .1));
  return vec4(mix(deep, c2, clamp(v, 0., 1.)) + c3 * smoothstep(.75, 1.2, v) * .6, 1.);
}`,dither:`uniform float pixel;
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }
vec4 shade(vec2 uv, vec2 p, float t){
  float m = min(res.x, res.y), px = max(1., floor(m * (.003 + .017 * pixel)));
  vec2 id = floor((p * m + .5 * res) / px);
  vec2 q = (id * px - .5 * res) / m * scale;
  float v = fbm(q * 1.2 + 1.6 * vec2(fbm(q + t * .09), fbm(q + 5.2 - t * .07)));
  v = smoothstep(.22, .85, v) * 3. + bayer8(id) - .5;
  float step3 = clamp(floor(v + .5), 0., 3.);
  return vec4(step3 < .5 ? c0 : step3 < 1.5 ? c1 : step3 < 2.5 ? c2 : c3, step(.5, step3));
}`,ascii:`float bit(float n, vec2 c){ return mod(floor(n / exp2(c.x + c.y * 4.)), 2.); }
vec4 shade(vec2 uv, vec2 p, float t){
  float m = min(res.x, res.y), h = m / (8. + scale * 6.);
  vec2 cell = vec2(h * .66, h), g = (p * m + .5 * res) / cell, id = floor(g), f = fract(g);
  vec2 q = ((id + .5) * cell - .5 * res) / m * scale;
  float v = smoothstep(.22, .82, fbm(q * 1.1 + 1.4 * vec2(fbm(q + t * .1), fbm(q + 5.2 - t * .08))));
  float k = floor(v * 7.99);
  // Seven letters of 4 by 5 dots, thin to heavy: . : - = + * #
  float n = k < 1. ? 0. : k < 2. ? 417792. : k < 3. ? 24672. : k < 4. ? 3840. : k < 5. ? 61680. : k < 6. ? 28512. : k < 7. ? 618345. : 719610.;
  vec2 dot4 = floor((f - vec2(.1, .12)) / vec2(.8, .76) * vec2(4., 5.));
  float on = step(0., dot4.x) * step(dot4.x, 3.) * step(0., dot4.y) * step(dot4.y, 4.);
  return vec4(pal(.34 + .66 * v), bit(n, clamp(dot4, 0., 4.)) * on);
}`,object:`${A}
uniform float shape, turn, tilt;
${N}
float box(vec3 q, vec3 b, float r){ vec3 d = abs(q) - b; return length(max(d, 0.)) + min(max(d.x, max(d.y, d.z)), 0.) - r; }
float solid(vec3 q, float t){
  if (shape < .5) return length(q) - .37;
  if (shape < 1.5) return length(vec2(length(q.xy) - .27, q.z)) - .12;
  if (shape < 2.5) return box(q, vec3(.2), .06);
  if (shape < 3.5) { // knot
    float r = length(q.xy), a = atan(q.y, q.x);
    vec2 s = vec2(r - .26, q.z); float b = a * 1.5, c = cos(b), n = sin(b);
    s = mat2(c, n, -n, c) * s; s.x = abs(s.x) - .095;
    return (length(s) - .062) * .72;
  }
  if (shape < 4.5) { // drop
    float d = length(q) - .32;
    return (d + .045 * sin(q.x * 9. + t) * sin(q.y * 8. - t * .8) * sin(q.z * 9. + t * .6)) * .75;
  }
  if (shape < 5.5) return length(q - vec3(0., clamp(q.y, -.2, .2), 0.)) - .17;
  vec3 a = abs(q); return max((a.x + a.y + a.z - .45) * .57735, length(q) - .4) - .02; // gem
}
vec4 shade(vec2 uv, vec2 p, float t){
  mat3 r = turned(vec2((tilt - .5) * 3.1416 - pointer.y * pointer.z * 1.4, (turn - .5) * 6.2832 + t * .6 + pointer.x * pointer.z * 1.8));
  vec2 s = p / (.45 + scale * .24);
  vec3 ro = vec3(s * .72, 1.6), rd = normalize(vec3(s * .18, -1.));
  float d = 0., near = 9.; vec3 pos = ro; float hit = 0.;
  for (int i = 0; i < 72; i++) {
    pos = ro + rd * d;
    float h = solid(pos * r, t);
    near = min(near, h);
    if (h < .0008) { hit = 1.; break; }
    d += h * .9;
    if (d > 3.) break;
  }
  float px = 1.5 / (min(res.x, res.y) * (.45 + scale * .24)) * .8;
  if (hit < .5) {
    if (near > px) return vec4(c1, 0.);
    hit = 1. - near / px; // a soft edge
    pos = ro + rd * 1.6;
  }
  vec2 e = vec2(.0012, 0.);
  vec3 n = normalize(vec3(solid((pos + e.xyy) * r, t) - solid((pos - e.xyy) * r, t), solid((pos + e.yxy) * r, t) - solid((pos - e.yxy) * r, t), solid((pos + e.yyx) * r, t) - solid((pos - e.yyx) * r, t)));
  return vec4(surface(n, pos, t), hit);
}`,relief:`${A}
uniform sampler2D map;
uniform float puff, mapw, maph;
vec2 tex(vec2 q){ vec4 m = texture2D(map, (floor(q) + .5) / vec2(mapw, maph)); return vec2((m.r * 255. * 256. + m.g * 255.) / 65535., m.b); }
vec2 at(vec2 u){ vec2 q = u * vec2(mapw, maph) - .5, i = floor(q), f = q - i;
  return mix(mix(tex(i), tex(i + vec2(1, 0)), f.x), mix(tex(i + vec2(0, 1)), tex(i + vec2(1, 1)), f.x), f.y); }
vec4 shade(vec2 uv, vec2 p, float t){
  vec2 lean = vec2(sin(t * .8), cos(t * .63) * .6) * .5 * min(1., speed * 4.) + pointer.xy * pointer.z * 2.;
  float tall = .06 + .3 * puff; vec2 u = uv, q = p;
  for (int i = 0; i < 4; i++) { u = uv - lean * at(u).x * tall * .22 * min(res.x, res.y) / res; }
  vec2 e = 1.5 / vec2(mapw, maph), s = at(u);
  if (s.y < .02) return vec4(c1, 0.);
  vec2 g = vec2(at(u + vec2(e.x, 0.)).x - at(u - vec2(e.x, 0.)).x, at(u + vec2(0., e.y)).x - at(u - vec2(0., e.y)).x) / (2. * e * res / min(res.x, res.y));
  vec3 n = normalize(vec3(-g * tall * 2.2 + lean * .35, 1.));
  return vec4(surface(n, vec3(p, s.x), t), smoothstep(.25, .75, s.y));
}`};function w(e,t=[]){return`precision highp float;
uniform vec2 res;
uniform vec3 pointer, c0, c1, c2, c3;
uniform float time, scale, grain, bend, clear, speed;
${t.length?`uniform float ${t.join(", ")};
`:""}${I}
${e}
void main(){
  vec2 frag = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  float m = min(res.x, res.y);
  vec2 p = (frag - .5 * res) / m, d = pointer.xy - p;
  p += d * bend * pointer.z * .5 * exp(-dot(d, d) * 7.);
  vec4 col = shade(p * m / res + .5, p, time);
  col.a = clamp(col.a, 0., 1.);
  if (clear < .5) col = vec4(mix(c0, col.rgb, col.a), 1.);
  col.rgb += (hash(frag + fract(time) * 91.) - .5) * grain * .3;
  gl_FragColor = vec4(clamp(col.rgb, 0., 1.) * col.a, col.a);
}`}var L=[{value:"chrome",label:"Chrome"},{value:"glass",label:"Glass"},{value:"clay",label:"Clay"},{value:"pearl",label:"Pearl"}],U=[{value:"sphere",label:"Sphere"},{value:"ring",label:"Ring"},{value:"cube",label:"Cube"},{value:"knot",label:"Knot"},{value:"drop",label:"Drop"},{value:"capsule",label:"Capsule"},{value:"gem",label:"Gem"}],z=e=>e,y=z([{kind:"mesh",label:"Mesh gradient"},{kind:"warp",label:"Warp"},{kind:"noise",label:"Noise"},{kind:"waves",label:"Waves"},{kind:"swirl",label:"Swirl"},{kind:"rays",label:"God rays",ground:!0},{kind:"dots",label:"Dot grid",ground:!0},{kind:"metaballs",label:"Metaballs",ground:!0},{kind:"cells",label:"Cells",ground:!0},{kind:"glow",label:"Glowing border",ground:!0},{kind:"liquid",label:"Liquid metal",options:[{key:"shine",label:"Shine",value:60}]},{kind:"silk",label:"Silk"},{kind:"smoke",label:"Smoke",ground:!0},{kind:"aurora",label:"Aurora",ground:!0},{kind:"caustics",label:"Water light"},{kind:"dither",label:"Moving dither",ground:!0,options:[{key:"pixel",label:"Pixels",value:20}]},{kind:"ascii",label:"ASCII",ground:!0},{kind:"object",label:"3D shape",ground:!0,options:[{key:"shape",label:"Shape",value:"knot",choices:U},{key:"material",label:"Material",value:"chrome",choices:L},{key:"light",label:"Light",value:35},{key:"turn",label:"Turn",value:50},{key:"tilt",label:"Tilt",value:60}]},{kind:"relief",label:"Puffed up",ground:!0,options:[{key:"material",label:"Material",value:"chrome",choices:L},{key:"puff",label:"Puff",value:50},{key:"light",label:"Light",value:35}]}]);var H=["#0d1b3e","#3b5bff","#ff6fae","#ffd27a"];var G=e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e),g=(e,t)=>typeof e=="number"&&Number.isFinite(e)?Math.round(Math.min(100,Math.max(0,e))):t;function O(e,t){if(!e||typeof e!="object"||t)return null;let r=e,a=y.find(l=>l.kind===r.kind),c=r.kind==="custom"&&typeof r.code=="string"&&!X(r.code);if(!a&&!c)return null;let n=Array.isArray(r.colors)?r.colors:[],o=H.map((l,d)=>G(n[d])?String(n[d]).toLowerCase():l),s={kind:a?.kind??"custom",colors:o,speed:g(r.speed,30),scale:g(r.scale,50),grain:g(r.grain,0)};if(r.paused&&(s.paused=!0),(r.react==="pointer"||r.react==="scroll")&&(s.react=r.react),r.clear&&(c||a.ground)&&(s.clear=!0),c){s.code=r.code,s.name=typeof r.name=="string"&&r.name.trim()?r.name.trim().slice(0,40):"Custom shader";let l=W(r.params);l.length&&(s.params=l)}let i=r.values&&typeof r.values=="object"?r.values:{},f={};for(let l of P(s)){let d=i[l.key];(l.choices?l.choices.some(u=>u.value===d):typeof d=="number"&&Number.isFinite(d))&&(f[l.key]=l.choices?d:g(d,0))}return Object.keys(f).length&&(s.values=f),s}var P=e=>e.kind==="custom"?e.params??[]:y.find(t=>t.kind===e.kind)?.options??[],j=(e,t)=>e.values?.[t.key]??t.value;var B=new Set([...T,"speed","uv","p","t","shade","main","hash","hash2","noise","fbm","pal"]);function W(e){let t=[];for(let r of Array.isArray(e)?e:[]){let a=String(r?.key??"");!/^[a-z][a-zA-Z0-9]{0,19}$/.test(a)||B.has(a)||t.some(c=>c.key===a)||t.length>=6||t.push({key:a,label:String(r.label??a).trim().slice(0,24)||a,value:g(r.value,50)})}return t}var _=6e3,$=1e3;function X(e){if(e.length>_)return`code is ${e.length} characters; ${_} at most`;if(/[#\\`$@"']|<\//.test(e))return"code can't have #, quotes, backticks, $, @ or backslashes: plain GLSL ES 1.0, no preprocessor lines";let t=e.replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g," ");if(!/\bvec4\s+shade\s*\(\s*vec2\s+\w+\s*,\s*vec2\s+\w+\s*,\s*float\s+\w+\s*\)\s*\{/.test(t))return"code needs a function vec4 shade(vec2 uv, vec2 p, float t) that returns the colour and how much it covers";if(/\b(while|do)\b/.test(t))return"no while or do loops: use for with fixed numbers";if(/\bgl_\w+|\bvoid\s+main\b|\b(uniform|varying|attribute|sampler2D|precision)\b/.test(t))return"no main, gl_ names, uniforms or textures: gitfri adds those. Sliders go in params";let r=0,a=[],c=1,n=1,o=/\bfor\s*\(\s*(?:int|float)\s+(\w+)\s*=\s*(-?[\d.]+)\s*;\s*\1\s*(<=?)\s*(-?[\d.]+)\s*;\s*(?:\1\s*\+\+|\+\+\s*\1|\1\s*\+=\s*([\d.]+))\s*\)/y;for(let s=0;s<t.length;s++)if(t[s]==="{"?(a.push(c),c=n):t[s]==="}"?n=c=a.pop()??1:t[s]===";"&&(n=c),t.startsWith("for",s)&&!/\w/.test(t[s-1]??" ")&&!/\w/.test(t[s+3]??" ")){o.lastIndex=s;let i=o.exec(t);if(!i)return"every for loop needs fixed numbers, like for (int i = 0; i < 8; i++)";let f=i[5]?Number(i[5]):1,l=Math.ceil((Number(i[4])-Number(i[2])+(i[3]==="<="?f:0))/f);if(!(f>0)||!Number.isFinite(l))return"every for loop needs fixed numbers, like for (int i = 0; i < 8; i++)";if(n*=Math.max(1,l),r+=n,r>$)return`the loops run ${r}+ times for every pixel; ${$} at most, or phones can't keep up`;s=o.lastIndex-1}return null}var K=e=>e.kind==="custom"?w(e.code,e.params?.map(t=>t.key)):w(M[e.kind]);function C(e,t){let r=K(e),a=V(e),c={scale:a.scale,grain:a.grain,bend:e.react==="pointer"&&e.kind!=="object"&&e.kind!=="relief"?1:0,clear:e.clear?1:0,speed:e.paused?0:a.speed};a.colors.forEach((n,o)=>c[`c${o}`]=n.map(s=>Math.round(s*1e3)/1e3));for(let n of P(e)){let o=j(e,n);c[n.key]=n.choices?Math.max(0,n.choices.findIndex(s=>s.value===o)):Number(o)/100}return t&&Object.assign(c,{mapw:t.w,maph:t.h}),{code:r,values:c,speed:e.paused?0:a.speed,...e.react&&!e.paused?{react:e.react}:{},...t?{src:t.src}:{}}}function V(e){return{speed:Math.round(e.speed*30)/1e3,scale:.5+e.scale/100*3.5,grain:e.grain/100,colors:e.colors.map(Y)}}function Y(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var b=null,D=0;function Z(){if(b&&!b.gl.isContextLost())return b;if(b=null,D>4)return null;D++;let e=document.createElement("canvas"),t=e.getContext("webgl",{preserveDrawingBuffer:!0,antialias:!1});return t?(t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),b={gl:t,canvas:e,programs:new Map,maps:new Map},b):null}function J({gl:e},t){let r=e.createProgram();if(!r)return"no program";let a=[[e.VERTEX_SHADER,"attribute vec2 at; void main(){ gl_Position = vec4(at, 0., 1.); }"],[e.FRAGMENT_SHADER,t]];for(let[c,n]of a){let o=e.createShader(c);if(!o)return"no shader";if(e.shaderSource(o,n),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))return e.getShaderInfoLog(o)||"The shader doesn't compile";e.attachShader(r,o)}return e.bindAttribLocation(r,0,"at"),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS)?{prog:r,loc:{}}:e.getProgramInfoLog(r)||"The shader doesn't link"}function Q(e,t){let r=e.programs.get(t);if(r===void 0){if(e.programs.size>40){for(let a of e.programs.values())typeof a!="string"&&e.gl.deleteProgram(a.prog);e.programs.clear()}r=J(e,t),e.programs.set(t,r)}return r}function ee(e,t,r){if(e.maps.has(t))return e.maps.get(t)??(k.has(t)?void 0:null);let{gl:a}=e;e.maps.set(t,null),k.add(t);let c=new Image;c.crossOrigin="anonymous",c.onload=()=>{k.delete(t);let n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,c);for(let o of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(a.TEXTURE_2D,o,a.CLAMP_TO_EDGE);for(let o of[a.TEXTURE_MIN_FILTER,a.TEXTURE_MAG_FILTER])a.texParameteri(a.TEXTURE_2D,o,a.NEAREST);e.maps.set(t,n),r()},c.onerror=()=>k.delete(t),c.src=t}var k=new Set;function te(e,t,r,a,c=()=>{}){let n=Z(),o=n&&Q(n,t.code);if(!n||!o||typeof o=="string")return!1;let s=t.src?ee(n,t.src,c):null;if(t.src&&!s)return!1;let{gl:i,canvas:f}=n,l=e.width,d=e.height;(f.width!==l||f.height!==d)&&(f.width=l,f.height=d),i.viewport(0,0,l,d),i.useProgram(o.prog),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);let u=p=>o.loc[p]===void 0?o.loc[p]=i.getUniformLocation(o.prog,p):o.loc[p];i.uniform2f(u("res"),l,d),i.uniform1f(u("time"),r),i.uniform3f(u("pointer"),a?.x??0,a?.y??0,a?.on??0);for(let[p,v]of Object.entries(t.values))typeof v=="number"?i.uniform1f(u(p),v):i.uniform3f(u(p),v[0],v[1],v[2]);s&&i.bindTexture(i.TEXTURE_2D,s),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_STRIP,0,4);let h=e.getContext("2d");return h?(h.clearRect(0,0,l,d),h.drawImage(f,0,0),!0):!1}var x=new Set,m={x:-1,y:-1,inside:!1},S=null,E=!1;function re(){S=new IntersectionObserver(e=>{for(let t of e)for(let r of x)r.canvas===t.target&&(r.seen=t.isIntersecting);q()}),addEventListener("pointermove",e=>Object.assign(m,{x:e.clientX,y:e.clientY,inside:!0}),{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>m.inside=!1),document.addEventListener("visibilitychange",q),addEventListener("resize",q)}function q(){if(E||!x.size)return;E=!0;let e=0,t=matchMedia("(prefers-reduced-motion: reduce)"),r=a=>{let c=[...x].filter(n=>n.seen);if(document.hidden||!c.length){E=!1;return}if(requestAnimationFrame(r),!(a-e<24)){e=a;for(let n of c){let o=n.canvas.getBoundingClientRect();if(o.width<1||o.height<1)continue;let s=Math.min(devicePixelRatio||1,2,1100/Math.max(o.width,o.height)),i=Math.max(1,Math.round(o.width*s)),f=Math.max(1,Math.round(o.height*s)),{react:l,speed:d}=n.spec,u=t.matches||d===0&&!l,h=Math.min(1,Math.max(0,(innerHeight-o.top)/(innerHeight+o.height))),p=u?`${i}x${f}`:l==="scroll"?`${i}x${f}@${h.toFixed(4)}`:"";if(p&&n.drawn===p)continue;l==="pointer"&&!u&&ae(n.pointer,o),(n.canvas.width!==i||n.canvas.height!==f)&&(n.canvas.width=i,n.canvas.height=f);let v=u?4:l==="scroll"?4+h*12:4+a/1e3*d;if(!te(n.canvas,n.spec,v,n.pointer))continue;n.drawn=p,n.spec.still&&n.canvas.parentElement&&(n.canvas.parentElement.style.background="none");let R=n.canvas.previousElementSibling;R instanceof HTMLImageElement&&(R.style.visibility="hidden")}}};requestAnimationFrame(r)}function ae(e,t){let r=Math.min(t.width,t.height),a=(m.x-t.left-t.width/2)/r,c=(m.y-t.top-t.height/2)/r,n=m.inside&&m.x>t.left&&m.x<t.right&&m.y>t.top&&m.y<t.bottom;n&&(e.x+=(a-e.x)*.14,e.y+=(c-e.y)*.14),e.on+=((n?1:0)-e.on)*.08}function F(e,t){S||re();let r={canvas:e,spec:t,seen:!1,drawn:"",pointer:{x:0,y:0,on:0}};return x.add(r),S?.observe(e),()=>{x.delete(r),S?.unobserve(e)}}var ne={mesh:["#ff5a36","#ff9fce","#2b4bff","#ffd84a"],warp:["#0b1a6b","#2b4bff","#ff9fce","#fff3df"],noise:["#0a3d2b","#1fbf7a","#ffd84a","#fff3df"],waves:["#ff5a36","#ffd84a","#ff9fce","#2b4bff"],swirl:["#2b0a4d","#ff5a36","#ffd84a","#ff9fce"],rays:["#1a0c05","#7a2206","#ff8a3d","#ffe9b8"],dots:["#101010","#2b4bff","#7be3a8","#ffd84a"],metaballs:["#2b4bff","#ff5a36","#ff9fce","#ffd84a"],cells:["#101010","#ff5a36","#ff9fce","#ffd84a"],glow:["#101010","#ff5a36","#ff9fce","#2b4bff"],liquid:["#1b1010","#c23a18","#ffb38a","#ffffff"],silk:["#4d0b2e","#d4246f","#ff9fce","#ffffff"],smoke:["#150a24","#5a2bff","#ff9fce","#fff3df"],aurora:["#04121f","#1fbf7a","#8fd0ff","#ff9fce"],caustics:["#023d5c","#0a86b8","#8fe3ff","#ffffff"],dither:["#2b4bff","#ff9fce","#ffd84a","#fff3df"],ascii:["#071a10","#1fbf7a","#7be3a8","#ffffff"],object:["#ffd84a","#0b1a6b","#2b4bff","#ffffff"],relief:["#ff9fce","#8c1c3a","#ff5a36","#ffffff"]};window.__sh={play:(e,t)=>F(e,C(O(t))),kinds:y.filter(e=>!["relief","object"].includes(e.kind)).map(e=>({kind:e.kind,label:e.label,colors:ne[e.kind]}))};})();
