"""Three-dimensional feather tracts for the water birds at Jiading.

The surface is determined by the implicit ellipsoid union in organic.skin.
Before the seams are combined, the analytic hull also gives a polar support
for the wing lining. The fine down is attached to the final blended mesh.
Reference B1, photographs 11 and 14. Placement and flight-feather counts
are artistic estimates. Dimensions are in metres.
"""
from kit import *
palette("""
birdcover0=28272a birdcover1=302c2d birdcover2=342f2e birdcover3=403a36 birdcover4=46403c
birdcover5=514b46 birdcover6=5c5553 birdcover7=6d645e birdcover8=877971
birdrachis=615753 birdflight0=19181b birdflight1=211f24 birdflight2=262329 birdflight3=2b282d
birdneck0=201f26 birdneck1=26272a birdneck2=2d292a birdneck3=3c3434 birdneck4=483e3d
birdcovert=ece6df birdwhite0=d9d9d0 birdwhite1=e9e9df birdwhite2=f4f2e8 birdwhite3=fcf6f0
birdchick0=6c584a birdchick1=887361 birdchick2=a28a76 birdchick3=b59e88 birdchick4=c2af97
birdchick5=cebaa1 birdchick6=ddccb6 birdchick7=ebddcc birdchick8=f6edde
birdclaw=4b3e3a birdmask=453632 birdlip=79352a birdglaze=171211 birdlight=ffe2c4
birdnail=e09c9b billred=ce2b21 billrose=e04738 billdark=811e1b billivory=ffe5d8 billcoal=342e31
""")
def hull(sources):
    # Only the body and shoulders participate. Centres/axes are in metres.
    parts=[(x,y,z-.147,rx**-2,ry**-2,rz**-2) for x,y,z,rx,ry,rz,_ in sources if y>=0.]
    def point(x,u,d,s):
        v=cos(u);w=sin(u);edge=.002
        for xx,yy,zz,i,j,k in parts:
            a=v*v*j+w*w*k
            b=v*yy*j+w*zz*k
            c=(x-xx)**2*i+yy**2*j+zz**2*k-1
            h=b*b-a*c
            if h>0:edge=max(edge,(b+sqrt(h))/a)
        return (x,s*(edge+d)*v,.147+(edge+d)*w)
    return point
def insert(b,points,faces,tones):
    k=len(b.f)
    b.batch(points,faces,tones[0]);b.m[k:]=tones
    b.smooth.extend(range(k,k+len(faces)))
def wings(b,shapes,rng,dark):
    contact=hull(shapes)
    ps=[];fs=[];ms=[]
    # The tips of coverts overlap the roots of the following row. A curved
    # rim catches the light even when the bird is viewed against dark water.
    for side in (-1,1):
        for band in range(13 if dark else 8):
            t=band/(12 if dark else 7)
            phi=-.532+2.049*t
            nx=15 if band<7 else 12
            for k in range(nx):
                frac=(k+.5*(band%2))/nx
                start=.274-.619*frac-.042*(t-.236)+.027*(1.-t)*frac-.011*sin(4.3*frac+27.*t)
                length=(.081+.044*t+.016*frac)*rng.uniform(.922,1.116)
                rim=.128+.071*t
                base=phi+.182*frac-.124*sin(frac*pi)+rng.uniform(-.039,.039)
                layer=rng.uniform(-.0012,.0032)+.0037*t
                if dark:
                    color=rng.choice([1,1,1,2,2,3,3])-(1 if t<.2 else 0)
                    if k>7:color=max(1,color-1)
                    ink='birdcover'+str(color)
                    ink1='birdcover'+str(color+1)
                    edge='birdcover'+str(min(8,color+rng.choice([2,2,3])))
                else:
                    ink='birdwhite'+str(rng.choice([0,1,1,2]))
                    ink1='birdwhite2';edge='birdwhite3'
                off=len(ps)
                for j,(f,width) in enumerate([(0,.39),(.32,.842),(.63,1.),(.798,.953),(.876,.797),(.964,.602),(.999,.237)]):
                    u=base+(.101-.068*t)*f-.046*f*f
                    for i,v in enumerate([-1.,-.811,-.07,.13,.856,1.]):
                        x=start-length*f+.0072*v*v*f+.0023*sin(33*t+f*13.+v*17.2)
                        d=layer-.0024+.0072*sin(pi*.568*f)+.0081*f-.0021*abs(v)**1.7
                        ps.append(contact(x,u+width*v*rim,d,side))
                        if i and j:
                            a=len(ps)-1
                            q=(a-7,a-6,a,a-1)
                            fs.append(q if side<0 else q[::-1])
                            ms.append(edge if j==6 or i in (1,5)and j>=5 else ink1 if i==3 or i==1 and j>2 else ink)
    insert(b,ps,fs,ms)
    # The rear wing curves back on itself in overlapping tiers. It has a
    # round tip in profile instead of straight spikes along the silhouette.
    ps=[];fs=[];ms=[]
    for side in [-1,1]:
        for i in range(4 if dark else 3):
            for j in range(9):
                u=j/8.
                start=-.07-.079*i+.026*cos(u*pi)+rng.uniform(-.011,.011)
                sy=.032+.174*u-.009*i
                z0=.272-.07*u*u-.012*i
                rise=(.194-.061*u+.011*i)*rng.uniform(.707,1.211)if dark else .043
                length=rng.uniform(.123,.182)
                spread=rng.uniform(-.071,.029)
                bend=rng.uniform(.451,.951)
                w=rng.uniform(.031,.046)
                base=rng.choice(['birdflight0','birdflight1','birdflight1','birdflight2','birdflight3']) if dark else rng.choice(['birdwhite0','birdwhite1','birdwhite2'])
                rim=rng.choice(['birdcover2','birdcover3','birdcover5','birdcover6']) if dark else 'birdwhite3'
                mid=rng.choice(['birdcover1','birdcover2','birdcover3']) if dark else 'birdwhite1'
                if i==2 and j==8 and dark:base='birdcovert'
                points=[]
                for k,t in enumerate([0.,.219,.451,.582,.702,.79,.874,.928,.964,.99,1.]):
                    radius=w*(.611+.424*t)*sqrt(max(.0002,1.-max(0.,(t-.802)/.198)**2))
                    x=start-length*(t+bend*sin(pi*t)*.693)
                    z=z0+rise*(.24*t+.578*t*t+.282*sin(t*pi*.923))
                    for l,d in enumerate([-1.,-.783,-.049,.061,.817,1.]):
                        r=radius*d
                        yy=sy+spread*t+r+.008*sin(2.711*t+side*.47)
                        ps.append((x-r*.171+.0066*d*d,side*yy,z-.416*abs(r)+.136*r-.0099*d*sin(t*pi)))
                        if l==3:points.append(ps[-1])
                        if k and l:
                            a=len(ps)-1
                            q=(a-7,a-6,a,a-1)
                            fs.append(q if side<0 else q[::-1])
                            ms.append(rim if k==10 or k>7 and l in (1,5) else mid if l==3 else base)
                for k in [4,5,6,7]:b.rod(points[k],points[k+1],.00061,'quill' if dark else 'wingcream',4,.00053)
    insert(b,ps,fs,ms)
def fur(b,rng,chick,head,dark=True,pitch=-.42):
    """Follow the final skin mesh, avoiding the eyes, nares and bill."""
    # Called immediately after skin() on the otherwise empty body.
    pts=np.asarray(b.v,float)
    quads=np.asarray(b.f,dtype=int)
    cell=pts[quads]
    normal=np.cross(cell[:,2]-cell[:,0],cell[:,3]-cell[:,1])
    normal/=np.maximum(1.e-10,np.linalg.norm(normal,axis=1)[:,None])
    middle=cell.mean(axis=1)
    x,y,z=middle.T
    hx,hz=head
    # Shear the pile down around the bill and leave only the lids exposed.
    radius=.051 if chick else .0592 if dark else .072
    nearhead=((x-hx)**2+(z-hz)**2)<(radius*1.326)**2
    u=cos(pitch)*(x-hx)+sin(pitch)*(z-hz)
    v=-sin(pitch)*(x-hx)+cos(pitch)*(z-hz)
    lid=((u-.296*radius)**2+(v-.252*radius)**2)<(radius*.173)**2
    nose=(u>radius*.557)&(abs(v)<radius*.436)&(abs(y)<radius*.462)
    mask=(z>.006)&~(nearhead&(lid|nose))
    if not chick: mask&=(x>(.177-.049*np.cos(y*48.)+.024*np.sin(z*41.)))|(z>.31)|(x<-.501)|(z<.095)
    pick=np.flatnonzero(mask).tolist()
    count=20353 if chick else 16274 if dark else 4716
    # Shorter facial plumage is denser and tapers under the longer neck feathers.
    dense=np.flatnonzero(mask&nearhead).tolist()
    n=6068 if chick else 4201 if dark else 1743
    picks=np.asarray(rng.choices(pick,k=count)+rng.choices(dense,k=n))
    count+=n
    normal=normal[picks]
    rt=np.fromiter((rng.random() for _ in range(count*6)),float).reshape((6,count))
    def blend(p0,p1,weight):
        return p0+(p1-p0)*weight[:,None]
    p=blend(blend(cell[picks,0],cell[picks,1],rt[0]),blend(cell[picks,3],cell[picks,2],rt[0]),rt[1])
    x,y,z=p.T
    near=((x-hx)**2+(z-hz)**2)<(radius*1.292)**2
    is_beak=near&(x>hx-.007)&(z<hz+.022)
    direction=np.tile(np.array([-.734,0.,-.653]),(count,1))
    direction[:,1]=np.sign(y)*.182
    direction[near,2]=.145
    direction[near,0]=-1.07
    direction[:,0]+=rt[3]-.5;direction[:,1]+=(rt[4]-.5)*.875
    side=np.cross(direction,normal)
    side/=np.maximum(1.e-10,np.linalg.norm(side,axis=1)[:,None])
    tip=np.cross(normal,side)
    size=(.684+rt[2]*.634)*np.where(is_beak,.417,np.where(near,.516,1.))
    t=tip*(size*(.00596 if chick else .0169))[:,None]
    s=side*((.000501 if chick else .001724)*size)[:,None]
    h=normal*((.00661 if chick else .00237)*size)[:,None]
    base=p-normal*(.000477 if chick else .000573)
    end=p+t+h
    if chick:
        q=np.stack([base-s,base+s,p+t*.454+h*.63-s*.63,p+t*.444+h*.58+s*.731,end],axis=1)
    else:
        q=np.stack([base-s,base+s,p+t*.728+h-s*.907,p+t*.727+h+s*.817,end],axis=1)
    if chick:
        weight=np.clip((.091-z)*4.57+np.abs(y)*3.86+.048,0.,1.)
        weight=np.where(near,np.clip(.562-(z-hz)*10.022,.046,.891),weight)
        color=np.clip(np.floor(1.3+weight*5.821+rt[5]*2.417-1.173),0,8).astype(int)
        colors=[f'birdchick{i}'for i in color]
    elif dark:
        color=np.clip(np.floor(rt[5]*3.252+rt[2]-.76),0,4).astype(int)
        colors=[f'birdneck{i}'for i in color]
    else:
        color=np.clip(np.floor(rt[5]*4.02),0,3).astype(int)
        colors=[f'birdwhite{i}'for i in color]
    out=q.reshape(-1,3).tolist()
    frames=[]
    for i in range(0,5*count,5):frames.extend([(i,i+1,i+3,i+2),(i+2,i+3,i+4)])
    insert(b,out,frames,[m for m in colors for _ in range(2)])
