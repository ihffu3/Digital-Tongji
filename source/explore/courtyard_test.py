"""Regression test for the photo-dated flower garden and planting beds."""
from gestures import prepare,view,after,click,same,report,work,check,move,center
from playwright.sync_api import sync_playwright
import math,json,sys
def inventory(p):
    after(p)
    return p.evaluate("""()=>{
        const e=inspect3D,d=e.data,legacy=[],now=[];
        const show=r=>(r.era===323?legacy:r.era===-323?now:[]).push(r.a);
        for(const o of d.meshes)if(o.visible&&o.userData.era)show(o.userData);
        for(const b of d.batches)if(b.slots.some(m=>m?.visible&&m.count>0))show(b.r);
        return {legacy,now,r:e.mode.era,shot:location.hash,at:document.querySelector('#spInfo h2')?.textContent};
    }""")
def visible(p,old,label):
    t=inventory(p);wanted=t['legacy']if old else t['now']
    unwanted=t['now']if old else t['legacy']
    check(label,not unwanted and len(wanted)>=2 and t['r']==(323 if old else 0),[t['shot'],t['r'],len(t['legacy']),len(t['now']),t['at']])
def validate(p,touch=False):
    prepare(p)
    for v,new in [(391,324),(394,323)]:
        a=view(p,v)
        prefix=str(v)+(' 窄屏 'if touch else ' 桌面 ')
        visible(p,False,prefix+'新场景')
        button=p.locator('[data-cmd=year]')
        check(prefix+'切换入口',button.is_visible()and'2025'in button.inner_text(),button.inner_text())
        x,y=center(p)
        if not touch:
            a=move(p,(x,y),(x+54,y+19))
            p.locator('#spScene').focus()
            p.keyboard.press('b');p.keyboard.press('Enter')
            a=after(p)
        if touch:button.tap()
        else:button.click()
        b=after(p)
        visible(p,True,prefix+'花畦')
        check(prefix+'相机与焦点',same(a['eye'],b['eye'])and same(a['target'],b['target'])and same(a['optics'],b['optics'])and a['mode']['sunAz']==b['mode']['sunAz'],[a['eye'],b['eye']])
        check(prefix+'地址',p.url.endswith('#space/v'+str(new)),p.url.split('#')[-1])
        p.screenshot(path=str(work/f'change{new}_{int(touch)}.jpg'),quality=90)
        if not touch:
            click(p,'settings');click(p,'save')
        button.click()
        visible(p,False,prefix+'返回')
        if not touch:
            click(p,'settings');click(p,'open')
            visible(p,True,prefix+'保存后恢复')
            x,y=center(p)
            check(prefix+'角度还原',same(after(p)['eye'],a['eye']),a['eye'])
    view(p,390)
    visible(p,False,'揭牌场景')
    p.locator('#spInfo [data-go-view="394"]').click()
    after(p)
    check('直接对照',p.url.endswith('#space/v394'),p.url.split('#')[-1])
    p.screenshot(path=str(work/f'change394_{int(touch)}.jpg'),quality=90)
def main():
    with sync_playwright()as pw:
        br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
        for touch in [False,True]:
            ctx=br.new_context(offline=True,locale='zh-CN',reduced_motion='reduce',has_touch=touch,is_mobile=touch,
                viewport=dict(width=390,height=844)if touch else dict(width=1320,height=830))
            validate(ctx.new_page(),touch);ctx.close()
        br.close()
if __name__=='__main__':
    try:main()
    finally:
        (work/'courtyard_check.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
