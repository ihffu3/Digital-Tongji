import * as T from 'three';

// Find visible window planes and water on a low-resolution screen grid.
// A cell keeps the closest surface in reciprocal depth. Large opaque
// triangles mask panes behind ceilings, walls and paved courtyards.
// No WebGL readback, picking ray per window, or extra per-window draw call.
const cols=48,rows=28,cells=cols*rows;
const walls=new Set(['building','inside','trim','fine','feature','bridge','sports','slide']);
const shores=new Set(['ground','inside','feature','roads']);
const cache=new WeakMap();

function indexFor(r){
  let data=cache.get(r);
  if(data)return data;
  const list=[],ix=r.idx,col=r.col,v=r.pos;
  const glass=walls.has(r.l),water=shores.has(r.l);
  const threshold=r.l==='ground'?60:r.l==='inside'?.088:.285;
  for(let k=0;k<ix.length;k+=3){
    const tag=col[ix[k]]>>>24;
    if(tag===2||tag===8){
      if(glass)list.push(k*4+1);
      continue;
    }
    if(tag===1||tag===13){
      if(water)list.push(k*4+(tag===1?2:3));
      continue;
    }
    if(r.glass||tag===3||tag===11||tag===19)continue;
    const i=3*ix[k],j=3*ix[k+1],t=3*ix[k+2];
    const a=v[j]-v[i],b=v[j+1]-v[i+1],c=v[j+2]-v[i+2];
    const x=v[t]-v[i],y=v[t+1]-v[i+1],z=v[t+2]-v[i+2];
    const X=b*z-c*y,Y=c*x-a*z,Z=a*y-b*x;
    if(X*X+Y*Y+Z*Z>threshold)list.push(k*4);
  }
  data=new Uint32Array(list);
  cache.set(r,data);
  return data;
}

export function surfaceFinder(){
  const mat=new T.Matrix4(),local=new T.Matrix4();
  const depth=new Float32Array(cells),hits=new Int32Array(cells);
  const faces=[],owner=[];
  const point=new T.Vector3(),edge=new T.Vector3(),normal=new T.Vector3(),v=new T.Vector3();
  const X=new Float64Array(3),Y=X.slice(),Z=X.slice();
  const x=new Float64Array(5),y=x.slice(),w=x.slice();
  const planes=[];
  function vertex(j,a,b,c){
    const d=w[j]=1/c;
    x[j]=(1+a*d)*cols*.5-.5;
    y[j]=(1+b*d)*rows*.5-.5;
  }
  function clip(near){
    let n=0;
    for(let i=2,j=0;j<3;i=j++){
      const a=Z[i]>near,b=Z[j]>near;
      if(a!==b){
        const t=(near-Z[i])/(Z[j]-Z[i]);
        vertex(n++,X[i]+t*(X[j]-X[i]),Y[i]+t*(Y[j]-Y[i]),near);
      }
      if(b)vertex(n++,X[j],Y[j],Z[j]);
    }
    return n;
  }
  function raster(obj,id,type,a,b){
    const x0=Math.max(0,Math.ceil(Math.min(x[0],x[a],x[b]))),x1=Math.min(cols-1,Math.floor(Math.max(x[0],x[a],x[b])));
    if(x1<x0)return;
    const y0=Math.max(0,Math.ceil(Math.min(y[0],y[a],y[b]))),y1=Math.min(rows-1,Math.floor(Math.max(y[0],y[a],y[b])));
    if(y1<y0)return;
    const ax=x[a]-x[0],ay=y[a]-y[0],bx=x[b]-x[0],by=y[b]-y[0];
    const area=ax*by-ay*bx;
    if(Math.abs(area)<.003)return;
    const inv=1/area;
    let stamp=-1-type;
    for(let iy=y0;iy<=y1;iy++)for(let ix=x0;ix<=x1;ix++){
      const dx=ix-x[0],dy=iy-y[0],i=(dx*by-dy*bx)*inv,j=(ax*dy-ay*dx)*inv;
      if(i<0||j<0||i+j>1)continue;
      const pix=iy*cols+ix,z=w[0]*(1-i-j)+w[a]*i+w[b]*j;
      if(z<=depth[pix])continue;
      if(stamp===-2){
        stamp=faces.length;faces.push(id);owner.push(obj);
      }
      hits[pix]=stamp;depth[pix]=z;
    }
  }
  function cover(obj,el,near,cap,waterOnly){
    const r=obj.userData,ix=r.idx,p=r.pos,items=indexFor(r),limit=obj.geometry.drawRange.count;
    for(let k=0;k<items.length;k++){
      const code=items[k],id=code>>>2,type=code&3;
      if(id>=limit)break;
      if(waterOnly&&type<2)continue;
      let outside=31;
      for(let j=0;j<3;j++){
        const i=3*ix[id+j],a=p[i],b=p[i+1],c=p[i+2];
        const z=Z[j]=el[3]*a+el[7]*b+el[11]*c+el[15];
        const sx=X[j]=el[0]*a+el[4]*b+el[8]*c+el[12];
        const sy=Y[j]=el[1]*a+el[5]*b+el[9]*c+el[13];
        outside&=(z<=near?1:0)|(sx< -z?2:0)|(sx>z?4:0)|(sy< -z?8:0)|(sy>z?16:0);
      }
      if(outside||type<2&&Math.min(Z[0],Z[1],Z[2])>cap*1.814)continue;
      if(Math.min(Z[0],Z[1],Z[2])<=near){
        const n=clip(near);
        if(n<3)continue;
        if(n===4)raster(obj,id,type,2,3);
      }else{
        for(let j=0;j<3;j++)vertex(j,X[j],Y[j],Z[j]);
      }
      raster(obj,id,type,1,2);
    }
  }
  function find(cam,meshes,cap){
    const eye=cam.position;
    mat.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    depth.fill(0);hits.fill(-1);
    faces.length=0;owner.length=0;
    for(const obj of meshes){
      if(!obj.visible)continue;
      const r=obj.userData,g=obj.geometry;
      if(!(walls.has(r.l)||shores.has(r.l))||r.micro||r.relief)continue;
      g.boundingBox.clampPoint(eye,v);
      const distant=!r.move&&v.distanceToSquared(eye)>cap*cap;
      if(distant&&!shores.has(r.l))continue;
      const m=r.move?local.multiplyMatrices(mat,obj.matrixWorld):mat;
      cover(obj,m.elements,cam.near,cap,distant);
    }
    planes.length=0;
    let water=0,pool=0;
    for(let slot=0;slot<cells;slot++){
      const hit=hits[slot];
      if(hit<0){
        if(hit===-3)water++;
        if(hit===-4)pool++;
        continue;
      }
      const obj=owner[hit],r=obj.userData,p=r.pos,I=r.idx,n=faces[hit];
      point.fromArray(p,3*I[n]);
      edge.fromArray(p,3*I[n+1]).sub(point);
      normal.fromArray(p,3*I[n+2]).sub(point).cross(edge);
      if(normal.lengthSq()<1e-7)continue;
      normal.normalize();
      if(r.move)point.add(obj.position);
      let d=normal.dot(v.subVectors(eye,point));
      if(d<0){normal.negate();d=-d}
      if(d<.125||d>cap||Math.abs(normal.z)>.8)continue;
      const dx=(slot%cols+.5)/cols-.5,dy=(Math.floor(slot/cols)+.5)/rows-.5;
      // A close tilted sash can be the subject even when the portrait
      // viewport includes several full storeys above and below it.
      const d2=dx*dx+dy*dy;
      const weight=1/(1+10*d2)+3.2*Math.exp(-65*d2);
      let face=null;
      for(const f of planes){
        if(normal.dot(f.axis)>.99996&&Math.abs(f.axis.dot(point)+f.w)<.19){face=f;break}
      }
      if(!face){
        face={axis:normal.clone(),w:-normal.dot(point),score:0,d,key:r.k};
        planes.push(face);
      }
      face.score+=weight;
    }
    let best=null,score=0;
    for(const f of planes){
      const s=f.score*(1-Math.min(.74,Math.max(0,f.d-33)/(cap-28)));
      if(s>score){score=s;best=f}
    }
    if(score>7)best.strength=Math.min(1,(score-7)/20);
    // Do not keep the last pass's source meshes alive after tile eviction.
    owner.length=faces.length=0;
    return {pane:score>7?best:null,water,pool};
  }
  return find;
}
