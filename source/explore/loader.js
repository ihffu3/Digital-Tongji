// Offline transfer. A single worker decompresses independent geometry packets.
// Script tags work when the project is opened by double click via file://.
const modelDir=__BUCKET__;
const inflight=new Map();
export function script(name){
  return new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.onload=()=>{tag.remove();resolve()};
    tag.onerror=()=>{tag.remove();reject(new Error('无法读取 '+name))};
    tag.src=modelDir+name+'.js';document.head.append(tag);
  });
}
function decoder(){
  let rgb,extra;
  async function decode(id,packed){
    const bytes=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(packed):Uint8Array.from(atob(packed),c=>c.charCodeAt(0));
    const unzip=new DecompressionStream('gzip');
    const buf=await new Response(new Blob([bytes]).stream().pipeThrough(unzip)).arrayBuffer();
    const d=new DataView(buf),src=new Uint8Array(buf);
    const size=d.getUint32(0,true);
    const meta=JSON.parse(new TextDecoder().decode(src.subarray(4,size+4)));
    if(id!==meta.key||meta.version!==3)throw Error('不兼容的三维数据版本');
    if(meta.palette){
      const rgba=(a,b,c,t)=>a|(b<<8)|(c<<16)|(t<<24);
      rgb=meta.palette.map(a=>rgba(a[0],a[1],a[2],a[3]));
      extra=meta.palette.map(a=>rgba(a[4],a[5],a[6],a[7]));
      delete meta.palette;
    }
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
        const c=r.col=new Uint32Array(n),s=r.surf=new Uint32Array(n);
        for(let j=0;j<n;++j){
          const mat=d.getUint16(pos,true);pos+=2;
          c[j]=rgb[mat];s[j]=extra[mat];
        }
        const idx=r.idx=n<65535?new Uint16Array(r.t*3):new Uint32Array(r.t*3);
        unpack(idx,1,0,r.t*3,1);
        list.push(p.buffer,c.buffer,s.buffer,idx.buffer);
      }
    }
    if(pos!==src.length)throw Error('文件长度不符');
    return {meta,list};
  }
  return decode;
}
function respond(create){
  const go=create();
  self.onmessage=async e=>{
    const {id,packed}=e.data;
    try{const {meta,list}=await go(id,packed);self.postMessage({id,meta},list)}
    catch(err){self.postMessage({id,error:String(err)})}
  };
}
export class Packets{
  constructor(){
    this.cache=new Map();
    this.decode=decoder();
    if(window.Worker){
      try{
        const url=URL.createObjectURL(new Blob(['(',respond.toString(),')(',decoder.toString(),')'],{type:'text/javascript'}));
        this.worker=new Worker(url);
        URL.revokeObjectURL(url);
        this.worker.onmessage=({data})=>this.done(data);
        this.worker.onerror=()=>{
          this.worker?.terminate();this.worker=null;
          for(const [id,p]of inflight)this.fallback(id,p.packed);
        };
      }catch{this.worker=null}
    }
    window.JD_BUFFER=(id,packed)=>{
      const item=inflight.get(id);
      if(!item)return;
      item.packed=packed;
      if(this.worker)this.worker.postMessage({id,packed});
      else this.fallback(id,packed);
    };
  }
  async start(){
    await script('manifest');
    this.manifest=window.JD_MANIFEST.groups;
    return this.load('core');
  }
  async fallback(id,packed){
    try{const {meta}=await this.decode(id,packed);this.done({id,meta})}
    catch(e){this.done({id,error:String(e)})}
  }
  done({id,meta,error}){
    const item=inflight.get(id);
    if(!item)return;
    inflight.delete(id);
    if(error){this.cache.delete(id);item.reject(new Error(error))}
    else item.resolve(meta);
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
