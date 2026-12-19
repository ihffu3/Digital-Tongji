import {eyeHeight} from './walker_camera.js';
import {along,projection,heading,stopHeading} from './along.js';
import {shortest} from './route_math.js';
import {routeID,routeFrom,routeMenu,reverse} from './route_menu.js';

const meters=d=>d>=10?Math.round(d)+' 米':d.toFixed(1)+' 米';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function journey({panel,H,ic,V,mark,photoURL,openImage,engine,active,land,choose,announce,notify,focusCanvas,setHash}){
  const box=panel.querySelector('#spRoute');
  const arrow=box.querySelector('[data-travel="face"] .ic');
  const photo=box.querySelector('[data-travel="photo"]');
  const title=box.querySelector('.sp-where');
  const distance=box.querySelector('.sp-distance');
  const progress=box.querySelector('.sp-fraction');
  const toggle=box.querySelector('[data-travel="follow"]');
  const prev=box.querySelector('[data-travel="prev"]');
  const next=box.querySelector('[data-travel="next"]');
  const list=box.querySelector('[data-travel="list"]');
  let route,anchor,tracking,tick=0,leg,here,content='',rotation;
  const menu=routeMenu(panel,{H,ic,go,V,photoURL,openImage});
  function pause(){
    if(!tracking)return;
    tracking=null;tick=0;redraw();
  }
  function clear(){
    if(route)engine()?.pinRoute(null);
    tracking=route=here=null;anchor=0;
    content='';box.hidden=true;delete box.dataset.stationKey;
  }
  let landing=0;
  async function go(r,i){
    pause();
    const point=r.stops[i];
    if(!point)return;
    const [x,y,z]=r.pts[point.i],look=stopHeading(r,point);
    // The URL can change before the new floor has loaded. Keep the
    // previous controls inactive until this landing completes or fails.
    const ticket=++landing;
    box.inert=true;
    try{
      await land({id:0,route:r,station:i,key:r.inside?r.key:V[point.view]?.site||r.key,inside:r.inside,eye:{x,y,z:z+eyeHeight},
        az:look.az,tilt:look.tilt,radius:0,surface:true});
    }finally{
      if(ticket===landing)box.inert=false;
    }
  }
  function accept(spec){
    clear();
    if(!spec.route)return;
    route=spec.route;anchor=spec.station;
    engine().pinRoute(route);
    box.dataset.stationKey=routeID(route,anchor);
    box.setAttribute('aria-label','步行路线 · '+route.name);
    box.hidden=false;
    redraw();focusCanvas();
  }
  function redraw(){
    if(!route)return;
    const camera=engine();
    if(!camera?.mode.grounded){clear();return}
    update(camera.eyeOf());
  }
  function update(eye){
    if(!route)return;
    const r=route;
    const q=here=projection(r,eye,tracking?.position??here?.s??r.stops[anchor].at);
    const {s,off}=q;
    const last=q.last,atEnd=last===r.stops.length-1;
    const stop=r.stops[atEnd?last:q.next];
    const remaining=Math.max(0,stop.at-s);
    const arrived=atEnd&&!off;
    const target=r.sample(off?s:Math.min(stop.at,s+(r.inside?1.2:3.5)));
    const az=arrived?engine().cursor.az:Math.atan2(eye.x-target.x,target.y-eye.y);
    const angle=Math.round(-shortest(az-engine().cursor.az)*180/Math.PI);
    if(rotation!==angle){rotation=angle;arrow.style.transform='rotate('+angle+'deg)'}
    const onStop=Math.abs(r.stops[last].at-s)<.32;
    const before=onStop?last-1:last;
    const turn=r.turns.find(v=>v.at>s+.42&&v.at<stop.at-.05&&v.at-s<(r.inside?5:23));
    const action=turn?(Math.abs(turn.degrees)>148?'折返':turn.degrees>0?'左转':'右转'):'';
    const subtitle=off?'偏离路线 · 距路线 '+meters(q.away):arrived?'到达终点 · '+meters(r.length):
      (turn?meters(turn.at-s)+' 后'+action+' · ':'')+'距下站 '+meters(remaining);
    const label=off?'返回附近站点':arrived?'反向出发':tracking?'暂停':'走到下站';
    const count=Math.min(r.stops.length,last+1)+' / '+r.stops.length;
    const current=off?r.stops[nearestStop()]:onStop?r.stops[last]:stop;
    const name=current.name;
    const sig=[name,current.view,subtitle,label,count,before,atEnd].join('|');
    if(content!==sig){
      content=sig;title.textContent=name;distance.textContent=subtitle;
      photo.dataset.view=current.view;
      photo.title='查看相关机位 '+String(current.view).padStart(3,'0');
      toggle.textContent=label;
      toggle.setAttribute('aria-label',label+(tracking?'':'，'+(arrived?r.stops[0].name:off?name:stop.name)));
      toggle.title=label+'（P）';
      prev.disabled=before<0;next.disabled=atEnd;
      prev.title=before<0?'已在起点':'跳到上一站 · '+r.stops[before].name;
      next.title=atEnd?'已在终点':'跳到下一站 · '+stop.name;
      prev.setAttribute('aria-label',prev.title);next.setAttribute('aria-label',next.title);
      list.textContent=count;list.setAttribute('aria-label','选择路线和站点，当前第 '+count+' 站');
      box.classList.toggle('sp-walking',!!tracking);
    }
    const f=Math.round(s/r.length*1000);
    if(progress.dataset.f!==String(f)){
      progress.dataset.f=f;
      progress.style.transform='scaleX('+(f/1000)+')';
    }
  }
  function nearestStop(){
    const a=route.stops[here.last],b=route.stops[here.next];
    return b&&b.at-here.s<here.s-a.at?here.next:here.last;
  }
  function follow(){
    if(!route||!active())return;
    if(tracking){pause();focusCanvas();return}
    redraw();
    if(here.off)return go(route,nearestStop());
    if(here.next>=route.stops.length)return go(reverse(route),0);
    leg=here.next;
    tracking=along(route,engine(),here.s,route.stops[leg].at);
    tick=performance.now();
    focusCanvas();redraw();engine().request();
    announce('前往'+route.stops[leg].name+'，按 P 或转动视角可暂停。');
  }
  function step(){
    if(!tracking)return false;
    if(!active()||document.hidden||!engine().mode.grounded){pause();return false}
    const now=performance.now(),dt=Math.max(0,(now-tick)/1000);
    tick=now;
    const status=tracking.step(dt);
    if(status==='moving')return true;
    pause();
    if(status==='arrived'){
      anchor=leg;box.dataset.stationKey=routeID(route,anchor);
      if(!route.inside&&V[route.stops[leg].view]?.site)mark(V[route.stops[leg].view].site);
      else setHash();
      const msg='已到达'+route.stops[anchor].name;
      notify(msg,2250);announce(msg);
    }else notify('前方受阻。可以自行绕行，或点箭头切换站点。',3700);
    return false;
  }
  box.addEventListener('click',e=>{
    const action=e.target.closest('[data-travel]')?.dataset.travel;
    if(!route||!action)return;
    if(action==='follow'){follow();return}
    pause();redraw();
    const r=route,q=here;
    if(action==='photo'){
      const id=+photo.dataset.view;
      openImage(id,'views',V[id].site);
    }
    if(action==='list')choose('routes',r,q.last);
    if(action==='prev')go(r,Math.abs(r.stops[q.last].at-q.s)<.32?q.last-1:q.last);
    if(action==='next')go(r,q.next);
    if(action==='off'){
      clear();setHash();focusCanvas();
      announce('已收起路线，可继续步行。');
    }
    if(action==='face'){
      const aim=heading(r,q.s);
      engine().aimAt(aim.az,aim.tilt);focusCanvas();
    }
  });
  panel.addEventListener('pointerdown',e=>{
    if(!toggle.contains(e.target)&&!e.target.closest('#spMini'))pause();
  },true);
  panel.addEventListener('wheel',pause,{capture:true,passive:true});
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  document.addEventListener('keydown',e=>{
    if(!route||!active()||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
    if(e.target.closest('input,select,textarea,[contenteditable]'))return;
    if(e.code==='KeyP'){
      if(!e.repeat)follow();
      e.preventDefault();
    }else if(e.code!=='Tab'&&!((e.key==='Enter'||e.key===' ')&&e.target===toggle))pause();
  },true);
  return {menu,pause,clear,accept,update,step,
    get current(){return route},
    get link(){return route?routeID(route,anchor):''},
    from:routeFrom,
    start:({route,i})=>go(route,i)
  };
}
