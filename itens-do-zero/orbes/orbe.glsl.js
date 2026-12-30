// Orbe de skill, bola de cristal macica: UMA passada, um material para as 16. A malha e so uma casca; a bola redonda sai da conta (raio x esfera).
// O trecho entre COMUM e FIM e copiado por faz.py para unity/ItemOrbe.shader (troca so os nomes dos tipos): pagina e jogo usam a MESMA conta. Tudo no espaco da camera, raio 1.
window.ORBE_FS=`#version 300 es
precision highp float; in vec3 vP; in vec3 vO; flat in float vI; out vec4 sai; uniform sampler2D uLuz, uAmb; uniform vec3 uZ; uniform float uT; uniform vec4 uA[16], uB[16];
vec3 LUZG(vec2 u, vec2 gx, vec2 gy){ return textureGrad(uLuz, u, gx, gy).rgb; }
vec3 LUZL(vec2 u, float l){ return textureLod(uLuz, u, l).rgb; }
vec3 AMBL(vec2 u, float l){ return textureLod(uAmb, u, l).rgb; }
/*COMUM*/
vec3 sala(vec3 d, vec3 z, float borra){ // ambiente: gira junto com o item (volta) e cede um pouco quando o olhar sobe ou desce
  float lod = log2(max(length(fwidth(d)) * 81.5, 1e-4)) + borra; float k = z.y * .55; d = normalize(vec3(d.x, d.y + k * d.z, d.z - k * d.y)); vec2 q = normalize(vec2(z.x, z.z + 1e-4)); d = vec3(d.x * q.y - d.z * q.x, d.y, d.z * q.y + d.x * q.x);
  vec3 c = AMBL(vec2(atan2_(d.x, d.z) * .1591549 + .5, .5 - asin(clamp(d.y, -1., 1.)) * .3183099), max(lod, 0.)); return c * c * 16.; }
vec3 fig(vec2 p, float i, vec2 gx, vec2 gy){ vec2 q = clamp(p * .5 + .5, .01, .99), c = vec2(mod(i, 4.), floor(i * .25)); vec3 l = LUZG((c + q) * .25, gx * .125, gy * .125); l *= l; float g = dot(l, vec3(.3, .55, .15)); return max(mix(vec3(g, g, g), l, 1.3), 0.) * (.40 + .75 * smoothstep(0., .5, g)); }
vec2 plano(vec3 n, vec3 e, vec3 N, vec3 x, vec3 y, vec3 c){ vec3 s = n - c; s += e * (-dot(s, N) / dot(e, N)); return vec2(dot(s, x), -dot(s, y)) * 1.70; }
vec4 orbe(vec3 vp, vec3 o, vec3 z, float i, float T, vec4 a, vec4 b){
  vec3 d = normalize(vp - o); float h = -dot(o, d); vec3 m = o + d * h; float r = length(m), al = clamp((1. - r) / max(fwidth(r), 1e-6) + .5, 0., 1.);
  vec3 n = normalize(m - d * sqrt(max(1. - r * r, 0.))), eo = normalize(o); float f = 1. - max(-dot(d, n), 0.), F = .055 + .945 * f * f * f * f * f;
  vec3 e = refract(d, n, .69), n2 = normalize(n - e * 2. * dot(n, e)), sd = refract(e, -n2, 1.45), e2 = reflect(e, n2), n3 = normalize(n2 - e2 * 2. * dot(n2, e2)), si = refract(e2, -n3, 1.45); // entra, atravessa e sai; e a volta por dentro
  float peq = smoothstep(.022, .050, length(vec2(dFdx(m.x), dFdy(m.y)))); // 1 = orbe pequena na tela (inventario, longe): figura maior e mais forte, vidro mais quieto
  // figura: duas camadas presas no item (frente e fundo) que mudam de lado quando ele gira; o plano acompanha o giro so em parte, nunca fica de quina
  vec3 N = normalize(eo + .62 * vec3(z.x, z.y * .7, 0.)), x = normalize(cross(vec3(0., 1., 0.), N)), y = cross(N, x); vec2 p = plano(n, e, N, x, y, z * .13 - eo * .10), p2 = plano(n, e, N, x, y, -z * .13 - eo * .16); p *= 1. - .24 * peq; p2 *= 1. - .24 * peq;
  float cs = cos(T * a.w), sn = sin(T * a.w); p = vec2(cs * p.x - sn * p.y, sn * p.x + cs * p.y); p2 = vec2(cs * p2.x - sn * p2.y, sn * p2.x + cs * p2.y); p += .013 * b.w * vec2(sin(p.y * 9. + T * 2.3), sin(p.x * 8. - T * 1.9));
  vec2 gx = dFdx(p), gy = dFdy(p), v = (vec2(-(p.y + b.z) / a.z, p.x * a.z) * a.x + p * a.y + vec2(0., b.x)) * .17; float t0 = fract(T * .55), t1 = fract(t0 + .5), w = abs(t0 * 2. - 1.), pu = 1. + b.y * (.6 * sin(T * 3.1 + i) + .4 * sin(T * 7.7 + 2. * i));
  vec3 L = mix(fig(p - v * (t0 - .5), i, gx, gy), fig(p - v * (t1 - .5), i, gx, gy), w), K = fig(p2 * .90 - v * .4 * sin(T * .9), i, vec2(.13, 0.), vec2(0., .13)); L = (L * (1.16 + .75 * peq) + K * .40) * pu; L /= 1. + .55 * max(dot(L, vec3(.35, .5, .15)) - .30, 0.);
  vec3 cr = LUZL((vec2(mod(i, 4.), floor(i * .25)) + .5) * .25, 7.); cr *= cr; cr /= max(max(cr.r, max(cr.g, cr.b)), .02);
  // vidro
  float esc = smoothstep(.80, .955, r) , nuc = 1. - .55 * smoothstep(.35, .95, r); vec3 fun = min(sala(sd, z, 1.6), .55), g = sala(reflect(d, n), z, 0.), gi = sala(si, z, .6);
  vec3 cor = fun * vec3(.80, .92, 1.) * .17 * nuc * (1. - .80 * esc) + L * (1. - .5 * esc) + min(g * F, 1.1) * (1. - .55 * peq) + gi * vec3(.85, .95, 1.) * .014 * smoothstep(.15, .6, r) * (1. - .6 * esc);
  // luz concentrada do lado oposto da janela, na cor da skill, com as cores se abrindo de leve
  float an = -.90 - .45 * z.x, ca = cos(an), sa = sin(an), pr = m.x * ca + m.y * sa, tg = m.y * ca - m.x * sa; vec3 rc = vec3(r + .012, r, r - .012) + .10 * tg * tg, lua = smoothstep(vec3(.66, .66, .66), vec3(.850, .850, .850), rc) * smoothstep(vec3(.900, .900, .900), vec3(.858, .858, .858), rc) * pow(smoothstep(.66, 1., pr / max(r, 1e-3)), 1.6);
  cor += lua * mix(cr * cr, vec3(1., 1., 1.), .10) * .95 * pu * (1. - .6 * peq) + cr * cr * .22 * pu * smoothstep(.75, 0., length(vec2(pr - .74, tg * .62)) * 1.9);
  // fio claro fininho no contorno, mais aceso no lado da luz e no oposto
  vec3 fio = smoothstep(vec3(.958, .963, .968), vec3(.982, .985, .988), vec3(r, r, r)); cor += fio * (vec3(.55, .72, .90) * (.10 + .75 * pow(abs(pr) / max(r, 1e-3), 3.)) + cr * .10);
  // bolhinhas presas no vidro: andam com o item
  float bo = 0.; vec3 X = normalize(cross(vec3(0., 1., 0.), z) + vec3(1e-4, 0., 0.)), Y = cross(z, X);
  for (int k = 0; k < 4; k++){ float kk = float(k); vec3 c = X * (.50 * cos(kk * 2.1 + i)) + z * (.50 * sin(kk * 2.1 + i)) + Y * (.42 * sin(kk * 1.7 + 2. + i * .7)), q = c - n; float s = length(cross(q, e)) / (.016 + .007 * mod(kk, 3.)); bo += smoothstep(1.25, .85, s) * (.25 + .75 * smoothstep(.45, .95, s)); }
  cor += bo * (1. - peq) * (.10 + cr * .16);
  float mx = max(cor.r, max(cor.g, cor.b)); cor = mix(cor * ((1. - exp(-mx * 1.3)) / max(mx, 1e-4)), 1. - exp(-cor * 1.3), .16); cor = pow(max(cor, 0.), vec3(.4545, .4545, .4545));
  float op = max(.40 + .47 * esc + .16 * smoothstep(.02, .45, max(K.r, max(K.g, K.b))) * (1. - esc), max(cor.r, max(cor.g, cor.b)) * .86); return vec4(cor * al, op * al); }
/*FIM*/
void main(){ int I = int(vI); sai = orbe(vP, vO, uZ, vI, uT, uA[I], uB[I]); if (sai.a <= 0.) discard; }`.replace(/atan2_/g,'atan');
window.ORBE_VS=`#version 300 es
in vec3 aPos; in vec2 aUv; out vec3 vP, vO; flat out float vI; uniform mat4 uMVP; uniform mat3 uGira; uniform float uR, uD; void main(){ vP = uGira * aPos / uR; vO = vec3(0., 0., uD / uR); vI = floor(aUv.x); gl_Position = uMVP * vec4(aPos, 1.); }`;
