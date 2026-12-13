"""Fixed camera, scene and lighting regressions, with no network access."""
from gestures import after,check,prepare,view,root,report,work,same
from playwright.sync_api import sync_playwright
from math import asin,degrees,dist
import json

def axes(p):
    return p.evaluate("""()=>{
        let q=inspect3D, u=q.ui;
        return {sun:u.sun.value.toArray(),matrix:u.shadow0.value.elements,
          control:document.querySelector('#spAltitude').value,
          label:document.querySelector('#spElevation').textContent,
          width:document.documentElement.scrollWidth,inner:innerWidth};
    }""")

def preset(p,touch):
    prepare(p)
    E=p.evaluate
    prefix='touch ' if touch else 'desktop '
    source=json.loads((root/'source/ring_pose.json').read_bytes())
    for num in range(413,421):
        frame=view(p,num)
        item=E('n=>CAMPUS.views[n]',num)
        check(prefix+str(num)+' place',str(item['site'])=='7' and frame['mode']['night']==(num==419))
        if num<416:
            ref=source['views'][str(num)]
            eye=frame['eye'];forward=[a-b for a,b in zip(frame['target'],eye)]
            forward=[v/dist(frame['target'],eye) for v in forward]
            check(prefix+str(num)+' calibration',
                  same(eye,ref['eye'],.0001) and same(frame['up'],[r[1] for r in ref['rotation']],.0001)
                  and same(forward,[-r[2] for r in ref['rotation']],.0001)
                  and abs(item['focal']-ref['lens'])<.001,round(dist(eye,ref['eye']),6))
        if num==414:
            stats=E("""()=>{
              const d=inspect3D.data,b=d.batches.filter(s=>s.r.l==='trees');
              return [b.length,b.filter(s=>s.canopy).length,
                d.meshes.some(o=>o.visible&&o.userData.k==='7'&&o.userData.glass),
                d.batches.some(s=>s.r.l==='trees'&&s.r.points===18&&s.slots.some(o=>o?.visible&&o.count>0))];
            }""")
            check(prefix+'glass and foliage',stats[0]>=18 and stats[0]==stats[1] and all(stats[2:]),stats)
        if num==418:
            relief=E("inspect3D.data.meshes.some(o=>o.visible&&o.userData.relief&&o.userData.k==='7')")
            check(prefix+'cast dial',relief)
        if num==419:
            check(prefix+'night settings',p.locator('#spLighting').is_hidden())
        if num==416:
            groups=E("""()=>inspect3D.data.batches.filter(s=>s.r.l==='hedges'&&/红花|环岛/.test(s.r.a)).map(s=>[s.slots[0]?.geometry.index.count,s.slots[0]?.count])""")
            check(prefix+'shaped hedges',len(groups)==2 and all(size>190 and count>3 for size,count in groups),groups)
    first=view(p,414)
    def command(k):
        button=p.locator('[data-cmd="'+k+'"]').first
        if touch:button.tap()
        else:button.click()
    def look(k):
        button=p.locator('[data-tone="'+k+'"]')
        if touch:button.tap()
        else:button.click()
        return after(p)
    command('settings')
    old=axes(p)
    check(prefix+'preset altitude',abs(degrees(asin(old['sun'][2]))-56.339)<.001 and old['label']=='56°',old['label'])
    alt=p.locator('#spAltitude')
    alt.scroll_into_view_if_needed()
    p.screenshot(path=work/('crossing_panel_'+('touch' if touch else 'desktop')+'.jpg'),quality=92)
    check(prefix+'panel width',old['width']<=old['inner'] and alt.is_visible())
    if touch:
        r=alt.bounding_box()
        p.touchscreen.tap(r['x']+r['width']*.23,r['y']+.5*r['height'])
    else:
        alt.focus()
        p.keyboard.press('Home')
        p.keyboard.press('ArrowRight')
    changed=after(p)
    use=axes(p);height=float(use['control'])
    check(prefix+'slider',height<30 and use['label']==str(int(height))+'°' and
          abs(degrees(asin(use['sun'][2]))-height)<.001 and use['matrix']!=old['matrix'],height)
    check(prefix+'retains camera',same(changed['eye'],first['eye'],.0001))
    command('unsets')
    look('gold');command('settings')
    alt.focus();p.keyboard.press('End')
    gold=after(p)
    check(prefix+'independent low sun',gold['mode']['lowEl']==87 and gold['mode']['sunEl']==height)
    command('unsets')
    look('sun')
    check(prefix+'day recalled',axes(p)['control']==str(int(height)),axes(p)['control'])
    command('settings');command('save')
    view(p,415);command('settings');command('open')
    restored=after(p)
    check(prefix+'bookmark sun and pose',same(restored['eye'],first['eye'],.0001)
          and restored['mode']['sunEl']==height and restored['mode']['lowEl']==87)
    old=axes(p)
    if not touch:
        p.locator('#spScene').focus()
        p.keyboard.press('f')
        orbit=after(p)
        check(prefix+'switch keeps lighting',same(old['sun'],axes(p)['sun']) and same(first['eye'],orbit['eye'],.0001))
    view(p,30)
    light=axes(p)
    check(prefix+'aerial sun',abs(degrees(asin(light['sun'][2]))-18.3)<.001)
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
        for touch in (False,True):
            context=b.new_context(offline=True,locale='zh-CN',reduced_motion='reduce',
                                  is_mobile=touch,has_touch=touch,
                                  viewport={'width':390,'height':844} if touch else {'width':1420,'height':871})
            preset(context.new_page(),touch)
            context.close()
        b.close()
    (work/'ring_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
    print('CHECKS',len(report['checks']),report['issues'])
    assert not report['issues']
