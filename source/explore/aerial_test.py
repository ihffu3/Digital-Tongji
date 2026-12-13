"""Compare the same cameras in orbit and free navigation. Pass a tag for before/after."""
from gestures import *
tag=sys.argv[1]if len(sys.argv)>1 else 'new'
with sync_playwright() as pw:
    br=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
    p=br.new_page(viewport={'width':1537,'height':878})
    prepare(p);E=p.evaluate
    obj=p.locator('#spScene')
    obj.focus()
    for label,x,y,h,d,az,tilt in [('high',30,98,7,816,-1.614,1.568),('middle',12,-5,6,119,.76,.774),('ground',19,-3,3,10,.193,.239),('macro',19,28,1.79,.514,.962,.327),('full',15,22,8,2287,.566,.875)]:
        a=E('([x,y,z,d,az,tilt])=>{let g=inspect3D;g.style({walk:false,names:false});g.fly({x,y,z,d,az,tilt,ortho:false,fov:42.7},true)}',[x,y,h,d,az,tilt])
        src=after(p)
        def snap(s):
            E("inspect3D.idle()")
            p.wait_for_timeout(385)
            path=work/('flight_'+tag+'_'+label+'_'+s+'.jpg')
            p.screenshot(path=str(path),quality=95)
        if label in ['high','full']:snap('o')
        p.keyboard.press('f')
        b=after(p)
        if label in ['high','full']:snap('f')
        print(label,'d',src['cursor']['d'],b['cursor']['d'],'land',src['mode']['land'],b['mode']['land'],'bar',p.locator('#spBar').text_content())
        check(label+' lock',math.dist(b['eye'],src['eye'])<.00001 and abs(b['cursor']['d']-d)<.00001 and src['mode']['land']==b['mode']['land'])
        def rates():
            return E("""()=>{let g=inspect3D,start={...g.cursor},distances=[];
                for(let v of [[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]]){
                 Object.assign(g.cursor,start);
                 const a=g.frame().eye;g.move(...v,.004);let at=g.frame().eye;distances.push(Math.hypot(...at.map((v,i)=>v-a[i]))/.004);
                }Object.assign(g.cursor,start);return distances}""")
        fb=rates()
        E("inspect3D.walk(false)")
        c=after(p)
        ob=rates()
        check(label+' movement',max(abs(i-j)for i,j in zip(fb,ob))<.0001,[round(fb[0],4),round(ob[0],4)])
        check(label+' toggle back',math.dist(c['eye'],src['eye'])<.00001 and abs(c['cursor']['d']-d)<.00001,round(c['cursor']['d'],3))
    br.close()
(work/('flight_'+tag+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print('CHECKS',len(report['checks']),report['issues'])
if tag!='old':assert not report['issues']
