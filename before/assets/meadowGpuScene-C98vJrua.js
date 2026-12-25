import{_ as e,a as t,l as n,o as r}from"./geometry-O2mHj6nX.js";import{a as i,i as a,n as o}from"./path-2JS0TCpu.js";import{t as s}from"./merge-BPHnPTtM.js";import{i as c,r as l}from"./scene-DwxAuNh3.js";import{o as u,t as d}from"./wgsl-lwVmW0Xl.js";import{t as f}from"./instanceSet-BD2qvGyG.js";import{t as p}from"./material-DuJKxbEK.js";import{a as m,n as ee,r as te}from"./skyTvs-BaGvZAgm.js";import{r as h}from"./tuning-BhFPPhF7.js";var g={legs:{x:.4,z:.34,length:.26,topRadius:.05,bottomRadius:.028},cabinet:{width:.97,depth:.97},lidThickness:.035,screen:{x:-.12,y:.14,width:.58,height:.46,cornerRadius:.07,bezel:.045,bezelDepth:.035},panel:{x:.33,y:.33,width:.2,height:.15,knobRadius:.026,knobDepth:.035},speaker:{x:.33,y:.05,width:.2,height:.32,slats:8},screenColor:[.035,.05,.055],screenRoughness:.12,trimColor:[.5,.5,.48],trimRoughness:.3,darkColor:[.025,.02,.016],darkRoughness:.85},_=g.cabinet.depth/2,v=-.5+g.legs.length;function ne(){let{x:e,z:t,length:n,topRadius:r,bottomRadius:i}=g.legs,a=-.5+n/2;return[[-e,-t],[e,-t],[-e,t],[e,t]].map(([e,t])=>({center:[e,a,t],length:n,topRadius:r,bottomRadius:i}))}function re(){let{width:e,depth:t}=g.cabinet,n=g.lidThickness,r=.5-n,i=[{center:[0,(v+r)/2,0],size:[e,r-v,t]},{center:[0,.5-n/2,0],size:[1,n,1]}],a=g.speaker,o=a.height/a.slats;for(let e=0;e<a.slats;e++){let t=a.y-a.height/2+o*(e+.5);i.push({center:[a.x,t,_+.016],size:[a.width+.01,o*.35,.02]})}return i}function ie(){let{panel:e,speaker:t}=g;return[{center:[e.x,e.y,_+.006],size:[e.width,e.height,.012]},{center:[t.x,t.y,_+.004],size:[t.width,t.height,.008]}]}function ae(){let{x:e,y:t,width:n,knobDepth:r}=g.panel,i=_+.012+r/2;return[[e-n/4,t,i],[e+n/4,t,i]]}function y(){return{bezelBack:_,glass:_+.008}}function b(e,t,n,r=8){let i=Math.min(n,e/2,t/2),a=e/2-i,o=t/2-i,s=[[a,-o,-Math.PI/2],[a,o,0],[-a,o,Math.PI/2],[-a,-o,Math.PI]],c=[];for(let[e,t,n]of s)for(let a=0;a<=r;a++){let o=n+Math.PI/2*(a/r);c.push([e+i*Math.cos(o),t+i*Math.sin(o)])}return c}function x(e){let t=e.map(([e,t])=>(t&&e.translate(t[0],t[1],t[2]),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e));return s(t)}var S=({center:e,size:n})=>[t({width:n[0],height:n[1],depth:n[2]}),e],C=e=>new o(e);function oe({legs:e=!0}={}){let{x:t,y:r,width:o,height:s,cornerRadius:c,bezel:l,bezelDepth:u}=g.screen,d=x([...re().map(S),...(e?ne():[]).map(({center:e,length:t,topRadius:r,bottomRadius:i})=>[n({radiusTop:r,radiusBottom:i,height:t,radialSegments:16}),e])]),f=C(b(o+2*l,s+2*l,c+l));f.holes.push(C(b(o,s,c)));let{knobRadius:p,knobDepth:m}=g.panel;return{wood:d,trim:x([[a(f,{depth:u,bevelEnabled:!1,curveSegments:8}),[t,r,y().bezelBack]],...ae().map(e=>[n({radiusTop:p,radiusBottom:p,height:m,radialSegments:16}).rotateX(Math.PI/2),e])]),dark:x(ie().map(S)),screen:x([[i(C(b(o,s,c))),[t,r,y().glass]]])}}var w=h.rain,T={get count(){return w.count},get radius(){return w.radius},get below(){return w.below},get above(){return w.above},get fallSpeed(){return w.fallSpeed},get fallJitter(){return w.fallJitter},get drift(){return w.drift},get streakSeconds(){return w.streakSeconds},get width(){return w.width},get opacity(){return w.opacity},get brighten(){return w.brighten}};function se(e){let[t,n]=T.drift,r=t+(n-t)*e.strength;return[e.direction[0]*r,-T.fallSpeed,e.direction[1]*r]}var E={spacing:1.25,size:240};function ce(){let{size:e}=E,t=e+1,n=e/2,r=new Float32Array(t*t*2);for(let i=0;i<=e;i++)for(let a=0;a<=e;a++)r.set([a-n,i-n],(i*t+a)*2);let i=new Uint32Array(e*e*6),a=0;for(let n=0;n<e;n++)for(let r=0;r<e;r++){let e=n*t+r;i.set([e,e+t,e+1,e+1,e+t,e+t+1],a),a+=6}return{positions:r,indices:i}}var D=h.grass,O=[{spacing:.13,size:320,ahead:15,band:[-2,-1,16,21],widthScale:1},{spacing:.4,size:260,ahead:40,band:[16,21,46,54],widthScale:2.6},{spacing:1,size:220,ahead:90,band:[46,54,110,130],widthScale:6}];function le(){let e=[];for(let t=0;t<5;t++){let n=t/5;e.push(-.5,n,0,.5,n,0)}e.push(0,1,0);let t=[];for(let e=0;e<4;e++){let n=e*2;t.push(n,n+1,n+2,n+1,n+3,n+2)}return t.push(8,9,10),{positions:new Float32Array(e),indices:new Uint16Array(t)}}function ue(e,t,n){return[Math.round((t[0]+n[0]*e.ahead)/e.spacing),Math.round((t[2]+n[1]*e.ahead)/e.spacing)]}function de(e,t){let n=t[0]-e[0],r=t[2]-e[2],i=Math.hypot(n,r)||1;return[n/i,r/i]}function fe(e,t){let n=[0,1,2].map(n=>e[n]*(t.lightColor[n]/Math.PI+(t.groundColor[n]*.4+t.skyColor[n]*.6))),r=.2126*n[0]+.7152*n[1]+.0722*n[2],i=e=>r+(e-r)*D.saturation;return[i(n[0]),i(n[1]),i(n[2])]}var pe=.1,me=new Float32Array([-1,0,1,0,1,1,-1,0,1,1,-1,1]),k=class{fall=0;drift=[0,0];velocity=[0,0,0];lastTime;advance(e){let t=this.lastTime===void 0?0:Math.max(0,Math.min(pe,e.time-this.lastTime));this.lastTime=e.time;let n=se(e),r=T.radius*2,i=T.below+T.above;this.fall=(this.fall+T.fallSpeed*t)%(i*60),this.drift[0]=(this.drift[0]+n[0]*t)%r,this.drift[1]=(this.drift[1]+n[2]*t)%r,this.velocity=n}static color(e){let t=T.brighten;return[e[0]+(1-e[0])*t,e[1]+(1-e[1])*t,e[2]+(1-e[2])*t]}},A=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]],he=new Float32Array(A.flatMap(([e,t])=>[e,t*2-1]));function ge(e){let t=[{points:e.bolt,weight:1},...e.branches.map(e=>({points:e,weight:0}))],n=[],r=[],i=[],a=[],o=[];for(let e of[1,0])for(let s of t)for(let t=0;t+1<s.points.length;t++)for(let[c,l]of A)n.push(...s.points[t]),r.push(...s.points[t+1]),i.push(c,l),a.push(s.weight),o.push(e);return{start:new Float32Array(n),end:new Float32Array(r),corner:new Float32Array(i),weight:new Float32Array(a),glow:new Float32Array(o)}}var j=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,_e=([e,t,n])=>[j(e),j(t),j(n)],M=(v+.5)/2,ve=(()=>{let{x:e,y:t}=g.screen;return[e,t-M,y().glass]})(),ye=[g.screen.width/2,g.screen.height/2],be=[0,.5-M,0];function xe(){let e=[];for(let t=0;t<24;t++){let n=(t/24)**2,r=((t+1)/24)**2;e.push(-1,n,1,n,1,r,-1,n,1,r,-1,r)}return new Float32Array(e)}var Se=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),Ce=()=>[h.skyTv.bodyColor,h.skyTv.trimColor,h.skyTv.darkColor,g.screenColor],N=e=>{let t=`${e}`;return/[.e]/.test(t)?t:`${t}.0`},P=`#import color, hash, fog
const MEADOW_PI = ${N(Math.PI)};

fn meadowAaStep(edge: f32, x: f32) -> f32 {
  let w = max(fwidth(x), 1e-4);
  return smoothstep(edge - w, edge + w, x);
}

fn meadowToonDiffuse(x: f32) -> f32 {
  return dot(vec3f(0.4, 0.35, 0.25), vec3f(meadowAaStep(0.06, x), meadowAaStep(0.32, x), meadowAaStep(0.68, x)));
}

// 흐린 날 빛을 받는 툰 음영 (선형): 해 빛의 툰 단계 + 땅 0.4·하늘 0.6 둘레 빛
fn meadowToonLit(albedo: vec3f, n: vec3f) -> vec3f {
  let NoL = max(dot(n, frame.lightDirection), 0.0);
  let ambient = frame.groundColor * 0.4 + frame.skyColor * 0.6;
  return albedo * (frame.lightColor / MEADOW_PI * meadowToonDiffuse(NoL) + ambient);
}

fn meadowFog(dist: f32) -> f32 {
  return distanceFog(frame.fog, dist);
}

// 선형 색을 톤 매핑해 sRGB로 만들고 거리 안개와 섞어 낸다 (DistanceFogFrame.finish)
fn meadowFinish(color: vec3f, dist: f32, fogScale: f32) -> vec4f {
  let fog = meadowFog(dist) * fogScale;
  return vec4f(outputFromSrgb(mix(toDisplay(color), frame.background, fog)), 1.0);
}

// 화면 출력값(sRGB)을 낸다 (DistanceFogFrame.emit)
fn meadowEmit(srgb: vec3f, alpha: f32) -> vec4f {
  return vec4f(outputFromSrgb(srgb), alpha);
}

fn rotateByQuat(q: vec4f, v: vec3f) -> vec3f {
  return v + cross(q.xyz, cross(q.xyz, v) + v * q.w) * 2.0;
}
`,F=(()=>{let e=m.curvature,t=m.swells.map(([e,t,n,r,i])=>{let a=2*Math.PI/t;return`  h = h + sin((p.x * ${N(Math.cos(n))} + p.y * ${N(Math.sin(n))} - time * ${N(r)}) * ${N(a)} + ${N(i)}) * ${N(e)};`}).join(`
`),n=m.waves.map(([e,t,n,r])=>`  h = h + sin(p.x * ${N(t)} + p.y * ${N(n)} + ${N(r)}) * ${N(e)};`).join(`
`),{start:r,end:i,height:a}=m.rim;return`
const MEADOW_CURVATURE = ${N(e)};

fn meadowSwell(p: vec2f, time: f32) -> f32 {
  var h = 0.0;
${t}
  return h * material.swellStrength;
}

fn meadowHeight(p: vec2f) -> f32 {
  var h = 0.0;
${n}
  let s = smoothstep(${N(r)}, ${N(i)}, length(p));
  return h + s * s * ${N(a)};
}

fn meadowSurface(p: vec2f) -> f32 {
  return meadowHeight(p) + meadowSwell(p, material.swellTime);
}

// 수평 좌표 p, 지금 너울 위의 점을 위쪽으로 lift만큼 띄운 자리
fn meadowPoint(p: vec2f, lift: f32) -> vec3f {
  let R = MEADOW_CURVATURE;
  let q = dot(p, p) / (R * R);
  let s = sqrt(max(1.0 - q, 0.0));
  let h = meadowSurface(p) + lift;
  return vec3f(p.x * (h / R + 1.0), h * s - q * R / (s + 1.0), p.y * (h / R + 1.0));
}
`})(),I=[{name:`swellTime`,type:`f32`},{name:`swellStrength`,type:`f32`,default:1}],L={name:`meadow.ground`,params:[...I,{name:`gridCenter`,type:`vec2f`},{name:`spacing`,type:`f32`,default:1},{name:`albedo`,type:`vec3f`},{name:`saturation`,type:`f32`,default:1}],vertex:[`position`],state:{castShadow:!1},shader:`${P}${F}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let xz = (material.gridCenter + v.position.xy) * material.spacing;
  let world = meadowPoint(xz, 0.0);
  // 이웃 높이 차로 법선을 구한다. 땅이 이루는 구는 아주 커서 이 범위에서는 위쪽을 +Y로 본다
  let e = material.spacing;
  let hx = meadowSurface(xz + vec2f(e, 0.0)) - meadowSurface(xz - vec2f(e, 0.0));
  let hz = meadowSurface(xz + vec2f(0.0, e)) - meadowSurface(xz - vec2f(0.0, e));
  var out: VertexOut;
  out.normal = normalize(vec3f(-hx, e * 2.0, -hz));
  out.world = world;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let color = meadowToonLit(material.albedo, normalize(input.normal));
  return meadowFinish(adjustSaturation(color, material.saturation), length(frame.cameraPosition - input.world), 1.0);
}
`},R=(e,t)=>`vec2f(pcg2d(vec2u(${e}) + vec2u(${t*7919}u, ${t*104729}u))) * (1.0 / 4294967296.0)`,z={name:`meadow.grass`,params:[...I,{name:`band`,type:`vec4f`},{name:`height`,type:`vec4f`},{name:`pusher`,type:`vec4f`},{name:`rootColor`,type:`vec3f`},{name:`ringSize`,type:`f32`,default:1},{name:`tipColor`,type:`vec3f`},{name:`spacing`,type:`f32`,default:1},{name:`fadeColor`,type:`vec3f`},{name:`widthScale`,type:`f32`,default:1},{name:`cameraForward`,type:`vec2f`,default:[0,-1]},{name:`gridCenter`,type:`vec2f`},{name:`width`,type:`vec2f`},{name:`colorFade`,type:`vec2f`},{name:`windDir`,type:`vec2f`,default:[1,0]},{name:`tallChance`,type:`f32`},{name:`pushReach`,type:`f32`},{name:`saturation`,type:`f32`,default:1},{name:`time`,type:`f32`},{name:`windStrength`,type:`f32`},{name:`gustTravel`,type:`f32`}],vertex:[`position`],state:{cull:`none`,castShadow:!1},shader:`${P}${F}
const MAX_BEND = 1.35;
const DRY_TINT = vec3f(1.2, 1.05, 0.7);
const COOL_TINT = vec3f(0.8, 1.0, 1.05);
const FLOWER_WHITE = vec3f(0.95, 0.93, 0.88);
const FLOWER_YELLOW = vec3f(1.0, 0.75, 0.08);
const FLOWER_PINK = vec3f(0.95, 0.38, 0.62);

struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) up: vec3f,
  @location(3) t: f32,
  @location(4) seed: f32,
  @location(5) gust: f32,
  @location(6) pressed: f32,
  @location(7) flower: f32,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let size = i32(material.ringSize + 0.5);
  let index = i32(v.instanceIndex);
  let i = index % size;
  let j = index / size;
  let cell = vec2i(material.gridCenter) + vec2i(i, j) - (size / 2);
  let r0 = ${R(`cell`,1)};
  let r1 = ${R(`cell`,2)};
  let r2 = ${R(`cell`,3)};
  let xz = (vec2f(cell) + r0) * material.spacing;

  // 카메라 뒤는 보이지 않고, 격자 몫 밖의 칸은 그리지 않는다
  let fromCamera = xz - frame.cameraPosition.xz;
  let behind = dot(fromCamera, material.cameraForward) < -3.0;
  let dist = length(fromCamera);
  let band = material.band;
  let share = smoothstep(band.x, band.y, dist) * (1.0 - smoothstep(band.z, band.w, dist));
  let hidden = behind || r1.x >= share;

  let seed = r1.y;
  let yaw = r2.x * ${N(2*Math.PI)};
  let normalHeight = mix(material.height.x, material.height.y, r1.y);
  let tallHeight = mix(material.height.z, material.height.w, r1.y);
  let height = select(normalHeight, tallHeight, r2.y < material.tallChance) * (1.0 - smoothstep(material.colorFade.x, material.colorFade.y + 10.0, dist) * 0.7);
  let width = mix(material.width.x, material.width.y, r0.x) * material.widthScale;

  let root = meadowPoint(xz, -0.06);
  let up = normalize(vec3f(root.x, root.y + MEADOW_CURVATURE, root.z));
  let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(up.y) < 0.9);
  let e1 = normalize(cross(helper, up));
  let e2 = cross(up, e1);
  let side = e1 * cos(yaw) + e2 * sin(yaw);
  let facing = cross(side, up);

  // 바람 방향 (접평면에 맞춘다)
  let wind3 = vec3f(material.windDir.x, 0.0, material.windDir.y);
  let windDir = normalize(wind3 - up * dot(wind3, up));

  // 돌풍 띠: 바람 방향으로 나아가는 물결 두 겹
  let perp = vec2f(-material.windDir.y, material.windDir.x);
  let along = dot(xz, material.windDir) - material.gustTravel;
  let across = dot(xz, perp);
  let wave = sin(along * 0.11 + sin(across * 0.045 + material.gustTravel * 0.02) * 1.6) + sin(along * 0.23 + across * 0.07 + seed * 0.8) * 0.5;
  let gust = smoothstep(0.1, 1.3, wave) * material.windStrength;

  let sway = sin(material.time * (seed * 1.6 + 2.3) + seed * 40.0 + dot(xz, vec2f(0.9, 0.75)) * 1.4);
  let lean = material.windStrength * 0.38 + gust * 0.85 + sway * (material.windStrength * 0.2 + 0.06 + gust * 0.25);
  var bend = windDir * lean + facing * (seed - 0.5) * 0.5;

  // 몸이 지나가면 잎이 바깥으로 눕는다
  var pressed = 0.0;
  let pusher = material.pusher;
  if (pusher.w > 0.0) {
    let d = root - pusher.xyz;
    let vertical = dot(d, up);
    let flat = d - up * vertical;
    let r = length(flat);
    let s = (1.0 - smoothstep(pusher.w * 0.35, pusher.w * material.pushReach, r)) * (1.0 - smoothstep(pusher.w * 1.2, pusher.w * 2.2, abs(vertical)));
    if (s > 0.0) {
      bend = bend + select(side, flat / r, r > 1e-3) * s * 1.6;
      pressed = s;
    }
  }

  let m = min(length(bend), MAX_BEND);
  let bendDir = select(facing, normalize(bend), length(bend) > 1e-4);

  // 곡률이 일정한 호
  let t = v.position.y;
  let mt = m * t;
  let rise = select(t, sin(mt) / m, m > 1e-3);
  let outward = select(0.0, (1.0 - cos(mt)) / m, m > 1e-3);
  let spine = root + (up * rise + bendDir * outward) * height;
  let taper = width * (1.0 - t * t * 0.85);
  let world = spine + side * v.position.x * taper;

  let tangent = up * cos(mt) + bendDir * sin(mt);
  let r3 = ${R(`cell`,4)};
  var out: VertexOut;
  out.normal = normalize(cross(side, tangent));
  out.up = up;
  out.world = world;
  out.t = t;
  out.seed = seed;
  out.gust = gust;
  out.pressed = pressed;
  out.flower = select(0.0, floor(r3.y * 3.0) + 1.0, r3.x < 0.012);
  out.clip = select(frame.viewProjection * vec4f(world, 1.0), vec4f(2.0, 2.0, 2.0, 1.0), hidden);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let p = input.world.xz;
  let patchA = sin(p.x * 0.07 + 0.4) * sin(p.y * 0.06 - 1.2) + sin((p.x + p.y) * 0.13) * 0.5;
  let patchB = sin(p.x * 0.045 - p.y * 0.08 + 2.0);

  var green = mix(material.rootColor, material.tipColor, pow(smoothstep(0.0, 1.0, input.t), 1.7));
  green = green * (input.seed * 0.36 + 0.82);
  green = green * mix(vec3f(1.0), DRY_TINT, smoothstep(0.4, 1.3, patchA) * 0.7);
  green = green * mix(vec3f(1.0), COOL_TINT, smoothstep(0.3, 1.0, patchB) * 0.6);
  let flower = select(select(FLOWER_PINK, FLOWER_YELLOW, input.flower < 2.5), FLOWER_WHITE, input.flower < 1.5);
  let bloom = smoothstep(0.82, 0.9, input.t) * select(0.0, 1.0, input.flower > 0.5);
  var albedo = mix(green, flower, bloom);
  albedo = albedo * mix(0.4, 1.0, smoothstep(0.0, 0.7, input.t));
  albedo = albedo * (1.0 - input.pressed * 0.3);

  // 잎은 얇으므로 면 법선과 위쪽을 섞어 둥근 덤불처럼 빛을 받게 한다
  let V = normalize(frame.cameraPosition - input.world);
  let n = normalize(input.normal);
  let faced = select(n, -n, dot(n, V) < 0.0);
  let N = normalize(mix(input.up, faced, 0.35));
  let L = frame.lightDirection;

  let NoL = max(dot(N, L), 0.0);
  var color = albedo / MEADOW_PI * frame.lightColor * meadowToonDiffuse(NoL);
  color = color + albedo * mix(frame.groundColor, frame.skyColor, 0.6);

  // 역광: 해를 마주 보면 잎 끝이 비쳐 빛난다
  let back = pow(max(dot(-V, L), 0.0), 4.0) * smoothstep(0.4, 1.0, input.t);
  color = color + material.tipColor * frame.lightColor * back * 0.1;

  // 돌풍이 지나는 잎은 옅은 면이 반짝인다
  let sheen = input.gust * smoothstep(0.3, 1.0, input.t);
  color = color + mix(material.tipColor, frame.skyColor, 0.5) * sheen * 0.3;

  let gray = adjustSaturation(color, material.saturation);
  let far = smoothstep(material.colorFade.x, material.colorFade.y, length(input.world.xz - frame.cameraPosition.xz));
  return meadowFinish(mix(gray, material.fadeColor, far), length(frame.cameraPosition - input.world), 1.0);
}
`},B={name:`meadow.giant`,params:[{name:`albedo`,type:`vec3f`},{name:`haze`,type:`vec2f`},{name:`fadeOut`,type:`vec2f`}],vertex:[`position`,`normal`],state:{castShadow:!1},shader:`${P}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let ar = instanceData(v);
  let iA = ar.xyz;
  let radius = ar.w;
  let iB = instanceData1(v).xyz;
  let axis = iB - iA;
  let len = length(axis);
  let Y = select(vec3f(0.0, 1.0, 0.0), axis / len, len > 1e-5);
  let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(Y.y) < 0.95);
  let X = normalize(cross(helper, Y));
  let Z = cross(X, Y);
  let p = v.position;
  // 반구는 늘이지 않는다: 위 반구는 끝점 b 위로, 아래 반구는 a 아래로, 가운데 원기둥만 마디 길이로
  let along = select(select((p.y + 0.5) * len, (p.y + 0.5) * radius, p.y < -0.5), len + (p.y - 0.5) * radius, p.y > 0.5);
  let world = iA + X * (p.x * radius) + Z * (p.z * radius) + Y * along;
  let n = vertexNormal(v);
  var out: VertexOut;
  out.normal = X * n.x + Y * n.y + Z * n.z;
  out.world = world;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let lit = toDisplay(meadowToonLit(material.albedo, normalize(input.normal)));
  let range = frame.fog;
  let d = length(frame.cameraPosition - input.world);
  let inFog = smoothstep(range.x, range.y, d) * material.haze.x + smoothstep(range.y, material.fadeOut.x, d) * (material.haze.y - material.haze.x);
  let fog0 = select(0.0, inFog, range.y > range.x);
  let fog = mix(fog0, 1.0, smoothstep(material.fadeOut.x, material.fadeOut.y, d));
  return meadowEmit(mix(lit, frame.background, fog), 1.0);
}
`},V=`
const SCREEN_CENTER = vec3f(${ve.map(N).join(`, `)});
const SCREEN_HALF = vec2f(${ye.map(N).join(`, `)});
const STRING_ATTACH = vec3f(${be.map(N).join(`, `)});

struct SkyTvInstance {
  position: vec3f,
  scale: f32,
  rotation: vec4f,
  tint: f32,
  phase: f32,
}

// 인스턴스: instanceData (자리 xyz, 크기), instanceData1 (사원수), instanceTag (몸통 색 몫, 위상)
fn skyTvInstance(v: VertexIn) -> SkyTvInstance {
  let d = instanceData(v);
  let tag = instanceTag(v);
  return SkyTvInstance(d.xyz, d.w, instanceData1(v), tag.x, tag.y);
}

// 위아래로 둥실거리는 높이. 크기가 클수록 느리다
fn tvBob(time: f32, scale: f32, phase: f32) -> f32 {
  return sin(time * ((1.0 / (scale * 0.2 + 0.6)) * 0.9) + phase) * scale * ${N(.0875)};
}

// 텔레비전마다 송출되는 화면의 빛 (선형 RGB). phase는 0~2π
fn tvSignal(time: f32, phase: f32) -> vec3f {
  let k = time * (sinHash(phase * 7.1) * 0.2 + 0.15) + phase * 3.0;
  let id = floor(k);
  let fr = fract(k);
  let h = sinHash(id * 1.37 + phase * 19.3);
  let hue = select(select(select(vec3f(1.0, 0.68, 0.42), vec3f(0.4, 0.95, 0.85), h < 0.82), vec3f(0.82, 0.88, 1.0), h < 0.62), vec3f(0.42, 0.6, 1.0), h < 0.35);
  let level = sinHash(id * 2.71 + phase * 5.3) * 0.6 + 0.4;
  let cut = smoothstep(0.0, 0.02, fr) * (1.0 - smoothstep(0.99, 1.0, fr));
  let flicker = sin(time * 47.0 + phase * 13.0) * sin(time * 11.0 + phase * 3.0) * 0.07 + 0.93;
  return hue * level * cut * flicker;
}
`,H={name:`meadow.skyTv`,params:[{name:`bodyColor`,type:`vec3f`},{name:`time`,type:`f32`},{name:`trimColor`,type:`vec3f`},{name:`saturation`,type:`f32`,default:1},{name:`darkColor`,type:`vec3f`},{name:`screenGlow`,type:`f32`},{name:`screenColor`,type:`vec3f`},{name:`spill`,type:`f32`}],vertex:[`position`,`normal`,`uv1`],state:{castShadow:!1},shader:`${P}${V}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) color: vec3f,
  @location(3) screen: f32,
  @location(4) local: vec3f,
  @location(5) localNormal: vec3f,
  @location(6) phase: f32,
  @location(7) signal: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let tv = skyTvInstance(v);
  let part = vertexUv1(v).x;
  let bob = tvBob(material.time, tv.scale, tv.phase);
  let normal = vertexNormal(v);
  let world = tv.position + rotateByQuat(tv.rotation, v.position * tv.scale) + vec3f(0.0, bob, 0.0);
  let partColor = select(select(select(material.screenColor, material.darkColor, part < 2.5), material.trimColor, part < 1.5), material.bodyColor, part < 0.5);
  var out: VertexOut;
  out.world = world;
  out.normal = rotateByQuat(tv.rotation, normal);
  // 몸통 색만 텔레비전마다 조금씩 다르다
  out.color = partColor * select(1.0, tv.tint, part < 0.5);
  out.screen = step(2.5, part);
  out.local = v.position;
  out.localNormal = normal;
  out.phase = tv.phase;
  out.signal = tvSignal(material.time, tv.phase);
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let isScreen = input.screen > 0.5;
  let V = normalize(frame.cameraPosition - input.world);
  let n0 = normalize(input.normal);
  let N = select(n0, -n0, dot(n0, V) < 0.0);
  let L = frame.lightDirection;

  let albedo = input.color;
  let NoL = max(dot(N, L), 0.0);
  var color = albedo / MEADOW_PI * frame.lightColor * meadowToonDiffuse(NoL);
  color = color + albedo * mix(frame.groundColor, frame.skyColor, 0.6);
  // 검은 플라스틱의 광택: 흐린 하늘 반사와 빛 쪽의 또렷한 하이라이트
  let NoV = max(dot(N, V), 0.0);
  let fresnel = pow(1.0 - NoV, 5.0) * 0.96 + 0.04;
  let gloss = select(1.0, 0.6, isScreen);
  color = color + frame.skyColor * fresnel * 0.55 * gloss;
  let H = normalize(L + V);
  let hx = pow(max(dot(N, H), 0.0), 48.0);
  let highlight = meadowAaStep(0.5, hx);
  color = color + frame.lightColor * highlight * 0.05 * gloss;

  let base = adjustSaturation(color, material.saturation);

  // 방송 화면: 장면 빛에 그림 얼룩, 주사선, 잡음, 흘러내리는 띠, 가장자리 어둡게
  let local = input.local;
  let uv = (local.xy - SCREEN_CENTER.xy) / SCREEN_HALF;
  let cell = floor(local.xy * 90.0);
  let frameNo = floor(material.time * 14.0 + input.phase * 10.0);
  let noise = sinHash2(cell + frameNo);
  let band = smoothstep(0.85, 1.0, sin(local.y * 9.0 + material.time * 1.3 + input.phase));
  let picture = sin(uv.x * 2.6 + input.phase * 4.0 + material.time * 0.4) * sin(uv.y * 2.1 - input.phase * 2.0 - material.time * 0.25) * 0.25 + 0.75;
  let scan = sin(local.y * 520.0) * 0.18 + 0.82;
  let vignette = 1.0 - dot(uv * uv, vec2f(0.7, 0.9)) * 0.35;
  let screenColor = base * 0.4 + input.signal * material.screenGlow * picture * scan * vignette * (noise * 0.2 + 0.8) + input.signal * band * 0.25;

  // 화면 빛이 앞면에 번진다
  let outside = max(abs(local.xy - SCREEN_CENTER.xy) - SCREEN_HALF, vec2f(0.0));
  let falloff = exp(length(outside) * -12.0);
  let front = smoothstep(SCREEN_CENTER.z - 0.05, SCREEN_CENTER.z, local.z);
  let toScreen = normalize(vec3f(SCREEN_CENTER.xy, SCREEN_CENTER.z + 0.08) - local);
  let facing = max(dot(normalize(input.localNormal), toScreen), 0.0) * 0.75 + 0.25;
  let bodyColor = base + input.signal * material.spill * falloff * front * facing;

  return meadowFinish(select(bodyColor, screenColor, isScreen), length(frame.cameraPosition - input.world), select(1.0, 0.8, isScreen));
}
`},U={name:`meadow.skyTvGlow`,params:[{name:`time`,type:`f32`},{name:`glow`,type:`f32`}],vertex:[`position`],state:{bucket:`transparent`,blend:`additive`,depthWrite:!1,cull:`none`,castShadow:!1},shader:`${P}${V}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) strength: f32,
  @location(2) dist: f32,
  @location(3) signal: vec3f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let corner = v.position.xy;
  let tv = skyTvInstance(v);
  let center = tv.position + rotateByQuat(tv.rotation, (SCREEN_CENTER + vec3f(0.0, 0.0, 0.06)) * tv.scale) + vec3f(0.0, tvBob(material.time, tv.scale, tv.phase), 0.0);
  let toCamera = normalize(frame.cameraPosition - center);
  let screenNormal = rotateByQuat(tv.rotation, vec3f(0.0, 0.0, 1.0));
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), toCamera));
  let up = cross(toCamera, right);
  let size = tv.scale * 1.5;
  let world = center + (right * corner.x + up * corner.y * 0.85) * size;
  var out: VertexOut;
  out.uv = corner;
  out.strength = smoothstep(-0.15, 0.8, dot(screenNormal, toCamera));
  out.dist = length(frame.cameraPosition - center);
  out.signal = tvSignal(material.time, tv.phase);
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let r2 = dot(input.uv, input.uv);
  let falloff = max(exp(r2 * -3.2) - ${N(Math.exp(-3.2))}, 0.0);
  let fog = meadowFog(input.dist);
  let glow = input.signal * falloff * input.strength * material.glow * (1.0 - fog * 0.7);
  if (max(glow.r, max(glow.g, glow.b)) < 0.002) {
    discard;
  }
  return meadowEmit(glow, 1.0);
}
`},W={name:`meadow.skyTvString`,params:[{name:`stringColor`,type:`vec3f`},{name:`time`,type:`f32`},{name:`stringLength`,type:`f32`},{name:`stringWidth`,type:`f32`},{name:`stringMinPixels`,type:`f32`},{name:`pixelSize`,type:`f32`,default:.001}],vertex:[`position`],state:{bucket:`transparent`,blend:`alpha`,depthWrite:!1,cull:`none`,castShadow:!1},shader:`${P}${V}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) across: f32,
  @location(2) coverage: f32,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let corner = v.position.xy;
  let tv = skyTvInstance(v);
  let attach = tv.position + rotateByQuat(tv.rotation, STRING_ATTACH * tv.scale) + vec3f(0.0, tvBob(material.time, tv.scale, tv.phase), 0.0);
  let up = vec3f(0.0, 1.0, 0.0);
  let center = attach + up * (corner.y * material.stringLength);
  let toCamera = frame.cameraPosition - center;
  let dist = length(toCamera);
  let side = normalize(cross(up, toCamera / max(dist, 1e-4)));
  let minWidth = material.stringMinPixels * material.pixelSize * dist;
  let width = max(material.stringWidth, minWidth);
  let world = center + side * (corner.x * width * 0.5);
  var out: VertexOut;
  out.world = world;
  out.across = corner.x;
  out.coverage = material.stringWidth / width;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let color = linearToSrgb(material.stringColor * (frame.skyColor + frame.lightColor / MEADOW_PI));
  let fogged = mix(color, frame.background, meadowFog(length(frame.cameraPosition - input.world)));
  let edge = 1.0 - smoothstep(0.4, 1.0, abs(input.across));
  return meadowEmit(fogged, edge * sqrt(clamp(input.coverage, 0.0, 1.0)));
}
`},G={name:`meadow.rain`,params:[{name:`boxMin`,type:`vec3f`},{name:`fall`,type:`f32`},{name:`boxSize`,type:`vec3f`},{name:`fallJitter`,type:`f32`},{name:`velocity`,type:`vec3f`},{name:`streakSeconds`,type:`f32`},{name:`color`,type:`vec3f`},{name:`width`,type:`f32`},{name:`drift`,type:`vec2f`},{name:`opacity`,type:`f32`}],vertex:[`position`],state:{bucket:`transparent`,blend:`alpha`,depthWrite:!1,cull:`none`,castShadow:!1},shader:`${P}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) alpha: f32,
  @location(1) across: f32,
}

fn floorMod(x: vec3f, y: vec3f) -> vec3f {
  return x - y * floor(x / y);
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let corner = v.position.xy;
  let id = v.instanceIndex;
  let seed = vec3f(pcg3d(vec3u(id, id * 7u + 3u, 1898u))) / 4294967296.0;
  // 떨어지는 빠르기 몫은 1/60 단위로 끊는다
  let jitter = fract(seed.x * 37.0 + seed.z * 11.0) * 2.0 - 1.0;
  let speed = floor(jitter * material.fallJitter * 60.0 + 0.5) / 60.0 + 1.0;

  let raw = seed * material.boxSize + vec3f(material.drift.x, -(material.fall * speed), material.drift.y);
  let origin = frame.cameraPosition + material.boxMin;
  let local = floorMod(raw - origin, material.boxSize);
  let head = origin + local;

  let velocity = vec3f(material.velocity.x, material.velocity.y * speed, material.velocity.z);
  let tail = head - velocity * material.streakSeconds;
  var world = mix(head, tail, corner.y);

  let toCamera = frame.cameraPosition - head;
  let dist = length(toCamera);
  let sideRaw = cross(velocity, toCamera);
  let side = sideRaw / max(length(sideRaw), 1e-4);
  let widen = dist * 0.03 + 1.0;
  world = world + side * corner.x * material.width * widen;

  // 카메라 바로 앞과 상자 가장자리·위아래의 줄기는 흐리게
  let horizontal = length(head.xz - frame.cameraPosition.xz);
  let radius = material.boxSize.x * 0.5;
  var out: VertexOut;
  out.alpha = smoothstep(1.5, 5.0, dist) * (1.0 - smoothstep(radius * 0.5, radius * 0.95, horizontal)) * smoothstep(0.0, 4.0, local.y)
    * (1.0 - smoothstep(material.boxSize.y - 6.0, material.boxSize.y, local.y)) / widen;
  out.across = corner.x;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let alpha = material.opacity * input.alpha * (1.0 - input.across * input.across);
  if (alpha < 0.003) {
    discard;
  }
  return meadowEmit(material.color, alpha);
}
`},K=[{name:`color`,type:`vec3f`},{name:`flash`,type:`f32`},{name:`center`,type:`vec3f`},{name:`size`,type:`f32`},{name:`width`,type:`vec2f`},{name:`glow`,type:`f32`}],q={bucket:`transparent`,blend:`additive`,depthWrite:!1,cull:`none`,castShadow:!1},J={name:`meadow.bolt`,params:[...K],vertex:[`position`,`normal`,`uv`,`uv1`],state:q,shader:`${P}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) across: f32,
  @location(1) glow: f32,
  @location(2) weight: f32,
  @location(3) dist: f32,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let start = v.position;
  let end = vertexNormal(v);
  let corner = vertexUv(v);
  let tag = vertexUv1(v);
  var world = mix(start, end, corner.y);
  let toCamera = frame.cameraPosition - world;
  let sideRaw = cross(end - start, toCamera);
  let side = sideRaw / max(length(sideRaw), 1e-4);
  let width = mix(material.width.x, material.width.y, tag.y) * mix(0.55, 1.0, tag.x);
  world = world + side * corner.x * width;
  var out: VertexOut;
  out.across = corner.x;
  out.glow = tag.y;
  out.weight = tag.x;
  out.dist = length(toCamera);
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let edge = 1.0 - input.across * input.across;
  let core = edge * edge;
  let halo = edge * edge * edge * 0.22;
  let shape = mix(core, halo, input.glow);
  let tint = mix(vec3f(1.0), material.color, input.glow * 0.8 + 0.2);
  let light = tint * shape * material.flash * mix(0.6, 1.0, input.weight) * (1.0 - meadowFog(input.dist) * 0.35);
  if (max(light.r, max(light.g, light.b)) < 0.002) {
    discard;
  }
  return meadowEmit(light, 1.0);
}
`},Y={name:`meadow.cloudGlow`,params:[...K],vertex:[`position`],state:q,shader:`${P}
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let corner = v.position.xy;
  let toCamera = normalize(frame.cameraPosition - material.center);
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), toCamera));
  let up = cross(toCamera, right);
  // 구름 속 빛은 옆으로 넓게 퍼진다
  let world = material.center + (right * corner.x * 1.4 + up * corner.y * 0.8) * material.size;
  var out: VertexOut;
  out.uv = corner;
  out.clip = frame.viewProjection * vec4f(world, 1.0);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let r2 = dot(input.uv, input.uv);
  let falloff = max(exp(r2 * -2.5) - ${N(Math.exp(-2.5))}, 0.0);
  let light = material.color * falloff * material.flash * material.glow;
  if (max(light.r, max(light.g, light.b)) < 0.002) {
    discard;
  }
  return meadowEmit(light, 1.0);
}
`},we=[L,z,B,H,U,W,G,J,Y];function X(t,n){return new e(n).setAttribute(`position`,t,2)}var Te=class{albedo;material=new p(L.name,{spacing:E.spacing},`meadow ground`);node;constructor(e){this.albedo=e;let{positions:t,indices:n}=ce();this.node=new l(X(t,`meadow ground grid`).setIndex(n),this.material,`meadow-ground`),this.node.frustumCulled=!1}update(e,t){let n=t.camera.position;this.material.set(`gridCenter`,[Math.round(n[0]/E.spacing),Math.round(n[2]/E.spacing)]).set(`swellTime`,e.time).set(`swellStrength`,m.swellStrength).set(`albedo`,this.albedo).set(`saturation`,D.saturation)}},Z=class{groundColor;node=new c(`meadow-grass`);rings;constructor(t){this.groundColor=t;let{positions:n,indices:r}=le(),i=new e(`meadow grass blade`).setAttribute(`position`,n,3).setIndex(r);this.rings=O.map((e,t)=>{let n=new p(z.name,{ringSize:e.size,spacing:e.spacing,widthScale:e.widthScale,band:[...e.band]},`meadow grass ${t}`),r=new l(i,n,`meadow-grass-${t}`);return r.frustumCulled=!1,r.instanceCount=e.size*e.size,this.node.add(r),n})}update(e,t){let{camera:n,environment:r}=t,i=de(n.position,n.target),a=fe(this.groundColor,r),o=D,{wind:s,pusher:c}=e;O.forEach((t,r)=>{this.rings[r].set(`cameraForward`,i).set(`gridCenter`,ue(t,n.position,i)).set(`fadeColor`,a).set(`height`,[o.height[0],o.height[1],o.tallHeight[0],o.tallHeight[1]]).set(`tallChance`,o.tallChance).set(`width`,o.width).set(`pushReach`,o.pushReach).set(`saturation`,o.saturation).set(`rootColor`,o.rootColor).set(`tipColor`,o.tipColor).set(`colorFade`,o.colorFade).set(`time`,s.time).set(`windDir`,s.direction).set(`windStrength`,s.strength).set(`gustTravel`,s.gustTravel).set(`pusher`,[c.center[0],c.center[1],c.center[2],c.radius]).set(`swellTime`,e.time).set(`swellStrength`,m.swellStrength)})}},Q=128,Ee=class{material=new p(B.name,{},`meadow giant`);node=new f(r({radius:1,height:1,capSegments:6,radialSegments:14}),this.material,[`instanceData`,`instanceData1`],Q,`meadow-giants`);update(e){let t=h.giant;this.material.set(`albedo`,t.color).set(`haze`,[t.haze,t.hazeFar]).set(`fadeOut`,t.fadeOut);let n=this.node,r=Math.min(e.giants.length,Q);n.setCount(r);let{stride:i,data:a}=n,o=n.offsetOf(`instanceData`),s=n.offsetOf(`instanceData1`);for(let t=0;t<r;t++){let n=e.giants[t];a.set([n.a[0],n.a[1],n.a[2],n.radius],t*i+o),a.set([n.b[0],n.b[1],n.b[2],0],t*i+s)}n.markChanged()}},$=[`instanceData`,`instanceData1`,`instanceTag`];function De(){let e=oe({legs:!1}),t=[e.wood,e.trim,e.dark,e.screen].map((e,t)=>{let n=e.attribute(`position`).count,r=new Float32Array(n*2);for(let e=0;e<n;e++)r[e*2]=t;return e.setAttribute(`uv1`,r,2)});return s(t).translate(0,-M,0)}var Oe=class{node=new c(`meadow-sky-tvs`);tv=new p(H.name,{},`meadow sky tv`);glow=new p(U.name,{},`meadow sky tv glow`);string=new p(W.name,{},`meadow sky tv string`);sets;constructor(){let e=new f(De(),this.tv,$,512,`meadow-sky-tv`),t=new f(X(xe(),`meadow sky tv string`),this.string,$,512,`meadow-sky-tv-string`),n=new f(X(Se,`meadow sky tv glow`),this.glow,$,512,`meadow-sky-tv-glow`);n.renderOrder=0,t.renderOrder=1,this.sets=[e,t,n],this.node.add(e,t,n)}update(e,t,n){let r=h.skyTv,i=h.skyTvString,[a,o,s,c]=Ce();this.tv.set(`time`,e.time).set(`bodyColor`,a).set(`trimColor`,o).set(`darkColor`,s).set(`screenColor`,c).set(`saturation`,r.saturation).set(`screenGlow`,r.screenGlow).set(`spill`,r.spill),this.glow.set(`time`,e.time).set(`glow`,h.skyTvGlow.glow),this.string.set(`time`,e.time).set(`stringColor`,i.color).set(`stringLength`,i.length).set(`stringWidth`,i.width).set(`stringMinPixels`,i.minPixels).set(`pixelSize`,2*Math.tan(t.camera.fovY/2)/Math.max(1,n));let l=e.tvs;for(let t of this.sets){t.setCount(l.length);let{stride:n,data:r}=t,i=t.offsetOf(`instanceData`),a=t.offsetOf(`instanceData1`),o=t.offsetOf(`instanceTag`);l.forEach((t,s)=>{let c=s*n;r.set([t.position[0],t.position[1],t.position[2],t.size*ee(e.time-t.spawnedAt)],c+i),r.set(t.rotation,c+a),r[c+o]=t.tint,r[c+o+1]=t.phase}),t.markChanged()}}},ke=class{material=new p(G.name,{},`meadow rain`);node=new l(X(me,`meadow rain streak`),this.material,`meadow-rain`);motion=new k;constructor(){this.node.frustumCulled=!1,this.node.renderOrder=4}update(e,t){let n=this.motion;n.advance(e.wind);let r=T.radius*2,i=T.below+T.above;this.node.instanceCount=T.count,this.material.set(`boxMin`,[-T.radius,-T.below,-T.radius]).set(`boxSize`,[r,i,r]).set(`fallJitter`,T.fallJitter).set(`streakSeconds`,T.streakSeconds).set(`width`,T.width).set(`opacity`,T.opacity).set(`fall`,n.fall).set(`drift`,n.drift).set(`velocity`,n.velocity).set(`color`,k.color(t.environment.background))}},Ae=class{node=new c(`meadow-lightning`);material=new p(J.name,{},`meadow bolt`);cloudMaterial=new p(Y.name,{},`meadow cloud glow`);bolt=new l(new e(`meadow bolt`),this.material,`meadow-bolt`);cloud=new l(X(he,`meadow cloud glow`),this.cloudMaterial,`meadow-cloud-glow`);shown;constructor(){for(let e of[this.bolt,this.cloud])e.frustumCulled=!1;this.bolt.renderOrder=2,this.cloud.renderOrder=3,this.node.add(this.cloud,this.bolt),this.node.visible=!1}update(t){let n=t.strike;if(this.node.visible=!!n&&t.flash>.002,!n||!this.node.visible)return;if(n!==this.shown){this.shown=n;let{start:t,end:r,corner:i,weight:a,glow:o}=ge(n),s=new Float32Array(a.length*2);for(let e=0;e<a.length;e++)s[e*2]=a[e],s[e*2+1]=o[e];this.bolt.geometry=new e(`meadow bolt`).setAttribute(`position`,t,3).setAttribute(`normal`,r,3).setAttribute(`uv`,i,2).setAttribute(`uv1`,s,2),this.bolt.visible=n.bolt.length>0}let r=h.lightning;for(let e of[this.material,this.cloudMaterial])e.set(`flash`,Math.sqrt(t.flash)*r.flashGain).set(`width`,r.boltWidth).set(`color`,_e(te.color)).set(`center`,n.cloud).set(`size`,r.cloudGlowSize).set(`glow`,r.cloudGlow)}},je=class{render;scene=new u(`meadow`);parts;constructor(e,t){this.render=e,d(e);for(let t of we)e.materials.register(t);this.parts=[new Te(t),new Ee,new Oe,new Z(t),new Ae,new ke];for(let e of this.parts)this.scene.add(e.node);e.addScene(this.scene)}sync(e,t,n){for(let r of this.parts)r.update(e,t,n)}dispose(){this.render.removeScene(this.scene)}};export{je as MeadowGpuScene};