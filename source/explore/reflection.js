import * as T from 'three';

// One view-dependent planar pass. Water planes come from the two measured
// levels, mirror normals and dimensions are extracted from the mesh itself.
export function waterPass(renderer,scene,uniforms,panels){
  const rt=new T.WebGLRenderTarget(2,2,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false});
  const mirror=new T.PerspectiveCamera();
  const forward=new T.Vector3(),clear=new T.Color();
  const mask=uniforms.reflection;
  const axis=new T.Vector3(),tmp=new T.Vector3(),toward=new T.Vector3();
  const walls=panels.map(a=>({center:new T.Vector3(...a.slice(0,3)),normal:new T.Vector3(...a.slice(3,6)).normalize(),
    thick:a[6],height:a[7],width:a[8]}));
  const plane=uniforms.refPlane.value;
  function update(cam,db,mode,w,h,quality,enabled){
    mask.value=0.;
    if(cam.isOrthographicCamera||mode.clay||mode.isolate||mode.cut<.7)return;
    const eye=cam.position;
    const pool=eye.x>96&&eye.y>553&&eye.y<666&&eye.x<174&&eye.z<38;
    cam.getWorldDirection(forward);
    let wall=null,dist=Infinity;
    for(const a of walls){
      if(Math.abs(eye.z-a.center.z)>a.height+.01)continue;
      tmp.subVectors(eye,a.center);
      const r=tmp.dot(a.normal),u=tmp.x*a.normal.y-tmp.y*a.normal.x;
      if(Math.abs(r)>8.8||Math.abs(r)<a.thick||Math.abs(u)>a.width+.147)continue;
      if(forward.dot(a.normal)*Math.sign(r)>.77)continue;
      if(tmp.lengthSq()<dist){wall=a;dist=tmp.lengthSq()}
    }
    if(!enabled&&!wall)return;
    if(!wall&&!pool&&(mode.inside||eye.z>192))return;
    const level=pool?.434:-.72;
    if(wall){
      tmp.subVectors(eye,wall.center);
      axis.copy(wall.normal).multiplyScalar(Math.sign(tmp.dot(wall.normal)));
      plane.set(axis.x,axis.y,axis.z,-axis.dot(wall.center)-wall.thick);
    }else{
      axis.set(0,0,1);plane.set(0,0,1,-level);
    }
    uniforms.wallReflection.value=wall?1:0;
    const cap=!enabled?218000:mode.performance==='fine'?1890000:wall?1400000:882000;
    const frac=Math.min(.97,Math.sqrt(cap/(w*h)));
    rt.setSize(Math.max(4,Math.round(w*frac)),Math.max(4,Math.round(h*frac)));
    mirror.copy(cam);
    mirror.position.addScaledVector(axis,-2*(axis.dot(eye)+plane.w));
    forward.reflect(axis);
    mirror.up.setFromMatrixColumn(cam.matrixWorld,1).reflect(axis);
    mirror.lookAt(toward.copy(forward).add(mirror.position));mirror.updateMatrixWorld(true);
    mirror.projectionMatrix.elements[8]*=-1;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    uniforms.refWater.value=null;mask.value=-1;
    uniforms.refLevel.value=level;
    uniforms.refProjection.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    db.refresh(mirror,eye,mode,!enabled?.21:wall?.785:.468);
    const q=uniforms.quality.value;
    uniforms.quality.value=wall?.576:.27;
    const c=renderer.getClearColor(clear),a=renderer.getClearAlpha();
    renderer.setClearColor(0,0);renderer.setRenderTarget(rt);renderer.clear();
    renderer.render(scene,mirror);
    renderer.setRenderTarget(null);renderer.setClearColor(c,a);
    uniforms.refWater.value=rt.texture;uniforms.quality.value=q;
    mask.value=1;
  }
  return {update};
}
