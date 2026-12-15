// Run from the repository root with Node 24. Walk on the real model packets.
import assert from 'node:assert/strict';
import {scene,loadPackets} from './walk_support.mjs';
import {createWalker} from './ground.js';
import {eyeHeight,pace} from './walker_camera.js';
import {routes} from './paths.js';
import {course,shortest} from './route_math.js';
import {along,heading,projection} from './along.js';

const db=await loadPackets();
const walker=createWalker(db);
const epsilon=.014;
const approx=(x,y,eps,name)=>assert.ok(Math.abs(x-y)<eps,name+' expected '+y+' got '+x);
let n=0,total=0,steps=0;
const seen=new Set();
for(const route of routes){
 assert.ok(!seen.has(route.id)&&/^[a-z-]+$/.test(route.id));
 seen.add(route.id);
 assert.ok(scene.places[route.key],route.key);
 n+=route.stops.length;
 total+=route.length;
 for(const reverse of [false,true]){
  const r=course(route,reverse),id=r.id+(reverse?' reverse':'');
  approx(r.length,route.length,.002,id);
  assert.equal(r.stops[0].at,0);
  assert.equal(r.stops.at(-1).at,r.length);
  const opts={inside:r.inside,key:r.key,height:eyeHeight,era:0,radius:0};
  function floor([x,y,z]){
   const p=walker.locate({x,y,z:z+eyeHeight},opts);
   assert.ok(p,id+' invalid stop '+[x,y,z]);
   approx(p.x,x,epsilon,id);approx(p.y,y,epsilon,id);approx(p.z,z,epsilon,id);
   return p;
  }
  for(const stop of r.stops){
   assert.ok(scene.views[stop.view]);
   const p=floor(r.pts[stop.i]);
   const q=projection(r,{...p,z:p.z+eyeHeight});
   approx(q.s,stop.at,.08,id+' projection');
   assert.equal(q.off,false);
   assert.ok(Math.abs(shortest(heading(r,stop.at).az))<=Math.PI);
  }
  for(const seconds of [1/60,.037,.1,.2]){
   let foot=floor(r.pts[0]);
   const camera={
    cursor:{az:Math.PI+heading(r,0).az,tilt:.01},
    eyeOf(){return {...foot,z:foot.z+eyeHeight}},
    aimAt(az,tilt){Object.assign(this.cursor,{az,tilt})},
    move(dx,dy,z,dt){
     const co=Math.cos(this.cursor.az),si=Math.sin(this.cursor.az);
     foot=walker.move(foot,(co*dx-si*dy)*pace*dt,(si*dx+co*dy)*pace*dt,opts);
     ++steps;
    }
   };
   let prev=0;
   for(const stop of r.stops.slice(1)){
    const driver=along(r,camera,prev,stop.at);
    let cycles=0;
    while(true){
     ++cycles;
     if(cycles>Math.ceil((stop.at-prev+26)*2/seconds))throw Error(id+' did not reach '+stop.name);
     const status=driver.step(seconds);
     if(status==='arrived')break;
     const q=projection(r,camera.eyeOf(),driver.position);
     assert.equal(status,'moving',id+' '+stop.name+' at '+driver.position+' '+JSON.stringify(foot));
     assert.ok(!q.off,id+' off '+driver.position);
     approx(q.s,driver.position,.15,id+' tracked distance');
    }
    const [x,y,z]=r.pts[stop.i];
    approx(foot.x,x,epsilon,id);approx(foot.y,y,epsilon,id);approx(foot.z,z,epsilon,id);
    if(stop.lookAt){
     const [a,b,c]=stop.lookAt;
     approx(shortest(camera.cursor.az-Math.atan2(x-a,b-y)),0,.003,'arrival azimuth '+id);
     approx(camera.cursor.tilt,Math.atan2(z+eyeHeight-c,Math.hypot(x-a,y-b)),.003,'arrival tilt '+id);
    }
    prev=stop.at;
   }
  }
  console.log(id,r.length.toFixed(1),'m',r.stops.length,'stops');
 }
}
console.log(routes.length,'routes',n,'stops',total.toFixed(2),'m',steps,'steps');
