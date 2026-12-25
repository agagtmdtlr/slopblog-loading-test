import{r as e}from"./materials-BvKAOieC.js";var t=e=>Number.isInteger(e)?`${e}.0`:`${e}`,n=e(),r=`#import color, fog
fn unpackSrgb(packed: f32) -> vec3f {
  let c = u32(packed + 0.5);
  return vec3f(f32((c >> 16u) & 255u), f32((c >> 8u) & 255u), f32(c & 255u)) / 255.0;
}

// 톤 매핑 → sRGB에서 배경색 안개 → 출력 (DistanceFogFrame.finish)
fn fieldFinish(color: vec3f, dist: f32) -> vec4f {
  let fog = distanceFog(frame.fog, dist);
  return vec4f(outputFromSrgb(mix(toDisplay(color), frame.background, fog)), 1.0);
}
`,i=`#import toon, pbr, surface
const FIELD_BASE = array<vec3f, ${n.length}>(${n.map(e=>`vec3f(${e.base.map(t).join(`, `)})`).join(`, `)});
// (거칠기, 금속성, 표면 무늬 번호(-1 없음, -2 툰), 무리 색 몫)
const FIELD_PARAMS = array<vec4f, ${n.length}>(${n.map(e=>`vec4f(${e.params.map(t).join(`, `)})`).join(`, `)});

// 개체 하나의 선형 색 (FieldMaterialLook.shade). 화면 미분(범프)은 갈래 밖에서 부른다
fn fieldShade(id: i32, clusterSrgb: vec3f, n: vec3f, v: vec3f, worldPos: vec3f, localPos: vec3f, localNormal: vec3f) -> vec3f {
  var bases = FIELD_BASE;
  var rows = FIELD_PARAMS;
  let row = clamp(id, 0, ${n.length-1});
  let params = rows[row];
  let cluster = srgbToLinear(clusterSrgb);
  let isToon = params.z < -1.5;
  let hasPattern = params.z >= 0.0;
  let kind = select(-1, i32(params.z + 0.5), hasPattern);
  let pattern = surfacePattern(kind, localPos * material.patternScale, normalize(localNormal), vec3f(0.0, 1.0, 0.0));
  let roughness = select(params.x, pattern.roughness, hasPattern);
  let metallic = select(params.y, pattern.metallic, hasPattern);
  let base = mix(bases[row], cluster, params.w) * pattern.tone;
  let bumped = surfaceBump(n, worldPos, pattern.height, pattern.bump / material.patternScale);
  let l = frame.lightDirection;
  if (isToon) {
    let ndl = dot(n, l);
    let shade = toonShade(ndl, material.toonEdges, material.toonLevels);
    let ambient = mix(frame.groundColor, frame.skyColor, n.y * 0.5 + 0.5);
    let lit = cluster * (ambient + frame.lightColor * shade);
    return lit + frame.lightColor * material.rim * toonRim(n, v, ndl, material.rimEdge, 0.0);
  }
  let direct = pbrDirect(bumped, v, l, base, metallic, roughness, frame.lightColor);
  let ambient = pbrAmbient(bumped, v, vec3f(0.0, 1.0, 0.0), base, metallic, roughness, frame.skyColor, frame.groundColor);
  return direct + ambient;
}
`,a=`
fn fieldWake(center: vec3f, radius: f32) -> vec3f {
  let width = material.wakeShape.x;
  let toCenter = center - frame.cameraPosition;
  let dist = max(length(toCenter), 1e-4);
  let off = toCenter / dist - material.wakeHover.xyz;
  let rest = max(1.0 - length(off) / width, 0.0);
  var moved = off * (rest * rest * material.wakeShape.y * material.wakeHover.w * dist);
  for (var i = 0; i < 16; i++) {
    let head = material.wakeSegments[i * 3];
    if (head.w <= 0.0) {
      continue;
    }
    let a = material.wakeSegments[i * 3 + 1].xyz;
    let sweep = material.wakeSegments[i * 3 + 2].xyz - a;
    let toHere = center - head.xyz;
    let away = max(length(toHere), 1e-4);
    let p = toHere / away - a;
    let t = clamp(dot(p, sweep) / dot(sweep, sweep), 0.0, 1.0);
    let q = length(p - sweep * t) / width;
    if (q < 1.0) {
      let fade = 1.0 - q * q;
      moved += sweep * (fade * fade * (1.0 - 1.5 * q * q) * head.w * material.wakeShape.z * away);
    }
  }
  moved = moved / (1.0 + radius * 0.15);
  let ratio = length(moved) / max(material.wakeShape.w * dist, 1e-4);
  return moved / sqrt(1.0 + ratio * ratio);
}
`,o=[{name:`time`,type:`f32`,default:0},{name:`spinMax`,type:`f32`,default:0},{name:`wakeHover`,type:`vec4f`,default:[0,0,-1,0]},{name:`wakeShape`,type:`vec4f`,default:[1,0,0,1]},{name:`wakeSegments`,type:`vec4f`,count:48}],s={prefix:`spheres`,shading:i,params:[{name:`toonEdges`,type:`vec2f`,default:[.45,.05]},{name:`toonLevels`,type:`vec3f`,default:[1,.7,.45]},{name:`rim`,type:`f32`,default:0},{name:`rimEdge`,type:`f32`,default:.7},{name:`patternScale`,type:`f32`,default:1}]};function c(e){return{name:`${e.prefix}.sphere`,params:[...o,...e.params],vertex:[`position`],state:{cull:`none`},shader:`${r}${e.shading}${a}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) @interpolate(flat) sphere: vec4f,
  @location(2) @interpolate(flat) color: vec3f,
  @location(3) @interpolate(flat) materialId: f32,
  @location(4) @interpolate(flat) home: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let s = instanceData(v);
  let tag = instanceTag(v);
  let radius = s.w;
  let center = s.xyz + fieldWake(s.xyz, radius);
  let toCamera = frame.cameraPosition - center;
  let dist = length(toCamera);
  let forward = toCamera / dist;
  let helper = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(forward.y) > 0.99);
  let right = normalize(cross(helper, forward));
  let up = cross(forward, right);
  // 윤곽 원뿔이 가운데 평면을 자르는 원의 반지름
  let size = radius * dist / sqrt(dist * dist - radius * radius);
  let world = center + (right * v.position.x + up * v.position.y) * size;
  var out: VertexOut;
  out.clip = select(frame.viewProjection * vec4f(world, 1.0), vec4f(2.0, 2.0, 2.0, 1.0), dist <= radius * 1.001);
  out.world = world;
  out.sphere = vec4f(center, radius);
  out.home = s.xyz;
  out.color = unpackSrgb(tag.x);
  out.materialId = tag.y;
  return out;
}

struct SphereOut {
  @location(0) color: vec4f,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn fs(input: VertexOut) -> SphereOut {
  let cameraPos = frame.cameraPosition;
  let dir = normalize(input.world - cameraPos);
  let oc = cameraPos - input.sphere.xyz;
  let b = dot(oc, dir);
  let c = dot(oc, oc) - input.sphere.w * input.sphere.w;
  let h = b * b - c;
  let t = -b - sqrt(max(h, 0.0));
  let hit = cameraPos + dir * t;
  if (h < 0.0) {
    discard;
  }
  let n = (hit - input.sphere.xyz) / input.sphere.w;
  // 구는 돌지 않으므로 개체 좌표는 가운데에서 본 자리다. 구마다 (밀리기 전 자리로) 옮겨 무늬가 겹치지 않게 한다
  let localPos = hit - input.sphere.xyz + input.home * 0.37;
  let color = fieldShade(i32(input.materialId + 0.5), input.color, n, -dir, hit, localPos, n);
  var out: SphereOut;
  out.color = fieldFinish(color, t);
  let clipHit = frame.viewProjection * vec4f(hit, 1.0);
  out.depth = clipHit.z / clipHit.w;
  return out;
}`}}function l(e){return{name:`${e.prefix}.shape`,params:[...o,...e.params],vertex:[`position`,`normal`],shader:`${r}${e.shading}${a}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) localPos: vec3f,
  @location(3) localNormal: vec3f,
  @location(4) @interpolate(flat) color: vec3f,
  @location(5) @interpolate(flat) materialId: f32,
}

fn rotateByQuat(q: vec4f, v: vec3f) -> vec3f {
  return v + cross(q.xyz, cross(q.xyz, v) + v * q.w) * 2.0;
}

fn spinY(angle: f32, v: vec3f) -> vec3f {
  let c = cos(angle);
  let s = sin(angle);
  return vec3f(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let offset = instanceData(v);
  let rotation = instanceData1(v);
  let tag = instanceTag(v);
  let packed = u32(tag.y + 0.5);
  let spin = f32(packed & 255u) / 255.0;
  let angle = material.time * (spin * 2.0 - 1.0) * material.spinMax;
  let normal = vertexNormal(v);
  let world = offset.xyz + fieldWake(offset.xyz, offset.w) + rotateByQuat(rotation, spinY(angle, v.position)) * offset.w;
  var out: VertexOut;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  out.world = world;
  out.normal = rotateByQuat(rotation, spinY(angle, normal));
  // 개체 자신의 좌표(돌기 전, 월드 단위). 개체마다 옮겨 무늬가 겹치지 않게 한다
  out.localPos = v.position * offset.w + offset.xyz * 0.37;
  out.localNormal = normal;
  out.color = unpackSrgb(tag.x);
  out.materialId = f32(packed >> 8u);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let n = normalize(input.normal);
  let toCamera = frame.cameraPosition - input.world;
  let dist = length(toCamera);
  let color = fieldShade(i32(input.materialId + 0.5), input.color, n, toCamera / dist, input.world, input.localPos, input.localNormal);
  return fieldFinish(color, dist);
}`}}function u(e){return{sphere:c(e),shape:l(e)}}var d=u(s),f=d.sphere,p=d.shape;function m(e,t,n){return e*65536+t*256+n}export{m as i,f as n,u as r,p as t};