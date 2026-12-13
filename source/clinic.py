"""仁术馆与球场北侧低楼。外部形象，室内仅有窗后遮片。
A frontal fit of G1/56 controls the size and spacing in RC. The link to S1
and the positions of the secondary wings are approximate. G1/55 faces north.
"""
from facade import *
from scatter import cloud,oval
from terrain import drive,dry,walk,aprons,courts
palette("""
healthwalk=835e4e clinicwall=765458 clinicburg=8b4940 healthtile=863f3d clinictrim=c6c5bc clinicroof=6a393b
clinical=9aa4a8 awningcream=beb1a9 railpink=be555f clinicwindow=324752 cliniclight=efede6
clinicframe=c0b6a7 shuttergreen=737f82 clinicblack=434141 heathsoil=51423c
heathrose=743445 heathviolet=512c39 heathpine=577339 heathgreen=405e2c heathyellow=b2b634
heathwood=704438 heathleaf=749030 healthbloom=f2ae50 healthred=a52e4e
""")
GRP=EXTRA+'/仁术馆'
W,P,D,H,S,T,U,V,O,F,Q,A,E,L,R,B=RS_DATA['params']
a=RC;t=a.t
Y=H-S;Z=Y-S
def piece(b,x,y,w,d,z,h,m):b.block(a(x,y),w,d,z,h,m,t)
def window(b,v,w,z,h,blind=.18,door=False,edge='clinictrim'):
    p=v(0.,-.018)
    b.block(p,w,.069,z,h,'clinicwindow',v.t)
    for e in [-1,1]:
        b.block(v(e*w*.5,-.077),.043,.16,z-.037,h+.074,edge,v.t)
        b.block(v(0,-.077),w+.105,.167,z+h*(e==1)-.024,.048,edge,v.t)
        b.block(v(e*w*.311,-.058),.032,.058,z+.061,h-.121,'clinicblack',v.t)
    for j in np.arange(.02,h*blind,.043):
        b.block(v(0,-.072),w-.066,.064,z+h-.054-j,.037,'shuttergreen',v.t)
    if blind>0:b.block(v(0,-.093),w-.056,.079,z+h*(1.-blind)-.093,.044,'clinicblack',v.t)
    b.block(v(0,-.051),.043,.053,z,h,'clinical',v.t)
    if door:
        for e in [-1,1]:
            b.block(v(e*.116,-.155),.041,.059,z+.736,.71,'zinc',v.t)
        b.block(v(0,-.063),w,.084,z+h-.373,.067,'clinicframe',v.t)
        b.block(v(0,-.419),w+.675,1.235,z+h+.175,.048,'cafeview',v.t)
        for d in [-1,1]:
            b.rod(v(d*w*.498,-.993,z+h+.224),v(d*w*.498,.02,z+h+.422),.023,'metal',8)
def edge_rail(b,p,q,z,h=.998):
    n=ceil(dist(p[:2],q[:2])/1.79)
    for j in range(n+1):
        u=lerp(p,q,j/n)
        b.cyl(u[:2],.04,z+u[2],h+.047,'clinicframe',10)
    for k in [0.,.19,.512,.836,1.]:
        b.rod((*p[:2],z+p[2]+h*max(.088,k)),(*q[:2],z+q[2]+h*max(.088,k)),.027 if k<.9 else .043,'clinicframe',9)
def hipped(b,u,l,w,z,h):
    m='healthtile'
    d=min(w*.45,l*.461)
    p,q,r,s=u.pts((-l*.5,-w*.5,z),(l*.5,-w*.5,z),(l*.5,w*.5,z),(-l*.5,w*.5,z))
    f,g=u.pts((-l*.5+d,0,z+h),(l*.5-d,0,z+h))
    for pts in [[p,q,g,f],[q,r,g],[r,s,f,g],[s,p,f],[s,r,q,p]]:b.face(pts,m if len(pts)>2 else 'clinictrim')
    for x,y in [(f,g),(p,f),(s,f),(q,g),(r,g)]:b.rod(x,y,.124,'clinicroof',8)
    if HI:
        for i in np.arange(-l*.5+.18,l*.5,.24):
            v=min((l*.5-abs(i))/d,1.)
            for side in [-1,1]:b.rod(u(i,side*w*.5,z),u(i,side*w*.5*(1-v),z+h*v),.019,'clinicroof',5)
def low_wing(i,b):
    x,y,l,d=(-10.441,11.98,37.8,9.76) if i=='X01' else (.5,0.,12.122,11.49)
    u=Axis(RS(x,y),RS.t+(pi/2 if i=='X01' else 0))
    b.block(u(),l,d,.052,7.16,'clinicburg',u.t)
    b.block(u(),l+.154,d+.134,.075,.483,'stone',u.t)
    b.block(u(),l+.586,d+.516,7.044,.347,'stone',u.t)
    b.block(u(),l+.232,d+.228,3.591,.143,'basalt',u.t)
    for j,side in enumerate([-1,1]):
        for k,(ll,dd) in enumerate([(l,d),(d,l)]):
            v=Axis(u(0,side*d*.5) if k==0 else u(-side*l*.5,0),u.t+(pi if side>0 else 0)+pi/2*k)
            n=round(ll/2.339);stride=ll/n
            for p in range(n):
                x0=(p-(n-1)/2)*stride
                if i=='X01' and k==0 and side<0 and x0< -6.:continue
                if i=='X02' and k==1 and side>0:continue
                w=1.066 if k==0 else 1.218
                front=Axis(v(x0,0),v.t)
                b.block(v(x0,-.028),w+.217,.115,.56,6.173,'clinicblack',v.t)
                for h in [1.119,4.061]:
                    window(b,front,w,h,2.264,.063 if (p+k)%3 else .28,False,'clinical')
                if k>0 and p==n//2 and side<0:
                    window(b,front,w+.259,.323,2.631,0,True)
                    b.block(v(x0,-1.185),w+1.781,2.343,.144,.174,'cement',v.t)
    hipped(b,u,l+1.051,d+1.033,7.396,1.972)
def south(b):
    piece(b,W*.5,D*.5,W,D,.127,Y-.127,'clinicwall')
    piece(b,P*.5,D*.5,P,D,Y,H-Y,'clinicwall')
    piece(b,(P+W)*.5,(D+2.436)*.5,W-P,D-2.436,Y,H-Y,'clinicwall')
    piece(b,W*.5,D*.5,W+.113,D+.113,.087,.432,'stone')
    piece(b,W*.5,D*.5,W+.727,D+.764,H,.516,'stone')
    piece(b,P*.5-.111,D*.5,P+.451,D+.883,H+.511,.14,'concrete')
    for k in range(2):
        x=(U+V+F)*.5
        high=H-k*S
        for xc in [U+.5*F,V+.5*F]:
            window(b,Axis(a(xc,0),t),F,high-S+A,high-O-(high-S+A),[.432,.625,1.,.33][k*2+int(xc>3.12)])
    for high in (Z,Y):
        piece(b,W*.5,D*.5,W+.193,D+.192,high-.095,.261,'clinicframe')
        for j in np.arange(.122,W,.293):
            for r in range(2):
                if (j<5.99 or high==Z) and sin(j*77.+r*2.)>.08:piece(b,j+.126*r,-.101,.123,.026,high-.053+.108*r,.067,'clinicblack')
        piece(b,W*.5,-.079,W+.175,.137,high-.148,.058,'clinicblack')
    # Orthogonal trims and drains at return.
    for xx in [.021,W-.022]:
        b.rod(a(xx,-.054,.236),a(xx,-.054,H+.189),.073,'clinicblack',10)
        for zz in np.arange(1.,H,1.123):piece(b,xx,-.038,.179,.177,zz,.031,'clinical')
    for side in [-1,1]:
        for y in np.linspace(1.23,D-1.38,5):
            for k in range(3):
                if y<2.556 and side>0 and k==2:continue
                window(b,Axis(a(W if side>0 else 0,y),t+side*pi/2),1.211,Z-S+k*S+.672,2.117,.32+.317*sin(y+k*1.682))
    for x in np.linspace(1.4,W-1.422,6):
        for k in range(3):window(b,Axis(a(x,D),t+pi),1.301,Z-S+S*k+.713,1.957,.216)
    # Front pediment with pale medical sign on a pink lozenge.
    u=Axis(a(P*.5,0),t)
    peak=H+T
    for y in [-.023,8.87]:b.face([u(.314-P*.5,y,H+.623),u(P*.5-.31,y,H+.623),u(0,y,peak)],'clinicwall')
    for side in [-1,1]:
        x=side*(P*.5-.267)
        b.face([u(x,-.128,H+.615),u(x,9.523,H+.615),u(0,9.523,peak),u(0,-.128,peak)],'healthtile')
        b.rod(u(x,-.143,H+.651),u(0,-.143,peak),.121,'clinicroof',8)
    b.rod(u(0,-.252,peak),u(0,9.671,peak),.122,'clinicroof',8)
    b.cyl(u(0,-.209),.148,peak-.139,.521,'clinicburg',9)
    hipped(b,Axis(a((P+W)*.5,D*.55),t+pi/2),D+.67,W-P+1.23,H+.52,1.639)
    z=H+1.617
    b.face([u(-.731,-.177,z),u(0,-.177,z-.715),u(.731,-.177,z),u(0,-.177,z+.716)],'railpink')
    for w,h in [(.908,.254),(.253,.866)]:b.block(u(0,-.262),w,.164,z-h/2,h,'cliniclight',t)
    for x in [P+.721,P+2.391,P+4.03,P+5.72]:
        window(b,Axis(a(x,2.436),t),1.303,Y+.259,2.231,.239)
    for x in [P+1.31,P+3.53]:
        b.cyl(a(x,.72),.163,H-.053,.069,'clinicframe',15)
        b.cyl(a(x,.72),.135,H-.072,.021,'cliniclight',15)
    for x in [W-1.094,W-.398]:
        b.cyl(a(x,.246),.126,Y,H-Y,'clinictrim',12)
    for h,x in [(Z,7.704),(.533,7.119)]:
        window(b,Axis(a(x,0),t),1.618,h,2.512,.028,True)


def slats_stairs(b):
    # Screened stair landing and two parallel runs up to the first balcony.
    x0=W-R
    for h in [.522,Z,Y]:
        piece(b,(Q+W)/2,-1.41,W-Q+.1,2.866,h-.194,.211,'stone')
    piece(b,7.076,-.806,3.866,1.651,Z-.162,.189,'concrete')
    piece(b,W-.11,-1.341,.217,2.664,.542,Y-.535,'clinicwall')
    piece(b,x0+.194,-1.306,.389,2.612,Z,Y-Z,'clinicburg')
    for i in range(2):
        u=x0+(i+.5)*R*.5
        piece(b,u,-E+.272,R*.5-.088,.263,L,B-L,'clinicblack')
        for xx in [-1,1]:piece(b,u+xx*(R*.25-.096),-E+.013,.086,.187,L-.038,B-L+.081,'clinicframe')
        for h in np.linspace(L,B,56):piece(b,u,-E,R*.5-.146,.132,h,.058,'awningcream')
        edge_rail(b,a(u-R*.222,-E+.171,0),a(u+R*.222,-E+.171,0),B+.083,.931)
    for x in (x0+.207,W-.21):
        edge_rail(b,a(x,-E+.161,0),a(x,.846,0),Y+.033,.972)
    text3('仁术馆 · 入口一','急',a(x0+R*.2,-E-.168,5.961),t,.933,'railpink',GRP,.046)
    text3('仁术馆 · 入口二','诊',a(x0+R*.2,-E-.168,4.917),t,.931,'railpink',GRP,.046)
    for j,ch in enumerate('EMERGENCY'):text3('仁术馆 · 入口副标',ch,a(x0+R*.363,-E-.166,6.158-j*.184),t,.141,'railpink',GRP,.029)
    edge_rail(b,a(P,-.114,0),a(Q,-.114,0),Y+.071,.988)
    piece(b,7.864,-2.104,2.242,3.964,.128,.396,'limestone')
    stairs(b,a(8.227,-5.996),t+pi*.5,2.746,1.967,.431,.111,3,'stone')
    n=10;gh=.524;dh=(Z-gh)/2
    ledge=3.22;ex=6.28
    piece(b,ledge-.743,-1.687,1.511,3.206,gh+dh-.231,.251,'stone')
    piece(b,1.816,-1.696,.224,2.835,.198,gh+dh-.348,'clinicwall')
    for k in range(2):
        side=2*k-1;u=ex if k==0 else ledge
        y=k*1.462-2.378;x1=u+side*(ex-ledge);z0=gh+dh*k
        for j in range(n):
            x=u+side*(j+.5)*(ex-ledge)/n;h=z0+dh*(j+1)/n
            piece(b,x,y,(ex-ledge)/n+.011,1.373,h-.293,.291,'clinicframe')
            piece(b,x-side*(ex-ledge)/n*.437,y,.047,1.358,h-.002,.009,'clinicblack')
        for v in [y-.641,y+.641]:
            edge_rail(b,a(u,v,0.),a(x1,v,dh),z0+.108,.991)
            b.rod(a(u,v,z0-.087),a(x1,v,z0+dh-.087),.079,'stone',7)
    for y in [-3.069,-.174]:edge_rail(b,a(1.765,y,0),a(ledge,y,0),gh+dh,.978)
    edge_rail(b,a(1.731,-3.019,0),a(1.731,-.177,0),gh+dh,1.001)
    edge_rail(b,a(6.314,-1.598,0),a(Q,-1.598,0),Z,.996)
    piece(b,6.049,-1.593,.197,.194,.125,Z-.213,'clinicwall')
    # One potted palm on the landing.
    b.cyl(a(8.534,-1.008),.148,Z+.023,.352,'heathwood',13,.217)
    for j in range(10):oval(b,a(8.534+.121*cos(j*2.398),-1.007+.121*sin(j*2.398),Z+.552),(.088,.077,.228),'heathpine',6,3,angle0=j*.268)
def landscaping():
    from vehicles import bicycle
    b=Body('仁术馆 · 花园与外铺装',GRP)
    rng=random.Random(2296)
    g1=a.poly((-.563,-.561),(5.083,-.583),(5.867,-4.276),(4.822,-7.883),(-.624,-7.411),(-1.772,-6.082),(-2.143,-3.839))
    g2=a.poly((8.865,-3.091),(13.521,-3.218),(15.819,-5.767),(12.336,-8.456),(9.813,-9.631),(9.952,-6.008))
    g3=a.poly((5.833,-4.472),(6.926,-4.218),(6.744,-8.304),(5.57,-8.687))
    area=a.r(4.533,-1.922,22.843,18.312).union(RS.r(-.112,11.,23.82,41.622))
    b.solid((area&dry)-drive-union(courts),.023,.099,'cement','healthwalk')
    from shrubs import plant,globe,hollyhock,palm,edging
    flowers=collections.defaultdict(list);pots=[];bs=collections.defaultdict(list)
    for j,g in enumerate((g1,g2,g3)):
        b.solid(g.buffer(.047),.118,.089,'concrete','heathsoil')
        for _ in range(round(g.area*38)):
            left,front,right,back=g.bounds;p=(rng.uniform(left,right),rng.uniform(front,back))
            if not shp.contains_xy(g,*p):continue
            scale=rng.uniform(.621,1.121)
            pots.append(((*p,.196),rng.uniform(0,pi*2),(scale,scale,scale)))
            if j==0 or rng.random()<.81:continue
            h=rng.uniform(.423,1.638)
            flowers[rng.choice([0,0,1,1,2,3])].append(((*p,.208),rng.uniform(0,pi*2),(1.,1.,h)))
    for n,(x,y,l,w,h) in enumerate([(1.14,-5.849,1.145,.809,.586),(3.009,-6.182,1.275,1.005,.684),(3.953,-4.343,.973,.763,.897),(-.49,-3.317,.877,1.064,1.274),(.763,-2.346,.922,1.161,.816),(-2.639,2.441,1.448,1.629,1.94),(-3.015,7.242,1.848,1.237,1.494),(-4.863,8.131,1.583,1.692,1.682)]):
        bs[n<3].append((a(x,y,.28),t,(l,w,h)))
    for n,items in flowers.items():plant('仁术馆 · 蜀葵 '+str(n),GRP,items,hollyhock,n)
    for isred,items in bs.items():plant('仁术馆 · '+('红花檵木' if isred else '海桐'),GRP,items,globe,isred)
    plant('仁术馆 · 沿阶草',GRP,pots,edging)
    plant('仁术馆 · 棕榈',GRP,[(a(x,y,.22),t,(l,l,l)) for x,y,l in [(6.211,-6.082,.944),(-1.553,-5.322,.842)]],palm)
    b.save()
    poses=[(a(x,y,.13),t+theta,(1.,1.,1.))for x,y,theta in [(1.963,-8.011,.12),(2.444,-8.752,.303),(-3.248,-4.71,1.41),(-3.737,-4.127,1.68)]]
    cloud('仁术馆 · 蓝色单车',GRP,poses,bicycle('bluebike',False),bicycle('bluebike',True),'非机动车')
def infirmary(i):
    b=body(i);b.group=GRP
    if i in ('X01','X02'):low_wing(i,b)
    else:
        south(b)
        if HI:slats_stairs(b);landscaping()
    b.save()
def clinic_views(cam):
    from mathutils import Matrix
    f=RS_DATA
    ob=cam('268 仁术馆 · 实景对照',f['eye'],a(5.,0.,4.385),0,f['lens'])
    ob.rotation_euler=Matrix(f['rotation']).to_euler();ob.data.shift_y=f['shift']
    cam('269 仁术馆 · 小楼前',a(3.662,-12.119,1.831),a(7.566,-1.472,3.471),0,23.339)
    cam('270 篮球场北侧 · 红砖楼',RS(32.611,-52.284,1.889),RS(-2.824,3.833,5.875),0,33.753)
    cam('271 仁术馆 · 两片球场之间',RS(44.259,-65.128,50.965),RS(0.,9.57,1.043),0,40.213)
    cam('272 网球场 · 滨河',RS(1.981,99.327,17.367),RS(-8.417,38.256,1.254),0,37.783)
