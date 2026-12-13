"""Browser integration checks for posed figures. Run after a development build."""
from gestures import prepare, view, after, report, work, check
from playwright.sync_api import sync_playwright
import json, math, sys

def validate(p,touch):
    prepare(p)
    label='touch' if touch else 'desktop'
    E=p.evaluate
    system=E("""async()=>{
      const e=inspect3D;
      e.shoot(CAMPUS.views[405],false,true);
      await e.idle();
      const batches=e.data.batches.filter(b=>b.r.l==='people');
      const pairs=new Map(batches.map(b=>[b.r.assets[0],b.slots.map(s=>s?.geometry.index.count/3)]));
      const groups=Array.from(pairs.values());
      return [groups.length,groups.every(([a,b])=>a>0&&b>a),
              batches.reduce((s,b)=>s+b.r.points,0),groups.reduce((s,[a])=>s+a,0),groups.reduce((s,[a,b])=>s+b,0)];
    }""")
    check(label+' actor meshes',system[0]>=40 and system[1] and system[2]==481 and system[3]<system[4]*.37,system)
    for n in ([402,406,410,411] if touch else range(401,413)):
        f=view(p,n)
        hit=E("""()=>{
           const e=inspect3D,f=e.frame();
           const batches=e.data.batches.filter(b=>b.r.l==='people');
           const names=new Set(batches.map(b=>b.r.a));
           const near=batches.reduce((s,b)=>s+(b.slots[1]?.visible?b.slots[1].count:0),0);
           for(const y of [.46,.63,.29,.71,.382])for(const x of [.5,.4,.6,.33,.674,.268,.737,.176,.831]){
             const result=e.hit(f.width*x,f.height*y);
             if(result&&names.has(result.object))return [x*f.width,y*f.height,result.object,result.p.toArray(),near];
           }
           return null;
        }""")
        check(label+' pick '+str(n),bool(hit) and hit[-1]>0,hit)
        if not hit or n not in (402,406,411):continue
        rect=p.locator('#spScene').bounding_box()
        x=rect['x']+hit[0];y=rect['y']+hit[1]
        p.locator('#spScene').focus()
        p.keyboard.press('b')
        if touch:p.touchscreen.tap(x,y)
        else:p.mouse.click(x,y)
        focused=after(p)
        m=focused['mode']
        point=[m['fx'],m['fy'],m['fz']]
        check(label+' focus '+str(n),m['focal'] and math.dist(hit[3],point)<.092,point)
        p.keyboard.press('b')
    # Keep the packet loader busy across one real pointer click. Early picks
    # must wait for scene geometry, and may be rescinded before it arrives.
    if not touch:
        view(p,402)
        rect=p.locator('#spScene').bounding_box()
        for action in ('escape','move','finish'):
            p.locator('#spScene').focus()
            p.keyboard.press('b')
            E("inspect3D.data.running=true")
            p.mouse.click(rect['x']+rect['width']*.397,rect['y']+rect['height']*.24)
            check('wait until ready '+action,not E('inspect3D.mode.focal') and '自动选点' in p.locator('#spToast').inner_text())
            if action=='escape':p.keyboard.press('Escape')
            if action=='move':p.keyboard.press('ArrowLeft')
            E("()=>{inspect3D.data.running=false;inspect3D.request()}")
            f=after(p)
            check('delayed pick '+action, f['mode']['focal']==(action=='finish'))
            if action=='move':
                p.keyboard.press('Escape')
                view(p,403)
                view(p,402)
            if action=='finish':
                check('delayed focal plane on face',abs(f['optics'][0]-2.66)<.25,f['optics'])
                p.keyboard.press('b')
    status=E("""async()=>{
       const e=inspect3D;
       const counts=()=>e.data.batches.filter(b=>b.r.l==='people').some(b=>b.slots.some(s=>s?.visible&&s.count));
       e.style({people:false});await e.idle();const hidden=!counts();
       e.style({people:true});await e.idle();return [hidden,counts()];
    }""")
    check(label+' actor visibility',all(status),status)

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            for touch in [False,True]:
                size=dict(width=412,height=884) if touch else dict(width=1440,height=882)
                p=br.new_page(viewport=size,is_mobile=touch,has_touch=touch,offline=True,locale='zh-CN',reduced_motion='reduce')
                validate(p,touch)
                p.close()
            br.close()
    finally:
        (work/'people_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
