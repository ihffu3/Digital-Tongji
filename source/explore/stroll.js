import {journey} from './journey.js';
import {miniMap} from './minimap.js';
import {eyeHeight} from './walker_camera.js';

// Check the actual floor and headroom in the currently loaded meshes before moving.
// Portal positions are ground contacts in model metres. The orientation
// points inward. Only a short strip in front of the model door can trigger it.
const entrances=[
  [137,'嘉图',[-163.812,213.072,1.085],[-167.658,215.685,1.099],[-.8271,.5621]],
  [421,'德才馆',[-235.247,343.123,.199],[-238.151,344.692,.217],[-.8797,.4754]],
  [449,'开物馆',[-135.256,462.832,.810],[-138.556,462.798,.810],[-.99995,-.0104]],
  [465,'智信馆',[-145.076,332.326,.267],[-142.372,330.435,.266],[.8196,-.5730]],
  [499,'宁远馆',[-276.791,485.868,.587],[-279.616,487.573,.595],[-.8561,.5168]],
  [502,'致臻楼',[-343.210,388.883,.267],[-346.022,390.609,.273],[-.8523,.5230]],
  [330,'菜鸟驿站',[491.6836,311.159,0.1399],[491.9763,307.872,0.1599],[0.088683,-0.99606]],
  [39,'同济邮局',[285.88049,290.67263,.09912],[286.30747,286.41499,.13696],[.09979,-.99501]],
  [317,'友园青年中心',[396.9944,144.6644,0.1799],[399.7639,142.8701,0.1799],[0.83925,-0.543746]],
  [322,'友园9–10号楼',[426.7289,223.2807,0.1799],[429.9659,222.639,0.1799],[0.980913,-0.194448]],
  [344,'西北风味餐厅',[275.4837,312.2963,0.301],[275.1292,315.5772,0.564],[-0.10742,0.994214]],
  [261,'夏菽苑北门',[660.6792,-153.806,0.082],[658.8568,-156.5572,0.196],[-0.552228,-0.833693]],
  [348,'梦想嘉园',[329.7907,197.1996,0.1455],[331.5011,200.0217,0.165],[0.518309,0.855194]],
  [253,'朋园7号楼',[606.4652,-167.076,0.1621],[608.2876,-164.3248,0.2109],[0.552228,0.833693]],
  [170,'通达馆西门',[-50.7229,433.7575,0.3081],[-48.0382,431.8386,0.2981],[0.813549,-0.581496]],
  [85,'艺嘉楼南门',[245.6134,-126.6451,0.186],[247.4778,-123.9222,0.208],[0.564967,0.825113]],
  [82,'艺嘉楼北门',[322.9419,-85.4484,0.1851],[321.0775,-88.1712,0.208],[-0.564967,-0.825113]],
  [123,'复楼西门',[132.4878,121.3919,0.082],[135.1708,119.4705,0.2],[0.813018,-0.582239]],
  [135,'华楼门厅',[252.0784,90.3506,0.082],[253.9754,93.051,0.1831],[0.574824,0.818277]],
  [69,'体育中心二层',[163.0274,587.7388,6.2229],[163.1455,591.0367,6.2839],[0.035771,0.99936]],
  [273,'赛艇艇库',[-545.886,245.827,0.228],[-542.586,245.827,0.2329],[1,0]]
];

const sections=[
  ['校园漫步',[[517,'大学桥步行口'],[17,'南门校名石'],[20,'嘉园广场'],[519,'水中三重门'],[29,'林间砖廊'],[521,'中央大道树荫'],[26,'蝴蝶桥'],
    [22,'栋梁路'],[27,'蟠龙广场'],[414,'仰望星空'],[412,'通达花园'],[235,'艺嘉东廊'],[394,'同耕小园']]],
  ['楼宇入口',entrances.map(([id,name])=>[id,name])],
  ['走楼梯',[[901,'嘉图折返楼梯'],[902,'复楼螺旋楼梯'],[903,'德才馆直梯'],[904,'体育中心外阶'],[905,'实验剧场侧梯']]],
  ['室内推绘',[[138,'嘉图共享大厅'],[144,'高层阅览区'],[202,'泳馆标准池'],[347,'西北风味餐厅'],
    [426,'德才馆门厅'],[451,'开物馆中庭'],[466,'智信馆门厅'],[482,'宁远馆车展'],
    [493,'窗前的钢琴'],[556,'邮局咖啡台'],[527,'友园阶梯座'],[529,'X 媒体实验室 · 方案'],[506,'致臻楼门厅'],[510,'实训大厅'],[515,'激光切割机房']]]
];
// The following starts are new walkable landings. They are independent
// of the still catalogue, including the stairs seen from other elevations.
const stairs=new Map([
  [901,['0',[-176.9639,232.1004,1.095],[-.827081,.562083],true,'沿楼梯直行，到平台后向右折返。']],
  [902,['13',[141.252844,116.180800,.1831],[-.813980,.580893],true,'向前约四米，沿内圈持续向左转。']],
  [903,['25',[-238.626,344.136,.217],[-.879748,.47544],true,'沿直梯向前走，25 级后到达上层平台。']],
  [904,['34',[178.478,552.078,.138],[-.213,.977],false,'沿彩绘台阶直行，到上层平台后向左转。']],
  [905,['21',[-385.09152,97.44859,.198],[-.007102,.999975],true,'直上 10 级，到平台中央右转，再上 12 级到控制室。']]
]);
const featured=new Map(sections.flatMap(([,stops])=>stops));
function walkPreview(id){
  const key='walk/'+String(id).padStart(3,'0')+'.jpg';
  return globalThis.CAMPUS?.files?.[key]||'导览资源/'+key;
}
const v3=([x,y,z])=>({x,y,z});
const level=t=>Math.max(-.46,Math.min(.45,t));

export function stroll({panel,V,P,insideSet,H,ic,engine,active,snapshot,prepare,accept,restore,focusCanvas,notify,announce,setHash,mark,photoURL,openImage}){
  const dialog=panel.querySelector('#spTrails');
  const stops=panel.querySelector('#spStops');
  const pace=panel.querySelector('#spPace'),portal=panel.querySelector('#spDoor');
  let origin,sequence=0,lastDistance=-1,near=null,towardsExit=false,anchor=0;
  const filters=dialog.querySelector('#spTrailTabs');
  const course=journey({panel,H,ic,V,mark,photoURL,openImage,engine,active,land,choose,announce,notify,focusCanvas,setHash});
  const map=miniMap(panel,V[2],photoURL,entrances,engine,focusCanvas);
  function filterStops(id,r,i){
    for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.sectionId===id));
    for(const s of stops.children)s.hidden=id!=='all'&&id!==s.dataset.section;
    panel.querySelector('#spTrailBody').scrollTop=0;
    course.menu.select(id==='routes',r,i);
  }
  filters.addEventListener('click',e=>{
    const b=e.target.closest('[data-section-id]');
    if(b)filterStops(b.dataset.sectionId);
  });
  function choose(section='all',route,station){
    if(!stops.children.length){
      stops.innerHTML=sections.map(([group,views],i)=>`<section data-section="${i}"><h3>${group}</h3><div class="sp-start-grid">${views.map(([id,name])=>
        `<button type="button" data-start="${id}"><img src="${walkPreview(id)}" alt="" loading="lazy" decoding="async"><span>${H(name)}</span></button>`).join('')}</div></section>`).join('');
    }
    for(const item of stops.querySelectorAll('[data-start]')){
      if(+item.dataset.start===anchor&&engine().mode.grounded)item.setAttribute('aria-current','location');
      else item.removeAttribute('aria-current');
    }
    course.pause();
    dialog.showModal();
    filterStops(section,route,station);
  }
  function doorway(gate,inside,arrival=false){
    const [id,,outer,inner,[u,v]]=gate;
    const [x,y,z]=inside?inner:outer;
    const gap=arrival?1.32:0;
    const facing=inside||arrival?1:-1;
    const hint=inside&&id===123?'沿花坛右侧绕行，可以走到螺旋楼梯。':null;
    return {id:arrival?id:0,key:V[id].site,inside,hint,raised:z>2.65,radius:.72,
      eye:{x:x-u*gap,y:y-v*gap,z:z+eyeHeight},
      az:Math.atan2(-u*facing,v*facing),tilt:arrival?-.109:-.018};
  }
  function preset(id){
    if(stairs.has(id)){
      const [key,[x,y,z],[u,v],inside,hint]=stairs.get(id);
      return {id:0,stop:id,key,inside,eye:{x,y,z:z+eyeHeight},hint,
        az:Math.atan2(-u,v),tilt:id===902?.035:-.151,radius:0};
    }
    const gate=entrances.find(g=>g[0]===id);
    if(gate)return doorway(gate,false,true);
    const v=V[id];
    if(!v)return null;
    const [x,y,z]=v.direction||v.dir;
    const eye=id===17?{x:-160.754,y:-241.308,z:1.786}:v3(v.eye);
    return {id,key:v.site,eye,inside:insideSet.has(id),az:id===17?Math.atan2(-13.704,11.808):Math.atan2(-x,y),
      tilt:id===17?-.02:level(Math.asin(-Math.min(1,Math.max(-1,z))))};
  }
  function nearby(s){
    const {eye,mode,cursor,chosen,current}=s;
    const interior=mode.inside;
    if(interior||(!cursor.ortho&&eye[2]>-3.7&&(eye[2]<7||mode.walk&&eye[2]<116))){
      return {id:current,eye:v3(eye),key:mode.key,az:cursor.az,tilt:level(cursor.tilt),inside:interior,era:mode.era,radius:eye[2]<7?undefined:10};
    }
    if(!chosen||chosen==='overview')return preset(17);
    const pick=entrances.find(([id])=>V[id].site===chosen)?.[0]||
      [...featured.keys()].find(n=>V[n]?.site===chosen&&!insideSet.has(n));
    const ground=P[chosen]?.views?.find(n=>!insideSet.has(+n)&&V[n].eye[2]<4.2&&V[n].eye[2]>1);
    if(pick||ground)return preset(pick||+ground);
    const [x,y,h]=P[chosen].xy;
    const d=Math.min(55,Math.max(12,h*1.5));
    return {id:0,key:chosen,eye:{x:x+d*Math.sin(cursor.az),y:y-d*Math.cos(cursor.az),z:1.75},
      inside:false,az:cursor.az,tilt:-.11};
  }
  async function land(spec,linked=false){
    if(!spec||!active())return;
    course.pause();
    const before=snapshot();
    prepare();
    const token=++sequence;
    const valid=()=>sequence===token&&active();
    const timer=setTimeout(()=>{if(valid())notify('正在检查地面和通行空间…',5000)},430);
    let result;
    try{result=await engine().pedestrian(spec,valid)}
    catch(e){console.warn('步行起点',e);result='error'}
    finally{clearTimeout(timer)}
    if(result==='cancel'||!valid())return;
    if(result!=='ok'){
      notify(result==='blocked'?'这里没有合适的落脚点。按 R 换起点，或在图层中选择「选点步行」。':'步行数据未加载，请检查导览资源。',4800);
      focusCanvas();
      return;
    }
    if(!before.mode.grounded)origin=before;
    if(spec.restore){
      // Restore lighting and the saved lens only after the floor was loaded.
      const {cursor,options}=spec;
      const z=engine().eyeOf().z;
      const dz=z-spec.eye.z;
      engine().style({...options,hover:'',key:spec.key,walk:true,grounded:true});
      engine().fly({...cursor,z:cursor.z+dz},true);
    }
    anchor=linked?spec.stop||spec.id:0;
    course.accept(spec);
    accept(spec);
    if(spec.hint)notify(spec.hint,4100);
    announce('开始步行，'+(spec.route?.stops[spec.station]?.name||featured.get(spec.stop||spec.id)||P[spec.key]?.name||'当前位置')+'。按 G 返回，按 R 换起点。');
    return true;
  }
  function exit(){
    ++sequence;
    const back=origin;
    origin=null;anchor=0;
    course.clear();restore(back);
  }
  function update(mode,eye){
    if(!mode.grounded){if(course.link)course.clear();return}
    course.update(eye);
    map(eye,course.current,mode.inside);
    const meters=Math.floor(engine().trail.meters);
    if(lastDistance!==meters){
      lastDistance=meters;
      pace.textContent=meters<1000?meters+' 米':(meters/1000).toFixed(2)+' 公里';
    }
    let next=null;
    for(const gate of entrances){
      const [,,outer,inner,[u,v]]=gate;
      const [x,y,z]=mode.inside?inner:outer;
      const dx=eye.x-x,dy=eye.y-y;
      const reach=gate[0]===317?1.95:1.8;
      if(Math.abs(eye.z-eyeHeight-z)>.55||Math.abs(dx*u+dy*v)>reach||Math.abs(dx*v-dy*u)>1.5)continue;
      next=gate;
      break;
    }
    if(next===near&&mode.inside===towardsExit)return;
    towardsExit=mode.inside;
    near=next;
    portal.hidden=!near;
    if(near){
      const label=mode.inside?'回到室外':'进入'+near[1];
      portal.innerHTML=H(label)+ic('right');
      portal.title=label+'（回车切换位置）';
      portal.setAttribute('aria-label',label);
    }
  }
  function start(id){return land(preset(id),true)}
  return {choose,start,land,exit,update,dialog,course,has:id=>featured.has(id)||!!V[id],
    toggle(){
      if(engine().mode.grounded)return exit();
      const before=snapshot(),spec=nearby(before);
      return land(spec,!!spec.id&&!before.mode.inside&&(before.cursor.ortho||before.eye[2]>=7));
    },
    door(){if(!near||!engine().mode.grounded)return false;land(doorway(near,!engine().mode.inside));return true},
    get anchor(){return engine()?.mode.grounded?anchor:0},
    forget(){++sequence;origin=null;anchor=0;course.clear()},
    cancel(){++sequence;course.pause()}
  };
}
