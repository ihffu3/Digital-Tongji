"""Photo comparison B4/06 and S1. The low stone embankment and the decorative rail
at the rowing reach are outside the OSM campus boundary, in the context layer."""
from terrain import *
from sculling import boat
from scatter import cloud
from shrubs import plant,edging,globe
from arbor import prototype
palette("""
towpath=ab9e89 railgrey=848e96 quaylimestone=b2ada1 quaystone=827d6e quayledge=767468 quayshade=565751
quay0=514f42 quay1=615e4f quay2=737665 quay3=63624f quay4=545649 quay5=645f52 quay6=777467
""")
a=boat
def sill(x):
    # Sample the far water edge in OSM. Keep additions off the near bank.
    line=LineString([a(x,-50),a(x,47)])
    return line.project(Point(list(lines(poly(135382301)&line))[0].coords[0]))-50
def rail_panel(b,u,length):
    L=length;z=.386
    for y,w,floor,height,m in [(-1.853,3.57,-.117,.47,'towpath'),(-.184,.39,-.798,1.11,'quaystone'),
        (-.11,.51,.157,.177,'quayledge'),(-.145,.658,.317,.085,'quaylimestone'),(-.217,.32,.396,.155,'quaylimestone')]:
        b.block(u(L*.5,y),L+.018,w,floor,height,m,u.t)
    b.rod(u(.0,.126,.079),u(L,.126,.079),.021,'quayshade',9)
    for dz,width,thick,col in [(.014,.459,.209,'quaystone'),(.213,.385,.716,'quaylimestone'),
                              (.924,.423,.133,'quaystone'),(1.051,.541,.103,'quaylimestone')]:
        b.block(u(0,-.136),width,width+.027,z+dz,thick,col,u.t)
    for high,thick in [(.257,.032),(.929,.035),(1.023,.052)]:
        b.block(u(L*.5,-.143),L-.214,.067,z+high,thick,'railgrey',u.t)
    # Repeating loop motif and narrow balusters
    dx=(L-.424)/4.
    for i in range(5):
        x=.212+i*dx
        for off in [-.042,.042]:b.block(u(x+off,-.147),.033,.053,.552,.871,'railgrey',u.t)
        if i==4:continue
        def F(q,h):return u(x+q*dx,-.14,z+h)
        for p,q in [(.229,.333),(.5,.5),(.771,.667)]:
            g=[]
            for k in range(15):
                angle0=2*pi*k/14
                g.append(F(p+.112*sin(angle0)*(.791+.244*cos(angle0)),.591+.241*cos(angle0)))
            for v,w in zip(g,g[1:]):b.rod(v,w,.014,'railgrey',5)
            b.rod(F(p,.35),F(q,.266),.013,'railgrey',5)
            b.rod(F(p,.831),F(q,.939),.013,'railgrey',5)
def canal(group,ext):
    b=Body('同舟河 · 对岸石壁与花栏',group,{'范围':'校外参照','依据':'B4/06 和 S1，装饰与护岸高度推绘。'})
    water=poly(135382301)
    revet=(water.buffer(.791,quad_segs=2)-water)&ext&box(-1410.,-846.,1221.,1224.)
    b.solid(revet,-.913,.858,'shoregrey','shorecap',False)
    rng=random.Random(36);count=35;start=-77.781;end=37.467
    points=[(x,sill(x)) for x in np.linspace(start,end,count+1)]
    weeds=[];hedges=[];trees=collections.defaultdict(list)
    for j,((x,y),(u,v)) in enumerate(zip(points,points[1:])):
        p=a(x,y);q=a(u,v)
        r=Axis(p,angle(p,q));d=dist(p,q)
        rail_panel(b,r,d)
        for k in range(5):
            z=-.756+.18*k
            for h in range(8):
                x=(h+.5)*d/8
                b.block(r(x,.039),d/8-.011,rng.uniform(.101,.146),z,.171,'quay'+str(rng.randrange(7)),r.t)
        if j%2==0:
            b.rod(r(0,.178,-.015),r(0,.178,.168),.012,'railgrey',8)
            b.rod(r(0,.1,.0),r(0,.178,.0),.012,'railgrey',8)
            b.rod(r(0,.1,.168),r(0,.178,.168),.012,'railgrey',8)
        for k in range(13):
            x=rng.uniform(.0,d)
            if rng.random()>.63+.36*sin(1.5*j+.14*x):continue
            y=rng.uniform(.112,.361);h=rng.uniform(.21,1.24)
            weeds.append((r(x,y,-.746),rng.random()*6.28,(h,h,h*1.26)))
        for k in range(3):
            x=rng.uniform(.0,d)
            s=rng.uniform(.681,1.732)
            hedges.append((r(x,-4.47,-.032),rng.uniform(-2.,2.),(s,s*.9,s*1.124)))
        for k in range(2):
            x=rng.uniform(.0,d);y=-6.1-k*6.22+rng.uniform(-1.211,.86)
            s=rng.uniform(.64,1.148)
            typ=rng.choice(['camphor','camphor','plane','willow'])
            trees[typ].append((r(x,y,-.081),rng.uniform(.0,6.283),(s,s,s*.915)))
    # A low drop from the towpath to the existing garden.
    for (x,y),(u,v) in zip(points,points[1:]):
        b.band(a(x,y-3.552),a(u,v-3.552),.329,-.051,.499,'quayledge',.062)
    b.save()
    plant('对岸 · 缝间小草',group,weeds,edging)
    plant('对岸 · 林缘',group,hedges,globe,False)
    for k,ps in trees.items():
        cloud('对岸 · '+k,group,ps,prototype(k,1,False),prototype(k,1,True),'背景树冠')
    return a.r(-19.,-25.317,123.44,18.329)
