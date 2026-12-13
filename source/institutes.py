"""Northwest hall exteriors. W2, W3, L3, Q1, R8, S1 and the school plan."""
from schools import School
from planted import nh,nt,nx,eq,ml
from facade import *
from roofs import vent,louvres
from gardens import hedge
palette("""
iwalls=bec1bd isnow=cdccca iacrylic=d8d9d7 ihoney=8e402f iterra=aa5238 ilouvre=363835 iun=616565
islat=909191 ideep=282729 iiron=838784 icobalt=235578 irooftop=656468 iwindowglass=526673
iedge=ced0c9 idull=7b846e iglass=718992 iglass2=333c44 iident=343b42 irib=737876 ishadow=abaeae
""")
def laboratories(i):
    C,a={266345018:(Ninghe,nh),266170483:(Quake,eq),266345019:(Ningtuo,nt),303455672:(Ningxin,nx),303454714:(Maglev,ml)}[i]
    C(i,a).build()
class Hall(School):
    def grooves(self,p,q,z,h,side='iwalls',inc=1.321,wide=4.12,vert=False,depth=.035):
        b=self.b;c=Axis(p,angle(p,q));l=dist(p,q)
        b.band(p,q,.225,z,h,side,0,-.088)
        if HI:
            if vert:
                n=1+int(l/inc)
                for i in range(n+1):
                    b.block(c(i*l/n,-depth*.5-.031),.023 if inc>.36 else .064,depth,z,h,side,c.t)
            else:
                for i in range(1,round(h/inc)):
                    b.band(p,q,.012,z+inc*i,.023 if inc>.4 else .011,'iiron',0,.028)
                if wide:
                    n=1+int(l/wide)
                    for i in range(1,n):b.block(c(i*l/n,-.032),.021,.012,z,h,'ishadow',c.t)
    def cap(self,g,h,shade='tar',edge='isnow',d=.407):
        b=self.b;b.solid(g,h-d-.358,.358,edge,shade)
        if d:parapet(b,g,h-d,d,.218,edge)
    def shutter(self,x,y,d,h,z=.17,ang=0.):
        p=Axis(self.a(x,y),ang+self.t);b=self.b
        b.block(p(),d+.516,.287,z,h+.269,'iun',p.t)
        b.block(p(0,-.17),d,.097,z,h,'ishadow',p.t)
        if HI:
            for j in range(1,round(h/.146)):b.block(p(0,-.233),d,.023,z+j*.146,.014,'islat',p.t)
        for s in [-1,1]:b.block(p(s*(d+.125)*.5,-.142),.117,.374,z,h+.167,'isnow',p.t)
        b.block(p(0,-.581),d+.706,1.28,z+h+.136,.121,'iiron',p.t)
        for j in range(3):
            x=(d-.14)*.5*(j-1)
            b.rod(p(x,-1.141,z+h+.221),p(x,-.036,z+h+.891),.029,'facsteel')
    def fan(self,x,y,z,d,h=1.437):
        b=self.b;a=self.a
        self.block(x,y,d,d,z,h*.602,'isnow')
        b.cyl(a(x,y),d*.462,z+h*.595,h*.405,'iiron',32)
        b.cyl(a(x,y),d*.384,z+h-.005,.008,'ilouvre',32)
        b.cyl(a(x,y),d*.089,z+h,.178,'islat',12)
        if HI:
            for j in range(9):
                p=Axis(a(x,y),self.t+j*2*pi/9)
                b.band(p(0,0),p(.351*d,.113*d),.041*d,z+h,.047,'iwalls')
            for j in range(4):
                r=d*(.145+.067*j)
                for k in range(24):b.band(shift(a(x,y),r,k*pi/12),shift(a(x,y),r,(k+1)*pi/12),.014,z+h+.061,.021,'iiron')
class Ninghe(Hall):
    def oxide(self,p,q,h,facets=2,special=False):
        b=self.b;c=Axis(p,angle(p,q));l=dist(p,q)
        self.stripe(p,q,.234,3.939,max(3,round(l/1.497)),'iglass2','facwire')
        for k in range(facets+1):
            x=k*l/facets
            b.block(c(x,.095),.69,.867,.083,4.095,'iwalls',c.t)
        b.band(p,q,.407,4.122,.529,'isnow',0,.044)
        for k in range(facets):
            x0=l*k/facets+(.46 if k==0 else 1.348);x1=l*(k+1)/facets-(.46 if k==facets-1 else 1.348)
            n=round((x1-x0)/2.469);pitch=(x1-x0)/n
            for j in range(3):
                H=(h-.537-4.633)/3;z=4.633+H*j
                self.stripe(c(x0,0),c(x1,0),z,H-.364,n,'iglass2','facwire')
                b.band(c(x0,0),c(x1,0),.218,z+H*.373,.06,'facwire',0,.141)
                for i in range(n):
                    w=pitch*(.49+((i*4+7)%5)*.039)
                    b.block(c(x0+pitch*i+w/2,-.151),w,.214,z,H-.33,'iterra' if (i+2*j)%5 else 'ihoney',c.t)
                    for k0 in range(3):b.block(c(x0+pitch*i+w/2,-.262),w,.014,z+H*(.231+.22*k0),.013,'ihoney',c.t)
                b.band(c(x0,0),c(x1,0),.437,z+H-.371,.399,'isnow',.034,.112)
            b.block(c(x0-.233,-.119),.489,.454,4.645,h-5.018,'isnow',c.t)
            b.block(c(x1+.233,-.119),.489,.454,4.645,h-5.018,'isnow',c.t)
            if k:
                xm=l*k/facets
                b.block(c(xm,-.117),2.046,.514,4.642,h-5.011,'iwalls',c.t)
                if special:louvres(b,c(xm-.887,-.426),c(xm+.887,-.426),4.666,h-5.445,.185)
        b.band(p,q,.518,h-.842,.842,'isnow',.091,.096)
    def saw(self,x,y):
        a=self.a;b=self.b
        for j in range(4):
            v=y+5.27*j
            z=16.572
            for k in (-1.,1.):
                b.face([a(x+6.809*k,v-2.522,z),a(x+6.809*k,v+2.481,z),a(x+6.809*k,v-2.522,z+2.224)],'iacrylic')
            self.block(x,v-2.49,13.634,.111,z,2.221,'iwindowglass')
            for n in range(9):self.block(x-6.79+n*1.697,v-2.526,.086,.187,z,2.211,'facgray')
            b.face([a(x-6.986,v-2.604,z+2.265),a(x+6.986,v-2.604,z+2.265),a(x+6.986,v+2.599,z),a(x-6.986,v+2.599,z)],'iacrylic')
            self.block(x,v-2.57,13.98,.139,z+2.13,.142,'isnow')
    def build(self):
        b=self.b;a=self.a
        main=a.r(17.35,20.45,34.7,40.9)
        b.solid(main,-.159,.421,'facgray','facgranite')
        self.oxide(a(0,40.9),a(0,0),17.283)
        self.oxide(a(34.7,0),a(34.7,40.9),17.283,2,True)
        self.stripe(a(0,0),a(34.7,0),.233,16.429,20,'iwindowglass','facwire',.132,.317)
        self.stripe(a(34.7,40.9),a(0,40.9),.293,16.278,23,'iglass2','facwire')
        for z in [4.321,8.589,12.576,16.385]:self.block(17.35,-.139,34.949,.661,z,.397 if z<16 else .79,'isnow')
        for j in range(4):self.block(17.35,-.76-j*.36,15.767,1.52+j*.68,.167-.038*j,.126,'facgranite')
        self.stripe(a(13.097,-.257),a(21.624,-.257),.248,3.249,7,'iglass','facsteel')
        for j in range(8):self.block(13.219+j*1.191,-.404,.063,.109,.345,3.13,'facwire')
        self.block(17.35,-1.694,11.734,3.316,3.468,.129,'iiron')
        for k in range(10):self.block(12.18+k*1.15,-1.698,.091,3.287,3.581,.087,'facgray')
        self.plate('宁 和 馆',17.35,-.498,4.516,.456,'iident')
        self.cap(main,17.283,'irooftop')
        rooflight(b,a(18.716,16.643),10.626,16.382,a.t,16.887,'iglass2')
        for j in range(5):self.block(18.719,9.081+j*3.784,10.61,.071,17.429,.071,'iiron')
        for x,y in [(10.918,14.79),(10.888,21.646),(26.96,21.551),(26.964,14.787)]:vent(b,a(x,y),self.t+pi/2,16.892,3.792,1.547,.945)
        west=a.poly((-65.1,25.3),(-7.05,25.3),(-7.05,55.72),(-48.08,55.72),(-48.08,48.76),(-65.1,48.76))
        for p,q in edges(west):self.grooves(p,q,.099,13.491,'iacrylic',1.61,6.14)
        self.cap(west,13.579,'irooftop','iacrylic')
        wg=a.r(-31.116,45.153,33.861,20.786)
        for p,q in edges(wg):b.band(p,q,.385,13.161,2.22,'iacrylic')
        self.cap(wg,15.383,'tar','iacrylic')
        for x in [-21.33,-17.65]:self.block(x,45.274,.744,20.192,14.989,.48,'iacrylic')
        self.block(-32.045,29.663,9.077,8.623,13.217,.522,'ishadow')
        for j in range(3):vent(b,a(-12.614,27.52+j*2.537),self.t,13.174,3.801,1.962,1.343)
        self.shutter(-58.37,25.219,4.67,4.73)
        core=a.r(14.381,58.176,42.978,34.63)
        for p,q in edges(core):self.grooves(p,q,.09,16.611,'iwalls',.283,0,True)
        self.cap(core,16.948,'iun')
        self.saw(7.557,48.472);self.saw(24.048,48.472)
        back=a.r(16.471,95.249,32.387,40.69)
        for p,q in edges(back):self.oxide(p,q,16.218,2)
        self.cap(back,16.218,'irooftop','isnow')
        for j in range(4):self.fan(24.173,88.526+6.632*j,15.811,6.328,3.172)
        self.block(-9.127,92.311,18.695,45.36,.204,4.672,'facwhite')
        self.block(-9.127,92.311,19.064,45.652,4.858,.194,'irooftop')
        self.stripe(a(-18.54,114.812),a(-18.54,69.483),.299,4.497,24,'iwindowglass','facwire')
        self.block(38.831,57.716,11.563,33.19,.135,14.994,'iwalls')
        self.east()
        self.block(16.194,-9.469,37.418,18.883,.091,.104,'facfloor')
        b.solid(circ(a(15.847,-18.428),5.133),.129,.191,'facgray','grass')
        b.solid(ring(a(15.847,-18.428),5.014,.185),.307,.116,'facwhite')
        for i in range(9):
            x,y=15.847+3.723*cos(2*pi*i/9),-18.428+3.723*sin(2*pi*i/9)
            hedge([a(x-.728,y),a(x+.728,y)],1.781,.862,'purple',.278)
        hedge([a(14.411,-18.428),a(17.283,-18.428)],2.418,1.568,'box',.293)
        b.save()

    def east(self):
        b=self.b;a=self.a
        east=a.poly((44.398,11.219),(82.614,11.219),(82.614,24.883),(85.263,24.883),(85.263,49.647),(82.614,49.647),(82.614,102.2),(44.398,102.2))
        for p,q in list(edges(east))[1:]:
            if dist(p,q)>48:
                self.grooves(p,q,.051,15.324,'iwalls',1.742,7.92)
                for k in range(1,round(dist(p,q)/7.98)):
                    c=lerp(p,q,k/round(dist(p,q)/7.98))
                    b.block(c,.377,.532,.095,15.406,'isnow',angle(p,q))
            else:self.grooves(p,q,.086,15.295,'isnow',1.544,6.111)
        self.cap(east,15.512,'islat','isnow')
        self.grooves(a(44.398,11.219),a(82.614,11.219),3.497,12.038,'islat',.192,0,True,.106)
        self.block(63.488,14.701,38.167,7.162,3.365,.174,'ilouvre')
        self.block(63.488,18.188,38.187,.63,.157,3.214,'iiron')
        for k in range(8):
            x=45.297+5.215*k
            b.cyl(a(x,12.212),.328,.061,3.339,'iiron',22)
            b.cyl(a(x,12.212),.367,.08,.212,'facstone2',20)
        self.block(43.819,11.398,1.329,1.081,3.485,11.891,'isnow')
        self.block(63.514,11.149,38.347,.39,3.316,.217,'iwalls')
        self.block(63.477,11.192,38.432,.497,15.438,.176,'iiron')
        self.plate('上海地面交通工具风洞中心',53.412,11.028,11.667,.592,'facsign',0.,.046)
        self.plate('Shanghai Automotive Wind Tunnel Center',54.804,11.026,11.084,.329,'facsign',0.,.038)
        # Minimal continuous outline above the lettering.
        path=[(49.811,12.341),(49.459,12.583),(49.825,12.759),(50.828,12.81),(51.796,13.416),(52.637,13.485),(53.908,13.268),(54.961,13.025)]
        for p,q in zip(path,path[1:]):b.rod(a(p[0],11.003,p[1]),a(q[0],11.003,q[1]),.079,'facsign',10)
        self.block(62.974,28.806,31.354,24.671,14.936,.367,'islat')
        self.block(63.797,20.817,28.165,9.707,15.303,.482,'irooftop')
        for y in (51,66,81,96):self.block(63.391,y,36.972,.378,15.091,.223,'iiron')
        eastcap=a.r(63.2,69.669,19.573,56.477)
        for p,q in edges(eastcap):b.band(p,q,.367,15.041,3.797,'iacrylic')
        self.cap(eastcap,18.856,'irooftop','iacrylic')
        if HI:
            for i in range(21):self.block(63.229,43.511+2.541*i,18.966,.047,18.44,.086,'iiron')
        self.block(42.997,60.166,21.384,42.721,14.672,1.613,'iwalls')
        self.block(42.997,60.166,21.752,42.918,16.251,.171,'isnow')
        self.block(38.963,15.447,8.769,10.476,.073,3.522,'facglass8')
        self.block(38.963,15.447,8.942,10.765,3.594,.426,'iwalls')
        self.block(40.247,1.346,7.341,19.314,.032,.119,'facfloor2')
        for j in range(3):
            hedge([a(48.699+j*9.094,4.588),a(55.113+j*9.094,4.588)],1.964,.786,'box',.057)

class Ningtuo(Hall):
    """The roof patch centres follow S1. No interior equipment is inferred."""
    def build(self):
        b=self.b;a=self.a
        core=a.r(27.789,51.12,55.58,102.2)
        b.solid(core,.064,.237,'facgranite')
        self.cap(core,18.624,'isnow','ishadow',.661)
        for p,q in edges(core):
            self.grooves(p,q,.288,17.974,'isnow',1.324,5.75)
        roof=a.r(12.971,52.373,22.857,54.825)
        b.solid(roof,18.028,1.392,'iwalls','iacrylic')
        for j in range(2):
            self.block(7.459+j*11.037,52.37,.128,54.725,19.419,.058,'ishadow')
            for i in range(45):self.block(1.961+11.043*j+i*.234,52.38,.036,54.726,19.407,.036,'iacrylic')
        for i in range(4):self.fan(42.391,16.319+6.171*i,17.982,5.416,1.774)
        # Glazing bands flank the high-bay roof. Recessed upper clerestory.
        for y in (8.737,25.931,42.211,58.49,74.77,91.061):
            for s in (-1.,1.):
                x=27.79+27.86*s
                self.stripe(a(x,y-s*7.628),a(x,y+s*7.628),2.095,2.063,11,'iglass','facgray')
                self.stripe(a(x,y-s*7.628),a(x,y+s*7.628),12.276,3.56,11,'iglass2','facgray')
                for k in (0,1,2):self.block(x+s*.068,y,.416,15.322,12.592+1.267*k,.109,'isnow')
                self.block(x+s*.099,y+7.925,.718,.879,.213,17.584,'iwalls')
        self.block(6.398,89.698,24.549,24.935,.168,18.842,'iiron')
        self.block(6.398,89.698,24.931,25.084,18.92,.382,'iwalls')
        for j in range(4):
            z=.459+j*4.429
            self.stripe(a(-5.987,102.137),a(-5.987,77.244),z+.856,2.793,15,'iwindowglass','facwire')
            self.stripe(a(18.612,102.323),a(-5.982,102.323),z+.856,2.793,17,'iglass2','facwire')
            self.block(-6.148,89.68,.489,25.199,z+3.661,.286,'iwalls')
            self.block(6.431,102.503,24.988,.469,z+3.661,.286,'iwalls')
        for i in range(3):
            vent(b,a(1.942,82.361+i*3.471),self.t,19.304,5.023,2.796,1.392)
        self.block(27.783,2.291,55.783,5.263,.103,17.395,'facgray')
        for j in range(3):
            z=.542+j*5.816
            self.stripe(a(.297,-.505),a(55.182,-.505),z+.382,4.672,34,'iglass2','facwire',.113,.186)
            self.block(27.759,-.564,55.774,.461,z+5.064,.588,'isnow')
            if j==2:louvres(b,a(.31,-.596),a(55.277,-.596),z+.537,4.334,.498,3.189)
        for x in [2.214,17.92,35.88,53.382]:self.block(x,-.687,.553,.539,.221,17.616,'iwalls')
        self.block(27.764,-1.964,21.797,4.339,5.021,.417,'islat')
        for i in range(4):
            self.block(27.762,-2.197-.337*i,21.767,4.44+.686*i,.087+.054*(3-i),.092,'facgranite')
        self.plate('宁 拓 馆',27.733,-4.171,5.243,.405,'facsign')
        self.shutter(42.757,102.378,5.363,5.223,.231,pi)
        b.save()

class Ningxin(Hall):
    def inset(self,p,q,n,z=8.624,high=21.854,air=False):
        b=self.b;c=Axis(p,angle(p,q));l=dist(p,q)
        self.grooves(p,q,z,23.39-z,'iiron',.207,0)
        width=l/n
        for i in range(n):
            x=(i+.5)*width
            b.block(c(x,-.143),width-1.072,.199,z+.497,high-z-.503,'iun',c.t)
            b.block(c(x-width*.5,-.316),1.079,.564,z+.087,high-z+.219,'iiron',c.t)
            b.block(c(x,-.488),width,.649,high,.51,'iiron',c.t)
            for j in range(3):
                f=z+.716+j*(high-z-.716)/3.
                self.stripe(c(x-width*.5+.81,-.294),c(x+width*.5-.81,-.294),f+.484,2.825,6,'iglass','facwire',.068,.114)
                for k in range(3):
                    b.block(c(x,-.594),width-1.46,.239,f+.538+1.251*k,.084,'ilouvre',c.t)
                for m in [-1.,1.]:
                    b.block(c(x+m*(width-1.49)/2,-.447),.14,.287,f+.381,3.125,'ishadow',c.t)
                b.block(c(x,-.579),width-1.234,.679,f+.169,.22,'ilouvre',c.t)
                for m in [-1.,1.]:
                    b.block(c(x+m*1.498,-.593),.072,.08,f+.502,2.642,'isnow',c.t)
                    if HI and air:
                        xx=x+m*(2.254 if width>7.8 else 1.437)
                        b.block(c(xx,-.789),.849,.508,f-.446,.604,'facair',c.t)
                        b.rod(c(xx+.116,-1.061,f-.139),c(xx+.116,-1.087,f-.139),.214,'iun',12)
                        for r in [-2,-1,0,1,2]:b.block(c(xx+.116,-1.089),.408,.026,f-.148+.072*r,.012,'iwalls',c.t)
            if HI:
                for k in range(54):b.block(c(x-width*.5,-.616),1.082,.031,z+.189+.236*k,.021,'iun',c.t)
    def build(self):
        a=self.a;b=self.b;g=REG[self.i]['g'].simplify(.379)
        b.solid(g,-.081,.332,'facstone2','facfloor')
        for p,q in edges(g):
            l=dist(p,q);k=max(1,round(l/1.529))
            self.stripe(p,q,.286,8.865,k,'iglass2','facwire',.105,.249)
            b.band(p,q,.342,4.456,.357,'iiron',0,.167)
            b.band(p,q,.274,9.027,.562,'iiron',0,.156)
        self.cap(g,9.721,'irooftop','ishadow')
        # Round-ended wing with a curved penthouse lip.
        arcwing=[(-8.1,-20.6),(-15.1,-24.6),(-17.,-28.8),(-16.3,-32.4),(-14.,-35.7),(-8.2,-38.8),(-.4,-40.1),(7.5,-38.9),(14.,-35.2),(20.1,-30.4),(36.3,-24.4),(44.5,-22.9)]
        for p,q in zip(arcwing,arcwing[1:]):
            b.band(a(*p),a(*q),.474,8.011,1.685,'iiron',.19,.141)
            b.band(a(*p),a(*q),.309,.265,.774,'iwalls',.159,.126)
        block=a.r(35.874,-8.565,87.993,16.894)
        for p,q in edges(block):
            n=max(2,round(dist(p,q)/8.853))
            self.inset(p,q,n,air=dist(p,q)>75.)
        self.cap(block,23.398,'irooftop','iiron',.81)
        self.block(16.224,3.901,32.581,8.209,9.328,12.011,'iwalls')
        for i in range(3):vent(b,a(3.768+7.76*i,4.139),self.t,21.338,4.026,3.433,1.765)
        self.block(36.671,-7.593,73.544,7.311,22.626,.225,'facwire')
        for j in range(5):
            for i in range(18):self.block(2.792+3.901*i,-9.976+1.233*j,3.808,1.187,22.852,.063,'pv')
        # The upper façade extends over a wider two-storey porch.
        self.block(44.122,-19.114,66.692,7.104,7.85,1.742,'iiron')
        for x0,x1 in [(10.772,15.248),(22.984,24.397),(32.111,33.474),(41.261,42.395),(50.122,53.941),(68.889,77.461)]:
            self.grooves(a(x0,-22.945),a(x1,-22.945),.231,8.853,'iiron',.192,0)
        for x0,x1 in [(15.248,22.984),(24.397,32.111),(33.474,41.261),(42.395,50.122),(53.941,68.889)]:
            self.stripe(a(x0,-22.806),a(x1,-22.806),.294,7.562,round((x1-x0)/1.756),'iglass2','islat',.076,.156)
            for z in (3.46,5.091,6.381):
                self.block((x0+x1)*.5,-22.941,x1-x0,.197,z,.071,'facsteel')
        for k in range(5):
            for j in range(4):self.block(70.138+1.644*j,-22.989,.623,.046,1.848+k*.965,.152,'iwalls')
        self.block(61.357,-25.029,16.33,4.938,4.756,.115,'iglass')
        for j in range(10):
            x=53.364+1.789*j
            self.block(x,-25.019,.124,5.042,4.61,.216,'facwire')
            if j in (0,2,3,6,7,9):
                b.rod(a(x,-27.261,4.905),a(x,-23.05,7.491),.043,'iwalls')
        self.block(61.35,-27.536,16.268,.112,4.602,.258,'islat')
        for j in range(4):
            self.block(61.312,-23.919,16.724,2.971+j*.634,.094,.317-.078*j,'facgranite')
        self.lampdoor(Axis(a(61.413,-23.127),a.t),6)
        self.block(60.624,-32.689,11.636,13.918,.026,.092,'facfloor2')
        self.sign(76.312,-26.179,.116,4.217,1.451,'新能源汽车工程中心','',-.145)
        hedge([a(29.784,-31.022),a(47.461,-31.022),a(51.929,-32.019)],3.436,.791,'purple',.027)
        b.save()

class Maglev(Hall):
    def build(self):
        b=self.b;a=self.a;g=a.r(48.211,-12.921,96.422,25.842)
        # Two parallel roof heights. The test line reaches the north-east gable.
        for s in (-1.,1.):
            y=-12.923+s*10.31
            self.grooves(a(48.2+s*48.217,y),a(48.2-s*48.217,y),.07,20.183,'isnow',1.673,6.016)
            self.stripe(a(48.2+s*48.187,y+s*.077),a(48.2-s*48.187,y+s*.077),13.384,2.613,57,'iwindowglass','facgray')
            for j in range(14):
                self.block(1.922+j*7.113,y+s*.133,.604,.649,.086,19.827,'iwalls')
        self.grooves(a(.012,-2.65),a(.012,-23.217),.19,20.264,'isnow',.334,0)
        self.grooves(a(96.414,-23.217),a(96.414,-2.65),.19,20.264,'isnow',.334,0)
        self.cap(a.r(48.211,-12.923,96.422,21.736),20.594,'iacrylic','iwalls')
        if HI:
            for i in range(176):self.block(.661+i*.544,-12.923,.027,21.032,20.161,.061,'isnow')
        for x in (10.021,27.882,45.937,63.992,82.047):rooflight(b,a(x,-11.931),5.491,2.038,a.t,20.191,'iglass')
        self.block(48.184,-23.33,96.46,5.274,.02,15.611,'iwalls')
        self.cap(a.r(48.205,-23.356,96.512,5.731),16.045,'irooftop','isnow')
        self.block(48.183,.672,96.475,7.274,.067,9.671,'iwalls')
        self.stripe(a(96.371,4.351),a(.161,4.351),3.035,3.232,76,'iwindowglass','facwire')
        self.block(48.194,.673,96.766,7.679,9.731,.384,'iglass')
        self.block(48.228,4.267,96.792,.297,9.517,.661,'iwalls')
        self.plate('国家磁浮交通工程技术研究中心',96.679,-12.73,18.669,1.106,'icobalt',pi/2,.062)
        self.plate('高 速 磁 浮 试 验 线',96.687,-12.73,16.877,1.195,'icobalt',pi/2,.064)
        self.shutter(96.652,-18.614,5.664,7.448,.173,pi/2)
        self.shutter(96.652,-8.11,4.682,8.236,.173,pi/2)
        self.block(97.68,-13.391,3.767,3.492,7.543,1.372,'facgranite')
        self.block(96.614,-13.43,.317,5.552,8.143,5.424,'iglass2')
        self.block(97.55,-16.875,2.356,22.257,.041,.099,'facfloor2')
        b.save()

class Quake(Hall):
    """Q1. The white L has two longitudinal and two transverse fissures.
    The glass office wing only occupies the last streetside bay."""
    def fissure(self,p,q,w=4.986):
        b=self.b;l=dist(p,q);ax=Axis(p,angle(p,q))
        b.band(p,q,w,22.437,.277,'iglass2')
        for s in (-1.,1.):
            b.block(ax(l*.5,s*(w/2-.11)),l,.128,22.651,.397,'islat',ax.t)
            for x in (-.103,l+.103):
                b.block(ax(x,s*(w/2-.11)),.323,.238,.217,22.451,'iiron',ax.t)
        for i in range(round(l/1.153)+1):
            b.block(ax(l*i/round(l/1.153),0),.157,w,22.682,.421,'facsteel',ax.t)
        for x in (.018,l-.018):
            b.block(ax(x,0),.159,w,.223,22.302,'iglass',ax.t)
            for k in range(23):
                b.block(ax(x,0),.377,w-.051,.321+k*.991,.122,'facsteel',ax.t)
    def build(self):
        b=self.b;a=self.a
        for x0,y0,x1,y1 in [(0.,0.,34.157,47.554),(39.33,0.,64.412,47.554),(69.673,0.,81.491,47.554),(-.93,52.615,12.472,80.171),(7.194,80.151,12.471,99.845),(22.799,52.615,62.073,99.845)]:
            g=a.r((x0+x1)*.5,(y0+y1)*.5,x1-x0,y1-y0)
            for p,q in edges(g):
                self.grooves(p,q,.158,23.754,'isnow',1.187,3.821)
            self.cap(g,24.0,'iacrylic','iwalls',.246)
        self.fissure(a(36.745,0),a(36.745,47.615),5.184)
        self.fissure(a(67.04,0),a(67.04,47.638),5.271)
        self.fissure(a(0,50.051),a(62.14,50.051),5.093)
        self.fissure(a(17.633,52.616),a(17.633,99.846),10.314)
        rooflight(b,a(75.566,29.147),11.066,5.757,a.t,23.753,'iwindowglass')
        self.block(62.148,99.879,.17,.166,.176,23.752,'ihoney')
        self.block(62.138,75.972,.212,47.681,.075,.377,'ishadow')
        for j in range(15):
            y=55.059+j*2.927
            if j in [4,10]:continue
            self.block(62.171,y,.228,1.536,.831,1.367,'iiron')
            self.block(62.298,y,.074,1.368,.901,1.219,'iglass2')
            self.block(62.357,y,.122,.068,.926,1.164,'facsteel')
            self.block(62.421,y,.502,1.636,.735,.103,'iwalls')
        self.plate('地 震 工 程 馆',62.252,88.884,19.788,2.127,'iident',pi/2,.082)
        self.plate('Earthquake Engineering Hall',62.273,88.884,17.972,.717,'iident',pi/2,.053)
        # Three horizontal zones: street glazing, the red-brown belt and the external blades.
        wall=a.r(96.096,21.583,29.295,45.837)
        b.solid(wall,-.149,.391,'facstone2','facgranite')
        z=14.399
        for p,q in edges(wall):
            if dist(p,q)<1:continue
            l=dist(p,q);axis=Axis(p,angle(p,q))
            n=round(l/1.48)
            self.stripe(p,q,.251,z-.521,n,'iglass2','facwire',.081,.181)
            for j in range(3):
                b.band(p,q,.382,1.779+j*4.495,.093,'iiron',0,.122)
            for k in range(round(l/5.663)):
                b.block(axis(2.381+5.662*k,-.19),.213,.628,.337,13.309,'facwire',axis.t)
            b.band(p,q,1.861,3.999,.594,'ihoney',1.084,.798)
            b.band(p,q,1.953,8.808,.532,'iiron',1.21,.882)
            b.band(p,q,2.003,13.987,.771,'islat',.91,.917)
            for j in range(9):
                b.band(p,q,.783,9.529+.509*j,.107,'ilouvre',1.709,1.301)
            for k in range(round(l/2.961)+1):
                u=k*l/round(l/2.961)
                b.block(axis(u,-1.018),.083,.153,9.128,5.132,'iiron',axis.t)
                for j in (9.542,11.973,13.966):b.block(axis(u,-.437),.073,1.148,j,.065,'iiron',axis.t)
        self.cap(wall.buffer(1.833,join_style=2),14.748,'irooftop','ishadow',.288)
        rooflight(b,a(96.05,23.062),12.252,7.845,self.t,14.457,'iglass2')
        for x in [87,93.71,100.43]:vent(b,a(x,39.668),self.t,14.463,5.196,2.647,1.275)
        self.block(72.055,73.768,8.011,49.817,.026,.086,'facfloor2')
        self.block(93.769,49.005,36.064,7.612,.033,.09,'facfloor')
        for j in range(3):
            x=80.484+j*8.249
            self.block(x,57.749,6.945,3.109,.056,.553,'faclid')
            hedge([a(x-2.439,57.749),a(x+2.439,57.749)],2.607,1.094,'box',.551)
        hedge([a(65.14,57.184),a(65.14,95.737)],2.957,.724,'purple',.055)
        b.save()
def lab_views(cam):
    from mathutils import Matrix
    cal=json.loads((ROOT/'source/ninghe.json').read_text(encoding='utf8'))
    c=cam('191 宁和馆 · 对照 W2',tuple(cal['eye']),nh(15,56,18),0,cal['lens'])
    c.rotation_euler=Matrix(cal['rotation']).to_euler()
    cam('192 宁和馆 · 风洞中心',nh(68.734,-7.741,1.781),nh(46.389,11.431,6.504),0,22.267)
    cam('193 宁和馆 · 采光顶',nh(-27.249,7.428,59.95),nh(13.832,57.945,15.09),0,43.916)
    cam('194 宁拓馆 · 东南转角',nt(77.635,-30.87,13.78),nt(26.11,12.442,8.853),0,33.817)
    cam('195 宁新馆 · 新能源汽车工程中心',nx(80.46,-50.84,1.813),nx(45.049,-20.607,8.231),0,31.452)
    cam('196 宁新馆 · 入口雨棚',nx(70.535,-39.873,2.215),nx(60.53,-22.769,5.135),0,29.427)
    cam('197 地震工程馆 · 采光带',eq(85.146,109.952,13.441),eq(66.548,83.624,11.314),0,21.593)
    cam('198 地震工程馆 · 百叶转角',eq(106.562,57.392,2.13),eq(96.933,43.132,7.004),0,18.843)
    cam('199 高速磁浮试验线 · 试验馆',ml(156.393,-64.79,35.533),ml(61.66,-9.86,7.687),0,34.381)
    cam('200 北侧科研组团',(-660.144,213.721,349.321),(-277.109,544.926,4.984),0,32.804)
