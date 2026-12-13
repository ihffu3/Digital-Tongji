"""Local packet ordering, worker recovery, and per-view room mapping."""
import json
from playwright.sync_api import sync_playwright
from gestures import prepare, report, check, work


def trial(p,kind,n):
    if kind=='direct':
        p.add_init_script("Object.defineProperty(window,'Worker',{value:undefined});"
                          "Object.defineProperty(Uint8Array,'fromBase64',{value:undefined})")
    prepare(p)
    before=p.evaluate("""()=>{const m=inspect3D.data.manager;
      return [m.pool.length,!!m.colors,m.colors?.[0].length]}""")
    check(kind+' palette retained',before[1] and before[2]>100,before)
    if kind in ('direct','phone'):
        check(kind+' limits concurrency',before[0]<=(1 if kind=='phone' else 0))
    r=p.evaluate("""async ([kind,n])=>{
      const e=inspect3D,d=e.data,m=d.manager,v=CAMPUS.views[n];
      const order=[],start=performance.now(),take=d.take.bind(d);
      d.take=pack=>{take(pack);order.push([pack.key,Math.round(performance.now()-start)])};
      if(kind==='recover'){
        const original=m.load.bind(m);
        let sent=false;
        m.load=id=>{
          const job=original(id);
          if(!sent){sent=true;for(const w of [...m.pool])w.onerror()}
          return job
        };
      }
      e.shoot(v,true,true);await e.idle();
      const tile=order[0]?.[0],first=m.manifest[tile];
      const selected=d.meshes.filter(o=>o.userData.k===v.site&&o.userData.l==='inside');
      const rooms=selected.filter(o=>v.eye.every((x,j)=>o.userData.b[j]<=x&&x<=o.userData.b[j+3]));
      return {n,order,ms:Math.round(performance.now()-start),
              mapped:first?.rooms?.includes(v.site),geometry:rooms.length,workers:m.pool.length,
              furniture:d.batches.filter(b=>b.r.l==='reading'&&b.slots[0]).length,
              failed:[...d.failures],pending:d.running,ok:e.renderer.getContext().getError()===0};
    }""",[kind,n])
    check(kind+' room first',r['mapped'] and r['geometry']>0,r)
    check(kind+' furniture ready',r['furniture']>0 and 'fittings' in dict(r['order']))
    check(kind+' all packets ready',r['ok'] and not r['failed'] and not r['pending'])
    if kind=='recover':check('continued after worker loss',r['workers']==0)
    p.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(channel='msedge',headless=True,
                              args=['--disable-extensions','--disk-cache-size=4194304'])
        for kind,n in [('desktop',249),('phone',429),('recover',303),('direct',251)]:
            mobile=kind=='phone'
            page=br.new_page(offline=True,is_mobile=mobile,has_touch=mobile,locale='zh-CN',
                             viewport=dict(width=390,height=844) if mobile else dict(width=1344,height=800))
            trial(page,kind,n)
        br.close()
    (work/'loader_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
    print('CHECKS',len(report['checks']),report['issues'])
    assert not report['issues']
