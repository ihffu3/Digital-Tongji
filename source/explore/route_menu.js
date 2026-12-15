import {routePlot} from './route_plot.js';
import {routes} from './paths.js';
import {course} from './route_math.js';
import {preview} from './views.js';

export const itinerary=routes.flatMap(r=>[course(r),course(r,true)]);
export const routeID=(r,i)=>'r-'+r.id+'-'+(r.backward?'b':'f')+(i+1);
export function routeFrom(key){
  const match=/^r-([a-z-]+)-([bf])([1-9]\d?)$/.exec(key);
  if(!match)return null;
  const route=itinerary.find(r=>r.id===match[1]&&r.backward===(match[2]==='b'));
  const i=Number(match[3])-1;
  return route?.stops[i]?{route,i}:null;
}
export const reverse=r=>itinerary.find(t=>r.id===t.id&&r.backward!==t.backward);
const posters={avenue:521,'library-road':414,butterfly:26,library:139,spiral:129,theatre:529,youyuan:523};
const meters=d=>d>=100?Math.round(d)+' 米':d.toFixed(1)+' 米';

export function routeMenu(panel,{H,ic,go,V,photoURL,openImage}){
  const body=panel.querySelector('#spTrailBody'),slot=panel.querySelector('#spRoutes');
  const hint=panel.querySelector('#spTrailsHint'),tip=hint.textContent;
  const point=body.querySelector('[data-cmd="step"]');
  const dialog=panel.querySelector('#spTrails');
  const title=panel.querySelector('#spTrailsTitle'),initial=title.textContent;
  const stops=body.querySelector('#spStops');
  let shown;
  function list(focus){
    shown=null;
    hint.textContent='先选一条路线，再选出发点。可以自己走，也可以沿路线走到下一站。距离按模型内的水平路程计算。';
    slot.innerHTML=`<div class="sp-routes-list">${itinerary.filter(r=>!r.backward).map(r=>`
      <button type="button" data-route="${r.id}">
        <img src="${preview(posters[r.id])}" loading="lazy" decoding="async" alt="">
        <span><strong>${H(r.name)}</strong><small>${r.inside?'室内推绘':'户外'}　${r.stops.length} 站　${meters(r.length)}</small></span>
        ${ic('right')}
      </button>`).join('')}</div>`;
    if(focus)slot.querySelector('[data-route="'+focus+'"]')?.focus({preventScroll:true});
    if(focus)slot.querySelector('[data-route="'+focus+'"]')?.scrollIntoView({block:'nearest'});
    else body.scrollTop=0;
  }
  function detail(r,focus='',current){
    shown=r;
    hint.textContent='选择任一站出发。站名旁的距离从这条路线的起点算起。';
    const head=r.stops[0].name+' → '+r.stops.at(-1).name;
    slot.innerHTML=`<div class="sp-leg-head">
        <button type="button" data-legs="list">${ic('left')}全部路线</button>
        <button type="button" data-legs="reverse">${ic('switchWay')}反向</button>
      </div>
      <div class="sp-leg-title"><strong>${H(head)}</strong>
        <small>${r.id==='theatre'?'惟新馆剧场筹建方案 · ':r.inside?'室内推绘 · ':''}${r.stops.length} 站 · ${meters(r.length)}</small></div>
      <div class="sp-leg-content"><figure class="sp-course-figure"></figure>
      <ol class="sp-legs">${r.stops.map((s,i)=>`<li>
        <button type="button" data-station="${i}"${i===current?' aria-current="location"':''}>
          <b>${String(i+1).padStart(2,'0')}</b><span>${H(s.name)}</span><small>${i?meters(s.at):'起点'}</small>${ic('right')}
        </button></li>`).join('')}</ol></div>`;
    routePlot(slot,r,{V,photoURL,openImage},current);
    body.scrollTop=0;
    if(focus)slot.querySelector('[data-legs="'+focus+'"]').focus({preventScroll:true});
    if(current!=null)slot.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  }
  slot.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const {route,legs,station}=b.dataset;
    if(route)detail(itinerary.find(r=>r.id===route&&!r.backward),'list');
    else if(legs==='reverse')detail(reverse(shown),'reverse');
    else if(legs==='list')list(shown.id);
    else if(station!=null){
      const r=shown;
      dialog.close();
      go(r,+station);
    }
  });
  return {
    select(enabled,r,current){
      slot.hidden=!enabled;
      title.textContent=enabled?'步行路线':initial;
      point.hidden=stops.hidden=enabled;
      if(enabled&&r)detail(r,'',current);
      else if(enabled)list();
      else hint.textContent=tip;
    }
  };
}
