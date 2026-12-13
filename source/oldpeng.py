"""The first generation of Pengyuan. P7/06-16, P8, S1 and D1.
Local origin on the west end wall. +x follows the spine of each house, -y is
the long front. PG2 bends with the road. PG5 is the higher detached block.
"""
from facade import *
from housing import rooftop_panel
from functools import lru_cache
palette("""
poauburn=84433e pobrick=8b4840 poport=793930 postonelace=c3b6a3 poivory=d4c8b6
poceramic=e4dece poochre=dda341 pogold=ffb13a pocopper=984f3d poetile=938676
poplint=9f7c66 poledge=ae9d81 podark=4b3933 pogray=554e4d pojamb=363638
poglass1=34404a poglass2=243442 poglass3=2b3944 poglass4=46555d poglass5=153042
pocurt1=bab7b6 pocurt2=a9b1b2 pocurt3=697581 pocurt4=485562 pogrille=484b4e
pobeige=afb3b4 powood=ad7655 pohoney=a57757 postep=91918c postucco=ede7db
""")
GROUP=LIFE+'/朋园 · 早期学生公寓'
PIDS={697909731:1,697909733:2,697909732:3,697909730:4,697909729:5}
@lru_cache(None)
def local(n):
    x,y,L,W,r=POLD[n];return Axis(PA(x,y),PA.t+r)
def warp(n,x,y,z=None):
    u=local(n)
    if n==2 and x>POLD_TURN:
        c=(x-POLD_TURN)/POLD_RAD
        return u(POLD_TURN+(POLD_RAD+y)*sin(c),(POLD_RAD+y)*cos(c)-POLD_RAD,z)
    return u(x,y,z)
def save(b,n):
    b.v=[warp(n,*p) for p in b.v]
    return b.save()
def pl(b,x,y,w,d,z,h,m):b.block((x,y),w,d,z,h,m)
def piece(b,u,x,y,w,d,z,h,m):b.block(u(x,y),w,d,z,h,m,u.t)
def window(b,u,x,y,l,z,h,seed,blade=False,columns=0,shades=True):
    """Face -y of a wall. Window opening, dark jamb, depth, fins, curtaining."""
    r=random.Random(int(531*seed+8454))
    piece(b,u,x,y+.012,l+.046,.132,z-.028,h+.048,'pojamb')
    if not HI:return
    n=max(1,columns or round(l/.88))
    for k in range(n):
        xx=x+l*((k+.5)/n-.5);w=l/n
        col='poglass'+str(r.choice([1,1,2,3,3,4,5]))
        piece(b,u,xx,y-.055,w-.046,.031,z+.037,h-.073,col)
        if shades and r.random()<.341:
            d=(1 if r.random()<.5 else -1)
            piece(b,u,xx+w*.269*d,y-.073,w*.337,.004,z+.05,h-.098,'pocurt'+str(r.choice([1,2,3,4])))
        if k:piece(b,u,xx-w*.5,y-.089,.052,.087,z+.02,h-.05,'pojamb')
    for dz in (.0,h):piece(b,u,x,y-.11,l+.097,.136,z+dz-.029,.054,'pojamb')
    if blade:piece(b,u,x,y-.187,l+.11,.414,z+h-.021,.267,'poochre')
def guard(b,u,x,y,l,z,h=.942):
    for d in [.076,h]:piece(b,u,x,y,l,.041,z+d,.036,'pogrille')
    n=round(l/(.131 if HI else .397))
    for j in range(n+1):
        w=.033 if j%6==0 else .017
        piece(b,u,x+l*(j/n-.5),y,w,w,z+.018,h,'pogrille')
def brick_side(b,n,u,length,floors,width,seed=1,col='pobrick'):
    """Offset loggias and patterned yellow sun-breakers behind a flush brick face."""
    for it in range(floors):
        z=.191+3.292*it
        for j in range(round(length/4.8)):
            for k in range(2):
                c=4.8*j+2.4*k+1.2
                s=seed+j*37+k*11+it*51
                high=((k+(it//2)+j+seed)%2==0 and (it+j)%3!=2)
                excluded=(k==1 and j%3==0 and it==4)
                openh=2.271 if high else 1.277
                bottom=.189 if high else .985
                w=2.144 if not excluded else 1.358
                depth=.184 if not high else .733
                wall=col if (it!=0 or n==2) else 'postonelace'
                # Real recessed openings. No extra wall plane across a window.
                for x in [c-1.2+(2.4-w)*.25,c+1.2-(2.4-w)*.25]:
                    piece(b,u,x,.43,(2.4-w)*.5,.86,z,3.292,wall)
                for h,rise in [(0.,bottom),(bottom+openh,3.292-bottom-openh)]:
                    piece(b,u,c,.43,w+.018,.86,z+h,rise,wall)
                piece(b,u,c,.914,2.4,.21,z,3.292,'podark')
                window(b,u,c,depth,w-.083,z+bottom+.033,openh-.079,s,columns=2)
                if high:
                    piece(b,u,c,.296,w,.684,z+bottom-.07,.082,'poledge')
                    guard(b,u,c,.083,w-.039,z+bottom+.011)
                    piece(b,u,c,-.081,w+.041,.297,z+bottom+openh-.037,.245,'pogold')
                if j%3==1 and k==1:piece(b,u,c+1.157,-.051,.063,.104,z,3.292,'poledge')
    for j in range(round(length/4.8)):
        piece(b,u,4.8*j+2.4,.21,4.8,.416,.032,.179,'poplint')
def wave_side(b,n,u,length,seed=1):
    """Undulating parapet, alternating ochre ledges and individual masonry piers."""
    cells=round(length/2.4)
    for j in range(cells):
        x0=j*2.4;c=x0+1.2
        for i in range(5):
            z=.191+i*3.292
            piece(b,u,c,1.249,2.406,.262,z,3.299,'pobrick')
            window(b,u,c,1.046,2.034,z+.192,2.362,j*16+i+seed,columns=3,shades=True)
            def profile(x):
                return -.208-.531*sin((x/14.4+i*.21)*2*pi+.79*seed)
            piece(b,u,x0,(1.293+profile(x0))*.5,.226,1.33-profile(x0),z,3.296,'pobrick')
            N=6 if HI else 2
            for k in range(N):
                x=x0+k*2.4/N;xx=x+2.4/N
                p,q=u(x,profile(x)),u(xx,profile(xx))
                b.band(p,q,.157,z-.131,1.167,'poivory',.029)
                b.band(p,q,.175,z+1.032,.068,'poledge',.025)
                b.band(p,q,.182,z-.143,.119,'postonelace',.036)
                b.face([(*p,z+.036),(*q,z+.036),u(xx,1.155,z+.036),u(x,1.155,z+.036)],'poledge')
                b.face([(*p,z-.12),u(x,1.155,z-.12),u(xx,1.155,z-.12),(*q,z-.12)],'poivory')
                if HI:
                    for f in [.16,.5,.84]:
                        px=x*(1-f)+xx*f;py=profile(px)-.079
                        piece(b,u,px,py,.009,.014,z+.001,1.013,'postonelace')
            if (j+i*2+seed)%4==0:
                p,q=u(c-.944,profile(c-.944)-.074),u(c+.944,profile(c+.944)-.074)
                b.band(p,q,.213,z+.254,.834,'poceramic')
                b.band(p,q,.411,z+.153,.181,'pogold',.056,.071)
                b.band(p,q,.245,z+1.06,.058,'pogray')
            elif HI:
                piece(b,u,c,profile(c)-.107,.47,.045,z+.251,.719,'poceramic')
        # Exposed basement-level screens beside the sunken square.
        if n==3 and x0+38.4>57.01:
            piece(b,u,c,.068,2.37,.166,-2.816,2.857,'poport')
            for k in range(15):piece(b,u,x0+.14+k*.151,-.061,.034,.041,-2.781,2.90,'pogrille')
        piece(b,u,c,.42,2.402,1.081,16.639,.391,'poivory')
    piece(b,u,length-.078,.338,.211,1.54,.19,16.774,'pobrick')
def rear(b,n,L,W):
    u=Axis((L,W*.5),pi);nb=round(L/2.4)
    for j in range(nb):
        x0=j*2.4;cx=x0+1.2
        edge=j==0 or j==nb-1
        piece(b,u,cx,.41,2.404,.796,.148,18.056,'pobrick' if not edge else 'poport')
        stair=((j+3)%15 in (0,1))or(j==round(nb*.5) and n!=2)
        for k in range(5):
            z=.191+k*3.292
            xx=cx+.06*sin(k+j)
            low=j%3==0 and k%2==1
            window(b,u,xx,-.045,.55 if stair else 2.079 if low else 1.43,z+(.424 if stair else .973),1.851 if stair else 1.256,662+7*k+18*j,False,1 if stair else 2)
            if (j+k)%4==0:piece(b,u,xx-.317,-.143,.536,.082,z+.934,1.304,'poceramic')
        if stair and j%2:
            piece(b,u,cx,-.066,.076,.143,.131,17.17,'poledge')
        if j%2==0:window(b,u,cx,-.041,1.472,17.124,.718,j,False,2)
        piece(b,u,cx,-.014,2.42,.13,18.2,.087,'pocopper')
def end_wall(b,n,right,L,W,red=False):
    # P8 construction photo shows an ochre brick end and thin horizontal lights on PG2.
    if n==2 and not right:
        u=Axis((0,0),-pi/2)
        piece(b,u,0.,.592,W,1.384,.145,18.787,'pobrick')
        for j in range(5):
            window(b,u,1.813,-.091,2.261,1.641+3.301*j,.612,j*5+245,columns=3,shades=False)
            window(b,u,-3.464,-.124,.588,1.11+3.301*j,1.297,501+j,columns=1)
        piece(b,u,0.,.617,W+.051,1.421,18.925,.088,'zinc')
        return
    # Folded pale gable; yellow edge and projecting brick cheeks.
    u=Axis((L,0),pi/2) if right else Axis((0,0),-pi/2)
    o=1 if right else -1
    r=W*.5
    for j in range(28):
        x=W*(j/28-.5);q=x+W/28
        def pt(v):return .557*cos(pi*v/W)**2-.058
        def top(v):return 17.211+2.787*smooth((o*v/r+.563)/1.22)
        p=u(x,pt(x));w=u(q,pt(q))
        b.face([(*p,.164),(*w,.164),(*w,top(q)),(*p,top(x))],'poivory')
        b.face([(*p,top(x)),(*w,top(q)),u(q,1.487,top(q)),u(x,1.487,top(x))],'postonelace')
        b.rod((*p,top(x)),(*w,top(q)),.064,'zinc',6)
    for j in range(6):
        z=.162+3.292*j
        if j==5:
            window(b,u,2.281*o,.098,.433,z+.314,1.496,519,False,1)
            continue
        for x,sz in ([(-2.116,.821),(-.911,.313),(.911,.841),(1.979,.344)] if red else [(-3.144,.711),(-.118,3.285),(2.544,.634)]):
            if (x<0 and j%2==0 and red)or (x>1.91 and j%2):continue
            inset=.557*cos(pi*x/W)**2-(.178 if sz>2 else .071)
            piece(b,u,x*o,inset+.176,sz+.068,.409,z+.891,1.402,'pojamb')
            window(b,u,x*o,inset-.028,sz,z+.931,1.321,393+j+int(100*x),False)
        for k in range(15):
            x=W*(k/15-.5);q=x+W/15
            b.band(u(x,pt(x)),u(q,pt(q)),.035,z+.034,.021,'poledge',.01)
    for s in [-1,1]:
        cc='pobrick'
        piece(b,u,(r-.113)*s,.611,.22,1.78,.139,(19.86 if s*o>0 else 17.09),cc)
    piece(b,u,0,.201,W,.71,.119,3.267,'pobrick')
    if red:window(b,u,1.429*o,-.194,2.612,.826,2.094,251)
    for s in (-1.,1.):
        piece(b,u,s*(r-.32),.555,.587,1.4,.201,16.852,'pobrick')
    for f in np.linspace(-r+.24,r-.24,22):
        piece(b,u,f,1.266,W/21.,.57,16.463,top(f)-16.491,'poivory')
def smooth(u):
    u=min(1.,max(0.,u));return u*u*(3.-2.*u)

def roof_family(b,n,L,W,redstart,redend):
    r=W/2
    # The public sections show a partial sixth floor. The higher, northern
    # edge folds down toward the balcony-side ledge. S1 outlines solar banks.
    for i in range(round(L/2.4)):
        x=i*2.4;cx=x+1.2
        front=redstart<=cx<redend
        pl(b,cx,0,2.41,W-2.41,.143,16.864,'postonelace')
        pl(b,cx,.334,2.412,W-.728,16.924,.265,'poivory')
        pl(b,cx,.338,2.4,W-.691,17.182,.156,'concrete')
        pl(b,cx,1.765,2.4,W*.632,17.217,.868,'pocopper')
        pl(b,cx,1.835,2.416,W*.637,18.085,.143,'roof')
        if front:pl(b,cx,-r+.151,2.401,.324,16.628,.681,'pobrick')
        pl(b,cx,-r+.132,2.426,.42,17.286,.058,'zinc')
        if (i+1)%2 or not HI:continue
        def panel(c,z,w,cols):
            rooftop_panel(b,Axis((cx-1.2,c)),0,0,4.663,w,z,.672,cols,'pvblue2' if i%5 else 'pvblue')
        if not front:
            panel(-4.762,17.329,3.793,4)
            panel(-.463,18.228,3.671,4)
            panel(4.003,18.228,3.966,4)
        else:
            panel(-4.927,17.328,3.314,4)
            if i%4==1:
                pl(b,cx-1.211,3.213,2.186,2.92,18.199,.773,'concrete')
                for j in range(9):pl(b,cx-2.212+j*.251,3.212,.134,2.807,18.97,.18,'zinc')
    for x in (redstart,redend):
        if .01<x<L-.01:
            pl(b,x,0.,.361,W+.369,.143,19.857,'poport')
            pl(b,x,0.,.398,W+.418,19.954,.046,'poledge')
            pl(b,x,.477,2.418,4.921,18.139,1.021,'postonelace')
            pl(b,x,.477,2.671,5.081,19.153,.096,'roof')
            for s in [-1,1]:
                for j in range(5):
                    pl(b,x+s*1.754,3.289+j*.511,1.839,.067,18.34,.52,'metal')
def expert(b,L,W):
    """PG5, P7/10. Alternating window groups registered on the north wall."""
    for side in [1,-1]:
        u=Axis((L*.5,-side*W/2),0. if side>0 else pi)
        piece(b,u,0,.36,L,.726,.135,27.738,'pobrick')
        for row in range(9):
            z=1.174+row*2.922
            if side<0:
                # Horizontal window endpoints in the 1000 px design photograph.
                bands=[(178,241),(353,545),(616,631),(740,802)] if row%2==0 else [(263,478),(515,545),(616,717)]
                if row==0:bands=[(183,237),(352,486),(617,646)]
                for k,(j,r) in enumerate(bands):
                    x=((j+r)*.5-490.5)*L/625
                    w=(r-j)*L/625
                    window(b,u,x,-.063,w,z,1.413,row*61+k+39,columns=max(1,round(w/1.35)),shades=False)
                    if w>3.21:
                        size=w*(.26 if row%2 else .29)
                        piece(b,u,x-w*.23,-.149,size,.094,z+.018,1.369,'poivory')
                        if row%2==0:piece(b,u,x+.072*w,-.138,w*.15,.091,z,.921,'poceramic')
            else:
                for j in range(4):
                    x=(j-1.5)*7.2
                    width=6.318 if (j+row)%3 else 5.36
                    window(b,u,x,-.064,width,z,1.456,871+4*j+row,columns=5,shades=False)
                    piece(b,u,x+(.973 if (j+row)%2 else -1.352),-.196,2.257,.087,z+.014,1.422,'poivory')
        if side<0:
            for x in [.589,11.228]:piece(b,u,x,-1.793,.244,.226,.177,3.059,'postonelace')
            piece(b,u,4.632,-1.141,17.626,2.437,3.147,.574,'poivory')
            window(b,u,1.492,-.037,5.558,.215,2.895,324,columns=4,shades=False)
            piece(b,u,4.572,-1.391,17.67,3.327,.078,.146,'postep')
        # Asymmetric straight cap between two standing brick planes.
        outline=[(-L/2,27.87),(-L/2+2.671,27.87),(-6.532,29.2),(L/2,29.2)]
        if side==1:outline=[(-x,q)for x,q in outline[::-1]]
        for (x,h0),(y,h1) in zip(outline,outline[1:]):
            b.face([u(x,0.,27.863),u(y,0.,27.863),u(y,0.,h1),u(x,0.,h0)],'pobrick')
            b.rod(u(x,0.,h0),u(y,0.,h1),.054,'poledge',8)
    pl(b,L*.5,0.,L-.68,W-.38,.129,26.912,'pobrick')
    pl(b,L*.5,0.,L-.11,W-.15,27.,.45,'roof')
    for right in [True,False]:
        u=Axis((L if right else 0.,0.),pi/2 if right else -pi/2)
        h=27.89 if right else 29.178
        piece(b,u,0,.291,W,.582,.141,h-.141,'pobrick')
        for k in range(9):
            z=1.194+k*2.922
            for x in ([1.157] if k%2 else [-2.94,1.129]):
                window(b,u,x,-.061,3.741,z,1.43,73+k,columns=3,shades=False)
                piece(b,u,x+.813,-.198,1.326,.078,z+.007,1.42,'poceramic')
    pl(b,15.,1.38,5.021,4.03,27.362,1.692,'poport')
    pl(b,15.,1.38,5.268,4.21,29.052,.136,'postonelace')
    for j in range(4):
        for k in range(2):
            if j in [1,2] and k==1:continue
            rooftop_panel(b,Axis((3.834+7.071*j,-3.696+k*7.02)),0.,0.,6.891,5.78,27.469,1.033,7,'pvblue')
def oldpeng(i):
    n=PIDS[i];b=body(i);b.group=GROUP
    x,y,L,W,g=POLD[n]
    if n==5:
        expert(b,L,W);save(b,n);return
    a0,z1={1:(38.4,67.2),2:(48.,105.6),3:(0.,38.4),4:(57.6,105.6)}[n]
    # P7/06 and /07 are seen from opposite ends. PG2's eastern bend is brick.

    wv=0. if a0>0 else z1
    wl=L-(z1-a0)
    brick_side(b,n,Axis((a0,-W/2)),z1-a0,5,W,n+3)
    wave_side(b,n,Axis((wv,-W/2)),wl,n)
    rear(b,n,L,W)
    roof_family(b,n,L,W,a0,z1)
    # Open a real recess between the two brick cheeks. Internal floor
    # slabs, core and end windows must stop behind the curved gable.
    def free_end(pt):
        x,y,z=pt
        if x<3.61:x=.875+x*.758
        elif x>L-3.61:x=L-.875+(x-L)*.758
        return (x,y,z)
    b.v=list(map(free_end,b.v))
    end_wall(b,n,False,L,W,a0==0.)
    end_wall(b,n,True,L,W,z1==L)

    p=a0 if a0>0 else z1
    # Recessed entry at the joint, brick and charcoal.
    pl(b,p,W/2+.888,5.079,2.192,3.109,.191,'poivory')
    pl(b,p,W/2+.887,5.21,2.316,3.272,.077,'zinc')
    window(b,Axis((p,W/2),pi),0.,-.226,4.224,.186,2.831,229+n,columns=5,shades=False)
    for s in [-1,1]:pl(b,p+2.216*s,W/2+1.787,.156,.156,.168,2.957,'pogrille')
    pl(b,p,W/2+.926,5.61,2.42,.085,.113,'postep')
    save(b,n)
def views(cam):
    def p(n,x,y,z):return warp(n,x,y,z)
    cam('295 朋园 · 五栋红砖公寓',PA(101.,-146.,114.849),PA(13.735,-1.245,5.811),0,33.444)
    cam('296 朋园五号 · 错位条窗',p(5,14.51,33.3,17.841),p(5,14.514,1.6,14.916),0,19.372)
    cam('297 朋园二号 · 顺路转弯',PA(24.512,-62.712,3.976),PA(10.832,-46.106,7.773),0,16.273)
    cam('298 朋园二号 · 波形挑台',p(2,32.197,-13.412,1.829),p(2,31.121,-6.764,7.818),0,16.216)
    cam('299 朋园 · 创业谷北立面',p(3,26.83,-21.48,-.317),p(3,43.713,-7.338,4.079),0,21.225)
    cam('300 朋园 · 西侧入口',PA(-72.175,-18.831,2.308),PA(-58.749,-11.172,7.233),0,14.358)
    cam('301 朋园四号 · 屋面光伏',p(4,-21.,-58.,59.415),p(4,46.,.06,10.672),0,34.751)
    cam('302 朋园三号 · 迎风的阳台',p(3,51.456,-11.242,9.481),p(3,65.148,-6.5,10.1),0,35.972)
