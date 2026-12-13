"""Check near clipping, orbit pivot, fixed-distance zoom and metre scale."""
from gestures import prepare,view,after,click,same,report,work,check,move,center
from playwright.sync_api import sync_playwright
import math,json,sys

def validate(p,touch=False):
    prepare(p)
    prefix='窄屏' if touch else '桌面'
    def trial(n,s,x):check(prefix+' '+n,s,x)
    E=p.evaluate;M=p.mouse
    for v,limit in [(387,.39),(389,.134),(381,1.22)]:
        base=view(p,v)
        x,y=center(p)
        a=base['cursor']
        ref=E('v=>CAMPUS.views[v]',v)
        trial('焦平面 '+str(v),same(base['eye'],ref['eye'],.00003)and same(base['target'],ref['target'],.00003)and a['d']<limit and not base['mode']['walk'],a['d'])
        if v==381:continue
        # Look through a gap in the branch. A ray may hit a wall or lawn
        # far behind it, but the wheel should stay near the orbit centre.
        if not touch and v==387:
            pos=E("""()=>{
              const e=inspect3D,f=e.frame();
              for(const u of [.4,.53,.63,.33,.724,.219,.786,.167,.853]){
                for(const v of [.539,.56,.434,.716,.369,.265,.831]){
                  const x=u*f.width,y=v*f.height,h=e.hit(x,y);
                  if(h&&h.p.distanceTo({x:f.eye[0],y:f.eye[1],z:f.eye[2]})>4)return [x,y,h.object]
                }
              }
            }""")
            trial('背景命中',bool(pos),pos)
            if pos:
                box=p.locator('#spScene').bounding_box()
                M.move(pos[0]+box['x'],pos[1]+box['y'])
                M.wheel(0,-129);p.wait_for_timeout(200)
                close=after(p)
                trial('枝间缩放',math.dist(close['eye'],base['eye'])<.12 and close['cursor']['d']<.28,close['eye'])
                view(p,389);base=view(p,v)
        if touch:
            rect=p.locator('#spScene').bounding_box()
            p.keyboard.press('b')
            p.touchscreen.tap(x,y)
            focused=after(p)
            trial('点花 '+str(v),.06<focused['optics'][0]<limit,focused['optics'])
            continue
        turn=move(p,(x,y),(x+114,y-37))
        trial('围绕旋转 '+str(v),same(turn['target'],base['target'])and not same(turn['eye'],base['eye']),turn['eye'])
        M.move(x,y)
        M.wheel(0,-145);p.wait_for_timeout(160)
        close=after(p)
        trial('滚轮靠近 '+str(v),close['cursor']['d']<a['d'],close['cursor']['d'])
        p.keyboard.press('b');M.click(x,y)
        focus=after(p)
        trial('重新对焦 '+str(v),.02<focus['optics'][0]<limit,focus['optics'])
        p.keyboard.press('b')
        for i in range(9):
            M.wheel(0,-198);p.wait_for_timeout(56)
        detail=after(p)
        trial('微距 '+str(v),.073<=detail['cursor']['d']<.081 and 3.19<detail['fov']<close['fov'],[detail['fov'],detail['cursor']['d']])
        p.screenshot(path=str(work/f'near{v}.jpg'),quality=91)
        click(p,'settings');click(p,'save')
        M.move(x,y)
        for i in range(9):
            M.wheel(0,198);p.wait_for_timeout(52)
        far=after(p)
        trial('退回 '+str(v),far['fov']>=13 and far['cursor']['d']>.076,[far['fov'],far['cursor']['d']])
        click(p,'settings');click(p,'open')
        saved=after(p)
        trial('记忆 '+str(v),same(saved['eye'],detail['eye'],.00005) and abs(saved['fov']-detail['fov'])<.0001,saved['eye'])

def main():
    with sync_playwright()as pw:
        br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
        for touch in [False,True]:
            ctx=br.new_context(offline=True,locale='zh-CN',reduced_motion='reduce',has_touch=touch,is_mobile=touch,
                viewport=dict(width=390,height=844) if touch else dict(width=1320,height=830))
            validate(ctx.new_page(),touch)
            ctx.close()
        br.close()
if __name__=='__main__':
    try:main()
    finally:
        (work/'micro_check.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
        print('CHECKS',len(report['checks']),report['issues'][:12],flush=True)
    if report['issues']:sys.exit(1)
