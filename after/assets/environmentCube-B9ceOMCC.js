import{J as e,Z as t,m as n}from"./gpu-CVKGO8J5.js";import{r,u as i}from"./math-BQ-QtdEw.js";var a=`rgba16float`,o=[[[-1,0,0],[0,-1,0]],[[1,0,0],[0,-1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,-1]],[[0,0,1],[0,-1,0]],[[0,0,-1],[0,-1,0]]];function s(e){let[t,n]=o[e],a=i([-t[0],-t[1],-t[2]]),s=i(r(n,a));return{right:s,up:r(a,s),forward:[-a[0],-a[1],-a[2]]}}var c=`@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return vec4f(uv * 2.0 - 1.0, 0.0, 1.0);
}`,l=`struct Face {
  right: vec4f,
  up: vec4f,
  forward: vec4f,
  size: vec4f,
}
@group(0) @binding(0) var<uniform> face: Face;
${c}

@fragment
fn fs(@builtin(position) p: vec4f) -> @location(0) vec4f {
  let ndc = vec2f(1.0 - p.x / face.size.x * 2.0, p.y / face.size.y * 2.0 - 1.0);
  let dir = normalize(face.forward.xyz + ndc.x * face.right.xyz + ndc.y * face.up.xyz);
  return vec4f(environmentRadiance(dir), 1.0);
}
`,u=`@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
${c}

@fragment
fn fs(@builtin(position) p: vec4f) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(source)) * 0.5;
  return textureSampleLevel(source, sourceSampler, p.xy / size, 0.0);
}
`,d=[{kind:`uniform`}],f=e=>[...d,...Array.from({length:e},()=>[{kind:`texture`},{kind:`sampler`}]).flat()],p=e=>e.map((e,t)=>`@group(0) @binding(${1+t*2}) var ${e.name}Texture: texture_2d<f32>;\n@group(0) @binding(${2+t*2}) var ${e.name}Sampler: sampler;`).join(`
`),m=[{kind:`texture`},{kind:`sampler`}],h=class{ref;textures;options;name;size;gpu=null;texture=null;faces=[];bake=null;down=null;images=[];baked=!1;waiting=0;constructor(e,t,n){if(this.ref=e,this.textures=t,this.options=n,e.dimension!==`cube`)throw Error(`환경 맵 이름표는 큐브여야 합니다 (${e.label})`);this.name=`environment ${e.label}`,this.size=n.size??128}get maxLod(){return Math.log2(this.size)}attach(r){this.gpu=r,this.baked=!1;let i=Math.floor(Math.log2(this.size))+1;this.texture=r.texture({width:this.size,height:this.size,layers:6,format:a,mipLevelCount:i,usage:t.TEXTURE_BINDING|t.RENDER_ATTACHMENT|t.COPY_SRC,label:this.options.label??this.ref.label}),this.faces=[0,1,2,3,4,5].map(t=>{let{right:n,up:i,forward:a}=s(t),o=r.buffer(e.UNIFORM,64,`${this.ref.label} face ${t}`);return o.write(new Float32Array([...n,0,...i,0,...a,0,this.size,this.size,0,0])),o});let o={vertexLayout:new n([]),targets:[{format:a}],cull:`none`},c=this.options.images??[];this.images=c.map(e=>{let{source:n}=e,i=r.texture({width:n.width,height:n.height,format:e.colorSpace===`linear`?`rgba8unorm`:`rgba8unorm-srgb`,usage:t.TEXTURE_BINDING|t.COPY_DST|t.RENDER_ATTACHMENT,label:`${this.ref.label} ${e.name}`});return`data`in n?i.write(n.data,n.width*4):i.writeImage(n,e.flipY??!1),i});let d={...o,label:`${this.ref.label} bake`,code:`${p(c)}\n${this.options.radiance}\n${l}`,bindGroups:[f(c.length)]},h={...o,label:`${this.ref.label} mip`,code:u,bindGroups:[m]};r.pipelines.ready(d).then(e=>this.bake=e,e=>console.error(e)),r.pipelines.ready(h).then(e=>this.down=e,e=>console.error(e))}beforeScene(e){if(this.waiting=0,this.baked||!this.texture||!this.gpu)return;if(!this.bake||!this.down){this.waiting=1;return}let t=this.texture,n=this.gpu,r=this.bake,i=this.down,a=this.faces,o=this.size,s=this.images,c=n.samplers.get({filter:`linear`}),l=f(s.length);this.baked=!0;let u=e.graph.importTexture(t,this.ref.label),d=this.textures,p=this.ref;e.graph.addPass({name:this.name,setup(e){e.write(u),e.sideEffect()},execute(e){let u=(e,n)=>t.gpu.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1,baseMipLevel:n,mipLevelCount:1});for(let t=0;t<6;t++){let i=e.frame.beginRenderPass({label:`${p.label} face ${t}`,colorAttachments:[{view:u(t,0),clearValue:{r:0,g:0,b:0,a:1},loadOp:`clear`,storeOp:`store`}]});i.setPipeline(r);let o=s.flatMap((e,t)=>[{binding:1+t*2,resource:e.view},{binding:2+t*2,resource:c}]);i.setBindGroup(0,n.device.createBindGroup({layout:n.bindGroupLayouts.get(l),entries:[{binding:0,resource:{buffer:a[t].gpu}},...o]})),i.draw(3),i.end()}let f=n.samplers.get({filter:`linear`}),h=Math.floor(Math.log2(o))+1;for(let t=1;t<h;t++)for(let r=0;r<6;r++){let a=e.frame.beginRenderPass({label:`${p.label} mip ${t}`,colorAttachments:[{view:u(r,t),clearValue:{r:0,g:0,b:0,a:1},loadOp:`clear`,storeOp:`store`}]});a.setPipeline(i),a.setBindGroup(0,n.device.createBindGroup({layout:n.bindGroupLayouts.get(m),entries:[{binding:0,resource:u(r,t-1)},{binding:1,resource:f}]})),a.draw(3),a.end()}d.set(p,t)}})}pending(){return this.waiting}detach(){this.texture&&this.textures.get(this.ref)===this.texture&&this.textures.delete(this.ref),this.texture?.destroy();for(let e of this.faces)e.destroy();for(let e of this.images)e.destroy();this.images=[],this.texture=null,this.faces=[],this.bake=this.down=null,this.gpu=null}};export{h as t};