"""嘉定校史分馆周边. South houses: G1 photos 13–15 and H1 photo 07.
S1/OSM for north pair, modelled as smaller related houses. Rear walls inferred.
The two photo exhibition panels are editable 3D letters and geometric strips.
"""
from facade import *
from planted import houses,history_paths,history_lawn,HISTORY_C
from scatter import oval
palette("""
museumtrim=fcf8e9 museumboard=dcdcd3 museumsash=e9e3d5 museumslat=b9b6ab museumdark=433e39
asphalt0=3c3939 asphalt1=43403e asphalt2=363536 asphalt3=454341
redplinth=7e594c museumgold=b1914e hint=566d78 museumglass=283739 smokedglass=3d504b
posterblue=135293 posterwhite=eaeeed posterink=155a9a postersky=1773b7 posterwave=52a2dc
detailred=b64f3c museumstem=464035 hbush0=335225 hbush1=5a752d hbush2=637c34
""")
GROUP=EXTRA+'/校史分馆 · 同舟河南'
def window(b,p,t,z,width,height,bars=3,glass='museumglass'):
    u=Axis(p,t)
    b.block(u(0,-.019),width+.16,.091,z-.084,height+.185,'hint',t)
    b.block(u(0,-.082),width,.062,z,height,glass,t)
    for s in [-1,1]:
        b.block(u(s*(width+.063)*.5,-.119),.092,.128,z-.058,height+.143,'museumtrim',t)
    for high in (z-.1,z+height+.021):b.block(u(0,-.125),width+.217,.149,high,.097,'museumtrim',t)
    if HI:
        b.block(u(0,-.168),width+.269,.237,z-.123,.053,'museumsash',t)
        for j in range(1,bars):b.block(u(width*(j/bars-.5),-.128),.025,.058,z,height,'museumsash',t)
        for j in range(1,4):
            b.block(u(0,-.137),width,.063,z+height*j*.25,.062 if j==2 else .025,'museumsash',t)
def boards(b,g,z,top):
    b.solid(g,z,top-z,'museumboard')
    if not HI:return
    for p,q in edges(g,.4):
        for v in np.arange(z+.016,top-.014,.137):
            b.band(p,q,.017,v,.0151,'museumslat',.004,.009)
        b.block(p,.116,.132,z,top-z,'museumtrim',angle(p,q))
def pitched(b,ax,l,w,z,rise,front=False):
    x=l*.5;y=w*.5
    p,d,e,f=ax.pts((-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z))
    u,v=ax(-x,0,z+rise),ax(x,0,z+rise)
    b.face([p,f,e,d],'museumboard')
    b.face([p,u,f],'museumsash')
    b.face([d,e,v],'museumboard')
    b.rod(u,v,.088,'museumdark',8)
    rr=random.Random(int(l*7111))
    for s in [-1,1]:
        side=ax(-x,y*s,z);q=ax(x,y*s,z)
        b.band(side[:2],q[:2],.163,z-.149,.158,'museumtrim')
        b.rod(side,q,.061,'museumsash',9)
        N=max(1,round(w/.465)) if HI else 1
        for j in range(N):
            start=j/N;end=(j+1)/N
            c1=lerp(side,u,start);c2=lerp(q,v,start)
            c3=lerp(q,v,end);c4=lerp(side,u,end)
            b.face([c1,c2,c3,c4] if s<0 else [c4,c3,c2,c1],rr.choice(['asphalt0','asphalt0','asphalt1','asphalt3']))
            if HI:b.rod(c1,c2,.013,'asphalt2',5)
        for corner,peak,sg in [(side,u,-1),(q,v,1)]:
            for k in [-.031,-.119]:
                b.rod((*shift(corner[:2],sg*.012,ax.t),corner[2]+k),(*shift(peak[:2],sg*.012,ax.t),peak[2]+k),.083,'museumtrim',4)
        if HI and front:
            for h in np.arange(.078,rise-.01,.139):
                b.band(ax(x+.001,0),ax(x+.001,y*s*(1-h/rise)),.015,z+h,.024,'museumslat')
def portico(b,a,x0,x1,back,front,z,h):
    w=(x1-x0)*.5;mid=(x1+x0)*.5
    u=a(x0,front,z);v=a(x1,front,z);p=a(x0,back,z);q=a(x1,back,z)
    r=a(x0+h*1.98,back,z+h);s=a(x1-h*1.98,back,z+h)
    b.face([u,v,s,r],'asphalt0');b.face([u,r,p],'asphalt2');b.face([v,q,s],'asphalt1')
    b.face([u,p,q,v],'museumsash')
    b.block(a(mid,front),2*w,.182,z-.164,.171,'museumtrim',a.t)
    for i,j in [(u,r),(v,s)]:b.rod(i,j,.043,'asphalt2',6)
    for i,j in [(u,p),(v,q),(u,v)]:
        b.band(i[:2],j[:2],.137,z-.117,.145,'museumsash')
        b.rod(i,j,.059,'museumsash',9)
    if HI:
        for j in range(1,12):b.rod(lerp(u,r,j/12),lerp(v,s,j/12),.011,'asphalt2',4)
def boxwood(b,c,r,z):
    rng=random.Random(round(c[1]*-737))
    b.cyl(c,.059,z,.54,'museumstem',8)
    oval(b,(*c,z+.497),(r,r,.458),['hbush0','hbush1','hbush2'],15,9,0,.16,rng)
    if HI:
        for j in range(271):
            phase=rng.uniform(0,2*pi);v=rng.uniform(-.18,1.52)
            p=shift(c,r*cos(v),phase)
            u=Axis(p,phase);h=z+.572+.403*sin(v);q=rng.uniform(.041,.132)
            b.face([u(-q*.36,0,h),u(q*.128,-q*.447,h+.021),u(q,0,h+q*.462),u(q*.168,q*.382,h+.037)],rng.choice(['hbush0','hbush1','hbush2']))
def exhibition(b,a,colour):
    # Readable simplified information panels through the arched approach.
    x=3.58;y=-7.969
    b.block(a(x,y),7.26,.162,.103,3.26,'posterblue' if colour else 'posterwhite',a.t)
    if not HI:return
    ink='museumtrim' if colour else 'posterink'
    if colour:
        words=[('同舟共济  自强不息',2.607,.425),
               ('矢志不渝的爱国精神   同舟共济的团结精神',1.858,.278),
               ('自强不息的奋斗精神   严谨求实的科学精神',1.254,.278)]
    else:
        words=[('同济天下   心系家国、放眼天下的情怀',2.587,.267),
               ('崇尚科学   格物穷理、探求真知的执着',2.039,.267),
               ('创新引领   勇于突破、敢为人先的锐气',1.531,.267),
               ('追求卓越   争创一流、止于至善的信念',1.014,.267)]
    for s,z,sz in words:
        text3('校史分馆展板 · '+s[:4],s,a(x+.18,y-.086,z),a.t,sz,ink,GROUP,.003)
    text3('展板 · 抬头','同济大学',a(x-2.946,y-.086,2.933),a.t,.137,ink,GROUP,.003)
    for j in range(11):
        p=None
        for i in range(72):
            z=.419+.012*j+.173*sin(i*.079+j*.16+(.51 if colour else 0.))
            q=a(x-3.6+i*.1014,y-.093,z)
            if p:b.rod(p,q,.0082,'posterwave' if j>5 else 'postersky',4)
            p=q
def southern(b,a,colour):
    t=a.t
    ground=a.poly((-7.,-4.95),(-.037,-4.95),(-.037,-7.61),(6.964,-7.61),(6.964,4.29),(4.67,4.29),(4.67,6.849),(-7.,6.849))
    b.solid(ground.buffer(.102,join_style=2),.064,.683,'redplinth')
    b.solid(ground,.739,2.917,'oldbrick')
    b.solid(ground.buffer(.131,join_style=2),.688,.123,'stone')
    bodyshape=a.poly((-7.01,-4.95),(-6.13,-4.95),(-6.13,-5.317),(-3.342,-5.317),(-3.342,-4.95),
                     (.038,-4.95),(.038,-6.32),(4.821,-6.32),(4.821,-4.95),(6.971,-4.95),(6.971,5.93),(-7.01,5.93))
    boards(b,bodyshape,3.614,6.61)
    pitched(b,Axis(a(0,.49),t),14.872,11.81,6.61,2.761)
    # Main dormer, projecting upper bay and a small roof window
    front=Axis(a(2.416,-3.51),t+pi/2)
    gablefront=Axis(a(2.416,-3.49),t-pi/2)
    pitched(b,gablefront,6.271,5.837,6.585,1.911,True)
    for i in range(6):
        b.block(a(2.416,-6.681),.29,.046,7.348+i*.055,.026,'hint',t)
    for dx in [-.174,.174]:b.block(a(2.416+dx,-6.688),.038,.056,7.31,.418,'museumtrim',t)
    b.block(a(2.416,-6.687),.381,.064,7.71,.034,'museumsash',t)
    for j in range(10):
        zz=6.638+(j+1)*.182
        yp=-5.412+(j+1)*.3879
        b.block(a(-1.143,yp),.512,.403,zz+.021,.038,'metal' if j in (4,6) else 'smokedglass',t) if j in (4,5,6) else None
    # Low porch roof, boxed eaves, independent drops and square porch posts
    portico(b,a,-7.53,.36,-4.51,-7.696,3.578,.984)
    portico(b,a,-.332,7.282,-4.924,-7.964,3.527,.879)
    b.block(a(-3.523,-6.273),7.088,2.631,.103,.583,'oldbrick',t)
    b.block(a(-3.523,-6.273),7.244,2.738,.686,.096,'redplinth',t)
    for x in [-6.985,-4.71,-2.346,-.029]:
        b.block(a(x,-7.44),.162,.163,.763,2.72,'museumtrim',t)
        for z in [.758,3.286,3.403]:b.block(a(x,-7.44),.231,.24,z,.096,'museumsash',t)
    for z in [.791,1.421]:b.block(a(-4.69,-7.434),4.591,.093,z,.079,'museumtrim',t)
    for x in np.arange(-6.887,-2.37,.164):b.block(a(x,-7.439),.047,.063,.86,.579,'museumsash',t)
    for x,y in [(-7.,-5.187),(-4.81,-7.685),(-.143,-7.863),(7.042,-7.828),(-6.944,6.22)]:
        b.cyl(a(x,y),.047,.353,3.224,'museumsash',9)
        b.rod(a(x,y,.353),a(x,y-.21,.183),.046,'museumsash',7)
    for j in range(4):
        b.block(a(-1.107,-8.813+j*.344),1.67,.348,.097,.171*(j+1),'redplinth',t)
    for x in (-2.341,.056):
        b.block(a(x,-8.293),.783,.755,.112,.522,'oldbrick',t)
        boxwood(b,a(x,-8.291),.529,.646)
    # Broken transom windows and glazed entry
    for x in (-5.56,-3.374):window(b,a(x,-4.95),t,1.5,.976,1.666)
    b.block(a(-1.162,-5.046),1.252,.158,.807,2.286,'museumtrim',t)
    b.block(a(-1.162,-5.147),1.078,.081,.81,2.193,'museumdark',t)
    b.block(a(-1.151,-5.19),.831,.021,1.378,1.441,'museumglass',t)
    b.cyl(a(-1.988,-5.317),.093,2.632,.217,'lamp',8)
    for x,w,y in [(-5.561,.352,-5.317),(-4.743,.963,-5.317),(-3.884,.354,-5.317),
                 (-1.20,1.019,-4.95),(1.427,1.061,-6.32),(3.392,1.071,-6.32)]:
        window(b,a(x,y),t,4.364,w,1.574,3 if w>.9 else 1,'smokedglass')
    for side in [-1,1]:
        x=side*(6.967 if side>0 else 7.012)
        for k in range(4):
            for z in [1.519,4.515]:
                if z<2 and k==3 and side==1:continue
                window(b,a(x,-3.622+k*2.71),t+side*pi*.5,z,1.033,1.329,3)
        for j in range(7):
            x=-5.539+1.863*j
            window(b,a(x,5.94 if side>0 else 6.849 if x<4.67 else 4.29),t+pi,4.436 if side>0 else 1.6,.998,1.36,3)
    # Condensers screened by a narrow timber-slatted grille at the side
    for j in range(4):
        y=-2.141+j*1.041
        b.block(a(7.486,y),.716,.907,.402,.743,'stone',t)
        for v in range(8):
            b.block(a(7.876,y),.048,.906,.459+v*.089,.041,'cement',t)
    exhibition(b,a,colour)


def northern(b,a,l,w,variant):
    t=a.t
    g=a.r(0,.285,l-.736,w-1.612)
    b.solid(g.buffer(.097,join_style=2),.086,.506,'redplinth')
    b.solid(g,.592,2.859,'brick')
    boards(b,g,3.451,6.24)
    pitched(b,Axis(a(0,.285),t),l+.138,w-.841,6.24,2.226)
    if variant:
        cx=l*.143
        boards(b,a.r(cx,-w*.379,3.541,1.39),3.426,6.257)
        pitched(b,Axis(a(cx,-w*.252),t-pi/2),w*.48,4.022,6.26,1.416,True)
    for j in range(4):
        x=(j-1.5)*(l-.865)/4
        if j!=1:window(b,a(x,-w*.5+1.083),t,1.134,.942,1.59)
        window(b,a(x,-w*.379-.698 if variant and j==2 else -w*.5+1.083),t,4.137,1.011,1.408)
        for z in [1.187,4.181]:
            window(b,a(x,w*.5-.517),t+pi,z,.939,1.391)
    for s in [-1,1]:
        for j in (-1,0,1):
            for z in (1.116,4.141):
                window(b,a(s*(l*.5-.364),j*2.645),t+s*pi/2,z,1.024,1.389)
        b.cyl(a(s*(l*.5-.193),-w*.5+.784),.048,.377,5.844,'museumsash',9)
    offset=-(l-.866)*.125
    b.block(a(offset,-w*.5+1.018),1.294,.181,.585,2.25,'museumtrim',t)
    b.block(a(offset,-w*.5+.883),1.135,.165,.59,2.183,'museumdark',t)
    b.block(a(offset,-w*.5+.77),.81,.127,1.33,1.25,'museumglass',t)
    b.block(a(offset,-w*.5+.135),5.237,1.987,.107,.505,'redplinth',t)
    portico(b,a,offset-2.854,offset+2.854,-w*.5+1.123,-w*.5-1.034,3.319,.742)
    for s in [-1,1]:
        b.block(a(offset+s*2.463,-w*.5-.69),.137,.137,.61,2.603,'museumtrim',t)
        boxwood(b,a(offset+s*2.372,-w*.5-1.647),.582,.183)
    stairs(b,a(offset,-w*.5-1.814),t+pi/2,1.826,1.106,.482,.129,3,'redplinth')
def forecourt():
    b=Body('同济天下 · 环形小广场',GROUP,{'依据':'G1/13、H1；草坪径宽及树位估算。'})
    b.solid(history_paths,.008,.116,'stone','apron')
    b.solid(history_lawn,.022,.149,'stone','grass')
    b.solid(history_lawn.buffer(.141)-history_lawn,.019,.184,'cement')
    b.solid((history_paths.buffer(.163)-history_paths)-history_lawn,.027,.119,'stone')
    if HI:
        for i,s in enumerate(['同济天下','崇尚科学','创新引领','追求卓越']):
            for j,c in enumerate(s):
                angle0=pi/2+((i-1.5)*4.72+j-1.5)*.119
                p=shift(HISTORY_C,5.405,angle0)
                b.block(p,.079,.067,.168,.178,'iron',angle0)
                text3('校史分馆 · 草坪字 '+c,c,(*p,.574),angle0+pi/2,.594,'museumtrim',GROUP,.063)
        for phi in np.arange(pi,pi*2,.239):
            w=shift(HISTORY_C,4.99,phi)
            boxwood(b,w,.831,.183)
    b.save()
def house(i):
    b=body(i);b.group=GROUP
    a=houses[i]
    if i in (1456440746,1456440747):
        southern(b,a,i==1456440747)
    else:
        c,l,w,t=extent(REG[i]['g'])
        northern(b,a,l,w,i==1456440748)
    b.save()
    if i==1456440746:forecourt()
if __name__=='__main__':
    import weather
    for i in houses:house(i)
    print(stats)
