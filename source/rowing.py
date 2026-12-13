"""折转河湾的艇库、训练河道、栈桥与蓝顶棚。 B4, M1, S1.
The membership plaque and terrace are interpreted from photographs, the bent
plan and waterfront are approximations. Equipment and interior are illustrative.
"""
from terrain import *
from facade import gable,stairs
from scatter import oval,cloud
palette("""
boatrain=393639 boatskin=4d4848 boatwall=64595a boatshadow=302f34 clubletters=e8e4df clubview=99b7bf
boatbright=f5ebde boatlamp=fffefa boatpaint=dedbd5 boatcab=6c7072 boatwood=ac7051 jettywood=986443
boatchalk=bcbab8 boatfloat=314566 barcf=2a292b oargrip=c7a55a scullred=b51d27 scullblue=1f51a2
sculldove=d7dace scullwhite=f5f6ef scullink=192338 scullgold=e9ac14 boataqua=368a99
tarpshadow=212854 tarpblue=303e80 tarplight=38477c tarpsilver=d1d2c7 bluepanel=273380
""")
GRP=SPORT+'/同舟河 · 赛艇会'
ax=Axis((-544.236,246.127),-pi/2)
W=7.566
H=3.296
z0=.232
WATER=-.72
def box_at(b,x,y,l,w,z,h,m):b.block(ax(x,y),l,w,z,h,m,ax.t)
def rail(b,p,q,z,h=1.043,glass=True):
    n=ceil(dist(p,q)/1.411)
    b.band(p,q,.049,z+h,.044,'silver')
    for j in range(n+1):
        v=lerp(p,q,j/n)
        b.cyl(v,.021,z,h+.015,'silver',8)
        b.cyl(v,.052,z,.104,'metal',8)
        if glass and j<n:
            x=lerp(p,q,(j+.017)/n);y=lerp(p,q,(j+.983)/n)
            b.face([(*x,z+.115),(*y,z+.115),(*y,z+h),(*x,z+h)],'clubview')
        for dz in [.313,.883]:b.cyl(v,.044,z+dz,.034,'chalk',8)
    if not glass:
        for j in range(1,4):b.band(p,q,.026,z+j*.247,.022,'steel')
def edge(b,p,q,lo,top,wall='boatskin',pitch=.103):
    b.band(p,q,.119,lo,top-lo,wall)
    if HI and dist(p,q)>.067:
        u=Axis(p,angle(p,q))
        for x in np.arange(.036,dist(p,q),pitch):
            b.block(u(x,0),.014,.151,lo,top-lo,'boatrain',u.t)
def building(b):
    # The main shell behind the open west bay.
    g=REG['X41']['g']
    b.solid(g.buffer(.138,join_style=2),-.438,.671,'concrete','boatchalk')
    b.solid(g,H-.238,.247,'boatrain','boatwood')
    b.solid(g&ax.r(0.,18.621,36.9,25.881),6.303,.187,'boatwall','boatskin')
    # Deck boards sit proud of their supporting slab.
    for j in range(36):
        box_at(b,0.,.072+j*.156,7.511,.143,H+.007,.031,'boatwood')
    # The storage volume has a long opening along the right, below the dark timber rainscreen.
    for p,q in list(edges(g)):
        if abs(p[0]+544.236)<.002 and abs(q[0]+544.236)<.002:continue
        seg=LineString([p,q])
        if abs(p[1]-242.344)<.02 and abs(q[1]-242.344)<.02:
            edge(b,p,q,z0,1.391,'boatpaint',.322)
            edge(b,p,q,1.935,H,'boatpaint',.322)
            b.face([(*p,1.39),(*q,1.39),(*q,1.946),(*p,1.946)],'darkglass')
            for j in range(13):box_at(b,W*.5,.358+j*1.088,.147,.052,1.372,.574,'boatrain')
        else:edge(b,p,q,.16,H)
        for ln in lines(seg-ax.r(0,2.32,11.,6.731)):
            edge(b,ln.coords[0],ln.coords[-1],H,6.817)
    box_at(b,0.,13.343,7.563,.198,z0,H-z0,'boatwall')
    box_at(b,0.,13.171,1.534,.221,z0,2.28,'boatshadow')
    # Upper opening appears oblique behind the glass guard in B4/05.
    edge(b,ax(-W/2,5.682),ax(-2.372,5.682),H,6.817)
    edge(b,ax(2.59,5.682),ax(W/2,5.682),H,6.817)
    edge(b,ax(-2.4,5.682),ax(2.61,5.682),5.834,6.817)
    box_at(b,.067,5.678,5.133,.039,H+.039,2.571,'glass2')
    for x in np.linspace(-2.401,2.596,6):box_at(b,x,5.598,.047,.128,H,2.671,'zinc')
    box_at(b,.129,5.208,5.308,1.206,5.841,.103,'metal')
    box_at(b,.121,5.193,5.269,1.165,5.823,.025,'boatchalk')
    # Broad lintel and slender returns. External ribs in real metres.
    edge(b,ax(-W/2,.034),ax(W/2,.034),2.374,H+.012,wall='boatwall',pitch=.0784)
    for d in [-1,1]:
        x=d*(W/2-.193)
        edge(b,ax(x-.178,.027),ax(x+.178,.027),.157,2.393,'boatwall',.0733)
        box_at(b,x,1.206,.321,2.371,z0,2.141,'boatpaint')
    text3('艇库 · 同济大学世联行赛艇会','同 济 大 学 世 联 行 赛 艇 会',ax(0.,-.092,2.879),ax.t,.459,'clubletters',GRP,.039)
    rail(b,ax(-3.561,.29),ax(3.577,.29),H+.045,.91)
    for d in [-1,1]:
        y=5.62 if d>0 else 3.93
        rail(b,ax(3.585*d,.29),ax(3.585*d,y),H+.039,.91)
    for x in [-1.966,.015,1.971]:
        box_at(b,x,1.351,1.223,.503,H+.283,.066,'boatchalk')
        for d in [-1,1]:box_at(b,x+d*.465,1.343,.053,.414,H+.044,.245,'metal')
    # Side access stair and landing cantilevered above the apron.
    from arts_centre import staircase
    staircase(b,ax(-4.429,-.46,z0+.008),ax(-4.429,4.151,H+.049),1.177,17,'boatwood',rails=(1,-1))
    box_at(b,-4.448,4.923,1.454,1.573,H-.179,.219,'stone')
    rail(b,ax(-5.039,4.142),ax(-5.039,5.592),H+.044,.96,False)
    for x in [-1.301,1.299]:
        for y in [1.68,5.642,9.604,12.374]:
            box_at(b,x,y,.133,1.388,2.962,.117,'boatshadow')
            box_at(b,x,y,.101,1.24,2.947,.025,'boatlamp')
    for y in [1.73,4.174,6.614,9.051,11.5]:
        box_at(b,0.,y,7.226,.088,2.974,.105,'boatrain')
    if bpy and HI:
        for y in [2.426,7.791,11.146]:
            d=bpy.data.lights.new('艇库 · 顶灯','AREA');d.energy=76;d.color=(.924,.946,1.)
            d.size=3.8;d.use_custom_distance=True;d.cutoff_distance=8.03
            o=bpy.data.objects.new(d.name,d);o.location=ax(0,y,2.929)
            collection(GRP).objects.link(o)
def shell(b,ln,wd,m,holes,depth=.244):
    """Racing shell along +X. Rounded sections, tapered stems and hollow gunwale."""
    n=88;k=14;v=[];f=[];rim=[]
    for j in range(n+1):
        x=ln*(j/n-.5)
        mag=max(.021,sin(pi*j/n))**.632
        w=wd*mag*.5
        z=.075+.047*(1.-mag)
        rim.append((x,w,z))
        v.extend((x,w*sin((i/k-.5)*pi),z-depth*mag*cos((i/k-.5)*pi))for i in range(k+1))
        if j<n:
            for i in range(k):
                p=j*(k+1)+i
                f.append((p,p+1,p+k+2,p+k+1))
    b.smooth.extend(range(len(b.f),len(b.f)+len(f)))
    b.batch(v,f,m)
    for (x,w,z),(v,u,h) in zip(rim,rim[1:]):
        if any(abs(.5*(x+v)-c)<.767 for c in holes):
            for d in [-1.,1.]:
                b.face([(x,d*w,z),(x,d*w*.76,z),(v,d*u*.76,h),(v,d*u,h)],m)
                b.face([(x,d*w*.76,z),(x,d*w*.76,-.049),(v,d*u*.76,-.049),(v,d*u*.76,h)],'scullink')
            b.face([(x,-w*.76,-.049),(v,-u*.76,-.049),(v,u*.76,-.049),(x,w*.76,-.049)],'barcf')
        else:
            b.face([(x,-w,z),(v,-u,h),(v,u,h),(x,w,z)],m)
        for d in [-1,1]:
            b.face([(x,w*d,z),(x,(w+.002)*d,z-.022),(v,(u+.002)*d,h-.022),(v,u*d,h)],'scullink')
    for d in [-1,1]:
        x=ln*.5*d
        b.rod((x,0,.11),(x-d*.069,0,.11),.024,'scullwhite',9)
        b.rod((d*(ln*.5-.383),0,.104),(d*(ln*.5-.807),0,.099),.013,'scullred',6)
    for x in holes:
        for d in [-1,1]:b.block((x,d*.088),.824,.024,.02,.042,'silver')
def storage():
    b=Body('艇库 · 船架与吊杆',GRP)
    points=collections.defaultdict(list)
    for d in [-1,1]:
        x=d*2.847
        for y in [1.418,5.822,10.921]:
            box_at(b,x,y,.079,.079,z0,2.457,'metal')
            for k in range(4):
                box_at(b,x-d*.083,y,.88,.074,.338+k*.545,.064,'zinc')
                box_at(b,x-d*.073,y,.876,.067,.405+k*.545,.017,'scullink')
        for k in range(4):
            m=['scullwhite','scullred','sculldove','scullgold'][(k+(1 if d>0 else 0))%4]
            points[m].append((ax(x-d*.346,6.153,.58+k*.545),ax.t+pi/2,(1.,1.,1.)))
    for k in range(12):
        x=-1.378+k*.088
        b.rod(ax(x,12.617,.264),ax(x,12.111,2.899),.021,'barcf',8,.015)
        box_at(b,x,12.486,.065,.133,.336,.402,'scullblue' if k%3 else 'scullred')
    b.save()
    for m,poses in points.items():
        ob=Body('双人艇 · '+m,GRP);shell(ob,10.13,.421,m,[-.757,.757],.232)
        me=ob.save((0,0,0),True)
        cloud('艇库 · '+m,GRP,poses,me,None,'艇库')


def floating_dock():
    b=Body('同舟河 · 艇库踏步与浮桥',GRP,{'隶属':'X41','参照':'S1 河弯轮廓，M1 赛艇训练河道、B4','说明':'浮桥宽度与斜坡、器材若干按用途推估。'})
    from arts_centre import inclined
    from planted import boat_plaza
    # Steps descending to a landing. The training pontoon to the left
    # follows the NW reach of the canal.
    apron=boat_plaza&dry
    b.solid(apron,.054,.124,'concrete','paving')
    b.solid(Polygon([(-545.17,244.011),(-544.18,242.317),(-529.,242.361),(-520.62,235.783),(-518.32,237.95),(-521.8,232.361),(-540.793,234.221)]).buffer(0)&dry,.128,.064,'stone','path')
    walkup=LineString([(-526.07,235.244),(-515.536,235.449),(-510.373,244.612),(-510.923,249.456)]).buffer(1.68)
    b.solid((walkup&dry)-drive,.019,.094,'stone','paving')
    b.solid(ax.r(-4.917,7.621,5.106,14.92)&dry,.143,.079,'brickcourt','jettywood')
    # Main jetty gives a straight run from the open door to the water.
    box_at(b,.31,-.873,8.673,1.828,-.736,.942,'concrete')
    box_at(b,1.794,-3.756,4.381,5.337,-.431,.611,'wood')
    for j in range(40):
        box_at(b,1.794,-6.329+j*.133,4.381,.128,.177,.051,'jettywood' if j%4 else 'boatwood')
    for x in [-.354,1.643,3.918]:
        for y in [-6.271,-4.031,-1.684]:
            b.cyl(ax(x,y),.097,-1.009,1.259,'barcf',10)
            b.cyl(ax(x,y),.109,.253,.034,'zinc',10)
    box_at(b,-1.119,-4.857,1.413,4.199,-.607,.143,'boatfloat')
    box_at(b,-1.119,-4.857,1.402,4.183,-.463,.073,'tarpsilver')
    for j in range(4):
        box_at(b,-1.119,-1.811-.331*j,1.4,.337,-.511,.716-.149*(j+1),'concrete')
    a=Axis((-559.945,266.214),radians(138.148))
    # Connected modular low-level pontoons, bumpers, mooring rings and guide poles.
    p,q=(-550.417,248.447),(-557.72,261.315)
    d=dist(p,q);u=Axis(p,angle(p,q))
    for j in range(21):
        x=(j+.5)*d/21
        b.block(u(x,0),d/21-.019,2.644,-.968,.541,'boatfloat',u.t)
        for k in range(4):
            b.cyl(u(x,(k-1.5)*.641),.058,-.433,.014,'tarpsilver',9)
    for j in range(23):
        b.block(a((j-11)*.629,-.097),.618,9.313,-1.086,.546,'boatfloat',a.t)
        for l in range(4):
            b.block(a((j-11)*.629+(l-1.5)*.1573,-.096),.152,9.327,-.536,.102,'boatrain' if j%5 else 'boatskin',a.t)
    for q in [-4.776,.043,4.514]:
        b.block(a(0,q),14.56,.187,-.608,.211,'boatchalk',a.t)
        for d in [-1,1]:
            b.cyl(a(d*6.855,q),.064,-1.108,1.168,'iron',11)
            b.cyl(a(d*6.855,q),.074,.063,.106,'white',12)
    for j in range(5):
        b.cyl(u(1.2+j*3.026,-1.304),.095,-1.142,.863,'metal',10)
    inclined(b,(-544.938,251.904,.201),(-550.284,249.133,-.377),1.748,.202,'boatchalk')
    for i in range(12):
        p=lerp((-544.938,251.904,.201),(-550.284,249.133,-.377),(i+.5)/12)
        b.block(p[:2],.041,1.755,p[2],.017,'metal',.478)
    # Lifering at the outside corner. Alternating paint panels kept separate.
    o=Axis((-544.457,249.704),-pi/2)
    b.cyl(o(0.,0.),.062,.214,1.157,'iron',10)
    for j in range(40):
        p=lambda k:o(.32*cos(k*pi/20),-.091,1.072+.32*sin(k*pi/20))
        b.rod(p(j),p(j+1),.069,'scullwhite' if j%10<2 else 'scullred',9)
    b.save()
    # Dockside single and paired shells, with independent rigger assemblies.
    for j,(base,x,y,h,m) in enumerate([(a,-.945,5.391,-.642,'scullwhite'),(ax,5.281,-8.461,-.647,'scullgold')]):
        b=Body('训练河道 · 靠岸单艇 '+str(j+1),GRP)
        shell(b,8.14,.379,m,[.07],.217)
        for d in [-1,1]:
            b.rod((-.36,.132*d,.066),(.056,.787*d,.208),.016,'silver',8)
            b.rod((.29,.125*d,.076),(.056,.787*d,.208),.022,'silver',8)
        b.block((.011,0),.247,.285,.053,.077,'barcf')
        ob=b.save((0,0,0))
        if ob:
            ob.location=base(x,y,h);ob.rotation_euler.z=base.t+(pi/2 if j else 0)
def blue_canopy(b):
    a=Axis(ECO(-96.274,-48.448),radians(-45.2));t=a.t
    l=36.68;w=20.656
    b.block(a(),l,w,-.066,.396,'concrete',t)
    b.block(a(),l-.434,w-.541,.284,4.37,'tarpsilver',t)
    for i in range(25):
        x=(i-12)*l/24.
        for s in (-1,1):
            y=s*w*.5
            b.block(a(x,y),.116,.122,.232,4.259,'zinc',t)
            if i<24:
                b.block(a(x+l/48,y*.972),l/24-.031,.062,.354,3.138,'tarpblue' if i%6 else 'tarplight',t)
                b.block(a(x+l/48,y*.994),l/24-.031,.041,3.573,.634,'blueglass',t)
    def p(x,s,f,h=0.):
        # The eave curves inward slightly at both gable ends in S1.
        return a(x*(1.-.066*sin(f*pi/2)),s*(w*.506*(1-f)),4.506+2.642*sin(pi*.5*f)+h)
    for j in range(16):
        x=(j-8)*l/16
        for s in [-1,1]:
            for k in range(12):
                row=lambda f:[p(x,s,f),p(x+l/16,s,f)]
                b.face(row(k/12)+row((k+1)/12)[::-1],'tarplight' if j%4==0 else 'tarpblue',True)
                if j%2==0:b.rod(p(x,s,k/12),p(x,s,(k+1)/12),.033,'bluepanel',6)
    for d in [-1.,1.]:
        for s in [-1.,1.]:
            for k in range(12):
                f=(k+.5)/12;y=s*w*.5*(1-f)
                v=lambda f:a(d*l*.499,s*w*.505*(1.-f),4.22)
                b.face([p(d*l*.5,s,k/12),p(d*l*.5,s,(k+1)/12),v((k+1)/12),v(k/12)],'tarpsilver')
        b.block(a(d*l*.5,0),.363,4.82,.333,3.684,'boatchalk',t)
        for j in range(24):b.block(a(d*(l*.5+.186),0),.077,4.837,.554+j*.139,.019,'zinc',t)
        b.block(a(d*(l*.5+.436),0),1.462,5.378,4.024,.146,'charcoal',t)
def shed(i):
    b=body(i)
    if i=='X03':
        blue_canopy(b);b.save();return
    b.group=GRP;building(b);b.save()
    floating_dock()
    if HI:storage()
def views(cam):
    cam('273 赛艇会 · 临水露台',ax(-1.172,-9.31,1.372),ax(.1,1.57,2.684),0,35.677)
    cam('274 赛艇会 · 训练河道',ax(-22.967,-23.129,6.061),ax(.998,.482,1.42),0,37.154)
    cam('275 赛艇会 · 艇架',ax(-.659,10.826,1.673),ax(.297,-.928,1.369),0,21.234)
    cam('276 河湾 · 浮桥与艇库',(-574.091,223.661,32.115),(-547.441,248.636,1.061),0,32.134)
    cam('277 惟新馆西 · 蓝顶棚馆',(-479.19,68.114,26.741),(-539.781,105.34,2.847),0,39.418)
