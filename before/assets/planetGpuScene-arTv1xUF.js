import{p as e,r as t}from"./geometry-O2mHj6nX.js";import{a as n,f as r,g as i,h as a,i as o,p as s,r as c,y as l}from"./tuning-DD-Wt98w.js";import{t as u}from"./merge-BPHnPTtM.js";import{a as d}from"./props-Dns9kay7.js";import{n as f,r as p,t as m}from"./shapes-BMdP7j76.js";import{t as h}from"./scenePicker-CNxo_mlY.js";import{t as g}from"./instanceSet-BD2qvGyG.js";import{t as _}from"./material-DuJKxbEK.js";import{i as v,l as y}from"./render-CO8V2V8X.js";import{i as b,r as x}from"./scene-DwxAuNh3.js";import{s as S}from"./sceneObjects-BeZ9H8ch.js";import{a as C,o as w,r as T,t as E}from"./wgsl-lwVmW0Xl.js";import{t as D}from"./texture-D6bSUgeX.js";import{t as O}from"./random-CjMInbdP.js";var k=Math.PI/180,A=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],j=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],M=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ee=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],N=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],P=e=>{let t=Math.hypot(e[0],e[1],e[2]);return t>1e-12?M(e,1/t):[0,1,0]};function F(e,t){let n=e*k,r=t*k;return[Math.cos(n)*Math.sin(r),Math.sin(n),Math.cos(n)*Math.cos(r)]}function I(e){let[t,n,r]=P(e),i=Math.asin(Math.max(-1,Math.min(1,n)))/k,a=Math.atan2(t,r)/k;return a<=-180&&(a+=360),[i,a]}function L(e,t,n){let r=F(e,t),i=[0,1,0],a=A(i,M(r,ee(i,r))),o=Math.hypot(...a)>1e-6?P(a):[0,0,-1],s=Math.cos(n),c=Math.sin(n),l=P(j(M(o,s),M(N(r,o),c)));return{up:r,front:l,side:N(l,r)}}var R=20261221,z=.22;function B(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function te(e,t){let n=e.length,r=Math.floor(t),i=t-r,a=e[(r%n+n)%n],o=e[((r+1)%n+n)%n],s=i*i*(3-2*i);return a+(o-a)*s}function ne(e=512,t=R){let n=B(t),r=new Float32Array(e*e),i=(t,n,i)=>{let a=(Math.round(t)%e+e)%e,o=(Math.round(n)%e+e)%e*e+a;r[o]=r[o]+i*(1-r[o])},a=Math.round(e/12);for(let t=0;t<a;t++){let t=e*(.07+n()*.13),r=e*(.35+n()*.45),a=e*(.4+n()*1.6)*(n()<.5?-1:1),o=(n()-.5)*1.2,s=n()*e,c=n()*e,l=.25+n()*.45,u=Math.max(4,Math.round(t)),d=r/Math.abs(a);for(let e=0;e<u;e++){let r=(e/(u-1)-.5)*t,f=l*(.45+n()*.55),p=n()*.18,m=1-n()*.3,h=Float32Array.from({length:64},()=>n()),g=.05+n()*.35,_=a+r,v=Math.ceil(Math.abs(d*_)*2);for(let e=0;e<=v;e++){let t=e/v;if(t<p||t>m||te(h,t*24)<g*(.4+.6*t))continue;let n=1-.55*t,a=(t-.5)*d,l=Math.sin(a)*_,u=(1-Math.cos(a))*_-r;i(s+l*Math.cos(o)-u*Math.sin(o),c+l*Math.sin(o)+u*Math.cos(o),f*n*.32)}}}let o=new Float32Array(e*e);for(let t=0;t<e;t++){let n=(t-1+e)%e*e,i=(t+1)%e*e;for(let a=0;a<e;a++){let s=r[t*e+a]*.6+(r[n+a]+r[i+a])*.2;o[t*e+a]=z+.78*Math.min(1,s*1.25)}}return o}function re(e=512,t=R){let n=ne(e,t),r=new Uint8Array(e*e*4);for(let e=0;e<n.length;e++){let t=Math.round(n[e]*255);r.set([t,t,t,255],e*4)}return r}var ie={name:`voronoi`,source:`// 3D 보로노이 칸 (WGSL판, TSL \`lib/shading/node/voronoi.ts\`와 같은 식). 자리 p(칸 하나 = 1)에서 가장 가까운 점과 둘째로 가까운 점을 찾는다.
// 칸마다 점 하나를 hash3로 흩고(jitter 0이면 칸 가운데, 1이면 칸 전체), 거리는 flow 방향으로 stretch배 늘인 잣대로 재서 칸이 그 방향으로 길쭉해진다.
#import hash

struct VoronoiCells {
  nearest: vec3f,
  second: vec3f,
  /// 둘째 거리 - 첫째 거리 (칸 경계에서 0)
  gap: f32,
}

fn voronoi3(p: vec3f, flow: vec3f, stretch: f32, jitter: f32) -> VoronoiCells {
  let cell = floor(p);
  let f = normalize(flow);
  // 흐름 방향 성분을 1/stretch로 줄여 재면 그 방향으로 stretch배 긴 칸이 된다
  let squeeze = 1.0 / (stretch * stretch) - 1.0;
  var nearest = vec3f(0.0);
  var second = vec3f(0.0);
  var d1 = 1e9;
  var d2 = 1e9;
  for (var z = -1; z < 2; z++) {
    for (var y = -1; y < 2; y++) {
      for (var x = -1; x < 2; x++) {
        let c = cell + vec3f(f32(x), f32(y), f32(z));
        let jit = vec3f(hash3(c), hash3(c + vec3f(17.1, 3.7, 9.3)), hash3(c + vec3f(5.3, 21.9, 13.7)));
        // 묶음은 TSL판과 같게 둔다 (hash3가 작은 반올림 차이를 키운다)
        let point = c + ((jit - 0.5) * jitter + 0.5);
        let delta = point - p;
        let along = dot(delta, f);
        let d = dot(delta, delta) + along * along * squeeze;
        let isFirst = d < d1;
        let isSecond = d < d2;
        // 첫째가 바뀌면 옛 첫째가 둘째로 내려간다
        second = select(select(second, point, isSecond), nearest, isFirst);
        d2 = select(select(d2, d, isSecond), d1, isFirst);
        nearest = select(nearest, point, isFirst);
        d1 = select(d1, d, isFirst);
      }
    }
  }
  return VoronoiCells(nearest, second, sqrt(d2) - sqrt(d1));
}
`},ae=1.3;function oe(e){if(!e.enabled)return[];let t=O(Math.round(e.seed)*6151+17),n=Math.max(0,Math.round(e.count)),r=[];for(let i=0;i<n;i++){let a=(i+.5+(t()-.5)*.7)/n*360-180,o=(t()*2-1)*e.band,s=Math.PI/2+(t()-.5)*.6,c=e.size*(.7+t()*.6),l=Math.min(1+e.height+(t()*2-1)*e.heightJitter,ae-c*1.2),u=e.speed*(.8+t()*.4),d=[],f=3+Math.floor(t()*3);for(let e=0;e<f;e++){let n=f===1?0:e/(f-1)-.5,r=1-Math.abs(n)*1.2;d.push({x:n*1.6+(t()-.5)*.25,y:r*.25+(t()-.5)*.1,z:(t()-.5)*.45,radius:.42+r*.3+t()*.12})}r.push({latitude:o,longitude:a,heading:s,orbit:l,size:c,speed:u,puffs:d})}return r}var V=6e3,H=Math.PI*(3-Math.sqrt(5)),U=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},W=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function G(e,t,n,r=[],o=1){if(!t.enabled||t.density<=0)return[];let s=Math.max(1,Math.round(t.candidates)),c=Math.round(t.seed),u=O(c*7919+101),d=i(c+4049),f=Math.sqrt(4*Math.PI/s)*.35,p=Math.cos(t.clear),m=[];for(let i=0;i<s&&m.length<6e3;i++){let c=u()*2-1,h=u()*2-1,g=u(),_=u(),v=u(),y=u()*Math.PI*2,b=u()*2-1,x=1-2*(i+.5)/s,S=Math.sqrt(1-x*x),C=i*H,w=[Math.cos(C)*S,x,Math.sin(C)*S],T=Math.abs(w[1])<.9?K([w[2],0,-w[0]]):K([0,-w[2],w[1]]),E=[w[1]*T[2]-w[2]*T[1],w[2]*T[0]-w[0]*T[2],w[0]*T[1]-w[1]*T[0]];w=K([w[0]+(T[0]*c+E[0]*h)*f,w[1]+(T[1]*c+E[1]*h)*f,w[2]+(T[2]*c+E[2]*h)*f]);let D=e.heightAt(w)-n;if(D<t.shore||D>t.treeLine||r.some(e=>W(e,w)>p))continue;let O=t.clumpScale,k=a(d,w[0]*O,w[1]*O,w[2]*O,3),A=1-U(t.treeLine*.75,t.treeLine,D);if(g>=t.density*U(t.clump,t.clump+.25,k)*A||W(l(e,o,w),w)<t.flatness)continue;let j=_<.2+.7*U(t.pineLine*.6,t.pineLine*1.4,D)?`pine`:`roundTree`,M=(t.sizeMin+(t.sizeMax-t.sizeMin)*v)*(.75+.25*A);m.push({kind:j,direction:w,heading:y,size:M,tint:b})}return m}function K([e,t,n]){let r=Math.hypot(e,t,n)||1;return[e/r,t/r,n/r]}var q=`#import color, noise, hash, voronoi
const PLANET_PI = 3.141592653589793;

// 방향(행성 가운데 기준)의 높이 그림 좌표 (equirectUv)
fn equirectUv(direction: vec3f) -> vec2f {
  let d = normalize(direction);
  return vec2f(atan2(d.z, d.x) / (PLANET_PI * 2.0) + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PLANET_PI + 0.5);
}

fn groundHeight(direction: vec3f) -> f32 {
  return textureSampleLevel(heightsTexture, heightsSampler, equirectUv(direction), 0.0).r;
}

struct PaintCell {
  height: f32,
  random: vec3f,
  grain: f32,
}

struct PaintCells {
  first: PaintCell,
  second: PaintCell,
  blend: f32,
}

fn paintCell(point: vec3f, p: vec3f, along: vec3f, across: vec3f, gx: vec2f, gy: vec2f) -> PaintCell {
  // 칸 난수는 칸 번호(정수)로 낸다 (실수 해시는 한 ulp 차이에 값이 바뀐다, TSL판과 같은 식)
  let random = vec3f(pcg3d(vec3u(vec3i(floor(point)) + vec3i(65536)))) / 4294967296.0;
  let d = p - point;
  // 칸마다 붓결 그림의 다른 곳을 쓴다
  let uv = vec2f(dot(d, along) / material.stretch, dot(d, across)) / material.grainScale + random.xy * 7.31;
  return PaintCell(groundHeight(point), random, textureSampleGrad(strokesTexture, strokesSampler, uv, gx, gy).r);
}

// 표면 자리의 붓 조각: 첫째·둘째 칸과 둘째 칸을 섞는 몫 (경계에서 0.5)
fn paintCells(worldPos: vec3f, normal: vec3f) -> PaintCells {
  let up = normalize(worldPos);
  let east = cross(vec3f(0.0, 1.0, 0.0), up);
  // 0이 되지 않게 조금 더한다 (극에서 동쪽이 없다)
  let flow = cross(up, normal) + east * 0.2 + vec3f(0.002, 0.001, 0.003);
  let along = normalize(flow - up * dot(flow, up));
  let across = cross(up, along);
  let q = worldPos * 9.0;
  let shake = (vec3f(fbm3(q), fbm3(q + vec3f(31.7, 5.3, 11.1)), fbm3(q + vec3f(7.9, 23.3, 2.7))) - 0.5) * (material.wobble * 2.0);
  let p = worldPos / material.size + shake;
  let cells = voronoi3(p, flow, material.stretch, 0.85);
  // 칸 경계에서 좌표가 끊겨도 밉맵 단계가 튀지 않게, 끊기지 않는 좌표의 미분으로 고른다
  let flowUv = vec2f(dot(p, along) / material.stretch, dot(p, across)) / material.grainScale;
  let gx = dpdx(flowUv);
  let gy = dpdy(flowUv);
  return PaintCells(paintCell(cells.nearest, p, along, across, gx, gy), paintCell(cells.second, p, along, across, gx, gy), 0.5 * (1.0 - smoothstep(0.0, material.soft, cells.gap)));
}

// 칸 색: 칸 난수로 색조(회색 축 둘레로 돌리기)·밝기·채도를 흔들고, 붓결이 짙은 곳은 진하게, 옅은 곳은 종이가 비치게 한다
fn cellColor(color: vec3f, cell: PaintCell) -> vec3f {
  let r = (cell.random - 0.5) * 2.0;
  let k = vec3f(0.57735);
  let theta = r.x * material.hue * PLANET_PI;
  let c = color * cos(theta) + cross(k, color) * sin(theta) + k * dot(k, color) * (1.0 - cos(theta));
  let grey = luminance(c);
  let tinted = max(mix(vec3f(grey), c, r.z * material.saturation + 1.0) * (r.y * material.paintValue + 1.0), vec3f(0.0));
  let g = cell.grain * 2.0 - 1.0;
  let deep = tinted * (1.0 - max(g, 0.0) * material.grain * 0.35);
  return mix(deep, material.paper, max(-g, 0.0) * material.grain * 0.35);
}

fn paintMix(own: vec3f, first: vec3f, second: vec3f, cells: PaintCells) -> vec3f {
  let a = cellColor(first, cells.first);
  let b = cellColor(second, cells.second);
  return mix(own, mix(a, b, cells.blend), material.strength);
}
`,J=[{name:`size`,type:`f32`,default:.035},{name:`stretch`,type:`f32`,default:2.4},{name:`soft`,type:`f32`,default:.35},{name:`wobble`,type:`f32`,default:.45},{name:`strength`,type:`f32`,default:.85},{name:`hue`,type:`f32`,default:.06},{name:`paintValue`,type:`f32`,default:.08},{name:`saturation`,type:`f32`,default:.12},{name:`grain`,type:`f32`,default:.5},{name:`grainScale`,type:`f32`,default:2},{name:`paper`,type:`vec3f`,default:[.85,.82,.76]}],Y=[{name:`heights`,sampler:{wrapU:`repeat`,wrapV:`clamp-to-edge`,filter:`linear`}},{name:`strokes`,sampler:{wrap:`repeat`,filter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4}}],se=[C({name:`planet.ground`,params:[...J,{name:`radius`,type:`f32`,default:1},{name:`seaLevel`,type:`f32`,default:0},{name:`beach`,type:`f32`,default:.012},{name:`forestLine`,type:`f32`,default:.07},{name:`rockLine`,type:`f32`,default:.13},{name:`snowLine`,type:`f32`,default:.19},{name:`blend`,type:`f32`,default:.012},{name:`cliff`,type:`f32`,default:.82},{name:`groundRoughness`,type:`f32`,default:.85},{name:`sand`,type:`vec3f`,default:[0,0,0]},{name:`grass`,type:`vec3f`,default:[0,0,0]},{name:`forest`,type:`vec3f`,default:[0,0,0]},{name:`rock`,type:`vec3f`,default:[0,0,0]},{name:`snow`,type:`vec3f`,default:[0,0,0]}],textures:Y,coat:`${q}
fn band(height: f32, edge: f32) -> f32 {
  return smoothstep(edge - material.blend, edge + material.blend, height);
}

// 높이·기울기(1이 평지)의 땅 색
fn bandColor(height: f32, slope: f32) -> vec3f {
  let shore = material.seaLevel + material.beach;
  var color = material.sand;
  color = mix(color, material.grass, band(height, shore));
  color = mix(color, material.forest, band(height, material.forestLine));
  color = mix(color, material.rock, band(height, material.rockLine));
  // 가파른 비탈 (모래톱 위만)
  let steep = (1.0 - smoothstep(material.cliff - 0.05, material.cliff + 0.05, slope)) * band(height, shore);
  color = mix(color, material.rock, steep);
  // 눈은 평평한 곳에 먼저 앉는다
  let snow = band(height, material.snowLine) * smoothstep(material.cliff - 0.12, material.cliff + 0.04, slope);
  return mix(color, material.snow, snow);
}

fn pbrCoat(surface: CoatSurface, input: VertexOut, world: vec3f, normal: vec3f) -> CoatSurface {
  let up = normalize(world);
  // 띠 경계가 줄자로 그은 듯하지 않게 높이를 조금 흔든다
  let wobble = (fbm3(world * 7.0) - 0.5) * material.blend * 1.6;
  let height = length(world) - material.radius + wobble;
  let slope = dot(normal, up);
  let own = bandColor(height, slope);
  let cells = paintCells(world, normal);
  let base = paintMix(own, bandColor(cells.first.height, slope), bandColor(cells.second.height, slope), cells);
  return CoatSurface(base, material.groundRoughness, surface.metallic);
}`}),C({name:`planet.sea`,params:[...J,{name:`seaLevel`,type:`f32`,default:0},{name:`deep`,type:`vec3f`,default:[0,0,0]},{name:`shallow`,type:`vec3f`,default:[0,0,0]},{name:`shallowDepth`,type:`f32`,default:.03},{name:`foam`,type:`vec3f`,default:[1,1,1]},{name:`foamWidth`,type:`f32`,default:.008},{name:`waves`,type:`f32`,default:.3},{name:`waveScale`,type:`f32`,default:9},{name:`seaRoughness`,type:`f32`,default:.2},{name:`time`,type:`f32`,default:0}],textures:Y,coat:`${q}
fn depthColor(d: f32) -> vec3f {
  return mix(material.shallow, material.deep, smoothstep(0.0, material.shallowDepth, d));
}

fn pbrCoat(surface: CoatSurface, input: VertexOut, world: vec3f, normal: vec3f) -> CoatSurface {
  // 행성 가운데가 원점이라 월드 자리가 곧 방향이다
  let depth = max(material.seaLevel - groundHeight(world), 0.0);
  let cells = paintCells(world, normal);
  var color = paintMix(depthColor(depth), depthColor(max(material.seaLevel - cells.first.height, 0.0)), depthColor(max(material.seaLevel - cells.second.height, 0.0)), cells);
  // 물결: 천천히 흐르는 노이즈의 높은 곳을 밝은 줄로
  let t = material.time;
  let drift = vec3f(t * 0.02, t * -0.013, t * 0.017);
  let ripple = fbm3(world * material.waveScale + drift);
  color = mix(color, material.shallow * 1.25 + 0.04, smoothstep(0.58, 0.74, ripple) * material.waves);
  // 거품: 물가에 붙은 띠와, 바다 쪽에서 밀려오는 줄 (노이즈로 끊는다). 폭 0이면 거품이 없다
  let width = max(material.foamWidth, 1e-5);
  let on = step(1e-5, material.foamWidth);
  let shore = (1.0 - smoothstep(0.0, width * 0.6, depth)) * on;
  let phase = fract(depth / (width * 1.5) + t * 0.18);
  let lineBand = smoothstep(0.0, 0.12, phase) * (1.0 - smoothstep(0.14, 0.38, phase));
  let reach = (1.0 - smoothstep(width, width * 3.0, depth)) * on;
  let breakup = smoothstep(0.42, 0.62, fbm3(world * (material.waveScale * 4.0) + drift * 3.0));
  let foam = max(shore, lineBand * reach * breakup);
  return CoatSurface(mix(color, material.foam, foam), mix(material.seaRoughness, 0.9, foam), surface.metallic);
}`})],X=.012,ce=.25,le=4096,ue=1.32,de=4,fe=300,pe=300;function Z(e,t,n,r){return[e[0],e[1],e[2],0,t[0],t[1],t[2],0,n[0],n[1],n[2],0,r[0],r[1],r[2],1]}function Q(e,[t,n,r],i){let{up:a,front:o,side:s}=L(t,n,r),c=1+e.heightAt(a)-ce*X*i,l=X*i;return Z([s[0]*l,s[1]*l,s[2]*l],[a[0]*l,a[1]*l,a[2]*l],[-o[0]*l,-o[1]*l,-o[2]*l],[a[0]*c,a[1]*c,a[2]*c])}var $=(e,t)=>{let n=m;return e===`house`?n.roofs[d(t,n.roofs.length)]:e===`lighthouse`?n.towerRed:e===`pine`?n.pine:e===`roundTree`?n.leaf:n.rock},me={house:.8,lighthouse:.8,pine:.8,roundTree:.8,rock:.9};function he(e){return u(e.puffs.map(e=>t({radius:e.radius,detail:1}).scale(1,.72,1).translate(e.x,e.y,e.z).computeVertexNormals()))}var ge=class{field;scene=new w(`planet`);lights=new y;shadow=new v({size:le,depthBias:0,slopeBias:0,redraw:`changed`});terrain;heights;strokes=new D(re(512),512,512,`rgba8unorm`,{mipmaps:!0,label:`brush strokes`});ground;sea;seaMesh;props;propKinds;materials=new Map;forest;trees=[];cloudNode=new b(`clouds`);clouds=[];cloudShadowAt=0;heightsDirty=!1;heightsBaked=performance.now();forestDirty=!1;forestGrown=0;picker=new h(e=>e===this.sea);constructor(t,i){this.field=i,E(t),t.shaders.register(ie);for(let e of se)t.materials.register(e);t.lights=this.lights,t.enable(this.shadow),this.terrain=new s(i,1),this.heights=new r(i),this.ground=new _(`planet.ground`,{},`planet ground`).setTexture(`heights`,this.heights.texture).setTexture(`strokes`,this.strokes),this.sea=new _(`planet.sea`,{},`planet sea`).setTexture(`heights`,this.heights.texture).setTexture(`strokes`,this.strokes);let a=new x(this.terrain.geometry,this.ground,`planet-ground`);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.seaMesh=new x(e({radius:1,widthSegments:128,heightSegments:96}),this.sea,`planet-sea`),this.seaMesh.receiveShadow=!0,this.propKinds=this.makeKinds(),this.props=S(n,this.propKinds,c.objects);let o=new b(`planet-props`);o.add(...this.props.map(e=>e.instance.node)),this.forest={pine:this.treeSets(`pine`),roundTree:this.treeSets(`roundTree`)};let l=new b(`planet-forest`);for(let{trunk:e,crown:t}of Object.values(this.forest))l.add(e,t);this.rebuildClouds(),this.scene.add(a,this.seaMesh,o,l,this.cloudNode),this.growForest(),t.addScene(this.scene)}propsMoved(){this.forestDirty=!0,this.shadow.invalidate()}pick(e,t,n,r){let i=this.props.map(e=>({id:e.id,node:e.instance.node}));return this.picker.pick(this.scene,i,r,e,t,n)}terrainChanged(){this.terrain.update();for(let e of this.props)this.propKinds[e.kind].place(e.instance,e.spot);this.refitForest(),this.forestDirty=!0,this.heightsDirty=!0,this.shadow.invalidate()}rebuildClouds(){for(let{node:e}of this.clouds)this.cloudNode.remove(e);let e=this.fixed(c.clouds.color,1);this.clouds=oe(c.clouds).map(t=>{let{up:n,front:r,side:i}=L(t.latitude,t.longitude,t.heading),a=t.size,o=Z([i[0]*a,i[1]*a,i[2]*a],[n[0]*a,n[1]*a,n[2]*a],[-r[0]*a,-r[1]*a,-r[2]*a],[n[0]*t.orbit,n[1]*t.orbit,n[2]*t.orbit]),s=new x(he(t),e,`planet-cloud`);return s.castShadow=s.receiveShadow=!0,this.cloudNode.add(s),{node:s,cloud:t,base:o}}),this.shadow.invalidate()}markForest(){this.forestDirty=!0}sync(e){let t=c.light,n=c.shadow;this.lights.setSun(e,[t.sunColor[0]*t.sunStrength,t.sunColor[1]*t.sunStrength,t.sunColor[2]*t.sunStrength]).setAmbient([t.sky[0]*t.ambient,t.sky[1]*t.ambient,t.sky[2]*t.ambient],[t.ground[0]*t.ambient,t.ground[1]*t.ambient,t.ground[2]*t.ambient],e);let r=this.lights.sun.shadow,i=n.enabled?{center:[0,0,0],radius:ue,distance:de,bias:n.bias,normalBias:n.normalBias,softness:n.softness*1.5}:null;JSON.stringify(r)!==JSON.stringify(i)&&this.lights.setShadow(i);let a=c.terrain;this.ground.set(`radius`,1).set(`seaLevel`,c.sea.level).set(`beach`,a.beach).set(`forestLine`,a.forestLine).set(`rockLine`,a.rockLine).set(`snowLine`,a.snowLine).set(`blend`,a.blend).set(`cliff`,a.cliff).set(`groundRoughness`,a.roughness).set(`sand`,a.sand).set(`grass`,a.grass).set(`forest`,a.forest).set(`rock`,a.rock).set(`snow`,a.snow);let o=c.brush,s=performance.now(),l=c.sea;for(let e of[this.ground,this.sea])e.set(`size`,o.size).set(`stretch`,o.stretch).set(`soft`,o.soft).set(`wobble`,o.wobble).set(`strength`,o.enabled?o.strength:0).set(`hue`,o.hue).set(`paintValue`,o.value).set(`saturation`,o.saturation).set(`grain`,o.grain).set(`grainScale`,o.grainScale).set(`paper`,o.paper);this.sea.set(`seaLevel`,l.level).set(`deep`,l.color).set(`shallow`,l.shallow).set(`shallowDepth`,l.shallowDepth).set(`foam`,l.foam).set(`foamWidth`,l.foamWidth).set(`waves`,l.waves).set(`waveScale`,l.waveScale).set(`seaRoughness`,l.roughness).set(`opacity`,l.opacity).set(`time`,s/1e3%1e3),this.seaMesh.setScale(1+l.level),this.seaMesh.visible=l.visible,this.heightsDirty&&s-this.heightsBaked>=fe&&(this.heights.update(),this.heightsDirty=!1,this.heightsBaked=s),this.forestDirty&&s-this.forestGrown>=pe&&this.growForest();let u=c.clouds,d=s/1e3;for(let{node:e,cloud:t,base:n}of this.clouds)e.setLocalMatrix(_e(t.speed*d,n));this.cloudNode.visible=u.enabled,u.enabled&&this.clouds.length>0&&u.speed>0&&s-this.cloudShadowAt>=1e3/u.shadowRate&&(this.cloudShadowAt=s,this.shadow.invalidate())}growForest(){let e=this.props.map(e=>F(e.spot[0],e.spot[1])),t=c.forest;this.trees=G(this.field,t,c.sea.level,e,1),this.refitForest(),this.paintForest(),this.forestDirty=!1,this.forestGrown=performance.now(),this.shadow.invalidate()}treeSets(e){let{trunk:t,crown:n}=p(e),r=m,i=new g(t,this.fixed(r.trunk,.8),[`instanceMatrix`],64,`forest-${e}-trunk`),a=new g(n,this.fixed(r.leaf,.8),[`instanceMatrix`,`instanceColor`],64,`forest-${e}-crown`);for(let e of[i,a])e.castShadow=e.receiveShadow=!0;return{trunk:i,crown:a}}refitForest(){let e={pine:0,roundTree:0};for(let t of this.trees)e[t.kind]++;for(let t of[`pine`,`roundTree`])this.forest[t].trunk.setCount(Math.min(e[t],V)),this.forest[t].crown.setCount(Math.min(e[t],V)),e[t]=0;for(let t of this.trees){let{trunk:n,crown:r}=this.forest[t.kind],i=e[t.kind]++,[a,o]=I(t.direction),s=Q(this.field,[a,o,t.heading,1,0],t.size);n.data.set(s,i*n.stride+n.offsetOf(`instanceMatrix`)),r.data.set(s,i*r.stride+r.offsetOf(`instanceMatrix`))}for(let{trunk:e,crown:t}of Object.values(this.forest))e.markChanged(),t.markChanged()}paintForest(){let e=c.forest,t={pine:0,roundTree:0};for(let n of this.trees){let r=n.kind===`pine`?e.pine:e.leaf,i=1+n.tint*e.tint,a=this.forest[n.kind].crown,o=t[n.kind]++*a.stride+a.offsetOf(`instanceColor`);a.data[o]=r[0]*i*(1+n.tint*e.tint*.4),a.data[o+1]=r[1]*i,a.data[o+2]=r[2]*i*(1-n.tint*e.tint*.3)}for(let{crown:e}of Object.values(this.forest))e.markChanged()}fixed(e,t){let n=`${e.join(`,`)}:${t}`,r=this.materials.get(n);return r||(r=new _(T.name,{baseColor:e,roughness:t},`planet ${n}`),this.materials.set(n,r)),r}makeKinds(){let e=(e,t)=>{e.node.setLocalMatrix(Q(this.field,t,e.size))},t=(t,n=()=>1)=>({...o[t],params:o[t].params,build:({id:r,params:i},a)=>{let o=new b(r),s=this.fixed($(t,r),me[t]);for(let e of f(t,n(i))){let t=e.material===`accent`?s:this.fixed(e.material.color,e.material.roughness),n=new x(e.geometry,t,`${r} part`).setPosition(...e.position);n.castShadow=n.receiveShadow=!0,o.add(n)}let c={node:o,size:i.size};return e(c,a),c},place:e});return{house:t(`house`),lighthouse:t(`lighthouse`),pine:t(`pine`),roundTree:t(`roundTree`),rock:t(`rock`,e=>e.seed)}}};function _e(e,t){let n=Math.cos(e),r=Math.sin(e),i=t.slice();for(let e=0;e<4;e++){let a=t[e*4],o=t[e*4+2];i[e*4]=n*a+r*o,i[e*4+2]=-r*a+n*o}return i}export{ge as PlanetGpuScene,Q as propMatrix};