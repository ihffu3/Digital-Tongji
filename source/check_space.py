"""Exercise the actual local guide in headless Chromium with accelerated or CPU WebGL2.
The development switch allows an unpublished module to be tested ahead of
rebuilding the atlas. Final verification never needs it.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,time,sys,traceback
root=Path(__file__).resolve().parents[1];work=root/'work'
url=(root/'output/嘉定校区导览.html').as_uri()
axe=root/'tools/guide-dev/node_modules/axe-core/axe.min.js'
report={'checks':[],'errors':[],'remote':[],'violations':[]}
def add(name):
    print(name,flush=True)
    report['checks'].append(name)
def run(p):
    br=p.chromium.launch(channel='chrome',headless=True,args=[*(['--use-angle=swiftshader','--enable-unsafe-swiftshader']if '--software'in sys.argv else []),'--disable-extensions','--disk-cache-size=8388608'])
    ctx=br.new_context(offline=True,locale='zh-CN',reduced_motion='reduce',viewport=dict(width=1380,height=858))
    page=ctx.new_page()
    page.on('pageerror',lambda err:report['errors'].append(str(err)))
    page.on('console',lambda m:report['errors'].append(m.text[:190])if m.type=='error'else None)
    page.on('request',lambda q:report['remote'].append(q.url)if q.url.startswith('http')else None)
    page.set_default_timeout(36000)
    if '--development' in sys.argv:
        page.add_init_script("""let base;Object.defineProperty(window,'CAMPUS',{configurable:true,set(v){v.web3d=true;base=v},get(){return base}})""")
    w=page.wait_for_selector
    L=page.locator
    ev=page.evaluate
    key=page.keyboard.press
    def shot(name):
        page.wait_for_timeout(390)
        page.screenshot(path=work/f'ui_{name}.jpg',type='jpeg',quality=94,timeout=55000)
    def ax(name):
        if not axe.exists() or '--quick' in sys.argv:return
        if not ev('!!window.axe'):page.add_script_tag(path=axe)
        stats=ev("""async()=>{let r=await axe.run(document,{preload:false,runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
          return {ok:r.passes.length,review:r.incomplete.map(v=>v.id),issues:r.violations.map(v=>[v.id,v.nodes.length,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])}}""")
        report.setdefault('audit',{})[name]=stats
        report['violations']+=stats['issues']
        print('audit',name,stats['ok'],[v[0]for v in stats['issues']],flush=True)
    t=time.time()
    page.goto(url+'#space')
    w('#spacePage[data-loaded=yes]')
    w('.sp-label[data-place="0"]:visible')
    assert L('#spPlace option').count()==len(ev('Object.keys(CAMPUS.places)'))
    assert L('#spNames .sp-label:visible').count()>=5
    shot('space')
    report['load_and_screenshot']=round(time.time()-t,2)
    add('offline scene loaded in WebGL 2, native location list')
    L('.sp-label[data-place="0"]').click()
    w('#spInfo:visible h2:has-text("图书馆")')
    shot('spaceLibrary')
    ax('building')
    L('#spInfo .sp-pic').click()
    w('#photo[open]')
    assert '022' in L('#photoId').inner_text()
    key('ArrowRight')
    assert '138' in L('#photoId').inner_text()
    key('Escape');w('#photo',state='hidden')
    add('place label, thumbnail, local image sequence')
    C=L('#spScene')
    C.focus();key('+');key('ArrowLeft');key('ArrowRight');key('Shift+ArrowUp');key('Shift+ArrowDown')
    w('#spScene:focus')
    key('Escape');w('#spInfo',state='hidden')
    b=C.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
    page.wait_for_timeout(380)
    page.mouse.click(x,y)
    w('#spInfo:visible h2:has-text("图书馆")')
    add('keyboard zoom, rotation, pan, deselect, geometric picking')
    L('[data-cmd="settings"]').click()
    L('[data-opt="trees"]').click()
    L('[data-cmd="unsets"]').click()
    L('[data-cmd="names"]').click()
    w('#spNames',state='hidden');assert L('#spNames .sp-label:visible').count()==0
    L('[data-tone="clay"]').click()
    L('[data-cmd="top"]').click()
    L('[data-cmd="north"]').click()
    shot('spaceClay')
    L('[data-cmd="settings"]').click()
    L('[data-opt="trees"]').click()
    L('[data-cmd="unsets"]').click()
    L('[data-cmd="names"]').click()
    L('[data-cmd="top"]').click()
    L('[data-cmd="help"]').click()
    w('#spHelp[open]');ax('help');key('Escape');w('#spHelp',state='hidden')
    add('layer visibility, clay, roof view, north and instructions')
    L('[data-cmd="map"]').click()
    w('#where h2:has-text("图书馆")')
    L('#where [href="#space/0"]').click()
    w('#spInfo:visible h2')
    L('[data-tone="night"]').click()
    L('#spPlace').select_option('20')
    w('#spInfo:visible h2:has-text("艺嘉楼")')
    shot('spaceEvening');ax('evening')
    add('round trip via atlas, location select and evening mode')
    for width,height in [(390,844),(320,640),(780,486),(1024,720)]:
        page.set_viewport_size(dict(width=width,height=height))
        page.wait_for_timeout(175)
        d=ev("""()=>{const dim=s=>document.querySelector(s).getBoundingClientRect();
        const A=dim('#spInfo'),B=dim('.sp-palette'),C=dim('#spTop'),D=dim('#spPlace');
        return {scroll:document.body.scrollWidth,inner:innerWidth,cardTools:B.left<A.right&&B.bottom>A.top,
        toolsTop:C.bottom>B.top,below:A.bottom>innerHeight+2,labels:[...document.querySelectorAll('.sp-label:not([hidden])')].length}}""")
        report.setdefault('sizes',{})[width]=d
        print('SIZE',width,d,flush=True)
        if width in (390,320):shot(f'space{width}')
    L('[data-cmd="reset"]').click();w('#spInfo',state='hidden')
    add('small-screen and landscape dimensions, home position')
    br.close()
    assert not report['remote'] and not report['errors']
    assert not report['violations'],report['violations'][:1]
if __name__=='__main__':
    try:
        with sync_playwright()as play:run(play)
    except Exception:
        report['errors'].append(traceback.format_exc())
        raise
    finally:
        (work/'space-test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
