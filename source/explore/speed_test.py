"""Measure free flight from key down to key up, including frame boundaries and chords."""
from gestures import *
with sync_playwright() as pw:
    br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
    p=br.new_page(viewport={'width':1330,'height':800})
    prepare(p)
    view(p,26)
    c=p.locator('#spScene')
    c.focus()
    p.evaluate('()=>{if(!inspect3D.mode.walk)inspect3D.walk(true)}')
    d=after(p)['cursor']['d']
    rate0=min(773,max(2.21,d*.556))if d>=1.51 else max(.072,min(d*.91,1.46))
    print('distance',d,'expected',rate0)
    p.evaluate("""()=>{
        window.travelSample=[];
        const take=e=>{
            const f=inspect3D.frame();
            if('wasdqe'.includes(e.key.toLowerCase()))window.travelSample.push([e.timeStamp,f.eye,f.cursor.az,performance.now()]);
        };
        const c=document.querySelector('#spScene');
        c.addEventListener('keydown',take,true);
        window.addEventListener('keyup',take,false);
    }""")
    # This move brings a curved, instanced model into view. Reuse the
    # surface shader even if the idle frame did not include that batch.
    compiled=p.evaluate("inspect3D.renderer.info.programs.length")
    for k,mod,rate in [('w','',rate0),('s','',rate0),('a','',rate0),('d','',rate0),('e','',rate0),('q','',rate0),('w','c',rate0*.1),('s','Shift',rate0*3.57)]:
        if mod:p.keyboard.down(mod)
        p.keyboard.down(k)
        p.wait_for_timeout(280)
        p.keyboard.up(k)
        if mod:p.keyboard.up(mod)
        f,g=p.evaluate('window.travelSample.slice(-2)')
        m=math.dist(f[1],g[1])
        speed=m*1000/(g[0]-f[0])
        print('timing',k,'held-ms',round(g[0]-f[0],2),'dispatch-ms',round(g[3]-g[0],2),flush=True)
        az=f[2]
        dx,dy,dz=[t-s for s,t in zip(f[1],g[1])]
        right=math.cos(az)*dx+math.sin(az)*dy
        forward=-math.sin(az)*dx+math.cos(az)*dy
        check('flight '+mod+' '+k,abs(speed/rate-1)<.075 and dict(w=forward,s=-forward,a=-right,d=right,e=dz,q=-dz)[k]>m*.999,round(speed,3))
    after_count=p.evaluate("inspect3D.renderer.info.programs.length")
    check('reuse shaders during movement',after_count==compiled,[compiled,after_count])
    p.wait_for_timeout(575)
    first=p.evaluate("inspect3D.frame().eye")
    p.keyboard.press('w',delay=32)
    last=after(p)['eye']
    check('no jump after idle',0<math.dist(first,last)<rate0*.0979,round(math.dist(first,last),3))
    p.screenshot(path=str(work/'flight_ui.jpg'),quality=93)
    br.close()
(work/'speedQA.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print('CHECKS',len(report['checks']),report['issues'])
assert not report['issues']
