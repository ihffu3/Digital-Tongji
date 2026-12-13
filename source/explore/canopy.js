/* Convert every botanical master into five cuts along each local axis.
 * Trees keep their world position, species, orientation, scale and parallax.
 * This is baked from actual mesh triangles on the user's GPU without a network
 * request, external sprites or a 2D camera-facing background.
 */
import * as T from 'three';

// Each master needs fifteen cells. Reserve a square atlas for the extra
// avenue conifers and the single open-crowned tree on the traffic island.
const grid=18;
const bakeVertex=`
  uniform float base;
  uniform vec3 origin;
  uniform vec3 scale0;
  attribute vec4 dye;
  varying vec3 a;
  varying vec3 b;
  void main(){
    vec3 pos=(position-origin)/scale0;
    a=dye.rgb/255.;
    b=pos;
    int n=gl_InstanceID;
    vec3 p=n<5?pos.yzx:(n<10?pos.xzy:pos.xyz);
    float z=1.-(p.z*5.-float(n%5))*2.;
    float j=base+float(n);
    const float cells=${grid}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`;
const bakeFragment=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`;
const treeVertex=`
  varying vec3 xyz;
  varying vec2 tc;
  varying vec3 central;
  varying vec3 plane;
  varying float altitude;
  attribute vec3 volume;
  void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    xyz=p.xyz;
    vec3 v=volume;
    altitude=v.z;
    v.z=(v.z-.43)*.83;
    v.xy-=.5;
    central=normalize(mat3(instanceMatrix)*v);
    plane=normalize(mat3(instanceMatrix)*normal);
    tc=uv;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`;
const treeFragment=`
  uniform sampler2D atlas;
  uniform sampler2D depth0;
  uniform mat4 shadow0;
  uniform vec2 bias0;
  uniform vec3 sun;
  uniform vec3 paper;
  uniform float cut;
  uniform float night;
  uniform float gold;
  uniform float clay;
  uniform float outside;
  uniform float quality;
  varying vec3 xyz;
  varying vec2 tc;
  varying vec3 central;
  varying vec3 plane;
  varying float altitude;
  void main(){
    if(xyz.z>cut)discard;
    vec3 ray=cameraPosition-xyz;
    float dst=length(ray);
    ray/=dst;
    float align=abs(dot(plane,ray));
    vec4 t=texture2D(atlas,tc,-.37);
    float alpha=t.w;
    float farTree=smoothstep(130.,760.,dst);
    if(align<.125||alpha<mix(.451,.117,farTree)+.137*(1.-align))discard;
    vec3 base=clamp(t.rgb/max(t.w,.01),0.,1.);
    vec3 nor=normalize(central+vec3(0.,0.,.23));
    vec3 st=(shadow0*vec4(xyz,1.)).xyz*.5+.5;
    float illum=0.;
    vec3 border=abs(st-.5);
    if(max(max(border.x,border.y),border.z)<.499)illum=step(textureLod(depth0,st.xy,0.).r,st.z-bias0.y*1.81);
    float sunlit=smoothstep(-.48,.93,dot(nor,sun))*(1.-illum*.746);
    float lum=.603+sunlit*.387+.096*smoothstep(.05,.845,altitude);
    vec3 adjusted=mix(base,vec3(.123,.344,.213),.159)*vec3(.874,.888,.956);
    if(clay>.5)adjusted=vec3(.439,.581,.511);
    vec3 col=adjusted*lum;
    col*=vec3(.953,.986,1.)+.068*sunlit*vec3(1.,.88,.351);
    col*=.912+.088*smoothstep(.02,3.3,xyz.z);
    if(gold>.5){
      float rim=pow(max(dot(-ray,sun),0.),5.);
      col*=mix(vec3(.661,.782,.918),vec3(1.461,1.14,.791),sunlit);
      col+=vec3(.257,.128,.041)*rim*(.61+.39*sunlit);
    }
    if(night>.5)col=col*vec3(.269,.391,.51)+vec3(.019,.025,.036);
    float fog=mix(.214*smoothstep(280.,4370.,dst),1.-exp(-pow(max(0.,dst-142.)/1740.,1.25)),outside);
    gl_FragColor=vec4(mix(col,paper,fog),1.);
  }`;
function section(bounds,base){
  const g=new T.BufferGeometry(),p=[],n=[],uv=[],volume=[],t=[];
  const v=new T.Vector3();
  for(let k=0;k<15;k++){
    const j=base+k,dx=j%grid,dy=Math.floor(j/grid);
    const axis=Math.floor(k/5),z=(k%5+.5)*.2;
    const first=p.length/3;
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
      const co=axis===0?[z,x,y]:axis===1?[x,z,y]:[x,y,z];
      volume.push(...co);
      v.set(...co).multiply(bounds.getSize(new T.Vector3())).add(bounds.min);
      p.push(...v.toArray());
      n.push(+(axis===0),+(axis===1),+(axis===2));
      uv.push((dx+x)/grid,(dy+y)/grid);
    }
    t.push(first,first+1,first+2,first,first+2,first+3);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('volume',new T.Float32BufferAttribute(volume,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(t);
  g.computeBoundingBox();g.computeBoundingSphere();return g;
}
export function bakeCanopies(renderer,db,shared,small=false){
  const n=grid*Math.floor(Math.min(renderer.capabilities.maxTextureSize,small?2048:4096)/grid);
  const atlas=new T.WebGLRenderTarget(n,n,{generateMipmaps:true,magFilter:T.LinearFilter,minFilter:T.LinearMipmapLinearFilter,depthBuffer:true,stencilBuffer:false});
  const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:treeVertex,fragmentShader:treeFragment,
    uniforms:{...shared,atlas:{value:atlas.texture}}});
  const stage=new T.Scene();
  const cam=new T.OrthographicCamera(-1,1,1,-1,.1,2);
  const roots=new Map();
  db.canopyByTree=new Map();
  let idx=0;
  for(const b of db.batches){
    if(b.r.l!=='trees'||!b.slots[1]||!b.slots[2])continue;
    const src=b.slots[2].geometry;
    if(!roots.has(src)){
      if((idx+1)*15>grid*grid)break;
      const base=15*idx++;
      const bounds=src.boundingBox.clone();
      const size=bounds.getSize(new T.Vector3());
      // Keep a transparent gutter when the texture is minified.
      bounds.expandByVector(size.clone().multiplyScalar(.032));
      const box=bounds.getSize(new T.Vector3());
      const material=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:bakeVertex,fragmentShader:bakeFragment,uniforms:{
        base:{value:base},origin:{value:bounds.min},scale0:{value:box}
      }});
      const obj=new T.InstancedMesh(src,material,15);
      obj.frustumCulled=false;
      stage.add(obj);roots.set(src,section(bounds,base));
    }
    b.canopy={mat,geo:roots.get(src)};
    db.canopyByTree.set(src.name.split('.')[0],b.canopy);
    b.slots[1].geometry=b.canopy.geo;
    b.previous.fill(255);
  }
  for(const b of db.batches)if(b.r.l==='fringe'||b.r.l==='city')b.connectTree();
  const color=renderer.getClearColor(new T.Color()),a=renderer.getClearAlpha();
  renderer.setClearColor(0x000000,0);renderer.setRenderTarget(atlas);
  renderer.clear();renderer.render(stage,cam);renderer.setRenderTarget(null);
  renderer.setClearColor(color,a);
  for(const ob of stage.children){ob.material.dispose();ob.dispose()}
  return {atlas,mat,roots};
}
