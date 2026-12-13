"""37 spring trees along the planted median. JS1/1-5 and JS2.

The count follows the March 2023 report, the two row positions are inferred
from the planted strip and the square. This is an illustrative bloom state.
Only the lowest spray by the square is modelled at stamen scale.
"""
from arbor import *
from panlong import pl

palette("""
sakurabark=453733 sakuratwig=604536 sakurabark2=463d38 sakurawood=92735c
sakura_sprout2=887544 sakura_sprout=889043 sakura_vein=e69fa9 sakura_blush=f8cad2
sakura_heart=c1676a sakura_twig=7e4e3b sakura_stem=adac51 sakura_calyx=ca7975
sakura_bud=e990a6 sakura_anther=c28029 sakura_pollen=f3cc73 sakura_fine=fcf2df
sakura_style=c5ba66 sakura_lobe=f5dada sakura_edge=ffecee sakura_pale=fff7ee
crown_somei0=b28b82 crown_somei1=daa59f crown_somei2=e9c5be crown_somei3=f0d4d0 crown_somei4=f9ebe5
""")
PETALS=tuple('crown_somei'+str(i) for i in range(5))
AX=pl.t
# Fixed second tree carries the near branch. All others vary in height,
# yaw and crown span. The branch attaches below the first major split.
STEM=(-5.777,14.458)
TIP=(STEM[0]+2.946,STEM[1]-.429,1.741)

def in_strip(x,y):
    x-=pl.c[0];y-=pl.c[1]
    return abs(x*cos(AX)+y*sin(AX))<10.276 and -30.91<-x*sin(AX)+y*cos(AX)<90.95

def fork(b,p,q,r0,r1,phase,rng,mat='sakurabark',n=8,k=4):
    r=math.dist(p,q)
    v=[p]
    for j in range(1,k):
        t=j/k;h=t*(1-t)*4.
        d=tuple(x*(1-t)+t*y for x,y in zip(p,q))
        v.append(vec(d,phase+j*2.31,r*h*rng.uniform(.019,.079),r*h*rng.uniform(-.029,.053)))
    v.append(q)
    pipe(b,v,[r1+(r0-r1)*(1-i/k)**.8 for i in range(k+1)],mat,n)
    return v

def offsets(p,a,z,u,v,w=0.):
    """Horizontal basis, vertical inclination of corolla normal."""
    c=cos(a);s=sin(a);k=sqrt(1.-z*z)
    return (p[0]-s*u+c*(k*w-z*v),p[1]+c*u+s*(k*w-z*v),p[2]+k*v+z*w)

def floret(b,rng,p,base,R,mat=None):
    """Small folded rosette to catch light across each distant spray."""
    az=base+rng.uniform(-1.377,1.377);h=rng.uniform(-.93,.967)
    n=5
    q=rng.random()*6.28
    m=mat or rng.choice((PETALS[1],PETALS[2],PETALS[2],PETALS[3],PETALS[3],PETALS[4],PETALS[4],PETALS[4]))
    v=[p];f=[]
    for i in range(n):
        t=q+i*(2*pi/n)
        u=R*cos(t);d=R*sin(t)
        j=len(v)
        v.extend((offsets(p,az,h,.67*u+.401*d,.67*d-.401*u,.327*R),
                  offsets(p,az,h,u,d,R*rng.uniform(.236,.48)),
                  offsets(p,az,h,.67*u-.402*d,.67*d+.402*u,.297*R)))
        f.extend(((0,j,j+1),(0,j+1,j+2)))
    b.batch(v,f,m)

def spray(b,rng,points,d):
    for i in range(6):
        u=(i+.68)*.49
        j=min(2,int(u));t=u-j
        s=tuple(points[j][k]*(1.-t)+points[j+1][k]*t for k in range(3))
        a=d+i*2.38+rng.uniform(-.252,.252)
        q=vec(s,a,rng.uniform(.034,.104),rng.uniform(-.031,.056))
        fork(b,s,q,.0038,.0021,a+.28,rng,'sakuratwig',3,1)
        if rng.random()<.574:
            leaf(b,q,a,rng.uniform(.038,.077),.016,rng.uniform(-.16,1.61),rng.uniform(-.767,.585),rng.choice(['sakura_sprout','sakura_sprout2']))
        for k in range(rng.randrange(4,8)):
            phase=a+k*2.222
            p=vec(q,phase,rng.uniform(.005,.029),rng.uniform(-.023,.024))
            floret(b,rng,p,phase,rng.uniform(.020,.037))

def cherry(full):
    rng=random.Random(61393)
    b=Body('春樱'+(' · 枝叶' if full else ' · 简模'),ASSET)
    trunk=[(.0,.0,-.046),(.0,.0,.131),(.024,.009,.571),(.021,.003,.951),(.064,.037,1.241),(.113,.18,1.519),(.281,.194,1.861),(.487,.315,2.231)]
    pipe(b,trunk,[.268,.224,.178,.153,.138,.117,.092,.055],'sakurabark',16 if full else 8)
    if full:
        for j in range(9):
            t=j*2.388
            p=vec((0.,0.,.171),t,.078)
            q=vec((.0,.0,-.043),t,rng.uniform(.394,.623))
            pipe(b,[p,vec(p,t,.171,-.078),q],[.117,.075,.031],'sakurabark',7)
    for j in range(12):
        t=j*2.399+rng.uniform(-.156,.154)
        p=trunk[2+min(5,(j+1)//2)]
        # Low horizontal arms, then ascending leaders.
        h=.924+.174*j+rng.uniform(-.238,.369)
        l=1.884-.106*j+rng.uniform(-.291,.366)
        q=vec(p,t,l,h)
        if j<3 and q[2]<1.952:q=q[:2]+(1.952+rng.random()*.153,)
        axis=fork(b,p,q,.084 if j<5 else .063,.021,t-.656,rng,'sakurabark',10 if full else 5,5)
        if not full:
            m=q
            for i in range(3):
                u=vec(m,t+i*2.27,.941,.65*rng.random()+.54)
                oval(b,u,(1.02,.84,.912),list(PETALS),8,4,0,.273,rng)
            continue
        for i in range(6):
            start=axis[2+min(i,3)]
            d=t+(-1 if i%2 else 1)*rng.uniform(.179,1.289)
            y=vec(start,d,rng.uniform(.495,1.101),rng.uniform(.461,1.117))
            tw=fork(b,start,y,.036,.009,d,rng,'sakurabark2',6,4)
            for a in range(6):
                root=tw[(1,2,3,3,4,4)[a]]
                phi=d+2.4*a+rng.uniform(-.324,.45)
                end=vec(root,phi,rng.uniform(.263,.777),rng.uniform(.062,.758))
                points=fork(b,root,end,.00929,.00277,phi,rng,'sakuratwig',4,3)
                spray(b,rng,points,phi)
    # Scale all trees consistently with a roughly six metre mature silhouette.
    h=max(p[2] for p in b.v)
    b.v=[(x,y,z*(6.247/h if z>=1.2 else 1.)) for x,y,z in b.v]
    print('[Cherry]',full,len(b.v),len(b.f),'height',round(h,3),flush=True)
    return b.save((0.,0.,0.),True)

def placements():
    from relief import grade
    rng=random.Random(3017)
    rows=[]
    for sign,n in ((-1,19),(1,18)):
        for j in range(n):
            x=sign*(5.913+rng.uniform(-.197,.143)-.023*j)
            y=10.13+j*4.256+rng.uniform(-.194,.15)+(1.71 if sign>0 else 0.)
            s=rng.uniform(.872,1.073);t=rng.uniform(0,2*pi)
            wh=(s*rng.uniform(.92,1.09),s*rng.uniform(.92,1.101),s)
            if sign==-1 and j==1:x,y=STEM;t=AX;wh=(1.,1.,1.)
            X,Y=pl(x,y)
            rows.append(((X,Y,.017+max(0.,grade(X,Y)-.022)),t,wh))
    return rows
def row():
    pts=placements()
    detail=HI and '--draft' not in sys.argv
    cloud('樱花大道 · 37 株',GREEN+'/树木点位',pts,cherry(False),cherry(True)if detail else None)
    if detail:
        closeup()
        understorey()
def closeup():
    from spray import make
    make()
def flower(x=0,y=0,z=0):
    return pl(TIP[0]+x,TIP[1]+y,TIP[2]+z)
def views(camera):
    camera('386 樱花大道 · 草坪漫步',pl(-2.933,11.496,1.69),pl(.69,42.,2.883),0,38.388)
    cam=camera('387 春樱 · 花蕊与访客',flower(-.022,-.267,.026),flower(),0,78.)
    cam.data.clip_start=.011
    camera('388 樱花大道 · 林下回望',pl(-2.673,42.939,1.697),pl(2.3,.28,3.31),0,56.781)
    cam=camera('389 访花 · 翅脉与花粉',flower(.056,-.097,.059),flower(.0243,-.0087,.00355),0,98.1)
    cam.data.clip_start=.006
def sample(camera):
    views(camera)
    row()
    from relief import grade
    rng=random.Random(112)
    pts=[]
    for x,y,z,k,h,w,t,l in json.loads((ROOT/'source/trees.json').read_bytes()):
        if k!='camphor' or in_strip(x,y) or math.dist(pl(0,21),(x,y))>88.:continue
        pts.append(((x,y,z+max(0.,grade(x,y)-.022)),t,(h*.1*w,h*.1*w*rng.uniform(.85,1.08),h*.1)))
    cloud('香樟 · 街树',GREEN+'/树木点位',pts,prototype('camphor',0,False),prototype('camphor',0,True))

def fallen(high):
    """Small tufts of short grass, leaf litter and individual shed petals."""
    b=Body('落英 · '+('花瓣和嫩草' if high else '低模'),ASSET)
    rng=random.Random(1726)
    count=306 if high else 25
    colors=['sakura_tint','sakura_blush','sakura_edge','sakura_pale']
    for i in range(count):
        t=rng.random()*2*pi;r=1.32*sqrt(rng.random())
        x=r*cos(t);y=r*sin(t)
        scale=rng.uniform(.73,1.271)
        if not high:
            leaf(b,(x,y,.021),t,.066,.024,.263,.24,rng.choice(colors))
            continue
        if i<132:
            # Petals on the grass have a small curl at one end.
            a=rng.uniform(0,2*pi)
            p=(x,y,.018+rng.uniform(-.011,.022))
            u=vec(p,a,.0079*scale,rng.uniform(-.002,.004))
            q=vec(u,a,.0082*scale,.00157)
            b.batch([p,vec(u,a-1.571,.00552,.0013),vec(q,a-1.571,.00378,.0038),vec(q,a,.0012,.0013),vec(q,a+1.571,.00414,.0036),vec(u,a+1.571,.00565,.0016),u],
                    [(0,1,6),(6,1,2,3),(6,3,4,5),(6,5,0)],rng.choice(colors))
        if i%17==0:
            leaf(b,(x,y,.016),t,.065,.018,.127,.27,rng.choice(['sakura_sprout2','sakura_sprout','plbed']))
        for j in range(rng.randrange(3,7)):
            s=rng.random()*6.28
            p=(x,y,-.007);z=rng.uniform(.021,.052)
            a=vec(p,s,.006,z*.691)
            tip=vec(p,s,rng.uniform(.011,.029),z)
            b.batch([vec(p,s-1.57,.0032),vec(p,s+1.57,.0032),vec(a,s+1.57,.0026),vec(a,s-1.57,.0026),tip],[(0,1,2,3),(3,2,4)],rng.choice(['sakura_sprout','sakura_sprout2','blade_m2','blade_m3','blade_m1']))
    return b.save((0.,0.,0.),True)
def understorey():
    import wetland
    from relief import grade
    rng=random.Random(851)
    pts=[]
    for sign in [-1,1]:
        for j in range(57):
            for i in range(4):
                x=sign*(2.093+i*1.618+rng.uniform(-.75,.74))
                y=10.825+1.35*j+rng.uniform(-.72,.757)
                X,Y=pl(x,y)
                z=max(.008,grade(X,Y))
                s=rng.uniform(.78,1.21)
                pts.append(((X,Y,z),rng.random()*2*pi,(s,rng.uniform(.75,1.352),rng.uniform(.748,1.122))))
    cloud('樱花大道 · 落英',GREEN+'/近景草叶',pts,fallen(False),fallen(True),'地表叶片')
