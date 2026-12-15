"""Street, Youyuan and X Media camera checks in the actual offline WebGL viewer."""
import json
from math import dist
from playwright.sync_api import sync_playwright
from gestures import check, prepare, view, root, report, work, same


def preset(p, touch):
    prepare(p)
    label = 'touch ' if touch else 'desktop '
    model = json.loads((root / 'source/youth_pose.json').read_bytes())
    check(label+'held out', model['held']['count']==21 and model['held']['mean_px']<6.0)
    sites = p.evaluate('()=>CAMPUS.places')
    check(label+'7–8', sites['55']['reg']=='263922893' and abs(sites['55']['xy'][2]-9.45)<.001)
    check(label+'layers', sites['22']['floor']==6 and sites['21']['floor']==2)
    for k,refs in {'55':['U3','U16'],'22':['T6','T8','T9','T10'],'21':['A5','A6','A7'],
                   '6':['F1','F4','F5','F9'],'27':['Y12'],'34':['S12'],'25':['D12']}.items():
        check(label+'references '+k,set(refs).issubset(sites[k]['refs']),sites[k]['refs'])
    keys=['entry','garden','garden','brick','main','7']+['55']*6+['21']*8
    for n,key in enumerate(keys,517):
        f=view(p,n)
        item=p.evaluate('i=>CAMPUS.views[i]',n)
        prefix=label+str(n)
        inside=n in (526,527) or n>=529
        check(prefix+' location',item['site']==key and f['mode']['inside']==inside)
        check(prefix+' position',same(f['eye'],item['eye'],.00015))
        if n==523:
            ratio=f['width']/f['height']
            shift=[x*min(1.,item['ratio']/ratio) for x in model['shift']]
            eye=model['eye']
            ex=403.051812-.543746*eye[0]+.83925*eye[1]
            ey=140.739875-.83925*eye[0]-.543746*eye[1]
            check(prefix+' alignment',dist(f['eye'],[ex,ey,eye[2]])<.001
                and same(f['shift'],shift,.0001) and abs(item['focal']-model['lens'])<.001)
        if n>=529:
            check(prefix+' provenance','筹建' in item['note'])
            x,y,z=f['eye']
            x+=378.06304
            y-=82.19812
            u,v=-.007102*x+.999975*y,-.999975*x-.007102*y
            check(prefix+' room bounds',0<u<23.5 and abs(v)<8.25 and .198<z<7.698)
            visible=p.evaluate("""()=>inspect3D.data.meshes.filter(o=>o.visible&&o.userData.k==='21'
                &&o.userData.l==='inside'&&o.userData.a.includes('实验剧场')).length""")
            check(prefix+' theatre',visible>0,visible)
    p.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(
            channel='msedge', headless=True, args=['--disable-extensions', '--disk-cache-size=4194304']
        )
        for touch in (False, True):
            context = b.new_context(
                offline=True,
                locale='zh-CN',
                reduced_motion='reduce',
                is_mobile=touch,
                has_touch=touch,
                viewport={'width': 390, 'height': 844} if touch else {'width': 1420, 'height': 871},
            )
            preset(context.new_page(), touch)
            context.close()
        b.close()
    (work / 'promenade_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
