"""Ground-floor community spaces in Youyuan 6 (U14, 2024).

The wall diagram near the drinking fountain and a series of interior images
constrain the order and proportion of rooms. Distances, intermediate structure,
furniture and finish hues are interpretations. There are no private rooms.
"""
from facade import *
from scatter import oval
from youth import vine
from youyuan import local,YOU

GROUP=LIFE+'/友园 6 · 梦想嘉园'
F=.164
palette("""
drwarm=f8f4e9 drwhite=f2f2ed drputty=eee5d9 drstone=706f6d drspeck=bbb3ac drochre=f8af3e
drgrain=ae783e drslat=d19d62 drbeech=d8af79 drash=cbb69c drtan=e6bb83 drhoney=e3b273
drplank=cc9c66 drplank1=ca9860 drplank2=d0a573 drplank3=d5aa74 drplank4=c69c70
drsteam=a6a5a3 drpepper=574f47 drrubber=292a2b drfloor=625b56 drseat=59585a drring=17181a
driron=383939 drblack=1a1b21 drchar=4f5457 drblue=154da9 drdull=263345 drpeach=edbb99
drtangerine=eb661d drapricot=fd8e0b drsplit=ffce29 drbrass=c99139 drgold=d9ab4b drlight=fef9ea
drstrip=fff3d7 drlit=ffeecb drlamp=fff2e5 drglass=909899 drmirror=c7cbd0 drsoft=a2a7a7
drsock=d5d8d6 drmat=ddd0bc drtape=efad1f drplastic=333333 drled=55aeff drsky=75c9ec
drcream=f7efdf drfoam=c5b498 drpad=f7c12b drbook1=b43b2a drbook2=17445d drbook3=f2e6c4
drbook4=36847a drbook5=e6cd83 drbook6=8f4531 drbook7=eeeeea drbook8=405692 drbook9=98836e
drwine=862334 drbrick=b6372c drpress=0b4e8b drboard=bd905b drleaf=4d8538 drcord=1a2432
drsage=84aa4f drberry=8b3564 drblush=f5c4ae drpowder=edeadd drbrown=917453 drdeep=3f3631
""")
BOOKS=['drbook'+str(i)for i in range(1,10)]
PINE=['drplank','drplank1','drplank2','drplank3','drplank4']
def room(name):
    return Body('梦想嘉园 · '+name,GROUP,{'依据':'U14 · 同济大学新闻网 2024-05-31','范围':'首层公共空间照片推绘，位置和尺寸近似。'})
class Kit:
    """Component coordinates in the floor plan, vertical origin at finish floor."""
    def __init__(self,b,axis):self.b=b;self.a=axis
    def at(self,x,y=0,t=0):return Kit(self.b,Axis(self.a(x,y),self.a.t+t))
    def loc(self,x,y,z):return self.a(x,y,z+F)
    def B(self,x,y,l,w,z,h,m='drwhite',ang=0):
        self.b.block(self.a(x,y),l,w,z+F,h,m,self.a.t+ang)
    def box(self,x1,x2,y1,y2,z=0,h=3.15,m='drwhite'):
        self.B((x1+x2)/2,(y1+y2)/2,x2-x1,y2-y1,z,h,m)
    def C(self,x,y,r,z,h,m='driron',n=14,top=None):
        self.b.cyl(self.a(x,y),r,z+F,h,m,n,top)
    def E(self,x,y,z,r,m='drwhite',n=12,layers=7,ang=0):
        oval(self.b,self.loc(x,y,z),r,m,n,layers,self.a.t+ang)
    def R(self,p,q,r,m='driron',n=8,top=None):
        self.b.rod(self.loc(*p),self.loc(*q),r,m,n,top)
    def face(self,p,m='drwhite'):
        self.b.face([self.loc(*v) for v in p],m)
    def pane(self,x1,x2,y,z0,z1,m='drglass'):
        self.face([(x1,y,z0),(x2,y,z0),(x2,y,z1),(x1,y,z1)],m)
    def glyph(self,word,x,y,z,height,m='drblue',d=.003,angle=0):
        if HI and bpy:
            text3('梦想嘉园 · '+word,word,self.loc(x,y,z),self.a.t+angle,height,m,GROUP,d)
    def light(self,x,y,z,energy,width,depth,tint=(1.,.935,.845)):
        if not bpy or not HI:return
        lum=bpy.data.lights.new('梦想嘉园 · 室内灯','AREA')
        lum.shape='RECTANGLE';lum.energy=energy;lum.color=tint
        lum.size=width;lum.size_y=depth;lum.use_custom_distance=True;lum.cutoff_distance=10.2
        ob=bpy.data.objects.new(lum.name,lum)
        collection(GROUP).objects.link(ob)
        ob.location=self.loc(x,y,z);ob.rotation_euler.z=self.a.t
    def plant(self,x,y,z=0,scale=1,seed=12):
        vine(self.b,self.a,x,y,F+z,scale,seed)
    def finish(self):self.b.save()

def window(a,length,n,sill=.48,top=2.598,door=False,wall='drwhite',logo=False):
    # A is at the middle, facing outwards (local -Y).
    a.B(0,0,length,.17,-.07,sill+.07,wall)
    a.B(0,0,length,.17,top,3.18-top,wall)
    a.B(0,0,length+.034,.123,sill,.054,'driron')
    a.B(0,0,length+.034,.118,top-.048,.049,'driron')
    gap=length/n
    for j in range(n+1):
        x=(j-n*.5)*gap
        if not door or j!=n//2:a.B(x,0,.051,.112,sill,top-sill,'driron')
        if j<n:
            if not door or j not in (n//2-1,n//2):
                a.pane(x+.025,x+gap-.025,.006,sill+.024,top-.024)
                if logo:a.B(x+gap/2,-.007,gap-.05,.005,1.05,.026,'drtape')
                if sill>.26:
                    a.B(x+gap/2,0,gap,.058,1.016,.058,'driron')
                    a.B(x+gap/2,.016,gap-.071,.05,top-.081,.027,'drchar')
            else:
                side=1 if j==n//2-1 else -1
                hinge=x if side>0 else x+gap
                d=a.at(hinge,-.065,-side*1.388)
                end=(gap-.041)*side
                d.pane(.005*side,end,0,.041,top-.069)
                d.B(end*.5,0,abs(end),.03,.034,.03,'metal')
                d.B(end*.5,0,abs(end),.03,top-.104,.04,'metal')
                d.B(end*.5,.012,abs(end),.012,1.05,.027,'drtape')
                for sign in (-1,1):
                    u=end-side*.146
                    d.R((u,sign*.071,.669),(u,sign*.071,1.669),.016,'metal',9)
                    for h in [.746,1.615]:d.R((u,0,h),(u,sign*.071,h),.013,'metal')
    if sill>.29:a.B(0,.066,length+.05,.205,sill-.04,.041,'drspeck')

def plank(a,x0,x1,y0,y1):
    rng=random.Random(3619)
    n=round((y1-y0)/.159);d=(y1-y0)/n
    a.box(x0,x1,y0,y1,-.016,.012,'drgrain')
    for j in range(n):
        x=x0
        width=rng.uniform(.26,1.6)
        while x<x1-.003:
            v=min(x+width,x1)
            a.box(x,v-.0019,y0+d*j,y0+d*(j+1)-.0017,-.009,.01,rng.choice(PINE))
            x=v;width=rng.uniform(1.017,1.863)

def ceiling(u,w,d,slats=True,n=2,watts=180,air=True):
    # Wooden baffles with linear light fittings and white transverse spandrels.
    u.B(0,0,w,d,3.136,.046,'drwarm')
    if slats:
        count=max(4,round(w/.143))
        for j in range(count):u.B((j+.5-count/2)*w/count,0,.059,d-.01,3.003,.105,'drslat' if j%4 else 'drbeech')
        for y in [-d*.316,.0,d*.316]:u.B(0,y,w-.03,.045,3.103,.021,'driron')
    else:
        for x in [-w*.33,w*.33]:
            u.B(x,0,.046,d-.123,3.019,.051,'driron')
            for j in range(6):
                y=d*(j-2.5)/6
                u.C(x,y,.048,2.869,.155,'drblack',12)
                u.C(x,y,.039,2.861,.009,'drlamp')
    if air:
        u.B(0,0,.942,.943,2.957,.146,'drpowder')
        u.B(0,0,.601,.593,2.947,.019,'drsteam')
        for j in range(-11,12):
            u.B(0,j*.024,.539,.011,2.939,.016,'drwhite')
        for t in [0,pi/2,pi,pi*1.5]:
            v=u.at(0,0,t)
            v.B(0,.371,.674,.082,2.944,.018,'drpepper')
            v.B(0,.37,.657,.031,2.942,.016,'drwhite')
    for j in range(n):
        x=(j-(n-1)/2)*w/n
        if slats:
            for y in [-.297*d,.297*d]:
                u.B(x,y,.053,d*.292,2.983,.052,'drcream')
                u.B(x,y,.047,d*.288,2.978,.01,'drstrip')
        u.light(x,0,2.904,watts,w/n*.72,d*.698)

def hallway(u,l,w,lid):
    a=Kit(room('外墙与首层结构'),u)
    B=a.B
    a.box(-l/2,l/2,-w/2-.039,w/2+.026,-.166,.15,'drstone')
    a.box(-l/2,-16.3,-7.91,8.47,-.024,3.2,'drpeach')
    a.box(12.55,l/2,-7.91,8.47,-.024,3.2,'drpeach')
    a.box(-l/2,l/2,-9.064,8.967,3.169,.036,'drputty')
    # A covered way on the left runs through to the north court.
    for x in [-16.255,-12.328]:
        B(x,.264,.17,16.41,0,3.182,'drwarm')
        B(x,.264,.197,16.41,0,.131,'drspeck')
    for y in [-7.939,-3.933,.081,4.076,8.361]:
        B(-14.261,y,4.231,.337,2.797,.404,'drwarm')
    for x in [-22.25,-18.387,14.48,18.365,22.233]:
        for side in [-1,1]:
            d=a.at(x,-7.974 if side<0 else 8.516,0 if side<0 else pi)
            d.B(0,-.012,1.887,.155,.927,1.127,'drcream')
            d.B(0,-.098,1.635,.068,1.002,.998,'yuglass')
            for j in range(3):d.B((j-1)*.802,-.128,.051,.04,.981,1.033,'drpowder')
            d.B(0,-.174,1.983,.267,.907,.074,'drwhite')
    for x in [-16.34,-12.33,-8.174,-3.993,.12,4.326,8.391,12.54]:
        for y in [-7.899,8.392]:
            B(x,y,.321,.352,-.014,3.186,'drcream')
    # Outside the centre the interval repeats along the two end wings.
    for x in [-24.257,-20.291,16.41,20.53,24.298]:
        B(x,-8.434,.264,1.127,-.029,3.26,'drpeach')
    # The two glazed reception doors open under the balcony.
    window(a.at(-10.27,-7.904),3.747,4,0.,2.661,True,'drpeach',True)
    for x in [-8.073,-3.945,.154,4.305,8.418,12.407]:
        B(x,-7.93,.356,.263,0,3.15,'drpeach')
    for x in [-6.,-1.9,2.23,6.356,10.394]:
        window(a.at(x,-7.931),3.802,3,.085,2.703,wall='drpeach',logo=True)
    for x,n in [(-10.177,3),(-6.08,3),(-2.014,2),(2.164,3),(6.35,3),(10.403,3)]:
        window(a.at(x,8.43,pi),3.78,n,.48 if n>2 else .11,2.54,wall='drwhite')
    for x in [-12.1,-8.196,-3.985,.08,4.276,8.436,12.416]:
        B(x,8.449,.424,.282,-.021,3.201,'drwhite')
    for x in [-16.411,-12.218,8.38,12.53,16.415,20.531]:
        B(x,-8.116,.065,.064,.045,2.939,'drwhite')
        a.C(x,-8.166,.043,.058,2.94,'drwhite')
        a.R((x,-8.166,2.956),(x,-8.472,3.113),.043,'drwhite')
    # A cut-out strip between the door and the flowerbed, with a 1:15 ramp.
    a.box(-16.19,-12.418,-9.46,8.61,-.026,.026,'drspeck')
    B(-10.114,-8.611,4.61,1.499,-.033,.032,'drspeck')
    a.face([(-12.4,-11.368,-.149),(-8.,-11.368,-.149),(-8.,-9.296,0),(-12.4,-9.296,0)],'drspeck')
    a.face([(-16.23,-11.391,-.147),(-12.4,-11.391,-.147),(-12.4,-9.392,0),(-16.23,-9.392,0)],'drspeck')
    a.finish()

def mark(a,x,y,z,s,m):
    # Seal suggested by concentric lips and a stylised open book.
    for radius in [.89,1.]:
        pts=[(x+s*radius*cos(t),y,z+s*radius*sin(t))for t in np.linspace(0,2*pi,43)]
        for p,q in zip(pts,pts[1:]):a.R(p,q,s*.025,m,5)
    for h in [-.21,0.]:
        for n in [-1.,1.]:
            a.R((x,y,z+s*h),(x+n*s*.52,y,z+s*(h+.15)),s*.048,m)
    a.glyph('同济',x,y-.006,z+s*.36,s*.42,m,.002)
    a.glyph('1907',x,y-.006,z-s*.534,s*.246,m,.001)

def front(u):
    a=Kit(room('入口标志、外墙蓝字与花坛'),u)
    B=a.B
    B(-12.432,-9.15,7.262,.158,2.751,.586,'drwhite')
    B(-12.432,-9.103,7.236,.461,2.709,.085,'drpeach')
    a.glyph('“一站式”学生社区协同育人中心',-12.129,-9.246,3.034,.371,'drblue',.03)
    mark(a,-15.471,-9.254,3.03,.226,'drblue')
    for x in [-14.75,-12.41,-10.377]:
        B(x,-8.499,1.246,.088,2.91,.04,'drstrip')
    # Coral sign and planted border. They are outside the open passage.
    d=a.at(-18.217,-10.627)
    d.B(0,.54,5.544,1.643,-.111,.228,'drwhite')
    d.B(0,.54,5.424,1.523,.092,.039,'yucsoil')
    d.B(0,-.022,3.676,.359,.113,1.045,'drapricot')
    for s in [-1,1]:d.C(s*1.837,-.022,.176,.118,1.028,'drapricot')
    d.face([(-1.776,-.206,1.151),(-1.683,-.206,1.57),(-1.133,-.206,1.151)],'drapricot')
    d.glyph('一站式学生社区',.288,-.217,.863,.284,'driron',.013)
    d.glyph('协同育人中心',.288,-.217,.513,.276,'driron',.013)
    mark(d,-1.302,-.218,.716,.275,'driron')
    rng=random.Random(15436)
    for x in [-2.39,-1.928,-1.341,-.695,-.077,.56,1.21,1.817,2.396]:
        for j in range(5):
            v=x+rng.uniform(-.224,.226);y=rng.uniform(.41,1.15)
            for k in range(5):
                dx=rng.uniform(-.239,.239);dy=rng.uniform(-.194,.194)
                d.E(v+dx,y+dy,rng.uniform(.511,.839),(.193,.192,.236),rng.choice(['drleaf','drsage','yucgreen']),8,4)
                d.R((v,y,.178),(v+dx,y+dy,.716),.013,'drleaf',5)
                for leaf in range(10):
                    t=rng.random()*2*pi
                    d.E(v+dx+.169*cos(t),y+dy+.17*sin(t),rng.uniform(.632,.981),(.069,.048,.024),rng.choice(['drleaf','drsage','yucgreen']),6,4,t)
    for j in range(72):
        x=(j-35.5)*.076;y=-.283+rng.uniform(-.09,.045)
        t=rng.uniform(.18,.45)
        d.R((x,y,.104),(x,y,t),.005,'yucgreen',4)
        for k in range(5):
            p=k*pi*.4
            d.E(x+.032*cos(p),y+.026*sin(p),t+.023*k,(.033,.021,.023),rng.choice(['yucpink','yucblue','drberry','yuclilac']),6,4,p)
            d.E(x+.044*cos(p),y+.058*sin(p),.171+.018*k,(.074,.032,.011),'yucgreen',6,4,p)
    # Open shelf by the entrance, pots, plants and black metal stand.
    d=a.at(-11.931,-8.479)
    for x in [-.32,.32]:
        for y in [-.209,.209]:d.B(x,y,.038,.038,.043,1.526,'drwhite')
    for j in range(4):
        z=.085+.382*j
        d.B(0,0,.697,.461,z,.027,'drbeech')
        for s in [-1,1]:d.plant(s*.144,0,z+.027,.267,j*2+s+3)
    for x in [-12.438,-13.01,-13.625,-15.814]:
        d=a.at(x,-8.637);d.B(0,0,.571,.411,.027,.379,'drgrain')
        for j in range(6):d.B(0,-.202,.541,.026,.053+j*.057,.042,'drbeech')
        d.plant(.0,0,.413,.484,rng.randrange(84))
    d=a.at(-8.61,-8.549)
    for i in [-1,1]:
        d.B(i*.63,0,.037,.703,.022,.041,'driron')
        d.B(i*.63,.0,.032,.033,.025,.811,'driron')
    for j in range(5):d.R((-.648,0,.152+j*.162),(.648,0,.152+j*.162),.019,'driron',10)
    d.B(0,0,1.411,.655,.84,.044,'driron')
    a.finish()

def poster(a,x,y,z,w,h,seed=0):
    rng=random.Random(seed)
    a.B(x,y,w,.032,z,h,'drblack')
    a.pane(x-w*.489,x+w*.489,y-.017,z+h*.02,z+h*.98,'drcream')
    a.pane(x-w*.44,x+w*.44,y-.021,z+h*.669,z+h*.813,'drpress')
    for j in range(4):
        r=rng.uniform(.51,.83)
        a.pane(x-w*.41,x+w*(r-.41),y-.021,z+h*(.099+j*.139),z+h*(.122+j*.139),'drchar')
    for j in range(2):
        a.B(x+w*(.419-j*.093),y-.025,w*.045,.007,z+.032*h,h*.095,['drbrick','drsage'][j])

def service(u):
    a=Kit(room('前台 · 石材斜切、水平台、条板吊顶'),u)
    B=a.B
    # Blue-grey entry floor, double-height desk, background feature wall.
    a.box(-12.235,-3.884,-7.856,-.664,-.019,.02,'drash')
    for j in range(18):B(-8.06,-7.745+j*.398,8.231,.004,.001,.002,'drspeck')
    ceiling(a.at(-8.054,-4.231),8.223,7.156,True,3,193)
    B(-8.044,-.656,8.392,.165,0,3.151,'drwhite')
    B(-8.044,-.771,8.393,.074,0,.093,'drstone')
    B(-8.149,-3.956,.356,7.144,2.756,.451,'drwarm')
    b=a.at(-10.136,-.823)
    b.B(0,0,3.293,.189,.013,2.785,'drbrown')
    for j in [-1,1]:
        for k in range(6):
            x=j*(1.441+k*.086)
            b.B(x,-.11,.053,.108,.014,2.858,'drgrain')
            b.B(x+j*.025,-.079,.019,.054,.017,2.859,'drbrass')
    mark(b,0,-.119,2.321,.182,'drcream')
    b.glyph('一站式学生社区协同育人中心',0,-.125,1.988,.178,'drcream',.006)
    b.glyph('One-stop Student Community Collaborative Education Center',0,-.118,1.775,.067,'drcream',.003)
    for j in range(2):
        poster(a,-7.142+j*1.445,-.768,1.803,1.309,.736,42+j)
        a.glyph(['同济大学','社 区 活 动'][j],-7.142+j*1.445,-.796,2.142,.155,'drblue')
    for x in [-10.12,-6.386]:
        B(x,-1.491,2.643,.049,2.905,.046,'drblack')
        for t in [-.93,.93]:
            a.C(x+t,-1.491,.042,2.785,.134,'drblack')
            a.C(x+t,-1.491,.034,2.781,.007,'drlamp')
        a.light(x,-1.406,2.715,41,2.36,.63)
    # Desk, lower accessible section to the right.
    B(-8.485,-2.891,6.638,.804,.012,.474,'drstone')
    B(-8.479,-2.888,6.651,.767,.486,.325,'drbeech')
    B(-8.478,-2.886,6.7,.83,.813,.059,'drash')
    B(-10.463,-3.124,2.687,.312,.872,.267,'drbeech')
    for j in range(13):
        high=j>=8
        B(-10.466 if high else -8.474,-3.297,2.681 if high else 6.642,.069,.464+j*.051,.043,'drtan')
    B(-10.474,-3.139,2.726,.396,1.137,.054,'drash')
    a.pane(-11.819,-11.113,-3.342,.012,1.191,'drstone')
    a.face([(-11.238,-3.343,.013),(-11.09,-3.343,.013),(-10.425,-3.343,1.191),(-11.239,-3.343,1.191)],'drstone')
    a.plant(-10.832,-3.18,1.197,.309,302)
    for i,x in enumerate([-9.726,-7.961,-6.064]):
        d=a.at(x,-2.805,.036*(i-1))
        d.B(0,0,.264,.157,.87,.028,'driron')
        d.B(0,0,.065,.046,.884,.24,'drchar')
        d.B(0,.03,.567,.067,.991,.334,'drblack')
        d.B(0,-.001,.323,.043,1.067,.179,'drrubber')
        d.B(0,-.026,.138,.005,1.141,.018,'drchar')
        d.B(0,.066,.544,.008,1.007,.304,'drpress')
        d.B(.312,-.008,.124,.321,.873,.322,'drpepper')
        d.B(0,.259,.377,.137,.877,.017,'driron')
        for j in range(5):d.B(0,.202+j*.027,.349,.012,.894,.004,'drchar')
        d.E(.26,.229,.891,(.032,.048,.028),'drblack')
        d.B(-.298,.06,.091,.101,.879,.124,'drtan')
        for s in [-1,0,1]:d.C(s*.018-.298,.059,.004,.994,.092-.015*s,'drbook'+str(4+s),6)
    for x in [-9.234,-7.773,-6.619,-5.788]:
        stool(a.at(x,-3.691),.692 if x< -9 else .526)
    for x,y in [(-8.892,-3.196),(-8.585,-3.164),(-7.281,-3.165)]:
        a.B(x,y,.221,.113,.873,.041,'drtangerine')
        a.B(x,y,.197,.014,.912,.179,'drcream')
        a.B(x,y-.009,.171,.005,.955,.032,'drblue')
        a.B(x,y-.009,.157,.005,1.018,.052,'drtangerine')
    a.plant(-11.789,-5.795,0,.81,73)
    for x in [-8.086,-4.061]:
        B(x,-.947,.355,.382,.037,3.127,'drwarm')
    a.finish()
def stool(a,h=.684):
    a.E(0,0,h,(.223,.197,.079),'drseat',14,8)
    a.E(0,-.137,h+.045,(.184,.054,.086),'drseat',13,6)
    for x in [-1,1]:
        for y in [-1,1]:
            a.R((x*.176,y*.133,.016),(x*.109,y*.077,h-.016),.022,'drbeech',9,.028)
            a.C(x*.176,y*.133,.022,.001,.016,'driron')
        a.R((x*.152,-.119,h*.387),(x*.152,.119,h*.387),.014,'drbeech')
        a.R((-.152,x*.112,h*.398),(.152,x*.112,h*.398),.015,'drbeech')

def journal(a,x,y,w,d,z,seed=0):
    rng=random.Random(seed)
    color=rng.choice(BOOKS)
    a.B(x,y,w,d,z,.022,color)
    a.B(x,y,w-.004,d+.001,z+.002,.017,'drcream')
    a.B(x,y+.01,w*.61,.041,z+.022,.002,rng.choice(BOOKS))
    for j in range(3):a.B(x,y-.048+j*.012,w*.74,.004,z+.022,.002,'driron')

def shelf(a,w,n=9,illum=True):
    """Four layers of open square niches over storage with lit horizontal rails."""
    rng=random.Random(int(w*1193)+193)
    pitch=(w-.086)/n
    a.B(0,.206,w,.411,.035,.764,'drgrain')
    a.B(0,.248,w,.653,.794,.044,'drbeech')
    a.B(0,.105,w,.052,.816,1.981,'drash')
    for col in range(n):
        x=pitch*(col-(n-1)*.5)
        for off in [-1,1]:
            a.B(x+off*pitch*.25,.442,pitch*.5-.006,.051,.066,.723,'drtan')
            a.B(x+off*.047,.472,.056,.012,.683,.015,'drbrass')
        for j in [-1,1]:
            r=a.at(x+j*pitch*.22,.432,j*.029)
            total=rng.choice([0,1,2,4])
            for k in range(total):journal(r,.0,0,.201,.255,.839+k*.024,10*k+col*803+j)
    rows=4
    step=.483
    for j in range(rows+1):
        z=.835+step*j
        a.B(0,.281,w,.396,z,.034,'drbeech')
        if j and illum:
            a.B(0,.441,w-.091,.022,z-.018,.019,'drstrip')
            a.B(0,.481,w,.032,z-.03,.069,'drbeech')
    for j in range(n+1):
        a.B((j-n*.5)*pitch,.288,.043,.399,.836,1.981,'drtan')
    for j in range(n):
        for k in range(rows):
            seed=j*124+k
            x=(j-(n-1)*.5)*pitch
            z=.873+step*k
            edge=x-pitch*.5+.051
            if rng.random()<.26:
                for v in [-1,1]:
                    width=rng.uniform(.18,.244)
                    c=x+v*pitch*.199
                    a.B(c,.327,width,.036,z,.309,rng.choice(BOOKS))
                    a.B(c,.351,width*.753,.007,z+.243,.018,'drcream')
                    a.B(c,.351,width*.741,.007,z+.124,.086,rng.choice(BOOKS))
            elif rng.random()<.099:
                a.C(x,.31,.082,z,.119,'drpowder',14,.15)
                for c in range(9):a.E(x+rng.uniform(-.097,.097),.3,z+.16+rng.uniform(.0,.11),(.102,.06,.04),'drleaf',6,4,c)
            else:
                for b in range(rng.randint(5,21)):
                    width=rng.uniform(.014,.052);dep=rng.uniform(.19,.313)
                    h=rng.uniform(.189,.323)
                    if edge+width>x+pitch*.46:break
                    c=edge+width*.5
                    a.B(c,.167+dep/2,width,dep,z,h,rng.choice(BOOKS))
                    a.B(c,.17+dep,width*.888,.006,z+.019,.025,'drwhite')
                    if b%2:a.B(c,.17+dep,width*.416,.006,z+h*.351,h*.442,rng.choice(BOOKS))
                    a.B(c+.002,.17+dep/2,width*.791,dep*.951,z+h,.002,'drcream')
                    edge+=width+.003
    if illum:a.light(0,.613,2.686,33,w*.903,.28,(1.,.79,.51))

def chair(a):
    # The shell and back are two curved sweeps between tubular legs.
    for sx in [-1.,1.]:
        for sy in [-1.,1.]:
            a.R((sx*.207,sy*.232,.014),(sx*.162,sy*.16,.418),.014,'drwhite')
            a.C(sx*.207,sy*.232,.016,.002,.013,'drrubber',7)
        a.R((sx*.171,.15,.412),(sx*.17,.216,.702),.013,'drwhite')
        a.R((-.172,.147*sx,.387),(.172,.147*sx,.387),.014,'drwhite')
    a.B(0,0,.435,.41,.396,.04,'drsoft')
    a.E(0,-.034,.426,(.219,.198,.048),'drsteam',11,5)
    for j in range(9):
        t=-.21+.42*j/9
        u=t+.42/9
        lo=lambda x,h:(x,.224-.91*x*x+(h-.524)*.141,h)
        a.face([lo(t,.533),lo(u,.533),lo(u,.819),lo(t,.819)],'drsock')
        a.R(lo(t,.819),lo(u,.819),.008,'drsock',5)

def shared(a):
    w=3.376
    a.B(0,0,w,1.158,.718,.055,'drbeech')
    a.B(0,0,w+.01,1.163,.719,.014,'drwhite')
    for x in [-1.633,1.633]:
        for y in [-.539,.539]:a.B(x,y,.043,.043,.018,.703,'drwhite')
        a.B(x,0,.049,1.12,.009,.046,'drwhite')
        a.B(x,0,.043,1.144,.685,.034,'drwhite')
    for side in [-1,1]:
        a.B(0,.45*side,w,.039,.641,.09,'drwhite')
        for j in range(4):
            x=(j-1.5)*.829
            chair(a.at(x,side*(.785+.067*(j%3)),pi if side<0 else 0))
        for j in [-1,1]:
            a.B(j*.819,side*.179,.24,.089,.773,.005,'drstone')
            for b in range(3):a.B(j*.819+.061*(b-1),side*.179,.049,.057,.778,.002,'drpowder')
    for j in [-1,1]:
        d=a.at(j*.653,.313*j,pi if j<0 else .0)
        d.B(0,0,.312,.205,.773,.014,'drsteam')
        d.B(0,.028,.279,.091,.787,.004,'drblack')
        d.B(0,-.085,.316,.017,.782,.199,'drpepper')
        d.B(0,-.072,.294,.006,.796,.166,'drpress')
        d.B(.041,-.067,.186,.005,.816,.103,'drbook7')
        for k in range(6):d.B(.03,-.061,.124,.005,.826+k*.014,.003,'drsoft')
        d.C(-.313,.0,.038,.775,.197,'drsky',12)
        d.C(-.313,.0,.04,.973,.021,'drwhite',12)
        journal(d,.421,.043,.18,.24,.775,181+j)

def reading(u):
    a=Kit(room('阅览区 · 临窗高凳与灯带书格'),u)
    plank(a,-3.969,8.329,-7.818,-.639)
    B=a.B
    B(8.354,-3.409,.169,9.274,0,3.17,'drwarm')
    B(8.354,5.621,.169,5.73,0,3.17,'drwarm')
    B(8.354,1.991,.169,1.78,2.503,.692,'drwarm')
    B(8.257,-4.26,.057,7.021,0,.125,'drspeck')
    for x,yset in [(0.,[-.721,-7.568]),(4.072,[-.744,-7.551]),(8.172,[-.76,-7.554]),(-4.022,[-.771,-7.534])]:
        B(x,-4.242,.287,7.153,2.761,.402,'drwhite')
        for y in yset:B(x,y,.336,.448,0,2.838,'drwhite')
    B(2.108,-.717,12.5,.308,2.743,.455,'drwhite')
    ceiling(a.at(2.097,-4.233),12.059,7.091,True,5,149)
    for x in [-1.113,2.962]:
        for y in [-5.354,-2.496]:shared(a.at(x,y))
    shelf(a.at(8.161,-4.332,pi/2),5.81,10)
    shelf(a.at(4.888,-.661,pi),5.947,9)
    a.plant(7.595,-7.452,.0,.697)
    a.plant(7.471,-1.248,.0,.874)
    for x in [-6.004,-1.961,2.227,6.116]:
        B(x,-7.461,3.39,.46,.973,.048,'drbeech')
        for s in [-1,1]:
            B(x+1.621*s,-7.464,.037,.416,.017,.962,'driron')
            B(x+1.621*s,-7.464,.053,.466,.011,.028,'driron')
        B(x,-7.534,3.222,.04,.151,.04,'driron')
        for k in range(4):stool(a.at(x+(k-1.5)*.79,-6.961,pi),.682)
    a.finish()

def vending(u):
    # Side niche along the common passage by the reception counter.
    a=Kit(room('茶水角 · 咖啡机、饮水机与期刊架'),u)
    B=a.B
    B(-3.769,-1.149,1.782,.316,0,2.867,'drwarm')
    B(-4.394,-1.628,.505,.591,.014,1.71,'drblack')
    B(-4.395,-1.923,.484,.027,.824,.722,'drsteam')
    B(-4.392,-1.944,.379,.029,.866,.302,'driron')
    B(-4.392,-1.958,.323,.028,1.191,.321,'drdull')
    for j in range(4):
        for k in range(3):
            x=-4.49+.103*k;z=1.225+.076*j
            a.E(x,-1.983,z,(.023,.006,.016),'drtan',8,4)
            B(x,-1.982,.071,.007,z-.025,.007,'drcream')
    B(-3.919,-1.578,.364,.489,.017,1.05,'drchar')
    B(-3.919,-1.832,.302,.017,.703,.255,'drblack')
    for i in [-1,0,1]:
        x=-3.915+i*.089
        a.C(x,-1.869,.012,.812,.101,'metal',6)
        B(x,-1.883,.057,.047,.874,.062,'drcream')
    for sign in [-1,1]:
        x=-3.312+sign*.357
        a.R((x,-1.927,.016),(x,-1.468,1.109),.012,'driron')
        a.R((x,-1.454,.014),(x,-1.468,1.109),.012,'driron')
    rng=random.Random(67333)
    for j in range(4):
        y=-1.863+.11*j;z=.121+j*.232
        a.R((-3.683,y-.035,z+.07),(-2.938,y-.035,z+.07),.012,'driron')
        for v in [-1,0,1]:
            x=-3.312+v*.224
            B(x,y,.21,.033,z,.247,rng.choice(BOOKS))
            B(x,y-.024,.162,.009,z+.204,.019,'drcream')
            B(x,y-.024,.152,.008,z+.081,.088,rng.choice(BOOKS))
    poster(a,-3.611,-1.336,1.58,1.026,.671)
    a.glyph('梦想嘉园',-3.611,-1.368,1.949,.094,'drpress')
    a.finish()

def partition(a,left,right,door,title,red=False):
    # Wall in the X direction, facing the common hall.
    a.box(left,door-.57,-.075,.075,0,3.165,'drwhite')
    a.box(door+.57,right,-.075,.075,0,3.165,'drwhite')
    a.B(door,0,1.16,.15,2.42,.756,'drwhite')
    for x0,x1 in [(left,door-.57),(door+.57,right)]:
        a.box(x0,x1,-.095,.098,0,.086,'drstone')
    a.B(door,.0,1.193,.129,2.374,.059,'driron')
    for s in [-1.,1.]:a.B(door+s*.565,0,.048,.139,.011,2.408,'driron')
    d=a.at(door+.531,0,1.517)
    d.B(-.521,0,1.061,.045,2.304,.053,'driron')
    d.B(-.521,0,1.061,.045,.013,.055,'driron')
    for k in [.0,-1.03]:d.B(k,0,.049,.043,.032,2.315,'driron')
    d.pane(-1.006,-.024,.0,.067,2.311)
    for j in range(2):
        for k in range(12):
            def pt(r):return (-.99+r*.079,-.016,1.121+.114*sin(r*.217*pi+j*1.721))
            d.R(pt(k),pt(k+1),.012,'drtape',6)
    for sign in [-1,1]:
        d.R((-.886,sign*.067,.764),(-.886,sign*.067,1.495),.013,'driron')
        for h in [.781,1.48]:d.R((-.886,0,h),(-.886,sign*.067,h),.011,'driron')
    col='drbrick'if red else'drbeech'
    m='drcream'if red else'driron'
    x=door-.813
    a.B(x,-.123,.172,.065,1.242,.672,col)
    for z in [1.242,1.914]:a.E(x,-.123,z,(.087,.034,.078),col)
    for j,ch in enumerate(title):a.glyph(ch,x,-.163,1.58+((len(title)-1)/2-j)*.103,.091,m,.004)
def curtains(a,x,y,t=1):
    for j in range(11):
        u=x+t*j*.033;v=y+.042*sin(j*.71*pi)
        a.E(u,v,1.342,(.043,.054,1.282),'drash' if j%3 else 'drmat',8,8)
        a.B(u,v,.045,.069,.063,2.521,'drmat')
    a.B(x+.161*t,y-.067,.38,.05,1.054,.079,'drbrass')

def north(u):
    a=Kit(room('公共走廊、咨询室与研讨室'),u)
    B=a.B
    a.box(-12.191,8.246,-.678,1.069,-.018,.021,'drash')
    B(-2.22,.17,20.109,1.689,3.012,.174,'drwarm')
    for j in range(11):
        x=-11.311+j*1.839
        a.C(x,.047,.076,2.991,.026,'driron',14)
        a.C(x,.047,.067,2.983,.012,'drstrip',14)
        if j%3==0:a.light(x,.047,2.899,68,2.769,1.261)
    partition(a.at(0,1.072),-12.229,-8.19,-10.61,'咨询室')
    partition(a.at(0,1.072),-8.173,-4.016,-6.286,'党建活动室',True)
    partition(a.at(0,1.072),.033,8.27,3.87,'社区活动室')
    for x in [-8.197,-3.988,.047]:
        B(x,4.738,.147,7.422,0,3.171,'drwhite')
        B(x,4.744,.168,7.298,.004,.103,'drspeck')
    plank(a,-8.088,.0,1.151,8.371)
    a.box(-12.235,-8.237,1.155,8.356,-.02,.025,'drmat')
    ceiling(a.at(-10.181,4.751),3.961,7.249,True,2,109)
    ceiling(a.at(-6.097,4.751),3.949,7.249,True,2,109)
    ceiling(a.at(-1.947,4.751),3.866,7.249,False,1,135)
    for x in [-10.169,-6.104]:
        for s in [-1,1]:curtains(a,x+s*1.617,8.232,s)
        B(x,8.173,3.996,.416,2.511,.506,'drwhite')
    # Confidential consultations are shown with empty furniture.
    shelf(a.at(-12.206,4.806,-pi/2),4.375,6,False)
    for x in [-11.267,-10.595]:
        for j in range(2):a.C(x,4.229+j*.821,.229,.003,.096,'drfoam',16,.242)
    d=a.at(-8.754,4.922,-pi/2)
    d.B(0,0,2.566,.864,.092,.214,'drsoft')
    for sign in [-1,1]:
        d.B(1.206*sign,0,.212,.85,.274,.363,'drsock')
    for i in [-1,0,1]:
        d.B(i*.711,-.096,.695,.611,.312,.155,'drsock')
        d.E(i*.711,.24,.642,(.437,.151,.409),'drsoft',12,8)
        d.B(i*.711,.296,.698,.162,.445,.497,'drsoft')
    # One amber and one pale upholstered lounge chair.
    for x,y,ang,m in [(-10.016,3.627,pi-.23,'drpad'),(-10.49,6.748,-.261,'drsoft')]:
        d=a.at(x,y,ang)
        d.C(0,0,.041,.039,.393,'metal')
        for j in range(5):
            ang1=j*2*pi/5
            d.R((0,0,.094),(.351*cos(ang1),.351*sin(ang1),.027),.016,'metal')
        d.E(0,0,.431,(.391,.379,.099),m,15,8)
        for j in range(15):
            a1=j*pi/15;a2=a1+pi/15
            p=lambda h,t:(.392*cos(t),.343*sin(t)+.04*h,h)
            d.face([p(.423,a1),p(.423,a2),p(.82,a2),p(.82,a1)],m)
            d.R(p(.818,a1),p(.819,a2),.027,m,6)
    a.plant(-11.491,7.656,0,.997,544)
    d=a.at(-9.922,5.232)
    d.C(0,0,.239,.009,.026,'drsteam')
    d.C(0,0,.038,.027,.411,'metal')
    d.C(0,0,.377,.431,.048,'drwhite',24)
    journal(d,.071,.041,.23,.288,.48,47)
    # Seminar table, wall display and pin board.
    B(-6.102,4.624,1.399,3.789,.708,.061,'drash')
    for s in [-1,1]:
        for t in [-1,1]:
            B(-6.102+s*.63,4.624+t*1.829,.066,.061,.04,.67,'drbeech')
        for j in range(5):chair(a.at(-6.102+.924*s,4.621+.716*(j-2),-s*pi/2))
        chair(a.at(-6.1,4.625+s*2.132,0 if s==1 else pi))
    d=a.at(-8.07,4.641,-pi/2)
    d.B(0,0,3.508,.068,.947,1.491,'drboard')
    rng=random.Random(88931)
    for j in range(41):
        x=rng.uniform(-1.566,1.566)
        z=rng.uniform(1.048,2.188)
        d.B(x,.041+j*.0005,.139,.013,z,.113,'drwhite')
        d.B(x,.05+j*.0005,.116,.009,z+.024,.081,rng.choice(BOOKS))
        d.E(x,.057+j*.0005,z+.103,(.008,.012,.008),'drbrick',6,4)
    d=a.at(-5.297,7.531,.29)
    d.B(0,0,1.355,.061,.994,.775,'drring')
    d.pane(-.664,.664,-.034,1.016,1.746,'drdull')
    for t in [-1,1]:
        d.B(t*.413,0,.043,.046,.074,.996,'driron')
        d.B(t*.413,0,.044,.594,.059,.036,'driron')
        for v in [-1,1]:d.E(t*.413,v*.271,.045,(.027,.03,.043),'drblack',6,4)
    a.plant(-4.623,1.923,0,.667)
    a.finish()

def dance(u):
    a=Kit(room('舞蹈练习室 · 镜墙、把杆与储物格'),u)
    B=a.B
    ceiling(a.at(4.221,4.741),8.162,7.173,False,3,132)
    B(4.101,4.734,8.075,7.189,-.019,.021,'drfloor')
    B(8.233,4.739,.079,7.312,.014,2.536,'drochre')
    B(8.134,4.713,.34,7.313,2.471,.592,'drwarm')
    B(4.179,8.286,8.11,.081,.0,.486,'drochre')
    for s in [-1,1]:curtains(a,4.191+s*3.667,8.127,s)
    B(4.18,8.149,8.101,.358,2.538,.557,'drwhite')
    for j in range(7):
        y=1.68+1.012*j
        B(.159,y,.022,1.009,.033,2.732,'drmirror')
        B(.178,y-.506,.017,.014,.029,2.738,'drsteam')
    for z in [.042,2.73]:B(.192,4.713,.079,7.239,z,.047,'drsteam')
    # A row of freestanding dance barres with weighted disc feet.
    for sign in [-1,1]:
        d=a.at(1.098,4.737+sign*1.642)
        for y in [-1.194,1.194]:
            d.C(0,y,.205,.017,.076,'drwhite',18,.141)
            d.C(0,y,.031,.083,.746,'drsteam')
            d.R((0,y,.815),(-.158,y,1.021),.027,'drsteam')
            d.C(-.158,y,.025,1.006,.069,'metal')
        d.R((-.158,-1.54,1.058),(-.158,1.54,1.058),.027,'drbeech',14)
        d.R((0,-1.51,.79),(0,1.51,.79),.023,'drbeech',10)
    for y in [3.576,6.009]:
        B(7.932,y,.459,2.373,.036,.069,'drbeech')
        B(7.932,y,.459,2.373,.356,.049,'drbeech')
        B(7.912,y,.491,2.373,.403,.059,'driron')
        for i in range(8):B(7.939,y+.331*(i-3.5),.464,.026,.095,.269,'drbeech')
    for y in [1.665,7.869]:
        B(7.905,y,.548,.93,.021,2.461,'drbeech')
        for j in range(5):
            for v in [-1,1]:
                B(7.612,y+v*.219,.036,.432,.052+j*.482,.478,'drtan')
                a.R((7.564,y+v*.046,.253+j*.482),(7.628,y+v*.046,.253+j*.482),.016,'driron')
    for j in range(5):
        y=1.99+j*1.3
        B(4.111,y,8.107,.041,2.95,.033,'drpowder')
    a.finish()

def treadmill(a,index):
    # Running deck and rollers.
    B=a.B
    B(.025,0,2.213,.953,.06,.118,'drblack')
    B(-.101,0,1.967,.737,.163,.046,'drrubber')
    B(.889,0,.461,.781,.202,.108,'drchar')
    for x in [-1.061,.695]:a.R((x,-.376,.164),(x,.376,.164),.045,'drseat',12)
    for s in [-1,1]:
        y=s*.426
        B(-.042,y,2.156,.136,.115,.086,'drchar')
        B(-.131,y,1.783,.123,.181,.05,'drsteam')
        a.R((-.953,y,.093),(-.953,y,.193),.076,'drblack',10)
        a.R((.853,y,.223),(.473,y,1.122),.077,'drpepper',12,.061)
        a.R((.932,y*.989,.227),(.559,y*.989,1.1),.038,'drsteam',7)
        a.E(.494,y,1.166,(.187,.092,.099),'driron',12,6)
        a.R((.583,y,1.167),(-.177,y,1.013),.046,'drblack',12)
        a.R((.457,y,1.113),(.355,.499*y,1.079),.042,'drblack',10)
        a.R((.357,.48*y,1.079),(.307,.194*y,1.075),.036,'metal',12)
        a.R((.212,.169*y,1.084),(.326,.48*y,1.08),.04,'drblack',10)
    B(.525,0,.259,.846,1.093,.118,'drchar')
    a.R((.501,0,1.181),(.62,0,1.326),.073,'driron')
    a.C(.412,0,.039,1.195,.047,'drbrick',10)
    def screen(y,z):return (.597+z*.269,y,1.221+z)
    def panel(y1,y2,z1,z2,m,ext=.0):
        def p(y,z):
            x,yy,zz=screen(y,z)
            return x-ext,yy,zz
        a.face([p(y1,z1),p(y1,z2),p(y2,z2),p(y2,z1)],m)
    panel(-.261,.261,0,.377,'drblack')
    panel(-.233,.233,.029,.356,'drdull',.004)
    for n in range(6):
        z=.055+n*.041
        panel(-.209,-.123+.02*((index+n)%5),z,z+.012,'drled'if n%3 else'drbook7',.006)
    for n in range(4):
        y=.007+.058*n
        panel(y,y+.033,.047,.067,'drapricot'if n==1 else 'drsoft',.007)
        panel(y,y+.033,.197,.235+.023*n,'drled',.007)
    for y in [-.257,.257]:a.R(screen(y,0),screen(y,.377),.021,'drblack',9)
    for z in [.0,.377]:a.R(screen(-.25,z),screen(.25,z),.021,'drblack',9)
def bike(a):
    for x in [-.431,.438]:
        a.R((x,-.309,.05),(x,.309,.05),.034,'driron')
        for s in [-1,1]:a.R((x,.296*s,.052),(x,.336*s,.052),.043,'drrubber')
    a.R((-.432,0,.079),(.438,0,.079),.038,'drchar')
    a.R((-.138,0,.123),(-.32,0,.899),.038,'metal')
    a.R((-.308,0,.45),(.452,0,.121),.039,'driron')
    a.R((-.2,0,.29),(.377,0,.669),.041,'drblack')
    a.R((.432,0,.119),(.251,0,1.103),.042,'driron')
    a.R((.31,0,.703),(.25,0,1.146),.026,'metal')
    a.R((.337,-.036,.339),(.337,.036,.339),.236,'driron',24)
    a.R((.337,-.041,.339),(.337,.041,.339),.187,'drsteam',24)
    for s in [-1,1]:
        a.R((-.101,.11*s,.348),(-.101+.123*s,.11*s,.348-.091*s),.018,'driron')
        a.B(-.101+.123*s,.174*s,.109,.151,.327-.091*s,.04,'drrubber')
        a.R((.245,0,1.104),(.221,.272*s,1.134),.024,'drblack')
        a.R((.221,.272*s,1.134),(.394,.147*s,1.24),.024,'drblack')
    a.E(-.3,0,.93,(.181,.12,.046),'drrubber',12,6)
    a.E(-.08,0,.542,(.043,.043,.038),'drbrick',8,6)
    a.B(.32,0,.141,.164,1.119,.093,'drchar')
def cardio(u):
    a=Kit(room('健身区 · 镜面、三台跑步机与两台单车'),u)
    B=a.B
    a.box(8.473,12.61,-7.814,.869,-.018,.019,'drfloor')
    B(12.516,0,.191,16.574,.0,3.175,'drwarm')
    B(8.476,-3.464,.077,8.668,.019,2.762,'drochre')
    for i in range(6):B(8.521,-7.128+i*1.421,.022,1.418,.29,2.438,'drmirror')
    B(8.638,-3.51,.383,8.709,2.599,.548,'drwhite')
    ceiling(a.at(10.465,-3.433),3.889,8.588,False,2,163)
    for j in range(3):
        y=-1.594-1.548*j
        for xx in range(5):
            for yy in range(3):
                B(9.013+.492*xx,y+.485*(yy-1),.488,.483,.001,.026,'driron'if (xx+yy)%3 else'drchar')
        treadmill(a.at(10.059,y,pi),j)
    for x in [9.613,10.909]:bike(a.at(x,-6.632,-pi/2))
    for y in [-2.903,-5.028]:
        B(12.178,y,.426,2.071,.03,.341,'drbeech')
        B(12.171,y,.429,2.082,.368,.055,'drseat')
        for i in range(6):
            B(11.947,y+(i-2.5)*.327,.027,.286,.073,.22,'drgrain')
    B(12.396,-3.195,.059,7.691,.118,2.267,'drochre')
    partition(a.at(0,.948),8.436,12.429,11.49,'健身室')
    # An opening in the east end of the shared lobby is left open to the service alcove.
    a.finish()
def refreshment(u):
    a=Kit(room('便民区 · 饮品展示柜和数字服务屏'),u)
    B=a.B
    a.box(8.443,12.452,1.03,8.365,-.026,.027,'drochre')
    B(12.414,4.679,.059,7.41,.0,2.779,'drgrain')
    B(8.529,5.977,.124,4.552,.0,2.721,'drgrain')
    ceiling(a.at(10.448,4.703),3.942,7.212,False,2,132)
    a.plant(8.979,7.821,0,1.031)
    for c in range(2):
        d=a.at(12.039,2.508+.851*c,-pi/2)
        d.B(0,0,.789,.685,.021,2.159,'drwhite')
        d.B(0,-.352,.751,.033,.016,.176,'drblack')
        d.B(0,-.349,.688,.043,.218,1.72,'drlamp')
        for j in range(6):
            z=.286+j*.252
            d.B(0,-.421,.617,.16,z,.025,'drsoft')
            for i in range(7):
                x=(i-3)*.081
                co=BOOKS[(i//3+3*j+2*c)%len(BOOKS)]
                d.C(x,-.415,.032,z+.026,.128,'drpowder',8)
                d.C(x,-.415,.033,z+.066,.049,co,8)
                d.C(x,-.415,.032,z+.154,.02,'drpowder',8,.018)
                d.C(x,-.415,.019,z+.174,.018,co,8)
        d.pane(-.321,.321,-.524,.259,1.864)
        d.B(0,-.421,.632,.131,.255,.027,'drwhite')
        d.B(0,-.416,.61,.131,1.904,.177,'drwhite')
        d.glyph('饮 品',0,-.491,1.997,.081,'drblue')
    d=a.at(12.114,4.855,-pi/2)
    for s in [-1,1]:
        d.B(.524*s,0,1.029,.57,.029,2.148,'drwhite')
        for k in range(4):
            poster(d,.521*s,-.292,.15+.488*k,.958,.467,12+k)
    d.B(-1.462,0,.679,.51,.008,2.239,'drblack')
    poster(d,-1.462,-.262,.993,.575,1.073)
    d.glyph('社区服务',-1.462,-.29,1.561,.102,'drblue')
    a.finish()

def house(a,length,width,lid):
    hallway(a,length,width,lid)
    front(a)
    service(a)
    reading(a)
    north(a)
    vending(a)
    dance(a)
    cardio(a)
    refreshment(a)

def views(cam):
    a=local(YOU[6])[0]
    def shot(n,title,p,q,mm):
        ob=cam(f'{n} 梦想嘉园 · {title}',a(*p),a(*q),0,mm)
        if ob:ob.data.clip_start=.068
    shot(348,'友园 6 号楼入口',(-11.655,-17.211,1.764),(-13.997,-8.993,2.112),17.57)
    shot(349,'服务大厅',(-10.37,-11.406,1.668),(-10.177,-2.82,1.515),23.158)
    shot(350,'服务前台',(-9.289,-7.51,1.604),(-8.49,-2.107,1.482),25.64)
    shot(351,'共享阅览区',(-4.86,-4.117,1.621),(7.754,-4.057,1.465),20.3)
    shot(352,'窗边高凳',(6.899,-6.639,1.64),(-2.57,-7.151,1.342),22.87)
    shot(353,'灯带书格',(4.341,-6.796,1.782),(7.891,-4.373,1.492),21.64)
    shot(354,'活动室镜墙',(1.929,1.371,1.611),(3.617,7.82,1.509),16.731)
    shot(355,'健身区',(11.615,.469,1.582),(10.045,-4.047,1.118),19.678)
    shot(356,'研讨室',(-6.522,1.337,1.537),(-6.029,6.875,1.417),17.319)
    shot(357,'咨询室',(-10.476,1.233,1.625),(-10.279,5.586,1.294),16.141)
    shot(358,'共享茶水角',(-4.428,-4.284,1.463),(-3.747,-1.541,1.188),30.882)
    shot(359,'便民区',(8.828,4.552,1.516),(12.057,4.397,1.249),18.387)
