"""Roof profiles, shade structures, vents and grouped rooftop plant. All details approximate."""
from facade import *
palette("""
steelblue=526573 mullion=2b373e brisesoleil=8a9494 silverash=8c9295 purlin=66727b
topgrey=746c64 metalgrate=45525c atriumglass=384559 ventg=60696e pvstrip=253751
roofgrit=726e67 offwhite=d9d7cd flashed=b2b4b3 roofpanel=787371 roofwhite=c9ccc5 flashing=53555a
""")
def rooftop_grid(b,g,h,t=None,spacing=4.0,depth=.023):
    if not HI or g.area<90:return
    c,l,w,angle0=extent(g)
    a=Axis(c,angle0 if t==None else t)
    span=(l+w)*.52
    inset=g.buffer(-.46,join_style=2)
    if inset.is_empty:return
    # Expansion joints and flashing sit above the existing waterproofing layer.
    for axis in (a,Axis(c,a.t+pi/2)):
        for x in np.arange(-int(span/spacing)*spacing,span,spacing):
            if abs(x)<1.85:continue
            lines0=LineString([axis(x,-span),axis(x,span)]).intersection(inset)
            for line in lines(lines0):
                b.band(line.coords[0],line.coords[-1],.061,h,.012,'flashing')
    for p,q in edges(inset,.91):
        b.band(p,q,.112,h,depth,'metalgrate',.035)
def vent(b,c,t,z,l=4.6,w=1.54,height=1.25,fans=True):
    a=Axis(c,t)
    b.block(c,l+.34,w+.38,z,.13,'plinth',t)
    for x in (-1,1):b.block(a(x*l*.36,0),.19,w+.16,z+.13,.18,'metalgrate',t)
    b.block(c,l,w,z+.31,height-.43,'flashed',t)
    b.block(c,l+.03,w+.08,z+height-.12,.12,'chalk',t)
    if not HI:return
    for y in (-1,1):
        b.block(a(0,y*(w*.5+.016)),l-.21,.061,z+.42,height-.67,'metalgrate',t)
        for j in range(6):
            b.block(a(0,y*(w*.5+.051)),l-.13,.043,z+.41+j*(height-.625)/6,.035,'silver',t)
        for x in [-.33,0,.33]:b.block(a(l*x,y*(w*.5+.046)),.089,.085,z+.42,height-.62,'trim',t)
    if fans:
        for x in [-.268,.268]:
            q=a(x*l,0);r=min(l*.205,w*.363)
            b.cyl(q,r+.094,z+height,.082,'silver',14)
            b.cyl(q,r,z+height+.082,.021,'metalgrate',14)
            b.cyl(q,.26*r,z+height+.103,.067,'zinc',10)
            for k in range(5):
                b.band(q,shift(q,r*.913,t+k*pi*.4),r*.29,z+height+.115,.028,'zinc')
def fan(b,p,z,r=.48):
    b.cyl(p,r*1.19,z,.131,'iron',16)
    b.cyl(p,r,z+.131,.296,'silver',16)
    b.cyl(p,r*1.11,z+.427,.082,'zinc',16)
    b.cyl(p,r*1.08,z+.509,.052,'chalk',16,r*.79)
def louvres(b,p,q,z,h,pitch=.22,posts=2.4):
    t=angle(p,q);l=dist(p,q)
    a=Axis(p,t)
    b.band(p,q,.16,z,h,'metalgrate')
    n=ceil(h/pitch)
    for j in range(n+1):
        hh=z+j*h/n
        b.band(p,q,.27,hh,.088,'brisesoleil' if j%3 else 'silverash',0,.2)
        if HI:
            b.face([a(0,-.35,hh),a(l,-.35,hh),a(l,-.124,hh+.115),a(0,-.124,hh+.115)],'flashed')
    n=round(l/posts)
    for j in range(n+1):
        b.block(a(j*l/n,-.251),.077,.235,z,h,'steelblue',t)
def west_end(b,g,h,c,l,w,t):
    # G1, 65: a lower wing at the west end, with two banks of four pairs of white
    # units, a central row of vents, and a single continuous mesh sun screen.
    if w<l:l,w=w,l;t-=pi/2
    a=Axis(c,t)
    b.block(a(),l-1.5,w-2.3,.09,4.,'glass3',t)
    from community import cafe
    cafe(b,a,h,l,w)
    b.block(a(),l-.23,w-.19,4.09,h-4.09,'ivory',t)
    b.block(a(),l+.12,w+.12,h-.28,.29,'chalk',t)
    b.block(a(),l-.48,w-.65,h+.01,.062,'roofgrit',t)
    for p,q in edges(g,4.):
        s=angle(p,q);ax=Axis(p,s);d=dist(p,q)
        b.band(p,q,.147,h,.36,'silver',.03)
        if cos(s-t)<-.91 or cos(s-t)>.91:
            screen(b,ax(1.3,-.12),ax(d-1.3,-.12),6.04,6.83,'glass',1.43,2,.12,.15,'zinc')
        if cos(s-t-pi/2)<-.92:
            louvres(b,ax(2.52,-.132),ax(d-2.52,-.132),6.,7.04,.176,2.78)
            for j in range(1,13):
                b.block(ax(d*j/13,-.137),.064,.093,4.09,1.9,'plinth',s)
                b.block(ax(d*j/13,-.137),.064,.093,13.12,h-13.13,'plinth',s)
        if HI:
            for j in range(26):
                b.band(p,q,.051,4.43+.416*j,.024,'bank',0,.09)
        if d>24:
            for x in np.linspace(2,d-2,6):b.block(ax(x,.427),.65,.65,.09,4.28,'stone',s)
    rooftop_grid(b,g,h+.072,t)
    for sx in [-1,1]:
        for dy in [-14,-11,-8,-5,5,8,11,14]:
            vent(b,a(5.52*sx,dy),t,h+.075,5.87,1.41,1.22,False)
        b.block(a(5.52*sx,0),6.08,.27,h+.073,.124,'zinc',t)
    for x in [-8.4,-6.3,-4.2,-2.1,0,2.1,4.2,6.3,8.4]:fan(b,a(x,0),h+.132,.444)
    for y in [-11.7,11.7]:rooflight(b,a(-5.68,y),5.07,3.07,t,h+1.42,'glass')
def teaching_roof(b,i,g,a,l,w,h):
    # Separate actual rows of rooftop plant from the roof surface.
    rooftop_grid(b,g,h,a.t,4.17 if i==266167562 else 4.86)
    if i in (263922904,263922903):
        for x in np.arange(-l*.38,l*.37,6.9):
            y0=3.1 if i==263922903 else 0.
            if i==263922904 and x<-14.:continue
            if not g.contains(a.r(x,y0,6.8,7.9)):continue
            if (x>4 and x<27) or i==263922903:
                for off in (-2.6,0,2.6):
                    vent(b,a(x,y0+off),a.t,h+.012,4.23,1.57,1.54,False)
            else:
                rooflight(b,a(x,y0),6.4,7.3,a.t,h+.012,'metal')
        for y in [-5.,5.]:
            p=a(-l*.33,y);q=a(l*.33,y)
            if g.contains(LineString([p,q])):b.band(p,q,.23,h,.29,'zinc')
    if i==266167562:
        # Raised central roof monitor. Framed glass and solid back panels.
        b.block(a(.8,0),43,12.6,h,1.16,'metalgrate',a.t)
        b.block(a(.8,0),39.5,10.05,h+1.16,1.76,'darkglass',a.t)
        for x in [-18.8,20.5]:
            for s in (-1,1):b.block(a(x,s*4.9),.57,.58,h,3.56,'chalk',a.t)
        rooflight(b,a(.8,0),40.13,11.23,a.t,h+2.913,'atriumglass')
        for y in (-5.3,5.3):
            for x in np.arange(-18,19,1.83):b.block(a(x,y),.117,.18,h+1.05,2.22,'zinc',a.t)
        for x in (-36,34.):
            for y in (-7.,7.):
                if not g.contains(a.r(x,y,6.,3.2)):continue
                vent(b,a(x,y),a.t,h,4.75,2.34,1.66,True)
    if i in (266169310,368398620,266160342,263922908,263922907):
        for p,q in edges(g,28.):
            ax=Axis(p,angle(p,q));d=dist(p,q)
            if d<32:continue
            b.band(ax(2,.46),ax(d-2,.46),.35,h,.31,'zinc')
            for v in np.arange(4,d-4,16):
                if (v<12.8 or v>d-15.) and g.contains(ax.r(v,3.83,4.8,2.6)):
                    vent(b,ax(v,3.83),ax.t,h,3.4,1.68,1.46)
        # Taller service housings towards the end elevations.
        for x in [-l*.383,l*.388]:
            if not g.contains(a.r(x,0,7.8,9.4)):continue
            b.block(a(x,0),7.2,8.7,h,2.58,'slate',a.t)
            b.block(a(x,0),7.45,8.94,h+2.58,.16,'stone',a.t)
            for s in [-1,1]:b.block(a(x,4.4*s),5.84,.115,h+.49,1.63,'metalgrate',a.t)
def abc_end(b,p,q,h,wide):
    l=dist(p,q);t=angle(p,q);ax=Axis(p,t)
    # Opaque end walls interrupted by the recessed glazed stair at the centre.
    width=6.1 if wide else 5.55
    for sign in (-1,1):
        sw=(l-width)/2
        b.block(ax(l/2+sign*(width/2+sw*.5),-.17),sw,.52,.18,h-.14,'offwhite',t)
        if HI:
            for j in range(1,round(h/.543)):
                b.block(ax(l/2+sign*(width/2+sw*.5),-.444),sw,.045,j*.543,.026,'stone',t)
            for j in range(12):
                b.block(ax(l/2+sign*(width/2+.14),-.49),.123,.436,.25+j*h/12,.21,'silverash',t)
    screen(b,ax((l-width)/2,-.153),ax((l+width)/2,-.153),.21,h-.4,'glass2',1.1,4,.089,.18,'silver')
    if HI:
        for j in range(4):
            b.band(ax((l-width)/2,-.28),ax((l+width)/2,-.28),.24,j*h/4+.16,.49,'stone')
        for i in range(1,7):
            b.block(ax((l-width)/2-.05+i*.916,-.312),.072,.46,.35,h-.54,'silver',t)
