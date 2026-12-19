"""Verify a single HTML moved away from all project assets in an offline browser."""
import argparse
import hashlib
from pathlib import Path
import shutil
import tempfile
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
WORK=ROOT/'work'
args=argparse.ArgumentParser()
args.add_argument('--compact',action='store_true')
args.add_argument('--browser',default='msedge')
args.add_argument('--map-only',action='store_true')
args.add_argument('--images',action='store_true')
opt=args.parse_args()
suffix='·轻量图集' if opt.compact else ''
source=ROOT/'release'/f'数字同济·嘉定校区{suffix}.html'
name='compact' if opt.compact else 'complete'
WORK.mkdir(exist_ok=True)
errors=[]

def check_request(req):
    url=urlsplit(req.url)
    if url.scheme in ('blob','data','about'):return
    if (url.scheme,url.netloc,unquote(url.path))!=allowed:
        errors.append('Read outside HTML file '+req.url[:120])

def verify_index(page):
    a=page.locator('[data-campus-index]')
    expected=hashlib.sha256((ROOT/'output/楼宇索引.csv').read_bytes()).hexdigest()
    digest=a.evaluate("""async link=>{
      const data=await (await fetch(link.href)).arrayBuffer();
      const hash=await crypto.subtle.digest('SHA-256',data);
      return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')
    }""")
    assert digest==expected,digest

def images(page):
    page.wait_for_function("()=>document.querySelector('#sheet').naturalWidth===3024")
    page.locator('[data-act="zoom"]').first.click()
    page.locator('a[href="#gallery"]').first.click()
    card=page.locator('#photoGrid [data-photo]').first
    card.wait_for()
    page.locator('#photoGrid [data-photo]').nth(3).click()
    page.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>0")
    n=page.evaluate("document.querySelector('#enlarged').naturalWidth")
    print('Gallery view',n,flush=True)
    assert n==440 if opt.compact else n>=1500,n
    page.keyboard.press('Escape')
    if opt.images:
        counts=page.evaluate("""async()=>{
          const entries=Object.keys(CAMPUS.files).filter(k=>k.endsWith('.jpg'));
          // Load at UI pace and prove each JPEG paints. Parallel decode()
          // requests can be evicted in Chromium even for an already loaded
          // image. A missing file, a decode error or a blank draw still fails.
          const canvas=document.createElement('canvas');
          canvas.width=canvas.height=24;
          const ctx=canvas.getContext('2d',{willReadFrequently:true});
          const image=new Image();
          for(const key of entries){
            await new Promise((resolve,reject)=>{
              image.onload=resolve;
              image.onerror=()=>reject(Error('Cannot load '+key));
              image.src=CAMPUS.files[key];
            });
            if(!image.complete||!image.naturalWidth||!image.naturalHeight)throw Error('Empty '+key);
            ctx.clearRect(0,0,24,24);
            ctx.drawImage(image,0,0,24,24);
            const pixels=ctx.getImageData(0,0,24,24).data;
            let min=765,max=0;
            for(let i=0;i<pixels.length;i+=4){
              if(pixels[i+3]!==255)throw Error('Unpainted '+key);
              const sum=pixels[i]+pixels[i+1]+pixels[i+2];
              min=Math.min(min,sum);
              max=Math.max(max,sum);
            }
            if(min===max)throw Error('Uniform frame '+key);
          }
          image.removeAttribute('src');
          return entries.length;
        }""")
        print('Decoded images',counts,flush=True)
        if not opt.compact:
            # Open the first gallery item again after the JPEG cache turns over.
            page.locator('#photoGrid [data-photo]').nth(3).click()
            page.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>=1500")
            page.keyboard.press('Escape')

def inspect_space(page):
    page.wait_for_function("""()=>{
      const scene=document.querySelector('#spacePage');
      if(scene?.dataset.loaded==='yes')return true;
      if(document.body.innerText.includes('三维数据未能载入'))throw Error('单文件三维数据加载失败');
      return false;
    }""")
    print('Scene loaded',flush=True)
    scene=page.locator('#spScene')
    scene.focus()
    page.wait_for_function("()=>document.querySelector('#spProgress').hidden")
    page.wait_for_timeout(380)
    before=scene.screenshot()
    page.keyboard.press('+')
    page.wait_for_timeout(600)
    after=scene.screenshot()
    assert len(after)>25000 and before!=after,'Zoom made no visible change'
    page.keyboard.press('-')
    print('Zoom checked',flush=True)
    page.keyboard.press('f')
    page.wait_for_selector('[data-cmd=walk][aria-pressed=true]')
    page.keyboard.down('w')
    page.wait_for_timeout(350)
    page.keyboard.up('w')
    for n in (317,529,905):
        page.keyboard.press('r')
        page.locator(f'[data-start="{n}"]').click()
        page.wait_for_function("""n=>location.hash==='#space/w'+n&&
            document.querySelector('[data-cmd=foot]').getAttribute('aria-pressed')==='true'""",arg=n)
        if n==317:
            page.wait_for_selector('#spDoor')
            page.keyboard.press('Enter')
            page.wait_for_function("()=>document.querySelector('#spDoor').textContent.includes('回到室外')")
            page.locator('#spDoor').click()
            page.wait_for_function("()=>document.querySelector('#spDoor').textContent.includes('进入')")
        page.wait_for_function("()=>document.querySelector('#spProgress').hidden")
        page.wait_for_timeout(520)
        page.screenshot(path=str(WORK/f'portable-{name}-w{n}.jpg'),quality=90,type='jpeg')
        print('Walk',n,flush=True)
    page.keyboard.press('r')
    page.locator('[data-section-id=routes]').click()
    assert page.locator('[data-route]').count()==9
    page.locator('[data-route=avenue]').click()
    page.wait_for_function("""async()=>{
      const image=new Image();
      image.src=document.querySelector('.sp-course-plot image').getAttribute('href');
      await image.decode();
      return image.naturalWidth===3024;
    }""")
    page.locator('[data-transfer="r-jishi-f1"]').click()
    page.wait_for_function("()=>location.hash==='#space/r-jishi-f1'")
    page.locator('[data-travel=list]').click()
    page.locator('[data-legs=list]').click()
    page.locator('[data-route=theatre]').click()
    assert '22 级' in page.locator('.sp-course-figure figcaption').inner_text()
    page.locator('[data-station="0"]').click()
    page.wait_for_function("()=>location.hash==='#space/r-theatre-f1'")
    page.locator('[data-travel=follow]').click()
    page.wait_for_function("()=>location.hash==='#space/r-theatre-f2'")
    shot=page.locator('[data-travel=photo]')
    assert shot.get_attribute('data-view')=='533'
    shot.click()
    page.wait_for_function("()=>document.querySelector('#enlarged').naturalWidth>0")
    page.keyboard.press('Escape')
    assert page.locator('#spRoute').is_visible() and page.url.endswith('#space/r-theatre-f2')
    page.locator('[data-travel=list]').click()
    page.locator('[data-legs=reverse]').click()
    page.locator('[data-station="0"]').click()
    page.wait_for_function("()=>location.hash==='#space/r-theatre-b1'")
    print('Guided route, map and floor profile verified',flush=True)
    page.keyboard.press('g')
    page.locator('a[href="#map"]').first.click()

with tempfile.TemporaryDirectory(prefix='isolated-',dir=WORK) as temp:
    solo=Path(temp)/'在别处 单独打开.html'
    shutil.copyfile(source,solo)
    assert list(Path(temp).iterdir())==[solo]
    url=urlsplit(solo.as_uri())
    allowed=(url.scheme,url.netloc,unquote(url.path))
    with sync_playwright() as pw:
        br=pw.chromium.launch(channel=opt.browser,headless=True,args=['--disable-extensions','--disable-background-networking','--disk-cache-size=4194304'])
        try:
            p=br.new_page(viewport=dict(width=1160,height=768),offline=True,reduced_motion='reduce')
            p.set_default_timeout(120000)
            p.on('request',check_request)
            p.on('requestfailed',lambda q:errors.append('failed '+q.url[:120]))
            p.on('console',lambda m:errors.append(m.text[:200]) if m.type=='error' else None)
            p.on('pageerror',lambda e:errors.append(str(e)[:200]))
            p.goto(solo.as_uri()+('#map' if opt.map_only else ''))
            assert p.evaluate('!document.querySelector("#offline-status")&&typeof inspect3D==="undefined"')
            print(name,p.evaluate("({files:Object.keys(CAMPUS.files).length,ready:performance.now(),views:Object.keys(CAMPUS.views).length})"),flush=True)
            assert p.evaluate('CAMPUS.compact')==opt.compact
            verify_index(p)
            print('Index verified',flush=True)
            if not opt.map_only:inspect_space(p)
            images(p)
        except Exception:
            if not p.is_closed():
                print('Last page',p.evaluate('document.body.innerText.slice(-220)'),flush=True)
                p.screenshot(path=str(WORK/f'portable-{name}-last.jpg'),quality=89,type='jpeg',timeout=12000)
            raise
        finally:
            br.close()
            print('Request and runtime issues',len(errors),errors[:5])
assert not errors
