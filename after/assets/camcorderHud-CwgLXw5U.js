import{Z as e}from"./gpu-CVKGO8J5.js";import{c as t}from"./render-Bcss3apn.js";import{t as n}from"./owned-DZXdRm3P.js";import{a as r,c as i,i as a,n as o,o as s,s as c,t as l}from"./hudAtlas-83pCqB7M.js";var u=e=>Number.isInteger(e)?`${e}.0`:`${e}`,d=(()=>{let e=[],t=t=>e.push(`  s = max(s, ${t});`);for(let[e,n]of[[`vec2f(m, size.y - m)`,`vec2f(1.0, -1.0)`],[`vec2f(size.x - m, size.y - m)`,`vec2f(-1.0, -1.0)`],[`vec2f(m, m)`,`vec2f(1.0, 1.0)`],[`vec2f(size.x - m, m)`,`vec2f(-1.0, 1.0)`]])t(`hudCorner(q, ${e}, ${n}, vec2f(90.0, 60.0), 3.0)`);for(let e=0;e<4;e++){let n=e%2==0?-1:1,r=e<2?-1:1;t(`hudCorner(q, c + vec2f(${u(n*34)}, ${u(r*26)}), vec2f(${u(-n)}, ${u(-r)}), vec2f(14.0, 14.0), 2.0)`)}t(`hudRect(q, c - vec2f(8.0, 1.0), c + vec2f(8.0, 1.0))`),t(`hudRect(q, c - vec2f(1.0, 8.0), c + vec2f(1.0, 8.0))`),t(`hudRect(q, vec2f(x0, c.y - 80.0), vec2f(x0 + 2.0, c.y + 80.0))`);for(let e=0;e<=16;e++){let n=e%4==0?16:9;t(`hudRect(q, vec2f(x0, c.y - 80.0 + ${u(e*10)} - 1.0), vec2f(x0 + ${u(n)}, c.y - 80.0 + ${u(e*10)} + 1.0))`)}t(`tri`),t(`hudRect(q, b, b + bs) * (1.0 - hudRect(q, b + 2.5, b + bs - 2.5))`),t(`hudRect(q, b + vec2f(-5.0, 5.0), b + vec2f(0.0, 13.0))`);for(let e=1;e<3;e++)t(`hudRect(q, b + vec2f(${u(5+e*11)}, 4.5), b + vec2f(${u(5+e*11)}, 4.5) + vec2f(8.5, 9.0))`);return e.join(`
`)})(),f=a.map((e,t)=>`  {
    let r = params.text${t};
    let t = (p - r.xy) / r.zw;
    if (t.x >= 0.0 && t.y >= 0.0 && t.x <= 1.0 && t.y <= 1.0) {
      let a = TEXT_ATLAS[${t}];
      let tex = atlasAt(mix(a.xy, a.zw, t));
      hud = over(hud, tex.rgb, tex.a);
    }
  }`).join(`
`),p=new t({label:`meadow camcorder hud`,textures:[{name:`input`},{name:`atlas`}],params:[{name:`unit`,type:`f32`},{name:`time`,type:`f32`},{name:`recOn`,type:`f32`},{name:`exposure`,type:`f32`},{name:`margin`,type:`f32`},{name:`exposureKick`,type:`f32`},...a.map((e,t)=>({name:`text${t}`,type:`vec4f`}))],shader:`#import color
const TEXT_ATLAS = array<vec4f, ${a.length}>(${l.map(e=>`vec4f(${e.map(u).join(`, `)})`).join(`, `)});

/// 미리 곱한 색 s(rgb, a) 위에 c를 a만큼 덮는다
fn over(s: vec4f, c: vec3f, a: f32) -> vec4f {
  return vec4f(c * a + s.rgb * (1.0 - a), a + s.a * (1.0 - a));
}

/// 축에 나란한 사각형의 덮임 (가장자리 1픽셀을 부드럽게)
fn hudRect(q: vec2f, lo: vec2f, hi: vec2f) -> f32 {
  let d = max(lo - q, q - hi);
  return clamp(0.5 - max(d.x, d.y) * params.unit, 0.0, 1.0);
}

/// origin에서 dir 쪽으로 뻗은 ㄱ자 모서리
fn hudCorner(q: vec2f, origin: vec2f, dir: vec2f, arm: vec2f, width: f32) -> f32 {
  let local = (q - origin) * dir;
  return max(hudRect(local, vec2f(0.0), vec2f(arm.x, width)), hudRect(local, vec2f(0.0), vec2f(width, arm.y)));
}

fn hudShapes(q: vec2f, size: vec2f) -> f32 {
  let m = params.margin;
  let c = size * 0.5;
  let x0 = m + 4.0;
  let ym = c.y + clamp(params.exposure * params.exposureKick + sin(params.time * 0.7) * 6.0 + 0.0, -78.0, 78.0);
  let tx = q.x - (x0 + 22.0);
  let tri = clamp((tx * 0.6 - abs(q.y - ym)) * params.unit + 0.5, 0.0, 1.0) * hudRect(q, vec2f(x0 + 22.0, ym - 8.0), vec2f(x0 + 31.0, ym + 8.0));
  let b = vec2f(m + 27.0, m + 24.0);
  let bs = vec2f(40.0, 18.0);
  var s = 0.0;
${d}
  return s;
}

@fragment
fn fs(input: PostIn) -> @location(0) vec4f {
  let unit = params.unit;
  let p = postCoord(input);
  let q = p / unit;
  let size = params.resolution / unit;
  var hud = vec4f(0.0);
  hud = over(hud, vec3f(0.0), hudShapes(q - vec2f(1.5, -1.5), size) * 0.4);
  hud = over(hud, vec3f(0.96), hudShapes(q, size));
${f}
  let rec = params.text1;
  let dotCenter = vec2f(rec.x - unit * 12.0, rec.y + rec.w * 0.5);
  let dotCover = clamp(unit * 9.0 - length(p - dotCenter) + 0.5, 0.0, 1.0);
  let dotShadow = clamp(unit * 9.0 - length(p - dotCenter - vec2f(1.5, -1.5) * unit) + 0.5, 0.0, 1.0);
  hud = over(hud, vec3f(0.0), dotShadow * 0.4 * params.recOn);
  hud = over(hud, vec3f(0.92, 0.07, 0.05), dotCover * params.recOn);

  // 미리 곱한 sRGB 색을 선형으로 바꿔 다시 미리 곱하고 장면 위에 덮는다 (three 길: 선형 프레임 버퍼에서 섞는다)
  let straight = hud.rgb / max(hud.a, 1e-5);
  let scene = inputAt(postUv(input));
  return postOutput(vec4f(srgbToLinear(straight) * hud.a + scene.rgb * (1.0 - hud.a), scene.a));
}
`});function m(t){let l=0,u=0,d=-1,f=new n(n=>{d=-1;let r=n.texture({width:o[0],height:o[1],format:`rgba8unorm`,usage:e.TEXTURE_BINDING|e.COPY_DST|e.RENDER_ATTACHMENT,label:`meadow hud atlas`});return t||r.write(new Uint8Array(o[0]*o[1]*4),o[0]*4),r});return{gpuPass:!0,name:`camcorderHud`,kind:`display`,enabled:!0,set(e,n){l=e,u=n,t?.update(e)},record(e,n){let o=f.get(e.gpu);t&&d!==t.version&&(o.writeImage(t.canvas),d=t.version);let[m,h]=e.size,g=c(m,h),_=s(m/g,h/g),v={unit:g,time:l,recOn:+!!i(l),exposure:u,margin:r.margin,exposureKick:r.exposureKick};a.forEach((e,t)=>{let[n,r,i,a]=_[e];v[`text${t}`]=[n*g,r*g,i*g,a*g]}),e.post.draw(e.graph,{program:p,output:n.output,size:e.size,textures:{input:n.input,atlas:o},values:v})},dispose(){f.release()}}}export{m as createCamcorderHud};