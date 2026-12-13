"""Teaching block A. Two rooms documented at different dates.
AN1–AN4 establish fitout details, not a surveyed floor plan. For exploration the
two studies are stacked inside A's actual footprint and joined by a landing.
"""
from facade import *
from scatter import cloud
import atria  # shared arailglass material
palette("""
kplaster=eaeae6 ktrim=cdcfcf kspeck=979e98 kjoint=868f91 kedge=bbbeb9 kchalk=f5f5ef
kpaint=555967 kgray=888e90 kdark=282b32 kvent=434747 kporcelain=d9dad2 kseatgray=a5a9a5
kblue=3769b1 kbluehi=356fb8 kblueline=3566a7 kdenim=3765aa kseat=245483 kpeach=de8c22
kpeachhi=ee931b kpeachline=e39a33 kohre=c67d25 kdesk=e8e7e0 kbookedge=d4d6d2 kfoot=4b5052
kmesh=31383a kscreen=15171d kboard=393e49 kpen=173963 kstriplight=fefff6 kred=af4440 kwine=973a36
kplate=817875 kfloor=81867f kconcrete=747878 kbeech=c19476 kbeech1=bd8f72 kbeech2=bea085 kslot=755441
klight=f4f9f5 kblind=c5d0cd kblindedge=dfe4e1 kslate=456278 ktoner=003f68 kmarine=007893
kgold=c2a16d kpaper=fcfcf8 ktext=142e48 koutline=c8d8e1 kslide=eef7fc kscreenlit=d4e3eb
kcoating=cebda5 ktable=dededb kabstract=6293ae kbackline=283e61 kpage=b7bfbc khoney=a6865c
""")
GROUP=TEACH+'/教学楼公共空间/A · 安楼课堂'
SITE=266167562
BASE=.182
STEP=4.648
def frame():
    ax=teaching_frame(SITE)
    return Axis(ax(1.136,-11.216),ax.t+pi/2)
def H(n):
    return BASE+STEP*(n==216)
def mesh(title,source):
    return Body('A · '+title,GROUP,{'对应资料':source,'推绘范围':'房间在楼内位置、桌椅数量、各向尺寸及照片未见部分属推演。讲义为自制示意。'})
class Local:
    def __init__(self,b,a,z=0):
        self.b,self.a,self.z=b,a,z
    def point(self,x,y,z):
        return self.a(x,y,z+self.z)
    def at(self,x=0,y=0,z=0,t=0):
        return type(self)(self.b,Axis(self.a(x,y),self.a.t+t),self.z+z)
    def B(self,x,y,l,w,z,h,m,t=0):
        self.b.block(self.a(x,y),l,w,self.z+z,h,m,self.a.t+t)
    def C(self,x,y,r,z,h,m,n=14,top=None):
        self.b.cyl(self.a(x,y),r,self.z+z,h,m,n,top)
    def R(self,p,q,r,m,n=8,top=None):
        self.b.rod(self.point(*p),self.point(*q),r,m,n,top)
    def face(self,p,m,smooth=False):
        self.b.face([self.point(*v) for v in p],m,smooth)
    def rosette(self,x,y,w,d,z,h,m,c=.015,n=3):
        # Rounded slab with a downturned edge.
        p=self.a.r(x,y,w-2*c,d-2*c).buffer(c,quad_segs=n)
        self.b.solid(p,self.z+z,h,m)
    def glyph(self,s,x,y,z,size,m='kpen',depth=.0012,t=0):
        if bpy and HI:
            return text3('A · '+s,s,self.point(x,y,z),self.a.t+t,size,m,self.b.group,depth)
    def strip(self,p,q,m,w=.003,n=5):
        self.R(p,q,w,m,n)
    def arc(self,x,y,z,r,width,m,n=42,start=0,end=2*pi):
        pts=[(x+r*cos(u),y,z+r*sin(u))for u in np.linspace(start,end,n+1)]
        for p,q in zip(pts,pts[1:]):self.R(p,q,width,m,5)
    def light(self,x,y,z,watts,w,d,color=(1.,.97,.92),tilt=0):
        if not bpy:return
        lamp=bpy.data.lights.new('A · 教室漫反射灯','AREA')
        lamp.shape='RECTANGLE';lamp.size=w;lamp.size_y=d
        lamp.color=color;lamp.energy=watts;lamp.use_custom_distance=True;lamp.cutoff_distance=10.7
        o=bpy.data.objects.new(lamp.name,lamp)
        o.location=self.point(x,y,z);o.rotation_euler=(tilt,0,self.a.t)
        collection(self.b.group).objects.link(o)
    def finish(self):
        return self.b.save()
def local(n,part):
    return Local(mesh(str(n)+' · '+part,'AN2'if n==106 else 'AN3'),frame(),H(n))

def badge(c,x,y,z,s):
    m='kplate'
    for r in [1,.956,.741]:
        c.arc(x,y,z,r*s,s*(.012 if r!=.956 else .006),m,64)
    for j,k in enumerate('同济大学'):
        a=(.907-.272*j)*pi
        c.glyph(k,x+cos(a)*.843*s,y-.001,z+sin(a)*.845*s,s*.184,m,.00065)
    for j,k in enumerate('TONGJI  UNIVERSITY'):
        if k==' ':continue
        a=(1.087+.049*j)*pi
        c.glyph(k,x+.853*s*cos(a),y-.001,z+.842*s*sin(a),s*.121,m,.00038)
    c.glyph('1907',x,y-.002,z+s*.541,.208*s,m,.00068)
    # Shallow engraved mark. A relief of oars and waves, not a copied bitmap.
    for j in range(3):
        u=(j-1)*s*.249
        c.arc(x+u,y,z+.246*s,.075*s,.021*s,m,12)
        c.R((x+u,y,z+.159*s),(x+u-.147*s,y,z-.106*s),s*.044,m)
        c.R((x+u-.123*s,y,z-.067*s),(x+u+.114*s,y,z-.107*s),s*.03,m)
        c.R((x+u+.10*s,y,z+.019*s),(x+u-.202*s,y,z-.45*s),s*.016,m,6,s*.034)
        c.R((x+u-.11*s,y,z+.052*s),(x+u+.127*s,y,z+.016*s),s*.022,m)
    c.arc(x,y,z+s*.346,s*.607,.032*s,m,25,1.109*pi,1.904*pi)
    for j in range(14):
        a=j/13
        c.R((x+s*(-.421+.84*a),y,z+s*(-.516+.032*sin(5*pi*a))),
            (x+s*(-.421+.84*(a+1/13)),y,z+s*(-.516+.032*sin(5*pi*(a+1/13)))),.017*s,m,5)
def dial(c,x,y,z):
    for pad,rad,m in [(0,.191,'kdark'),(-.019,.184,'kplate'),(-.031,.169,'kpaper')]:
        c.R((x,y+pad,z),(x,y+pad-.023,z),rad,m,64)
    for i in range(60):
        a=pi*i/30
        r=.144 if i%5==0 else .155
        c.R((x+sin(a)*r,y-.0552,z+cos(a)*r),(x+sin(a)*.163,y-.0552,z+cos(a)*.163),.0023 if i%5==0 else .0012,'kdark',5)
        if i%5==0:c.glyph(str(i//5 or 12),x+sin(a)*.119,y-.0564,z+cos(a)*.119,.039,'kdark',.0008)
    for j,(k,l,w,m) in enumerate([(51.4,.096,.004,'kscreen'),(8,.135,.0034,'kscreen'),(32,.143,.001,'kred')]):
        a=pi*k/30
        c.R((x-.022*sin(a),y-.060-.006*j,z-.022*cos(a)),(x+sin(a)*l,y-.060-.006*j,z+cos(a)*l),w,m)
    c.R((x,y-.073,z),(x,y-.078,z),.0082,'kdark',12)
def slide(c,x,y,z,w,h,n):
    # A miniature vector lecture on campus architecture, rendered on both displays.
    d=h/2.15
    c.B(x,y,w,.011,z,h,'kslide' if n==106 else 'kscreenlit')
    u=c.at(x,y-.012,z)
    x0=-w*.445;x1=w*.45
    u.B(-w*.273,0,w*.331,.008,h*.824,h*.008,'kmarine')
    u.B(w*.209,0,w*.476,.006,h*.824,h*.004,'koutline')
    u.B(x0+w*.022,0,w*.043,.006,h*.762,h*.011,'kgold')
    u.glyph('同济大学   /   嘉定校区',-w*.274,-.006,h*.875,.112*d,'ktoner',.00084)
    u.glyph('C A M P U S    ·    '+('0 1' if n==106 else '0 2'),w*.341,-.006,h*.874,.068*d,'ktoner',.0007)
    u.glyph('校园建筑与空间' if n==106 else '结构与形态',-w*.221,-.009,h*.565,.216*d,'ktext')
    u.glyph('建筑与景观' if n==106 else '桥梁的受力与平衡',-w*.255,-.009,h*.38,.113*d,'kmarine')
    u.B(-w*.263,0,w*.32,.008,h*.28,h*.005,'kabstract')
    u.B(-w*.416,0,w*.016,.007,h*.161,h*.026,'kgold')
    u.glyph('示意课件',-w*.322,-.008,h*.172,.069*d,'ktoner',.00054)
    # Monoline bridge study. Each line is independent and follows the actual screen.
    if n==216:
        for k in (1,-1):
            pts=[]
            for j in range(21):
                t=j/20
                xp=.059+.39*t+.058*k*t*(1-t)
                yp=.264+4*(.435 if k==1 else .302)*t*(1-t)
                pts.append((w*xp,-.009,h*yp))
                if j%2==1:u.R((xp*w,-.009,.26*h),pts[-1],.0025*d,'kmarine',5)
            for p,q in zip(pts,pts[1:]):u.R(p,q,.010*d,'ktoner',6)
        u.B(.247*w,-.014,.427*w,.005,.24*h,.013*h,'kmarine')
        u.B(.247*w,-.014,.392*w,.005,.18*h,.003*h,'kgold')
    else:
        for j,(x0,x1,y0,y1,y2,col)in enumerate([(.082,.242,.227,.635,.716,'ktoner'),(.242,.402,.227,.716,.635,'kmarine')]):
            u.face([(w*x0,-.007,h*y0),(w*x1,-.007,h*y0),(w*x1,-.007,h*y2),(w*x0,-.007,h*y1)],col)
            for k in range(1,14):
                t=k/14;x=(x0+(x1-x0)*t)*w
                u.R((x,-.017,h*y0),(x,-.017,h*(y1+t*(y2-y1)-.014)),.003*d,'kslide',5)
            for k in range(1,8):
                s=k/8
                u.R((w*x0,-.018,h*(y0+s*(y1-y0))),(w*x1,-.018,h*(y0+s*(y2-y0))),.0033*d,'koutline',5)
        u.B(.245*w,-.012,.43*w,.006,h*.21,.013*h,'kgold')

def dais(n):
    c=local(n,'双屏和讲台')
    # Front wall flush panels and veneer perforation.
    a=c.at(0,7.72)
    a.B(0,.053,11.54,.12,0,4.16,'kboard'if n==216 else 'kslot')
    for j in range(8):
        x=(j-3.5)*1.432
        m='kpaint' if n==216 else ['kbeech','kbeech1','kbeech'][j%3]
        a.B(x,-.024,1.426,.043,0,3.925,m)
        if n==106:
            # Bands in the absorptive wood lining around the projector.
            for k in range(43):
                zz=.123+k*.0873
                if x<-3.49 or x>3.48 or zz<1.03 or zz>3.21 or (x>.95 and zz>2.714):
                    a.B(x,-.0465,1.405,.0017,zz,.005,'kslot')
                    a.B(x,-.0465,1.405,.0017,zz+.023,.004,'kslot')
                    if (j in [1,6] or zz>2.92) and k%2==1:
                        for dx in np.arange(-.68,.7,.043):
                            a.face([(x+dx,-.0481,zz+.052),(x+dx+.008,-.0481,zz+.052),(x+dx+.008,-.0481,zz+.059),(x+dx,-.0481,zz+.059)],'kslot')
    a.B(-1.136,-.163,3.748,.181,.935,2.232,'kvent')
    a.B(1.943,-.152,2.369,.174,.935,1.571,'kvent')
    for j in range(2):
        a.B(-2.059+j*1.851,-.253,1.816,.03,.954,2.179,'kboard')
    a.B(0,-.223,6.226,.183,.931,.047,'kgray')
    a.B(-1.13,-.142,3.772,.228,3.113,.115,'kedge')
    a.B(1.942,-.117,2.387,.186,2.48,.057,'kedge')
    a.B(.071,-.136,6.62,.394,3.438,.253,'ktrim')
    for j,(x,w,h,b)in enumerate([(-1.122,3.64,2.045,1.177),(1.924,2.202,1.239,1.203)]):
        gap=.389 if not j else .329
        m='kdark' if not j else 'kscreen'
        a.B(x,-gap+.049,w+.108,.083,b-.075,h+.128,m)
        if not j:
            a.B(x,-.37,w+.094,.044,b+h+.031,.216,'kporcelain')
            a.B(x,-.389,w+.212,.054,b-.083,.026,'kfoot')
            a.B(x,-.416,.138,.021,b-.112,.029,'kdark')
        else:
            a.B(x,-.334,w+.096,.016,b-.074,.029,'kfoot')
            a.B(x,-.352,.021,.007,b-.061,.004,'kstriplight')
            for dx in [.787,.817,.847,.877,.907]:
                a.B(x+dx,-.348,.013,.012,b-.061,.013,'kdark')
            for dx in [-.784,.732]:
                a.R((x+dx,-.11,b),(x+dx,-.11,.742),.006,'kdark')
        slide(a,x,-gap-.004,b,w,h,n)
    dial(a,1.361,-.065,2.831)
    # Small lecture capture camera and speakers.
    a.B(.889,-.117,.166,.149,2.771,.048,'kgray')
    a.C(.889,-.153,.072,2.669,.101,'kporcelain',24,.079)
    a.R((.889,-.213,2.728),(.889,-.23,2.728),.032,'kscreen',16)
    a.R((.889,-.229,2.728),(.889,-.239,2.728),.021,'kpen',16)
    for sign in [-1,1]:
        x=4.528*sign
        a.B(x,-.107,.331,.145,2.798,.482,'kedge')
        a.B(x,-.186,.277,.013,2.831,.413,'kporcelain')
        for k in range(13):a.B(x,-.196,.231,.007,2.872+.027*k,.004,'kpage')
        a.B(sign*3.88,-.073,.103,.034,.268,.119,'kplaster')
        a.B(sign*3.88,-.093,.077,.012,.278,.079,'kedge')
    a.B(.52,-.337,5.986,.555,0,.771,'kfoot')
    a.B(.52,-.346,5.918,.56,.071,.711,'kedge')
    a.B(.52,-.348,5.997,.573,.779,.044,'kporcelain')
    for j in range(8):
        x=.52+(j-3.5)*.738
        a.B(x,-.633,.72,.025,.086,.656,'ktrim')
        if j%2==0:
            a.B(x-.105,-.658,.334,.023,.117,.581,'kmesh')
            for k in range(22):a.B(x-.26+.0146*k,-.673,.006,.009,.12,.574,'kgray')
        a.B(x+.286,-.674,.018,.037,.328,.164,'kgray')
        a.R((x+.283,-.658,.539),(x+.283,-.678,.539),.013,'kdark')
    b=a.at(.781,-2.04)
    b.rosette(0,0,1.971,.766,.917,.042,'kdesk',.028)
    b.B(0,-.378,1.96,.075,.167,.869,'kporcelain')
    b.B(0,-.313,1.748,.094,.331,.615,'kpage')
    for k in [-.824,.824]:
        b.B(k,0,.071,.637,.057,.868,'kdesk')
        b.B(k,-.05,.096,.785,.039,.047,'kgray')
        for y in [-.343,.234]:
            b.C(k,y,.026,.008,.034,'kdark',10)
    b.B(0,-.346,1.975,.136,.96,.076,'kporcelain')
    badge(b,0,-.420,.577,.202)
    b.B(-.172,.027,.562,.33,.967,.034,'kpage')
    b.B(-.172,.014,.53,.253,1.001,.012,'kfoot')
    for k in range(8):b.B(.507,.025+k*.022,.261,.013,.974,.011,'kgray')
    b.C(.61,-.208,.055,.96,.022,'kdark')
    b.R((.61,-.208,.98),(.639,-.173,1.154),.008,'kdark')
    b.R((.639,-.173,1.154),(.565,-.032,1.21),.008,'kdark')
    b.R((.565,-.032,1.21),(.552,-.01,1.219),.017,'kscreen',10)
    c.finish()

def landing():
    # The two classroom studies share a short accessible gallery in the model.
    # Its routing is deliberately diagrammatic. No claim about room locations.
    for n in (106,216):
        c=local(n,'联系廊（推绘）')
        c.B(7.552,0,3.72,15.602,-.102,.101,'kfloor')
        if n==106:c.B(11.376,0,4.264,15.594,-.101,.101,'kfloor')
        else:
            c.B(11.376,4.736,4.264,6.125,-.117,.117,'kfloor')
            c.B(11.376,-5.941,4.264,3.721,-.117,.117,'kfloor')
        for i in range(18):
            for j in range(4):
                x=6.252+.892*j;y=-7.364+.865*i
                c.B(x,y,.886,.858,-.001,.003,'kporcelain'if (i+2*j)%6!=0 else 'kbookedge')
        c.B(7.55,0,3.44,15.632,3.494,.073,'kchalk')
        c.B(13.363,0,.145,15.597,-.028,STEP,'kplaster')
        for y in [-7.739,7.739]:
            c.B(9.605,y,7.572,.137,-.084,STEP+.09,'kplaster')
            c.B(9.606,y*.986,7.55,.075,0,.082,'kgray')
        for k in [-5.842,-2.0,1.842,5.684]:
            c.B(7.612,k,.158,2.974,3.468,.037,'kstriplight')
            c.light(7.59,k,3.443,79,2.062,2.069)
        u=c.at(5.85,3.79,0,pi/2)
        u.B(0,0,.889,.071,1.519,.364,'kslate')
        u.B(-.414,-.044,.057,.029,1.519,.364,'kgold')
        u.glyph('A'+str(n),0,-.05,1.703,.217,'kchalk')
        for x in [-1.862,-2.564,-3.266,-3.968]:
            u.B(x,0,.567,.078,1.049,.898,'ktrim')
            u.B(x,-.046,.501,.015,1.083,.841,'kpaper')
            for j in range(6):
                u.B(x,-.061,.314 if j==0 else .43,.009,1.746-j*.048,.018 if j==0 else .011,'kmarine'if j==0 else'kpage')
            u.B(x,-.052,.419,.031,1.144,.231,'kabstract')
        if n==216:
            for x in [9.368,13.229]:
                c.B(x,-1.203,.054,5.86,1.025,.073,'kbeech')
                for j in range(6):
                    c.B(x,-4.087+1.154*j,.036,.05,.008,1.019,'kgray')
                    if j<5:c.B(x,-3.511+1.154*j,.014,1.112,.122,.889,'arailglass')
            c.B(10.357,1.661,1.953,.059,1.025,.06,'kbeech')
            for j in range(3):c.B(9.387+.947*j,1.667,.05,.038,0,1.027,'kgray')
            c.B(10.347,1.667,1.774,.017,.089,.925,'arailglass')
        c.finish()
    c=local(106,'楼梯（推绘）')
    c.B(11.353,-3.392,3.864,1.41,STEP/2-.143,.143,'kedge')
    c.B(11.419,-2.341,3.951,8.315,STEP+3.965,.216,'kplaster')
    for k in range(2):
        x=10.382+1.832*k
        z0=STEP*k*.5
        for j in range(14):
            y=1.673-(j+.5)*.312
            z=z0+STEP*(j+1)/28
            if k:y=-2.695+(j+.5)*.312
            c.B(x,y,1.823,.315,z-.281,.281,'ktrim')
            c.B(x,y,1.829,.317,z-.028,.029,'kbeech2')
            for d in [-1,1]:
                if j%3==0:c.C(x+.856*d,y,.018,z,1.019,'kgray',8)
        sy=1.673 if not k else -2.695;dy=-2.695 if not k else 1.673
        for d in [-.862,.862]:
            c.R((x+d,sy,z0+1.083),(x+d,dy,z0+1.083+STEP/2),.032,'kbeech1')
            for h in [.294,.509,.73]:
                c.R((x+d,sy,z0+h),(x+d,dy,z0+h+STEP/2),.009,'kgray')
    c.light(11.27,-2.19,8.211,189,3.108,3.32)
    c.finish()
class Classrooms:
    def __init__(self):
        self.a=a=frame()
        self.cut=a.r(3.817,0,19.437,15.696)
        self.sky=Polygon()
        self.zone=self.cut.buffer(.19,quad_segs=1)
        assert REG[SITE]['g'].simplify(.42).contains(self.cut)
    def skip(self,p,q):
        return self.zone.covers(Point(*lerp(p,q,.5)))
    def build(self):
        # Keep the exterior, galleries and roof in the A object. Restore the
        # unknown upper portion as a solid. The modelled floors occupy a cut.
        b=mesh('顶部界面','AN1 AN2 AN3')
        b.solid(self.cut,BASE+2*STEP-.142,9.102,'kplaster','kedge')
        b.save()
        for n in (106,216):
            partitions(n);dais(n);ceiling(n);populate(n)
        landing()
def views(cam):
    a=frame()
    for i,title,n,eye,at,mm in [
        (360,'安楼 A216 · 阶梯教室',216,(4.153,6.397,1.693),(-1.091,-1.174,1.461),22.666),
        (361,'安楼 A216 · 双屏讲台',216,(1.62,-2.339,1.846),(.19,7.565,1.76),33.8),
        (362,'安楼 A216 · 蓝橙座椅',216,(4.78,3.775,1.434),(.636,.735,.862),36.8),
        (363,'安楼 A106 · 智慧教室',106,(-4.964,-4.278,1.614),(.262,6.32,1.39),25.37),
        (364,'安楼 A106 · 投影与时钟',106,(-.55,1.345,1.37),(.174,7.242,1.713),29.7),
        (365,'安楼 A106 · 讲台细部',106,(1.58,4.162,1.077),(.748,5.763,.691),31.73),
        (366,'安楼 · 教室外廊推绘',216,(8.137,4.583,1.574),(5.11,5.153,1.47),21.85)
    ]:
        def loc(p):
            return a(p[0],p[1],H(n)+p[2])
        ob=cam(str(i)+' '+title,loc(eye),loc(at),0,mm)
        if ob:ob.data.clip_start=.026


def chair(c,kind,hi):
    if kind=='red':
        col,edge,ring='kred','kwine','kwine'
    elif kind=='blue':
        col,edge,ring='kbluehi','kdenim','kblueline'
    elif kind=='amber':
        col,edge,ring='kpeachhi','kohre','kpeachline'
    else:
        col,edge,ring='kseatgray','kfoot','kgray'
    fixed=kind in ('blue','amber')
    if not hi:
        c.B(0,.002,.456,.441,.419,.034,col)
        c.B(0,-.204,.447,.05,.443,.42,col)
        for k in [-1,1]:
            c.B(k*.215,0,.043,.084,.026,.41,'kedge')
            c.B(k*.215,-.182,.043,.065,.405,.257,'kporcelain')
        if fixed:c.B(0,.356,.595,.324,.722,.027,'kdesk')
        return
    # Continuous bent laminate back with a curved crown and underside.
    path=([(.222,.401),(.204,.426),(.172,.442),(.117,.437),(.043,.428),(-.031,.417),(-.106,.421),
        (-.161,.446),(-.186,.49),(-.181,.542),(-.159,.599),(-.155,.639),(-.175,.696),(-.211,.755),
        (-.239,.81),(-.251,.853),(-.248,.868)]if not fixed else
        [(.222,.412),(.197,.439),(.162,.447),(.021,.444),(-.099,.442),(-.154,.461),(-.175,.511),
         (-.174,.596),(-.18,.693),(-.199,.781),(-.218,.859),(-.219,.889)])
    def pt(k,t,lower):
        y,z=path[k]
        f=max(0,(z-.436)*2.16)
        dep=abs(t)**2
        x=t*(.227-.018*f-(.029*dep if k==len(path)-1 else .008*dep if k==0 else 0.))
        return x,y+dep*.046*f-(.023 if fixed else .011)*lower*min(1,f*3),z+.014*dep*(1-f)-dep*.024*max(0,f-.65)*3-(.019 if fixed else .011)*max(0,1-4*f)*lower
    for k in range(len(path)-1):
        for i in range(8):
            u=i*.25-1;v=u+.25
            for s in (0,1):
                p=[pt(k,u,s),pt(k+1,u,s),pt(k+1,v,s),pt(k,v,s)]
                c.face(p[::-1]if s else p,col if not s else ring,True)
            if not k or k==len(path)-2:
                z=0 if not k else k+1
                c.face([pt(z,u,0),pt(z,v,0),pt(z,v,1),pt(z,u,1)],edge)
        for t in [-1,1]:
            c.face([pt(k,t,0),pt(k,t,1),pt(k+1,t,1),pt(k+1,t,0)],edge,True)
    if fixed:
        # Upholstery divisions on the coloured rear shell.
        for k in [7,8,9,10]:
            for i in range(6):
                u=i*.302-.906;v=u+.302
                c.R(pt(k,u,1),pt(k,v,1),.0019,edge,5)
                c.R(pt(k,u,0),pt(k,v,0),.00142,ring,5)
        for t in [-.88,-.44,0,.44,.88]:
            for k in [7,8,9]:
                c.R(pt(k,t,1),pt(k+1,t,1),.0017,edge,5)
                c.R(pt(k,t,0),pt(k+1,t,0),.00146,ring,5)
    c.R((-.214,-.051,.382),(.214,-.051,.382),.013,'kgray')
    c.R((-.214,.139,.386),(.214,.139,.386),.013,'kgray')
    for s in (-1,1):
        if not fixed:
            for d in [-1,1]:
                c.R((s*.209,d*.206,.019),(s*.184,d*.15,.395),.012,'kgray')
                c.C(s*.209,d*.206,.014,.004,.028,'kfoot',8)
            c.R((s*.184,-.163,.395),(s*.184,.157,.395),.014,'kgray')
        else:
            c.B(s*.23,-.023,.052,.353,.008,.028,'kgray')
            c.B(s*.23,-.073,.043,.103,.033,.562,'kedge')
            c.B(s*.23,-.099,.044,.125,.325,.117,'kporcelain')
            c.R((s*.23,-.093,.398),(s*.23,.089,.608),.026,'kporcelain')
            c.rosette(s*.23,-.042,.061,.316,.596,.034,'kporcelain',.023,2)
            c.R((s*.241,-.084,.4),(s*.26,-.084,.4),.019,'kgray')
            for j in [-.171,.119]:c.C(s*.23,j,.009,.035,.005,'kdark',7)
    if fixed:
        c.rosette(0,.387,.596,.31,.722,.028,'kdesk',.023,3)
        c.B(0,.535,.579,.015,.607,.119,'kpage')
        for x in [-.218,.218]:
            c.R((x,.391,.038),(x,.391,.718),.016,'kedge')
            c.R((x,.247,.704),(x,.525,.704),.014,'kedge')
            c.C(x,.391,.027,.004,.035,'kgray',8)
            c.R((x,.39,.505),(x,.509,.637),.009,'kedge',7)
        for k in range(5):c.R((-.211,.31+k*.039,.574),(.211,.31+k*.039,.574),.004,'kgray',5)

def populate(n):
    c=local(n,'阶梯与连排桌' if n==216 else '组合桌')
    groups=collections.defaultdict(list)
    rng=random.Random(23215)
    def item(x,y,z,kind,t=0):
        groups[kind].append((c.point(x,y,z),c.a.t+t,(1.,1.,1.)))
    if n==216:
        for j in range(10):
            y=3.357-.968*j;rise=.102*j
            if j:
                d=.968 if j<9 else 2.85
                c.B(0,y+(.453-d/2),11.41,d,0,rise,'kspeck')
                for x in [-4.98,-1.638,1.638,4.98]:
                    c.B(x,y+.433,.776,.029,rise,.004,'kconcrete')
                    c.B(x,y+.453,.776,.008,rise-.037,.032,'kedge')
            for k in [-1,0,1]:
                x0=k*3.274
                for i in range(4):
                    item(x0+(i-1.5)*.607,y,rise,'amber' if (j<2 or j<4 and k==-1) else 'blue')
                if j>0:
                    for x in [-.946,.946]:c.C(x0+x,y+.4,.013,rise,.016,'kfoot',8)
        # The elevated last tread runs into the levelled rear aisle.
        c.B(0,-7.161,11.41,.021,.918,.002,'kedge')
    else:
        for j in range(7):
            y=3.451-j*1.369
            for k in [-1,0,1]:
                x=k*3.338
                a=c.at(x,y)
                a.rosette(0,0,2.343,.55,.722,.036,'kdesk',.025)
                a.B(0,-.01,2.242,.132,.65,.072,'kedge')
                for sx in [-1.051,1.051]:
                    for sy in [-.197,.197]:
                        a.C(sx,sy,.024,.009,.707,'kporcelain',10)
                        a.C(sx,sy,.026,.004,.03,'kgray',10)
                for i in [-1,0,1]:
                    item(x+.785*i+rng.uniform(-.047,.047),y-.547+rng.uniform(-.06,.033),0,'red' if (k+j)%4!=2 else 'gray',rng.uniform(-.13,.131))
    item(-.583,6.007,.0,'red',-2.079)
    for kind,pts in groups.items():
        caption=dict(blue='湖蓝',amber='橘黄',red='朱红',gray='云灰')[kind]
        def asset(hi):
            b=mesh('安楼座椅 · '+caption+('近景'if hi else '远景'),'AN2 AN3')
            chair(Local(b,Axis((0.,0.))),kind,hi)
            return b.save((0.,0.,0.),True)
        cloud(f'A · {n} 座椅 · {caption}',GROUP,pts,asset(False),asset(True),'安楼座椅')
    c.finish()

def ceiling(n):
    c=local(n,'照明、吊顶与投影机')
    z=3.966
    if n==216:
        c.B(0,0,11.49,15.514,z,.172,'kplaster')
        for x in (-5.28,5.28):
            c.B(x,0,.78,15.49,z-.077,.079,'kchalk')
    else:
        c.B(0,0,11.49,15.514,4.337,.147,'kvent')
        for k in [-6.61,-3.61,-.61,2.39,5.39]:
            c.B(.174,k,11.129,.375,z,.38,'kpaint')
        for x in [-4.315,-3.88,4.18]:
            c.B(x,0,.071,15.33,4.09,.249,'kgray')
        for j in range(9):c.R((-5.637,j*1.638-6.51,4.214),(5.63,j*1.638-6.51,4.214),.019,'kdark')
        c.B(0,7.372,11.3,.529,3.571,.489,'ktrim')
    for y in [-6.238,-4.269,-2.30,-.331,1.638,3.607,5.576]:
        for x in [-3.277,0,3.277]:
            if x==0 and 1.625<y<1.67:continue
            d=z-(.356 if n==106 else .098)
            c.B(x,y,2.54,.192,d,.086,'ktrim')
            c.B(x,y,2.493,.136,d-.014,.015,'kstriplight')
            if n==106:
                for dx in [-.872,.872]:
                    c.C(x+dx,y,.006,d+.071,4.336-d-.071,'kgray',6)
    for x in [-3.44,3.44]:
        for y in [-5.231,-1.313,2.716,6.557]:
            zz=z-(.081 if n==216 else -.082)
            c.B(x,y,.864,.836,zz,.104,'kedge')
            c.B(x,y,.614,.615,zz-.019,.02,'kplaster')
            for side in [-1,1]:
                for k in range(4):
                    v=side*(.317+k*.021)
                    c.B(x+v,y,.012,.623,zz-.006,.015,'kfoot')
                    c.B(x,y+v,.612,.011,zz-.006,.015,'kfoot')
            c.B(x,y-.221,.232,.04,zz-.022,.004,'kpage')
        for y in [-4.472,.577,5.187]:
            c.light(x,y,3.486 if n==106 else 3.788,148 if n==106 else 159,3.68,3.02,(.96,.982,1.))
    for y in [-4.472,.577,5.187]:
        c.light(0,y,3.485 if n==106 else 3.766,133 if n==106 else 154,3.49,3.4,(.965,.977,1.))
    c.light(0.,6.716,3.494,41 if n==216 else 56,5.257,.601)
    # Suspended projector with casing seams, grilles and lens.
    p=c.at(-1.12,1.74)
    p.B(0,0,.279,.24,z-.04,.068,'kporcelain')
    p.C(0,0,.033,3.431,.537,'kgray',10)
    p.rosette(0,0,.491,.388,3.292,.134,'kporcelain',.034)
    p.rosette(0,0,.487,.385,3.274,.02,'kedge',.027)
    p.R((-.129,.154,3.35),(-.129,.205,3.35),.046,'kdark',20)
    p.R((-.129,.194,3.35),(-.129,.217,3.35),.034,'kmarine',20)
    for j in range(16):
        p.B(.243,j*.014-.098,.006,.007,3.314,.079,'kvent')
        p.B(-.243,j*.014-.098,.006,.007,3.314,.079,'kvent')
    pts=[(.096,-.186,3.35),(.117,-.225,3.371),(.142,-.165,3.478),(.139,-.018,3.594),(.067,0,3.961)]
    for v,w in zip(pts,pts[1:]):p.R(v,w,.0053,'kdark',6)
    for x,y in [(0,-4.94),(0,.74),(4.538,2.648),(-2.634,-2.74)]:
        c.C(x,y,.132,z-.06,.066,'kchalk',22)
        c.C(x,y,.107,z-.069,.01,'ktrim',22)
    c.finish()

def partitions(n):
    c=local(n,'门窗和墙身')
    c.B(0,0,11.459,15.514,-.108,.108,'kspeck'if n==216 else 'kfloor')
    c.B(0,-7.748,11.486,.103,0,4.38,'kplaster')
    c.B(0,-7.68,11.47,.056,.918 if n==216 else .0,.088,'kgray')
    c.B(-5.751,0,.093,15.42,0,4.39,'kplaster')
    c.B(-5.687,.646,.058,13.892,0,.089,'kgray')
    for k in range(5):
        c.B(-5.701,0,.003,15.33,.75+.676*k,.004,'ktrim')
        c.B(0,-7.693,11.308,.003,.75+.676*k,.004,'ktrim')
    for y in [-6.28,-2.43,1.42,5.27]:
        # Narrow windows with the pale, drawn blinds visible in AN3.
        a=c.at(-5.662,y,0,pi/2)
        sill=1.057 if n==216 else .781
        a.B(0,-.022,1.55,.068,sill,3.721-sill,'ktrim')
        a.B(0,-.064,1.495,.032,sill+.028,3.65-sill,'klight')
        a.B(0,-.112,1.267,.021,sill+.088,3.577-sill,'kblind')
        a.B(0,-.12,1.308,.045,sill+.081,.027,'kblindedge')
        a.B(0,-.115,1.478,.165,sill-.018,.033,'kchalk')
        a.B(0,-.116,1.47,.123,3.622,.131,'kchalk')
        for k in [-.73,.73]:a.B(k,-.141,.091,.197,sill,3.664-sill,'kplaster')
        for k in [-.636,-.65]:a.C(k,-.116,.002,1.488,2.12,'kedge',5)
        a.light(0,-.25,2.706,35,.997,1.81,(.821,.928,1.),-pi/2)
    for side in [-1.,1.]:
        y=side*3.881
        c.B(-5.559,y,.309,.531,0,4.15,'kchalk')
        c.B(-5.493,y,.211,.537,.394 if y<0 and n==216 else 0,.106,'kpage')
        c.B(4.468*side,-7.591,.378,.238,2.812,.479,'kchalk')
        for j in range(9):c.B(4.468*side,-7.459,.274,.036,2.901+.034*j,.011,'kedge')
    # A framed open door lets the visitor step into the landing.
    c.B(5.756,-1.631,.159,12.242,0,4.423,'kplaster')
    c.B(5.756,6.864,.159,1.765,0,4.423,'kplaster')
    c.B(5.756,5.234,.159,1.531,2.41,1.979,'kplaster')
    for y in (4.487,5.983):
        c.B(5.759,y,.228,.071,0,2.42,'kedge')
        c.B(5.751,y,.192,.017,2.42,.511,'kfoot')
    c.B(5.76,5.232,.234,1.556,2.38,.071,'kedge')
    c.B(5.669,5.232,.028,1.534,2.455,.452,'kboard')
    c.B(5.842,5.232,.028,1.534,2.455,.452,'kboard')
    c.B(5.865,5.232,.024,1.489,2.479,.401,'arailglass')
    c.B(5.756,5.232,.22,1.57,2.884,.041,'kedge')
    c.B(5.646,5.232,.044,1.437,2.487,.387,'arailglass')
    for y in [4.128,6.382]:
        c.B(5.648,y,.07,.107,1.243,.112,'kchalk')
        c.B(5.627,y,.044,.072,1.253,.084,'kedge')
    for side in (-1,1):
        a=c.at(5.769,5.235+.72*side,0,(-.113 if side==1 else .113))
        a.B(.347,0,.711,.061,.025,2.329,'kbeech1')
        a.B(.358,-.034,.27,.021,1.257,.816,'kfoot')
        a.B(.358,-.04,.227,.029,1.28,.771,'arailglass')
        for j in [-1,1]:
            a.B(.606,j*.059,.029,.033,.844,.324,'kgray')
            for zz in [.858,1.159]:a.B(.606,j*.031,.025,.049,zz,.025,'kgray')
    c.finish()
