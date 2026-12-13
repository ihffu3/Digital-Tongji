"""艺嘉楼 • public exterior and visible interior spaces.
Horizontal dimensions estimated from the roof plan, level plans and sections
published by TJAD, Y2. All module positions in the site's oblique local grid.
Not a construction model. Vertical circulation and furniture are illustrative.
"""
from facade import *
from scatter import cloud,oval
from planted import yj as a,yj_hole
palette("""
yijiafin=e7e5e0 yijfrit=819198 yijglass=638592 yijglassrail=a6cbd5 yijshadow=273136 yijwall=d5d1c4
yijcream=eee9df yijwarm=e9dbc6 yijblind=d8c9b8 yijceiling=ebe2cd yijlight=fff3d9 yijsign=ee4e45
yjwood=bb8858 yjmetal=363637 yjwood2=ac693d yjtrim=939393 yjblade=e3ddcb yjstage=a36d4a
yjleaf0=68733e yjleaf1=849a4c yjleaf2=97a045 yjleaf3=485e2e yjcarpet=937e66 yjtheatre=4a3f39
yjseat=71352a yjseat2=8d4036 yjseat3=9c483d yjseat4=6e6a60 yjseat5=c0865c
""")
GROUP=TEACH+'/艺嘉楼 · 活动中心与礼堂'
t=a.t
mod=2.1
z0=.185
levels=(z0,4.57,11.14,14.91,18.99,23.08,27.15,31.26,35.47,39.76)
basement=-5.18
def slab(b,x1,y1,x2,y2,h,th,m):
    b.block(a((x1+x2)*.5,(y1+y2)*.5),abs(x2-x1),abs(y2-y1),h,th,m,t)
def area(x1,y1,x2,y2):
    return a.r((x1+x2)*.5,(y1+y2)*.5,abs(x2-x1),abs(y2-y1))
def bpart(name,what):
    return Body('艺嘉 · '+name,GROUP,{'隶属':'1456310339','参照':'Y2 • '+what,'说明':'参照设计团队公开平立剖和照片估绘，非施工数据'})
def face(b,p,q,bot,top,m):
    b.face([(*p,bot),(*q,bot),(*q,top),(*p,top)],m)
def curtain(b,p,q,z,top,style='ground',pitch=mod,blinds=False):
    if not HI:
        b.band(p,q,.085,z,top-z,'glass2')
        return
    lng=dist(p,q);n=max(1,round(lng/pitch));unit=lng/n
    u=Axis(p,angle(p,q))
    tower=style=='tower';base=style=='ground';rail=style=='rail';atrium=style=='atrium'
    frame='yijshadow'
    # Unitised glass, spandrels, slim opening lights and mullion returns.
    side=.048 if tower else .052 if rail else .068
    d=.153 if tower else .088 if rail else .199
    rng=random.Random(round(1000*(p[0]+p[1]+z)))
    for j in range(n):
        l=unit*j;r=unit*(j+1);x=(l+r)*.5
        for f in ([l] if j<n-1 else [l,r]):
            b.block(u(f,0),side,d,z,top-z,frame,u.t)
        cap=top if rail or base or atrium else top-.955
        if cap<top:
            b.band(u(l,0),u(r,0),.082,cap,top-cap,'yijfrit',-.012)
            b.band(u(l,0),u(r,0),d,cap-.042,.056,frame)
        if rail:
            face(b,u(l,0),u(r,0),z,top,'yijglassrail')
            continue
        face(b,u(l,0),u(r,0),z,cap,'yijglass')
        if not base and not atrium and unit>1.4:
            split=l+unit*.687
            b.block(u(split,0),.046,d*.656,z,cap-z,frame,u.t)
            for zp in ([z+.83,cap-.66] if cap-z>2.26 else [z+.75]):
                b.band(u(split,0),u(r,0),.129,zp,.046,frame)
        if base:
            b.band(u(l,0),u(r,0),d*.908,z+min(3.04,(top-z)*.781),.068,frame)
        if blinds and rng.random()<.316:
            drop=(cap-z)*rng.uniform(.12,.921)
            b.band(u(l,.264),u(r,.264),.038,cap-drop,drop,'yijblind',-.162)
            b.band(u(l,.264),u(r,.264),.064,cap-drop,.046,'metal',-.152)
    for zp in (z,top-.059):b.band(p,q,d,zp,.059,frame if not rail else 'steel')
def blades(b,p,q,bot,top,n=None,deep=1.414,joints=()):
    span=dist(p,q)
    n=n or round(span/mod)
    thick=.235
    deep*=.755
    # All precast blade walls parallel to the same 45 degree diagonal.
    for j in range(n):
        c=lerp(p,q,(j+.5)/n)
        band=[bot]+[h for h in joints if bot+.07<h<top-.07]+[top]
        for low,high in zip(band,band[1:]):
            b.block(c,deep,thick,low,high-low-.016,'yijiafin',t-pi/4)
            if HI:
                for si in [-1,1]:
                    end=shift(c,si*(deep/2-.028),t-pi/4)
                    b.block(end,.074,thick+.019,low+.025,high-low-.066,'yijcream',t-pi/4)
            if high<top:b.block(c,deep-.052,thick-.022,high-.016,.017,'concrete',t-pi/4)
def grids(b,g,z,base,width,depth,spacing,m,dual=False):
    shape=rotate(g,-t*180/pi,(a.c[0],a.c[1]))
    shape=translate(shape,-a.c[0],-a.c[1])
    x0,y0,x1,y1=shape.bounds
    for sg in ([-1,1] if dual else [-1]):
        for f in np.arange(y0-(x1-x0),y1+(x1-x0)+.1,spacing):
            line=LineString([(x0,f),(x1,f+sg*(x1-x0))])
            for q in lines(shape.intersection(line)):
                l,r=q.coords[0],q.coords[-1]
                if dist(l,r)>.145:b.band(a(*l),a(*r),width,z+base,depth,m)
def inclined(b,p,q,width,thickness,m):
    # a sloping plank specified at the upper face
    axis=angle(p,q)
    pts=[(*shift(v[:2],w,axis+pi/2),v[2]) for v,w in [(p,-width/2),(q,-width/2),(q,width/2),(p,width/2)]]
    b.batch(pts+[(x,y,z-thickness) for x,y,z in pts],
        [(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],m)
def railing(b,p,q,kind='iron'):
    if kind=='wall':
        inclined(b,(*p[:2],p[2]+.901),(*q[:2],q[2]+.901),.162,.952,'stone')
    else:
        inclined(b,(*p[:2],p[2]+.092),(*q[:2],q[2]+.092),.091,.094,'yjmetal')
    n=max(1,round(dist(p,q)/(.145 if kind=='iron' else 1.58)))
    for j in range(n+1):
        u=lerp(p,q,j/n)
        b.block(u[:2],.024,.028,u[2],1.113,'yjmetal',t)
    inclined(b,(*p[:2],p[2]+1.117),(*q[:2],q[2]+1.117),.076,.065,'yjwood')
def entrypanels(b,p,q,z,h=3.06,n=3):
    u=Axis(p,angle(p,q));span=dist(p,q)/n
    for j in range(n):
        x=(j+.5)*span
        b.block(u(x,0),span,.119,z+h-.21,.188,'yijshadow',u.t)
        for s in [-1,1]:
            b.block(u(x+s*.017,-.026),.029,.071,z,h-.128,'steel',u.t)
            b.block(u(x+s*.132,-.152),.035,.028,z+.623,1.284,'metal',u.t)
            for dz in [.68,1.86]:b.block(u(x+s*.132,-.099),.034,.128,z+dz,.037,'metal',u.t)
        b.block(u(x,-.114),span-.062,.013,z+1.117,.053,'yijsign',u.t)
def grade(b):
    plaza=area(-39.8,-47.89,40.04,46.99)
    podium=area(-36.75,-42,36.75,42)
    hole=yj_hole|area(-3.54,-33.38,29.04,10.36)
    b.solid(plaza-hole,.071,z0-.071,'concrete','paving',False)
    # Granite and darker saw-cut strips at the entrances
    for i in range(-21,22):
        strip=area(i*2.1-.231,-47.82,i*2.1+.231,46.97)&plaza
        b.plane((strip-hole)-area(-32,-37,29,35),z0+.001,'paving2')
    hole=yj_hole
    b.solid(hole,basement-.313,.313,'concrete','apron')
    wall=(hole.buffer(.178,join_style=2)-hole)-area(6.21,-33.77,32.24,-25.15)
    b.solid(wall,basement,z0-basement,'stone','cement')
    for p,q in [(a(6.30,-46.29),a(31.56,-46.29)),(a(31.59,-46.29),a(31.59,-38.7))]:
        b.band(p,q,.233,z0,.316,'stone')
        curtain(b,p,q,z0+.298,z0+1.138,'rail',1.55)
    slab(b,28.86,-38.75,32.5,-38.45,basement,z0-basement,'limestone')
    slab(b,31.83,-38.54,32.46,-19.15,basement,z0-basement,'limestone')
    # A sunken foyer, with two runs of 16 treads and a resting platform.
    for i in range(32):
        rise=(z0-basement)/32
        x=6.29+i*.302+1.521*(i>=16)
        w=.302+1.521*(i==15)
        slab(b,x,-46.2,x+w,-38.41,basement,(32-i)*rise,'paving')
        slab(b,x+w-.037,-46.18,x+w,-38.43,basement+(32-i)*rise,.006,'zinc')
    for y in (-46.01,-42.29,-38.69):
        railing(b,a(6.31,y,z0),a(11.11,y,z0-16*rise))
        railing(b,a(11.11,y,z0-16*rise),a(12.65,y,z0-16*rise))
        railing(b,a(12.65,y,z0-16*rise),a(17.48,y,basement))
    if not HI:
        curtain(b,a(6.34,-38.59),a(28.95,-38.59),basement,4.04,'ground')
    # Public east colonnade and rising external ramp
    inclined(b,a(30.32,12.11,z0+.007),a(30.32,-35.75,4.57),2.74,.256,'concrete')
    railing(b,a(31.64,12.11,z0+.007),a(31.64,-35.75,4.57))
    slab(b,28.95,-39.31,31.78,-35.73,4.29,.28,'stone')
    return podium


def staircase(b,p,q,w,n,material='paving',rails=(1,-1),lounge=0):
    u=Axis(p[:2],angle(p,q))
    length=dist(p[:2],q[:2]);dz=(q[2]-p[2])/n
    for i in range(n):
        s=(i+.5)*length/n
        z=p[2]+dz*i
        b.block(u(s,0),length/n+.001,w,z-.186,dz+.186,material,u.t)
        b.block(u(i*length/n+.018,0),.034,w,z+dz,.009,'zinc',u.t)
    inclined(b,(*p[:2],p[2]-.071),(*q[:2],q[2]-.071),w,.258,'concrete')
    for side in rails:
        shift0=side*(w*.5-.046)
        railing(b,(*u(0,shift0),p[2]),(*u(length,shift0),q[2]))
    if lounge:
        v=Axis(u(0,w*.5+lounge*.5),u.t)
        for i in range(n//3):
            x=(i+.5)*length/n*3
            h=p[2]+(i+1)*dz*3
            b.block(v(x,0),length/n*3+.01,lounge,h-3*dz-.13,dz*3+.13,'concrete',v.t)
            b.block(v(x,0),length/n*3,lounge,h,.074,'yjwood',v.t)
            b.block(v(x-length/n*1.5,.01),.092,lounge-.09,h-.041,.043,'yijlight',v.t)
        inclined(b,(*v(0,0),p[2]-.033),(*v(length,0),q[2]-.033),lounge,.235,'concrete')
def ground(b,podium):
    foyer=area(-28.35,-36.22,-11.55,-21.)
    music=area(-28.35,-16.86,-10.11,12.6)
    hall=area(-3.54,-33.38,29.04,10.36)
    terrace=area(-7.5,16.75,4.96,25.54)
    ramp=area(28.828,-35.75,36.79,13.1)
    # Continuous overhang with openings for the tall spaces
    second=podium-foyer-music-hall-terrace-ramp
    roof=podium-foyer-hall-music-area(15.75,16.8,36.75,42)
    b.solid(second,4.044,.526,'yijwall','apron')
    b.solid(roof-area(-23.11,26.21,-7.43,33.54)-area(-15.68,25.46,3.67,33.25),10.631,.509,'yijwall','roof')
    grids(b,(second-area(-33.,-38.65,28.89,35.7)),4.044,-.327,.169,.336,2.1,'stone',True)
    for x in [-32,-11.01,-3.2,5.87,14.51,23.36,31.4]:
        for y in [-37.7,-20.9,12.2,31.37,39.18]:
            if y>32 and x>-9:continue
            if (x>29 and y<10) or hall.buffer(.341).contains(Point(a(x,y))):continue
            b.block(a(x,y),.691,.691,z0,4.42,'yijwall',t)
    ring=area(-31.91,-38.59,28.9,35.61)
    b.solid(ring-yj_hole-hall,z0-.022,.045,'cement','apron')
    for p,q in [(a(-31.91,-38.59),a(-10.25,-38.59)),(a(-4.2,-38.59),a(6.30,-38.59)),
                (a(28.9,10.21),a(31.52,10.21)),(a(31.52,10.21),a(31.52,35.61)),
                (a(31.52,35.61),a(0,35.61)),(a(-31.91,-20.99),a(-31.91,-38.59)),
                (a(-.01,35.61),a(-9.42,35.61))]:
        curtain(b,p,q,z0,4.061,'ground',1.767)
    for x1,y1,x2,y2 in [(-10.28,-38.61,-4.17,-31.1),(-31.96,-21,-28.26,35.6),
                (-36.42,-8.32,-31.88,41.36),(-31.9,35.58,-9.37,41.36),
                (-31.84,-21.12,-9.1,-20.9),(28.79,-25.468,29.,10.23)]:
        slab(b,x1,y1,x2,y2,z0,4.13,'limestone')
    entrypanels(b,a(-26.25,-38.69),a(-16.32,-38.69),z0+.02,3.,5)
    entrypanels(b,a(24.32,35.69),a(14.11,35.69),z0+.02,3.,5)
    # A free stair beneath the south skylight, adjacent to the music hall
    staircase(b,a(-29.6,-34.44,z0),a(-29.6,-24.93,4.57),2.501,26,rails=(1,-1))
    staircase(b,a(4.96,24.26,z0),a(-7.54,24.26,4.57),2.474,27,rails=(1,),lounge=5.702)
    staircase(b,a(-7.79,32.28,4.57),a(-23.1,32.28,11.14),2.46,39,rails=(1,),lounge=4.84)
    # Through the entrance glazing, the underside of the second floor and
    # alternating pressed metal strips are visible under the deep overhang.
    for j in range(32):
        x=-31.49+j*2.
        for g in lines(((second&ring)-music).intersection(LineString(a.pts((x,-38.65),(x,35.61))))):
            if g.length<2.:continue
            b.band(g.coords[0],g.coords[-1],.603,3.866,.174,'yjmetal' if j%2==0 else 'concrete')
            for s in np.arange(1.38,g.length-1.,3.61):
                b.block(g.interpolate(s).coords[0],.103,1.713,3.807,.06,'yijlight',t)
    # Screen walls, second-floor circulation and seats visible through cladding
    for p,q in edges(podium.buffer(-.697,join_style=2)):
        u=Axis(p,angle(p,q));length=dist(p,q)
        if abs(u.t-t)<.033:
            curtain(b,p,q,4.53,11.154,'podium')
        elif abs(u.t-t-pi/2)<.033:
            curtain(b,u(49.7,0),q,4.53,11.154,'podium')
            curtain(b,p,u(6.21,0),4.53,11.154,'podium')
        else:curtain(b,p,q,4.53,11.154,'podium')
    for p,q,bot,n in [
            (a(-36.75,-41.86),a(36.75,-41.86),4.061,35),
            (a(36.61,-42.),a(36.61,-37.81),4.061,2),
            (a(36.61,-37.8),a(36.61,14.7),z0,25),
            (a(36.61,14.7),a(36.61,42.),4.061,13),
            (a(-36.61,-42.),a(-36.61,-10.5),4.061,15),
            (a(-36.61,-10.5),a(-36.61,42.),z0,25),
            (a(-36.75,41.86),a(-9.45,41.86),z0,13),
            (a(-9.45,41.86),a(36.75,41.86),4.061,22)]:
        blades(b,p,q,bot,11.27,n,1.217,(4.05,))
    for x in (-35.3,-34.32,34.35,35.41):
        slab(b,x-.171,-41.32,x+.171,41.4,10.14,.51,'stone')
    for j in range(24):
        slab(b,28.95,-36.41+j*2.1,36.67,-36.1+j*2.1,10.162,.487,'stone')
    for p,q in edges(foyer.buffer(.042,join_style=2)):
        if abs(abs(angle(p,q)-t)-pi/2)<.2 and dist(p,q)>15.19:continue
        railing(b,(*p,4.57),(*q,4.57),'wall')
    for x in [-28.41,-11.57]:
        railing(b,a(x,-36.23,4.57),a(x,-21.03,4.57),'wall')
    for j in range(8):
        b.block(a(-20.,-35.41+j*2.1),17.51,.317,10.32,.8,'stone',t)
    b.plane(foyer.buffer(.1),11.21,'yijglass')
    grids(b,foyer,11.21,.022,.118,.153,1.936,'steel',True)
    parapet(b,foyer.buffer(.28,join_style=2),11.14,.432,.196,'yijcream')
    pergola=(podium-area(-36.75,16.8,15.75,42)-area(15.75,14.36,36.76,42)-foyer
             -area(-32.38,-21.05,-10.24,13.42)-area(-3.9,-37.8,29.7,13.24))
    grids(b,pergola,11.14,.124,.223,.22,2.12,'yijcream')
    parapet(b,podium,11.14,.341,.207,'yijiafin')
    # The recessed NE plant deck behind the lower structure
    mech=area(15.791,15.02,36.64,41.99)
    b.solid(mech,9.382,.396,'yijcream','tar')
    rooftop(b,mech,9.8,348,'school')
    for x in [17.5,20.2,22.9,25.6,28.3]:
        for y in [25.,28.1,31.2,34.3]:
            b.block(a(x,y),2.3,2.26,9.82,1.091,'slate',t)
            b.cyl(a(x,y),.851,10.911,.114,'zinc',24)
            b.cyl(a(x,y),.737,11.025,.035,'iron',24)
            for f in range(3):
                b.block(a(x,y),1.392,.192,11.061,.054,'metal',t+f*pi/3)
    # Visible local volume of an ancillary music room
    if not HI:b.solid(music,z0,10.87,'yijwall')
    for y in np.arange(-17.,13.,2.1):
        b.block(a(-28.51,y),.411,.272,z0,10.621,'concrete',t)


def tower(b):
    shell=area(-36.75,16.8,15.75,42)
    court=area(-15.83,25.2,3.78,33.46)
    well=area(-15.63,25.52,3.67,33.18)
    low=area(-24.28,25.56,-9.47,33.91)
    core=area(-28.42,25.25,-17.86,33.34)
    perimeter=shell.buffer(-.697,join_style=2)
    beams=(-36.31,-30.12,-23.86,-17.53,-11.26,-4.96,1.19,7.75,15.016)
    for x in beams:
        for y in [17.94,24.98,33.74,40.92]:
            b.block(a(x,y),.328,.833,11.14,27.12,'yijwall',t+pi/4)
    for p,q in edges(shell):
        n=round(dist(p,q)/2.1)
        centre=Axis(p,angle(p,q))
        blades(b,centre(0,.134),centre(dist(p,q),.134),11.14,40.,n,1.292,levels[3:9])
    for k in range(2,9):
        z,top=levels[k:k+2]
        for p,q in edges(perimeter):
            curtain(b,p,q,z,top,'tower',blinds=True)
        void=well
        if k==2:
            void=well|low
            # Access cut in the top of the stairs
            b.solid(void-area(-23.1,26.23,-7.43,33.55)-well,10.73,.41,'concrete')
        if k<8 and k!=2:b.solid(perimeter.buffer(.034,join_style=2)-void,z-.366,.366,'yijwall','apron')
        for p,q in edges(well):
            if k>=5:curtain(b,p,q,z,top,'atrium',1.327)
            else:
                gap=union([area(-13.78,24.,-10.89,26.33),area(-7.11,24.,-4.04,26.33),
                        area(-9.46,32.43,-6.51,34.34),area(-12.45,32.43,-9.49,34.34)])
                for seg in lines(LineString([p,q])-gap):
                    railing(b,(*seg.coords[0],z),(*seg.coords[-1],z),'wall')
                b.band(p,q,.211,top-.822,.541,'stone')
        if k>=8:continue
        # Opaque lift core, recessed partitions, strips of light and visible blinds.
        slab(b,-28.28,25.31,-17.33,33.453,z,top-z,'stone')
        for j in range(3):
            cx=-25.94+j*2.904
            slab(b,cx-.784,25.29,cx+.784,25.09,z,2.584,'graphite')
            for s in [-1,1]:b.block(a(cx+s*.353,25.046),.698,.104,z+.038,2.395,'zinc',t)
        for y in [23.14,35.663]:
            for x in [-32.781,-24.378,-15.982,-7.58,.836,9.144]:
                b.block(a(x,y),7.141,.119,z,top-z-.13,'yijwarm' if k%3==0 else 'yijwall',t)
                b.block(a(x+3.976,y),.904,.139,z,2.357,'yjwood',t)
                b.block(a(x+3.976,y),.908,.151,z+2.358,top-z-2.46,'yijwall',t)
        for x in np.arange(-28.33,14.37,8.4):
            for y in [20.34,38.36]:
                b.block(a(x,y),.123,5.974,z,top-z-.18,'yijcream',t)
        for j in range(17):
            x=-34.1+j*2.91
            for u,y in enumerate((20.216,24.32,34.47,38.822)):
                if k in [5,6] and u==3 and j<5:continue
                b.block(a(x,y),2.331,.131,top-.526,.151,'yijlight' if (j+u+5*k)%13 not in (6,7,8) else 'metal',t)
                if u in (0,3) and k<7:
                    b.block(a(x,y+.329),1.942,.795,z+.735,.068,'yijblind',t)
                    for si in [-1,1]:b.block(a(x+.868*si,y+.316),.056,.69,z,.741,'steel',t)
    # Sloping cross-bridges and a high central garden. East court is open at top.
    for k in (2,3):
        z,top=levels[k:k+2]
        start=(-12.34 if k==2 else -5.54,25.286)
        end=(-7.91 if k==2 else -10.91,33.315)
        inclined(b,a(*start,z),a(*end,top),2.226,.411,'stone')
        for s in [-1,1]:
            railing(b,a(start[0]+s*1.13,start[1],z),a(end[0]+s*1.13,end[1],top),'wall')
    ceiling=perimeter-(well|core)

    b.solid(ceiling,37.061,.32,'concrete','apron')
    b.solid(core,35.14,5.81,'yijcream','roof')
    parapet(b,core,40.95,.295,.207,'trim')
    for x in [-26.9,-24.06,-20.49]:
        b.block(a(x,29.211),2.004,4.621,40.962,.457,'trim',t)
    for p,q in edges(shell.buffer(-.479,join_style=2)):
        b.band(p,q,.66,39.527,.47,'yijcream')
        b.band(p,q,.3,37.22,.78,'stone')
    grids(b,ceiling,39.43,0,.244,.491,2.09,'yijcream')
    for y in [25.,33.66]:
        b.block(a(-10.36,y),51.4,.381,39.51,.466,'yijcream',t)
    for x in [-16.67,4.54]:
        b.block(a(x,29.4),.358,8.68,39.51,.466,'yijcream',t)
    b.solid(well,22.71,.37,'yijwall','deck')
    return well
def flora(patches):
    # Roof planting shown as low sedum beds and ornamental grasses
    rng=random.Random(1463473)
    proto=Body('屋顶 · 混生草毯',GROUP)
    for i in range(74):
        d=rng.uniform(.012,.352);ang=rng.uniform(0,2*pi);c=shift((0,0),d,ang);ph=rng.uniform(0,2*pi)
        u=Axis(c,ph)
        h=rng.uniform(.08,.273)*(.82+.26*cos(ang))
        color=rng.choice(['yjleaf0','yjleaf1','yjleaf2','yjleaf3'])
        proto.face([u(-.012,-.014,0),u(.012,.014,0),u(.159,.064,h)],color,True)
    m=proto.save((0,0,0),True)
    points=[]
    for g,z in patches:
        x0,y0,x1,y1=g.bounds
        for x in np.arange(x0,x1,.356):
            for y in np.arange(y0,y1,.362):
                p=(x+rng.uniform(-.14,.14),y+rng.uniform(-.14,.14))
                if g.contains(Point(p)):
                    q=rng.uniform(.68,1.25)
                    points.append(((*p,z),rng.uniform(-pi,pi),(q,q,q)))
    cloud('艺嘉 · 屋面植被',GROUP,points,m,None,'屋顶')
def gardens(b,well):
    # roof of a partially sunken hall, music room, stage house, screen and slots
    west=area(-32.33,-21.,-10.24,13.28)
    east=area(-3.9,-37.8,29.7,13.24)
    music=area(-28.46,-16.85,-11.5,10.481)
    stage=area(-3.9,-9.3,29.71,8.34)|area(-3.9,-14.27,3.05,-8.84)|area(21.27,-14.29,29.71,-8.84)
    gardens=[]
    for part,cut in [(west,music),(east,area(-3.37,-33.32,28.98,10.11))]:
        b.solid(part-cut,11.136,3.45,'yijcream','roof')
        b.solid(part,14.50,.389,'yijcream','apron')
        parapet(b,part,14.889,.289,.204,'porcelain')
    b.solid(stage,14.889,2.748,'yijcream','concrete')
    parapet(b,stage,17.637,.259,.232,'yijiafin')
    for x,y,w,d in [(-29.98,-4.8,3.41,30.3),(-21.4,-19.162,13.44,3.083),
                    (12.84,-35.427,31.69,3.821),(27.24,-24.11,3.73,17.749),(12.8,10.58,31.964,3.311)]:
        slab(b,x-w*.5,y-d*.5,x+w*.5,y+d*.5,14.886,.51,'yijcream')
        for j in range(int(w/.29)):
            b.block(a(x-w*.5+j*.29,y),.157,d-.21,15.397,.253,'yijcream',t)
    # Field colors, raised edging, wood boardwalks and rooftop drainage strip
    for x1,y1,x2,y2 in [(-27.94,-16.34,-12.28,10.69),(-3.37,-32.62,24.84,-9.34)]:
        g=area(x1,y1,x2,y2)-stage.buffer(.093)
        b.solid(g,14.889,.116,'yjwood','deck')
        for j in np.arange(y1,y2,.216):
            for l in lines(g.intersection(LineString([a(x1,j),a(x2,j)]))):
                b.band(l.coords[0],l.coords[-1],.012,15.005,.007,'shadowwood')
    for x1,y1,x2,y2 in [(-26.82,-14.96,-13.48,-5.89),(-26.82,-4.79,-13.48,7.14),
                (-2.7,-31.55,5.441,-15.64),(6.54,-31.55,21.38,-19.97),(6.54,-18.83,19.97,-10.24),
                (22.42,-30.22,24.59,-15.68)]:
        g=area(x1,y1,x2,y2)
        b.solid(g,15.009,.112,'wood','mossroof')
        parapet(b,g,15.12,.148,.104,'stone')
        gardens.append((g.buffer(-.138),15.119))
    # Central courtyard with three skewed skylights, from Y2/25 and level six plan.
    middle=well.buffer(-.931,join_style=2)
    bed=middle-strip(a(-2.,33.33),a(-10.13,25.412),1.189)-strip(a(2.23,29.32),a(-14.81,29.32),1.039)
    b.solid(bed,23.081,.142,'stone','darklawn')
    gardens.append((bed,23.223))
    for x in [-11.93,-6.261,-.69]:
        rooflight(b,a(x,29.434),3.14,1.306,t-pi/4,23.179,'greenpane')
    if HI:flora(gardens)


def local_light(name,x,y,z,w,d,power,colour=(1.,.821,.693),tilt=0.):
    if not (HI and bpy):return
    lum=bpy.data.lights.new('艺嘉照明 · '+name,'AREA')
    lum.shape='RECTANGLE';lum.energy=power;lum.size=w;lum.size_y=d
    lum.spread=radians(139.);lum.color=colour;lum.use_custom_distance=True;lum.cutoff_distance=29.
    ob=bpy.data.objects.new(lum.name,lum)
    ob.rotation_euler=(tilt,0,t);ob.location=a(x,y,z)
    collection(GROUP+'/公共空间布光').objects.link(ob)
def seat_proto():
    b=Body('大礼堂 · 曲面座椅原型',GROUP)
    # Dark upholstered seat with a curved timber back rest and timber arm caps.
    b.block((0.,.022),.429,.39,.375,.1,'yjseat4')
    oval(b,(0.,.018,.472),(.216,.199,.047),'yjseat4',12,6)
    for k in range(-4,4):
        x1=k*.055;x2=x1+.055
        def pt(x,z):return (x,-.192+.63*x*x-.088*(z-.38),z)
        p1,p2,p3,p4=pt(x1,.354),pt(x2,.354),pt(x2,.918-.68*x2*x2),pt(x1,.918-.68*x1*x1)
        b.face([p1,p4,p3,p2],'yjwood')
        v=[(x,y+.068,z-.026) for x,y,z in (p1,p2,p3,p4)]
        b.face(v,'yjseat4');b.face([p3,p4,v[3],v[2]],'yjwood')
        if k==-4:b.face([p1,p4,v[3],v[0]],'yjwood')
        if k==3:b.face([p2,p3,v[2],v[1]],'yjwood')
    for s in [-1,1]:
        b.block((s*.231,-.036),.029,.171,.022,.558,'yjmetal')
        b.block((s*.226,-.033),.044,.427,.574,.049,'yjwood')
        b.block((s*.222,-.056),.065,.369,0.,.046,'yjmetal')
    return b.save((0,0,0),True)
def concert(b):
    """830-seat arrangement (row divisions estimated from Y2/33–35)."""
    x0=12.705
    # Retaining walls, shell and timber proscenium
    stage=area(-3.54,-33.38,29.04,10.36)
    b.solid(stage,basement-.31,.34,'concrete','yjcarpet')
    rim=stage-stage.buffer(-.219,join_style=2)
    void=area(6.299,-38.61,29.23,-25.441)
    b.solid(rim-void,basement,19.84,'yijwall')
    b.solid(rim&void,3.83,19.84+basement-3.83,'yijwall')
    slab(b,-3.29,-33.34,6.304,-31.13,basement+.032,9.466,'yjcarpet')
    slab(b,6.291,-33.34,28.71,-31.13,3.888,.43,'yjcarpet')
    slab(b,-3.54,-10.03,29.04,9.77,basement,1.761,'yjstage')
    slab(b,1.12,-9.64,24.35,9.58,-3.418,.04,'yjwood')
    for j in range(70):
        slab(b,1.12,-9.61+j*.27,24.35,-9.602+j*.27,-3.377,.008,'yjwood2')
    for s in (-1,1):
        x=x0+s*12.339
        b.block(a(x,-7.93),7.626,1.841,-3.374,16.42,'yijwall',t)
        b.block(a(x0+s*8.383,-7.474),.387,4.196,-3.373,7.983,'yjwood',t)
        b.block(a(x0+s*7.851,-4.62),.34,1.08,-3.37,8.92,'yjmetal',t)
        b.block(a(x0+s*8.176,-7.62),.047,2.16,-.975,1.969,'yjmetal',t)
        for j in range(11):
            b.block(a(x0+s*(8.757+j*.643),-8.878),.046,.17,-3.413,14.701,'yijcream',t)
        # faceted lateral acoustic panels and aisle doors
        for j in range(41):
            y=-33.+j*.58
            drop=3.697 if s>0 and y< -25.41 else -4.82
            b.block(a(x0+s*15.807,y),.33,.53,drop,11.693-drop,'yijcream',t+s*.131)
        for y,h in [(-10.327,-4.52),(-20.646,-.786),(-30.331,4.55)]:
            b.block(a(x0+s*15.502,y),.213,2.21,h,2.39,'yjwood',t)
            b.block(a(x0+s*15.39,y),.083,.529,h+2.57,.211,'yijlight',t)
    slab(b,4.26,-9.6,21.172,-5.34,4.596,.384,'yjwood')
    slab(b,4.26,-8.993,21.172,-6.814,4.97,8.16,'yijwall')
    for j in range(7):
        slab(b,4.26,-9.41+j*.63,21.172,-9.37+j*.63,4.51,.13,'yjwood2')
        b.block(a(x0-6.736+j*2.23,-4.717),.188,.48,3.562,.319,'yijlight',t)
    slab(b,1.0,-5.109,24.46,9.9,4.211,.76, 'yijshadow')
    for j in range(68):
        b.block(a(x0-9.149+j*.274,5.379+.17*cos(j*pi)),.356,.379,-3.35,8.97,'shadow',t+.144*sin(j))
    # Aisles follow concentric arcs centred beyond the stage.
    poses=[]
    for j in range(20):
        n=20 if j%4==0 else 21
        radius=37.72+j*.948+(j>=8)*1.37
        ground=-4.52+j*.354+max(0,j-7)*.151+(j>=8)*.33
        for k in range(-32,32):
            p=(k+.5)*.506;arc=p/radius
            y=26.23-radius*cos(arc)
            x=x0+radius*sin(arc)
            if x< -2.92 or x>28.37:continue
            deep=.978+1.387*(j==7)
            drop=ground-.491 if y< -24.742 and x>5.97 else basement+.028
            b.block(a(x,y-(deep-.978)*.48),.529,deep,drop,ground-drop,'yjwood2',t+arc)
            b.block(a(x,y-(deep-.978)*.48),.519,deep-.01,ground,.013,'yjcarpet',t+arc)
        for s in (-1,1):
            for k in range(n):
                p=.512*(k+.5)+(1.369 if k>=11 else 0.)
                arc=s*p/radius
                y=26.23-radius*cos(arc)
                x=x0+radius*sin(arc)
                poses.append((a(x,y,ground+.018),t+arc,(1.,1.,1.)))
            arc=s*6.326/radius
            x=x0+radius*sin(arc);y=26.23-radius*cos(arc)
            for step in [-1,0,1]:
                u=Axis(a(x,y),t+arc)
                high=ground+(.154 if j<7 else .238)*step
                b.block(u(0,-step*.307),1.193,.323,high-.466,.474,'yjcarpet',u.t)
            b.block(a(x,y),1.134,.051,ground+.009,.052,'yijlight',t+arc)

    # First and last rows are inferred, with nominal capacity as a constraint
    assert len(poses)==830,len(poses)
    mesh=seat_proto()
    cloud('艺嘉 · 大礼堂座席（排布估绘）',GROUP,poses,mesh,None,'礼堂')
    # Skylight-like coffered acoustic ceiling, catwalk and suspended luminaires
    grid=area(-3.41,-33.28,28.87,-7.718)
    b.solid(grid,11.784,.191,'yijwall','stone')
    b.plane(grid,11.763,'yijceiling',True)
    grids(b,grid,11.116,0,.267,.651,2.615,'stone',True)
    for y in (-30.83,-13.649):
        b.block(a(x0,y),32.1,1.331,7.437,.37,'yijshadow',t)
        for x in np.arange(-2.2,29.,3.57):
            b.block(a(x,y),.109,.153,7.816,3.835,'iron',t)
            b.cyl(a(x,y),.257,7.104,.376,'iron',12)
            b.cyl(a(x,y),.186,7.082,.034,'yijlight',12)
        balustrade(b,a(-3.2,y+.634),a(28.64,y+.634),7.823,.91,'graphite',1.102)
    for y in [-25.42,-17.862]:
        local_light('礼堂顶棚',x0,y,10.983,24.433,7.41,1964)
    local_light('舞台',x0,-8.72,4.137,13.,2.312,384,(1.,.891,.756),.463)
    local_light('台口补光',x0,-12.32,6.833,12.,2.159,1025,(1.,.848,.707),.65)
def yijia():
    b=body(1456310339)
    b.group=GROUP
    podium=grade(b)
    ground(b,podium);b.save()
    p=bpart('主楼 · 斜向挂板与玻璃中庭','06/21/23/25/41/43/62–69')
    well=tower(p);p.save()
    q=bpart('花园 · 屋面与采光','03/12/25/58')
    gardens(q,well);q.save()
    if HI:
        h=bpart('大礼堂 · 舞台与阶梯','28/33–35/59–61/67 • 排数为示意')
        concert(h);h.save()
        from recital import recital
        recital()
        from coffee import cafe
        cafe()
        local_light('南厅',-20.61,-29.,9.851,13.51,12.41,496,(.991,.938,.831))
        local_light('北厅',13.31,28.64,3.723,19.8,7.21,143)
        local_light('中庭上空',-6.51,29.24,37.12,14.836,5.161,2102,(.785,.865,.998))
        local_light('中庭天光',-6.12,29.21,22.662,14.681,4.856,666,(.915,.973,.997))
if __name__=='__main__':
    import weather
    yijia()
    print(stats)
