/* Tongji site guide. Classic local scripts work without an HTTP server. */
(()=>{
'use strict';
const D=window.CAMPUS;
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const H=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const icons={
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
  link:'M9.5 14.5l5-5M10 7l2.4-2.4a5 5 0 1 1 7 7L17 14m-3 3-2.4 2.4a5 5 0 1 1-7-7L7 10',
  photo:'M4 4h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V5q0-1 1-1zM3 16l5-5 5 5 3-3 5 5M16 8.75a1.25 1.25 0 1 0 0 .1',
  view:'M3 8V5h4m10 0h4v3m0 8v3h-4M7 19H3v-3M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  move:'M4 12h16m-3-3 3 3-3 3M7 9l-3 3 3 3m5-11v16M9 7l3-3 3 3M9 17l3 3 3-3',
  bookm:'M5 3h14v18l-7-4-7 4Z',
  orbit:'M20 7c-3-3-11-2-15 2S1 17 6 18s12-1 14-5M20 3v4h-4M10 12a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
  way:'M12 3 4 20l8-4 8 4L12 3Z',switchWay:'M3 8h17l-4-4 M21 16H4l4 4',
  foot:'M14 2a1.7 1.7 0 1 1-1.7 1.7A1.7 1.7 0 0 1 14 2ZM11 7l-4.6 2L5 13m6-6 2 .6 2.1 4.3 4 .7M11 8l-1.2 6 4.8 2.7L16 22m-6-8-1 4-4 3',
  walk:'M12 19c6-1.5 10-7 10-7S18 5 12 5 2 12 2 12s4 7 10 7M9 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0',
  hide:'M5 5l14 14M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4',
  sparkle:'M9 4c1 6 2 7 7 8-5 1-6 2-7 8-1-6-2-7-7-8 5-1 6-2 7-8Zm9-2v6m-3-3h6m-3 11v5m-2.5-2.5h5',
  swap:'M4 7h16l-4-4M20 17H4l4 4',check:'m4 12 5 5L20 6',
  sliders:'M4 6h5m5 0h6M4 12h10m5 0h1M4 18h4m4 0h8M9 4v4m6 2v4M9 16v4',
  exit:'M14 4v6h6m-1-5-5 5M4 14h6v6m-5-1 5-5',
  left:'M15 5 8 12l7 7',right:'m9 5 7 7-7 7',x:'M6 6 18 18M18 6 6 18',plus:'M5 12H19M12 5V19',minus:'M5 12H19',
  down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',search:'M16.7 16.7 21 21M18.4 10.9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  book:'M12 6C9 4 7 3.8 2.5 4.3v14c4.1-.6 7.2-.1 9.5 1.6 2.3-1.7 5.4-2.2 9.5-1.6v-14C17 3.8 15 4 12 6Zm0 0v13.3',
  play:'M5.8 3.9Q5.8 2 7.6 3l13 8q1.5 1 0 2l-13 8q-1.8 1-1.8-1Z',
  layers:'m12 3 10 5.5L12 14 2 8.5ZM2.5 13l9.5 5 9.5-5M2.5 17l9.5 5 9.5-5',
  north:'M12 2 3 21l9-4 9 4ZM12 3v14',label:'M3 3h10l9 9-10 10-9-9ZM10 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  fit:'M4 9V4H9M15 4h5v5M20 15v5h-5M9 20H4v-5M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  target:'M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 1v4m0 14v4M1 12h4m14 0h4',
  download:'M12 3v12M7 10l5 5 5-5M4 16v4h16v-4',expand:'M14 4h6v6m-1-5-6 6m-3 9H4v-6m1 5 6-6',
  ext:'M14 4h6v6M11 13l9-9m-10 1H4v15h15v-6',
  pin:'M19.8 10c0 5.3-7.8 12-7.8 12S4.2 15.3 4.2 10a7.8 7.8 0 1 1 15.6 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  box:'M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10',pano:'M2 5C9 8 15 8 22 5v14c-7-3-13-3-20 0ZM9 12h6m-2-2 2 2-2 2'
};
const ic=name=>`<span class="ic ${name}" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="${icons[name]}"/></svg></span>`;
all('[data-ic]').forEach(e=>{e.setAttribute('aria-hidden','true');e.innerHTML=ic(e.dataset.ic)});
if(!D){$('#where').textContent='无法载入本地数据。请把导览资源与图集文件夹保留在本页旁边。';return}
const P=D.places,V=D.views,sites=Object.values(P),buildings=sites.filter(v=>v.reg),views=Object.values(V),numbers=views.map(v=>v.id);
const album=[{id:'all',name:'全部',views:numbers},...D.routes];
const pad=n=>String(n).padStart(3,'0');
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(k=>String(k).padStart(2,'0')).join(':');
const photoURL=(i,big=false)=>D.files?
  D.files[(i<=2||big&&!D.compact?'gallery/':'thumb/')+pad(i)+'.jpg']:
  V[i].preview||`${big&&V[i].hi?'精选':'图集'}/${pad(i)}.jpg`;
const short=p=>p.name.split(' · ')[0];
const noteId=n=>V[n]?.note||(n===501?'按竣工照片取景':n===502?'按参观合照取景':
  n>=510&&n<=513?'按两组参观照片推绘':n===514||n===515?'课程与设备位置示意':
  n===499?'2026 年 5 月院门':n===500?'同位旧字牌推绘':[185,479,480].includes(n)?'较早的 AUTO 草坪字牌':
  n===482||n===188||n===189||n===334||n===335||(n>=488&&n<=491)?'按 2023 年车展推绘':
  n>=492&&n<=496?'按历年展示厅照片推绘':
  n===323||n===324?'2025 年花园示意':n>=390&&n<=395?'2026 年 5 月种植活动推绘':n===387||n===389?'同一低枝的微距推绘':n===386||n===388?'按 2023 年花季推绘':n===27||n===383||n===384?'轮廓据照片，孔道推绘':n>=380&&n<=382?'水鸟情景推绘':n===376||n===377?'餐厅布局推绘':n===375||n===378?'招牌简化':n>=360&&n<=362?'按 2021 年照片推绘':n>=363&&n<=365?'按 2022 年照片推绘':n===366?'走廊位置推绘':n===38?'秋谷苑修缮前':n>=336&&n<=341?'秋谷苑修缮后':n>=344&&n<=347?'餐厅位置推测':n===100?'2021 年临时花坛布置':n>=223&&n<=225?'2020 年样车场景':n>=249&&n<=252?'样板间示意':n===201||n===205||n===207?'开顶展示':'');
function img(i,urgent=false,informative=false){
  const src=!urgent&&D.thumbs&&!D.files?'导览资源/thumb/'+pad(i)+'.jpg':photoURL(i);
  return `<img src="${src}" loading="${urgent?'eager':'lazy'}" decoding="async" alt="${informative?H(V[i].title)+'，三维重建':''}" draggable="false">`;
}
const clean=s=>String(s??'').toLowerCase().normalize('NFKC').replace(/[\s·•()（）_/，。—–-]/gu,'');
const plText=p=>clean([p.name,p.tag,p.alias,p.group,p.reg,p.sources].join(' '));
const intents=(D.intents||[]).map(([id,n,words])=>[id,n,words.split(' ')]);
// One ranking for the map, 3D chooser, gallery and building directory.
// Keep initials separate from words so adjacent aliases cannot form a hit.
function findPlaces(raw){
  const s=clean(raw),places=new Map(),pictures=new Map();
  if(!s)return {places,pictures};
  for(const [id,n,words] of intents){
    if(!words.includes(s))continue;
    if(!places.has(id))places.set(id,60-places.size);
    pictures.set(n,90-pictures.size);
  }
  if(!places.size&&/^[a-z0-9]{2,}$/.test(s)&&/[a-z]/.test(s)){
    for(const p of sites){
      if(places.has(p.id))continue;
      const words=p.py||[];
      if(words.includes(s))places.set(p.id,39);
      else if(words.some(k=>k.startsWith(s)))places.set(p.id,12);
      else if(s.length>=3&&words.some(k=>k.includes(s)))places.set(p.id,3);
    }
  }
  return {places,pictures};
}
const foundName=p=>p.tag&&!p.name.includes(p.tag)?p.tag+' · '+p.name:p.name;
const imText=v=>clean(v.title+' '+pad(v.id)+' '+plText(P[v.site])+' '+noteId(v.id));
const query=(name,txt)=>!txt||clean(name).includes(clean(txt));
const listSite=s=>[...new Set([...s.views,...s.near])];
const chooseWhere=(key,centre=false)=>{
  if(!P[key])return;
  if(centre)map.wantFocus=true;
  const link='#map/'+key;
  if(location.hash===link)route();else location.hash=link;
};
const announce=t=>{$('#live').textContent=t};
const state={site:'0',page:'',route:'picks',subset:[],display:0,camera:null};
const vp=$('#viewport'),sheet=$('#sheet'),paper=$('#paper'),shapes=$('#shapes'),tags=$('#mapTags'),hint=$('#hintLabel');
const map={angle:1,zoom:1,labels:true,base:1,x:.5,y:.5,width:0,height:0,w:0,h:0,ox:0,oy:0,wantFocus:false,labelNodes:[],hot:null};
const mobile=()=>matchMedia('(max-width:47rem)').matches;
const limit=(x,min,max)=>Math.min(max,Math.max(min,x));
const setPressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
const current=(el,on)=>{if(on)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')};
const mapHeight=()=>D.layers[map.angle].h;
const anchor=p=>{const xy=p.at[map.angle];return [xy[0]/10000,xy[1]/mapHeight()]};
function xyScreen(p){const [x,y]=anchor(p);return [map.ox+map.w*x,map.oy+map.h*y]}
function setLayer(angle,keep=false){
  map.angle=Number(angle);
  const layer=D.layers[map.angle];
  sheet.alt=angle===1?'嘉定校区鸟瞰模型':'嘉定校区正北总平面模型';sheet.src=photoURL(angle);
  shapes.setAttribute('viewBox',`0 0 10000 ${layer.h}`);
  shapes.innerHTML=layer.order.map(k=>`<path d="${P[k].shape[angle]}" data-id="${k}"/>`).join('');
  all('[data-angle]').forEach(b=>setPressed(b,Number(b.dataset.angle)===angle));
  $('#compass').style.transform=`rotate(${layer.angle}deg)`;
  if(!keep||map.zoom<=1.05)home(false);else [map.x,map.y]=anchor(P[state.site]);
  map.hot=null;labels();paint();
}
function labels(){
  shapes.querySelector('.chosen')?.classList.remove('chosen');
  shapes.querySelector(`[data-id="${state.site}"]`)?.classList.add('chosen');
  let pool=sites.filter(p=>p.tag&&p.id!==state.site).sort((p,q)=>p.level-q.level);
  if(state.site!=='overview')pool.unshift(P[state.site]);
  const was=tags.contains(document.activeElement);
  tags.innerHTML=pool.map(p=>{
    const chosen=state.site===p.id;
    const label=(p.tag||short(p)).replace('嘉定校区图书馆','图书馆');
    return `<div class="tag-group" hidden><span class="stem"></span><span class="pin-tip${chosen?' current':''}"></span><button type="button" class="maptag" aria-pressed="${chosen}" data-spot="${p.id}" title="${H(p.name)}" tabindex="-1">${H(label)}</button></div>`;
  }).join('');
  map.labelNodes=[...tags.children].map((e,i)=>({place:pool[i],e,stem:e.children[0],tip:e.children[1],b:e.lastElementChild,w:0,h:0}));
  map.restoreFocus=was;
}
function tagPositions(){
  const W=map.width,Ht=map.height,small=mobile(),z=map.w/1000;
  const density=Math.max(small ? .92 : 1.13,z+.095);
  let boxes=[[0,0,small?184:217,small?61:81],[W-88,0,W,92],[W-84,Ht-218,W,Ht],[0,Ht-57,Math.min(W-85,392),Ht]];
  let choices=[];
  for(const l of map.labelNodes){
    const {place:p,e}=l;
    const [x,y]=xyScreen(p);
    const current=state.site===p.id;
    const visible=map.labels&&(current||p.level<=density)&&x>0&&y>0&&x<W&&y<Ht;
    e.hidden=!visible;if(visible)choices.push({l,x,y,current});
  }
  for(const {l} of choices){l.w=l.b.offsetWidth;l.h=l.b.offsetHeight}
  let focus=null,available=[];
  for(const {l,x,y,current:chosen} of choices){
    const {w,h,e,stem,tip,b}=l,leave=chosen?30:15;
    const ok=box=>box[0]>5&&box[1]>5&&box[2]<W-5&&box[3]<Ht-4&&!boxes.some(([a,m,c,n])=>a<box[2]+6&&m<box[3]+5&&c>box[0]-6&&n>box[1]-5);
    let place=null;
    const dirs=[[0,-1],[0,1],[1,0],[-1,0],[.74,-1],[-.74,-1],[.74,1],[-.74,1]];
    for(const [i,j]of dirs){
      const mx=Math.round(x+i*(w/2+leave)),my=Math.round(y+j*(h/2+leave));
      const box=[mx-w/2,my-h/2,mx+w/2,my+h/2];
      if(ok(box)){place=box;break}
    }
    if(!place){e.hidden=true;continue}
    boxes.push(place);
    const [bx,by,ex,ey]=place;
    const dx=limit(x,bx+5,ex-5)-x,dy=limit(y,by+6,ey-6)-y;
    b.style.left=bx+'px';b.style.top=by+'px';
    tip.style.left=stem.style.left=x+'px';tip.style.top=stem.style.top=y+'px';
    stem.style.height=Math.hypot(dx,dy)+'px';stem.style.transform=`rotate(${Math.atan2(-dx,dy)}rad)`;
    b.tabIndex=-1;available.push(b);if(!focus||document.activeElement===b)focus=b;
  }
  if(focus)focus.tabIndex=0;
  if(map.restoreFocus){(focus||vp).focus({preventScroll:true});map.restoreFocus=false}
  map.available=available;
}
function home(refresh=true){map.zoom=1;map.x=.5;map.y=map.angle===1 ? .503 : .5;if(refresh)paint()}
function locate(key,zoom=2.55){
  [map.x,map.y]=anchor(P[key]);map.zoom=key==='overview'?1:zoom;
  if(key==='overview')home(false);
  paint();
}
function paint(){
  if(state.page!=='map'||!vp.clientWidth)return;
  const W=map.width=vp.clientWidth,Ht=map.height=vp.clientHeight,r=mapHeight()/10000;
  map.base=map.angle===1?Math.min(W*1.235,Ht*1.067/r):Math.min(W*.966,Ht*.966/r);
  if(mobile()&&map.angle===1)map.base=Math.min(W*1.295,Ht*1.045/r);
  map.w=map.base*map.zoom;map.h=map.w*r;
  map.x=limit(map.x,0,1);map.y=limit(map.y,0,1);
  map.ox=W/2-map.x*map.w;map.oy=Ht/2-map.y*map.h;
  paper.style.width=map.w+'px';paper.style.height=map.h+'px';
  paper.style.transform=`translate3d(${map.ox}px,${map.oy}px,0)`;
  const ppm=map.w/D.layers[map.angle].width,units=[1,2,5,10,20,25,50,100,150,200,250,500].filter(v=>v*ppm<=105);
  const step=units.at(-1)||1;
  $('#scale').innerHTML=`${step} m<span style="width:${Math.round(ppm*step)}px"></span>`;tagPositions();
}
let paintID;
function schedule(){if(paintID)return;paintID=requestAnimationFrame(()=>{paintID=0;paint()})}
function zoom(factor,x=map.width/2,y=map.height/2,dx=0,dy=0){
  const before=map.zoom,n=limit(map.zoom*factor,.75,9),ratio=n/before;
  map.x+=(x-map.width/2)*(1-1/ratio)/map.w-dx/map.w;
  map.y+=(y-map.height/2)*(1-1/ratio)/map.h-dy/map.h;
  map.zoom=n;paint();
}
function clearHover(){hint.hidden=true;map.hot?.classList.remove('hot');map.hot=null}
const local=(el,e)=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
function gestures(el,drag,tap,hover,leave=()=>{}){
  const ptr=new Map();let how=null,moved=false;
  function vector(){const [a,b]=[...ptr.values()];return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0]}
  el.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('button,a'))return;
    leave();el.setPointerCapture(e.pointerId);
    if(!ptr.size){how={start:local(el,e),node:e.target};moved=false}
    ptr.set(e.pointerId,local(el,e));if(ptr.size>1)moved=true;
  });
  el.addEventListener('pointermove',e=>{
    if(!ptr.has(e.pointerId)){if(!ptr.size&&e.pointerType!=='touch')hover?.(e);return}
    const a=vector();ptr.set(e.pointerId,local(el,e));const b=vector();
    if(!moved&&Math.hypot(b[0]-how.start[0],b[1]-how.start[1])<4)return;
    moved=true;el.classList.add('busy');drag(b[0]-a[0],b[1]-a[1],a[2]>0&&b[2]>0?b[2]/a[2]:1,a[0],a[1]);
  });
  const end=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);
    if(!ptr.size){el.classList.remove('busy');if(!moved&&e.type==='pointerup')tap?.(how.node,how.start);how=null}};
  for(const t of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,end);
  el.addEventListener('pointerleave',leave);
}
gestures(vp,(dx,dy,f,x,y)=>zoom(f,x,y,dx,dy),el=>{if(el.dataset.id)chooseWhere(el.dataset.id)},e=>{
  const el=e.target;
  if(!el.dataset.id){if(map.hot)clearHover();return}
  if(map.hot!==el){clearHover();map.hot=el;el.classList.add('hot');hint.textContent=P[el.dataset.id].name;hint.hidden=false}
  const [x,y]=local(vp,e);
  hint.style.left=limit(x+16,6,map.width-hint.offsetWidth-10)+'px';hint.style.top=limit(y-32,6,map.height-hint.offsetHeight-6)+'px';
},clearHover);
vp.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();clearHover();zoom(Math.exp(-Math.sign(e.deltaY)*.197),...local(vp,e))},{passive:false});
vp.addEventListener('dblclick',e=>{if(e.target===vp)zoom(1.62,...local(vp,e))});
vp.addEventListener('keydown',e=>{
  if(e.target.classList.contains('maptag')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();const a=map.available,i=a.indexOf(e.target),d=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;
    e.target.tabIndex=-1;const next=a[(i+d+a.length)%a.length];next.tabIndex=0;next.focus();return;
  }
  const keys={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]};
  if(keys[e.key]){e.preventDefault();const [dx,dy]=keys[e.key];zoom(1,undefined,undefined,dx,dy)}
  else if(e.key==='Home'){e.preventDefault();home()}
  else if(['+','=','-'].includes(e.key)){e.preventDefault();zoom(e.key==='-'?1/1.28:1.28)}
});
new ResizeObserver(schedule).observe(vp);
/* Locations and search */
function tiny(n,group){
  const caption=V[n].title.split(' · ').at(-1);
  return `<button class="small-photo" data-photo="${n}" data-scope="${group}" title="${H(V[n].title)}" aria-label="查看 ${pad(n)} ${H(V[n].title)}"><span class="small-frame">${img(n)}</span><span class="thumb-title">${H(caption)}</span></button>`;
}
function sectionViews(p,name,kind,skip=0){
  const list=p[kind];
  if(!list.length)return '';
  const next=list.slice(skip,skip+3);
  if(!next.length&&skip>0)return '';
  return `<div class="group-head"><h3>${name}</h3>${list.length>3?`<a class="inline-act" href="#gallery/spot/${p.id}/${kind}">全部 ${list.length} 张${ic('right')}</a>`:''}</div><div class="tiny-wall">${next.map(id=>tiny(id,kind)).join('')}</div>`;
}
function displayPlace(){
  const p=P[state.site],primary=p.views.length?p.views:p.near,i=primary[0],has=p.views.length>0,kind=has?'views':'near';
  const hero=`<button class="cover" aria-label="放大机位 ${pad(i)} ${H(V[i].title)}" data-photo="${i}" data-scope="${kind}">${img(i,true,true)}<span class="cover-id">${has?'机位':'周边机位'} &nbsp; ${pad(i)}</span><span class="cover-icon">${ic('expand')}</span></button>`;
  const title=`<div class="place-head"><div><p class="smallcap">${H(p.group)}</p><h2 id="placeName">${H(p.name)}</h2></div><button data-act="locate" class="icon locate" title="放大到此处" aria-label="放大到此处">${ic('target')}</button></div>`;
  const desc=`<p class="place-copy">${H(p.note)}</p>`;
  const metric=(label,val,unit='',approx=false)=>`<div><dt>${label}</dt><dd>${approx?'<span class="approx">约 </span>':''}<strong>${H(val)}</strong> ${unit}</dd></div>`;
  const facts=p.reg?`<dl class="facts">${metric('主体参考高',+Number(p.height).toFixed(1),'m',p.basis!=='公开资料')}${p.floor>0?metric('分层参考',p.floor,'层'):''}${metric(has?'本处机位':'周边机位',primary.length,'个')}</dl>`:'';
  const pano=D.panos.find(pan=>String(pan.site)===p.id);
  const extras=(D.web3d||pano)?`<div class="quicklinks">${D.web3d?`<a href="#space/${p.id}" class="action secondary">${ic('box')}三维沙盘</a>`:''}${pano?`<a href="#panorama/${pano.id}" class="action secondary">${ic('pano')}环视全景</a>`:''}</div>`:'';
  const base=p.basis?`高度依据为${H(p.basis)}。`:'';
  const notes=`<details class="note"><summary>建模依据与资料</summary><p>${base}${H(p.remark||(!has?'现有机位以片区环境为主，轮廓可在正北总平面中核对。':'影像及图文来自不同时间。地表细节、人物和植被按展示需要补充。'))}</p><button class="inline-act" data-act="basis">查看 ${p.refs.length} 条参考资料 ${ic('right')}</button></details>`;
  const jump=`<div class="byline">${p.reg?'模型索引 &nbsp;'+H(p.reg)+' &nbsp; · &nbsp; ':''}三维重建画面</div>`;
  const where=$('#where');
  where.innerHTML=hero+title+desc+facts+extras+sectionViews(p,'本处机位','views',1)+sectionViews(p,'周边视角','near',has?0:1)+notes+jump;
  where.scrollTop=0;
  announce(`已定位${p.name}，${primary.length} 个${has?'相关':'周边'}机位`);
}
const search=$('#location');
function hideResults(){
  search.value='';$('#suggest').hidden=true;$('#where').hidden=false;$('#resetLocation').hidden=true;
}
function sceneSearch(){
  let raw=search.value.trim(),s=clean(raw.replace(/^#/,''));
  if(!s){hideResults();return}
  $('#suggest').hidden=false;$('#where').hidden=true;$('#resetLocation').hidden=false;
  const byId=/^\d{1,3}$/.test(s)&&V[+s];
  const matches=findPlaces(s);
  const rank=p=>matches.places.get(p.id)||(clean(p.name).includes(s)?25:plText(p).includes(s)?5:0);
  let res=sites.filter(rank).sort((a,b)=>rank(b)-rank(a)||b.views.length-a.views.length);
  const pics=byId?[byId]:views.filter(v=>matches.pictures.has(v.id)||clean(v.title).includes(s))
    .sort((a,b)=>(matches.pictures.get(b.id)||0)-(matches.pictures.get(a.id)||0));
  if(byId&&raw.startsWith('#'))res=[];
  const imageOpt=v=>`<button class="hit" data-photo="${v.id}" data-scope="search"><span class="result-image">${img(v.id)}</span><span><strong>${H(v.title)}</strong><small>机位 ${pad(v.id)} · 放大查看</small></span>${ic('expand')}</button>`;
  const places=res.map(p=>{
    const list=listSite(p);
    return `<button class="hit" data-pick="${p.id}"><span class="result-image">${img(list[0])}</span><span><strong>${H(foundName(p))}</strong><small>${H(p.group)} · 地图定位</small></span>${ic('pin')}</button>`;
  });
  state.found=pics.map(v=>v.id);
  const result=byId?[...pics.map(imageOpt),...places]:[...places,...pics.map(imageOpt)];
  $('#hits').innerHTML=result.join('')||resetHelp('reset');
  $('#suggest').scrollTop=0;
  $('#found-title').textContent=`${res.length} 处地点 · ${pics.length} 个机位`;
  announce($('#found-title').textContent);
}
function resetHelp(action){
  return `<div class="empty"><p>没有找到匹配内容。可试试“图书馆”“友园”或机位编号。</p><button class="inline-act" data-act="${action}">清除搜索 ${ic('right')}</button></div>`;
}
search.addEventListener('input',sceneSearch);
search.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(!$('#suggest').hidden&&['Enter','ArrowDown'].includes(e.key)){
    e.preventDefault();$('#hits button')?.[e.key==='Enter'?'click':'focus']();
  }
  if(e.key==='Escape'){hideResults();search.focus()}
});
/* Album and building register */
const gSearch=$('#g-search'),rSearch=$('#r-search'),zone=$('#zone'),sort=$('#sort');
function galleryRoute(args){
  let active=album.find(item=>item.id===args[0])||album.find(item=>item.id==='picks');
  if(args[0]==='spot'&&P[args[1]]){
    const p=P[args[1]],kind=args[2]==='near'?'near':'views';
    active={id:'spot',name:p.name,views:p[kind]};
  }
  const key=args.join('/');
  if(key!==state.route)gSearch.value='';
  state.route=key;state.album=active;
  $('#gTitle').textContent=active.id==='spot'?active.name:'校园图集';
  $('#filters').innerHTML=album.map(t=>`<a href="#gallery/${t.id}"${active.id===t.id?' aria-current="page"':''}>${H(t.name)}</a>`).join('');
  if(active.id==='spot')$('#filters').insertAdjacentHTML('afterbegin',`<a href="#map/${args[1]}">${ic('left')}回到地点</a><a href="${H(location.hash)}" aria-current="page">${args[2]==='near'?'周边视角':'本处机位'}</a>`);
  gallerySearch();
}
function gallerySearch(){
  const s=clean(gSearch.value).replace(/^#/,'');
  const numeric=/^\d{1,3}$/.test(s);
  const match=findPlaces(s);
  const inOrder=numeric&&V[+s]?[+s]:numbers.filter(i=>match.pictures.has(i)||match.places.has(V[i].site)||imText(V[i]).includes(s));
  const active=state.album,filtered=active.views.filter(n=>inOrder.includes(n));
  const all=s&&active.id!=='all'&&!filtered.length;
  state.subset=all?inOrder:filtered;
  if(s&&match.places.size){
    const rank=n=>match.pictures.get(n)||match.places.get(V[n].site)||0;
    state.subset.sort((a,b)=>rank(b)-rank(a));
  }
  $('#gCount').textContent=`${all?'已在全部机位中查找':active.id==='spot'?'所在地点':active.name} · ${state.subset.length} 张`;
  announce($('#gCount').textContent);
  state.display=0;
  $('#photoGrid').innerHTML=state.subset.length?'':resetHelp('reset-g');
  moreGallery();
}
function moreGallery(){
  const start=state.display,list=state.subset.slice(start,start+28);
  const holder=$('#photoGrid');
  holder.insertAdjacentHTML('beforeend',list.map(i=>`<button class="frame-button" data-photo="${i}" data-scope="album"><span class="frame-image">${img(i)}${V[i].hi?'<span class="high-res">4K</span>':''}</span><span class="frame-label"><span class="frame-num">${pad(i)}</span>${H(V[i].title)}</span></button>`).join(''));
  state.display+=list.length;
  $('#more').hidden=state.display>=state.subset.length;
  $('#more').textContent=`显示更多 · 还有 ${state.subset.length-state.display} 张`;
  if(start&&list.length)holder.children[start].focus();
}
function renderList(){
  const s=clean(rSearch.value),match=findPlaces(s);
  const rows=buildings.filter(p=>(!zone.value||p.group===zone.value)&&(match.places.has(p.id)||plText(p).includes(s)));
  if(sort.value==='height')rows.sort((a,b)=>b.height-a.height);
  if(sort.value==='name')rows.sort((a,b)=>a.name.localeCompare(b.name,'zh-CN',{numeric:true}));
  $('#rCount').textContent=`${rows.length} / ${buildings.length} 项`;
  announce(`名录共有 ${rows.length} 项`);
  $('#register').innerHTML=rows.length?`<div class="reg-row heading"><span>建筑与构筑物</span><span>分区</span><span>主体参考高</span><span>分层</span><span>高度依据</span></div>`+rows.map(p=>`<a class="reg-row" data-pick="${p.id}" href="#map/${p.id}"><strong>${H(p.name)}</strong><span>${H(p.group)}</span><span class="num">${p.height} m</span><span class="reg-floor">${p.floor>0?p.floor+' 层':'—'}</span><span>${H(p.basis)}</span>${ic('right')}</a>`).join(''):resetHelp('reset-r');
}
for(const k of new Set(buildings.map(p=>p.group)))zone.add(new Option(k,k));
rSearch.addEventListener('input',renderList);
zone.addEventListener('change',renderList);sort.addEventListener('change',renderList);
gSearch.addEventListener('input',gallerySearch);

/* High-resolution image viewer */
const modal=$('#photo'),canvas=$('#canvas'),frame=$('#enlarged');
const viewer={z:1,x:0,y:0,ids:[],i:0,token:0,scope:''};
function fitPhoto(){
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=V[state.camera].ratio;
  const boundX=Math.max(0,(Math.min(w,h*ratio)*viewer.z-w)/2),boundY=Math.max(0,(Math.min(h,w/ratio)*viewer.z-h)/2);
  viewer.x=limit(viewer.x,-boundX,boundX);viewer.y=limit(viewer.y,-boundY,boundY);
  frame.style.transform=`translate3d(${viewer.x}px,${viewer.y}px,0) scale(${viewer.z})`;
  $('#percent').textContent=`${Math.round(viewer.z*100)}%`;
  $('#percent').setAttribute('aria-label',$('#percent').textContent+'，适应窗口');
  canvas.style.cursor=viewer.z===1?'zoom-in':'grab';
}
function magnify(f,x=canvas.clientWidth/2,y=canvas.clientHeight/2,dx=0,dy=0){
  let newZ=limit(viewer.z*f,1,9),r=newZ/viewer.z;
  viewer.x=viewer.x*r+(x-canvas.clientWidth/2)*(1-r)+dx;
  viewer.y=viewer.y*r+(y-canvas.clientHeight/2)*(1-r)+dy;
  viewer.z=newZ;fitPhoto();
}
function showImage(n){
  const v=V[n];if(!v)return;
  state.camera=n;viewer.i=viewer.ids.indexOf(n);
  viewer.z=1;viewer.x=viewer.y=0;
  const title=V[n].preview&&!D.files?'机位预览':noteId(n);
  $('#photoId').textContent=`Nº ${pad(n)}`;
  $('#photoTitle').textContent=v.title+(title?' · '+title:'');
  $('#dims').textContent='';
  $('#photoPos').textContent=`${viewer.i+1} / ${viewer.ids.length}`;
  const src=photoURL(n,true);
  const token=++viewer.token;
  frame.alt=`${v.title}，三维复原，第 ${pad(n)} 号机位`;
  frame.onload=()=>{if(viewer.token===token)$('#dims').textContent=`${frame.naturalWidth} × ${frame.naturalHeight} px${D.compact&&n>2?' · 预览图':''}`};
  frame.onerror=()=>{if(v.hi&&frame.getAttribute('src')!==photoURL(n)){frame.src=photoURL(n);$('#original').href=photoURL(n)}else $('#dims').textContent='此画面暂不可用'};
  frame.src=src;$('#original').href=src;
  all('.turn').forEach(b=>b.hidden=viewer.ids.length<=1);
  if(!modal.open)modal.showModal();
  fitPhoto();
}
function openImage(n,scope,spot=state.site){
  const possible=scope==='album'?state.subset:scope==='search'?state.found:P[spot]?.[scope];
  viewer.ids=possible&&possible.includes(n)?possible:numbers;
  viewer.scope=scope;showImage(n);
}
function stepPhoto(d){
  if(viewer.ids.length>1)showImage(viewer.ids[(viewer.i+d+viewer.ids.length)%viewer.ids.length]);
}
modal.addEventListener('close',()=>{++viewer.token;frame.removeAttribute('src');state.camera=null});
modal.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='0')magnify(0);
  else if(['+','='].includes(e.key))magnify(1.45);
  else if(e.key==='-')magnify(1/1.45);
  else if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
    if(viewer.z>1&&!e.shiftKey){
      const [dx,dy]={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]}[e.key];
      magnify(1,undefined,undefined,dx,dy);
    }else stepPhoto(['ArrowRight','ArrowDown'].includes(e.key)?1:-1);
  }else return;
  e.preventDefault();
});
let swipe={x:0,y:0};
canvas.addEventListener('pointerdown',e=>{swipe={x:e.clientX,y:e.clientY,z:viewer.z}});
gestures(canvas,(dx,dy,f,x,y)=>magnify(f,x,y,dx,dy),(_,p)=>magnify(viewer.z>1?0:2.17,...p));
canvas.addEventListener('pointerup',e=>{
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  if(viewer.z===1&&swipe.z===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)stepPhoto(dx<0?1:-1);
});
canvas.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();magnify(Math.exp(-Math.sign(e.deltaY)*.22),...local(canvas,e));
},{passive:false});
new ResizeObserver(()=>{if(modal.open&&state.camera)fitPhoto()}).observe(canvas);
/* Traceable references */
const method=$('#method'),srcInput=$('#src-search');
let srcSet=Object.keys(D.sources);
function mountReferences(p){
  const locations=`<h3>如何读这座校园</h3><p>全校外部模型由公开数据和照片重建。地图上的轮廓由建筑基底、主体高度和 Blender 相机投影生成。轮廓适合找楼，边缘不会逐一贴合挑檐、斜屋顶与连廊。</p>
  <h3>时间与精度</h3><p>总图结合校方地图、OpenStreetMap 和 Esri 卫星资料。参考卫星样点的拍摄日期为 2025 年 5 月 2 日，部分楼栋采用后续建成资料。卫星元数据中的 0.34 米是源影像分辨率，不能代表定位精度。建筑高度按公开资料、照片或层数分别取值。</p>
  <p>室内选取有公开依据的代表性空间。未见图纸的分隔、植被、人物和灯光含推演。第 038 号机位保留秋谷苑修缮前外观，336 至 341 号展示改造后的建筑。西北风味餐厅的具体位置与进深按照片推测。惟新馆 529 至 536 号展示 X 媒体实验室的筹建方案，室内朝向和在楼中的位置未核实。第 100 号机位展示 2021 年临时布置，第 223 至 225 号展示 2020 年磁浮样车。该模型适合观察校园形态，不可用作施工或导航依据。</p>
  <h3>文件与操作</h3><p>${D.files?'这份单文件沙盘可离线使用。'+(D.compact?'图集为预览尺寸，总图和三维模型保留原精度。':'图集内嵌原图。'):'双击项目根目录的“打开嘉定校区.cmd”，在 Blender 三维视图的“嘉定”侧栏按编号选镜。'}在三维沙盘中打开“选择视角”，可以从 001 至 ${pad(views.length)} 号机位自由观察。<a href="${D.files?.index||'楼宇索引.csv'}" download="楼宇索引.csv">下载楼宇索引</a>。</p>
  <p>沙盘支持拖动旋转、右键平移、滚轮缩放、双击拉近和按 Home 键复位。需要突出近景时，按 B 再点选主体。再按 B 恢复清晰。按 F 切换自由视角，用 W、A、S、D 移动，Q、E 降低或抬高视点。${D.files?'在单文件版中按 G 步行或返回，按 R 选择起点。任意角度的 Blender 渲染需使用完整项目。':'双击项目根目录的“打开三维校园.cmd”可用本机 Blender 计算当前视角的精细光影。'}图集均为三维重建效果图。</p><p>地图上可拖动、用滚轮缩放，或聚焦总图后用方向键移动、加减键缩放、Home 复位。按 / 搜索。大图可点击放大，左右键切换，Esc 退出。所有渲染画面都来自三维模型。</p>
  <h3>资料署名</h3><p>地图与部分几何数据 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>，遵循 ODbL 1.0。另参考同济大学、Esri / Vantor、Overture Maps、East Asian Buildings 及建筑摄影与研究资料。部分材质与环境光来自 Poly Haven。点击下列资料可联网查看原始页面。</p>${D.files?'<p><a href="'+D.files.credits+'" download="数字同济-资料与许可.txt">导出数据与软件署名</a> · <a href="https://github.com/ihffu3/Digital-Tongji" target="_blank" rel="noopener">获取项目和数据</a></p>':''}`;
  $('#approach').innerHTML=p?`<h3>${H(p.name)}</h3><p>${H(p.remark||p.note)}</p><button class="inline-act" data-act="about">查看所有建模资料 ${ic('right')}</button>`:locations;
  srcSet=p?p.refs:Object.keys(D.sources);
  srcInput.value='';renderRefs();
  if(!method.open)method.showModal();
  $('.method-body').scrollTop=0;
}
function renderRefs(){
  const refs=srcSet.map(k=>[k,D.sources[k]]).filter(([k,s])=>query(k+' '+s.name+' '+s.note,srcInput.value));
  $('#sourceTitle').textContent=`资料索引 · ${refs.length} 条`;
  $('#refs').innerHTML=refs.length?refs.map(([k,s])=>`<article class="src"><b>${H(k)}</b><a href="${H(s.url)}" target="_blank" rel="noopener noreferrer">${H(s.name)}${ic('ext')}</a><p>${H(s.note)}</p></article>`).join(''):'<p>没有找到资料。可输入编号或缩短关键词。</p>';
}
srcInput.addEventListener('input',renderRefs);
method.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!e.isComposing){e.preventDefault();method.close()}
});
method.addEventListener('click',e=>{
  if(e.target!==method)return;
  const r=method.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)method.close();
});

/* External modules receive a minimal, shared navigation and media interface. */
const plugin={D,H,ic,photoURL,chooseWhere,openImage,announce,gestures,limit,local,mobile,short,findPlaces,foundName};
$('#panoLink').hidden=!D.panos.length;
$('#spaceLink').hidden=!D.web3d;$('#spBrowse').hidden=!D.web3d;
const extra=new Map();
async function modulePage(name,key){
  if(!extra.has(name)){
    const job=new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      if(D.files)s.src=D.files[name+'.js'];
      else s.src=`导览资源/${name}.js`;
      s.onerror=()=>reject(Error('本地组件不可用'));
      s.onload=()=>resolve(window['JIADING_'+name](plugin));
      document.head.append(s);
    });
    extra.set(name,job);
  }
  try{const handler=await extra.get(name);if(state.page===name)await handler.enter(key)}
  catch(err){$('#'+name+'Page').textContent='无法加载此视图。请使用校园地图或图集。';console.error(err)}
}
function route(){
  if(location.hash==='#content')return;
  const args=location.hash.slice(1).split('/');
  let page=args.shift();
  let prior=state.page;
  if(!page||page==='film')page=D.web3d?'space':'map';
  if(!['map','gallery','list',...(D.panos.length?['panorama']:[]),...(D.web3d?['space']:[])].includes(page))page='map';
  if(modal.open)modal.close();
  if(method.open)method.close();

  if(extra.has(prior)&&prior!==page)extra.get(prior).then(a=>a.leave?.()).catch(()=>{});
  state.page=page;
  all('[data-page]').forEach(a=>current(a,a.dataset.page===page));
  all('.page').forEach(p=>p.hidden=p.id!==page+'Page');
  if(page!==prior||page!=='map')scrollTo(0,0);
  if(page==='map'){
    const key=P[args[0]]?args[0]:'0';
    const changed=state.site!==key;
    state.site=key;
    hideResults();clearHover();displayPlace();
    if(!map.labelNodes.length)setLayer(1);
    else labels();
    if(map.wantFocus||(page!==prior&&prior&&args[0]))locate(key,2.57);
    else if(!args[0])home();
    else if(changed){
      const [x,y]=xyScreen(P[key]);
      if(x<8||x>map.width-8||y<12||y>map.height-8)locate(key,Math.max(1.3,map.zoom));else paint();
    }else paint();
    if(map.wantFocus&&mobile())scrollTo(0,0);
    map.wantFocus=false;
  }else if(page==='list')renderList();
  else if(page==='gallery')galleryRoute(args);

  else modulePage(page,page==='space'&&args.length>1?'':args[0]);
  const active=$('[data-page][aria-current]');
  document.title=(page==='map'?P[state.site].name:active?.textContent.trim()||'三维导览')+' · 同济大学嘉定校区';
  if(prior&&prior!==page)$('#content').focus({preventScroll:true});
}
$('#skip').addEventListener('click',e=>{e.preventDefault();$('#content').focus()});
const actions={
  zoom:()=>zoom(1.35),out:()=>zoom(1/1.35),home:()=>home(),locate:()=>{locate(state.site);if(mobile())scrollTo(0,0)},
  tags:()=>{map.labels=!map.labels;setPressed($('#tagToggle'),map.labels);paint()},
  reset:()=>{hideResults();search.focus()},load:moreGallery,
  'reset-g':()=>{gSearch.value='';gallerySearch();gSearch.focus()},
  'reset-r':()=>{rSearch.value='';zone.value='';renderList();rSearch.focus()},
  about:()=>mountReferences(null),basis:()=>mountReferences(P[state.site]),dismiss:()=>method.close(),
  close:()=>modal.close(),next:()=>stepPhoto(1),prev:()=>stepPhoto(-1),
  pfit:()=>magnify(0),pin:()=>magnify(1.42),pout:()=>magnify(1/1.42),
  into:()=>{const hash='#space/v'+state.camera;modal.close();if(hash===location.hash)route();else location.hash=hash},
  mark:()=>{const key=V[state.camera].site;modal.close();chooseWhere(key,true)}
};
$('#resetLocation').addEventListener('click',actions.reset);
document.addEventListener('click',e=>{
  const target=e.target.closest('a,button');
  if(!target||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const d=target.dataset;
  if(d.photo){openImage(+d.photo,d.scope);return}
  if(d.spot){chooseWhere(d.spot);return}
  if(d.pick){e.preventDefault();chooseWhere(d.pick,true);return}
  if(d.angle){clearHover();setLayer(+d.angle,true);return}

  if(d.act&&actions[d.act]){actions[d.act]();return}
  if(target.hash==='#map'&&location.hash==='#map')home();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#suggest').hidden&&!modal.open&&!method.open){hideResults();search.focus();return}
  if(e.key!=='/'||e.isComposing||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||modal.open)return;
  const dest=method.open?srcInput:({map:search,gallery:gSearch,list:rSearch})[state.page];
  if(dest){e.preventDefault();dest.focus();dest.select()}
});
function reloadSize(){
  const actual=$('#mast').offsetHeight;
  if(actual>0){
    document.documentElement.style.setProperty('--computed-header',actual+'px');
  }
  schedule();
}
new ResizeObserver(reloadSize).observe($('#mast'));
window.addEventListener('hashchange',route);
route();
})();
