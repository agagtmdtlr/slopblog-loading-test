import{A as e}from"./gpu-CVKGO8J5.js";import{i as t}from"./scene-sZa2oo03.js";var n=class extends t{kind=`scene`},r=1,i=class{type;id=r++;label;version=0;layoutVersion=0;userData={};values=new Map;textureSlots=new Map;defineValues=new Map;constructor(e,t={},n=``){this.type=e,this.label=n||e;for(let[e,n]of Object.entries(t))this.set(e,n);this.version=0}set(e,t){return a(this.values.get(e),t)||(this.values.set(e,typeof t==`number`?t:[...t]),this.version++),this}get(e){return this.values.get(e)}names(){return this.values.keys()}setTexture(e,t){return(this.textureSlots.get(e)??null)===t||(t?this.textureSlots.set(e,t):this.textureSlots.delete(e),this.layoutVersion++),this}texture(e){return this.textureSlots.get(e)??null}define(e,t){if(t===!1){if(!this.defineValues.delete(e))return this}else{if(this.defineValues.get(e)===t)return this;this.defineValues.set(e,t)}return this.layoutVersion++,this}defines(){return[...this.defineValues].sort(([e],[t])=>e<t?-1:+(e>t))}};function a(e,t){if(e===void 0)return!1;if(typeof e==`number`||typeof t==`number`)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}var o={shadeEdges:[.35,-.15],shadeLevels:[1,.86,.72],rim:.35,paper:[1,1,1]},s=`// 공용 색 변환 (WGSL판, TSL \`lib/shading/node/color.ts\`와 같은 식).
// gpu 길의 캔버스는 sRGB 형식이 아니라(bgra8unorm) 셰이더가 낸 값이 그대로 화면에 나온다. 그래서 선형으로 계산한 색은
// 마지막에 render 층 머리의 \`outputFromLinear\`로 내고, sRGB로 계산하는 스타일(툰·외곽선)은 \`outputFromSrgb\`로 낸다.
// 프레임을 읽지 않는 조각이라 후처리 셰이더도 부른다. 프레임 톤 매핑(\`toneMap\`)은 조각 \`tone\`에 있다.

fn srgbToLinear(c: vec3f) -> vec3f {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3f(2.4)), step(vec3f(0.04045), c));
}

fn linearToSrgb(c: vec3f) -> vec3f {
  return mix(c * 12.92, pow(max(c, vec3f(0.0)), vec3f(1.0 / 2.4)) * 1.055 - 0.055, step(vec3f(0.0031308), c));
}

/// Rec.709 휘도 (선형 RGB 무게)
fn luminance(c: vec3f) -> f32 {
  return dot(c, vec3f(0.2126, 0.7152, 0.0722));
}

/// 채도를 saturation배로 (0 회색, 1 그대로)
fn adjustSaturation(c: vec3f, saturation: f32) -> vec3f {
  return mix(vec3f(luminance(c)), c, saturation);
}

/// ACES 근사식 (Narkowicz). three.js ACESFilmicToneMapping과 다르다
fn acesFilm(x: vec3f) -> vec3f {
  return saturate(x * (x * 2.51 + 0.03) / (x * (x * 2.43 + 0.59) + 0.14));
}

/// AgX 대비가 움직이지 않는 시그모이드 값 (TSL \`AGX_CONTRAST_PIVOT\`)
const AGX_CONTRAST_PIVOT = 0.6;

/// AgX 톤 매핑 (TSL \`agxFilm\`과 같은 식). 선형 sRGB를 받아 선형 sRGB(0~1)를 낸다
fn agxFilm(input: vec3f, saturation: f32, contrast: f32) -> vec3f {
  let srgbToRec2020 = mat3x3f(vec3f(0.6274, 0.0691, 0.0164), vec3f(0.3293, 0.9195, 0.088), vec3f(0.0433, 0.0113, 0.8956));
  let rec2020ToSrgb = mat3x3f(vec3f(1.6605, -0.1246, -0.0182), vec3f(-0.5876, 1.1329, -0.1006), vec3f(-0.0728, -0.0083, 1.1187));
  let inset = mat3x3f(
    vec3f(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3f(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3f(0.0482516061458583, 0.101439036467562, 0.811302368396859),
  );
  let outset = mat3x3f(
    vec3f(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3f(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3f(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405),
  );
  let minEv = -12.47393;
  let maxEv = 4.026069;
  var c = inset * (srgbToRec2020 * input);
  c = saturate((log2(max(c, vec3f(1e-10))) - minEv) / (maxEv - minEv));
  let x2 = c * c;
  let x4 = x2 * x2;
  c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  c = pow(max(c, vec3f(0.0)) / AGX_CONTRAST_PIVOT, vec3f(contrast)) * AGX_CONTRAST_PIVOT;
  let luma = luminance(c);
  c = (c - luma) * saturation + luma;
  c = pow(max(outset * c, vec3f(0.0)), vec3f(2.2));
  return saturate(rec2020ToSrgb * c);
}

/// 선형 색을 ACES 근사식으로 누르고 화면 값(sRGB)으로 (툰·안개를 sRGB로 섞는 층들이 쓴다)
fn toDisplay(c: vec3f) -> vec3f {
  return linearToSrgb(acesFilm(c));
}
`,c=`// 거리 안개 (WGSL판, TSL \`lib/shading/node/fogFrame.ts\`의 \`distanceFog\`·\`DistanceFogFrame.finish\`와 같은 식).
// 프레임 uniform의 \`fog\`(가까운 끝, 먼 끝)·\`background\`(sRGB)·\`cameraPosition\`을 읽는다. 안개는 sRGB 값끼리 섞는다.

/// 안개 몫 0~1. 먼 끝이 가까운 끝보다 크지 않으면 안개를 쓰지 않아 0
fn distanceFog(range: vec2f, dist: f32) -> f32 {
  return select(0.0, smoothstep(range.x, range.y, dist), range.y > range.x);
}

/// 화면 값(sRGB)을 이 자리의 거리 안개와 섞는다. fogScale은 안개를 받는 정도 (1 그대로)
fn applyFog(srgb: vec3f, world: vec3f, fogScale: f32) -> vec3f {
  let amount = distanceFog(frame.fog, distance(world, frame.cameraPosition)) * fogScale;
  return mix(srgb, frame.background, amount);
}
`,l=`// 공용 해시 (WGSL판, TSL \`lib/shading/node/hash.ts\`와 같은 식). 같은 입력이면 같은 값이 나온다.
// 정수 해시(pcg·pcg2d·pcg3d)는 칸·인스턴스 번호처럼 정수에서, 실수 해시(sinHash·sinHash2·hash3)는 자리에서 0~1 값을 낸다.

fn pcg(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}

/// 칸 좌표와 시드에서 0~1 난수 (pcg 셋을 잇는다). 스크린 패스의 잡음·흔들림이 쓴다
fn hash(p: vec2f, seed: f32) -> f32 {
  let u = vec2u(vec2i(p) + vec2i(65536));
  return f32(pcg(u.x + pcg(u.y + pcg(u32(seed))))) / 4294967295.0;
}

/// 정수 두 개에서 고르게 섞인 정수 두 개. 0~1로 쓰려면 vec2f(…) / 4294967296.0
fn pcg2d(v0: vec2u) -> vec2u {
  var v = v0 * 1664525u + 1013904223u;
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v = v ^ (v >> vec2u(16u));
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v = v ^ (v >> vec2u(16u));
  return v;
}

/// 정수 세 개에서 섞인 정수 세 개 (pcg3d의 한 바퀴 반)
fn pcg3d(v0: vec3u) -> vec3u {
  var v = v0 * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v = v ^ (v >> vec3u(16u));
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

fn sinHash(n: f32) -> f32 {
  return fract(sin(n * 12.9898) * 43758.5453);
}

fn sinHash2(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}

/// 3D 자리에서 0~1 (곱 해시). 표면 무늬의 값 노이즈가 쓴다
fn hash3(p0: vec3f) -> f32 {
  let p = fract(p0 * 0.3183099 + vec3f(0.71, 0.113, 0.419)) * 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
`,u=`// 공용 값 노이즈와 겹 노이즈 (WGSL판, TSL \`lib/shading/node/noise.ts\`와 같은 식).
#import hash

/// 2D 값 노이즈 0~1 (sinHash2 격자, smoothstep 보간)
fn valueNoise2(p: vec2f) -> f32 {
  let i = floor(p);
  let f0 = fract(p);
  let f = f0 * f0 * (3.0 - 2.0 * f0);
  let lower = mix(sinHash2(i), sinHash2(i + vec2f(1.0, 0.0)), f.x);
  let upper = mix(sinHash2(i + vec2f(0.0, 1.0)), sinHash2(i + vec2f(1.0, 1.0)), f.x);
  return mix(lower, upper, f.y);
}

/// 2D 네 겹 노이즈 (합 0~0.9375, 나누지 않는다)
fn fbm2(p0: vec2f) -> f32 {
  var v = 0.0;
  var a = 0.5;
  var p = p0;
  for (var i = 0; i < 4; i++) {
    v += a * valueNoise2(p);
    p = p * 2.03 + vec2f(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

/// 3D 값 노이즈 0~1 (hash3 격자, smoothstep 보간)
fn valueNoise3(x: vec3f) -> f32 {
  let i = floor(x);
  let f0 = fract(x);
  let f = f0 * f0 * (3.0 - 2.0 * f0);
  let lower = mix(
    mix(hash3(i), hash3(i + vec3f(1.0, 0.0, 0.0)), f.x),
    mix(hash3(i + vec3f(0.0, 1.0, 0.0)), hash3(i + vec3f(1.0, 1.0, 0.0)), f.x),
    f.y,
  );
  let upper = mix(
    mix(hash3(i + vec3f(0.0, 0.0, 1.0)), hash3(i + vec3f(1.0, 0.0, 1.0)), f.x),
    mix(hash3(i + vec3f(0.0, 1.0, 1.0)), hash3(i + vec3f(1.0, 1.0, 1.0)), f.x),
    f.y,
  );
  return mix(lower, upper, f.z);
}

/// 3D 네 겹 노이즈 0~1 (합을 0.9375로 나눈다)
fn fbm3(p0: vec3f) -> f32 {
  var p = p0;
  var value = 0.0;
  var amplitude = 0.5;
  for (var i = 0; i < 4; i++) {
    value += valueNoise3(p) * amplitude;
    p = p * 2.03 + vec3f(1.7, 9.2, 3.1);
    amplitude *= 0.5;
  }
  return value / 0.9375;
}
`,d=`// 공용 PBR 조각 (WGSL판, TSL \`lib/shading/node/pbr.ts\`와 같은 식). 금속성·거칠기 Cook-Torrance (GGX, Smith-Schlick, Schlick 프레넬).
// 색과 빛은 선형 RGB. n, v, l은 정규화한 법선, 표면→카메라, 표면→빛 방향이다.

const PBR_PI = 3.14159265;

/// 비스듬할수록 1로 가는 (1 - cos)^power. 반올림으로 cos가 1을 넘으면 pow가 NaN이 되므로 0에서 자른다
fn grazing(cosine: f32, power: f32) -> f32 {
  return pow(max(1.0 - cosine, 0.0), power);
}

/// 정면 반사율: 유전체는 4%, 금속은 바탕색
fn pbrF0(base: vec3f, metallic: f32) -> vec3f {
  return mix(vec3f(0.04), base, metallic);
}

/// 직사광 하나가 내는 빛. 빛 색 1이면 정면에서 바탕색이 그대로 보이게 PI를 곱한다
fn pbrDirect(n: vec3f, v: vec3f, l: vec3f, base: vec3f, metallic: f32, roughness: f32, lightColor: vec3f) -> vec3f {
  let h = normalize(l + v);
  let NoL = max(dot(n, l), 0.0);
  let NoV = max(dot(n, v), 1e-4);
  let NoH = max(dot(n, h), 0.0);
  let VoH = max(dot(v, h), 0.0);
  let rough = clamp(roughness, 0.04, 1.0);
  let a = rough * rough;
  let a2 = a * a;
  let d = NoH * NoH * (a2 - 1.0) + 1.0;
  let D = a2 / (d * d * PBR_PI);
  let k = (rough + 1.0) * (rough + 1.0) / 8.0;
  let G = (NoV / (NoV * (1.0 - k) + k)) * (NoL / (NoL * (1.0 - k) + k));
  let F0 = pbrF0(base, metallic);
  let Fr = F0 + (1.0 - F0) * grazing(VoH, 5.0);
  let specular = Fr * (D * G) / (NoV * 4.0 * max(NoL, 1e-4));
  let diffuse = (1.0 - Fr) * (1.0 - metallic) * base / PBR_PI;
  return (diffuse + specular) * lightColor * NoL * PBR_PI;
}

/// 둘레 빛(퍼지는 빛·반사 빛)으로 비추기. 거칠기를 고려한 Schlick 프레넬로 나눈다
fn pbrAmbientLit(n: vec3f, v: vec3f, base: vec3f, metallic: f32, roughness: f32, diffuseLight: vec3f, specularLight: vec3f) -> vec3f {
  let rough = clamp(roughness, 0.04, 1.0);
  let NoV = max(dot(n, v), 1e-4);
  let F0 = pbrF0(base, metallic);
  let Fr = F0 + (max(vec3f(1.0 - rough), F0) - F0) * grazing(NoV, 5.0);
  return diffuseLight * (1.0 - Fr) * (1.0 - metallic) * base + specularLight * Fr * (1.0 - rough * 0.7);
}

/// 하늘·땅 반구 앰비언트 (반사는 반사 방향의 반구 색, 거칠수록 법선 쪽 색, 밝은 지평선 띠)
fn pbrAmbient(n: vec3f, v: vec3f, up: vec3f, base: vec3f, metallic: f32, roughness: f32, skyColor: vec3f, groundColor: vec3f) -> vec3f {
  let rough = clamp(roughness, 0.04, 1.0);
  let u = normalize(up);
  let r = reflect(-v, n);
  let hemiN = dot(n, u) * 0.5 + 0.5;
  let hemiR = smoothstep(-0.25, 0.25, dot(r, u));
  let diffuseLight = mix(groundColor, skyColor, hemiN);
  let specularLight = mix(groundColor, skyColor, mix(hemiR, hemiN, rough)) + skyColor * 0.8 * exp(abs(dot(r, u)) * -7.0) * (1.0 - rough);
  return pbrAmbientLit(n, v, base, metallic, roughness, diffuseLight, specularLight);
}

/// 천의 보풀 광택 (Charlie 분포). pbrDirect와 같은 눈금
fn pbrSheen(n: vec3f, v: vec3f, l: vec3f, sheenColor: vec3f, sheenRoughness: f32, lightColor: vec3f) -> vec3f {
  let h = normalize(l + v);
  let NoL = max(dot(n, l), 0.0);
  let NoV = max(dot(n, v), 1e-4);
  let NoH = max(dot(n, h), 0.0);
  let a = max(sheenRoughness * sheenRoughness, 0.01);
  let invA = 1.0 / a;
  let sin2h = max(1.0 - NoH * NoH, 1e-4);
  let D = (invA + 2.0) * pow(sin2h, invA * 0.5) / (2.0 * PBR_PI);
  let V = 1.0 / ((NoL + NoV - NoL * NoV) * 4.0 + 1e-4);
  return sheenColor * (D * V) * lightColor * NoL * PBR_PI;
}

/// 둘레 빛이 내는 보풀 광택의 어림값: 정면에서 옅고 윤곽에서 짙다
fn pbrSheenAmbient(n: vec3f, v: vec3f, sheenColor: vec3f, diffuseLight: vec3f) -> vec3f {
  let NoV = max(dot(n, v), 0.0);
  return sheenColor * diffuseLight * (grazing(NoV, 3.0) * 0.6 + 0.15);
}

/// 판 광원 i가 world에 닿는 방향(xyz)과 빛(rgb 세기는 따로). 프레임 uniform \`panelPosition\`·\`panelNormal\`·\`panelColor\`를 읽는다
struct PanelHit {
  l: vec3f,
  color: vec3f,
}

fn panelHit(i: u32, world: vec3f) -> PanelHit {
  let toLight = frame.panelPosition[i].xyz - world;
  let d2 = dot(toLight, toLight);
  var hit: PanelHit;
  hit.l = toLight * inverseSqrt(max(d2, 1e-6));
  let facing = max(dot(-hit.l, normalize(frame.panelNormal[i].xyz)), 0.0);
  hit.color = frame.panelColor[i].rgb * facing / (d2 + frame.panelSize * frame.panelSize);
  return hit;
}

/// 판 광원을 모두 더한 직사광 (frame.panelCount개). base를 검게 주면 반사만 남는다.
/// 판마다 render 층 머리의 \`panelShadow\`(판 광원 그림자 기능이 없으면 1)로 가린다. \`geometryNormal\`은 요철을 넣지 않은 면 법선 (그림자 읽기 밀기)
fn pbrPanels(n: vec3f, v: vec3f, world: vec3f, geometryNormal: vec3f, base: vec3f, metallic: f32, roughness: f32) -> vec3f {
  var sum = vec3f(0.0);
  let count = u32(frame.panelCount + 0.5);
  for (var i = 0u; i < count; i++) {
    let hit = panelHit(i, world);
    sum += pbrDirect(n, v, hit.l, base, metallic, roughness, hit.color * panelShadow(i, world, geometryNormal));
  }
  return sum;
}
`,f=`// 공용 표면 조각 (WGSL판, TSL \`lib/shading/node/surface.ts\`와 같은 식): 절차 무늬 \`surfacePattern\`과 화면 미분 범프 \`surfaceBump\`.
// 무늬 번호는 \`lib/shading/surfaceKinds.ts\`의 SURFACE_KINDS (0 매끈한 칠 … 14 매끈한 플라스틱, 해당 없으면 아무것도 안 바뀐다).
#import hash, noise

struct SurfaceSample {
  tone: f32,
  height: f32,
  roughness: f32,
  metallic: f32,
  bump: f32,
}

/// 법선이 가장 크게 향하는 축에 맞춘 평면 좌표 (타일·천 무늬용)
fn surfacePlane(p: vec3f, n: vec3f) -> vec2f {
  let a = abs(n);
  return select(select(p.xy, p.zy, a.x >= a.z), p.xz, a.y >= a.x && a.y >= a.z);
}

/// 자리(미터)로 만든 표면 무늬. axis는 결 방향(단위 벡터). 안 고른 값은 tone 1, height 0, roughness 0.5, metallic 0, bump 0
fn surfacePattern(kind: i32, p: vec3f, n: vec3f, axis: vec3f) -> SurfaceSample {
  var s = SurfaceSample(1.0, 0.0, 0.5, 0.0, 0.0);
  let along = dot(p, axis);
  let across = p - axis * along;
  if (kind == 1 || kind == 2) {
    // 나무: 결을 따라 길게 늘인 노이즈와 결 둘레 나이테
    let streak = fbm3(vec3f(along * 0.7) + across * 26.0);
    let ring = sin(length(across) * 40.0 + streak * 5.0) * 0.5 + 0.5;
    s.tone = mix(ring, streak, 0.55) * 0.3 + 0.74;
    s.height = mix(ring, streak, 0.5);
    s.roughness = streak * 0.2 + 0.5;
    s.bump = 0.004;
    if (kind == 2) {
      // 마루: 0.22m 너비 널, 널마다 이음매 자리와 밝기가 다르다
      let row = p.z / 0.22;
      let id = floor(row);
      let lengthwise = fract((p.x + hash3(vec3f(id, 3.0, 7.0)) * 3.0) / 1.7);
      let seam = smoothstep(0.0, 0.05, fract(row))
        * (1.0 - smoothstep(0.95, 1.0, fract(row)))
        * smoothstep(0.0, 0.006, lengthwise)
        * (1.0 - smoothstep(0.994, 1.0, lengthwise));
      s.tone *= mix(0.5, hash3(vec3f(id, 1.0, 5.0)) * 0.2 + 0.9, seam);
      s.height = s.height * 0.4 + seam * 0.6;
      s.bump = 0.008;
    }
  } else if (kind == 3) {
    // 종이: 고운 섬유와 얼룩
    let cloud = fbm3(p * 40.0);
    let fiber = valueNoise3(p * 180.0);
    s.tone = cloud * 0.06 + 0.96 - fiber * 0.04;
    s.height = cloud * 0.6 + fiber * 0.4;
    s.roughness = 0.92;
    s.bump = 0.0015;
  } else if (kind == 4) {
    // 솔질한 금속: 결을 따라 아주 길게 늘인 줄무늬
    let brush = valueNoise3(vec3f(along * 2.0) + across * 260.0);
    let smudge = fbm3(p * 4.0);
    s.tone = brush * 0.1 + 0.9 + (smudge - 0.5) * 0.06;
    s.height = brush;
    s.roughness = brush * 0.12 + 0.16 + smudge * 0.08;
    s.metallic = 1.0;
    s.bump = 0.0008;
  } else if (kind == 5) {
    // 회벽: 넓은 얼룩과 고운 모래 결
    let blotch = fbm3(p * 2.5);
    let grain = fbm3(p * 30.0);
    s.tone = blotch * 0.12 + 0.92;
    s.height = grain;
    s.roughness = 0.88;
    s.bump = 0.004;
  } else if (kind == 6) {
    // 천: 1cm 남짓 간격으로 엇갈려 짠 올
    let uv = surfacePlane(p, n) * 95.0;
    let weave = sin(uv.x) * sin(uv.y) * 0.5 + 0.5;
    let fuzz = fbm3(p * 8.0);
    s.tone = weave * 0.14 + 0.86 + (fuzz - 0.5) * 0.08;
    s.height = weave;
    s.roughness = 0.96;
    s.bump = 0.0012;
  } else if (kind == 7) {
    // 돌 타일: 0.5m 칸, 칸마다 밝기가 다르고 줄눈이 어둡다
    let uv = surfacePlane(p, n) / 0.5;
    let cell = fract(uv);
    let id = floor(uv);
    let gap = min(min(cell.x, 1.0 - cell.x), min(cell.y, 1.0 - cell.y));
    let edge = smoothstep(0.02, 0.06, gap);
    let stone = fbm3(p * 6.0);
    s.tone = mix(0.55, (hash3(vec3f(id, 2.0)) * 0.2 + 0.84) * (stone * 0.18 + 0.9), edge);
    s.height = edge * (stone * 0.2 + 0.8);
    s.roughness = 0.82;
    s.bump = 0.012;
  } else if (kind == 8) {
    // 잎: 잎 덩어리 얼룩과 그늘진 틈
    let clump = fbm3(p * 4.0);
    let leaf = valueNoise3(p * 16.0);
    s.tone = clump * 0.45 * (leaf * 0.3 + 0.7) + 0.68;
    s.height = leaf;
    s.roughness = 0.72;
    s.bump = 0.02;
  } else if (kind == 9) {
    // 풀: 넓은 얼룩과 위로 길쭉한 풀잎 결 (넓은 땅이라 큰 축척)
    let meadow = fbm3(p * 0.3);
    let blade = valueNoise3(p * vec3f(30.0, 3.0, 30.0));
    s.tone = meadow * 0.25 + 0.8 + (blade - 0.5) * 0.1;
    s.height = blade;
    s.roughness = 0.95;
    s.bump = 0.006;
  } else if (kind == 10) {
    // 유리: 매끈하고 거의 무늬가 없다
    s.tone = fbm3(p * 3.0) * 0.04 + 0.98;
    s.roughness = 0.06;
  } else if (kind == 11) {
    // 흙: 테라코타·살갗처럼 고르고 살짝 얼룩진다
    let clay = fbm3(p * 10.0);
    s.tone = clay * 0.1 + 0.94;
    s.height = clay;
    s.roughness = 0.62;
    s.bump = 0.003;
  } else if (kind == 12) {
    // 나무껍질: 결을 따라 갈라진 골
    let crack = fbm3(vec3f(along * 0.8) + across * 9.0);
    let ridge = 1.0 - abs(crack * 2.0 - 1.0);
    s.tone = ridge * 0.4 + 0.66;
    s.height = ridge;
    s.roughness = 0.9;
    s.bump = 0.03;
  } else if (kind == 13) {
    // 결 있는 무광 플라스틱: 모래알 같은 오돌토돌함과 옅은 얼룩
    let grain = valueNoise3(p * 1700.0);
    let speck = valueNoise3(p * 4200.0 + vec3f(3.1, 7.7, 1.3));
    let cloud = fbm3(p * 40.0);
    s.tone = (cloud - 0.5) * 0.06 + 0.96 - speck * 0.05 + grain * 0.03;
    s.height = grain * 0.7 + speck * 0.3;
    s.roughness = grain * 0.15 + 0.7;
    s.bump = 0.00016;
  } else if (kind == 14) {
    // 매끈한 플라스틱: 광택 나는 사출면, 아주 옅은 물결(오렌지 껍질)만 있다
    let peel = fbm3(p * 300.0);
    s.height = peel;
    s.roughness = peel * 0.04 + 0.1;
    s.bump = 0.00001;
  }
  return s;
}

/// 화면 미분으로 요철(height, 0~1)만큼 법선을 기울인다 (조각 단계 전용, 고른 흐름에서 부른다)
fn surfaceBump(n: vec3f, pos: vec3f, height: f32, strength: f32) -> vec3f {
  let dpx = dpdx(pos);
  let dpy = dpdy(pos);
  let dhx = dpdx(height);
  let dhy = dpdy(height);
  let r1 = cross(dpy, n);
  let r2 = cross(n, dpx);
  let det = dot(dpx, r1);
  let grad = (r1 * dhx + r2 * dhy) * sign(det);
  // 화면에서 무늬가 픽셀보다 잘아지면(멀리) 반짝이지 않게 요철을 줄인다
  let fade = clamp(1.0 - (abs(dhx) + abs(dhy)) * 0.8, 0.0, 1.0);
  let bumped = n * abs(det) - grad * (strength * fade);
  return select(n, normalize(bumped), length(bumped) > 1e-6);
}
`,p=`// 프레임 톤 매핑 (WGSL판). 재질 셰이더가 부른다: 프레임 uniform \`frame.tone\`을 읽으므로 후처리 셰이더(프레임 없음)는 \`color\`만 부른다.
#import color

/// 프레임 톤 매핑(\`frame.tone\`: x 종류 0 ACES·1 AgX·2 없음, y AgX 노출, z 채도, w 대비)으로 선형 색을 누른다
fn toneMap(color: vec3f) -> vec3f {
  let tone = frame.tone;
  if (tone.x > 1.5) {
    return color;
  }
  if (tone.x > 0.5) {
    return agxFilm(color * tone.y, tone.z, tone.w);
  }
  return acesFilm(color);
}
`,m=`// 공용 툰 음영 (WGSL판, TSL \`lib/shading/node/toon.ts\`와 같은 식).

/// 빛의 양(N·L)을 경계 두 개에서 끊어 세 단계 밝기로. edges = (밝음 시작, 중간 시작), levels = (밝음, 중간, 어두움)
fn toonShade(ndl: f32, edges: vec2f, levels: vec3f) -> f32 {
  return select(select(levels.z, levels.y, ndl > edges.y), levels.x, ndl > edges.x);
}

/// 빛 쪽 가장자리의 얇은 밝은 띠 (0 또는 1). n, toCamera는 정규화한 법선과 표면→카메라 방향
fn toonRim(n: vec3f, toCamera: vec3f, ndl: f32, edge: f32, minLight: f32) -> f32 {
  return step(edge, 1.0 - max(dot(n, toCamera), 0.0)) * step(minLight, ndl);
}
`,h=`// 해진 느낌 (WGSL판, TSL \`pbrNodeMaterial.ts\`의 wear 갈래와 같은 식). 해짐 그림(\`lib/shading/wear.ts\`의 \`drawWearMap\`, 채널 넷)을
// 물체 자체 좌표에 세 축으로 깔아 읽고, 화면 미분으로 잰 모서리 몫을 더해 거칠기를 올린다. 조각 단계에서 고른 흐름으로 부른다.

/// 세 축으로 깐 해짐 그림. q는 칸 단위 자리(물체 좌표 미터 / 칸 크기), n은 물체 좌표 법선
fn wearTriplanar(wearMap: texture_2d<f32>, wearSampler: sampler, q: vec3f, n: vec3f) -> vec4f {
  let wn = normalize(n);
  var w = pow(abs(wn), vec3f(4.0));
  w = w / max(w.x + w.y + w.z, 1e-5);
  // 축마다 자리를 어긋나게 해 같은 흔적이 겹쳐 보이지 않게 한다
  return textureSample(wearMap, wearSampler, q.zy + vec2f(0.37, 0.11)) * w.x
    + textureSample(wearMap, wearSampler, q.xz + vec2f(0.73, 0.59)) * w.y
    + textureSample(wearMap, wearSampler, q.xy) * w.z;
}

/// 모서리 몫 0~1: 화면에서 법선이 도는 빠르기 / 자리가 옮는 빠르기 = 굽은 정도 (1/반지름, 미터)
fn wearEdge(geometryNormal: vec3f, world: vec3f, metersPerUnit: f32, wearSample: vec4f) -> f32 {
  let turn = length(fwidth(geometryNormal));
  let moved = length(fwidth(world)) * metersPerUnit;
  return smoothstep(120.0, 600.0, turn / max(moved, 1e-7)) * clamp(wearSample.a + wearSample.r + 0.45, 0.0, 1.0);
}

/// 해짐을 거칠기에 더한다. weights는 채널 넷의 무게, edgeAmount는 모서리 몫의 무게
fn wearRoughness(roughness: f32, wearSample: vec4f, weights: vec4f, edgeAmount: f32, edge: f32, strength: f32) -> f32 {
  return clamp(roughness + (dot(weights, wearSample) + edgeAmount * edge) * strength, 0.04, 1.0);
}
`,g={baseColor:[.8,.8,.8],metallic:0,roughness:.5,emissive:[0,0,0],lightColor:[1.6,1.6,1.6],skyColor:[.35,.4,.5],groundColor:[.15,.13,.1],up:[0,1,0],exposure:1,surface:-1,metersPerUnit:1,opacity:1,envIntensity:0,envMaxLod:8,mapBump:0,normalScale:1,alphaTest:0,shadowBias:5e-4,shadowNormalBias:.02,occlusionBias:.05,occlusionStrength:1,sheen:[0,0,0],sheenRoughness:.5,translucency:[0,0,0],wearTile:.15,wearStrength:1},_=`// 공용 외곽선 재질 템플릿 (재질 타입 \`outline\`, \`materials.ts\`). TSL판 \`styles/outline/outlineNodeMaterial.ts\`와 같은 식이다:
// 뒷면 껍데기(앞면을 버린다)를 화면에서 법선 쪽으로 \`thickness\` 픽셀만큼 밀어낸다. 두께의 잣대는 그리는 타깃 크기(\`frame.resolution\`).
// RECEDE를 켜면 카메라를 보는 면일수록 덜 밀고, 껍데기를 \`recede\`(월드)만큼 카메라 뒤로 물린다 (매끈하고 굴곡진 물체).

struct VertexOut {
  @builtin(position) clip: vec4f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let viewPos = frame.view * modelMatrix(v) * vec4f(v.position, 1.0);
  var clip = frame.projection * viewPos;
  if (RECEDE) {
    // 화면 자리는 그대로 두고 깊이만 물린다 (자리까지 물리면 원근으로 줄어들어 선이 얇아진다)
    let behind = frame.projection * (viewPos - vec4f(0.0, 0.0, material.recede, 0.0));
    clip = vec4f(clip.xy, behind.z / behind.w * clip.w, clip.w);
  }
  let viewNormal = normalize((frame.view * vec4f(normalMatrix(v) * vertexNormal(v), 0.0)).xyz);
  let dir = viewNormal.xy;
  let len = length(dir);
  let offset = select(select(vec2f(0.0), dir / len, len > 1e-4), dir, RECEDE);
  clip = vec4f(clip.xy + offset * material.thickness * 2.0 / frame.resolution * clip.w, clip.zw);
  var out: VertexOut;
  out.clip = clip;
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  return vec4f(outputFromSrgb(material.ink), 1.0);
}
`,v=`// 공용 PBR 재질 템플릿 (재질 타입 \`pbr\`, \`materials.ts\`). TSL판 \`styles/pbr/pbrNodeMaterial.ts\`의 식을 따른다 (docs/lib/shading/wgsl.md):
// 금속성·거칠기 직사광(해, 그림자 받기) + 판 광원 + 하늘·땅 반구 앰비언트 + 스스로 내는 빛, 노출, 프레임 톤 매핑.
// 변형: MAP(바탕색 그림, sRGB), NORMAL_MAP, METAL_ROUGH_MAP(초록 거칠기·파랑 금속), SURFACE(절차 무늬, \`material.surface\` 번호),
// WEAR(해진 느낌, 그림 \`wear\`), SHEEN(천 광택), TRANSLUCENCY(뒤에서 비침), ALPHA_TEST(바탕색 그림 알파로 버리기), MAP_BUMP(그림 밝기 요철).
// 콘텐츠 막(\`pbrCoatMaterial\`)이 바탕색·거칠기·금속성을, 꼭짓점 막(\`pbrWorld\`)이 월드 자리(바람 같은 흔들림)를 고칠 수 있다.
// 하늘 가림(\`SkyOcclusionFeature\`, 머리의 \`skyVisibility\`)이 앰비언트를 줄인다. 깊이 보기에서 ALPHA_TEST 재질은 \`fsDepth\`로 자른다.
// 화면에는 톤 매핑한 선형 색을 sRGB로 바꿔 낸다 (gpu 길 캔버스는 sRGB 형식이 아니다).
#import tone, pbr, surface, wear

struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) localPosition: vec3f,
  @location(4) localNormal: vec3f,
  @location(5) color: vec3f,
}

//#world

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let world = pbrWorld(v);
  var out: VertexOut;
  out.clip = frame.viewProjection * world;
  out.world = world.xyz;
  out.normal = normalMatrix(v) * vertexNormal(v);
  out.uv = vertexUv(v);
  // 무늬·해짐은 물체 자체 좌표에 붙는다 (객체 크기만 곱한다: 인스턴스·노드가 움직여도 무늬가 따라간다)
  out.localPosition = v.position * length(object.world[0].xyz);
  out.localNormal = vertexNormal(v);
  out.color = select(material.baseColor, instanceColor(v), INSTANCE_COLOR) * vertexColor(v).rgb;
  return out;
}

/// 접선 공간 법선(mapN)을 화면 미분으로 만든 접선 틀로 돌린다 (Schüler의 cotangent frame)
fn perturbNormal(n: vec3f, pos: vec3f, uv: vec2f, mapN: vec3f) -> vec3f {
  let q0 = dpdx(pos);
  let q1 = dpdy(pos);
  let st0 = dpdx(uv);
  let st1 = dpdy(uv);
  let q1perp = cross(q1, n);
  let q0perp = cross(n, q0);
  let t = q1perp * st0.x + q0perp * st1.x;
  let b = q1perp * st0.y + q0perp * st1.y;
  let scale = inverseSqrt(max(max(dot(t, t), dot(b, b)), 1e-20));
  return normalize(mat3x3f(t * scale, b * scale, n) * mapN);
}

/// 콘텐츠 막에 넘기는 표면 값 (\`pbrCoatMaterial\`, TSL판 \`PbrOptions.coat\`와 같다)
struct CoatSurface {
  base: vec3f,
  roughness: f32,
  metallic: f32,
}

//#coat

@fragment
fn fs(input: VertexOut, @builtin(front_facing) front: bool) -> @location(0) vec4f {
  let world = input.world;
  let geometryNormal = select(-normalize(input.normal), normalize(input.normal), front);
  var n = geometryNormal;
  let v = normalize(frame.cameraPosition - world);
  var base = input.color;
  var metallic = material.metallic;
  var roughness = material.roughness;
  var alpha = 1.0;

  if (MAP) {
    let texel = textureSample(mapTexture, mapSampler, input.uv);
    alpha = texel.a;
    let texLinear = srgbToLinear(texel.rgb);
    base *= texLinear;
    if (MAP_BUMP) {
      // 밝기는 선형이라 어두운 쪽이 몰리므로 제곱근으로 펴서 높이로 쓴다 (월드 단위)
      n = surfaceBump(n, world, sqrt(luminance(texLinear)), material.mapBump / material.metersPerUnit);
    }
  }
  if (METAL_ROUGH_MAP) {
    let mr = textureSample(metalRoughTexture, metalRoughSampler, input.uv);
    roughness *= mr.g;
    metallic *= mr.b;
  }
  if (NORMAL_MAP) {
    // 화면 미분 접선 틀은 v가 그림 위쪽을 향하므로 glTF 그림의 초록을 뒤집는다 (three GLTFLoader와 같다)
    let raw = textureSample(normalMapTexture, normalMapSampler, input.uv).xyz * 2.0 - 1.0;
    let mapN = vec3f(raw.xy * vec2f(material.normalScale, -material.normalScale), raw.z);
    n = perturbNormal(n, world, input.uv, mapN);
  }
  if (SURFACE) {
    // 무늬를 끈 번호(-1)는 값을 그대로 둔다. 무늬의 요철 높이는 미터라서 월드 단위로 바꿔 넘긴다
    var pattern = SurfaceSample(1.0, 0.0, roughness, metallic, 0.0);
    if (material.surface >= 0.0) {
      pattern = surfacePattern(i32(material.surface + 0.5), input.localPosition * material.metersPerUnit, normalize(input.localNormal), vec3f(1.0, 0.0, 0.0));
    }
    base *= pattern.tone;
    roughness = pattern.roughness;
    metallic = pattern.metallic;
    n = surfaceBump(n, world, pattern.height, pattern.bump / material.metersPerUnit);
  }
  if (WEAR) {
    var wearSample: vec4f;
    if (material.wearUvScale > 0.0) {
      // 정점이 옮겨 다니는 천은 uv로 읽어 흔적이 천에 붙어 다니게 한다
      wearSample = textureSample(wearTexture, wearSampler, input.uv * material.wearUvScale);
    } else {
      let q = input.localPosition * material.metersPerUnit / material.wearTile;
      wearSample = wearTriplanar(wearTexture, wearSampler, q, input.localNormal);
    }
    let edge = wearEdge(geometryNormal, world, material.metersPerUnit, wearSample);
    roughness = wearRoughness(roughness, wearSample, material.wearWeights, material.wearEdge, edge, material.wearStrength);
  }
  // 콘텐츠 막: 바탕색·거칠기·금속성을 월드 자리와 면 법선으로 고친다 (막 없는 공용 PBR은 그대로 돌려준다)
  let coat = pbrCoat(CoatSurface(base, roughness, metallic), input, world, geometryNormal);
  base = coat.base;
  roughness = coat.roughness;
  metallic = coat.metallic;
  // 편집기의 광원 보기: 받은 빛만 보이게 같은 회색 흙으로 바꾼다 (three 길 \`PBR_CLAY\`, render 층 \`DrawOverride.clay\`)
  if (frame.clay > 0.5) {
    base = vec3f(0.6);
    metallic = 0.0;
    roughness = 0.85;
  }

  let l = frame.lightDirection;
  // 재질마다 해를 받는 배율 (three 길 \`lightColor\` 덮어쓰기와 같다: 해 색 × 배율)
  var lightColor = frame.lightColor * material.lightScale * receivedShadow(world, geometryNormal);
  if (LIGHT_MASK) {
    // 직사광 가림 그림 (창 구멍·커튼, three 길 \`PbrOptions.lightMask\`): 행렬이 월드 자리를 그림 uv로 옮기고, 그림 밖은 가린다
    let maskUv = (material.lightMaskMatrix * vec4f(world, 1.0)).xy;
    let inside = step(0.0, maskUv.x) * step(maskUv.x, 1.0) * step(0.0, maskUv.y) * step(maskUv.y, 1.0);
    lightColor *= textureSampleLevel(lightMaskTexture, lightMaskSampler, maskUv, 0.0).r * inside;
  }
  var direct = pbrDirect(n, v, l, base, metallic, roughness, lightColor);
  if (SHEEN) {
    direct += pbrSheen(n, v, l, material.sheen, material.sheenRoughness, lightColor);
  }
  if (TRANSLUCENCY) {
    // 비침: 요철을 넣지 않은 면 법선으로 뒤에서 든 몫을 잰다
    direct += base * material.translucency * lightColor * max(dot(-geometryNormal, l), 0.0);
  }
  direct += pbrPanels(n, v, world, geometryNormal, base, metallic, roughness);

  // 하늘 가림 (기능이 없으면 1): 하늘 빛은 보이는 몫만큼, 땅에서 되비친 빛은 그 절반만큼만 줄인다
  let sky = skyVisibility(world, geometryNormal);
  let skyLight = frame.skyColor * sky;
  let groundLight = frame.groundColor * mix(1.0, sky, 0.5);
  var ambient = vec3f(0.0);
  // 환경 맵 둘레 빛 (three 길 \`envMap\`): 세기가 0이면 하늘·땅 빛으로 돌아간다
  var diffuseLight = vec3f(0.0);
  var specularLight = vec3f(0.0);
  let useEnv = ENV_MAP && material.envIntensity > 0.0;
  if (ENV_MAP) {
    let rough = clamp(roughness, 0.04, 1.0);
    let r = reflect(-v, n);
    // three가 그린 큐브와 같은 면을 읽는 방향 (\`environmentCube.ts\`의 \`environmentDirection\`)
    specularLight = textureSampleLevel(envTexture, envSampler, vec3f(-r.x, r.y, r.z), sqrt(rough) * material.envMaxLod).rgb * material.envIntensity * sky;
    diffuseLight = textureSampleLevel(envTexture, envSampler, vec3f(-n.x, n.y, n.z), max(material.envMaxLod - 2.0, 0.0)).rgb * material.envIntensity * sky;
  }
  if (useEnv) {
    ambient = pbrAmbientLit(n, v, base, metallic, roughness, diffuseLight, specularLight);
    if (SHEEN) {
      ambient += pbrSheenAmbient(n, v, material.sheen, diffuseLight);
    }
  } else {
    ambient = pbrAmbient(n, v, frame.up, base, metallic, roughness, skyLight, groundLight);
    if (SHEEN) {
      ambient += pbrSheenAmbient(n, v, material.sheen, mix(groundLight, skyLight, dot(n, frame.up) * 0.5 + 0.5));
    }
  }
  var color = (direct + ambient + material.emissive) * material.exposure;
  var outAlpha = 1.0;
  if (material.opacity < 1.0) {
    // 반사만 따로 구한다: 바탕색이 검으면 유전체는 반사(F0 4%)만 남는다. 퍼지는 빛은 알파만큼, 반사는 그대로 더한다 (미리 곱한 알파)
    let black = vec3f(0.0);
    var reflection = pbrDirect(n, v, l, black, 0.0, roughness, lightColor) + pbrPanels(n, v, world, geometryNormal, black, 0.0, roughness);
    if (useEnv) {
      reflection += pbrAmbientLit(n, v, black, 0.0, roughness, diffuseLight, specularLight);
    } else {
      reflection += pbrAmbient(n, v, frame.up, black, 0.0, roughness, frame.skyColor, frame.groundColor);
    }
    reflection *= material.exposure;
    outAlpha = mix(material.opacity, 1.0, grazing(max(dot(n, v), 0.0), 5.0));
    color = (color - reflection) * outAlpha + reflection;
  }
  if (ALPHA_TEST && alpha < material.alphaTest) {
    discard;
  }
  let mapped = toneMap(color);
  // 반투명은 three 길처럼 sRGB로 바꾼 값을 선형 값처럼 내고, three 노드 재질의 미리 곱한 알파 출력처럼 알파를 한 번 더 곱한다
  // (반사·테두리가 또렷하고 조금 어둡다, docs/lib/shading/wgsl.md "색")
  let shown = select(mapped, linearToSrgb(mapped) * outAlpha, material.opacity < 1.0);
  // 후처리 체인의 선형 타깃이면 선형 그대로, 캔버스면 sRGB로 낸다. 톤 매핑 없음(2)은 HDR 카메라 모듈이 노출·톤을 맡는다
  return vec4f(outputFromLinear(shown), outAlpha);
}

/// 깊이만 그리는 보기의 조각 (재질 타입 \`depthFragment\`, ALPHA_TEST 재질만): 바탕색 그림 알파로 잘라 그림자·하늘 가림에 구멍을 낸다
@fragment
fn fsDepth(input: VertexOut) {
  if (ALPHA_TEST && MAP) {
    if (textureSample(mapTexture, mapSampler, input.uv).a < material.alphaTest) {
      discard;
    }
  }
}
`,y={name:`toon`,params:[{name:`color`,type:`vec3f`,default:[1,1,1]},{name:`shadeEdges`,type:`vec2f`,default:o.shadeEdges},{name:`rim`,type:`f32`,default:o.rim},{name:`shadeLevels`,type:`vec3f`,default:o.shadeLevels},{name:`fade`,type:`f32`,default:0},{name:`paper`,type:`vec3f`,default:o.paper},{name:`flash`,type:`f32`,default:0}],vertex:[`position`],optionalVertex:[`normal`],defines:[`DOUBLE_SIDED`],state:e=>S(e)?{cull:`none`}:{},shader:`// 공용 툰 재질 템플릿 (재질 타입 \`toon\`, \`materials.ts\`). TSL판 \`styles/toon/toonNodeMaterial.ts\`와 같은 식이다:
// 빛 양(N·L)을 경계 둘에서 끊은 세 단계 밝기, 빛 쪽 가장자리의 얇은 밝은 띠, 종이색으로 바래기(fade), 흰빛 번쩍임(flash).
// 색은 sRGB 값으로 계산해 \`outputFromSrgb\`로 낸다 (캔버스면 그대로, 후처리 체인의 선형 타깃이면 선형으로). 인스턴스 색이 있으면 \`color\` 대신 그 색을 쓴다.
#import toon

struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) color: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let world = modelMatrix(v) * vec4f(v.position, 1.0);
  var out: VertexOut;
  out.clip = frame.viewProjection * world;
  out.world = world.xyz;
  out.normal = normalMatrix(v) * vertexNormal(v);
  out.color = select(material.color, instanceColor(v), INSTANCE_COLOR);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let n = normalize(input.normal);
  let ndl = dot(n, frame.lightDirection);
  var shaded = input.color * toonShade(ndl, material.shadeEdges, material.shadeLevels);
  let toCamera = normalize(frame.cameraPosition - input.world);
  shaded = mix(shaded, vec3f(1.0), toonRim(n, toCamera, ndl, 0.72, 0.2) * material.rim);
  shaded = mix(shaded, mix(material.paper, vec3f(dot(shaded, vec3f(0.33))), 0.35), material.fade);
  shaded = mix(shaded, vec3f(1.0), material.flash);
  return vec4f(outputFromSrgb(shaded), 1.0);
}
`},b={name:`outline`,params:[{name:`ink`,type:`vec3f`,default:[.05,.05,.08]},{name:`thickness`,type:`f32`,default:2},{name:`recede`,type:`f32`,default:0}],vertex:[`position`],optionalVertex:[`normal`],defines:[`RECEDE`],state:{cull:`front`,castShadow:!1},shader:_},x=g,S=e=>e.defines().some(([e,t])=>e===`DOUBLE_SIDED`&&t!==!1),C=`//#coat`,w=`fn pbrCoat(surface: CoatSurface, input: VertexOut, world: vec3f, normal: vec3f) -> CoatSurface {
  return surface;
}`,T=`//#world`,E=`fn pbrWorld(v: VertexIn) -> vec4f {
  return modelMatrix(v) * vec4f(v.position, 1.0);
}`,D=(e,t)=>v.replace(C,e).replace(T,t),O={name:`pbr`,params:[{name:`baseColor`,type:`vec3f`,default:x.baseColor},{name:`metallic`,type:`f32`,default:x.metallic},{name:`emissive`,type:`vec3f`,default:x.emissive},{name:`roughness`,type:`f32`,default:x.roughness},{name:`sheen`,type:`vec3f`,default:x.sheen},{name:`opacity`,type:`f32`,default:x.opacity},{name:`translucency`,type:`vec3f`,default:x.translucency},{name:`exposure`,type:`f32`,default:x.exposure},{name:`wearWeights`,type:`vec4f`,default:[0,0,0,0]},{name:`sheenRoughness`,type:`f32`,default:x.sheenRoughness},{name:`surface`,type:`f32`,default:x.surface},{name:`metersPerUnit`,type:`f32`,default:x.metersPerUnit},{name:`mapBump`,type:`f32`,default:x.mapBump},{name:`normalScale`,type:`f32`,default:x.normalScale},{name:`alphaTest`,type:`f32`,default:x.alphaTest},{name:`wearEdge`,type:`f32`,default:0},{name:`wearStrength`,type:`f32`,default:x.wearStrength},{name:`wearTile`,type:`f32`,default:x.wearTile},{name:`wearUvScale`,type:`f32`,default:0},{name:`lightScale`,type:`f32`,default:1},{name:`envIntensity`,type:`f32`,default:1},{name:`envMaxLod`,type:`f32`,default:8},{name:`lightMaskMatrix`,type:`mat4x4f`,default:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}],textures:[{name:`map`},{name:`metalRough`},{name:`normalMap`},{name:`wear`},{name:`env`,dimension:`cube`},{name:`lightMask`,sampler:e.linearClamp}],vertex:[`position`],optionalVertex:[`normal`,`uv`,`color`],defines:[`MAP`,`MAP_BUMP`,`METAL_ROUGH_MAP`,`NORMAL_MAP`,`SURFACE`,`WEAR`,`SHEEN`,`TRANSLUCENCY`,`ALPHA_TEST`,`DOUBLE_SIDED`,`ENV_MAP`,`LIGHT_MASK`],state:e=>{let t=e.get(`opacity`),n=S(e)?`none`:`back`;return typeof t==`number`&&t<1?{bucket:`transparent`,blend:`premultiplied`,depthWrite:!1,cull:n}:{cull:n}},shader:D(w,E),depthFragment:{entry:`fsDepth`,when:`ALPHA_TEST`}};function k(e){return{...O,name:e.name,params:[...O.params,...e.params??[]],textures:[...O.textures??[],...e.textures??[]],shader:D(e.coat??w,e.world??E)}}var A=[y,b,O],j=[{name:`hash`,source:l},{name:`noise`,source:u},{name:`color`,source:s},{name:`tone`,source:p},{name:`fog`,source:c},{name:`toon`,source:m},{name:`pbr`,source:d},{name:`surface`,source:f},{name:`wear`,source:h}];function M(e){for(let t of j)e.shaders.register(t,!0);for(let t of A)e.materials.register(t,!0)}export{k as a,n as c,y as i,b as n,o,O as r,i as s,M as t};