import{c as e,s as t}from"./render-Bcss3apn.js";import{o as n,r,t as i}from"./params-Bd9EjB9J.js";import{Z as a,v as o}from"./gpu-CVKGO8J5.js";import{t as s}from"./owned-DZXdRm3P.js";import{y as c}from"./geometry-BKpVux-m.js";import{n as l}from"./params-Ckn0l4yJ.js";var u=8,d=new e({label:`bloom.prefilter`,textures:[{name:`input`}],params:[{name:`sourceTexel`,type:`vec2f`},{name:`threshold`,type:`f32`},{name:`knee`,type:`f32`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let o = params.sourceTexel;
  let c = (inputAt(uv + vec2f(-o.x, -o.y)).rgb + inputAt(uv + vec2f(o.x, -o.y)).rgb + inputAt(uv + vec2f(-o.x, o.y)).rgb + inputAt(uv + vec2f(o.x, o.y)).rgb) * 0.25;
  let peak = max(c.r, max(c.g, c.b));
  var soft = clamp(peak - params.threshold + params.knee, 0.0, params.knee * 2.0);
  soft = soft * soft / (params.knee * 4.0 + 1e-4);
  return vec4f(c * max(soft, peak - params.threshold) / max(peak, 1e-4), 1.0);
}`}),f=new e({label:`bloom.down`,textures:[{name:`input`}],params:[{name:`sourceTexel`,type:`vec2f`}],shader:`fn tap(uv: vec2f, x: f32, y: f32) -> vec3f {
  return inputAt(uv + vec2f(x, y) * params.sourceTexel).rgb;
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let center = tap(uv, 0.0, 0.0);
  let inner = tap(uv, -1.0, -1.0) + tap(uv, 1.0, -1.0) + tap(uv, -1.0, 1.0) + tap(uv, 1.0, 1.0);
  let cross4 = tap(uv, -2.0, 0.0) + tap(uv, 2.0, 0.0) + tap(uv, 0.0, -2.0) + tap(uv, 0.0, 2.0);
  let corners = tap(uv, -2.0, -2.0) + tap(uv, 2.0, -2.0) + tap(uv, -2.0, 2.0) + tap(uv, 2.0, 2.0);
  return vec4f(center * 0.125 + inner * 0.125 + cross4 * 0.0625 + corners * 0.03125, 1.0);
}`}),p=new e({label:`bloom.up`,textures:[{name:`input`},{name:`base`}],params:[{name:`sourceTexel`,type:`vec2f`},{name:`radius`,type:`f32`}],shader:`fn tap(uv: vec2f, x: f32, y: f32) -> vec3f {
  return inputAt(uv + vec2f(x, y) * params.sourceTexel * params.radius).rgb;
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let tent = tap(uv, 0.0, 0.0) * 4.0
    + (tap(uv, -1.0, 0.0) + tap(uv, 1.0, 0.0) + tap(uv, 0.0, -1.0) + tap(uv, 0.0, 1.0)) * 2.0
    + tap(uv, -1.0, -1.0) + tap(uv, 1.0, -1.0) + tap(uv, -1.0, 1.0) + tap(uv, 1.0, 1.0);
  return vec4f(baseAt(uv).rgb + tent / 16.0, 1.0);
}`}),m=new e({label:`bloom.composite`,textures:[{name:`input`},{name:`bloom`}],params:[{name:`tint`,type:`vec3f`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  return postOutput(vec4f(scene.rgb + bloomAt(uv).rgb * params.tint, scene.a));
}`});function h(e){return{gpuPass:!0,name:`bloom`,kind:`linear`,get enabled(){return e.enabled},record(t,n){let{graph:r,post:i}=t,a=Math.max(1,Math.min(u,Math.round(e.levels))),o=[],[s,c]=t.size;for(let e=0;e<a;e++)s=Math.max(1,Math.round(s/2)),c=Math.max(1,Math.round(c/2)),o.push([s,c]);let l=(e,t)=>r.createTexture({label:`bloom ${e} ${t}`,format:`rgba16float`,size:{width:o[t][0],height:o[t][1]}}),h=o.map((e,t)=>l(`down`,t));i.draw(r,{program:d,output:h[0],size:o[0],textures:{input:n.input},values:{sourceTexel:[1/t.size[0],1/t.size[1]],threshold:e.threshold,knee:Math.max(e.knee,.001)}});for(let e=1;e<a;e++)i.draw(r,{program:f,output:h[e],size:o[e],textures:{input:h[e-1]},values:{sourceTexel:[1/o[e-1][0],1/o[e-1][1]]}});let g=h[a-1];for(let t=a-2;t>=0;t--){let n=l(`up`,t);i.draw(r,{program:p,output:n,size:o[t],textures:{input:g,base:h[t]},values:{sourceTexel:[1/o[t+1][0],1/o[t+1][1]],radius:e.radius}}),g=n}let _=e.intensity/a;i.draw(r,{program:m,output:n.output,size:t.size,textures:{input:n.input,bloom:g},values:{tint:e.tint.map(e=>e*_)}})},dispose(){}}}var g=new e({label:`depthOfField`,textures:[{name:`input`},{name:`depth`,sample:`unfilterable`}],params:[{name:`camera`,type:`vec2f`},{name:`focus`,type:`vec2f`},{name:`scale`,type:`f32`},{name:`maxRadius`,type:`f32`}],defines:{SAMPLES:72},shader:`// 피사계 심도 (gpu판, TSL \`node/passes/depthOfField.ts\`와 같은 식): 한 패스 모으기 흐림. 표본 수 SAMPLES는 굽는다.
// 깊이(\`depth\`, r32float NDC)로 픽셀마다 흐림 반지름을 정한다.

const GOLDEN_ANGLE = 2.39996323;

fn viewDistance(uv: vec2f) -> f32 {
  let d = depthAt(uv).r;
  return params.camera.x * params.camera.y / (params.camera.y - d * (params.camera.y - params.camera.x));
}

fn blurRadius(distance: f32) -> f32 {
  let diopter = 1.0 / distance;
  let outside = max(params.focus.x - diopter, 0.0) + max(diopter - params.focus.y, 0.0);
  return min(outside * params.scale, params.maxRadius);
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv0 = postUv(p);
  let pixel = params.texel;
  let centerDistance = viewDistance(uv0);
  let centerRadius = blurRadius(centerDistance);
  let center = inputAt(uv0);
  var color = center.rgb;
  var total = 1.0;
  // 표본 사이 간격만큼 경계를 부드럽게 한다
  let edge = params.maxRadius / sqrt(f32(SAMPLES));
  for (var i = 0; i < SAMPLES; i++) {
    let fi = f32(i);
    let radius = params.maxRadius * sqrt((fi + 0.5) / f32(SAMPLES));
    let angle = fi * GOLDEN_ANGLE;
    let uv = clamp(uv0 + vec2f(cos(angle), sin(angle)) * radius * pixel, pixel * 0.5, vec2f(1.0) - pixel * 0.5);
    let sampleDistance = viewDistance(uv);
    var sampleRadius = blurRadius(sampleDistance);
    if (sampleDistance > centerDistance) {
      sampleRadius = min(sampleRadius, centerRadius * 2.0);
    }
    let weight = smoothstep(radius - edge, radius + edge, sampleRadius);
    color += mix(color / total, inputAtLod(uv, 0.0).rgb, weight);
    total += 1.0;
  }
  return postOutput(vec4f(color / total, center.a));
}
`});function _(e){let t=Math.max(1,Math.round(e.samples)),n=1,r=1,i=1;return{gpuPass:!0,name:`depthOfField`,kind:`linear`,needsDepth:!0,get enabled(){return e.enabled},setFocus(e,t){n=e,r=t},setBlurScale(e){i=e},record(a,o){if(!a.depth)throw Error(`depthOfField: 체인이 깊이를 주지 않았습니다`);a.post.draw(a.graph,{program:g,output:o.output,size:a.size,textures:{input:o.input,depth:a.depth},defines:{SAMPLES:t},values:{camera:[a.camera.near,a.camera.far],focus:[1/r,1/n],scale:e.aperture*a.size[1]*i,maxRadius:e.maxRadius*a.size[1]*i}})},dispose(){}}}var v=new e({label:`filmLook`,textures:[{name:`input`}],params:[{name:`clock`,type:`f32`},{name:`unit`,type:`f32`},{name:`grain`,type:`vec2f`},{name:`scanline`,type:`f32`},{name:`vignette`,type:`f32`},{name:`flicker`,type:`f32`},{name:`tracking`,type:`vec2f`},{name:`wash`,type:`vec4f`}],shader:`// 필름 룩 (display, gpu판. TSL \`node/passes/filmLook.ts\`와 같은 식): 화면 출력값(sRGB) 기준으로 미리 곱한 색을 덮는다.
// 입력(선형)을 sRGB로 바꾼 값 위에 직접 섞고 선형으로 되돌려 낸다 (캔버스에 쓰면 postOutput이 다시 sRGB로).
#import hash, color

const TAU = 6.2831853;

/// 미리 곱한 색 s(rgb, a) 위에 c를 a만큼 덮는다
fn over(s: vec4f, c: vec3f, a: f32) -> vec4f {
  return vec4f(c * a + s.rgb * (1.0 - a), a + s.a * (1.0 - a));
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let coord = postCoord(p);
  let uv = postUv(p);
  let clock = params.clock;
  var s = vec4f(0.0);
  s = over(s, params.wash.xyz, params.wash.w);
  let d = (uv - 0.5) * vec2f(params.resolution.x / params.resolution.y, 1.0);
  s = over(s, vec3f(0.0), smoothstep(0.35, 1.05, length(d)) * params.vignette);
  let period = max(2.0, params.unit * 2.5);
  s = over(s, vec3f(0.0), params.scanline * (sin(coord.y * TAU / period) * 0.5 + 0.5));
  s = over(s, vec3f(0.0), params.flicker * hash(vec2f(3.0, 7.0), floor(clock * 24.0)));
  let band = fract(clock * params.tracking.y) * 1.3 - 0.15;
  let bandDistance = (uv.y - band) / 0.012;
  let track = exp(-(bandDistance * bandDistance));
  s = over(s, vec3f(1.0), track * params.tracking.x * hash(vec2f(floor(coord.x / 3.0), floor(coord.y / 2.0)), floor(clock * 30.0)));
  let cell = floor(coord / params.grain.y);
  let seed = floor(clock * 30.0);
  let n = hash(cell, seed) + hash(cell + 101.0, seed + 17.0) - 1.0;
  s = over(s, vec3f(step(0.0, n)), abs(n) * params.grain.x);
  let scene = inputAt(uv);
  let display = linearToSrgb(clamp(scene.rgb, vec3f(0.0), vec3f(1.0)));
  return postOutput(vec4f(srgbToLinear(s.rgb + display * (1.0 - s.a)), scene.a));
}
`});function y(e){let t=0;return{gpuPass:!0,name:`filmLook`,kind:`display`,get enabled(){return e.enabled},setClock(e){t=e},record(r,i){r.post.draw(r.graph,{program:v,output:i.output,size:r.size,textures:{input:i.input},values:{clock:t,unit:n(r.size[0],r.size[1],e.scanlineHeight),grain:[e.grain,e.grainPixels],scanline:e.scanline,vignette:e.vignette,flicker:e.flicker,tracking:[e.tracking,e.trackingSpeed],wash:[...e.washColor,e.washAmount]}})},dispose(){}}}var b=.25,x=new e({label:`hdrCamera.meter`,textures:[{name:`input`}],params:[{name:`centerWeight`,type:`f32`}],shader:`#import color

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let cell = 1.0 / 64.0;
  var sum = 0.0;
  for (var j = 0; j < 4; j++) {
    for (var i = 0; i < 4; i++) {
      let offset = vec2f((f32(i) + 0.5) / 4.0 - 0.5, (f32(j) + 0.5) / 4.0 - 0.5) * cell;
      let y = luminance(inputAt(uv + offset).rgb);
      sum += log2(clamp(y, 1e-6, 65000.0));
    }
  }
  let d = uv - 0.5;
  let weight = (exp(dot(d, d) * -8.0) - 1.0) * params.centerWeight + 1.0;
  return vec4f(sum / 16.0 * weight, weight, 0.0, 1.0);
}`}),S=new e({label:`hdrCamera.reduce`,textures:[{name:`input`}],params:[{name:`sourceTexel`,type:`vec2f`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let o = params.sourceTexel;
  let s = (inputAt(uv + vec2f(-o.x, -o.y)).rg + inputAt(uv + vec2f(o.x, -o.y)).rg + inputAt(uv + vec2f(-o.x, o.y)).rg + inputAt(uv + vec2f(o.x, o.y)).rg) * 0.25;
  return vec4f(s, 0.0, 1.0);
}`}),C=new e({label:`hdrCamera.adapt`,textures:[{name:`input`},{name:`previous`}],params:[{name:`ev`,type:`vec2f`},{name:`reset`,type:`f32`},{name:`dt`,type:`f32`},{name:`brighten`,type:`f32`},{name:`darken`,type:`f32`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let m = inputNearest(vec2f(0.5)).rg;
  let measured = clamp(m.x / max(m.y, 1e-6), params.ev.x, params.ev.y);
  let last = previousNearest(vec2f(0.5)).r;
  let rate = select(params.brighten, params.darken, measured > last);
  let next = last + (measured - last) * (1.0 - exp(-(params.dt * rate)));
  return vec4f(select(next, measured, params.reset > 0.5), 0.0, 0.0, 1.0);
}`}),w=new e({label:`hdrCamera.finish`,textures:[{name:`input`},{name:`adapted`}],params:[{name:`ev`,type:`vec2f`},{name:`autoOn`,type:`f32`},{name:`key`,type:`f32`},{name:`compensation`,type:`f32`},{name:`agx`,type:`f32`},{name:`saturation`,type:`f32`},{name:`contrast`,type:`f32`},{name:`vignette`,type:`f32`},{name:`tanHalfFov`,type:`f32`},{name:`aspect`,type:`f32`}],shader:`#import color

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  let ev = clamp(adaptedNearest(vec2f(0.5)).r, params.ev.x, params.ev.y);
  let exposure = select(1.0, params.key * exp2(-ev), params.autoOn > 0.5) * params.compensation;
  // 코사인 4제곱 법칙: 화면 가운데에서 벗어난 각의 탄젠트 제곱 t2로 1/(1+t2)^2
  let d = (uv - 0.5) * 2.0 * vec2f(params.aspect, 1.0);
  let t2 = dot(d, d) * (params.tanHalfFov * params.tanHalfFov);
  let cos4 = 1.0 / ((t2 + 1.0) * (t2 + 1.0));
  let falloff = (cos4 - 1.0) * params.vignette + 1.0;
  let color = min(scene.rgb * (exposure * falloff), vec3f(65000.0));
  let mapped = select(clamp(adjustSaturation(acesFilm(color), params.saturation), vec3f(0.0), vec3f(1.0)), agxFilm(color, params.saturation, params.contrast), params.agx > 0.5);
  return postOutput(vec4f(mapped, scene.a));
}`});function T(e){let t=t=>e.texture({width:1,height:1,format:`rgba16float`,usage:a.RENDER_ATTACHMENT|a.TEXTURE_BINDING,label:`hdrCamera adapt ${t}`}),n=[t(0),t(1)];return{textures:n,destroy:()=>n.forEach(e=>e.destroy())}}function E(e){let t=new s(T),n=null,r=0,i=0,a=!1,o=null,c=null;return{gpuPass:!0,name:`hdrCamera`,kind:`linear`,needsHdr:!0,get enabled(){return e.enabled},setClock(e){n!==null&&(r=Math.min(b,Math.max(0,e-n))),n=e},record(n,s){let{graph:l,post:u}=n,d=[e.minEv,Math.max(e.minEv,e.maxEv)],f=t.get(n.gpu).textures;o!==n.gpu&&(o=n.gpu,a=!1);let p=null;if(e.auto){let t=l.createTexture({label:`hdrCamera meter`,format:`rgba16float`,size:{width:64,height:64}});u.draw(l,{program:x,output:t,size:[64,64],textures:{input:s.input},values:{centerWeight:e.centerWeight}});let n=t,o=64;for(let e of[16,4,1]){let t=l.createTexture({label:`hdrCamera reduce ${e}`,format:`rgba16float`,size:{width:e,height:e}});u.draw(l,{program:S,output:t,size:[e,e],textures:{input:n},values:{sourceTexel:[1/o,1/o]}}),n=t,o=e}let m=f[i];i=1-i;let h=l.importTexture(f[i],`hdrCamera adapt`);c=u.draw(l,{program:C,output:h,size:[1,1],textures:{input:n,previous:m},values:{ev:d,reset:a&&c?.ran!==!1?0:1,dt:r,brighten:e.brightenSpeed,darken:e.darkenSpeed}}),p=h}a=e.auto,r=0,u.draw(l,{program:w,output:s.output,size:n.size,textures:{input:s.input,adapted:p??l.importTexture(f[i],`hdrCamera adapted`)},values:{ev:d,autoOn:+!!e.auto,key:e.key,compensation:2**e.compensation,agx:e.mapping===`aces`?0:1,saturation:e.saturation,contrast:e.contrast,vignette:e.vignette,tanHalfFov:Math.tan(n.camera.fovY/2),aspect:n.size[0]/Math.max(1,n.size[1])}})},dispose(){t.release()}}}var D=new e({label:`lensDistortion`,textures:[{name:`input`}],params:[{name:`edge`,type:`f32`},{name:`chroma`,type:`f32`}],shader:`// 렌즈 왜곡 (gpu판, TSL \`node/passes/lensDistortion.ts\`와 같은 식): 배럴 왜곡과 색 번짐. 좌표는 왼쪽 아래 원점(postUv).

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let q0 = postUv(p) * 2.0 - 1.0;
  let aspect = params.resolution.x / params.resolution.y;
  let q = q0 * vec2f(aspect, 1.0) / sqrt(aspect * aspect + 1.0);
  let r2 = dot(q, q);
  let source = q0 * (params.edge * r2 * r2 + 1.0) / (params.edge + 1.0);
  // 색 번짐: 빨강은 조금 바깥, 파랑은 조금 안쪽을 읽는다. 가운데는 갈라지지 않는다.
  let split = params.chroma * r2;
  let g = inputAt(source * 0.5 + 0.5);
  let red = inputAt(source * (split + 1.0) * 0.5 + 0.5).r;
  let blue = inputAt(source * (1.0 - split) * 0.5 + 0.5).b;
  return postOutput(vec4f(red, g.g, blue, g.a));
}
`});function O(e){return{gpuPass:!0,name:`lensDistortion`,kind:`linear`,warps:!0,get enabled(){return e.enabled},record(t,n){t.post.draw(t.graph,{program:D,output:n.output,size:t.size,textures:{input:n.input},values:{edge:e.edge,chroma:e.chroma}})},dispose(){}}}var k=`// 렌즈 플레어 2단계 (gpu판, TSL \`node/passes/lensFlare.ts\`와 같은 식): 밝은 점 그림(밉맵)에서 별빛 줄기·번짐·고스트·고리를 모은다.
// 좌표는 왼쪽 아래 원점이고 읽을 때 뒤집는다 (\`brightAtLod\`).

const RAY_STEPS = 24;
const MAX_RAYS = 12;
const MAX_GHOSTS = 8;

/// 홀로그램처럼 분홍 → 하늘 → 보라 → 민트로 도는 파스텔 무지개 (0~1 한 바퀴)
fn holoHue(t: f32) -> vec3f {
  return cos((vec3f(t) + vec3f(0.0, 0.33, 0.67)) * 6.28318) * 0.45 + 0.55;
}

fn edgeFade(uv: vec2f) -> f32 {
  let d = abs(uv - 0.5) * 2.0;
  return 1.0 - smoothstep(0.8, 1.0, max(d.x, d.y));
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv0 = postUv(p);
  var color = vec3f(0.0);
  let aspect = params.aspect;

  // 별빛 줄기
  if (params.rayIntensity > 0.0 && params.rayLength > 0.0) {
    var raySum = vec3f(0.0);
    for (var k = 0; k < MAX_RAYS; k++) {
      if (f32(k) >= params.rays) {
        break;
      }
      let a = params.rayAngle + f32(k) * 6.28318 / params.rays;
      let dir = vec2f(cos(a) / aspect, sin(a)) * params.rayLength;
      for (var i = 1; i <= RAY_STEPS; i++) {
        let s = f32(i) / f32(RAY_STEPS);
        let w = pow(1.0 - s, 3.0);
        let c = brightAtLod(uv0 - dir * s, 0.0).rgb;
        raySum += c * w * mix(vec3f(1.0), holoHue(s * 1.3 + f32(k) * 0.17), params.rayRainbow * s);
      }
    }
    color += raySum * params.rayIntensity / f32(RAY_STEPS) * 3.0;
  }

  // 번짐
  if (params.glow > 0.0) {
    color += (brightAtLod(uv0, 1.0).rgb + brightAtLod(uv0, 2.5).rgb + brightAtLod(uv0, 4.0).rgb) * params.glow;
  }

  // 고스트: 화면 가운데를 지나는 선 위에 맺는다
  let flip = vec2f(1.0) - uv0;
  let toCenter = (vec2f(0.5) - flip) * params.ghostSpacing;
  if (params.ghostIntensity > 0.0) {
    var ghosts = vec3f(0.0);
    for (var i = 0; i < MAX_GHOSTS; i++) {
      if (f32(i) >= params.ghostCount) {
        break;
      }
      let uv = flip + toCenter * f32(i);
      let fade = edgeFade(uv) * max(0.0, 1.0 - length(vec2f(0.5) - uv) / 0.75);
      let w = fade * fade;
      ghosts += brightAtLod(uv, f32(i) * 0.5 + 3.0).rgb * w * holoHue(f32(i) / max(1.0, params.ghostCount) + 0.1);
    }
    color += ghosts * params.ghostIntensity;
  }

  // 고리: 반대쪽 점에서 가운데 쪽으로 고리 반지름만큼. 빨강은 바깥, 파랑은 안쪽
  if (params.haloIntensity > 0.0) {
    let toward = vec2f(0.5) - flip;
    let scaled = toward * vec2f(aspect, 1.0);
    let unit = select(vec2f(0.0), normalize(scaled) / vec2f(aspect, 1.0), length(scaled) > 1e-4);
    let base = flip + unit * params.haloWidth;
    let fade = edgeFade(base) * max(0.0, 1.0 - length(vec2f(0.5) - base) / 0.75);
    let w = fade * fade * fade * fade;
    let halo = vec3f(
      brightAtLod(flip + unit * params.haloWidth * (params.chroma + 1.0), 3.0).r,
      brightAtLod(base, 3.0).g,
      brightAtLod(flip + unit * params.haloWidth * (1.0 - params.chroma), 3.0).b,
    );
    color += halo * w * params.haloIntensity;
  }
  return vec4f(color, 1.0);
}
`,ee=new e({label:`lensFlare.bright`,textures:[{name:`input`}],params:[{name:`sourceTexel`,type:`vec2f`},{name:`threshold`,type:`f32`},{name:`softness`,type:`f32`}],shader:`fn brightAt(uv: vec2f) -> vec3f {
  let c = inputAt(uv).rgb;
  let peak = max(c.r, max(c.g, c.b));
  return c * smoothstep(params.threshold, params.threshold + params.softness, peak);
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let o = params.sourceTexel;
  let sum = brightAt(uv + vec2f(-o.x, -o.y)) + brightAt(uv + vec2f(o.x, -o.y)) + brightAt(uv + vec2f(-o.x, o.y)) + brightAt(uv + vec2f(o.x, o.y));
  // 4 픽셀 중 하나만 밝아도 흐려지지 않게 평균 대신 가장 밝은 쪽에 무게를 준다
  return vec4f(sum * 0.5, 1.0);
}`}),A=new e({label:`lensFlare.flare`,textures:[{name:`bright`}],params:[{name:`aspect`,type:`f32`},{name:`rays`,type:`f32`},{name:`rayAngle`,type:`f32`},{name:`rayLength`,type:`f32`},{name:`rayIntensity`,type:`f32`},{name:`rayRainbow`,type:`f32`},{name:`glow`,type:`f32`},{name:`ghostCount`,type:`f32`},{name:`ghostSpacing`,type:`f32`},{name:`ghostIntensity`,type:`f32`},{name:`haloWidth`,type:`f32`},{name:`haloIntensity`,type:`f32`},{name:`chroma`,type:`f32`}],shader:k}),j=new e({label:`lensFlare.composite`,textures:[{name:`input`},{name:`flare`}],params:[{name:`tint`,type:`vec3f`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  return postOutput(vec4f(scene.rgb + flareAt(uv).rgb * params.tint, scene.a));
}`});function M(e){return{gpuPass:!0,name:`lensFlare`,kind:`linear`,get enabled(){return e.enabled},record(n,r){let{graph:i,post:a}=n,o=[Math.max(1,Math.round(n.size[0]*e.resolution)),Math.max(1,Math.round(n.size[1]*e.resolution))],s=i.createTexture({label:`lensFlare bright`,format:`rgba16float`,size:{width:o[0],height:o[1]},mips:`full`}),c=i.createTexture({label:`lensFlare flare`,format:`rgba16float`,size:{width:o[0],height:o[1]}});a.draw(i,{program:ee,output:s,size:o,textures:{input:r.input},values:{sourceTexel:[1/n.size[0],1/n.size[1]],threshold:e.threshold,softness:e.softness}}),t(a,i,s,o),a.draw(i,{program:A,output:c,size:o,textures:{bright:s},values:{aspect:n.size[0]/n.size[1],rays:Math.round(e.rays),rayAngle:e.rayAngle*Math.PI/180,rayLength:e.rayLength,rayIntensity:e.rayIntensity,rayRainbow:e.rayRainbow,glow:e.glow,ghostCount:Math.round(e.ghostCount),ghostSpacing:e.ghostSpacing,ghostIntensity:e.ghostIntensity,haloWidth:e.haloWidth,haloIntensity:e.haloIntensity,chroma:e.chroma}}),a.draw(i,{program:j,output:r.output,size:n.size,textures:{input:r.input,flare:c},values:{tint:e.tint.map(t=>t*e.intensity)}})},dispose(){}}}var N=new e({label:`lightShafts.light`,textures:[{name:`depth`,sample:`unfilterable`},{name:`mask`}],params:[{name:`projectionInverse`,type:`mat4x4f`},{name:`cameraWorld`,type:`mat4x4f`},{name:`toBox`,type:`mat4x4f`},{name:`maskFromBox`,type:`mat4x4f`},{name:`boxMin`,type:`vec3f`},{name:`edgeFade`,type:`f32`},{name:`boxMax`,type:`vec3f`},{name:`floorBoost`,type:`f32`},{name:`color`,type:`vec3f`},{name:`near`,type:`f32`},{name:`far`,type:`f32`}],defines:{STEPS:40},shader:`fn viewDistance(uv: vec2f) -> f32 {
  let d = depthAt(uv).r;
  return params.near * params.far / (params.far - d * (params.far - params.near));
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let view = params.projectionInverse * vec4f(uv * 2.0 - 1.0, 1.0, 1.0);
  let dirView = normalize(view.xyz / view.w);
  // 장면 깊이(시선 축 거리)를 시선 길이로 바꾼다
  let sceneLength = viewDistance(uv) / -dirView.z;

  let origin = (params.toBox * vec4f((params.cameraWorld * vec4f(0.0, 0.0, 0.0, 1.0)).xyz, 1.0)).xyz;
  let dir = (params.toBox * vec4f((params.cameraWorld * vec4f(dirView, 0.0)).xyz, 0.0)).xyz;
  let inv = vec3f(1.0) / dir;
  let t0 = (params.boxMin - origin) * inv;
  let t1 = (params.boxMax - origin) * inv;
  let tMin = min(t0, t1);
  let tMax = max(t0, t1);
  let enter = max(max(max(tMin.x, tMin.y), tMin.z), 0.0);
  let exit = min(min(min(tMax.x, tMax.y), tMax.z), sceneLength);

  var out = vec4f(0.0);
  if (exit > enter) {
    let stepLength = (exit - enter) / f32(STEPS);
    // 걸음 시작을 픽셀마다 어긋나게 해 띠 무늬 대신 고운 잡음이 지게 한다 (interleaved gradient noise)
    let jitter = fract(fract(dot(postCoord(p), vec2f(0.06711056, 0.00583715))) * 52.9829189);
    let t = enter + stepLength * jitter;
    let boxSize = params.boxMax - params.boxMin;
    var inBox = (origin + dir * t - params.boxMin) / boxSize;
    let inBoxStep = dir * stepLength / boxSize;
    var maskUv = (params.maskFromBox * vec4f(origin + dir * t, 1.0)).xy;
    let maskStep = (params.maskFromBox * vec4f(dir * stepLength, 0.0)).xy;
    var lit = 0.0;
    for (var i = 0; i < STEPS; i++) {
      let edge = min(inBox, vec3f(1.0) - inBox) / params.edgeFade;
      var fade = clamp(min(min(edge.x, edge.y), edge.z), 0.0, 1.0);
      fade *= mix(params.floorBoost, 1.0, inBox.z);
      let inside = step(0.0, maskUv.x) * step(maskUv.x, 1.0) * step(0.0, maskUv.y) * step(maskUv.y, 1.0);
      lit += maskAt(clamp(maskUv, vec2f(0.0), vec2f(1.0))).r * inside * fade;
      inBox += inBoxStep;
      maskUv += maskStep;
    }
    out = vec4f(params.color * lit * stepLength, 1.0);
  }
  return out;
}`}),P=new e({label:`lightShafts.composite`,textures:[{name:`input`},{name:`light`}],shader:`@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  return postOutput(vec4f(scene.rgb + lightAt(uv).rgb, scene.a));
}`});function F(e,t){let n=Math.max(1,Math.round(e.steps)),r=new c,i=new c,a=new c,o=new c;return{gpuPass:!0,name:`lightShafts`,kind:`linear`,needsDepth:!0,get enabled(){return e.enabled},record(s,c){if(!s.depth)throw Error(`lightShafts: 체인이 깊이를 주지 않았습니다`);let{graph:l,post:u,camera:d}=s,f=Math.max(1,Math.round(s.size[0]*e.resolution)),p=Math.max(1,Math.round(s.size[1]*e.resolution)),m=l.createTexture({label:`lightShafts light`,format:`rgba16float`,size:{width:f,height:p}});t.box.updateWorld();let h=t.box.worldMatrix;r.multiplyMatrices(t.mask.matrix,h),i.copy(h).invert(),a.copy(d.view).invert(),o.copy(d.projection).invert();let g=e.density;u.draw(l,{program:N,output:m,size:[f,p],textures:{depth:s.depth,mask:t.mask.texture()},defines:{STEPS:n},values:{projectionInverse:o.elements,cameraWorld:a.elements,toBox:i.elements,maskFromBox:r.elements,boxMin:t.min,boxMax:t.max,edgeFade:e.edgeFade,floorBoost:e.floorBoost,color:t.color.map(e=>e*g),near:d.near,far:d.far}}),u.draw(l,{program:P,output:c.output,size:s.size,textures:{input:c.input,light:m}})},dispose(){}}}var I=new e({label:`retro`,textures:[{name:`input`}],params:[{name:`dither`,type:`vec3f`},{name:`clock`,type:`f32`},{name:`unit`,type:`f32`},{name:`aberration`,type:`f32`},{name:`bleed`,type:`f32`},{name:`softness`,type:`f32`},{name:`jitter`,type:`f32`}],shader:`// 레트로 열화 (linear, gpu판. TSL \`node/passes/retro.ts\`와 같은 식). 화면 출력값(sRGB)이 필요한 곳은 바꿔 읽고 마지막에 선형으로 되돌린다.
#import hash, color

// RGB → YIQ와 그 반대 (열 벡터로 만든다, GLSL·TSL mat3와 같다)
const RGB_TO_YIQ = mat3x3f(vec3f(0.299, 0.596, 0.211), vec3f(0.587, -0.274, -0.523), vec3f(0.114, -0.322, 0.312));
const YIQ_TO_RGB = mat3x3f(vec3f(1.0, 1.0, 1.0), vec3f(0.956, -0.272, -1.106), vec3f(0.621, -0.647, 1.703));
const LUMA = vec3f(0.299, 0.587, 0.114);

fn bayer2(lo: i32) -> i32 {
  return select(select(select(1, 3, lo == 2), 2, lo == 1), 0, lo == 0);
}

/// 4×4 바이어 문턱 (0~1, params.ts의 bayer4와 같다)
fn bayer4(cell: vec2f) -> f32 {
  let i = vec2i(cell - 4.0 * floor(cell / 4.0));
  let lo = (i.x & 1) + (i.y & 1) * 2;
  let hi = ((i.x >> 1u) & 1) + ((i.y >> 1u) & 1) * 2;
  return (f32(bayer2(lo) * 4 + bayer2(hi)) + 0.5) / 16.0;
}

fn readDisplay(uv: vec2f) -> vec3f {
  return linearToSrgb(clamp(inputAt(uv).rgb, vec3f(0.0), vec3f(1.0)));
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let coord = postCoord(p);
  let dx = params.unit / params.resolution.x;
  // 줄 흔들림: 두 줄(기준 화면)씩 초당 15번 옆으로 밀린다. 가끔 48줄 띠 하나가 더 크게 밀린다
  let row = floor(coord.y / max(1.0, params.unit * 2.0));
  let tick = floor(params.clock * 15.0);
  let n = hash(vec2f(row, 5.0), tick) * 2.0 - 1.0;
  let kick = step(0.97, hash(vec2f(floor(row / 24.0), 9.0), tick));
  let uv = postUv(p) + vec2f(params.jitter * dx * n * (kick * 2.0 + 0.3), 0.0);

  let center = inputAt(uv);
  var base = linearToSrgb(clamp(center.rgb, vec3f(0.0), vec3f(1.0)));
  // 색 어긋남: 빨강은 오른쪽, 파랑은 왼쪽을 읽는다
  let shift = params.aberration * dx;
  base.x = readDisplay(uv + vec2f(shift, 0.0)).x;
  base.z = readDisplay(uv - vec2f(shift, 0.0)).z;
  var yiq = RGB_TO_YIQ * base;

  // 흐림: 밝기만 양옆 1픽셀과 섞는다
  let left = dot(LUMA, readDisplay(uv - vec2f(dx, 0.0)));
  let right = dot(LUMA, readDisplay(uv + vec2f(dx, 0.0)));
  yiq.x = mix(yiq.x, (left + yiq.x + right) / 3.0, params.softness);

  // 색 번짐: 왼쪽 색을 끌어와 색이 오른쪽으로 번진다 (밝기는 그대로)
  let b = params.bleed * dx;
  var chroma = yiq.yz * 0.4;
  chroma += (RGB_TO_YIQ * readDisplay(uv - vec2f(b, 0.0))).yz * 0.3;
  chroma += (RGB_TO_YIQ * readDisplay(uv - vec2f(b * 2.0, 0.0))).yz * 0.2;
  chroma += (RGB_TO_YIQ * readDisplay(uv - vec2f(b * 3.0, 0.0))).yz * 0.1;
  yiq.y = chroma.x;
  yiq.z = chroma.y;

  var color = clamp(YIQ_TO_RGB * yiq, vec3f(0.0), vec3f(1.0));

  // 색 단계 줄이기와 바이어 디더링 (화면 출력값 기준)
  if (params.dither.x < 255.5) {
    let steps = params.dither.x - 1.0;
    let offset = (bayer4(floor(coord / params.dither.z)) - 0.5) * params.dither.y;
    color = clamp(floor(color * steps + 0.5 + offset) / steps, vec3f(0.0), vec3f(1.0));
  }
  return postOutput(vec4f(srgbToLinear(color), center.a));
}
`});function L(e){let t=0,r=!1;return{gpuPass:!0,name:`retro`,kind:`linear`,warps:!0,get enabled(){return e.enabled},setClock(e){t=e},setStill(e){r=e},record(i,a){i.post.draw(i.graph,{program:I,output:a.output,size:i.size,textures:{input:a.input},values:{clock:t,unit:n(i.size[0],i.size[1],e.unitHeight),aberration:e.aberration,bleed:e.bleed,softness:e.softness,jitter:r?0:e.jitter,dither:[e.levels,e.dither,e.ditherPixels]}})},dispose(){}}}var R=`// SSAO 단계들이 함께 쓰는 식 (TSL \`node/passes/ssao.ts\`와 같다). 셰이더마다 params에 projectionInverse·camera(near, far)가 있다.

/// 깊이에서 되살린 뷰 공간 자리
fn viewPosition(uv: vec2f) -> vec3f {
  let q = params.projectionInverse * vec4f(uv * 2.0 - 1.0, depthAt(uv).r, 1.0);
  return q.xyz / q.w;
}

/// 뷰 거리(양수)를 먼 면에 대한 몫으로 두 8비트 채널에
fn packDistance(distance: f32) -> vec2f {
  let v = clamp(distance / params.camera.y, 0.0, 1.0) * 255.0;
  let hi = floor(v);
  return vec2f(hi / 255.0, v - hi);
}

fn unpackDistance(packed: vec2f) -> f32 {
  return (packed.x * 255.0 + packed.y) / 255.0 * params.camera.y;
}

/// 거리 차이(가운데 거리에 대한 몫)가 클수록 덜 섞는다
fn depthWeight(distance: f32, center: f32, sharpness: f32) -> f32 {
  return 1.0 / (abs(distance - center) / max(center, 1e-4) * sharpness + 1.0);
}
`,z=`// 화면 공간 둘레 빛 가림(SSAO) 1단계 (gpu판, TSL \`node/passes/ssao.ts\`와 같은 식): 깊이로 가림 값과 뷰 거리를 작은 그림(RGBA8)에 모은다.
// R은 보이는 몫, G·B는 16비트로 나눈 뷰 거리. 표본 수 SAMPLES는 굽는다. 깊이 NDC는 WebGPU(0~1)라 그대로 쓴다.

const GOLDEN_ANGLE = 2.39996323;

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let d = depthAt(uv).r;
  var out = vec4f(1.0, packDistance(params.camera.y), 1.0);
  if (d < 1.0) {
    let pos = viewPosition(uv);
    let texel = params.occlusionTexel;
    // 면 법선: 좌우·위아래 중 깊이 차이가 작은 쪽 이웃으로 (물체 경계 너머를 잇지 않게)
    let left = pos - viewPosition(uv - vec2f(texel.x, 0.0));
    let right = viewPosition(uv + vec2f(texel.x, 0.0)) - pos;
    let down = pos - viewPosition(uv - vec2f(0.0, texel.y));
    let up = viewPosition(uv + vec2f(0.0, texel.y)) - pos;
    let dx = select(right, left, abs(left.z) < abs(right.z));
    let dy = select(up, down, abs(down.z) < abs(up.z));
    var n = normalize(cross(dx, dy));
    if (dot(n, pos) > 0.0) {
      n = -n;
    }

    // 4 × 4 픽셀마다 도는 각으로 접선 축을 돌린다
    let coord = postCoord(p);
    let cell = coord - 4.0 * floor(coord / 4.0);
    let spin = (cell.x * 4.0 + cell.y) / 16.0 * 6.2831853 + fract(cell.y * 0.37) * 0.4;
    let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(n.z) < 0.9);
    let t0 = normalize(cross(helper, n));
    let b0 = cross(n, t0);
    let t = t0 * cos(spin) + b0 * sin(spin);
    let b = cross(n, t);

    var occluded = 0.0;
    for (var i = 0; i < SAMPLES; i++) {
      let k = (f32(i) + 0.5) / f32(SAMPLES);
      // 반구 위 고른 방향 (높이 k), 길이는 가운데에 모이게
      let z = 1.0 - k;
      let r = sqrt(max(0.0, 1.0 - z * z));
      let a = f32(i) * GOLDEN_ANGLE;
      let dir = t * (cos(a) * r) + b * (sin(a) * r) + n * z;
      let f = fract(k * 7.31 + 0.13);
      let len = params.radius * mix(0.15, 1.0, f * f);
      let s = pos + n * params.bias + dir * len;
      let clip = params.projection * vec4f(s, 1.0);
      let suv = clip.xy / clip.w * 0.5 + 0.5;
      if (suv.x > 0.0 && suv.x < 1.0 && suv.y > 0.0 && suv.y < 1.0) {
        let sceneZ = viewPosition(suv).z;
        // 표본 앞에 표면이 있으면 가림. 반지름보다 훨씬 앞의 표면(다른 물체)은 서서히 덜 센다
        let range = smoothstep(0.0, 1.0, params.radius / max(abs(pos.z - sceneZ), 1e-5));
        occluded += step(s.z + params.bias, sceneZ) * range;
      }
    }
    // 먼 곳은 가림 텍셀 하나가 반지름보다 넓은 자리를 덮는다: 반지름이 텍셀 둘보다 작아지면 서서히 빼고, 하나보다 작으면 가리지 않는다
    let footprint = -pos.z * params.texelSpread;
    let resolved = smoothstep(1.0, 2.0, params.radius / footprint);
    let seen = mix(1.0, pow(clamp(1.0 - occluded / f32(SAMPLES), 0.0, 1.0), params.power), resolved);
    out = vec4f(seen, packDistance(-pos.z), 1.0);
  }
  return out;
}
`,B=[{name:`projectionInverse`,type:`mat4x4f`},{name:`camera`,type:`vec2f`}],V=new e({label:`ssao.gather`,textures:[{name:`depth`,sample:`unfilterable`}],params:[...B,{name:`projection`,type:`mat4x4f`},{name:`occlusionTexel`,type:`vec2f`},{name:`texelSpread`,type:`f32`},{name:`radius`,type:`f32`},{name:`bias`,type:`f32`},{name:`power`,type:`f32`}],defines:{SAMPLES:16},shader:`${R}\n${z}`}),H=new e({label:`ssao.blur`,textures:[{name:`depth`,sample:`unfilterable`},{name:`occlusion`}],params:[...B,{name:`occlusionTexel`,type:`vec2f`},{name:`blurDepth`,type:`f32`}],shader:`${R}
@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let center = occlusionNearest(uv);
  let centerDistance = unpackDistance(center.gb);
  var sum = 0.0;
  var weight = 0.0;
  for (var y = -2; y < 2; y++) {
    for (var x = -2; x < 2; x++) {
      let tap = occlusionNearest(uv + vec2f(f32(x), f32(y)) * params.occlusionTexel);
      let w = depthWeight(unpackDistance(tap.gb), centerDistance, params.blurDepth);
      sum += tap.r * w;
      weight += w;
    }
  }
  return vec4f(sum / max(weight, 1e-5), center.gb, 1.0);
}`}),U=new e({label:`ssao.composite`,textures:[{name:`input`},{name:`depth`,sample:`unfilterable`},{name:`occlusion`}],params:[...B,{name:`occlusionSize`,type:`vec2f`},{name:`blurDepth`,type:`f32`},{name:`intensity`,type:`f32`}],shader:`${R}
@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  let centerDistance = select(-viewPosition(uv).z, params.camera.y, depthAt(uv).r >= 1.0);
  let size = params.occlusionSize;
  let pos = uv * size - 0.5;
  let base = floor(pos);
  let f = pos - base;
  var sum = 0.0;
  var weight = 0.0;
  for (var i = 0; i < 4; i++) {
    let offset = vec2f(f32(i & 1), f32(i >> 1u));
    let at = (clamp(base + offset, vec2f(0.0), size - 1.0) + 0.5) / size;
    let tap = occlusionNearest(at);
    let bilinear = mix(vec2f(1.0) - f, f, offset);
    let w = bilinear.x * bilinear.y * depthWeight(unpackDistance(tap.gb), centerDistance, params.blurDepth) + 1e-4;
    sum += tap.r * w;
    weight += w;
  }
  let seen = sum / weight;
  return postOutput(vec4f(scene.rgb * mix(1.0, seen, params.intensity), scene.a));
}`});function W(e){let t=Math.max(1,Math.round(e.samples));return{gpuPass:!0,name:`ssao`,kind:`linear`,needsDepth:!0,get enabled(){return e.enabled},record(n,r){if(!n.depth)throw Error(`ssao: 체인이 깊이를 주지 않았습니다`);let{graph:i,post:a,camera:o}=n,s=Math.max(1,Math.round(n.size[0]*e.resolution)),c=Math.max(1,Math.round(n.size[1]*e.resolution)),l=[s,c],u=i.createTexture({label:`ssao occlusion`,format:`rgba8unorm`,size:{width:s,height:c}}),d=i.createTexture({label:`ssao blurred`,format:`rgba8unorm`,size:{width:s,height:c}}),f=o.projection.clone().invert(),p={projectionInverse:f.elements,camera:[o.near,o.far]};a.draw(i,{program:V,output:u,size:l,textures:{depth:n.depth},defines:{SAMPLES:t},values:{...p,projection:o.projection.elements,occlusionTexel:[1/s,1/c],texelSpread:2*f.elements[5]/c,radius:e.radius,bias:e.bias,power:e.power}}),a.draw(i,{program:H,output:d,size:l,textures:{depth:n.depth,occlusion:u},values:{...p,occlusionTexel:[1/s,1/c],blurDepth:e.blurDepth}}),a.draw(i,{program:U,output:r.output,size:n.size,textures:{input:r.input,depth:n.depth,occlusion:d},values:{...p,occlusionSize:l,blurDepth:e.blurDepth,intensity:e.intensity}})},dispose(){}}}function G(t){return new e({label:t?`titleCard (depth mask)`:`titleCard`,textures:[{name:`input`},{name:`title`},t?{name:`mask`,sample:`unfilterable`}:{name:`mask`}],params:[{name:`rect`,type:`vec4f`},{name:`opacity`,type:`f32`},{name:`sceneLight`,type:`f32`},{name:`hasMask`,type:`f32`}],shader:`#import color

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let uv = postUv(p);
  let scene = inputAt(uv);
  let local = (uv - params.rect.xy) / params.rect.zw;
  var out = scene;
  // 텍스처 읽기는 고른 흐름에서 한다 (사각형 밖이면 섞지 않는다). 제목 그림은 three판처럼 uv 그대로 읽는다:
  // 올릴 때 뒤집은 그림(flipY, 기본)이면 v = 0이 그림 아래다
  let t = textureSampleLevel(titleTexture, linearSampler, local, 0.0);
  let m = ${t?`select(0.0, 1.0, maskAt(uv).r < 1.0)`:`maskAt(uv).r`};
  if (local.x >= 0.0 && local.x <= 1.0 && local.y >= 0.0 && local.y <= 1.0) {
    var color = srgbToLinear(t.rgb);
    // 뒤 장면 밝기를 조금 따라 글자가 빛에 물든다 (밝기 0.18을 기준 1로 본다)
    let luma = luminance(scene.rgb);
    color *= mix(1.0, clamp(luma / 0.18 * 0.45 + 0.55, 0.55, 1.6), params.sceneLight);
    // 장면 속 물건이 제목 글자를 앞에서 가린다
    let a = t.a * params.opacity * (1.0 - m * params.hasMask);
    out = vec4f(mix(scene.rgb, color, a), scene.a);
  }
  return postOutput(out);
}`})}var K=G(!1),q=G(!0);function J(e,t){let n=new s(e=>new o(e,t.texture));return{gpuPass:!0,name:`titleCard`,kind:`linear`,get enabled(){return e.enabled},record(r,i){let a=n.get(r.gpu);a.update();let{width:o,height:s}=t.texture,c=o&&s?o/s:3,u=t.mask?.()??null;r.post.draw(r.graph,{program:u&&t.maskIsDepth?q:K,output:i.output,size:r.size,textures:{input:i.input,title:a.texture,mask:u??a.texture},values:{rect:l(e,r.size[0]/r.size[1],c),opacity:e.opacity,sceneLight:e.sceneLight,hasMask:+!!u}})},dispose(){n.release()}}}var Y=new e({label:`watercolor`,textures:[{name:`input`},{name:`depth`,sample:`unfilterable`}],params:[{name:`paper`,type:`vec3f`},{name:`unit`,type:`f32`},{name:`shadowTint`,type:`vec3f`},{name:`radius`,type:`f32`},{name:`edge`,type:`f32`},{name:`edgeWidth`,type:`f32`},{name:`saturation`,type:`f32`},{name:`wash`,type:`f32`},{name:`shadowTintAmount`,type:`f32`},{name:`grain`,type:`f32`},{name:`grainSize`,type:`f32`},{name:`granulation`,type:`f32`},{name:`wobble`,type:`f32`},{name:`wobbleSize`,type:`f32`},{name:`backgroundOnly`,type:`f32`}],shader:`// 수채화 (linear, warps, gpu판. TSL \`node/passes/watercolor.ts\`와 같은 식). 식은 화면 출력값(sRGB)에서 하고 선형으로 되돌려 낸다.
// 입력 읽기는 쿠와하라 네 쪽 × 9 = 36번 + 가장자리 4번, 종이 결을 배경에만 입힐 때 깊이 다섯 번.
#import color, noise

const LUMA = vec3f(0.299, 0.587, 0.114);
/// 쿠와하라 한 쪽의 표본 자리 (params.ts의 WATERCOLOR_SECTOR_TAPS와 같다: 0·½·1 칸씩 3 × 3)
const TAPS = array<vec2f, 9>(
  vec2f(0.0, 0.0), vec2f(0.5, 0.0), vec2f(1.0, 0.0),
  vec2f(0.0, 0.5), vec2f(0.5, 0.5), vec2f(1.0, 0.5),
  vec2f(0.0, 1.0), vec2f(0.5, 1.0), vec2f(1.0, 1.0),
);
const SECTORS = array<vec2f, 4>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0), vec2f(1.0, 1.0));

fn display(uv: vec2f) -> vec3f {
  return linearToSrgb(clamp(inputAt(uv).rgb, vec3f(0.0), vec3f(1.0)));
}

/// 배경 몫: 깊이가 지운 값(가장 멂) 그대로인 곳
fn blank(at: vec2f) -> f32 {
  return smoothstep(0.99995, 1.0, depthAt(at).r);
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let coord = postCoord(p);
  let pixel = params.texel;
  let unit = params.unit;

  // 손으로 그은 듯 흔들기: 화면 자리를 낮은 결의 노이즈만큼 민다 (기준 화면 픽셀)
  let wp = coord / max(1.0, params.wobbleSize * unit);
  let shift = vec2f(valueNoise2(wp) - 0.5, valueNoise2(wp + vec2f(17.3, 5.1)) - 0.5) * (params.wobble * unit * 2.0);
  let uv = postUv(p) + shift * pixel;

  // 물감 뭉침: 네 쪽마다 고른 색과 밝기 분산을 구해, 분산이 작은 쪽을 무겁게 섞는다
  let stepSize = pixel * (params.radius * unit);
  var total = vec3f(0.0);
  var weights = 0.0;
  for (var s = 0; s < 4; s++) {
    var sum = vec3f(0.0);
    var sumSq = 0.0;
    for (var t = 0; t < 9; t++) {
      let c = display(uv + TAPS[t] * SECTORS[s] * stepSize);
      sum += c;
      let l = dot(c, LUMA);
      sumSq += l * l;
    }
    let mean = sum / 9.0;
    let lum = dot(mean, LUMA);
    let variance = max(sumSq / 9.0 - lum * lum, 0.0);
    // params.ts의 sectorWeight와 같다
    let w = 1.0 / (1e-4 + variance * variance * 400.0);
    total += mean * w;
    weights += w;
  }
  let center = inputAt(uv);
  var color = total / weights;

  // 물감 가장자리: 밝기가 바뀌는 곳에 물감이 고여 짙고 진하다
  let e = pixel * (params.edgeWidth * unit);
  let lx = dot(display(uv + vec2f(e.x, 0.0)), LUMA) - dot(display(uv - vec2f(e.x, 0.0)), LUMA);
  let ly = dot(display(uv + vec2f(0.0, e.y)), LUMA) - dot(display(uv - vec2f(0.0, e.y)), LUMA);
  let rim = smoothstep(0.03, 0.25, length(vec2f(lx, ly))) * params.edge;
  color = pow(max(color, vec3f(1e-4)), vec3f(rim + 1.0));

  // 채도, 그림자 물들임, 종이 비침
  let lum = dot(color, LUMA);
  color = mix(vec3f(lum), color, params.saturation);
  let dark = (1.0 - smoothstep(0.05, 0.65, lum)) * params.shadowTintAmount;
  color = mix(color, color * params.shadowTint * 1.6 + params.shadowTint * lum * 0.4, dark);
  color = mix(color, params.paper, params.wash * smoothstep(0.1, 1.0, lum));

  // 종이 결과 물감 가라앉음: 짙은 곳일수록 종이 오목한 데 고인다
  let fiber = fbm2(coord / max(0.25, params.grainSize * unit)) / 0.9375 - 0.5;
  let pigment = 1.0 - dot(color, LUMA);
  // 둘레 넷과 고르게 섞어 장면 테두리에서 결이 뚝 끊기지 않게 한다
  let around = pixel * (unit * 1.5);
  let background = (blank(uv) + blank(uv + vec2f(around.x, 0.0)) + blank(uv - vec2f(around.x, 0.0)) + blank(uv + vec2f(0.0, around.y)) + blank(uv - vec2f(0.0, around.y))) / 5.0;
  let paperShare = mix(1.0, background, params.backgroundOnly);
  let tone = 1.0 + (fiber * params.grain - abs(fiber) * params.granulation * pigment) * paperShare;
  color = clamp(color * tone, vec3f(0.0), vec3f(1.0));
  return postOutput(vec4f(srgbToLinear(color), center.a));
}
`});function X(e){return{gpuPass:!0,name:`watercolor`,kind:`linear`,warps:!0,needsDepth:!0,get enabled(){return e.enabled},record(t,r){if(!t.depth)throw Error(`watercolor: 체인이 깊이를 주지 않았습니다`);t.post.draw(t.graph,{program:Y,output:r.output,size:t.size,textures:{input:r.input,depth:t.depth},values:{backgroundOnly:+!!e.grainBackgroundOnly,unit:n(t.size[0],t.size[1],e.unitHeight),radius:e.radius,edge:e.edge,edgeWidth:e.edgeWidth,saturation:e.saturation,paper:e.paper,wash:e.wash,shadowTint:e.shadowTint,shadowTintAmount:e.shadowTintAmount,grain:e.grain,grainSize:e.grainSize,granulation:e.granulation,wobble:e.wobble,wobbleSize:e.wobbleSize}})},dispose(){}}}var Z=new e({label:`wetLens`,textures:[{name:`input`},{name:`noise`}],params:[{name:`bead`,type:`vec4f`},{name:`time`,type:`f32`},{name:`layers`,type:`f32`}],shader:`const TAU = 6.2831853;
const MAX_LAYERS = 8;

/// 노이즈 그림은 되풀이로, 뒤집지 않고 읽는다 (TSL판이 화면 좌표 그대로 읽는다)
fn noiseRepeat(uv: vec2f) -> vec4f {
  return textureSampleLevel(noiseTexture, repeatSampler, uv, 0.0);
}

@fragment
fn fs(p: PostIn) -> @location(0) vec4f {
  let u = postUv(p);
  let aspect = params.resolution.x / params.resolution.y;
  let bead = params.bead;
  // 젖은 렌즈: 방울 밖은 흐리다 (밉맵 단계를 화면 높이 720 기준으로 맞춘다)
  let blur = max(0.0, bead.x + log2(params.resolution.y / 720.0));
  var color = inputAtLod(u, blur);
  // 방울 모양을 흔드는 변위
  let n = noiseRepeat(u * 0.1).rg;
  let grid = vec2f(aspect * 720.0, 720.0) * bead.y;
  for (var i = 0; i < MAX_LAYERS; i++) {
    // GLSL: for (r = layers; r > 0; r--)
    let r = params.layers - f32(i);
    if (r > 0.0) {
      let x = grid * r;
      let q = u * x * TAU + (n - 0.5) * 2.0;
      let s = sin(q);
      // 방울마다 같은 값을 읽도록 칸 좌표를 반올림한다. r: 켜질지, g: 위상, b: 빠르기
      let d = noiseRepeat(round(u * x - 0.25) / x);
      let t = (s.x + s.y) * max(0.0, 1.0 - fract(params.time * (d.b + 0.1) + d.g) * 2.0);
      if (d.r < (params.layers + 1.0 - r) * bead.z && t > 0.5) {
        let v = -normalize(vec3f(cos(q), mix(0.2, 2.0, t - 0.5)));
        // 방울 속은 법선만큼 비껴 또렷하게 읽는다 (원본의 "가난한 굴절")
        color = inputAtLod(u - v.xy * bead.w, 0.0);
      }
    }
  }
  return postOutput(color);
}`});function Q(e){let{size:t}=i,n=e.texture({width:t,height:t,format:`rgba8unorm`,usage:a.TEXTURE_BINDING|a.COPY_DST,label:`wetLens noise`});return n.write(r(),t*4),n}function $(e){let t=new s(Q),n=0;return{gpuPass:!0,name:`wetLens`,kind:`linear`,warps:!0,needsMipmaps:!0,get enabled(){return e.enabled},setTime(e){n=e},record(r,i){r.post.draw(r.graph,{program:Z,output:i.output,size:r.size,textures:{input:i.input,noise:t.get(r.gpu)},values:{bead:[e.blur,e.density,e.chance,e.refraction],time:n,layers:e.layers}})},dispose(){t.release()}}}function te(e){let t={},{lensDistortion:n,wetLens:r,filmLook:i,retro:a,bloom:o,lensFlare:s,ssao:c,hdrCamera:l,watercolor:u}=e;return n&&(t.lensDistortion=()=>O(n)),r&&(t.wetLens=()=>$(r)),a&&(t.retro=()=>L(a)),s&&(t.lensFlare=()=>M(s)),o&&(t.bloom=()=>h(o)),c&&(t.ssao=()=>W(c)),l&&(t.hdrCamera=()=>E(l)),u&&(t.watercolor=()=>X(u)),i&&(t.filmLook=()=>y(i)),t}export{W as a,M as c,y as d,_ as f,J as i,O as l,$ as n,L as o,h as p,X as r,F as s,te as t,E as u};