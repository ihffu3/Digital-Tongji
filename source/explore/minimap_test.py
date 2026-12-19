"""Walking HUD projection, movement, collapse and overlap tests in offline Edge."""
import json, math,sys
from gestures import url,work,prepare,after,check,report
from playwright.sync_api import sync_playwright

def validate(p,tag):
    prepare(p)
    box=p.locator('#spMini')
    E=p.evaluate
    def expect(name,ok,detail=None):check(tag+' '+name,ok,detail)
    def layout(name):
        data=E("""()=>{
          const b=document.querySelector('#spMini').getBoundingClientRect();
          const bad=[],rects={};
          for(const id of ['#spPad','#spTrail','#spDock','.sp-palette','#spTip','#spDoor']){
            const c=document.querySelector(id).getBoundingClientRect();
            if(!c.width||!c.height)continue;
            rects[id]=[c.x,c.y,c.width,c.height];
            if(Math.min(c.right,b.right)>Math.max(c.left,b.left)&&Math.min(c.bottom,b.bottom)>Math.max(c.top,b.top))bad.push(id);
          }
          return {b:[b.x,b.y,b.width,b.height],rects,bad,screen:b.x>=0&&b.y>=0&&b.right<=innerWidth&&b.bottom<=innerHeight};
        }""")
        expect(name+' visible and unobstructed',box.is_visible() and data['screen'] and not data['bad'],data)
        if tag=='touch':expect(name+' joystick visible','#spPad' in data['rects'])
    expect('orbit hidden',not box.is_visible())
    p.goto(url+'#space/r-library-road-f4')
    p.wait_for_function("document.querySelector('#spRoute').dataset.stationKey==='r-library-road-f4'&&document.querySelector('#spMini canvas').mapState?.route==='library-road'")
    f=after(p)
    read=lambda:E("document.querySelector('#spMini canvas').mapState")
    a=read()
    expect('north projection, path and seven stops',a['stops']==7 and abs(a['heading']+math.pi/2+f['cursor']['az'])<.0001 and 0<a['px']<200 and 0<a['py']<154,a)
    layout('route')
    p.mouse.move(4,4)
    p.screenshot(path=work/f'minimap-{tag}.png')
    E("inspect3D.drag(79,0)")
    after(p)
    b=read()
    expect('view cone follows turn',abs(a['heading']-b['heading'])>.02,b)
    E("inspect3D.move(0,1,0,.4)")
    f=after(p)
    c=read()
    expect('walking dot moves',math.dist(c['eye'],b['eye'])>.05 and math.dist([c['px'],c['py']],[b['px'],b['py']])>.01 and math.dist(c['eye'],f['eye'][:2])<1e-5,c)
    toggle=box.tap if tag=='touch' else box.click
    toggle();after(p)
    expect('collapsed',box.get_attribute('aria-expanded')=='false' and not box.locator('canvas').is_visible())
    layout('collapsed')
    toggle();after(p)
    expect('reopened',box.get_attribute('aria-expanded')=='true' and box.locator('canvas').is_visible())
    p.locator('#spScene').focus()
    p.keyboard.press('Space');after(p)
    expect('hidden with HUD',not box.is_visible())
    p.keyboard.press('Space');after(p)
    expect('restored with HUD',box.is_visible())
    p.goto(url+'#space/w137')
    p.wait_for_function("inspect3D.mode.grounded&&!document.querySelector('#spDoor').hidden&&!document.querySelector('#spMini canvas').mapState?.route")
    after(p)
    layout('portal')
    a=read()
    expect('real doorway',a['doors']>0 and not a['stops'],a)
    p.screenshot(path=work/f'minimap-door-{tag}.png')
    p.keyboard.press('g');after(p)
    expect('exit hides map',not box.is_visible())
    p.close()

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            for touch in (False,True):
                p=br.new_page(offline=True,locale='zh-CN',reduced_motion='reduce',has_touch=touch,is_mobile=touch,
                    viewport=dict(width=390,height=844) if touch else dict(width=1344,height=800))
                validate(p,'touch' if touch else 'desktop')
            br.close()
    finally:
        (work/'minimap_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
