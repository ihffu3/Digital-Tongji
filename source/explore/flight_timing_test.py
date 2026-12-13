"""Wall clock movement with dropped render frames, focus loss, and diagonal input."""
from gestures import prepare, view, after, report, work, check
from playwright.sync_api import sync_playwright
import math, json, sys

def verify(p):
    prepare(p)
    for v in (26,387):
        frame=view(p,v)
        d=frame['cursor']['d']
        expected=min(773,max(2.21,d*.556))if d>=1.51 else max(.072,min(d*.91,1.46))
        for mode in ('orbit','walk'):
            p.evaluate("m=>inspect3D.walk(m==='walk')",mode)
            p.locator('#spScene').focus()
            after(p)
            # Halt drawing, but keep the document visible, focused and responsive.
            # Key release must account for the whole interval since the press.
            for keys in ('w','ad','wd','eq','e'):
                result=p.evaluate("""async keys=>{
                  const e=inspect3D,c=document.querySelector('#spScene');
                  const event=(type,key)=>new KeyboardEvent(type,{bubbles:true,cancelable:true,key,code:'Key'+key.toUpperCase()});
                  e.enable(false);
                  const prev=e.frame().eye;
                  const start=performance.now();
                  for(const key of keys)c.dispatchEvent(event('keydown',key));
                  await new Promise(done=>setTimeout(done,256));
                  for(const key of keys)c.dispatchEvent(event('keyup',key));
                  const seconds=(performance.now()-start)*.001;
                  const end=e.frame().eye;
                  e.enable(true);
                  return Math.hypot(...prev.map((q,i)=>q-end[i]))/seconds;
                }""",keys)
                after(p)
                zero=keys in ('ad','eq')
                check(f'{v} {mode} {keys} without frames',result<expected*.035 if zero else abs(result/expected-1)<.065,round(result,5))
    p.locator('#spScene').focus()
    p.keyboard.down('d')
    p.wait_for_timeout(78)
    p.locator('#spScene').blur()
    a=after(p)['eye']
    p.wait_for_timeout(236)
    p.keyboard.up('d')
    b=after(p)['eye']
    check('blur stops motion',math.dist(a,b)<.0001)

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            verify(br.new_page(offline=True,locale='zh-CN',viewport={'width':1332,'height':810},reduced_motion='reduce'))
            br.close()
    finally:
        (work/'flight_timing_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
