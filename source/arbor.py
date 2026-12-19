"""Deterministic broadleaf, dawn redwood and waterside tree genera. Real branches and leaves."""
from scatter import *
TYPES={'camphor':('香樟',3,'trunk'),'plane':('悬铃木',3,'paleebark'),'maple':('槭树',2,'darkbark'),'dawn':('水杉',2,'trunk'),'cherry':('花樱',1,'trunk'),'willow':('垂柳',2,'darkbark'),'shrub':('花灌木',2,'trunk')}
COLORS={
 'camphor':['233e20','3e5b25','52712a','779339','93aa42'],
 'plane':['3d5422','607833','739039','829e44','98b454'],
 'maple':['3f451d','625c26','7f7433','a19844','c49f4f'],
 'dawn':['1b4529','2e6031','487733','678933','8eaa43'],
 'cherry':['474d26','698044','a18f68','dca896','f2d4c2'],
 'willow':['43511b','647c23','7f9932','97b443','acbe52'],
 'shrub':['263d1c','365421','46662c','69833b','84a348']}
for k,a in COLORS.items():
    for j,c in enumerate(a):PALETTE['crown_'+k+str(j)]=c
for c,col in {'trunk':'6c5542','darkbark':'51463a','paleebark':'7e7863'}.items():
    if c not in PALETTE:PALETTE[c]=col
def vec(p,yaw,r,h=0):
    return p[0]+r*cos(yaw),p[1]+r*sin(yaw),p[2]+h
def normalized(n):
    d=math.hypot(*n)
    if d<1.e-7:return (0.,0.,1.)
    return tuple(x/d for x in n)
def pipe(b,points,radii,m,n=7,close=True):
    """Rotating local frame around each point of a tapered woody stem."""
    vertices=[];faces=[]
    for i,(p,r) in enumerate(zip(points,radii)):
        a=points[max(i-1,0)];d=points[min(i+1,len(points)-1)]
        w=normalized((d[0]-a[0],d[1]-a[1],d[2]-a[2]))
        if i==0:ref=(1,0,0) if abs(w[0])<.83 else (0,1,0)
        side=normalized(cross(w,ref));ref=cross(side,w)
        for j in range(n):
            t=j*pi*2/n;uu=cos(t)*r;vv=sin(t)*r
            vertices.append((p[0]+ref[0]*uu+side[0]*vv,p[1]+ref[1]*uu+side[1]*vv,p[2]+ref[2]*uu+side[2]*vv))
            if i:
                k=(i-1)*n+j;l=(i-1)*n+(j+1)%n
                faces.append((k,l,l+n,k+n))
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    if close:faces.append(tuple(range(len(vertices)-n,len(vertices))))
    b.batch(vertices,faces,m)
def leaf(b,p,t,sz,w,rise,slope,m):
    """Bent lanceolate blade; the raised centre catches a narrow highlight."""
    c=cos(t);s=sin(t);x,y,z=p
    h=z+sz*rise
    v=sz*.54
    u=x+v*c;o=y+v*s
    k=z+sz*(.59*rise+.107)
    a=(u-s*w,o+c*w,k+w*slope)
    d=(u+s*w,o-c*w,k-w*slope)
    tip=(x+sz*c,y+sz*s,h)
    mid=(u,o,k+w*.17)
    b.batch((p,d,mid,a,tip),[(0,1,4,2),(0,2,4,3)],m)
def trunk(b,rng,kind,h,base,quality,collar=False):
    az=rng.random()*2*pi
    lean=rng.uniform(.125,.85)
    pts=[];r=[]
    for i,u in enumerate([-.012,.02,.116,.23,.32,.43,.54,.68,.82,.91,1.]):
        rr=base*(1-u)**.68*(1.65 if i==0 else 1.25 if i==1 else 1.)+.012
        t=az+sin(u*6.1)*.77
        pts.append((cos(t)*u*lean+.065*sin(u*12),sin(t)*u*lean+.13*sin(u*13),h*u))
        r.append(rr)
    m=TYPES[kind][2]
    if collar:
        from understorey import ribbed_stem
        # Consume the same seven root lengths before starting the crown.
        lengths = [rng.uniform(.38,.82) for j in range(7)] if quality else [.60]*7
        ribbed_stem(b,pts,r,az,lengths,quality)
    else:
        pipe(b,pts,r,m,13 if quality else 6)
    if quality and not collar:
        for j in range(7):
            t=az+pi*j*2/7
            f=rng.uniform(.38,.82)
            pipe(b,[(0,0,.53),vec((0.,0.,.107),t,.21),vec((0.,0.,-.047),t+.056,f)],[.111,.156,.035],m,6)
    def axis(z):
        for a,q in zip(pts,pts[1:]):
            if a[2]<=z<=q[2]:return lerp(a,q,(z-a[2])/(q[2]-a[2]))
        return pts[-1]
    return axis
def crown_colors(k):return ['crown_'+k+str(i) for i in range(5)]
def droop(b,p,rng,colors,t,amount):
    length=min(p[2]-.77,amount)
    n=max(4,int(length/.25))
    az=t+rng.uniform(-.7,.7)
    v=rng.uniform(.23,.76)
    pts=[]
    for j in range(n+1):
        u=j/n
        off=v*(1-math.exp(-u*7.1))+.12*sin(u*7)
        base=vec(p,az,off,-length*u+.235*sin(3.14*u))
        pts.append(base)
        if j==0:continue
        for k in range(5):
            t0=az+k*2.4+j*2.39
            q=lerp(pts[-2],base,rng.random())
            leaf(b,q,t0,rng.uniform(.086,.177),rng.uniform(.014,.038),rng.uniform(-1.6,-.47),rng.uniform(-1.7,1.7),colors[rng.choice((1,2,2,3,3,4))])
    pipe(b,pts,[.0081-.0052*j/n for j in range(n+1)],colors[0],3,False)
def broad(b,rng,k,var,quality):
    isw=k=='willow';isp=k=='plane';isg=k=='shrub'
    m=TYPES[k][2];cs=crown_colors(k)
    axis=trunk(b,rng,k,7.57 if not isg else 5.02,.243 if isp else .216 if not isg else .19,quality)
    count=16 if not isg else 12
    shift0=rng.uniform(0,2*pi)
    rmax={'camphor':4.01,'plane':4.19,'maple':4.17,'cherry':4.14,'willow':4.18,'shrub':6.22}[k]
    for j in range(count):
        u=(j+.25)/count
        angle0=shift0+j*2.39996+rng.uniform(-.235,.235)
        h0=(.52+3.9*u if isg else 2.12+5.31*u)+rng.uniform(-.17,.18)
        p=axis(h0)
        # Branch fans at changing elevations keep the upper canopy irregular.
        h1=(1.83+5.0*u if isg else 3.68+4.15*u)+rng.uniform(-.35,.37)
        h1=max(p[2]+.24,h1)
        spread=(rmax-1.02)*(.92+.14*sin(3.6*u))*math.sqrt(1-u**3.08)*rng.uniform(.74,1.06)
        if k=='camphor' and var==2:spread*=.89
        if isp and var==0:h1+=.39
        t=angle0
        p1=vec(p,t-.22,spread*.24,.5*(h1-p[2])+.1)
        p2=vec(p,t+.057,spread*.63,.76*(h1-p[2])+.17)
        p3=vec(p,t,spread,h1-p[2])
        rw=.134-.07*u
        pipe(b,[p,p1,p2,p3],[rw,rw*.74,rw*.61,.039],m,8 if quality else 4)
        if not quality:
            q=vec(p3,t,.21,.65)
            w=1.74 if not isg else 2.71
            oval(b,q,(w,w*.95,1.72 if not isg else 2.95),[cs[1],cs[2],cs[3]],6,4,t,.19,rng)
            if isw:oval(b,vec(p3,t,.65,-.84),(1.19,1.24,2.09),[cs[1],cs[2]],5,3,t,.19,rng)
            continue
        for f in range(5 if not isg else 4):
            base=lerp(p2,p3,.21+f*.191)
            v=t+(-1 if f%2==0 else 1)*rng.uniform(.83,1.84) if f!=4 else t+rng.uniform(-.44,.44)
            blen=rng.uniform(.78,1.33)*(1.43 if isg else 1.)
            dz=rng.uniform(.12,1.02)+u*.24
            p4=vec(base,v+.225,.54*blen,dz*.49+.12)
            p5=vec(base,v,blen,dz)
            pipe(b,[base,p4,p5],[.041,.029,.018],m,5)
            for g in range(4):
                v0=v+rng.uniform(-.47,.47)+(-1.15 if g==0 else 1.1 if g==1 else 0.1 if g==2 else 2.84)
                start=lerp(p4,p5,rng.uniform(.14,1.02))
                dl=rng.uniform(.47,.91)*(1.38 if isg else 1.)
                ze=rng.uniform(-.43,.62) if g<3 else rng.uniform(.47,.94)
                end=vec(start,v0,dl,ze)
                pipe(b,[start,end],[.019,.008],m,4)
                shade=0 if (j<8 and rng.random()<.64) else 1
                n=5 if not isg else 4
                for f0 in range(n):
                    pos=lerp(start,end,rng.uniform(.35,1.16))
                    v1=v0+f0*2.3999+rng.uniform(-.44,.44)
                    ampl=rng.uniform(.37,.68)*(1.46 if isg else 1.0)
                    ht=rng.uniform(-.34,.59)+(.15 if u>.7 else 0.)
                    tip=vec(pos,v1,ampl,ht)
                    pipe(b,[pos,tip],[.0078,.0025],m,3,False)
                    if isw and f0<2 and rng.random()>.32:
                        droop(b,tip,rng,cs,v1,rng.uniform(2.1,5.18))
                    for j0 in range(16 if not isg else 13):
                        q=lerp(pos,tip,(j0+rng.uniform(.1,.9))/16)
                        v2=v1+2.4*j0+rng.uniform(-.24,.24)
                        length=rng.uniform(.128,.267)*(1.22 if isp else 1.83 if isg else .876 if isw else .601 if k=='camphor' and var==3 else 1.02)
                        width=length*rng.uniform(.205,.445) if not isw else length*.141
                        col=cs[shade+rng.choice((0,1,1,1,2,2,2,3))]
                        if k=='cherry' and rng.random()<.54:col=cs[rng.choice([3,4,4])]
                        leaf(b,q,v2,length,width,rng.uniform(-.72,.85),rng.uniform(-1.27,1.27),col)
def redwood(b,rng,k,var,quality):
    m=TYPES[k][2];cs=crown_colors(k)
    axis=trunk(b,rng,k,9.88,.183,quality)
    n=68 if quality else 23
    for j in range(n):
        u=(j+.47)/n;h=1.64+8.1*u
        p=axis(h)
        az=j*2.39996+rng.uniform(-.31,.31)
        w=(.24+2.44*(1.-u)**.78)*rng.uniform(.64,1.08)
        if var==1:w*=.79
        d=vec(p,az,w*.54,rng.uniform(-.47,.045)*w*.41)
        e=vec(p,az-.051,w,rng.uniform(-.1,.39))
        pipe(b,[p,d,e],[.042-.025*u,.027-.014*u,.009],m,5)
        if not quality:
            oval(b,d,(w*.81,w*.68,.87),[cs[0],cs[2],cs[3]],6,4,az,.17,rng)
            continue
        for s in (-1,1):
            for i in range(8):
                xx=(i+.7)*.125
                q=lerp(p,d,2*xx) if xx<.5 else lerp(d,e,2*xx-1)
                v=az+s*rng.uniform(.52,1.36)
                r0=rng.uniform(.44,.77)*(1-u*.73)
                qq=vec(q,v,r0,rng.uniform(.14,.59))
                pipe(b,[q,qq],[.009,.0046],m,3,False)
                for j0 in range(15):
                    a=lerp(q,qq,(j0+.98)/15)
                    v1=v+s*(-1)**j0*rng.uniform(.75,1.79)
                    c=cs[rng.choice([1,1,2,2,3,4]) if u>.49 else rng.choice([0,1,1,2,3])]
                    leaf(b,a,v1,rng.uniform(.111,.33)*(1-u*.34),rng.uniform(.026,.074),rng.uniform(-.23,.92),rng.uniform(-1.,1.),c)
def avenue_conifer(b,rng,high):
    """Sparse tiered boughs and short shoots inferred from G1/31–32."""
    cs=['crown_pineway'+str(i) for i in range(5)]
    for name,value in zip(cs,('173c30','214a31','375d36','4b773d','739544')):
        PALETTE[name]=value
    axis=trunk(b,rng,'dawn',9.71,.172,high,collar=True)
    count=64 if high else 24
    for j in range(count):
        u=(j+.41)/count
        t=2.39997*j+rng.uniform(-.21,.21)
        h=2.55+7.12*u
        p=axis(h)
        length=(.268+2.1*(1.-u)**.62)*rng.uniform(.668,1.06)
        swell=rng.uniform(.16,.81)
        q=vec(p,t+.123,length*.46,swell*.28-.21*(1.-u))
        end=vec(q,t,length*.54,swell*.71)
        pipe(b,[p,q,end],[.053-.03*u,.027-.013*u,.009],'trunk',6 if high else 4)
        if not high:
            oval(b,end,(.83-.43*u,.731-.41*u,.736),[cs[1],cs[2],cs[3]],6,4,t,.18,rng)
            continue
        for i in range(12):
            f=(i+.3)/12
            root=lerp(p,q,f*2) if f<.5 else lerp(q,end,2*f-1)
            t1=t+(-1 if i%2 else 1)*rng.uniform(.38,1.37)
            arm=vec(root,t1,rng.uniform(.28,.74)*(1.-u*.57),rng.uniform(.151,.51))
            pipe(b,[root,arm],[.013,.0043],'trunk',4,False)
            for side in (-1,1):
                r=lerp(root,arm,rng.uniform(.48,.84))
                az=t1+side*rng.uniform(.65,1.3)
                bud=vec(r,az,rng.uniform(.07,.264),rng.uniform(.101,.298))
                pipe(b,[r,bud],[.004,.0023],'trunk',3,False)
                for m in range(15):
                    at=lerp(r,bud,(m+.41)/15)
                    angle=az+m*2.399+rng.uniform(-.25,.25)
                    leaf(b,at,angle,rng.uniform(.085,.202),rng.uniform(.011,.029),
                         rng.uniform(-.08,.968)+m*.032,rng.uniform(-1.3,1.3),
                         cs[rng.choice([0,1,1,2,2,3]) + (1 if u>.63 else 0)])

def island_tree(b,rng,high):
    """Single spreading crown over the inner clipped disc in JT3."""
    broad(b,rng,'camphor',3,high)
    # Raise the first boughs and keep the trunk visible from the south.
    b.v=[(x,y,z+.91*min(1.,max(0.,z/2.28))) for x,y,z in b.v]
    for i,v in enumerate(('524922','757028','898a27','b6ad3d','cbc75a')):
        PALETTE['crown_island'+str(i)]=v
    b.m=[m.replace('crown_camphor','crown_island') for m in b.m]

def pollard(b,rng,high):
    """Z1: recently pollarded plane trees, several swollen knuckles per scaffold."""
    m='paleebark'
    N=12 if high else 6
    def stem(points,*r):
        pipe(b,points,r,m,N,True)
    a=(.035,-.008,2.36)
    stem([(0,0,-.106),(-.01,.018,.155),(-.053,.02,1.43),a],.262,.183,.152,.176)
    for i in range(5):
        theta=(i+.138)*2*pi/5
        elbow=vec(a,theta,.467,rng.uniform(.358,.717))
        wrist=vec(elbow,theta+rng.uniform(-.531,.504),rng.uniform(.309,.72),.614)
        tip=vec(wrist,theta+.19,rng.uniform(.016,.211),rng.uniform(.34,.76))
        stem([a,elbow,wrist,tip],.119,.087,.079,.067)
        for j in range(3):
            az=theta+(j-1)*1.199+rng.uniform(-.38,.21)
            start=wrist if not j else tip
            mid=vec(start,az,rng.uniform(.152,.526),rng.uniform(.194,.641))
            end=vec(mid,az-.255,rng.uniform(.03,.181),rng.uniform(.116,.309))
            stem([start,mid,end],.053,.036,.051)
            if high:
                oval(b,end,(.078,.081,.095),[m],7,5,az,.13,rng)
                for s in range(3):
                    phi=az+s*2.094
                    p=vec(end,phi,.073,.12)
                    q=vec(p,phi,.118,rng.uniform(.117,.449))
                    pipe(b,[end,p,q],[.031,.019,.009],m,5)
                    if (s+j)%2==0:
                        pipe(b,[p,vec(q,phi-1.118,.234,-.087)],[.016,.006],m,5)
    for j in range(7 if high else 0):
        theta=j*2*pi/7
        stem([vec(a,theta,.102,-1.91),vec((0,0,.032),theta,.19),vec((0,0,-.033),theta,.472)],.074,.116,.051)

def prototype(k,var=0,high=True):
    label,n,m=TYPES[k]
    b=Body(label+str(var+1)+(' · 枝叶' if high else ' · 简模'),ASSET)
    rng=random.Random(1801+373*list(TYPES).index(k)+var)
    if k=='dawn' and var==2:avenue_conifer(b,rng,high)
    elif k=='plane' and var==3:pollard(b,rng,high)
    elif k=='camphor' and var==3:island_tree(b,rng,high)
    elif k=='dawn':redwood(b,rng,k,var,high)
    else:broad(b,rng,k,var,high)
    # Enforce the point inventory height for all crown variants.
    h=max(p[2] for p in b.v)
    b.v=[(x,y,z*10./h) for x,y,z in b.v]
    return b.save((0,0,0),True)
# S1 parking bays and F6/F9 open lawn and entrance paving at Jishi.
# Match the generated locations, not array indices or a wide clearing.
def jishi_opening(x,y,k,layer):
    return k=='camphor' and layer=='行道树' and (x,y) in {
        (-40.99,-242.86),(-42.33,-249.51),(-43.67,-256.16),
        (-44.92,-261.54),(-47.34,-267.87),(-49.76,-274.20),
        (-52.05,-279.28),(-31.00,-266.85),(-33.42,-273.19)}

def forest():
    from relief import grade
    import sakura
    from plan import STAR,circle,PG,kw
    from planted import zx,ny,zz
    from understorey import edge_pose, verge_details
    edge = []
    from shanying import open_grass
    records=json.loads((ROOT/'source/trees.json').read_text(encoding='utf8'))
    placements=collections.defaultdict(list)
    rng=random.Random(13289)
    for i,(x,y,z,k,h,w,t,layer) in enumerate(records):
        label,count,m=TYPES[k];var=rng.randrange(count)
        if LITE and k=='shrub' and i%3:continue
        if LITE or '--draft' in sys.argv:var=0
        width=h*.1*w*rng.uniform(.85,1.08)
        if jishi_opening(x,y,k,layer):continue  # after both random draws
        if k=='camphor' and layer=='行道树' and (x,y)==(-29.06,-259.09):
            # F9 trunk on the lawn north of the sign, within the S1 crown.
            x,y=-27.44,-255.87
            width*=.76
        if z<.12:z+=max(0.,grade(x,y)-.022)
        if dist((x,y),circle)<17.3:continue
        # S1, K1, K2. The apron and both rows of parking are open.
        # The small trees at the bend are broadleaves, not tall redwoods.
        if -134<x<-65 and 437<y<500:
            u=(x-kw.c[0])*kw.u+(y-kw.c[1])*kw.v
            v=(y-kw.c[1])*kw.u-(x-kw.c[0])*kw.v
            if 63<u<80 and 12<v<41:continue
            if 81<u<101 and 0<v<32.5:continue
        if k=='plane' and dist((x,y),PG(-34.63,-15.19))<.28:
            # The young crown is just at the edge of P2/33, leaving the
            # corner glazing visible. Keep it in the kerb planting band.
            x,y=PG(-31.24,-15.68)
            width*=.473;w*=.678;h*=.699
        # Low hedges at the entrance plaza in G1/51, not a continuous
        # avenue. Keep the full-height canopy on the two outer flanks.
        if -226<x<-200 and 311<y<321 and layer=='行道树':continue
        if k=='camphor' and -248<x<-239 and 314<y<315.:
            # Young crowns at the kerb, below the D4 facade lettering.
            scale=(6.137 if x>-244. else 7.052)/h
            h*=scale;width*=scale*.731;w*=.731
        if k=='camphor' and dist((x,y),(-225.23,294.9))<.35:
            # Retain the street tree, using a compact crown along sight line D4.
            width*=.53;w*=.54
        if k=='dawn' and dist((x,y),STAR.c)<31:
            # G1 shows the central trees entering the opening. The short
            # rows at the two ends stay below the underside of the deck.
            along=(y-STAR.c[1])*STAR.u-(x-STAR.c[0])*STAR.v
            transverse=(x-STAR.c[0])*STAR.u+(y-STAR.c[1])*STAR.v
            bank=(22.7,19.1,21.61) if transverse<0 else (11.36,13.45,20.67)
            height=bank[round(along/6.86)+1] if abs(along)<10 else h*1.39
            var=2
            spread=1.248 if abs(along)<10 else 1.122
            if 4.<abs(along)<10 and height>14.:
                # Tuck the three high corner crowns into the opening. Both
                # branch and proxy extents leave clearance from the glazing.
                x,y=STAR(transverse,along*.881)
                spread=.893
            width*=spread
            w*=spread*h/height
            h=height
        # Z1: pollarded kerb trees. S1: the opposite strip breaks at the
        # parking exit. The plants visible in the older Z2 banner are lower.
        if layer=='行道树' and -218<x<-45 and 302<y<470:
            u=(x-zx.c[0])*zx.u+(y-zx.c[1])*zx.v
            v=(y-zx.c[1])*zx.u-(x-zx.c[0])*zx.v
            if 113<v<125 and -34<u<-11:continue
            if (98<v<107 and 25<u<91) or (68<u<84 and 42<v<98):
                k,var='plane',3
                h=5.77+.47*sin(.79*u-.43*v)
                # Prototype height is ten model metres.
                w=1.831;width=.182*h
            elif 98<v<119 and -34<u<-7:
                scale=(4.446+.35*cos(u))/h
                h*=scale;width*=scale*.698;w*=.698
        # Leave the break opposite the drive in C10. There are still
        # trees on both flanks of the crossing, as indicated in S1.
        if -302<x<-222 and 416<y<516:
            u=(x-ny.c[0])*ny.u+(y-ny.c[1])*ny.v
            v=(y-ny.c[1])*ny.u-(x-ny.c[0])*ny.v
            if 74.0<u<78.8 and 25.0<v<32.4:continue
            if 74<u<78.8 and 34<v<40:
                width*=.645
                w*=.645
            # S1 places the tree belt behind the edge of the road. Keep
            # the openings between the individual crowns visible in C6.
            if 62<u<65 and -2<v<17:
                if v<0:u,v,h,width=63.96,-2.891,5.513,.303
                elif v<10:u,v,h,width=63.487,4.051,6.545,.304
                else:u,v,h,width=59.779,13.93,5.164,.281
                x,y=ny(u,v)
                w=width*10/h
            if 54<u<59 and 15<v<19:
                h=6.097;width=.336;w=.59
        # Y6, Y7 and S1. The corner is paved. The photogrammetric
        # gate view looks through a break in the planted strip.
        if -475<x<-267 and 314<y<484:
            u=(x-zz.c[0])*zz.u+(y-zz.c[1])*zz.v
            v=(y-zz.c[1])*zz.u-(x-zz.c[0])*zz.v
            if -58<u<-49 and 25<v<64:continue
            if -59<u<-53 and 7<v<25:
                scale=5.19/h
                h*=scale;width*=scale*.484;w*=.484
            if -45<u<47 and 53<v<61:continue
            if -15<u<16 and -61<v<-46:
                if -9<u<10 or v<-55:continue
                scale=5.36/h
                h*=scale;width*=scale*.648;w*=.648
        if -75<x<-15 and -106<y<-37 and open_grass(x,y):continue
        # SG1/SG3. Move the same three stems out of the revised eaves,
        # before their poses are emitted. Keep the local variation and RNG.
        if -520<x<-460 and 660<y<705:
            if k=='plane' and dist((x,y),(-509.43,680.9))<.08:x,y=-510.23,702.74
            if k=='camphor' and dist((x,y),(-468.42,699.88))<.08:x,y=-469.6,704.82
            if k=='camphor' and dist((x,y),(-486.43,703.4))<.08:
                w*=.91;width*=.91
        if k=='camphor' and dist((x,y),(568.01,-384.32))<.08:x,y=556.55,-389.08
        # The roadside crowns flank the roof but stay clear of its eaves.
        if k=='camphor' and layer=='行道树' and 573<x<591 and -422<y<-398:
            w*=.65;width*=.65
        if k=='camphor' and dist((x,y),(-449.85,699.1))<.08:
            w*=.74;width*=.74
        if sakura.in_strip(x,y):continue
        pose=((x,y,z),t,(h*.1*w,width,h*.1))
        if k=='willow':
            fitted=edge_pose(pose)
            if fitted:
                pose=fitted
                edge.append(pose)
        placements[k,var].append(pose)
    for x,y,z,t,w,h in [(55.36,15.21,.026,.318,.237,.447),(82.13,5.08,.031,.513,.591,.654),
                        (88.236,11.41,.127,1.176,.418,.559),(95.06,24.3,.032,.838,.53,.642),
                        (99.948,30.124,.037,-.31,.472,.537),(78.51,40.83,.039,.382,.442,.585)]:
        placements['camphor',2 if HI and '--draft' not in sys.argv else 0].append((kw(x,y,z),t,(w,w*.963,h)))
    # The east verge opens onto the forecourt shown in C1 and C10.
    # The three smaller crowns flank the sign without crossing the kerb.
    for i,(u,v,h,w) in enumerate([(61.57,29.458,5.824,.291),(61.62,32.987,3.971,.346),
                (54.625,36.943,3.904,.263),(54.593,32.443,4.681,.377),(46.942,30.41,6.831,.451),
                (49.436,66.112,5.03,.432),(54.416,67.957,6.164,.422),(58.672,64.267,5.752,.468),
                (61.768,68.345,7.098,.531),(51.635,72.271,5.211,.417),(53.635,78.73,7.112,.743),
                (61.929,28.184,6.523,.386),(60.878,26.934,5.821,.42)]):
        kind='maple' if i in (0,2,5) else 'camphor'
        placements[kind, i%2 if HI and '--draft' not in sys.argv else 0].append((ny(u,v,.087),i*1.658,(w,.966*w,h/10)))
    # The Y6 saplings are below the second window head.
    for j,u in enumerate([-40.421,-32.934,-25.87,-18.46,-11.016,-3.95,3.35,10.88,18.66,26.33,34.114,42.133]):
        h=.512+.075*cos(j*1.617)
        placements['plane',j%3 if HI and '--draft' not in sys.argv else 0].append((zz(u,45.373,.111),j*1.036,(.26,.238,h)))
    for j,v in enumerate([25.452,37.247,-27.816,-17.036,-7.245]):
        placements['maple',j%2 if HI and '--draft' not in sys.argv else 0].append((zz(-47.755,v,.122),v,(.272,.268,.496)))
    for j in range(7):
        for s in [-1,1]:
            h=.359+.061*sin(j*2.27+s)
            placements['camphor',j%3 if HI and '--draft' not in sys.argv else 0].append((zz(-16.083+j*5.703,s*9.012,9.857),j*3.901+s,(.459,.438,h)))
    placements['camphor',3].append(((*circle,.892),.69,(1.698,1.61,1.208)))
    from cultivation import yard_trees
    from nursery import new_trees
    for j,spot in [*yard_trees(),*new_trees()]:
        placements['camphor',j if HI and '--draft' not in sys.argv else 0].append(spot)
    from youyuan_yard import tree_poses
    for k,variant,spot in tree_poses():
        placements[k,variant if HI and '--draft' not in sys.argv else 0].append(spot)
    from jiyi import trees as plaza_trees
    for variant,spot in plaza_trees():
        placements['camphor',variant if HI and '--draft' not in sys.argv else 0].append(spot)
    for (k,v),pts in sorted(placements.items()):
        proxy=prototype(k,v,False)
        high=prototype(k,v,True) if HI and '--draft' not in sys.argv else None
        name=TYPES[k][0]+' '+str(v+1)+' · '+str(len(pts))+' 株'
        cloud(name,GREEN+'/树木点位',pts,proxy,high)
        print('[Tree]',name,stats['faces'],flush=True)
    sakura.row()
    if HI and '--draft' not in sys.argv:
        verge_details(edge)
if __name__=='__main__':forest();print(stats)
