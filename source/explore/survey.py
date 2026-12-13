"""Visual contact sheets of native WebGL frames and numeric camera checks.
Run build.py first (without --release). Local QA only. No network use.
"""
import itertools,sys,math,json,time
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
dst=root/'work/eyes'
dst.mkdir(exist_ok=True)
url=(root/'output/本机测试页.html').as_uri()
report={}
issues=[]
def camera_check(page,ids,quick=False):
    E=page.evaluate
    page.on('pageerror',lambda s:issues.append(str(s)))
    page.on('console',lambda s:issues.append(s.text[:250])if s.type=='error'else None)
    page.on('request',lambda s:issues.append(s.url)if s.url.startswith('http')else None)
    page.set_default_timeout(36000)
    page.goto(url+'#space')
    page.wait_for_selector('#spacePage[data-loaded=yes]')
    keys=E('Object.keys(CAMPUS.views).map(Number)')
    if not ids:ids=keys
    page.add_style_tag(content="""body #spacePage{position:fixed;inset:0;width:100vw;height:100vh;min-height:0;z-index:99}
        #spacePage .sp-window>*:not(canvas){display:none!important}#spScene{outline:none!important}""")
    E("""()=>{
        const d=CAMPUS.routes;
        window.rooms=new Set(d.find(r=>r.id==='inside').views);
        window.dusk=new Set(d.find(r=>r.id==='blue').views);
    }""")
    E('inspect3D.idle()')
    expect=E('Object.values(CAMPUS.places).filter(p=>p.reg&&!inspect3D.valid(p.id)).map(p=>p.id)')
    if expect:issues.append(['no mesh',expect])
    printed=time.monotonic()
    for i,n in enumerate(ids):
        result=E("""async n=>{
            const e=inspect3D,D=CAMPUS.views[n],eye=D.eye;
            e.shoot(D,rooms.has(n),true);
            e.style({night:dusk.has(n),clay:false,names:false,performance:'auto'});
            await e.idle();
            const f=e.frame();
            function distance(a,b){return Math.hypot(...a.map((q,i)=>q-b[i]))}
            const look=f.eye.map((v,i)=> (f.target[i]-v)/f.cursor.d);
            const hit=e.hit();
            return {
              name:D.title,pose:+distance(f.eye,eye).toFixed(6),
              up:+distance(f.up,D.up).toFixed(6),look:+distance(look,D.direction).toFixed(6),
              screen:[f.width,f.height],fov:+f.fov.toFixed(2),ortho:f.ortho>0,
              hit:hit?.object||'',depth:hit?+distance(hit.p.toArray(),f.eye).toFixed(4):null,
              indoors:f.mode.inside,tris:window.perf?.tris,
              walk:f.mode.walk
            }
        }""",n)
        report[n]=result
        if result['up']>.0003 or result['look']>.0003 or (not result['ortho'] and result['pose']>.005):
            issues.append(['camera',n,result['pose'],result['up'],result['look']])
        if not quick:page.screenshot(path=dst/f'{n:03}.jpg',type='jpeg',quality=91)
        if i%15==0 or i+1==len(ids):
            print('WebGL',i+1,'/',len(ids),'last',n,'errors',len(issues),'elapsed',round(time.monotonic()-printed,2),flush=True)
            save()
    save()
def save():
    (dst/'survey.json').write_text(json.dumps({'results':report,'issues':issues},ensure_ascii=False,indent=1),'utf-8')
def sheets(page,ids):
    files={int(f.stem):f for f in dst.glob('[0-9][0-9][0-9].jpg')}
    if not ids:ids=sorted(files)
    if not ids:return
    page.set_viewport_size(dict(width=1152,height=924))
    for offset in range(0,len(ids),28):
        batch=ids[offset:offset+28]
        grid=''.join(f'<figure><img src="{files[n].name}"><b>{n:03}</b></figure>' for n in batch if n in files)
        doc=(dst/'inspect.html')
        doc.write_text("""<!DOCTYPE html><html lang="zh"><meta charset="utf-8"><style>
          body{margin:0;background:#19242a;display:grid;grid-template-columns:repeat(4,1fr);gap:2px}
          figure{position:relative;margin:0;display:flex;}img{width:100%}b{position:absolute;bottom:0;left:0;padding:2px 4px;background:#10202ed9;color:white;font:12px monospace}
          </style>"""+grid+'</html>',encoding='utf8')
        page.goto(doc.as_uri())
        page.evaluate('Promise.all(Array.from(document.images,im=>im.decode()))')
        page.locator('body').screenshot(path=dst/f'sheet{batch[0]:03}.jpg',type='jpeg',quality=89)
        print('sheet',batch[0],batch[-1],flush=True)

if __name__=='__main__':
    ids=[]
    for arg in sys.argv[1:]:
        if arg.startswith('--'):continue
        first,_,last=arg.partition('-');ids.extend(range(int(first),int(last or first)+1))
    with sync_playwright()as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-extensions','--disk-cache-size=5242880'])
        ctx=browser.new_context(offline=True,locale='zh-CN',reduced_motion='reduce',viewport=dict(width=544,height=348))
        if '--sheets'not in sys.argv:
            page=ctx.new_page()
            camera_check(page,ids,'--fast'in sys.argv);page.close()
        if '--fast'not in sys.argv:sheets(ctx.new_page(),ids)
        browser.close()
    print('Issues',issues[:15],flush=True)
    if issues:sys.exit(1)
