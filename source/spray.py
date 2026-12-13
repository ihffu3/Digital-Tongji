"""Scale study of a low branch in the avenue. JS1/02: a pale blossom,
split petal tips, pink sepals, pollen and a visiting bee. Local dimensions
are in millimetres; species and placement of the animal are illustrative.
"""
from sakura import *
palette("""
insecteye=191518 insecthair=b88449 insectvelvet=5f3f22 insectdark=37261f
insectskin=272022 insectwing=d3c3ae insectgold=ce8542 insectcream=e3be84
insectwax=eda622 insectvein=876345 insectedge=b47c47 insecteyelet=eadbcb
sakura_silk=f2c6ca sakura_lip=fffdfe sakura_nerve=c9b35f sakura_tint=ffe1e4
sakura_cup=8d673a sakura_barkmark=9b806d sakura_green=a59836
""")
G=GREEN+'/树木点位'
def P(p):return flower(*(q*.001 for q in p))
def combine(p,a,r):
    return (p[0]+a[0]*r,p[1]+a[1]*r,p[2]+a[2]*r)
def line(b,points,r,m,n=5):
    if isinstance(r,(int,float)):r=[r]*len(points)
    pipe(b,list(map(P,points)),[q*.001 for q in r],m,n)
def bead(b,p,rad,m,n=10,h=6,roll=0):
    if isinstance(rad,(int,float)):rad=[rad]*3
    oval(b,P(p),tuple(q*.001 for q in rad),m,n,h,AX+roll)
def local(origin,normal):
    n=normalized(normal)
    u=normalized(cross((0,0,1),n))
    v=cross(n,u)
    def at(x=0.,y=0.,z=0.):
        return tuple(origin[d]+u[d]*x+v[d]*y+n[d]*z for d in range(3))
    return at

def open_bloom(b,rng,root,p,normal,size=1.,hero=False):
    at=local(p,normal)
    collar=at(0,0,-5.49*size);bud=at(0,0,-3.3*size)
    fix=tuple(root[i]*.448+collar[i]*.552+(-1.8 if i==2 else rng.uniform(-.88,.88)) for i in range(3))
    line(b,[root,fix,collar],[.61,.522,.576],'sakura_stem',8)
    line(b,[collar,bud,p],[.579,1.453*size,1.925*size],'sakura_calyx',11)
    offset=rng.uniform(0,6.28)
    bead(b,at(0,0,-.2),(2.156*size,2.156*size,1.35*size),'sakura_heart')
    for i in range(5):
        t=offset+i*2*pi/5+rng.uniform(-.068,.068)
        c=cos(t);s=sin(t)
        curl=rng.uniform(2.17,6.619)
        width=rng.uniform(.837,.99)
        phase=rng.uniform(-.503,.78)
        def surface(U,V,extra=0.):
            # Pinched base, cupped margins and two shallow terminal lobes.
            across=V*width*(.36+6.528*sin(U*2.305)**.918)
            L=U*(16.37+.61*phase-(1.61*abs(V)**3.87+3.255*abs(V)**7.9+1.84*max(0,1-abs(V)*2.977)**1.41)*U**4.1)
            H=(.129+curl*U+1.32*U*(1.-U)+.933*V*U+1.327*V**2*sin(U*2.81)+.278*sin(7.94*V+.78*U)*U**.61+1.317*U**3*sin(4.33*V+phase)+.05*sin(24.87*V+U+phase)*U**.8)+extra
            return at((L*c-across*s)*size,(L*s+across*c)*size,H*size)
        nu,nv=(14,22) if hero else (7,10)
        v=[P(surface(a/nu,2*d/nv-1.))for a in range(nu+1)for d in range(nv+1)]
        faces=[];mats=[]
        m=rng.choice(('sakura_pale','sakura_edge','sakura_lip','sakura_edge','sakura_pale'))
        for a in range(nu):
            for d in range(nv):
                j=a*(nv+1)+d
                faces.append((j,j+nv+1,j+nv+2,j+1))
                mats.append('sakura_blush'if a/nu<.09 else 'sakura_tint' if a/nu<.277 else m)
        b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
        b.batch(v,faces,m);b.m[-len(faces):]=mats
        if hero:
            for q in (-.65,-.38,0,.37,.655):
                line(b,[surface((a+1)/14,q*(.43+.049*a),.012) for a in range(11)],
                     [.041*(1.-a*.064)for a in range(11)],'sakura_silk',3)
        back=at(3.462*c,3.462*s,-1.367*size)
        b.batch([P(q)for q in (bud,at(c*2-s,2*s+c,-2.03),back,at(c*2+s,s*2-c,-2.03))],[(0,1,2,3)],'sakura_calyx')
    number=31 if hero else 18
    for j in range(number):
        phi=j*2.4
        c=cos(phi);s=sin(phi)
        rad=size*rng.uniform(2.06,6.007)
        z=size*(7.33-.516*rad+rng.uniform(-.717,.431))
        q=at(c*rad,s*rad,z)
        line(b,[at(c*1.309,s*1.309,.505),at(c*rad*.644,s*rad*.644,z*.507),q],
             [.103,.082,.062],'sakura_fine',5 if hero else 3)
        bead(b,q,(.278,.156,.175),rng.choice(['sakura_anther','sakura_anther','sakura_pollen']),7 if hero else 5,5 if hero else 3,phi)
    line(b,[at(),at(.21,.203,4.06*size),at(.192,.52,6.854*size)],[.353,.205,.183],'sakura_style',6)
    bead(b,at(.192,.52,6.85*size),.296,'sakura_pollen',7,5)

def bud(b,p,q,normal,size=1.):
    at=local(q,normal)
    collar=at(0,0,-5.72)
    line(b,[p,collar,q],[.612,.688,2.26*size],'sakura_stem',7)
    for i in range(5):
        a=i*1.256
        t=at(size*cos(a),size*sin(a),-.474)
        line(b,[collar,at(1.674*cos(a),1.674*sin(a),-3.119),t],[.473,.882,.812],'sakura_calyx',5)
        bead(b,at(1.216*size*cos(a),1.216*size*sin(a),1.27),(1.988*size,1.924*size,3.994*size),['sakura_bud','sakura_blush','sakura_edge'],10,6)

def twig(b,rng):
    # Main branch originates within the low trunk, then divides beyond the
    # canopy. The entire spray is visible from either side, including the stems.
    root=[(-2922,438, -795),(-2463,407,-335),(-2138,350,-214),(-1677,351,-123),(-1181,239,13),(-802,116,82),(-525,67,142),(-274,64,106),(-135,39,85),(-92,29,61),(-57,27,35),(-34,20,5),(-19,19,-6),(-2,12,-10),(12,9,-13),(42,9,-31),(73,26,-39),(116,47,-36)]
    line(b,root,[63,56,41,29,19,15,10,8.97,5.36,4.23,3.29,2.661,2.473,2.,1.88,1.377,1.024,.469],'sakurabark2',12)
    for j,p in enumerate(root[1:8]):
        for i in (-1,1):
            a=(j*1.832+.63*i)
            q=vec(p,a,rng.uniform(111,326),rng.uniform(74,434))
            r=vec(q,a+1.738,rng.uniform(78,193),rng.uniform(-14,166))
            line(b,[p,q,r],[10.-j,.89,1.036],'sakuratwig',7)
            for k in range(11):
                t=(k+.4)/11.
                s=tuple(q[h]*(1.-t)+t*r[h] for h in range(3))
                end=vec(s,k*2.417,rng.uniform(31.6,96.2),rng.uniform(-2,49.2))
                line(b,[s,end],[1.69,.643],'sakuratwig',4)
                for z in range(rng.randint(4,8)):
                    pp=vec(end,z*2.469,rng.uniform(4.2,18.9),rng.uniform(-14.,17.))
                    floret(b,rng,P(pp),z*2.241,rng.uniform(.013,.019))
    for j in range(8,len(root)-1):
        p=root[j]
        bead(b,p,(3.12,2.75,2.916),'sakuratwig',9,6)
        for sign in (-1,1):
            line(b,[p,combine(p,(1.,-.33,sign),4.1)],[2.16,.69],'sakura_cup',7)
        for k in range(7):
            t=rng.uniform(.02,.87)
            q=tuple(p[h]*(1.-t)+t*root[j+1][h]for h in range(3))
            r=(1.98-.132*(j-12))
            f=combine(q,(-.15,-1,.42),r)
            bead(b,f,(.49,.139,.176),'sakura_barkmark',6,3)
    # Three spurs and a cluster of buds behind the open flowers.
    line(b,[root[11],(-44,11,5),(-45,6,-2)],[1.84,1.33,.718],'sakuratwig',7)
    line(b,[root[10],(-57,24,16),(-68,36,13)],[1.69,1.18,.873],'sakuratwig',7)
    line(b,[root[13],(6,26,2),(7,41,17),(19,53,31),(39,66,51)],[2.11,1.92,1.38,1.17,.551],'sakuratwig',7)
    line(b,[root[15],(59,12,-18),(56,19,-3),(61,28,8)],[1.114,.943,.627,.471],'sakuratwig',7)
    for start,p,n,w,hero in [
        (root[10],(-48.,11.,39),(-.81,-1.,.35),.84,False),
        (root[11],(-25.,-3.,13.4),(.08,-1.,.12),1.039,True),
        (root[11],(-38.,4.,26),(.24,-.81,.63),.77,False),
        (root[11],(-9.,6.,25),(.62,-.39,.76),.932,False),
        ((-45,6,-2),(-52.,-17.,-5.),(-1.,-.53,-.33),.951,False),
        ((-45,6,-2),(-32.,-2.,-21.),(.46,-1.,-.57),.941,True),
        (root[12],(-11.,-6.,-15.),(-.16,-.58,-1.),.882,True),
        (root[12],(-.77,1.7,-7.8),(.263,-.926,.72),.832,True),
        (root[13],(17.,-.4,4.),(.72,-1.,-.224),1.138,True),
        (root[13],(14.,6.6,-29.),(.49,-.71,-.58),.988,False),
        (root[15],(38.,5.3,-12.),(.06,-1.,.18),1.053,True),
        (root[15],(53.,-12.,-23.),(.66,-.34,-.39),.77,False),
        ((7,41,17),(-1.,49.,38.),(-.882,-.27,.54),.92,False),
        ((19,53,31),(31.,34.,31.),(.66,-.93,.16),.92,False),
        ((39,66,51),(57.,64.,47.),(.97,.37,.6),1.054,False),
        ((61,28,8),(73.,12.,17.),(1.,-.587,.26),1.,False),
        ((-68,36,13),(-76.,28.,29.),(-.58,-.27,.83),1.12,False),
        ((-68,36,13),(-84.,25.,4.),(-.95,-.48,-.3),.906,False),
        (root[16],(83.,13.,-21.),(.55,-.17,.83),.992,False),
        (root[17],(125.,34.,-30.),(.99,-.35,.29),.85,False)]:
        open_bloom(b,rng,start,p,n,w,hero)
    for start,p,n,s in [(root[11],(-23.,8.,26.),(.46,-.21,.93),.868),(root[11],(-9.,21.,14.),(1.,.11,.51),1.06),(root[13],(4.,4.,-26.),(.45,-.31,-.71),.81),((61,28,8),(68.,21.,24.),(.36,-1.,.68),.893),(root[15],(61.,-2.,-15.),(.84,-.48,.36),.783),(root[16],(88.,23.,-38.),(.94,.04,-.02),1.03)]:
        bud(b,start,p,n,s)
    for start,angle,h in [(root[10],1.36,.33),(root[14],2.996,-1.1),((7,41,17),.593,1.291),(root[17],1.37,.65),((-45,6,-2),2.641,-.93),((61,28,8),.913,.51)]:
        t=angle+AX;p=P(start)
        leaf(b,p,t,.027,.00547,h,.497,'sakura_green')
        pipe(b,[p,vec(p,t,.01458,.027*(.589*h+.109)),vec(p,t,.027,.027*h)],[.00031,.00022,.00009],'sakura_nerve',5)

def make():
    rng=random.Random(94147)
    b=Body('低枝春樱 · 花萼与雄蕊',G,{'参考':'JS1/02，以照片中的花瓣、花丝和花萼为原型。枝位、花朵的数量和排列为艺术推绘。'})
    twig(b,rng);b.save()
    from visitor import insect
    b=Body('低枝春樱 · 采蜜',G,{'尺度':'参考 JS1/02 访花昆虫。外形、姿态与着花点为示意，并非物种鉴定。'})
    insect(b,rng);b.save()
