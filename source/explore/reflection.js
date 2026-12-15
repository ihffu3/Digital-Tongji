import * as T from 'three';
import {surfaceFinder} from './glazing.js';

// One planar image per visible surface family. A close mirror takes
// priority over every other surface. At rest the main pane and the water
// can coexist, for example at the glazed end of the swimming pool.
export function reflectionPass(renderer,scene,ui,panels,lamps){
  const makeTarget=()=>new T.WebGLRenderTarget(2,2,{
    minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false
  });
  const water=makeTarget(),glass=makeTarget(),mirror=new T.PerspectiveCamera();
  const forward=new T.Vector3(),toward=new T.Vector3(),tmp=new T.Vector3();
  const axis=new T.Vector3(),clip=new T.Vector4(),clear=new T.Color();
  const walls=panels.map(a=>({center:new T.Vector3(...a.slice(0,3)),normal:new T.Vector3(...a.slice(3,6)).normalize(),
    thick:a[6],height:a[7],width:a[8]}));
  const find=surfaceFinder();
  const stats={focus:'',area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0};
  const savedWorld=new T.Matrix4(),savedLens=new T.Matrix4();
  let previous='',last=null;
  function nearbyMirror(eye){
    let wall=null,dist=Infinity;
    for(const a of walls){
      if(Math.abs(eye.z-a.center.z)>a.height+.01)continue;
      tmp.subVectors(eye,a.center);
      const r=tmp.dot(a.normal),u=tmp.x*a.normal.y-tmp.y*a.normal.x;
      if(Math.abs(r)>8.8||Math.abs(r)<a.thick||Math.abs(u)>a.width+.147)continue;
      if(forward.dot(a.normal)*Math.sign(r)>.77)continue;
      if(tmp.lengthSq()<dist){wall=a;dist=tmp.lengthSq()}
    }
    return wall;
  }
  function render(cam,db,mode,w,h,target,cap,plane,projection,quality,detail,offset){
    const scale=Math.min(.97,Math.sqrt(cap/(w*h)));
    target.setSize(Math.max(4,Math.round(w*scale)),Math.max(4,Math.round(h*scale)));
    const eye=cam.position;
    axis.set(plane.x,plane.y,plane.z);
    mirror.copy(cam);
    mirror.position.addScaledVector(axis,-2*(axis.dot(eye)+plane.w));
    cam.getWorldDirection(forward).reflect(axis);
    mirror.up.setFromMatrixColumn(cam.matrixWorld,1).reflect(axis);
    mirror.lookAt(toward.copy(forward).add(mirror.position));
    mirror.updateMatrixWorld(true);
    // Flipping the horizontal axis restores right-handed projection.
    mirror.projectionMatrix.elements[8]*=-1;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    projection.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    const prev=ui.refPlane.value,q=ui.quality.value;
    const alpha=renderer.getClearAlpha();
    renderer.getClearColor(clear);
    ui.refPlane.value=clip.copy(plane);clip.w-=offset;
    ui.reflection.value=-1;ui.quality.value=quality;
    if(mode.night&&mode.cut>81){
      lamps.clip.value.copy(clip);
      lamps.scale.value=target.height*1.22;
      lamps.lights.visible=true;
    }
    try{
      db.refresh(mirror,eye,mode,detail,false,0,clip);
      renderer.setClearColor(0,0);
      renderer.setRenderTarget(target);renderer.clear();
      renderer.render(scene,mirror);
    }finally{
      renderer.setRenderTarget(null);renderer.setClearColor(clear,alpha);
      lamps.lights.visible=false;lamps.clip.value.set(0,0,0,1);
      ui.refPlane.value=prev;ui.quality.value=q;ui.reflection.value=0;
    }
  }
  function present(mask,pane){
    ui.reflection.value=mask?1:0;
    ui.wallReflection.value=mask==='wall'?1:0;
    ui.refWater.value=mask?water.texture:null;
    ui.paneWeight.value=pane?pane.strength:0;
    ui.paneMap.value=pane?glass.texture:null;
    stats.focus=pane?pane.key:'';
    stats.area=pane?pane.score:0;
  }
  function invalidate(){
    previous='';last=null;
  }
  function update(cam,db,mode,w,h,enabled){
    present('',null);
    stats.water=stats.pool=stats.elapsed=stats.total=0;
    if(cam.isOrthographicCamera||mode.clay||mode.isolate||mode.cut<.7)return;
    const eye=cam.position;
    if(eye.z>192)return;
    cam.getWorldDirection(forward);
    const wall=nearbyMirror(eye);
    if(!wall&&(!enabled||db.running))return;
    const started=performance.now();
    const fine=mode.performance==='fine';
    const key=[w,h,enabled,db.loaded.size,ui.textures.value,ui.inside.value,
      ui.nearShading.value,mode.performance,mode.key,mode.trees,mode.people,mode.roof,mode.era,
      mode.land,mode.inside,mode.recital,mode.train,mode.cut,mode.night,mode.gold,mode.sunAz,
      mode.sunEl,mode.lowEl].join('|');
    if(key===previous&&last&&savedWorld.equals(cam.matrixWorld)&&savedLens.equals(cam.projectionMatrix)){
      present(last.mask,last.pane);
      stats.water=last.water;stats.pool=last.pool;stats.hits++;
      return;
    }
    invalidate();
    let mask='',pane=null;
    const plane=ui.refPlane.value;
    if(wall){
      const sign=Math.sign(tmp.subVectors(eye,wall.center).dot(wall.normal));
      axis.copy(wall.normal).multiplyScalar(sign);
      plane.set(axis.x,axis.y,axis.z,-axis.dot(wall.center)-wall.thick);
      mask='wall';
    }else{
      const frame=find(cam,db.meshes,fine?123:87);
      stats.elapsed=performance.now()-started;
      stats.water=frame.water;stats.pool=frame.pool;
      const pool=eye.x>96&&eye.y>553&&eye.y<666&&eye.x<174&&eye.z<38;
      if(pool&&frame.pool)mask='pool';
      else if(frame.water&&!mode.inside)mask='water';
      if(mask){
        ui.refLevel.value=mask==='pool'?.434:-.72;
        plane.set(0,0,1,-ui.refLevel.value);
      }
      if(eye.z<148&&mode.cut>1.5)pane=frame.pane;
    }
    if(mask){
      const cap=!enabled?218000:fine?1890000:wall?1400000:882000;
      render(cam,db,mode,w,h,water,cap,plane,ui.refProjection.value,wall?.576:.27,!enabled?.21:wall?.785:.468,0);
      stats.liquid++;
    }
    if(pane){
      const n=pane.axis,p=ui.panePlane.value.set(n.x,n.y,n.z,pane.w);
      render(cam,db,mode,w,h,glass,fine?1380000:583200,p,ui.paneProjection.value,fine?.46:.263,fine?.613:.392,.051);
      stats.passes++;
    }
    present(mask,pane);
    savedWorld.copy(cam.matrixWorld);savedLens.copy(cam.projectionMatrix);
    previous=key;last={mask,pane,water:stats.water,pool:stats.pool};
    stats.total=performance.now()-started;
    return Boolean(pane||mask);
  }
  return {update,invalidate,...(__QA__?{stats}:{})};
}
