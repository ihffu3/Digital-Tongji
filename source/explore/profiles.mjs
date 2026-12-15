// Derive stair elevations from plan-view sections of the actual walkable
// meshes. Run with Node 24 after changing floor geometry or route points.
// Pass --write to replace the generated source; otherwise only check it.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {loadPackets} from './walk_support.mjs';
import {createWalker} from './ground.js';
import {routes} from './paths.js';
import {pace,eyeHeight} from './walker_camera.js';

const walker=createWalker(await loadPackets());
const traces={};
const snap=a=>Math.round(1000*a)/1000;
for(const r of routes.filter(q=>q.inside)){
  const params={height:eyeHeight,inside:true,key:r.key,radius:0,era:0};
  const [[x,y,z]]=r.points;
  let p=walker.locate({x,y,z:z+eyeHeight},params);
  assert.ok(p,r.id);
  let at=0;
  const steps=[];
  for(const [x,y,z] of r.points.slice(1)){
    const dx=x-p.x,dy=y-p.y;
    const d=Math.hypot(dx,dy);
    const n=Math.ceil(d/(pace/30));
    for(let i=0;i<n;i++){
      const q=walker.move(p,dx/n,dy/n,params);
      const rise=q.z-p.z;
      if(Math.abs(rise)>.09){
        assert.ok(rise>0&&rise<.24,r.id+' discontinuity');
        steps.push([snap(at+.5*d/n),snap(q.z)]);
      }
      p=q;at+=d/n;
    }
    assert.ok(Math.hypot(p.x-x,p.y-y)<.001&&Math.abs(p.z-z)<.02,'route left the floor '+r.id);
  }
  console.log(r.id,steps.length,'steps, height change',snap(p.z-z),'m');
  assert.equal(steps.length,{library:96,spiral:72,theatre:22}[r.id]);
  traces[r.id]=steps;
}
const text='// Position along the route and floor elevation in metres. See profiles.mjs.\n'+
  'export const contours={\n'+Object.entries(traces).map(([k,v])=>'  '+k+':'+JSON.stringify(v)).join(',\n')+'\n};\n';
const dest=new URL('./contours.js',import.meta.url);
if(process.argv.includes('--write'))await writeFile(dest,text);
else assert.equal((await readFile(dest,'utf8')).replaceAll('\r\n','\n'),text,'Run profiles.mjs --write after floor changes.');
