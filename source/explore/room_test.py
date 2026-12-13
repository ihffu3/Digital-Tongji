"""Offline regression of indoor orbits with real drag, wheel and touch input."""
import json, math
from playwright.sync_api import sync_playwright
from gestures import prepare, view, after, report, check, work, center, same

def depth(p):
    return p.evaluate("""()=>{const e=inspect3D,f=e.frame();
        const hit=e.hit(f.width/2,f.height/2);
        return hit?hit.p.distanceTo(e.data.eye):null}""")

def turn(p,n,touch=None):
    before=view(p,n)
    check(f'{n} enters free look',before['mode']['walk'] and before['mode']['inside'])
    p.locator('#spScene').focus()
    p.keyboard.press('f')
    start=after(p)
    check(f'{n} retains eye in orbit',not start['mode']['walk'] and same(before['eye'],start['eye']))
    x,y=center(p)
    if touch:
        def finger(kind,points):
            touch.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        finger('touchStart',[dict(x=x,y=y,id=1)])
        for j in range(1,13):finger('touchMove',[dict(x=x+4*j,y=y+2*j,id=1)])
        finger('touchEnd',[])
    else:
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x+113,y+49,steps=12)
        p.mouse.up()
    end=after(p)
    d=start['cursor']['d']
    r=end['cursor']['d']/d
    sep=depth(p)
    check(f'{n} changes angle around fixed target',
          same(start['target'],end['target'],.0002) and math.dist(start['eye'],end['eye'])>.025)
    check(f'{n} keeps room in view',.42<r<1.7 and (sep is None or sep>.75),[round(r,3),sep])
    if touch:return
    p.mouse.move(x+107,y-52)
    p.mouse.wheel(0,-111)
    p.wait_for_timeout(205)
    final=after(p)
    sep=depth(p)
    delta=math.dist(end['eye'],final['eye'])
    check(f'{n} wheel stays in near room',delta<end['cursor']['d']*.61 and
          (sep is None or sep>.62),[round(delta,3),sep])

def main():
    with sync_playwright() as pw:
        br=pw.chromium.launch(channel='msedge',headless=True,
                              args=['--disable-extensions','--disk-cache-size=4194304'])
        args=dict(offline=True,locale='zh-CN',reduced_motion='reduce')
        page=br.new_page(**args,viewport=dict(width=1240,height=800))
        prepare(page)
        for n in [429,144,153,249,251,303,304,361]:turn(page,n)
        for key,first,last in [('95',249,252),('88',303,305)]:
            mapped=page.evaluate("""([key,lo,hi])=>{
               const e=inspect3D;
               for(let n=lo;n<=hi;n++){
                 const v=CAMPUS.views[n];
                 if(v.site!==key||!e.data.meshes.some(o=>{
                   const r=o.userData;
                   return r.k===key&&r.l==='inside'&&v.eye.every((v,i)=>v>=r.b[i]&&v<=r.b[i+3])
                 }))return false
               }
               return true
            }""",[key,first,last])
            check(f'views {first}-{last} inside registered building',mapped)
        page.close()
        ctx=br.new_context(**args,is_mobile=True,has_touch=True,
                           viewport=dict(width=390,height=844),device_scale_factor=1.5)
        phone=ctx.new_page()
        prepare(phone)
        turn(phone,429,ctx.new_cdp_session(phone))
        ctx.close()
        br.close()

if __name__=='__main__':
    try:main()
    finally:
        (work/'room-test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12])
    if report['issues']:raise SystemExit(1)
