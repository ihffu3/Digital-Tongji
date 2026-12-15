// Keep the camera independent of the orbit target. In this mode its
// height follows the floor, while lens changes and turns leave the feet put.
import {createWalker} from './ground.js';

export const eyeHeight=1.64;
export const pace=1.67;
const level=(p)=>({x:p.x,y:p.y,z:p.z+eyeHeight});

export function walkerCamera(db,mode) {
  let walker,foot,height,meters=0,lastTime=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const terrain=()=>walker||(walker=createWalker(db));
  const options=(extra={})=>({...mode,height:eyeHeight,...extra});

  async function land(eye,place,valid) {
    const opts=options(place);
    await db.prepareGround(eye,opts,valid);
    if(!valid())return;
    const result=terrain().locate(eye,opts);
    return result && level(result);
  }
  function reset(eye){
    foot={x:eye.x,y:eye.y,z:eye.z-eyeHeight};
    height=foot.z;lastTime=0;
  }
  function move(eye,x,y,dt) {
    if(!foot)reset(eye);
    const d=pace*Math.min(1.8,dt);
    const prior=foot;
    foot=terrain().move(prior,d*x,d*y,options());
    const step=Math.hypot(foot.x-prior.x,foot.y-prior.y);
    meters+=step;
    if(step>1e-5&&!lastTime)lastTime=performance.now();
    return level({x:foot.x,y:foot.y,z:height});
  }
  // Filter the visual lift on stairs, but never feed the filtered z back
  // to the contact solver. Stop requesting frames once the feet settle.
  function smooth(now){
    if(!mode.grounded||!foot)return 0;
    if(height===foot.z){lastTime=0;return 0}
    const dt=Math.max(0,Math.min(.2,(now-lastTime)*.001));
    const z=height;
    lastTime=now;
    height=reduced.matches?foot.z:foot.z+(height-foot.z)*Math.exp(-dt*18);
    if(Math.abs(foot.z-height)<.001){height=foot.z;lastTime=0}
    return height-z;
  }
  return {land,move,reset,smooth,clear(){foot=null;meters=0;lastTime=0},
    get meters(){return meters},get easing(){return foot&&foot.z!==height}};
}
