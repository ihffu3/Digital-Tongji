export function navigation(canvas,api){
  const {local,limit,tip,P}=api;
  const held=new Map();
  const keys=new Set();
  const motionKeys=new Set(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','KeyC','ShiftLeft','ShiftRight']);
  let start,tag='',dragged=false,hoverJob,single,pending;
  const names=canvas.parentElement.querySelector('#spNames');
  function onSurface(type,fn,options){
    canvas.addEventListener(type,fn,options);
    names.addEventListener(type,fn,options);
  }
  function resetHover(){
    const engine=api.engine();
    clearTimeout(hoverJob);
    tip.hidden=true;
    canvas.classList.remove('sp-point');
    if(engine?.mode.hover)engine.style({hover:''});
  }
  function reset(){
    clearTimeout(single);pending=null;held.clear();keys.clear();
    resetHover();
    canvas.classList.remove('sp-drag');
  }
  // Only the time between key edges is travel. A long idle interval before
  // the press contributes nothing, and a slow frame during the press loses
  // no distance. Visibility/focus handlers end a hold when leaving the view.
  let movedAt=0;
  function eventClock(e){
    const now=performance.now();
    return e.timeStamp>0&&e.timeStamp<=now+1?e.timeStamp:now;
  }
  function step(){return advance(performance.now())}
  function advance(now){
    if(!keys.size||document.hidden)return false;
    const dt=Math.max(0,now-movedAt)*.001;
    movedAt=Math.max(now,movedAt);
    const dx=+keys.has('KeyD')-keys.has('KeyA'),dy=+keys.has('KeyW')-keys.has('KeyS'),dz=+keys.has('KeyE')-keys.has('KeyQ');
    if(!dx&&!dy&&!dz)return false;
    const slow=api.engine().mode.walk&&keys.has('KeyC');
    const m=slow ? .1 : (keys.has('ShiftLeft')||keys.has('ShiftRight')?3.57:1);
    api.engine().move(dx,dy,dz,dt*m/Math.max(1,Math.hypot(dx,dy,dz)));
    return true;
  }
  function points(){
    const [a,b]=held.values();
    return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0];
  }
  function hover(xy){
    const engine=api.engine();
    if(!engine||!api.isActive()||held.size||!api.hover()||engine.isBusy()){resetHover();return}
    const id=engine.pick(...xy);
    if(!P[id]||engine.mode.walk||engine.cursor.d<35){resetHover();return}
    tip.textContent=P[id].name;tip.hidden=false;
    tip.style.left=Math.max(6,Math.min(xy[0]+16,canvas.clientWidth-tip.offsetWidth-6))+'px';
    tip.style.top=Math.max(4,xy[1]-40)+'px';
    canvas.classList.add('sp-point');
    if(engine.mode.hover!==id)engine.style({hover:id});
  }
  onSurface('contextmenu',e=>e.preventDefault());
  onSurface('pointerdown',e=>{
    const engine=api.engine();
    if(!engine)return;
    canvas.focus({preventScroll:true});
    resetHover();api.contact();
    if(e.button===0||e.button===1||e.button===2)canvas.setPointerCapture(e.pointerId);
    if(!held.size){
      start=local(canvas,e);dragged=e.button!==0;
      tag=e.target.closest('.sp-label')?.dataset.place||'';
    }
    else{dragged=true;clearTimeout(single);pending=null}
    held.set(e.pointerId,local(canvas,e));
  });
  canvas.addEventListener('pointermove',e=>{
    const engine=api.engine();
    if(!engine)return;
    if(!held.has(e.pointerId)){
      if(e.pointerType==='touch'||held.size)return;
      const xy=local(canvas,e);
      clearTimeout(hoverJob);
      hoverJob=setTimeout(()=>hover(xy),126);
      return;
    }
    const a=points();
    held.set(e.pointerId,local(canvas,e));
    const b=points();
    if(!dragged&&Math.hypot(b[0]-start[0],b[1]-start[1])<4)return;
    clearTimeout(single);pending=null;dragged=true;canvas.classList.add('sp-drag');
    engine.drag(b[0]-a[0],b[1]-a[1],held.size>1||e.shiftKey||Boolean(e.buttons&6));
    if(a[2]>0&&b[2]>0)engine.zoom(limit(a[2]/b[2],.47,2.12),a[0],a[1]);
  });
  function lift(e){
    if(!held.delete(e.pointerId)||held.size)return;
    canvas.classList.remove('sp-drag');
    if(!dragged&&e.type==='pointerup'){
      const [x,y]=start,then=performance.now();
      if(tag){const id=tag;tag='';api.place(id);return}
      if(api.special(x,y))return;
      if(pending&&then-pending.then<=318&&Math.hypot(x-pending.x,y-pending.y)<17){
        clearTimeout(single);pending=null;
        api.focus(x,y);return;
      }
      clearTimeout(single);
      pending={x,y,then};
      single=setTimeout(()=>{
        if(!api.isActive())return;
        if(!held.size){
          const key=api.engine().pick(x,y);
          if(key)api.choose(key);
        }
        pending=null;
      },291);
    }
  }
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,lift);
  canvas.addEventListener('pointerleave',resetHover);
  onSurface('wheel',e=>{
    const engine=api.engine();
    if(!engine||e.metaKey)return;
    e.preventDefault();resetHover();clearTimeout(single);pending=null;
    const speed=e.deltaMode===1?.045:e.deltaMode===2?.319:e.ctrlKey?.0091:.00199;
    engine.zoom(Math.exp(limit(e.deltaY*speed,-.392,.392)),...local(canvas,e));
  },{passive:false});
  canvas.addEventListener('keydown',e=>{
    const engine=api.engine();
    if(!engine||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
    const moves={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};
    if(motionKeys.has(e.code)){
      if(!keys.has(e.code)){
        if(keys.size)advance(eventClock(e));else movedAt=eventClock(e);
        keys.add(e.code);engine.request();
      }
      if(e.key!=='Shift')e.preventDefault();
      return;
    }
    if(moves[e.key])engine.drag(...moves[e.key],e.shiftKey);
    else if(e.key==='Home')api.home();
    else if(['+','='].includes(e.key))engine.zoom(.776);
    else if(e.key==='-')engine.zoom(1.289);
    else if(e.key==='Enter'){
      const x=canvas.clientWidth/2,y=canvas.clientHeight/2;
      if(!api.special(x,y))api.focus(x,y);
    }else return;
    e.preventDefault();
  });
  window.addEventListener('keyup',e=>{
    if(keys.has(e.code)){advance(eventClock(e));keys.delete(e.code)}
  });
  window.addEventListener('blur',reset);
  window.addEventListener('pagehide',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
  canvas.addEventListener('blur',()=>keys.clear());
  return {step,reset,resetHover};
}
