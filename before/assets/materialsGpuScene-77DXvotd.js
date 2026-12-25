import{a as e,d as t,o as n,p as r,t as i}from"./geometry-O2mHj6nX.js";import{t as a}from"./matrix4-BFUhIn5l.js";import{g as o}from"./math-BQ-QtdEw.js";import{t as s}from"./merge-BPHnPTtM.js";import{o as c}from"./render-CO8V2V8X.js";import{i as l,r as u}from"./scene-DwxAuNh3.js";import{i as d,n as f,o as p,r as ee,t as te}from"./wgsl-lwVmW0Xl.js";import{t as m}from"./material-DuJKxbEK.js";import{t as ne}from"./textureRef-DMBoqxIF.js";import{t as re}from"./environmentCube-B9ceOMCC.js";import{t as h}from"./surfaceKinds-Dah8sjGO.js";import"./texture-D6bSUgeX.js";import{c as g,i as _,l as ie,n as v,o as ae,r as y,s as oe,t as b}from"./styles-BEn2xXIp.js";import{t as se}from"./texture-cPGhRURt.js";var x=e=>Math.min(1,Math.max(-1,e)),S=class e{x;y;z;order;constructor(e=0,t=0,n=0,r=`XYZ`){this.x=e,this.y=t,this.z=n,this.order=r}set(e,t,n,r=this.order){return this.x=e,this.y=t,this.z=n,this.order=r,this}copy(e){return this.set(e.x,e.y,e.z,e.order)}clone(){return new e(this.x,this.y,this.z,this.order)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.order===this.order}setFromRotationMatrix(e,t=this.order){let n=e.elements,r=n[0],i=n[4],a=n[8],o=n[1],s=n[5],c=n[9],l=n[2],u=n[6],d=n[10],f=e=>Math.abs(e)<.9999999;switch(t){case`XYZ`:this.y=Math.asin(x(a)),f(a)?(this.x=Math.atan2(-c,d),this.z=Math.atan2(-i,r)):(this.x=Math.atan2(u,s),this.z=0);break;case`YXZ`:this.x=Math.asin(-x(c)),f(c)?(this.y=Math.atan2(a,d),this.z=Math.atan2(o,s)):(this.y=Math.atan2(-l,r),this.z=0);break;case`ZXY`:this.x=Math.asin(x(u)),f(u)?(this.y=Math.atan2(-l,d),this.z=Math.atan2(-i,s)):(this.y=0,this.z=Math.atan2(o,r));break;case`ZYX`:this.y=Math.asin(-x(l)),f(l)?(this.x=Math.atan2(u,d),this.z=Math.atan2(o,r)):(this.x=0,this.z=Math.atan2(-i,s));break;case`YZX`:this.z=Math.asin(x(o)),f(o)?(this.x=Math.atan2(-c,s),this.y=Math.atan2(-l,r)):(this.x=0,this.y=Math.atan2(a,d));break;case`XZY`:this.z=Math.asin(-x(i)),f(i)?(this.x=Math.atan2(u,s),this.y=Math.atan2(a,r)):(this.x=Math.atan2(-c,d),this.y=0)}return this.order=t,this}setFromQuaternion(e,t=this.order){return this.setFromRotationMatrix(new a().makeRotationFromQuaternion(e),t)}toQuaternion(){let e=Math.cos(this.x/2),t=Math.cos(this.y/2),n=Math.cos(this.z/2),r=Math.sin(this.x/2),i=Math.sin(this.y/2),a=Math.sin(this.z/2);switch(this.order){case`XYZ`:return[r*t*n+e*i*a,e*i*n-r*t*a,e*t*a+r*i*n,e*t*n-r*i*a];case`YXZ`:return[r*t*n+e*i*a,e*i*n-r*t*a,e*t*a-r*i*n,e*t*n+r*i*a];case`ZXY`:return[r*t*n-e*i*a,e*i*n+r*t*a,e*t*a+r*i*n,e*t*n-r*i*a];case`ZYX`:return[r*t*n-e*i*a,e*i*n+r*t*a,e*t*a-r*i*n,e*t*n+r*i*a];case`YZX`:return[r*t*n+e*i*a,e*i*n+r*t*a,e*t*a-r*i*n,e*t*n-r*i*a];case`XZY`:return[r*t*n-e*i*a,e*i*n-r*t*a,e*t*a+r*i*n,e*t*n+r*i*a]}}};function C(e,t){if(typeof document<`u`){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}return new OffscreenCanvas(e,t)}var w=class extends se{context;constructor(e,t,n,r={}){let i=C(e,t);super(i,r);let a=i.getContext(`2d`);if(!a)throw Error(`2D 캔버스를 만들 수 없습니다`);this.context=a,n(a,e,t)}redraw(e){e(this.context,this.width,this.height),this.needsUpdate()}},T=[12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183];function E(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r?NaN:t*(1/0):t*2**(n-15)*(1+r/1024)}var ce=Array.from({length:256},(e,t)=>[E(T[t*2]),E(T[t*2+1])]);function le(){return`const DFG_TABLE = array<vec2f, 256>(${ce.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `)});

fn dfgTexel(x: i32, y: i32) -> vec2f {
  return DFG_TABLE[clamp(y, 0, 15) * 16 + clamp(x, 0, 15)];
}

fn dfgLut(roughness: f32, dotNV: f32) -> vec2f {
  let p = vec2f(roughness, dotNV) * 16.0 - 0.5;
  let base = floor(p);
  let f = p - base;
  let x = i32(base.x);
  let y = i32(base.y);
  return mix(mix(dfgTexel(x, y), dfgTexel(x + 1, y), f.x), mix(dfgTexel(x, y + 1), dfgTexel(x + 1, y + 1), f.x), f.y);
}`}var ue={position:[-.757,13.219,.717],rotationY:0,scale:[31.713,28.305,28.591]},D=[{position:[-10.906,2.009,1.846],rotationY:-.195,scale:[2.328,7.905,4.651]},{position:[-5.607,-.754,-.758],rotationY:.994,scale:[1.97,1.534,3.955]},{position:[6.167,.857,7.803],rotationY:.561,scale:[3.927,6.285,3.687]},{position:[-2.017,.018,6.124],rotationY:.333,scale:[2.002,4.566,2.064]},{position:[2.291,-.756,-2.621],rotationY:-.286,scale:[1.546,1.552,1.496]},{position:[-2.193,-.369,-5.547],rotationY:.516,scale:[3.875,3.487,2.986]}],O=[{position:[-16.116,14.37,8.208],rotationY:0,scale:[.1,2.428,2.739],intensity:50},{position:[-16.109,18.021,-8.207],rotationY:0,scale:[.1,2.425,2.751],intensity:50},{position:[14.904,12.198,-1.832],rotationY:0,scale:[.15,4.265,6.331],intensity:17},{position:[-.462,8.89,14.52],rotationY:0,scale:[4.38,5.441,.088],intensity:43},{position:[3.235,11.486,-12.541],rotationY:0,scale:[2.5,2,.1],intensity:20},{position:[0,20,0],rotationY:0,scale:[1,.1,1],intensity:100}],k={position:[.418,16.199,.3],intensity:900,distance:28,decay:2},de=-3.5,A=e=>Number.isInteger(e)?`${e}.0`:`${e}`,j=e=>`vec3f(${A(e[0])}, ${A(e[1])}, ${A(e[2])})`;function M([e,t,n]){let r=Math.cos(e),i=Math.sin(e),a=Math.cos(t),o=Math.sin(t),s=Math.cos(n),c=Math.sin(n),l=r*s,u=r*c,d=i*s,f=i*c,p=[[a*s,-a*c,o],[u+d*o,l-f*o,-i*a],[f-l*o,d+u*o,r*a]];return[0,1,2].map(e=>[p[0][e],p[1][e],p[2][e]])}function N(e={}){let[t,n,r]=M(e.rotation??[0,0,0]),i=e=>`Box(${j(e.position)}, ${A(e.rotationY)}, ${j(e.scale)})`;return`// three.js RoomEnvironment (r187, MIT)를 광선으로 따라간다 (lib/shading/wgsl/environment/room.ts)
${le()}

struct Box {
  center: vec3f,
  rotationY: f32,
  size: vec3f,
}

struct BoxHit {
  t: f32,
  normal: vec3f,
}

const ROOM_BOX = ${i(ue)};
const ROOM_BOXES = array<Box, ${D.length}>(${D.map(i).join(`, `)});
const ROOM_LIGHTS = array<Box, ${O.length}>(${O.map(i).join(`, `)});
const ROOM_LIGHT_POWER = array<f32, ${O.length}>(${O.map(e=>A(e.intensity)).join(`, `)});
const ROOM_POINT = ${j(k.position)};
const ROOM_ROTATION = mat3x3f(${j(t)}, ${j(n)}, ${j(r)});
const ROOM_FAR = 1.0e9;

fn rotateY(v: vec3f, angle: f32) -> vec3f {
  let c = cos(angle);
  let s = sin(angle);
  return vec3f(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

// 상자(단위 상자를 돌리고 키운 것)와 광선: 들어가는 면(바깥) 또는 나가는 면(안, 방 벽)
fn hitBox(b: Box, origin: vec3f, dir: vec3f, inside: bool) -> BoxHit {
  let o = rotateY(origin - b.center, -b.rotationY) / b.size;
  let d = rotateY(dir, -b.rotationY) / b.size;
  let inv = 1.0 / d;
  let t0 = (vec3f(-0.5) - o) * inv;
  let t1 = (vec3f(0.5) - o) * inv;
  let lo = min(t0, t1);
  let hi = max(t0, t1);
  let tNear = max(max(lo.x, lo.y), lo.z);
  let tFar = min(min(hi.x, hi.y), hi.z);
  var hit = BoxHit(ROOM_FAR, vec3f(0.0));
  if (tFar < max(tNear, 0.0)) {
    return hit;
  }
  if (inside) {
    // 방은 뒷면(BackSide)만 그린다: 나가는 면, 법선은 안쪽
    var n = vec3f(0.0);
    if (hi.x <= hi.y && hi.x <= hi.z) { n = vec3f(sign(d.x), 0.0, 0.0); }
    else if (hi.y <= hi.z) { n = vec3f(0.0, sign(d.y), 0.0); }
    else { n = vec3f(0.0, 0.0, sign(d.z)); }
    hit = BoxHit(tFar, -rotateY(n, b.rotationY));
  } else if (tNear > 0.0) {
    var n = vec3f(0.0);
    if (lo.x >= lo.y && lo.x >= lo.z) { n = vec3f(-sign(d.x), 0.0, 0.0); }
    else if (lo.y >= lo.z) { n = vec3f(0.0, -sign(d.y), 0.0); }
    else { n = vec3f(0.0, 0.0, -sign(d.z)); }
    hit = BoxHit(tNear, rotateY(n, b.rotationY));
  }
  return hit;
}

// three F_Schlick (Epic 근사)
fn roomFresnel(f0: vec3f, f90: f32, dotVH: f32) -> vec3f {
  let fresnel = exp2((-5.55473 * dotVH - 6.98316) * dotVH);
  return f0 * (1.0 - fresnel) + f90 * fresnel;
}

// MeshStandardMaterial(흰색, 금속 0, 거칠기 1)의 점광 직사광 (three PhysicalLightingModel.direct)
fn roomStandardLit(p: vec3f, n: vec3f, v: vec3f) -> vec3f {
  let toLight = ROOM_POINT - p;
  let distance = length(toLight);
  let l = toLight / distance;
  let falloff = 1.0 / max(pow(distance, ${A(k.decay)}), 0.01);
  let window = pow(clamp(1.0 - pow(distance / ${A(k.distance)}, 4.0), 0.0, 1.0), 2.0);
  let lightColor = vec3f(${A(k.intensity)}) * falloff * window;
  let dotNL = clamp(dot(n, l), 0.0, 1.0);
  let irradiance = dotNL * lightColor;
  let h = normalize(l + v);
  let dotVH = clamp(dot(v, h), 0.0, 1.0);
  let dotNV = clamp(dot(n, v), 0.0, 1.0);
  let dotNH = clamp(dot(n, h), 0.0, 1.0);
  let f0 = vec3f(0.04);
  let fresnel = roomFresnel(f0, 1.0, dotVH);
  // BRDF_GGX: alpha = max(거칠기, 0.045)^2, V_GGX_SmithCorrelated, D_GGX
  let alpha = 1.0;
  let a2 = alpha * alpha;
  let gv = dotNL * sqrt(a2 + (1.0 - a2) * dotNV * dotNV);
  let gl = dotNV * sqrt(a2 + (1.0 - a2) * dotNL * dotNL);
  let visibility = 0.5 / max(gv + gl, 1.0e-6);
  let denom = 1.0 - dotNH * dotNH * (1.0 - a2);
  let distribution = a2 / (denom * denom) * (1.0 / 3.141592653589793);
  let specular = fresnel * visibility * distribution;
  let dfg = dfgLut(1.0, dotNV);
  let compensation = f0 * (1.0 / (dfg.x + dfg.y) - 1.0) + 1.0;
  let diffuse = vec3f(1.0 / 3.141592653589793) * (1.0 - fresnel);
  return irradiance * diffuse + irradiance * specular * compensation;
}

fn environmentRadiance(worldDir: vec3f) -> vec3f {
  // 방 좌표: RoomEnvironment는 (0, ${de}, 0)에 놓이고 돌릴 수 있다
  let inverseRotation = transpose(ROOM_ROTATION);
  let origin = inverseRotation * vec3f(0.0, ${A(3.5)}, 0.0);
  let dir = inverseRotation * worldDir;
  var best = hitBox(ROOM_BOX, origin, dir, true);
  var emit = -1.0;
  for (var i = 0u; i < ${D.length}u; i++) {
    let hit = hitBox(ROOM_BOXES[i], origin, dir, false);
    if (hit.t < best.t) {
      best = hit;
    }
  }
  for (var i = 0u; i < ${O.length}u; i++) {
    let hit = hitBox(ROOM_LIGHTS[i], origin, dir, false);
    if (hit.t < best.t) {
      best = hit;
      emit = ROOM_LIGHT_POWER[i];
    }
  }
  if (emit >= 0.0) {
    return vec3f(emit);
  }
  if (best.t >= ROOM_FAR) {
    return vec3f(0.0);
  }
  let p = origin + dir * best.t;
  return roomStandardLit(p, best.normal, -dir);
}
`}function P(e,t={}){let n=new ne(t.label??`room environment`,`cube`),r=new re(n,e.textures,{size:t.size??128,radiance:N(t),label:n.label});return e.enable(r),{ref:n,maxLod:r.maxLod}}var F={min:-.35,max:.5},I={stiffness:180,damping:7,impulse:4.5},L=.05;function R(e){return-Math.sin(e*3)*L}var z=1/120,B=1/15,V=.15,H=class{amount=0;velocity=0;axis=[0,1,0];pending=0;press(e,t=I.impulse){let n=Math.hypot(e[0],e[1],e[2]);n>1e-6&&Math.abs(this.amount)<V&&(this.axis=[e[0]/n,e[1]/n,e[2]/n]),this.velocity+=t}advance(e){this.pending+=Math.min(Math.max(e,0),B);let{stiffness:t,damping:n}=I;for(;this.pending>=z;)this.pending-=z,this.velocity+=(-t*this.amount-n*this.velocity)*z,this.amount+=this.velocity*z,(this.amount>F.max||this.amount<F.min)&&(this.amount=Math.min(F.max,Math.max(F.min,this.amount)),this.velocity=0)}};function U(e,t){let n=1-t,r=1+t*.5,i=[];for(let t=0;t<3;t++)for(let a=0;a<3;a++)i.push((t===a?r:0)+e[t]*e[a]*(n-r));return i}function fe(e,t,n,r){let i=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},s=o(i(e.target,e.position)),c=o(a(s,e.up)),l=a(c,s),u=Math.tan(e.fovY/2),d=t*u*r,f=n*u;return o([s[0]+c[0]*d+l[0]*f,s[1]+c[1]*d+l[1]*f,s[2]+c[2]*d+l[2]*f])}function pe(e,t,n,r){let i=[e[0]-n[0],e[1]-n[1],e[2]-n[2]],a=i[0]*t[0]+i[1]*t[1]+i[2]*t[2],o=i[0]*i[0]+i[1]*i[1]+i[2]*i[2]-r*r,s=a*a-o;if(s<0)return null;let c=-a-Math.sqrt(s);return c<0?null:[e[0]+t[0]*c,e[1]+t[1]*c,e[2]+t[2]*c]}var me=1.15,W={baseColor:[.62,.63,.66],roughness:.3,grain:.8,lightColor:[2.2,2.2,2.2],envIntensity:1,envStretch:.65,lines:260,lineContrast:.12},G=1024,K=Math.round(G*y.height/y.width),q=`600 52px system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,J=`500 34px ui-monospace, "SF Mono", Menlo, Consolas, "Roboto Mono", monospace`,he=`#d9dbe2`,ge=`#6f7380`,Y=22,X={width:G,height:K*_.length};function _e(e){e.textBaseline=`middle`,_.forEach((t,n)=>{let r=g(n);e.font=J;let i=e.measureText(r).width;e.font=q;let a=e.measureText(t.label).width,o=(G-(i+Y+a))/2,s=K*(n+.5);e.fillStyle=ge,e.font=J,e.fillText(r,o,s+2),e.fillStyle=he,e.font=q,e.fillText(t.label,o+i+Y,s)})}var ve={frosted:[[.25,.55,1],.6],quicksand:[[1,.65,.1],.75],cathode:[[.4,1,.2],.35],aurora:[[.5,.4,1],.5],sunset:[[1,.85,.2],.8],jelly:[[.8,.4,1],.3]},ye={frosted:[.85,.95,1],quicksand:[1,.95,.85],cathode:[.75,1,.6],titanium:[.9,.9,.92],clay:[.62,.62,.64],aurora:[.45,.65,1],sunset:[1,1,.92],jelly:[1,1,1],toon:[.45,.2,.85]},be=1.22,Z=`
struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) local: vec3f,
  @location(3) localNormal: vec3f,
  @location(4) uv: vec2f,
}

// 축 방향 눌림: 축 방향 1 − s배, 옆 1 + s/2배 (jelly.ts squashMatrix)
fn squashPosition(p: vec3f, axis: vec3f, s: f32) -> vec3f {
  let along = 1.0 - s;
  let side = s * 0.5 + 1.0;
  return p * side + axis * dot(p, axis) * (along - side);
}

fn squashNormal(n: vec3f, axis: vec3f, s: f32) -> vec3f {
  let along = 1.0 - s;
  let side = s * 0.5 + 1.0;
  return n / side + axis * dot(n, axis) * (1.0 / along - 1.0 / side);
}

fn deformed(v: VertexIn) -> array<vec3f, 2> {
  var p = v.position * material.shellScale;
  var n = vertexNormal(v);
  if (JELLY) {
    let up = vec3f(0.0, 1.0, 0.0);
    n = normalize(squashNormal(squashNormal(n, up, material.jellyIdle), material.jellyAxis, material.jellyAmount));
    p = squashPosition(squashPosition(p, up, material.jellyIdle), material.jellyAxis, material.jellyAmount);
  }
  return array<vec3f, 2>(p, n);
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  let d = deformed(v);
  let world = modelMatrix(v) * vec4f(d[0], 1.0);
  var out: VertexOut;
  out.clip = frame.viewProjection * world;
  out.world = world.xyz;
  out.normal = normalMatrix(v) * d[1];
  out.local = d[0];
  out.localNormal = d[1];
  out.uv = vertexUv(v);
  return out;
}

// 보는 쪽을 향하는 정도 (정면 1, 윤곽 0), 프레넬 림 (common.ts)
fn facing(input: VertexOut) -> f32 {
  return clamp(dot(normalize(input.normal), normalize(frame.cameraPosition - input.world)), 0.0, 1.0);
}

fn rim(input: VertexOut, power: f32) -> f32 {
  return pow(1.0 - facing(input), power);
}

// three normalView: 월드 법선을 보기 좌표로
fn viewNormal(input: VertexOut) -> vec3f {
  return normalize((frame.view * vec4f(normalize(input.normal), 0.0)).xyz);
}
`,xe=[{name:`jellyAxis`,type:`vec3f`,default:[0,1,0]},{name:`jellyIdle`,type:`f32`,default:0},{name:`jellyAmount`,type:`f32`,default:0},{name:`shellScale`,type:`f32`,default:1}],Q=(e,t,n={})=>({...n,name:`materials.${e}`,params:[...xe,...n.params??[]],vertex:[`position`,`normal`],optionalVertex:[`uv`],defines:[`JELLY`],shader:`#import color, noise\n${Z}\n${t}`}),Se=[Q(`shell`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let c = clamp(-dot(normalize(input.normal), normalize(frame.cameraPosition - input.world)), 0.0, 1.0);
  let a = pow(clamp(c / 0.6, 0.0, 1.0), material.falloff) * material.strength;
  return vec4f(outputFromLinear(srgbToLinear(material.color)) * a, a);
}`,{params:[{name:`color`,type:`vec3f`,default:[1,1,1]},{name:`strength`,type:`f32`,default:1},{name:`falloff`,type:`f32`,default:1.6}],state:{bucket:`transparent`,blend:`additive`,depthWrite:!1,cull:`front`}}),Q(`frosted`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let f = rim(input, 2.0);
  let uv = screenUv(input.clip) + viewNormal(input).xy * 0.03;
  let back = sceneColorAt(uv, 5.0);
  let tint = srgbToLinear(vec3f(0.2, 0.55, 1.0));
  let base = mix(back * 0.55 + tint * 0.55, tint * 1.1, 0.25);
  let edge = srgbToLinear(vec3f(0.75, 0.9, 1.0));
  return vec4f(outputFromLinear(mix(base, edge, f * 0.85)), 1.0);
}`,{state:{bucket:`transparent`,blend:`alpha`,depthWrite:!1,readsScene:!0}}),Q(`jelly`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let f = rim(input, 2.4);
  let n = viewNormal(input);
  let uv = screenUv(input.clip) + n.xy * 0.05;
  let back = sceneColorAt(uv, 2.5);
  let purple = srgbToLinear(vec3f(0.72, 0.3, 0.92));
  let base = mix(back * 1.1, purple, 0.42);
  let edge = srgbToLinear(vec3f(1.0, 0.8, 1.0));
  let gloss = smoothstep(0.75, 0.9, dot(n.xy, vec2f(-0.45, 0.8)) + 0.1) * 0.5;
  return vec4f(outputFromLinear(mix(base, edge, f * 0.7) + gloss), 1.0);
}`,{state:{bucket:`transparent`,blend:`alpha`,depthWrite:!1,readsScene:!0}}),Q(`quicksand`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let f = rim(input, 1.5);
  let flow = fbm3(input.local * 1.8 + vec3f(0.0, frame.time * 0.25, frame.time * 0.12));
  let sand = mix(srgbToLinear(vec3f(1.0, 0.42, 0.05)), srgbToLinear(vec3f(1.0, 0.85, 0.25)), smoothstep(0.3, 0.75, flow));
  let edge = smoothstep(0.08, 0.75, f + (flow - 0.5) * 0.4);
  let base = srgbToLinear(vec3f(0.05, 0.04, 0.2));
  return vec4f(outputFromLinear(mix(base, sand * 1.25, edge)), 1.0);
}`),Q(`aurora`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let f = rim(input, 1.8);
  let t = clamp(smoothstep(0.2, 1.0, f) + sin(frame.time * 0.15) * 0.12, 0.0, 1.0);
  let blue = vec3f(0.15, 0.45, 1.0);
  let violet = vec3f(0.55, 0.3, 1.0);
  let pink = vec3f(1.0, 0.4, 0.8);
  let palette = mix(mix(blue, violet, smoothstep(0.0, 0.5, t)), pink, smoothstep(0.5, 1.0, t));
  let glow = smoothstep(0.15, 1.0, f);
  return vec4f(outputFromLinear(mix(srgbToLinear(vec3f(0.01, 0.01, 0.04)), srgbToLinear(palette) * 1.15, glow)), 1.0);
}`),Q(`sunset`,`@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let horizon = -0.12 - input.localNormal.x * input.localNormal.x * 0.12;
  let t = smoothstep(horizon - 0.025, horizon + 0.025, input.local.y);
  let base = mix(srgbToLinear(vec3f(1.0, 0.5, 0.04)), srgbToLinear(vec3f(1.0, 0.88, 0.3)), t);
  let border = rim(input, 3.2) * 0.7;
  return vec4f(outputFromLinear(mix(base * 0.95, srgbToLinear(vec3f(1.0, 1.0, 0.85)), border)), 1.0);
}`),Q(`cathode`,`const MARCH_STEPS = 24;
const HIT_DISTANCE = 0.01;

fn boxDistance(p: vec3f) -> f32 {
  let core = vec3f(material.half - material.radius);
  return length(max(abs(p) - core, vec3f(0.0))) - material.radius;
}

struct CathodeOut {
  @location(0) color: vec4f,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn fs(input: VertexOut) -> CathodeOut {
  // 물체 좌표의 눈: 월드 역행렬 = 법선 행렬(역전치)의 전치와 옮김
  let inverseLinear = transpose(mat3x3f(object.normalMatrix[0].xyz, object.normalMatrix[1].xyz, object.normalMatrix[2].xyz));
  let eye = inverseLinear * (frame.cameraPosition - object.world[3].xyz);
  let pixel = max(round(material.devicePixelRatio * 4.0), 1.0);
  let coord = input.clip.xy;
  let shell = input.local;
  let dx = dpdx(shell);
  let dy = dpdy(shell);
  let offset = (floor(coord / pixel) + 0.5) * pixel - coord;
  var p = shell + dx * offset.x + dy * offset.y;
  let dir = normalize(p - eye);
  for (var i = 0; i < MARCH_STEPS; i++) {
    p += dir * boxDistance(p);
  }
  let miss = boxDistance(p);
  if (miss > HIT_DISTANCE) {
    discard;
  }
  let core = vec3f(material.half - material.radius);
  let normal = normalize(sign(p) * max(abs(p) - core, vec3f(0.0)));
  let face = clamp(dot(normal, normalize(eye - p)), 0.0, 1.0);
  let edge = pow(1.0 - face, 2.5);
  let cell = fract(coord / pixel);
  let scan = mix(0.35, 1.0, step(0.25, cell.y));
  let gap = mix(0.85, 1.0, step(0.25, cell.x));
  let flicker = sin(frame.time * 41.0) * 0.04 + 0.96;
  let lit = face * 0.45 + 0.55;
  let phosphor = mix(srgbToLinear(vec3f(0.3, 0.95, 0.1)), srgbToLinear(vec3f(0.75, 1.0, 0.45)), edge * 0.7);
  var out: CathodeOut;
  out.color = vec4f(outputFromLinear(phosphor * scan * gap * lit * flicker), 1.0);
  let clip = frame.viewProjection * object.world * vec4f(p, 1.0);
  out.depth = clip.z / clip.w;
  return out;
}`,{params:[{name:`half`,type:`f32`,default:.875},{name:`radius`,type:`f32`,default:.5},{name:`devicePixelRatio`,type:`f32`,default:1}]}),Q(`titanium`,`#import pbr
const PI = 3.14159265;

fn brushedDirect(n: vec3f, v: vec3f, l: vec3f, t: vec3f, b: vec3f, base: vec3f, roughness: f32, grain: f32, lightColor: vec3f) -> vec3f {
  let h = normalize(l + v);
  let NoL = max(dot(n, l), 0.0);
  let NoV = max(dot(n, v), 1e-4);
  let NoH = max(dot(n, h), 0.0);
  let VoH = max(dot(v, h), 0.0);
  let rough = clamp(roughness, 0.04, 1.0);
  let a = rough * rough;
  let along = max(a * (1.0 - grain), 0.002);
  let across = max(a * (grain + 1.0), 0.002);
  let th = dot(t, h) / along;
  let bh = dot(b, h) / across;
  let s = th * th + bh * bh + NoH * NoH;
  let D = 1.0 / (along * across * s * s * PI);
  let k = (rough + 1.0) * (rough + 1.0) / 8.0;
  let G = NoV / (NoV * (1.0 - k) + k) * (NoL / (NoL * (1.0 - k) + k));
  let Fr = base + (1.0 - base) * pow(1.0 - VoH, 5.0);
  return Fr * (D * G) / (NoV * 4.0 * max(NoL, 1e-4)) * lightColor * NoL * PI;
}

fn lineHash(x: f32) -> f32 {
  return fract(sin(x * 12.9898) * 43758.5453);
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let n = normalize(input.normal);
  let v = normalize(frame.cameraPosition - input.world);
  let axis = normalize((object.world * vec4f(0.0, 1.0, 0.0, 0.0)).xyz);
  let ring = cross(axis, n);
  let t = normalize(select(ring, cross(vec3f(1.0, 0.0, 0.0), n), length(ring) < 1e-3));
  let b = cross(n, t);
  let y = input.localNormal.y * ${W.lines}.0;
  let id = floor(y);
  let line = mix(lineHash(id), lineHash(id + 1.0), smoothstep(0.0, 1.0, fract(y)));
  let fade = clamp(1.0 - fwidth(y) * 0.8, 0.0, 1.0);
  let streak = (line - 0.5) * ${W.lineContrast*2} * fade + 1.0;
  let base = vec3f(${W.baseColor.join(`, `)});
  let roughness = ${W.roughness} + (line - 0.5) * 0.08 * fade;
  let direct = brushedDirect(n, v, normalize(frame.lightDirection), t, b, base, roughness, ${W.grain}, vec3f(${W.lightColor.join(`, `)}));
  let bentTangent = cross(t, v);
  let bentNormal = cross(bentTangent, t);
  let bent = normalize(mix(n, bentNormal, ${W.envStretch} * (1.0 - roughness)));
  let rough = clamp(roughness, 0.04, 1.0);
  let r = reflect(-v, bent);
  let specularLight = textureSampleLevel(envTexture, envSampler, vec3f(-r.x, r.y, r.z), sqrt(rough) * material.envMaxLod).rgb * ${W.envIntensity}.0;
  let ambient = pbrAmbientLit(n, v, base, 1.0, roughness, vec3f(0.0), specularLight);
  let color = (direct + ambient) * streak;
  var mapped = acesFilm(color);
  if (frame.tone.x > 0.5) {
    mapped = agxFilm(color * frame.tone.y, frame.tone.z, frame.tone.w);
  }
  return vec4f(outputFromLinear(mapped), 1.0);
}`,{params:[{name:`envMaxLod`,type:`f32`,default:0}],textures:[{name:`env`,dimension:`cube`,sampler:{filter:`linear`,mipmapFilter:`linear`}}]}),{name:`materials.label`,params:[],vertex:[`position`,`uv`],textures:[{name:`map`}],state:{bucket:`transparent`,blend:`alpha`,depthWrite:!1},shader:`struct VertexOut {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
}

@vertex
fn vs(v: VertexIn) -> VertexOut {
  var out: VertexOut;
  out.clip = frame.viewProjection * modelMatrix(v) * vec4f(v.position, 1.0);
  out.uv = vertexUv(v);
  return out;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4f {
  let texel = textureSample(mapTexture, mapSampler, input.uv);
  return vec4f(outputFromLinear(texel.rgb), texel.a);
}`}],Ce={lightColor:[1.7,1.7,1.7],skyColor:[.5,.52,.56],groundColor:[.12,.12,.13]},we=class{canvas;scene=new p(`materials`);cells=[];jellyMaterials=[];jellyInner=new l(`jelly inner`);jellyCell=null;jelly=new H;cathode;labels;camera=null;lastTime=performance.now()/1e3;onPointerDown=e=>this.pressAt(e);onPointerMove=e=>{e.pointerType===`mouse`&&(this.canvas.style.cursor=this.jellyHit(e)?`pointer`:``)};constructor(e,t,a={}){this.canvas=t,te(e);for(let t of Se)e.materials.register(t);let o=P(e,{size:128}),s=r({radius:1,widthSegments:64,heightSegments:40}),c=i({width:v,height:v,depth:v,segments:8,radius:b}),f=n({radius:.075,height:.22,capSegments:6,radialSegments:16});this.cathode=new m(`materials.cathode`,{half:v/2,radius:b,shellScale:me},`cathode`);let p={frosted:()=>new m(`materials.frosted`,{},`frosted`),quicksand:()=>new m(`materials.quicksand`,{},`quicksand`),cathode:()=>this.cathode,aurora:()=>new m(`materials.aurora`,{},`aurora`),sunset:()=>new m(`materials.sunset`,{},`sunset`),jelly:()=>this.jellyMaterial(new m(`materials.jelly`,{},`jelly`)),titanium:()=>new m(`materials.titanium`,{envMaxLod:o.maxLod},`titanium`).setTexture(`env`,o.ref),clay:()=>new m(ee.name,{baseColor:[.62,.62,.6],roughness:.92,surface:h.clay,metersPerUnit:4},`clay`).define(`SURFACE`,!0),toon:()=>new m(d.name,{color:[.72,.95,.32],shadeEdges:[.2,-.35],shadeLevels:[1,.82,.62],rim:0},`toon`)};if(_.forEach((e,t)=>{let n=new l(e.id);n.setPosition(...ae(t));let r=e.shape===`sphere`?s:c,i=e.shape===`sphere`?1:v/2;this.build(n,e,r,i,f,p[e.id]()),this.scene.add(n),this.cells.push(n)}),this.labels=a.labels===!1?null:new w(X.width,X.height,e=>_e(e),{colorSpace:`srgb`}),this.labels){let e=new u(Ee(),new m(`materials.label`,{},`labels`).setTexture(`map`,this.labels),`labels`);e.renderOrder=3,this.scene.add(e)}e.addScene(this.scene),t.addEventListener(`pointerdown`,this.onPointerDown),t.addEventListener(`pointermove`,this.onPointerMove)}sync(e){this.camera=e;let t=performance.now()/1e3,n=new S;this.cells.forEach((e,r)=>{n.set(0,Math.sin(t*.6+r)*.35,Math.sin(t*.4+r*1.7)*.06+.1),e.setQuaternion(n.toQuaternion())});let r=this.canvas.clientWidth;this.cathode.set(`devicePixelRatio`,r>0?this.canvas.width/r:1),this.updateJelly(t-this.lastTime,t),this.lastTime=t}dispose(){this.canvas.removeEventListener(`pointerdown`,this.onPointerDown),this.canvas.removeEventListener(`pointermove`,this.onPointerMove),this.canvas.style.cursor=``}jellyMaterial(e){return this.jellyMaterials.push(e.define(`JELLY`,!0)),e}build(t,n,r,i,a,o){let s=new u(r,o,`${n.id} body`);s.renderOrder=n.id===`frosted`||n.id===`jelly`?2:1,t.add(s);let c=ve[n.id];if(c){let e=new m(`materials.shell`,{color:c[0],strength:c[1]},`${n.id} shell`);n.id===`jelly`&&this.jellyMaterial(e);let i=new u(r,e,`${n.id} shell`).setScale(be);t.add(i)}n.id===`toon`&&t.add(new u(r,new m(f.name,{thickness:9,ink:[.45,.2,.85]},`toon ink`),`toon ink`));let l=n.id===`jelly`?this.jellyInner:t;n.id===`jelly`&&(this.jellyCell=t,t.add(this.jellyInner));let d=$(ye[n.id],`${n.id} eyes`),p=n.id===`jelly`?i*.45:n.shape===`sphere`?i*.965:i;for(let e of[-.26,.26])l.add(new u(a,d,`${n.id} eye`).setPosition(e,-.1,p).setScale(1,1,.4));if(n.id===`frosted`){let n=e({width:.22,height:1.9,depth:.1}),r=[[1,.45,.6],[1,.9,.35],[.4,.9,.7],[.95,.95,1]];r.forEach((e,i)=>t.add(new u(n,$(e,`frosted bar`),`frosted bar`).setPosition((i-(r.length-1)/2)*.42,0,-1.4)))}if(n.id===`jelly`){let t=new u(e({width:.8,height:.8,depth:.8}),$([1,.9,.3],`jelly core`),`jelly core`);l.add(t.setPosition(0,-.2,0))}}updateJelly(e,t){this.jelly.advance(e);let n=R(t);for(let e of this.jellyMaterials)e.set(`jellyIdle`,n).set(`jellyAmount`,this.jelly.amount).set(`jellyAxis`,this.jelly.axis);let r=Te(U(this.jelly.axis,this.jelly.amount),U([0,1,0],n));this.jellyInner.setLocalMatrix([r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1])}jellyHit(e){let t=this.jellyCell;if(!this.camera||!t)return null;let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let r=(e.clientX-n.left)/n.width*2-1,i=1-(e.clientY-n.top)/n.height*2,a=fe(this.camera,r,i,n.width/n.height),s=t.position,c=pe(this.camera.position,a,[s[0],s[1],s[2]],1);if(!c)return null;let l=t.quaternion,u=[-l[0],-l[1],-l[2],l[3]];return o(u,[c[0]-s[0],c[1]-s[1],c[2]-s[2]])}pressAt(e){let t=this.jellyHit(e);t&&this.jelly.press(t)}};function $(e,t){return new m(c.name,{color:e},t)}function Te(e,t){let n=[];for(let r=0;r<3;r++)for(let i=0;i<3;i++)n.push(e[r*3]*t[i]+e[r*3+1]*t[3+i]+e[r*3+2]*t[6+i]);return n}function Ee(){let e=_.map((e,n)=>{let r=t({width:y.width,height:y.height}),[i,a]=ie(n),o=r.attribute(`uv`);for(let e=0;e<o.count;e++)o.set(e,1,o.get(e,1)>.5?a:i);return r.translate(...oe(n))}),n=s(e);return n.label=`material labels`,n}export{Ce as CLAY_LIGHT,we as MaterialsGpuScene};