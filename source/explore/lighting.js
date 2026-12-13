import * as T from 'three';

// Local lights originate in the Blender master. Select a bounded group based
// on the eye and centre of attention. Powers are mapped to display range here,
// not a substitute for the path-traced light transport in a detailed view.
export function roomLights(rows,u){
  const max=14;
  const vectors=()=>Array.from({length:max},()=>new T.Vector4());
  const pos=vectors(),tone=vectors(),cone=vectors();
  Object.assign(u,{lightCount:{value:0},lightEye:{value:pos},lightHue:{value:tone},lightAxis:{value:cone},solo:{value:0}});
  const points=rows.map(a=>{
    const [x,y,z,flux,r,g,b,l,w,dx=0,dy=0,dz=-1,angle=0,special=flux]=a;
    const size=Math.sqrt(l*w);
    return {p:new T.Vector3(x,y,z),flux,r,g,b,size,area:.37*l*w+.14,special,dx,dy,dz,angle,
      spot:angle?Math.cos(angle*.57):0,limit:Math.min(69,Math.max(14,2.8*size+8))**2};
  });
  const focus=new T.Vector3(),prev=new T.Vector3();
  let tag='';
  function update(eye,c,mode){
    const solo=mode.recital&&mode.night;
    const key=[solo,mode.inside,mode.walk,mode.clay,c.d<85].join('.');
    const delta=eye.distanceToSquared(prev);
    if(tag===key&&delta<.003)return;
    tag=key;prev.copy(eye);
    u.solo.value=+solo;
    u.lightCount.value=0;
    u.inside.value=mode.inside?1:0;
    if(mode.clay||eye.z>104||c.d>85&&!mode.inside)return;
    const local=[];
    focus.set(c.x,c.y,c.z).lerp(eye,.417);
    let nearest=1e6;
    for(const l of points){
      const power=solo?l.special:l.flux;
      if(power<=0)continue;
      const dd=l.p.distanceToSquared(eye);
      if(dd>l.limit*2.82)continue;
      const target=l.p.distanceToSquared(focus);
      const weight=power/(l.area+.53*dd+.47*target+.71);
      local.push({l,power,weight});
      if(l.p.z>eye.z-.25)nearest=Math.min(nearest,Math.sqrt(dd)/(1.72+.53*l.size));
    }
    if(!mode.inside&&nearest>2.41)return;
    if(!mode.inside)u.inside.value=.757*(1.-T.MathUtils.smoothstep(nearest,.62,2.41));
    if(!local.length)return;
    local.sort((a,b)=>b.weight-a.weight);
    const count=Math.min(local.length,max);
    for(let i=0;i<count;i++){
      const {power,l}=local[i];
      pos[i].set(l.p.x,l.p.y,l.p.z,l.area);
      tone[i].set(l.r,l.g,l.b,power*(l.spot?.042:.023));
      cone[i].set(l.dx,l.dy,l.dz,l.spot);
    }
    u.lightCount.value=count;
  }
  return {update};
}
export const roomLighting=`
  uniform highp int lightCount;
  uniform vec4 lightEye[14];
  uniform vec4 lightHue[14];
  uniform vec4 lightAxis[14];
  uniform float solo;
  uniform highp sampler2D roomAtlas;
  uniform highp int roomShadowN;
  uniform mat4 roomShadowMatrix[4];
  uniform vec2 roomKernel;
  uniform vec3 roomNearFar;

  // Compare depth against the plane of the receiving surface. Moving the
  // tap also moves the receiver along an oblique floor, wall or tabletop.
  float gapAt(vec2 pixelAt,vec2 tile,vec2 shift,float side,float z,vec2 gradient){
    vec2 center=clamp(floor(pixelAt+shift)+.5,vec2(.5),vec2(side-.5));
    float depth=texelFetch(roomAtlas,ivec2(center+tile),0).r;
    float hit=roomNearFar.x*roomNearFar.y/mix(roomNearFar.y,roomNearFar.x,depth);
    float receiver=z/max(.01,1.-dot(gradient,center-pixelAt));
    return receiver-hit-max(.002,z*.0013);
  }
  float roomVisibility(int i,vec3 p,vec3 normal,vec3 delta,float area){
    mat4 clip=roomShadowMatrix[i];
    vec4 q=clip*vec4(p,1.);
    float cosine=dot(normal,delta);
    if(q.w<=roomNearFar.x||q.w>=roomNearFar.y||cosine<.001)return 1.;
    vec2 screen=q.xy/q.w;
    float weight=1.-smoothstep(.81,1.,max(abs(screen.x),abs(screen.y)));
    if(weight<=.0001)return 1.;
    float side=.5*float(textureSize(roomAtlas,0).x);
    vec2 tile=vec2(float(i&1),float(i>>1))*side;
    vec2 center=(screen*.5+.5)*side;
    // Use the projection's tangent directly. The physical size of one
    // depth texel changes with both receiver distance and atlas quality.
    float tangent=roomNearFar.z;
    float pitch=2.*tangent*q.w/side;
    vec2 slope=(clip*vec4(normal,0.)).xy*(tangent*pitch/cosine);
    float spread=clamp(sqrt(area)*.73,.09,3.26);
    float search=clamp(.304*spread/pitch,1.75,30.);
    vec2 axis=roomKernel;
    float hits=0.,gap=0.;
    for(int j=0;j<4;j++){
      float g=gapAt(center,tile,axis*(j%2==0?1.36:search),side,q.w,slope);
      hits+=step(.0001,g);
      gap+=clamp(g,0.,q.w*.857);
      axis=mat2(-.737368,.67549,-.67549,-.737368)*axis;
    }
    float avg=gap/max(1.,hits);
    float r=clamp(spread*avg/(max(.1,q.w-avg)*pitch),1.48,48.);
    if(hits<.5)r=search;
    float covered=0.;
    for(int j=0;j<6;j++){
      axis=mat2(-.737368,.67549,-.67549,-.737368)*axis;
      float g=gapAt(center,tile,axis*r*sqrt((float(j)+.24)/6.),side,q.w,slope);
      covered+=smoothstep(.0001,.012,g);
    }
    return 1.-weight*mix(covered/6.,hits*.25,.094);
  }
  vec3 localLight(vec3 world,vec3 n,vec3 ray,float gloss,out vec3 sheen,int count){
    vec3 sum=vec3(0.);
    sheen=vec3(0.);
    for(int i=0;i<14;i++){
      if(i>=count)break;
      vec3 d=lightEye[i].xyz-world;
      float dd=dot(d,d)+.000001;
      vec3 L=d*inversesqrt(dd);
      vec4 a=lightAxis[i];
      float ca=dot(-L,a.xyz);
      float facing=smoothstep(-.155,.93,ca);
      float spot=1.;
      if(a.w>.01)spot=smoothstep(a.w,mix(a.w,1.,.764),ca);
      float area=lightEye[i].w;
      float gain=lightHue[i].w*spot*facing/(dd+area);
      if(i<roomShadowN&&gain>.004&&dot(d,n)>.004){
        float visibility=roomVisibility(i,world,n,d,area);
        gain*=mix(.288,1.,visibility);
      }
      gain*=1.-smoothstep(121.+area*3.2,282.+area*9.,dd);
      vec3 intensity=lightHue[i].rgb*gain;
      float diffuse=max(.0,dot(L,n));
      sum+=intensity*(.21+diffuse*.79);
      float spec=clamp(dot(ray,L),0.,1.);
      float b=spec*spec;
      b*=b;b*=b;b*=b;
      sheen+=intensity*mix(b,b*b,gloss);
    }
    sheen=min(sheen,vec3(2.7));
    return sum;
  }
`;
