// Offline transfer. Decode the next tile in parallel on capable desktops.
// Script tags work when the project is opened by double click via file://.
const modelDir=__BUCKET__;
const inflight=new Map();
export function script(name){
  return new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.onload=()=>{tag.remove();resolve()};
    tag.onerror=()=>{tag.remove();reject(new Error('无法读取 '+name))};
    const files=globalThis.CAMPUS?.files;
    tag.src=files?files['model/'+name+'.js']:modelDir+name+'.js';
    document.head.append(tag);
  });
}
// Older engines lack Uint8Array.fromBase64. Avoid building a temporary
// JavaScript array with millions of one-character elements for each tile.
export function from64(source){
  if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(source);
  const raw=atob(source),out=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
  return out;
}
function decoder(binary){
  // Give each connected opaque window one lighting state. No extra vertex
  // attributes: this byte stores opacity only on transparent (kind 8) panes.
  // Continuous curtain walls retain a coarser analytic floor pattern.
  function windowLights(r){
    const {pos,col,idx,surf}=r;
    const link=new Int32Array(col.length);
    function root(i){
      let j=i;
      while(link[j]>0)j=link[j]-1;
      while(i!==j){const next=link[i]-1;link[i]=j+1;i=next}
      return j;
    }
    for(let t=0;t<idx.length;t+=3){
      if((col[idx[t]]>>>24)!==2)continue;
      let a=root(idx[t]);
      for(let k=1;k<=2;k++){
        const b=root(idx[t+k]);
        if(a!==b){link[Math.max(a,b)]=Math.min(a,b)+1;a=Math.min(a,b)}
      }
    }
    const lo=new Float32Array(pos.length),hi=new Float32Array(pos.length);
    const seed=new Uint8Array(col.length);
    for(let i=0;i<col.length;i++){
      if((col[i]>>>24)!==2)continue;
      const j=root(i),a=3*i,b=3*j;
      for(let k=0;k<3;k++){
        const p=pos[a+k];
        if(i===j)lo[b+k]=hi[b+k]=p;
        else{
          if(p<lo[b+k])lo[b+k]=p;
          if(p>hi[b+k])hi[b+k]=p;
        }
      }
    }
    for(let i=0;i<col.length;i++){
      if((col[i]>>>24)!==2)continue;
      const j=link[i]?link[i]-1:i;
      if(i===j){
        const b=3*j,dx=hi[b]-lo[b],dy=hi[b+1]-lo[b+1],dz=hi[b+2]-lo[b+2];
        if(dz<5.21&&dx*dx+dy*dy<42.){
          const x=Math.round((hi[b]+lo[b])/11),y=Math.round((hi[b+1]+lo[b+1])/11);
          const floor=Math.floor((hi[b+2]+lo[b+2])*.125+.021);
          let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(floor,83492791);
          h=Math.imul(h^(h>>>16),1597334677);
          const zone=(h>>>16)%211;
          seed[j]=1+zone+((i*3631>>>6)%32);
          if(dz<.44)seed[j]=1;
        }
      }
      surf[i]=(surf[i]&0xffffff)|(seed[j]<<24);
    }
  }
  // The packet decoder already runs in a worker when supported. Accumulate
  // area-weighted vertex normals there, before transferring this same buffer
  // to the scene. Use the same winding and Float32 rounding as the renderer.
  function addCurves(r,list){
    const crystal=r.k==='25'&&r.l==='inside'&&r.col.some(c=>(c>>>24)===17);
    if(!(crystal||r.l==='people'||r.micro||r.k==='birds'&&r.l==='fine'||r.k==='peak'&&r.a?.includes('孔洞')))return;
    const p=r.pos,t=r.idx,n=r.curveNormal=new Float32Array(p.length);
    for(let j=0;j<t.length;j+=3){
      const a=t[j]*3,b=t[j+1]*3,c=t[j+2]*3;
      const x=p[c]-p[b],y=p[c+1]-p[b+1],z=p[c+2]-p[b+2];
      const u=p[a]-p[b],v=p[a+1]-p[b+1],w=p[a+2]-p[b+2];
      const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
      n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz;
      n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz;
      n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz;
    }
    for(let i=0;i<n.length;i+=3){
      // Flat exhibition panels share a mesh with the curved NaCl model.
      if(crystal&&(r.col[i/3]>>>24)!==17){n[i]=n[i+1]=n[i+2]=0;continue}
      const x=n[i],y=n[i+1],z=n[i+2];
      const s=1/(Math.sqrt(x*x+y*y+z*z)||1);
      n[i]=x*s;n[i+1]=y*s;n[i+2]=z*s;
    }
    list.push(n.buffer);
  }

  let rgb,extra;
  async function decode(id,packed,colors){
    const bytes=binary(packed);
    const unzip=new DecompressionStream('gzip');
    // Pass the bytes directly to the stream. Large standalone galleries
    // can fill Chrome's blob storage before the first model packet arrives.
    const stream=new Response(bytes).body.pipeThrough(unzip);
    const buf=await new Response(stream).arrayBuffer();
    const d=new DataView(buf),src=new Uint8Array(buf);
    const size=d.getUint32(0,true);
    const meta=JSON.parse(new TextDecoder().decode(src.subarray(4,size+4)));
    if(id!==meta.key||meta.version!==3)throw Error('不兼容的三维数据版本');
    if(meta.palette){
      const rgba=(a,b,c,t)=>a|(b<<8)|(c<<16)|(t<<24);
      rgb=meta.palette.map(a=>rgba(a[0],a[1],a[2],a[3]));
      extra=meta.palette.map(a=>rgba(a[4],a[5],a[6],a[7]));
      delete meta.palette;
      meta.colors=[rgb,extra];
    }else if(!rgb&&colors){[rgb,extra]=colors}
    if(!rgb)throw Error('请先载入基础数据');
    const list=[];
    let pos=size+4;
    const xyzInv=1/meta.scale;
    function unpack(out,stride,k,n,factor){
      if(pos+4*n>src.length)throw Error('文件不完整');
      let v=0;
      for(let i=pos;i<pos+n;++i){
        v+=src[i]|(src[i+n]<<8)|(src[i+2*n]<<16)|(src[i+3*n]<<24);
        out[k]=v*factor;k+=stride;
      }
      pos+=4*n;
    }
    for(const r of meta.meshes){
      if(r.points){
        r.transforms=new Float32Array(buf.slice(pos,pos+28*r.points));pos+=28*r.points;
        list.push(r.transforms.buffer);
      }else{
        const n=r.n;
        const p=r.pos=new Float32Array(n*3);
        for(let j=0;j<3;++j)unpack(p,3,j,n,(r.micro||r.relief)?xyzInv/64:xyzInv);
        let windows=false;
        // Optional support mask for a mesh that mixes stairs and furniture.
        // Vertices are already split by material in the packed geometry.
        const treads=r.treads?(r.support=new Uint8Array(n)):null;
        if(treads)list.push(treads.buffer);
        const c=r.col=new Uint32Array(n),s=r.surf=new Uint32Array(n);
        for(let j=0;j<n;++j){
          const mat=d.getUint16(pos,true);pos+=2;
          c[j]=rgb[mat];s[j]=extra[mat];
          if(treads)treads[j]=+r.treads.includes(mat);
          if((c[j]>>>24)===2)windows=true;
        }
        const idx=r.idx=n<65535?new Uint16Array(r.t*3):new Uint32Array(r.t*3);
        unpack(idx,1,0,r.t*3,1);
        if(windows&&!r.proto)windowLights(r);
        addCurves(r,list);
        list.push(p.buffer,c.buffer,s.buffer,idx.buffer);
      }
    }
    if(pos!==src.length)throw Error('文件长度不符');
    return {meta,list};
  }
  return decode;
}
function respond(create,binary){
  const go=create(binary);
  self.onmessage=async e=>{
    const {id,packed,colors}=e.data;
    try{const {meta,list}=await go(id,packed,colors);self.postMessage({id,meta},list)}
    catch(err){self.postMessage({id,error:String(err)})}
  };
}
export class Packets{
  constructor(){
    this.cache=new Map();
    this.decode=decoder(from64);
    this.pool=[];
    if(window.Worker){
      const paired=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia('(pointer:coarse)').matches;
      const body=new Blob(['(',respond.toString(),')(',decoder.toString(),',',from64.toString(),')'],{type:'text/javascript'});
      const url=URL.createObjectURL(body);
      try{
        for(let i=0;i<(paired?2:1);i++){
          const worker=new Worker(url);
          this.pool.push(worker);
          worker.onmessage=({data})=>this.done(data);
          worker.onerror=()=>{
            this.pool=this.pool.filter(w=>w!==worker);
            worker.terminate();
            for(const [id,p]of inflight)if(p.worker===worker)this.fallback(id,p.packed);
          };
        }
      }catch{/* A restrictive browser can still read the data locally. */}
      finally{URL.revokeObjectURL(url)}
    }
    window.JD_BUFFER=(id,packed)=>{
      const item=inflight.get(id);
      if(!item)return;
      item.packed=packed;
      const taken=Array.from(inflight.values(),p=>p.worker);
      const worker=this.pool.find(w=>!taken.includes(w))||this.pool[0];
      if(worker){
        item.worker=worker;
        worker.postMessage({id,packed,colors:this.colors});
      }
      else this.fallback(id,packed);
    };
  }
  async start(){
    await script('manifest');
    this.manifest=window.JD_MANIFEST.groups;
    return this.load('core');
  }
  async fallback(id,packed){
    try{const {meta}=await this.decode(id,packed,this.colors);this.done({id,meta})}
    catch(e){this.done({id,error:String(e)})}
  }
  done({id,meta,error}){
    const item=inflight.get(id);
    if(!item)return;
    inflight.delete(id);
    if(error){this.cache.delete(id);item.reject(new Error(error))}
    else{
      // A worker may stop after the core has loaded. Retain the tiny
      // palette so that subsequent tiles can also decode on the main thread.
      if(meta.colors){this.colors=meta.colors;delete meta.colors}
      item.resolve(meta);
    }
  }
  prepare(id){
    // One item ahead, never a queue of large inflated geometry packets.
    // The main thread continues to install them in camera priority order.
    if(id&&this.pool.length>1&&inflight.size<2&&!this.cache.has(id))this.load(id).catch(()=>{});
  }
  load(id){
    if(this.cache.has(id))return this.cache.get(id);
    const p=new Promise((resolve,reject)=>{
      if(!this.manifest?.[id])return reject(new Error('未找到三维分区 '+id));
      inflight.set(id,{resolve,reject});
      script(id).catch(e=>this.done({id,error:e.message}));
    });
    this.cache.set(id,p);
    return p;
  }
}
export function getSurfaces(){
  return new Promise((resolve,reject)=>{
    window.JD_TEXTURES=arr=>{delete window.JD_TEXTURES;resolve(arr)};
    script('surface').catch(reject);
  });
}
