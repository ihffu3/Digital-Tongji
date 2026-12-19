"""Smoke test the public launcher and standalone HTML, without inspect3D."""
import json, sys, re
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
from gestures import root,work,check,report

def verify(browser,target,label):
    url=target.as_uri()
    inline=label!='launcher'
    issues=[]
    def traffic(request):
        parts=urlsplit(request.url)
        if parts.scheme in ('blob','data','about'):return
        if parts.scheme!='file' or inline and unquote(parts.path)!=unquote(urlsplit(url).path):
            issues.append('outside release '+request.url[:160])
    def trial(name,ok,data=None):check(label+' '+name,ok,data)
    p=browser.new_page(offline=True,reduced_motion='reduce',locale='zh-CN',viewport={'width':1344,'height':800})
    p.set_default_timeout(100000)
    p.on('request',traffic)
    p.on('requestfailed',lambda q:issues.append(('failed',q.url[:150])))
    p.on('pageerror',lambda e:issues.append(str(e)[:180]))
    p.on('console',lambda m:issues.append(m.text[:160]) if m.type=='error' else None)
    # Observe the viewer's own decoder, including the 12 source images of its
    # WebGL texture array. No replacement bytes, network paths or QA globals.
    p.add_init_script("""
      window.decodedMaps=0;
      const original=HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode=async function(...args){
        const result=await original.apply(this,args);
        if(this.naturalWidth===1024&&this.naturalHeight===1024&&this.src.startsWith('data:image/jpeg;'))decodedMaps++;
        return result;
      };
      Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});
    """)
    E=p.evaluate
    p.goto(url+'#space/v26',timeout=120000,wait_until='commit')
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    p.wait_for_function('decodedMaps>=12')
    p.wait_for_function("document.querySelector('#spInfo h2')?.textContent===CAMPUS.views[26].title")
    trial('twelve 1K JPEGs decoded',E('decodedMaps')==12,E('decodedMaps'))
    trial('release-only entry',E("typeof inspect3D==='undefined'&&!!CAMPUS.files") if inline else E("typeof inspect3D==='undefined'&&!CAMPUS.files"))
    p.locator('[data-tone=gold]').click()
    p.locator('[data-cmd=settings]').click()
    p.locator('#spAltitude').focus()
    p.keyboard.press('Home')
    for _ in range(7):p.keyboard.press('ArrowRight')
    p.locator('[data-cmd=share]').click()
    field=p.locator('textarea.sp-copy')
    link=field.input_value()
    hash='#'+link.split('#',1)[1]
    trial('manual copy link',bool(re.fullmatch(r'#space/c1-[\w-]{78,196}',hash)),len(hash))
    p.locator('[data-cmd=dismiss]').click()
    p.goto(p.url.split('#')[0]+'#space/w137')
    p.wait_for_selector('#spMini')
    p.wait_for_selector('#spDoor')
    p.wait_for_function("document.querySelector('#spMini canvas').width>0")
    trial('walking map and portal',p.locator('#spMini').is_visible() and p.locator('#spDoor').is_visible())
    p.locator('#spMini').click()
    trial('map collapsed',p.locator('#spMini').get_attribute('aria-expanded')=='false')
    p.goto(url+hash,timeout=120000,wait_until='commit')
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    p.wait_for_function("h=>location.hash===h&&document.querySelector('#spacePage').dataset.look==='gold'",arg=hash)
    p.locator('[data-cmd=settings]').click()
    trial('restored 10 degree sun',p.locator('#spAltitude').input_value()=='10')
    p.locator('[data-cmd=unsets]').click()
    p.locator('#spBrowse').click()
    p.locator('#spViews input').fill('nyg')
    trial('phonetics',p.locator('#spSpots [data-go]').first.get_attribute('data-go')=='26')
    p.locator('#spCategories [data-id=history]').click()
    trial('timeline',p.locator('#spThumbs [data-view]').count()==16)
    p.locator('#spThumbs [data-view="500"]').click()
    p.wait_for_function("document.querySelector('#spInfo h2')?.textContent===CAMPUS.views[500].title")
    p.wait_for_function("document.querySelector('#spProgress').hidden")
    p.wait_for_timeout(800)
    trial('old sign and GPU',p.url.endswith('#space/v500') and E("document.querySelector('#spScene').getContext('webgl2').getError()===0"))
    trial('zero remote, runtime or missing-file issues',not issues,issues[:5])
    p.close()

if __name__=='__main__':
    targets={'launcher':root/'打开三维校园.html','compact':root/'release/数字同济·嘉定校区·轻量图集.html','full':root/'release/数字同济·嘉定校区.html'}
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
            for label in (sys.argv[1:] or ['launcher','compact']):verify(browser,targets[label],label)
            browser.close()
    finally:
        (work/'offline_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
