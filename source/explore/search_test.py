"""Search the visible 3D, map, gallery and directory interfaces in offline Edge."""
from gestures import work,prepare,after,check,report,url
from playwright.sync_api import sync_playwright
import json,sys
cases=[
    ('jt','0',138),('tsg','0',138),('嘉图','0',138),('Tu Shu Guan','0',138),
    ('nyg','26',499),('ＮＹＧ','26',499),('ningyuanguan','26',499),
    ('kuaidi','42',330),('快递','42',330),('取件','42',330),
    ('shitang','36',342),('吃饭','36',342),
    ('youju','41',39),('明信片','41',39),
    ('yiyuan','98',268),('看病','98',268),
    ('youyong','34',202),('游泳','34',202),
    ('hudieqiao','bridge',None),('youyuan11haolou','43',None)
]

def validate(p,touch):
    prepare(p)
    tag='touch' if touch else 'desktop'
    p.locator('#spBrowse').click()
    el=p.locator('#spViews')
    el.wait_for()
    search=el.locator('input')
    E=p.evaluate
    for word,site,frame in cases:
        search.fill(word)
        result=E("()=>[document.querySelector('#spSpots [data-go]')?.dataset.go,Number(document.querySelector('#spThumbs [data-view]')?.dataset.view)]")
        check(tag+' 3D '+word,result[0]==site and (frame is None or frame==result[1]),result)
    if not touch:
        complete=E("""()=>{
          const field=document.querySelector('#spViews input');
          const missing=[],places=Object.values(CAMPUS.places);
          for(const place of places){
            if(!place.py?.[0]||!place.py?.[1]){missing.push(place.name);continue}
            field.value=place.py[0];field.dispatchEvent(new Event('input',{bubbles:true}));
            if(![...document.querySelectorAll('#spSpots [data-go]')].some(b=>b.dataset.go===place.id))
              missing.push([place.id,place.name,place.py[0]]);
          }
          return [places.length,missing];
        }""")
        check('all site names searchable by full pinyin',complete[0]>=173 and not complete[1],complete)
    search.fill('381')
    check(tag+' old numeric priority',el.locator('[data-view]').first.get_attribute('data-view')=='381')
    el.locator('button[data-id=history]').click()
    expected={499,500,323,324,391,394,38,*range(336,342),223,224,225}
    ids=el.locator('.sp-period [data-view]').evaluate_all('a=>a.map(b=>+b.dataset.view)')
    check(tag+' history group complete',len(ids)==len(expected) and set(ids)==expected,ids)
    check(tag+' three adjacent matched pairs',E("""ids=>ids.every((n,i)=>i%2||
        ['eye','target'].every(k=>CAMPUS.views[n][k].every((x,j)=>Math.abs(x-CAMPUS.views[ids[i+1]][k][j])<.0001)))""",ids[:6]))
    p.wait_for_function("[...document.querySelectorAll('.sp-period:first-child img')].every(i=>i.complete&&i.naturalWidth>0)")
    p.mouse.move(2,2)
    p.screenshot(path=work/f'history-{tag}.png')
    el.locator('[data-view="500"]').click()
    check(tag+' jump to old sign',after(p)['mode']['era']==185)
    p.goto(url+'#map')
    field=p.locator('#location')
    for word,site,frame in cases:
        field.fill(word)
        first=p.locator('#hits [data-pick]').first
        hit=first.get_attribute('data-pick',timeout=3000) if first.count() else None
        check(tag+' map '+word,hit==site,hit)
    if not touch:
        p.goto(url+'#gallery/all')
        p.locator('#g-search').fill('nyg')
        check('gallery phonetics',p.locator('#photoGrid [data-photo]').first.get_attribute('data-photo')=='499')
        p.goto(url+'#list')
        p.locator('#r-search').fill('明信片')
        check('directory intent',p.locator('#listPage a[href="#map/41"]').count()>0)
    p.close()

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            for touch in (False,True):
                p=br.new_page(offline=True,reduced_motion='reduce',has_touch=touch,is_mobile=touch,locale='zh-CN',
                    viewport=dict(width=390,height=844) if touch else dict(width=1344,height=800))
                validate(p,touch)
            br.close()
    finally:
        (work/'search_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
