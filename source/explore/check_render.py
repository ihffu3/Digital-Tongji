from pathlib import Path
import time,sys,os,subprocess,json,traceback,re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
exe=root/'tools/blender-4.5.17-windows-x64/4.5/python/bin/python.exe'
p=subprocess.Popen([str(exe),'-I','-B','-X','utf8','source/live.py','--headless'],cwd=root,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8',creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
def say(*args):print(*args,flush=True)
def logs(want=''):
    for log in (root/'tmp').glob('session-*/blender.log'):
        content=log.read_text('utf8',errors='ignore')
        if want=='tail':say(content[-1147:])
        else:say([l for l in content.splitlines()if l.startswith(('SHOT','FINISH','READY'))][-3:])
def assert_ok(b,msg):
    if not b:logs('tail');raise RuntimeError(msg)
out=root/'work/liveQA'
out.mkdir(exist_ok=True)
url=p.stdout.readline().strip().split('#')[0]
assert url.startswith('http://127.0.0.1:'),url
try:
    with sync_playwright()as playwright:
        browser=playwright.chromium.launch(headless=True,channel='chrome',args=['--disable-extensions','--disable-background-networking','--disk-cache-size=6291456'])
        ctx=browser.new_context(locale='zh-CN',reduced_motion='reduce',viewport={'width':1240,'height':800})
        page=ctx.new_page()
        errors=[]
        page.on('pageerror',lambda e:(errors.append(str(e)),say('PAGE',str(e)[:400])))
        page.on('console',lambda m:say('BROWSER',m.type,m.text[:360])if m.type in ('error','warning')else None)
        page.on('response',lambda r:say('HTTP',r.status,r.url[len(url):180])if not r.ok and r.status!=304 else None)
        page.set_default_timeout(20000)
        data=sys.argv[1:]or['26','144','202','22d','237']
        for s in data:
            move='d'in s
            n=int(s.strip('dgnfhbu'))
            # A second pass at the same viewpoint must not reuse the
            # comparison wheel motion performed at the end of the last pass.
            if page.url.endswith(f'#space/v{n}'):
                page.goto(url+'#space',wait_until='domcontentloaded')
                page.wait_for_timeout(120)
            page.goto(url+f'#space/v{n}',wait_until='domcontentloaded')
            page.wait_for_selector('#spacePage[data-loaded="yes"]')
            page.wait_for_timeout(1150)
            if 'g'in s:page.locator('[data-tone=gold]').click()
            if 'n'in s:page.locator('[data-tone=night]').click()
            if 'u'in s:
                page.locator('[data-cmd=settings]').click()
                page.locator('#spAltitude').focus()
                page.keyboard.press('Home')
                for _ in range(11):page.keyboard.press('ArrowRight')
                assert_ok(page.locator('#spElevation').text_content()=='14°','height')
                page.locator('[data-cmd=unsets]').click()
            if 'f'in s:
                page.locator('[data-cmd=settings]').click()
                page.locator('#spQuality').select_option('fine')
                page.locator('[data-cmd=unsets]').click()
            if move:
                page.locator('[data-cmd=orbit]').click()
                page.mouse.move(614,360);page.mouse.down()
                page.mouse.move(727,409,steps=12);page.mouse.up()
                page.mouse.wheel(0,-150)
                page.wait_for_timeout(950)
            if 'h'in s:
                page.locator('[data-cmd=settings]').click()
                page.locator('[data-opt=people]').uncheck()
                page.locator('[data-cmd=unsets]').click()
            if 'b'in s:
                page.locator('#spScene').focus();page.keyboard.press('b')
                box=page.locator('#spScene').bounding_box()
                # Off-centre people and props. At this aspect ratio the
                # centre of 402 and 409 looks past the subject.
                targets={381:(.36,.284),380:(.35,.57),144:(.51,.635),
                         402:(.397,.233),406:(.581,.536),409:(.406,.587),411:(.369,.669)}
                x,y=targets.get(n,(.5,.5)) if not move else (.5,.5)
                page.mouse.click(box['x']+x*box['width'],box['y']+y*box['height'])
                page.locator('#spToast').filter(has_text='焦平面').wait_for(state='visible')
                toast=page.locator('#spToast').inner_text()
                say('LENS',toast)
                if not move and 'h' not in s and n in (402,406,409,411):
                    depth=float(re.search(r'([0-9.]+)\s*米',toast).group(1))
                    expected={402:2.62,406:1.82,409:2.01,411:1.42}[n]
                    assert_ok(abs(depth-expected)<.48,(n,depth,expected))
                page.wait_for_timeout(3150)
            say('LOOK',s,page.locator('#spInfo h2').text_content())
            page.screenshot(path=out/f'before{s}.jpg',quality=86)
            t=time.monotonic()
            page.locator('[data-cmd=refine]').click()
            page.wait_for_selector('#spPolish:not([hidden]),#spNote[open]',timeout=170000)
            if page.locator('#spNote').is_visible():
                assert_ok(False,page.locator('#spNote').text_content())
            say('COMPLETED',s,round(time.monotonic()-t,2),page.locator('#spRender').inner_text(),page.eval_on_selector('#spPolish','e=>[e.naturalWidth,e.naturalHeight]'))
            logs()
            page.screenshot(path=out/f'after{s}.jpg',quality=94)
            with page.expect_download()as sub:
                page.locator('#spRender a').click()
            sub.value.save_as(out/f'render{s}.jpg')
            page.locator('[data-r=compare]').hover();page.mouse.down()
            assert_ok(page.eval_on_selector('#spPolish','e=>e.style.opacity')=='0','compare')
            page.mouse.up()
            assert_ok(page.eval_on_selector('#spPolish','e=>e.style.opacity')=='1','end compare')
            page.locator('#spScene').focus()
            page.keyboard.press('Space')
            page.wait_for_timeout(220)
            assert_ok(page.locator('#spPolish').is_visible(),'hide controls must keep rendered picture')
            page.keyboard.press('Space')
            page.wait_for_timeout(220)
            assert_ok(page.locator('#spPolish').is_visible(),'unhide')
            page.mouse.move(598,376);page.mouse.wheel(0,-87)
            page.wait_for_selector('#spPolish[hidden]',state='attached')
            assert_ok(not errors,errors)
        say('DONE',len(data),len(errors))
        page.close();browser.close()
except Exception:
    logs('tail');traceback.print_exc();sys.exit(1)
finally:
    if p.poll()is None:
        try:
            import urllib.request
            r=urllib.request.Request(url+'frame/bye',data=b'{}',headers={'Content-Type':'application/json','Origin':url.rstrip('/').rsplit('/',1)[0],'X-Jiading-Viewer':'1'})
            with urllib.request.urlopen(r,timeout=8)as response:response.read()
        except Exception:pass
    try:p.wait(timeout=8);say('EXIT',p.returncode)
    except subprocess.TimeoutExpired:say('STOP_PENDING')
