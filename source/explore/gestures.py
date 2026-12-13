"""Regression checks on the development file:// viewer built with build.py.
Drives native input events, uses the development camera only for measurements.
"""
from pathlib import Path
import time,json,math,sys
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
work=root/'work'
url=(root/'output/本机测试页.html').as_uri()
report=dict(checks=[],issues=[],data={})
def check(n,ok,measure=None):
    report['checks'].append(n)
    if measure!=None:report['data'][n]=measure
    if not ok:report['issues'].append(n)
    print('PASS' if ok else 'FAIL',n,str(measure or '')[:200],flush=True)
def prepare(p):
    p.set_default_timeout(33000)
    p.on('pageerror',lambda e:report['issues'].append(str(e)[:300]))
    p.on('console',lambda e:report['issues'].append(e.text[:300])if e.type=='error'else None)
    p.on('request',lambda q:report['issues'].append(q.url)if q.url.startswith('http')else None)
    p.goto(url+'#space')
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    p.evaluate('inspect3D.idle()')
def after(p):
    p.evaluate('inspect3D.idle()')
    return p.evaluate('inspect3D.frame()')
def view(p,id):
    p.goto(url+'#space/v'+str(id))
    p.wait_for_function('n=>location.hash==="#space/v"+n && document.querySelector("#spInfo h2")?.textContent===CAMPUS.views[n].title',arg=id)
    return after(p)
def same(a,b,t=1e-6):return math.dist(a,b)<t
def center(p):
    rect=p.locator('#spScene').bounding_box()
    return (rect['x']+rect['width']/2,rect['y']+rect['height']/2)
def move(p,a,b,button='left'):
    p.mouse.move(*a)
    p.mouse.down(button=button)
    p.mouse.move(*b,steps=6)
    p.mouse.up(button=button)
    return after(p)
def click(p,c):p.locator('[data-cmd="'+c+'"]').first.click()
def desktop(p):
    prepare(p)
    E=p.evaluate;L=p.locator;K=p.keyboard.press;M=p.mouse
    c=L('#spScene')
    home=after(p)
    x,y=center(p)
    x1,y1=round(x+.1*home['width']),round(y-.108*home['height'])
    anchor=[x1,y1-c.bounding_box()['y']]
    p.mouse.move(x1,y1)
    old=E('([x,y])=>inspect3D.hit(x,y,"plane")?.p.toArray()',anchor)
    p.mouse.wheel(0,-178)
    p.wait_for_timeout(160)
    close=after(p)
    new=E('([x,y])=>inspect3D.hit(x,y,"plane")?.p.toArray()',anchor)
    print('anchors',home['eye'],old,close['eye'],close['target'],new,flush=True)
    check('orbit wheel in',close['cursor']['d']<home['cursor']['d'],round(close['cursor']['d'],2))
    check('orbit pointer anchor',same(old,new,.08),round(math.dist(old,new),6))
    p.mouse.wheel(0,178)
    p.wait_for_timeout(200)
    back=after(p)
    check('reverse wheel restores eye',same(home['eye'],back['eye'],.04),round(math.dist(home['eye'],back['eye']),6))
    orbit=move(p,(x,y),(x+84,y+31))
    check('left drag rotates',not same(orbit['eye'],back['eye']) and same(orbit['target'],back['target']))
    shift=move(p,(x,y),(x-66,y-27),'right')
    check('right drag pans',not same(orbit['target'],shift['target']) and orbit['cursor']['az']==shift['cursor']['az'])
    c.focus();K('Home')
    check('Home resets',same(home['eye'],after(p)['eye'],.03))
    M.move(x,y)
    M.dblclick(x,y,delay=42)
    p.wait_for_timeout(530)
    focused=after(p)
    check('double tap focuses',focused['cursor']['d']<home['cursor']['d']*.77,focused['cursor']['d'])
    K('/')
    search=L('#spViews input')
    search.fill('梦想嘉园');p.wait_for_selector('#spThumbs [data-view="351"]')
    check('place search by name',L('#spThumbs [data-view]').count()>=12)
    search.fill('263')
    L('#spThumbs [data-view="263"]').click()
    f=after(p)
    check('search by number',f['mode']['walk'] and f['eye'][2]<-3,f['eye'])
    m=move(p,(x,y),(x+54,y-38))
    check('free look fixes eye in café',same(f['eye'],m['eye']),m['eye'])
    M.move(x+57,y+55)
    old=E('([a,b])=>inspect3D.hit(a,b)?.p.toArray()',[x+57,f['height']/2+55])
    M.wheel(0,-131)
    p.wait_for_timeout(200)
    f2=after(p)
    new=E('([a,b])=>inspect3D.hit(a,b)?.p.toArray()',[x+57,f['height']/2+55])
    check('free look lens zoom',f2['fov']<f['fov'] and same(f2['eye'],m['eye']))
    check('free look pointer anchor',old and new and same(old,new,.01),math.dist(old,new)if old and new else[old,new])
    c.focus()
    p.keyboard.down('w');p.wait_for_timeout(420);p.keyboard.up('w')
    f3=after(p)
    check('movement underground',f3['eye'][2]<-3 and math.dist(f3['eye'],f2['eye'])>.28,f3['eye'])
    for num in [56,72,80,159,303]:
        a=view(p,num);b=move(p,(x,y),(x+42,y+24))
        check('free look '+str(num),same(a['eye'],b['eye'],.0001),[a['eye'][2],b['eye'][2]])
    view(p,144)
    test=E(r"""()=>{
      const e=inspect3D,w=e.frame().width,h=e.frame().height;
      const pts=[];
      for(let u=.21;u<.81;u+=.11)for(let v=.48;v<.91;v+=.09){
        let r=e.hit(u*w,v*h);
        if(r&&/终端|坐席|长桌|书架|座椅|席位/.test(r.object))pts.push([r.object,u,v]);
      }
      return [pts.length,pts[0]];
    }""")
    check('pick instanced desks',test[0]>0,test)
    click(p,'settings');click(p,'tape')
    M.click(x-50,y+52);M.click(x+67,y+72)
    s=L('#spTape div>span').inner_text()
    check('tape measure','米' in s,s)
    K('Escape')
    a=view(p,202)
    click(p,'settings')
    check('roof enabled at swimming hall',L('#spArch').is_visible())
    L('#spRoof').focus();K('End')
    check('roof opens',after(p)['mode']['roof']==1)
    L('[data-opt="slice"]').check()
    L('#spPlane').focus();K('Home')
    check('subgrade horizontal section',after(p)['mode']['cut']<-5)
    K('End');L('[data-opt="slice"]').uncheck()
    L('[data-opt="isolate"]').check()
    check('solo mode',after(p)['mode']['isolate'])
    L('[data-opt="isolate"]').uncheck()
    L('#spSun').focus();K('Home');K('ArrowRight')
    check('sun position',after(p)['mode']['sunAz']==89)
    click(p,'unsets')
    L('[data-tone=gold]').click()
    f=after(p)
    click(p,'settings');click(p,'save')
    c.focus();K('Home');after(p)
    click(p,'settings');click(p,'open')
    r=after(p)
    check('restore layers and camera',same(f['eye'],r['eye']) and r['mode']['roof']==1 and r['mode']['gold'] and r['mode']['sunAz']==89,r['eye'])
    c.focus();K('Space');p.wait_for_timeout(230)
    check('hide interface',not L('#spDock').is_visible() and L('#spUnhide').is_visible())
    K('Space')
    # The browser delivers fullscreenchange asynchronously. Check the panel
    # and its accessible toggle after each transition, including exit.
    for on in (True,False):
        K('h')
        p.wait_for_function("""on=>{
            const panel=document.querySelector('#spacePage');
            const button=panel.querySelector('[data-cmd="full"]');
            return panel.classList.contains('sp-wide')===on
                && button.getAttribute('aria-pressed')===String(on)
                && (on||document.fullscreenElement!==panel);
        }""",arg=on,timeout=5000)
        check('full screen' if on else 'exit full screen',L('#spacePage.sp-wide').count()==int(on))
    v=view(p,26)
    click(p,'refine')
    check('file guidance',L('#spNote').is_visible() and '打开三维校园.cmd'in L('#spNote').inner_text())
    K('Escape');c.focus();K('f')
    check('F orbit',not after(p)['mode']['walk'])
    click(p,'settings');click(p,'ground')
    M.click(x-100,y+145)
    check('ground-level tool',after(p)['mode']['walk'])
    for k in (1,26,144,263):
        view(p,k)
        stats=E("""async()=>{
          const elapsed=[],e=inspect3D;
          let start=performance.now();
          for(let i=0;i<39;i++){
            e.drag((i<20?1:-1)*3,0);
            await new Promise(r=>requestAnimationFrame(r));
            let now=performance.now();
            if(i>=5)elapsed.push(now-start);start=now;
          }
          const p=window.perf,mean=elapsed.reduce((a,b)=>a+b,0)/elapsed.length;
          elapsed.sort((a,b)=>a-b);
          return {meanFps:+(1000/mean).toFixed(1),medianMs:+elapsed[17].toFixed(1),slowMs:+elapsed[31].toFixed(1),eligible:p.busy,triangles:p.tris,calls:p.calls};
        }""")
        report['data']['motion'+str(k)]=stats
        print('PERF',k,stats,flush=True)
def touch(ctx):
    p=ctx.new_page();prepare(p)
    p1=after(p)
    p.screenshot(path=work/'touch-check.jpg',quality=90)
    s=ctx.new_cdp_session(p)
    def fire(type_,points):
        s.send('Input.dispatchTouchEvent',{'type':type_,'touchPoints':[dict(x=x,y=y,id=i)for i,(x,y)in enumerate(points)]})
    fire('touchStart',[(150,407),(231,407)])
    for d in range(0,64,6):
        fire('touchMove',[(150-d,407),(231+d,407)])
    fire('touchEnd',[])
    p2=after(p)
    check('pinch zoom',p2['cursor']['d']<p1['cursor']['d']*.75,[p1['cursor']['d'],p2['cursor']['d']])
    fire('touchStart',[(186,380)])
    for dx in range(0,66,7):fire('touchMove',[(186+dx,387)])
    fire('touchEnd',[])
    p3=after(p)
    check('one finger rotates',abs(p2['cursor']['az']-p3['cursor']['az'])>.05)
    view(p,72)
    for w,h in [(320,660),(390,844),(430,930),(655,360),(768,1024),(1180,780)]:
        p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(220)
        faults=p.evaluate("""()=>{
          const regs=['.sp-search','.sp-options','.sp-palette','#spInfo','#spDock'];
          const r=regs.map(k=>[k,document.querySelector(k).getBoundingClientRect()]).filter(([k,v])=>v.width);
          const issues=[];
          for(const [i,[k,a]]of r.entries()){
            if(a.left<-.2||a.right>innerWidth+.2||a.top<-.2||a.bottom>innerHeight+.2)issues.push(['offscreen '+k,a.left,a.right,a.top,a.bottom]);
            for(const [j,b]of r.slice(i+1))if(a.right>b.left+.1&&a.bottom>b.top+.1&&a.left<b.right-.1&&a.top<b.bottom-.1)issues.push([k,j]);
          }
          if(document.documentElement.scrollWidth>innerWidth)issues.push('horizontal scroll');
          return issues;
        }""")
        if faults:p.screenshot(path=work/('layout'+str(w)+'.jpg'),quality=88)
        check('layout '+str(w)+'×'+str(h),not faults,faults)
    p.close()
def main():
    with sync_playwright()as pw:
        br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
        args=dict(offline=True,locale='zh-CN',reduced_motion='reduce')
        if '--touch'not in sys.argv:
            ctx=br.new_context(**args,viewport=dict(width=1320,height=830))
            desktop(ctx.new_page())
            ctx.close()
        if '--desktop'not in sys.argv:
            t=br.new_context(**args,is_mobile=True,has_touch=True,viewport=dict(width=390,height=844),device_scale_factor=1.5)
            touch(t);t.close()
        br.close()
if __name__=='__main__':
    try:main()
    finally:
        (work/'gestures.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
