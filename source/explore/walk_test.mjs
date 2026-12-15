// Run from the repository root with Node 24, using the locally generated
// scene packets. Optional --long repeats a long walk under --expose-gc.
// No draw calls, production tests, or model files are modified.
import assert from 'node:assert/strict';
import {createWalker,landingRadius} from './ground.js';
import {readFile} from "node:fs/promises";

const root=new URL('../../',import.meta.url);
const get=(file)=>readFile(new URL(file,root),'utf8');
const load=(src)=>import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const three=new URL('tools/guide-dev/node_modules/three/build/three.module.js',root).href;
const {Scene}=await import(three);
const {District}=await load((await get('source/explore/lod.js')).replace("'three'",JSON.stringify(three)));
const {from64,decoder}=await load("const __BUCKET__='';\n"+await get('source/explore/loader.js')+"\nexport { decoder };");
const scene=JSON.parse((await get(process.env.CAMPUS_CATALOGUE||'output/导览资源/campus.js')).trim().slice("window.CAMPUS=".length).replace(/;$/,''));
const indoor=new Set(scene.routes.find(q=>q.id==='inside').views);
const directory=process.env.CAMPUS_MODEL||'output/导览资源/model';
const manifest=JSON.parse((await get(directory+'/manifest.js')).trim().slice('window.JD_MANIFEST='.length).replace(/;$/,'')).groups;
const packets=['core','skin','fittings','plants',...Object.keys(manifest).filter(k=>k.startsWith('q'))];
async function loadPackets(which=packets) {
 const decode=decoder(from64),db=new District(new Scene(),{manifest},{},null,null);
 db.addPacket=async key=>{
  const source=await get(directory+'/'+key+'.js');
  const packed=source.split('"').at(-2);
  const m=await decode(key,packed);
  db.take(m.meta);
 };
 for(const key of which)await db.addPacket(key);
 return db;
}
function options(view,settings={}){
 return {inside:indoor.has(view.id),key:view.site,height:1.64,radius:landingRadius(indoor.has(view.id)),era:[185,479,480,500].includes(view.id)?185:[323,324].includes(view.id)?323:[38,100].includes(view.id)?view.id:0,...settings};
}
function v3(a){return {x:a[0],y:a[1],z:a[2]}}
const xyz=(o,d=3)=>o?[o.x,o.y,o.z].map(v=>Math.round(v*10**d)/10**d):'-';

const db=await loadPackets(),walker=createWalker(db);
const point=(x,y,z=1.72)=>({x,y,z});
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const approx=(a,b,eps,label)=>assert.ok(Math.abs(a-b)<=eps,label+' expected '+b+' ± '+eps+', got '+a);
const near=(xyz,m={})=>walker.locate(point(...xyz),{radius:0,...m});
const foot=(id,m={})=>walker.locate(v3(scene.views[id].eye),options(scene.views[id],m));

console.log('Loaded',directory,db.meshes.length,'meshes and',db.batches.length,'batches');
for(const [id,z] of [[17,.141],[21,.072],[26,.206],[53,.072],[56,-2.842],[80,-3.378],[144,32.832],
    [398,-3.651],[401,.164],[403,1.012],[413,.113],[414,.072],[482,.593],[506,.273],[510,.234],[514,.229]]){
 const p=foot(id,{radius:0});
 assert.ok(p,'No surface at view '+id);
 approx(p.z,z,.027,'View '+id);
}
for(const id of indoor){
 const p=foot(id);
 assert.ok(p,'No nearby landing for indoor view '+id);
 const eye=v3(scene.views[id].eye);
 assert.ok(dist(eye,p)<=(id===209?5.001:4.001)&&p.z<=eye.z,'Unsafe landing for '+id);
 const m=options(scene.views[id]);
 const movement=[[.5,0],[-.5,0],[0,.5],[0,-.5]].map(d=>dist(p,walker.move(p,...d,m)));
 assert.ok(Math.max(...movement)>.12,'No exit near '+id);
}
console.log('Reachable nearby landings for all',indoor.size,'indoor cameras');

// Exterior high views never place feet in basement rooms, the base of
// opaque tower blocks, the swimming pool, the canal or a moving boat.
for(const id of [72,80,203,279,380,381,508]){
 assert.equal(foot(id,{radius:0,inside:false}),null,'Exterior exclusion '+id);
}
for(const p of [[377.894,436.115],[294.571,303.414],[-121.989,332.052],[-173.752,475.862],
                [-380.044,405.537],[380.98,258.79],[285.395,-105.539],[-113.65,-181.76]]){
 assert.equal(near([...p,700]),null,'Closed or wet area '+p);
}
assert.equal(foot(203,{radius:0}),null,'Pool surface');
assert.equal(foot(72,{radius:4}),null,'No lake landing in four metres');
const recovery=foot(72,{radius:12});
assert.ok(recovery&&recovery.z>0&&dist(recovery,v3(scene.views[72].eye))<=12.001);
approx(near([110.57,158.13,700]).z,.072,.005,'Aerial recovery');
assert.equal(foot(515,{radius:0}),null,'Equipment at adult head height');
assert.ok(near([...scene.views[515].eye.slice(0,2),.729],{inside:true,key:'27',height:.5}),'Clearance below the same desk');
approx(foot(515).z,.229,.018,'Back away from the equipment');
const deskEye=v3(scene.views[515].eye);
assert.equal(walker.locate({...deskEye,z:2.63},options(scene.views[515],{radius:0})),null,'Desk is not an elevated walkway');

// Each portal straddles a specific door leaf. Ningyuan has an open
// sliding doorway. Other doors are closed glass in the source geometry.
const doors=[
 ['0',[-163.812,213.072,1.085],[-167.658,215.685,1.099]],
 ['25',[-235.247,343.123,.199],[-238.151,344.692,.217]],
 ['24',[-135.256,462.832,.810],[-138.556,462.798,.810]],
 ['23',[-145.076,332.326,.267],[-142.372,330.435,.266]],
 ['26',[-276.791,485.868,.587],[-279.616,487.573,.595]],
 ['27',[-343.210,388.883,.267],[-346.022,390.609,.273]],
 ['55',[396.9944,144.6644,.1799],[399.7639,142.8701,.1799]]
];
for(const [key,ext,int] of doors){
 for(const inside of [false,true]){
  const m={key,inside,radius:0};
  const [x,y,z]=inside?int:ext,[u,v]=inside?ext:int;
  const f=near([x,y,z+1.64],m);
  assert.ok(f,'Door '+key+' '+inside);
  approx(f.z,z,.015,'Threshold '+key);
  const k=5/Math.hypot(u-x,v-y),dx=(u-x)*k,dy=(v-y)*k;
  const forward=walker.move(f,dx,dy,m),away=walker.move(f,-dx,-dy,m);
  assert.ok(dist(away,f)>4.86,'Blocked approach '+key);
  if(key==='0'&&!inside){
   const vx=dx/5,vy=dy/5;
   const glide=walker.move(f,4*vx+1.3*vy,4*vy-1.3*vx,m);
   const ux=glide.x-f.x,uy=glide.y-f.y;
   approx(ux*vy-uy*vx,1.3,.05,'Travel along the glass');
   assert.ok(ux*vx+uy*vy<1.55,'No travel through glass');
  }
  if(key==='26')assert.ok(dist(forward,f)>4.86,'Open door '+key);
  else assert.ok(dist(forward,f)<2.2,'Passed glass at '+key);
 }
}
console.log('Both sides of',doors.length,'entrances and glass checked');

// Real instance transforms. Walk through the centre line from one side,
// also checking cache invalidation when trees and hedges are hidden.
for(const [label,start,center,limit,plant] of [
 ['tree',[-169.724,-30.525],[-170,-29],1.22,true],
 ['hedge',[-275.247,469.713],[-276.023,468.429],.87,true],
 ['bench',[217.917,-68.338],[219.687,-68.665],1.206],
 ['car',[-215.892,334.059],[-218.291,334.131],1.32],
 ['bicycle',[72.824,247.411],[73.888,246.665],.84]
]){
 const [x,y]=start,[xx,yy]=center,dx=2*(xx-x),dy=2*(yy-y);
 const p=near(start,{trees:true});assert.ok(p);
 approx(dist(p,walker.move(p,dx,dy,{trees:true})),limit,.08,label);
 if(plant)approx(dist(p,walker.move(p,dx,dy,{trees:false})),Math.hypot(dx,dy),.01,label+' hidden');
}
for(const [label,from,dx,dy,expected] of [
 ['bridge guardrail',[-266.947,24.021],6.07,7.95,3.086],
 ['pontoon edge',[-551.62,250.61],-6.38,-3,1.23],
 ['pool coping',[-119.135,-189.058],5.485,7.298,3.18]
]){
 const p=near(from);
 assert.ok(p,label);
 approx(dist(p,walker.move(p,dx,dy)),expected,.16,label);
}

function path(label,points,level,settings={},report=true){
 const m={radius:0,...settings};
 let p=near([...points[0],level+1.64],m);
 assert.ok(p,'No starting floor on '+label);
 approx(p.z,level,.04,label+' start');
 let max=p.z,min=p.z,length=0,up=0,down=0,mtime=0;
 const cost=report?[]:null;
 for(const [x,y] of points.slice(1)){
  const dx=x-p.x,dy=y-p.y,count=Math.ceil(Math.hypot(dx,dy)/.06);
  for(let i=0;i<count;i++){
   const start=report?performance.now():0;
   const q=walker.move(p,dx/count,dy/count,m);
   if(report){const dt=performance.now()-start;cost.push(dt);mtime+=dt}
   const dz=q.z-p.z;
   assert.ok(dz<.271&&dz>-.341,label+' clipped a wall or fell');
   if(dz>.07)up++;
   if(dz<-.07)down++;
   max=Math.max(max,q.z);min=Math.min(min,q.z);
   length+=dist(p,q);p=q;
  }
  assert.ok(Math.hypot(x-p.x,y-p.y)<.16,label+' stopped at '+xyz(p));
 }
 if(report){
  cost.sort((a,b)=>a-b);
  const q=k=>cost[Math.floor(k*(cost.length-1))].toFixed(3);
  console.log(label,length.toFixed(1)+'m',min.toFixed(3)+'..'+max.toFixed(3)+'m',
   up+'/'+down+' steps','CPU ms mean/p95/p99/max',[(mtime/cost.length).toFixed(3),q(.95),q(.99),q(1)].join('/'));
 }
 return {p,length,min,max,up,down};
}
// The theatre has stairs on both sides of the seating. The return flights
// lead to the booth, 4 m above the rehearsal floor, with no teleports.
const theatre=(u,v)=>[-378.06304-.007102*u-.999975*v,82.19812+.999975*u-.007102*v];
approx(foot(209).z,5.061,.015,'Basketball seats on the 12th row, not the court below');
approx(foot(320).z,3.727,.015,'Youyuan gallery above the front desk');
const bank=foot(531);
approx(bank.z,1.718,.012,'Stair instead of a chair or the floor below');
assert.ok(dist(bank,v3(theatre(21.154,6.441)))<.08,'Landing in the side aisle');
for(const sign of [-1,1]){
 const first=theatre(15.3,6.92*sign),landing=theatre(22.84,6.92*sign),booth=theatre(22.84,1.44*sign);
 const route=path('Theatre '+sign,[first,landing,booth,landing,first],.198,{inside:true,key:'21'});
 approx(route.max,4.211,.012,'Theatre booth');
 assert.equal(route.up,22);
 assert.equal(route.down,22);
}
for(const [id,z] of [[517,.149],[519,.062],[521,.113],[523,.092],[526,.18],[527,3.727],[529,.198],[534,4.211]]){
 const f=foot(id,{radius:0});
 assert.ok(f,'No landing at '+id);
 approx(f.z,z,.012,'New landing '+id);
}
const gate=[[-160.754,-241.308],[-155.49,-232.172],[-154.416,-226.216],[-150.152,-221.968],[-144.672,-220.097],[-134.722,-211.818],[-134.956,-210.625],[-119.135,-189.058],[-113.946,-191.859],[-107.119,-186.099],[-101.232,-176.804],[-98.989,-166.289],[-93.637,-160.239],[-90.676,-156.204],[-85.433,-154.885]];
const butterfly=[[-279.25,33.41],[-266.947,24.02095],[-254.64,14.63]];
const beam=[[-160.69,30.6],[-161.7,134.55]];

const avenue=[[110.57,158.13],[115.92,165.96],[124,176]];
path('Gate plaza',gate,.141);
path('Avenue',avenue,.072);
const b=path('Butterfly bridge',butterfly,.072);
approx(b.max,1.055,.01,'Bridge arch');approx(b.p.z,.072,.01,'Far bank');
path('Dongliang bridge',beam,.164);
path('Pontoon seams',[[-550.727,248.947],[-557.72,261.315]],-.427);

// Walk actual treads by the building-local axes used for construction.
function basis(x,y,t) {
 let theta=t*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
 return {x,y,t,c,s,at:(u,v)=>[x+u*c-v*s,y+u*s+v*c],child:(u,v,d=0)=>basis(x+u*c-v*s,y+u*s+v*c,t+d)};
}
const lib=basis(...scene.views[137].eye.slice(0,2),-34.2).child(-53.9,9.996);
const dc=basis(-231.71,355.871,61.612).child(-29.387,-3.565);
const kw=basis(-184.594,438.041,.598).child(52.89799,15.80518,90);

const stairs=[[8,6.146],[-6.93,6.146],[-6.93,8.578],[7.53,8.578],[7.53,6.146],[-6.93,6.146]].map(p=>lib.at(...p));
const outAndBack=p=>[...p,...p.slice(0,-1).reverse()];
const l=path('Library steps',outAndBack(stairs),1.095,{inside:true,key:'0'});
assert.equal(l.up,96);assert.equal(l.down,96);
approx(l.max,14.702,.025,'Library L4');
const d=path('Decai steps',outAndBack([dc.at(16.49,3.91),dc.at(16.49,13.48)]),.217,{inside:true,key:'25'});
assert.equal(d.up,25);assert.equal(d.down,25);
approx(d.max,4.968,.025,'Decai mezzanine');
path('Library threshold',outAndBack([lib.at(48,-2.2),lib.at(29.6,-2.2)]),.082,{key:'0'});
path('Kaiwu threshold',outAndBack([kw.at(8.47,-7),kw.at(8.47,3.45)]),.1,{key:'24'});
const f=scene.views[129],theta=Math.atan2(f.target[1]-f.eye[1],f.target[0]-f.eye[0])-Math.atan2(-1.637+1.733,-13.527+3.216);
const fa=basis(f.eye[0],f.eye[1],theta*180/Math.PI).child(3.216,1.733);
const spiral=Array.from({length:288},(_,k)=>fa.at(-12.783+1.42*Math.cos(1.507+Math.PI*k/48),-1.737+1.42*Math.sin(1.507+Math.PI*k/48)));
const turn=path('Helical stair',spiral,.36,{inside:true,key:f.site});
approx(turn.max,12.946,.025,'Top of spiral');
if(process.argv.includes('--long')){
 assert.ok(global.gc,'Use node --expose-gc for the optional long test');
 const measure=()=>{
  global.gc();global.gc();
  const {heapUsed,arrayBuffers}=process.memoryUsage();
  return [heapUsed,arrayBuffers].map(n=>+(n/1048576).toFixed(3));
 };
 const memory=[];
 let length=0;
 for(let k=0;k<=20;k++){
  for(const [name,course,z] of [['Beam',beam,.164],['Gate',gate,.141],['Butterfly',butterfly,.072]]){
   length+=path(name,outAndBack(course),z,{},false).length;
  }
  if(k%5===0){
   const reading=measure();memory.push(reading);
   console.log(Math.round(length)+' m post-GC heap / ArrayBuffers MiB',reading.join(' / '));
  }
 }
 const last=memory.at(-1),delta=last.map((v,i)=>+(v-memory[0][i]).toFixed(3));
 console.log('Post-warmup growth MiB',delta);
 assert.ok(delta[0]<8&&delta[1]<8,'Unexpected memory growth over the 10 km test');
}
console.log('All walking tests passed.');
