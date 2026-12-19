"""Offline Edge tests of packet demand, disposal, route pins and rematerialization."""
from playwright.sync_api import sync_playwright
from gestures import url,work,check,prepare,view,after,same,report
import json,sys

def micro(p):
    requests=[]
    p.on('request',lambda r:requests.append(r.url.split('/')[-1]) if '/micro' in r.url else None)
    prepare(p)
    for n in (26,411,488):
        view(p,n)
    E=p.evaluate
    check('no macro request at distant cameras',not requests,requests[:])
    # The normal cell can be nearby even when the subject is far away.
    for key,cell in [('6','q31'),('13','q33')]:
        got=E("""async ([key,cell])=>{
            const e=inspect3D,d=e.data;
            const v=Object.values(CAMPUS.views).find(v=>v.site===key&&v.eye[2]<18);
            if(!v)return false;
            e.shoot(v,false,true);await e.idle();
            return d.loaded.has(cell);
        }""",[key,cell])
        check('ordinary '+cell+' independent',got and not requests,[got,requests[:]])
    for n,packet,limit in [(381,'microBirds',1.3),(389,'microPeak',.16)]:
        f=view(p,n)
        info=E("""async packet=>{
            const e=inspect3D,d=e.data,hit=e.hit(),focus=e.aperture(e.frame().width/2,e.frame().height/2);
            await e.idle();
            const count=d.packs.get(packet)?.filter(o=>o.visible).length;
            const ghosts=d.meshes.filter(o=>o.userData.proxy===packet&&o.visible).length;
            e.style({focal:false});await e.idle();
            return {name:hit?.object,focus,count,ghosts,gpu:e.renderer.getContext().getError()};
        }""",packet)
        check('only requested once '+packet,requests.count(packet+'.js')==1 and len(requests)==(1 if n==381 else 2),requests[:])
        check('visible without double silhouette '+packet,info.get('count',0)>0 and not info['ghosts'] and info['gpu']==0,info)
        check('focus '+str(n),info.get('focus') and .012<info['focus']<limit and f['cursor']['d']<limit,info)
    p.close()

def walk_start(p):
    p.goto(url+'#space/w901')
    p.wait_for_function("()=>inspect3D.mode.grounded&&inspect3D.mode.key==='0'&&Math.abs(inspect3D.eyeOf().x+176.964)<.04")
    return after(p)
def steps(p):
    return p.evaluate("""async()=>{
        const e=inspect3D,path=[];
        for(let i=0;i<28;i++){
            e.move(0,1,0,.092);
            if(i%4===3){await e.idle();path.push(e.eyeOf().toArray())}
        }
        return path;
    }""")
def fingerprint(p):
    return p.evaluate("""()=>{
      const d=inspect3D.data,objects=d.packs.get('q23');
      return objects.map(o=>{
        const g=o.geometry,pos=g.attributes.position.array,t=g.index.array;
        let acc=0;
        for(let j=0;j<pos.length;j+=31)acc+=pos[j]*(j+1);
        for(let j=0;j<t.length;j+=29)acc-=t[j];
        return [o.name,pos.length,t.length,acc];
      });
    }""")
def lifecycle(p):
    prepare(p)
    E=p.evaluate
    E('inspect3D.data.tileBudget=1024*1024')
    start=walk_start(p)
    original=fingerprint(p)
    E("""()=>{
        const d=inspect3D.data,a=d.packs.get('q23');
        window.released=0;window.oldIDs=new Set(a.map(o=>o.id));
        for(const o of a)o.geometry.addEventListener('dispose',()=>window.released++);
    }""")
    trace=steps(p)
    check('initial stair climb',trace[-1][2]>start['eye'][2]+.45,trace)
    check('protected current tile',E('inspect3D.data.loaded.has("q23")&&released===0'))
    for n in (394,202,381,499,347,223):
        view(p,n)
        a=E("""()=>{const e=inspect3D,d=e.data;
          return {gpu:e.renderer.getContext().getError(),count:d.evictions,bytes:d.tileBytes,
              live:[...d.recent.keys()],pending:d.running,core:d.loaded.has('core'),fail:[...d.failures],
              aligned:[...d.recent.values()].reduce((a,b)=>a+b,0)===d.tileBytes};
        }""")
        check('jump '+str(n),not a['pending'] and not a['gpu'] and a['core'] and not a['fail'] and a['aligned'],a)
    gone=E("""()=>{
      const e=inspect3D,d=e.data,k='q23';
      return [released,d.evictions,d.loaded.has(k),d.packs.has(k),d.manager.cache.has(k),
          d.meshes.some(o=>oldIDs.has(o.id)),e.scene.children.some(o=>oldIDs.has(o.id))];
    }""")
    check('dispose and release every reference',gone[0]==len(original) and gone[1]>2 and not any(gone[2:]),gone)
    again=walk_start(p)
    check('re-entry position',same(start['eye'],again['eye']),again['eye'])
    check('tile geometry restored',fingerprint(p)==original and E("inspect3D.data.packs.get('q23').every(o=>!oldIDs.has(o.id))"),len(original))
    trace2=steps(p)
    check('restored collision path',all(same(a,b,.00001)for a,b in zip(trace,trace2)),trace2)
    p.goto(url+'#space/r-library-f1')
    p.wait_for_function("document.querySelector('#spRoute').dataset.stationKey==='r-library-f1'")
    after(p)
    held=E("""()=>{
      const d=inspect3D.data,ids=[...d.routeTiles];
      d.trim(new Set(),{x:1450,y:1450,z:2},{key:''});
      return [ids,d.loaded.has('q23'),inspect3D.renderer.getContext().getError()];
    }""")
    check('route pins retain library geometry','q23' in held[0] and held[1] and not held[2],held)
    p.close()

def lighting(p):
    prepare(p)
    E=p.evaluate
    E("inspect3D.data.tileBudget=1024*1024;inspect3D.style({performance:'fine'})")
    def sample(n):
        view(p,n)
        return E("""async()=>{
          const e=inspect3D,d=e.data;
          await e.idle();
          while(e.samples().active||e.isBusy())await new Promise(requestAnimationFrame);
          const shadow=e.lanterns.stats,mirror=e.glazing.stats;
          return {lights:shadow.frames,shadows:e.ui.roomShadowN.value,casters:shadow.casters,
            water:e.ui.reflection.value,passes:mirror.liquid,error:e.renderer.getContext().getError(),
            active:[...d.recent.keys()],soft:e.device.soft,visible:d.meshes.filter(o=>o.visible).length};
        }""")
    for n,key in [(429,'q24'),(26,'q12')]:
        start=sample(n)
        away=sample(394)
        end=sample(n)
        check('actual cold return '+key,key in start['active'] and key not in away['active'] and key in end['active'],[start['active'],away['active'],end['active']])
        check('no lost context '+key,not start['error'] and not away['error'] and not end['error'] and end['visible']>0,end)
        if n==429:
            check('room shadow maps rebuilt',end['soft'] or end['lights']>start['lights'] and end['shadows']==start['shadows']>0 and end['casters']>0,[start,end])
        else:
            check('water reflection rebuilt',end['water']==start['water']==1 and end['passes']>start['passes'],[start,end])
    fringe=E("""()=>{
       const d=inspect3D.data;
       const rows=d.batches.filter(b=>b.r.l==='fringe'&&b.slots[1]?.geometry&&b.r.a.match(/plane|对街树丛|对岸 · (camphor|willow|redwood)/));
       return rows.map(b=>[b.r.a,!!b.canopy,b.canopy?.geo===b.slots[1].geometry]);
    }""")
    check('opposite bank uses the baked tree atlas',len(fringe)>0 and all(a and b for _,a,b in fringe),fringe)
    p.close()

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            b=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            for test in (micro,lifecycle,lighting):
                test(b.new_page(offline=True,reduced_motion='reduce',locale='zh-CN',viewport={'width':1160,'height':760}))
            b.close()
    finally:
        (work/'tiles_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
