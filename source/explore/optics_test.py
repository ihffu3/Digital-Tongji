"""Focus selection, depth preview, keyboard and memory QA in an offline context."""
from gestures import prepare,view,after,click,same,report,work,check,move,center
from playwright.sync_api import sync_playwright
import json,sys

def settle(p):
    f=after(p);p.wait_for_timeout(248)
    p.wait_for_function('!inspect3D.samples().active && !inspect3D.isBusy()')
    return f

def eyes(p):
    prepare(p)
    c=p.locator('#spScene')
    E=p.evaluate;K=p.keyboard.press
    for n,x,y in [(381,.36,.285),(380,.37,.525),(144,.493,.648),(26,.5,.52),(375,.536,.403),(1,.5,.5)]:
        base=view(p,n)
        check('reset-'+str(n),not base['mode']['focal'])
        c.focus()
        a=c.bounding_box();X=a['x']+x*a['width'];Y=a['y']+y*a['height']
        if n==1:
            click(p,'settings')
            click(p,'dof')
            K('Enter')
        else:
            K('b')
            p.mouse.click(X,Y)
        b=settle(p)
        fov=b['optics'][0]
        check('focus-'+str(n),b['mode']['focal'] and fov>0 and b['optics'][1]>0 and same(b['eye'],base['eye']),[round(i,5)for i in b['optics']])
        if not fov:K('Escape');continue
        p.screenshot(path=work/f'blur{n}.jpg',quality=94)
        click(p,'settings')
        if n in (380,144):p.screenshot(path=work/f'focusUX{n}.jpg',quality=92)
        if n==381:
            p.locator('#spIris').focus()
            K('End')
            b=settle(p)
            check('power',b['mode']['strength']==100,b['optics'])
            click(p,'save')
            K('b')
            check('toggle off',after(p)['optics']==[0,0])
            click(p,'settings');click(p,'open')
            check('recall focus',same(after(p)['optics'],b['optics']))
            click(p,'settings')
        else:
            p.locator('#spIris').focus()
            K('Home')
            for j in range(5):K('PageUp')
        click(p,'unsets')
        c.focus()
        h=after(p)
        move(p,center(p),(a['width']/2+21,a['height']/2+a['y']+14))
        g=after(p)
        q=E('()=>{let {fx,fy,fz}=inspect3D.mode,c=inspect3D.frame(),t=c.target.map((a,i)=>a-c.eye[i]);return [fx,fy,fz].reduce((s,b,i)=>s+(b-c.eye[i])*t[i],0)/Math.hypot(...t)}')
        check('track-'+str(n),abs(q-g['optics'][0])<1e-6 and (not same(h['target'],g['target']) or not same(h['eye'],g['eye'])),[round(z,4)for z in [q,g['optics'][0]]])
        K('b')
        check('cancel-'+str(n),after(p)['optics']==[0,0])
    print('RESULT',len(report['checks']),report['issues'],flush=True)
def touch(p):
    prepare(p);view(p,381)
    click(p,'settings');click(p,'dof')
    p.touchscreen.tap(*center(p))
    check('tap to focus',settle(p)['optics'][0]>0)
    click(p,'settings')
    p.screenshot(path=work/'focusMobile.jpg',quality=92)
    click(p,'deep')
    check('touch-deep',after(p)['optics']==[0,0])
    check('touch width',p.evaluate('document.body.scrollWidth')<=390)
if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            args=dict(offline=True,locale='zh-CN',reduced_motion='reduce')
            if '--touch'not in sys.argv:
                ctx=br.new_context(**args,viewport=dict(width=1320,height=830))
                eyes(ctx.new_page())
                ctx.close()
            if '--desktop'not in sys.argv:
                ctx=br.new_context(**args,is_mobile=True,has_touch=True,viewport=dict(width=390,height=844),device_scale_factor=1.5)
                touch(ctx.new_page());ctx.close()
            br.close()
    finally:
        (work/'optics_qa.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
