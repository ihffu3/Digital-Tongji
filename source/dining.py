"""Summer dining court. Two levels, planting ledges, mixed seating, central
rooflight and an outdoor terrace. P2/32–40 and P4. Layout and stall names in
part illustrative. Furniture and lights are independent editable objects."""
from pengyuan import *
from scatter import cloud,oval
from residences import roomlight
palette("""
foodchar=373937 foodwall=ebe8e1 foodalum=c8c7c2 foodbase=94928b foodsatin=cdc3b8 foodgrain=d8d3c9
foodslate=726e69 foodlit=fff8e8 foodblue=28535f foodred=bd3022 foodaqua=63bfb4 foodgold=edaa32
foodorange=eb842a foodlemon=e6ac19 foodlime=7daf41 foodice=f4f3ef foodoak=deb987 foodmaple=e6c490
foodseat=a7a3a2 foodtrim=797677 foodjar=ae7c56 foodleaf=709446 foodleaf2=50733d foodleaf3=4b8136
foodpaint=e9e4d9 dishglass=83a1a8 foodpot=c69058 fooddirt=554239 foodwarm=a77a58 foodcard=ece9dc
foodmenu=22557a foodline=86b7cd foodbun=edd2a6 foodnoodle=d5a255 foodfry=bb7037 foodtea=b27038
foodfrost=abdaea foodfruit=be493e foodcream=f0bd72 foodbroc=66823a foodblack=4e4945 foodink=192932
""")
G=CP+'/夏菽苑'
X=PG_E;V=PG_W;Y=PG_N;U=PG_FRONT
B0=.196;B1=4.783;TOP=9.69
skyY=22.017;skyX=.11
skyP=PG.r(skyX,skyY,38.561,4.694)
def box0(b,x,y,l,w,z,h,m):pg(b,PG,x,y,l,w,z,h,m)
def light(x,y,z,w,l,pow,name='夏菽苑 · 灯光'):
    if not bpy:return
    d=bpy.data.lights.new(name,type='AREA');d.energy=pow;d.shape='RECTANGLE';d.size=w;d.size_y=l;d.color=(1.,.914,.824)
    ob=bpy.data.objects.new(d.name,d)
    ob.location=PG(x,y,z);ob.rotation_euler[2]=PG.t;collection(G).objects.link(ob)
def window(b,a,x,y,l,z,h,n,wall='pgchrome',door=False,panes='dishglass'):
    pg(b,a,x,y,l,.056,z,h,panes)
    for j in range(n+1):pg(b,a,x+(j/n-.5)*l,y,.077,.192,z,h,wall)
    for ht in ([.0,.117,h-.684,h-.04] if door else [.0,.658,1.41,h-.05]):
        pg(b,a,x,y,l,.146,z+ht,.063,wall)
    if door:
        for s in (-1,1):pg(b,a,x+.178*s,y-.124,.058,.075,z+.892,.782,'pgchrome')
def glazing(b):
    # Wide masonry fascias and deeply set segmented window strips.
    a=PG
    for k,(z,top) in enumerate([(B0,B1),(B1,TOP)]):
        throat=3.169 if not k else 2.431
        sill=.991 if k else .706
        for ax,length,base in [(Axis(a(X,Y),a.t+pi),X-V,'pgface'),(Axis(a(V,Y),a.t-pi/2),Y-U,'pgblock')]:
            pg(b,ax,length*.5,.091,length,.237,z+throat+sill,top-z-throat-sill,base)
            if length>47 and not k:
                for start,end in [(0.,22.104),(27.842,length)]:
                    pg(b,ax,(start+end)*.5,.12,end-start,.261,z,sill,base)
            else:pg(b,ax,length*.5,.12,length,.261,z,sill,base)
            opening=(3.914,length-4.494)
            if length>47:
                opening=(6.234,length-4.682)
            for p,q in [(0.,opening[0]),(opening[1],length)]:
                pg(b,ax,(p+q)*.5,.164,q-p,.341,z,top-z,base)
            p,q=opening
            if length>47 and not k:
                for start,end in [(p,22.114),(27.832,q)]:
                    window(b,ax,(start+end)*.5,.161,end-start,z+sill,throat,round((end-start)/1.672))
            else:window(b,ax,(p+q)*.5,.161,q-p,z+sill,throat,round((q-p)/1.672))
            for off in [p+8.654,q-9.991]:
                pg(b,ax,off,.035,.579,.413,z+sill,throat,'pgface' if length>47 else 'pgblock')
            if length>47 and not k:
                window(b,ax,24.941,-.287,5.789,z,3.843,4,'pgchrome',True)
                pg(b,ax,25.074,-1.1,10.717,2.733,3.896,.238,'pgcap')
                pg(b,ax,25.098,-2.455,10.713,.101,3.919,.049,'pglow')
                pg(b,ax,25.09,-.623,10.527,.174,3.17,.763,'pgface')
                text3('夏菽苑 · 北入口','夏 菽 苑',ax(25.114,-.741,3.573),ax.t,.541,'pggold',G,.014)
                for s in [-1,1]:pg(b,ax,25.093+4.928*s,-1.961,.192,.272,.133,3.784,'pgchrome')
        box0(b,X-.113,(Y+PG_S)/2,.306,Y-PG_S,z,top-z,'pgpiers')
        box0(b,(X+V)/2,U+.067,X-V,.205,z,top-z,'foodwall')
        box0(b,28.933,PG_S+.128,7.512,.244,z,top-z,'pgpiers')
        box0(b,25.171,(U+PG_S)*.5,.347,U-PG_S,z,top-z,'pgface')
        ax=Axis(a(X,PG_S),a.t+pi/2)
        for off in [12.716,24.519]:
            window(b,ax,off,-.15,5.916,z+1.361,1.492,5,panes='glass3')
        for j in range(4):
            pg(b,ax,11.196+j*2.283,-.129,1.296,.212,z+.968,1.542,'pgscreen')
            for h in range(12):pg(b,ax,11.196+j*2.283,-.266,1.226,.084,z+1.084+.106*h,.039,'pgchrome')
        if not k:
            pg(b,ax,16.878,-1.017,23.032,2.284,3.917,.24,'pgblock')
            for q in [7.267,14.268,24.673]:pg(b,ax,q,-.153,2.541,.139,z+.026,2.966,'pgdeck')
    for ht in [4.363,7.871]:
        box0(b,(X+V)/2,Y+.067,X-V+.14,.177,ht,.236,'pgface')
    # Create a real large roof opening. An external glass arch follows P2/38.
    b.solid(PG_DINING,.033,B0-.033,'pgblock','foodgrain')
    b.solid(PG_DINING-PG.r(-17.919,12.732,5.01,8.894),B1-.332,.333,'foodwall','foodgrain')
    b.solid(PG_DINING-skyP,TOP-.469,.488,'foodwall','pgdeck')
    parapet(b,PG_DINING,TOP,PGD-TOP,.375,'pgface')
    for p,q in edges(PG_DINING):
        b.band(p,q,.384,PGD,.068,'pgside',.101,-.168)
    for p,q in edges(skyP):
        b.band(p,q,.316,TOP-.515,.988,'foodwall',.119,.102)
    def rib(x,k):
        t=pi*(k/18-.5)
        return a(x,skyY+2.401*sin(t),TOP+.398+2.476*cos(t))
    for j in range(18):
        if j%6==0:b.rod(rib(skyX-19.27,j),rib(skyX+19.27,j),.028,'pgchrome',6)
        b.face([rib(skyX-19.27,j),rib(skyX+19.27,j),rib(skyX+19.27,j+1),rib(skyX-19.27,j+1)],'dishglass')
    for j in range(19):
        x=skyX-19.28+j*38.56/18
        for k in range(18):b.rod(rib(x,k),rib(x,k+1),.048,'pgchrome',7)
        if j%3==0:box0(b,x,skyY,.278,4.975,TOP-.892,.576,'foodwall')
        if j in (0,18):b.face([rib(x,i) for i in range(19)],'dishglass')
    # Roof service bay, ventilator screens, planted strips and two banks of panels.
    for i in range(6):
        x=-16.07+i*5.984
        rooftop_panel(b,a,x,17.154,5.889,3.142,TOP+.327,2.451,4)
        for y in [27.134,30.812]:
            box0(b,x,y,5.721,3.342,TOP+.06,.38,'pgblock')
            box0(b,x,y,5.403,3.126,TOP+.441,.103,'mossroof')
            for k in range(2):box0(b,x+2.524*k-1.391,y+.077,2.399,2.544,TOP+.551,.329,'foodleaf2' if not k else 'foodleaf')
    for j in range(2):
        x=25.566+j*3.712
        for k in range(4):vent(b,a(x,8.532+k*3.217),a.t,TOP+.064,3.31,2.644,1.32,True)
    box0(b,25.309,31.293,7.114,8.097,TOP,.426,'pgblock')
    for j in range(3):vent(b,a(25.311,28.928+j*2.203),a.t,TOP+.454,5.974,1.896,.694,True)
def dining_chair(kind):
    m=['foodorange','foodlemon','foodlime','foodice'][kind]
    b=Body('夏菽苑座椅 '+str(kind+1),G)
    if kind<2:
        for s in [-1,1]:
            a=Axis((0,0))
            for d in (-1,1):
                b.rod((.176*s,.167*d,.413),(.246*s,.231*d,.021),.01,'pgchrome',7)
            b.rod((.246*s,-.231,.021),(.246*s,.231,.021),.011,'pgchrome',6)
            b.rod((.173*s,-.167,.42),(.173*s,.167,.42),.015,'pgchrome',6)
    else:
        for s in [-1,1]:
            for d in [-1,1]:
                b.rod((.132*s,.135*d,.389),(.184*s,.197*d,.022),.032,'foodwarm',8,.021)
            b.rod((.142*s,-.125,.343),(.142*s,.125,.343),.026,'foodoak',8)
    oval(b,(0,.026,.433),(.229,.212,.042),m,16,7)
    def point(i,k):
        q=(i-7.)/7
        z=[.413,.496,.582,.687,.794,.857][k]
        d=(.181 if not k else (.169 if k<3 else .201))*(1.-.136*q**6 if k==5 else 1.)
        if kind>=2:d*=1.11
        return (q*d,-.19-.051*k/5+.047*q*q,z-((.076 if kind>=2 else .018)*q*q if k>=4 else 0.))
    for i in range(14):
        for k in range(5):
            if kind<2 and k in [1,2] and abs(i-6.5)<4.:continue
            mt='foodice' if kind<2 else m
            p0,p1,p2,p3=point(i,k),point(i+1,k),point(i+1,k+1),point(i,k+1)
            b.face([p0,p1,p2,p3],mt,True)
            if k==4:b.rod(p2,p3,.009,mt,5)
            if i in [0,13]:b.rod(p1,p2,.01,mt,5)
    return b.save((0,0,0),True)
def meal():
    b=Body('夏菽苑 · 餐盘',G)
    b.block((0,0),.372,.248,.0,.014,'foodblue')
    for x,y,sz,mt in [(-.071,.021,.086,'foodcard'),(.084,.06,.052,'foodbroc'),(.084,-.056,.053,'foodfry')]:
        b.cyl((x,y),sz*.619,.012,.045,'foodice',12,sz)
        b.cyl((x,y),sz*.916,.056,.011,mt,13)
        for j in range(5):oval(b,(x+sz*.444*cos(j*1.25),y+sz*.46*sin(j*1.25),.064+j*.001),(.02,.014,.011),mt,7,4)
    for j in [-1,1]:b.block((-.016,-.089+.017*j*.5),.232,.006,.013,.008,'foodpot')
    return b.save((0,0,0),True)
def case_light(b,a,x,y,z,r=.791):
    for j in range(6):
        d=pi*j/3
        p=a(x+r*cos(d),y+r*sin(d));q=a(x+r*cos(d+pi/3),y+r*sin(d+pi/3))
        b.band(p,q,.087,z,.091,'foodalum',.048)
        b.band(p,q,.068,z-.019,.021,'foodlit',.035)
        if j%2==0:b.cyl(p,.006,z+.085,.714,'pgscreen',5)
def ceiling(b,z,h,up):
    a=PG;top=z+h
    for j in range(6):
        x=-17.959+j*7.175
        for y in [11.363,19.263,24.86,33.438]:
            box0(b,x,y,.655,.689,z,h,'foodwall')
            box0(b,x,y,.702,.737,z,2.304,'foodoak')
            for k in range(5):box0(b,x-.276+k*.136,y,.009,.743,z+.075,2.205,'foodmaple')
        for y in [13.194,30.264]:
            box0(b,x,y,.345,13.114,top-.389,.392,'foodwall')
    for y in [10.673,18.645,25.504,33.763,36.91]:
        box0(b,-.771,y,40.628,.211,top-.335,.335,'foodwall')
    for i in range(2):
        y0=15.388+i*13.513
        for ddy,r in [(-1.047,.072),(-.687,.103),(1.378,.097),(1.611,.062)]:
            b.rod(a(-20.471,y0+ddy,top-.586),a(19.57,y0+ddy,top-.586),r,'foodalum',9)
            for k in range(10):b.rod(a(-19.61+k*4.216,y0+ddy,top-.586),a(-19.523+k*4.216,y0+ddy,top-.586),r+.023,'pgchrome',9)
        box0(b,-.413,y0-2.105,39.666,.682,top-.455,.29,'foodalum')
        box0(b,-.54,y0+2.628,39.67,.078,top-.867,.083,'foodlit')
        for j in range(7):
            x=-17.338+j*5.446
            box0(b,x,y0+1.141,1.275,1.013,top-.632,.318,'foodice')
            box0(b,x,y0+1.141,1.179,.907,top-.648,.031,'foodalum')
            box0(b,x,y0+1.141,.945,.578,top-.67,.027,'foodchar')
            for k in range(7):
                box0(b,x,y0+.86+.093*k,.883,.036,top-.688,.033,'foodalum')
            if j%2:continue
            for d,u in [(0.,0.),(1.46,0.),(.724,1.256)]:
                if up:case_light(b,a,x+d,y0+u-.315,top-1.046,.843)
                else:
                    for e in [-1,1]:
                        box0(b,x+d+.692*e,y0+u,.058,1.429,top-.88,.051,'foodlit')
                        box0(b,x+d,y0+u+.691*e,1.402,.058,top-.88,.049,'foodlit')
        for x in [-13.182,-.35,12.816]:
            light(x,y0,top-1.102,7.841,6.957,156.51)
    for x in [-11.381,2.19,14.731]:
        for y in [21.787,34.479]:
            light(x,y,top-.94,7.558,4.091,154.137 if up else 148.921)
    for x in np.arange(-21.,28.,1.319):
        box0(b,x,23.69,.013,29.736,z+.002,.005,'foodbase')
    for y in np.arange(8.,38.5,1.319):
        box0(b,.121,y,42.841,.013,z+.002,.005,'foodbase')

def counter(b,z,up):
    # Looking east toward the common serving line.
    a=Axis(PG(20.381,22.778),PG.t-pi/2)
    h=3.711
    titles=['自选快餐','风味小吃','营养早餐','手工小面','炒饭炒面','油泼鸡','汤粉','麻辣烫']
    if up:titles=titles[::-1]
    pg(b,a,0,-.87,29.66,4.017,z+.006,.016,'foodslate')
    pg(b,a,0,.174,29.233,2.372,z+h-.269,.597,'foodice')
    pg(b,a,0,-.49,29.66,.156,z+2.436,.942,'foodblue')
    pg(b,a,0,-.568,29.58,.057,z+2.367,.078,'pgchrome')
    pg(b,a,0,-.477,29.522,.148,z+3.361,.087,'pgchrome')
    pg(b,a,0,1.481,29.671,.181,z+.04,h-.32,'foodink')
    for k in range(8):
        x=(k-3.5)*3.594
        m='foodred' if k in (1,5) else 'foodlit'
        label=titles[k]
        text3('夏菽苑 · 档口 '+label,label,a(x+.15,-.598,z+2.931),a.t,.411,m,G,.011)
        b.rod(a(x-1.041,-.573,z+2.907),a(x-1.041,-.62,z+2.907),.214,'foodgold' if m=='foodlit' else m,14)
        for j in range(3):
            p=x-1.156+j*.114
            pg(b,a,p,-.643,.023,.018,z+2.805,.152+j*.051,'foodice')
        pg(b,a,x,.051,3.587,1.143,z,.986,'foodsatin')
        pg(b,a,x,-.146,3.497,.955,z+.986,.082,'foodchar')
        pg(b,a,x,1.29,3.416,.245,z+1.023,1.357,'foodblack')
        pg(b,a,x,.318,2.631,.613,z+1.074,.1,'foodalum')
        for j in range(5):
            pg(b,a,x-.999+j*.499,.276,.397,.391,z+1.171,.035,'foodchar')
            pg(b,a,x-.999+j*.499,.258,.371,.348,z+1.198,.023,['foodfry','foodnoodle','foodbroc','foodtea'][j%4])
        for s in [-1,1]:
            u=x+s*.652
            pg(b,a,u,.428,1.248,.113,z+1.647,.682,'foodchar')
            pg(b,a,u,.357,1.175,.061,z+1.677,.614,'foodmenu')
            for r in range(5):
                pg(b,a,u-.152,.313,.592-.078*(r%3),.029,z+1.772+r*.094,.024,'foodline')
                pg(b,a,u+.312,.313,.161,.029,z+1.772+r*.094,.024,'foodline')
            pg(b,a,x+s*1.642,.316,.374,1.619,z+.018,2.454,'foodwall')
        pg(b,a,x+.961,-.567,.307,.161,z+1.072,.317,'pgchrome')
        pg(b,a,x+.961,-.672,.263,.049,z+1.132,.214,'foodink')
        b.cyl(a(x,-1.141),.08,z+3.259,.181,'foodlit',10)
    for x in [-10.,0.,10.]:
        pos=a(x,-1.461)
        if bpy:
            d=bpy.data.lights.new('档口 · 层灯',type='AREA');d.energy=48.286;d.shape='RECTANGLE';d.size=5.58;d.size_y=1.36;d.color=(1.,.89,.77)
            ob=bpy.data.objects.new(d.name,d);ob.location=(*pos,z+3.213);ob.rotation_euler[2]=a.t
            collection(G).objects.link(ob)
def planter(b,a,x,y,L,z,seed=17):
    pg(b,a,x,y,L,.431,z,.844,'foodmaple')
    pg(b,a,x,y,L-.059,.403,z+.84,.022,'fooddirt')
    rng=random.Random(seed)
    for j in range(round(L/.143)):
        u=x-L*.5+.082+j*.143
        for k in range(3):
            oval(b,a(u+rng.uniform(-.049,.049),y+rng.uniform(-.134,.134),z+rng.uniform(.907,1.031)),
                (rng.uniform(.076,.151),.073,rng.uniform(.105,.166)),rng.choice(['foodleaf','foodleaf2','foodleaf3']),6,4,rng.uniform(.1,6.3),.283,rng)
def tables(b,z,up,people):
    a=PG
    rng=random.Random(40153+int(up)*5)
    def chair(x,y,rot,kind):people[kind].append((a(x,y,z+.012),a.t+rot,(1.,1.,1.)))
    def tray(x,y,t):people[4].append((a(x,y,z+.793),t+a.t,(1.,1.,1.)))
    def small(x,y,k=0):
        # Four moulded side chairs, alternating warm seats.
        if k%4==1:b.cyl(a(x,y),.542,z+.738,.052,'foodmaple',24)
        else:
            table=a.r(x,y,.848,.871).buffer(.075,quad_segs=5)
            b.solid(table,z+.734,.056,'foodmaple')
        b.cyl(a(x,y),.048,z+.074,.689,'foodchar',9)
        for j in range(4):
            t=j*pi/2
            p=shift(a(x,y),.41,t+a.t+pi*.25)
            b.rod(a(x,y,z+.076),(*p,z+.042),.019,'foodchar')
            b.cyl(p,.022,z+.013,.043,'foodchar',8)
            rr=.782+rng.uniform(.0,.072)
            chair(x+rr*cos(t),y+rr*sin(t),t+pi*.5+rng.uniform(-.073,.073),rng.randrange(2))
            if rng.random()<.031:tray(x+.226*cos(t),y+.226*sin(t),t+pi/2)
    def long(x,y,s,n=4,bench=True):
        # Upholstered banquette, continuous cushion and opposite row of chairs.
        l=.676*n
        box0(b,x,y,l,.886,z+.744,.046,'foodice')
        for u in [x-.5*l+.157,x+.5*l-.157]:
            for v in [-.348,.348]:box0(b,u,y+v,.071,.072,z+.014,.73,'foodwall')
        if bench:
            v=y+.817*s
            box0(b,x,v,l+.061,.537,z+.021,.346,'foodoak')
            box0(b,x,v,l+.104,.567,z+.36,.098,'foodseat')
            for k in range(2*n):
                box0(b,x+(k+.5-n)*.338,v+.22*s,.33,.13,z+.439,.449,'foodseat')
        for k in range(n):
            u=x+(k+.5-n*.5)*.676
            chair(u,y-.75*s,0. if s>0 else pi,2)
            if not bench:chair(u,y+.749*s,pi if s>0 else 0.,2)
            if rng.random()<.065:tray(u,y+.198*s,0. if s<0 else pi)
    # Clear column lines alternate with table bands.
    for x in [8.743,11.345,14.019]:
        for j,y in enumerate([13.97,16.742,20.433,23.281,27.324,30.174,34.865]):
            if abs(x-10.741)<1.21 and y in [20.433,23.281]:continue
            small(x,y,j+(0 if up else 1))
    for i,x in enumerate([-14.32,-7.199,-.058,6.852]):
        if i==3:continue
        for y in [15.338,22.08,29.013]:
            if not up and x<-13. and y<16.:continue
            planter(b,a,x,y,6.385,z,i*31+int(y))
            for s in [-1,1]:
                for k in [-1,1]:
                    long(x+1.562*k,y+s*1.426,-s,4)
    for x in [-14.372,-7.276,.11,7.329]:
        for k in [-1,1]:
            xx=x+1.51*k
            if xx>7.2 or (not up and xx>3.021):continue
            small(xx,35.87,int(xx))
    # Clerestory bar with pot plants, low stools and informal group seating.
    box0(b,-3.494,10.738,23.784,.715,z+.957,.072,'foodoak')
    box0(b,-3.494,10.424,23.717,.082,z+.062,.924,'foodchar')
    for k in range(24):
        u=-14.728+.948*k
        if min(abs(u-c) for c in [-10.784,-3.609,3.566])<.683:continue
        b.cyl(a(u,10.507),.066,z+1.026,.132,'foodice',9,.092)
        for r in range(4):
            oval(b,a(u+.061*cos(r*1.57),10.541+.056*sin(r*1.57),z+1.237),(.043,.037,.108),'foodleaf' if r%2 else 'foodleaf2',7,4,a.t+r)
        pos=a(u,11.429)
        b.cyl(pos,.193,z+.665,.067,'foodice',14)
        for j in range(4):
            t=j*pi*.5
            p=shift(pos,.198,t+a.t)
            b.rod((*p,z+.01),(*shift(pos,.132,t+a.t),z+.673),.021,'foodoak',6)
        b.solid(ring(pos,.174,.017,12),z+.216,.029,'foodchar')
    for x,m in [(-7.19,'foodaqua'),(1.126,'foodgold')]:
        box0(b,x,32.076,6.729,.24,z+.12,2.871,m)
        planter(b,a,x,31.632,6.78,z,2833)
    # Lounge alcove and round table.
    for k in range(2):
        x=-19.72;y=26.867+5.595*k
        box0(b,x,y-2.461,3.617,.128,z,3.219,'foodwall')
        b.cyl(a(x,y),.773,z+.719,.061,'foodoak',32)
        b.cyl(a(x,y),.093,z+.021,.707,'foodchar',9)
        for j in range(6):
            t=j*pi/3
            chair(x+1.057*cos(t),y+1.057*sin(t),t+pi/2,3)
    if up:
        for i,y in enumerate([14.022,17.375,20.828]):
            x=-19.438
            b.cyl(a(x,y),.484,z+.762,.039,'foodchar',20)
            b.cyl(a(x,y),.054,z+.012,.752,'pgonyx',8)
            for j in range(3):
                t=j*2*pi/3
                chair(x+.782*cos(t),y+.782*sin(t),t+pi/2,3)
def stair(b):
    h=B1-B0
    for j in range(28):
        x=-19.331 if j<14 else -16.923
        y=9.607+(j if j<14 else 27-j)*.356
        box0(b,x,y,2.27,.361,B0,h*(j+1)/28,'foodpaint')
        box0(b,x,y,2.271,.347,B0+h*(j+1)/28,.021,'foodbase')
    box0(b,-18.127,15.673,4.74,2.73,B0,.5*h,'foodwall')
    for k in [-1,1]:
        x=-18.119+k*1.185
        for dx in [-1.106,1.106]:
            p=PG(x+dx,9.547,(B0 if k<0 else B1)+1.071)
            q=PG(x+dx,14.334,B0+h*.5+1.075)
            b.rod(p,q,.037,'pgchrome',8)
            for i in range(11):
                pt=lerp(p,q,i/10)
                b.cyl(pt[:2],.016,p[2]+(q[2]-p[2])*i/10-1.113,1.112,'pgchrome',7)
    for x in [-20.48,-15.452]:box0(b,x,12.963,.135,8.42,B1,.973,'foodwall')
def dinner():
    b=body(1560972528)
    glazing(b)
    stair(b)
    b.save()
    if not HI:return
    placements=collections.defaultdict(list)
    for k,(z,h) in enumerate([(B0,B1-B0-.337),(B1,TOP-B1-.474)]):
        b=Body('夏菽苑 · '+('二楼风味档口' if k else '一楼用餐区'),G,{'参照':'P2 / 34–40，P4','说明':'柱距、铺地、桌椅、档口及排列为推绘，保留临窗与通高中廊。'})
        ceiling(b,z,h,bool(k));counter(b,z,bool(k));tables(b,z,bool(k),placements);b.save()
    for k,p in placements.items():
        asset=dining_chair(k) if k<4 else meal()
        cloud('夏菽苑 · '+['橙色座椅','柠黄座椅','绿椅','小厅座椅','餐盘'][k],G,p,asset,None,'用餐区')
    print('[Canteen]',{k:len(pts) for k,pts in placements.items()},flush=True)
def food_views(cam):
    a=PG;z=B1
    cam('256 夏菽苑 · 采光中廊',a(13.932,15.674,z+1.578),a(-4.364,17.921,z+1.677),0,18.936)
    cam('257 夏菽苑 · 风味档口',a(5.016,26.632,z+1.725),a(16.611,20.281,z+1.572),0,21.674)
    cam('258 夏菽苑 · 临窗座席',a(-5.797,37.85,B0+1.599),a(4.862,34.221,B0+1.428),0,22.48)
    cam('259 夏菽苑 · 长桌自习',a(-1.489,17.743,z+1.381),a(8.448,16.291,z+1.251),0,30.111)
    cam('260 夏菽苑 · 窗边吧台',a(6.296,13.983,z+1.735),a(-4.422,10.246,z+1.182),0,33.813)
    cam('261 夏菽苑 · 北侧入口',a(14.065,46.812,1.862),a(6.121,37.791,2.921),0,30.085)
