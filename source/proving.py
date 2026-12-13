"""Campus surface courses. I1/I2 planning drawings + S1: observed paved areas
take precedence over planned divisions. Street furniture is representative."""
from terrain import *
from scatter import oval
from gardens import hedge
palette("""
ivconcrete=b8b0a4 ivroad=525457 ivmix=979188 ivash=777676 ivred=b4332a ivpanel=86a397 ivwhite=d5d1c7
ivlime=718741 ivgrass=6b7848 ivwillow=616c34 ivflower=ebbd38 ivpetal=fff2c4 ivleaf=5a662e
ivfaded=b1aba1 ivclay=beaa8b ivframe=818a8b ivtext=3a4545 ivdeck=aeaaa6
""")
WEST=SPORT+'/智能网联测评基地'
def marks(b,pts,w=.133,z=.145,m='ivwhite',dash=0.,gap=0.,off=0.):
    L=LineString(pts)
    segments=list(zip(pts,pts[1:]))
    if dash:
        segments=[]
        for d in np.arange(0.,L.length,dash+gap):
            p=L.interpolate(d).coords[0];q=L.interpolate(min(L.length,d+dash)).coords[0]
            segments.append((p,q))
    for p,q in segments:b.band(p,q,w,z,.005,m,.036,off)
def crossing(b,a,x,y,l,t=0.,h=.147):
    ax=Axis(a(x,y),a.t+t)
    for i in range(round(l/.931)):
        b.block(ax(-l/2+.425+.931*i,0),.423,3.947,h,.012,'line',ax.t)
    b.block(ax(0,2.616),l,.228,h,.012,'line',ax.t)
def parking_lines(b,a,x,y,n,l=5.7,w=2.65,t=0.,h=.151):
    ax=Axis(a(x,y),a.t+t)
    for i in range(n+1):
        u=(i-n/2)*w
        b.block(ax(u,0),.106,l,h,.009,'ivwhite',ax.t)
        b.block(ax(u,-l/2),.659,.121,h,.009,'ivwhite',ax.t)
    b.block(ax(0,l/2),n*w,.102,h,.009,'ivwhite',ax.t)
def swatch(b,x,y,z,theta):
    a=Axis((x,y),theta)
    b.block(a(),2.523,3.518,z,.122,'ivmix',theta)
    for i in range(6):
        b.block(a(-1.076+i*.419,0),.186,3.202,z+.113,.057,'ivwhite' if i%2 else 'ivred',theta)
def western():
    a=west_axis;b=Body('城市区 · 环岛、交叉口与停车标线',WEST,{'依据':'I1 I2 S1，修正规划图与现状的差异'})
    g=(test2&dry)-footprints.buffer(.416)
    # Roundabout, offset city grid with lighter concrete shoulders
    b.solid(g,.039,.091,'ivmix','ivconcrete',False)
    mask=union([a.r(101.276,-6.137,117.272,10.018),a.r(-43.171,-58.903,97.784,8.726),
        a.r(-41.713,-5.146,79.865,9.234),a.r(31.131,-7.112,55.47,3.529),a.r(123.632,-59.85,56.19,9.407)])
    b.plane(mask&g,.137,'ivash')
    # Concrete panel joints stop at every lawn and lane change.
    joints=union([a.r(-60.+j*6.,4.,.048,185.) for j in range(36)]+[a.r(30.,-60.+k*6.,240.,.045) for k in range(26)])
    b.plane((joints&g)-mask-circ(a(),9.907),.135,'ivmix')
    for k,q in enumerate(westgrass):
        e=(q.buffer(1.787)-q)&dry-footprints
        b.solid(e,.046,.193,'ivmix','ivash')
        b.solid(q.buffer(.138)-q,.083,.238,'ivmix','ivwhite')
        b.plane(q,.033,'ivgrass')
        for p,v in edges(q.buffer(-1.281,quad_segs=1),16.5):
            if k==1 and dist(p,v)<25.:continue
            hedge([p,v],1.096,.836,'box',.041)
    b.solid(circ(a(),9.879,56),.129,.066,'ivmix','ivash')
    b.plane(ring(a(),10.398,.199,72),.195,'ivwhite')
    b.plane(ring(a(),9.838,.176,72),.195,'ivwhite')
    b.plane(ring(a(),17.658,.13,80),.145,'ivwhite')
    for j in range(4):
        ax=Axis(a(),a.t+pi*.5*j)
        crossing(b,ax,0.,19.382,17.646)
        marks(b,ax.pts((-2.61,17.541),(-.87,13.688),(-.938,16.458),(-2.61,17.541)),.116)
        marks(b,ax.pts((-7.561,11.603),(-10.122,14.616),(-10.674,18.727)),.152)
        for k in range(8):
            t=a.t+.5*pi*j+.203*k
            b.band(shift(a(),13.558,t),shift(a(),13.558,t+.106),.12,.157,.01,'ivwhite')
    for x,y,ang,ln in [(73.211,14.917,0.,22.447),(72.71,-13.277,pi,22.118),
                       (60.859,.144,pi/2,17.184),(86.585,-.164,-pi/2,17.756),
                       (-70.978,1.627,-pi/2,20.122),(134.38,-.44,pi/2,22.33),
                       (.65,77.256,0.,19.733),(69.432,79.764,0.,16.615),(69.56,-56.474,pi,17.68),
                       (.418,-52.763,pi,18.511)]:
        crossing(b,a,x,y,ln,ang)
    for j in [-1,1]:
        marks(b,a.pts((22.617,j*1.819),(58.541,j*1.819)),.115,dash=2.71,gap=3.132)
        marks(b,a.pts((88.925,j*3.716),(135.641,j*3.716)),.137,dash=3.66,gap=2.921)
        marks(b,a.pts((73.613+3.84*j,-48.39),(73.613+3.84*j,-15.933)),.136,dash=2.994,gap=2.537)
        marks(b,a.pts((73.613+3.84*j,17.339),(73.613+3.84*j,75.994)),.142,dash=3.21,gap=2.553)
    b.block(a(40.323,44.795),44.73,56.997,.131,.013,'ivmix',a.t)
    for j in range(3):parking_lines(b,a,26.228+j*16.06,43.179,12,t=pi*.5)
    parking_lines(b,a,41.521,64.715,13,t=.054)
    parking_lines(b,a,40.478,21.786,9,t=pi)
    for u in [16.599,62.948]:
        b.block(a(u,45.4),.35,50.66,.142,.158,'ivwhite',a.t)
        for i in range(4):
            hedge([a(u,21.427+i*12.33),a(u,28.427+i*12.33)],1.692,.872,'holly',.213)
    for x0,x1,y in [(-66.,-26.,-9.842),(95.,132.,-12.627),(20.,51.923,-11.83)]:
        hedge([a(x0,y),a(x1,y)],1.533,.676,'purple',.045)
    for x,y in [(11.913,14.274),(60.142,20.08),(85.488,14.04),(-70.66,10.876),(92.818,-12.89),(53.138,-13.396),(14.295,-15.079)]:
        b.cyl(a(x,y),.112,.196,5.78,'ivframe',10,.048)
        b.rod(a(x,y,5.975),a(x,y-1.617,6.33),.061,'ivframe')
        b.block(a(x,y-1.568),.441,.838,6.215,.165,'ivframe',a.t)
        b.block(a(x,y-1.568),.382,.737,6.211,.028,'ivwhite',a.t)
    b.save()
def eastern():
    b=Body('开放区 · 长直道及回转区',WEST,{'依据':'S1、I1，标线为影像对读后的示意'})
    surface=(test1&dry)-footprints
    b.solid(surface,.069,.062,'ivash','ivroad',False)
    b.plane(surface.buffer(-1.863)-surface.buffer(-2.077),.137,'ivfaded')
    # Divided straight and transition into two lobes.
    for j in range(1,6):
        x=-215.4;y=737.972-3.484*j
        marks(b,[(x,y),(69.117,y-8.17)],.146,.141,'ivwhite',0. if j in (1,5) else 4.21,2.883)
    for j in range(7):
        x=-249.728;y=709.971+3.74*j
        xx=-24.171;yy=y-38.222
        marks(b,[(x,y),(xx,yy)],.128,.144,'ivfaded' if j not in [2,5] else 'ivwhite',4.323 if j%3 else 0.,3.04)
    b.solid(stadium((-84.741,722.097),-.0516,1.989,94.96),.117,.194,'ivmix','ivwhite')
    for j in range(4):
        s=7.464+3.612*j
        b.plane(ring((-124.747,724.864),s,.126,64).intersection(box(-151,703,-124.747,741))&surface,.153,'ivwhite')
    for center,r,c0,c1 in [((43.944,702.476),25.912,-1.851,1.485),((25.412,639.741),35.126,-2.555,1.989),((-333.27,692.311),15.271,1.923,5.49)]:
        for j in range(3):
            p=arc(center,r+3.321*j,c0,c1,70)
            g=ribbon(p,.148)
            b.plane(g&surface,.155,'ivfaded' if j else 'ivwhite')
    f=Axis((3.973,685.891),-.18648)
    for i in range(4):
        c=Axis(f(),f.t+pi*.5*i)
        crossing(b,c,0,19.868,18.024,h=.161)
        for k in range(5):
            d=9.353+3.617*k
            b.plane((c.r(0.,d,18.709,.151)&surface),.146,'ivwhite')
        for j in range(-2,3):
            points=c.pts((j*3.3,23.131),(j*3.3,38.157))
            b.plane(ribbon(points,.118)&surface,.148,'ivfaded')
        box1=Axis(c(0.,29.327),c.t)
        b.plane((box1.r(2.517,3.078,2.616,4.63)-box1.r(2.517,3.078,2.391,4.389))&surface,.153,'ivwhite')
    for j in range(6):
        a=Axis((-300+j*34.,705.9-j*5.6),-.174)
        for k in range(3):
            b.plane((a.r(k*2.7,0.,2.627,5.34)-a.r(k*2.7,0,2.408,5.138))&surface,.146,'ivfaded')
    b.save()

def south():
    a=south_axis;b=Body('南区 · 越野回环及铺面',WEST,{'依据':'I1、I2、S1。按 S1 交叉线形重画，隐蔽坡高推绘。'})
    lines0=[[(21.,-57.),(23.,-48.),(30.,-42.),(42.,-41.)],
        [(-49.,27.),(-36.,29.),(-28.,27.),(6.,25.),(18.,17.)],
        [(-58.,-49.),(-44.,-46.),(-30.,-51.),(-9.,-49.),(11.,-42.),(23.,-41.)],
        [(16.,-38.),(18.,-24.),(17.,16.),(20.,34.),(28.,48.)],
        [(21.,-42.),(42.,-40.),(53.,-36.),(59.,-28.),(63.,-11.),(63.5,13.)],
        [(23.,-3.),(34.,-7.),(48.,-10.),(56.,-15.),(58.,-24.)]]
    r=union([ribbon(a.pts(*p),6.14 if j<3 else 5.207) for j,p in enumerate(lines0)])
    for c,d,radius,w,t in [((-29.788,-11.11),50.512,16.409,5.746,81.757),((45.421,25.118),24.881,18.042,5.145,89.599)]:
        g=stadium(a(*c),a.t+radians(t),radius,d)
        if c[0]>0:
            b.plane((g.buffer(-.56)&dry)-drive,.082,'ivclay')
        r=r|(g.buffer(w/2)-g.buffer(-w/2))
    r=r|ring(a(-20.347,40.203),15.225,5.428,48)
    r=rounded(r,4.864)
    bands=r&dry-(drive|footprints)
    b.solid(bands,.023,.115,'ivmix','ivclay')
    b.plane(bands.buffer(-1.053),.141,'ivconcrete')
    b.plane((test3&dry)-(drive|footprints|bands),.039,'ivgrass')
    for x,y,l,w in [(-44.266,-22.119,5.147,14.272),(-14.957,-10.513,4.182,9.91),(27.651,23.574,5.416,23.531),(63.417,19.793,5.274,18.862)]:
        b.plane(a.r(x,y,l,w)&bands,.145,'ivwhite')
    rng=random.Random(5048)
    for j in range(112):
        u=rng.uniform(-2.,53.1);v=rng.uniform(-36.18,16.45)
        p=a(u,v)
        if dist(p,a(36.,-22.))>17.34 and u>13:continue
        if bands.distance(Point(*p))<1.263:continue
        b.cyl(p,.141,.042,.201,'ivleaf',6,.294)
        for k in range(5):
            q=a(u+rng.uniform(-.328,.328),v+rng.uniform(-.368,.368))
            oval(b,(*q,rng.uniform(.221,.483)),(.167,.155,.094),'ivflower' if j%3 else 'ivpetal',5,3,a.t)
    b.save()
def southeast():
    # The constellation is visible on S1. Function and current state are uncertain.
    # Leave a gap and the isolated ring rather than duplicating the experimental roads.
    b=Body('东南场地 · 弧形构筑物',SPORT,{'依据':'S1 西侧缺口、约 24 组白色折线、独立圆盘与东北臂。高度及用途未核实。'})
    a=se_axis;t=a.t
    base=fillet(a.r(16.761,.463,60.717,80.954),2.712)
    b.solid((se_pad&dry)-drive-footprints,.017,.051,'ivmix','ivconcrete',False)
    b.solid(base,.069,.045,'ivash','ivmix')
    for j in range(4):
        b.block(a(1.383+j*9.407,.72),9.298,75.471,.116,.011,'ivfaded' if j in (1,2) else 'ivmix',t)
    b.plane(base.buffer(-.426)-base.buffer(-.628),.138,'ivconcrete')
    b.plane((a.r(16.537,.628,6.079,68.346).buffer(5.02,quad_segs=7)&base),.131,'ivfaded')
    for u in [13.731,19.987]:
        b.block(a(u,.417),.109,74.374,.136,.007,'ivmix',t)
    for j in range(2):
        v=31.876*(2*j-1)
        b.plane((circ(a(16.204,v),5.638)-circ(a(16.204,v),5.431))&base,.146,'ivconcrete')
    # The two houses are recorded separately as X14 / X15.
    n=24;h=7.463
    def p(j,r=59.453,z=h):
        th=2*pi*j/n-.094
        return a(.947+r*cos(th),.725+r*sin(th),z)
    for i in range(n):
        if i==13:continue
        q=p(i+.5,61.063);r=p(i+.5,58.431);lo=p(i+.5,59.628,h-1.367)
        for k in [0,1]:
            st=p(i+k)
            bottom=p(i+k,59.456,h-.977)
            for s0,s1,w in [(st,q,.084),(st,r,.084),(st,lo,.054),(bottom,lo,.086),(bottom,q,.053),(bottom,r,.053)]:
                b.rod(s0,s1,w,'chalk',6)
        b.rod(q,r,.123,'chalk',8)
        b.rod(q,lo,.073,'chalk',6);b.rod(r,lo,.073,'chalk',6)
        b.rod(p(i),p(i,59.456,h-.977),.123,'chalk')
        if i%3==0 or i==14:
            k=p(i,59.456,0)
            b.cyl(k[:2],.553,.04,.292,'stone')
            b.cyl(k[:2],.168,.298,h-1.239,'chalk')
            for q0 in (-.12,.12):b.rod(p(i,59.456,h-2.952),p(i+q0,59.456,h-.978),.091,'chalk')
    x=-37.771;y=12.323
    b.cyl(a(x,y),1.543,.013,.441,'stone',16)
    b.cyl(a(x,y),.379,.448,9.722,'chalk',16)
    b.solid(ring(a(x,y),3.768,.468,44),9.648,.445,'chalk')
    b.cyl(a(x,y),.78,9.716,.465,'chalk',12)
    for j in range(5):b.band(a(x,y),shift(a(x,y),3.566,t+j*2*pi/5),.214,9.732,.34,'chalk')
    b.rod(a(x+3.406,y,9.882),a(-22.85,10.899,9.88),.419,'chalk',8)
    b.save()
def all_tracks():
    western();eastern();south();southeast()
def track_views(cam):
    a=west_axis
    cam('218 测评基地 · 模拟城市',a(-124.,-67.,171.),a(28.,13.,.415),0,31.617)
    cam('219 测评基地 · 环岛',a(-27.,-49.,43.),a(4.,11.,.621),0,33.117)
    cam('220 测评基地 · 开放区',(164.665,545.7,152.6),(-111.27,695.1,3.217),0,39.347)
    cam('221 测评基地 · 南区',south_axis(77.,-122.,121.),south_axis(5.,6.,4.),0,34.858)
    cam('222 东南场地 · 弧形构筑物',se_axis(130.,-101.,112.76),se_axis(5.72,2.672,.6),0,38.185)
