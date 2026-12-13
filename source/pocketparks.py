"""Garden-scale details around the east shore, the community and the southern arts district.
Sources: G1, S1, D1 (campus information page), D2 (College of Transportation).
"""
from gardens import *
from planted import *
palette("""
nightlight=ffe3ae
coveoak=8e6b50 teakgrey=9b8471 pewter=79858c amberwall=eacc99 concertdark=514b45
valleyred=c54040 valleyblue=236fa9 valleygold=d9991b boxteak=a4633c balticbrown=80452d
flowerfence=995e42 flowerbedsoil=704e34 flowerbedleaf=49742a flowerbedgreen=62932f
sunriseedge=f7ae28 sunriseheart=623b22 bloom_goldA=f6c03d bloom_goldB=f8d656
bloom_roseA=d6404f bloom_roseB=fb646f bloom_pinkA=e8abad bloom_pinkB=fff0ef
bloom_lilacA=7072b9 bloom_lilacB=a6b7fe bloom_chalkA=f5e7d4 bloom_chalkB=f5f7f6
sunflowerA=fbd631 sunflowerB=e9ab18 maizepole=526921 fernblade=487025
parkteal=247560 reedpack=b49f73 pergray=715746 radialred=bf6134
""")
LOT=STREET+'/朋园 · 创业谷'
PLANT=GREEN+'/花开四济'
EAST=STREET+'/慈湖 · 校外相邻景观'
def planks(b,a,l,w,z,m='deck',grain=.172,high=True):
    b.block(a(),l,w,z-.16,.141,'shadowwood',a.t)
    if HI and high:
        n=round(w/grain)
        for j in range(n):
            b.block(a(0,-w/2+w/n*(.5+j)),l,w/n-.009,z-.019,.019,m if j%7 else 'teakgrey',a.t)
    else:b.block(a(),l,w,z-.019,.019,m,a.t)
def valley_court():
    # The public area is 670 m². The dimensions and depth are illustrative.
    a=valley;t=a.t;z=-2.842
    b=Body('创业谷 · 下沉广场和木台阶',LOT,{'面积来源':'嘉定校区网站创业谷页面，670 m²','说明':'估计下沉2.84米。立面与花台参照校方实拍。'})
    b.solid(valley_apron-valley_floor,.001,.112,'stone','path2',False)
    b.block(a(),34.49,19.411,-3.784,.789,'concrete',t)
    planks(b,a,34.48,19.41,z,'coveoak')
    # A recessed glazed frontage towards the lower square.
    for k in [-1,1]:
        b.block(a(k*17.1,0),.297,19.397,z,2.97,'plinth',t)
        b.block(a(k*17.1,0),.564,19.65,.081,.144,'stone',t)
        b.block(a(k*17.1,0),.092,19.469,.199,.764,'glass4',t)
        for y in np.arange(-9.42,9.6,1.311):
            b.block(a(k*17.1,y),.164,.071,.213,.91,'zinc',t)
        b.block(a(k*17.1,0),.164,19.56,1.093,.082,'metal',t)
    from venture import studio
    studio()
    b.block(a(0,-9.24),34.46,1.318,-.209,.404,'limestone',t)
    for j in range(-5,6):b.cyl(a(j*3.146,-8.777),.153,z,2.665,'cement',12)
    b.block(a(0,-9.26),34.49,.534,.153,.832,'basalt',t)
    # Broad timber bleachers and the pedestrian stair are separate runs.
    for k in range(7):
        x=-14.73;y=9.24-.923*k
        top=.12-k*.417
        b.block(a(x,y),4.57,.972,z,top-z,'shadowwood',t)
        planks(b,Axis(a(x,y),t),4.584,.963,top+.012,'coveoak')
    for i in range(18):
        x=14.675;y=9.52-.36*i
        top=.112-(.112-z)/18*i
        b.block(a(x,y),4.081,.367,z,top-z,'basalt',t)
        b.block(a(x,y),4.156,.374,top-.04,.046,'limestone',t)
    for x in [12.79,16.54]:
        p=[]
        for j in range(0,19,3):
            y=9.52-.36*j;top=.112-(.112-z)/18*j
            p.append(a(x,y,top+.99));b.cyl(a(x,y),.031,top-.15,1.14,'silver',9)
        b.rod(p[0],p[-1],.048,'metal',9)
    for j in range(5):
        y=8.967-j*1.303;top=.133-.567*j
        b.block(a(0,y),25.04,1.385,z,top-z,'stone',t)
        b.block(a(0,y),25.12,1.415,top-.124,.151,'limestone',t)
        b.block(a(0,y),24.77,1.105,top+.031,.034,'mulch',t)
        for x1,x2 in [(-12.292,-5.),(-4.73,3.31),(3.5,12.216)]:
            hedge([a(x1,y),a(x2,y)],1.13,.552 if j%2 else .491,['holly','purple','box','purple','box'][j],top+.074)
    y=6.507
    for k,(v,m) in enumerate([('创新','valleyred'),('创业','valleyblue'),('创意','valleygold')]):
        x=k*7.541-7.541
        for i in [-1,1]:
            b.block(a(x+1.*i,y),.073,.088,-1.096,2.263,'zinc',t)
            text3('创业谷 · '+v[(i+1)//2],v[(i+1)//2],a(x+1.*i,y-.191,.409),t,2.028,m,LOT,.097)
        b.cyl(a(x,3.01),.121,z,.391,'iron',12)
        b.cyl(a(x,3.01),.107,z+.392,.039,'nightlight',12)
    b.block(a(-16.42,0),1.197,14.33,z,2.987,'basalt',t)
    for j in range(6):
        b.block(a(-16.42,-6.44+2.089*j),.101,.062,.123,.973,'iron',t)
    text3('创业谷 · 西侧立体字','VENTURE VALLEY',a(-16.215,-1.32,.804),t+pi/2,1.195,'valleygold',LOT,.086)
    for x in [-8.1,3.99]:
        for k in range(2):
            b.block(a(x,-3.36+k*2.822),3.59,.46,z,.402,'stone',t)
            b.block(a(x,-3.36+k*2.822),3.64,.473,z+.398,.064,'boxteak',t)
    b.save()
palette("""
ray0=f8aa08 ray1=ffc91e ray2=ffe548 ray3=faba14 pod0=3b2213 pod1=583919 pod2=886221 pod3=bd8f2a
herb1=53802b herb2=6c9538 herb3=466b21 leafrib=8ea84a
""")
def sunflower(detailed,seed):
    rng=random.Random(seed*78+14)
    b=Body('向日葵'+str(seed+1)+(' · 实体' if detailed else ' · 预览'),PLANT)
    t=rng.uniform(.318,.81)
    st=[(.029*u**2+.056*u**5,-.097*u**6+.014*sin(4*u),1.29*u-.094*u**9) for u in np.linspace(0,1,16)]
    pipe(b,st,np.linspace(.014,.008,16),'maizepole',9)
    for j in range(12 if detailed else 5):
        x,y,z=st[j+1];theta=j*2.398+rng.uniform(-.24,.24)
        sz=rng.uniform(.145,.248)*(1-.38*abs(2*j/11-1))
        a=Axis((x,y),theta)
        p=a(sz*.424,0,z+sz*.51)
        b.rod((x,y,z),p,.0061,'maizepole',5,.0036)
        if not detailed:
            leaf(b,p,theta,sz,.084,.08,.15,'herb1')
            continue
        vs=[];fs=[];mid=[]
        fall=rng.uniform(.21,1.09);roll=rng.uniform(-.325,.325)
        for k in range(13):
            u=k/12
            r=sz*(.026+.495*sin(pi*(u**.704))**.813)
            h=p[2]+sz*(u*(.414-fall*u)+.086*sin(pi*u))
            for v in [-1.,-.47,0,.47,1.]:
                w=v*r
                vs.append(a(sz*(.424+u+.064*abs(v)*(-1)**k*.247),w,h+w*roll+.116*abs(w)*sin(5.7*u)))
            if k>0:
                for v in range(4):fs.append((5*k+v-5,5*k+v,5*k+v+1,5*k+v-4))
            mid.append(vs[-3])
        b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
        b.batch(vs,fs,rng.choice(['herb1','herb2','herb3']))
        pipe(b,mid,np.linspace(.0027,.00037,len(mid)),'leafrib',4)
    def local0(u,v,n):
        return (st[-1][0]+u,st[-1][1]+v*sin(t)-n*cos(t),st[-1][2]+v*cos(t)+n*sin(t))
    def polar(a,r,n):return local0(r*cos(a),r*sin(a),n)
    pts=[];faces=[];mats=[]
    segs=36 if detailed else 12
    profile=[(.001,-.027),(.059,-.019),(.095,-.008),(.093,.008),(.075,.014),(.035,.018),(.001,.016)]
    for j,(r,h) in enumerate(profile):
        for k in range(segs):
            pts.append(polar(k*2*pi/segs,r,h))
            if j:
                u=j*segs+k;v=j*segs+(k+1)%segs
                faces.append((u-segs,v-segs,v,u));mats.append(['maizepole','herb3','pod2','pod2','pod1','pod0'][j-1])
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    b.batch(pts,faces,'pod1');b.m[-len(faces):]=mats
    if detailed:
        for k in range(461):
            r=.089*sqrt((k+.25)/461)
            h=.0184-.0062*(r/.089)**2
            p=polar(k*2.399963,r,h)
            mat='pod'+str(max(0,min(3,int(3.023*(r/.089)**2+rng.uniform(-.652,.684)))))
            oval(b,p,.00351,mat,4,2)
    n=52 if detailed else 18
    for i in range(n):
        a=2*pi*i/n+rng.uniform(-.016,.016);size=rng.uniform(.053,.113)
        rise=rng.uniform(-.057,.019);curl=rng.uniform(-.096,.09)
        vs=[];fs=[];ms=[]
        for j,u in enumerate([0,.257,.611,.83,1.] if detailed else [0,.53,1.]):
            thick=.047+.076*sin(pi*u)**.691-.036*u**3
            r=.076+size*u
            h=.001+.012*sin(pi*u)+rise*u**2+(i%2)*.008
            for v in [-1,0,1]:vs.append(polar(a+u*curl+v*thick,r,h+.0038*abs(v)))
            if j:
                for k in [0,1]:
                    w=3*j+k;fs.append((w-3,w,w+1,w-2))
                    ms.append('ray0' if j==1 else rng.choice(['ray1','ray2','ray3']))
        b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
        b.batch(vs,fs,'ray1');b.m[-len(ms):]=ms
    return b.save((0,0,0),True)
def petals(b,p,t,sz,mat,n=8):
    x,y,z=p
    for k in range(n):
        theta=t+2*pi*k/n
        def v(r,d,dz):return (x+sz*r*cos(theta+d),y+sz*r*sin(theta+d),z+sz*dz)
        b.batch([p,v(.74,-.5,.115),v(1.,-.2,.32),v(1.,.2,.34),v(.74,.5,.115)],[(0,1,2,3,4)],mat+'A' if k%2 else mat+'B')
    oval(b,(x,y,z+.072*sz),(.323*sz,.321*sz,.18*sz),'marigold' if 'marigold' in PALETTE else 'gold',5,3)
def flowering(m,detailed):
    b=Body(m+' · '+('花簇' if detailed else '色块'),PLANT)
    rng=random.Random(len(m)*119)
    if not detailed:
        oval(b,(0,0,.177),(.182,.169,.211),'flowerbedgreen',6,4)
        oval(b,(0,0,.371),(.147,.143,.093),m+'A',5,3)
    else:
        for i in range(16):
            t=i*2.421
            r=rng.uniform(.036,.227)
            x=r*cos(t);y=r*sin(t)
            h=.523-r*.825+rng.uniform(-.052,.043)
            b.rod((0,0,.009),(x,y,h),.005,'flowerbedleaf',4)
            for k in range(4):
                leaf(b,(x*k*.25,y*k*.25,h*k*.25),t+k*2.419,.124,.039,.254,.16,'flowerbedleaf' if k%2 else 'flowerbedgreen')
            petals(b,(x,y,h),t,rng.uniform(.041,.072),m,9)
    return b.save((0,0,0),True)
def garden_fence(b,a,x0,y0,x1,y1):
    p=a(x0,y0);q=a(x1,y1)
    l=dist(p,q);t=angle(p,q);n=round(l/.168)
    if HI:
        for j in range(n):
            r=lerp(p,q,(j+.5)/n)
            b.block(r,.082,.046,.063,.513,'flowerfence',t)
            b.cyl(r,.047,.575,.085,'flowerfence',4,.001)
    for z in [.156,.448]:b.band(p,q,.065,z,.07,'balticbrown')

def labor_garden():
    b=Body('通达 · 械逅 · 计事 · 三区花园',PLANT,{'参考':'D2 • tdg_13 交通学院花园节、G1、S1','说明':'按公开图片估计种植布局。'})
    a=flowers
    rng=random.Random(684)
    b.solid(yard,-.064,.138,'stone','path2')
    positions=collections.defaultdict(list)
    mats=['bloom_gold','bloom_rose','bloom_chalk','bloom_lilac','bloom_pink']
    for i in range(3):
        x=(i-1)*15.34
        lab=['通达花园','械逅花园','计事花园'][i]
        for j in [-1,1]:
            y=j*7.321
            b.block(a(x,y),13.678,12.356,.075,.025,'sand',a.t)
            b.block(a(x,y),13.381,12.146,.101,.016,'lawn',a.t)
            for h in [-1,1]:
                for k in [-1,1]:
                    xc=x+h*3.24;yc=y+k*2.816
                    sunflower_zone=i==0 and j==1 and k>0
                    mat=mats[(i*2+k+j*2+h+11)%len(mats)]
                    n=11 if sunflower_zone else 13
                    if i==1 and k*j<0:continue
                    g=a.r(xc,yc,5.993,4.992)
                    if i==2 or (h>0 and not sunflower_zone):g=g-circ(a(xc+2.95*h,yc+2.51*k),3.3)
                    b.solid(g,.119,.082,'honey','flowerbedsoil')
                    b.solid(g.buffer(.086,quad_segs=2)-g,.119,.127,'limestone','warm')
                    for col in range(n):
                        for row in range(10):
                            u=xc-2.628+col*5.25/(n-1)+rng.uniform(-.131,.131)
                            v=yc-2.097+row*.467+rng.uniform(-.095,.095)
                            p=a(u,v)
                            if not g.contains(Point(p)):continue
                            factor=rng.uniform(.795,1.165)
                            if sunflower_zone:
                                factor*=1.25
                                positions['向日葵'].append(((*p,.201),a.t+rng.uniform(-.873,.873),(factor,factor,factor)))
                            else:
                                skin=mats[(mats.index(mat)+1)%5] if (sin(col*.74)+row)<2.5 else mat
                                positions[skin].append(((*p,.201),rng.random()*6.28,(factor,factor,factor)))
                    b.cyl(a(xc,yc-2.646),.027,.119,.836,'maizepole',6)
                    oval(b,a(xc,yc-2.65,.991),(.236,.028,.138),'leaf2',16,6,a.t)
            for side in [-1,1]:
                garden_fence(b,a,x+6.9*side,y-6.20,x+6.9*side,y+6.20)
                garden_fence(b,a,x+6.9*side,y+6.2*j,x+.95*side,y+6.2*j)
        b.block(a(x,-13.651),3.08,.162,.071,.837,'parkteal',a.t)
        b.block(a(x,-13.67),3.17,.18,.866,.082,'limestone',a.t)
        text3('种植园 · '+lab,lab,a(x,-13.749,.474),a.t,.448,'white',PLANT,.016)
    b.solid(garden_entry,.002,.091,'stone','path')
    c=pergola_axis
    planks(b,c,27.13,4.29,.177,'deck')
    for d in [-1,1]:
        for j in range(10):
            b.block(c(-13.11+j*2.914,1.802*d),.142,.167,.179,2.884,'teakgrey',c.t)
            b.block(c(-13.11+j*2.914,1.802*d),.211,.219,.18,.256,'stone',c.t)
        b.block(c(0,d*1.806),27.36,.186,3.016,.218,'wood',c.t)
        b.block(c(0,d*1.741),27.11,.323,.589,.122,'coveoak',c.t)
    for j in range(96):
        b.block(c(-13.19+j*.278,0),.097,4.481,3.212,.171,'deck',c.t)
    b.save()
    for mat in mats:
        cloud('露地花卉 · '+mat,PLANT,positions[mat],flowering(mat,False),flowering(mat,True) if HI else None,'花坛与铺地')
    for j in range(4):
        cloud('向日葵花田 · '+str(j+1),PLANT,positions['向日葵'][j::4],sunflower(False,j),sunflower(True,j) if HI else None,'花坛与铺地')
    print('[Gardens] flowers',sum(len(p) for p in positions.values()),flush=True)
def boardwalk(b,points,w,z=.23,rail=True,deckmat='coveoak',piles=True):
    g=LineString(points)
    footprint=g.buffer(w*.5,join_style=2,cap_style=2)
    b.solid(footprint,z-.21,.152,'shadowwood')
    # Mitre edges at the turns, no overlapping plank surfaces.
    L=0
    for j,(p,q) in enumerate(zip(points,points[1:])):
        d=dist(p,q);t=angle(p,q)
        before=t-angle(points[j-1],p) if j>0 else 0.
        after=angle(q,points[j+2])-t if j<len(points)-2 else 0.
        a=Axis(p,t)
        def off(s,y,z=None):return a(s-y*(-(1-s/d)*math.tan(before/2)+s/d*math.tan(after/2)),y,z)
        n=max(1,round(d/(.17 if HI else .536)))
        for k in range(n):
            x1=k*d/n+.004;x2=(k+1)*d/n-.004
            b.solid(Polygon([off(x,side*w*.497) for x,side in [(x1,-1),(x2,-1),(x2,1),(x1,1)]]),z-.059,.059,deckmat if k%5 else 'teakgrey',base=False)
        for side in [-1,1]:
            y=side*(w*.5-.084)
            if rail:
                for h,r in [(.126,.043),(.346,.013),(.56,.013),(.763,.014),(.978,.062)]:
                    b.rod(off(0,y,z+h),off(d,y,z+h),r,'teakgrey' if r>.03 else 'zinc',8)
            else:b.band(off(0,y),off(d,y),.087,z,.042,'coveoak')
            m=ceil(d/1.516)
            for k in range(m+(j==len(points)-2)):
                p0=off(k*d/m,y)
                if piles and k%2==0:b.cyl(p0,.137,-1,.82+z,'shadowwood',10)
                if rail:
                    b.block(p0,.097,.109,z,1.121,'coveoak',t)
                    b.block(p0,.143,.157,z+1.121,.053,'amberwall',t)
                elif k%3==0:b.cyl(p0,.073,z+.037,.046,'nightlight',8)
        L+=d
def eastwater():
    b=Body('朋园西侧花园 · 南北木栈道',STREET+'/朋园西侧花园',{'依据':'G1、S1。曲线路径为示意。'})
    # Twice subdivision rounds off sharp bends in the garden path.
    ps=list(west_park.coords)
    for _ in range(2):
        ps=[ps[0]]+[lerp(p,q,u) for p,q in zip(ps,ps[1:]) for u in [.276,.724]]+[ps[-1]]
    boardwalk(b,ps,2.387,.207,False,'deck',False)
    for p,t in [((388.52,-141.73),-36),((396.7,-171.96),-9),((423.352,-190.37),-75)]:
        a=Axis(p,radians(t))
        planks(b,a,4.843,2.97,.225,'coveoak')
        for k in [-1.96,1.96]:
            b.block(a(k,0),.325,2.421,.215,.473,'teakgrey',a.t)
            b.block(a(k,0),.379,2.472,.688,.062,'wood',a.t)
    b.save()
    b=Body('慈湖 · 双岛折桥与临水平台',EAST,{'说明':'G1 将慈湖列为校外相邻景观，参照 S1 水岸建模。'})
    for j,ps in enumerate(ciwalks):
        if j<=2:
            boardwalk(b,ps,2.284,.349,True)
        else:
            g=LineString(ps).buffer(1.57,quad_segs=4)
            b.solid((g&dry)-drive,.018,.117,'stone','path2')
            boardwalk(b,ps,3.116,.199,False,'teakgrey')
    for x,y,r in [(559.0,454.3,2.82),(571.0,454.3,2.81),(583.,453.3,2.63),(457.6,403.5,2.68),(583.7,419.6,2.81)]:
        b.solid(circ((x,y),r,32),-.101,.472,'shadowwood','deck')
        for k in range(5):
            t=k*2*pi/5
            b.cyl(shift((x,y),r-.272,t),.128,-1.,1.381,'wood',10)
        for t in [radians(13),radians(160)]:
            b.block(shift((x,y),r*.739,t),1.482,.314,.371,.414,'teakgrey',t-pi/2)
    a=ci_arbor
    planks(b,a,12.82,13.2,.384,'deck')
    for s in [-1,1]:
        for k in [-1,0,1]:
            b.block(a(k*3.152,s*2.728),.244,.246,.363,3.594,'wood',a.t)
        b.block(a(0,s*2.728),8.343,.281,3.918,.202,'wood',a.t)
        b.block(a(s*5.681,0),.614,7.221,.382,.365,'teakgrey',a.t)
    for u in np.arange(-3.936,4.,.297):
        b.block(a(u,0),.125,7.195,4.113,.172,'honey',a.t)
    b.save()
def park_scenes():
    valley_court()
    labor_garden()
    eastwater()
if __name__=='__main__':
    park_scenes()
    print(stats)
