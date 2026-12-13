"""West of Weixin Hall, from S1 plan and B6 background. The upper glass
volume can be viewed from both sides. Foliage and ancillary structures are
illustrative.
"""
from terrain import *
from facade import parapet,screen,cap,gable,stairs,shell
from scatter import oval,cloud
from shrubs import plant
palette("""
orchardglass=84a694 orchardmilk=b1bbad orchardbase=889292 orchardtrim=dce0dc orchardlace=d8d8c7
orchardsteel=7a8080 orchardsoil=62432e orchardtan=8a6b47 orchardbrick=ad6448 orchardcream=ebdfcf
orchardshade=b3bfbc orchardblack=3c3936 orchardteal=4c6572 orchardslate=545257 orchardcap=7f3837
orchardlight=c24b45 orchardblue=608d9a blade_oc0=294419 blade_oc1=4e7826 blade_oc2=68842a
blade_oc3=75952e blade_oc4=688b3e blade_oc5=859e46 bloom_oc1=f9db98 bloom_oc2=ed824f
""")
G=EXTRA+'/同济生态园'
a=ECO;t=a.t
def box0(b,x,y,l,w,z,h,m):b.block(a(x,y),l,w,z,h,m,t)
def rosette(kind,hi):
    b=Body('园圃 · 叶丛'+str(kind),G)
    rng=random.Random(644+kind)
    if hi:
        for k in range(24):
            u=Axis((0.,0.),rng.uniform(-.116,.121)+k*2.4)
            length=rng.uniform(.161,.365)*(1.-k/36)
            h=rng.uniform(.38,.526)*(.61+k/51)
            w=rng.uniform(.063,.126);col='blade_oc'+str(rng.randrange(6))
            bend=rng.uniform(.65,1.16);twist=rng.uniform(-.5,.5)
            def p(j,d):
                r=j/11
                wd=.021+.952*sin(pi*r**.867)**.729
                offset=wd*w*d*(.947+.048*sin(13.*r+.61*k))
                curve=h*(1.-(1.-r)**(1.44+r*.83))-(.199 if kind==1 else .143)*r**3*bend
                return u(r*length,offset,max(.003,curve+abs(offset)*.218+offset*r*twist+.005*d*sin(.96*j)))
            pts=[p(j,s) for j in range(12) for s in (-1,-.47,0.,.47,1)]
            faces=[]
            for j in range(11):
                for k1 in range(4):
                    r=j*5+k1
                    faces.append((r,r+5,r+6,r+1))
                if k in (0,3,6,9,15,22):b.rod(p(j,0),p(j+1,0),.00197,'blade_oc4',4,.00147)
            b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
            b.batch(pts,faces,col)
        if kind:
            for j in range(3):
                ang=j*2.398
                u=(.107*cos(ang),.102*sin(ang),.434+.056*sin(j))
                b.rod((.0,.0,.012),u,.007,'blade_oc4',6)
                for i in range(8):
                    v=i*pi*.25
                    oval(b,(u[0]+.035*cos(v),u[1]+.035*sin(v),u[2]+.012),(.031,.018,.008),'bloom_oc'+str(kind),5,3,v)
                oval(b,u,.021,'bloom_mango',6,3)
    else:oval(b,(0.,0.,.197),(.291,.217,.201),'blade_oc2',6,3)
    return b.save((0.,0.,0.),True)
def underglass(b,tag):
    main=tag=='X05'
    cx,cy,l,w,n,h=(4.338,3.533,28.972,32.255,8,4.274) if main else (-41.979,38.647,11.762,9.81,3,3.677)
    x0=cx-l/2;y0=cy-w/2;x1=x0+l;y1=y0+w;bay=w/n
    pitch=l/(9 if main else 4);g=REG[tag]['g']
    b.solid(g,.097,.189,'stone','apron')
    for p,q in edges(g):b.band(p,q,.169,.271,.239,'concrete')
    for p,q in [(a(x0,y0),a(x1,y0)),(a(x1,y0),a(x1,y1)),(a(x1,y1),a(x0,y1)),(a(x0,y1),a(x0,y0))]:
        d=dist(p,q);n0=round(d/1.014);u=Axis(p,angle(p,q))
        for j in range(n0):
            r=j*d/n0;s=(j+1)*d/n0
            b.face([u(r,0,.495),u(s,0,.495),u(s,0,h),u(r,0,h)],'orchardglass')
            b.block(u(r,0),.038,.093,.464,h-.456,'orchardbase',u.t)
        for z in [.484,1.513,3.046,h-.075]:b.band(p,q,.095,z,.069,'orchardtrim')
    # Repeated sawtooth glazing, slim ridge caps and open roof vents.
    for j in range(n+1):
        y=y0+j*bay
        box0(b,cx,y,l+.293,.17,h-.103,.143,'orchardtrim')
        for x in [x0,x1]:
            b.cyl(a(x,y),.064,.233,h-.224,'orchardsteel',8)
            b.rod(a(x,y,.612),a(x+(.313 if x==x0 else -.313),y,.28),.056,'orchardsteel',8)
        if j==n:break
        middle=y+bay*.5
        top=h+1.078
        for x in [x0,x1]:
            b.face([a(x,y,h),a(x,y+bay,h),a(x,middle,top)],'orchardglass')
        box0(b,cx,middle,l+.139,.109,top-.021,.097,'orchardtrim')
        for k in range(10 if main else 5):
            x=x0+pitch*k
            if k>0:
                box0(b,x,y,.084,.134,.259,h-.167,'orchardbase')
                box0(b,x,middle,.086,bay,h-.145,.081,'orchardtrim')
            for d in [-1,1]:
                yf=middle+d*bay*.5
                for off in [0,pitch*.5]:
                    if k==round(l/pitch) and off:continue
                    b.rod(a(x+off,yf,h),a(x+off,middle,top),.032,'orchardtrim',5)
                if k==round(l/pitch):continue
                # One panel is rolled slightly open on alternate bays.
                lift=.276 if d>0 and j%3==1 and k in (2,3,4,5) else .0
                corners=[a(x,yf,h+lift),a(x+pitch,yf,h+lift),a(x+pitch,middle,top),a(x,middle,top)]
                b.face(corners if d<0 else corners[::-1],'orchardglass' if (k+j)%5 else 'orchardmilk')
                if lift:
                    b.rod(corners[0],corners[1],.033,'orchardtrim',6);b.rod(corners[0],corners[3],.031,'orchardtrim',6)
                for r in [.21,.41,.608,.783]:
                    b.rod(lerp(corners[0],corners[3],r),lerp(corners[1],corners[2],r),.012,'orchardbase',6)
    # Double sliding leaves and a narrow canopy above the paved approach.
    for x in (x1,x0):
        sign=1 if x==x1 else -1
        for k in [-1,0,1]:
            box0(b,x+.134*sign,cy+1.24*k,.154,.09,.309,2.701,'orchardtrim')
        for z in [.284,1.164,2.96]:box0(b,x+.122*sign,cy,.157,2.581,z,.072,'orchardtrim')
        box0(b,x+.731*sign,cy,1.564,2.953,3.181,.092,'orchardcream')
        box0(b,x+.794*sign,cy,1.648,2.846,.13,.156,'concrete')
    if not HI:return
    poses=collections.defaultdict(list);rng=random.Random(731)
    for j in range(n):
        y=y0+(j+.5)*bay
        for k in range(2):
            x=(cx+x0)*.5 if k==0 else (cx+x1)*.5
            L=l*.5-3.388 if main else l*.5-1.758
            for off in [-.691,.691]:
                box0(b,x,y+off,L,.912,.327,.387,'orchardbase')
                box0(b,x,y+off,L+.034,.971,.682,.084,'orchardsteel')
                box0(b,x,y+off,L-.068,.887,.761,.035,'orchardsoil')
                for d in (-1,1):box0(b,x+d*(L*.5-.172),y+off,.064,.746,.263,.097,'orchardsteel')
                typ=rng.choices([0,1,2],weights=[8,1,1])[0]
                for u in np.arange(-L*.5+.288,L*.5-.111,.511):
                    for d in [-1,1]:
                        if rng.random()<.07:continue
                        pos=a(x+u+rng.uniform(-.036,.036),y+off+d*.202,.795)
                        scale=rng.uniform(.651,1.288)
                        poses[typ].append((pos,rng.uniform(-pi,pi),(scale,scale,scale)))
            for s in [-1.,1.]:
                box0(b,x,y+s*1.179,L,.065,3.756,.076,'orchardtrim')
    for code,pts in poses.items():plant(('主温室' if main else '沿河温室')+' · 花叶 '+str(code),G,pts,rosette,code)
def research(b):
    # Long red roof and a second, flat-roofed volume identified in S1.
    p=a.r(-96.647,-2.609,36.371,19.224)
    q=a.r(-106.559,14.617,16.31,15.31)
    shell(b,p,.142,6.548,2,'orchardcream','clinic',3.867,139)
    shell(b,q,.148,5.82,2,'stone','band',3.317,174)
    cap(b,q,5.928,.264,.233,'zinc','orchardslate')
    gable(b,a(-96.647,-2.609),36.361,19.221,t,6.748,1.704,'orchardcap','orchardcream')
    for j in range(18):
        for s in (-1,1):
            b.rod(a(-114.621+2.117*j,-2.609,8.504),a(-114.621+2.117*j,-2.609+s*10.122,6.771),.022,'clinicburg',5)
    box0(b,-96.487,-12.835,6.641,3.157,3.29,.149,'orchardcream')
    for d in [-1,1]:box0(b,-96.487+d*2.899,-14.337,.175,.184,.128,3.168,'orchardbrick')
    box0(b,-96.487,-12.308,5.565,.274,.135,3.175,'orchardteal')
    for x in np.linspace(-99.176,-93.883,6):box0(b,x,-12.464,.055,.106,.181,3.122,'silver')
    stairs(b,a(-96.482,-15.14),t+pi/2,6.485,2.886,.253,.123,2,'limestone')
    for s in (-1,1):
        box0(b,-96.497+s*5.148,-13.57,2.87,.632,.113,.401,'stone')
        box0(b,-96.497+s*5.148,-13.57,2.72,.582,.479,.439,'hedge')
def auxiliary(b,i):
    g=REG[i]['g'];h=REG[i]['h']
    if i=='X28':
        for k,(x,l,m,dh) in enumerate([(-27.662,6.512,'orchardlight',.0),(-21.179,6.371,'orchardcream',.386),(-15.065,5.81,'orchardslate',.186)]):
            shape=a.r(x,-4.481,l,9.426)
            shell(b,shape,.111,h-dh-.143,1,'stone','shed',2.67,607+k)
            cap(b,shape,h-dh,.143,.123,'silver',m)
        return
    shell(b,g,.132,h-.368,1,'stone' if i!='X42' else 'orchardtan','shed',2.71,str(i))
    cap(b,g,h,.236,.187,'metal','orchardslate' if i!='X25' else 'orchardblue')
    for p,q in edges(g,3.):
        b.band(p,q,.26,h-.381,.113,'orchardcream',.252,.106)
        if dist(p,q)>4.641:
            u=Axis(lerp(p,q,.52),angle(p,q))
            b.block(u(0,-.647),2.633,1.434,2.993,.086,'zinc',u.t)
            b.block(u(0,-.061),2.463,.105,.115,2.881,'orchardteal',u.t)
            b.block(u(0,-.192),.071,.148,.115,2.871,'silver',u.t)
            for d in [-1,1]:b.block(u(.128*d,-.224),.031,.065,.812,.624,'metal',u.t)
def outdoor_beds():
    # Low rectangular grids outdoors in S1. Their use is uncertain.
    b=Body('露天格架与庭坪',G,{'形态依据':'S1、Wayback 历史影像，低矮格架、颜色及用途推测。'})
    for x,y,l,w in [(-59.129,2.636,13.774,26.352),(-91.869,39.614,14.482,15.66)]:
        b.solid((a.r(x,y,l,w)-drive)-footprints,.048,.077,'stone','orchardshade')
    for x,y,n,j,m in [(-61.873,4.849,3,2,'orchardslate'),(-61.722,10.89,3,2,'blade_oc3'),
                     (-55.405,1.237,2,4,'orchardsoil'),(-55.439,10.112,2,3,'orchardtan'),
                     (-89.737,38.238,3,3,'orchardslate'),(-89.661,44.835,3,1,'orchardslate'),
                     (-97.421,41.769,1,3,'orchardmilk')]:
        l=n*2.124;w=j*1.724
        box0(b,x,y,l,w,.115,.551,'orchardsteel')
        for u in range(n):
            for v in range(j):
                cx=x-l/2+(u+.5)*2.124;cy=y-w/2+(v+.5)*1.724
                box0(b,cx,cy,1.934,1.559,.626,.069,m)
                for d in [-.802,.0,.802]:box0(b,cx+d,cy,.034,1.56,.695,.029,'orchardbase')
        for u in range(n+1):
            xp=x-l/2+2.124*u
            for side in [-1,1]:box0(b,xp,y+side*w*.5,.081,.084,.152,1.011,'zinc')
        for side in [-1,1]:box0(b,x,y+side*w*.5,l+.154,.083,1.135,.075,'zinc')
    b.save()
def shade(b):
    # A white disc is visible before the boathouse was built. Both later
    # images show a wedge cut towards the greenhouse. Structure conjectural.
    c=a(-7.171,39.778);R=7.373
    b.cyl(c,R+.055,.073,.149,'concrete',80)
    b.cyl(c,.501,.216,.428,'stone',32)
    b.cyl(c,.186,.231,6.873,'orchardtrim',24)
    b.cyl(c,.274,6.889,.307,'orchardsteel',24)
    b.cyl(c,.19,7.177,.019,'orchardcream',24)
    def pt(r,j,s=0.):
        phi=t-pi*.5+pi*2*(j+.176)/16
        z=3.002+3.96*(1-r)**2+.156*(1-r)-.214*sin(pi*r)*sin(s*pi)
        return (*shift(c,R*r,phi),z)
    for k in range(16):
        o=pt(1,k)
        b.cyl(o[:2],.056,.216,2.79,'orchardsteel',12)
        b.cyl(o[:2],.121,.217,.264,'orchardtrim',10)
        b.rod(o,pt(1,k+1),.067,'orchardsteel',8)
        for j in range(14):
            r0=.034+.966*j/14;r1=.034+.966*(j+1)/14
            b.rod(pt(r0,k),pt(r1,k),.041,'orchardtrim',8)
            if k in (0,15):continue
            for l in range(6):
                p=l/6;q=(l+1)/6
                vs=[pt(r,k+s,s) for r,s in [(r0,p),(r1,p),(r1,q),(r0,q)]]
                b.face(vs,'orchardlace' if k%3 else 'orchardcream',True)
def gardenhouse(i):
    if i=='X06':outdoor_beds()
    b=body(i);b.group=G
    if i in ('X05','X29'):underglass(b,i)
    elif i=='X43':shade(b)
    elif i=='X04':research(b)
    else:auxiliary(b,i)
    b.save()
def views(cam):
    cam('281 同济生态园 · 八排屋脊',a(47.712,32.986,29.839),a(-3.118,1.117,1.845),0,37.26)
    cam('282 连栋温室 · 中央走道',a(4.041,-11.638,1.673),a(4.295,7.828,1.786),0,21.883)
    cam('283 同济生态园 · 红顶主楼',a(-87.122,-18.685,2.15),a(-93.791,-10.258,3.344),0,17.758)
    cam('284 同济生态园 · 西侧河湾',a(-135.026,70.249,47.63),a(-102.251,7.293,.791),0,33.574)
    cam('285 连栋温室 · 日光',a(5.001,6.611,1.703),a(6.891,5.073,1.058),0,44.655)
    cam('286 同济生态园 · 沿河一角',a(-63.354,57.007,6.037),a(-40.118,38.316,2.859),0,34.472)

    cam('287 河湾 · 圆棚与艇库',a(-23.327,30.448,15.201),a(-4.876,41.716,2.763),0,28.845)
