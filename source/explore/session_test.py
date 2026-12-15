"""Verify a remembered custom camera survives a new browser and port.
Headless sessions use an isolated QA file in work/.
"""
import json,time,sys,subprocess,math
from pathlib import Path
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[2]
runtime=base/'tools/blender-4.5.17-windows-x64/4.5/python/bin/python.exe'
qa=base/'work/last_qa_view.json'
def run(pw,i,foot=False,historic=False):
    session=subprocess.Popen([str(runtime),'-I','-B','-X','utf8','source/live.py','--headless'],cwd=base,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf8',creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
    url=session.stdout.readline().strip().split('#')[0]
    assert url.startswith('http://127.0.0.1:')
    errors=[]
    browser=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
    try:
        p=browser.new_page(viewport=dict(width=1270,height=811),locale='zh-CN',reduced_motion='reduce')
        p.set_default_timeout(35000)
        p.on('pageerror',lambda v:errors.append(str(v)))
        p.on('request',lambda q:errors.append(q.url)if q.url.startswith('http')and not q.url.startswith(url) else None)
        def cmd(k):
            p.locator('[data-cmd="'+k+'"]').first.click()
        def save():
            with p.expect_response(lambda r:r.url==url+'frame/bookmark')as ev:cmd('save')
            a=ev.value
            assert a.ok,a.status
            camera=a.json()['camera']
            assert camera==json.loads(qa.read_bytes())
            return camera
        def toastgone():
            p.wait_for_selector('#spToast',state='hidden')
            p.wait_for_timeout(1250)
        p.goto(url+('#space/v381'if i==0 else'#space'))
        p.wait_for_selector('#spacePage[data-loaded="yes"]')
        p.wait_for_timeout(1500)
        if historic:
            if i==0:
                p.goto(url+'#space/v500')
                p.wait_for_function("()=>document.querySelector('#spInfo h2')?.textContent===CAMPUS.views[500].title")
            else:
                cmd('settings');cmd('open')
                p.wait_for_url(url+'#space/v500')
            p.wait_for_timeout(850)
            cmd('settings')
            result=save()
            assert result['current']==500 and result['mode']['era']==185
        elif foot:
            if i==0:
                p.keyboard.press('r')
                p.locator('[data-start="144"]').click()
                p.wait_for_selector('.sp-onfoot')
                p.locator('#spScene').focus()
                p.keyboard.press('ArrowLeft')
                p.keyboard.press('+')
            else:
                cmd('settings');cmd('open')
                p.wait_for_selector('.sp-onfoot')
            p.wait_for_timeout(650)
            cmd('settings')
            result=save()
            assert result['mode']['walk'] and result['mode']['grounded'] and result['mode']['inside']
            assert result['current']==144 and result['cursor']['z']>25
            assert p.locator('[data-cmd=foot]').get_attribute('aria-pressed')=='true'
        elif i==0:
            p.locator('#spScene').focus()
            p.keyboard.press('ArrowRight')
            p.keyboard.press('+')
            p.wait_for_timeout(1500)
            p.keyboard.press('b')
            p.locator('#spScene').click(position=dict(x=526,y=265))
            p.locator('#spToast').filter(has_text='焦平面').wait_for(state='visible')
            p.locator('[data-tone=gold]').click()
            cmd('settings')
            p.locator('#spAltitude').focus()
            p.keyboard.press('Home')
            for n in range(6):p.keyboard.press('ArrowRight')
            assert p.locator('#spElevation').text_content()=='9°'
            p.locator('#spIris').focus();p.keyboard.press('Home')
            for n in range(6):p.keyboard.press('PageUp')
            p.locator('[data-opt=people]').uncheck()
            p.locator('#spQuality').select_option('fine')
            result=save()
            assert result['current']==381 and result['mode']['focal'] and result['mode']['gold']and not result['mode']['people']
            assert result['mode']['strength']>40
            assert result['mode']['lowEl']==9 and result['mode']['sunEl']==37.79
        else:
            cmd('settings');cmd('open')
            p.wait_for_url(url+'#space/v381')
            p.wait_for_timeout(1380)
            cmd('settings')
            assert p.locator('#spQuality').input_value()=='fine'
            assert p.locator('#spIris').is_visible()
            assert p.locator('#spAltitude').input_value()=='9'
            result=save()
        toastgone()
        p.mouse.move(1,1)
        p.locator('#spScene').screenshot(path=base/f'work/session_{2 if historic else int(foot)}_{i}.jpg',quality=90)
        assert not errors,errors
        print('Saved'if not i else'Restored',i,result['current'],result['mode']['strength'],result['cursor']['fov'],flush=True)
        p.close()
    finally:
        browser.close()
        if session.poll() is None:
            try:
                from urllib.request import Request,urlopen
                r=Request(url+'frame/bye',data=b'{}',headers={'X-Jiading-Viewer':'1','Content-Type':'application/json','Origin':url.rstrip('/').rsplit('/',1)[0]})
                with urlopen(r,timeout=8)as res:res.read()
            except OSError:pass
        session.wait(timeout=16)
    return result
with sync_playwright()as pw:
    for foot,historic in [(False,False),(True,False),(False,True)]:
      states=[run(pw,i,foot,historic)for i in range(2 if foot or historic else 3)]
      for a,b in zip(states,states[1:]):
        for k in a:
            if k!='cursor':assert a[k]==b[k],(k,a[k],b[k])
        for name,v in a['cursor'].items():
            assert abs(v-b['cursor'][name])<.000001,(name,v,b['cursor'][name])
print('Restored focus, on-foot height and historic signage on fresh ports and browsers.')
