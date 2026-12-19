"""Offline Chrome UI verification. Browser is launched with its own temporary profile.
Install playwright for the project Python, and optionally axe-core in tools/guide-dev.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,time,json,traceback
root=Path(__file__).resolve().parents[1]
url=(root/'output/嘉定校区导览.html').as_uri()
axe_path=root/'tools/guide-dev/node_modules/axe-core/axe.min.js'
work=root/'work'
summary={'issues':[],'checks':[],'images':[],'console':[],'remote':[],'audit':{},'mobile':[]}
def save():
    (work/'guide-test.json').write_text(json.dumps(summary,ensure_ascii=False,indent=1),encoding='utf8')
def run(p):
    browser=p.chromium.launch(channel='chrome',headless=True,args=['--disable-gpu','--disable-extensions'])
    con=browser.new_context(offline=True,locale='zh-CN',viewport=dict(width=1420,height=852),reduced_motion='reduce')
    pg=con.new_page()
    pg.set_default_timeout(12500)
    pg.on('pageerror',lambda err:summary['issues'].append(str(err)))
    pg.on('console',lambda msg:summary['console'].append(msg.text[:200]) if msg.type=='error' else None)
    pg.on('request',lambda req:summary['remote'].append(req.url) if req.url.startswith('http')else None)
    pg.on('requestfailed',lambda req:summary['images'].append(req.url[-96:]) if req.resource_type=='image'else None)
    pg.goto(url+"#map")
    w=pg.wait_for_selector
    L=pg.locator
    ev=pg.evaluate
    K=pg.keyboard.press
    def stamp(name):
        summary['checks'].append(name);print(name,flush=True)
    def screen(name):
        pg.wait_for_timeout(170);pg.screenshot(path=work/('ui_'+name+'.jpg'),type='jpeg',quality=92)
    def ax(name):
        if not axe_path.exists()or '--quick'in sys.argv:return
        if not ev("!!window.axe"):pg.add_script_tag(path=axe_path)
        result=ev("""async()=>{const r=await axe.run(document,{preload:false,runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
        return {pass:r.passes.length,incomplete:r.incomplete.map(a=>a.id),violations:r.violations.map(a=>[a.id,a.impact,a.nodes.length,a.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])])}}""")
        summary['audit'][name]=result
        print('audit',name,result['pass'],[v[0]for v in result['violations']],flush=True)
    w('#placeName');pg.wait_for_timeout(240)
    assert L('#shapes path').count()==144
    assert L('#sheet').evaluate('e=>e.naturalWidth')>=3000
    assert ev("Object.keys(CAMPUS.views).length>=335")
    assert ev("Object.values(CAMPUS.places).every(p=>p.refs.length && (p.views.length||p.near.length) && p.at[1] && p.at[2])")
    assert ev("Object.values(CAMPUS.views).every(v=>CAMPUS.places[v.site].views.includes(v.id))")
    stamp('register and image consistency')
    (work/'guide-aria.txt').write_text(L('body').aria_snapshot(),encoding='utf8')
    screen('map');ax('map')
    rings=[]
    for k in range(30):
        K('Tab')
        name,style=ev("""()=>{const a=document.activeElement,s=getComputedStyle(a),fs=getComputedStyle(a.parentElement);
          return [a.getAttribute('aria-label')||a.textContent.trim().slice(0,22)||a.id,s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2||s.boxShadow!=='none'||fs.boxShadow!=='none']}""")
        rings.append([name,style])
    summary['keyboard']=rings
    K('/');w('#location:focus');L('#location').fill('复楼')
    w('#suggest .hit');K('Enter');w('#where h2:has-text("复楼")')
    assert pg.url.endswith('map/13'),pg.url
    stamp('keyboard location search')
    L('[data-angle="2"]').click()
    assert L('#sheet').get_attribute('src').endswith('002.jpg')
    w('#shapes [data-id="13"].chosen')
    screen('north')
    L('[data-act="home"]').click()
    L('[data-act="tags"]').click()
    assert L('.maptag:visible').count()==0
    loc=L('#shapes [data-id="0"]').bounding_box()
    pg.mouse.click(loc['x']+loc['width']*.46,loc['y']+loc['height']*.45)
    w('#where h2:has-text("图书馆")')
    L('[data-act="tags"]').click()
    vp=L('#viewport');vp.focus()
    before=L('#paper').evaluate('e=>e.clientWidth')
    K('+');K('ArrowDown')
    assert L('#paper').evaluate('e=>e.clientWidth')>before
    K('Home')
    assert L('#paper').evaluate('e=>e.clientWidth')==before
    L('[data-angle="1"]').click()
    stamp('plan switch, pick geometry, tags, zoom and reset')
    L('#location').fill('#026');K('Enter')
    w('#photo[open]')
    assert '蝴蝶桥' in L('#photoTitle').inner_text()
    screen('photo');ax('photo')
    K('+');assert L('#percent').inner_text()!='100%'
    K('0');assert L('#percent').inner_text()=='100%'
    K('Escape');w('#photo',state='hidden')
    L('#resetLocation').click()
    L('.cover').click();K('ArrowRight')
    assert '138' in L('#photoId').inner_text()
    K('Escape');w('.cover:focus')
    stamp('photo number, zoom, navigation and focus restoration')
    L('.note summary').click();L('[data-act="basis"]').click()
    w('#method[open]');assert L('.src').count()>=3
    L('#src-search').fill('L1');assert L('.src').count()>=1
    K('Escape');w('#method',state='hidden')
    L('#mast [data-act="about"]').click()
    assert L('.src').count()>100
    ax('sources');K('Escape')
    stamp('linked site sources and full source search')
    L('#pages [data-page="gallery"]').click()
    w('#photoGrid .frame-button')
    assert ev('window.scrollY')<3
    screen('gallery');ax('gallery')
    L('[href="#gallery/all"]').click()
    w('[href="#gallery/all"][aria-current]')
    L('#more').click();assert L('#photoGrid .frame-button').count()==56
    L('#g-search').fill('不存在非常见词');w('.empty:visible')
    L('[data-act="reset-g"]').click()
    L('#g-search').fill('335');L('#photoGrid .frame-button').first.click()
    assert '335' in L('#photoId').inner_text()
    L('[data-act="mark"]').click()
    w('#placeName:has-text("宁远馆")')
    stamp('gallery paging, filter, empty, reset, image 335 back to map')
    L('[data-page="list"]').click();w('#register .reg-row strong')
    assert L('#register a').count()==144
    L('#sort').select_option('height');assert '图书馆' in L('#register a').first.inner_text()
    L('#r-search').fill('青年社区中心')
    assert L('#register a').count()==1
    L('#register a').click();w('#placeName:has-text("青年社区中心")')
    stamp('building list sort, filters and map link')
    L('#spBrowse').click();w('#spViews[open]',timeout=45600)
    assert L('#spThumbs button').count()>=12
    L('#spViews input').fill('144')
    assert L('#spThumbs [data-view="144"]').count()==1
    screen('camera-dialog');ax('camera-dialog')
    K('Escape');w('#spViews',state='hidden')
    stamp('camera chooser and search')
    L('[data-page="map"]').click();w('#sheet:visible')
    for wid,hei in [(320,730),(390,844),(612,850),(800,720),(1024,720),(1536,864)]:
        pg.set_viewport_size(dict(width=wid,height=hei))
        pg.wait_for_timeout(125)
        data=ev("""()=>{let a=[...document.querySelectorAll('.tag-group:not([hidden]) button')].map(b=>b.getBoundingClientRect());
        return [document.body.scrollWidth,innerWidth,a.length,a.some((b,i)=>a.slice(i+1).some(c=>c.left<b.right&&c.right>b.left&&c.top<b.bottom&&c.bottom>b.top))]}""")
        summary['mobile'].append(data)
        assert data[0]<=data[1] and data[2]>0 and not data[3],data
        if wid==390:screen('mobile');ax('mobile')
    stamp('reflow and map label collisions')
    if '--quick' not in sys.argv:
        images=ev("""async()=>{
          // Keep the current image alive through the draw, then release it.
          // Bulk parallel decode() can lose buffers under memory pressure.
          const i=new Image(),canvas=document.createElement('canvas'),bad=[];
          canvas.width=canvas.height=24;
          const ctx=canvas.getContext('2d');
          let ok=0,ready=0;
          for(const v of Object.values(CAMPUS.views)){
            try{
              i.src=v.preview||'图集/'+String(v.id).padStart(3,'0')+'.jpg';
              await i.decode();
              if(!i.complete||!i.naturalWidth||!i.naturalHeight)throw Error('empty image');
              ctx.drawImage(i,0,0,24,24);
              ok++;if(!v.preview)ready++;
            }catch(e){bad.push([v.id,String(e)])}
            finally{i.removeAttribute('src')}
          }
          return {ok,ready,bad};
        }""")
        summary['imagesChecked']=images;print('decoded',images,flush=True)
        assert not images['bad']
    assert not summary['remote']
    print('errors',len(summary['console']),len(summary['issues']),len(summary['images']),flush=True)
    assert not summary['console'] and not summary['issues'] and not summary['images']
    browser.close()
if __name__=='__main__':
    try:
        with sync_playwright()as p:run(p)
    except Exception:
        summary['failure']=traceback.format_exc()
        raise
    finally:save()
