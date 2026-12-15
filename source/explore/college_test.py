"""Check fitted cameras on wide and portrait screens, with network disabled."""
from gestures import check,prepare,view,root,report,work,same
from playwright.sync_api import sync_playwright
from math import dist
import json

def preset(p,touch):
    prepare(p)
    E=p.evaluate
    label='touch ' if touch else 'desktop '
    ref={}
    for name in ['decai','tongda']:
        ref.update(json.loads((root/f'source/{name}_pose.json').read_bytes())['views'])
    for num in range(421,437):
        frame=view(p,num)
        item=E('n=>CAMPUS.views[n]',num)
        prefix=label+str(num)
        key='25' if num<433 else '22'
        indoor=426<=num<=431
        check(prefix+' place',str(item['site'])==key and frame['mode']['inside']==indoor)
        if str(num) in ref:
            src=ref[str(num)];eye=frame['eye']
            forward=[(t-e)/dist(frame['target'],eye) for e,t in zip(eye,frame['target'])]
            check(prefix+' pose',same(eye,src['eye'],.0001)
                  and same(frame['up'],[r[1] for r in src['rotation']],.0001)
                  and same(forward,[-r[2] for r in src['rotation']],.0001))
            ratio=frame['width']/frame['height']
            adjusted=[x*min(1.,item['ratio']/ratio) for x in src['shift']]
            check(prefix+' framing',abs(item['focal']-src['lens'])<.001
                  and abs(item['ratio']-src['frame'][0]/src['frame'][1])<.00001
                  and same(frame['shift'],adjusted,.0001),frame['shift'])
        if num in (421,423,425,426,427,428,429,430,433,435):
            stats=E("""key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                        .map(o=>[o.userData.l,!!o.userData.glass])""",key)
            check(prefix+' visible',any(l==('inside' if indoor else 'building') for l,g in stats),len(stats))
            if num in (425,427,428,430):
                check(prefix+' transparent glass',any(g for l,g in stats))
        if num==428:
            spheres=E("""()=>inspect3D.data.meshes.filter(o=>o.visible && o.userData.k==='25'
                  && o.geometry.getAttribute('curveNormal')).some(o=>{
                const r=o.userData,a=o.geometry.getAttribute('curveNormal').array;
                let smooth=0,other=0;
                for(let i=0;i<r.col.length;i++){
                  const len=Math.hypot(a[i*3],a[i*3+1],a[i*3+2]);
                  if((r.col[i]>>>24)===17 && len>.9)smooth++;
                  if((r.col[i]>>>24)!==17 && len>0)other++;
                }
                return smooth>1000&&!other;
            })""")
            check(prefix+' round beads and hard panel edges',spheres)
    info=E("""()=>['25','22','58'].map(k=>CAMPUS.places[k])""")
    check(label+'view counts',len(info[0]['views'])==17 and len(info[1]['views'])==9)
    check(label+'site names','南侧连接体' in info[2]['name'] and '14 米' in info[1]['remark'])
    check(label+'main block and annex',info[1]['floor']==6 and info[1]['height']==22
          and 'D6' in info[1]['sources'] and '位置待核' in info[1]['remark'])
    check(label+'height from public data',abs(info[0]['xy'][2]-23.65)<.001)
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
    (work/'college_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
    print('CHECKS',len(report['checks']),report['issues'])
    assert not report['issues']
