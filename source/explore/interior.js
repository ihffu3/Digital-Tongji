import * as T from 'three';

// The render mesh is ordered by level of detail. Sort a separate list of
// triangle numbers by spatial cell. The source index, draw ranges and
// material order stay unchanged. Build it lazily, only for a visited room.
const span=32;
const boxes=new WeakMap();
const morton=Uint16Array.from({length:32},(_,i)=>
  (i&1)|((i&2)<<2)|((i&4)<<4)|((i&8)<<6)|((i&16)<<8));
const first=new Uint32Array(32768);
function chunks(r){
  const cached=boxes.get(r);
  if(cached)return cached;
  const ix=r.idx,p=r.pos,b=r.b,n=ix.length/3;
  const order=n<=65535?new Uint16Array(n):new Uint32Array(n);
  if(n<768){
    for(let i=0;i<n;i++)order[i]=i;
  }else{
    const ids=new Uint16Array(n);
    first.fill(0);
    const sx=31.99/(3*Math.max(.001,b[3]-b[0]));
    const sy=31.99/(3*Math.max(.001,b[4]-b[1]));
    const sz=31.99/(3*Math.max(.001,b[5]-b[2]));
    for(let i=0,u=0;i<n;i++,u+=3){
      const a=3*ix[u],c=3*ix[u+1],d=3*ix[u+2];
      const x=((p[a]+p[c]+p[d]-3*b[0])*sx)|0;
      const y=((p[a+1]+p[c+1]+p[d+1]-3*b[1])*sy)|0;
      const z=((p[a+2]+p[c+2]+p[d+2]-3*b[2])*sz)|0;
      const id=morton[x]|(morton[y]<<1)|(morton[z]<<2);
      ids[i]=id;first[id]++;
    }
    let next=0;
    for(let j=0;j<first.length;j++){
      const count=first[j];first[j]=next;next+=count;
    }
    for(let i=0;i<n;i++)order[first[ids[i]]++]=i;
  }
  const bounds=new Float32Array(Math.ceil(n/span)*6);
  for(let i=0,k=0;i<n;i+=span,k+=6){
    const end=Math.min(i+span,n);
    let x=Infinity,y=x,z=x,X=-x,Y=-x,Z=-x;
    for(let j=i;j<end;j++){
      const u=3*order[j];
      for(let q=u;q<u+3;q++){
        const a=3*ix[q];
        x=Math.min(x,p[a]);y=Math.min(y,p[a+1]);z=Math.min(z,p[a+2]);
        X=Math.max(X,p[a]);Y=Math.max(Y,p[a+1]);Z=Math.max(Z,p[a+2]);
      }
    }
    bounds[k]=x;bounds[k+1]=y;bounds[k+2]=z;
    bounds[k+3]=X;bounds[k+4]=Y;bounds[k+5]=Z;
  }
  const out={bounds,order,ix,p};
  boxes.set(r,out);
  return out;
}

// Stackable shelves and seats are instanced. Use the coarse, stable
// prototype even while the renderer changes resolution. Transform only
// the few instances close to the path, cache them for subsequent drags.
const instances=new WeakMap();
const furniture=new Set(['reading','books','seats','furniture']);
function placed(batch,geometry,j){
  let cache=instances.get(batch);
  if(!cache){cache=new Map();instances.set(batch,cache)}
  if(cache.has(j))return cache.get(j);
  const a=batch.entries,c=Math.cos(a[j+3]),s=Math.sin(a[j+3]);
  const src=geometry.getAttribute('position').array,pos=new Float32Array(src.length);
  for(let i=0;i<src.length;i+=3){
    const x=src[i]*a[j+4],y=src[i+1]*a[j+5];
    pos[i]=a[j]+x*c-y*s;
    pos[i+1]=a[j+1]+x*s+y*c;
    pos[i+2]=a[j+2]+src[i+2]*a[j+6];
  }
  const b=new T.Box3().setFromArray(pos);
  const out=chunks({idx:geometry.index.array,pos,b:[...b.min,...b.max]});
  cache.set(j,out);
  return out;
}

// Test only the short path actually travelled by the eye. In particular,
// the orbit pivot may be inside a display case, chair or wall. Sweeping
// from that pivot would pull the eye into the object on the first drag.
export function roomOrbit(db){
  const box=new T.Box3(),swept=new T.Box3(),sphereBox=new T.Box3();
  const tri=new T.Triangle(),p=new T.Vector3(),step=new T.Vector3(),eye=new T.Vector3();
  const delta=new T.Vector3(),radial=new T.Vector3(),candidate=[];
  const {a,b,c}=tri;
  const buildings=new Map();
  let seen=0;
  db.onUnload=()=>{buildings.clear();candidate.length=0;seen=0};
  function collect(group){
    const data=group.bounds;
    for(let k=0;k<data.length;k+=6){
      box.min.fromArray(data,k);box.max.fromArray(data,k+3);
      if(swept.intersectsBox(box))candidate.push(group,k);
    }
  }
  function gather(mode){
    while(seen<db.meshes.length){
      const mesh=db.meshes[seen++],key=mesh.userData.k;
      if(!key)continue;
      if(!buildings.has(key))buildings.set(key,[]);
      buildings.get(key).push(mesh);
    }
    candidate.length=0;
    for(const obj of buildings.get(mode.key)||[]){
      const r=obj.userData;
      if(r.proxy||r.move||r.glass||r.relief||r.micro||r.foliage||r.b[2]>mode.cut)continue;
      if(r.era&&(r.era>0?r.era!==mode.era:-r.era===mode.era))continue;
      if(!swept.intersectsBox(obj.geometry.boundingBox))continue;
      collect(chunks(r));
    }
    for(const batch of db.batches){
      if(batch.r.k!==mode.key||!furniture.has(batch.r.l)||!swept.intersectsBox(batch.cull))continue;
      const geo=batch.slots[0]?.geometry;
      if(!geo)continue;
      const a=batch.entries,{min,max}=swept,{radius,center}=geo.boundingSphere;
      const margin=radius+center.length();
      for(let j=0;j<a.length;j+=7){
        const m=margin*Math.max(Math.abs(a[j+4]),Math.abs(a[j+5]),Math.abs(a[j+6]));
        if(a[j]<min.x-m||a[j]>max.x+m||a[j+1]<min.y-m||a[j+1]>max.y+m||
           a[j+2]<min.z-m||a[j+2]>max.z+m)continue;
        collect(placed(batch,geo,j));
      }
    }
  }
  function separate(radius,cut){
    sphereBox.min.copy(eye).addScalar(-radius);
    sphereBox.max.copy(eye).addScalar(radius);
    let contacts=0;
    for(let n=0;n<candidate.length;n+=2){
      const {bounds:data,order,ix,p:v}=candidate[n],k=candidate[n+1];
      box.min.fromArray(data,k);box.max.fromArray(data,k+3);
      if(!sphereBox.intersectsBox(box))continue;
      const i=k/6*span,end=Math.min(i+span,order.length);
      for(let q=i;q<end;q++){
        const j=3*order[q];
        a.fromArray(v,3*ix[j]);b.fromArray(v,3*ix[j+1]);c.fromArray(v,3*ix[j+2]);
        tri.closestPointToPoint(eye,p);
        if(p.z>cut)continue;
        delta.subVectors(eye,p);
        const d2=delta.lengthSq();
        if(!(d2>1e-13&&d2<radius*radius))continue;
        eye.addScaledVector(delta,radius/Math.sqrt(d2)-1);
        contacts++;
      }
    }
    return contacts;
  }
  // Avoid ending a drag with a chair back filling the viewport. Only
  // protect a sight line that was clear at the start. A pre-existing
  // obstruction must never prevent a user from turning away.
  const sight=new T.Ray(),aim=new T.Vector3(),part=new T.Vector3();
  function blockedRay(from,cut,side=0){
    sight.origin.copy(from);sight.direction.subVectors(aim,from);
    const len=sight.direction.length();
    if(len<.86)return false;
    sight.direction.multiplyScalar(1/len);
    if(side){
      // Guard a small part of the lower central field at close range.
      // The centre ray alone can slip between two adjacent chair backs.
      const u=sight.direction,scale=side*.161;
      u.set(u.x+u.y*scale,u.y-u.x*scale,u.z-.103).normalize();
    }
    const test=Math.min(side?1.64:8,len*.685);
    const region=sphereBox.makeEmpty().expandByPoint(from).expandByPoint(sight.at(test,p));
    for(let n=0;n<candidate.length;n+=2){
      const {bounds:data,order,ix,p:v}=candidate[n],k=candidate[n+1];
      box.min.fromArray(data,k);box.max.fromArray(data,k+3);
      if(!region.intersectsBox(box)||!sight.intersectsBox(box))continue;
      const i=k/6*span,end=Math.min(i+span,order.length);
      for(let q=i;q<end;q++){
        const j=3*order[q];
        a.fromArray(v,3*ix[j]);b.fromArray(v,3*ix[j+1]);c.fromArray(v,3*ix[j+2]);
        if(sight.intersectTriangle(a,b,c,false,p)&&p.z<=cut&&p.distanceToSquared(from)<test*test)return true;
      }
    }
    return false;
  }
  function obscured(from,cut){
    if(blockedRay(from,cut))return 2;
    return +(blockedRay(from,cut,1)||blockedRay(from,cut,-1));
  }
  function clearArc(cur,mode,start){
    if(cur.d<.86)return;
    aim.set(cur.x,cur.y,cur.z);
    swept.expandByPoint(aim);
    gather(mode);
    const level=obscured(eye,mode.cut);
    if(!level||obscured(start,mode.cut)>=level)return;
    // Try the horizontal and vertical components independently before
    // backing up along the last step. Stay on the visible side of the wall.
    part.copy(eye);part.z=start.z;
    if(obscured(part,mode.cut)<level){eye.copy(part);return}
    part.copy(start);part.z=eye.z;
    if(obscured(part,mode.cut)<level){eye.copy(part);return}
    for(const fraction of [.67,.333]){
      part.lerpVectors(start,eye,fraction);
      if(obscured(part,mode.cut)<level){eye.copy(part);return}
    }
    eye.copy(start);
  }
  // Zoom through a gap without letting the shelf at its side cross the
  // centre of the lens. Shorten travel along the original pointer ray.
  // A close-up with an explicitly selected near subject stays unrestricted.
  function clearZoom(cur,mode,start,end){
    if(cur.d<2.7)return;
    radial.set(cur.x,cur.y,cur.z).sub(end);
    if(step.dot(radial)<=0)return;
    aim.copy(eye).add(radial);
    swept.expandByPoint(aim).expandByPoint(part.copy(start).add(radial));
    gather(mode);
    if(!blockedRay(eye,mode.cut))return;
    aim.copy(start).add(radial);
    if(blockedRay(start,mode.cut))return;
    for(const f of [.75,.5,.25]){
      part.lerpVectors(start,eye,f);
      aim.copy(part).add(radial);
      if(!blockedRay(part,mode.cut)){eye.copy(part);return}
    }
    eye.copy(start);
  }
  return function limit(cur,mode,start,end,orbit,zoom=false){
    if(!mode.inside||mode.walk||!mode.key||cur.ortho||cur.d<.24||cur.d>92)return;
    step.subVectors(end,start);
    const length=step.length();
    if(length<1e-7)return;
    const radius=Math.min(.291,Math.max(.036,cur.d*.061));
    const count=Math.min(96,Math.ceil(length/(radius*.55)));
    step.multiplyScalar(1/count);
    swept.makeEmpty().expandByPoint(start).expandByPoint(end).expandByScalar(2*radius);
    gather(mode);
    if(!candidate.length&&!orbit&&!zoom)return;
    eye.copy(start);
    let changed=false;
    for(let j=0;j<count;j++){
      eye.add(step);
      if(separate(radius,mode.cut)){
        changed=true;
        if(!swept.containsPoint(eye)){
          swept.expandByPoint(eye).expandByScalar(2*radius);
          gather(mode);
        }
        separate(radius,mode.cut);
      }
    }
    if(orbit){
      clearArc(cur,mode,start);
      if(!changed&&eye.distanceToSquared(end)<1e-12)return;
      radial.set(cur.x,cur.y,cur.z).sub(eye);
      const d=radial.length();
      if(d>.12){
        cur.d=d;
        cur.az=Math.atan2(-radial.x,radial.y);
        cur.tilt=Math.atan2(-radial.z,Math.hypot(radial.x,radial.y));
        return;
      }
    }
    if(zoom){
      clearZoom(cur,mode,start,end);
      if(eye.distanceToSquared(end)>1e-12)changed=true;
    }
    if(!changed)return;
    cur.x+=eye.x-end.x;cur.y+=eye.y-end.y;cur.z+=eye.z-end.z;
  };
}
