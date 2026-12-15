"""Land cut to the campus geometry, banks, bridges, streets and rail system."""
from plan import *
from facade import balustrade,text3
palette('shoregrey=7c8177 shorecap=a29f96 waterline=484b44')
borderroads=[]
for i,(p,tg) in ways.items():
    name=tg.get('name')
    if name in ('曹安公路','嘉松北路','昌吉东路') and tg.get('highway') and len(p)>1 and tg.get('highway') not in ('footway','cycleway','service'):
        if i in [914304999,1456449347,1456449348]:continue
        w=10.5 if name=='曹安公路' else 8.6
        for gl in lines(LineString(p).intersection(site.buffer(34,quad_segs=5))):borderroads.append((i,gl,w,name))
edgeway=union(g.buffer(w*.5,quad_segs=3) for _,g,w,_ in borderroads)
board=rounded(union([edgeway.buffer(4.4,quad_segs=5),site.buffer(4,quad_segs=5)]),15.).simplify(.23)
edgeway=edgeway|union([strip((-186,-290),(-202,-309),12),strip((618,-372),(636,-385),9),strip((359,737),(360,760),12)])
bridgeway=union(g.buffer(w*.5+2.3,quad_segs=3) for _,g,w,_ in bridges.values())
# Campus limit follows the middle of the training channel. Continue the water over the
# display plinth's 4 m margin so that it joins the opposite bank in contextual views.
channel_margin=(poly(135382301)&board&box(-900.,72.,-498.,616.))-site
# Keep the east lake continuous across the display base, up to the downstream arm.
channel_margin=channel_margin|((lake2&board&box(584.,296.,666.,445.))-site)
shore=water.buffer(1.06,quad_segs=2).intersection(site)-water
pathway=walk.intersection(dry)-all_voids
pave=aprons.intersection(dry)-drive
rpad=(roadsides-drive).intersection(dry)-wx_pit
usablepark=park.intersection(dry)-wx_pit-(drive.buffer(.67)|footprints.buffer(1.2)|sportgrounds)
trackyard=LineString([(-604,764),(-322,755),(-215,751),(91,743)]).buffer(12.2).intersection(site)
exclusions=union([facilities,roadground,footprints,water,edgeway,trackyard,poly(266188700),circ(entrance,25),
                  circ(libsq,25),circ(circle,18.9),circ(se_ring,60),rect((380,-610),89,65,radians(-35.))])
def terrain():
    b=Body('地台投影面 · 场景边界以外',GROUND)
    b.plane(rect((0,0),12000,12000),-9.63,'ground')
    mat_shadow=b.save()
    if mat_shadow:mat_shadow.hide_viewport=True
    b=Body('校界底座 · 参照路幅',GROUND)
    b.solid(board,-9.6,3.2,'base','concrete')
    b.solid(board.buffer(.26),-8.3,.63,'edge')
    b.solid(board-all_voids,-6.4,5.4,'ash','green')
    # Union first. Opening the cutter by 3 mm removes spurious internal faces
    # where the water was split at precisely the display boundary.
    cuts=union([water,shore,channel_margin]).buffer(.003,quad_segs=1)
    b.solid(board-cuts-all_voids,-1.,.96,'edge','meadow',False)
    b.save()
    b=Body('草坪 · 岸坡与半岛',GROUND)
    b.solid(dry-shore-all_voids,-.04,.04,'bank','grass',False)
    for j,g in enumerate([poly(k) for k in (135382292,135382294,135382296,1456436385,1456436707,1456436708,1456440741,1456440742,1456440745,263913982,266188700,266205943)]):
        b.plane((g&dry)-roadground-all_voids,.008+j*.0008,['lawn','meadow','lawn','meadow'][j%4])
    b.save()
    b=Body('济海 · 同舟河 · 慈湖与屏岛',GROUND,{'水面参考面积 m²':round(water.area,1)})
    b.plane(water|channel_margin,-.72,'water')
    b.solid(shore,-1.0,1.062,'shoregrey','bank')
    b.solid((water.buffer(.26)-water).intersection(site),.062,.09,'shorecap','limestone',False)
    # low revetment course and the jetty west of the lake.
    b.solid(((water.buffer(.29)-water).intersection(site))-(bridgeway|walk),.152,.011,'bank')
    b.save()
    b=Body('外缘 · 曹安公路 嘉松北路 昌吉东路',ROAD)
    b.solid((edgeway.buffer(1.92,quad_segs=2)&board)-water,-.04,.069,'path2','path2',False)
    b.solid(edgeway.intersection(board),.028,.032,'road3','road3',False)
    for i,g,w,name in borderroads:
        if g.length<17:continue
        for off in [-1.64,1.64] if w>10 else [0.]:
            for s in np.arange(3,g.length-3,10):
                p=g.interpolate(s).coords[0];q=g.interpolate(s+3.72).coords[0]
                b.band(p,q,.155,.061,.009,'line',0,off)
    b.save()
def paving():
    # End the generic service-road surface at the new forecourt. Keep
    # both the entrance threshold and the freestanding plaque on the lawn.
    kwfront=kw.poly((52.95,3.54),(61.4,3.54),(69.04,14.35),(69.04,19.52),
                    (78.,19.52),(78.,30.446),(56.398,30.446),(52.95,29.51))
    # Y6 and the S1 roof-to-road relationship show the junction closer
    # to the building than the old bend in the centre line. Adjust just
    # its surface here. Preserve the original masks for the procedural
    # planting, paths and street furniture on other roads.
    apron=zz.poly((-57.36,63.716),(-57.03,59.114),(-53.27,53.264),
                   (-44.98,53.032),(-18.29,54.219),(14.91,55.337),
                   (35.473,55.759),(46.52,57.667),(42.61,63.318),
                   (12.15,65.879),(-14.68,69.397),(-38.36,74.186),(-53.88,77.821))
    pavement=zz.poly((-60.362,51.229),(-54.664,70.096),(-47.099,71.998),
                   (-51.047,52.821),(-54.773,34.887),(-58.3,21.001),(-62.584,19.899))
    carriageway=rounded(drive|apron|pavement,1.08).intersection(dry)
    extension=carriageway-drive
    addedwalk=(carriageway.buffer(1.893,quad_segs=3)-carriageway)&extension.buffer(2.033,quad_segs=3)
    b=Body('林荫道 · 道缘与人行道',ROAD)
    b.solid(((rpad|addedwalk)-carriageway)-kwfront,.005,.087,'stone','path2',False)
    b.solid((carriageway.buffer(.28,quad_segs=2)-carriageway).intersection(dry)-kwfront,.04,.081,'plinth','cement',False)
    b.save()
    b=Body('广场 · 入口平台与院落铺装',ROAD)
    # The square paving shown during construction was replaced by the
    # lawn in the handover photographs P2 / 03 and 05.
    grasscourt=PG.poly((-86.57,-14.197),(-48.651,-14.197),(-48.651,8.841),(-45.053,13.621),
                       (-45.053,22.917),(-86.57,22.917))
    b.solid(pave-grasscourt-kwfront-extension,.004,.078,'stone','paving',False)
    b.solid((pathway-carriageway-grasscourt-kwfront).intersection(dry),.021,.078,'stone','path',False)
    # The two east rows in S1/S11 flank the access road. Preserve the
    # original allocation masks for unrelated procedural placements.
    former=kw.r(58.73,28.55,14.69,7.69)|kw.r(69.13,51.24,35.3,18.1)
    b.solid(usablepark-former-extension,.014,.081,'stone','greywalk',False)
    cycle=kw.poly((52.17,30.456),(76.18,30.456),(76.18,39.772),(69.217,43.19),
                  (69.217,56.868),(45.77,56.868),(45.77,42.124),(52.17,42.124))
    b.solid(cycle,.024,.115,'stone','greywalk',False)
    throat=kw.poly((62.42,30.466),(62.42,19.52),(69.103,19.52),
                   (69.103,14.384),(77.023,14.384),(84.036,24.517),(84.036,30.466))
    b.solid(throat,.037,.096,'basalt','road',False)
    b.save()
    b=Body('环校车道 · 主干路及支路',ROAD)
    b.solid(carriageway-kwfront,.0,.072,'basalt','road',False)
    b.save()
    # Keep the asphalt clear through plazas and forecourts.
    b=Body('道路标线 · 分道线与过街带',ROAD)
    for i,g,w,n in roads:
        if not n or g.length<18.1 or w<5.6:continue
        if i in bridges:continue
        if i=='avenue':
            for sign in [-1,1]:
                for s in np.arange(0,g.length-1.,1):
                    if any(left-5.66<s<right+5.66 for left,right in median_parts):continue
                    left=s;right=s+1.
                    lo,hi=DIAL_STATION-.595,DIAL_STATION+.595
                    if right>lo and left<hi:
                        if left<lo:right=lo
                        elif right>hi:left=hi
                        else:continue
                    b.band(station(g,left).c,station(g,right).c,.084,.071,.0028,'gold',.008,sign*.123)
                for off in [3.845]:
                    for s in np.arange(2,g.length-5,8.):
                        p=g.interpolate(s).coords[0];q=g.interpolate(s+3.12).coords[0]
                        b.band(p,q,.123,.081,.013,'line',.06,sign*off)
            continue
        for s in np.arange(4.,g.length-4,7.75):
            p=g.interpolate(s).coords[0];q=g.interpolate(s+2.95).coords[0]
            if i==164316010 and zz.r(-6.,64.484,94.,23.13).contains(Point(p)):continue
            if drive.contains(Point(p)):
                b.band(p,q,.132,.084,.016,'line' if '环岛' in n or n in ('中央大道','嘉二路') else 'gold')
    if HI:
        for g in lines(carriageway.buffer(-.34,quad_segs=3).boundary-(kwfront|throat.buffer(.14))):
            if g.length<9:continue
            b.line(list(g.simplify(.15).coords),.115,.083,.011,'line',.04)
    # Crossings on two sides and the centreline visible beside the kerb.
    for x,y,t,width in [(-43.202,62.227,-.124,15.17),(-56.47,50.217,-1.818,9.21),
                        (44.165,60.978,-.03,8.113)]:
        a=Axis(zz(x,y),zz.t+t)
        for k in np.arange(-width*.5+.41,width*.5,.792):
            if carriageway.contains(a.r(0,k,3.31,.453)):b.block(a(0,k),3.31,.446,.076,.009,'line',a.t)
    for k in range(11):
        u=-39.134+k*7.594
        y=63.466-.059*u
        b.block(zz(u,y),3.414,.142,.076,.008,'gold',zz.t-.059)
    for k in range(8):
        u=-27.849+7.527*k
        y=56.189+.026*u
        b.block(zz(u,y),6.97,.081,.076,.009,'line',zz.t+.026)
        b.block(zz(u-3.5,y+1.317),.081,2.714,.076,.009,'line',zz.t+.026)
    for x,y,t,w in [(62,84,56,7),(32,126,-35,10),(129,85,-35,10),(117,151,56,7),
                     (146,209,56,7),(155,230,-34,8),(244,151,56,7),
                     (340,80,-34,7),(352,56,-34,6),(264,397,56,7),(323,460,72,7),
                     (364,679,89,7),(185,304,56,7),(-218,297,0,7),(-154,276,-35,7),
                     (-228,-151,-42,8),(-34,-212,89,8),(-69,-139,-35,8),
                     (28,-380,-43,8),(-391,289,-42,7),(423,254,80,6),
                     (-106,256,-36,7),(116,529,-2,7),(415,299,85,6),(269,176,-35,7)]:
        point=Point(x,y)
        _,gl,ww,_=min(roads,key=lambda r:r[1].distance(point))
        loc=gl.project(point)
        if gl.distance(point)>15:continue
        if gl==spine and loc>78:continue
        c=gl.interpolate(loc).coords[0]
        t0=angle(gl.interpolate(max(0,loc-.65)).coords[0],gl.interpolate(min(gl.length,loc+.65)).coords[0])
        a=Axis(c,t0)
        for j in np.arange(-ww*.5+.44,ww*.5-.2,.78):
            b.block(a(0,j),3.3,.48,.104,.009,'white',t0)
    b.save()
def bridge_shapes():
    names={164316004:'蝴蝶桥',838873489:'桃李桥',1456423194:'采漾桥','A03':'栋梁桥','A04':'屏岛栈桥',164316031:'流岚桥',164316048:'映霞桥'}
    for i,g,w,n in bridges.values():
        if i in (839222849,839224423):continue
        p,q=g.coords[0],g.coords[-1];t=angle(p,q);l=dist(p,q)
        tag=names.get(i,n or '水岸通行')
        b=Body(tag+' · '+str(i),ROAD+'/跨水桥梁')
        if i=='A04':
            from pocketparks import boardwalk,planks
            a=Axis(p,t)
            boardwalk(b,[p,a(l+.82,0)],3.0,.283,False,'deck')
            for step in range(2):
                b.block(a(-.67+step*.43,0),.46,3.04,.1,.075+.073*step,'wood',t)
            planks(b,Axis(a(8.59,.26),t+pi/2),7.362,2.11,.318,'deck')
            for s in [-1,1]:
                for j in [7.819,9.38]:
                    b.cyl(a(j,.26+s*3.31),.124,-1.,1.186,'shadowwood',9)
            b.save()
            continue
        if i in (164316004,1456423194,164316048):
            from crossings import detailed_bridge
            detailed_bridge(b,i,p,q,w)
            b.save()
            continue
        wide=1.57 if w>=5.5 else .49
        if i=='A03':wide=.43
        if i in (839222849,839224423):wide=2.04
        z=.152
        b.band(p,q,w+wide*2,z-.59,.59,'concrete',1.5)
        b.band(p,q,w,z,.012,'paving' if i in ('A03',838873489) else 'road' if w>=5.5 else 'path',1.55)
        a=Axis(p,t)
        if i!='A04':
            for s in (-1,1):
                o=s*(w*.5+wide)
                b.band(a(0,o-.5*s*wide),a(l,o-.5*s*wide),wide,z,.097,'path2')
                balustrade(b,a(0,o-.1*s),a(l,o-.1*s),z+.097,1.08,'stone' if i in ('A03',838873489) else 'zinc',2.4)
                if HI:
                    for j in range(0,int(l)+1,4):
                        b.block(a(j,o-.11*s),.29,.29,z+.05,1.35,'cement',t)
                        b.block(a(j,o-.11*s),.33,.32,z+1.4,.13,'silver',t)
        if i in ('A03',838873489):
            from gardens import hedge
            for j in range(1,round(l/6)):
                b.block(a(j*6,0),.125,w,.167,.014,'plinth',t)
                for s in (-1,1):
                    dy=s*(w/2-1.29)
                    p0=a(j*6,dy)
                    b.block(p0,2.31,1.47,.164,.459,'granite',t)
                    b.block(p0,2.38,1.54,.623,.072,'stone',t)
                    b.block(p0,2.16,1.34,.695,.041,'mulch',t)
                    b.block(p0,2.34,1.51,.212,.047,'basalt',t)
                    hedge([a(j*6-.994,dy),a(j*6+.994,dy)],1.301,.424,'box' if i=='A03' else 'purple' if j%2 else 'holly',.728)
            b.block(a(l/2,0),l,2.31,.165,.011,'roofsand',t)
            if HI:
                for s in (-1,1):
                    for off in [1.17,1.33,w/2-2.54]:
                        b.block(a(l/2,s*off),l,.056,.177,.006,'plinth',t)
                    for u in np.arange(1.5,l,1.5):
                        b.block(a(u,s*(w/4+.5)),.017,w/2-1.,.166,.012,'plinth',t)
            if i==838873489:
                b.cyl(a(l*.69,0),6.84,.171,.084,'stone',40)
                b.cyl(a(l*.69,0),3.,.255,.38,'paving',36)
                b.cyl(a(l*.69,0),2.63,.64,.4,'bush',36)
        if l>21.5:
            for u in np.arange(8,l-5,12):
                for s in [-1,1]:b.cyl(a(u,s*w*.34),.48,-1.,.75,'plinth')
        b.save()
def railway():
    b=Body('轨道试验线 · 道床与钢轨',SPORT)
    b.solid(trackyard,.026,.09,'gravel','gravel',False)
    for i,(p,tg) in ways.items():
        if tg.get('railway')!='rail' or len(p)<2:continue
        for g in lines(LineString(p).intersection(site)):
            pts=list(g.coords)
            for off in (-.718,.718):b.line(pts,.13,.25,.17,'iron',.19,off)
            for j in np.arange(.5,g.length-.5,1.21 if HI else 2.8):
                a=g.interpolate(j).coords[0];q=g.interpolate(j+.35).coords[0]
                b.block(a,.27,2.44,.116,.14,'brown',angle(a,q))
    b.save()
    from maglev import guide
    guide()
def terrain_all():
    terrain();paving();bridge_shapes();railway()
if __name__=='__main__':
    terrain_all()
    print(stats)
