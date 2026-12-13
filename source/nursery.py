"""WX1 (2023): three enclosures at the west entry to Weixin.
The project gives the total of 14 plots. Layout follows the visible paths;
the number and width of divisions beneath the raised walk are estimates.
"""
from media_house import a,below as z,GR,beds,rail
from kit import *
from scatter import oval,cloud
from arbor import vec,leaf
palette("""
nxrail=92432a nxwood=7e3921 nxcap=a85632 nxend=ae6544 nxterracotta=c87951 nxfired=ab6142
nxiron=434849 nxbase=675f56 nxsteel=767771 nxblue=4c5d6a nxgrit=a8a59f nxgrit2=99958e
nxgrit3=aca9a4 nxgrit4=bab6ac nxgrey=82837d nxflint=64584c nxchip=ad9d8e nxstone=e6d6bd nxsand=ceb695
nxshade=35421e nxweed=758438 nxpea=43712b nxlemon=849a45 nxstalk=84a854 nxfern=516830
nxpea2=658036 nxleaf=4b6b2f nxgreen=638435 nxgold=a5a857 nxdry=9e7545 nxrope=847469
nxwall=8c8981 nxash=797974 nxcord=86898a nxpaint=585c5f nxframe=b7b9b4 nxsilver=939996
""")
def layout():
    near=a.poly((-59.808,10.311),(-64.519,10.311),(-70.422,2.282),(-59.808,2.282))
    mid=a.poly((-68.916,1.178),(-71.247,1.178),(-76.82,-6.37),(-68.916,-6.37))
    far=a.poly((-67.573,-7.619),(-75.163,-7.619),(-70.564,-12.693),(-67.573,-12.693))
    for i,(g,cuts)in enumerate([(near,[(-62.676,6,.858,11),(-67.587,4,.81,8),(-65,5.996,14,.755)]),
          (mid,[(-71.821,-2.4,.803,10),(-70.311,-1.342,3.4,.662),(-72,-3.945,12,.704)]),
          (far,[(-69.992,-9.1,.771,8),(-71.1,-10.339,10,.678)])]):
        beds=list(polygons(g.buffer(-.187,join_style=2)-union(a.r(*r)for r in cuts)))
        yield i,g,[p for p in beds if p.area>.25]
def enclosure(b,g,k,rng):
    # Slender cedar double rails. A removable span sits over a path on each end.
    for p,q in edges(g):
        d=dist(p,q);ax=Axis(p,angle(p,q));n=round(d/.147)
        for j in range(n):
            x=d*j/n
            big=j%9==0
            w=.066 if big else .048
            h=(.531 if big else .44)+rng.uniform(-.007,.009)
            tex=rng.choice(('nxrail','nxrail','nxwood','nxcap'))
            b.block(ax(x),w,.042,z+.045,h,tex,ax.t)
            loc=z+.045+h
            if big:
                b.block(ax(x),w+.014,.073,loc-.016,.024,'nxwood',ax.t)
                b.cyl(ax(x),.046,loc+.008,.036,'nxend',4,.014,False)
                b.block(ax(x),.092,.092,z+.034,.072,'nxiron',ax.t)
            else:
                for s in [-1,1]:
                    # sloped shoulder and the bevel on the small pickets
                    b.face([ax(x-s*w/2,-s*.021,loc),ax(x+s*w/2,-s*.021,loc),ax(x,-s*.021,loc+.024)],tex)
                    b.face([ax(x+s*w/2,-s*.021,loc),ax(x+s*w/2,s*.021,loc),ax(x,s*.021,loc+.024),ax(x,-s*.021,loc+.024)],'nxend')
            for y in [.132,.363]:
                b.rod(ax(x,-.021,z+y),ax(x,-.025,z+y),.0061 if not big else .009,'nxiron',5)
        for off in [.134,.363]:
            b.band(p,q,.031,z+off-.031,.062,'nxwood',.012,-.034)
def marker(b,p,t):
    # Small blue lantern-shaped markers seen at the path junctions. No invented inscriptions.
    u=Axis(p,t)
    b.block(u(),.188,.175,z+.039,.034,'nxbase',t)
    b.block(u(),.156,.144,z+.073,.023,'nxpaint',t)
    for i in (-1,1):
        for j in (-1,1):b.block(u(i*.066,j*.064),.015,.015,z+.092,.246,'nxblue',t)
        b.block(u(.0,i*.061),.12,.009,z+.106,.218,'wxcream',t)
        b.block(u(i*.061,.0),.009,.123,z+.105,.217,'wxcream',t)
        for d in (-1,1):
            b.rod(u(-.059*d,.071*i,z+.102),u(.059*d,.071*i,z+.332),.0027,'nxblue',4)
    b.block(u(),.172,.172,z+.335,.024,'nxblue',t)
    for i in range(4):
        b.face([u(*q)for q in [(*shift((0,0),.14,pi/4+j*pi/2),z+.359)for j in (i,i+1)]+[(0,0,z+.428)]],'nxblue')
    b.cyl(u(),.012,z+.419,.034,'nxpaint',8,.008)
    for j in range(10):
        x=lambda q:u(.019*cos(q*pi/5),.0,z+.47+.024*sin(q*pi/5))
        b.rod(x(j),x(j+1),.002,'nxiron',4)
def tuft(k,high):
    rng=random.Random(7118+k);b=Body('惟新花园 · 草簇 '+str(k)+(' 细叶'if high else' 轮廓'),GR)
    cols=[('nxleaf','nxshade','nxgreen','nxweed','nxpea2'),('nxfern','nxpea2','nxgold','nxstalk','nxgreen'),
          ('nxpea','nxlemon','nxfern','nxgreen','nxweed')][k]
    n=(11,9,12)[k]if high else 2
    for i in range(n):
        p=vec((0,0,0),rng.uniform(0,pi*2),rng.random()**.58*.13,-.006)
        cut=rng.uniform(.656,1.293)
        for j in range(7 if high else 4):
            tw=pi*2*(j/7 if high else j/4)+i*1.795
            r=rng.uniform(.034,.075)*cut if high else .136
            h=rng.uniform(.37,1.55)
            m=rng.choice(cols)
            if k==1 and high:
                tip=vec(p,tw,r,r*h)
                l=vec(p,tw,r*.649,r*(h*.727+.34))
                p1=vec(l,tw+1.571,.0043);p2=vec(l,tw-1.571,.0057)
                b.face([p,p2,tip,p1],m)
            else:leaf(b,p,tw,r,.019*cut if high else .056,h if high else .392,rng.uniform(-1.,1.),m)
    return b.save((0,0,0),True)
def grow(b,ps,plants,i,rng):
    for j,p in enumerate(ps):
        inner=p.buffer(-.111,join_style=2)
        b.solid(p,z+.029,.045,'nxbase')
        b.solid(inner,z+.074,.039,'gdmulch' if j%3 else 'gdsoil')
        for u,v in edges(p.buffer(-.055,join_style=2)):
            d=dist(u,v);n=max(1,round(d/.226))
            for idx in range(n):
                m=rng.choices(['nxterracotta','nxfired','nxend'],weights=(.56,.276,.164))[0]
                b.block(lerp(u,v,(idx+.5)/n),d/n-.006,.106,z+.066,.065+rng.uniform(-.004,.004),m,angle(u,v))
        g=inner.buffer(-.076)
        xmin,ymin,xmax,ymax=inner.bounds
        for ix in np.arange(xmin,xmax,.174):
            for iy in np.arange(ymin,ymax,.177):
                x=ix+rng.uniform(-.064,.067);y=iy+rng.uniform(-.069,.067)
                if not g.contains(Point(x,y)):continue
                k=(i+2*j)%3 if rng.random()<.59 else rng.randrange(3)
                a0=.28*sin(x*2.42+y)+.126*cos(y*3.2)
                if rng.random()<.105+a0:continue
                s=rng.uniform(.7,1.35)*(1.06-.31*a0)
                plants[k].append(((float(x),float(y),z+.109),rng.uniform(.0,6.28),(s,1.176*s,s*rng.uniform(.45,1.))))
def allotments():
    rng=random.Random(402370);plants=collections.defaultdict(list)
    total=0
    for i,g,ps in layout():
        n=len(ps);total+=n
        b=Body('惟新馆 · 惟新花园 '+('第一片','第二片','第三片')[i],GR,{'苗圃数量':n,'依据':'WX1。下沉广场14块，斜桥底下的分隔推测。'})
        enclosure(b,g,i,rng)
        b.solid(g.buffer(.089,join_style=2),z+.008,.023,'nxgrey')
        lanes=g.buffer(-.067,join_style=2)-union(ps)
        b.solid(lanes,z+.031,.013,'nxgrit')
        grow(b,ps,plants,i,rng)
        if not i:
            for x,y in ((-60.038,6.01),(-62.58,6.011),(-67.022,5.681),(-67.149,2.665),(-64.776,2.481)):
                marker(b,a(x,y),a.t+.046)
        elif i==1:
            for x,y in [(-69.108,-1.269),(-71.873,-5.648),(-69.097,-4.126)]:marker(b,a(x,y),a.t)
        b.save()
    assert total==14
    for k,ps in plants.items():
        cloud('惟新花园 · 幼草 '+str(k),GR,ps,tuft(k,False),tuft(k,True),'花草')

def side_rail(b,p,q,st=0.,end=1.):
    p,q=lerp(p,q,st),lerp(p,q,end)
    d=dist(p,q);n=max(1,round(d/.119))
    for r,h,m in ((.023,.093,'nxsilver'),(.035,1.023,'nxframe')):
        b.rod((p[0],p[1],p[2]+h),(q[0],q[1],q[2]+h),r,m,9)
    for j in range(n+1):
        pt=lerp(p,q,j/n)
        size=.042 if j%8==0 or j==n else .017
        b.block(pt[:2],size,size,pt[2]-.01,1.045,'nxsilver',angle(p,q))
def span(b,u,v,start,stop,w):
    d=dist(u,v);ax=Axis(u,angle(u,v))
    def xyz(x,y,h=0):return ax(x,y,start+x/d*(stop-start)+h)
    for top,depth,y,l,m in [(-.17,.371,0.,.77*w,'nxwall'),(.0,.23,0.,w,'wxwhite'),(.01,.011,.0,w-.22,'nxgrit4')]:
        ps=[xyz(x,y+k,top-h)for h in (depth,0)for x,k in ((0,-l/2),(d,-l/2),(d,l/2),(0,l/2))]
        b.batch(ps,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    for k in np.arange(.613,d,.637):
        b.face([xyz(x,y,.012)for x,y in [(k,-.483*w),(k+.009,-.483*w),(k+.009,.483*w),(k,.483*w)]],'nxgrey')
    for s in (-1,1):
        off=s*(.5*w-.06)
        side_rail(b,xyz(.024,off),xyz(d-.027,off))
        b.rod(xyz(0,off,.035),xyz(d,off,.035),.059,'wxwhite',5)
    return [xyz(0,y)for y in (-w/2,w/2)],[xyz(d,y)for y in (-w/2,w/2)]
def bridge(b):
    corner=a(-65.58,-17.236);end=a(-83.311,-1.541)
    bottom=a(-65.58,-2.865);width=2.407;landing=-1.439
    p=lerp(corner,bottom,2.913/dist(corner,bottom));q=lerp(corner,end,2.913/dist(corner,end))
    lo,(inside,outside)=span(b,bottom,p,z+.048,landing,width)
    (inside2,outside2),hi=span(b,q,end,landing,.208,width)
    tail=a(-64.379,-18.772,landing);turn=a(-66.118,-18.537,landing)
    shape=[outside,tail,turn,outside2,inside2,inside]
    g=Polygon([p[:2] for p in shape])
    assert g.is_valid
    b.solid(g,landing-.316,.319,'wxconcrete','nxgrit4')
    for c,d in [(outside,tail),(tail,turn),(turn,outside2),(inside,inside2)]:side_rail(b,c,d)
    b.block(a(-65.814,-16.71),.491,.768,z,landing-z-.307,'wxcast',a.t)
    # Two supports plus a rainwater downpipe leave the cultivated areas free.
    for f in (.375,.827):
        pt=lerp(q,end,f)
        level=landing+(.208-landing)*f
        b.block(pt,.368,.451,z,level-z-.316,'wxcast',angle(q,end))
    u=Axis(q,angle(q,end))
    length=dist(q,end)
    t0=u(.806*length,-.537,z);t1=u(.806*length,-.537,-.875);t2=u(.769*length,-.792,-.648)
    b.rod(t0,t1,.081,'nxframe',10);b.rod(t1,t2,.079,'nxframe',10)
    for dz in (.803,1.99):
        b.cyl(t0[:2],.094,z+dz,.043,'nxsteel',10)
    b.block(t0[:2],.431,.581,z,.167,'nxwall',u.t)
def gutter(b):
    rng=random.Random(7325)
    p=a(-64.044,11.673);q=a(-78.816,-7.778)
    u=Axis(p,angle(p,q));d=dist(p,q)
    b.block(u(d/2,-.529),d,.639,z,.073,'nxsand',u.t)
    b.block(u(d/2,-.031),d,.29,z+.012,.025,'nxiron',u.t)
    for y in (-.197,-.046,.139):
        b.block(u(d/2,y),d,.041,z+.04,.056,'nxsteel',u.t)
    for k in range(round(d/.0613)):
        x=k*.0613
        b.block(u(x,-.027),.023 if k%9 else .05,.313,z+.051,.037,'nxsteel',u.t)
    debris=[]
    for k in range(143):
        x=.08+k*.167
        for yy in (-.389,-.638):
            s=rng.uniform(.756,1.2)
            debris.append((u(x,yy+rng.uniform(-.05,.05),z+.078),rng.random()*6,(s,s,s)))
    cloud('惟新花园 · 砾石',GR,debris,shingle(False),shingle(True),'土粒')
    for j in range(14):
        x=2.649+j*1.49
        sp=u(x,-.687,z+.09)
        for i in range(79):
            t0=rng.random()*2*pi;y=rng.random()**.78
            p=vec(sp,t0,y*.195,(1-y)*.116)
            leaf(b,p,t0,rng.uniform(.036,.166),.024,rng.random(),.757,rng.choice(['nxpea','nxgreen','nxgold','nxshade']))
def shingle(hi):
    rng=random.Random(612)
    b=Body('惟新砾石 · '+('近'if hi else'远'),GR)
    for j in range(38 if hi else 3):
        abc=rng.uniform(.016,.046)
        oval(b,(rng.uniform(-.111,.111),rng.uniform(-.105,.105),rng.uniform(-.005,.006)),(abc,abc*.784,abc*.69),rng.choice(['nxflint','nxchip','nxstone','nxsand','nxsand','nxstone']),6 if hi else 4,4 if hi else 3,rng.random()*5.5,.184,rng,False)
    return b.save((0,0,0),True)

def forecourt(b):
    from gardens import hedge,rseed
    seed=rseed.getstate()
    # The cream precast top edge, sloped stone below the bridge and a drain at the toe.
    tl=a(-68.493,12.816,.203);tr=a(-83.881,-2.371,.205)
    bl=a(-64.86,12.128,z+.073);br=a(-79.648,-7.372,z+.073)
    def pt(u,v):
        return lerp(lerp(tl,tr,u),lerp(bl,br,u),v)
    b.face([tl,tr,br,bl],'nxwall')
    b.face([bl,a(-64.56,12.928,z),tl],'nxwall')
    b.face([a(-64.304,12.78,z),bl,tl,a(-66.73,12.781,.176)],'nxgrit')
    b.face([a(-64.304,12.78,z),a(-64.86,12.128,z+.073),a(-63.998,12.798,z+.015)],'nxwall')
    # Continue the deck to the plaza on the landward side of the retaining wall.
    land=a.poly((-82.82,-4.21),(-85.38,-2.438),(-83.60,1.392),(-81.279,-.912))
    b.solid(land,.005,.197,'wxconcrete','nxgrit4')
    b.face([bl,tl,(*tl[:2],z)],'nxwall');b.face([br,(*tr[:2],z),tr],'nxwall')
    for i in range(9):
        h=(i+1)/10
        b.rod(pt(.0,h),pt(1.,h),.0076,'nxash',4)
    for i in range(19):
        f=(i+1)/20
        b.rod(pt(f,0),pt(f,1),.008,'nxash',4)
    # Western pavilion: hedges around an open central forecourt.
    for k,(x,y,l,w,m)in enumerate((
        (-56.11,5.832,6.481,9.034,'wxgrass'),(-49.567,5.832,6.18,9.034,'wxyellow'),
        (-49.563,-3.967,6.182,9.471,'wxgrass'),(-57.623,-10.327,12.827,2.476,'wxyellow'),
        (-48.526,-13.784,4.091,9.242,'wxlemon'),(-55.881,-15.183,9.784,6.714,'wxgrass'),
        (-49.44,-21.871,5.963,6.312,'wxgrass'),(-55.034,-21.648,4.385,5.464,'wxlemon'),
        (-49.266,-28.356,5.655,5.828,'wxgrass'))):
        beds(b,x,y,l,w,z,m,k+4500)
    for start,end,dh in [((-67.81,-21.211),(-49.514,-39.903),1.967),((-69.267,-22.667),(-49.552,-42.851),1.489)]:
        hedge([a(*start),a(*end)],1.827,dh,'holly',.013)
    hedge([a(-66.349,-21.15),a(-79.985,-7.788)],1.941,1.378,'holly',.01)
    hedge([a(-69.36,-21.21),a(-81.441,-8.175)],1.62,1.413,'box',.007)
    hedge([a(-45.024,-44.97),a(-48.371,-41.591)],1.84,1.65,'holly',.018)
    # Irregular trails of foliage down the retaining wall.
    rng=random.Random(5511)
    for k in range(386):
        x=rng.uniform(-79.,-47.6)
        y=-23.195-(x+63.39)*1.022
        u=rng.uniform(-.145,.271)
        start=a(x+u*.19,y+u*.21,rng.uniform(.146,.314))
        b.rod(a(x-.47,y-.59,.176),start,.027,'nxshade',4)
        for j in range(rng.randint(3,11)):
            f=j*.089
            leaf(b,(start[0]+f*.323,start[1]+f*.326,start[2]-1.08*f),rng.uniform(-1.,2.61),rng.uniform(.123,.342),.067,-.913,.739,rng.choice(('nxleaf','nxfern','nxgreen','nxpea2')))
    rseed.setstate(seed)
    if HI:
        w=Body('惟新馆 · 花园折返坡道及排水',GR,{'对照':'WX1、S11。路径及转角已有斜摄影与顶视约束，坡度和构造为示意。'})
        bridge(w);gutter(w);w.save()
        allotments()
def views(camera):
    from mathutils import Matrix,Vector
    doc=json.loads((ROOT/'source/nursery_pose.json').read_text(encoding='utf-8'))
    eye=tuple(doc['eye']);rotation=Matrix(doc['rotation'])
    target=Vector(eye)+rotation@Vector((0.,0.,-13.14))
    c=camera('396 惟新花园 · 对照 WX1',eye,tuple(target),0,doc['lens'])
    c.rotation_euler=rotation.to_euler()
    camera('397 惟新花园 · 十四块苗圃',a(-72.653,6.264,28.855),a(-68.531,-1.029,z),0,31.541)
    camera('398 惟新花园 · 折返坡道',a(-62.457,1.389,z+1.544),a(-66.796,-8.66,z+2.796),0,25.65)
    camera('399 惟新花园 · 木栅与小径',a(-62.573,8.751,z+1.082),a(-63.915,4.126,z+.325),0,31.62)
    camera('400 惟新花园 · 苗圃一角',a(-61.836,6.954,z+.642),a(-62.578,6.021,z+.254),0,45.86)

def new_trees():
    rng=random.Random(19507)
    for k,(x,y)in enumerate([(-83.735,-8.345),(-78.211,-13.907),(-75.168,-18.773),(-71.231,-22.014),
                            (-67.544,-25.89),(-63.414,-31.723),(-58.303,-34.197),(-54.713,-39.72),(-50.817,-43.583)]):
        h=rng.uniform(.535,.798)
        yield k%3,(a(x,y,.01),rng.random()*6.28,(h*1.063,h*1.145,h))
