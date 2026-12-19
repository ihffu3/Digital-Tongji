import * as T from 'three';

const v3=()=>new T.Vector3();
const box=r=>new T.Box3(v3().fromArray(r.b),v3().fromArray(r.b,3));
const center=(a,b)=>a.getCenter(b||v3());
const distance=(b,p)=>Math.hypot(Math.max(0,b[0]-p.x,p.x-b[3]),Math.max(0,b[1]-p.y,p.y-b[4]),Math.max(0,b[2]-p.z,p.z-b[5]));
const closest=(b,p)=>Math.hypot(Math.max(0,b[0]-p.x,p.x-b[3]),Math.max(0,b[1]-p.y,p.y-b[4]));
const plants=new Set(['trees','fringe','hedges','grass','flowers','reeds','veg','blooms']);
const inside=new Set(['inside','reading','books','furniture','seats']);
const eyeSpace=[];
// Render distance, first replacement, and distance of the full botanical model.
const radii={
  'trees':[4000,156,20],'fringe':[1320,18,0],'city':[861,20,0],
  'hedges':[1250,23,0],'grass':[40,7,0],'veg':[326,21,0],'flowers':[171,21,0],
  'blooms':[311,56,0],'reeds':[129,20,0],'air':[497,82,0],'street':[515,69,0],
  'cars':[2480,81,0],'bikes':[213,44,0],'seats':[209,62,0],'stones':[388,48,0],
  'people':[94,13.8,0],'reading':[126,61,0],'books':[135,20,0],'furniture':[158,61,0]
};
function geometry(r){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(r.pos,3));
  g.setAttribute('dye',new T.BufferAttribute(new Uint8Array(r.col.buffer),4));
  g.setAttribute('recipe',new T.BufferAttribute(new Uint8Array(r.surf.buffer),4));
  g.setIndex(new T.BufferAttribute(r.idx,1));
  // A distinct attribute for curved meshes avoids compiling another program
  // as the first person or teaching model enters view.
  if(r.curveNormal)g.setAttribute('curveNormal',new T.BufferAttribute(r.curveNormal,3));
  g.boundingBox=box(r);g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
  return g;
}
class Batch{
  constructor(r,db){
    this.r=r;this.db=db;this.slots=[];
    this.bounds=box(r);
    this.phase=new Uint8Array(r.points);
    if(r.l==='trees')this.fullTrees=new Uint8Array(r.points);
    this.previous=new Uint8Array(r.points);this.previous.fill(255);
    this.entries=r.transforms;
    this.rebuild();
  }
  rebuild(){
    for(let j=0;j<this.r.assets.length;j++){
      if(!this.slots[j])this.slots[j]=this.db.spawn(this.r,j);
    }
    this.previous.fill(255);
    const radius=this.slots[0]?.geometry.boundingSphere.radius||1;
    this.radius=radius*2.62;
    this.cull=this.bounds.clone().expandByScalar(this.radius);
    if(this.r.l==='fringe'||this.r.l==='city')this.connectTree();
    this.pickable=['people','furniture','books','reading','seats','bikes','street','cars','air','stones'].includes(this.r.l)||this.r.k==='farm'&&['veg','flowers'].includes(this.r.l);
  }
  connectTree(){
    // The opposite bank reuses the same botanical masters as the campus.
    if(this.canopy)return;
    this.woods=this.r.l==='city'&&this.r.a.includes('背景林');
    const index=this.woods?0:1;
    const g=this.slots[index]?.geometry;
    if(!g||!this.db.canopyByTree)return;
    const name=g.name.split('.')[0].replace(' · 简模',' · 枝叶');
    const found=this.db.canopyByTree.get(name);
    if(found){
      this.canopy=found;
      this.slots[index].geometry=found.geo;
      this.previous.fill(255);
    }
  }
  setVisible(state,stage){
    const {frustum,mat,eye,mode,level,focus,quality}=stage;
    const r=this.r,l=r.l;
    const dist=radii[l]||radii.furniture;
    const detail=quality<.34?.68:quality>.9?1.11:.933;
    const moving=quality<.34;
    const range=dist[0]*(l==='trees'?2:detail)*(moving&&l==='hedges'?.203:moving&&mode.inside&&['cars','street','city'].includes(l)?.55:1.);
    const extra=Math.min(this.radius,40);
    const only=mode.isolate&&mode.key;
    if(!state||!this.slots[0]||!frustum.intersectsBox(this.cull)||distance(r.b,eye)>range+extra||
      (only&&!inside.has(l)&&l!=='air'&&l!=='people')||
      (stage.shadow&&(stage.nearShadow?['fringe','city','grass','reeds','books']:['people','grass','flowers','stones','reeds','fringe','city','bikes','reading','books','furniture']).includes(l))){
      this.slots.forEach(o=>{if(o)o.visible=false});return;
    }
    const attr=this.entries,arr=this.phase;
    const mid=this.canopy?(stage.shadow?0:quality>.55?7100:961):dist[1]*detail*(stage.shadow?.51:1.);
    const full=dist[2]*detail;
    const near=this.slots[1]&&(l==='people'||this.canopy||quality>.24);
    const high=this.slots[2]&&(!stage.shadow||stage.nearShadow)&&quality>.57;
    let refresh=false;
    const sampleOnly=quality<.22;
    const center=stage.dot.center;
    const planes=frustum.planes;
    for(let i=0,j=0;i<r.points;i++,j+=7){
      const x=attr[j],y=attr[j+1],z=attr[j+2];
      let tier=0;
      if(z<=mode.cut+.35){
        const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z;
        const d2=dx*dx+dy*dy+dz*dz;
        if(d2<=range*range && (l!=='people'||d2>.182)){
          if(only&&r.k!==only&&!stage.regionBox?.containsPoint(center.set(x,y,z)))tier=0;
          else{
            let keep=true;
            for(let f=0;f<6;f++){
              const p=planes[f],n=p.normal;
              if(n.x*x+n.y*y+n.z*z+p.constant < -extra){keep=false;break}
            }
            if(keep){
              tier=1;
              if(near&&d2<=mid*mid)tier=2;
              if(high&&(l==='trees'?this.fullTrees[i]:d2<=full*full))tier=3;
              // Only cull after ranking. An off-screen tree must not change
              // the quality budget for trees visible through the windows.
              if(tier===3&&l==='trees'){
                const sphere=this.slots[2].geometry.boundingSphere;
                const a=attr[j+4],b=attr[j+5],h=attr[j+6];
                // Bound any horizontal rotation. Leave a guard band for
                // quantized vertices and the sub-pixel still sampling.
                const u=sphere.center;
                center.set(x,y,z+u.z*h);
                stage.dot.radius=sphere.radius*Math.max(Math.abs(a),Math.abs(b),Math.abs(h))+
                  Math.abs(u.x*a)+Math.abs(u.y*b)+.85;
                if(!frustum.intersectsSphere(stage.dot)){
                  stage.skippedTrees+=this.slots[2].geometry.index.count/3;
                  tier=0;
                }
              }
              // Never cast a solid disc across a nearby object in place of
              // the individual leaves of a tree standing above the camera.
              if(stage.nearShadow&&l==='trees'&&tier===1&&d2<210&&stage.nearShadow<2)tier=0;
              if((l==='grass'||l==='hedges')&&tier>1&&(stage.blades++>stage.grassLimit||stage.shadow)&&d2>11.)tier=1;
              if(l==='veg'&&tier>1&&(stage.shadow||d2>(quality>.9?101:30)))tier=1;
              if(l==='people'&&d2>81&&stage.people++>=stage.peopleLimit)tier=0;
              if(sampleOnly&&l==='trees'&&i%2&&d2>1900000)tier=0;
            }
          }
        }
      }
      arr[i]=tier;
      if(arr[i]!==this.previous[i])refresh=true;
    }
    if(refresh){
      const counts=[0,0,0,0];
      for(let i=0,j=0;i<arr.length;i++,j+=7){
        const slot=arr[i]-1;
        if(slot<0)continue;
        const obj=this.slots[slot];
        const data=obj.instanceMatrix.array;
        const at=counts[slot]++*16;
        const angle=attr[j+3],c=Math.cos(angle),s=Math.sin(angle);
        data[at]= c*attr[j+4];data[at+1]=s*attr[j+4];
        data[at+4]=-s*attr[j+5];data[at+5]=c*attr[j+5];data[at+10]=attr[j+6];
        data[at+12]=attr[j];data[at+13]=attr[j+1];data[at+14]=attr[j+2];
      }
      this.slots.forEach((obj,i)=>{
        if(!obj)return;
        obj.count=counts[i];
        if(obj.count){
          // Ray queries use the visible LOD. Sphere is recomputed lazily once
          // after a batch changes, never reused for a different set of instances.
          obj.boundingSphere=null;
          obj.instanceMatrix.clearUpdateRanges();
          obj.instanceMatrix.addUpdateRange(0,obj.count*16);
          obj.instanceMatrix.needsUpdate=true;
        }
      });
      this.previous.set(arr);
    }
    this.slots.forEach((o,i)=>{
      if(!o)return;
      o.visible=o.count>0;
      if(o.visible)o.material=this.canopy&&i===(this.woods?0:1)?this.canopy.mat:mat.base;
    });
  }
}
export class District{
  constructor(scene,manager,mat,onReady,tell,tileBudget=160*1024*1024){
    this.scene=scene;this.manager=manager;this.mat=mat;
    this.onReady=onReady;this.tell=tell;
    this.sites=new Map();this.meshes=[];this.packs=new Map();
    this.prefabs=new Map();this.batches=[];this.fit=[];
    this.loaded=new Set();this.failures=new Set();
    this.queue=[];this.running=false;
    this.dot=new T.Sphere();this.padded=new T.Box3();
    this.frustum=new T.Frustum();this.combine=new T.Matrix4();
    const groups=Object.entries(manager.manifest);
    this.cells=groups.filter(([k])=>/^q\d\d$/.test(k));
    this.macros=groups.filter(([,a])=>a.micro);
    this.tileBudget=tileBudget;this.tileBytes=0;this.revision=0;
    this.recent=new Map();this.visited=new Set();this.landing=new Set();this.routeTiles=new Set();
    this.evictions=0;
  }
  spawn(r,tier){
    const g=this.prefabs.get(r.assets[tier]);
    if(!g)return null;
    const obj=new T.InstancedMesh(g,this.mat.base,r.points);
    obj.name=r.a;obj.count=0;obj.visible=false;
    obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
    obj.frustumCulled=false;
    obj.userData=r;obj.matrixAutoUpdate=false;
    this.scene.add(obj);
    return obj;
  }
  take(pack){
    const key=pack.key;
    if(this.loaded.has(key))return;
    this.revision++;
    this.loaded.add(key);
    const all=[];
    for(const r of pack.meshes){
      if(r.points)continue;
      const g=geometry(r);
      if(r.proto){
        g.name=r.a;this.prefabs.set(r.proto,g);
        for(const alias of r.aliases||[])this.prefabs.set(alias,g);
        continue;
      }
      const obj=new T.Mesh(g,r.glass?this.mat.glass:this.mat.base);
      obj.name=r.a;
      obj.matrixAutoUpdate=!!r.move;obj.visible=false;obj.userData=r;
      const box=g.boundingBox;
      if(r.k&&r.l==='building'&&key==='core'){
        if(!this.sites.has(r.k))this.sites.set(r.k,box.clone());
        else this.sites.get(r.k).union(box);
      }
      if(key==='core'&&r.l==='ground'&&r.a.includes('底座')){
        for(let i=0;i<r.n;i+=4)this.fit.push(v3().fromArray(r.pos,i*3).setZ(0));
      }
      if(r.glass)obj.renderOrder=23;
      this.meshes.push(obj);all.push(obj);this.scene.add(obj);
    }
    if(key==='core'&&!this.fit.length)for(const b of this.sites.values())this.fit.push(b.min,b.max);
    for(const r of pack.meshes)if(r.points)this.batches.push(new Batch(r,this));
    for(const b of this.batches)if(b.slots.some(o=>!o))b.rebuild();
    this.packs.set(key,all);
    if(/^q\d\d$/.test(key)){
      let bytes=0;
      for(const {geometry:g} of all){
        bytes+=g.index.array.byteLength;
        for(const a of Object.values(g.attributes))bytes+=a.array.byteLength;
      }
      this.recent.set(key,bytes);this.tileBytes+=bytes;
    }
  }
  pinRoute(route){
    this.routeTiles.clear();
    if(!route)return;
    // Test whole segments, not only the stops. Pausing a guided walk
    // retains its pins until the visitor actually leaves the route.
    for(const [k,{b,rooms}] of this.cells){
      if(route.inside&&rooms?.includes(route.key))this.routeTiles.add(k);
      for(let i=1;i<route.pts.length;i++){
        const [x,y]=route.pts[i-1],[u,v]=route.pts[i];
        if(Math.max(x,u)<b[0]-5||Math.min(x,u)>b[3]+5||
           Math.max(y,v)<b[1]-5||Math.min(y,v)>b[4]+5)continue;
        this.routeTiles.add(k);break;
      }
    }
  }
  trim(wanted,eye,mode){
    // A neighbouring cell prefetched along the way is colder than a room
    // we entered. Within each class use last visit, not download order.
    for(const k of wanted){
      if(!this.recent.has(k))continue;
      const a=this.manager.manifest[k];
      if(mode.key&&a.rooms?.includes(mode.key)||!mode.inside&&closest(a.b,eye)<25)this.visited.add(k);
      else if(this.visited.has(k))continue;
      const bytes=this.recent.get(k);
      this.recent.delete(k);this.recent.set(k,bytes);
    }
    if(this.tileBytes<=this.tileBudget)return;
    const removed=new Set();
    const oldest=[...this.recent].sort(([a],[b])=>this.visited.has(a)-this.visited.has(b));
    for(const [k,bytes] of oldest){
      if(this.tileBytes<=this.tileBudget)break;
      if(wanted.has(k)||this.routeTiles.has(k)||[...this.landing].some(ids=>ids.has(k)))continue;
      const a=this.manager.manifest[k];
      if(closest(a.b,eye)<168||mode.key&&(a.rooms?.includes(mode.key)||a.sites?.includes(mode.key)))continue;
      const objects=this.packs.get(k);
      if(objects.some(o=>mode.key&&o.userData.k===mode.key||o.visible&&distance(o.userData.b,eye)<460))continue;
      for(const o of objects){
        this.scene.remove(o);o.geometry.dispose();removed.add(o);
      }
      this.visited.delete(k);this.recent.delete(k);this.tileBytes-=bytes;
      this.packs.delete(k);this.loaded.delete(k);this.manager.cache?.delete(k);
      this.revision++;this.evictions++;
    }
    if(removed.size){
      this.meshes=this.meshes.filter(o=>!removed.has(o));
      this.onUnload?.();
      this.onReady?.('unload');
    }
  }
  request(c,cam,mode,land){
    const eye=cam.position;
    const high=mode.performance==='fine';
    const wish=[],first=[],parts=[];
    let preview=false;
    for(const [k,a] of this.macros){
      const d=distance(a.b,eye);
      if(d<35||mode.key===a.micro&&distance(a.b,c)<14&&c.d<115)first.push(k);
      else if(!this.loaded.has(k)&&d<245)preview=true;
    }
    if(this.manager.manifest.shared)wish.push('shared');
    const nearbySkin=c.d<1830||high;
    if(nearbySkin)wish.push('skin');
    if(c.d<343||mode.walk)wish.push('lives');
    const site=this.sites.get(mode.key);
    const turn=mode.walk||c.d<181;
    for(const [k,a] of this.cells){
      const b=a.b;
      if(!b.length)continue;
      const dd=closest(b,eye);
      const aim=closest(b,c);
      const nearby=dd<129||(aim<(turn?132:86)&&c.d<358);
      const active=site&&closest(b,center(site))<25&&c.d<610;
      if(mode.inside&&a.rooms?.includes(mode.key))first.push(k);
      else if((mode.inside||active)&&a.sites?.includes(mode.key))parts.push(k);
      else if(nearby||active)wish.push(k);
    }
    if(this.manager.manifest.fittings&&(nearbySkin||mode.walk)){
      if(mode.inside)first.push('fittings');
      else wish.push('fittings');
    }
    wish.unshift(...first,...parts);
    if(preview&&this.manager.manifest.vista)wish.push('vista');
    if(land)wish.push('city');
    if(mode.trees&&(land||c.d<589||mode.performance!=='fast'))wish.push('plants');
    if(mode.trees&&mode.performance!=='fast')wish.push('leaves');
    const wanted=new Set(wish);
    this.trim(wanted,eye,mode);
    this.manager.retain?.(wanted);
    const key=wish.join(',');
    if(key===this.last)return;
    this.last=key;
    this.queue=wish.filter(id=>!this.loaded.has(id)&&!this.failures.has(id)&&this.busy!==id);
    this.fetchNext();
  }
  // When entering on foot, load collision geometry before committing
  // the viewpoint. Do not wait for the whole skyline or detailed leaves.
  async prepareGround(eye,mode,valid){
    const ids=new Set(['skin']);
    if(this.manager.manifest.shared)ids.add('shared');
    for(const [k,a] of this.macros)if(a.micro==='peak'&&distance(a.b,eye)<35)ids.add(k);
    for(const [k,a] of this.cells){
      if(mode.inside&&a.rooms?.includes(mode.key)||a.b.length&&closest(a.b,eye)<10)ids.add(k);
    }
    if(this.manager.manifest.fittings)ids.add('fittings');
    this.landing.add(ids);
    try{
      for(const id of ids){
        if(!valid())return;
        if(this.loaded.has(id))continue;
        const pack=await this.manager.load(id);
        if(!this.loaded.has(id)){
          this.take(pack);
          this.onReady(id);
        }
      }
    }finally{this.landing.delete(ids)}
  }
  async fetchNext(){
    if(this.running)return;
    this.running=true;
    let count=this.queue.length;
    while(this.queue.length){
      const id=this.queue.shift();
      if(this.loaded.has(id))continue;
      this.busy=id;
      this.tell(this.queue.length+1,Math.max(this.queue.length+1,count),id);
      try{
        const ready=this.manager.load(id);
        this.manager.prepare(this.queue[0]);
        const p=await ready;
        this.take(p);
        this.onReady(id);
      }catch(e){
        console.error('三维分区',id,e);
        this.failures.add(id);
      }
    }
    this.tell(0,count,'',this.failures.size);
    this.running=false;this.busy='';
  }
  rankTrees(eye,quality){
    // A budget used up by the first species in the file would leave the
    // closest flowering trees on their low-detail impostor. Rank by range.
    const near=[],planes=this.frustum.planes;
    for(const b of this.batches){
      if(!b.fullTrees||!b.slots[2])continue;
      b.fullTrees.fill(0);
      const v=b.entries,radius=b.radius;
      if(!this.frustum.intersectsBox(b.cull)||distance(b.r.b,eye)>30+radius)continue;
      const high=quality>.9?24:18.9;
      for(let j=0,i=0;j<v.length;j+=7,i++){
        const x=v[j],dx=x-eye.x;
        if(Math.abs(dx)>high)continue;
        const y=v[j+1],dy=y-eye.y,z=v[j+2],dz=z-eye.z;
        const d2=dx*dx+dy*dy+dz*dz;
        if(d2>high*high)continue;
        let keep=true;
        for(let k=0;k<6;k++){
          const p=planes[k],n=p.normal;
          if(n.x*x+n.y*y+n.z*z+p.constant < -radius){keep=false;break}
        }
        if(keep)near.push({b,i,d2});
      }
    }
    near.sort((a,b)=>a.d2-b.d2);
    let remaining=quality>.9?2140000:1090000;
    for(let j=0;j<near.length&&j<this.treeLimit;j++){
      const {b,i}=near[j],tri=b.slots[2].geometry.index.count/3;
      if(remaining<tri*.49&&j>2)break;
      b.fullTrees[i]=1;remaining-=tri;
    }
  }
  refresh(camera,eye,mode,quality,shadow=false,nearShadow=0,clip=null){
    this.nearShadow=nearShadow;
    this.eye=eye;this.mode=mode;this.shadow=shadow;this.quality=quality;
    this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const fr=this.frustum,only=mode.isolate&&mode.key;
    this.regionBox=only&&this.sites.has(only)?this.sites.get(only).clone().expandByScalar(1.6):null;
    const focus=mode.key,fast=quality<.34;
    const pixelScale=quality>.9?1.34:fast?.471:1.;
    const local=fast&&mode.inside;
    this.rich=0;this.blades=0;this.people=0;
    this.treeLimit=quality>.9?14:7;
    if(quality>.57&&mode.trees&&(!shadow||nearShadow)&&!only)this.rankTrees(eye,quality);
    this.grassLimit=quality>.9?38:12;
    this.peopleLimit=quality>.9?39:13;
    this.seen=this.skippedTrees=0;
    for(const o of this.meshes){
      const r=o.userData;
      const l=r.l,same=!!r.k&&r.k===focus,city=l==='city';
      if(l==='slide'){
        o.position.fromArray(r.move).multiplyScalar(mode.roof);
        o.updateMatrixWorld(true);
      }
      o.visible=false;
      if(r.proxy&&this.loaded.has(r.proxy))continue;
      if(r.b[2]>mode.cut||!fr.intersectsObject(o))continue;
      // A long, narrow road's bounding sphere can cover most of the
      // viewport. Only tighten single-sample views and depth passes.
      if(!r.move&&(fast||shadow||clip)&&!fr.intersectsBox(this.padded.copy(o.geometry.boundingBox).expandByScalar(.012)))continue;
      // A planar reflection cannot use geometry wholly behind its own
      // plane. Test the corner furthest towards the retained half-space.
      if(clip&&!r.move){
        const b=r.b;
        if(clip.x*b[clip.x<0?0:3]+clip.y*b[clip.y<0?1:4]+clip.z*b[clip.z<0?2:5]+clip.w<-.012)continue;
      }
      if(l==='demo'&&!mode.train)continue;
      if(r.foliage&&!mode.trees)continue;
      if(r.era&&(r.era>0?r.era!==mode.era:-r.era===mode.era))continue;
      if(city&&(!mode.land||shadow))continue;
      if(shadow&&r.glass)continue;
      if(only&&!same&&l!=='ground'&&l!=='roads')continue;
      const dist=distance(r.b,eye);
      if(r.micro&&dist>(fast?7.5:19))continue;
      if(local&&!same&&(l==='inside'||l==='fine'||l==='trim')&&dist>58)continue;
      if(local&&l==='city'&&dist>455)continue;
      const z=dist/(local&&!same&&dist>83?.255:pixelScale);
      if((r.z===1&&z>1720&&l!=='building')||(r.z===2&&z>340&&!same))continue;
      if((l==='fine'&&z>305)||(l==='inside'&&z>320&&!same))continue;
      if(shadow&&l==='inside'&&z>129&&mode.cut>80)continue;
      let count=r.t;
      if(r.c?.length&&!((r.micro||r.relief)&&dist<3.8)){
        let dd=z;
        if(l==='roads'||l==='bridge'||l==='sports'||l==='feature')dd*=.62;
        if(l==='ground')dd*=.38;
        if(l==='inside'||same)dd*=.63;
        if(fast&&r.k==='birds'&&dist>3.5)dd=Math.max(dd,24);
        if(l==='slide'&&!fast)dd*=.37;
        if(shadow&&!nearShadow)dd=Math.max(dd,28);
        const step=dd>3520?0:dd>1821?1:dd>824?2:dd>429?3:dd>221?4:dd>105?5:dd>48?6:dd>23?7:8;
        count=step<8?r.c[step]:r.t;
      }
      if(!count)continue;
      o.geometry.setDrawRange(0,count*3);
      o.material=r.glass?this.mat.glass:mode.hover&&r.k===mode.hover?this.mat.hot:same&&mode.tint?this.mat.chosen:this.mat.base;
      o.visible=true;
      this.seen+=count;
    }
    for(const b of this.batches){
      const l=b.r.l;
      let show=true;
      const era=b.r.era;
      if(era&&(era>0?era!==mode.era:-era===mode.era))show=false;
      if((plants.has(l)||b.woods)&&!mode.trees)show=false;
      if((l==='city'||l==='fringe')&&!mode.land)show=false;
      if(l==='people'&&!mode.people)show=false;
      if(fast&&['grass','reeds','flowers','veg','bikes'].includes(l))show=false;
      b.setVisible(show,this);
    }
  }
}
