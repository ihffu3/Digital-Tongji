"""嘉定同济体育中心 / 外壳、双池、看台和球类场地。
S2–S10、G1/47–48、L3、S1。屋面滑动行程、结构细部与训练空间分隔为拟合。
"""
from facade import *
from scatter import cloud,oval
from planted import gym_axis as A,pool_main,pool_warm
from atria import Room
from media_house import glazed,rail
from roofs import vent
from athletics import ZONE,chair
palette("""
aqblue=3a7893 aqsky=4388a0 aqmarine=246481 aqteal=42887e aqiron=606c70 aqdiving=16537a
aqjoist=4f777e aqglass=829caa aqpanel=b9bec3 aqgrey=879093 aqpanel2=aaaeb1 aqshadow=575f68
aqtile=8bc1d3 aqivory=dadbd6 aqslip=beb7a2 aqglaze=a2a592 aqfloor=9b998e aqled=fffbf0 aqwhite=dddfde
aquatic=55bad4 aqlane=185483 aqrope=2776a2 aqred=cf343a aqgold=e6b337 aqplug=223444 aqgreen=71a54c
aqmaple=c49660 aqmaple2=cda269 aqmaple3=cea26f aqmaple4=d2a779 aqcream=e6d7b5 aqoak=b28858 aqhoney=bd925f
aqboard=35383a aqsport=368f78 aqno=255187 aqnet=2e3836 aqnet2=ca342e aqfoliage=568878
aqmint=86bbae aqseat=9ac4c0 aqchair=6baba8 aqbase=454d4e aqstage=855139 aqgrip=855741 aqrock=b19f89
aqslab=c8bdb3 aqseam=a59573 aquv=244d63 aqblack=22272d aqturq=90b7be aqstair=628190
""")
WATER=ZONE+'/泳馆'
COURT=ZONE+'/球类馆'
ROOFNAME='泳馆 · 两组滑动屋盖'
SLIDING='夏季开顶'
def roof_state(value):
    ob=bpy.data.objects.get(ROOFNAME)
    if ob and ob.data.shape_keys:ob.data.shape_keys.key_blocks[SLIDING].value=float(value)
def box(b,x,y,l,w,z,h,m):b.block(A(x,y),l,w,z,h,m,A.t)
def circular(b,p,axis,r,d,m,n=12):
    a=(*p,);c=[]
    for i in range(n):
        x=cos(pi*2*i/n)*r;y=sin(pi*2*i/n)*r
        if axis==2:q=A(a[0]+x,a[1]+y,a[2])
        if axis==1:q=A(a[0]+x,a[1],a[2]+y)
        if axis==0:q=A(a[0],a[1]+x,a[2]+y)
        c.append(q)
    for p,q in zip(c,c[1:]+c[:1]):b.rod(p,q,d,m,6)
def label(txt,x,y,z,size,m,group,angle=0.,depth=.017):
    text3('体育中心 · '+txt,txt,A(x,y,z),A.t+angle,size,m,group,depth)
class Facility(Room):
    def __init__(self,name,group):
        self.tag=name;self.a=A;self.group=group
        self.t=A.t;self.b=Body(name,group)
    def tube(self,p,q,w,m='aqiron',r=8):
        self.b.rod(A(*p),A(*q),w,m,r)
    def finish(self):
        return self.b.save()
def lattice(b,xx,yy,zfn,col,n,side,thick=True,fill='libfacadeglass'):
    """Deep tapered jambs, varying aluminium infill and exposed glass area."""
    u,v=xx;w=(v-u)/n
    t=A.t;sy=side*1.
    depth=.793 if thick else .482
    def quad(l,r,z0,z1,col,off=.0):
        if r<=l or z1<=z0:return
        b.block(A((l+r)*.5,yy+sy*off),r-l,.074,z0,z1-z0,col,t)
    for j in range(n):
        x=u+j*w;x2=x+w
        z0,z1=zfn(x),zfn(x2)
        # Single glazing sheet, normal outward
        front=[A(x,yy,.177),A(x2,yy,.177),A(x2,yy,z1),A(x,yy,z0)]
        b.face(front if side<0 else front[::-1],fill)
        for k in range(2):
            left=x+w*k/2.
            b.block(A(left,yy),.068,.174,.159,zfn(left)-.156,'aqiron',t)
        if j==n-1:b.block(A(x2,yy),.079,.184,.161,z1-.143,'aqiron',t)
        h=z0-.223
        b.block(A(x,yy+sy*depth*.52),.227,depth,.12,h,'aqpanel2',t)
        b.block(A(x,yy+sy*(depth+.043)),.117,.081,.145,h,'aqwhite',t)
        h0=.191
        pitch=1.407 if n<=20 else 1.519
        for k in range(1,15):
            z=h0+pitch*k
            if z>min(z0,z1)-.275:break
            b.block(A(x+w/2,yy+sy*depth*.495),w+.067,depth+.174,z,.181,'aqpanel',t)
            b.block(A(x+w/2,yy+sy*(depth+.071)),w+.02,.094,z+.012,.145,'aqwhite',t)
            if not HI:continue
            fc=.5+.5*cos(pi*(j+.5)/n)
            if n<20:fc=1.-fc
            amount=max(.0,min(.964,fc*.94+.23*sin(j*.776+k*.265)))
            if k>=2:
                quad(x+.098,x2-.098,z-amount*.648,z+.012,col,.131)
            for m in [-1,1]:
                # folded triangular sunshades at each horizontal junction
                wing=.135+.597*amount
                for i in [0,1]:
                    a0=x if i==0 else x2;u0=1.-2*i
                    p=A(a0,yy+sy*(depth+.067),z+.077)
                    q=A(a0+wing*u0,yy+sy*(depth+.067),z+.077)
                    r=A(a0,yy+sy*(depth+.067),z+.077+m*.632*wing)
                    b.face([p,q,r],'aqwhite')
                    s=A(a0,yy+.139*sy,z+.077)
                    b.face([r,q,s],'aqpanel')
        b.rod(A(x,yy,z0),A(x2,yy,z1),.151,'aqiron',7)
def vault_path(moving):
    # A curved western return tangent to a slightly cambered roof.
    x=-55.847;z=5.621
    rx=7.144 if moving else 5.566
    rz=6.097 if moving else 4.819
    pts=[(x-rx,1.503),(x-rx,3.523)]
    for j in range(21):
        t=pi-.5*pi*j/20;pts.append((x+rx*cos(t),z+rz*sin(t)))
    for j in range(1,28):
        d=j/27
        pts.append((x+41.163*d,z+rz+4.479*d**.877))
    pts.extend([(-13.36 if moving else -14.43,15.711 if moving else 14.493),(-13.212 if moving else -14.318,12.496)])
    return pts
def roofstrip(b,pts,y0,y1,glass=False,trim=False):
    for i,((x,z),(xx,zz)) in enumerate(zip(pts,pts[1:])):
        t=atan2(zz-z,xx-x)
        p,q,r,s=A(x,y0,z),A(xx,y0,zz),A(xx,y1,zz),A(x,y1,z)
        b.face([p,q,r,s],'libfacadeglass' if glass else 'aqpanel')
        if glass:
            if i%2==1:b.rod(p,s,.063,'aqiron')
            if (i%4)==1:b.rod(p,s,.031,'aqwhite')
        else:
            b.rod(p,s,.031,'aqgrey',5)
            if trim:
                for k in [0,1]:b.rod([p,s][k],[q,r][k],.142,'aqwhite',6)
        if trim:
            u,v=.142*sin(t),-.142*cos(t)
            for y in [y0,y1]:
                b.face([A(x,y,z),A(x+u,y,z+v),A(xx+u,y,zz+v),A(xx,y,zz)],'aqgrey')
def archbeam(b,pts,y,moving):
    # Box-beam webs follow the vault. Closures are built from shared stations.
    base=[]
    for i,(x,z) in enumerate(pts):
        x0,z0=pts[max(0,i-1)];x1,z1=pts[min(i+1,len(pts)-1)];t=atan2(z1-z0,x1-x0)
        d=.596 if moving else .619
        base.append((x+sin(t)*d,z-cos(t)*d))
    for i,((x,z),(xx,zz)) in enumerate(zip(pts,pts[1:])):
        u,w=base[i];v,r=base[i+1]
        for sign in [-1.,1.]:
            q=y+.091*sign
            b.face([A(x,q,z),A(u,q,w),A(v,q,r),A(xx,q,zz)],'aqblue')
        b.face([A(u,y-.216,w),A(v,y-.216,r),A(v,y+.216,r),A(u,y+.216,w)],'aqmarine')
        b.rod(A(u,y,w),A(v,y,r),.059,'aqblue')
    if not moving:
        mid=-35.82;h=9.781
        for x,z in [(-53.498,9.754),(-17.377,13.565)]:
            b.rod(A(mid,y,h),A(x,y,z),.047,'aqmarine')
        for x,z in [(-40.571,11.519),(-31.033,12.483)]:
            b.rod(A(mid,y,h),A(x,y,z),.145,'aqblue')
def pool_envelope(base):
    m=Body(ROOFNAME,WATER,{'操作':'物体数据 → 形态键 → 夏季开顶。0 关闭，1 全开。','依据':'S1 S2 S3 S5 S7 S10','行程说明':'用公开照片估计开启行程。'})
    split=0
    for moving,panels,b in [(False,[(-41.463,-24.338),(9.904,27.029)],base),(True,[(-24.338,-7.217),(-7.217,9.904)],m)]:
        path=vault_path(moving)
        for j,(u,v) in enumerate(panels):
            if moving and j==1:split=len(m.v)
            if moving:
                for k in range(5):
                    y0=u+(v-u)*k/5;y1=u+(v-u)*(k+1)/5
                    roofstrip(b,path,y0,y1,k in [1,3],k in [0,4])
                    if HI and k in [1,3]:
                        for x in (y0+.881,y0+1.737,y0+2.594):
                            for i in range(len(path)-1):
                                p,q=path[i],path[i+1]
                                b.rod(A(p[0],x,p[1]),A(q[0],x,q[1]),.031,'aqiron',5)
                for k in range(6):archbeam(b,path,u+.148+(v-u-.296)*k/5,moving)
            else:
                roofstrip(b,path,u,v,False,True)
                for k in range(4):archbeam(b,path,u+.298+(v-u-.596)*k/3,moving)
                if HI:
                    for k in range(2,len(path)-2):
                        x,z=path[k];q=path[k+1];ang=atan2(q[1]-z,q[0]-x)
                        b.rod(A(x+sin(ang)*.167,u,z-cos(ang)*.167),A(x+sin(ang)*.167,v,z-cos(ang)*.167),.057,'aqpanel2',5)
            for k in (u,v):
                for i in range(len(path)-1):
                    a0,a1=path[i],path[i+1]
                    b.rod(A(a0[0],k,a0[1]),A(a1[0],k,a1[1]),.19,'aqgrey' if moving else 'aqwhite',7)
    ob=m.save()
    if ob:
        ob.shape_key_add(name='闭合')
        key=ob.shape_key_add(name=SLIDING)
        loc=np.empty(3*len(m.v),dtype=np.float32)
        key.data.foreach_get('co',loc);loc=loc.reshape((-1,3))
        delta=np.array([-sin(A.t),cos(A.t),0.])*8.437
        loc[:split]-=delta;loc[split:]+=delta
        key.data.foreach_set('co',loc.ravel())
    box(base,-62.087,-7.217,2.326,68.996,-.061,1.568,'aqpanel')
    box(base,-13.252,-7.217,2.358,68.858,.104,12.397,'aqpanel2')
    for x,z in [(-62.853,1.505),(-13.281,12.487)]:
        box(base,x,-7.217,.337,68.515,z,.069,'aqiron')
    for k,(y,side) in enumerate([(-41.443,-1),(27.013,1)]):
        def top(x):
            if x<=-55.847:return 5.621+4.819*sqrt(max(.002,1.-((x+55.847)/5.575)**2))
            return 10.44+4.476*((x+55.847)/41.163)**.877
        lattice(base,(-61.352,-15.056),y,top,'aqpanel',17,side)
        for x,d in [(-61.174,.494),(-14.805,1.52)]:box(base,x,y,d,.514,.048,top(x)-.073,'aqpanel')

        box(base,-61.163,y,.772,1.007,.064,6.021,'aqpanel')
        for u,v in zip(vault_path(False),vault_path(False)[1:]):
            a,c=u;r,d=v
            base.face([A(a,y,c),A(r,y,d),A(r,y+side*1.001,d),A(a,y+side*1.001,c)],'aqwhite')
            base.rod(A(a,y+side*1.001,c),A(r,y+side*1.001,d),.19,'aqpanel')


class Aquatic(Facility):
    def __init__(self):
        super().__init__('泳馆 · 泳池、分道器与跳台',WATER)
    def ladders(self,x,y,s,z=.506):
        for dy in [-.311,.311]:
            v=y+dy
            pts=[(x-s*.117,v,z-.872),(x-s*.117,v,z+.377)]
            for i in range(13):
                t=i*pi/12
                pts.append((x+s*(.239-.356*cos(t)),v,z+.437+.249*sin(t)))
            pts.append((x+s*.595,v,z))
            for p,q in zip(pts,pts[1:]):self.tube(p,q,.025,'aqiron')
        for k in range(3):self.block(x-s*.101,y,.154,.599,z-.236-.276*k,.031,'aqgrey')
    def blockstart(self,x,y,s,j):
        b=self.b
        self.block(x,y+s*.31,.713,.691,.508,.071,'aqpanel')
        t=Axis(A(x,y+s*.365),A.t+(pi if s<0 else 0))
        low=t.r(0,.0,.473,.423);high=t.r(0,-.021,.582,.49)
        a0=list(low.exterior.coords);a1=list(high.exterior.coords)
        for i in range(4):
            b.face([(*a0[i],.579),(*a0[i+1],.579),(*a1[i+1],1.079),(*a1[i],1.079)],'aqwhite')
        b.block(t(0,-.059),.616,.679,1.032,.093,'aqivory',t.t)
        b.block(t(0,-.059),.58,.634,1.125,.025,'aqdiving',t.t)
        for k in range(6):
            b.block(t(.0,.016+k*.023),.474,.037,1.136+k*.015,.033,'aqwhite',t.t)
        for p in [-1,1]:
            b.rod(t(p*.196,-.352,.762),t(p*.196,-.352,1.096),.019,'aqiron',9)
        b.rod(t(-.196,-.352,.762),t(.196,-.352,.762),.019,'aqiron',9)
        b.block(t(0,-.227),.229,.026,.752,.114,'aqno',t.t)
        if HI:
            for f in [-1.,1.]:
                label(str(j),x+f*.297,y+s*.363,.823,.272,'aqno',WATER,f*pi/2,.006)
    def basin(self,x,y,l,w,d,n,training=False):
        z=.496;level=.434;bot=level-d;b=self.b
        g=A.r(x,y,w,l);c=A(x,y)
        b.solid(g.buffer(.15,join_style=2)-g,bot-.043,z-bot+.069,'aqtile','aqivory')
        b.solid(g,bot-.196,.196,'aqtile','aqtile')
        b.plane(g,level,'aquatic')
        for p,q in edges(g):
            b.band(p,q,.047,z-.179,.07,'aqlane',0,-.012)
            b.band(p,q,.253,z+.014,.011,'aqwhite',.336,.293)
            if HI:
                t=angle(p,q);ln=dist(p,q)
                for j in range(round(ln/.102)):
                    d0=lerp(p,q,j*.102/ln)
                    b.block(shift(d0,.29,t-pi/2),.012,.211,z+.025,.007,'aqpanel2',t)
        gap=2.5;off=w*.5-(n*gap)/2
        for i in range(n):
            u=x+gap*((i+.5)-n*.5)
            self.block(u,y,.23,l-4.034,bot+.001,.012,'aqlane')
            for s in (-1.,1.):
                v=y+s*l*.5
                self.block(u,v-s*2.029,1.02,.219,bot+.001,.013,'aqlane')
                self.block(u,v-s*.013,.201,.021,bot,d-.268,'aqlane')
                self.block(u,v-s*.022,1.057,.013,level-.403,.197,'aqlane')
                if not training:self.blockstart(u,v,s,n-i if s<0 else i+1)
        # A flexible, jointed lane separator. Sleeves run along the core, in the lane colour sequence.
        for i in range(n+1):
            u=x+gap*(i-n*.5)
            self.tube((u,y-l*.5,.463),(u,y+l*.5,.463),.026,'aqwhite')
            if not HI:continue
            step=.216
            count=int(l/step)
            for j in range(count):
                v=y-(count-1)*step*.5+j*step
                z0=.452+.006*cos(v*5.641+i*4.251)
                m='aqred' if abs(v-y)>=l*.5-5 or j%115==0 else ('aqgreen' if i in (0,n) else 'aqgold' if i in (n//2-1,n//2,n//2+1) else 'aqrope')
                b.rod(A(u,v-.103,z0),A(u,v+.103,z0),.052,m,8)
                b.rod(A(u,v-.025,z0),A(u,v+.025,z0),.064,m,8)
        for s in (-1.,1.):
            u=x+s*w/2
            for j in (-1.,1.):self.ladders(u,y+j*(l*.5-2.755),s)
        if training:return
        for s in (-1.,1.):
            v=y+s*(l*.5-5.002);H=2.851
            for k in (-1.,1.):
                u=x+k*(w*.5+.837)
                b.cyl(A(u,v),.033,z,H-z,'aqiron')
                b.cyl(A(u,v),.104,z,.107,'aqgrey')
            n0=44
            def tip(u):return H-.183*(1.-((u-x)/(w*.5+.837))**2)
            for k in range(n0):
                u=x+(k-n0/2)*(w+1.674)/n0
                v0=u+(w+1.674)/n0
                self.tube((u,v,tip(u)),(v0,v,tip(v0)),.01,'aqiron',5)
                p,q=u+.074,v0-.074
                b.face([A(p,v,tip(p)),A(q,v,tip(q)),A((p+q)/2,v+.082*sin(k),tip(p)-.317)],'aqred' if k%2 else 'aqwhite')
    def highchair(self,x,y,s):
        b=self.b
        for u in [-1.,1.]:
            self.tube((x+u*.497,y-.419,.506),(x+u*.276,y-.219,2.661),.045,'aqwhite')
            self.tube((x+u*.497,y+.419,.506),(x+u*.276,y+.219,2.661),.045,'aqwhite')
        for j in range(6):self.block(x+s*(.469-.038*j),y,.153,.772-.049*j,.716+j*.267,.074,'aqwhite')
        self.block(x,y,.698,.606,2.192,.128,'aqwhite')
        self.block(x+s*.288,y,.086,.581,2.276,.461,'aqwhite')
        self.block(x,y,.54,.48,2.318,.054,'aqblue')
        for dy in (-1.,1.):self.block(x,y+dy*.309,.627,.066,2.605,.081,'aqwhite')
    def build(self):
        b=self.b
        main=A.r(-37.361,-7.217,49.446,68.493)
        deck=main-pool_main-pool_warm
        b.solid(deck,-.061,.573,'aqgrey','aqslip')
        if HI:
            for j in range(113):
                x=-61.48+j*.432
                for y,l in [(-37.456,7.688),(21.994,7.718)]:
                    self.block(x,y,.011,l,.512,.004,'aqfloor')
            for j in range(159):
                y=-41.114+j*.432
                for x,w in [(-57.776,8.365),(-28.299,7.065),(-13.881,1.153)]:
                    self.block(x,y,w,.012,.512,.004,'aqfloor')
                if not -33.421<y<18.526:self.block(-42.543,y,21.111,.012,.512,.004,'aqfloor')
        self.basin(-42.551,-7.218,50.,21.,2.021,8)
        self.basin(-19.519,-5.728,25.,10.,1.257,4,True)
        for y in (-28.,-6.,14.):self.highchair(-55.556,y,-1.)
        self.highchair(-29.901,3.63,1.)
        for y in (-20.226,-6.938,7.216):self.block(-59.996,y,1.44,9.92,.514,.498,'aqhoney')
        # Porcelain return, wood-panelled separation and acoustic wall over the short pool.
        self.block(-26.947,-7.217,.33,68.689,.462,12.684,'aqoak')
        for j in range(40):
            u=-40.931+j*1.717
            self.block(-27.125,u,.028,.016,.519,12.312,'aqgrip')
            self.block(-26.768,u,.032,.114,.514,11.621,'aqhoney')
        for j in range(7):
            self.block(-27.127,-7.216,.032,68.26,1.348+1.767*j,.013,'aqgrip')
        for j in range(10):
            y=-36.482+j*6.379
            self.block(-27.187,y,.168,.553,7.713,.881,'aqiron')
            for k in range(7):self.block(-27.276,y,.042,.534,7.792+k*.104,.021,'aqslip')
        for u in (-14.101,-26.531):
            self.block(u,-6.12,.681,66.39,10.661,.465,'aqpanel')
        self.block(-19.904,-7.207,13.544,68.445,10.884,.166,'aqpanel')
        for j in range(13):
            y=-38.483+5.168*j
            for x in (-23.,-16.43):self.block(x,y,.232,3.563,10.807,.078,'aqled')
        self.block(-26.781,-7.217,2.247,68.478,12.469,.747,'aqblue')
        self.block(-27.681,-7.217,.592,68.482,11.943,.684,'aqblue')
        for j in range(37):
            y=-40.111+1.814*j
            b.rod(A(-27.996,y,12.266),A(-28.057,y,12.266),.146,'aqshadow',9)
            circular(b,(-28.056,y,12.266),0,.166,.022,'aqivory')
        for j in range(6):
            x=-59.296+j*4.992
            self.block(x,26.493,.213,.821,.476,7.794+1.245*j,'aqpanel2')
        for v in (-35.981,20.594):
            for x in (-36.32,-46.46):
                self.lamp(x,v,10.113,8.769,6.897,1584,(.89,.953,1.))
        for y in [-17.391,3.416]:
            self.lamp(-41.179,y,10.168,20.791,11.365,2366,(.871,.917,1.))
            self.lamp(-19.641,y,10.221,8.151,13.693,1314,(.851,.959,1.))
        self.finish()

def gym_views(cam):
    cam('201 体育中心 · 夏季开顶',A(-125.262,51.371,43.529),A(-28.143,-8.926,5.871),0,32.515)
    cam('202 泳馆 · 标准池',A(-40.734,-36.493,2.192),A(-43.177,2.401,5.631),0,20.037)
    cam('203 泳馆 · 仰泳转身线',A(-39.924,15.653,1.005),A(-42.156,-5.756,3.751),0,20.925)
    cam('204 泳馆 · 起点',A(-29.37,-17.497,2.213),A(-41.502,-29.748,3.019),0,24.21)
    cam('205 泳馆 · 夏日天光',A(-56.193,-18.213,2.087),A(-41.921,1.631,5.428),0,20.326)
    cam('206 泳馆 · 训练池',A(-23.435,9.611,2.141),A(-19.444,-6.339,2.418),0,24.693)
    cam('207 泳馆 · 滑动屋面',A(-73.227,-42.131,57.83),A(-38.317,-7.262,4.819),0,28.827)


    cam('208 篮球馆 · 观众席',A(42.849,-21.126,2.),A(18.263,15.758,5.628),0,21.347)
    cam('209 篮球馆 · 光导管与张弦梁',A(5.323,33.561,6.365),A(32.65,6.781,8.63),0,20.189)
    cam('210 篮球馆 · 篮板',A(15.23,3.983,2.166),A(20.941,14.53,3.479),0,21.663)
    cam('211 球类馆 · 乒乓球',A(-9.235,4.064,2.134),A(-4.753,9.874,1.657),0,24.279)
    cam('212 球类馆 · 羽毛球',A(-10.191,4.555,7.956),A(-4.525,16.787,8.145),0,23.987)
    cam('213 北区田径场 · 看台',A(63.821,-24.717,4.728),A(53.806,2.234,5.631),0,24.783)
    cam('214 北区田径场 · 看台下的室内跑道',A(55.546,-44.861,1.832),A(53.774,-30.142,1.492),0,23.117)
    cam('215 体育中心 · 二层门厅',A(-6.684,-26.823,7.885),A(-5.296,-9.588,9.317),0,20.186)
    cam('216 体育中心 · 健身房',A(-.653,-26.149,2.017),A(-7.267,-19.513,1.611),0,22.114)
    cam('217 体育中心 · 形体训练',A(.055,-9.148,1.976),A(-6.416,-1.076,1.891),0,21.629)
def ht(x):
    return 15.918+3.782*(1.-((x-24.291)/28.137)**2)
def main_roof(b):
    # S1 light tubes, S2 45 m trusses, outer eaves and end baffles.
    yl=-28.74;yr=52.896
    for j in range(54):
        x=-3.988+j*1.047;xx=x+1.047;z=ht(x);zz=ht(xx)
        for m,h in [('aqpanel',0.),('aqpanel2',-.572)]:
            q=[A(x,yl-2.176,z+h),A(xx,yl-2.176,zz+h),A(xx,yr+1.93,zz+h),A(x,yr+1.93,z+h)]
            b.face(q if not h else q[::-1],m)
        b.rod(A(x,yl-2.176,z),A(x,yr+1.93,z),.046,'aqgrey',5)
        for y in [yl-2.176,yr+1.93]:
            b.face([A(x,y,z-.618),A(xx,y,zz-.618),A(xx,y,zz),A(x,y,z)],'aqpanel')
            b.rod(A(x,y,z-.568),A(xx,y,zz-.568),.1,'aqwhite')
    for x in [-3.988,52.55]:
        box(b,x,12.121,.196,85.738,ht(x)-.643,.678,'aqwhite')
    for y,s in [(yl,-1),(yr,1)]:
        lattice(b,(1.829,46.829),y,lambda x:ht(x)-.588,'aqpanel',19,s)
        for x in [-3.996,46.859]:
            w=5.861 if x<0 else 2.671
            for j in range(3):
                u=x+w*j/3;v=u+w/3
                b.face([A(u,y,.154),A(v,y,.154),A(v,y,ht(v)-.586),A(u,y,ht(u)-.586)],'aqpanel')
            box(b,x+w*.5,y,w,.663,.145,14.313,'aqpanel')
    # The forty-five metre clear span is between the two lines of concrete columns.
    for k in range(11):
        y=-25.353+7.456*k
        for end in (1.855,46.788):box(b,end,y,.714,1.046,.162,ht(end)-.993,'aqpanel')
        for j in range(25):
            x=1.859+j*1.798;xx=x+1.798
            z=ht(x)-.677;zz=ht(xx)-.677
            b.rod(A(x,y,z),A(xx,y,zz),.18,'aqteal',8)
            b.face([A(x,y,z),A(xx,y,zz),A(xx,y,zz-.539),A(x,y,z-.539)],'aqteal')
            b.rod(A(x,y,z-.48),A(xx,y,zz-.48),.14,'aqteal',6)
        # Catenary tie approximated between strut nodes.
        L=[]
        for j in range(9):
            x=1.858+5.612*j
            d=abs((j-4)/4)
            z=ht(x)-.652;lower=14.077+1.261*d**2
            L.append((x,lower))
            if j not in (0,8):
                b.cyl(A(x,y),.19,lower-.315,z-lower+.311,'aqteal',12)
                b.cyl(A(x,y),.245,lower-.33,.118,'aqteal',12)
                b.cyl(A(x,y),.188,lower-.35,.024,'aqled',14)
                b.cyl(A(x,y),.262,z+.604,.166,'aqwhite',12,.196)
                b.cyl(A(x,y),.195,z+.77,.076,'aqglass',12,.112)
                if HI:
                    b.rod(A(x-.242,y-.481,z-.153),A(x,y,z-1.023),.061,'aqteal',6)
                    b.rod(A(x+.242,y+.481,z-.153),A(x,y,z-1.023),.061,'aqteal',6)
        for (x,z),(xx,zz) in zip(L,L[1:]):
            for dy in [-.123,.123]:b.rod(A(x,y+dy,z),A(xx,y+dy,zz),.032,'aqgrey',6)
        if k<10:
            for j in range(28):
                x=2.411+j*1.587
                box(b,x,y+3.723,.128,7.519,ht(x)-.861,.275,'aqgrey')
            for x in [10.891,24.303,37.427]:
                b.cyl(A(x,y+3.724),.033,14.012,ht(x)-14.517,'aqiron',8)
                b.cyl(A(x,y+3.724),.189,13.903,.159,'aqgrey',10,.062)
                b.cyl(A(x,y+3.724),.142,13.881,.028,'aqled',12)
    box(b,1.432,12.109,.551,81.996,14.02,2.395,'aqpanel')
    box(b,47.198,12.109,.482,81.996,14.02,2.395,'aqpanel')
    for y in [-15.548,38.669]:
        for k in (-1.,1.):
            for s in (-1.,1.):
                x=24.273+11.232*k
                b.rod(A(x+s*.528,y,17.341),A(x+s*.193,y,13.433),.026,'aqiron')
            for j in range(4):box(b,x,y-.045*j,.733,.487,13.306-.274*j,.263,'aqblack')
def sporting_mould(m,hi):
    b=Body('体院座 · '+m+(' 细' if hi else ' 略'),COURT)
    b.block((0,0),.452,.462,.358,.057,m)
    b.block((-.188,0),.072,.436,.41,.267,m)
    if hi:
        oval(b,(.034,0,.411),(.216,.23,.032),m,10,5)
        oval(b,(-.226,0,.622),(.051,.232,.158),m,10,6)
        b.block((-.026,0),.139,.219,.01,.391,'aqbase')
        b.block((-.015,0),.311,.268,.004,.035,'aqbase')
        for s in (-1.,1.):
            b.rod((-.171,.213*s,.415),(-.231,.205*s,.648),.021,m)
            b.rod((-.171,.213*s,.415),(.188,.218*s,.421),.018,m)
    return b.save((0,0,0),True)
def bowl(b):
    # S4 units. Four banks on the lower movable structure and five on the fixed deck.
    sets={}
    for row in range(15):
        fixed=row>=4;ss=5 if fixed else 4;m='aqmint' if fixed else 'aqseat'
        x=13.983-row*.759;z=.463+row*.417
        pts=sets.setdefault(m,[])
        for j in range(ss):
            y=11.923+(j-(ss-1)*.5)*(11.012 if fixed else 14.188)
            n=([17,18,17,18,17] if fixed else [24,24,25,24])[j]
            if fixed:
                box(b,x,y,.779,9.98,z-.326,.337,'aqslab')
                box(b,x+.366,y,.085,9.99,z-.471,.449,'aqgrey')
            else:
                box(b,x,y,.78,12.867,z-.163,.179,'aqshadow')
                for u in (-5.977,-2.864,0,2.846,5.977):
                    box(b,x,y+u,.098,.124,.441,z-.441,'aqbase')
            for i in range(n):
                yt=y+(i-(n-1)/2)*(.531 if fixed else .502)
                pts.append((A(x-.067,yt,z+.012),A.t,(1.,1.,1.)))
            if j<ss-1:
                yh=y+(.5*11.012 if fixed else .5*14.188)
                box(b,x-.192,yh,.418,1.274,z-.181,.184,'aqgrey')
                box(b,x+.195,yh,.419,1.274,z-.376,.192,'aqslab')
                box(b,x+.379,yh,.041,1.24,z-.184,.019,'aqwhite')
            if fixed and row==4:
                box(b,x+.379,y,.136,10.419,z-.335,.797,'aqpanel')
        if row==14:
            box(b,x-1.191,11.925,1.874,55.664,z-.346,.379,'aqpanel2')
            rail(b,A(2.178,-16.275),A(2.178,39.783),z,.964,'aqteal',.233)
        if row>=4:
            for y in [-15.11,38.951]:
                box(b,x,y,.762,.214,.394,z-.331,'aqpanel')
                if row<14:b.rod(A(x,y,z+.917),A(x-.759,y,z+1.334),.037,'aqteal')
                b.cyl(A(x,y),.022,z,.932,'aqteal',7)
    # Backing follows the rake. Enclosed volume behind the seating is omitted.
    for y in [-14.21,-3.532,7.515,18.527,29.544,38.052]:
        b.rod(A(3.135,y,5.81),A(11.421,y,1.226),.231,'aqiron',6)
        box(b,5.491,y,.443,.399,.332,3.768,'aqbase')
    for m,pts in sets.items():
        assert len(pts)==(957 if m=='aqmint' else 388)
        cloud('室内固定席 · 957' if m=='aqmint' else '室内活动席 · 388',COURT,pts,sporting_mould(m,False),sporting_mould(m,True) if HI else None,'室内席位')

def markings(b,x,y,z,m,t=0.,w=.054):
    ax=Axis(A(x,y),A.t+t)
    b.plane(ax.r(0,0,28+w,15+w)-ax.r(0,0,28-w,15-w),z,m)
    b.block(ax(0,0),w,15.31,z,.002,m,ax.t)
    b.plane(ring(ax(0,0),1.825,w,60),z+.001,m)
    for s in (-1.,1.):
        b.line(ax.pts((s*13.982,-2.45),(s*8.201,-2.45),(s*8.201,2.45),(s*13.982,2.45)),w,z,.002,m,.03)
        b.plane(ring(ax(s*8.201,0),1.829,w,48),z+.0015,m)
        b.plane(ring(ax(s*12.425,0),6.773,w,96)&ax.r(0,0,22.317,15.),z+.001,m)
        b.plane(ring(ax(s*12.425,0),1.265,w,36)&ax.r(0,0,24.861,15.),z+.001,m)
        for q in (-1.,1.):
            b.block(ax(s*12.555,q*6.631),2.884,w,z,.002,m,ax.t)
            for v in (8.601,9.503,10.39,11.183,12.161):b.block(ax(s*v,q*2.552),w,.174,z,.002,m,ax.t)
def hoop(b,x,y,t,z,active=True):
    # Positive local x points outwards, towards each baseline.
    ax=Axis(A(x,y),t+A.t)
    b.block(ax(2.398,0),1.927,1.083,z,.369,'aqno',ax.t)
    for s in (-1.,1.):
        b.rod(ax(1.536,s*.405,z+.293),ax(1.734,s*.205,z+2.328),.091,'aqiron')
        b.rod(ax(3.029,s*.409,z+.31),ax(2.333,s*.178,z+2.27),.061,'aqiron')
        b.rod(ax(1.8,s*.146,z+2.371),ax(.484,s*.612,z+3.393),.046,'aqgrey')
    b.block(ax(1.74,0),.49,.793,z+.247,2.104,'aqno',ax.t)
    b.rod(ax(1.764,0,z+2.269),ax(1.751,0,z+3.226),.151,'aqpanel')
    b.block(ax(1.842,0),2.823,.249,z+3.092,.188,'aqwhite',ax.t)
    for s in (-1.,1.):
        b.rod(ax(.447,.724*s,z+3.817),ax(2.239,.097*s,z+3.262),.036,'aqwhite')
    b.block(ax(.385,0),.042,1.807,z+2.903,1.052,'libinnerglass',ax.t)
    for dy in (-.905,.905):b.block(ax(.384,dy),.069,.046,z+2.882,1.098,'aqwhite',ax.t)
    for v in (2.902,3.953):b.block(ax(.38,0),.068,1.835,z+v,.054,'aqwhite',ax.t)
    b.block(ax(.389,0),.13,1.877,z+2.855,.109,'aqno',ax.t)
    for dy in (-.297,.297):b.block(ax(.349,dy),.033,.046,z+3.007,.459,'aqwhite',ax.t)
    for v in (3.014,3.458):b.block(ax(.349,0),.033,.64,z+v,.04,'aqwhite',ax.t)
    b.block(ax(.297,0),.17,.154,z+2.984,.084,'aqnet2',ax.t)
    def pt(k,j):
        ang=2*pi*(k+.5*j)/14
        r=[.225,.211,.186,.163,.14,.138][j]
        return ax(r*cos(ang),r*sin(ang),z+3.042-j*.089)
    for j in range(14):
        b.rod(pt(j,0),pt(j+1,0),.017,'aqnet2',8)
        for k in range(5):
            for n in (-1,0):b.rod(pt(j,k),pt(j+n,k+1),.0047,'aqwhite',4)
    if active:
        b.block(ax(.542,0),.111,.826,z+4.0,.55,'aqblack',ax.t)
        b.block(ax(.475,0),.027,.761,z+4.031,.478,'aqboard',ax.t)
        text3('篮架 · 计时', '24',ax(.449,0,z+4.295),ax.t-pi/2,.436,'aqred',COURT,.007)
class Ballhall(Facility):
    def __init__(self):
        super().__init__('球类馆 · 枫木地板、记分屏与分层看台',COURT)
    def east(self):
        b=self.b
        # Lower wall and acoustic wall separated by the long transom.
        self.block(46.947,12.088,.313,81.67,.212,10.204,'aqoak')
        self.block(46.951,12.088,.312,81.67,12.957,3.808,'aqoak')
        self.block(46.756,12.088,.412,81.676,4.35,.102,'aqrock')
        self.block(46.748,12.088,.289,81.676,13.009,.195,'aqwhite')
        for j in range(13):
            z=.624+1.256*j
            if 10.22<z<13.:continue
            self.block(46.772,12.103,.046,81.66,z,.014,'aqgrip')
        for j in range(11):
            y=-25.353+7.456*j
            self.block(46.679,y,.823,.907,4.557,11.892,'aqhoney')
            self.block(46.674,y,.841,1.028,10.023,.117,'aqhoney')
            self.block(46.927,y,.216,.948,10.131,2.993,'aqrock')
            if j<10:
                for k in range(4):
                    v=y+.973+k*1.828
                    b.rod(A(46.746,v,3.524),A(46.562,v,3.524),.157,'aqwhite',14)
                    b.rod(A(46.565,v,3.524),A(46.55,v,3.524),.116,'aqshadow',13)
                    circular(b,(46.558,v,3.524),0,.147,.019,'aqivory')
                self.block(46.71,y+3.728,.166,5.257,.746,.606,'aqhoney')
                if HI:
                    for k in range(6):self.block(46.601,y+3.728,.063,5.11,.713+k*.108,.016,'aqgrip')
        for z in [10.282,11.232,12.109,12.969]:self.block(46.879,12.093,.213,81.66,z,.089,'aqgrey')
        for j in range(69):
            y=-28.503+j*1.187
            self.block(46.872,y,.239,.097,10.241,2.785,'aqgrey')
        for s in (-1.,1.):
            y=51.635 if s>0 else -27.071
            self.block(46.89,y,.32,3.268,10.206,2.934,'aqoak')
        b.face([A(46.996,-28.711,10.252),A(46.996,52.914,10.252),A(46.996,52.914,13.037),A(46.996,-28.711,13.037)],'libfacadeglass')
        for j in (1,8):
            y=-21.625+7.456*j
            self.block(46.591,y,.336,7.147,6.413,3.736,'aqblack')
            self.block(46.403,y,.048,6.892,6.577,3.417,'aqboard')
        for y in [-24.392,48.43]:
            self.block(46.633,y,.283,3.027,.36,2.608,'aqrock')
            self.block(46.47,y,.131,2.875,.458,2.451,'aqbase')
            for k in (-1.,1.):
                self.block(46.382,y+k*.679,.047,1.314,.477,2.316,'aqgrey')
                self.block(46.331,y+k*.679,.051,1.066,1.643,.783,'aqglass')
                self.block(46.318,y+k*.182,.086,.057,1.272,.643,'aqiron')
        self.block(1.807,12.109,.406,81.674,.021,16.059,'aqpanel')
        for j in range(9):
            self.block(2.015,12.109,.054,81.585,6.179+j*1.194,.016,'aqgrey')
        for j in range(35):
            y=-27.319+j*2.272
            self.block(2.048,y,.223,1.509,12.456,.923,'aqglass')
            for k in range(3):self.block(2.212,y,.054,1.511,12.635+k*.287,.037,'aqpanel')
        for y in [-17.214,-4.596,15.82,38.68]:
            self.block(2.062,y,.228,2.458,6.214,2.378,'aqgrey')
            self.block(2.178,y,.134,2.273,6.258,2.217,'aqteal')
            self.block(2.25,y,.033,1.326,7.458,.618,'aqglass')
    def build(self):
        b=self.b;rng=random.Random(370)
        self.block(24.387,12.053,45.31,81.627,.126,.283,'aqseam')
        # Maple floor. Stagger long planks to keep the material scale at court level.
        lo=-28.65
        for i in range(260):
            x=1.965+i*.173
            v=lo
            while v<52.778:
                end=min(v+rng.uniform(2.18,5.629),52.791)
                if end-v>.007:
                    self.block(x,(v+end)/2,.1723,end-v-.003,.408,.017,rng.choice(['aqmaple','aqmaple2','aqmaple3','aqmaple4']))
                v=end
        self.east()
        bowl(b)
        z=.427
        markings(b,30.334,12.073,z+.006,'aqred',pi/2,.058)
        for j in range(3):
            y=-8.476+20.547*j
            markings(b,30.334,y,z,'aqno',0.,.05)
            # Competition layout is oriented lengthwise; normal daily use has six mobile baskets.
            for sign in (-1.,1.):
                hoop(b,30.334+12.43*sign,y,pi if sign<0 else 0.,z,False)
        for y in [-16.,10.715,35.366]:
            self.lamp(26.428,y,13.246,25.158,18.298,4181,(1.,.966,.874))
        self.finish()

def badminton(b,x,y,z):
    a=Axis(A(x,y),A.t);l=13.4;w=6.1
    b.block(a(),l+.46,w+.45,z-.011,.015,'aqsport',a.t)
    b.plane(a.r(0,0,l,w)-a.r(0,0,l-.08,w-.08),z+.007,'aqwhite')
    for s in (-1.,1.):
        b.block(a(0,s*2.591),13.4,.039,z+.007,.004,'aqwhite',a.t)
        b.block(a(s*1.975,0),.041,6.1,z+.007,.004,'aqwhite',a.t)
        b.block(a(s*5.939,0),.042,6.1,z+.007,.004,'aqwhite',a.t)
        b.block(a(s*4.339,0),4.72,.042,z+.007,.004,'aqwhite',a.t)
        b.block(a(.131,s*3.221),.457,.232,z+.017,.186,'aqno',a.t)
        b.cyl(a(.0,s*3.084),.024,z+.055,1.542,'aqno')
        b.rod(a(.125,.0,z+1.526),a(0,s*3.083,z+1.55),.018,'aqwhite',5)
    for i in range(81):
        v=(i-40)*.077
        h=z+1.521+.029*(abs(v)/3.081)**2
        b.rod(a(.125-.125*abs(v)/3.081,v,h),a(.017,v,h-.766),.0031,'aqnet',3)
    for j in range(11):
        u=.125*(1-j/10)+.017*j/10
        for s in (-1.,1.):
            b.rod(a(u,0,z+1.522-.076*j),a(.016*j/10,3.083*s,z+1.547-.076*j),.0031 if j!=10 else .009,'aqnet',4)
def pingpong(b,x,y,z):
    a=Axis(A(x,y),A.t)
    b.block(a(),2.742,1.525,z+.716,.044,'aqno',a.t)
    b.plane(a.r(0,0,2.74,1.525)-a.r(0,0,2.7,1.485),z+.761,'aqwhite')
    b.block(a(),2.735,.006,z+.761,.004,'aqwhite',a.t)
    for s in [-1.,1.]:
        for k in [-1,1]:
            b.block(a(.954*s,.534*k),.064,.076,z+.062,.66,'aqbase',a.t)
            b.rod(a(.911*s,.523*k,z+.215),a(.419*s,.526*k,z+.711),.022,'aqiron',6)
            b.rod(a(.953*s,.512*k,z+.055),a(.953*s,.576*k,z+.055),.058,'aqblack',9)
        b.block(a(.955*s,0),.077,1.219,z+.518,.089,'aqiron',a.t)
        b.block(a(.0,.906*s),.072,.056,z+.677,.241,'aqshadow',a.t)
        b.block(a(.0,.836*s),.081,.207,z+.699,.051,'aqiron',a.t)
    b.block(a(),.012,1.821,z+.761,.151,'aqbase',a.t)
    b.block(a(),.014,1.821,z+.906,.014,'aqwhite',a.t)
    oval(b,a(1.121,.421,z+.784),.021,'aqwhite',8,5)
    oval(b,a(1.053,-.391,z+.777),(.097,.079,.016),'aqred',10,6,a.t)
    b.rod(a(1.096,-.394,z+.777),a(1.224,-.418,z+.777),.017,'aqrock')
class Training(Facility):
    def __init__(self):
        super().__init__('球类馆 · 羽毛球与乒乓球',COURT)
    def build(self):
        b=self.b
        self.block(-5.74,27.756,15.019,49.126,.139,.296,'aqred')
        self.block(-5.617,27.788,15.194,49.241,5.521,.469,'aqslab')
        self.block(-5.618,27.772,15.214,49.223,5.992,.103,'aqsport')
        self.block(-13.116,27.722,.331,49.34,.096,14.327,'aqwhite')
        self.block(1.516,27.722,.253,49.337,.096,14.339,'aqpanel')
        self.block(-5.61,3.512,15.064,.446,.093,14.227,'aqpanel')
        self.block(-5.61,52.474,15.064,.276,.094,14.207,'aqpanel')
        self.block(-5.646,28.226,15.516,50.051,14.289,.428,'aqpanel2')
        for j in range(5):
            y=9.667+j*8.72
            badminton(b,-5.737,y,6.102)
            for k in (-1.,1.):
                x=-5.738+6.98*k
                self.block(x,y,.278,8.423,6.127,2.552,'aqfoliage')
                self.block(x,y,.378,8.627,12.081,1.583,'aqiron')
                self.block(x,y,.689,8.623,13.393,.479,'aqpanel2')
                for i in range(8):self.block(x,y,.49,8.417,12.157+i*.163,.047,'aqgrey')
            for x in (-11.717,-6.261,-.472):
                self.block(x,y,.165,4.271,13.344,.162,'aqled')
            self.block(-5.786,y-4.187,14.602,.155,13.955,.257,'aqgrey')
            if HI:
                for k in range(13):
                    x=-12.28+1.077*k
                    self.tube((x,y-4.221,13.904),(x+.531,y-4.221,13.284),.034,'aqiron')
                    self.tube((x+1.077,y-4.221,13.904),(x+.531,y-4.221,13.284),.034,'aqiron')
                self.block(-5.786,y-4.221,14.292,.107,13.227,.117,'aqiron')
            self.lamp(-5.542,y,13.052,12.732,5.967,1548)
        for j in range(10):
            y=6.127+4.873*j
            pingpong(b,-5.922,y,.447)
            for end in (-12.845,1.243):
                self.block(end,y,.157,4.263,.509,1.153,'aqstair')
                self.block(end,y+.124,.194,3.477,3.297,1.168,'aqglass')
                for k in range(13):self.block(end,y+.124,.243,3.46,3.359+k*.084,.031,'aqgrey')
                self.block(end,y+2.319,.326,.383,.453,5.012,'aqslab')
            self.block(-5.834,y,9.678,.186,5.394,.125,'aqled')
            if not j%2:self.lamp(-5.839,y+2.296,5.112,9.407,5.781,1154)
            if j:
                for k in range(4):
                    x=-10.154+2.811*k
                    self.block(x,y-2.332,2.559,.044,.492,.686,'aqno')
                    for s in [-1.,1.]:
                        self.block(x+1.27*s,y-2.332,.026,.379,.446,.041,'aqiron')
        for x in [-5.748,-.441,-11.358]:
            self.block(x,52.238,3.671,.232,7.084,2.198,'aqfoliage')
            self.block(x,52.189,3.721,.221,1.581,2.326,'aqstair')
        for j in range(5):
            for k in (-1.,1.):
                x=-5.738+k*6.827
                y=9.667+8.72*j
                self.block(x,y+3.671,.11,.69,7.073,1.093,'aqno')
                label(str(j+1),x-k*.085,y+3.677,7.639,.673,'aqwhite',COURT,-k*pi/2)
        for x0,x1 in [(-12.94,-9.312),(-7.423,-3.272)]:
            self.block((x0+x1)*.5,3.836,x1-x0,.118,7.497,1.637,'aqglass')
            self.block((x0+x1)*.5,3.842,x1-x0,.12,1.524,1.639,'aqglass')
        self.finish()
def corridor(b):
    # East margin between the two structures. A two-storey connection under the stands.
    box(b,48.031,12.214,2.152,81.718,13.22,2.726,'aqpanel')
    for y in [44.,-24.]:
        box(b,48.341,y,2.642,5.186,2.775,8.273,'aqpanel2')
        box(b,48.373,y,2.679,4.611,.261,2.532,'aqglass')
    for k in range(14):box(b,48.627,-27.767+6.179*k,.797,.538,6.533,7.511,'aqpanel')
    box(b,48.053,11.939,2.519,81.369,7.214,2.944,'aqoak')
    box(b,48.094,11.939,2.519,81.369,14.571,.466,'aqpanel')
    # The north-west shoulder turns round the pool's end.
    box(b,-18.63,40.491,11.247,25.965,.022,11.65,'aqpanel2')
    b.solid(A.r(-18.79,40.431,11.7,26.128),11.598,.383,'aqwhite','aqgrey')
    for k in range(3):
        box(b,-24.32,40.525,.36,24.663,1.469+3.321*k,2.233,'aqglass')
    for j in range(3):
        vent(b,A(-19.758,30.776+5.459*j),A.t,11.994,4.306,2.219,1.121)
    box(b,-5.716,-12.572,15.648,31.867,14.341,.328,'aqpanel2')
    box(b,-5.716,-12.572,15.272,31.867,5.722,.511,'aqpanel')
    box(b,-5.716,-12.572,15.271,31.867,.021,.407,'aqslab')
    for k in range(9):
        x=-11.151+1.316*k
        box(b,x,17.262,.194,26.386,14.742,.098,'aqgrey')
    for y in (7.,13.,19.,25.):vent(b,A(-8.67,y),A.t+pi*.5,14.745,4.067,1.938,1.253,False)
    for side in (-1,1):
        x=-4.311+side*1.687
        box(b,x,17.939,2.971,27.942,14.721,.121,'aqglass')
        for j in range(19):
            box(b,x,4.461+j*1.489,3.068,.098,14.831,.075,'aqpanel')
def exterior(b):
    pool_envelope(b)
    main_roof(b)
    corridor(b)
    if HI:
        Aquatic().build()
        Ballhall().build()
        Training().build()
        GymLobby().build()
    else:
        b.solid(A.r(-37.389,-7.219,49.43,68.415),.027,.279,'aqpanel')
        b.plane(pool_main|pool_warm,.317,'aqlane')
        box(b,24.352,12.114,45.065,81.662,.164,.219,'aqmaple')
        box(b,47.,12.113,.43,81.621,.175,15.746,'aqoak')
        box(b,-5.614,27.8,15.099,49.141,.138,14.266,'aqpanel')


def terraces():
    b=Body('体育场 · 室外坐席与棚顶',ZONE,{'依据':'S4','普通坐席':1416,'主席台坐席':82})
    t=A.t;groups=collections.defaultdict(list)
    # 1416 ordinary seats in 8 descending ranks. One recessed, 82-seat central dais.
    nseats=[22,22,22,22,23,22,22,22];normal=0
    for j in range(9):
        x=57.424-.833*j
        z=3.647+j*.376
        box(b,x,7.809,.848,119.764,z-.319,.339,'aqpanel2')
        box(b,x+.361,7.816,.178,119.774,z-.392,.429,'aqpanel')
        if j<8:
            for k,n in enumerate(nseats):
                y=7.81+(k-3.5)*14.882
                m='seativory' if j in (2,6) else ('seatcyan' if (k+j)%5==0 else ('seataqua' if j%3 else 'seatblue'))
                for i in range(n):
                    groups[m].append((A(x-.084,y+(i-.5*(n-1))*.562,z+.023),t,(1.08,1.06,1.047)))
                    normal+=1
                yh=y-6.922
                for h in range(2):
                    box(b,x+.221-h*.408,yh,.414,1.593,z-.257+h*.188,.183,'aqpanel')
                    box(b,x+.411-h*.408,yh,.051,1.554,z-.069+h*.188,.011,'aqwhite')
        else:
            for k in range(2):
                for j in range(41):
                    groups['aqno'].append((A(x-.014,7.841+(k-.5)*27.953+(j-20)*.638,z+.022),t,(1.166,1.217,1.163)))
    assert normal==1416 and len(groups['aqno'])==82
    for m,pts in groups.items():
        cloud(('室外主席台 · 82' if m=='aqno' else '室外看台 · '+m),ZONE,pts,chair(m,False),chair(m,True) if HI else None,'看台')
    box(b,49.459,7.802,1.947,119.813,6.374,.296,'aqpanel')
    for j in range(13):
        y=-54.135+j*10.276
        b.cyl(A(48.963,y),.192,.129,9.066,'aqpanel',12)
        b.rod(A(48.963,y,9.136),A(60.277,y,7.229),.127,'aqpanel')
        b.rod(A(48.963,y,6.743),A(58.335,y,7.511),.109,'aqpanel')
        b.rod(A(58.335,y,7.511),A(60.381,y,7.131),.096,'aqgrey')
        for k in range(4):
            x=49.292+k*2.162
            b.rod(A(x,y,9.068-.168*k*2.162),A(x+.994,y,6.915+.084*k*2.162),.054,'aqpanel')
        if j<12:
            for i in range(4):
                x=48.772+i*2.963;xx=x+2.963
                z1=9.22-i*.497;z2=z1-.497
                b.face([A(x,y,z1),A(xx,y,z2),A(xx,y+10.276,z2),A(x,y+10.276,z1)],'libfacadeglass' if j not in (0,5,11) else 'aqwhite')
                b.rod(A(x,y,z1),A(x,y+10.267,z1),.093,'aqpanel')
                b.rod(A(x,y,z1),A(xx,y,z2),.127,'aqpanel')
                for k in range(1,5):
                    b.rod(A(x,y+k*2.056,z1),A(xx,y+k*2.056,z2),.059,'aqpanel')
    box(b,58.773,7.807,.438,119.87,.063,3.32,'aqpanel')
    box(b,58.045,7.804,1.066,119.786,3.189,.211,'aqgrey')
    for k in range(12):
        y=-47.241+k*10.011
        box(b,58.987,y,.115,8.468,1.284,1.461,'aqglass')
        for l in range(9):box(b,59.042,y-4.215+l*1.053,.127,.064,1.249,1.527,'aqpanel')
        for l in range(4):
            box(b,59.107,y,.133,8.466,1.368+l*.42,.048,'aqgrey')
    for z in [3.385,4.32]:box(b,58.596,7.811,.054,119.89,z,.041,'aqiron')
    for j in range(86):box(b,58.596,-52.107+j*1.409,.053,.042,3.335,1.011,'aqiron')
    for y in [-52.183,67.807]:
        box(b,53.985,y,10.247,.401,.056,3.227,'aqpanel')
        for j in range(9):box(b,57.482-j*.862,y,.869,.379,3.214,.763+.369*j,'aqpanel')
        for j in range(8):
            box(b,53.47,y,10.134,.438,.44+j*.368,.024,'aqgrey')
    box(b,48.827,8.041,.411,120.041,.115,6.342,'aqpanel')
    if HI:
        # S2: covered straight running lanes below the east terraces.
        box(b,53.851,7.716,9.293,119.603,.062,.144,'clay')
        for j in range(6):
            box(b,50.592+1.216*j,7.712,.049,119.182,.206,.008,'aqwhite')
        for k in range(11):
            y=-43.218+k*10.013
            box(b,53.633,y,6.148,.057,.207,.009,'aqwhite')
            for j in range(5):
                box(b,51.204+j*1.218,y+.923,.043,1.027,.207,.009,'aqwhite')
        for k in range(15):
            y=-47.469+k*7.929
            for s in (-1,1):box(b,53.818+s*4.336,y,.341,.366,.219,3.077,'aqpanel')
            box(b,53.442,y,4.661,.175,4.16,.102,'aqled')
        for y in [-44.,-19.518,1.,21.311,43.196,59.]:
            ob=Room.__new__(Room);ob.a=A;ob.tag='体育场跑道';ob.group=ZONE
            ob.lamp(53.571,y,3.747,4.382,11.133,724)
    b.save()


class GymLobby(Facility):
    def __init__(self):
        super().__init__('体育馆 · 二层门厅与训练室',ZONE)
    def portal(self):
        b=self.b
        # The principal entry is at the head of G1's painted stair.
        for x0,x1 in [(-12.586,-10.716),(-4.131,1.741)]:
            glazed(b,A(x0,-28.809),A(x1,-28.809),.337,14.389,1.237)
        for z,z1 in ((.244,6.266),(9.057,14.458)):
            glazed(b,A(-10.716,-28.809),A(-4.131,-28.809),z,z1,1.118)
        for j in range(6):
            x=-10.158+1.091*j
            self.block(x,-28.877,1.053,.067,6.285,2.704,'libinnerglass')
            for u in [-1.,1.]:
                self.block(x+.529*u,-28.886,.061,.098,6.299,2.725,'aqiron')
                b.cyl(A(x+.379*(-1 if j%2 else 1),-28.867+u*.108),.022,7.144,.917,'aqgrey',9)
            for z in [6.319,8.975]:self.block(x,-28.886,1.083,.135,z,.097,'aqiron')
        self.block(-7.428,-30.346,10.551,3.524,9.167,.143,'aqglass')
        self.block(-7.428,-32.081,10.542,.201,9.166,.247,'aqiron')
        for i in range(10):
            x=-12.574+i*1.156
            self.block(x,-30.348,.112,3.569,9.037,.139,'aqiron')
            if not i%3:self.tube((x,-31.847,9.317),(x,-28.81,11.293),.036)
        self.block(-7.376,-29.182,7.594,.145,9.619,1.136,'aquv')
        label('嘉 定 同 济 体 育 中 心',-7.411,-29.27,10.184,.483,'aqwhite',ZONE)
        # Landing parapets interrupted by the crossing at the upper stair.
        rail(b,A(-12.294,-39.516),A(-12.294,-32.),6.283,1.136,'aqwhite',.148)
        rail(b,A(9.425,-34.972),A(9.425,-29.228),6.282,1.136,'aqwhite',.148)
        rail(b,A(-12.269,-39.807),A(-4.698,-39.807),6.281,1.136,'aqwhite',.148)
        self.block(-5.356,-12.554,13.486,31.871,6.222,.062,'facfloor2')
        self.block(-5.356,-12.554,13.866,31.871,13.708,.658,'aqwhite')
        self.block(-11.861,-12.293,.247,32.473,6.261,7.818,'aqwhite')
        self.block(1.151,-12.293,.31,32.417,6.267,7.722,'aqwhite')
        # Angular green soffit and branched piers described by S2.
        for k in range(5):
            v=-25.383+6.141*k
            for sign in (-1.,1.):
                u=-5.398+4.558*sign
                self.block(u,v,.373,.61,6.261,5.026,'aqteal')
                for i in [-1.,1.]:
                    p=A(u,v,10.014)
                    q=A(-5.536,v+i*2.767,13.527)
                    r=A(-5.478,v+i*1.549,13.497)
                    s=A(u+.661*sign,v,10.781)
                    b.face([p,q,r,s],'aqfoliage')
                    b.rod(p,q,.131,'aqteal')
                    b.rod(s,r,.106,'aqmint')
                    b.face([p,A(-5.39+sign*6.281,v+i*1.581,13.46),q],'aqteal')
                    b.face([r,A(-5.39+sign*6.281,v+i*1.581,13.46),s],'aqmint')
            for j in range(7):
                for i in range(3):
                    x=-9.791+j*1.419;y=v+i*.429
                    h=13.359-abs(x+5.394)*.754
                    b.cyl(A(x,y),.044,h-.087,.109,'aqled',8)
        for j in range(18):self.block(-5.432,-27.66+1.78*j,13.188,.031,6.284,.005,'aqslab')
        self.block(-5.368,.747,9.352,.247,6.283,4.893,'aqpanel')
        self.block(-5.411,.45,8.827,.553,6.312,.356,'aqrock')
        self.block(-5.411,.535,8.858,.191,7.144,3.63,'aquv')
        label('同 济 大 学',-5.416,.414,9.339,.715,'aqwhite',ZONE)
        label('嘉定同济体育中心',-5.413,.416,8.551,.318,'aqmint',ZONE)
        self.block(-5.409,-1.821,6.224,.837,6.298,1.101,'aqteal')
        self.block(-5.409,-1.821,6.35,.975,7.397,.066,'aqwhite')
        for p in (-1.,1.):
            self.block(-5.409+p*1.71,-1.877,.592,.161,7.471,.424,'aqshadow')
        for k in range(3):
            y=-18.826+k*5.671
            for x in [-11.59,.891]:
                self.block(x,y,.191,2.922,6.363,2.987,'aqteal')
                self.block(x-.131 if x>0 else x+.131,y,.091,2.572,6.398,2.761,'aqglass')
            self.lamp(-5.488,y,10.621,5.221,4.123,469)
        self.lamp(-5.311,-1.373,10.921,5.537,2.933,672)
    def fitness(self):
        b=self.b
        self.block(-5.502,-12.69,13.293,31.504,.404,.062,'aqfloor')
        self.block(-5.214,-10.233,13.528,.181,.344,5.388,'aqpanel')
        self.block(-5.214,-10.233,13.529,.326,1.044,2.672,'aqglass')
        self.block(-5.557,-3.415,12.928,13.286,.455,.065,'aqmaple2')
        for i in range(8):
            x=-10.754+1.526*i
            self.block(x,3.134,1.503,.13,.672,3.78,'aqglass')
        for z in (1.205,1.553):self.tube((-11.418,2.929,z),(.772,2.929,z),.041,'aqoak')
        for x in (-11.196,-7.468,-3.74,.004):b.cyl(A(x,2.929),.037,.523,1.065,'aqiron')
        for i in range(6):
            x=-10.614+i*1.782;y=-22.465
            self.block(x,y,.824,2.103,.492,.15,'aqblack')
            self.block(x,y,.627,1.921,.627,.051,'aqshadow')
            for s in (-1.,1.):
                self.block(x+.371*s,y,.118,2.029,.624,.054,'aqgrey')
                self.tube((x+s*.335,y-.814,.648),(x+s*.352,y-.451,1.822),.045,'aqiron')
                self.tube((x+s*.352,y-.451,1.752),(x+s*.352,y+.133,1.573),.037,'aqblack')
            self.block(x,y-.561,.767,.312,1.763,.189,'aqshadow')
            self.block(x,y-.391,.394,.092,1.792,.217,'aqno')
            self.block(x,y-.336,.312,.026,1.839,.116,'aquv')
        for j in range(3):
            x=-9.798+4.006*j;y=-14.807
            self.block(x,y,2.79,3.467,.461,.033,'aqbase')
            self.block(x,y,.427,1.617,.843,.102,'aqblack')
            for s in (-1.,1.):
                self.block(x+.595*s,y-.416,.116,.114,.484,1.261,'aqgrey')
                self.block(x+.595*s,y-.414,.181,1.681,.487,.088,'aqiron')
                self.block(x+.527*s,y-.506,.079,.249,1.683,.093,'aqblack')
                for k in range(3):
                    u=.829+k*.093
                    self.tube((x+u*s,y-.482,1.799),(x+(u+.085)*s,y-.482,1.799),.232-k*.023,'aqshadow',18)
            self.tube((x-1.139,y-.482,1.799),(x+1.139,y-.482,1.799),.024,'aqgrey')
        for k in range(5):
            y=-25.342+k*6.066
            self.block(-5.398,y,10.122,.239,5.638,.103,'aqled')
            self.lamp(-5.415,y,5.477,8.115,3.942,448)
        for j in range(6):
            x=-11.299+j*2.217
            self.block(x,-27.517,.803,.173,.53,2.997,'aqpanel')
    def build(self):
        self.portal();self.fitness();self.finish()
