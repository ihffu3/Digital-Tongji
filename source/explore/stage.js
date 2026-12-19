import * as T from 'three';
import {District} from './lod.js';
import {landingRadius} from './ground.js';
import {walkerCamera,eyeHeight} from './walker_camera.js';
import {roomOrbit} from './interior.js';
import {bakeCanopies} from './canopy.js';
import {streetLights} from './lamps.js';
import {roomShadows} from './room_shadows.js';
import {roomLights} from './lighting.js';
import {neutralProbe,loadProbe} from './skylight.js';
import {reflectionPass} from './reflection.js';
import {vertex,surface,depthVertex,depthFragment,surfaceTiles,loadTiles,postPass} from './shaders.js';

const rad=v=>Math.PI*v/180;
const deg=v=>v*180/Math.PI;
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const DEFAULT_FOV=42.7;
const lensHome={roll:0,sx:0,sy:0,clip:0};
const lowAngle=Math.PI*.5-.000001;
const MIND=.075,MAXD=11200;
function initGL(canvas){
  const gl=canvas.getContext('webgl2',{antialias:false,powerPreference:'high-performance',desynchronized:false,alpha:false,depth:true,stencil:false});
  if(!gl)throw Error('WebGL 2 没有启动');
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName=String(info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  const soft=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(rendererName);
  const light=/Intel|UHD|Iris/i.test(rendererName);
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:false,alpha:false});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.setClearColor(0xe7efeb,1);
  return {renderer,soft,light};
}
function matSet(uniforms){
  const get=(pass,selection=0)=>{
    const glass=pass===1;
    const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:surface,
      uniforms:{...uniforms,pass:{value:pass},selected:{value:selection}},
      side:T.DoubleSide,transparent:glass,forceSinglePass:true,depthWrite:!glass});
    material.defaultAttributeValues.curveNormal=[0,0,0];
    return material;
  };
  return {base:get(0),hot:get(0,.91),chosen:get(0,.58),glass:get(1),paper:get(2)};
}
function shadeMap(renderer,size,shared){
  const lightCam=new T.OrthographicCamera(-1,1,1,-1,1,4210);
  lightCam.up.set(0,0,1);
  const target=new T.WebGLRenderTarget(size,size,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,stencilBuffer:false,format:T.RedFormat});
  target.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType);
  shared.depth0.value=target.depthTexture;
  const shadow=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,uniforms:{cut:shared.cut},vertexShader:depthVertex,fragmentShader:depthFragment});
  const ago=vec(0,0,0),at=vec();
  // A second light projection follows the orbit centre. The campus-wide
  // map cannot represent a flower shadow, a window reveal or a book edge.
  const lastLocal=vec(),aimLocal=vec();
  let nearMap,nearSize=0,previousLocal=0,localDirty=true;
  function local(scene,db,c,eye,mode,settled){
    if(mode.performance==='fast'||mode.night||c.d>85||size<2048){
      shared.nearShading.value=0;previousLocal=0;return;
    }
    const reach=c.d>51?48:c.d>27?31:c.d>14?22:c.d>8?13:c.d>4?8:c.d>2.4?5:c.d>1.3?3:
      c.d>.44?1.42:c.d>.183?.286:.116;
    aimLocal.set(c.x,c.y,c.z);
    if(c.d>2.4)aimLocal.lerp(eye,.227);
    if(!localDirty&&previousLocal===reach&&lastLocal.distanceTo(aimLocal)<.157*reach){
      shared.nearShading.value=1;return;
    }
    if(!settled){
      if(previousLocal&&lastLocal.distanceTo(aimLocal)>reach*.63)shared.nearShading.value=0;
      return;
    }
    if(!nearMap){
      nearSize=size>=4096?2048:1024;
      nearMap=new T.WebGLRenderTarget(nearSize,nearSize,{depthBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter,stencilBuffer:false,format:T.RedFormat});
      shared.depthLocal.value=nearMap.depthTexture=new T.DepthTexture(nearSize,nearSize,T.UnsignedIntType);
    }
    lastLocal.copy(aimLocal);previousLocal=reach;localDirty=false;
    const far=reach<.5?35:reach<4?181:246+3.5*reach;
    lightCam.left=lightCam.bottom=-reach;lightCam.top=lightCam.right=reach;
    lightCam.near=.1;lightCam.far=far;
    lightCam.position.copy(shared.sun.value).multiplyScalar((far+.1)*.5).add(aimLocal);
    lightCam.lookAt(aimLocal);lightCam.updateProjectionMatrix();lightCam.updateMatrixWorld(true);
    shared.shadowLocal.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
    const unit=reach*2/nearSize;
    shared.biasLocal.value.set(1/nearSize,unit/(far-.1),.0116*(far-.1)/unit);
    shared.nearShading.value=1;
    db.refresh(lightCam,eye,mode,mode.performance==='fine'?.95:.82,true,reach);
    scene.overrideMaterial=shadow;
    renderer.setRenderTarget(nearMap);renderer.clear();renderer.render(scene,lightCam);
    renderer.setRenderTarget(null);scene.overrideMaterial=null;
  }
  let previous=0,redo=true;
  function update(scene,db,c,eye,mode,settled){
    local(scene,db,c,eye,mode,settled);
    const radius=c.d>915?1208:c.d>432?631:c.d>208?306:c.d>98?182:c.d>46?104:c.d>16?58:34;
    if(radius>1150)at.set(3,0,5);
    else{
      at.set(c.x,c.y,Math.max(0,c.z*.73));
      if(c.d<85)at.lerp(eye,.37);
    }
    if(!redo&&previous===radius&&ago.distanceTo(at)<radius*.223)return false;
    if(!settled&&previous>0)return false;
    redo=false;previous=radius;ago.copy(at);
    lightCam.left=lightCam.bottom=-radius;lightCam.top=lightCam.right=radius;
    lightCam.near=1;lightCam.far=radius*3.4+310;
    lightCam.position.copy(shared.sun.value).multiplyScalar((lightCam.far+1)*.5).add(at);
    lightCam.lookAt(at);lightCam.updateProjectionMatrix();lightCam.updateMatrixWorld(true);
    shared.shadow0.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
    shared.bias0.value.set(1/size,radius*2/(size*(lightCam.far-lightCam.near)));
    db.refresh(lightCam,eye,mode,radius>916?.63:.88,true);
    scene.overrideMaterial=shadow;
    renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,lightCam);
    renderer.setRenderTarget(null);scene.overrideMaterial=null;
    return true;
  }
  return {update,redo(){redo=localDirty=true}};
}
const point=c=>vec(c.x,c.y,c.z);
export function makeStage(canvas,manager,core,events){
  const {renderer,soft,light}=initGL(canvas);
  const coarse=matchMedia('(pointer:coarse)').matches;
  const camera=new T.PerspectiveCamera(DEFAULT_FOV,1,1,11270);
  camera.up.set(0,0,1);
  const ortho=new T.OrthographicCamera(-1,1,1,-1,1,12500);
  ortho.up.set(0,0,1);
  let cam=camera;
  const scene=new T.Scene();
  const lamps=streetLights(core.lamps);scene.add(lamps.lights);
  const mode={key:'',hover:'',night:false,gold:false,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:false,clay:false,names:true,trees:true,people:true,roof:0,
    train:false,era:0,tint:false,cut:165,walk:false,grounded:false,inside:false,land:false,city:false,isolate:false,performance:'auto',
    focal:false,fx:0,fy:0,fz:0,strength:48};
  const ui={
    optics:{value:new T.Vector2()},
    daylight:{value:neutralProbe()},daylightReady:{value:0},
    paneWeight:{value:0},panePlane:{value:new T.Vector4()},paneMap:{value:null},paneProjection:{value:new T.Matrix4()},
    refPlane:{value:new T.Vector4(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new T.Matrix4()},
    sun:{value:vec(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:vec(.9,.93,.92)},night:{value:0},
    clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},
    cut:{value:165},tiles:{value:surfaceTiles()},depth0:{value:null},shadow0:{value:new T.Matrix4()},
    nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new T.Matrix4()},biasLocal:{value:vec()},
    kernel:{value:new T.Vector2(1,0)},bias0:{value:new T.Vector2()},irradiance:{value:lamps.tex}
  };
  const rooms=roomLights(core.extras||[],ui);
  const lanterns=roomShadows(renderer,ui,depthVertex,depthFragment,coarse||soft||light);
  const mat=matSet(ui);
  const glazing=reflectionPass(renderer,scene,ui,core.mirrors||[],lamps);
  const cap=renderer.capabilities.maxTextureSize;
  const shadow=shadeMap(renderer,Math.min(cap,(soft||coarse)?2048:4096),ui);
  const pp=postPass(renderer,ui);
  const floor=new T.Mesh(new T.PlaneGeometry(28000,28000),mat.paper);
  for(const key of ['dye','recipe'])floor.geometry.setAttribute(key,new T.BufferAttribute(new Uint8Array(16),4));
  floor.position.z=-9.74;floor.renderOrder=100;scene.add(floor);
  const db=new District(scene,manager,mat,(id)=>{
    if(id!=='city')shadow.redo();
    lanterns.invalidate();
    request(false);
  },events.packet,coarse||soft||light?56*1024*1024:undefined);
  db.take(core);
  const limitInterior=roomOrbit(db);
  const trail=walkerCamera(db,mode);
  const lastStride=vec(1e6,1e6,0);
  const cursor={...lensHome,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:DEFAULT_FOV,ortho:false};
  let W=1,H=1,run=false,animation=0,travel=null,initialFit=true,settle=0,activeUntil=0;
  let lastFrame=0,since=0,still=[],surfaceJob,skyJob,engaged=false;
  // Only change the motion buffer between a few sizes. In particular, a
  // delayed animation callback must never trigger a stationary 4x MSAA pass
  // while the user is still turning the camera.
  let slow=soft?.54:light?.88:1,score=0;
  let stateID=0,forest;
  const ray=new T.Raycaster(),ndc=new T.Vector2(),plane=new T.Plane();
  const dir=(c=cursor)=>{
    const f=Math.cos(c.tilt);
    return vec(-Math.sin(c.az)*f,Math.cos(c.az)*f,-Math.sin(c.tilt));
  };
  const eyeOf=(c=cursor)=>point(c).addScaledVector(dir(c),-c.d);
  function state(t){
    const fov=t.ortho?clamp(t.fov,2,178):clamp(t.fov,3.2,137);
    cam=t.ortho?ortho:camera;
    const aim=point(t),dist=t.d;
    cam.position.copy(eyeOf(t));
    cam.lookAt(aim);
    if(t.roll)cam.rotateZ(t.roll);
    if(t.ortho){
      const span=dist*Math.tan(rad(fov)*.5);
      cam.left=-span*W/H;cam.right=-cam.left;cam.top=span;cam.bottom=-span;cam.near=.01;
    }else{
      cam.fov=fov;cam.aspect=W/H;
      const a=Math.max(0,(cam.position.z-88.)*.213);
      cam.near=clamp(Math.max(a,.00062*dist),Math.min(.083,dist*.065),dist*.23);
      cam.near=Math.max(.012,Math.min(395.,cam.near));
    }
    cam.near=Math.max(cam.near,Math.min(dist*.39,t.clip||0));
    cam.far=Math.max(t.ortho?11500:7950,dist+4100);
    cam.updateProjectionMatrix();
    if(!t.ortho&&(t.sy||t.sx)){
      const a=cam.projectionMatrix.elements;
      a[8]=t.sx*H/W;a[9]=t.sy;
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    }
    cam.updateMatrixWorld(true);
  }
  function calcFit(){
    const tall=W/H<.97;
    const init={...lensHome,x:24,y:7,z:8,az:.565,tilt:tall?1.038:.875,d:2180,fov:DEFAULT_FOV,ortho:false};
    for(let i=0;i<6;++i){
      state(init);
      let left=2,right=-2,low=2,up=-2;
      const v=vec();
      for(const pt of db.fit){
        v.copy(pt).project(cam);
        left=Math.min(left,v.x);right=Math.max(right,v.x);low=Math.min(low,v.y);up=Math.max(up,v.y);
      }
      const mid=Math.tan(rad(cam.fov)/2)*init.d;
      const dx=(right+left)*.5*mid*cam.aspect;
      const dy=((up+low)*.5+(tall?.034:.002))*mid/Math.sin(init.tilt);
      init.x+=Math.cos(init.az)*dx-Math.sin(init.az)*dy;
      init.y+=Math.sin(init.az)*dx+Math.cos(init.az)*dy;
      init.d*=Math.max((right-left)/(tall?1.817:1.67),(up-low)/(tall?1.39:1.814));
    }
    return init;
  }
  function request(interact=false){
    pp.stop();
    if(interact){
      initialFit=false;
      stateID++;engaged=true;activeUntil=performance.now()+126;
      events.changing?.();
    }
    if(!animation&&run)animation=requestAnimationFrame(draw);
  }
  function draw(now){
    animation=0;
    if(!run)return;
    if(travel){
      const p=clamp((now-travel.start)/travel.ms,0,1);
      const k=p*p*(3-2*p);
      for(const key of ['x','y','z','fov','az','tilt','roll','sx','sy','clip'])cursor[key]=T.MathUtils.lerp(travel.a[key],travel.b[key],k);
      cursor.d=Math.exp(T.MathUtils.lerp(Math.log(travel.a.d),Math.log(travel.b.d),k));
      if(p>=1){Object.assign(cursor,travel.b);travel=null}
      else request();
    }
    const keyActive=events.before?.()||false;
    if(mode.grounded){
      cursor.z+=trail.smooth(now);
      if(trail.easing)request();
    }
    if(keyActive)request(true);
    const busy=Boolean(travel||keyActive||(mode.grounded&&trail.easing)||engaged||activeUntil>now);
    engaged=false;
    if(busy&&!travel) {
      clearTimeout(settle);settle=setTimeout(()=>request(false),148);
    }
    const hq=mode.performance==='fine',low=mode.performance==='fast';
    if(busy&&since&&now-lastFrame>0){
      const ms=now-lastFrame;
      score=clamp(score+(ms>50?-4:ms>39?-1:ms<25?1:0),-9,22);
      if(score<=-9){slow=soft?.39:slow>.91?.85:slow>.747?.711:.599;score=0}
      if(score>=22){slow=soft?.54:slow<.703?.711:slow<.827?.85:1.;score=0}
    }
    since=busy?now:0;lastFrame=now;
    state(cursor);
    const eye=cam.position;
    // Select the horizon by viewpoint only. F does not change atmospheric haze.
    const close=mode.grounded||(eye.z<103&&cursor.tilt<.567);
    mode.land=!mode.isolate&&(mode.city||close);
    const q=busy?(slow<.67||low?.19:soft||light||mode.inside?.239:.311):low?.55:hq?1.:.948;
    const paper=ui.paper.value;
    if(mode.night)paper.set(.08,.129,.184);
    else if(mode.clay)paper.set(.908,.926,.922);
    else paper.set(.891,.919,.917);
    if(mode.land)paper.set(...(mode.night?[.284,.371,.526]:[.823,.877,.921]));
    ui.quality.value=q;ui.night.value=+mode.night;ui.clay.value=+mode.clay;ui.cut.value=mode.cut;
    updateFocus();
    const gold=mode.gold&&!mode.clay&&!mode.night;
    ui.gold.value=+gold;
    const angle=rad(mode.sunAz),alt=rad(gold?mode.lowEl:mode.sunEl);
    ui.sun.value.set(Math.cos(alt)*Math.cos(angle),Math.cos(alt)*Math.sin(angle),Math.sin(alt));
    if(gold)paper.set(...(mode.land?[.947,.825,.695]:[.946,.919,.871]));
    rooms.update(eye,cursor,mode);
    ui.outside.value=mode.land?1.:0.;
    floor.visible=false;lamps.lights.visible=false;
    if(!busy||db.loaded.size===1||(mode.grounded&&lastStride.distanceToSquared(eye)>225)){
      if(mode.grounded)lastStride.copy(eye);
      db.request(cursor,cam,mode,mode.land);
    }
    if(!skyJob&&(mode.land||cursor.d<380)&&!busy&&!low){
      skyJob=loadProbe(Math.min(cap,soft||coarse?1024:4096)).then(t=>{
        ui.daylight.value.dispose();ui.daylight.value=t;ui.daylightReady.value=1;
        glazing.invalidate();request();
      }).catch(e=>console.warn('天光贴图不可用',String(e)));
    }
    if(!surfaceJob&&(cursor.d<630||hq)&&!busy&&!low){
      surfaceJob=loadTiles((coarse||soft)?512:1024).then(t=>{
        ui.tiles.value.dispose();ui.tiles.value=t;ui.textures.value=1;request();
      }).catch(e=>console.warn('材质纹理不可用',String(e)));
    }
    if(!busy&&!forest&&db.loaded.has('leaves')&&db.loaded.has('plants')){
      forest=bakeCanopies(renderer,db,ui,coarse||soft);
    }
    if(shadow.update(scene,db,cursor,eye,mode,!busy))glazing.invalidate();
    lanterns.update(scene,db,eye,mode,!busy&&!soft&&(!coarse||hq)&&(!light||hq));
    db.refresh(cam,eye,mode,q);
    if(glazing.update(cam,db,mode,W,H,!busy&&!low&&(!soft||hq)))db.refresh(cam,eye,mode,q);
    floor.visible=!mode.land;lamps.lights.visible=mode.night&&!mode.isolate&&mode.cut>81;
    let target=busy?Math.min(1.05,devicePixelRatio||1)*slow:Math.min(hq?2:1.66,Math.max(soft||low?1:1.177,devicePixelRatio||1));
    let pixels=busy?(soft?546000:light?1240000:1850000):soft?1860000:hq?5740000:low?2020000:3360000;
    const scale=Math.min(target,Math.sqrt(pixels/(W*H)));
    const dispW=Math.max(2,Math.round(W*scale)),dispH=Math.max(2,Math.round(H*scale));
    const cw=Math.round(W*Math.min(devicePixelRatio||1,1.8,Math.sqrt(5300000/(W*H))));
    const ch=Math.round(H*cw/W);
    if(canvas.width!==cw||canvas.height!==ch)renderer.setSize(cw,ch,false);
    lamps.scale.value=dispH*1.2;
    const aa=!busy&&!soft&&!low?Math.min(renderer.capabilities.maxSamples,4):0;
    const samples=busy||db.running||low||soft||coarse&&!hq?1:hq?(coarse?5:9):5;
    const stats=pp.apply(scene,cam,dispW,dispH,aa,samples,cursor.d<148||mode.inside||eye.z<41,db.skippedTrees);
    events.display(cursor,cam,mode,W,H,{...stats,id:stateID,busy,soft,light,detail:db.loaded.size,eye});
    if(!busy&&!db.running){
      const keep=still;still=[];
      for(const cb of keep)cb();
      events.settled?.();
    }
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h||!run||w===W&&h===H)return;
    W=w;H=h;
    if(initialFit&&!travel)Object.assign(cursor,calcFit());
    // Resizing or hiding the interface keeps an already calculated view visible.
    state(cursor);request();
  }
  function enable(on){
    run=on;
    if(on){resize();request()}
    else{pp.stop();travel=null;clearTimeout(settle);cancelAnimationFrame(animation);animation=0}
  }
  canvas.addEventListener('webglcontextrestored',()=>{glazing.invalidate();shadow.redo();lanterns.invalidate();request()});
  new ResizeObserver(resize).observe(canvas);
  function style(update){
    if(['cut','trees','people','isolate','key','roof','era','gold','sunAz','sunEl','lowEl','night','clay','performance'].some(k=>k in update&&mode[k]!==update[k]))shadow.redo();
    if(Object.keys(update).some(k=>k!=='hover'&&k!=='names'&&k!=='tint')){
      stateID++;events.changing?.();
    }
    if('walk'in update&&(!update.walk||!('grounded'in update)))mode.grounded=false;
    Object.assign(mode,update);
    request();
  }
  const cancel=()=>{travel=null;initialFit=false};
  function fly(to,instant=false,ms=567){
    cancel();sticky=null;
    const next={...cursor,...to};
    if(mode.grounded){
      next.ortho=false;instant=true;
      trail.clear();trail.reset(eyeOf(next));
    }
    next.az=cursor.az+Math.atan2(Math.sin(next.az-cursor.az),Math.cos(next.az-cursor.az));
    next.d=clamp(next.d,MIND,MAXD);next.tilt=clamp(next.tilt,-lowAngle,lowAngle);
    stateID++;events.changing?.();
    activeUntil=0;engaged=false;
    if(instant||matchMedia('(prefers-reduced-motion: reduce)').matches){
      Object.assign(cursor,next);state(cursor);request();
    }else{
      if(next.ortho!==cursor.ortho)cursor.ortho=next.ortho;
      travel={start:performance.now(),a:{...cursor},b:next,ms};request();
    }
  }
  function locate(id,p,instant=false){
    style({key:id||'',hover:'',inside:false,walk:false,isolate:false,cut:165,train:false,era:0,recital:false,roof:0,focal:false});
    if(!id||id==='overview'){
      fly(calcFit(),instant);initialFit=true;return;
    }
    const [x,y,h]=p.xy,b=db.sites.get(id);
    const r=b?b.getSize(vec()).length()*.5:45;
    const z=b?Math.max(.52,h*.392):Math.min(6.,Math.max(1.,h*.593));
    const d=clamp(r*3.35/Math.max(.367,Math.min(1,W/H)),44,845);
    const az=({0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263})[id]??.603;
    const tilt=b?.49:.477;
    fly({...lensHome,x,y,z,d,az,tilt,fov:DEFAULT_FOV,ortho:false},instant);
  }
  function shoot(item,inside=false,instant=true){
    const v=item,eye=vec(...v.eye),u=vec(...(v.direction||v.dir)).normalize();
    const vertical=Math.hypot(u.x,u.y)<.00001;
    const az=vertical&&v.up?Math.atan2(v.up[0]*u.z,-v.up[1]*u.z):Math.atan2(-u.x,u.y);
    const tilt=clamp(Math.asin(clamp(-u.z,-1.,1.)),-lowAngle,lowAngle);
    const ratio=Math.min(W/H,v.ratio||1.5625);
    const original=v.target?vec(...v.target):point(cursor);
    const dist=clamp(eye.distanceTo(original),MIND,MAXD);
    const fov=v.ortho>0?deg(2*Math.atan(v.ortho/(2*ratio*dist))):clamp(deg(2*Math.atan(18/Math.max(6,v.focal||v.lens)/Math.max(Math.min(.94,12.08/Math.max(6,v.focal||v.lens)),ratio))),13,136);
    const target=eye.clone().addScaledVector(u,dist);
    const [dx,dy]=v.shift||[0,0];
    const roll=v.up?Math.asin(clamp(-Math.cos(az)*v.up[0]-Math.sin(az)*v.up[1],-1,1)):0;
    const optics={roll,sx:2*ratio*dx,sy:2*ratio*dy,clip:v.near||0};
    const num=+v.id;
    style({hover:'',key:v.site,inside,sunAz:v.sun?.[0]??-103,sunEl:v.sun?.[2]??37.79,lowEl:v.sun?.[3]??12.3,gold:!!v.sun?.[1],recital:num>=291&&num<=293,walk:!v.ortho&&dist>1.51&&(inside||eye.z<5.7),isolate:false,cut:165,
      era:[185,479,480,500].includes(num)?185:[323,324].includes(num)?323:[38,100].includes(num)?num:0,train:[223,224,225].includes(num),roof:[201,205,207].includes(num)?1:0,tint:false,focal:false});
    fly({...target,...optics,d:dist,az,tilt,fov,ortho:v.ortho>0},instant,617);
  }

  function hit(x=W/2,y=H/2,option='any'){
    state(cursor);
    ndc.set(x*2/W-1,1-y*2/H);
    ray.setFromCamera(ndc,cam);
    const axial=cam.isOrthographicCamera?1:Math.max(.001,ray.ray.direction.dot(dir()));
    ray.near=cam.near/axial;ray.far=cam.far/axial;
    let chosen,depth=Infinity;
    const candidates=[],probe=vec(),eye=ray.ray.origin;
    for(const m of db.meshes){
      const r=m.userData;
      if(!m.visible||r.l==='city'||r.glass&&option!=='site')continue;
      const box=m.geometry.boundingBox;
      if(r.move)candidates.push([0,m]);
      else if(ray.ray.intersectsBox(box)){
        box.clampPoint(eye,probe);
        candidates.push([probe.distanceTo(eye),m]);
      }
    }
    // Tables, bookcases, chairs and street objects are instanced. The
    // pick and tape measure must land on their visible faces too.
    if(option!=='site'&&cursor.d<=149){
      for(const batch of db.batches){
        if(!batch.pickable||!ray.ray.intersectsBox(batch.cull))continue;
        batch.cull.clampPoint(eye,probe);
        const depth=probe.distanceTo(eye);
        for(const m of batch.slots)if(m?.visible)candidates.push([depth,m]);
      }
    }
    candidates.sort((a,b)=>a[0]-b[0]);
    const hits=[];
    for(const [distance,m] of candidates){
      if(distance>=depth)break;
      ray.far=depth;hits.length=0;
      m.raycast(ray,hits);
      for(const h of hits){
        if(h.distance>=depth||h.point.z>mode.cut+.001)continue;
        chosen=h;depth=h.distance;
      }
    }
    if(chosen)return {p:chosen.point,key:chosen.object.userData.k||'',object:chosen.object.name};
    if(option==='plane'){
      const level=plane.setFromNormalAndCoplanarPoint(dir(),point(cursor));
      return {p:ray.ray.intersectPlane(level,vec())||point(cursor),key:''};
    }
    return null;
  }
  function pick(x,y){
    return hit(x,y,'site')?.key||'';
  }
  function constrained(c){
    c.d=clamp(c.d,MIND,MAXD);
    c.tilt=clamp(c.tilt,-lowAngle,lowAngle);
    c.az=Math.atan2(Math.sin(c.az),Math.cos(c.az));
    const eye=eyeOf(c);
    // Preserve surveyed negative elevations in sunken courts, the café
    // and the auditorium. Using z=0 everywhere jumps through ceilings.
    let low=.104;
    for(const id of ['20','21','88']){
      const b=db.sites.get(id);
      if(b&&eye.x>b.min.x-2&&eye.x<b.max.x+2&&eye.y>b.min.y-2&&eye.y<b.max.y+2){
        low=Math.min(low,b.min.z+.106);
      }
    }
    if(eye.x>210&&eye.x<311&&eye.y< -331&&eye.y> -401)low=-.646;
    if(eye.z<low)c.z+=low-eye.z;
    if(!mode.walk)c.z=clamp(c.z,-8,Math.max(166,.135*c.d));
    if(eyeOf(c).z<low)c.tilt=Math.asin(clamp((low-c.z)/c.d,-.999995,.999995));
    const radius=Math.max(1350,c.d*.74);
    // In free look, constrain the eye, not the distant end of the sight line.
    if(!mode.walk){
      c.x=clamp(c.x,-radius,radius);c.y=clamp(c.y,-radius,radius);
    }
    return c;
  }
  let lastZoom,sticky;
  function zoom(factor,x=W/2,y=H/2){
    cancel();
    const c=cursor;
    const now=performance.now(),axis=dir(),eye=eyeOf();
    const atLimit=!mode.walk&&!c.ortho&&c.d<MIND+.00001;
    if(mode.grounded||mode.walk&&(factor<=1||c.fov<91)||atLimit&&(factor<1||c.fov<12.9999)){
      // Solve the inverse projection for the new yaw/pitch. Pointing at a
      // glass case, page, railing etc. anchors it even under a wide lens.
      const next=clamp(c.fov*factor,atLimit?3.2:Math.min(c.fov,13),atLimit&&factor>1?13:mode.grounded?98:136);
      if(Math.abs(next-c.fov)<.00001)return;
      state(c);
      ndc.set(2*x/W-1,1-2*y/H);
      ray.setFromCamera(ndc,cam);
      const world=ray.ray.direction,tan=Math.tan(rad(next)*.5);
      const xx=(ndc.x*W/H+c.sx)*tan,yy=(ndc.y+c.sy)*tan;
      const cr=Math.cos(c.roll),sr=Math.sin(c.roll);
      const u=xx*cr-yy*sr,v=xx*sr+yy*cr;
      const z=world.z*Math.sqrt((1+u*u+v*v)/(1+v*v));
      const t=Math.atan(v)-Math.asin(clamp(z,-1,1));
      const a=Math.atan2(-world.x,world.y)+Math.atan2(u,Math.cos(t)+v*Math.sin(t));
      if(Math.abs(c.tilt)<1.519&&Math.abs(t)<=lowAngle){
        c.az=a;c.tilt=t;
      }
      c.fov=next;
      Object.assign(c,eye.addScaledVector(dir(),c.d));request(true);
      return;
    }
    if(mode.walk)style({walk:false,inside:false});
    const start=mode.inside?eye.clone():null;
    const refresh=!sticky||!lastZoom||now-lastZoom>487||Math.hypot(sticky.x-x,sticky.y-y)>6;
    if(refresh){
      const actual=hit(x,y,'plane').p;
      // In a macro view a ray through two stamens may land on a lawn
      // many metres behind. Keep the orbit plane until the user explicitly
      // selects that background, so a wheel notch cannot pass the subject.
      if(!c.ortho&&c.d<2.7){
        const picked=actual.clone().sub(eye);
        if(picked.dot(axis)>c.d*2.62)actual.copy(eye).addScaledVector(picked,c.d/picked.dot(axis));
      }
      sticky={x,y,p:actual,sign:Math.sign(factor-1)};
    }
    lastZoom=now;
    const p=sticky.p;
    const front=p.clone().sub(eye).dot(axis);
    // Through a gap in a desk or railing the next hit may be the far
    // wall or another floor. Keep one indoor wheel step proportional
    // to the current radius while following the selected pixel.
    const range=mode.inside?Math.max(c.d*1.24,.6):Math.max(c.d*2.6,38);
    const base=c.ortho?c.d:front>.025?clamp(front,MIND,range):c.d;
    const d=clamp(base*factor,MIND,MAXD);
    const f=d/base;
    const delta=p.clone().sub(eye).addScaledVector(axis,-front);
    if(c.ortho)Object.assign(c,point(c).addScaledVector(delta,1-f),{d});
    else{
      // Move along the ray through the selected pixel. If the optical
      // axis would meet a point far below the ground, shorten the focus
      // distance instead of raising the camera and losing that pixel.
      const target=eye.addScaledVector(axis,base).addScaledVector(delta,front>.025?(base-d)/front:1-f);
      let focusDistance=d;
      if(target.z< -6.&&axis.z<-.05){
        const trim=Math.min(d-MIND,(target.z+6.)/axis.z);
        target.addScaledVector(axis,-trim);focusDistance-=trim;
      }
      if(target.z>151.&&axis.z>.05){
        const trim=Math.min(d-MIND,(target.z-151.)/axis.z);
        target.addScaledVector(axis,-trim);focusDistance-=trim;
      }
      Object.assign(c,target,{d:focusDistance});
    }
    if(c.d>128&&!mode.walk)mode.inside=false;
    if(start)limitInterior(c,mode,start,eyeOf(),false,true);
    constrained(c);request(true);
  }
  function focus(x=W/2,y=H/2){
    const h=hit(x,y);
    if(!h)return null;
    if(mode.grounded){
      zoom(.61,x,y);
      return h;
    }
    const p=h.p,eye=eyeOf(),v=p.clone().sub(eye);
    const len=Math.max(.001,v.length());v.divideScalar(len);
    const tilt=Math.asin(clamp(-v.z,-1,1)),az=Math.atan2(-v.x,v.y);
    const d=clamp((cursor.ortho?cursor.d:len)*.48,MIND,MAXD);
    const target=constrained({...cursor,...lensHome,x:p.x,y:p.y,z:p.z,az,tilt,d,ortho:false});
    if(!mode.walk&&target.d<3.2)target.fov=Math.min(58,target.fov);
    if(!cursor.ortho&&len*.48<MIND)target.fov=Math.max(3.2,deg(2*Math.atan(Math.tan(rad(cursor.fov)*.5)*len*.48/MIND)));
    const patch=mode.focal?{fx:p.x,fy:p.y,fz:p.z}:{};
    style({walk:false,hover:'',...patch});fly(target,false,407);
    return h;
  }
  function drag(dx,dy,pan=false){
    cancel();sticky=null;
    const c=cursor;
    const start=mode.inside&&!mode.walk?eyeOf():null;
    if(mode.grounded&&pan){
      const size=Math.hypot(dx,dy);
      if(size>0)move(-dx/size,dy/size,0,Math.min(.9,3.8*size/H));
      return;
    }
    if(pan){
      const xx=Math.cos(c.roll)*dx+Math.sin(c.roll)*dy;
      dy=-Math.sin(c.roll)*dx+Math.cos(c.roll)*dy;dx=xx;
      const f=2*Math.tan(rad(c.fov)*.5)*Math.min(c.d,mode.walk?6:MAXD)/H;
      const co=Math.cos(c.az),si=Math.sin(c.az),st=Math.sin(c.tilt);
      c.x+=(-dx*co-dy*st*si)*f;c.y+=(-dx*si+dy*st*co)*f;
      c.z+=Math.cos(c.tilt)*dy*f;
    }else{
      const eye=eyeOf();
      const a=mode.walk?rad(c.fov)*.98/H:Math.PI*1.39/Math.max(620,W);
      c.az+=dx*a;c.tilt=clamp(c.tilt-dy*a,-lowAngle,lowAngle);
      if(mode.walk)Object.assign(c,eye.addScaledVector(dir(),c.d));
    }
    if(start)limitInterior(c,mode,start,eyeOf(),!pan);
    if(!mode.grounded)constrained(c);
    request(true);
  }
  function move(dx,dy,dz,dt=1){
    cancel();sticky=null;
    const c=cursor,co=Math.cos(c.az),si=Math.sin(c.az);
    if(mode.grounded){
      if(!dx&&!dy)return;
      const p=trail.move(eyeOf(c),co*dx-si*dy,si*dx+co*dy,dt);
      Object.assign(c,vec(p.x,p.y,p.z).addScaledVector(dir(),c.d));request(true);
      return;
    }
    // Both controls deliberately use the same scale in metres per second.
    const speed=(c.d<1.51?clamp(c.d*.91,.072,1.46):clamp(c.d*.556,2.21,773))*dt;
    c.x+=speed*(co*dx-si*dy);c.y+=speed*(si*dx+co*dy);c.z+=speed*dz;
    constrained(c);
    if(mode.walk){
      const eye=eyeOf(c);
      // During a long descent keep the focal plane near the ground, instead of
      // several kilometres below it. Do not change the eye or the direction.
      if(dz&&c.tilt>.15&&(c.z< -7.99||c.z>Math.max(166,.135*c.d))){
        const h=clamp(c.z,-7.99,Math.max(166,.135*c.d));
        c.d=clamp((eye.z-h)/Math.sin(c.tilt),MIND,MAXD);
        Object.assign(c,eye.clone().addScaledVector(dir(c),c.d));
      }
      const edge=Math.max(1700,1.36*c.d,Math.abs(eye.z)*1.8);
      c.x+=clamp(eye.x,-edge,edge)-eye.x;c.y+=clamp(eye.y,-edge,edge)-eye.y;
    }
    request(true);
  }
  function aimAt(az,tilt=cursor.tilt){
    cancel();sticky=null;
    const eye=eyeOf();
    cursor.az=az;
    cursor.tilt=clamp(tilt,-lowAngle,lowAngle);
    Object.assign(cursor,eye.addScaledVector(dir(),cursor.d));
    request(true);
  }
  // The floor and obstacles are read from the same district as the renderer.
  // Defer changing the camera until the new position has passed clearance.
  async function pedestrian(spec,alive){
    cancel();
    const id=stateID;
    const valid=()=>run&&id===stateID&&alive();
    const {eye,az,tilt,inside,key}=spec;
    const pose=await trail.land(eye,{...spec.options,inside:inside||spec.raised||spec.surface&&eye.z>eyeHeight+2.65,key,isolate:false,cut:165,
      train:false,era:spec.era||0,radius:spec.radius??landingRadius(inside)},valid);
    if(!valid())return 'cancel';
    if(!pose||spec.surface&&Math.abs(pose.z-eye.z)>.58)return 'blocked';
    const destination={...lensHome,d:6,az,tilt,fov:spec.fov||65,ortho:false};
    const target=vec(pose.x,pose.y,pose.z).addScaledVector(dir(destination),destination.d);
    style({...spec.options,key,hover:'',walk:true,grounded:true,inside,isolate:false,tint:false,
           cut:165,roof:0,train:false,era:spec.era||0,recital:false,focal:false});
    fly({...destination,...target},true);
    return 'ok';
  }
  function groundHit(x,y){
    const h=hit(x,y);
    if(!h)return null;
    const eye=h.p.clone();
    eye.z+=eyeHeight;
    return {eye,key:h.key||mode.key};
  }
  function walk(on){
    cancel();sticky=null;
    // The controls differ in their rotation pivot, not in scale. In particular
    // a high aerial view must retain both its target and its clipping distance.
    if(on)cursor.ortho=false;
    style({walk:on,hover:''});
    request();
  }
  function ground(x=W/2,y=H/2){
    const h=hit(x,y);
    if(!h)return;
    const pos=h.p.clone();pos.z+=1.64;
    const c=cursor,rot={...c,...lensHome,d:6.,tilt:.026,fov:65,ortho:false};
    const aim=pos.addScaledVector(dir(rot),rot.d);
    style({walk:true,hover:'',focal:false});fly({...rot,...aim},false,410);
    return h;
  }
  // Track a selected world point through orbit, pan, changes of FOV and
  // resized windows. Only the component of the ray along -Z is lens depth.
  function updateFocus(){
    const op=ui.optics.value;
    op.set(0,0);
    if(!mode.focal||mode.clay||mode.cut<90)return op;
    const v=vec(mode.fx,mode.fy,mode.fz).applyMatrix4(cam.matrixWorldInverse);
    const d=-v.z;
    if(!Number.isFinite(d)||d<Math.max(cam.near,.024)||d>cam.far)return op;
    v.applyMatrix4(cam.projectionMatrix);
    if(Math.max(Math.abs(v.x),Math.abs(v.y))>1.26)return op;
    // Radius in screen-height units for a point at infinity. The local
    // Blender worker applies the same lens equation with a physical stop.
    op.set(d,Math.min(1,W/H)*clamp(mode.strength,1,100)*.000198);
    return op;
  }
  function aperture(x,y){
    if(mode.clay||mode.cut<90)return null;
    const h=hit(x,y,'optical');
    if(!h)return null;
    style({focal:true,fx:h.p.x,fy:h.p.y,fz:h.p.z});
    return updateFocus().x;
  }
  function frame(){
    state(cursor);
    return {meters:mode.grounded?trail.meters:0,eye:cam.position.toArray(),target:point(cursor).toArray(),up:vec().setFromMatrixColumn(cam.matrixWorld,1).toArray(),
      optics:updateFocus().toArray(),
      fov:cursor.fov,shift:[cursor.sx*H/W*.5,cursor.sy*H/W*.5],ortho:cursor.ortho?2*cam.right:0,near:cam.near,width:W,height:H,
      mode:{...mode},cursor:{...cursor,az:Math.atan2(Math.sin(cursor.az),Math.cos(cursor.az))}};
  }
  function idle(){
    return new Promise(done=>{still.push(done);request()});
  }
  return {...(__QA__?{data:db,renderer,ui,scene,glazing,lanterns,device:{light,soft,coarse},graphic:pp.stats}:{}),samples:pp.status,enable,style,request,fly,locate,shoot,cursor,mode,pick,hit,focus,move,walk,ground,zoom,drag,frame,idle,resize,cancel,
    pedestrian,groundHit,aimAt,eyeOf,trail,aperture,pinRoute:r=>db.pinRoute(r),valid:id=>db.sites.has(id),isBusy:()=>!!travel||db.running||engaged||activeUntil>performance.now()};
}
