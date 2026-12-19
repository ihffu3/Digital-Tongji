"""Jiyi Plaza. Reconstructed public elevations, planted beds and display screens.

J1 and JY1 03/05/10/12/13 show the built east end in April 2025.
JY2 02/04/17/19 and JY3 21/24/25/26 show the same site from both sides
in May 2025 and May 2026. JY1 00 is a proposal. The model omits the
festival props, printed posters, temporary counters and artwork in that image.
The original X38..40 register and 7.19 x 3.98 m site pads are retained.
"""
from terrain import *
from scatter import cloud

A=Axis((113.,273.1),radians(10.19))
Z=.118
SILL=.274
FURN='11  车辆与街具/道路家具'
palette("""
jysand=edcc98 jylinen=e5c391 jyrail=c47d34 jyrust=d98b35 jywood=b87134
jyedge=dad7cc jysteel=525454 jytype=e6a832 jyfrost=afc3e5
jypebble=e1ddd4 jyshade=2c3232
leaf_jyblue=637bc4 leaf_jywhite=f5f3ec leaf_jypink=e5728d
leaf_jyred=d94144 leaf_jyyellow=f2c24f leaf_jysage=6f8d4a leaf_jydeep=304b28
""")

PALETTE.setdefault('ivwhite','d5d1c7')

def box(b,a,x,y,w,d,z,h,m):
    b.block(a(x,y),w,d,z,h,m,a.t)

def glazed_bay(b,a,w,door=False,light=False,top=2.576,bottom=SILL):
    # Local +Y is inside. A single sheet gives a clear view across a corner.
    rim='trim' if light else 'jyshade'
    p=w*.5
    for x in [-p+.026,p-.026]:
        box(b,a,x,0,.052,.109,bottom,top-bottom,rim)
    for z in (bottom,top-.048):
        box(b,a,0,0,w-.104,.11,z,.048,rim)
    if light:box(b,a,0,0,w-.104,.094,2.109,.04,rim)
    def sheet(x,y):
        b.face([a(x,0,bottom+.047),a(y,0,bottom+.047),a(y,0,top-.047),a(x,0,top-.047)],'postglass')
    if not door:
        sheet(-p+.046,p-.046)
        return
    for s in [-1,1]:
        sheet(min(s*.006,s*(p-.045)),max(s*.006,s*(p-.045)))
        box(b,a,s*.012,0,.014,.028,bottom+.048,top-bottom-.096,'silver')
        for side in [-1,1]:
            x=s*.126
            b.cyl(a(x,.092*side),.013,.936,.636,'silver',8)
            for z in [1.024,1.485]:
                b.rod(a(x,0,z),a(x,.094*side,z),.013,'silver',6)
        for z in [bottom+.076,top-.137]:
            box(b,a,s*(p-.089),-.026,.084,.056,z,.057,rim)
    box(b,a,0,-.229,w+.144,.329,.091,SILL-.097,'stone')

def long_wall(b,a,L,bays,head=2.576):
    last=-L*.5
    for x,w,door,pale,base in bays:
        lo=x-w*.5
        box(b,a,(last+lo)*.5,0,lo-last,.138,SILL,head-SILL,'jysand')
        if base>SILL:
            box(b,a,x,0,w,.138,SILL,base-SILL,'jysand')
        glazed_bay(b,Axis(a(x,0),a.t),w,door,pale,top=head,bottom=base)
        last=x+w*.5
    box(b,a,(last+L*.5)*.5,0,L*.5-last,.138,SILL,head-SILL,'jysand')
    box(b,a,0,0,L,.138,head,2.938-head,'jysand')

def bay_house(b,x,east):
    # J1 corner glazing through to the rear court. The photographed east
    # wing fits a shorter, nearly square bay on the old rectangular pad.
    L=4.11 if east else 5.43
    W=3.98
    a=Axis(A(x,-9.45),A.t)
    box(b,a,0,0,L,W,.082,SILL-.082,'stone')
    front=Axis(a(0,W*.5-.069),a.t+pi)
    if east:
        long_wall(b,front,L,[(-.542,2.201,True,True,SILL)])
    else:
        long_wall(b,front,L,[(-1.281,1.537,True,False,SILL),(.961,1.98,False,False,.819)])
    for s in (-1,1):
        wall=Axis(a(s*(L*.5-.069),0),a.t+s*pi*.5)
        panes=[]
        if east:
            panes=[(.606,2.068,False,False,SILL)] if s==1 else [(-.454,1.809,False,False,.862)]
        long_wall(b,wall,W-.276,panes,2.665 if east and s==1 else 2.576)
    box(b,a,0,-W*.5+.069,L,.138,SILL,2.664,'jylinen')
    # Only public-facing reveals visible through the glazing in JY1/05,12.
    box(b,a,0,0,L-.276,W-.276,2.866,.067,'porcelain')
    if east:
        box(b,a,.681,-1.657,2.342,.344,SILL,.387,'honey')
        box(b,a,.681,-1.654,2.354,.366,.661,.062,'jyshade')
    box(b,a,0,0,L+.32,W+.32,2.938,.071,'jyrust')
    box(b,a,0,0,L+.217,W+.217,3.009,.023,'warm')
    for s in [-1,1]:
        box(b,a,0,s*(W*.5+.123),L+.32,.073,3.009,.028,'jyrail')

def loaf(b,a,x,y,z,var):
    # A small selection of the rounded goods visible behind the window.
    L,W,H=[(.121,.077,.075),(.11,.099,.091),(.138,.066,.05)][var%3]
    points=[]
    for r,d in [(.818,.0),(1.,.42),(.759,.845),(.325,.991)]:
        points.extend(a(x+L*r*cos(i*pi*.25),y+W*r*sin(i*pi*.25),z+H*d) for i in range(8))
    faces=[]
    for k in range(3):
        for j in range(8):
            q=8*k+j;r=8*k+(j+1)%8
            faces.append((q,r,r+8,q+8))
    faces.append(tuple(range(24,32)))
    b.batch(points,faces,['honey','jyrail','warm'][var%3])
    if var%3==2:
        for dx in [-.046,0.,.046]:
            b.face([a(x+dx-.021,y-.022,z+H*.951),a(x+dx+.013,y-.024,z+H*1.021),
                    a(x+dx+.021,y+.021,z+H*.979)],'honey')

def bakery(b):
    # A shallow segmented bow is visible in JY2/17,19 and JY3/21.
    # JY1/06,10 show the pastry counter through its public window.
    a=Axis(A(27.,-9.45),A.t)
    front=[(-3.595,.83),(-3.13,1.394),(-1.765,1.958),(.222,2.213),
           (1.985,2.026),(3.595,1.416)]
    p=a.poly(*front,(3.595,-1.99),(-3.595,-1.99))
    b.solid(p,.081,SILL-.081,'stone','chalk')
    box(b,a,0,-1.922,7.19,.136,SILL,2.664,'jylinen')
    for j,s in [(0,-1),(-1,1)]:
        y=front[j][1]
        box(b,a,s*3.528,(y-1.855)/2,.134,y+1.855,SILL,2.664,'jysand')
    for j,(u,v) in enumerate(zip(front,front[1:])):
        L=dist(u,v)
        c=Axis(a(*lerp(u,v,.5)),a.t+angle(u,v)+pi)
        if j==0:long_wall(b,c,L+.052,[])
        else:
            long_wall(b,c,L+.036,[(0,L-.17,j==2,False,SILL if j in (1,2,3) else .87)])
            if j in (1,3):
                # Thin warm shelves and a few loaves, no menus or branding.
                box(b,c,0,.385,L-.273,.436,SILL,.289,'honey')
                for l,z in enumerate([.563,.867,1.171]):
                    box(b,c,0,.385,L-.272,.437,z,.024,'warm')
                    for k in range(4):
                        x=(k-1.5)*(L-.453)*.25
                        loaf(b,c,x,.349+.027*(k%2),z+.024,j+l+int(k>2))
    b.solid(p.buffer(.178,join_style=2),2.937,.071,'jyrust','warm')
    b.solid(p.buffer(.103,join_style=2),3.008,.029,'jyrail','warm')

def kiosk(i):
    b=body(i)
    if i=='X39':bakery(b)
    else:bay_house(b,43. if i=='X40' else 11.,i=='X40')
    b.save()

def gallery(b):
    # JY2/17 has a gold title, tiled glazing and a light orange steel
    # canopy between the box and the curved window. Only the visible text.
    a=Axis(A(18.558,-9.277),A.t+pi)
    for j in range(7):
        x=(j-3)*1.557
        box(b,a,x,0,.095,.099,Z,2.237,'jywood')
        box(b,a,x,0,.157,.147,Z,.102,'plinth')
        box(b,a,x,.954,.085,2.092,2.273,.076,'jyrail')
        if j==6:continue
        y=x+.7785
        b.face([a(y-.73,.008,.814),a(y+.73,.008,.814),a(y+.73,.008,1.979),a(y-.73,.008,1.979)],'postglass')
        for z in [.754,1.945]:
            box(b,a,y,.008,1.464,.065,z,.057,'jyrail')
    for y in [-.115,2.034]:
        box(b,a,0,y,9.458,.137,2.26,.095,'jyrail')
    box(b,a,0,1.02,9.313,2.16,2.355,.038,'jywood')
    box(b,a,-2.96,-.092,2.899,.101,2.351,.052,'jywood')
    text3('济忆广场 · 橙架题字','济忆广场',a(-3.657,-.09,2.578),a.t,.392,'jytype',STREET,.037)
    text3('济忆广场 · 橙架英文','TONGJI',a(-2.178,-.09,2.505),a.t,.331,'jytype',STREET,.034)
    for j,s in enumerate(('崇尚科学','追求卓越')):
        text3('济忆广场 · 橙架玻璃',s,a(.776,-.003,1.561-.279*j),a.t,.137,'porcelain',STREET,.003)

# Lettering, tree and edge all share this local frame. J1/01: the tree
# rises in front of the corner window, behind the left half of the title.
TITLE=Axis(A(47.538,-7.062),A.t+radians(109.4))

def lettering(b):
    a=TITLE
    for j,ch in enumerate('济忆广场'):
        x=(j-1.5)*.498
        # Short feet continue into the bed, including beneath the detached
        # left-hand radicals. The recessed-colour inlay follows the glyph.
        for d in ((-.144,) if j==2 else (-.118,.107)):
            box(b,a,x+d,.021,.044,.053,.173,.103,'jypebble')
        shell=text3('济忆广场 · 白色立字',ch,a(x,0,.439),a.t,.484,'white',STREET,.064)
        if shell:shell.data.offset=.0126
        text3('济忆广场 · 浅蓝字心',ch,a(x,-.067,.439),a.t,.484,'jyfrost',STREET,.005)

def screen_mesh(hi):
    b=Body('济忆 · 展板'+('孔阵' if hi else '轻模'),FURN)
    # JY2/04: between 20 and 24 rows; repeated openings share one template.
    nx,ny=(46,20) if hi else (12,5)
    dx,dz=2.54/nx,1.112/ny
    # Contiguous horizontal strips plus the three trapezoids between
    # adjacent octagons use about half the triangles of a tiled mesh.
    radius=.306*min(dx,dz)
    edge=.414214*radius
    end=.927
    for j in range(ny):
        z=.927+(j+.5)*dz
        b.face([(-1.27,0,end),(1.27,0,end),(1.27,0,z-radius),(-1.27,0,z-radius)],'jysteel')
        for i in range(nx+1):
            p=-1.27+(i-.5)*dx
            verts=[]
            for v,r in [(-radius,edge),(-edge,radius),(edge,radius),(radius,edge)]:
                verts.extend([(-1.27 if not i else p+r,0,z+v),
                              (1.27 if i==nx else p+dx-r,0,z+v)])
            b.batch(verts,[(0,1,3,2),(2,3,5,4),(4,5,7,6)],'jysteel')
        end=z+radius
    b.face([(-1.27,0,end),(1.27,0,end),(1.27,0,2.039),(-1.27,0,2.039)],'jysteel')
    for z in [.899,2.039]:
        box(b,Axis((0,0)),0,0,2.582,.032,z,.028,'jysteel')
    for x in [-1.281,1.281]:
        b.block((x,0),.022,.032,.927,1.112,'jysteel')
    return b.save((0,0,0),True)

def screens(b):
    poses=[]
    def span(a,x,y,repeat,step):
        for i in range(repeat+1):
            u=x+i*step
            box(b,a,u,y,.058,.064,.152,1.915,'jyshade')
            box(b,a,u,y,.095,.095,.17,.083,'jysteel')
            if i<repeat:poses.append((a(u+.5*step,y),a.t,(step/2.59,1.,1.)))
    f=Axis(A(3.201,-.684),A.t)
    span(f,0.,0.,18,2.668)
    for j,caption in [(1,'同济天下'),(6,'崇尚科学'),(11,'追求卓越')]:
        u=j*2.668
        box(b,f,u,-.041,.178,.038,.899,1.168,'jysteel')
        for k,ch in enumerate(caption):
            text3('济忆广场 · 竖牌',ch,f(u,-.065,1.763-k*.19),f.t,.114 if ch=='崇' else .111,'porcelain',STREET,.004)
    # A second short, unlettered screen borders the paved spur at left
    # in J1/01. Its far end is hidden in the planting.
    back=Axis(A(43.826,-15.274),A.t+1.079)
    span(back,0.,0.,2,2.393)
    poses=[((*p,.006),theta,s) for p,theta,s in poses]
    cloud('济忆广场 · 穿孔展板',FURN,poses,screen_mesh(False),screen_mesh(True) if HI else None,'街道物件')

def bloom_mesh(kind,hi):
    # JY1/10,13. Ground-layer colours, not an identification of cultivars.
    b=Body('济忆 · '+('蓝白' if kind==0 else '暖色')+('花丛' if hi else '矮丛'),GREEN)
    colors=['leaf_jyblue','leaf_jyblue','leaf_jywhite'] if kind==0 else ['leaf_jypink','leaf_jyred','leaf_jyyellow']
    r=random.Random(2288+kind)
    for j in range(18 if hi else 8):
        t=2.4*j+.23*kind
        u,v=cos(t),sin(t);d=r.uniform(.087,.196);w=r.uniform(.022,.058)
        h=r.uniform(.105,.232)
        b.batch([(u*.017,v*.017,-.022),(u*d*.62+v*w,v*d*.62-u*w,h*.79),
                 (u*d,v*d,h*.871),(u*d*.62-v*w,v*d*.62+u*w,h*.88),
                 (u*d*.55,v*d*.55,h*.952)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],
                r.choice(['leaf','leaf_jydeep','leaf_jysage']))
    for j in range(11 if hi else 4):
        t=j*2.4+kind
        d=r.uniform(.031,.154);u,v=cos(t)*d,sin(t)*d;z=.287-.77*d+r.uniform(-.016,.025)
        h=r.uniform(.022,.041);m=r.choice(colors)
        if hi:
            b.face([(u*.33,v*.33,.011),(u+.004,v,z),(u-.004,v,z)],'leaf_jydeep')
        for k in range(5 if hi else 3):
            q=t+2*pi*k/(5 if hi else 3)
            pts=[(u+h*cos(q+s),v+h*sin(q+s),z+.009+.012*sin(q+s)) for s in [-.521,.0,.521]]
            b.face([(u,v,z),*pts],m)
        if hi:b.face([(u-.007,v-.006,z+.004),(u+.009,v-.005,z+.004),(u,v+.009,z+.005)],'yellow')
    return b.save((0,0,0),True)

def flowers(b,beds,boxes):
    rng=random.Random(121034)
    groups=[[],[]]
    for idx,(area,level,step) in enumerate(beds):
        inner=area.buffer(-.17)
        x0,y0,x1,y1=inner.bounds
        for j,v in enumerate(np.arange(y0,y1+.1,step)):
            for u in np.arange(x0+.43*(j%2)*step,x1+.1,step):
                p=(u+rng.uniform(-.062,.062),v+rng.uniform(-.062,.062))
                if not inner.contains(Point(p)):continue
                x=(p[0]-113)*A.u+(p[1]-273.1)*A.v
                y=(p[1]-273.1)*A.u-(p[0]-113)*A.v
                if idx==0 and (x>47.08 or dist((x,y),(46.38,-8.256))<.41):continue
                sz=rng.uniform(.842,1.327)
                k=rng.choices([0,1],[4,1] if idx==0 and y<-8.59 else [1,3])[0]
                groups[k].append(((*p,level),rng.random()*2*pi,(sz,sz,sz*rng.uniform(.71,1.19))))
    for a,L in boxes:
        n=round(L/.171)
        for j in range(n):
            for s in [-1,1]:
                x=(j+.5-n*.5)*(L-.172)/n+rng.uniform(-.023,.023)
                y=.104*s+rng.uniform(-.015,.015)
                h=rng.uniform(.914,1.293)
                groups[(j+int(s>0))%2].append((a(x,y,.478),rng.random()*2*pi,(1.047,.93,h)))
    for k,pts in enumerate(groups):
        cloud('济忆广场 · 花畦 '+str(k+1),GREEN,pts,bloom_mesh(k,False),bloom_mesh(k,True) if HI else None,'沿阶植物')
    if not HI:return
    # Continuous short, uneven verge below the letters. Keep the letter
    # centres readable and the blades inside the rounded kerb.
    inside=beds[0][0].buffer(-.049)
    for j in range(1598):
        x=rng.uniform(-1.385,1.37);y=rng.uniform(-.608,.273)
        p=TITLE(x,y)
        if not inside.contains(Point(p)):continue
        t=rng.random()*2*pi;h=rng.uniform(.048,.119)
        d=rng.uniform(.014,.067);w=.014
        b.face([(p[0]-.006,p[1]-w,.185),(p[0]+.006,p[1]+w,.185),
                (p[0]+d*cos(t),p[1]+d*sin(t),.198+h)],rng.choice(['leaf','leaf_jydeep','leaf_jysage']))

def planting(b):
    # Low white border at the entry, taller planters between the kiosks.
    mouth=A.poly((45.154,-11.784),(46.391,-11.326),(48.419,-7.976),
                 (47.794,-5.802),(46.393,-5.594),(45.152,-6.212))
    mouth=mouth.buffer(-.746,quad_segs=10).buffer(.746,quad_segs=10)
    b.solid(mouth,.081,.122,'jyedge')
    inner=mouth.buffer(-.087)
    b.solid(inner,.199,.012,'darklawn','darklawn')
    beds=[(inner,.211,.298)]
    # Fine radial joints on the exposed kerb, particularly at the bend.
    rim=mouth.exterior
    for d in np.arange(.156,rim.length,.394):
        p=rim.interpolate(d)
        q=nearest_points(p,inner.exterior)[1]
        b.band((p.x,p.y),(q.x,q.y),.007,.202,.004,'stone')
    rear=A.poly((42.314,-11.597),(42.322,-14.982),(43.982,-15.719),
                (46.614,-11.043),(45.714,-11.285),(45.308,-11.293))
    b.solid(rear-mouth,.055,.142,'jyedge','darklawn')
    beds.append((rear-mouth,.197,.342))
    for x,y,L,W,R in [(34.277,-9.427,5.849,4.358,.861),(4.089,-9.592,6.465,4.17,.913),
                      (18.562,-10.847,9.244,.831,.28)]:
        g=A.r(x,y,L-2*R,W-2*R).buffer(R,quad_segs=6)
        b.solid(g,.087,.391,'jyedge','jyedge')
        bed=g.buffer(-.089)
        b.solid(bed,.469,.019,'mulch','mulch')
        # Pale aggregate rings the planted half of the raised bed in JY1/13.
        b.plane(bed-bed.buffer(-.187),.492,'jypebble')
        beds.append((bed.buffer(-.118),.487,.316 if W>1. else .239))
    boxes=[]
    for x,y,L in [(10.127,-7.101,2.241),(24.377,-7.379,1.341)]:
        a=Axis(A(x,y),A.t+(.392 if x>20 else 0.))
        g=a.r(0,0,L,.561)
        b.solid(g,.108,.371,'brown','mulch')
        b.solid(g.buffer(.017,join_style=2)-g.buffer(-.037),.469,.037,'jywood')
        boxes.append((a,L))
    flowers(b,beds,boxes)
    strip=A.poly((2.621,-1.136),(52.396,-1.136),(52.396,1.491),
                 (32.39,1.056),(17.821,.534),(2.621,.109))
    strip=strip.buffer(-.612).buffer(.612,quad_segs=6)
    b.solid(strip,.082,.131,'jyedge','jyedge')
    b.solid(strip.buffer(-.067),.209,.016,'darklawn','darklawn')
    if HI:
        r=random.Random(256)
        for u in [4.191,11.73,13.063,18.688,27.287,32.571,38.983,45.795,50.524]:
            for i in range(74):
                t=r.random()*2*pi
                x=u+cos(t)*r.uniform(.02,.491)
                y=-.182+sin(t)*r.uniform(.01,.281)
                dz=.486+r.uniform(-.128,.168)
                b.face([A(x-.092,y,.231),A(x+.086,y,.255),
                        A(x+.134*cos(t),y+.179*sin(t),dz)],r.choice(['leaf','leaf_jydeep','leaf_jysage']))

def paving(b):
    # J1/01 distinguishes the pale main route from a narrow rectangular
    # paver spur. Their junction and hidden return are approximations.
    g=A.r(27,-6.092,62.,12.184).buffer(-2.456).buffer(2.456,quad_segs=8)
    spur=A.poly((37.566,-10.568),(40.394,-15.768),(43.446,-16.589),
                (47.965,-11.77),(50.814,-7.62),(48.702,-6.419))
    u=LineString(A.pts((39.391,-11.883),(41.543,-15.478),(43.587,-16.271),
                       (44.847,-15.714),(47.155,-11.455),(49.746,-7.195)))
    tiles=u.buffer(.865,cap_style=2,join_style=3)
    g=(g|spur|tiles)-drive-sportgrounds
    b.solid(g,.032,Z-.032,'cement','ivwhite',False)
    b.plane(tiles,.126,'path')
    for i in range(1,6):
        box(b,A,i*8.,-3.66,.016,4.479,Z,.005,'stone')
    box(b,A,27.833,-1.412,55.19,.015,Z,.005,'stone')
    box(b,A,22.878,-5.907,45.308,.015,Z,.005,'stone')

def plaza():
    b=Body('济忆广场 · 活动场地',STREET,{'资料':'J1、JY1–JY3、G1、S1。铺装衔接、树位、展架跨度与竖牌顺序按照片推绘。'})
    paving(b)
    planting(b)
    lettering(b)
    gallery(b)
    screens(b)
    b.save()

def trees():
    # J1/01 and JY1/13 show mature trunks in the beds. The northern
    # crowns stand behind the screen in JY2/04,05. S1 confirms shade at
    # both ends. Keep the existing library roof visible beyond the west
    # trees, as in J1/01. Species, count and rotations are estimates.
    for k,x,y,z,t,w,h in [
        (2,46.38,-8.167,.212,4.61,1.18,1.188),
        (0,34.889,-8.36,.487,5.625,.992,1.089),
        (1,4.745,-9.3,.487,.366,1.092,1.01),
        (1,9.421,.024,.227,3.682,.786,.756),
        (0,15.081,.019,.227,5.46,.74,.759),
        (2,37.989,.473,.227,4.411,1.072,1.137),
        (1,20.843,-13.192,.021,1.72,1.21,1.152),
        (0,44.18,.774,.227,4.124,1.097,1.124)]:
        yield k,(A(x,y,z),t,(w,.976*w,h))

def furniture(poses):
    # Re-seat only the lamp formerly in the path at X38 and the bench
    # at its western approach. Do this after the campus scatter.
    for typ,from_xy,x,y,z in [('庭灯',(121.749,271.883),19.842,.079,.225),
                              ('座椅',(112.15,270.9),-.663,-1.649,Z)]:
        for j,(p,t,s) in enumerate(poses[typ]):
            if dist(p[:2],from_xy)<.045:poses[typ][j]=(A(x,y,z),t,s)

def views(camera):
    camera('559 济忆广场 · 树下立字',A(50.524,-6.191,1.708),A(45.12,-7.861,.732),0,23.41)
    camera('560 济忆广场 · 弧檐面包亭',A(18.788,-3.647,1.758),A(29.224,-7.713,1.719),0,34.65)
    camera('561 济忆广场 · 橙色连架',A(22.024,-1.9,1.754),A(21.757,-9.176,1.643),0,31.1)
    camera('562 济忆广场 · 球场边的展板',A(1.807,-3.233,1.754),A(10.211,-.934,1.444),0,33.4)
