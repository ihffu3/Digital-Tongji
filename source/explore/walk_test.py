"""Offline, browser-level tests of ground navigation on actual viewer packets.
Run from the repository after source/explore/build.py. A regression raises.
"""
from pathlib import Path
import json,math,sys
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
url=(root/'output/本机测试页.html').as_uri()+'#space'
report={'checks':[], 'errors':[]}

def check(what,ok,value=None):
    report['checks'].append([what, bool(ok),value])
    if not ok:
        print('FAIL',what,value,flush=True)
        report['errors'].append(what)

def boot(page):
    page.set_default_timeout(38000)
    page.on('pageerror',lambda e:report['errors'].append(str(e)[:200]))
    page.on('console',lambda e:report['errors'].append(e.text[:200]) if e.type=='error' else None)
    page.on('request',lambda q:report['errors'].append(q.url)if q.url.startswith('http') else None)
    page.goto(url)
    page.wait_for_selector('#spacePage[data-loaded=yes]')
    page.locator('#spScene').focus()
    return done(page)

def done(p):
    p.evaluate('inspect3D.idle()')
    return p.evaluate('inspect3D.frame()')

def cmd(p,k):
    p.locator('[data-cmd="'+k+'"]:visible').first.click()

def start(p,id):
    p.keyboard.press('r')
    p.locator('[data-start="'+str(id)+'"]').click()
    p.wait_for_function("""n=>location.hash==='#space/w'+n&&inspect3D.mode.grounded""",arg=id)
    return done(p)

def stationary(name,f,g):
    drift=max(math.dist(f[k],g[k]) for k in ('eye','target','up'))
    check(name,drift<.00001 and abs(f['fov']-g['fov'])<.00001,drift)

def desktop(p):
    before=boot(p)
    p.keyboard.press('g')
    p.wait_for_selector('.sp-onfoot')
    f=done(p)
    check('aerial goes to the south gate',math.dist(f['eye'],[-160.754,-241.308,1.78])<.1,f['eye'])
    for k in ['q','e']:
        p.keyboard.down(k);p.wait_for_timeout(114);p.keyboard.up(k)
    stationary('height keys do not fly',f,done(p))
    p.keyboard.press('ArrowLeft')
    p.keyboard.press('+')
    after=done(p)
    check('turn and zoom stay on spot',math.dist(f['eye'],after['eye'])<.0001 and after['fov']<f['fov'])
    p.keyboard.down('w')
    p.wait_for_timeout(510)
    p.keyboard.up('w')
    walked=done(p)
    check('walk speed',.7<walked['meters']<1.9,walked['meters'])
    p.keyboard.press('g')
    stationary('return to exact orbit',before,done(p))
    p.keyboard.press('r')
    ids=p.locator('[data-start]').evaluate_all('es=>es.map(x=>Number(x.dataset.start))')
    check('distinct stops',len(ids)>=54 and {39,517,519,521,527,529,556,905}.issubset(ids) and len(set(ids))==len(ids))
    p.locator('[data-section-id="1"]').click()
    check('filter entrances',p.locator('[data-start]:visible').count()==21)
    p.locator('[data-section-id="2"]').click()
    check('filter stairs',p.locator('[data-start]:visible').count()==5)
    p.keyboard.press('Escape')
    check('dialog restores focus',p.evaluate("document.activeElement.id")== 'spScene')
    for id in ids:
        f=start(p,id)
        check(str(id)+' landed',f['mode']['grounded'] and f['meters']==0 and -5<f['eye'][2]<85,f['eye'])
        if id in (137,421,449,465,499,502,330,39,317,322,344,261,348,253,170,85,82,123,135,69,273):
            check(str(id)+' entrance',p.locator('#spDoor').is_visible() and not f['mode']['inside'])
            p.keyboard.press('Enter')
            p.wait_for_function('()=>inspect3D.mode.inside')
            inside=done(p)
            check(str(id)+' inside',inside['mode']['grounded'] and p.locator('#spDoor').is_visible() and 3<math.dist(inside['eye'],f['eye'])<8)
            cmd(p,'door')
            p.wait_for_function('()=>!inspect3D.mode.inside')
            out=done(p)
            check(str(id)+' outside',out['mode']['grounded'] and math.dist(out['eye'],f['eye'])<1.4)
    p.keyboard.press('Escape')
    stationary('return across all stops',before,done(p))
    f=start(p,144)
    p.keyboard.press('ArrowUp');p.keyboard.press('-')
    saved=done(p)
    check('upper floor',saved['eye'][2]>25 and saved['mode']['inside'],saved['eye'])
    cmd(p,'settings');cmd(p,'save');p.keyboard.press('Home')
    done(p)
    cmd(p,'settings');cmd(p,'open')
    p.wait_for_selector('.sp-onfoot')
    stationary('restore remembered floor and lens',saved,done(p))
    p.keyboard.press('f')
    g=done(p)
    check('switch to free',g['mode']['walk'] and not g['mode']['grounded'])
    stationary('free does not move viewpoint',saved,g)
    p.keyboard.press('Home');done(p)
    p.goto(url+'/v26')
    p.wait_for_function('()=>!inspect3D.mode.ortho && inspect3D.mode.key==="bridge"')
    at_bridge=done(p)
    p.keyboard.press('g')
    p.wait_for_selector('.sp-onfoot')
    at_eye=done(p)
    check('start at current near view',math.dist(at_eye['eye'],at_bridge['eye'])<.2)
    p.keyboard.press('g')
    stationary('return to named view',at_bridge,done(p))
    p.goto(url+'/w421')
    p.wait_for_selector('#spDoor')
    cmd(p,'door');p.wait_for_function('()=>inspect3D.mode.inside')
    f=done(p)
    # Landing centre to landing centre spans 9.57 m. There is a wall
    # beyond the mezzanine. Reversing into it would change the return path.
    p.evaluate("""()=>{for(let n=0;n<160;n++)inspect3D.move(0,1,0,9.57/160/1.67)}""")
    up=done(p)
    check('steps raise camera',abs(up['eye'][2]-6.608)<.08 and abs(up['meters']-9.57)<.05,[f['eye'],up['eye']])
    p.evaluate("""()=>{for(let n=0;n<160;n++)inspect3D.move(0,-1,0,9.57/160/1.67)}""")
    down=done(p)
    check('steps descend',math.dist(f['eye'],down['eye'])<.15,down['eye'])
    print('Desktop',len(ids),'stops and 21 entries',flush=True)

def touch(p):
    boot(p)
    cmd(p,'foot');p.wait_for_selector('.sp-onfoot')
    before=done(p)
    cdp=p.context.new_cdp_session(p)
    def dispatch(kind,*points):
        cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[
            {'x':x,'y':y,'id':i+5,'radiusX':2,'radiusY':2} for i,(x,y) in enumerate(points)]})
    r=p.locator('#spPad').bounding_box()
    left=(r['x']+r['width']/2,r['y']+13)
    dispatch('touchStart',left)
    p.wait_for_timeout(150)
    dispatch('touchStart',left,(280,350))
    for x in range(268,184,-18):
        dispatch('touchMove',left,(x,350))
        p.wait_for_timeout(30)
    dispatch('touchEnd')
    f=done(p)
    check('two fingers walk and turn',f['meters']>.22 and abs(f['cursor']['az']-before['cursor']['az'])>.03,f['meters'])
    p.wait_for_timeout(280)
    stationary('release stops stick',f,done(p))
    cmd(p,'starts');p.locator('[data-start="502"]').click();p.wait_for_selector('#spDoor')
    cmd(p,'door');p.wait_for_function('()=>inspect3D.mode.inside');done(p)
    for x,y in [(320,670),(390,844),(568,320),(667,375),(740,344),(844,390),(768,1024),(910,600),(1024,768),(1280,720)]:
        p.set_viewport_size(dict(width=x,height=y))
        p.wait_for_timeout(100)
        errors=p.evaluate("""()=>{
          const ids=['#spPad','#spTop','#spTrail','#spDock','#spMetrics','.sp-palette','#spTip'];
          const boxes=ids.map(s=>document.querySelector(s).getBoundingClientRect());
          const issues=[];
          boxes.forEach((a,i)=>{
            if(!a.width)return;
            if(a.left<0||a.top<0||a.right>innerWidth+1||a.bottom>innerHeight+1)issues.push(ids[i]);
            boxes.slice(0,i).forEach((b,j)=>{
              if(Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top))issues.push(ids[i]+'+'+ids[j]);
            });
          });
          return issues;
        }""")
        check(f'touch {x}x{y}',not errors,errors)

def main():
    with sync_playwright() as s:
        b=s.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
        try:
            p=b.new_page(viewport=dict(width=1220,height=760),offline=True)
            desktop(p);p.close()
            p=b.new_page(viewport=dict(width=390,height=844),offline=True,has_touch=True,is_mobile=True,reduced_motion='reduce')
            touch(p)
        finally:b.close()

if __name__=='__main__':
    try:main()
    finally:
        (root/'work/walk_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['errors'][:6])
    if report['errors']:sys.exit(1)
