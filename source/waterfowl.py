"""Black swans, goslings, geese and mallards in the public garden scene.
Scale and poses based on G1, B1/10–14 and B2/03, with illustrative grouping.
The poses are free-standing meshes. X is forward, z=0 is the waterline.
"""
from scatter import *
from terrain import *
from arbor import pipe
from organic import skin
from plumage import wings,fur
FLOCK=STREET+'/集翔苑 · 水禽'
palette("""
feather0=18191e feather1=22212a feather2=27262a feather3=333133 feather4=454042 feather5=555054
redbeak=cd241d billend=e3cad1 nostril=372527 rediris=b13433 pupil=120e0e eyehigh=fff8ef
quill=524d4e down0=c0ad98 down1=deceb4 down2=ae9982 down3=f0e4cc down4=8e7764
beakgrey=665350 feathercream=eae8e1 wingcream=fcfbf0 winggray=ddd8c8 eyeorange=dd792d
mhead0=13473c mhead1=236154 mbody=675349 mbody2=7b6857 mneck=704337 mside=7a7779 mbill=ce9e26
wingblue=2d3a6c wingmark=efefe8
""")
def smooth_path(controls,steps=4):
    pts=[np.array(p,dtype=float) for p in controls];path=[]
    for i in range(len(pts)-1):
        p,q,r,s=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(len(pts)-1,i+2)]
        for j in range(steps):
            u=j/steps
            path.append(.5*(2*q+(r-p)*u+(2*p-5*q+4*r-s)*u*u+(3*q-p-3*r+s)*u**3))
    return path+[pts[-1]]
def loft(b,controls,materials,n=28,steps=4):
    """Feathered hull along a curved axis. x,z, half width, dorso-ventral half depth."""
    rings=smooth_path(controls,steps);pts=[];faces=[];mats=[]
    for j,(x,z,w,h) in enumerate(rings):
        dx,dz=(rings[min(j+1,len(rings)-1)]-rings[max(0,j-1)])[:2]
        length=max(.0001,hypot(dx,dz))
        for k in range(n):
            t=2*pi*k/n;c=h*cos(t)
            pts.append((x-c*dz/length,w*sin(t),z+c*dx/length))
            if j>0:
                a=(j-1)*n+k;d=(j-1)*n+(k+1)%n
                faces.append((a,a+n,d+n,d))
                m=materials(j/(len(rings)-1),t) if callable(materials) else materials
                mats.append(m)
    faces.append(tuple(range(n)))
    faces.append(tuple(range(len(pts)-1,len(pts)-1-n,-1)));mats.extend([mats[0],mats[-1]])
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)-2))
    b.batch(pts,faces,mats[0]);b.m[-len(mats):]=mats
def plume(b,p,length,w,rise,sgn,m,side=0,curl=.046):
    x,y,z=p
    pts=[];faces=[]
    for i in range(8):
        u=i/7;v=sin(pi*u**1.66)**.58*w+.0007
        for k in [-1,0,1]:
            pts.append((x-length*u+abs(k)*.002,
                        y+side*u+sgn*(k*v+.013*sin(u*pi)),
                        z+rise*u+curl*u**4+.0156*sin(pi*u)-abs(k)*v*.343-k*side*.284))
        if i>0:
            for k in range(2):
                a=i*3+k
                f=(a-3,a,a+1,a-2)
                faces.append(f if sgn<0 else f[::-1])
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    b.batch(pts,faces,m)
    b.rod(pts[-8],pts[-5],.00134,'quill' if 'feather' in m else m,4,.00061)
def face_details(b,c,R,pitch,beaklen,w,kind):
    x,z=c;dark=kind=='black';duck=kind=='mallard';chick=kind=='cygnet'
    d=R
    m='redbeak' if dark else 'beakgrey' if chick else 'mbill' if duck else 'eyeorange'
    def p(x0,z0):return (x+cos(pitch)*x0-sin(pitch)*z0,z+sin(pitch)*x0+cos(pitch)*z0)
    def skin(s,a):
        if dark:
            return 'billivory' if .731<s<.864 else 'birdnail' if s>.904 else 'billdark' if cos(a)<-.644 else 'billrose' if s<.358 else 'billred'
        return 'billcoal' if chick or duck and s>.807 else m
    controls=[(*p(d*.527,.002),w*.667,w*1.013),(*p(d*.85,.001),w*.86,w*.852),
              (*p(d*1.16,-.0011),w*.899,w*.576),(*p(d*.83+.541*beaklen,-.0023),w*.775,w*.467),
              (*p(d*.83+.806*beaklen,-.0041),w*.731,w*.422),(*p(d*.83+.924*beaklen,-.0061),w*.58,w*.37),
              (*p(d*.83+beaklen,-.0092),w*.17,w*.139)]
    loft(b,controls,skin,26,6)
    for s in [-1,1]:
        u,v=p(d*1.117,w*.274)
        oval(b,(u,w*.765*s,v),(d*.074,d*.035,d*.031),'nostril',12,6)
        sx,sz=p(d*.296,d*.252)
        y=s*d*(.905 if chick else .872 if dark else .877)
        oval(b,(sx,y*.982,sz),(d*.161,d*.073,d*.158),'birdmask' if chick else 'birdglaze',15,9)
        oval(b,(sx,y,sz),(d*.116,d*.074,d*.117),'rediris' if dark else 'pupil',16,10)
        oval(b,(sx,y*1.062,sz),(d*.072,d*.031,d*.081),'pupil',9,5)
        oval(b,(sx+d*.032,y*1.099,sz+d*.029),d*.017,'eyehigh',6,4)
        pts=[]
        for u in np.linspace(.0,.86,10):
            dx,dz=p(.88*d+u*beaklen,-w*.193-u*d*.03)
            pts.append((dx,s*w*(.892-u*.229),dz))
        pipe(b,pts,[d*.017]*len(pts),'nostril',4)
def adult(b,kind,variant,rng):
    dark=kind=='black'
    bird='feather3' if dark else 'feathercream'
    shade='feather2' if dark else 'winggray'
    main='feather1' if dark else 'wingcream'
    lumps=[(-.042,0,.093,.459,.245,.208,.031),(-.255,0,.114,.296,.202,.145,.034),
        (-.428,0,.117,.207,.094,.048,.035),(.236,0,.077,.181,.185,.191,.045)]
    for s in [-1,1]:
        lumps.append((-.093,.119*s,.167,.357,.146,.131,.018))
        lumps.append((-.232,.114*s,.189,.261,.139,.113,.022))
    body=lumps[:]
    if dark:
        controls=[(.218,.113,.155,.124),(.327,.23,.089,.113),(.282,.374,.062,.078),
                  (.22,.531,.05,.053),(.225,.683,.043,.044),(.283,.799,.042,.043),
                  (.37,.827,.041,.045),(.443,.784,.039,.041)]
        if variant%2:
            controls=[(.219,.118,.156,.115),(.32,.235,.107,.101),(.35,.337,.063,.068),
                      (.306,.477,.048,.052),(.264,.577,.044,.042),(.294,.672,.044,.042),
                      (.382,.728,.046,.045),(.49,.693,.044,.047),(.549,.602,.042,.041)]
        pitch=-1.323 if variant%2 else -.735
    else:
        controls=[(.231,.126,.126,.111),(.322,.225,.103,.09),(.303,.38,.064,.064),
                  (.279,.508,.055,.058),(.316,.62,.056,.06),(.374,.669,.051,.064),(.425,.661,.051,.058)]
        pitch=-.471 if variant%2 else -.211
    x,z=controls[-1][:2];r=.0592 if dark else .072
    # The neck flares into the breast. Round samples avoid a pinched shoulder.
    for px,pz,w,h in smooth_path(controls,6):
        lumps.append((px,0,pz,h,w,h*1.064,.0124))
    lumps.append((x,0,z,r*1.277,r*.937,r*1.042,.016))
    skin(b,lumps,.00972 if dark else .0122,'feather2' if dark else 'feathercream')
    fur(b,rng,False,(x,z),dark,pitch)
    face_details(b,(x,z),r,pitch,.101 if dark else .107,.0337 if dark else .0376,kind)
    wings(b,body,rng,dark)
def cygnet(b,rng,variant=0):
    # B1/11 and B1/14: warm grey back, cream cheek, dark bill and a buff crown.
    hx,hz,tilt=[(.122,.194,-.59),(.096,.249,-.136),(.131,.161,-.882)][variant%3]
    lumps=[(-.028,0,.053,.142,.096,.098,.016),(-.082,0,.079,.095,.094,.082,.013),
           (.049,0,.073,.078,.078,.072,.012),(.072,0,.093,.057,.059,.058,.012)]
    for t in np.linspace(0,1.,8):
        x=.071+(hx-.09)*t+.037*t-.009*sin(pi*t)
        z=.108+(hz-.108)*t
        lumps.append((x,0,z,.037,.036,.042,.008))
    lumps.append((hx,0,hz,.057,.051,.054,.007))
    skin(b,lumps,.00418,'birdchick4')
    fur(b,rng,True,(hx,hz),True,tilt)
    face_details(b,(hx,hz),.051,tilt,.046,.0154,'cygnet')
def mallard(b,rng,variant):
    oval(b,(0,0,.065),(.243,.139,.125),'mside' if not variant else 'mbody',23,12)
    for s in [-1,1]:
        oval(b,(-.081,.067*s,.114),(.185,.067,.087),'mbody2' if not variant else 'mbody',16,9)
        oval(b,(-.139,.107*s,.116),(.083,.028,.035),'wingmark',15,8)
        oval(b,(-.14,.112*s,.116),(.064,.03,.029),'wingblue',15,7)
    m='mhead0' if not variant else 'mbody2'
    loft(b,[(.053,.084,.095,.087),(.119,.152,.092,.083),(.134,.215,.058,.057),(.153,.263,.044,.052)],
       lambda t,a:m if t>.646 else 'wingmark' if t>.55 and not variant else 'mneck' if not variant else m,20,6)
    oval(b,(.163,0,.263),(.081,.062,.073),m,24,11)
    face_details(b,(.163,.261),.063,-.191,.063,.029,'mallard')
    for i in range(8):
        p=(-.189,rng.uniform(-.051,.051),rng.uniform(.077,.116))
        plume(b,p,rng.uniform(.094,.129),.019,.019,1,'feather1' if not variant else m,.01,.017)
def ripples(b,size,phase):
    # Broad, shallow ridges catch the reflected light around a displacement hull.
    for i in range(4):
        n=168
        r=(.413+i*.196)*size
        verts=[];faces=[]
        for j in range(n):
            t=2*pi*j/n
            w=(.746+.031*sin(3*t+i)+.017*sin(6*t-phase))
            for k,(u,h) in enumerate([(-.068,-.003),(-.031,.0024),(0.,.0095),(.049,.0018),(.123,-.003)]):
                q=r+u*size
                x=q*cos(t)-(i+1)*.112*size
                y=q*sin(t)*w
                z=h*(1-.158*i)*(.62+.43*sin(2*t+phase)**2)*size**.721
                verts.append((x,y,z))
                if k:
                    a=j*5+k;d=((j+1)%n)*5+k
                    faces.append((a-1,a,d,d-1))
        b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
        b.batch(verts,faces,'water')
def model(kind,j):
    rng=random.Random(3152+j*27)
    b=Body({'black':'黑天鹅','cygnet':'幼鸟','goose':'白鹅','mallard':'绿头鸭'}[kind]+' · 泳姿 '+str(j+1),FLOCK)
    if kind in ('black','goose'):
        adult(b,kind,j,rng)
        ripples(b,1.,j)
    elif kind=='cygnet':
        cygnet(b,rng,j)
        ripples(b,.302,.3)
    elif kind=='mallard':
        mallard(b,rng,j)
        ripples(b,.501,.816)
    return b.save((0,0,0),True)
def flock():
    # The number represents a scene, not a population estimate.
    cache={}
    birds=[
        ('black',0,267.51,-362.37,-148.,1.04),('black',1,270.66,-361.45,-159.,1.),
        ('cygnet',0,268.89,-362.64,-169.,.991),('cygnet',1,269.476,-362.289,-146.,.938),('cygnet',2,268.63,-361.914,-99.,.964),
        ('goose',1,269.404,-367.11,-119.,.832),('goose',0,271.506,-368.421,146.,.797),('goose',1,273.072,-368.33,-152.,.958),
        ('goose',0,285.11,-357.214,-85.,.844),('goose',0,287.621,-357.548,-112.,.765),
        ('mallard',0,265.613,-351.754,122.,1.04),('mallard',1,266.326,-352.527,131.,.974),
        ('mallard',0,272.966,-351.41,-56.,.971),('mallard',1,273.609,-351.951,-61.,.927),
        ('mallard',0,249.29,-328.28,55.,.927),('mallard',1,248.86,-329.83,68.,.985),
        ('mallard',1,226.818,-358.18,123.,.91),('mallard',0,226.17,-356.79,108.,1.055)]
    for n,(kind,j,x,y,theta,w) in enumerate(birds):
        if not water.covers(Point(x,y).buffer(1.43*w if kind not in ('mallard','cygnet') else .712)):continue
        if not (kind,j) in cache:cache[kind,j]=model(kind,j)
        name='集翔苑 · '+{'black':'黑天鹅','cygnet':'雏鸟','goose':'白鹅','mallard':'绿头鸭'}[kind]+str(n+1).zfill(2)
        ob=instance(cache[kind,j],FLOCK,name,(x,y,-.7198),radians(theta),(w,w,w))
        if ob:
            ob['参考']='G1 B1 B2 B7 · 济海水禽主题情景，三只幼鸟参考 2026 年 1 月报道。姿态、组合、位置示意。'
            ob['游速']=.163 if n<5 else .12
    print('[Shore] aquatic bird meshes',len(cache),flush=True)
if __name__=='__main__':
    flock()
    print(stats)
def views(camera):
    # Eye positions in metres. Narrow clipping near the bird silhouettes.
    for name,p,q,f in [
        ('380 济海 · 黑天鹅翼羽',(267.831,-364.531,-.102),(267.515,-362.475,-.312),39.338),
        ('381 集翔苑 · 雏鸟绒毛',(268.553,-363.302,-.487),(268.854,-362.669,-.608),48.294),
        ('382 屏岛 · 俯看水面',(267.117,-364.988,2.963),(268.971,-362.13,-.473),30.536)]:
        ob=camera(name,p,q,0,f)
        if ob:
            ob.data.clip_start=.037
            ob['依据']='B1、B2 与 B7。参考羽色和姿态，水面组合为情景示意。'
