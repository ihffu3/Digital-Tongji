"""Campus food courts, pedestrian high street and Mantianxing Plaza.
The two existing cafeterias follow G1 44-45. The new cafeteria follows P2 31-32.
Front signs other than the names of canteens, postal outlet and street are generic.
"""
import weather
from housing import *
from arbor import leaf
palette("""
postgreen=0d6751 postwindow=567568 goldsign=eee4be nightolive=15352d goldcream=d7bc77
cafe1=7f3f32 cafe2=47644e cafe3=a9936e cafe4=762c39 cafe5=315366 cafe6=d28133 cafe7=3e4247
powderblue=7792a6 bistroshadow=263137 bistro3=c19d78 marketglass=384748 marketglass2=434960
tin=8d8e89 barndoor=7e6553 smoked=5d4c43 coffeewood=9e7958 coralbrick=ae583c
grillebrown=6b4940 linencanopy=d6d1bd ochreblock=b19364 sandlight=dccbaa
orbglass=82b3c5 starrock=767573 starrock2=979283 plazaedge=9b6651 acopper=aa7c49
postsill=7e7a6e litname=fff7dc litletters=ffdea3 postlamp=fff2cb postglass=59838a milk=ddddcd
postwood=b3885c postceiling=fff9dc poststripe=284242 postrear=ddc17b
""")
def signboard(b,name,msg,p,t,w,h,bg,shade='white',font=.7,depth=.158):
    a=Axis(p[:2],t)
    b.block(p[:2],w,depth,p[2]-.5*h,h,bg,t)
    text3(name,msg,a(0,-.5*depth-.023,p[2]),t,font,shade,LIFE+'/公共标识',.017)
def autumn(b,g,h,c,l,w,t):
    # Three parallel gables stop on the oblique northern façade.
    b.solid(g,.12,h-.12,'warm','roof')
    edge=min([(p,q) for p,q in edges(g,8.1)],key=lambda e:lerp(*e,.5)[1])
    p,q=edge
    t=angle(p,q)
    a=Axis(p,t)
    for j in range(3):
        width=11.02;centre=width*(j+.5)
        z=h-.05
        for side in [-1,1]:
            q0=a.r(centre+side*width*.25,24,width*.5,49)&g.buffer(.147)
            def zh(v):
                x=(v[0]-p[0])*a.u+(v[1]-p[1])*a.v
                return h+.073+2.73*(1.-abs(x-centre)/(width*.5))
            for gl in polygons(q0):
                for tri in shp.constrained_delaunay_triangles(gl).geoms:
                    b.face([(*v,zh(v)) for v in orient(tri).exterior.coords[:-1]],'tiledeep')
            for v,u in edges(q0):
                b.face([(*v,z),(*u,z),(*u,zh(u)),(*v,zh(v))],'sandlight')
                b.rod((*v,zh(v)),(*u,zh(u)),.096,'tileedge',6)
            b.rod(a(centre,-.27,h+2.76),a(centre+side*width*.501,-.27,h+.081),.154,'tileedge',6)
        b.rod(a(centre,-.156,h+.936),a(centre,-.236,h+.936),.628,'metal',24)
        b.rod(a(centre,-.237,h+.936),a(centre,-.249,h+.936),.483,'orbglass',24)
    for p0,q0 in edges(g,4.25):
        u=Axis(p0,angle(p0,q0));d=dist(p0,q0)
        nn=max(1,round(d/3.98));dx=d/nn
        front=cos(u.t-t)>.85
        b.band(p0,q0,.158,.1,h-.21,'sandlight' if front else 'ochreblock',0,.034)
        if front:b.band(p0,q0,.175,.1,7.34,'warm',0,.053)
        for j in range(nn):
            x=(j+.5)*dx
            for k in range(3):
                low=.116+k*4.47
                w0=dx*(.681 if front else .733)
                b.block(u(x,-.153),w0+.17,.155,low+(.331 if not k else 1.09),3.484 if not k else 2.35,'darkglass',u.t)
                b.block(u(x,-.251),w0,.069,low+(.39 if not k else 1.14),3.3 if not k else 2.22,'marketglass' if (j+k)%2 else 'glass',u.t)
                if HI:
                    for s in (-.5,0,.5):
                        b.block(u(x+w0*s,-.328),.067,.08,low+(.39 if not k else 1.14),3.28 if not k else 2.18,'metal',u.t)
                    b.block(u(x,-.31),w0,.123,low+2.89,.095,'metal',u.t)
                    b.block(u(x,-.249),w0+.26,.194,low+3.47,.58,'metal',u.t)
                if front and k==2:
                    top=low+3.46
                    b.face([u(x-w0/2,-.83,top-2.319),u(x+w0/2,-.83,top-2.319),u(x+w0/2,-.314,top),u(x-w0/2,-.314,top)],'grillebrown')
                    for m in range(13):b.block(u(x,-.816+.039*m),w0+.01,.066,top-2.304+.178*m,.09,'smoked',u.t)
            if not front and d>16:
                b.block(u(j*dx,-.27),.834,.48,.105,h-.07,'honey',u.t)
                if HI:
                    for k in range(19):b.block(u(j*dx,-.517),.839,.033,k*.701,.032,'sand',u.t)
    # Stone flanking wall and external entrance terrace in G1 45.
    x=24.68
    stairs(b,a(x,-10.81),t+pi/2,3.37,8.52,4.36,.116,27,'stone')
    b.block(a(x,-1.34),4.36,2.61,.091,4.396,'warm',t)
    for j in range(15):
        d=-10.5+j*.591;z=.61+.283*j
        b.block(a(x+2.04,d),.72,.604,.11,z,'rockgrey',t)
        b.block(a(x+2.04,d),.784,.613,z+.11,.075,'sandlight',t)
    for v in [-1.89,1.89]:
        b.block(a(x+v,-2.39),.283,.297,4.488,3.17,'metal',t)
    b.block(a(x,-1.21),5.01,3.52,7.575,.278,'slate',t)
    b.block(a(x-2.46,-.548),2.18,.492,6.27,6.96,'warm',t)
    for i,k in enumerate('秋谷苑'):text3('二食堂 · '+k,k,a(x-2.46,-.86,11.75-i*1.79),t,1.49,'garnet',LIFE+'/秋谷苑 · 2025 旧貌',.054)
    b.block(a(x,-.616),3.3,.64,4.481,3.08,'marketglass',t)
    for k in range(5):b.block(a(x+(k-2)*.812,-.964),.083,.112,4.52,3.,'zinc',t)
def spring(b,g,i,h):
    east=i==266233208
    from commons import N,SAX,mealroom,spring_plant
    if east or not HI:
        b.solid(g,.126,h-.32,'offwhite','tar')
        if east:spring_plant(b)
    else:
        b.solid(g-N.r(0,7.48,19.404,16.49),.126,4.401,'offwhite','tar')
        b.solid(g,4.52,h-4.712,'offwhite','tar')
        mealroom()
    cap(b,g,h,.257,.36,'metal','roofgrit')
    rooftop_grid(b,g,h)
    other=REG[266233209 if east else 266233208]['g']
    for p,q in edges(g,5):
        if other.distance(Point(lerp(p,q,.5)))<.32:continue
        u=Axis(p,angle(p,q));d=dist(p,q)
        if not east and HI and cos(u.t-SAX.t)>.999 and d>25:
            for lo,hi in ((0.,2.116),(21.52,d)):
                for z0 in (1.067,6.171):
                    screen(b,u(lo+.13,-.21),u(hi-.19,-.21),z0,2.692,'marketglass',1.603,1,.052,.067,'qagate')
            b.band(p,q,.447,9.623,.414,'cement',.33,.192)
            continue
        b.band(p,q,.81,4.12,1.982,'offwhite',.09,.264)
        b.band(p,q,.68,9.52,.62,'cement',.33,.245)
        b.band(p,q,.771,4.14,.19,'silver',.6,.379)
        for j in range(2):
            screen(b,u(.26,-.2),u(d-.26,-.2),.982 if not j else 6.107,3.14,'marketglass',1.63,1,.076,.079,'graphite')
        for x in np.linspace(.35,d-.35,round(d/5.52)+1):
            b.block(u(x,-.21),.473,.495,.187,9.29,'offwhite' if east else 'concrete',u.t)
            if HI:
                for j in range(1,8):b.block(u(x,-.468),.477,.05,j*1.23,.022,'plinth',u.t)
        if d>21 and cos(u.t)>.65:
            x=d/2
            b.block(u(x,-.672),5.61,.897,.298,3.879,'marketglass',u.t)
            b.block(u(x,-1.04),4.87,.23,.31,3.52,'glass2',u.t)
            for j in range(5):b.block(u(x+(j-2)*1.148,-1.192),.087,.103,.31,3.56,'silver',u.t)
            for j in (-1,1):
                b.block(u(x+j*2.714,-1.016),.562,.547,.21,4.02,'ivory',u.t)
                # Door notice bands; the centred lantern is suspended clear of the transom.
                b.block(u(x+j*1.144,-1.202),2.248,.018,1.478,.098,'milk',u.t)
                b.block(u(x+j*1.144,-1.202),2.248,.018,1.433,.021,'garnet',u.t)
                xp=x+j*.149
                b.cyl(u(xp,-1.334),.026,1.132,.788,'silver',10)
                for zz in (1.188,1.86):
                    b.rod(u(xp,-1.337,zz),u(xp,-1.146,zz),.016,'silver',8)
                b.block(u(x+j*1.559,-1.206),.247,.016,1.755,.338,'milk',u.t)
                b.block(u(x+j*1.559,-1.218),.243,.018,2.036,.046,'postgreen',u.t)
                for zz in (1.985,1.962,1.939,1.857,1.833):
                    b.block(u(x+j*1.559,-1.218),.199,.016,zz,.006,'graphite',u.t)
            pole=u(x+.016,-1.605)
            b.rod(u(x+.016,-1.06,4.092),u(x+.016,-1.605,4.092),.029,'graphite',8)
            b.cyl(pole,.012,3.772,.323,'gold',8)
            b.cyl(pole,.011,2.739,.312,'gold',8)
            b.cyl(pole,.023,2.71,.064,'goldcream',8)
            b.cyl(pole,.045,2.528,.185,'garnet',10,.018)
            oval(b,(*pole,3.394),(.432,.424,.371),'garnet',30,14)
            for jj in range(18):
                th=jj*pi/9
                def rib(j):
                    tt=-1.231+j*2.462/10.
                    return pole[0]+.433*cos(th)*cos(tt),pole[1]+.426*sin(th)*cos(tt),3.394+.373*sin(tt)
                for j in range(10):b.rod(rib(j),rib(j+1),.0048,'qaorange',5)
            for zz in (3.001,3.715):b.cyl(pole,.159,zz,.077,'gold',18)
            for j in (-1,1):
                b.block(u(x+j*.607,-1.209),.34,.024,2.252,.422,'goldsign',u.t)
                b.block(u(x+j*.607,-1.226),.326,.017,2.6,.049,'garnet',u.t)
                for k in range(5):
                    b.block(u(x+j*.607,-1.226),.257,.017,2.328+k*.052,.011,'graphite',u.t)
            for zz,hh in [(.317,.147),(2.878,.097),(3.793,.137)]:
                b.block(u(x,-1.213),4.744,.109,zz,hh,'silver',u.t)
            b.block(u(x,-.821),6.4,1.12,4.123,.257,'chalk',u.t)
            stairs(b,u(x,-2.23),u.t+pi/2,5.33,1.05,.193,.115,2)
            if d>27:signboard(b,'一食堂 · 门楣','春 禾 苑',u(x,-.749,5.23),u.t,6.12,1.345,'offwhite','garnet',1.022)
    if not east:
        a=Axis((291.4,353.25),radians(6.))
        for j in range(-6,7):
            y=j*1.31
            b.block(a(0,y),29.,1.27,h,.76,'pvstrip',a.t)
            b.block(a(0,y+.54),29.,.071,h+.76,.22,'zinc',a.t)
        for k in range(-4,5):
            b.block(a(k*3.5,0),.11,16.73,h+.78,.12,'metal',a.t)
    else:
        a=Axis((316.1,332.8),radians(5.2))
        for s in [0,1,2]:
            for j in range(3):
                rooftop_panel(b,a,(j-1)*7.93,(s-1)*4.62,7.77,4.25,h,.62,5,'pvstrip')
    for p,q in edges(g,24):
        u=Axis(p,angle(p,q))
        if g.contains(u.r(7,3.67,6.,4.)) and not(east and u(7,3.67)[1]>340.):vent(b,u(7,3.67),u.t,h,5.7,2.6,1.823)

palette("garnet=a52224 granite=9b938a apron=ada9a3")
def summer(b,g,h):
    from dining import dinner
    dinner()

def foliage_box(b,a,x,y,z,w,depth,h0,shade,rng,label=''):
    p=a(x,y)
    b.block(p,w,depth,z,h0,shade,a.t)
    b.block(p,w+.045,depth+.055,z+h0,.063,shade,a.t)
    b.block(p,w-.067,depth-.073,z+h0+.063,.025,'mulch',a.t)
    if label:text3('邮局 · 花箱',label,a(x,y-depth/2-.027,z+h0*.59),a.t,.13,'white',LIFE+'/公共标识',.006)
    if not HI:return
    for j in range(round(w*11)):
        q=a(x+rng.uniform(-w*.44,w*.44),y+rng.uniform(-.38,.38)*depth,z+h0+.089)
        for m in range(14):
            k=rng.randint(0,3)
            leaf(b,q,2.4*m+rng.uniform(-.63,.63),rng.uniform(.156,.42),rng.uniform(.025,.083),rng.uniform(.17,1.74),rng.uniform(-1.31,1.31),['darkleaf','leaf','leaf6','leaf7'][k])
def shopping(b,i,g,h):
    north=i==266233207
    if north and HI:
        p0,q0=next((p,q) for p,q in edges(g,12) if cos(angle(p,q))>.9 and min(p[0],q[0])<313<max(p[0],q[0]))
        count=round(dist(p0,q0)/5.63)
        axis=Axis(p0,angle(p0,q0))
        for j0 in range(count):
            middle=axis((j0+.5)*dist(p0,q0)/count,0)
            if 309<middle[0]<317:break
        frame=Axis(middle,axis.t)
        b.solid(g-frame.r(0,1.6,5.44,6.26),.121,3.85,'postwood','concrete')
        shell(b,g,3.97,h-4.41,1,'warm','office',4.,i)
        counter(b,frame)
    else:shell(b,g,.13,h-.57,2,'warm','office',4.,i)
    cap(b,g,h,.46,.41,'concrete','roofgrit')
    rooftop_grid(b,g,h)
    rng=random.Random(i)
    unit=0
    for p,q in edges(g,10):
        t=angle(p,q);d=dist(p,q);u=Axis(p,t)
        if not (cos(t)>.82 and north or cos(t)<-.93 and not north):continue
        n=max(1,round(d/5.63))
        pitch=d/n
        b.band(p,q,3.24,3.882,.25,'concrete',.02,1.534)
        b.band(p,q,.212,3.91,.602,'silver',.22,3.047)
        b.band(p,q,.131,6.818,.127,'metal',.108,.39)
        b.band(p,q,.25,7.75,.23,'stone',.19,.25)
        for j in range(n):
            x=(j+.5)*pitch
            post=north and 309<u(x,0)[0]<317
            key='postgreen' if post else 'cafe'+str([1,7,6,5,4,7,3,2,6][(unit+int(not north)*3)%9])
            msg='同济大学主题邮局' if post else ['文 印','书 店','餐 饮','茶 饮','生活超市','快 餐','文 具','咖 啡','烘 焙'][(unit+int(not north)*5)%9]
            if post or unit%3!=2:signboard(b,'嘉实街 · '+msg,msg,u(x,-.459,3.523),t,pitch-.26,.724,key,'litname' if post or unit%2 else 'litletters',.436 if post else .473)
            else:b.block(u(x,-.437),pitch-.26,.129,3.143,.75,key,t)
            for k in (x-pitch/2,x+pitch/2):
                b.block(u(k,-.225),.351,.68,.104,7.8,'barndoor' if north else 'plinth',t)
                b.block(u(k,-2.88),.41,.41,.099,3.802,'plinth' if not north else 'barndoor',t)
                b.block(u(k,-2.88),.54,.51,.112,.526,'granite',t)
            if not post or LITE:
                b.block(u(x,-.273),pitch-.34,.346,.12,3.18,'marketglass' if unit%2 or post else 'marketglass2',t)
                b.block(u(x,-.458),1.85,.081,.168,2.745,'postwindow' if post else 'glass',t)
            else:
                b.face([u(x-.5*pitch+.176,-.44,.139),u(x+.5*pitch-.176,-.44,.139),u(x+.5*pitch-.176,-.44,3.39),u(x-.5*pitch+.176,-.44,3.39)],'postglass')
                b.block(u(x,-.481),pitch-.28,.098,2.813,.353,'nightolive',t)
            for s in (-1,1):
                b.block(u(x+s*(pitch*.5-.213),-.526),.088,.106,.14,3.02,'ironbar',t)
                b.block(u(x+.93*s,-.532),.089,.112,.132,2.967,'nightolive' if post else 'silver',t)
                if not post:b.block(u(x+.428*s,-.519),.822,.037,.16,2.674,'darkglass',t)
                b.block(u(x+.08*s,-.611),.023,.034,1.017,.54,'metal',t)
                b.block(u(x+(pitch*.25+.409)*s,-.466),pitch*.5-1.16,.039,.56,1.01,'coffeewood' if post else 'greyblue',t)
                for z in (.672,1.49,2.38):
                    b.block(u(x+(pitch*.25+.409)*s,-.553),pitch*.5-1.049,.058,z,.039,'nightolive' if post else 'ironbar',t)
                if HI:
                    for v in range(7):
                        b.block(u(x+(1.1+v*((pitch*.5-1.39)/7))*s,-.488),.092,.025,.67,rng.uniform(.36,.72),rng.choice(['muslin','greyblue','stone','barndoor']),t)
            b.block(u(x,-.526),pitch-.23,.118,2.798,.11,'nightolive' if post else 'zinc',t)
            b.block(u(x,-.557),.047,.088,.14,2.703,'metal',t)
            b.block(u(x,-.696),2.1,.677,.132,.064,'plinth',t)
            for off in (x-pitch*.26,x+pitch*.26):
                b.cyl(u(off,-1.79),.147,3.817,.108,'lamp',12)
            if post:
                text3('主题邮局 · 咖啡','POST COFFEE',u(x,-.558,2.982),t,.241,'litname',LIFE+'/公共标识',.009)
                for xx in [-1.685,1.685]:b.block(u(x+xx,-.562),.05,.052,1.52,1.251,'nightolive',t)
                for s in [-1,1]:foliage_box(b,u,x+1.77*s,-1.378,.112,1.373,.566,.642,'postgreen',rng,'POST COFFEE')
                b.cyl(u(x-2.13,-2.38),.174,.103,1.009,'postgreen',16)
                b.cyl(u(x-2.13,-2.38),.253,.899,.431,'postgreen',16)
                b.cyl(u(x-2.13,-2.38),.287,1.33,.071,'postgreen',16,.191)
                b.block(u(x-2.13,-2.629),.264,.028,1.14,.062,'black',t)
            elif unit%2:
                foliage_box(b,u,x-pitch*.5+.962,-2.836,.103,1.445,.527,.526,'wood',rng)
            if unit%3==0 and g.contains(u.r(x,2.7,3.,1.8)):vent(b,u(x,2.7),t,h,2.53,1.625,1.21)
            unit+=1
def counter(b,a):
    b.block(a(0,2.),5.44,5.61,.103,.055,'postsill',a.t)
    b.block(a(0,2.199),5.39,4.81,3.767,.203,'milk',a.t)
    for x in [-1.77,0,1.77]:b.block(a(x,2.12),.163,3.82,3.739,.026,'postceiling',a.t)
    b.block(a(0,4.5),5.42,.14,.17,3.58,'postrear',a.t)
    b.block(a(.28,2.93),3.71,.7,.158,1.,'postwood',a.t)
    b.block(a(.28,2.93),3.86,.802,1.158,.072,'offwhite',a.t)
    for j in range(-18,19):b.block(a(.28+j*.098,2.564),.052,.037,.178,.938,'coffeewood',a.t)
    for x in [-1.61,-.58,.56,1.63]:
        b.cyl(a(x,1.875),.042,2.849,.93,'poststripe',8)
        b.cyl(a(x,1.875),.168,2.714,.137,'postlamp',12,.053)
    for x in [-1.06,1.13]:
        b.block(a(x,4.28),1.63,.13,1.78,.841,'nightolive',a.t)
        for m in range(6):
            b.block(a(x-.15,4.194),.89-.061*(m%3),.027,1.86+m*.121,.027,'milk',a.t)
        for y in [.32,1.75]:
            p=a(x*1.75,y)
            b.cyl(p,.346,.772,.065,'offwhite',16)
            b.cyl(p,.046,.158,.614,'metal',6)
            b.cyl(p,.21,.152,.073,'poststripe',10)
    for x in [-2.58,2.5]:
        for k in range(4):
            b.block(a(x,1.735),.336,3.26,.669+.474*k,.064,'milk',a.t)
            for j in range(12):b.cyl(a(x,.275+.264*j),.072,.733+.474*k,.183,'barndoor' if j%3 else 'jade',8)
def canteen(i):
    b=body(i);r=REG[i];g=r['g'].simplify(.26);h=r['h'];c,l,w,t=extent(g)
    if i==263927455:
        from commons import autumn_new,QOLD,change_era
        autumn_new()
        if HI:
            old=Body('秋谷苑 · 修缮前示意',QOLD,{'参照':'G1/45，修缮前的简化外观'})
            autumn(old,g,13.8,c,l,w,t)
            old.save()
            change_era(1)
        return
    elif i in (266233208,266233209):spring(b,g,i,10.2)
    elif i==1560972528:return summer(b,g,h)
    else:shopping(b,i,g,h)
    b.save()
def market_plaza():
    c=(350.77,300.44)
    from commons import A
    from shrubs import plant,globe
    plant('秋谷苑 · 西南角灌丛',GREEN+'/食堂绿植',[(A(-1.915,1.798,.111),A.t,(1.45,1.521,1.065))],globe,True)
    b=Body('满天星广场 · 经纬线与灯点',STREET,{'资料':'G1 • 位置按主要步道交点，铺装样式及灯点图案为示意。'})
    for j,(r,col) in enumerate([(11.7,'starrock'),(11.31,'paving'),(10.528,'starrock2'),(10.178,'paving2'),(8.2,'apron'),(6.1,'paving'),(2.29,'starrock'),(1.886,'plazaedge')]):
        b.cyl(c,r,.086+.004*j,.032,col,96)
    # G1/45 and P2/47 show the pieced stone along the edge of the square.
    for j in range(48):
        t=pi*j/24;d=pi/24
        b.plane(Polygon([shift(c,10.434,t-d+.0024),shift(c,8.23,t),shift(c,10.434,t+d-.0024)]),.143,'plazaedge' if j%2==0 else 'sandlight')
        t=pi*j/24
        b.band(shift(c,2.32,t),shift(c,10.48,t),.056 if not j%3 else .024,.153,.009,'acopper' if j%3 else 'starrock')
        for n in range(7):
            if (j+n)%2:continue
            r=2.662+1.123*n
            p=shift(c,r,t)
            b.cyl(p,.094,.147,.021,'steelblue',8)
            b.cyl(p,.068,.168,.016,'lamp',8)
    for r in [2.81,4.362,6.02,8.12,9.87]:
        b.plane(ring(c,r,.052,96),.152,'acopper')
    for j in range(8):
        t=j*pi*.25
        b.plane(Polygon([shift(c,.38,t-.376),shift(c,1.71 if j%2==0 else 1.23,t),shift(c,.38,t+.376),c]),.154,'goldcream' if j%2 else 'acopper')
    text3('满天星 · 纬度',"31°14' N",(350.8,297.34,.158),0,.468,'metalgrate',STREET,.007,True)
    text3('满天星 · 经度',"121°29' E",(350.8,303.57,.158),0,.468,'metalgrate',STREET,.007,True)
    for s in [-1,1]:
        for j in range(5):
            p=(351+s*(13.04+.04*j),291+j*4.2)
            if REG[266233207]['g'].distance(Point(p))<.94:continue
            b.cyl(p,.193,.112,.537,'granite',16)
            b.cyl(p,.203,.649,.045,'silver',16)
    b.save()
if __name__=='__main__':
    for i in [266233207,266233212,266233208,266233209,263927455,1560972528]:canteen(i)
    market_plaza();print(stats)
