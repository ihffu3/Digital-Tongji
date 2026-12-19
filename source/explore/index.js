import * as T from 'three';
import {Packets} from './loader.js';
import {makeStage} from './stage.js';
import {navigation} from './navigation.js';
import {viewsDialog,preview} from './views.js';
import {stroll} from './stroll.js';
import {setup} from './panel.js';
import {detailViewer} from './detail.js';
import {encodeView,decodeView} from './share.js';

const radians=v=>v*Math.PI/180;
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const storageKey='Jiading.inspection.angle.2';
const dim=(el,off)=>el.hidden=!!off;
const toggle=(el,on)=>el.setAttribute('aria-pressed',String(!!on));
const pad=n=>String(n).padStart(3,'0');
const number=v=>v.toFixed(1).replace(/\.0$/,'');
const nearUnit=d=>d<.01?number(d*1000)+' 毫米':d<1?number(d*100)+' 厘米':d.toFixed(2)+' 米';

window.JIADING_space=api=>{
  const {D,H,ic,photoURL,chooseWhere,openImage,announce,limit,local,mobile,short}=api;
  const panel=document.querySelector('#spacePage');
  const P=D.places,V=D.views;
  const entries=Object.values(P);
  const $=s=>panel.querySelector(s),cmd=k=>$('[data-cmd="'+k+'"]');
  const btn=setup(panel,api);
  const lensIcon=cmd('dof').querySelector('.ic');
  const canvas=$('#spScene'),select=$('#spPlace'),card=$('#spInfo'),status=$('#spStatus'),names=$('#spNames'),tip=$('#spHint');
  const help=$('#spHelp'),settings=$('#spSettings'),note=$('#spNote'),progress=$('#spProgress');
  const plane=$('#spPlane'),roof=$('#spRoof'),meter=$('#spTape'),north=$('#spNorth .ic');
  const chooseViews=viewsDialog(panel,D,H,ic,goView,goPlace,api);
  let engine,initializing,visit=0,chosen='',current=0,running=false,frameInited=false;
  let pointTool='',pendingPick=null,survey=[],messageTimer,waitTimer,stamp='',memory=null;
  const busyModal=()=>!!document.querySelector('dialog[open]');
  const isActive=()=>running&&engine&&!busyModal();
  const focusCanvas=()=>canvas.focus({preventScroll:true});
  const insideSet=chooseViews.inside;
  const clickNav=n=>P[n]&&(engine.mode.walk||engine.mode.inside||engine.cursor.d<43?mark(n):goPlace(n));
  const nav=navigation(canvas,{local,limit,tip,P,isActive,engine:()=>engine,choose:clickNav,place:goPlace,home:resetHome,
    focus:focusPoint,special:toolHit,door:()=>hikes.door(),hover:()=>!pointTool&&!refine.showing()&&!panel.classList.contains('sp-clean'),
    contact(){if(!settings.hidden)drawer(false);nav.resetHover();hideMessage()}});
  const refine=detailViewer(panel,{ic,H,note,engine:()=>engine,active:()=>running,notify,info,focusCanvas,view:()=>current,onChange:sync,remember(value){if(!memory)memory=value;sync()}});
  const hikes=stroll({panel,V,P,insideSet,H,ic,engine:()=>engine,active:isActive,focusCanvas,notify,announce,setHash,mark,photoURL,openImage,
    snapshot:()=>({...engine.frame(),chosen,current,cardHidden:card.hidden}),
    prepare:resetUI,
    accept(spec){
      chosen=P[spec.key]?spec.key:'overview';current=+spec.id||0;
      hideMessage();clearCard();setHash();sync();
    },
    restore(back){
      if(!back){resetHome();return}
      resetUI();chosen=back.chosen;current=back.current;
      engine.style({...back.mode,hover:''});engine.fly(back.cursor,true);
      setHash();cardForSite();if(back.cardHidden)clearCard();
      sync();focusCanvas();announce('已返回步行前视角');
    }
  });
  function openTrails(){
    nav.reset();drawer(false);endTool();hideMessage();refine.discard();
    hikes.cancel();hikes.choose();
  }
  const nameNodes=new Map();
  names.innerHTML=entries.filter(p=>p.id!=='overview'&&p.tag).map(p=>`<button type="button" class="sp-label" data-place="${H(p.id)}" aria-label="${H(p.tag)}，定位${H(p.name)}" tabindex="-1">${H(p.tag||short(p))}</button>`).join('');
  for(const item of names.children)nameNodes.set(item.dataset.place,item);
  const labelOrder=[...nameNodes].sort(([a],[b])=>P[a].level-P[b].level);
  function hideMessage(){clearTimeout(messageTimer);$('#spToast').hidden=true}
  function notify(text,ms=2580){
    hideMessage();const box=$('#spToast');
    box.textContent=text;box.hidden=false;messageTimer=setTimeout(hideMessage,ms);
  }
  function info(title,markup){
    $('#spNoteTitle').textContent=title;
    $('#spMessage').innerHTML=markup;
    if(!note.open)note.showModal();
  }
  function packet(left,total,id,errors){
    clearTimeout(waitTimer);
    if(left>0){
      waitTimer=setTimeout(()=>{
        if(!running)return;
        progress.textContent='正在载入近景';progress.hidden=false;
      },255);
    }else{
      progress.hidden=true;
      if(errors)notify('部分细节未载入，请保留完整的“导览资源”文件夹。',4800);
    }
  }
  function drawLabels(t,camera,mode,w,h,metrics){
    if(__QA__)window.perf=metrics;
    const scale=2*Math.tan(radians(t.fov)*.5)*t.d/h;
    const angle=Math.atan2(Math.sin(t.az),Math.cos(t.az)*Math.sin(t.tilt))*180/Math.PI;
    toggle(cmd('top'),t.tilt>1.43);
    toggle(cmd('orbit'),!mode.walk);toggle(cmd('walk'),mode.walk&&!mode.grounded);
    toggle(cmd('foot'),mode.grounded);
    hikes.update(mode,metrics.eye);
    north.style.transform=`rotate(${angle}deg)`;
    const best=[.00005,.0001,.0002,.0005,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000].filter(k=>k/scale<Math.min(116,w*.23)).at(-1)||.00005;
    const scaleMark=$('#spBar');
    scaleMark.textContent=best<1?nearUnit(best):best+' 米';scaleMark.style.width=(best/scale)+'px';
    const sig=[mode.walk,mode.grounded,mode.inside,t.d<66,w<1060].join('/');
    if(stamp!==sig){
      stamp=sig;
      panel.classList.toggle('sp-onfoot',mode.grounded);
      $('.sp-touch').textContent=mode.grounded?'左手移动　右手转头':'单指转动　双指缩放　双击拉近';
      $('.sp-desk').textContent=mode.grounded?'WASD 步行　Shift 加速　G 返回':mode.walk?'WASD 移动　Q / E 升降　C 慢移':w<1060?'滚轮缩放　双击拉近':'拖动旋转　右键平移　滚轮缩放　双击拉近';
      panel.classList.toggle('sp-closeup',mode.walk||mode.inside||t.d<66);
    }
    if(pointTool)paintMeasure(camera,w,h);
    names.hidden=!mode.names||mode.inside||t.d<46||mode.walk||mode.isolate||mode.cut<90||t.tilt<.233;
    if(names.hidden)return;
    const bounds=[],touch=w<753,reserved=touch?110:70;
    if(!card.hidden)bounds.push([0,h-card.offsetHeight-(touch?110:72),card.offsetWidth+42,h]);
    if(!settings.hidden)bounds.push([w-settings.offsetWidth-42,0,w,h]);
    const maxNames=Math.max(touch?7:11,Math.min(24,Math.round(w*h/46700)));
    let named=0;
    const put=(id,item)=>{
      const p=P[id],active=mode.key===id;
      if(!active&&(named>=maxNames||!p.tag||p.level>Math.min(3.5,Math.max(touch?1.13:.73,2300/t.d*(touch?.96:1.165))))){item.hidden=true;return}
      const [x,y,z]=p.xy;
      const pt=vec(x,y,Math.max(2.4,z+2.5)).project(camera);
      if(Math.abs(pt.z)>1||Math.abs(pt.x)>1||Math.abs(pt.y)>1){item.hidden=true;return}
      const sx=.5*w*(pt.x+1),sy=.5*h*(1-pt.y)-17;
      const half=Math.max(28,item.textContent.length*(touch?6.1:7.1)+13);
      const r=[sx-half,sy-18,sx+half,sy+21];
      if(r[0]<6||r[2]>w-9||r[1]<reserved||r[3]>h-(touch?92:68)||r[2]>w-69&&r[3]>h/2-163&&r[1]<h/2+164||
         bounds.some(a=>!(a[0]>r[2]+7||a[2]+7<r[0]||a[1]>r[3]+5||a[3]+5<r[1]))){item.hidden=true;return}
      named++;bounds.push(r);item.style.left=sx+'px';item.style.top=sy+'px';
      item.classList.toggle('selected',active);item.hidden=false;
    };
    if(nameNodes.has(mode.key))put(mode.key,nameNodes.get(mode.key));
    for(const [k,node]of labelOrder)if(k!==mode.key)put(k,node);
  }
  // These pairs share exactly the same two cameras. Change the planting
  // in place, even if the viewer has dragged away from the initial angle.
  const pairedView={323:394,394:323,324:391,391:324,499:500,500:499};
  function compareViews(){
    const next=pairedView[current];
    if(!next)return;
    const signs=next===499||next===500;
    const old=next===323||next===324||next===500;
    refine.discard();endTool();current=next;
    engine.style({era:old?(signs?185:323):0,hover:''});
    setHash();cardForSite();sync();
    const button=cmd('year');
    if(button)button.focus({preventScroll:true});
    if(signs)return notify(old?'已切换到 I ♥ AUTO 旧字牌':'已切换到 2026 年 5 月的 I ♥ CAEE 字牌');
    notify(old?'已切换到 2025 年报道中的花园':'已切换到 2026 年 5 月的种植活动');
  }
  function cardForSite(){
    const p=P[chosen],v=V[current];
    select.value=p?chosen:'overview';
    card.hidden=engine.mode.grounded||(!v&&(!p||chosen==='overview'));
    panel.classList.toggle('sp-active',!card.hidden);
    panel.classList.toggle('sp-angle',!!v);
    if(card.hidden){card.replaceChildren();return}
    const photos=p?.views?.length?p.views:p?.near||[];
    const first=photos.find(n=>insideSet.has(n)),view=v?.id||photos[0];
    const historic={38:'秋谷苑修缮前',100:'2021 年临时布置',223:'试验线历史示意',224:'试验线历史示意',225:'试验线历史示意',
      501:'按竣工照片取景',502:'按参观照片取景',510:'实训大厅推绘',514:'课程场景示意',515:'设备位置示意',
      185:'旧字牌',479:'2021 年照片',480:'2017 年照片',482:'2023 年车展示意',499:'2026 年 5 月',500:'旧字牌同位推绘',
      323:'2025 花园',324:'2025 花园',390:'2026 年 5 月',391:'2026 年 5 月',392:'2026 年 5 月',393:'2026 年 5 月',394:'2026 年 5 月',395:'2026 年 5 月'};
    const detail=v?(pad(v.id)+'  ·  '+(v.note||historic[current]||(insideSet.has(current)?'室内示意':'三维视角'))):p.reg?`${H(p.group)}${p.floor?'　'+p.floor+' 层':''}`:`校园景观`;
    const cover=view?`<button class="sp-pic" data-sp-photo="${view}" aria-label="查看${H(V[view].title)}的渲染图"><img src="${preview(view)}" alt="">${ic('expand')}</button>`:'';
    const inventory=p?.views.length||0;
    const more=`<button data-cmd="angles">${inventory>1?'更多视角':'周边视角'} ${ic('right')}</button>`;
    const outside=v?`<button data-cmd="outside">${chosen==='overview'?'全校鸟瞰':'地点全貌'}</button>`:first?`<button data-go-view="${first}">进入室内</button>`:'';
    const signs=current===499||current===500;
    const main=signs?`<button data-cmd="year" title="保留当前角度，切换院名与草坪字牌">切换至 ${current===499?'AUTO':'CAEE'}</button>`:
      pairedView[current]?`<button data-cmd="year" title="保留当前角度，切换种植场景">切换至 ${current<390?'2026':'2025'}</button>`:
      chosen==='26'&&[185,479,480,484].includes(current)?`<button data-go-view="499">字牌对照</button>`:
      chosen==='farm'?`<button data-go-view="394">种植对照</button>`:outside;
    const mapBtn=`<button data-cmd="map">地图资料</button>`;
    card.innerHTML=`${cover}<div class="sp-info-body"><span>${detail}</span><h2>${H(v?.title||p.name)}</h2><div class="sp-jumps">${main}${view?more:''}${!v||!main?mapBtn:''}</div></div>${btn('deselect','x','收起地点信息')}`;
  }
  function resetUI(){
    nav.reset();drawer(false);endTool();hideMessage();
    if(panel.classList.contains('sp-clean'))hideUI(false);
    refine.discard();
  }
  function mark(key){
    chosen=key;current=0;
    engine.style({key,hover:''});cardForSite();sync();setHash();
    announce('已选中 '+P[key].name);
  }
  const routeKey=()=>engine.mode.grounded&&hikes.course.link?hikes.course.link:hikes.anchor?'w'+hikes.anchor:current?'v'+current:chosen&&chosen!=='overview'?chosen:'';
  function setHash(){
    const key=routeKey();
    const hash='#space'+(key?'/'+key:'');
    if(location.hash!==hash)history.replaceState(null,'',hash);
  }
  function goPlace(key,instant=false,focus=true){
    if(!engine)return;
    if(!Object.hasOwn(P,key))key='overview';
    resetUI();chosen=key;current=0;
    engine.locate(key==='overview'?'':key,P[key],instant);setHash();cardForSite();sync();
    if(focus)focusCanvas();
    announce(key==='overview'?'三维全校鸟瞰':('已定位 '+P[key].name));
  }
  function goView(n,focus=true){
    const v=V[n];if(!v||!engine)return;
    resetUI();current=+n;chosen=v.site;
    const indoor=insideSet.has(current),night=chooseViews.blue.has(current);
    engine.shoot(v,indoor,true);
    engine.style({night,clay:false});
    setHash();cardForSite();sync();
    if(focus)focusCanvas();
    announce(pad(n)+' '+v.title+(indoor?'。室内示意，拖动可转头':''));
  }
  function resetHome(){
    // A reset always recovers a recognisable, unobstructed overview.
    engine.style({city:false,tint:false,train:false,trees:true,sunAz:-103,sunEl:37.79,lowEl:12.3});
    goPlace('overview');
  }
  function focusPoint(x,y){
    const h=engine.focus(x,y);
    if(!h){notify('请双击建筑、地面或水面');return}
    if(!engine.mode.grounded&&P[h.key]&&chosen!==h.key)mark(h.key);
    sync();
  }
  function showViews(tab='top'){
    if(!engine)return;
    hideMessage();drawer(false);nav.reset();
    chooseViews.open(tab,chosen==='overview'?'':chosen,current);
  }
  function sync(){
    const m=engine.mode;
    panel.dataset.look=m.night?'night':m.clay?'clay':m.gold?'gold':'sun';
    $('#spLighting').hidden=m.night||m.clay;
    $('#spSun').value=Math.round((450-m.sunAz)%360)%360;
    $('#spAltitude').value=Math.round(m.gold?m.lowEl:m.sunEl);
    sunName();
    panel.querySelectorAll('[data-tone]').forEach(b=>toggle(b,b.dataset.tone===panel.dataset.look));
    toggle(cmd('names'),m.names);
    for(const input of settings.querySelectorAll('[data-opt]')){
      const k=input.dataset.opt;
      input.checked=k==='slice'?m.cut<90:m[k];
      if(k==='isolate'||k==='tint'){
        input.disabled=!engine.valid(m.key);
        input.closest('label').title=input.disabled?'请先选中一座楼宇':'';
      }
    }
    plane.disabled=m.cut>=90;
    if(!plane.disabled)plane.value=m.cut;
    $('#spCutLevel').textContent=plane.disabled?'未开启':number(m.cut)+' 米';
    roof.value=Math.round(m.roof*100);
    $('#spRoofLevel').textContent=roof.value+'%';
    $('#spArch').hidden=m.key!=='34';
    $('#spQuality').value=m.performance;
    $('#spLens').hidden=!m.focal;
    $('#spIris').value=m.strength;
    $('#spBlur').textContent=m.strength+'%';
    cmd('deep').disabled=!m.focal;
    cmd('dof').textContent=m.focal?'重新对焦':'点选对焦';
    cmd('dof').prepend(lensIcon);
    cmd('open').disabled=!loadAngle();
    refine.sync();
  }
  function drawer(open){
    settings.hidden=!open;
    cmd('settings').setAttribute('aria-expanded',String(!!open));
    panel.classList.toggle('sp-drawer',!!open);
    if(open){endTool();sync();cmd('unsets').focus({preventScroll:true})}
    engine?.request();
  }

  function setTool(k){
    if(k==='dof'&&(engine.mode.clay||engine.mode.cut<90)){
      drawer(false);notify('请先关闭剖切和白模');return;
    }
    drawer(false);pointTool=k;survey=[];meter.hidden=false;
    meter.querySelector('span').textContent=k==='step'?'选择路面或室内地板作为步行起点':k==='ground'?'点选地面，将视点放到人眼高度':k==='dof'?'点选主体，或按回车对焦中心':'选取第一个模型表面点';
    panel.classList.add('sp-picking');refine.discard();focusCanvas();engine.request();
  }
  function cancelPick(){
    if(!pendingPick)return;
    pendingPick=null;hideMessage();
  }
  function endTool(){
    cancelPick();
    pointTool='';survey=[];meter.hidden=true;
    panel.classList.remove('sp-picking');
  }
  function toolHit(x,y){
    if(!pointTool)return false;
    cancelPick();
    if(engine.isBusy()){
      // The first visible frame can be the coarse shell. A ray through an
      // unloaded person, desk or flower would otherwise hit the background.
      const pick={w:canvas.clientWidth,h:canvas.clientHeight};
      pendingPick=pick;
      notify('正在载入近景，完成后自动选点。按 Esc 取消。',9000);
      engine.idle().then(()=>{
        if(pendingPick!==pick)return;
        cancelPick();
        if(isActive()&&pick.w===canvas.clientWidth&&pick.h===canvas.clientHeight)toolHit(x,y);
      });
      return true;
    }
    if(pointTool==='dof'){
      const d=engine.aperture(x,y);
      if(!d){notify('请点选模型表面');return true}
      endTool();sync();
      notify('焦平面约 '+(d<10?nearUnit(d):number(d)+' 米')+' · B 恢复清晰',2970);
      return true;
    }
    if(pointTool==='step'){
      const hit=engine.groundHit(x,y);
      if(!hit){notify('请点选地面');return true}
      const {inside,era}=engine.mode;
      endTool();
      hikes.land({...hit,id:0,az:engine.cursor.az,tilt:0,inside,era,surface:true,radius:1.6});
      return true;
    }
    if(pointTool==='ground'){
      if(!engine.ground(x,y)){notify('请点选模型表面');return true}
      endTool();sync();
      notify('视高 1.64 米。拖动转头，WASD 移动，按住 C 慢移。');
    }else{
      const h=engine.hit(x,y);
      if(!h){notify('请点选建筑、地面或水面');return true}
      if(survey.length>=2)survey=[];
      survey.push(h.p.clone());
      const label=meter.querySelector('span');
      label.textContent=survey.length===1?'选取第二点':`模型直线距离 ≈ ${nearUnit(survey[0].distanceTo(survey[1]))}`;
      engine.request();
    }
    return true;
  }
  function paintMeasure(camera,w,h){
    const projected=survey.map(p=>p.clone().project(camera)).map(p=>Math.abs(p.z)<1?[(p.x+1)*.5*w,(1-p.y)*.5*h]:null);
    const line=meter.querySelector('line'),circles=meter.querySelectorAll('circle');
    line.style.display=projected.length===2&&projected.every(Boolean)?'':'none';
    circles.forEach((circle,i)=>{
      const p=projected[i];
      circle.style.display=p?'':'none';
      if(!p)return;
      circle.setAttribute('cx',p[0]);circle.setAttribute('cy',p[1]);
      line.setAttribute('x'+(i+1),p[0]);line.setAttribute('y'+(i+1),p[1]);
    });
  }
  function loadAngle(){
    if(refine.host)return memory;
    try{return memory||JSON.parse(localStorage.getItem(storageKey)||'null')}catch{return memory}
  }
  async function saveAngle(){
    const {cursor,mode}=engine.frame();
    memory={cursor,mode,chosen,current};
    drawer(false);focusCanvas();
    try{
      if(refine.host){
        await refine.remember(memory);
        notify('已在项目中记住视角。下次打开可点「上次保存」恢复。');
      }else{
        localStorage.setItem(storageKey,JSON.stringify(memory));
        notify('已在这个浏览器中记住当前视角。');
      }
    }catch{notify('已在本页记住视角，关闭页面后失效。')}
    sync();
  }
  async function copyView(){
    const key=encodeView({...engine.frame(),chosen,current});
    drawer(false);focusCanvas();
    if(!key){notify('当前构图无法生成链接，请重新选择视角。');return}
    const link=new URL(location.href);
    link.hash='space/'+key;
    const localLink=link.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(link.hostname);
    try{
      await navigator.clipboard.writeText(link.href);
      const msg=localLink?'已复制本机链接。跨设备请将 #space/ 开始的部分接到同版沙盘地址后。':'已复制视角链接';
      notify(msg,localLink?4800:2400);announce(msg);
    }catch{
      info('复制视角链接','<p>浏览器未允许自动复制。请复制下方已选中的链接。'+
        (localLink?'在其他设备上，请将从 #space/ 开始的部分接到同版沙盘的地址后。':'')+
        '</p><textarea class="sp-copy" readonly spellcheck="false" aria-label="视角链接"></textarea>');
      const field=note.querySelector('textarea');
      field.value=link.href;field.focus();field.select();
    }
  }
  function openAngle(data=loadAngle()){
    if(!data)return;
    const {cursor,mode}=data;
    if(!cursor||!mode||['x','y','z','d','fov','az','tilt'].some(k=>!Number.isFinite(cursor[k]))||cursor.d<.073||cursor.d>13000||Math.abs(cursor.x)>12000||Math.abs(cursor.y)>12000){
      notify('无法读取已保存的角度。');return;
    }
    const site=Object.hasOwn(P,data.chosen)?data.chosen:'overview';
    const id=V[+data.current]?+data.current:0;
    const opts={grounded:false};
    for(const k of Object.keys(engine.mode))if(typeof mode[k]===typeof engine.mode[k])opts[k]=mode[k];
    for(const [key,fallback] of [['sunEl',37.79],['lowEl',12.3]]){
      if(!Number.isFinite(opts[key])||opts[key]<3||opts[key]>87)opts[key]=V[id]?.sun?.[key==='sunEl'?2:3]??fallback;
    }
    const valid={};
    for(const k of ['x','y','z','az','tilt','d','fov'])valid[k]=cursor[k];
    for(const k of ['roll','sx','sy','clip'])valid[k]=Number.isFinite(cursor[k])?cursor[k]:0;
    valid.ortho=cursor.ortho===true;
    if(opts.grounded&&opts.walk&&!valid.ortho){
      return hikes.land({id,key:site==='overview'?'':site,inside:!!opts.inside,era:opts.era,
        eye:engine.eyeOf(valid),az:valid.az,tilt:valid.tilt,fov:valid.fov,radius:0,
        options:opts,surface:true,restore:true,cursor:valid});
    }
    resetUI();chosen=site;current=id;
    hikes.forget();
    opts.grounded=false;
    engine.style({...opts,hover:''});engine.fly(valid,true);
    setHash();cardForSite();sync();focusCanvas();
    return true;
  }
  function hideUI(on){
    drawer(false);endTool();hideMessage();
    panel.classList.toggle('sp-clean',on);
    document.body.classList.toggle('canvas-only',on);
    $('#spUnhide').hidden=!on;
    if(on)nav.resetHover();
    engine?.request();focusCanvas();
  }
  function wide(on){
    panel.classList.toggle('sp-wide',on);
    const b=cmd('full');
    b.innerHTML=ic(on?'exit':'expand');
    b.title=on?'退出全屏（H）':'全屏观察（H）';b.setAttribute('aria-label',b.title);
    toggle(b,on);engine?.resize();
  }
  document.addEventListener('fullscreenchange',()=>wide(document.fullscreenElement===panel));
  async function fullscreen(){
    const on=document.fullscreenElement===panel||panel.classList.contains('sp-wide');
    if(on){
      if(document.fullscreenElement===panel)try{await document.exitFullscreen()}catch{}
      wide(false);
    }else{
      try{await panel.requestFullscreen({navigationUI:'hide'})}
      catch{wide(true)}
    }
    focusCanvas();
  }
  function clearCard(){
    card.hidden=true;panel.classList.remove('sp-active');
    select.value=P[chosen]?chosen:'overview';
    engine.style({hover:'',tint:false});focusCanvas();
  }
  function changeWalk(on){
    nav.reset();hikes.forget();engine.walk(on);setHash();sync();focusCanvas();
    if(on)notify('拖动转头，WASD 移动，Q / E 升降。按住 C 慢移，Shift 加速。');
    else notify('已切换到环绕，可双击选择旋转中心。');
  }
  select.addEventListener('change',()=>goPlace(select.value));
  settings.addEventListener('change',e=>{
    const input=e.target,opt=input.dataset.opt;
    if(opt==='slice'){
      const h=P[chosen]?.xy?.[2]||32;
      engine.style({cut:input.checked?limit(+(h*.61).toFixed(1),1,78):165});sync();
    }else if(opt){engine.style({[opt]:input.checked});sync()}
    if(input===$('#spQuality'))engine.style({performance:input.value});
  });
  function deep(){
    endTool();engine.style({focal:false});sync();drawer(false);focusCanvas();
    notify('已恢复全景清晰');
  }
  $('#spIris').addEventListener('input',e=>{
    const strength=+e.target.value;
    engine.style({strength});$('#spBlur').textContent=strength+'%';engine.request(true);
  });
  function sunName(){
    const v=+$('#spSun').value;
    const label=['北','东北','东','东南','南','西南','西','西北'][Math.round(v/45)%8]+' '+v+'°';
    $('#spBearing').textContent=label;$('#spSun').setAttribute('aria-valuetext',label);
    const altitude=$('#spAltitude'),height=altitude.value+'°';
    $('#spElevation').textContent=height;altitude.setAttribute('aria-valuetext',height);
  }
  $('#spAltitude').addEventListener('input',e=>{
    engine.style({[engine.mode.gold?'lowEl':'sunEl']:+e.target.value});sunName();
  });
  $('#spSun').addEventListener('input',e=>{
    const raw=90-(+e.target.value);
    engine.style({sunAz:raw< -180?raw+360:raw});sunName();
  });
  plane.addEventListener('input',()=>{engine.style({cut:+plane.value});$('#spCutLevel').textContent=number(+plane.value)+' 米';engine.request(true)});
  roof.addEventListener('input',()=>{engine.style({roof:+roof.value/100});$('#spRoofLevel').textContent=roof.value+'%';engine.request(true)});
  panel.addEventListener('click',e=>{
    const el=e.target.closest('button');
    if(!el||el.closest('#spViews'))return;
    const {cmd:k,tone,place,spPhoto,goView:angle}=el.dataset;
    if(k==='cancelStarts'){hikes.dialog.close();return}
    if(el.dataset.start){hikes.dialog.close();hikes.start(+el.dataset.start);return}
    if(k==='help'){nav.reset();help.showModal();return}
    if(k==='close'){help.close();return}
    if(k==='dismiss'){note.close();return}
    if(!engine)return;
    if(place){goPlace(place);return}
    if(angle){goView(+angle);return}
    if(spPhoto){openImage(+spPhoto,P[chosen]?.views.length?'views':'near',chosen);return}
    if(tone){
      engine.style({night:tone==='night',clay:tone==='clay',gold:tone==='gold'});sync();return;
    }
    switch(k){
      case 'map':chooseWhere(chosen,true);break;
      case 'deselect':clearCard();break;
      case 'north':if(engine.mode.grounded)engine.aimAt(0);else engine.fly({az:0});break;
      case 'top':
        if(engine.mode.walk)changeWalk(false);
        engine.fly({tilt:engine.cursor.tilt>1.43?.847:1.568});break;
      case 'plus':engine.zoom(.737);break;
      case 'minus':engine.zoom(1.357);break;
      case 'reset':resetHome();break;
      case 'names':engine.style({names:!engine.mode.names});sync();break;
      case 'angles':showViews('site');break;
      case 'outside':goPlace(chosen);break;
      case 'year':compareViews();break;
      case 'foot':hikes.toggle();break;
      case 'starts':openTrails();break;
      case 'door':hikes.door();break;
      case 'step':hikes.dialog.close();setTool(k);break;
      case 'walk':changeWalk(true);break;
      case 'orbit':if(engine.mode.walk)changeWalk(false);else focusCanvas();break;
      case 'settings':drawer(settings.hidden);break;
      case 'unsets':drawer(false);cmd('settings').focus();break;
      case 'ground':case 'tape':case 'dof':setTool(k);break;
      case 'deep':deep();break;
      case 'undo':endTool();break;
      case 'save':saveAngle();break;
      case 'share':copyView();break;
      case 'open':openAngle();break;
      case 'browse':showViews('search');break;
      case 'hide':case 'show':hideUI(k==='hide');break;
      case 'full':fullscreen();break;
      case 'refine':refine.open();break;
    }
  });
  document.addEventListener('keydown',e=>{
    if(!isActive()||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;
    const k=e.key.toLowerCase();
    if(k==='escape'){
      if(!settings.hidden){drawer(false);cmd('settings').focus()}
      else if(pointTool)endTool();
      else if(panel.classList.contains('sp-clean'))hideUI(false);
      else if(refine.showing())refine.discard();
      else if(engine.mode.grounded)hikes.exit();
      else if(panel.classList.contains('sp-wide'))fullscreen();
      else if(!card.hidden)clearCard();
      else if(engine.mode.walk)changeWalk(false);
      else return;
    }else if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    else if(k==='/')showViews('search');
    else if(k==='?')help.showModal();
    else if(k==='f'&&!e.repeat)changeWalk(engine.mode.grounded||!engine.mode.walk);
    else if(k==='g'&&!e.repeat)hikes.toggle();
    else if(k==='r'&&!e.repeat)openTrails();
    else if(k==='b'&&!e.repeat){
      if(pointTool==='dof')endTool();
      else if(engine.mode.focal)deep();
      else{
        if(panel.classList.contains('sp-clean'))hideUI(false);
        setTool('dof');
      }
    }
    else if(k==='h'&&!e.repeat)fullscreen();
    else if(k==='home')resetHome();
    else if(k===' '&&!e.repeat&&!e.target.closest('a,button'))hideUI(!panel.classList.contains('sp-clean'));
    else return;
    e.preventDefault();
  });
  for(const dialog of [help,note,hikes.dialog])dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  function missing(message){
    status.hidden=false;
    status.innerHTML=`<p>${H(message)}</p><a class="action" href="#map">打开校园地图 ${ic('right')}</a>`;
    panel.classList.add('sp-fail');
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();status.hidden=false;status.textContent='正在恢复三维视图…'});
  canvas.addEventListener('webglcontextrestored',()=>{status.hidden=true});
  async function init(){
    if(!window.WebGL2RenderingContext){missing('当前浏览器没有启用 WebGL 2，可用地图和图集查看校园。');return}
    try{
      const manager=new Packets();const core=await manager.start();
      engine=makeStage(canvas,manager,core,{display(...a){
        drawLabels(...a);
        if(!frameInited){frameInited=true;status.hidden=true;panel.dataset.loaded='yes'}
      },packet,before:()=>nav.step()||hikes.course.step(),changing(){cancelPick();refine.discard()},settled:refine.idle});
      if(__QA__)window.inspect3D=engine;
      sync();refine.connect();
    }catch(e){
      console.warn('三维沙盘',e);
      missing(/webgl/i.test(e.message)?'浏览器暂时无法使用图形加速。请用地图和图集查看校园。':(window.CAMPUS?.files?'三维数据未能载入。请用新版浏览器重新打开这个文件。':'无法载入三维数据。请保留完整的导览资源文件夹，并使用新版浏览器。'));
    }
  }
  return {
    async enter(key){
      const here=++visit,prior=running;
      running=true;
      if(!initializing)initializing=init();
      await initializing;
      if(!running||here!==visit||!engine)return;
      engine.enable(true);
      if(key==='browse'){
        if(!prior&&current===0&&!chosen)goPlace('overview',true,false);
        setHash();showViews();return;
      }
      if(chooseViews.el.open)chooseViews.close();
      hikes.dialog.close();
      const way=hikes.course.from(key);
      if(key?.startsWith('c1-')){
        const data=decodeView(key,P,V);
        const restored=data&&await openAngle(data);
        if(!running||here!==visit)return;
        if(restored){
          history.replaceState(null,'','#space/'+key);
          announce('已恢复分享视角');
        }else{
          goPlace('overview',true,false);
          notify('视角链接无效或无法落脚，已返回全校鸟瞰。');
        }
      }else if(way){
        if(!prior)goPlace('overview',true,false);
        await hikes.course.start(way);
      }else if(/^w\d+$/.test(key)&&hikes.has(+key.slice(1))){
        if(!prior)goPlace('overview',true,false);
        await hikes.start(+key.slice(1));
      }else if(/^v\d+$/.test(key)&&V[key.slice(1)])goView(+key.slice(1),prior);
      else goPlace(key,true,prior);
    },
    leave(){
      running=false;nav.reset();heldOff();refine.discard();
      hikes.cancel();hikes.dialog.close();help.close();note.close();chooseViews.close();endTool();drawer(false);
      if(document.fullscreenElement===panel)document.exitFullscreen().catch(()=>{});
      wide(false);engine?.enable(false);
    }
  };
  function heldOff(){
    panel.classList.remove('sp-clean');document.body.classList.remove('canvas-only');$('#spUnhide').hidden=true;
    clearTimeout(waitTimer);progress.hidden=true;hideMessage();
  }
};
