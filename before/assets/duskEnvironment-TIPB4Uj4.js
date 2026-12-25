import{r as e}from"./sunsetSky-Bzq8012u.js";import{_ as t,i as n,r,t as i}from"./math-BQ-QtdEw.js";import{S as a,b as o,x as s}from"./windowMask-CymGlSQP.js";import{t as c}from"./texture-cPGhRURt.js";import"./texture-D6bSUgeX.js";function l(e,t={}){return new c(e,t)}function u(t,n,r,i={}){let a=e(t,n),o=a.getContext(`2d`);return o&&r(o),l(a,i)}var d={wall:[.09,.06,.065],ceiling:[.07,.05,.06],floor:[.07,.04,.025],window:3,sunPatch:[1.1,.5,.2],patch:{x:7,z:6,width:12,height:6}},f={length:16,width:3,angle:.6,color:[.35,.5,.9]},p=3,m=4.6;function h(e,r){let a=_(r),o=_([0-e[0],-.06-e[1],m-e[2]]);return i(t(a,2*n(a,o)),t(o,-1))}function g(e,a=f){let o=_(e),s=r([0,1,0],o);n(s,s)<1e-6&&(s=[1,0,0]),s=_(s);let c=_(r(o,s)),l=Math.cos(a.angle),u=Math.sin(a.angle),d=i(t(s,l),t(c,u)),m=i(t(s,-u),t(c,l)),h=p/8;return{center:i(t(o,p),t(m,a.width*h/2)),edge:d,across:m,length:a.length*h,width:a.width*h,facing:t(o,-1),color:a.color}}function _([e,t,n]){let r=1/(Math.sqrt(e*e+t*t+n*n)||1);return[e*r,t*r,n*r]}var v=e=>Number.isInteger(e)?`${e}.0`:`${e}`,y=e=>`vec3f(${e.map(v).join(`, `)})`;function b(e){let t=d,{patch:n}=t;return`const TILT: f32 = ${v(o.tiltX)};
const ROOM_MIN = ${y([s.left,s.front,s.floor])};
const ROOM_MAX = ${y([s.right,s.back,s.ceiling])};

/// 평면 x·y·z = c에 닿는 거리 (닿지 않으면 큰 값)
fn planeHit(origin: f32, dir: f32, c: f32) -> f32 {
  if (abs(dir) < 1e-8) {
    return 1e9;
  }
  let t = (c - origin) / dir;
  return select(1e9, t, t > 0.05);
}

fn environmentRadiance(worldDir: vec3f) -> vec3f {
  // 월드 → 판 좌표: 판은 x축으로 −TILT 눕혀 있으니 +TILT 돌린다
  let c = cos(TILT);
  let s = sin(TILT);
  let d = vec3f(worldDir.x, worldDir.y * c - worldDir.z * s, worldDir.y * s + worldDir.z * c);
  // 방 상자 안쪽 면: 나가는 면
  let tx = select(ROOM_MIN.x / d.x, ROOM_MAX.x / d.x, d.x > 0.0);
  let ty = select(ROOM_MIN.y / d.y, ROOM_MAX.y / d.y, d.y > 0.0);
  let tz = select(ROOM_MIN.z / d.z, ROOM_MAX.z / d.z, d.z > 0.0);
  var t = 1e9;
  var color = vec3f(0.0);
  if (abs(d.x) > 1e-8 && tx < t) { t = tx; color = ${y(t.wall)}; }
  if (abs(d.y) > 1e-8 && ty < t) { t = ty; color = ${y(t.wall)}; }
  if (abs(d.z) > 1e-8 && tz < t) { t = tz; color = select(${y(t.floor)}, ${y(t.ceiling)}, d.z > 0.0); }
  // 왼쪽 벽의 창 (벽에서 조금 안쪽, 양면): 노을 하늘 그림 × 밝기
  let tw = planeHit(0.0, d.x, ${v(a.wallX+.05)});
  if (tw < t) {
    let p = d * tw;
    let u = (p.y - ${v(a.y[0])}) / ${v(a.y[1]-a.y[0])};
    let v = (p.z - ${v(a.z[0])}) / ${v(a.z[1]-a.z[0])};
    if (u >= 0.0 && u <= 1.0 && v >= 0.0 && v <= 1.0) {
      t = tw;
      color = textureSampleLevel(skyTexture, skySampler, vec2f(u, v), 0.0).rgb * ${v(t.window)};
    }
  }
  // 뒤 벽의 노을빛 자국
  let tp = planeHit(0.0, d.y, ${v(s.back-.05)});
  if (tp < t) {
    let p = d * tp;
    if (abs(p.x - ${v(n.x)}) <= ${v(n.width/2)} && abs(p.z - ${v(n.z)}) <= ${v(n.height/2)}) {
      t = tp;
      color = ${y(t.sunPatch)};
    }
  }
  ${e?`// 반사띠 판 (월드, 양면)
  let facing = ${y(e.facing)};
  let denom = dot(worldDir, facing);
  if (abs(denom) > 1e-8) {
    let ts = dot(${y(e.center)}, facing) / denom;
    if (ts > 0.05) {
      let q = worldDir * ts - ${y(e.center)};
      // 판 거리는 월드, 방 면 거리 t는 판 좌표 (돌림만이라 길이가 같다)
      if (ts < t && abs(dot(q, ${y(e.edge)})) <= ${v(e.length/2)} && abs(dot(q, ${y(e.across)})) <= ${v(e.width/2)}) {
        color = ${y(e.color)};
      }
    }
  }`:``}
  return color;
}
`}export{g as a,h as i,f as n,l as o,b as r,u as s,d as t};