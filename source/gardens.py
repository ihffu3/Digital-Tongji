"""Small plazas, topiary, inscribed landmarks and waterside outdoor art."""
from terrain import *
from scatter import *
from arbor import leaf,pipe
from memorial import flower_patch
palette("""
bloom_azalea=c74a57 petalbell=d57678 crown_box0=394b1d crown_box1=5b771f crown_box2=84a236 crown_box3=a2b741
crown_purple0=371f24 crown_purple1=633f34 crown_purple2=8a4d39 crown_purple3=9e5335
crown_wine0=271823 crown_wine1=451c33 crown_wine2=632139 crown_wine3=922640
crown_lime0=385519 crown_lime1=589412 crown_lime2=77b422 crown_lime3=a2cb36
crown_holly0=23351a crown_holly1=375427 crown_holly2=45702e crown_holly3=709237
weathered=695d53 bronze2=654631 garnet=a52224 vermilion=cb3226 orangeflower=e13b23 bloom_orange=e7773d
fossil=5a5144 railgrey=5d6869 cage=8c9195 gunmetal=565d60 ochregravel=b99a70
""")
rseed=random.Random(9827)
HEDGES=collections.defaultdict(list)
def boxwood(name,high):
    cs=['crown_'+name+str(j) for j in range(4)]
    b=Body('绿篱 · '+name+(' 实体' if high else ' 简模'),ASSET)
    b.block((0,0),.974,.858,0,.878,cs[0]) if high else b.block((0,0),1.024,.948,0,.918,cs[1])
    if high:
        rng=random.Random(32+len(name))
        for i in range(38):
            x=rng.uniform(-.481,.481)
            y=rng.uniform(-.362,.362)
            oval(b,(x,y,rng.uniform(.855,.924)),(.129,.14,.105),[cs[1],cs[2]],6,4,rng.random()*pi,.21,rng)
        for i in range(1880):
            t=rng.random()*2*pi
            x=rng.uniform(-.538,.538);y=rng.uniform(-.504,.504)
            if i<660:
                z=.938+.037*sin(14*x-2*y)+rng.uniform(-.04,.085)
                cl=cs[rng.choice([1,2,2,2,3])]
            elif i<1420:
                z=rng.uniform(.08,.99)
                y=(.454+rng.uniform(-.017,.064))*(1 if i%2 else -1)
                cl=cs[rng.choice([0,1,1,2])]
            else:
                z=rng.uniform(.063,.96)
                x=(.502+rng.uniform(-.008,.057))*(1 if i%2 else -1)
                cl=cs[rng.choice([0,1,1,2])]
            leaf(b,(x,y,z),t,rng.uniform(.048,.119),rng.uniform(.018,.047),rng.uniform(-.72,.77),rng.uniform(-1.56,1.44),cl)
    return b.save((0,0,0),True)
def hedge(pts,width=1.5,h=.87,kind='box',z=.011,clear=False):
    line=LineString(pts);n=max(1,ceil(line.length/1.21))
    for j in range(n):
        p=line.interpolate(j/n,normalized=True).coords[0]
        q=line.interpolate((j+1)/n,normalized=True).coords[0]
        c=lerp(p,q,.5)
        if clear and (drive.distance(Point(c))<width*.62 or water.distance(Point(c))<width*.63 or footprints.distance(Point(c))<width*.66):continue
        HEDGES[kind].append(((*c,z),angle(p,q),(dist(p,q)*1.065,width,h*rseed.uniform(.951,1.059))))
def finish_hedges():
    for name,pts in HEDGES.items():
        cloud('整形灌丛 · '+dict(box='黄杨',holly='冬青',purple='红叶',wine='红花檵木',lime='环岛绿篱')[name],GREEN+'/绿篱',pts,boxwood(name,False),boxwood(name,True) if HI else None,'花坛与铺地')
def boulder(b,a,w,d,h,z,m='rockskin',n=32,profile=None,seed=0,rough=.11):
    # A series of profiles and continuous normals describe weathered freestanding stones.
    rng=random.Random(seed+213)
    if not profile:profile=[(0,.92),(h*.2,1),(h*.72,.89),(h*.92,.65),(h,.21)]
    v=[];faces=[]
    for j,(hh,r) in enumerate(profile):
        xoff=-w*(sin(3.1*hh/h)*.077+.1*hh/h)
        for i in range(n):
            t=i*2*pi/n
            rf=(1+rough*(.52*sin(4*t+hh)+.67*cos(7*t-hh*.78)+rng.uniform(-.77,.77)))*r
            x=w*.5*rf*cos(t)+xoff;y=d*.5*rf*sin(t)
            ht0=hh+rough*rng.uniform(-.26,.26)*h
            v.append(a(x,y,z+ht0))
            if j:
                u=i+(j-1)*n;f=(i+1)%n+(j-1)*n
                faces.extend([(u,f,f+n),(u,f+n,u+n)])
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    faces.append(tuple(range(len(v)-n,len(v))))
    b.batch(v,faces,m)
def jiayuan():
    b=Body('嘉园广场 · 曲水与三重门',STREET)
    c=(-91.13,-147.57);a=Axis(c,radians(-34))
    b.plane(pond,-.176,'pool')
    b.solid(pond.buffer(.15)-pond,-.24,.337,'plinth','stone')
    b.cyl(c,5.6,-.41,.32,'pool',64)
    b.solid(ring(c,2.97,.29),-.098,.039,'moonstone')
    b.solid(ring(c,6.04,.31)-strip((-95,-151),(-99,-155),1.44),-.36,.643,'wall','silver')
    for j in range(3):
        x,y=0,1.31*(j-1)
        w=10.6-.53*j;h=5.26-.27*j
        for s in (-1,1):
            b.block(a(x+s*w*.5,y),.465,.51,-.38,h+.69,'chalk',a.t)
            b.block(a(x+s*w*.5,y),.724,.72,.112,.254,'stone',a.t)
        b.block(a(x,y),w+.471,.51,h-.118,.441,'chalk',a.t)
        b.block(a(x,y),w-.473,.35,h-.185,.068,'zinc',a.t)
    for j in range(29):
        t=a.t+j*pi/28
        p=shift(c,5.82,t)
        b.block(p,.92,.523,.238,.164,'stone',t)
    for s in (-1,1):
        b.block(a(6.46*s,-1.62),1.38,3.32,.032,.82,'concrete',a.t)
        b.block(a(6.46*s,-1.62),1.4,3.37,.852,.15,'limestone',a.t)
    r0=(-113.65,-181.76)
    b.solid((ring(r0,6.13,.24)-pond.buffer(.61)),.008,.19,'stone','limestone')
    for sign in (-1,1):
        b.plane((circ((r0[0]+3.34*sign,r0[1]),2.42)-pond).intersection(circ(r0,5.84)),.041,'lawn')
    hedge(arc(c,8.09,a.t+.056,a.t+pi-.075),1.94,1.04,'holly',.027)
    hedge([(-154.,-203.),(-151,-202),(-144,-204),(-136,-210)],1.79,.936,'box',.036)
    hedge([(-133.9,-211.2),(-124,-217),(-116,-221),(-101,-224)],1.85,1.06,'box',.044)
    hedge([(-154.,-204.),(-151,-203),(-144,-205),(-136,-211)],1.43,.669,'holly',.04)
    hedge([(-133.,-212.7),(-121,-220),(-102,-225.7)],1.53,.77,'holly',.049)
    hedge([(-109,-135),(-128,-143),(-138,-156),(-148,-175),(-147,-194)],1.7,.69,'box',.024,True)
    hedge([(-77,-153),(-71,-164),(-72,-187),(-86,-209)],1.4,1.26,'holly')
    b.save()
    c=(-73.45,-117.1);a=Axis(c,radians(-33))
    b=Body('嘉园广场 · 旗台与立石',STREET)
    b.block(c,14.8,8.12,.037,.255,'plinth',a.t)
    b.block(c,13.83,7.82,.292,.135,'stone',a.t)
    b.block(c,13.43,7.02,.427,1.33,'limestone',a.t)
    b.block(c,13.57,7.23,1.757,.181,'sand',a.t)
    for j in [-1,0,1]:
        p=a(2.67*j,0)
        if HI:
            from standards import banner
            banner((*p,24.442-1.62*abs(j)),j)
        b.cyl(p,.241,1.94,.29,'metal',12)
        b.cyl(p,.108,2.23,22.42-1.62*abs(j),'silver',10,.048)
        oval(b,(*p,24.65-1.62*abs(j)),.132,'honey')
        b.cyl(a(2.67*j+.08,0),.009,2.3,22.215-1.62*abs(j),'wall',4)
    b.block(a(0,-3.537),6.8,.054,.614,.89,'ash',a.t)
    text3('诗题 · 仰望星空','仰 望 星 空',a(0,-3.575,1.136),a.t,.624,'bronze',STREET,.008)
    solidarity(b,a.t)
    for i in range(10):
        b.block(a(0,3.62+.295*i),13.63,.307,.044,1.713-(i*.172),'stone',a.t)
    for v in [-1,1]:
        b.rod(a(6.931*v,3.162,1.886),a(6.931*v,6.77,.081),.137,'tjlight3',8)
    b.save()
def pergola(c,t):
    a=Axis(c,t);b=Body('嘉园广场 · 砖柱花架',STREET)
    base=a.r(0,0,23.25,4.7)|a.r(9.35,5.32,4.64,14.97)
    b.solid(base.buffer(1.21,join_style=2),.025,.177,'plinth','paving2')
    b.solid(base,.202,.14,'stone','apron')
    for u in [a,Axis(a(9.32,6.1),t+pi/2)]:
        count=6 if u==a else 4
        l=count*3.11
        for s in (-1,1):
            for j in range(count+1):
                if u!=a and j==0:continue
                p=u(j*3.11-l/2,s*1.67)
                b.block(p,.626,.616,.34,.21,'plinth',u.t)
                b.block(p,.49,.49,.55,3.11,'stone',u.t)
                b.block(p,.58,.58,3.65,.12,'cement',u.t)
                if HI:
                    for h in range(14):b.block(p,.51,.51,.65+h*.207,.016,'basalt',u.t)
            b.block(u(0,s*1.67),l+1.16,.32,3.74,.235,'wood',u.t)
        for j in range(count*6+1):
            p=u((j/(count*6)-.5)*(l+.72),0)
            b.block(p,.116,4.46,3.93,.198,'shadowwood',u.t)
        for j in range(-5,6):b.block(u(0,j*.405),l+.88,.11,4.088,.091,'wood',u.t)
        for j in range(count):
            p=u((j-(count-1)/2)*3.11,1.66)
            b.block(p,2.58,.48,.66,.145,'limestone',u.t)
            for s in (-1,1):b.block(shift(p,s*.93,u.t),.235,.382,.34,.32,'stone',u.t)
    if HI:
        rng=random.Random(20)
        for j in range(64):
            p=a(rng.uniform(1.,10.3),rng.uniform(-2.,1.21),rng.uniform(3.97,4.26))
            oval(b,p,(.58,.35,.32),'crown_holly1',6,4,t,.25,rng)
            for k in range(4):
                q=(p[0]+rng.uniform(-.51,.51),p[1]+rng.uniform(-.43,.43),p[2]+rng.uniform(-.24,.35))
                flower_patch(b,q,rng,1.24,'bloom_orange' if rng.random()<.34 else None,5)
    b.save()
def library_plaza():
    b=Body('智源石 · 环形广场',STREET)
    c=libsq
    b.cyl(c,26.05,.063,.052,'paving',96)
    for j,r in enumerate([6.,8.3,10.,12.84,14.95,18.8,23.43,25.8]):
        b.plane(ring(c,r,.47 if j in (2,4,6) else .123,128),.116,'paving2' if j not in (2,5,7) else 'plinth')
    for j in range(48):
        t=pi*j/24
        b.band(shift(c,10.28,t),shift(c,25.65,t),.14 if j%3==0 else .062,.115,.004,'stone')
    b.cyl(c,10.8,.116,.19,'plinth',96)
    b.cyl(c,10.36,.306,.298,'bank',96)
    b.cyl(c,10.11,.604,.135,'stone',96)
    b.cyl(c,9.65,.739,.067,'mulch',96)
    for j,(r,k,h) in enumerate([(8.77,'purple',1.01),(7.13,'holly',.783),(5.66,'box',.643)]):
        hedge(arc(c,r,n=76),1.79,h,k,.762)
    b.cyl(c,4.56,.766,.071,'darklawn',56)
    a=Axis(c,radians(-31.4))
    boulder(b,a,4.3,2.37,6.71,.77,'scholar_stone',48,[(0,1.),(1.1,.98),(2.5,1.),(4,.89),(4.59,.66),(5.82,.475),(6.4,.37),(6.66,.157)],8,.069)
    for j in range(12):
        t=j*pi/6
        b.cyl(shift(c,11.57,t),.145,.116,.167,'metal',8)
        b.cyl(shift(c,11.57,t),.124,.283,.038,'lamp',8)
    for j in [0,1,3,4,6,7,9,10]:
        t=radians(13+j*30)
        loc=shift(c,24.37,t)
        b.block(loc,4.8,1.86,.089,.372,'plinth',t+pi/2)
        b.block(loc,4.98,1.91,.46,.067,'limestone',t+pi/2)
        b.block(loc,4.43,1.52,.527,.06,'mulch',t+pi/2)
        hedge([shift(loc,-2.09,t+pi/2),shift(loc,2.09,t+pi/2)],1.51,.534,'holly',.56)
        if HI:
            for i in range(33):
                q=Axis(loc,t+pi/2)(rseed.uniform(-2.21,2.21),rseed.uniform(-.72,.72),1.038)
                flower_patch(b,q,rseed,1.32,'bloom_yellow' if i%3 else 'bloom_coral')
    b.save()
def panlong():
    import panlong as pl
    seed=rseed.getstate()
    pl.build()
    # Keep unrelated beds identical when the rock is edited.
    rseed.setstate(seed)
    for j in range(15):rseed.random()
    b=Body('济海石与题字',STREET)
    p=(23.1,-62.6)
    boulder(b,Axis(p,radians(-12)),3.19,1.55,1.91,.061,'rocklight',28,seed=7)
    text3('济海石 · 铭','济 海',(22.96,-63.38,1.15),radians(-12),.72,'oxblood',STREET,.029)
    b.save()
def star_garden():
    """JT3. The central tree, two clipped ribbons and radial, inlaid paving."""
    b=Body('仰望星空环岛 · 星形花坛',STREET)
    c=circle
    a=Axis(c,STAR.t)
    for r,z,h,m in [(19.78,.034,.162,'basalt'),(19.64,.196,.111,'chalk'),
                    (17.39,.307,.049,'greywalk'),(16.914,.356,.265,'graphite'),
                    (16.946,.621,.097,'porcelain'),(16.331,.718,.037,'lawn')]:
        b.cyl(c,r,z,h,m,192)
    if HI:
        for r in (17.46,18.06,18.973,19.57):
            b.plane(ring(c,r,.024,192),.311,'ash')
        for j in range(480):
            t=STAR.t+j*pi/240
            b.band(shift(c,17.397,t),shift(c,19.616,t),.011,.306,.004,'ash')
        for j in range(80):
            t=STAR.t+j*pi/40
            p=shift(c,18.51,t)
            star=Polygon([shift(p,.338 if i%2==0 else .147,t+i*pi/5) for i in range(10)])
            b.plane(star,.313,'basalt' if j%5==0 else 'plinth')
            b.band(shift(c,16.331,t),shift(c,16.944,t),.016,.717,.004,'stone')
    # A continuous contour avoids the facets of a polygonal pentagon, while
    # retaining a flat segment of hedge between successive lobes.
    outer=[shift(c,13.653+1.771*cos(5*t)+.134*cos(10*t),STAR.t-pi/2+t)
           for t in np.linspace(0,2*pi,201)]
    shape=Polygon(outer)
    b.solid(shape,.754,.067,'soil','ochregravel')
    b.solid(shape.buffer(1.126)-shape.buffer(-1.121),.754,.217,'mulch')
    hedge(outer,2.415,1.22,'wine',.811)
    for path in loop(shape.buffer(-2.872)):
        hedge(path,2.705,1.025,'lime',.808)
    b.cyl(c,5.36,.821,.139,'mulch',96)
    for r,h,w in [(4.42,1.214,1.943),(2.566,1.329,2.),(1.164,1.442,1.256)]:
        hedge(arc(c,r,n=68),w,h,'wine',.926)
    # Twin arms above the dark hedge, two roundabout signs with raised
    # rings. Their precise spacing, markings and heights are inferred.
    for side in (-1,1):
        p=a(side*13.446,1.923)
        b.cyl(p,.111,.76,.637,'silver')
        b.cyl(p,.065,1.394,3.864,'chalk',12,.048)
        b.block(p,1.18,.126,5.221,.102,'silver',a.t)
        for sign in (-1,1):
            q=shift(p,sign*.493,a.t)
            b.block(q,.261,.343,5.279,.098,'chalk',a.t)
            b.block(q,.217,.301,5.247,.032,'lamp',a.t)
        u=Axis(a(0,side*16.128),a.t+(pi if side>0 else 0))
        b.cyl(u(),.036,.75,1.878,'silver',8)
        for r,y,m in [(.373,-.041,'silver'),(.356,-.057,'chalk'),(.338,-.066,'sign')]:
            b.rod(u(0,y,2.189),u(0,y-.01,2.189),r,m,36)
        for j in range(3):
            t=j*2*pi/3
            def mark(theta,r=.213):
                return u(cos(theta)*r,-.08,2.189+sin(theta)*r)
            for i in range(6):
                b.rod(mark(t+.22*i),mark(t+.22*(i+1)),.023,'white',5)
            b.face([mark(t+.981,.292),mark(t+1.675,.185),mark(t+1.036,.118)],'chalk')
    b.save()


def gardens():
    jiayuan()
    pergola((-178.7,-157.7),radians(-39))
    pergola((-70.,-240.),radians(-40))
    library_plaza()
    panlong()
    star_garden()
    finish_hedges()



def solidarity(b,t):
    """Rounded stone on the flagpole lawn with inset enamel. Reference G1/29."""
    a=Axis((-79.5,-126.),t)
    from memorial import move_vertical
    n=64
    tr=[(-.148,1.12,.998,-.053),(.193,1.19,.977,-.038),(.35,1.216,.964,-.017),
        (.781,1.141,.916,.018),(1.14,1.056,.846,.037),(1.317,.963,.834,.065),
        (1.425,.875,.793,.109),(1.464,.651,.601,.161),(1.48,.286,.361,.183)]
    def xp(x):return math.copysign(abs(x)**.48,x)
    def front(x,h):
        return -.867+.177*h+.056*x*x-.034*x+.007*sin(6*x+2*h)
    ps=[];fs=[]
    for j,(z,w,d,bias) in enumerate(tr):
        for i in range(n):
            u=2*pi*i/n
            x=bias+w*xp(cos(u))
            h=z+(1 if j<=6 else .336 if j==7 else .065)*(.019*sin(3*u+.5*z)+.012*sin(7*u+2*z))
            y=.013+d*.791*xp(sin(u))+.03*cos(4*u+z)
            if y<0:
                f=max(0.,min(1.,(abs(x-bias)/w-.771)/.227))
                g=max(0.,min(1.,(z-1.067)/.435))
                y=front(x,h)*(1.-.527*g)*(1.-f)+f*y*.826
                if j>6:y=y*(1.-.458*(j-6))+(-d*.852*abs(xp(sin(u))))*.458*(j-6)
            ps.append(a(x,y,h))
            if j:
                v=(j-1)*n+i;r=(j-1)*n+(i+1)%n
                fs.extend([(v,r,r+n),(v,r+n,v+n)])
    b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
    b.batch(ps,fs+[tuple(range(len(ps)-n,len(ps)))],'tjcampusgranite')
    q=shp.from_geojson((ROOT/'source/poem.json').read_text(encoding='utf8'))
    # Let the painted strokes follow the gently receding face.
    q=shp.segmentize(q,.045)
    strokes=Body('同舟共济 · 石铭','')
    strokes.solid(q,0.,.0027,'darkseam','garnet')
    b.batch([a(x,front(x,z+.877)-.009-y,z+.877) for x,z,y in strokes.v],strokes.f,'garnet')
    b.m[-len(strokes.f):]=strokes.m
palette('tjcampusgranite=c2b598')
if __name__=='__main__':gardens();print(stats)
