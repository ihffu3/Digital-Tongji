const normal=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,'').replace(/圖/g,'图');
const pad=n=>String(n).padStart(3,'0');
export const preview=n=>globalThis.CAMPUS?.files?.['thumb/'+pad(n)+'.jpg']||'导览资源/thumb/'+pad(n)+'.jpg';
const periods=[
  ['宁远馆','同一机位下的两代院名字牌',[[500,'AUTO 旧牌'],[499,'CAEE 新牌']]],
  ['友园','9–10 号楼间的两组同位对照',[[323,'2025 花园'],[394,'2026 小园'],[324,'2025 俯瞰'],[391,'2026 俯瞰']]],
  ['秋谷苑','从修缮前的南立面走到今天的拱廊',[[38,'修缮前'],[336,'修缮后'],[337,'回望'],[338,'新楼梯'],[339,'台阶'],[340,'拱券'],[341,'新旧食堂']]],
  ['磁浮试验线','2020 年样车试跑的历史示意',[[223,'试跑记忆'],[224,'试验线'],[225,'样车端部']]]
];
export function viewsDialog(panel,D,H,ic,onView,onPlace,{findPlaces,foundName}){
  const P=D.places,V=D.views;
  const inside=new Set(D.routes.find(c=>c.id==='inside').views);
  const blue=new Set(D.routes.find(c=>c.id==='blue').views);
  const recommendations=[26,523,144,519,414,529,520,517,433,527,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243];
  const picks=[...new Set([...recommendations,...D.routes[0].views])].filter(n=>V[n]);
  const routes=['inside','people','water','study','life','arts','play','blue','air','entrance','institutes'].map(k=>D.routes.find(r=>r.id===k)).filter(Boolean);
  const frames=Object.values(V);
  const frameList=frames.map(v=>v.id);
  const timeline={name:'时光对比',id:'history',views:periods.flatMap(row=>row[2].map(([n])=>n)).filter(n=>V[n])};
  const all=[{name:'推荐',id:'top',views:picks},timeline,...routes,{name:'全部',id:'all',views:frameList}];
  const places=Object.values(P);
  const data=places.map(p=>({p,t:normal([p.name,p.tag,p.alias,p.reg].join(' ')),n:normal(p.name)}));
  const table=frames.map(v=>({v,t:normal(v.title),n:normal(P[v.site]?.name),k:normal(P[v.site]?.alias)}));
  const el=document.createElement('dialog');
  el.id='spViews';el.setAttribute('aria-labelledby','spViewTitle');
  el.innerHTML=`
    <div class="sp-view-head">
      <div><p class="sp-eyebrow">三维沙盘</p><h2 id="spViewTitle">选择视角</h2></div>
      <label class="sp-find">${ic('search')}<input type="search" placeholder="地点、拼音、用途或编号" aria-label="搜索地点、场景或机位编号" autocomplete="off" spellcheck="false" maxlength="54"></label>
      <button type="button" class="icon" data-popup="cancel" title="关闭" aria-label="关闭视角列表">${ic('x')}</button>
    </div>
    <div id="spCategories" role="group" aria-label="视角分类"></div>
    <div class="sp-sums"><span id="spTotal" role="status"></span><span>选中后可自由转动、缩放</span></div>
    <div id="spScroll" tabindex="0" role="region" aria-label="可进入的场景">
      <div id="spSpots"></div><div id="spThumbs"></div>
      <div id="spMoreWrap"><button type="button" class="action secondary" data-popup="more">更多视角 ${ic('down')}</button></div>
    </div>`;
  panel.append(el);
  const q=sel=>el.querySelector(sel);
  const filter=q('input'),tabs=q('#spCategories'),spots=q('#spSpots'),grid=q('#spThumbs');
  const more=q('#spMoreWrap'),scroll=q('#spScroll');
  let list=[],active,subset=[],next=0,current=0;
  function thumbnail(n,badge){
      const v=V[n];
      const label=badge||(n>=529&&n<=536?'筹建方案':n===38?'修缮前':n===100?'临时展陈':blue.has(n)?'暮色':inside.has(n)?'室内':v.sun?.[1]?'斜阳':v.ortho?'鸟瞰':'');
      return `<button type="button" class="sp-thumb" data-view="${n}"${n===current?' aria-current="true"':''}>
       <span class="sp-frame"><img src="${preview(n)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${pad(n)}</span>${label?'<span class="sp-vtype">'+label+'</span>':''}</span>
       <span class="sp-vtitle">${H(v.title)}</span>
      </button>`;
  }
  function renderHistory(){
    grid.innerHTML=periods.map(([name,note,rows])=>`<section class="sp-period">
      <div><h3>${H(name)}</h3><p>${H(note)}</p></div>
      ${rows.filter(([n])=>V[n]).map(([n,label])=>thumbnail(n,label)).join('')}</section>`).join('');
    more.hidden=true;
  }
  function renderMore(){
    const cut=list.slice(next,next+24);
    const html=cut.map(n=>thumbnail(n)).join('');
    grid.insertAdjacentHTML('beforeend',html);
    next+=cut.length;more.hidden=next>=list.length;
  }
  function show(){
    const original=filter.value.trim(),s=normal(original)||original,number=/^\d+$/.test(s);
    let hits=[];
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(!s&&b.dataset.id===active.id));
    if(s){
      const match=findPlaces(original);
      const score=({v,t,n,k})=>number&&+s===v.id?100:match.pictures.get(v.id)||
        Math.max(match.places.get(v.site)||0,t.includes(s)?25:n.includes(s)?14:k.includes(s)?4:number&&pad(v.id).includes(s)?2:0);
      const rank=a=>match.places.get(a.p.id)||(a.n.includes(s)?25:a.t.includes(s)?5:0);
      hits=data.filter(rank).sort((a,b)=>rank(b)-rank(a)).slice(0,10).map(e=>e.p);
      list=table.map(a=>[score(a),a.v.id]).filter(([rank])=>rank).sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
    }else list=active.views;
    const title=`${s?'搜索结果':active.name} · ${list.length} 个视角`;
    q('#spTotal').textContent=title;
    spots.innerHTML=hits.map(p=>`<button type="button" data-go="${p.id}">${ic('pin')}${H(foundName(p))}</button>`).join('');
    spots.hidden=!hits.length;
    if(!list.length&&!hits.length){
      spots.hidden=false;
      spots.innerHTML=`<p>没有找到相应场景。可输入“泳馆”“蝴蝶桥”或机位编号 144。</p><button data-popup="clear">清空搜索</button>`;
    }
    grid.replaceChildren();next=0;
    const time=!s&&active===timeline;
    grid.classList.toggle('sp-history',time);
    if(time)renderHistory();else renderMore();
    scroll.scrollTop=0;
  }
  function open(id='',site='',now=0){
    current=now;
    subset=all.slice();
    if(site&&P[site]){
      const p=P[site],ns=p.views.length?p.views:p.near;
      if(ns.length)subset.unshift({name:(p.tag||p.name)+(p.views.length?'':'周边'),id:'site',views:ns});
    }
    active=subset.find(r=>r.id===id)||subset[0];
    tabs.innerHTML=subset.map(r=>`<button type="button" data-id="${H(r.id)}">${H(r.name)}</button>`).join('');
    filter.value='';show();
    if(!el.open)el.showModal();
    tabs.scrollLeft=0;
    if(!matchMedia('(pointer:coarse)').matches||id==='search')filter.focus();
    else q('[data-popup=cancel]').focus();
  }
  function close(){if(el.open)el.close()}
  const select=n=>{close();onView(n)};
  el.addEventListener('click',e=>{
    if(e.target===el){
      const rect=el.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close();
      return;
    }
    const btn=e.target.closest('button');
    if(!btn)return;
    const d=btn.dataset;
    if(d.popup==='cancel'){close();return}
    if(d.popup==='more'){const first=next;renderMore();grid.children[first]?.focus({preventScroll:true});grid.children[first]?.scrollIntoView({block:'nearest'});return}
    if(d.view){select(+d.view);return}
    if(d.go){close();onPlace(d.go);return}
    if(d.id)active=subset.find(r=>r.id===d.id);
    filter.value='';show();if(!d.id)filter.focus();
  });
  filter.addEventListener('input',show);
  filter.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}
    if(e.key==='Enter'){
      if(list.length)select(list[0]);
      else spots.querySelector('button')?.click();
    }
    if(e.key==='ArrowDown'){e.preventDefault();(spots.querySelector('button')||grid.querySelector('button'))?.focus()}
  });
  return {open,close,inside,blue,el};
}
