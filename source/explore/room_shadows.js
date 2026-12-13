import * as T from 'three';

// Up to four nearby Blender lights have a shared depth atlas.
// It is completely independent of the sun, including when the sun is off.
// The atlas holds world-space occluders, so even orbit and focus edits can
// reuse it. Rebuild only on a changed light set or changed scene geometry.
export function roomShadows(renderer,ui,depthVertex,depthFragment,limited=false){
  const side=limited?384:576;
  const span=2*side;
  const cam=new T.PerspectiveCamera(137,1,.156,37.);
  const shader=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,
    uniforms:{cut:ui.cut},vertexShader:depthVertex,fragmentShader:depthFragment});
  const poses=Array.from({length:4},()=>new T.Matrix4());
  Object.assign(ui,{
    roomAtlas:{value:null},roomShadowN:{value:0},
    roomShadowMatrix:{value:poses},roomKernel:{value:ui.kernel.value},
    roomNearFar:{value:new T.Vector3(cam.near,cam.far,1/cam.projectionMatrix.elements[5])}
  });
  const target=new T.Vector3();
  let atlas,previous='',serial=0;
  const stats={frames:0,casters:0,tiles:0,edge:0};
  function invalidate(){serial++;previous='';ui.roomShadowN.value=0}
  function update(scene,db,eye,mode,settled){
    stats.tiles=ui.roomShadowN.value=0;
    const count=Math.min(ui.lightCount.value,limited||mode.performance!=='fine'?2:4);
    if(!settled||!count||mode.performance==='fast'||mode.clay||!mode.inside||ui.inside.value<.5)return;
    const tag=[serial,count,mode.people,mode.isolate&&mode.key,mode.cut,mode.roof,mode.era,mode.trees,mode.train];
    for(let i=0;i<count;i++){
      const p=ui.lightEye.value[i],a=ui.lightAxis.value[i];
      tag.push(p.x,p.y,p.z,a.x,a.y,a.z);
    }
    const id=tag.join('/');
    if(id===previous){
      stats.tiles=ui.roomShadowN.value=count;
      return;
    }
    if(db.running)return;
    if(!atlas){
      atlas=new T.WebGLRenderTarget(span,span,{depthBuffer:true,stencilBuffer:false,generateMipmaps:false,
        format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
      ui.roomAtlas.value=atlas.depthTexture=new T.DepthTexture(span,span,T.UnsignedIntType);
      stats.edge=side;
    }
    const before=renderer.getRenderTarget(),auto=renderer.autoClear,old=scene.overrideMaterial;
    stats.casters=0;
    try{
      scene.overrideMaterial=shader;
      renderer.autoClear=false;
      atlas.viewport.set(0,0,span,span);
      renderer.setRenderTarget(atlas);
      renderer.clear(false,true,false);
      for(let i=0;i<count;i++){
        const p=ui.lightEye.value[i],a=ui.lightAxis.value[i];
        cam.position.set(p.x,p.y,p.z);
        target.set(p.x+a.x,p.y+a.y,p.z+a.z);
        cam.up.set(0,Math.abs(a.y)>.94?0:1,Math.abs(a.y)>.94?1:0);
        cam.lookAt(target);
        cam.updateMatrixWorld(true);
        poses[i].multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
        db.refresh(cam,eye,mode,.815,true,11);
        atlas.viewport.set((i&1)*side,(i>>1)*side,side,side);
        renderer.setRenderTarget(atlas);
        renderer.render(scene,cam);
        stats.casters+=renderer.info.render.triangles;
      }
    }finally{
      renderer.autoClear=auto;
      scene.overrideMaterial=old;
      renderer.setRenderTarget(before);
    }
    stats.tiles=ui.roomShadowN.value=count;
    stats.frames++;
    previous=id;
  }
  return {update,invalidate,stats};
}
