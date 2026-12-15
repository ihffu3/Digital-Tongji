"""Check the picture-based Jishi facade and gate on real desktop and mobile cameras."""
import json
from math import atan2,cos,sin,dist,tan,radians,degrees,atan
from statistics import median
from playwright.sync_api import sync_playwright
from gestures import check,prepare,view,root,report,work,same

def dot(a,b):
    return sum(x*y for x,y in zip(a,b))

def cross(a,b):
    x,y,z=a
    u,v,w=b
    return [y*w-z*v,z*u-x*w,x*v-y*u]

def holdout(f,photo,tag):
    """Undo the viewport fit and return held-out corners to source pixels."""
    w,h=photo['source_frame']
    ratio=f['width']/f['height']
    framing=min(1.,photo['frame'][0]/photo['frame'][1]/ratio)
    dx,dy=[q/framing for q in f['shift']]
    k=photo['scale_x']
    eye=f['eye']
    d=[(a-b)/dist(f['target'],eye)for a,b in zip(f['target'],eye)]
    up=f['up']
    right=cross(d,up)
    # On narrow phones the vertical field of view is capped to avoid extreme
    # perspective. Convert the original square-pixel camera back to focal units.
    lens=photo['lens']
    fit=max(min(.94,12.08/lens),ratio*framing)
    fov=min(136,max(13,degrees(2*atan(18/lens/fit))))
    check(tag+' FOV',abs(fov-f['fov'])<.002,[f['fov'],fov])
    focal=w/(2*tan(radians(f['fov']/2))*fit)
    if fov==136:focal=lens*w/36
    check(tag+' lens shift',same([dx,dy],photo['shift'],.00003))
    check(tag+' eye',same(eye,photo['eye'],.00012))
    axis=atan2(-50.6,.92)
    co,si=cos(axis),sin(axis)
    errors=[]
    for m in photo['points']:
        if not m['check']:continue
        x,y,z=m['local']
        world=[-13.54+co*x-si*y,-253.813+si*x+co*y,z]
        ray=[x-y for x,y in zip(world,eye)]
        depth=dot(d,ray)
        u=w*(.5-dx)+focal*dot(right,ray)/depth
        v=h*.5+(w*dy-focal*dot(up,ray)/depth)/k
        errors.append(dist([u,v],m['uv']))
    check(tag+' held-out corners',median(errors)<6.4 and max(errors)<13.2,
          [len(errors),round(median(errors),3),round(max(errors),3)])

def verify(page,touch):
    prepare(page)
    label='touch 'if touch else 'desktop '
    refs=json.loads((root/'source/jishi_pose.json').read_bytes())['views']
    places=page.evaluate('CAMPUS.places')
    check(label+' faculty sources',set(['F1','F4','F5','F6','F7','F8','F9'])<=set(places['6']['refs']))
    check(label+' gate sources',set(['F1','F7','G1'])<=set(places['5']['refs']))
    for n in [40,107,108,109,117,*range(537,545)]:
        f=view(page,n)
        record=page.evaluate('id=>CAMPUS.views[id]',n)
        name=label+str(n)
        check(name+' location',record['site']==('5'if n in (40,107,544)else '6'))
        check(name+' inside',f['mode']['inside']==(n==109))
        check(name+' position',same(f['eye'],record['eye'],.00015))
        if n in (537,538):
            holdout(f,refs[str(n)],name)
            names=page.evaluate("""()=>inspect3D.data.meshes.filter(m=>m.visible&&m.userData.k==='6')
                .map(m=>m.userData.a).filter(n=>n.includes('济事楼'))""")
            check(name+' facade',bool(names),names[:6])
        if n==544:check(name+' evidence','推绘' in record['note'])

if __name__=='__main__':
    with sync_playwright()as pw:
        browser=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions',
            '--disable-background-networking','--disk-cache-size=4194304'])
        try:
            for touch in [False,True]:
                view_size=dict(width=390,height=844) if touch else dict(width=1432,height=859)
                page=browser.new_page(offline=True,reduced_motion='reduce',has_touch=touch,
                    is_mobile=touch,locale='zh-CN',viewport=view_size)
                verify(page,touch)
                page.close()
        finally:browser.close()
    (work/'gate_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
    print('Checks',len(report['checks']),report['issues'])
    assert not report['issues']
