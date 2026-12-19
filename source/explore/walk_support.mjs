// Test-only scene loader for the walking and guided route regressions.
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
const packets=['core','shared','skin','fittings','plants','microPeak',...Object.keys(manifest).filter(k=>k.startsWith('q'))].filter(k=>manifest[k]);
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

export {scene,indoor,directory,loadPackets};
