// Z-up walking on the same triangles that the district renderer uses.
// Foot coordinates are metres. Eye smoothing is deliberately left to the
// camera so interpolation cannot accumulate error on slopes and staircases.
const STEP=.27, DROP=.34, R=.204, TOE=.132, CELL=.43, JOINT=.038;
const PAD=TOE+JOINT, SEARCH=.91;
const WATER=1, FLOOR=2, LAND=4, SHELL=8, BRIDGE=16, ROOM=32, OBSTACLE=64;
// Material indices are packed into the upper byte by observe_export.py.
const nonSolid=new Set([11,14,15,16]);
const props=new Set(['street','cars','bikes','trees','hedges','reading','books','seats','furniture']);
const directions=[[1,0],[0,1],[-1,0],[0,-1]];
const clamp=(a,b,c)=>Math.min(c,Math.max(b,a));
function active(r,m){
  if(r.era&&(r.era>0?r.era!==m.era:-r.era===m.era))return false;
  if(m.isolate&&m.key&&r.k!==m.key&&r.l!=='ground'&&r.l!=='roads')return false;
  if(m.trees===false&&(r.foliage||r.l==='trees'||r.l==='hedges'))return false;
  return !r.proxy&&!r.micro&&!r.relief&&!r.move&&r.l!=='city'&&r.l!=='people'&&r.l!=='slide'&&
    (r.l!=='demo'||m.train)&&!(r.k==='crew'&&r.l==='feature')&&!(r.k==='birds'&&r.l==='fine')&&(!m.cut||r.b[2]<=m.cut);
}

// Each short walk reuses a moving neighbourhood of the source mesh.
// One entry per candidate triangle, referenced by one or several XY bins.
// No per-frame rebuild, no dependency on camera direction or draw ranges.
function neighbourhood(data){
  const stride=17;
  let rows=new Float64Array(512*stride),end=0;
  let ox,oy,lo,hi,side,n,revision,tag;
  const bins=[],objects=[];
  function add(ax,ay,az,bx,by,bz,cx,cy,cz,minX,minY,minZ,maxX,maxY,maxZ,type){
    if(end===rows.length){
      const more=new Float64Array(end*2);more.set(rows);rows=more;
    }
    const i=end;
    rows[i]=ax;rows[i+1]=ay;rows[i+2]=az;
    rows[i+3]=bx;rows[i+4]=by;rows[i+5]=bz;
    rows[i+6]=cx;rows[i+7]=cy;rows[i+8]=cz;
    rows[i+9]=minX;rows[i+10]=minY;rows[i+11]=minZ;
    rows[i+12]=maxX;rows[i+13]=maxY;rows[i+14]=maxZ;
    const u=bx-ax,v=by-ay,s=cx-ax,w=cy-ay,det=u*w-v*s;
    if(det>1e-8&&!(type&(WATER|OBSTACLE))){
      const a=(bz-az)*w-(cz-az)*v,b=u*(cz-az)-s*(bz-az);
      if(a*a+b*b<=.48*det*det)type|=FLOOR;
    }
    rows[i+15]=det;rows[i+16]=type;
    end+=stride;
    const left=Math.max(0,Math.floor((minX-R-ox)/CELL)),right=Math.min(n-1,Math.floor((maxX+R-ox)/CELL));
    const first=Math.max(0,Math.floor((minY-R-oy)/CELL)),last=Math.min(n-1,Math.floor((maxY+R-oy)/CELL));
    for(let y=first;y<=last;y++)for(let x=left;x<=right;x++)bins[y*n+x].push(i);
  }
  function scan(r){
    const p=r.pos,t=r.idx;
    const x0=ox-R,x1=ox+side+R,y0=oy-R,y1=oy+side+R;
    const layer=r.l;
    const kind=layer==='ground'||layer==='roads'?LAND:layer==='bridge'?BRIDGE:
      layer==='building'?SHELL:layer==='inside'?ROOM:0;
    // LOD prefix 6 is ordered by area, independent of the live LOD.
    // Tiny lettering and bolts don't define the navigable outline.
    const stop=r.c?.[6]===undefined?t.length:r.c[6]*3;
    for(let j=0;j<stop;j+=3){
      const a=t[j]*3,b=t[j+1]*3,c=t[j+2]*3;
      const ax=p[a],bx=p[b],cx=p[c];
      const minX=Math.min(ax,bx,cx),maxX=Math.max(ax,bx,cx);
      if(minX>x1||maxX<x0)continue;
      const ay=p[a+1],by=p[b+1],cy=p[c+1];
      const minY=Math.min(ay,by,cy),maxY=Math.max(ay,by,cy);
      if(minY>y1||maxY<y0)continue;
      const az=p[a+2],bz=p[b+2],cz=p[c+2];
      const minZ=Math.min(az,bz,cz),maxZ=Math.max(az,bz,cz);
      if(maxZ<lo||minZ>hi)continue;
      const material=r.col?.[t[j]]>>>24;
      if(nonSolid.has(material))continue;
      const type=material===1||material===13?WATER:
        r.obstacle||r.support?.[t[j]]===0?OBSTACLE:kind;
      add(ax,ay,az,bx,by,bz,cx,cy,cz,minX,minY,minZ,maxX,maxY,maxZ,type);
    }
  }
  function instances(batch){
    const a=batch.entries,g=batch.slots[0]?.geometry;
    if(!g?.boundingBox)return;
    const {min,max}=g.boundingBox;
    const tree=batch.r.l==='trees',pole=batch.r.l==='street'&&max.z>2.7;
    const wide=(max.x-min.x)/2,deep=(max.y-min.y)/2;
    const rad=tree||pole?1:Math.max(Math.abs(max.x),Math.abs(min.x))+Math.max(Math.abs(max.y),Math.abs(min.y));
    for(let j=0;j<a.length;j+=7){
      const z=a[j+2],h=a[j+6],bottom=z+min.z*h,top=z+max.z*h;
      if(top<lo+.22||bottom>hi)continue;
      const x=a[j],y=a[j+1],sx=a[j+4],sy=a[j+5],scale=Math.max(Math.abs(sx),Math.abs(sy));
      const size=rad*scale+R;
      if(x<ox-size||x>ox+side+size||y<oy-size||y>oy+side+size)continue;
      if(tree||pole){
        // Canopies and lamp arms can extend several metres past the stem.
        const trunk=tree?clamp(.115*scale,.055,.318):.097*scale;
        objects.push({x,y,bottom,top,radius:trunk});
      }else{
        const c=Math.cos(a[j+3]),s=Math.sin(a[j+3]);
        const u=(min.x+wide)*sx,v=(min.y+deep)*sy;
        objects.push({x:x+u*c-v*s,y:y+u*s+v*c,bottom,top,
          c,s,rx:wide*Math.abs(sx),ry:deep*Math.abs(sy),radius:0});
      }
    }
  }
  function prepare(x,y,reach,z0,z1,m){
    const version=data.revision??(data.meshes.length+1e6*(data.batches?.length||0));
    const key=[m.era,m.trees,m.cut,m.isolate&&m.key,m.train].join('/');
    if(version===revision&&tag===key&&x-reach>=ox&&x+reach<ox+side&&y-reach>=oy&&y+reach<oy+side&&lo<=z0&&hi>=z1)return;
    revision=version;tag=key;
    n=Math.max(10,Math.ceil(2*(reach+.23)/CELL));
    side=n*CELL;ox=x-side/2;oy=y-side/2;
    lo=z0-.52;hi=z1+.52;
    // Release an unusually dense patch after leaving it. Do not keep
    // per-district copies or a history of visited cells.
    if(rows.length>8192*stride&&end*8<rows.length)rows=new Float64Array(2048*stride);
    bins.length=n*n;
    end=0;objects.length=0;
    for(let j=0;j<n*n;j++){
      if(!bins[j])bins[j]=[];else bins[j].length=0;
    }
    for(const mesh of data.meshes){
      const r=mesh.userData,b=r.b;
      if(b[0]>ox+side+R||b[3]<ox-R||b[1]>oy+side+R||b[4]<oy-R||b[2]>hi||b[5]<lo||!active(r,m))continue;
      scan(r);
    }
    for(const batch of data.batches||[]){
      const r=batch.r;
      if(props.has(r.l)&&active(r,m))instances(batch);
    }
  }
  return {prepare,objects,get rows(){return rows},
    at(x,y){return bins[Math.floor((x-ox)/CELL)+n*Math.floor((y-oy)/CELL)]}};
}


// Clip triangles vertically before testing their XY footprint. This lets a
// walker pass under arches, along sloping banks and beneath stair flights.
// A triangle clipped by a parallel pair of planes has at most five corners.
function clip(src,count,dst,z,above){
  let n=0,a=count-3;
  for(let b=0;b<count;a=b,b+=3){
    const insideA=above?src[a+2]>=z:src[a+2]<=z;
    const insideB=above?src[b+2]>=z:src[b+2]<=z;
    if(insideA!==insideB){
      const t=(z-src[a+2])/(src[b+2]-src[a+2]);
      dst[n++]=src[a]+t*(src[b]-src[a]);
      dst[n++]=src[a+1]+t*(src[b+1]-src[a+1]);
      dst[n++]=z;
    }
    if(insideB){dst[n++]=src[b];dst[n++]=src[b+1];dst[n++]=src[b+2]}
  }
  return n;
}

function contact(patch){
  const a=new Float64Array(18),b=new Float64Array(18);
  const response={x:0,y:0,depth:0};
  function push(u,v,r){
    const d2=u*u+v*v;
    if(d2>=r*r)return;
    const distance=Math.sqrt(d2);
    if(r-distance<=response.depth)return;
    response.depth=r-distance;
    const t=distance>1e-10?(r-distance+.00005)/distance:0;
    response.x=u*t;response.y=v*t;
  }
  function obstacle(x,y,low,high){
    response.depth=response.x=response.y=0;
    for(const o of patch.objects){
      if(o.bottom>high||o.top<low)continue;
      const dx=x-o.x,dy=y-o.y;
      if(o.radius){push(dx,dy,R+o.radius);continue}
      const x0=dx*o.c+dy*o.s,y0=dy*o.c-dx*o.s;
      const u=x0-clamp(x0,-o.rx,o.rx),v=y0-clamp(y0,-o.ry,o.ry);
      push(o.c*u-o.s*v,o.s*u+o.c*v,R);
    }
    const row=patch.rows;
    for(const i of patch.at(x,y)){
      if(row[i+14]<=low||row[i+11]>=high||row[i+9]>x+R||row[i+12]<x-R||
        row[i+10]>y+R||row[i+13]<y-R||row[i+16]===WATER)continue;
      for(let j=0;j<9;j++)a[j]=row[i+j];
      let n=9,poly=a;
      if(row[i+11]<low){n=clip(a,n,b,low,true);poly=b}
      if(row[i+14]>high){
        const dst=poly===a?b:a;
        n=clip(poly,n,dst,high,false);poly=dst;
      }
      let du=0,dv=0,best=Infinity,left=false,right=false;
      for(let u=n-3,v=0;v<n;u=v,v+=3){
        const dx=poly[v]-poly[u],dy=poly[v+1]-poly[u+1];
        const px=x-poly[u],py=y-poly[u+1],cross=px*dy-py*dx;
        if(cross<-1e-10)left=true;
        if(cross>1e-10)right=true;
        const len=dx*dx+dy*dy;
        const t=len>0?clamp((dx*px+dy*py)/len,0,1):0;
        const qx=px-t*dx,qy=py-t*dy,dist=qx*qx+qy*qy;
        if(dist<best){best=dist;du=qx;dv=qy}
      }
      // Vertical faces collapse to a line. Do not classify their extension
      // past a segment endpoint as an interior point.
      if(left!==right&&Math.abs(row[i+15])>1e-10)push(0,0,R);
      else if(best<R*R)push(du,dv,R);
    }
    return response.depth>0?response:null;
  }
  return obstacle;
}

function floorSampler(patch){
  function sample(x,y,low,high,outside){
    const p=patch.rows;
    let best=-Infinity,water=-Infinity,underside=-Infinity,top=-Infinity,room=-Infinity;
    for(const i of patch.at(x,y)){
      const type=p[i+16];
      if(!(type&(FLOOR|WATER|SHELL))||p[i+9]>x||p[i+12]<x||p[i+10]>y||p[i+13]<y||
        (p[i+14]<low&&!(type&SHELL))||(p[i+11]>high&&type!==WATER))continue;
      const det=p[i+15];
      if(Math.abs(det)<1e-10)continue;
      const dx=x-p[i],dy=y-p[i+1];
      const u=(dx*(p[i+7]-p[i+1])-dy*(p[i+6]-p[i]))/det;
      if(u<-.000001||u>1.000001)continue;
      const v=(dy*(p[i+3]-p[i])-dx*(p[i+4]-p[i+1]))/det;
      if(v<-.000001||u+v>1.000001)continue;
      const z=p[i+2]+u*(p[i+5]-p[i+2])+v*(p[i+8]-p[i+2]);
      if(type===WATER){water=Math.max(water,z);continue}
      // A district's closed mass often has a low base beneath the
      // paving. A downward-facing base with no corresponding top must
      // not create a spawn point inside an opaque building.
      if((type&SHELL)&&z<=high){
        if(det<0)underside=Math.max(underside,z);
        else top=Math.max(top,z);
      }
      if(!(type&FLOOR)||z<low||z>high)continue;
      if(type&ROOM)room=Math.max(room,z);
      if(z<best)continue;
      // The visual plinth continues under the lake. Its submerged levels
      // are never walkable, including when the water layer is still loading.
      if(z<-.10&&((type&LAND)||outside&&(type&ROOM)))continue;
      if(outside&&z>.72&&!(type&(LAND|BRIDGE))&&(!(type&SHELL)||z>1.33))continue;
      best=z;
    }
    // Some halls intentionally overlay their room geometry on the
    // architectural envelope. An explicit floor supersedes that shell.
    if(underside>top+.002&&underside<best+STEP+.002&&room<underside)return -Infinity;
    return best>water+.025?best:-Infinity;
  }
  // Narrow expansion joints in modular decks should not trap a walker.
  // Bridge only gaps supported at matching heights on opposite sides.
  return function floor(x,y,low,high,outside=false){
    const z=sample(x,y,low,high,outside);
    if(z!==-Infinity)return z;
    for(let i=0;i<2;i++){
      const dx=i===0?JOINT:0,dy=i===1?JOINT:0;
      const a=sample(x+dx,y+dy,low,high,outside);
      if(a===-Infinity)continue;
      const b=sample(x-dx,y-dy,low,high,outside);
      if(Math.abs(a-b)<.06)return (a+b)/2;
    }
    return -Infinity;
  };
}


// A camera centred over a seating bank can be 4–5 m from the side aisle.
export const landingRadius=inside=>inside?5:4;
export function createWalker(data){
  const patch=neighbourhood(data),floor=floorSampler(patch),hit=contact(patch);
  function supported(x,y,z){
    for(const [dx,dy] of directions)
      if(floor(x+TOE*dx,y+TOE*dy,z-DROP,z+STEP)===-Infinity)return false;
    return true;
  }
  // A tabletop is flat and has headroom, but is an isolated raised
  // surface. Require space for a stride on an elevated landing.
  function landing(x,y,z){
    if(z<=.32)return true;
    let count=0;
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      if(floor(x+.84*Math.cos(a),y+.84*Math.sin(a),z-.51,z+.51)!==-Infinity)count++;
      if(count===4)return true;
    }
    return false;
  }
  function locate(eye,options={}){
    if(!eye||![eye.x,eye.y,eye.z].every(Number.isFinite))return null;
    const {height=1.64,inside=false,radius=landingRadius(inside)}=options;
    if(!Number.isFinite(height)||height<=0)return null;
    const target=eye.z-height;
    const low=inside?target-5.2:-4.3;
    const high=inside?Math.max(target+.48,Math.min(.69,eye.z-.08)):2.65;
    const prepare=(x,y,r)=>patch.prepare(x,y,r+SEARCH,low-.51,high+height+.115,options);
    const check=(x,y)=>{
      const z=floor(x,y,low,high,!inside);
      if(z===-Infinity)return null;
      // An upper tread can sit above the search band, leaving the original
      // slab below a solid bank of seats. Preserve a clear column to the
      // indoor eye as well as clearance for a person at the new position.
      const head=z+height+.115;
      if(hit(x,y,z+STEP+.002,inside?Math.max(head,eye.z):head)||!supported(x,y,z)||!landing(x,y,z))return null;
      return {x,y,z};
    };
    prepare(eye.x,eye.y,0);
    let candidate=check(eye.x,eye.y);
    if(candidate||!(radius>0)||!Number.isFinite(radius))return candidate;
    // Search the immediate vicinity in radial order, finishing at the
    // exact requested radius. A single patch covers the usual 4 m search.
    const range=Math.min(radius,4);
    prepare(eye.x,eye.y,range);
    for(let i=1;i<=Math.ceil(range/.25);i++){
      const d=Math.min(range,i*.25),count=Math.max(8,Math.ceil(2*Math.PI*d/.25));
      for(let j=0;j<count;j++){
        const angle=2*Math.PI*j/count;
        candidate=check(eye.x+d*Math.cos(angle),eye.y+d*Math.sin(angle));
        if(candidate)return candidate;
      }
    }
    if(radius<=4)return null;
    // For a large optional recovery radius, work in 8 m patches. Walking
    // over a long distance or starting over water never creates a map-wide
    // collider cache. Stop once no remaining patch can improve the result.
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const mesh of data.meshes){
      const r=mesh.userData,b=r.b;
      if(b[2]>high||b[5]<low||!active(r,options))continue;
      x0=Math.min(x0,b[0]);x1=Math.max(x1,b[3]);
      y0=Math.min(y0,b[1]);y1=Math.max(y1,b[4]);
    }
    if(x0>x1||y0>y1)return null;
    const left=Math.ceil((x0-eye.x-4)/8),right=Math.floor((x1-eye.x+4)/8);
    const bottom=Math.ceil((y0-eye.y-4)/8),top=Math.floor((y1-eye.y+4)/8);
    const last=Math.max(-left,right,-bottom,top);
    if(!Number.isSafeInteger(last))return null;
    let limit=radius;
    function tile(i,j){
      if(i<left||i>right||j<bottom||j>top)return;
      const cx=i*8,cy=j*8;
      if(Math.hypot(Math.max(0,Math.abs(cx)-4),Math.max(0,Math.abs(cy)-4))>limit)return;
      prepare(eye.x+cx,eye.y+cy,4);
      for(let y=cy-4;y<=cy+4;y+=.25){
        if(Math.abs(y)>limit)continue;
        for(let x=cx-4;x<=cx+4;x+=.25){
          const d2=x*x+y*y;
          if(d2<=16||d2>limit*limit)continue;
          const result=check(eye.x+x,eye.y+y);
          if(result){candidate=result;limit=Math.sqrt(d2)}
        }
      }
    }
    tile(0,0);
    for(let k=Math.max(1,left,-right,bottom,-top);k<=last&&k*8-4<=limit;k++){
      for(let i=Math.max(left,-k);i<=Math.min(right,k);i++){
        tile(i,-k);tile(i,k);
      }
      for(let j=Math.max(bottom,1-k);j<=Math.min(top,k-1);j++){
        tile(-k,j);tile(k,j);
      }
    }
    return candidate;
  }
  function move(foot,dx,dy,options={}){
    if(!foot||![foot.x,foot.y,foot.z,dx,dy].every(Number.isFinite))return foot;
    const {height=1.64}=options;
    if(!Number.isFinite(height)||height<=0)return foot;
    let {x,y,z}=foot;
    const distance=Math.hypot(dx,dy);
    if(!distance)return {x,y,z};
    // Even a long frame crosses no more than half the body radius before
    // another collision test. Resolve contacts along their own normals.
    const count=Math.ceil(distance/.083),sx=dx/count,sy=dy/count;
    const reach=distance/count+.0005;
    let shore=false;
    function tryStep(u,v){
      let xx=x+u,yy=y+v;
      for(let j=0;j<5;j++){
        const zz=floor(xx,yy,z-DROP,z+STEP);
        if(zz===-Infinity){shore=true;return false}
        const contact=hit(xx,yy,zz+STEP+.002,zz+height+.115);
        if(!contact){
          if(!supported(xx,yy,zz)){shore=true;return false}
          if((xx-x)*sx+(yy-y)*sy<1e-10)return false;
          x=xx;y=yy;z=zz;
          return true;
        }
        xx+=contact.x;yy+=contact.y;
        if((xx-x)**2+(yy-y)**2>reach*reach)return false;
      }
      return false;
    }
    for(let i=0;i<count;i++){
      patch.prepare(x,y,PAD+reach,z-2*DROP,z+STEP+height+.115,options);
      shore=false;
      if(tryStep(sx,sy))continue;
      if(shore&&sx&&sy){
        const alongX=Math.abs(sx)>Math.abs(sy);
        if(alongX?tryStep(sx,0)||tryStep(0,sy):tryStep(0,sy)||tryStep(sx,0))continue;
      }
      if(!tryStep(.5*sx,.5*sy))break;
    }
    return {x,y,z};
  }
  return {locate,move};
}
