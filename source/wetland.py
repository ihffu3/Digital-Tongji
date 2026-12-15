"""Ground-cover foliage and the contact line of the water. See G1/08–12 and 79–80."""
from gardens import *
from relief import data,grade,build
palette("""
blade_m0=56692b blade_m1=67822e blade_m2=809834 blade_m3=96ab46 blade_m4=b4c466 blade_m5=4e7125
blade_r0=344f20 blade_r1=56712b blade_r2=728638 blade_r3=87973e blade_r4=a8a04e
blade_dry=d2b876 sedge=475526 willowroot=5a4c35 leafmoss=668839 frostseed=cbb17a
blackwet=454941 shale=757972 mudstone=9b856c washed=767064 darksand=585950
baseiron=3d4b46 crust=848674
""")
SUB=GREEN+'/岸边植物'
def grass_tile(index,detail):
    rng=random.Random(15298+index*18)
    b=Body('草甸原型 '+str(index)+(' · 单叶' if detail else ' · 预览'),GREEN)
    num=(1341 if index==1 else 1164) if detail else 7
    for k in range(num):
        t=rng.random()*pi*2;r=1.471*sqrt(rng.random())
        x=r*cos(t);y=r*sin(t)
        wind=.015+.017*sin(y*3.4+index+x*2.8)
        maxh=(.083+.031*sin(3*x+4*y+index))*(1.-.268*r*r)*([1.,.857,1.35][index%3])+.024
        z=-.054
        for i in range(rng.randint(2,5) if detail else 1):
            d=rng.random()*pi*2;dx=cos(d);dy=sin(d)
            h=maxh*rng.uniform(.436,1.244)
            xx=x+rng.uniform(-.021,.017)
            yy=y+rng.uniform(-.022,.016)
            width=rng.uniform(.0037,.0085)
            reach=h*rng.uniform(.27,.78)
            colors=[0,1,1,2,2,2,3,3,4,5]
            m='blade_m'+str(rng.choice(colors))
            a=(xx-width*dy,yy+width*dx,z)
            c=(xx+width*dy,yy-width*dx,z)
            mx=xx+dx*reach*.323+wind*.22;my=yy+dy*reach*.323
            u=(mx-width*dy*.68,my+width*dx*.68,h*.561)
            v=(mx+width*dy*.68,my-width*dx*.68,h*.561)
            tip=(xx+dx*reach+wind,yy+dy*reach,h)
            b.batch((a,c,v,u,tip),[(0,1,2,3),(3,2,4)],m)
    return b.save((0,0,0),True)
def ground_cover():
    build()
    if not HI:return
    ps=collections.defaultdict(list)
    rng=random.Random(808)
    from sakura import in_strip,pl
    from shanying import meadow, margins
    for xx,yy,th,sz in data()[1].tolist():
        k=rng.choices([0,1,2],[5,4,2])[0]
        sc=rng.uniform(.77,1.149)*(.91 if sz<.48 else 1.)
        if -71<xx<-30 and -105<yy<-58:xx,yy,sc=meadow(xx,yy,sz,sc)
        z=grade(xx,yy)
        if not in_strip(xx,yy):ps[k].append(((xx,yy,z+.004),th,(sz,sz,sc)))
    for k,pose in margins(grade):ps[k].append(pose)
    # Under the avenue the mown lawn continues to the far end. Fill the
    # exposed strip evenly and stop at the new circular stone forecourt.
    r=random.Random(2047)
    for row in range(48):
        for col in range(10):
            x=(col-4.5)*1.813+r.uniform(-.236,.247)
            y=10.207+row*1.617+r.uniform(-.237,.246)
            xx,yy=pl(x,y)
            k=r.choice((0,1,1))
            sz=r.uniform(.957,1.137)
            h=r.uniform(.537,.744)
            ps[k].append(((xx,yy,max(.012,grade(xx,yy)+.004)),r.random()*6.28,(sz,sz,h)))
    for i in range(3):
        cloud('林下与路旁草甸 · '+str(i+1),GREEN+'/近景草叶',ps[i],grass_tile(i,False),grass_tile(i,True),'地表叶片')
def reed(kind,detail):
    rng=random.Random(352+kind*831)
    b=Body('沿岸水草 '+str(kind+1)+(' · 细节' if detail else ' · 预览'),SUB)
    n=49 if detail else 7
    for j in range(n):
        x=rng.uniform(-.57,.57)
        d=.341*sqrt(1.02-(x/.57)**2)
        y=rng.uniform(-d,d)
        h=rng.uniform(.52,1.37) if kind==0 else rng.uniform(.32,.64) if kind==1 else rng.uniform(.12,.31)
        t=rng.uniform(-pi,pi)
        if kind==0:
            c=(x+.087*cos(t)+.085,y+.1*sin(t),h)
            pipe(b,[(x,y,-.14),(x,y,h*.316),c],[.008,.006,.0041],'sedge',5)
            if rng.random()<.36:
                if j%2:b.rod(c,(c[0]+.007,c[1],c[2]+.151),.017,'willowroot',6,.013)
                elif detail:
                    for k in range(5):
                        for m in range(3):
                            a=t+k*1.1+m*2.1
                            b.rod((c[0],c[1],h+k*.029),(c[0]+.039*cos(a)+.007,c[1]+.039*sin(a),h+k*.029+.079),.007,'frostseed',4,.0013)
        for i in range(rng.randint(4,8) if detail else 2):
            angle0=t+i*2.28
            dx=cos(angle0);dy=sin(angle0);twist=rng.uniform(-.74,.74)
            sz=h*rng.uniform(.511,1.127)
            stem=.07
            rise=rng.uniform(.63,1.14)
            W=rng.uniform(.017,.036) if kind<2 else rng.uniform(.009,.021)
            reach=sz*rng.uniform(.208,.606)
            bend=rng.uniform(.081,.56)
            len0=rng.uniform(.02,.53)*sz if kind==0 else 0.
            vs=[];fs=[]
            m='blade_dry' if rng.random()<.059 else 'blade_r'+str(rng.randint(0,4))
            for k in range(6):
                u=k/5
                r=reach*u**1.78
                X=x+dx*r+.038*sz*u;Y=y+dy*r
                Z=len0-.065+sz*(u*rise-bend*u*u*u)
                w=W*(1.021-u**1.813)
                v=angle0+u*twist
                vs.extend([(X-w*sin(v),Y+w*cos(v),Z),(X+w*sin(v),Y-w*cos(v),Z-.009*sin(u*pi))])
                if k:fs.append((2*k-2,2*k-1,2*k+1,2*k))
            b.smooth.extend(range(len(b.f),len(b.f)+len(fs)));b.batch(vs,fs,m)
    return b.save((0,0,0),True)
def stone(proto,high):
    b=Body('岸石 '+str(proto)+(' · 实体' if high else ' · 预览'),SUB)
    rng=random.Random(130+proto*214)
    for j in range([2,4,8][proto] if high else 1):
        x,y=(0,0) if j==0 else (rng.uniform(-.62,.62),rng.uniform(-.31,.27))
        a=Axis((x,y),rng.uniform(-.66,.661))
        r=.949 if j==0 else rng.uniform(.211,.581)
        h=rng.uniform(.61,.842)*r
        m=rng.choice(['washed','rockdark','mudstone','shale','darksand'])
        boulder(b,a,r,.7*r,h,-.331*r,m,10 if high else 5,[(0,.771),(.28*h,1.),(.64*h,.854),(h,.465)],rng.randrange(1489),.204)
    return b.save((0,0,0),True)
def margin(detail):
    b=Body('水线植被 · 蔓',SUB);rng=random.Random(251)
    for k in range(47 if detail else 8):
        u=rng.uniform(-.731,.731)
        n=rng.uniform(.08,.52);xx=rng.uniform(.18,.28)
        pts=[]
        for j in range(7):
            s=j/6
            p=(u+.03*sin(u*10+s*5),.18-(xx+.037)*min(1.,s*3.5),.002+.072*sin(s*.91*pi)-n*s)
            pts.append(p)
            for t in [pi*.18,-pi*.75]:
                leaf(b,p,t+rng.uniform(-.419,.54),rng.uniform(.056,.119),.034,rng.uniform(-.81,.11),.112,rng.choice(['leafmoss','blade_r0','blade_r2','blade_m1','leaf4']))
        if detail:pipe(b,pts,[.006]*7,'sedge',4)
    return b.save((0,0,0),True)
def wetlands():
    ground_cover()
    rng=random.Random(809616)
    beds=collections.defaultdict(list)
    loose=collections.defaultdict(list)
    ivy=[]
    # Avoid the main quays. Reeds in short irregular groups rather than a continuous belt.
    omit=union([footprints,pond.buffer(1.1),bridgeway.buffer(.36),ci_adjoining.buffer(.47),circ(libsq,38),
                rect((-161,85),34.,133.),strip((231.,-382.),(245.,-373.),7.),
                LineString(riverside).buffer(1.28),ci_adjoining.buffer(.46),site.boundary.buffer(2.)])
    human=union([roadsides,walk,aprons,visual_keep(),reserved])
    for ob in [omit,human,water]:shp.prepare(ob)
    b=Body('驳岸 · 分段压顶与水位线',GROUND)
    for gl in lines(water.boundary):
        if gl.length<7.1:continue
        n=max(4,round(gl.length/1.446))
        for j in range(n):
            d=(j+.5)*gl.length/n
            p=gl.interpolate(d).coords[0]
            if shp.contains_xy(omit,*p):continue
            t=direction(gl,d)
            if shp.contains_xy(water,*shift(p,.26,t+pi/2)):t+=pi
            a=Axis(p,t)
            x,y=p
            if not shp.contains_xy(water,*a(0,-.21)):continue
            natural=(x>62 and y<-44) or (x>412 and 352<y<506) or (x<-217 and -81<y<164) or (0<y<190 and x>-120)
            vary=sin(.187*x+.04*y)+.58*cos(.086*x-.151*y)+.315*sin(.51*x+.21*y)
            if 207<x<230 and -378<y<-335:vary+=.655
            if x<-257 and -38<y<43 and j%3:
                beds[2].append((a(0,-.206,-.727),t,(1.16,.776,1.383)))
            if HI:
                b.block(a(0,.143),.0156,.221,.161,.004,'blackwet',t)
                b.block(a(0,.012),.016,.045,-.736,.88,'crust',t)
            if natural and vary>.541 and rng.random()<.776:
                u=rng.uniform(.884,1.612);v=rng.uniform(.787,1.285)
                ivy.append((a(0,.0,.179),t,(u,1.,v)))
            if (natural and vary>.1 or vary>1.094) and not shp.contains_xy(human,*a(0,.4)):
                m=2 if vary<.45 else 1 if vary<.882 else 0
                for k in range(rng.randint(1,3 if m==0 else 2)):
                    p0=a(rng.uniform(-.652,.621),rng.uniform(-.802,-.176) if m<2 else rng.uniform(-.43,-.213))
                    w=rng.uniform(.681,1.375)
                    beds[m].append(((*p0,-.729),t+rng.uniform(-.38,.37),(w,rng.uniform(.81,1.17),rng.uniform(.766,1.238))))
            if natural and vary<-.748 and not shp.contains_xy(human,*a(0,1.39)) and rng.random()<.376:
                for k in range(rng.randint(1,4)):
                    u=rng.uniform(-.71,.68);v=rng.uniform(.366,1.543)
                    x1,y1=a(u,v)
                    sz=rng.uniform(.36,1.28)
                    loose[rng.randrange(3)].append(((x1,y1,.061+grade(x1,y1)),t+rng.uniform(-.48,.42),(sz,.77*sz,sz*rng.uniform(.49,.896))))
            if natural and vary<-.357 and vary>-1.27 and rng.random()<.36:
                sz=rng.uniform(.549,1.478)
                loose[rng.randrange(3)].append((a(0,-.326,-.764),t,(sz,.667*sz,.629*sz)))
    b.save()
    for k in range(3):
        cloud(['芦苇与香蒲','水生莎草','岸边水草'][k],SUB,beds[k],reed(k,False),reed(k,True) if HI else None,'岸边植物')
        cloud('自然驳岸 · '+str(k+1),GROUND+'/岸石',loose[k],stone(k,False),stone(k,True) if HI else None,'河石')
    cloud('护岸小藤蔓',SUB,ivy,margin(False),margin(True) if HI else None,'岸边植物')
    print('[Landscape] patches, reeds, rocks, ivy',len(data()[1]),sum(len(v) for v in beds.values()),sum(len(v) for v in loose.values()),len(ivy),flush=True)
def visual_keep():
    from artworks import keepclear
    return keepclear().buffer(.642)
if __name__=='__main__':
    wetlands();print(stats)
