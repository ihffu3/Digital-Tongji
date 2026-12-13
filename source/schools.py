"""School quadrangles in the north: independent massing and photo-based frontages.
Z1-Z4, T4-T5, K1-K6, D3-D4, C1-C3 and G1. Dimensions without architectural
drawings are estimated. The partial atriums are illustrative and not floor plans.
"""
from facade import *
from planted import zx,dc,kw,ny,td
from atria import Room
from gardens import hedge
from scatter import oval
from media_house import rail,glazed
palette("""
faclimestone=c0bbb1 facgranite=c2b9ab facsteel=828587 facstone=d4d1ca facshade=393d42 facwire=586065
facwhite=cbc9c5 facgray=7e7b77 facbox=b5b8b5 factrim=a9a6a2 facglass=54717c facglass2=394b53
facglass3=6b8992 facglass4=99a9a4 facglass5=91a2a3 facglass6=829593 facglass7=5d7481 facglass8=3c4c5b
facbronze=78654c faclid=725341 facbronzed=5a4332 facbrick=676359 facletter=3f3d3b facterra=ab7958
facterrashade=724a34 facterratop=c89369 facrose=8e2425 facbark=735846 facpost=797b74 facsign=f2f0e8
facpanel=484c50 facthin=bbbcbe facglasslite=71878d facair=c8c3b6 facglasshot=bd9456 faclinen=d4c6af
facpot=974832 facpink=b93351 facred=b42529 facgold=e3af32 facgreen=7b933a facplant=5c7331
facback=313439 facscreen=0f2367 facbeam=6cbdff facboard=aa9d88 facled=eeede1 facdarkwood=553d31
facfloor=83817b facfloor2=b9b8af facstone2=706b65 facyellow=f3ac21 facredcoat=bb201c facfir=354b36
facav=9c998f facwheat=c3a67e facwood=774633 faclouvre=382e2d facwhstone=e1d9c9 faciron=575550
""")
class School(Room):
    def __init__(self,i,a):
        self.b=body(i)
        self.i=i;self.a=a;self.t=a.t
        self.tag=REG[i]['name'].split(' · ')[0]
        self.group=LAB+'/'+self.tag+' · 院内及标志'
        self.rng=random.Random(i*17+21)
    def plate(self,txt,x,y,z,height,colour='facletter',ang=0.,depth=.018,vertical=False):
        name=self.tag+' · '+txt.replace(' ','')
        if vertical:
            for k,s in enumerate(txt):text3(name,s,self.a(x,y,z+height*1.264*((len(txt)-1)*.5-k)),self.t+ang,height,colour,self.group,depth)
        else:return text3(name,txt,self.a(x,y,z),self.t+ang,height,colour,self.group,depth)
    def panels(self,p,q,z,h,n,color='faclimestone',height=.947):
        b=self.b;l=dist(p,q);c=Axis(p,angle(p,q));ny=max(1,round(h/height))
        b.band(p,q,.059,z,h,'facgray',.0,.013)
        for i in range(n):
            for j in range(ny):
                b.block(c(l/n*(i+.5),-.031),l/n-.013,.049,z+h/ny*j,h/ny-.011,color,c.t)
    def posies(self,ax,l,z,colours):
        b=self.b;n=round(l/.203)
        for j,colour in enumerate(colours):
            for i in range(n):
                x=-l*.5+(i+.5)*l/n;y=-.17-j*.211
                c=ax(x,y)
                b.cyl(c,.067,z,.149,'facpot',8,.091)
                b.cyl(c,.095,z+.115,.024,'facpot',8)
                oval(b,(*c,z+.184),(.131,.137,.114),'facplant',6,4,self.t,.154,self.rng)
                if HI:
                    for k in range(4):
                        px=ax(x+self.rng.uniform(-.092,.092),y+self.rng.uniform(-.078,.078),z+self.rng.uniform(.26,.376))
                        oval(b,px,(.064,.074,.052),colour,5,3,self.t,.228,self.rng)
    def sign(self,x,y,z,l,h,cn,en='',ang=0.,m='facgranite',ink='facletter',flower=False):
        v=Axis(self.a(x,y),self.t+ang);b=self.b
        b.block(v(),l-.418,.31,z,.478,'facgray',v.t)
        b.block(v(),l,.614,z+.355,h-.355,m,v.t)
        b.block(v(),l+.067,.677,z+h,.068,'facstone2',v.t)
        if en:
            text3(self.tag+' · 题名','同 济 大 学',v(-l*.174,-.322,z+h*.863),v.t,h*.115,ink,self.group,.009)
            text3(self.tag+' · 院名',cn,v(0,-.327,z+h*.61),v.t,min(h*.207,(l-.423)/len(cn)*1.092),ink,self.group,.013)
            text3(self.tag+' · 英文',en,v(0,-.324,z+h*.374),v.t,min(h*.087,(l-.41)/len(en)*1.55),ink,self.group,.011)
        else:
            text3(self.tag+' · 院名',cn,v(0,-.32,z+h*.641),v.t,min(h*.252,(l-.271)/len(cn)*1.038),ink,self.group,.009)
        if flower:
            self.posies(Axis(v(0,-.57),v.t),l-.06,z,['facred','facpink','facgold'])
            for s in [-1.,1.]:hedge([v(s*(l*.5+.919),-1.012),v(s*(l*.5+.919),1.878)],1.718,.734,'purple',z)
    def stripe(self,p,q,z,h,n,shade='facglass2',col='facsteel',width=.064,th=.103):
        b=self.b;c=Axis(p,angle(p,q));l=dist(p,q)
        b.band(p,q,.082,z,h,shade)
        for j in range(n+1):
            b.block(c(l*j/n,-.07),width,th,z,h,col,c.t)
        for k in [0.,h-width]:b.band(p,q,th,z+k,width,col,0,.071)
    def lampdoor(self,a,n):
        for k in range(n):
            c=(k-(n-1)*.5)*1.104
            for h in [0,2.407]:self.b.block(a(c,0),1.109,.115,.24+h,.091,'facsteel',a.t)
            for x in [-.541,.541]:self.b.block(a(c+x,0),.06,.115,.264,2.46,'facsteel',a.t)
            self.b.block(a(c,0),1.024,.044,.291,2.355,'libinnerglass',a.t)
            for y in [-.104,.104]:
                u=c+(.378 if k%2==0 else -.378)
                self.b.cyl(a(u,y),.018,1.043,.891,'factrim',8)
                for h in [1.116,1.86]:self.b.block(a(u,y*.5),.032,abs(y),h,.032,'factrim',a.t)

class Zhixin(School):
    def windows(self,p,q,j0=0,nsplit=None,dim=False):
        # Grey brick ribs with flat louvers and a mixture of window widths.
        b=self.b;t=angle(p,q);c=Axis(p,t);l=dist(p,q)
        n=nsplit or max(1,round((l-1.45)/5.872))
        pitch=(l-1.68)/n
        for j in range(n):
            x=.843+pitch*(j+.5)
            for level in range(j0,4):
                base=[.338,5.175,9.091,12.934][level]
                ht=[3.688,2.582,2.614,2.592][level]
                wid=pitch-.693
                if dim:wid*=.743
                types=['facglass2','facglass','facglass7','facglass4']
                if not level:
                    if j in (0,n-1) and n>4:continue
                    self.stripe(c(x-wid*.478,-.06),c(x+wid*.478,-.06),base,ht,4,self.rng.choice(types))
                    b.block(c(x,-.192),wid*.953,.096,base+2.746,.074,'factrim',t)
                    continue
                split=n>4 and (j+level%2)%3==1
                wl=wid*.459 if split else wid
                for cx in ([x-wid*.276,x+wid*.276] if split else [x]):
                    b.block(c(cx,-.037),wl,.128,base,ht,'facshade',t)
                    b.block(c(cx,-.108),wl-.128,.086,base+.057,ht-.124,self.rng.choice(types),t)
                    b.block(c(cx,-.161),wl+.056,.243,base-.032,.083,'factrim',t)
                    for dx in ([-.242,.242] if not split else [.0]):
                        b.block(c(cx+dx*wl,-.15),.052,.078,base+.015,ht-.032,'facthin',t)
                    if not split and self.rng.random()<.671:
                        y=x+self.rng.choice([-1,1])*wid*.264
                        b.block(c(y,-.176),.634,.074,base,.012,'facgray',t)
                        for k in range(13):b.block(c(y,-.178),.634,.036,base+.124+.192*k,.143,'facpost',t)
                    for k in [.379,ht-.444]:
                        b.block(c(cx,-.184),wl-.117,.056,base+k,.046,'facthin',t)
            if HI and l>39 and self.rng.random()<.125:
                for dx in [-.521,.521]:
                    b.block(c(x+dx,-.345),.813,.404,5.034,.742,'facair',t)
                    b.rod(c(x+dx,-.543,5.417),c(x+dx,-.571,5.417),.26,'facgray',18)
                    for u in range(-4,5):b.block(c(x+dx+u*.055,-.579),.008,.013,5.134,.509,'facair',t)
    def patch(self,p,q):
        # Glass collage: horizontal bands interrupted by alternating double-height
        # and single panels. The projecting awnings are actual sloped glass planes.
        b=self.b;c=Axis(p,angle(p,q));l=dist(p,q)
        n=round(l/.913);pitch=l/n
        b.band(p,q,.108,19.815,6.63,'facshade',0,.021)
        for k in range(n):
            x=(k+.5)*pitch
            j=k%12
            for row in range(2):
                z=19.911+row*3.211
                typ=(j+(0 if row else 5))%12
                heights=[[0,.838,2.492,3.211],[0,1.417,3.211],[0,2.342,3.211],[0,1.798,2.472,3.211]][(typ//3+row)%4]
                for ii,(z1,z2) in enumerate(zip(heights,heights[1:])):
                    key=self.rng.choice(['facglass3','facglass4','facglass5','facglass6','facglass4','facglass6','facglass5','facglass7'] if typ!=2 else ['facglass2','facglass3','facglass8'])
                    b.block(c(x,-.117),pitch-.041,.066,z+z1+.019,z2-z1-.038,key,c.t)
                    if HI and typ in [1,8] and ii==1:
                        d=.312 if self.rng.random()>.425 else .021
                        hl=z+z2-.03;lo=max(hl-.815,z+z1+.011)
                        A,B,C,D=c(x-.469*pitch,-.183,hl),c(x+.469*pitch,-.183,hl),c(x+.469*pitch,-.183-d,lo),c(x-.469*pitch,-.183-d,lo)
                        b.face([D,C,B,A],'facglass2')
                        for u,v in [(A,B),(B,C),(C,D),(D,A)]:b.rod(u,v,.029,'facwire',4)
    def build(self):
        b=self.b;a=self.a
        floor=.24
        # Two recessed bays to the southeast, a thin upper link, four-storey north return.
        g=a.poly((-28.68,0.),(-10.986,0.),(-10.986,10.638),(10.8,10.638),(10.8,0.),
                 (28.628,0.),(28.628,11.36),(33.063,11.36),(33.063,65.919),(45.651,65.919),
                 (45.651,33.472),(61.476,33.472),(61.333,83.522),(8.118,83.499),(8.118,72.864),
                 (-12.546,72.864),(-12.546,84.812),(-22.871,84.812),(-22.871,66.942),(-28.68,66.942))
        cut=a.r(-2.121,61.9,20.551,24.479)
        b.solid(g-cut,.109,16.194,'facbrick','roofsand')
        for p,q in edges(g,5.):
            mp=lerp(p,q,.5)
            if a.r(-2.,80.,23.619,17.732).contains(Point(mp)):continue
            self.windows(p,q)
        cap(b,g-cut,16.477,.323,.058,'facgray','roofsand',False)
        parapet(b,g,16.47,.303,.206,'facbrick')
        for p,q in edges(g,14.38):
            rail(b,p,q,16.769,.797,'facsteel',.165)
        self.block(-2.108,65.475,20.445,14.918,-.03,.266,'facfloor')
        # Recessed entry, gallery on the west, ceremonial stair enclosure in bronze mesh.
        for j in range(4):
            z=.239+4.011*j
            self.block(-2.179,72.869,20.586,.125,z,3.955,'libinnerglass')
            for k in range(15):
                self.block(-12.497+k*1.476,72.959,.081,.163,z,4.056,'facwire')
            if j:
                for k in range(7):
                    self.block(-2.203,73.251,20.638,.489,z-.342+k*.157,.059,'facbronzed')
            for f in [-16.976,-19.747]:
                self.block(f,84.853,1.885,.167,z+.556,2.301,'facglass')
            self.block(-2.198,73.021,20.594,.163,z+2.733,.063,'facwire')
        self.lampdoor(Axis(a(-2.187,73.161),self.t+pi),6)
        for j in range(2):
            x=-5.812+j*7.263
            self.block(x,83.311,1.036,1.053,.171,18.957,'faclimestone')
            self.panels(a(x+.514,83.846),a(x-.514,83.846),.172,18.89,1)
        for x in [-9.234,-2.124,5.093]:
            self.block(x,81.062,6.416,4.301,16.359,2.682,'facwire')
            for j in range(42):
                self.block(x-3.177+j*.155,83.253,.073,.137,16.394,2.612,'facsteel')
        self.block(-17.122,84.78,9.192,.189,.186,18.882,'facbronzed')
        for j in range(78):
            self.block(-21.63+j*.118,84.981,.063,.156,.193,18.849,'faclid')
        for j in range(5):
            self.block(-17.121,85.047,9.247,.126,.216+j*3.982,.108,'facsteel')
        for j in range(5):
            self.block(-21.601+j*2.244,85.035,.084,.142,.166,18.884,'facbronze')
        for j in range(4):
            y=75.114+2.377*j
            self.block(-12.579,y,.204,2.346,4.232,.187,'facwhite')
        # Footings behind the floating roof, narrow clerestory and illuminated entry wall.
        self.block(2.64,48.859,54.363,47.045,16.456,2.622,'facglass2')
        self.block(17.102,76.695,17.927,9.682,16.457,2.619,'facglass3')
        for x in [-20.64,-7.392,5.727,18.787]:
            for y in [27.128,55.138,75.151]:
                if x<8.1 and y>72:continue
                self.block(x,y,.819,.938,16.415,2.731,'facgray')
        self.crown()
        self.forecourt()
        b.save()
        if HI:self.inside()
    def crown(self):
        from roofs import vent
        b=self.b;a=self.a
        q=a.r(5.808,57.675,58.264,69.54)
        # The longer edge is seen in Z1. Align three large lights to their traces on S1.
        wells=[(-.912,68.659,22.195,20.026),(-1.356,41.621,11.974,18.523),(18.046,39.758,13.164,12.731)]
        apertures=union(a.r(*p) for p in wells)
        b.solid(q-apertures,19.037,7.872,'facshade','roofsand')
        cap(b,q-apertures,19.889,.851,.036,'faclimestone','facgray',False)
        cap(b,q-apertures,27.268,.742,.036,'faclimestone','roofsand',False)
        for p,e in edges(q):
            self.patch(p,e)
            for z in [19.059,26.513]:
                self.panels(p,e,z,.734,round(dist(p,e)/1.488),'facgranite',1.)
            rail(b,p,e,27.271,.636,'facwire',.472)
        for x,y,l,w in wells:
            self.block(x,y,l+.05,w+.063,26.91,.193,'facglass2')
            for j in range(round(w/1.405)+1):
                yy=y-w*.5+j*w/round(w/1.405)
                self.block(x,yy,l+.35,.084,27.081,.199,'facsteel')
            for j in range(round(l/1.987)+1):
                xx=x-l*.5+j*l/round(l/1.987)
                self.block(xx,y,.073,w+.189,27.08,.185,'facgray')
            for p,r in edges(a.r(x,y,l+.278,w+.28)):
                b.band(p,r,.31,26.9,.552,'facstone')
        self.block(16.719,77.316,8.621,10.142,27.266,3.611,'facbrick')
        self.block(16.719,77.316,8.957,10.351,30.877,.199,'facwhite')
        self.block(27.82,71.307,4.348,6.433,27.258,1.739,'facglass3')
        for j in range(5):vent(b,a(-18.771,30.478+4.571*j),self.t+pi/2,27.269,3.846,2.334,1.325)
        for j in range(5):vent(b,a(23.075,81.881+1.632*j),self.t,27.274,3.777,1.268,1.174)
    def forecourt(self):
        a=self.a;b=self.b
        pad=a.poly((-32.021,83.373),(-22.88,74.498),(-22.814,71.64),(8.251,72.3),(8.251,83.475),(61.42,83.475),
                   (61.365,94.692),(9.179,94.692),(3.821,101.493),(-24.488,101.493))
        self.block(-12.19,64.986,.214,14.29,.254,16.017,'facwhite')
        slot=a.poly((9.619,84.694),(61.34,84.694),(61.34,92.163),(9.619,92.163))
        b.solid(pad-slot,.011,.116,'facgray','greywalk')
        b.solid(a.r(63.432,58.648,4.092,50.315),.014,.114,'facgray','paving2')
        self.block(-2.103,78.069,20.512,10.481,.126,.107,'facfloor2')
        for j in range(33):
            x=-15.871+j*.719
            for q in lines(LineString([a(x,73.19),a(x,99.93)])&pad):
                b.band(q.coords[0],q.coords[-1],.013,.127,.004,'facgray')
        self.plate('智信馆',8.762,83.739,6.579,.549,'facletter',pi,.029,True)
        for j,s in enumerate(['严谨求实','团结创新']):
            self.plate(s,8.012,77.156+1.727*j,10.437-2.404*j,1.049,'facbronze',-pi/2,.061,True)
        for j in range(3):self.block(8.021,81.036+j*.534,.059,.469,3.265,.353,'facbronze')
        for j in range(7):self.block(3.736+j*.624,73.258,.593,.129,2.176,.574,'facyellow')
        self.sign(-2.428,87.11,.129,5.224,1.71,'电子与信息工程学院','',pi,'facgranite','facrose',True)
        self.posies(Axis(a(17.513,84.715),self.t+pi),5.795,.133,['facpink','facred','facgold'])
        for x in [11.681,22.554]:self.grow(x,84.635,.126,1.658,412+int(x))
        for j in range(4):
            self.block(-.34,4.183+j*1.69,2.312,1.725,.028,.123,'paving')
        self.block(0,5.188,20.313,9.79,.011,.061,'lawn')
        b.line(a.pts((-26.,-3.339),(-1.87,-3.339),(0.,-1.723),(0.,3.716)),2.54,.056,.058,'paving')
    def inside(self):
        self.b=b=Body('智信馆 · 中央共享厅',self.group,{'依据':'Z3–4。门廊后方中庭的色调、体量及饰面，室内布局示意。'})
        a=self.a
        self.block(-2.118,61.19,20.57,23.301,.176,.064,'facfloor2')
        for j in range(16):
            for k in range(18):
                self.block(-11.694+j*1.276,50.443+k*1.267,1.266,1.257,.24,.012,'facfloor' if k%5!=0 else 'facfloor2')
        for j in range(4):
            f=.255+4.011*j
            for s in [-1,1]:
                x=-2.118+10.126*s
                self.block(x,61.204,.195,22.889,f,4.017,'facwhite')
                for k in range(5):
                    self.block(x-s*.165,52.131+k*4.51,.147,3.541,f+1.117,1.877,'facglass4')
                    for h in [.496,.67,.872,.986]:
                        self.block(x-s*.166,52.128+k*4.51,.192,3.555,f+h,.096,'facwire')
                if j:
                    self.block(x-s*1.364,61.203,2.738,22.88,f-.756,.746,'facwhite')
                    self.rail(a(x-2.698*s,50.161,f),a(x-2.698*s,72.453,f),False)
            self.block(-2.121,50.043,20.586,.664,f,4.022,'facgray' if not j else 'facglass6')
            if j:
                if j==1:continue
                self.block(-2.122,51.48,20.587,3.476,f-.775,.771,'facwhite')
                self.rail(a(-9.586,53.179,f),a(5.341,53.179,f),False)
                for x in np.linspace(-10.552,6.491,17):self.block(x,50.448,.067,.213,f,3.456,'facsteel')
        self.block(-2.158,51.959,14.296,2.036,.254,4.967,'facback')
        self.block(-2.126,53.043,8.533,.144,.663,4.772,'facscreen')
        for j in range(51):
            theta=j*2*pi/51
            x=-2.126+3.844*cos(theta);y=53.144
            z=3.143+2.021*sin(theta)
            h=self.rng.uniform(.742,.94)
            b.rod(a(x,y,z),a(-2.126+3.844*h*cos(theta),y,3.143+2.021*h*sin(theta)),.015,'facbeam',5)
        self.plate('电 子 与 信 息 工 程 学 院',-2.126,53.157,3.324,.458,'facled',pi)
        self.plate('TONGJI   UNIVERSITY',-2.126,53.161,2.524,.315,'facbeam',pi)
        self.block(-2.117,61.194,20.536,23.06,16.174,.202,'facwhite')
        self.block(-2.153,61.371,13.953,15.86,16.114,.086,'facled')
        for j in range(9):self.block(-8.934+j*1.682,61.371,.116,16.339,15.992,.187,'facsteel')
        for j in range(8):self.block(-2.136,54.132+j*2.114,14.235,.123,15.995,.19,'facsteel')
        self.lamp(-2.112,61.473,15.224,11.498,13.1,4657,(.947,.978,1.))
        self.lamp(-2.128,57.513,7.416,11.,3.781,1473,(.939,.971,1.))
        for x in [-8.269,4.046]:self.grow(x,54.524,.252,2.198,int(x*64))
        for x in [-10.823,6.633]:
            for y in [58.774,65.686,71.984]:
                self.block(x,y,.781,.681,.242,15.987,'facwhite')
        b.save()

def colleges(i):
    if i==266205932:return Zhixin(i,zx).build()
    if i==263927458:return Tongda(i,td).build()
    if i==384612822:return Kaiwu(i,kw).build()
    if i==384612824:return Ningyuan(i,ny).build()
    if i==384612823:return Decai(i,dc).build()

def school_views(cam):
    from mathutils import Matrix
    cal=json.loads((ROOT/'source/zhixin.json').read_text(encoding='utf8'))
    c=cam('165 智信馆 · 对照 Z1',tuple(cal['eye']),zx(17,48,15),0,cal['lens'])
    c.rotation_euler=Matrix(cal['rotation']).to_euler()
    c.data.shift_y=cal['shift']
    cam('166 智信馆 · 校训',zx(-11.531,101.573,1.741),zx(4.985,81.156,5.768),0,29.234)
    cam('167 智信馆 · 玻璃拼格',zx(-35.111,121.857,11.891),zx(4.613,83.64,17.596),0,34.389)
    cam('168 智信馆 · 共享厅',zx(-2.234,67.986,1.793),zx(-2.152,54.031,3.792),0,24.776)
    cam('169 智信馆 · 东南天井',zx(84.948,-58.947,87.854),zx(13.75,46.353,6.341),0,36.11)
    further(cam)

def tchair(b,a,z,m='facyellow',wood=False):
    """A moulded seminar chair, local +Y faces the desktop."""
    col='facwood' if wood else 'facshade'
    b.block(a(),.431,.435,z+.407,.031,m,a.t)
    oval(b,a(0.,0,z+.435),(.241,.212,.028),m,10,5,a.t)
    for x in [-1,1]:
        b.rod(a(x*.224,-.206,z+.009),a(x*.18,-.253,z+.789),.016 if not wood else .023,col)
        b.rod(a(x*.227,.231,z+.009),a(x*.181,.163,z+.416),.016 if not wood else .023,col)
        b.rod(a(x*.19,-.194,z+.407),a(x*.18,.191,z+.407),.017,col)
    if wood:
        oval(b,a(0,-.245,z+.789),(.256,.052,.047),col,10,4,a.t)
    else:
        for j in range(7):
            w=.468-.018*j
            b.block(a(0,-.209-.009*j),w,.045,z+.446+j*.052,.063,m,a.t)
        oval(b,a(0,-.265,z+.806),(.181,.022,.038),m,12,4,a.t)
def lounge(b,c,z,wood=False):
    m='facwood' if wood else 'facshade'
    b.block(c(),2.26,1.088,z+.725,.058,'libdesk' if wood else 'faclinen',c.t)
    for s in [-1.,1.]:
        for r in [-1,1]:
            b.block(c(1.044*s,.481*r),.058,.056,z,.736,m,c.t)
        for j in range(3):
            v=Axis(c(-.735+j*.741,.773*s),c.t+(pi if s==1 else 0.)+sin(j*.616)*s*.183)
            tchair(b,v,z,'libseat' if wood else ('facyellow' if (j+(s>0))%3 else 'facshade'),wood)
    b.block(c(),.28,.076,z+.789,.186,'facwhite',c.t)
    for j in range(3):b.block(c(0,0),.175,.083,z+.811+j*.034,.006,'facgray',c.t)
    for j in range(2):
        b.block(c(.372,-.208),.26,.186,z+.78+j*.046,.037,'facgray' if j else 'facwhite',c.t+.206+j*.219)
    b.cyl(c(-.637,.162),.042,z+.784,.183,'facair',12)
    b.cyl(c(-.637,.162),.043,z+.967,.049,'facwire',12)
class Tongda(School):
    def redwall(self,p,q,n=5,z0=.334,top=21.58):
        l=dist(p,q);k=max(1,round(l/3.796));pitch=l/k
        b=self.b;a=Axis(p,angle(p,q));H=(top-z0)/n
        for j in range(n):
            z=z0+H*j
            b.band(p,q,.381,z,H-.073,'oldbrick',-.16,.021)
            b.band(p,q,.473,z+H-.547,.581,'facgranite',.028,.236)
            for i in range(k):
                x=(i+.5)*pitch
                b.block(a(x-pitch*.5,-.218),.457,.524,z,H,'facgranite',a.t)
                b.block(a(x,-.204),pitch*.719,.114,z+1.108,2.514,'facshade',a.t)
                b.block(a(x,-.27),pitch*.672,.078,z+1.17,2.364,['facglass4','facglass','facglass5','facglass2'][(i*37+j*3)%4],a.t)
                b.block(a(x,-.345),.074,.101,z+1.19,2.372,'facwire',a.t)
                if HI:
                    for dz in [1.131,2.908]:b.block(a(x,-.354),pitch*.693,.096,z+dz,.063,'facwire',a.t)
                    if (2*j+i*13)%7==4:b.block(a(x+pitch*.196,-.39),.663,.119,z+1.129,1.732,'facglass8',a.t)
        b.block(a(l-.082,-.217),.467,.492,z0,H*n,'facgranite',a.t)
    def tall(self,p,q,levels=4,m='facpost',h=17.416):
        a=Axis(p,angle(p,q));b=self.b;l=dist(p,q);n=max(1,round(l/1.795))
        b.band(p,q,.17,.281,h,m,.0,.061)
        for i in range(n):
            x=l*(i+.5)/n
            for j in range(levels):
                z=.263+j*h/levels
                w=min(l/n*.405,.848)
                b.block(a(x,-.171),w,.059,z+.073,h/levels-.18,'facglass2',a.t)
                b.block(a(x,-.218),w-.042,.111,z+.034,.928,'facthin',a.t)
                for k in [.831,h/levels-.717]:
                    b.block(a(x,-.227),w,.087,z+k,.075,'facwire',a.t)
                if HI and (i+j**2)%4==1:
                    p=a(x-w*.492,-.187,z+3.251);q=a(x+w*.492,-.187,z+3.251)
                    r=a(x+w*.492,-.594,z+2.331);s=a(x-w*.492,-.594,z+2.331)
                    b.face([s,r,q,p],'facglass7')
                    for u,v in [(s,p),(q,r),(r,s)]:b.rod(u,v,.027,'facsteel')
    def build(self):
        from roofs import vent,rooftop_grid
        b=self.b;a=self.a
        from transport_hall import northern_hall
        northern_hall(self)
        # The 5-storey teaching wing, its open central triangle and the setback at the entrance.
        f=a.poly((-40.279,-1.694),(38.764,-3.296),(-2.039,-68.621),(-12.934,-61.877),(15.944,-15.151),
                 (-17.612,-15.477),(-26.348,-29.954),(-19.555,-34.133),(-30.476,-51.655),(-60.031,-33.134))
        from transport_hall import hollows
        entrance,inside=hollows()
        room=a.r(-7.247,-8.519,23.941,12.15)
        g=f-entrance-inside-room
        b.solid(g,.236,21.275,'facgranite','facgray')
        b.solid(f,.067,.217,'facgray','facfloor')
        b.solid(f,21.494,.476,'facstone','tar')
        parapet(b,f,21.953,.376,.192,'facgranite')
        rooftop_grid(b,f,21.971,self.t,4.754)
        for u,v in [((37.863,-4.812),(-2.039,-68.621)),((15.944,-15.151),(-17.612,-15.477)),((-19.211,-17.844),(-25.867,-29.404)),
                    ((-12.931,-61.881),(15.944,-15.151)),((-18.642,-2.161),(38.699,-3.284)),((-26.37,-29.94),(-19.555,-34.133))]:
            self.redwall(a(*v),a(*u))
        for x,y in [(5.438,-8.856),(20.339,-8.746),(-30.112,-29.788)]:
            vent(b,a(x,y),self.t,21.979,5.632,2.033,1.66)
        self.block(-15.995,-8.323,4.867,7.887,21.956,1.749,'facstone2')
        # Slit windows on the broad end pylon facing the signage on the lawn.
        self.tall(a(-12.865,-61.907),a(-2.039,-68.621),5,'facpost',21.051)
        self.tall(a(-30.451,-51.62),a(-19.596,-34.21),4,'facpost',17.361)
        self.tall(a(-60.022,-33.136),a(-30.451,-51.62),4,'facpost',17.361)
        for u,v in [((-13.076,10.17),(-13.076,-2.665)),((16.708,10.167),(16.708,-2.463))]:
            walkway(b,a(*u),a(*v),4.189,4.638,3.927,'facglass')
        sky=a.poly((-18.046,-6.178),(-40.528,-5.974),(-36.982,-11.317),(-17.845,-12.349))
        b.solid(sky,21.963,.186,'facglass3')
        self.entrance()
        if HI:self.lobby()
        b.save()
    def entrance(self):
        from transport_hall import entry
        entry(self)
    def lobby(self):
        main=self.b;b=Body('通达馆 · 校史台阶和开放自习区',self.group,{'依据':'G1/50、T5–6。仅保留有图像与文字依据的少量年表节点。布局与尺寸推测。'})
        self.b=b;a=self.a
        z0=.298;z=4.548
        # Readable ochre dates at the start and end; fine parallel strokes for the other markers.
        x=-7.379;n=26
        for i in range(n):
            y=-13.741+.331*i;zz=z0+(i+1)*(z-z0)/n
            self.block(x,y,4.724,.339,z0,zz-z0,'facstone2')
            self.block(x,y-.016,4.763,.384,zz-.039,.042,'facgranite')
            if i in [0,25]:
                text3('通达馆 · 大事记','1914' if not i else '2024',a(x+1.593,y-.184,zz-.099),self.t,.117,'facled',self.group,.004)
            else:
                self.block(x+.839,y-.175,.829+sin(i)*.291,.008,zz-.09,.013,'faclinen')
        for s in [-1,1]:self.rail(a(x+s*2.333,-13.894,z0+.074),a(x+s*2.333,-5.242,z+.073))
        self.block(-7.348,-8.111,23.326,11.215,8.133,.141,'facpanel')
        self.block(-7.166,-8.373,23.718,11.729,8.274,12.94,'facgray')
        self.block(-7.115,-8.344,23.658,11.77,.159,.134,'facfloor2')
        for xx in [-18.906,4.412]:
            self.block(xx,-8.365,.268,12.004,.273,8.038,'facwhite')
        self.block(-7.342,-14.363,23.483,.24,.268,8.11,'facwhite')
        self.block(-7.151,-2.481,23.779,.242,.252,7.922,'facglass5')
        b.solid(a.r(-7.141,-8.36,23.61,11.977)-a.r(-7.386,-9.573,4.893,8.817),4.313,.235,'facfloor')
        for j in range(15):
            xx=-18.462+j*1.536
            self.block(xx,-2.657,.093,.123,z,3.62,'facwire')
        self.block(-7.19,-2.633,23.208,.177,z,1.13,'facwhite')
        for j in range(14):
            xx=-18.116+j*1.704
            for k in range(10):
                m='facfloor' if (j+k)%3 else 'facstone2'
                self.block(xx,-13.815+k*1.126,1.687,1.103,8.027,.115,m)
        for j in range(6):
            x=-16.717+j*3.887
            self.block(x,-8.473,.372,11.421,7.951,.129,'facshade')
            for k in range(5):
                b.cyl(a(x,-4.028-k*2.194),.092,7.893,.072,'facled',12)
        for i in range(3):
            self.lamp(-14.97+i*7.592,-8.213,7.863,5.172,6.332,539)
        for xx in [-14.37,-.122]:
            for y in [-11.82,-8.717,-5.694]:
                lounge(b,Axis(a(xx,y),self.t),z+.004)
            for d in [-1,1]:
                self.block(xx+1.993*d,-8.796,.399,8.735,z,1.102,'facwood')
                for j in range(3):
                    self.block(xx+1.993*d,-8.796,.438,8.719,z+.046+j*.363,.292,'faclid')
                    for k in range(7):
                        yy=-12.585+1.262*k
                        self.block(xx+1.993*d,yy,.481,.063,z,.993,'facdarkwood')
                        for s in range(self.rng.randint(3,8)):
                            m=self.rng.choice(['facwheat','facyellow','facwhite','facgray','facglass2','faclid'])
                            self.block(xx+1.951*d,yy+.071+.077*s,.423,.073,z+.066+j*.363,self.rng.uniform(.203,.263),m)
            for k in range(3):
                y=-11.531+k*3.071
                for j,m in enumerate(['facred','facgold','facgreen']):
                    oval(b,a(xx,y,6.965+j*.241),(.147,.147,.149),m,14,7)
                    for q in range(8):
                        v=q*pi/4
                        b.rod(a(xx+.148*cos(v),y+.148*sin(v),6.965+j*.241),a(xx+.052*cos(v),y+.052*sin(v),7.078+j*.241),.004,'facgold',4)
                b.cyl(a(xx,y),.007,7.511,.491,'facthin',6)
                for i in range(3):b.band(a(xx,y),shift(a(xx,y),.632,self.t+i*pi*2/3),.082,7.816,.084,'facled')
                self.block(xx,y,.041,.08,6.754,.155,'facred')
        for xx in [-14.371,-.122]:
            self.block(xx,-14.173,7.675,.311,4.567,3.418,'facwood')
            for j in range(4):
                self.block(xx,-13.951,6.493,.273,4.736+j*.457,.416,'faclid')
                for k in range(48):
                    m=self.rng.choice(['faclinen','facgray','facshade','facplant','facrose','facwhite','facwhite','facgray'])
                    self.block(xx-3.043+.124*k,-13.78,.113,.219,4.736+j*.457,self.rng.uniform(.213,.356),m)
        self.block(-9.885,-13.211,.598,.737,z,3.55,'facwhite')
        self.plate('交融天地',-9.899,-12.826,6.347,.337,'facletter',pi,.011,True)
        b.save();self.b=main

def further(cam):
    cam('170 通达馆 · 转角门廊',td(-33.571,9.14,1.724),td(-30.583,-11.346,7.019),0,17.858)
    cam('171 通达馆 · 交通学院',td(-22.264,-81.616,1.424),td(-6.351,-60.395,3.902),0,22.876)
    cam('172 通达馆 · 开放自习区',td(-14.472,-3.872,5.916),td(-14.348,-10.329,5.995),0,25.121)
    cam('173 通达馆 · 三角庭院',td(74.371,-91.741,79.717),td(-5.788,-.846,8.021),0,35.37)
    cam('174 通达馆 · 五层连廊',td(-51.937,10.952,1.756),td(-34.44,-8.224,9.137),0,18.261)
    from kaiwu_east import views as kaiwu_views
    kaiwu_views(cam)
    cam('180 德才馆 · 材料学院',dc(-39.715,-31.627,11.874),dc(-9.534,-3.637,10.236),0,28.379)
    cam('181 德才馆 · 陶板幕墙',dc(1.418,-20.524,2.236),dc(9.513,-2.297,5.626),0,26.624)
    cam('182 德才馆 · 天井采光廊',dc(9.217,20.235,5.624),dc(-10.68,33.274,4.893),0,20.316)
    cam('183 德才馆 · 研讨室',dc(-29.655,24.978,6.628),dc(-26.121,33.461,6.504),0,21.126)
    cam('184 德才馆 · 椭圆庭园',dc(51.353,-51.252,97.366),dc(-6.159,24.245,7.735),0,30.412)
    cam('185 宁远馆 · 汽车与能源学院',ny(68.984,25.128,1.69),ny(51.,44.156,6.316),0,22.168)
    cam('186 宁远馆 · 三组实验教学单元',ny(-.714,-16.81,12.437),ny(-.714,6.41,9.328),92.82)
    cam('187 宁远馆 · 挑檐',ny(49.898,-18.771,1.91),ny(30,9,9.636),0,26.187)
    cam('188 宁远馆 · 汽车展厅',ny(22.013,43.123,2.093),ny(12.484,44.589,4.024),0,18.735)
    cam('189 宁远馆 · 展车',ny(17.757,39.248,1.578),ny(14.691,42.856,.864),0,28.601)
    cam('334 宁远馆 · 车展采光顶',ny(21.84,42.49,2.289),ny(13.817,44.335,3.11),0,22.112)
    cam('335 宁远馆 · 车展前排',ny(19.48,45.923,1.557),ny(14.575,44.105,1.19),0,32.588)
    cam('190 宁远馆 · 连廊与庭院',ny(104.37,-62.243,111.871),ny(.3,38.23,8.372),0,38.61)

class Kaiwu(School):
    def build(self):
        from kaiwu import build
        build(self)

class Decai(School):
    def build(self):
        from materials_hall import building
        building(self)
    def meeting(self):
        self.a=Axis(dc(-7.113,0.),dc.t)
        a=self.a;b=self.b=Body('德才馆 · 研讨室',self.group,{'对照':'D3 访问新闻照片。研讨室空间与摆设推测，内部位置为示意。'})
        z=5.047
        self.block(-19.587,31.498,9.332,15.465,z-.405,.424,'facfloor')
        self.block(-19.587,31.498,9.332,15.465,z+3.625,.319,'facwhite')
        for d in [-1,1]:
            self.block(-19.587,31.495+d*7.583,9.277,.234,z,3.734,'libveneer')
            for k in range(21):self.block(-23.973+k*.44,31.496+d*7.481,.427,.028,z+.109,3.512,'libgrain')
        self.block(-24.16,31.473,.188,15.044,z,3.656,'facwhite')
        for j in range(5):self.block(-24.,25.652+j*2.94,.141,2.769,z+.783,2.136,'facglass4')
        self.block(-14.981,31.458,.14,15.006,z,3.612,'facglass2')
        self.block(-15.146,31.484,.171,13.642,z+.825,2.184,'facfir')
        self.block(-19.567,38.849,4.474,.14,z+.771,2.594,'facshade')
        self.block(-19.567,38.745,4.421,.091,z+.84,2.451,'faclinen')
        self.plate('材 料 科 学 与 工 程 学 院',-19.559,38.679,z+2.094,.215,'facletter')
        self.block(-19.596,31.627,2.424,9.523,z+.732,.085,'facdarkwood')
        for s in [-1.,1.]:
            x=-19.596+s*.94
            self.block(x,31.627,.121,9.271,z+.02,.743,'faclid')
            for j in range(8):
                y=27.627+1.137*j
                tchair(b,Axis(a(x+.679*s,y),self.t+s*pi/2),z+.018,'facshade')
                self.block(x,y,.19,.292,z+.823,.011,'facwhite')
                b.cyl(a(x,y+.309),.042,z+.821,.183,'facglass4',10)
        for j in range(46):
            self.block(-23.991+j*.196,31.557,.155,14.864,z+3.462,.142,'libveneer')
        for j in range(6):
            self.block(-19.616,25.144+j*2.569,5.423,.068,z+3.415,.084,'facled')
        for y in [26.783,31.447,36.239]:self.lamp(-19.558,y,z+3.337,4.877,1.381,397)
        b.save()


class Ningyuan(School):
    """W1, C1, C2 and S1. North bar follows the diagonal rather than a squared bounding box."""
    def slits(self,p,q,z0,z1,count,groups=None,wide=False,flush=False):
        b=self.b;l=dist(p,q);c=Axis(p,angle(p,q));n=round(l/1.375)
        if groups is None:
            n=max(1,n)
            groups=[(l/n*(j+.5),.656 if not wide else 1.112) for j in range(n)]
        step=(z1-z0)/count
        for z in (z0+j*step for j in range(count)):
            h=step*.683;wz=z+step*.19
            i0=0.
            for i,(x,w) in enumerate(groups):
                if not flush:
                    left=x-w/2
                    if left>i0:
                        b.block(c((left+i0)*.5,.013),left-i0,.239,wz,h,'facwheat',c.t)
                    i0=x+w/2
                b.block(c(x,.082),w+.007,.095,wz,h,'facshade',c.t)
                b.block(c(x,.032),w-.098,.039,wz+.096,h-.16,self.rng.choice(['facglass2','facglass8','facglass','facglass7']),c.t)
                if HI:
                    b.block(c(x,.009),w,.085,wz+h*.682,.052,'facwire',c.t)
                    b.block(c(x,-.038),w+.056,.19,wz-.031,.062,'facsteel',c.t)
            if not flush:
                if i0<l:b.block(c((i0+l)*.5,.013),l-i0,.239,wz,h,'facwheat',c.t)
                b.band(p,q,.239,z,wz-z,'facwheat',0,-.013)
                b.band(p,q,.239,wz+h,z+step-wz-h,'facwheat',0,-.013)
    def rails(self,p,q,z,h=.816):
        b=self.b;n=round(dist(p,q)/1.137)
        for j in range(n+1):
            b.cyl(lerp(p,q,j/n),.026,z,h,'facsteel',6)
        for j in range(5):b.band(p,q,.031,z+.131+(h-.145)*j/4,.029 if j<4 else .052,'facsteel')
    def unit(self,x):
        b=self.b;a=self.a
        front=.455;back=18.093
        wall=a.r(x,9.274,20.552,17.638)
        b.solid(wall-a.r(x,front,3.111,5.601),-.21,.583,'facstone2','facgranite')
        for j in [-1,1]:
            left=x-10.276 if j<0 else x+1.606
            self.slits(a(left,front),a(left+8.67,front),.373,13.913,3,[(.948+1.405*k+(.733 if k>=3 else .0),.555) for k in range(5)])
            self.block(x+j*1.562,front+1.222,.171,2.388,.365,9.024,'facwheat')
        self.slits(a(x-1.606,front),a(x+1.606,front),9.4,13.913,1,[(.42+1.187*j,.579) for j in range(3)])
        for d in (0,1):
            z=.345+d*4.53
            self.block(x,front+2.34,3.227,.174,z,4.533,'faclid')
            self.stripe(a(x-1.316,front+2.239),a(x+1.316,front+2.239),z+.108,3.841 if d==0 else 3.371,3,'facglass2','facwire')
            self.block(x,front+.549,3.191,3.726,z+4.199,.322,'facstone2')
            if not d:self.rails(a(x-1.57,front-.776),a(x+1.57,front-.776),z+4.52)
        for k in range(3):
            self.block(x,front+1.351-k*.318,3.123,2.183+k*.64,.022+k*.112,.114,'facgranite')
        self.block(x,-4.88,2.934,9.794,.036,.051,'facfloor')
        self.slits(a(x+10.276,front),a(x+10.276,back),.373,13.913,3,[(1.076,.641),(3.789,.6),(5.156,.6),(6.523,.6),(9.41,.627),(10.777,.627),(13.66,.608),(15.021,.608),(16.382,.608)])
        self.slits(a(x-10.276,back),a(x-10.276,front),.373,13.913,3,[(1.926,.626),(3.346,.626),(6.233,.638),(7.633,.638),(10.401,.6),(11.8,.6),(13.2,.6),(16.442,.651)])
        self.slits(a(x+10.276,back),a(x-10.276,back),.373,13.913,3)
        for s in [-1.,1.]:
            self.block(x+s*10.392,front+2.019,.122,1.042,.374,13.505,'facglass2')
            for j in range(13):self.block(x+s*10.444,front+2.019,.102,1.072,.383+j*1.023,.063,'facwire')
        b.solid(wall.buffer(.227,join_style=2),13.909,.235,'facwhstone','facstone2')
        g=a.r(x,9.338,16.533,14.024)
        for p,q in edges(g):
            t0=Axis(p,angle(p,q));l=dist(p,q)
            n=round(l/1.04)
            self.stripe(p,q,14.144,4.036,n,'facglass2','facwire')
            b.band(p,q,.122,16.332,.075,'facwire',.052,.054)
            for j in [0,1,4,n-4,n-2,n-1]:
                b.block(t0(l*(j+.5)/n,-.134),l/n-.028,.101,14.144,4.016,'facwood',t0.t)
        for p,q in edges(wall): self.rails(p,q,14.146,.733)
        roof=a.r(x,9.338,24.355,19.863)
        b.solid(roof,18.134,.471,'facgray','tar')
        b.solid(roof.buffer(-.12,join_style=2),18.053,.096,'facwood')
        parapet(b,roof,18.606,.194,.165,'facsteel')
        if HI:
            for k in range(47):self.block(x,9.338-9.599+.418*k,24.047,.014,18.042,.018,'faclid')
            for p,q in edges(roof):
                for k in range(round(dist(p,q)/1.333)):
                    c=lerp(p,q,k/round(dist(p,q)/1.333))
                    b.block(c,.025,.043,18.115,.611,'facwire',angle(p,q))
    def link(self):
        a=self.a;b=self.b
        # Two elevated transverse links, punctuated alternating bays at the courts.
        for i,(x,xx) in enumerate([(-20.39,-10.79),(9.77,19.585)]):
            l=xx-x
            for z,y,f in [(.131,13.553,0),(9.392,15.733,1)]:
                self.block((x+xx)/2,y+2.897,l+.076,5.794,z,.332,'facgranite')
                self.block((x+xx)/2,y+2.897,l+.076,5.794,z+4.144,.406,'facgranite')
                self.slits(a(x,y),a(xx,y),z+.332,z+4.144,1)
                self.slits(a(xx,y+5.794),a(x,y+5.794),z+.332,z+4.144,1,wide=True)
                if f:
                    self.stripe(a(x,y+1.032),a(xx,y+1.032),z+4.55,2.417,8,'facglass2','facwire')
                    for m in (-1,1):
                        self.block((x+xx)/2,y+2.942,l+.041,4.142,z+5.903+m*.978,.119,'facsteel')
                else:
                    self.stripe(a(x,13.643),a(xx,13.643),.253,4.123,7,'facglass2','facwire')
                    self.block((x+xx)/2,14.915,l+.106,3.049,4.263,.161,'facwheat')
        self.block(-35.241,21.183,13.203,6.26,.058,13.594,'facwheat')
        self.block(23.31,21.257,16.98,6.438,.058,13.604,'facwheat')
        self.block(-3.246,21.173,11.347,6.256,.058,13.625,'facwheat')
        for x,xx in [(-31.362,-8.47),(1.842,22.91)]:
            self.stripe(a(xx,23.558),a(x,23.558),.273,4.317,round((xx-x)/1.548),'facglass2','facwire')
            self.stripe(a(x,19.465),a(xx,19.465),.273,4.317,round((xx-x)/1.548),'facglass','facwire')
            self.slits(a(xx,23.558),a(x,23.558),4.59,9.111,1)
            self.slits(a(x,19.465),a(xx,19.465),4.59,9.111,1)
            for z in [.266,4.487,9.107]:
                self.block((x+xx)/2,21.51,xx-x,4.391,z,.223,'facstone2')
            self.rails(a(x,23.568),a(xx,23.568),9.33)
            self.rails(a(x,19.465),a(xx,19.465),9.33)
        for x,y,l,w in [(-36.88,36.981,11.742,31.778),(-3.334,41.633,10.338,41.611),(27.727,29.285,9.357,20.214)]:
            g=a.r(x,y,l,w)
            for p,q in edges(g):self.slits(p,q,.255,13.927,3)
            b.solid(g,-.084,.344,'facstone')
            cap(b,g,14.164,.285,.176,'facwhstone','tar',False)
            rooftop(b,g,14.175,124)
            for p,q in edges(g):self.rails(p,q,14.167)
        for x,y,l,w in [(-36.757,43.661,11.075,17.983),(-3.38,34.783,9.434,20.21)]:
            g=a.r(x,y,l,w)
            b.solid(g,14.175,3.657,'facwood','tar')
            for p,q in edges(g):self.stripe(p,q,14.571,2.776,round(dist(p,q)/1.12),'facglass2','facwire')
            cap(b,g,18.517,.754,.594,'facsteel','tar',False)
        # W1 crossing at the end of the planted cloister.
        p=a(-30.976,49.033);q=a(-8.402,49.033)
        b.band(p,q,5.593,9.378,.478,'facstone2')
        b.band(p,q,5.827,13.452,.542,'facstone2')
        self.slits(a(-30.976,46.236),a(-8.402,46.236),9.856,13.452,1)
        self.slits(a(-8.402,51.829),a(-30.976,51.829),9.856,13.452,1,wide=True)
        for s in (-1,1):self.rails(a(-30.976,49.033+s*2.8),a(-8.402,49.033+s*2.8),13.994)
        for x in [-19.75,12.213]:
            self.block(x,31.588,19.984,12.576,.031,.051,'grass')
            for j in range(3):
                hedge([a(x-8.14+5.43*j,27.757),a(x-4.41+5.43*j,27.757)],1.369,.718,'purple',.071)
            for dx in [-1,1]:self.block(x+dx*8.97,35.438,1.42,23.411,.043,.059,'facfloor2')

    def office(self):
        a=self.a;b=self.b
        footprint=a.poly((-8.504,64.01),(-8.504,57.945),(1.79,57.945),(23.114,69.007),(23.114,38.274),(45.782,38.274),(45.782,92.646))
        b.solid(footprint-a.r(33.767,46.475,27.189,16.432),-.109,.401,'facgranite')
        self.slits(a(45.782,59.769),a(45.782,92.646),.294,18.246,4,[(1.5+i*1.317+(i//4)*1.826,.636) for i in range(16)])
        self.slits(a(45.782,92.646),a(-8.504,64.01),.294,18.246,4)
        self.slits(a(-8.504,64.01),a(-8.504,57.945),.294,18.246,4)
        self.slits(a(1.79,57.945),a(23.114,69.007),.294,18.246,4)
        self.slits(a(23.114,69.007),a(23.114,53.042),.294,18.246,4)
        self.slits(a(23.114,53.042),a(23.114,38.274),9.697,18.246,2)
        self.slits(a(23.114,38.274),a(34.652,38.274),.294,18.246,4)
        self.stripe(a(34.652,38.274),a(44.724,38.274),.294,17.83,8,'facglass2','facwire')
        for z in [4.756,9.697,13.765]:
            self.block(39.782,38.27,10.129,.255,z,.155,'facwire')
        cap(b,footprint,18.466,.364,.056,'facwhstone','tar',False)
        parapet(b,footprint,18.466,.325,.226,'facwhstone')
        rooftop(b,footprint-a.r(33.237,49.022,27.33,22.142),18.466,618)
        # Dark glass and bronze eaves near the main street.
        self.block(36.43,49.012,24.293,21.513,17.85,.692,'facwood')
        self.block(36.43,49.012,24.398,21.662,18.542,.179,'facsteel')
        if HI:
            for j in range(46):self.block(46.488,38.373+.471*j,4.047,.012,17.831,.029,'faclid')
        self.block(33.945,54.329,20.612,.386,.274,9.476,'facwheat')
        self.block(33.76,46.173,21.211,15.921,9.251,.464,'facwhite')
        self.block(35.273,53.701,18.736,.331,9.6,8.573,'facpanel')
        self.block(43.394,49.053,.31,21.689,9.625,8.534,'facpanel')
        self.stripe(a(44.779,38.238),a(44.779,59.79),4.768,13.064,16,'facglass2','facwire',.084,.192)
        for z in [6.258,8.044,9.754,11.197,13.221,15.4,16.989]:
            b.band(a(44.853,38.269),a(44.853,59.751),.133,z,.075,'facwire')
        for j in range(16):
            if j%5 in (1,3):
                self.block(44.886,38.912+j*1.347,.118,1.341,13.728,.096,'facshade')
        for j in range(4):
            self.block(50.914-j*.465,48.689,14.614,20.833,.047+j*.113,.116,'facgranite')
        self.block(55.457,48.742,17.935,22.312,.024,.083,'facfloor2')
        for j in range(10):self.block(57.72,39.868+1.967*j,13.048,.273,.109,.018,'facgray')
        for j in range(3):self.block(59.443+1.94*j,48.698,.242,20.947,.11,.021,'facgray')
        for j in range(2):
            self.block(55.742+j*4.366,60.914,3.553,1.656,.081,.426,'facgranite')
            hedge([a(54.418+j*4.366,60.914),a(57.104+j*4.366,60.914)],1.348,.774,'purple',.493)
        z=.497
        self.block(33.988,46.92,22.225,17.832,.205,z-.205,'facfloor2')
        self.block(45.782,57.963,.316,3.585,.189,4.925,'facwheat')
        self.block(46.871,47.095,6.047,18.106,4.576,.209,'facshade')
        self.block(46.871,47.095,6.174,18.272,4.778,.081,'facsteel')
        for y in [38.17,56.046]:
            b.cyl(a(47.574,y),.287,z,4.105,'facgray',20)
            b.cyl(a(47.574,y),.309,z,.456,'facstone2',20)
        for j in range(24):
            self.block(46.76,38.614+.742*j,5.748,.102,4.412,.184,'facwire')
        self.plate('宁 远 馆',49.92,47.057,4.894,.613,'facwhite',pi*.5,.063)
        for y,yy in [(38.297,43.637),(50.275,56.318)]:glazed(b,a(44.284,y),a(44.284,yy),z,4.654,1.164)
        glazed(b,a(44.284,43.637),a(44.284,50.275),2.735,4.654,1.105)
        self.lampdoor(Axis(a(44.284,46.956),self.t+pi*.5),6)
        self.plate('汽 车 与 能 源 学 院',44.707,46.993,3.481,.586,'facsign',pi*.5,.038)
        for j in range(3):
            self.block(36.922,39.666+j*6.36,11.739,.124,9.117,.063,'facled')
        self.block(35.501,53.867,15.151,.187,.492,8.832,'facstone')
        for j in range(7):
            self.block(29.201+j*1.976,53.577,1.888,.106,1.353,2.29,'facglass8' if j%2 else 'facglass6')
        self.signart()
    def signart(self):
        a=self.a;b=self.b
        # C1 ground lettering. Rounded cast heart in its own plane.
        self.block(62.112,34.616,3.042,12.766,.032,.038,'grass')
        for y in [30.838,32.448,34.991,36.916,38.464]:
            for dy in [-.103,.103]:b.cyl(a(62.774,y+dy),.034,.066,.24,'facwire',8)
        self.block(62.782,30.838,.173,.296,.204,1.684,'facwhite')
        y=30.838+1.706
        yz=[]
        for i in range(64):
            t=2.*pi*i/64
            yz.append((y+.055*16*sin(t)**3,1.243+.054*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))))
        front=[a(62.879,v,z) for v,z in yz]
        back=[a(62.675,v,z) for v,z in yz]
        b.face(front[::-1],'facredcoat');b.face(back,'facredcoat')
        for k in range(64):b.face([front[k],front[k-1],back[k-1],back[k]],'facred',True)
        self.plate('AUTO',62.775,36.447,1.077,2.272,'facsign',pi/2,.114)
        self.block(53.191,26.847,9.815,10.467,.029,.066,'facfloor')
        for dy in (0.,2.8,5.6):
            self.block(53.122,24.046+dy,6.01,.102,.095,.028,'facsign')
        for v in (31.83,38.723):
            hedge([a(60.021,v),a(56.337,v)],.826,.637,'purple',.059)

    def gallery(self):
        a=self.a;b=self.b
        z=.497
        from classic import classic
        self.block(12.853,44.179,22.634,17.764,.142,.355,'xcstone')
        for y in [37.88,39.916,48.376,50.412]:
            self.block(12.617,y,22.021,.136,z,.005,'facstone2')
        for x in (4.77,9.926,17.137,21.97):
            self.block(x,44.177,.145,17.56,z,.006,'facstone2')
        # Back-lit rock and translucent green central panels.
        self.block(1.658,44.177,.441,17.857,z,13.464,'facgranite')
        for j in range(11):
            for k in range(4):
                self.block(1.926,40.795+2.258*k,.104,2.237,z+1.248*j,1.226,'xcglasswall' if j%4 else 'xcjade')
        for v in (40.182,42.009,43.836,45.662,47.489):
            for i in range(8):self.block(1.989,v+i*.105,.061,.014,z,13.272,'facglass3')
        self.block(2.244,44.177,.281,11.956,z,4.211,'xcpurple')
        self.plate('同 济 大 学',2.417,44.179,3.206,.596,'facsign',pi/2,.023)
        self.plate('汽 车 与 能 源 学 院',2.417,44.179,2.152,.321,'facsign',pi/2,.014)
        for s in (-1.,1.):
            y=44.177+s*8.707
            self.block(12.617,y,21.97,.318,z,13.047,'facwhstone')
            for x in [3.963,10.294,16.625,22.956]:
                b.cyl(a(x,y-s*2.257),.318,z,12.974,'facwhite',20)
                b.cyl(a(x,y-s*2.257),.361,z,.407,'facgray',16)
            for j in range(3):
                f=z+4.295*j
                for k in range(4):
                    x=5.834+k*4.747
                    self.block(x,y-s*.207,1.604,.115,f,2.576,'faclid')
                    self.block(x,y-s*.262,1.434,.051,f+.035,2.409,'facwood')
                    self.block(x,y-s*.309,.069,.073,f+.029,2.464,'faclid')
                    self.block(x,y-s*.313,1.046,.098,f+1.296,.711,'facglass6')
                    self.block(x+.989,y-s*.198,.299,.102,f+1.973,.223,'facred')
                self.block(12.617,y-s*1.208,22.147,2.834,f+3.759,.544,'facwhite')
                self.block(12.617,y-s*2.654,22.154,.119,f+3.533,.768,'facwhite')
                for k in range(8):
                    self.block(4.112+k*2.523,y-s*1.707,1.367,.129,f+3.669,.096,'facled')
                if j!=2:
                    self.block(12.617,y-s*2.654,22.16,.118,f+4.175,.479,'facwhite')
                    self.block(12.617,y-s*2.654,22.221,.026,f+4.602,.748,'libfacadeglass')
                    for h in [4.649,5.355]:self.block(12.617,y-s*2.654,22.248,.073,f+h,.051,'facwire')
                    for k in range(17):
                        self.block(1.598+1.382*k,y-s*2.654,.046,.079,f+4.536,.866,'facwire')
                if j==0:
                    for k in range(5):
                        x=5.043+k*1.799
                        self.block(x,y-s*2.749,1.794,.218,z,.171,'facglass8')
                        self.block(x,y-s*2.749,1.745,.077,z+.166,2.424,'facwhite')
                        self.block(x,y-s*2.801,1.742,.044,z+2.119,.41,'facglass8')
                        for u in range(3):

                            self.block(x,y-s*2.797,1.439,.062,z+.357+.558*u,.301,['facglass6','facglass8','facglass3'][(u+k)%3])
                            for r in range(2):
                                self.block(x,y-s*2.794,1.405-.287*r,.045,z+.741+.058*r+.558*u,.018,'facgray')
        self.block(23.32,44.174,.357,17.769,9.171,4.489,'facwhite')
        self.stripe(a(23.558,35.288),a(23.558,53.056),9.628,3.467,13,'facglass2','facwire')
        self.block(22.909,44.179,1.082,12.591,12.755,1.218,'facwhite')
        self.block(2.176,44.179,1.231,12.591,12.755,1.218,'facwhite')
        for s in [-1.,1.]:
            self.block(12.617,44.177+6.829*s,21.624,3.875,13.047,.877,'facwhite')
        self.block(12.547,44.177,19.646,9.864,13.834,.061,'libinnerglass')
        for i in range(15):
            x=2.815+1.392*i
            self.block(x,44.177,.072,10.79,13.478,.528 if i%3==0 else .447,'facwhite')
            if not i%3:self.block(x,44.177,.214,10.79,13.284,.199,'facwhite')
        for j in range(9):self.block(12.617,39.312+1.216*j,19.991,.072,13.681,.274,'facsteel')
        if HI:
            from exhibit_cars import install
            install(a,self.group,z+.009)
            lum=self.lamp(11.712,44.177,13.232,14.171,9.092,3518,(.835,.938,1.))
            if lum:lum.visible_glossy=False
            for y in [37.275,51.079]:self.lamp(11.683,y,3.947,16.331,1.87,534)
            for y in [38.666,49.688]:self.lamp(2.711,y,12.572,1.31,2.955,255,(1.,.813,.573))
    def build(self):
        for x in [-30.667,-.512,29.864]:self.unit(x)
        self.link()
        self.office()
        self.gallery()
        self.b.save()
