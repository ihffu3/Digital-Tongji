"""Central Avenue crossing, from G1/31–32 and JT1/JT3 obliques.

Measured image edges constrain the aperture, sill, blade pitch and depth of
the occupied box. Glazing build-ups, the upper service space and details of
the secondary steelwork are interpretive. See match_ring.py and ring_pose.json.
"""
from facade import *

palette("""
rxskin=d9d6d1 rxcrown=f4f1e5 rxwhite=e2e3df rxrail=777e89
rxframe=3a424e rxband=828794 rxinside=364354 rxseal=1c2529
rxwood=764e46 rxbronze=79554b rxlight=956a5c rxdark=543d38
rxglass=789ab8 rxskyglass=88a4bf rxwarmglass=745b5c rxsootglass=334150
rxsilver=c0c4c7 rxflute=9babb9 rxsoffit=646e79 rxchannel=5f6977 rxcable=d1d5d4
rxpost=848e9b rxfin=bbbec4 rxcedar=664237 rxmesh=828892
starteal=0e727b starcarmine=b62c36 starsilver=d4d6d7 nightlight=ffe3ae
""")
Z=RING_BASE
H=RING_SPAN
R=RING_RADIUS
C=STAR.c
T=STAR.t
BAYS=RING_COUNT
W,L=22.50,28.25
SECTOR=2*pi/BAYS

def polar(rad,j,z=None):
    return STAR(rad*sin(j*SECTOR),rad*cos(j*SECTOR),z)

def hoop(b,lo,hi,z,h,m,n=208):
    b.solid(ring(C,hi,hi-lo,n),z,h,m)

def clerestory(b,detail):
    # Draw the curtain with individual planar panes. The frames line up with
    # the standing fins. The major diagonal cables sit *behind* the glass.
    lower=Z+RING_SILL
    head=Z+RING_UPPER
    top=Z+H
    hoop(b,R-.154,R+.22,Z-.218,.11,'rxband')
    hoop(b,R-.089,R+.24,Z-.108,.396,'rxskin')
    hoop(b,R-.11,R+.17,Z+.279,.084,'rxsilver')
    hoop(b,R-.13,R+.23,Z+.363,RING_SILL-.363,'rxframe')
    hoop(b,R-.172,R+.38,head-.098,.163,'rxwhite')
    hoop(b,R-.218,R+.22,head+.063,.263,'rxcrown')
    hoop(b,R-.119,R+.48,top-.394,.397,'rxwhite')
    hoop(b,R-.218,R+.556,top-.047,.095,'rxcrown')
    # Upper zone. White fins stand proud of a wall of pale, recessed cassettes.
    hoop(b,R+.23,R+.407,head+.247,top-head-.51,'rxskin')
    hoop(b,R-.079,R+.099,lower+.886,.059,'rxframe')
    hoop(b,R+.22,R+.346,lower+4.74,.04,'rxsilver')
    for j in range(BAYS):
        a,b1=polar(R-.084,j),polar(R-.084,j+1)
        glass='rxskyglass' if j%13 in (0,2,5,8,9) else 'rxglass'
        b.face([(*a,lower),(*b1,lower),(*b1,head-.091),(*a,head-.091)],glass)
        t=T+pi/2-j*SECTOR
        b.block(polar(R-.053,j),.228,.061,lower-.094,head-lower+.18,'rxframe',t)
        b.block(polar(R-.153,j),.029,.074,lower-.046,head-lower+.055,'rxrail',t)
        b.block(polar(R+.031,j),.488,.106,head+.292,top-head-.667,'rxfin',t)
        if not HI:continue
        detail.block(polar(R-.203,j),.051,.081,head+.289,top-head-.66,'rxwhite',t)
        for off in (-.053,.053):
            detail.block(shift(polar(R-.1,j),off,t+pi/2),.02,.014,lower,head-lower-.03,'rxseal',t)
        if (j%13 in (10,11,12,0)) or j%13 in (3,4,5,6):
            for row in range(9):
                u=head-.165-.091*row
                detail.band(a,b1,.133,u,.035,'rxmesh',.024,-.072)
        if j%13 in (3,10):
            # Separate cable planes, with short cylindrical turnbuckles and
            # couplings. The braces lie inside the glazing even at midspan.
            for s in (-1,1):
                radius=R+.273+s*.061
                e=polar(radius,j+.5-1.5*s,lower+.139)
                f=polar(radius,j+.5+1.5*s,head-.138)
                detail.rod(e,f,.027,'rxcable',9)
                for start,end in ((e,f),(f,e)):
                    detail.rod(start,lerp(start,end,.045),.074,'rxrail',10)
                    detail.rod(lerp(start,end,.045),lerp(start,end,.119),.048,'rxcable',10)
                    for part in (.046,.091,.118):
                        detail.rod(lerp(start,end,part),lerp(start,end,part+.006),.054,'rxframe',10)
        # Light support grid immediately inside the upper arc.
        if j%2==0:
            b.block(polar(R+1.02,j),.174,.155,lower,top-lower-.59,'rxpost',t)
            b.rod(polar(R+.38,j,head+.52),polar(R+1.02,j,top-.75),.048,'rxsilver',7)
            b.rod(polar(R+.348,j,top+.114),polar(R+2.64,j,top+.114),.073,'rxsilver',6)
    # Small bars on both sides of the pane make the lower transom legible
    # from a ground-level orbit without a second coincident glass layer.
    if HI:
        for dz in (lower-.025,lower+.941,head-.167):
            hoop(detail,R-.14,R-.085,dz,.028,'rxrail')

def soffit(b,detail,outer):
    # A ribbed metal deck spans the annulus. The illuminated stone trim
    # around the hole is physically separate from the dark soffit panels.
    b.solid(outer-circ(C,R,208),Z-.108,.112,'rxsoffit')
    if not HI:return
    for n in range(-9,10):
        x=RING_RIB*n
        edge=sqrt(max(0,R**2-x*x))
        for s in (-1,1):
            p=STAR(x,s*(L+edge)/2)
            for w,dz,h,m in ((.166,-.266,.183,'rxchannel'),(.226,-.288,.036,'rxflute')):
                detail.block(p,w,L-edge,dz+Z,h,m,T)
            if edge>6 and n%4==0:
                for j in (-1,1):
                    detail.rod(STAR(x,s*(edge+3.85),Z-.194),
                               STAR(x+2.324*j,s*edge,Z-.194),.058,'rxflute',5)
    for y in [-28.11,-26.48,-20.38,-14.21,-8.1,-1.99,1.99,8.1,14.21,20.38,26.48,28.11]:
        edge=sqrt(max(0,R**2-y*y))
        for s in (-1,1):
            p=STAR(s*(W+edge)/2,y)
            detail.block(p,W-edge,.182,Z-.323,.215,'rxpost',T)
            detail.block(p,W-edge,.268,Z-.351,.036,'rxflute',T)
    for y in np.arange(-28.18,28.21,.166):
        edge=sqrt(max(0,(R+.097)**2-y*y))
        for s in (-1,1):
            detail.block(STAR(s*(W+edge)/2,y),W-edge,.042,Z-.143,.04,'rxchannel',T)
    for s in (-1,1):
        for i in (-6,-4,-2,0,2,4,6):
            p=STAR(i*RING_RIB+1.237,s*23.97)
            detail.cyl(p,.187,Z-.206,.069,'rxseal',16)
            detail.cyl(p,.14,Z-.218,.019,'nightlight',16)
    hoop(detail,R-.066,R+.37,Z-.341,.098,'rxrail')
    hoop(detail,R+.31,R+.485,Z-.242,.213,'rxpost')

def elevation(b,detail,a,d):
    axis=Axis(a,angle(a,d));length=dist(a,d)
    # The upper and lower banks share a large-scale rhythm but the infill
    # positions differ (south elevation in JT3). Glass is inset from the lip.
    z0,z1,z2=Z+.31,Z+H*.49,Z+H-.43
    b.band(a,d,.296,z0,z2-z0,'rxsootglass',0,-.12)
    b.band(a,d,.742,Z-.116,.439,'rxwhite',.31,.016)
    b.band(a,d,.609,z1-.179,.37,'rxwhite',.48,.16)
    b.band(a,d,.62,z2-.038,.502,'rxwhite',.48,.162)
    n=round(length/1.506)
    dx=length/n
    for i in range(n):
        x=(i+.5)*dx
        m=('rxwood','rxbronze','rxlight','rxdark','rxbronze','rxwood','rxlight')[i%7]
        # Vertical blades, a shadow reveal, and two lines of bronze trim.
        b.block(axis(x,-.14),.801 if i%3 else .657,.294,z1+.175,z2-z1-.184,m,axis.t)
        b.block(axis(x-.468,-.13),.119,.23,z1+.162,z2-z1-.171,'rxsilver',axis.t)
        b.block(axis(x+.558,-.039),.293,.101,z1+.158,z2-z1-.198,'rxfin' if i%5 in (0,4) else 'rxwarmglass',axis.t)
        b.block(axis(x-.396,-.087),.532 if i%4 else .315,.203,z0,z1-z0-.139,m,axis.t)
        b.block(axis(x+.534,-.102),.063,.151,z0,z1-z0-.139,'rxrail',axis.t)
        if not HI:continue
        if i in (1,n-2):
            detail.block(axis(x,-.334),1.012,.041,z0+1.984,.791,'gold',axis.t)
            detail.block(axis(x,-.337),1.037,.049,z0+2.762,.103,'rxframe',axis.t)
        for j in range(3):
            detail.block(axis(x-.311+j*.281,-.299),.025,.025,z1+.213,z2-z1-.26,'rxcedar',axis.t)
        detail.block(axis(x-.671,-.206),.033,.021,z0,z1-z0-.18,'rxseal',axis.t)
    if HI:
        for h in (z0+.224,z0+1.192,z1+.226,z2-.194):
            detail.band(a,d,.108,h,.039,'rxseal',.02,.05)
        for u in np.arange(.6,length,.975):
            detail.block(axis(u,-.479),.017,.005,z1-.165,.337,'rxsilver',axis.t)
    # Exposed roof frame with continuous chords, posts and diagonal braces.
    n=max(3,round(length/4.16))
    dx=length/n
    top=Z+H
    for dist0 in (1.442,4.77):
        b.band(a,d,.172,top+.102,.193,'rxsilver',.01,-dist0)
    for j in range(n):
        x=j*dx
        b.block(axis(x,3.106),.16,3.484,top+.125,.18,'rxwhite',axis.t)
        b.rod(axis(x,1.46,top+.21),axis(x+dx/2,4.75,top+.21),.066,'rxsilver',6)
        b.rod(axis(x+dx/2,4.75,top+.21),axis(x+dx,1.46,top+.21),.066,'rxsilver',6)
        if HI:
            for v in (1.507,4.714):
                detail.block(axis(x,v),.165,.166,top-.014,.249,'rxrail',axis.t)
def supports(b,detail):
    for side in (-1,1):
        for sign in (-1,1):
            dx,dy=sign*18.71,side*22.378
            here=STAR(dx,dy)
            b.block(here,7.34,11.42,.043,Z-.043,'glass3',T)
            b.block(here,7.59,11.57,.067,.31,'basalt',T)
            for y in (-5.48,5.48):
                b.block(STAR(dx,dy+y),7.61,.371,.089,Z-.089,'rxrail',T)
            for j in (1,2):
                b.block(here,7.469,11.532,j*Z/3,.199,'rxsilver',T)
            for step in (-1,1):
                for i in range(-4,5):
                    b.block(STAR(dx+i*.776,dy+step*5.73),.082,.15,.253,Z-.277,'rxrail',T)
                for i in range(-6,7):
                    b.block(STAR(dx+step*3.698,dy+i*.84),.111,.072,.299,Z-.301,'iron',T)
            if HI:
                m='starteal' if sign<0 else 'starcarmine'
                b.block(STAR(dx-sign*.55,dy),8.601,11.871,2.46,.29,m,T)
                b.block(STAR(dx-sign*4.,dy),.317,11.01,.314,1.559,'slate',T)
                for k in range(-2,3):
                    b.block(STAR(dx-sign*4.17,dy+k*2.),.07,1.944,.719,.988,'frosted',T)
                    b.block(STAR(dx-sign*4.22,dy+k*2.),.039,1.781,1.546,.087,m,T)
                for k in (-5.,-1.,5.):
                    b.block(STAR(dx-sign*4.678,dy+k),.111,.133,.101,2.36,m,T)
            for off in (-4.781,4.781):
                detail.block(STAR(dx-sign*3.656,dy+off),.527,.527,.104,Z-.104,'rxpost',T)

def upper_links():
    for i in range(384792927,384792931):
        b=body(i)
        g=REG[i]['g']
        top=REG[i]['h']
        z=Z-.174
        b.solid(g,z,top-z-.21,'glass3','graphite')
        for a,d in edges(g,2.):
            screen(b,a,d,z+.33,top-z-.633,'glass3',2.,1,.092,.098,'rxpost')
            b.band(a,d,.305,z,.362,'rxsilver',.11,.079)
            if HI and dist(a,d)>12 and abs(sin(angle(a,d)-T))<.42:
                for h0 in np.linspace(z+.594,top-.496,9):
                    b.band(a,d,.348,h0,.105,'starsilver',.044,.261)
                axis=Axis(a,angle(a,d))
                for x in np.arange(.21,dist(a,d),2.988):
                    b.block(axis(x,-.298),.091,.183,z+.267,top-z-.549,'rxsilver',axis.t)
        cap(b,g,top,.21,.13,'zinc','tar',False)
        b.save()

def tree_lamps():
    for side in (-1,1):
        for y in (-27.12,-20.51,-13.84,-6.9,0.,6.71,13.43,20.5,27.1):
            yield STAR(side*9.77,y-.37,.23),STAR(side*10.56,y,6.15)

def star():
    b=body(7099861)
    trim=Body('仰望星空 · 玻璃压条、通风百叶与钢索',TEACH)
    outer=STAR.r(0,0,W*2,L*2)
    slot=circ(C,R,208)
    b.solid(outer-slot,Z,.386,'rxrail','slate')
    # Upper roof, the annular soffit below, and the clear aperture are all
    # independent meshes. Do not fill the glass with an opaque extruded box.
    deck=outer.buffer(.22,join_style=2)-slot
    b.solid(deck,Z+H-.432,.436,'rxsoffit','graphite')
    for a,d in edges(outer):
        elevation(b,trim,a,d)
    clerestory(b,trim)
    supports(b,trim)
    soff=Body('仰望星空 · 檐下格栅、槽板与灯具',TEACH)
    soffit(b,soff,outer)
    for j in range(-9,10):
        x=j*RING_RIB
        edge=sqrt(max(0,(R+.102)**2-x*x))
        for s in (-1,1):
            b.block(STAR(x,s*(L+edge)/2),.084,L-edge,Z+H+.004,.054,'rxpost',T)
    for pos,aim in tree_lamps():
        b.cyl(pos[:2],.177,.113,.078,'rxrail',16)
        b.cyl(pos[:2],.132,.191,.009,'nightlight',16)
        if HI:
            b.solid(ring(pos[:2],.169,.016,24),.191,.031,'rxframe')
    b.save()
    if HI:
        trim.save();soff.save()
    upper_links()

def ring_views(cam):
    from mathutils import Matrix,Vector
    from plan import circle,DIAL_STATION,station,spine
    # Exact fitted orientations. Keep roll, including the slight image slope.
    for n,title,depth in [(413,'仰望星空 · 仰拍对照',18.42),(414,'中央大道 · 从车道望向环廊',25.38),(415,'仰望星空 · 环岛航拍对照',85.75)]:
        data=RING_DATA['views'][str(n)]
        eye=Vector(data['eye'])
        rot=Matrix(data['rotation'])
        obj=cam(str(n)+' '+title,eye,eye+rot@Vector((0.,0.,-depth)),0,data['lens'])
        if obj:
            obj.rotation_euler=rot.to_euler()
            obj.data.clip_start=.067
            obj['对照']=data['source']
    a=Axis(circle,T)
    cam('416 环岛 · 五角花坛',a(-7.89,-47.128,30.941),a(.23,.49,1.617),0,36.74)
    cam('417 环廊 · 格栅与斜撑',STAR(-6.587,4.49,12.039),STAR(3.371,15.036,17.18),0,31.52)
    dial=station(spine,DIAL_STATION)
    obj=cam('418 星空 · 星纹铸饰',dial(-1.252,-.699,.744),dial(-.071,-.041,.0737),0,38.21)
    if obj:obj.data.clip_start=.055
    cam('419 中央大道 · 夜色与灯影',STAR(-7.639,-9.69,1.634),STAR(.183,4.517,9.333),0,17.35)
    cam('420 环廊 · 屋架与圆心',STAR(-31.14,-56.42,83.919),STAR(.017,-1.74,17.456),0,29.14)

if __name__=='__main__':
    star()
    print(stats)
