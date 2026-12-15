"""Capture the walk chooser from the actual WebGL landing points.

Run after building the QA viewer. By default the previews stay under work/
for visual inspection. --install copies verified results into the viewer.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
root=Path(__file__).resolve().parents[2]
out=root/'work/walk'
out.mkdir(exist_ok=True)
url=(root/'output/本机测试页.html').as_uri()+'#space'
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',headless=True,
        args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
    p=browser.new_page(viewport=dict(width=504,height=240),device_scale_factor=1,
        offline=True,reduced_motion='reduce')
    p.on('pageerror',lambda e:errors.append(str(e)[:220]))
    p.set_default_timeout(36000)
    p.goto(url)
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    p.evaluate('inspect3D.idle()')
    p.keyboard.press('r')
    ids=p.locator('[data-start]').evaluate_all('es=>es.map(e=>Number(e.dataset.start))')
    assert len(set(ids))==len(ids) and len(ids)>=28
    p.keyboard.press('Escape')
    p.add_style_tag(content="""
        body{overflow:hidden}
        #spacePage{position:fixed;inset:0;height:100dvh;min-height:0;z-index:1000}
        #spacePage .sp-window>:not(#spScene){display:none!important}
        #spScene{outline:0!important;box-shadow:none!important}
    """)
    p.evaluate('inspect3D.style({performance:"fine"})')
    for n in ids:
        p.goto(url+'/w'+str(n))
        p.wait_for_function("""n=>location.hash==='#space/w'+n&&inspect3D.mode.grounded""",arg=n)
        p.evaluate('inspect3D.idle()')
        p.wait_for_timeout(190)
        p.evaluate('inspect3D.idle()')
        assert not p.locator('#spToast').text_content().startswith('这里没有合适')
        target=out/f'{n:03d}.jpg'
        p.screenshot(path=str(target),type='jpeg',quality=88)
        assert target.stat().st_size>1600
        print(n,target.stat().st_size,flush=True)
    browser.close()
assert not errors,errors[:6]
if '--install' in sys.argv:
    dest=root/'output/导览资源/walk'
    dest.mkdir(exist_ok=True)
    for n in ids:shutil.copyfile(out/f'{n:03d}.jpg',dest/f'{n:03d}.jpg')
print('Walk previews:',len(ids))
