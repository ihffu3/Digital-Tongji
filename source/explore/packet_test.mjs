// Compare the complete decoded viewer input including each old prototype ID.
// node source/explore/packet_test.mjs <baseline folder> <candidate folder>
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const source=await readFile(new URL('./loader.js',import.meta.url),'utf8');
const code="const __BUCKET__='';\n"+source+"\nexport {decoder};";
const {decoder,from64}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const sha=x=>createHash('sha256').update(x).digest('hex');
function signature(r){
  const hash=createHash('sha256');
  for(const key of ['pos','idx','col','surf','support','curveNormal','transforms']){
    if(r[key])hash.update(key).update(r[key]);
  }
  return hash.digest('hex');
}
async function snapshot(dir,verify){
  const load=id=>readFile(join(dir,id+'.js'),'utf8');
  const manifest=JSON.parse((await load('manifest')).split('=',2)[1].trim().slice(0,-1));
  const decode=decoder(from64),models=new Map(),rows=[],assets=new Set(),unique=new Set();
  let proxies=0,copies=0,faces=0,meshes=0,trees=0,colors,lamps,binaries=0;
  const keys=Object.keys(manifest.groups);
  for(const id of ['core',...keys.filter(k=>k!=='core')]){
    const text=await load(id),b64=text.split('"').at(-2),packed=Buffer.from(b64,'base64');
    const entry=manifest.groups[id];
    assert.equal(sha(packed).slice(0,16),entry.sha,id);
    if(verify&&process.argv.includes('--binary')){
      const gzip=await readFile(join(dir,id+'.bin.gz'));
      assert.ok(gzip.equals(packed),id+' binary mismatch');
      binaries++;
    }
    const {meta}=await decode(id,b64);
    if(id==='core'){
      colors=sha(JSON.stringify(meta.colors));
      lamps=sha(JSON.stringify([meta.lamps,meta.extras,meta.mirrors,meta.texnames]));
    }
    let physical=0;
    for(const r of meta.meshes){
      if(r.ref===undefined)physical+=r.t||0;
      if(r.proxy){proxies++;continue}
      if(r.ref!==undefined)copies++;
      const digest=signature(r);
      if(r.proto){
        if(verify){
          assert(!unique.has(digest),'duplicate mesh '+r.a);
          assert(id!=='lives'||r.l!=='fringe','misplaced tree');
        }
        unique.add(digest);
        for(const key of [r.proto,...r.aliases||[]]){
          assert(!models.has(key),'duplicate slot '+key);
          models.set(key,[digest,r.b,r.t]);faces+=r.t;
        }
      }else{
        if(verify&&/^q/.test(id)){
          assert(!(r.k==='birds'&&r.l==='fine'||r.k==='peak'&&(r.micro||r.a.includes('孔洞'))),r.a);
        }
        if(r.l==='fringe')trees+=r.points||0;
        if(r.assets)for(const key of r.assets)assets.add(key);
        faces+=r.t||0;meshes++;
        const data={};
        for(const k of Object.keys(r).sort()){
          if(!ArrayBuffer.isView(r[k])&&!['ref','origin','linear'].includes(k))data[k]=r[k];
        }
        rows.push(sha(JSON.stringify(data)+digest));
      }
    }
    assert.equal(physical,entry.faces,'face inventory '+id);
  }
  if(verify)assert(copies>=8);
  for(const key of assets)assert(models.has(key),'missing placement slot '+key);
  console.log('Scanned',dir,{packets:keys.length,binaries,meshes,slots:models.size,unique:unique.size,trees,copies,proxies,faces});
  return {rows:rows.sort(),models,colors,lamps,faces};
}
const [oldPath,newPath]=process.argv.slice(2);
assert(oldPath&&newPath,'Expected baseline and staged model directories');
const before=await snapshot(oldPath,false);
const after=await snapshot(newPath,true);
for(const field of ['colors','lamps','faces','models','rows']){
  assert.deepEqual(after[field],before[field],field+' differs');
  console.log('PASS',field);
}
console.log('PASS all placement transforms, geometry, materials, triangle order and LOD masks match');
