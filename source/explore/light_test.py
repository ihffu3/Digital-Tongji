"""Offline checks of tracked glass, room light and surface reflections."""
from gestures import check, prepare, report, work
from playwright.sync_api import sync_playwright
import json


def trial(page,touch):
    prepare(page)
    E=page.evaluate
    prefix='mobile ' if touch else 'desktop '
    def expect(msg,value,evidence=None):
        check(prefix+msg,value,evidence)
    E("""async()=>{
      const e=inspect3D,g=e.glazing,v=e.ui;
      const inside=new Set(CAMPUS.routes.find(r=>r.id==='inside').views);
      window.probe=async (n,patch={})=>{
        if(n){
          e.shoot(CAMPUS.views[n],inside.has(n),true);
          e.style({performance:'fine',clay:false,gold:false,night:false,
                   isolate:false,trees:true,cut:165,names:false});
        }
        e.style(patch);
        await e.idle();
        const f=e.frame(),p=v.panePlane.value;
        return {...g.stats,p:[p.x,p.y,p.z,p.w],eye:f.eye,sky:v.daylightReady.value,
          quality:v.quality.value,active:v.paneWeight.value,water:v.reflection.value,
          mirror:v.wallReflection.value,level:v.refLevel.value,projection:v.paneProjection.value.elements,
          screen:e.renderer.getRenderTarget()===null,error:e.renderer.getContext().getError()}
      };
      await window.probe(435);
    }""")
    page.wait_for_function('inspect3D.ui.daylightReady.value===1 && inspect3D.ui.textures.value===1')
    dims=E("""()=>{const i=inspect3D.ui.daylight.value.image;
                  return [i.width,i.height,i.depth,i.data.length]}""")
    expect('two sky hemispheres',dims[0]>=1024 and dims[0]==4*dims[1] and dims[2]==2 and dims[3]==8*dims[0]*dims[1],dims)
    def shot(n=0,**change):
        return E('([id,style])=>window.probe(id,style)',[n,change])
    a=shot(435)
    def lit(d,key):
        return d['active']>.17 and d['focus']==str(key) and d['screen'] and d['error']==0
    expect('Tongda portal',lit(a,22) and a['water']==0,[a['focus'],a['area'],a['water']])
    p=a['p']
    expect('visible side of plane',abs(sum(q*q for q in p[:3])-1.)<1e-5
           and sum(p[i]*a['eye'][i] for i in range(3))+p[3]>0 and abs(p[2])<.014,p)
    b=shot()
    expect('reuse stationary frame',lit(b,22) and b['passes']==a['passes'] and b['hits']>a['hits'])
    c=shot(trees=False)
    expect('update after tree change',c['passes']>b['passes'])
    a=shot(night=True)
    expect('update for evening',lit(a,22) and a['passes']>c['passes'])
    expect('fast mode',shot(performance='fast')['active']==0)
    expect('white model',shot(435,clay=True)['active']==0)
    expect('isolated building',shot(435,isolate=True)['active']==0)
    expect('overhead',shot(1)['active']==0)
    for n,key in [(421,25),(424,25),(425,25),(375,120)]:
        d=shot(n)
        expect('glass '+str(n),lit(d,key),[d['area'],d['focus']])
        if n==424:expect('tilted opening',.206<abs(d['p'][2])<.304,d['p'])
    d=shot(429)
    expect('opaque auditorium wall',d['active']==0,d['area'])
    for n in [26,380,381]:
        d=shot(n)
        expect('lake '+str(n),d['water']==1 and d['level']==-.72 and not d['mirror'],d['area'])
    d=shot(202)
    expect('pool and glazing',d['water']==1 and d['level']==.434 and lit(d,34),[d['area'],d['pool']])
    d=shot(354)
    expect('mirror takes precedence',d['water']==1 and d['mirror']==1 and not d['active'],[d['water'],d['mirror']])
    d=shot(435)
    expect('restore after mirror',lit(d,22) and d['mirror']==0 and d['water']==0)
    busy=E("""async()=>{const e=inspect3D;e.request(true);
      await new Promise(requestAnimationFrame);
      return [e.ui.paneWeight.value,e.ui.quality.value]}""")
    expect('skip extra pass during navigation',busy[0]==0 and busy[1]<.36,busy)
    d=shot()
    expect('re-enable at rest',lit(d,22))
    page.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
        for mobile in (False,True):
            ctx=browser.new_context(offline=True,reduced_motion='reduce',is_mobile=mobile,has_touch=mobile,locale='zh-CN',
                viewport={'width':390,'height':844} if mobile else {'width':1230,'height':810})
            trial(ctx.new_page(),mobile)
            ctx.close()
        browser.close()
    (work/'light_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
    print('CHECKS',len(report['checks']),report['issues'])
    assert not report['issues']
