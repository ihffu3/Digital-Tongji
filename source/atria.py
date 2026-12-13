"""Public-facing spatial studies inside the teaching cluster.
The inner details are based on visible portions of G1/34…39, the main storeys on JT1–3 and Y2.
S1 fixes the main roof apertures. Their spans and heights and all rooms are approximate.
"""
from facade import *
from scatter import oval
palette("""
aframe=f2f0e7 abase=c5c3bd apost=dadad6 ariser=5e3523 afloor=cdcbc0 agrid=485054 atrim=bbc3c3
adark=393e40 afelt=4d5554 arailglass=b4c4c5 apine=c88a54 apine2=d69c67 apine3=ba7644
astrip=ffeecc atriumtopglass=86a6b2 aedge=9b9993 ateak=8a4d31 ateak2=9a6341 ateak3=b36843
alestrip=f2e9d9 apylon=cccac4 ahinge=4d4c48 ametal=899299 apolish=95948c apolish2=b6b5ae apolish3=adada7
aveneer=b6795a avent=393b3c aplate=62686b agrain=af8e74 abrick=bc886d abrick1=986955 abrick2=aa806c
astair=566064 astair2=363e43 agraphite=2e3031 ared=ad4338 awhite=e6e5db acolumn=eceae4
aline=ffcb3c aelev=5a5d5b ascreen=547982 anotice=4b8f83 asignal=008857 aarrow=d9e2d8
adarkglass=435259 aposter1=1891ab aposter2=398459 aposter3=e8aa3b aposter4=d05234 aposter5=315492
ashelf=0082a1 amid=ad9c8f acred=8e291a aoak=ad7c54 apoly=c0b09c acorner=bfc0b7
afoliage=33601c afoliage2=608e36 afoliage3=7d9937 aplant=304b24 asoil=423323 aferrous=717977
""")
HALLS={266169310:'D',368398620:'E',266160342:'F',263922908:'G',263922907:'H'}
# Centre, rotation offset, half-length, half-width, skylight length and width in metres.
SPACES={'D':(-32.77,0.,0.,18.84,7.213,24.72,9.258),
        'E':(-13.249,.12,0.,22.71,7.422,33.713,9.94),
        'F':(-24.663,13.116,-pi/2,18.951,7.883,25.434,8.751),
        'G':(-1.713,-.747,0.,25.632,7.893,14.318,6.137),
        'H':(-28.89,-.274,0.,14.596,10.823,0.,0.)}
Z=.183
FLOOR=4.252
OFFSETS={'D':.07,'E':.34,'F':-1.88,'G':.55,'H':0.}
SUB=TEACH+'/教学楼公共空间'
def axis_for(i):
    c,l,w,t=extent(BASE_SHAPES[i].simplify(.42))
    x,y,alpha,*other=SPACES[HALLS[i]]
    return Axis(Axis(c,t)(x,y),t+alpha)
def hallname(k):
    return 'DEFGH'['DEFGH'.index(k)]+' · '+dict(D='德楼折返梯',E='迩楼交流阶廊',F='复楼综合服务大厅',G='广楼木阶',H='华楼挑空门厅')[k]
class Room:
    def __init__(self,i):
        self.k=k=HALLS[i]; self.i=i
        x,y,alpha,l,w,ll,ww=SPACES[k]
        self.a=a=axis_for(i)
        self.l=l;self.w=w;self.ll=ll;self.ww=ww
        self.height=h=REG[i]['h']
        self.cut=a.r(0,0,l*2,w*2)
        self.sky=a.r(OFFSETS[k],0,ll,ww) if ll else Polygon()
        self.ref=dict(D='G1/34',E='G1/35',F='G1/36–37、F2',G='G1/38',H='G1/39')[k]
        self.tag=hallname(k)
        self.group=SUB+'/'+self.tag
        self.b=Body(self.tag+' · 空间',self.group,{'照片':self.ref,'说明':'据可见局部与天窗位置建模。尺寸、布局及不可见部位推测，仅作空间意向。'})
        self.zone=self.cut.buffer(.21,quad_segs=1)
    def skip(self,p,q):
        return self.zone.covers(Point(*lerp(p,q,.5)))
    def block(self,x,y,l,w,z,h,m):
        self.b.block(self.a(x,y),l,w,z,h,m,self.a.t)
    def lamp(self,x,y,z,l,w,power,col=(1.,.926,.832),rot=0.,tilt=0.):
        if not bpy:return
        from mathutils import Vector
        mat=bpy.data.lights.new(self.tag+' · 漫射','AREA')
        mat.shape='RECTANGLE';mat.energy=power;mat.size=l;mat.size_y=w
        mat.color=col;mat.spread=radians(141)
        mat.use_custom_distance=True;mat.cutoff_distance=30
        ob=bpy.data.objects.new(mat.name,mat)
        ob.location=self.a(x,y,z)
        ob.rotation_euler=(tilt,0,self.a.t+rot)
        collection(self.group).objects.link(ob)
        return ob
    def top(self):
        # Three-dimensional glazing bars, mullions, apron and overrun lips.
        a=self.a;b=self.b;l=self.ll;w=self.ww;h=self.height;v=OFFSETS[self.k]
        if not l:return
        curb=a.r(v,0,l+.52,w+.52)-self.sky
        b.solid(curb,h-.45,.96,'aframe','ametal',False)
        self.block(v,0,l+.018,w+.021,h+.281,.055,'atriumtopglass')
        n=round(l/1.776);m=round(w/1.486)
        for j in range(n+1):
            x=v-l/2+j*l/n
            self.block(x,0,.119,w+.122,h+.337,.102,'ametal')
            self.block(x,0,.107,w+.016,h-.041,.322,'atrim')
            if j%3==1:
                self.block(x,0,.163,w+.053,h-.246,.25,'aframe')
                for s in [-1,1]:
                    b.rod(a(x,w*.416*s,h-.041),a(x,w*.499*s,h-1.07),.047,'aframe',7)
        for j in range(m+1):
            y=-w/2+j*w/m
            self.block(v,y,l+.088,.066,h+.336,.068,'ametal')
            self.block(v,y,l+.056,.081,h+.123,.162,'aframe')
        b.solid(self.cut.buffer(-.012,join_style=2)-self.sky,h-.655,.246,'aframe')
    def floor(self,m='apolish',size=1.15,inlay=False):
        a=self.a;b=self.b;l=self.l;w=self.w
        self.block(0,0,2*l,2*w,.095,Z-.095,m)
        for j in np.arange(-floor(l/size),floor(l/size)+1):
            self.block(j*size,0,.006,2*w,Z,.0012,'aedge')
        for j in np.arange(-floor(w/size),floor(w/size)+1):
            self.block(0,j*size,l*2,.006,Z,.0013,'aedge')
            if inlay:
                for x in np.arange(-l+1.8,l-1.05,size*4):
                    self.block(x+((int(j)%3)-1)*size,size*j,.071,size*.56,Z,.0025,'aelev')
    def clerestory(self,p,q,z,h,nx,ny,door=False):
        b=self.b;l=dist(p,q);a=Axis(p,angle(p,q))
        b.band(p,q,.041,z,h,'atriumtopglass')
        for k in range(nx+1):
            b.block(a(l*k/nx,0),.108,.277,z,h,'agrid',a.t)
            b.block(a(l*k/nx,.149),.083,.096,z,h,'ametal',a.t)
        for j in range(ny+1):
            b.band(p,q,.266,z+h*j/ny-.069,.138,'agrid',.068)
        if door:
            b.band(a(l*.5-1.986,-.025),a(l*.5+1.986,-.025),.232,z+2.724,.154,'atrim')
            for u in [-1.928,-.966,0,.966,1.928]:
                b.block(a(l*.5+u,-.051),.077,.26,z,2.724,'ametal',a.t)
                for f in [-1.,1.]:
                    b.block(a(l*.5+u+.166*f,.196),.028,.032,z+.924,.903,'ametal',a.t)
    def rail(self,p,q,wood=True,glass=True,pitch=1.584,h=1.06):
        b=self.b
        t=angle(p,q);n=max(1,round(dist(p,q)/pitch))
        def lift(u,z):return u[0],u[1],u[2]+z
        for j in range(n+1):
            a=lerp(p,q,j/n)
            b.block(a[:2],.064,.088,a[2]-.029,h,'ametal',t)
            b.block(a[:2],.096,.106,a[2]-.009,.123,'astair',t)
            if j==n:continue
            u=lerp(p,q,(j+.038)/n);v=lerp(p,q,(j+.962)/n)
            if glass:
                b.face([lift(u,.115),lift(v,.115),lift(v,h-.124),lift(u,h-.124)],'arailglass')
                for side in [u,v]:
                    for zz in [.219,h-.216]:
                        b.block(side[:2],.104,.055,side[2]+zz,.046,'atrim',t)
        b.rod(lift(p,h),lift(q,h),.044,'ateak' if wood else 'atrim',10)
        b.rod(lift(p,h-.081),lift(q,h-.081),.013,'ametal',6)
        b.rod(lift(p,.091),lift(q,.091),.019,'astair',7)
    def flight(self,x0,y,x1,d,w,z,n,closed=False,colour='ateak'):
        b=self.b;a=self.a
        for j in range(n):
            rise=d/n;run=(x1-x0)/n
            x=x0+run*(j+.5);zz=z+rise*(j+1)
            self.block(x,y,abs(run)+.064,w,zz-.092,.091,colour if j%4 else 'ateak2')
            self.block(x,y,abs(run)+.04,w*.974,zz-.126,.034,'ahinge')
            self.block(x-.515*run,y,.038,w-.142,zz,.004,'ateak3')
            if closed:self.block(x,y,abs(run)+.002,w,z-.068,(j+1)*rise-.016,'ariser')
        for s in (-1,1):
            y1=y+s*w*.494
            self.rail(a(x0,y1,z+.082),a(x1,y1,z+d+.082))
            u=[a(x0,y1,z+.094),a(x1,y1,z+d+.094),a(x1,y1,z+d-.317),a(x0,y1,z-.317)]
            v=[a(x0,y1-.116*s,z+.094),a(x1,y1-.116*s,z+d+.094),a(x1,y1-.116*s,z+d-.317),a(x0,y1-.116*s,z-.317)]
            for j in range(4):b.face([u[j],u[j-1],v[j-1],v[j]],'aedge')
            b.face(u,'astair');b.face(v,'astair')
    def corridor(self,side,x0,x1,edge,levels=4,wood=False):
        a=self.a;b=self.b;y=side*self.w;s=side;cx=(x0+x1)/2;l=x1-x0
        num=max(3,round(l/6.21));step=l/num
        for j in range(levels):
            z=Z+FLOOR*j
            self.block(cx,y-.037*s,l,.119,z,FLOOR,'abase' if wood else 'aframe')
            self.block(cx,y-.122*s,l,.069,z,.167,'agraphite')
            if j:
                self.block(cx,s*(edge+self.w)*.5,l,self.w-edge,z-.488,.488,'aframe')
                self.block(cx,s*(edge+.214),l,.462,z-.922,.45,'aframe')
                self.rail(a(x0,s*(edge+.148),z),a(x1,s*(edge+.148),z),True)
            self.block(cx,s*(edge+self.w)*.5,l,self.w-edge,z+FLOOR-1.079,.155,'avent' if wood else 'afelt')
            for k in np.arange(edge+.08,self.w,.236 if wood else .174):
                self.block(cx,s*k,l,.052,z+FLOOR-1.173,.105,'ateak' if wood else 'agrid')
            for k in range(num):
                x=x0+step*(k+.5)
                self.block(x,y-.129*s,2.11,.138,z,2.613,'aedge')
                self.block(x,y-.213*s,1.981,.064,z+.064,2.467,'adarkglass')
                self.block(x,y-.27*s,.056,.056,z+.064,2.462,'atrim')
                self.block(x,y-.121*s,step-.362,.078,z+2.694,.386,'adarkglass')
                self.block(x+1.44,y-.178*s,.517,.067,z+1.527,.242,'ascreen')
                for dx in [-.17,.17]:
                    self.block(x+dx,y-.319*s,.031,.042,z+.833,.794,'atrim')
                self.block(x,s*(edge+self.w)*.5,1.29,.136,z+FLOOR-1.206,.051,'astrip')
                if j==0:
                    b.cyl(a(x-step*.499,s*(edge+.51)),.283,z,3.991,'acolumn',20)
    def end(self,x,y,w,levels=4):
        sign=1 if x>0 else -1
        for j in range(levels):
            z=j*FLOOR+Z
            self.block(x,y,.213,w,z,FLOOR,'aframe')
            self.block(x-.142*sign,y,.111,w*.676,z+.053,3.072,'adarkglass')
            self.block(x-.239*sign,y,.12,w*.679,z+2.319,.095,'atrim')
            for p in np.linspace(y-w*.336,y+w*.336,8):
                self.block(x-.221*sign,p,.134,.071,z,3.174,'atrim')
            self.block(x-1.137*sign,y,2.36,w,z+FLOOR-.57,.565,'aframe')
            if j<levels-1:self.rail(self.a(x-2.14*sign,y-w*.48,z+FLOOR),self.a(x-2.14*sign,y+w*.48,z+FLOOR))
    def grow(self,x,y,z,height,seed=22,pot=True):
        rng=random.Random(seed);a=self.a;b=self.b
        if pot:
            b.cyl(a(x,y),height*.076,z,height*.227,'aframe',20,height*.106)
            b.cyl(a(x,y),height*.104,z+height*.227,.037,'asoil',20)
            b.cyl(a(x,y),height*.109,z+height*.19,.031,'ametal',20)
        for j in range(6):
            t=j*2.34
            dx=.14*height*cos(t);dy=.14*height*sin(t)
            b.rod(a(x,y,z+.021),a(x+dx,y+dy,z+.734*height),height*.008,'ateak',5,height*.003)
            for k in range(18):
                u=rng.random()*2*pi
                r=height*rng.uniform(.083,.168)
                zz=height*rng.uniform(.41,.813)*(.774 if j==0 else 1.)
                p=a(x+dx*.81,y+dy*.81,z+zz)
                q=a(x+dx*.81+r*cos(u),y+dy*.81+r*sin(u),z+zz+.123*height)
                v=shift(lerp(p,q,.55),height*.031,u+a.t+pi/2)
                w=shift(lerp(p,q,.55),-height*.031,u+a.t+pi/2)
                e=lerp(p,q,.519);e=(*e[:2],e[2]+height*.039)
                m=rng.choice(['afoliage','aplant','afoliage2','afoliage3'])
                b.face([p,e,q,(*v,e[2]-.039*height)],m,True)
                b.face([p,(*w,e[2]-.031*height),q,e],m,True)
    def build(self):
        self.top()
        operation={'D':de,'E':er,'F':fu,'G':guang,'H':hua}[self.k]
        operation(self)
        self.b.save()

def de(c):
    a=c.a;b=c.b;l=c.l;w=c.w
    c.floor('apolish',.806)
    for s in [-1,1]:
        c.corridor(s,-l,l,4.641,wood=True)
        c.end(s*(l-.11),0,9.281)
        for x in [-12.336,-6.187,0.,6.187,12.336]:
            b.cyl(a(x,s*4.963),.273,Z,17.371,'acolumn',20)
            b.cyl(a(x,s*4.963),.287,Z,.26,'astair',20)
            for j in range(1,4):
                c.block(x,s*5.82,.386,2.67,Z+j*FLOOR-.93,.434,'aframe')
        # Recessed panels beneath the stair gallery.
        for k in range(2):
            for x in np.arange(-l+.2,l,.14):
                c.block(x,s*4.592,.085,.087,Z+FLOOR*(k*2+1)-.346,.213,'agrid')
        for j in range(6):
            y=s*5.726
            b.cyl(a(-l+2+j*6.138,y),.103,Z+2.892,.025,'astrip',12)
        c.grow(-12.3,3.783*s,Z,2.44,32+s)
        c.grow(10.481,4.113*s,Z,1.92,30+s)
    # In the reference view the first platform projects past the centre of the flight.
    for j in range(3):
        z=Z+FLOOR*j
        y=1.257 if j%2 else -1.257
        x0,x1=(3.246,-3.452) if j%2 else (-3.452,3.246)
        c.flight(x0,y,x1,FLOOR,2.134,z,25)
        c.block(4.386,0,2.342,9.312,z+FLOOR-.198,.198,'ametal')
        c.block(-4.588,0,2.371,9.312,z+FLOOR-.198,.198,'ametal')
        for k in (-1,1):
            x=4.36 if k>0 else -4.544
            c.block(x,0,2.322,9.314,z+FLOOR-.042,.044,'afloor')
            for side in [-1,1]:c.block(x+side*.914,0,.112,9.283,z+FLOOR-.463,.32,'astair')
            for side in range(-6,7):c.block(x,side*.702,2.328,.112,z+FLOOR-.329,.161,'astair')
            c.rail(a(x+k*1.079,-4.614,z+FLOOR),a(x+k*1.079,4.614,z+FLOOR))
        for yy in [1,-1]:
            c.rail(a(3.292,2.33*yy,z+FLOOR),a(3.292,4.614*yy,z+FLOOR))
            c.rail(a(-3.521,2.33*yy,z+FLOOR),a(-3.521,4.614*yy,z+FLOOR))
        # A second longitudinal gallery lets the landing reconnect both sides.
        c.block(0,-3.999,6.976,1.353,z+FLOOR-.221,.221,'aframe')
        c.rail(a(-3.463,-3.383,z+FLOOR),a(3.236,-3.383,z+FLOOR),pitch=1.15)
        for u in [-4.41,4.36]:
            c.block(u,0,.146,2.64,z+FLOOR-.395,.039,'astrip')
        if j%2==0:c.lamp(.2,0,z+5.555,10.98,4.534,282)
    for x in [-9.,10.]:c.lamp(x,0,9.168,8.451,6.617,446,(.899,.945,1.))
    for x in [-10.628,10.423]:
        c.block(x,0,4.371,8.657,.181,.009,'apolish3')
        c.block(x,0,4.193,8.433,.19,.013,'apolish')
def posters(c,y,z0):
    # Abstract coloured sheets. No reproduced names or personal material.
    rng=random.Random(85146)
    for k in range(14):
        x=-11.91+1.711*k;z=z0+[.554,2.116,3.648,1.001,2.838,2.196,1.441][k%7]
        colour='aposter'+str(k%5+1)
        for h in [.152,.861]:
            c.block(x,y-.228,.833,.448,z+h,.027,'ametal')
        c.block(x,y,1.52,.123,z,.984,'awhite')
        c.block(x,y+.062,1.52,.027,z+.79,.194,colour)
        for v in [-1,1]:
            u=x+v*.345
            c.block(u,y+.087,.52,.012,z+.441,.24,colour if v>0 else 'abase')
            for j in range(5):
                c.block(u,y+.085,rng.uniform(.41,.604),.019,z+.1+j*.053,.019,'ametal')
            for j in range(5):c.block(u-.14+j*.072,y+.086,.058,.014,z+.842,.092,'awhite')
def er(c):
    a=c.a;l=c.l;b=c.b;w=c.w
    c.floor('apolish3',1.117)
    c.corridor(1,-l,l,4.682)
    c.end(l-.09,0,w*1.26);c.end(.089-l,0,w*1.21)
    # Narrow perforations in the brick and a change of finish on the lower levels.
    y0=-3.42
    c.block(0,(y0-w)*.5,l*2,w+y0,Z,17.608,'abrick2')
    rng=random.Random(987)
    for j in range(171):
        zz=Z+.102*j
        c.block(0,y0+.03,2*l,.083,zz,.09,rng.choice(['abrick','abrick1','abrick','abrick2','abrick']))
        for x in np.arange(-l+(.6 if j%2 else .23),l-.2,.795):
            if x>11.1 or x<-13.256:continue
            c.block(x,y0+.071,.004,.009,zz,.089,'agrain')
    for j in range(4):
        z=Z+j*FLOOR
        for x in np.arange(-l+1,l-1,2.181):
            c.block(x,y0+.091,.544,.097,z+.688,2.283,'agrain')
            c.block(x,y0+.149,.421,.039,z+.763,2.183,'adarkglass')
        if j in [0,2]:posters(c,y0+.392,z+2.995)
    for j in range(4):
        # Cascade from the stone gallery to upper level, 4 separate flights and crescent benches.
        d=FLOOR/4;z=Z+j*d;x0=-9.18+4.375*j
        for k in range(6):
            x=x0+.178+.332*k
            c.block(x,1.295,.337,2.991,Z,(j+k/6+1/6)*d,'ariser')
            c.block(x-.028,1.295,.379,3.,z+d*(k+1)/6-.044,.048,'ateak2')
            c.block(x-.191,1.295,.036,3.,z+d*(k+1)/6,.006,'ateak')
        p=a.r(x0+3.168,1.295,2.408,3.081)
        b.solid(p,Z-.007,z+d-Z+.007,'abase','apolish2',False)
        for k in range(31):
            c.block(x0+2.19,.026+.084*k,.066,.083,z+d+.002,.003,'aline' if k%2 else 'ahinge')
        c.rail(a(x0,2.764,z+.029),a(x0+2.021,2.764,z+d+.049))
        c.rail(a(x0+2.029,2.764,z+d+.049),a(x0+4.38,2.764,z+d+.049))
        for f in (-1,1):c.block(x0+2.876,1.67*f,.623,5.378*(j+1)*.225,z-.127,.088,'atrim')
        # Semicircular nose wrapped with actual vertical timber staves.
        x=x0+2.678;yc=-1.803
        q=a.r(x+1.347,yc,2.711,3.113)|circ(a(x,yc),1.555,72)
        b.solid(q,Z-.028,z-Z+d+.677,'agrain','ateak',False)
        b.solid(q.buffer(.028),z+d+.632,.063,'ariser','ateak')
        b.solid(q.buffer(.015),Z,.115,'ametal')
        for f in np.linspace(pi/2,3*pi/2,68):
            b.block(a(x+1.564*cos(f),yc+1.564*sin(f)),.06,.062,Z+.117,z+d-Z+.502,'apoly' if j%2 else 'acorner',a.t+f)
        for k in range(36):
            c.block(x+k*.072,yc+1.566,.059,.061,Z+.12,z+d-Z+.517,'apoly')
        if j<3:
            for v in [-1.123,-.561,0.,.561,1.123]:
                c.block(x+.642+v,-2.413,.065,.981,z+d+.685,.473,'ashelf')
            c.block(x+.642,-2.413,2.315,.981,z+d+1.143,.061,'ashelf')
    c.block(14.742,1.472,12.874,6.198,Z+FLOOR-.51,.512,'aframe')
    c.block(.185,3.71,17.854,1.793,Z+FLOOR-.286,.285,'aframe')
    c.rail(a(-8.73,2.844,Z+FLOOR),a(8.92,2.844,Z+FLOOR))
    c.grow(-12.717,3.701,Z,2.749)
    c.lamp(-5.42,1.21,10.3,12.39,5.473,672)
    c.lamp(6.36,1.28,12.55,9.633,5.329,371)
    for s in [-1,1]:
        c.block(13.452*s,.689,.382,8.874,12.177,.704,'aframe')
        c.block(13.452*s,.689,2.432,8.874,12.687,.107,'aframe')
        for y in [12.371,14.591]:c.rail(a(y*s,-3.27,12.792),a(y*s,4.411,12.792))
        b.cyl(a(12.413*s,4.132),.226,Z,17.57,'aframe',16)

palette("""
afern=6e9d24 ahoney=e2ac0f achool=544d41 ashrock=b3b3a9 abee=ce8d3b abee2=d89d49 abee3=c48234
agloss=353935 avend=37383c ajuice=d76d37 asoda=f4eee7 acolablue=4e9cac avsign=b44128 adrink=b59878
askin=52585c asilver=9ca3a6 aseafoam=9eb9b4 alampwhite=eceddb atile1=93735a atile2=896249
""")
def spiral(c):
    # A continuous steel helicoid edged with folded plate stringers, intermediate landings
    # and three rails following the true arc, rather than a stack of disks.
    a=c.a;b=c.b
    x0=-12.783;y0=-1.737
    n=24;turn=2*pi
    dz=FLOOR/n;r=1.784;start=1.467
    def p(d,t,z=None):
        alpha=start+turn*t/n
        h=Z+t*dz if z is None else z
        return a(x0+d*cos(alpha),y0+d*sin(alpha),h)
    b.cyl(a(x0,y0),.185,Z,FLOOR*3+.362,'astair2',28)
    b.cyl(a(x0,y0),.273,Z,.212,'astair2',28,.296)
    for k in range(8):b.cyl(p(.249,k*3,Z)[:2],.023,Z+.208,.054,'ametal',8)
    for k in range(3*n):
        z=Z+dz*(k+1)
        # Slight overlap at the nosing. Curved toe and exposed underside.
        path=[p(rr,k+v)[:2] for rr,v in [(.182,-.052),(r,-.052),(r,.5),(r,1.023),(.182,1.023)]]
        b.solid(Polygon(path),z-.079,.079,'astair','apolish')
        b.band(path[0],path[1],.027,z,.007,'atrim')
        b.rod(p(.211,k+.521,z-.112),p(r-.055,k+.521,z-.127),.046,'astair2',6)
        t=k+.054
        if k%2==0:
            for dd in [.347,r-.032]:
                b.rod(p(dd,t,z-.014),p(dd,t,z+1.079),.027,'astair2',8)
                b.rod(p(dd,t,z+.963),p(dd,t,z+1.126),.044,'astair',8)
        for ix in range(4):
            u=k+ix*.25;v=u+.25
            for d in [.323,r]:
                su=Z+dz*u;sv=su+dz*.25
                b.face([p(d,u,su-.228),p(d,v,sv-.228),p(d,v,sv+.218),p(d,u,su+.218)],'astair',True)
                b.face([p(d,u,su+.219),p(d,v,sv+.219),p(d-.041,v,sv+.219),p(d-.041,u,su+.219)],'ametal')
                if d==r and k%n in (22,23,0,1):continue
                b.rod(p(d,u,su+1.225),p(d,v,sv+1.225),.038,'astair2',8)
                if d==r:
                    for k0 in range(1,5):
                        b.rod(p(d,u,su+.171*k0+.214),p(d,v,sv+.171*k0+.214),.011,'astair2',5)
                else:b.rod(p(d,u,su+.798),p(d,v,sv+.798),.014,'astair2',6)
    for j in range(1,4):
        z=Z+j*FLOOR
        c.block(x0-.21,2.088,2.043,4.917,z-.183,.183,'astair')
        for s in [-1,1]:
            x=x0-.21+s*.959
            c.block(x,2.267,.091,4.496,z-.313,.129,'astair2')
            c.rail(a(x,-.347,z),a(x,4.526,z),False,pitch=1.05)
    for h in [FLOOR*j for j in range(1,5)]:
        c.block(-17.869,0,.337,15.594,h-.256,.36,'astair')
def cooler(c,x,y):
    # The face is toward +Y.
    a=c.a;b=c.b
    c.block(x,y,.997,.831,Z,2.097,'avend')
    c.block(x,y+.424,.901,.024,Z+.205,1.629,'ametal')
    c.block(x,y+.465,.806,.117,Z+.254,1.511,'agloss')
    c.block(x,y+.456,.889,.112,Z+1.847,.19,'astair2')
    for s in (-1,1):c.block(x+s*.39,y+.584,.024,.031,Z+.284,1.406,'astrip')
    for j in range(5):
        z=Z+.284+j*.294
        c.block(x,y+.583,.767,.204,z,.022,'atrim')
        c.block(x,y+.691,.772,.017,z+.013,.025,'aposter5' if j%2 else 'aposter3')
        for k in range(7):
            pt=a(x+k*.101-.303,y+.591)
            col=['acolablue','asoda','ajuice','avsign','adrink'][(j*3+int(x))%5]
            b.cyl(pt,.04,z+.024,.142,col,8)
            b.cyl(pt,.04,z+.166,.042,col,8,.023)
            b.cyl(pt,.021,z+.208,.036,'ariser',8)
            b.cyl(pt,.041,z+.061,.055,'awhite',8)
    c.block(x,y+.708,.843,.019,Z+.197,1.628,'arailglass')
    c.block(x+.394,y+.734,.026,.053,Z+.7,.694,'atrim')
    c.block(x,y+.514,.731,.028,Z+.064,.111,'avent')
def honeybench(c,x,y,theta=.0,len0=2.58):
    # CNC-routed end-grain ribs. Two open cavities separated by a narrower central web.
    b=c.b;ax=Axis(c.a(x,y),c.a.t+theta)
    n=41
    for k in range(n):
        u=k/(n-1)-.5;xx=u*len0
        h=.435+.008*cos((u+.5)*4*pi)
        rad=sin(u*pi*2.)
        hole=max(0.,abs(rad)**.571-.41)
        bottom=.108*(cos(u*pi*2.)**6 if abs(u)<.293 else cos(u*pi*2.)**4)
        waist=.209+.035*cos(2*pi*u)
        cap=.221+.03*sin(u*2*pi)
        low=min(h-.066,cap+.314*hole)
        high=max(bottom+.027,cap-.313*hole)
        def section(p,index):
            col=['abee','abee2','abee3','abee'][(k+index)%4]
            faces=[[ax(xx+d,u,v+.203) for u,v in p] for d in [-.0214,.0214]]
            for sign,v0 in enumerate(faces):b.face(v0 if sign==0 else v0[::-1],col)
            for j in range(len(p)):
                b.face([faces[0][j-1],faces[1][j-1],faces[1][j],faces[0][j]],col)
        section([(-.261,h),(.261,h),(.261,h-.059),(waist,low),(-waist,low),(-.261,h-.059)],0)
        section([(-waist,high),(waist,high),(.173,bottom+.016),(.141,bottom),(-.141,bottom),(-.173,bottom+.016)],1)
        if k+1<n:b.block(ax(xx+.016,0),.078,.437,.203+h-.068,.046,'abee3',ax.t)
    for v in [-.159,0.,.159]:
        b.rod(ax(-len0/2-.027,v,.203+.383),ax(len0/2+.027,v,.203+.383),.013,'ametal',8)
    for v in [-.163,.163]:
        b.rod(ax(-len0*.433,v,.254),ax(len0*.433,v,.254),.012,'atrim',8)
def hexroom(c):
    a=c.a;b=c.b
    # Regular, flat-topped hexagonal modules; use the same 60 cm pitch on floor and wall.
    mats=['achool','afern','ahoney','ashrock']
    R=.345;h=R*sqrt(3)
    def index(x,y):
        xs=[(-2,5,2),(0,6,2),(1,4,2),(2,6,2),(-2,3,1),(1,3,1),(-4,5,3),
            (4,7,3),(6,5,1),(5,3,0),(4,1,3),(2,2,0),(2,0,1),(3,4,1),
            (-1,2,3),(0,0,2),(0,-1,2),(-5,1,0),(-2,-1,0),(4,-1,1),(6,-3,1),
            (-4,-4,3),(-7,-6,1),(2,-4,2),(0,-6,3),(-2,-8,3),(4,-9,1),(6,-8,2),
            (0,-11,2),(-4,-10,1),(-8,-1,2),(-7,2,0),(-8,4,1),(-6,6,3)]
        g=min(xs,key=lambda p: .72*(p[0]-x)**2+(p[1]-y)**2)
        if .72*(g[0]-x)**2+(g[1]-y)**2>3.4:return 'achool'
        return mats[g[2]]
    px=11.693
    c.block(px+.148,-.954,.279,10.777,Z,4.83,'achool')
    c.block(7.739,-.954,7.93,10.777,Z,.012,'achool')
    for j in range(-10,10):
        y=j*1.5*R-.705
        for i in range(-13,8):
            rr=h*(i+(j%2)*.5)
            if i<0:
                v=[(px+rr+(R-.0018)*sin(t),y+(R-.0018)*cos(t)) for t in np.arange(6)*pi/3]
                v=Polygon(v).intersection(shp.box(3.797,-6.34,px,4.413))
                if v.area>.001:b.plane(Polygon([a(*v) for v in v.exterior.coords]),.201,index(j,i))
            else:
                v=[(y+(R-.0012)*cos(t),rr+.21+(R-.0012)*sin(t)) for t in np.arange(6)*pi/3]
                q=Polygon(v).intersection(shp.box(-6.338,.201,4.419,4.366))
                if q.area>.001:
                    p=list(q.exterior.coords)[:-1]
                    b.face([a(px-.021,y0,z0) for y0,z0 in p],index(j,i))
                    for j0 in range(len(p)):b.face([a(u,*p[v]) for u,v in [(px-.021,j0-1),(px-.021,j0),(px,j0),(px,j0-1)]],'achool')
    c.block(px+.09,-.91,.917,11.716,4.263,11.96,'abrick')
    for j in range(137):
        c.block(px-.383,-.91,.053,11.726,4.264+j*.084,.077,'abrick' if j%5 else 'abrick2')
    for j in range(3):honeybench(c,6.5,.972-j*1.837)
    honeybench(c,11.142,-2.584,pi/2,1.848)
    c.grow(px-.939,3.97,Z,2.112,49)
    c.lamp(7.21,-.179,7.646,7.988,7.118,476)
    c.lamp(10.323,2.968,4.024,3.025,1.217,119,(.956,.984,1.))
def fu(c):
    b=c.b;a=c.a;l=c.l;w=c.w
    c.floor('agloss',.914)
    c.clerestory(a(-17.929,-w),a(-17.929,w),Z,17.522,9,8,True)
    c.corridor(1,-17.918,l,4.092,4,False)
    c.end(l-.132,0,8.17)
    c.block(0,-6.778,2*l-1.8,2.12,Z,17.634,'abrick2')
    rng=random.Random(111)
    for j in range(160):
        z=j*.109+Z
        c.block(0,-5.655,2*l-1.826,.163,z,.099,rng.choice(['abrick','abrick','abrick1','abrick2']))
        if j%6==0:c.block(1.672,-5.565,.016,.018,z,.61,'agrain')
    c.block(-6.754,-5.379,22.11,.609,2.574,.487,'ariser')
    c.block(-7.951,-5.132,19.653,.136,2.513,.083,'ateak2')
    for j in range(12):
        c.block(-11.367,-5.109,.711,.12,.21+j*.174,.09,'abrick1')
    for j in range(4):cooler(c,-11.04+j*1.051,-4.852)
    for x in [-16.163,-15.492,-14.821,-14.15]:
        c.block(x,-4.733,.64,.521,.601,.052,'ametal')
        c.block(x,-4.994,.64,.071,.63,.586,'ametal')
        for y in [-4.964,-4.567]:b.cyl(a(x,y),.029,.188,.43,'astair',7)
    # Slots in the suspended ceiling align with the real transverse ribs.
    for i in range(14):
        y=-5.52+i*.713
        c.block(-9.283,y,15.831,.295,16.881,.125,'agrid')
        c.block(-9.283,y+.338,15.831,.358,17.04,.092,'abase')
    for j in range(2):c.block(-9.283,-4.173+6.819*j,15.86,.071,16.832,.209,'ametal')
    c.block(-8.734,2.139,12.721,3.847,Z,.294,'astair')
    c.block(-8.734,2.139,12.552,3.627,Z+.294,.034,'asoil')
    for i in range(18):
        x=-14.378+.658*i;y=rng.uniform(.803,3.392)
        c.grow(x,y,Z+.294,1.141+rng.random()**2*2.633,38+i,False)
    for i in range(10):
        c.block(-10.206+i*.691,-4.426,.096,3.256,Z,.01,'apolish')
    c.block(-14.641,-1.87,6.117,5.789,Z,.017,'agloss')
    for i in range(20):
        c.block(-10.321,-4.067+i*.33,14.424,.015,Z+.019,.002,'afelt')
    c.lamp(-7.41,-1.49,11.983,7.14,6.16,167,(.837,.892,1.))
    c.lamp(-6.42,-4.019,2.471,3.57,1.147,23)
    spiral(c);hexroom(c)

def guang(c):
    a=c.a;b=c.b;l=c.l;w=c.w
    c.floor('apolish2',.751,True)
    c.corridor(-1,-l,l,3.131)
    c.corridor(1,-l,l,3.183)
    for s in [-1,1]:c.end(s*(l-.123),0,6.449)
    # The second flight continues to the far end instead of crossing the first landing.
    for j in range(4):
        z=Z+FLOOR*j
        if j<3:
            x0=[-5.341,6.388,-17.07,-5.341][j]
            x1=[3.61,15.339,-8.119,3.61][j]
            c.flight(x0,.12,x1,FLOOR,2.269,z,27,False,'ariser')
            x=[4.996,16.725,-6.73,4.996][j]
            c.block(x,0,2.892,6.724,z+FLOOR-.21,.211,'aframe')
            for j0 in [-1,1]:
                c.rail(a(x+1.316*j0,1.299,z+FLOOR),a(x+1.316*j0,3.116,z+FLOOR))
                c.rail(a(x+1.316*j0,-3.116,z+FLOOR),a(x+1.316*j0,-1.061,z+FLOOR))
            c.block(x,0,1.641,.097,z+FLOOR-.259,.057,'astrip')
        for x in [21.366,-18.484]:
            c.block(x,0,2.176,6.568,z+FLOOR-.447,.442,'aframe')
            if j<3:
                for s in [-1,1]:
                    c.rail(a(x+s,-3.212,z+FLOOR),a(x+s,3.212,z+FLOOR))
    for x,w0 in [(-4.516,11.717),(13.325,5.783)]:
        c.block(x,3.991,w0,1.394,Z,15.919,'agrid')
        for j in range(131):
            c.block(x,3.276,w0,.108,Z+.1183*j,.093,'aedge' if j%2 else 'apolish')
        for x1 in np.arange(x-w0/2,x+w0/2,2.831):c.block(x1,3.194,.044,.041,Z,14.079,'atrim')
    for j in range(4):
        c.block(4.053,-6.259,.173,1.923,Z+j*FLOOR,3.087,'aframe')
        c.block(4.224,-6.136,.172,1.733,Z+j*FLOOR+.271,1.956,'adarkglass')
        c.block(4.138,-5.606,.11,3.996,Z+j*FLOOR+.274,1.92,'awhite')
    for x in [-9.46,4.629]:
        c.grow(x,2.918,Z,2.484,24 if x<0 else 45)
    for x in [-11.621,-2.145,7.621,15.024]:
        c.lamp(x,.039,7.28,8.431,3.426,456)
        c.block(x,-2.951,.36,.068,2.788,.189,'asignal')
    c.lamp(-5.898,-5.369,2.981,14.547,1.84,118)
def hua(c):
    # Honor wall panels are anonymous reliefs. No real portrait or text is synthesized.
    a=c.a;b=c.b;w=c.w;l=c.l
    c.floor('apolish')
    c.clerestory(a(-l,-10.318),a(l,-10.318),Z,12.073,16,6,True)
    c.corridor(1,-l,l,4.481,3)
    c.end(-l+.115,-2.,14.123,3)
    c.block(0,0,2*l,2*w,12.377,5.18,'aframe')
    from hua_foyer import foyer
    foyer(c,Z)
    for j in range(36):c.block(6.546,-10.171+j*.427,11.574,.083,11.983,.329,'agrid')
    for j in range(17):c.block(1.38+j*.651,-2.714,.086,15.317,12.107,.213,'astair2')
    for y in np.arange(-8.77,4.3,2.784):
        for x in [2.412,7.327,10.871]:
            b.cyl(a(x,y),.137,11.87,.326,'ametal',12)
            b.cyl(a(x,y),.116,11.85,.029,'astrip',12)
    c.lamp(2.624,-2.906,11.669,13.451,11.51,1124)
    c.lamp(9.95,-2.417,11.707,4.318,12.07,776)

# Viewpoints are intentionally tied to the local hall axis.
def views(camera):
    plan=[
        ('D','125 德楼 · 中庭',(-11.932,-.172,1.72),(1.74,-.049,7.04),16.413),
        ('D','126 德楼 · 跨廊',(-4.11,3.911,10.18),(1.593,.617,7.189),19.12),
        ('E','127 迩楼 · 台阶街道',(-12.515,2.009,1.652),(-2.683,-1.171,4.111),18.911),
        ('E','128 迩楼 · 交流空间',(6.021,2.44,5.828),(-4.177,-1.183,3.821),22.13),
        ('F','129 复楼 · 螺旋楼梯',(-3.216,-1.733,1.699),(-13.527,-1.637,4.741),17.714),
        ('F','130 复楼 · 蜂巢候车区',(.483,-.593,1.659),(9.451,.751,2.042),23.465),
        ('F','131 复楼 · 木凳',(3.524,3.194,1.126),(6.771,-.314,.691),30.241),
        ('F','132 复楼 · 回旋',(-10.355,-4.191,11.647),(-12.93,-1.623,5.159),16.163),
        ('G','133 广楼 · 木阶',(-8.354,.116,1.707),(2.15,.162,2.695),17.971),
        ('G','134 广楼 · 二层',(4.588,-.831,5.851),(-2.13,1.023,3.222),23.719),
        ('H','135 华楼 · 挑高大厅',(-3.876,-2.01,1.747),(8.591,-2.887,4.132),23.16),
        ('H','136 华楼 · 沿廊展板',(.751,4.729,5.947),(9.043,-4.316,4.241),23.144)]
    for k,name,p,q,v in plan:
        i=next(i for i,o in HALLS.items() if o==k)
        a=axis_for(i)
        cam=camera(name,a(*p),a(*q),0,v)
        cam.data.clip_start=.103
        cam['依据']='G1 · 34至39 / 仅重构可见公共空间，尺寸与布局为推测。'
