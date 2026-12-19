"""Browser regressions for on-foot routes. Run after building the QA page."""
import json
import math
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
url=(root/'output/本机测试页.html').as_uri()+'#space'
checks=[]
failures=[]
station_counts={'avenue':13,'library-road':7,'butterfly':5,'library':5,
                'spiral':5,'theatre':6,'youyuan':10,'jishi':11,'west-courts':12}

def check(title,ok,detail=''):
    checks.append([title,bool(ok),detail])
    if not ok:
        failures.append(title)
        print('FAIL',title,detail,flush=True)

def open_scene(p,part=''):
    p.set_default_timeout(75000)
    p.on('pageerror',lambda e:failures.append(str(e)[:190]))
    p.on('console',lambda m:failures.append(m.text[:160])if m.type=='error'else None)
    p.on('request',lambda r:failures.append(r.url[:110])if r.url.startswith('http')else None)
    p.goto(url+part)
    p.wait_for_selector('#spacePage[data-loaded=yes]')

def finish(p):
    p.evaluate('inspect3D.idle()')
    return p.evaluate('inspect3D.frame()')

def button(p,name):
    return p.locator('[data-travel="'+name+'"]')

def at_station(p,code):
    p.wait_for_function("""k=>{
        const panel=document.querySelector('#spRoute');
        return location.hash==='#space/r-'+k&&inspect3D.mode.grounded&&
          !panel.hidden&&!panel.inert&&panel.dataset.stationKey==='r-'+k;
    }""",arg=code)

def audit(p,name):
    src=root/'tools/guide-dev/node_modules/axe-core/axe.min.js'
    if not src.is_file():return
    if not p.evaluate('!!window.axe'):p.add_script_tag(path=src)
    results=p.evaluate("""async()=>{
        const r=await axe.run(document,{preload:false,runOnly:{type:'tag',
          values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
        return r.violations.map(a=>[a.id,a.nodes.slice(0,3).map(n=>n.target)])
    }""")
    check('accessibility '+name,not results,results)

def desk(p):
    open_scene(p)
    before=finish(p)
    p.keyboard.press('r')
    p.locator('[data-section-id=routes]').click()
    routes=p.locator('[data-route]').evaluate_all('a=>a.map(b=>b.dataset.route)')
    check('nine routes',set(routes)==station_counts.keys(),routes)
    check('other filters hidden',not p.locator('#spStops').is_visible())
    audit(p,'routes')
    for name in routes:
        p.locator('[data-route="'+name+'"]').click()
        total=p.locator('[data-station]').count()
        check(name+' count',total==station_counts[name],total)
        fig=p.locator('.sp-course-figure')
        caption=fig.locator('figcaption').text_content()
        if name in ('spiral','library','theatre'):
            rises={'spiral':72,'library':96,'theatre':22}
            check(name+' elevation',caption.startswith(str(rises[name])+' 级') and '升高' in caption)
        else:
            check(name+' map',fig.locator('svg image').count()==1)
        middle=p.locator('[data-station="2"]')
        middle.focus()
        check(name+' interactive highlight','第 3 站' in fig.locator('small').inner_text())
        if name=='theatre':
            audit(p,'route plot')
            fig.locator('button').click()
            p.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>0")
            p.keyboard.press('Escape')
            check('return from still to route',p.locator('#spTrails').is_visible())
        first=p.locator('[data-station="0"] span:not(.ic)').text_content()
        p.locator('[data-legs=reverse]').click()
        check(name+' reverse',p.locator('[data-station] span:not(.ic)').last.text_content()==first)
        p.locator('[data-legs=list]').click()
    p.locator('[data-route=theatre]').click()
    p.locator('[data-station="0"]').click()
    at_station(p,'theatre-f1')
    initial=finish(p)
    audit(p,'guided walk')
    check('stage eye',math.dist(initial['eye'],[-375.58661,84.25876,1.838])<.015,initial['eye'])
    check('back disabled',button(p,'prev').is_disabled())
    check('show current stop','舞台边' in button(p,'photo').inner_text())
    button(p,'photo').click()
    p.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>0")
    check('station picture',p.locator('#enlarged').get_attribute('src').endswith('529.jpg'))
    p.keyboard.press('Escape')
    at_station(p,'theatre-f1')
    check('close returns to same foot',math.dist(initial['eye'],finish(p)['eye'])<.0001)
    p.keyboard.press('p')
    p.wait_for_function('()=>inspect3D.frame().meters>.2')
    p.keyboard.press('p')
    paused=finish(p)
    p.wait_for_timeout(300)
    check('P pauses',math.dist(paused['eye'],finish(p)['eye'])<.0002)
    button(p,'follow').click()
    at_station(p,'theatre-f2')
    second=finish(p)
    check('walk to piano',abs(second['meters']-5.928)<.025,second['meters'])
    check('piano stop picture',button(p,'photo').get_attribute('data-view')=='533')
    check('at piano',math.dist(second['eye'],[-372.50952,89.32574,1.838])<.015,second['eye'])
    button(p,'follow').click()
    p.wait_for_function('()=>inspect3D.frame().meters>6.12')
    p.keyboard.press('ArrowLeft')
    stop=finish(p)
    p.wait_for_timeout(210)
    check('manual control pauses',math.dist(stop['eye'],finish(p)['eye'])<.0002)
    button(p,'list').click()
    p.locator('[data-legs=reverse]').click()
    p.locator('[data-station="0"]').click()
    at_station(p,'theatre-b1')
    check('booth height',abs(finish(p)['eye'][2]-5.851)<.01)
    button(p,'follow').click()
    at_station(p,'theatre-b2')
    flight=finish(p)
    check('descends physical stairs',2.4<flight['eye'][2]<4.55,flight['eye'])
    button(p,'next').click()
    at_station(p,'theatre-b3')
    button(p,'prev').click()
    at_station(p,'theatre-b2')
    button(p,'off').click()
    check('exit only guidance',p.evaluate("inspect3D.mode.grounded&&document.querySelector('#spRoute').hidden"))
    p.keyboard.press('g')
    back=finish(p)
    check('G restores exact orbit',math.dist(before['eye'],back['eye'])<.00001,back['eye'])
    # A transfer requires a click. Body coordinates match at the outdoor
    # junctions. Only the named east door may also change the indoor flag.
    for start,link,door in [('avenue-f7','jishi-f1',False),
                            ('jishi-b11','avenue-f7',False),
                            ('jishi-b11','avenue-b7',False),
                            ('avenue-f13','library-road-f1',False),
                            ('library-road-b7','avenue-b1',False),
                            ('library-road-f7','library-f1',True),
                            ('library-b5','library-road-b1',True)]:
        p.evaluate("key=>{location.hash='#space/r-'+key}",start)
        at_station(p,start)
        old=finish(p)
        button(p,'list').click()
        jump=p.locator('[data-transfer="r-'+link+'"]')
        check('one transfer '+start+link,jump.count()==1)
        if start=='avenue-f7':audit(p,'transfer list')
        jump.click()
        at_station(p,link)
        new=finish(p)
        gap=math.dist(new['eye'],old['eye'])
        check('transfer feet '+start+link,4.64<gap<4.66 if door else gap<.002,gap)
        check('inside change '+start+link,(new['mode']['inside']!=old['mode']['inside'])==door)
    p.evaluate("location.hash='#space/r-youyuan-f10'")
    at_station(p,'youyuan-f10')
    p.wait_for_selector('#spDoor')
    check('post office at final stop','同济邮局' in p.locator('#spDoor').inner_text())
    check('porch picture',button(p,'photo').get_attribute('data-view')=='554')
    p.locator('#spDoor').click()
    p.wait_for_function('()=>inspect3D.mode.inside')
    check('post office floor',abs(finish(p)['eye'][2]-1.77696)<.012)
    p.locator('#spDoor').click()
    p.wait_for_function('()=>!inspect3D.mode.inside')
    print('Route desktop complete',flush=True)
    if '--all-stops' in sys.argv:
        for name,n in station_counts.items():
            for direct in 'fb':
                for i in range(1,n+1):
                    key=name+'-'+direct+str(i)
                    p.evaluate("k=>{location.hash='#space/r-'+k}",key)
                    try:
                        p.wait_for_function("""n=>inspect3D.mode.grounded&&
                          document.querySelector('[data-travel=list]').textContent===n&&
                          !document.querySelector('#spRoute').hidden""",arg=f'{i} / {n}',timeout=16000)
                    except Exception:
                        print('Stopping point failed',key,p.locator('#spRoute').inner_text(),flush=True)
                        raise
                    at_station(p,key)
                    check(key,p.evaluate('inspect3D.frame().eye.every(Number.isFinite)'))
                    if name=='avenue' and i==7:
                        f=finish(p)
                        check(key+' viewpoint',math.dist(f['eye'],[-41.586,-107.414,1.739121])<.002)
                        check(key+' photograph',button(p,'photo').get_attribute('data-view')=='46')
                        look=[b-a for a,b in zip(f['eye'],f['target'])]
                        azimuth=math.atan2(-look[0],look[1])
                        check(key+' look direction',abs(azimuth-.32482)<.004,azimuth)
            print(name,'all starts in both directions',flush=True)

def touch(p):
    open_scene(p,'/r-youyuan-f1')
    at_station(p,'youyuan-f1')
    finish(p)
    p.wait_for_selector('#spDoor')
    check('linked outdoor route','友园' in p.locator('#spDoor').inner_text())
    sizes=[(320,570),(355,638),(390,844),(428,720),(568,320),(620,360),
           (685,323),(740,344),(834,390),(768,1024),(910,600),(1110,652),(1280,720)]
    for x,y in sizes:
        p.set_viewport_size(dict(width=x,height=y))
        p.wait_for_timeout(156)
        errors=p.evaluate("""()=>{
          const ids=['#spPad','#spTop','#spRoute','#spDoor','#spDock','#spMetrics','.sp-palette','#spTip'];
          const rect=s=>document.querySelector(s).getBoundingClientRect();
          const issues=[];
          ids.forEach((sel,i)=>{
            const a=rect(sel);
            if(!a.width)return;
            if(a.left<0||a.top<0||a.right>innerWidth+1||a.bottom>innerHeight+1)issues.push(sel);
            for(const name of ids.slice(0,i)){
              const b=rect(name);
              if(Math.min(a.right,b.right)>Math.max(a.left,b.left)+.5&&
                 Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+.5)issues.push(sel+'+'+name);
            }
          });
          for(const icon of ['prev','face','next','photo','off']){
            if(!rect('[data-travel="'+icon+'"] .ic').width)issues.push(icon);
          }
          return issues;
        }""")
        check(f'controls {x}x{y}',not errors,errors)
    p.set_viewport_size(dict(width=390,height=844))
    button(p,'photo').tap()
    p.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>0")
    p.keyboard.press('Escape')
    at_station(p,'youyuan-f1')
    check('touch still on route',p.locator('#spRoute').is_visible())
    p.locator('#spDoor').tap()
    p.wait_for_function('()=>inspect3D.mode.inside')
    check('manual doorway leaves route',not p.locator('#spRoute').is_visible())
    p.locator('#spDoor').tap()
    p.wait_for_function('()=>!inspect3D.mode.inside')
    p.locator('#spTrail [data-cmd=starts]').tap()
    p.locator('[data-section-id=routes]').tap()
    p.locator('[data-route=butterfly]').tap()
    p.locator('[data-station="3"]').tap()
    at_station(p,'butterfly-f4')
    button(p,'follow').tap()
    p.wait_for_function('()=>inspect3D.frame().meters>.2')
    p.locator('#spScene').tap(position={'x':185,'y':330})
    f=finish(p)
    p.wait_for_timeout(200)
    check('touch interrupts walk',math.dist(f['eye'],finish(p)['eye'])<.001)
    # Delay the previous link until a second destination is already visible.
    # A stale landing must neither accept a click nor reclaim the camera.
    p.evaluate("""()=>{
        const engine=inspect3D,land=engine.pedestrian;
        window.slowTransition=null;
        engine.pedestrian=(...args)=>{
            engine.pedestrian=land;
            const stall=new Promise(resolve=>window.releaseStation=resolve);
            return window.slowTransition=stall.then(()=>land(...args));
        };
        location.hash='#space/r-youyuan-f10';
    }""")
    p.wait_for_function('()=>!!window.slowTransition')
    check('old controls disabled',p.locator('#spRoute').evaluate('e=>e.inert'))
    p.evaluate("location.hash='#space/r-avenue-f7'")
    at_station(p,'avenue-f7')
    p.evaluate('()=>{window.releaseStation();return window.slowTransition}')
    check('latest click wins',p.locator('#spRoute').get_attribute('data-station-key')=='r-avenue-f7')
    check('no stale landing',math.dist(finish(p)['eye'],[-41.586,-107.414,1.739121])<.002)
    p.set_viewport_size(dict(width=320,height=570))
    button(p,'list').tap()
    link=p.locator('[data-transfer="r-jishi-f1"]')
    link.scroll_into_view_if_needed()
    check('transfer width',link.evaluate("b=>b.getBoundingClientRect().right<=innerWidth"))
    link.tap()
    at_station(p,'jishi-f1')
    check('touch transfer at artwork',math.dist(finish(p)['eye'],[-41.586,-107.414,1.739121])<.002)
    print('Route touch complete',flush=True)

def main():
    with sync_playwright() as s:
        b=s.chromium.launch(channel='msedge',headless=True,
            args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
        try:
            if '--touch' not in sys.argv:
                p=b.new_page(offline=True,viewport=dict(width=1250,height=810))
                desk(p)
                p.close()
            p=b.new_page(offline=True,has_touch=True,is_mobile=True,reduced_motion='reduce',
                         viewport=dict(width=390,height=844))
            touch(p)
        except Exception:
            p.screenshot(path=root/'work/route-failure.png',timeout=16000)
            raise
        finally:
            b.close()

if __name__=='__main__':
    try:main()
    finally:
        (root/'work/route_test.json').write_text(json.dumps(checks,ensure_ascii=False,indent=1),encoding='utf8')
        print('Route checks',len(checks),failures[:5])
    assert not failures
