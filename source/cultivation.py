"""Courtyard between Youyuan 9 and 10. U7 and U15 are two different plantings.

S1 constrains the strip of tree cover and the opposing fronts. The low-angle
views constrain the paving, sawtooth edging and the planting activities.
Bed lengths, species, exact plant positions and tools are illustrative.
"""
from facade import *
from scatter import oval,cloud
from planted import YU_AX
from arbor import pipe,vec,leaf

a=YU_AX[263922890]
BASE=LIFE+'/友园 9–10 · 中庭园路'
OLD=LIFE+'/友园 9–10 · 2025 花园'
NEW=LIFE+'/友园 9–10 · 2026 同耕小园'
U=Axis(a(9.761,34.19),a.t+pi*.5)
WEST=Axis(a(-9.754,34.21),a.t-pi*.5)
D=7.915
HALF=16.752
PAIRS=(U,WEST)
palette("""
gdpath=c2baaa gdpave=bdb6a6 gdpaver1=c6bca6 gdpaver2=c4b7a5 gdpaver3=b7ac9b
gdpaver4=d1c6af gdsoil=ad8d67 gddark=836748 gdclod=a28161 gdsand=b79874
gdedge1=d5c8a0 gdedge2=b4976f gdedge3=c8b38e gdedge4=ddcca7 gdstone=afa28b
gdmulch=684b34 gdtread=918879 gdjoint=695b49 gdlid=57504a gdiron=5b574c
gdsprig=78923c gdshade=385c27 gdvege=6d9836 gdvein=a2b74e gdleaf=a1ba4c
gdfern=436724 gdknot=c5b05b gdleafshade=305522 gdwaxy=628531 gdbroad=477428
gdmetal=747674 gdbrass=b28353 gdsteel=adac9d gdchestnut=9b6434 gdtimber=d79b5a
gdwood=dda668 gdpine=f0c592 gdmark=9b5f21 gdsign=f09c0a gdgold=ffd243
gdletters=36220b gdseal=ba3716 gdred=d40c20 gdbow=e91625 gdcrease=ab0a19
gdlight=fc5151 gdpot=ee7755 gdrim=ff8550 gdpotin=982816 gdtool=ed4d14
gdbag=297962 gdblue=238dbc gdrope=968767 gdseed=5a4427 gdseed2=dabb75
""")

def yard_trees():
    """Reuse the street-tree geometry, with a narrower multi-stem canopy."""
    rng=random.Random(76136)
    for j,y in enumerate([16.87,20.93,24.79,28.147,32.5,36.841,40.155,44.846,49.118,53.743]):
        s=rng.uniform(.598,.82)
        yield j%3,(a(rng.uniform(-.79,.78),y,.065),rng.random()*pi*2,(s*.888,s*.934,s))

def centre(k,y,side):
    return (-10.79,-1.8,9.366)[k]+1.226*sin(y*.849+(.035,.341,1.201)[k]+side*.487)
def path_distance(x,y,side):
    return min(abs(x-centre(k,y,side)) for k in range(3))
def terrain(x,y,side,ix=0,iy=0):
    ridge=.011*sin((y+.025*sin(x*1.808))*2*pi/.592)+.006*sin(2.*x-.697*y)
    p=.197+ridge+.00241*cos(x*6.55+y*7.21)
    return p
def brick(b,u,L,m,rng):
    # A fired brick set diagonally into the soil with its corner exposed.
    m0=rng.uniform(.269,.292);low=.152
    outline=[(-L*.5,low),(L*.5,low),(L*.5,.192),(.006,m0),(-L*.5,.192)]
    v=[u(x,y,z)for y in [-.066,.066]for x,z in outline]
    f=[tuple(range(5)),tuple(range(9,4,-1))]
    f.extend((j,j+5,(j+1)%5+5,(j+1)%5)for j in range(5))
    b.batch(v,f,m)
def path(b,u,k,side,rng):
    def center(y):return centre(k,y,side)
    vecs=[u(center(y),y)for y in np.linspace(0.,D,120)]
    axis=LineString(vecs)
    # Lay independent rows with the real direction of each turn.
    b.solid(Polygon([u(center(y)+s*.482,y)for s in [-1,1]for y in (np.linspace(0,D,100)if s<0 else np.linspace(D,0,100))]),.107,.069,'gdjoint')
    K=round(axis.length/.183)
    def centre_at(t):
        p=axis.interpolate(t)
        return -(p.x-u.c[0])*sin(u.t)+(p.y-u.c[1])*cos(u.t)
    for it in range(K):
        lo=centre_at(it*axis.length/K);hi=centre_at((it+1)*axis.length/K)
        for j in range(4):
            a0=lo+.0014;b0=hi-.0014;l=-.423+.2118*j;r=l+.208
            q=u.poly((center(a0)+l,a0),(center(a0)+r,a0),(center(b0)+r,b0),(center(b0)+l,b0))
            b.solid(q,.152,.029+rng.uniform(-.0013,.0011),rng.choice(['gdpaver1','gdpaver2','gdpaver3','gdpaver4']))
    for s in (-1,1):
        line=LineString([u(center(y)+s*.493,y)for y in np.linspace(0.,D,120)])
        N=round(line.length/.226)
        for j in range(N):
            p=line.interpolate(j*line.length/N);q=line.interpolate((j+1)*line.length/N)
            v=Axis(((p.x+q.x)/2,(p.y+q.y)/2),atan2(q.y-p.y,q.x-p.x))
            brick(b,v,p.distance(q)-.0038,'gdedge'+str(rng.choice([1,1,2,3,3,3,4])),rng)

def topsoil(b,u,side,rng):
    # Individual triangles follow the furrows. The soil stops at the edge
    # of the hard paving. Coarse stones sit on the same height function.
    K=340;J=87
    for zone in range(4):
        def ends(y):
            left=centre(zone-1,y,side)+.523 if zone>0 else -HALF+.116
            right=centre(zone,y,side)-.522 if zone<3 else HALF-.112
            return left,right
        cols=round(K*(ends(D/2)[1]-ends(D/2)[0])/31.51)
        pts=[];faces=[];mats=[]
        for row in range(J+1):
            for j in range(cols+1):
                y=.083+(D-.159)*(row+(rng.uniform(-.305,.305)if 0<row<J else 0.))/J
                x0,x1=ends(y)
                x=x0+(x1-x0)*(j+(rng.uniform(-.321,.321)if 0<j<cols else 0.))/cols
                z=terrain(x,y,side)+rng.uniform(-.0089,.0093)
                pts.append(u(x,y,z))
                if not j or not row:continue
                h=len(pts)-1
                ix=h-cols-2
                if rng.random()<.5:faces.extend(((ix,ix+1,h),(ix,h,h-1)))
                else:faces.extend(((ix,ix+1,h-1),(h-1,ix+1,h)))
        b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
        b.batch(pts,faces,'gdsoil')

def paving(rng):
    b=Body('友园 9–10 · 中庭与灌木带',BASE,{'依据':'S1、U7、U15','内容':'两侧宿舍与中央林带之间的曲线路径。苗圃间距、具体走向与数量为推绘。'})
    for s in [-1,1]:
        q=a.r(s*11.048,34.875,3.805,38.416)
        b.solid(q,.068,.056,'gdstone','gdpath')
    b.solid(a.r(.0,34.45,3.886,36.529),.035,.108,'gdjoint','gdmulch')
    for v in [15.347,52.78]:b.solid(a.r(0.,v,21.76,2.645),.036,.087,'gdstone','gdpath')
    for side,u in enumerate(PAIRS):
        b.solid(u.r(.0,D/2,2*HALF,D),.044,.109,'gdjoint','gdsoil')
        for s in (.041,D-.041):
            for j in range(42):
                x=(j-20.5)*(2*HALF/42)
                b.block(u(x,s),2*HALF/42-.0053,.111,.114,.109,'gdstone',u.t)
        for j in range(10):
            for s in [-HALF+.049,HALF-.049]:
                b.block(u(s,(j+.5)*D/10),.116,D/10-.005,.114,.106,'gdstone',u.t)
        for j in range(3):path(b,u,j,side,rng)
        for k in range(-9,10):
            b.block(u(1.76*k,-1.43),.0075,2.744,.1237,.0011,'gdtread',u.t)
        for x in (-13.658,-4.44,4.456,13.551):
            b.block(u(x,-.138),.634,.22,.122,.009,'gdjoint',u.t)
            for j in range(22):
                b.block(u(x+(j-10.5)*.028,-.138),.012,.195,.13,.005,'gdlid',u.t)
    # Slim drying rails beside the residential windows (U7/17, U15/04).
    for side,u in enumerate(PAIRS):
        for j,xc in enumerate([-13.729,-9.293,8.512,12.954]):
            y=-2.163
            for x in (xc-1.881,xc+1.881):
                b.cyl(u(x,y),.086,.11,.082,'gdlid',12)
                b.rod(u(x,y,.18),u(x,y,1.894),.026,'gdmetal',9)
                b.rod(u(x,y-.378,1.882),u(x,y+.378,1.882),.022,'gdmetal',8)
                for s in [-1,1]:b.rod(u(x,y,1.571),u(x,y+s*.28,1.878),.011,'gdsteel',6)
            for dy in [-.301,.301]:
                b.rod(u(xc-2.065,y+dy,1.914),u(xc+2.065,y+dy,1.914),.0163,'gdsteel',9)
            if j in (0,3):
                b.cyl(u(xc-1.18,y),.169,.129,.557,'gdlid',12)
                b.cyl(u(xc-1.18,y),.176,.621,.044,'gdmetal',12)
                b.cyl(u(xc-1.18,y),.137,.676,.017,'gdjoint',12)
    b.save()
    for side,u in enumerate(PAIRS):
        b=Body('友园 9–10 · 翻土与浅垄 '+str(side+1),BASE)
        topsoil(b,u,side,rng);b.save()

def old():
    from pocketparks import flowering
    rng=random.Random(4127)
    cols=['bloom_gold','bloom_lilac','bloom_rose','bloom_chalk','bloom_pink']
    points=collections.defaultdict(list)
    for side,u in enumerate(PAIRS):
        for i in range(76):
            for j in range(17):
                x=-16.39+i*.435+rng.uniform(-.04,.04);y=.35+.449*j+rng.uniform(-.052,.053)
                d=path_distance(x,y,side)
                if d<.745:continue
                t=int((sin(.63*x+y*.296)+1.)*.945+1.21*d+side)
                m=cols[t%5] if rng.random()>.239 else rng.choice(cols)
                h=rng.uniform(.723,.936)
                points[m].append((u(x,y,.179),rng.random()*2*pi,(h,h,h*rng.uniform(.625,.793))))
    for m,ps in points.items():cloud('友园 · 花畦 '+m,OLD,ps,flowering(m,False),flowering(m,True),'花草')
    b=Body('友园 9–10 · 花圃插牌',OLD)
    for side,u in enumerate(PAIRS):
        for j in range(3):
            x=centre(j,.56,side)+1.01
            v=Axis(u(x,.436),u.t+.073)
            b.block(v(),.027,.028,.17,.609,'gdwood',v.t)
            b.block(v(.0,-.027),.292,.027,.536,.171,'gdgold',v.t)
            for k in range(3):
                b.block(v(0,-.041),.188,.001,.58+k*.04,.0036,'gdmark',v.t)
                b.block(v(0,-.013),.177,.003,.58+k*.04,.0036,'gdmark',v.t)
    b.save()
def change(view):
    if not bpy:return
    for group,visible in ((OLD,int(view)in(323,324)),(NEW,int(view)not in(323,324))):
        g=bpy.data.collections.get(group.rsplit('/',1)[1])
        if g:
            g.hide_viewport=not visible;g.hide_render=not visible

def build():
    rng=random.Random(92454)
    paving(rng)
    old()
    growing(rng)
    event(rng)
    change(0)

def views(cam):
    def bed(n):
        cam(str(n)+(' 友园 · 共建花园' if n==323 else ' 同耕小园 · 向阳种植'),U(-4.983,5.786,1.232),U(-1.341,.641,.614),0,27.039)
    def overhead(n):
        cam(str(n)+(' 友园 · 花园与林带' if n==324 else ' 同耕小园 · 中庭全貌'),U(.01,-1.9,31.46),U(.01,9.8,.109),0,24.1)
    bed(323);overhead(324)
    cam('390 同耕小园 · 揭牌',U(.564,-3.379,1.169),U(.641,-.609,.939),0,31.6)
    overhead(391)
    c=cam('392 友园 · 向日葵幼苗',U(.283,-.42,.769),U(1.428,.558,.419),0,51.236);c.data.clip_start=.029
    c=cam('393 同耕小园 · 栽种用具',U(4.859,-2.521,1.087),U(3.456,-.641,.366),0,45.);c.data.clip_start=.038
    bed(394)
    cam('395 友园 · 曲折砖路',U(-2.727,-1.256,1.662),U(-1.417,3.86,.378),0,28.85)

def sprout(var,high):
    """Opposite early leaves followed by the first rough, toothed blades."""
    rng=random.Random(118+var*472)
    b=Body(('向日葵幼苗' if var<3 else '林带玉簪')+str(var)+(' · 细脉' if high else ' · 简化'),NEW)
    H=[.272,.35,.197,.244][var]
    def stem(z):
        return (.031*sin(6.81*z),.017*sin(5.248*z)-.056*z,z-.018)
    if var!=3:
        pipe(b,[stem(z*H)for z in (0,.2,.47,.815,1.)],[.0065,.0057,.0051,.0036,.0026],'gdvege',9 if high else 4)
    for j in range([9,11,7,12][var]):
        shr=var==3
        u=.315+.168*(j//2) if j<6 else .82+(j-6)*.045
        h=min(H*u,H*.99)
        s=stem(h) if not shr else vec((.0,.0,-.039),j*2.399,rng.uniform(.023,.064))
        t=(pi*j+(j//2)*1.473 if j<6 and not shr else j*2.399)+rng.uniform(-.141,.141)
        a=vec(s,t,.044 if not shr else .045,.026 if not shr else .066)
        r=rng.uniform(.105,.141)*(.39 if j<=1 else 1. if j<6 else .582 if j==6 else .341) if not shr else rng.uniform(.191,.396)
        w=r*(.239 if j<2 or shr else .43)
        m=(rng.choice(['gdleafshade','gdwaxy','gdbroad','gdfern']) if shr else
           rng.choice(['gdvege','gdfern','gdwaxy','gdbroad'])if j<6 else 'gdleaf')
        rise=rng.uniform(.05,.455)if not shr and j<6 else rng.uniform(.716,1.64)
        fall=.139 if shr else .313 if j<6 else .047
        if not high:
            leaf(b,s,t,r+.046,w,rise-fall,.29,m);continue
        pipe(b,[s,a],[.00261,.001346]if not shr else[.0061,.00454],'gdvege'if not shr else 'gdshade',6)
        bend=rng.uniform(-.467,.511);shift=rng.uniform(0,3.)
        def at(u,v=0.):
            mid=vec(a,t,r*u,r*(rise*u+.17*sin(u*pi)-fall*u**2))
            width=w*(.047+sin(u*pi)**.672)*(1.16-.375*u)
            main=vec(mid,t+pi/2,(v+u*u*bend*.278)*width,
                     width*(.266*v*v+v*bend+abs(v)**2*.111*sin(u*9.448+shift)))
            return main
        Nu=16 if not shr else 14;Nv=4
        p=[];fs=[]
        for k in range(Nu+1):
            for v in range(Nv+1):
                x=k/Nu;y=v*2/Nv-1.
                if abs(y)>.8:y*=1.+.08*(k%2)
                p.append(at(x,y))
                if v and k:
                    d=k*(Nv+1)+v
                    fs.append((d-Nv-2,d-1,d,d-Nv-1))
        b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
        b.batch(p,fs,m)
        if shr:continue
        pipe(b,[at(k/Nu)for k in range(Nu+1)],[.00139*(1-.86*k/Nu) for k in range(Nu+1)],'gdvein',5)
        if j>1 and j<8:
            for k in range(4):
                for side in (-1,1):
                    x=.124+.169*k
                    pipe(b,[at(x),at(x+.142,side*.392),at(x+.208,side*.777)],[.00059,.000421,.000132],'gdvein',3)
    return b.save((0.,0.,0.),True)

def dirt(hi):
    rng=random.Random(5111);b=Body('土粒 · '+('近处'if hi else'远处'),NEW)
    for j in range(54 if hi else 3):
        r=rng.random()**.571*.448
        p=vec((0,0,0),rng.random()*2*pi,r,rng.uniform(-.009,.004))
        scale=.0071+.0358*(rng.random()**2.93)
        oval(b,p,(scale,scale*rng.uniform(.471,1.05),scale*rng.uniform(.341,.815)),rng.choice(['gdclod','gdclod','gdsoil','gddark','gdsand']),6 if hi else 4,4 if hi else 3,rng.random()*5,.247,rng,False)
    return b.save((0.,0.,0.),True)

def growing(rng):
    pts=collections.defaultdict(list);clumps=[]
    for side,u in enumerate(PAIRS):
        for j in range(13):
            y0=.564+.578*j
            for k in range(54):
                x=-16.043+.607*k+rng.uniform(-.086,.083);y=y0+rng.uniform(-.042,.041)
                if path_distance(x,y,side)<.721:continue
                p=terrain(x,y,side)
                # Partially planted on the event day; keep several furrows open.
                if rng.random()<.405:continue
                if not side and -6<x<5.8 and y>1.7 and not (x<-.3 and j in (3,6,8)):continue
                m=rng.choices([0,1,2],[3,2,6])[0]
                f=rng.uniform(.451,1.)if side else rng.uniform(.431,.957)
                if y<.75 and not side and .721<x<3.2:continue
                pts[m].append((u(x,y,p-.006),rng.random()*2*pi,(f,f*rng.uniform(.844,1.14),f*rng.uniform(.789,1.117))))
        for j in range(9):
            y=.487+.868*j
            for k in range(37):
                x=-16.176+.892*k+rng.uniform(-.086,.081)
                if path_distance(x,y,side)<.876:continue
                f=rng.uniform(.863,1.127)
                clumps.append((u(x,y,terrain(x,y,side)-.004),rng.random()*2*pi,(f,f,f*.843)))
        for j in range(118):
            x=rng.uniform(-HALF+.11,HALF-.11)
            y=D+rng.uniform(.039,.958)
            f=rng.uniform(.557,1.148)
            pts[3].append((u(x,y,.167),rng.random()*2*pi,(f,f,f*.976)))
    for k,(x,y,sc)in enumerate([(.727,.573,.82),(1.429,.599,1.171),(2.084,.578,.988),(2.732,.576,.924)]):
        pts[1].append((U(x,y,terrain(x,y,0)-.004),k*.662+.446,(sc,sc,sc)))
    for j,v in pts.items():
        cloud('友园 · 沿阶幼苗 '+str(j),NEW,v,sprout(j,False),sprout(j,True),'花草')
    cloud('同耕小园 · 散土',NEW,clumps,dirt(False),dirt(True),'土粒')

def plank(b,u,p,q,w,d,m):
    # Rectangular cross-section in the plane of the easel.
    x,y,z=p;X,Y,Z=q
    sx=X-x;sz=Z-z;k=w*.5/math.hypot(sx,sz)
    basis=(sz*k,-sx*k)
    v=[u(x+s*basis[0],y+d*t/2,z+s*basis[1])for x,y,z in (p,q)for s,t in ((-1,-1),(1,-1),(1,1),(-1,1))]
    b.batch(v,[(j,(j+1)%4,(j+1)%4+4,j+4)for j in range(4)]+[(3,2,1,0),(4,5,6,7)],m)
def textile(b,f,L,W,m):
    v=[];fac=[]
    for i in range(L+1):
        for j in range(W+1):
            v.append(f(i/L,j*2/W-1))
            if i and j:
                k=i*(W+1)+j
                fac.append((k-W-2,k-1,k,k-W-1))
    b.smooth.extend(range(len(b.f),len(b.f)+len(fac)));b.batch(v,fac,m)
def ribbon(b,u):
    # Satin loops are independent folded strips in front of the plaque.
    for sign in [-1,1]:
        def sheet(t,h):
            return u(.038*sign+.044*h+.019*sin(t*5.+sign)+sign*.019*t,
                     .015+.016*cos(13.39*t+sign)+.018*cos(h*4.846+sign),
                     1.417-t*(.991+.037*sign)+h*.012+max(t-.943,0.)*abs(h)*.413)
        textile(b,sheet,36,8,'gdred')
    def band(t,h):
        phi=t*pi*2
        return u(.179*cos(phi)*(1.+.169*h),-.083+.092*sin(phi)-.022*h,1.401+.042*h+.019*sin(2*phi))
    textile(b,band,51,7,'gdcrease')
    for j in range(19):
        t=j*2.399;l=(.173-j*.005)
        def petal(s,h):
            radius=l*(.156+.844*sin(s*pi))
            vx=radius*cos(t)-.038*h*sin(t)
            vy=radius*sin(t)+.038*h*cos(t)
            return u(vx,-.063-j*.0045-.068*cos(s*pi)+.029*h*h-.014*sin(h*4.27),1.538+vy+.009*sin(h*5.73))
        textile(b,petal,18,7,('gdbow','gdred','gdlight','gdred','gdbow')[j%5])

def plaque(b):
    u=Axis(U(.652,-.817),U.t-.034)
    for sign in [-1,1]:
        plank(b,u,(sign*.317,-.048,.124),(sign*.131,.016,1.617),.031,.033,'gdpine')
        plank(b,u,(sign*.318,-.069,.124),(sign*.307,-.066,.169),.028,.006,'gdtimber')
        b.rod(u(sign*.206,-.043,1.057),u(sign*.206,-.066,1.057),.0085,'gdmetal',10)
    plank(b,u,(.0,.527,.125),(.0,.036,1.596),.032,.038,'gdwood')
    for h,w in ((.462,.55),(1.106,.428),(1.414,.341)):
        b.block(u(0.,.022),w,.032,h,.029,'gdwood',u.t)
    b.block(u(0.,-.058),.478,.142,1.106,.021,'gdpine',u.t)
    # Elliptical ochre sign. Only the readable title is transcribed.
    oval(b,u(0,-.044,1.259),(.244,.017,.141),'gdsign',64,28,u.t)
    for i in range(84):
        t=i*pi/42
        b.rod(u(.231*cos(t),-.052,1.259+.129*sin(t)),u(.231*cos(t+pi/42),-.052,1.259+.129*sin(t+pi/42)),.001764,'gdgold',5)
    text3('揭牌 · 同耕小园','同 耕 小 园',u(.002,-.065,1.266),u.t,.055,'gdletters',NEW,.0019)
    for s in [-1,1]:
        x=s*.188
        for j in range(9):
            t=j*2*pi/9
            oval(b,u(x+.019*cos(t),-.061,1.268+.019*sin(t)),(.008,.0027,.007),'gdseal'if s>0 else'gdgold',8,5,u.t)
        oval(b,u(x,-.063,1.268),(.012,.003,.012),'gdmark',9,6,u.t)
        for z in (1.207,1.193):
            b.block(u(.059*s,-.061),.105,.002,z,.0023,'gdmark',u.t)
    ribbon(b,u)
def pail(b,u):
    for r,h,m in [(.143,.002,'gdjoint'),(.137,.009,'gdpotin')]:
        b.cyl(u(0,0),r,.124,h,m,39)
    # Open rolled lip, hollow interior and a bowed wire handle.
    for j in range(48):
        def at(t,r,z):return u(r*cos(t),r*sin(t),z)
        t=j*pi/24;s=(j+1)*pi/24
        b.face([at(t,.132,.13),at(s,.132,.13),at(s,.168,.438),at(t,.168,.438)],'gdpot',True)
        b.face([at(s,.127,.133),at(t,.127,.133),at(t,.162,.438),at(s,.162,.438)],'gdpotin',True)
        b.rod(at(t,.165,.437),at(s,.165,.437),.0092,'gdrim',9)
        for z in (.39,.401):
            b.rod(at(t,.162,z),at(s,.162,z),.0036,'gdrim',5)
    for si in [-1,1]:
        oval(b,u(si*.163,0,.387),(.014,.028,.031),'gdrim',10,6,u.t)
    v=[]
    for k in range(22):
        t=(k/21)*pi
        v.append(u(.185*cos(t),-.104*sin(t),.387+.179*sin(t)))
    pipe(b,v,[.0033]*len(v),'gdmetal',6)
    pipe(b,v[8:14],[.0118]*6,'gdbag',10)

def tools(b):
    for i in range(7):
        u=Axis(U(2.713+.159*i,-.506-.054*cos(i*4.7)),U.t+.041*cos(i*2.848))
        b.rod(u(0.,-.142,.153),u(0.,.033,.153),.0196,'gdwood' if i%3 else 'gdtimber',12,.015)
        b.rod(u(0.,.032,.153),u(0.,.061,.153),.0147,'gdsteel',12)
        b.rod(u(0.,.059,.153),u(0.,.134,.153),.0068,'gdmetal',8)
        if i%2:
            for k in (-1,0,1):
                x=.032*k
                pipe(b,[u(0.,.102,.153),u(x,.139,.154),u(x,.196,.158),u(x,.221,.131)],[.004,.0046,.0038,.0022],'gdmetal',6)
        else:
            def blade(t,h):
                return u(h*.041*(.97-.583*t**5),.111+t*.159,.132+.02*h*h+.018*(1.-t)**3)
            textile(b,blade,13,8,'gdsteel')
    pail(b,Axis(U(4.089,-.552),U.t+.26))
    u=Axis(U(3.486,-.841),U.t+.313)
    # Bright dipper beside the nursery tools (U15/07).
    b.cyl(u(0.,0.),.067,.129,.013,'gdtool',28)
    for j in range(32):
        t=j*pi/16;s=(j+1)*pi/16
        v=[u(r*cos(f),r*sin(f),z)for f in [t,s]for r,z in [(.061,.134),(.084,.245)]]
        b.face([v[i]for i in [0,2,3,1]],'gdtool',True)
        b.rod(v[1],v[3],.0036,'gdrim',5)
    b.rod(u(-.076,0,.228),u(-.321,.0,.142),.012,'gdtool',8,.017)
    b.rod(u(-.185,0,.191),u(-.336,0.,.138),.016,'gdpotin',9,.019)
def event(rng):
    b=Body('友园 9–10 · 同耕小园启用布置',NEW,{'来源':'U15 · 2026 年 5 月 13 日，揭牌、向日葵种植活动。','说明':'牌架与工具只表现场景。题字小字只留刻线。'})
    plaque(b);tools(b);b.save()
