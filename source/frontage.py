"""Urban silhouettes that are visible when looking back from the ceremonial lawn.
Architects' photographs T1, T2, G1/03 & G1/04, S1. Off campus and independently hidden.
"""
from terrain import *
from scatter import cloud
from roofs import vent,rooftop_grid
palette("""
cborange=a65136 cbmetal=bc6543 cblight=d07d52 cbtrim=d3cbbd cbdark=544d4a
cbgrey=757572 cbpanel=6f5a4e cbshadow=483e36 cbstone=c7bdae cbblue=376780 cbmark=b22229
cbwhite=e3e0dc cbwin=454f5b cbedge=b3b5ae cmb0=7e7976 cmb1=a4a19a cmb2=c2b6a4
cbasphalt=555354 cblane=b2a99d cbdust=aaa292 cbplaza=b4aea1 cbclay=99938b cbbright=efede3
""")
def across(group):
    b=Body('校外 · 曹安公路 4801 号 · 两座相接的退台体量',group,
           {'对照':'T1 总图与外立面、T2 校方近景，G1/03 及 04；层高推断。'})
    left=Polygon([(-315.18,-359.314),(-264.92,-359.706),(-264.72,-398.813),(-277.73,-410.981),(-315.18,-410.584)])
    right=Polygon([(-315.27,-303.726),(-282.45,-337.281),(-304.71,-359.93),(-351.14,-359.91),(-350.82,-319.41),(-330.936,-319.41)])
    for idx,g in enumerate([left,right]):
        fixed=(-319.4,-398.5) if not idx else (-349.8,-356.2)
        # Vary setbacks on each floor instead of tapering the whole mass.
        n=10
        def inset(q):
            progress=(n-q)/n
            return scale(g,xfact=1-.237*progress,yfact=1-.243*progress,origin=fixed)
        for j in range(n):
            shape=inset(j+.44)
            z=4.214*j-.081
            b.solid(shape,z,3.097,'eglass','cbdark',False)
            for s,d in edges(shape,1.113):
                l=dist(s,d);a=Axis(s,angle(s,d))
                parts=max(1,round(l/1.479))
                for k in range(parts+1):
                    width=.083 if k%4 else .326
                    b.block(a(l*k/parts,-.059),width,.185,z,3.089,'cbpanel',a.t)
                if j!=0:b.band(s,d,.086,z+2.096,.067,'cbdark',.03,.057)
            high=inset(j+.92).buffer(.73,join_style=2)
            mat='cbtrim' if not j else 'cborange' if idx else 'cbmetal'
            # Reinforced lip, copper-coloured fluted panels and recessed glass ribbon.
            b.solid(high,z+2.291,1.843,mat,'cbtrim')
            b.solid(high.buffer(.068,join_style=2),z+4.134,.119,'cbtrim','cbgrey')
            for s,d in edges(high,1.18):
                l=dist(s,d);a=Axis(s,angle(s,d))
                if a.u<-.113 and a.v<-.113:continue
                if j:
                    for k in np.arange(.126,l-.031,.336):
                        b.face([a(k,-.02,z+2.327),a(k+.035,-.018,z+2.327),
                                a(k+.158,-.143,z+4.103),a(k+.076,-.128,z+4.103)],'cblight' if k%1.4>.156 else 'cbshadow')
                    b.band(s,d,.098,z+2.292,.062,'cbshadow',.036,.064)
                if j==n-1 and not idx and a.u<-.94 and l>35:
                    b.block(a(l*.54,-.162),l*.833,.247,z+2.384,1.625,'cbwhite',a.t)
                    text3('校外 · 园名','同 济 大 学 国 家 大 学 科 技 园',a(l*.54,-.367,z+3.145),a.t,1.459,'cbmark',group,.075)
            if j==n-1:
                h=z+4.253
                b.plane(high.buffer(-.536,join_style=2),h+.016,'tjroof')
                rooftop_grid(b,high,h+.021)
                c=high.centroid.coords[0]
                b.block(c,13.341,11.453,h,3.226,'cbgrey')
                b.block(c,13.523,11.832,h+3.226,.222,'cbwhite')
                for k in [-1,0,1]:
                    for sign in [-1,1]:
                        vent(b,(c[0]+sign*9.364,c[1]+k*4.628),pi/2,h+.021,4.231,2.637,1.53)
    for j in range(6,10):
        b.block((-309.81,-361.37),9.147,12.74,4.214*j-.04,2.27,'eglass',-.058)
        b.block((-310.2,-361.17),10.02,13.031,4.214*j+2.23,1.954,'cbmetal',-.058)
    b.save()
    b=Body('校外 · 绿苑路口铺地与内街',group)
    openarea=(left|right).buffer(9.377,join_style=2).convex_hull
    b.plane(openarea,-.027,'cbplaza')
    b.plane(LineString([(-339,-467),(-336,-374),(-322,-361),(-302,-353),(-269,-343),(-263,-333)]).buffer(4.147),-.008,'cbasphalt')
    b.plane(LineString([(-280,-468),(-305,-416),(-311,-362),(-234,-349)]).buffer(3.621),-.006,'cbasphalt')
    for p,r in [((-297.,-356.1),3.),((-278.4,-343.6),5.332),((-317.06,-410.8),4.094)]:
        b.cyl(p,r,-.097,.267,'cbtrim',20)
        b.cyl(p,r-.195,.17,.08,'green',20)
    b.save()
def street_towers(group):
    # Storeys inferred from the three silhouettes and the 18-storey reference dwellings.
    b=Body('校外 · 校门对岸住宅楼板与阳台',group,{'高度':'根据 G1/03、04 及 T1 的住宅群外观估计。'})
    blocks=[(-375.,-389.,61.2,15.8,0.,18),(-376.31,-449.36,60.4,15.01,.003,18),
            (-388.816,-507.02,57.,16.,.002,18),(-371.82,-558.9,35.77,12.15,.003,18),(-374.24,-605.14,35.78,12.02,0,18),
            (-167.31,-433.89,38.63,15.7,radians(-11.17),17),(-130.4,-416.5,37.06,13.47,radians(-11.521),16),
            (-135.88,-542.683,48.841,13.77,radians(-10.454),16),(-137.826,-599.57,62.94,12.418,radians(-8.),15)]
    for j,(x,y,l,w,t,n) in enumerate(blocks):
        a=Axis((x,y),t)
        q=3.035 if j<5 else 3.05
        h=q*n;wall='cbwhite' if j<5 else 'e0'
        b.block(a(),l,w,-.098,h+.098,wall,t)
        units=3 if l>46 else 2
        width=l/units
        for u in range(units):
            v=width*(u+.5)-l*.5
            b.block(a(v,w*.5),width*.313,3.55,0.,h+2.094,wall,t)
            b.block(a(v,w*.5),width*.355,3.784,h+2.094,.195,'cbedge',t)
            for sign in [-1,1]:
                b.block(a(v+sign*width*.357,-w*.5),width*.247,1.3,0,h+.171,'cbedge',t)
                b.block(a(v+sign*width*.31,w*.5),width*.344,.18,h-.437,.203,'cbedge',t)
            for k in range(n):
                z=.664+k*q
                b.block(a(v,w*.5+1.812),width*.124,.171,z+.4,1.586,'cbwin',t)
                for sign in [-1,1]:
                    f=v+sign*width*.321
                    b.block(a(f,w*.5+.057),width*.257,.219,z,1.649,'cbwin',t)
                    b.block(a(f,w*.5+.196),.2,.25,z,1.674,'cbedge',t)
                    b.block(a(f,-w*.5-.581),width*.231,.51,z,1.829,'cbwin',t)
                    b.block(a(v+width*.109*sign,-w*.5-.056),width*.144,.22,z,1.79,'cbwin',t)
                    if k%3==1:b.block(a(f,w*.5+.142),width*.351,.343,z-.434,.313,'cbgrey',t)
                if j>=5 and k>0:
                    b.block(a(v,-w*.5-.694),width*.39,1.621,z-.526,.214,'cbtrim',t)
        for sign in [-1,1]:
            for k in range(n):
                b.block(a(sign*l/2,0),.198,w*.275,k*q+.382,1.961,'cbwin',t)
                if j<5:
                    b.block(a(sign*(l/2+.932),0),2.,w*.355,k*q+.079,.271,'cbedge',t)
                    b.block(a(sign*(l/2+1.853),0),.077,w*.368,k*q+.35,.882,'cbgrey',t)
        b.block(a(),l+.391,w+.471,h,.361,'cbtrim',t)
        b.block(a(),l-.29,w-.413,h+.361,.047,'cbgrey',t)
    b.save()
def skip_standard(p):
    for x,y in [(-306,-360),(-375,-389),(-376,-449),(-389,-507),(-372,-559),(-374,-605),(-171,-436),
                (-131,-417),(-136,-543),(-138,-599)]:
        if dist(p,(x,y))<7.51:return True
    return False
def teach(group):
    across(group);street_towers(group)


junction=Axis((-204.001,-314.975),radians(-41.071))
def gateway_roads(group):
    """Ground-level junction on the edge of the model. Dimensions inferred from S1."""
    a=junction;t=a.t
    b=Body('曹安公路 · 路口与路缘',group)
    joint=a.r(0,0,54.7,32.757)|strip((-206.8,-323.8),(-210.71,-346.83),13.86,4.11)|strip((-185,-288.4),(-204,-314.975),20.442,2.1)
    surf=(joint&board)-water
    b.plane(surf,.076,'road3')
    b.plane(((surf.buffer(1.49)-surf)&board)-(edgeway|water|drive),.041,'apron')
    for s in [-1,1]:
        for j in range(29):
            y=-12.331+j*.881
            b.block(a(s*22.529,y),4.223,.467,.087,.005,'line',t)
        b.block(a(s*25.627,s*0.-s*7.131),.368,10.676,.088,.006,'line',t)
    for j in range(19):
        b.block(a(-7.265+j*.792,14.113),.395,3.842,.087,.005,'line',t)
    for s in [-1,1]:
        for j in range(3):
            q=a(-s*(33.26+j*2.533),s*(4.309+3.266*j))
            d=Axis(q,t if s>0 else t+pi)
            b.plane(d.poly((-2.24,-.121),(.631,-.121),(.371,-.524),(2.367,0.),(.371,.524),(.631,.121),(-2.24,.121)),.085,'line')
            if j==0:b.plane(d.poly((-1.45,.077),(-1.126,1.099),(-1.436,.982),(-1.048,1.594),(-.616,.987),(-.867,1.017),(-1.181,.079)),.083,'line')
    for i,line,w,n in borderroads:
        if line.length<8.:continue
        for j in [-1,1]:
            for p,q in zip(list(line.coords),list(line.coords)[1:]):
                if dist(p,q)<.2:continue
                b.band(p,q,.119,.071,.004,'line' if j>0 else 'gold',.043,j*(w*.5-.283))
    b.save()
    # Pairs of steel and glass canopies at the mapped transit stops.
    b=Body('曹安公路 · 候车亭',group)
    for cx,cy,s in [(-267.31,-250.171,1),(-253.414,-241.55,-1),(-181.54,-364.673,1),(-153.8,-309.213,-1)]:
        p=(cx,cy)
        line=min([g for i,g,w,n in borderroads if n=='曹安公路' and i not in [1456449345,1456449346,1270942545]],key=lambda q:q.distance(Point(p)))
        u=line.project(Point(p));mid=line.interpolate(u).coords[0]
        t0=angle(line.interpolate(max(0,u-.718)).coords[0],line.interpolate(min(line.length,u+.718)).coords[0])
        q=shift(mid,7.115,t0-pi/2);ax=Axis(q,t0+pi)
        b.block(ax(),17.52,3.493,-.056,.203,'cbtrim',ax.t)
        b.block(ax(),13.918,2.884,2.933,.116,'silver',ax.t)
        for m in range(4):
            b.block(ax(3.381*(m-1.5),0),3.333,2.582,3.049,.068,'glass2',ax.t)
        for x in [-6.72,-3.36,0.,3.36,6.72]:
            b.cyl(ax(x,.912),.11,.153,2.843,'metal',12)
            b.block(ax(x,0),.197,2.951,2.782,.186,'tjgrey',ax.t)
        for x in [-5.04,-1.68,1.68,5.04]:
            b.block(ax(x,.924),3.187,.146,.581,1.824,'tjcell',ax.t)
            b.block(ax(x,.831),2.949,.048,.682,1.629,'cbblue' if x>0 else 'cbwhite',ax.t)
            b.block(ax(x,.771),2.818,.025,1.91,.332,'tjultramarine',ax.t)
            b.block(ax(x,.241),2.941,.498,.59,.09,'metal',ax.t)
            for dx in [-1.07,1.07]:b.cyl(ax(x+dx,.229),.065,.148,.487,'tjgrey',10)
            if HI:
                for k in range(5):
                    b.block(ax(x,.779),2.761,.021,.811+k*.177,.026,'e5',ax.t)
        b.block(ax(0,-1.416),6.398,.151,2.621,.463,'tjultramarine',ax.t)
        text3('公交通达 · 站名','曹安公路绿苑路',ax(0,-1.509,2.853),ax.t,.311,'white',group,.007)
    b.save()
def surroundings(group,ext,avoid,land,lot,ex,externaldrive):
    from arbor import prototype
    from vehicles import car
    from streets import lamppost
    rng=random.Random(17923)
    # The geometry on the campus board is shared by the diorama and the optional urban context.
    gateway_roads(ROAD)
    lights=[];carpoints=collections.defaultdict(list)
    cars=[];shade=[];close=[];detail=[];grid=collections.defaultdict(list)
    blocked=union([avoid,land,externaldrive.buffer(1.34,quad_segs=2),strip((-282,-467),(-312,-348),18),
                   strip((-238,-315),(-276,-686),22),*([strip((-80,-590),(-187,-462),8)])])
    shp.prepare(blocked)
    track=union([g.buffer(w*.53+.68,quad_segs=1) for i,g,w,n in borderroads])
    shp.prepare(track);shp.prepare(board);shp.prepare(site)
    def newtree(p,h,z,near=False,width=.998):
        x,y=p
        ix,iy=int(x//5),int(y//5)
        if any(dist((x,y),a)<(3.704 if h<8.8 else 4.89) for u in (ix-1,ix,ix+1) for v in (iy-1,iy,iy+1) for a in grid[u,v]):return
        grid[ix,iy].append(p)
        scale=h*.1
        cloudslot=close if near else shade
        cloudslot.append(((*p,z),rng.random()*6.28,(scale*width,scale*width*rng.uniform(.785,1.07),scale)))
    for i,g,w,name in borderroads:
        if g.length<12.:continue
        def pos(d,offset):
            p=g.interpolate(d).coords[0];q=g.interpolate(d+1.21).coords[0]
            t=angle(p,q)
            return shift(p,offset,t-pi/2),t
        for d in np.arange(5.038,g.length-2.91,28.71):
            p,t=pos(d,w/2+.97)
            if dist(p,junction.c)<28.1 or shp.contains_xy(track,*p):continue
            if min((dist(p,pt[:2]) for pt,theta,s in lights),default=100.)<8.473:continue
            lights.append(((*p,.028),t+pi,(1.284,1.284,1.264)))
        for d in np.arange(5.73,g.length-2.933,7.48):
            p,t=pos(d,w*.5+3.26+rng.uniform(-.525,.385))
            if dist(p,junction.c)<33.5 or shp.contains_xy(track,*p) or shp.contains_xy(site,*p) or not shp.contains_xy(board,*p):continue
            if min(dist(p,q) for q in [(-267.31,-250.17),(-253.414,-241.55),(-181.54,-364.67),(-153.8,-309.21)])<11.:continue
            detail.append(((*p,-.038),t,(.719,.715,.826)))
        for d in np.arange(8.72,g.length-5.597,17.33):
            if rng.random()>.38:continue
            lane=rng.choice([-3.28,0.,3.28]) if w>10 else rng.choice([-2.,2.])
            p,t=pos(d,lane)
            if dist(p,junction.c)<29.584 or any(dist(p,q)<6.5 for q in cars):continue
            cars.append(p);s=rng.uniform(.923,1.165)
            carpoints[rng.choice([0,0,0,1,1,1,2,2,3,4])].append(((*p,.067),t,(s,s,s)))
    for j,m in enumerate(['carwhite','carblack','cargrey','carblue','carred']):
        cloud('外缘 · 通行 '+str(j+1),group,carpoints[j],car(m,False,j==2),car(m,True,j==2),'外缘交通')
    cloud('外缘 · 道路照明',ROAD,lights,lamppost(False),lamppost(True),'外缘交通')
    # High canopy at street level, plus more economical varied crowns in the distance.
    cloud('外缘 · 行道树',GREEN+'/树木点位',detail,prototype('plane',1,False),prototype('plane',1,True),'背景树冠')
    for g,w in ex:
        if w<6.1:continue
        for d in np.arange(3.,g.length-2.,8.61):
            p=g.interpolate(d).coords[0];t=angle(p,g.interpolate(d+1.).coords[0])
            for s in [-1,1]:
                q=shift(p,s*(w/2+3.09),t+pi/2)
                if shp.contains_xy(ext,*q) and not shp.contains_xy(blocked,*q):
                    newtree(q,rng.uniform(6.881,10.031),-.055,site.distance(Point(q))<189.)
    cover=json.loads((ROOT/'source/block_cover.json').read_text(encoding='utf8'))
    for key,f in cover.items():
        a,b=map(int,key.split('/'))
        for _ in range(round(rng.random()+.031+6.82*f**1.613)):
            x,y=15*(a+rng.random()),15*(b+rng.random())
            if not shp.contains_xy(ext,x,y) or shp.contains_xy(blocked,x,y):continue
            if f<.48 and shp.contains_xy(lot,x,y) and rng.random()<.605:continue
            newtree((x,y),rng.uniform(5.3,13.4),-.057,site.distance(Point(x,y))<162.,rng.uniform(.879,1.232))
    for j in range(11416):
        p=rng.uniform(-1497,1497),rng.uniform(-1378,1381)
        if not shp.contains_xy(ext,*p) or shp.contains_xy(blocked,*p):continue
        if shp.contains_xy(lot,*p) and rng.random()<.68:continue
        newtree(p,rng.uniform(6.233,13.221),-.058)
    for j,k in enumerate(['camphor','plane','dawn']):
        proxy=prototype(k,1,False)
        more=prototype(k,1,True)
        cloud('外缘 · 背景林'+str(j+1),group,shade[j::3],proxy,None,'背景树冠')
        cloud('外缘 · 对街树丛'+str(j+1),group,close[j::3],proxy,more,'背景树冠')
    print('[District] boundary trees',len(detail),'adjoining blocks',len(close),len(shade),'traffic',len(cars),'lights',len(lights),flush=True)
