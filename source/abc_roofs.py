"""Roof and stair details of the three western teaching wings.

Roof-plane landmarks of AN5 are rectified separately for each wing. S1,
JT1 and JT2 identify the returns and translucent stair cores on the south.
Open sides of lightwells, supports and mechanical equipment are inferred.
"""
from facade import *
from roofs import rooftop_grid,vent,abc_end
A,B,C=TEACH_IDS[:3]
palette("""
txalum=c7c9c5 txlight=e9e8df txvent=6d7778 txglass=3f5761 txpanel=a2b1b4
txvitre=55717c txjamb=b3b6b0 txblank=bbb8b1 txrack=7d7c79 txgrey=8f999c
txmin=8b8780 txtile=716b5b txstep=908b82 txdrain=59585b txglow=bbc4c7
""")
def shape(i,a,g):
    if i==C:
        # S1, JT1 and AN5 agree on a straight parapet above the tapered
        # projection which the vector footprint includes at ground level.
        g=g-a.r(40.,-11.006,28.879,8.086)
        return safe(g-a.poly((16.25,-9.77),(33.862,-9.75),(30.76,1.049),(18.953,1.049))
             -a.poly((-29.619,-8.379),(-30.19,1.132),(-38.735,1.132),(-38.38,-8.38))
             -a.r(-48.,12.815,18.275,11.448))
    if i==B:
        return safe(g-a.poly((-3.,-16.802),(.544,-3.582),(13.73,-3.582),(13.89,-16.802)))
    return g
def cap_tower(b,a,x,y,z,l,w,m='txvitre',n=7,k=4):
    # Horizontal framed caps sit in a recess and have a dark drip detail.
    b.block(a(x,y),l+.081,w+.097,z-.134,.198,'txdrain',a.t)
    b.block(a(x,y),l,w,z,.086,m,a.t)
    for j in range(n+1):
        dx=x+l*(j/n-.5)
        b.block(a(dx,y),.067,w+.21,z+.06,.112,'txlight',a.t)
    for j in range(k+1):
        dy=y+w*(j/k-.5)
        b.block(a(x,dy),l+.131,.065,z+.085,.068,'txalum',a.t)
def packs(b,a,x,y,z,n=4,f=.0,stride=2.417):
    x0=x-(n-1)*stride/2.
    for j in range(n):
        dx=x0+j*stride
        dy=y+f*j
        vent(b,a(dx,dy),a.t+pi/2,z+.039,3.357,1.063,1.39,True)
        for dy0 in [-1.,1.]:
            b.block(a(dx,dy+dy0),1.757,.184,z,.174,'txrack',a.t)
        # Disconnect and cable run.
        b.block(a(dx+.53,dy+.247),.20,.711,z+.488,.673,'txalum',a.t)
        b.block(a(dx+.64,dy+.249),.037,.255,z+1.04,.047,'txvent',a.t)
        b.rod(a(dx-.254,dy+1.591,z+.532),a(dx-.254,dy+1.993,z+.321),.061,'txgrey')
    b.band(a(x0-.279,y+1.993),a(x0+stride*(n-1),y+1.993+f*(n-1)),.196,z+.135,.166,'txrack')
def smalls(b,a,intervals,y,z,sign=-1):
    # Individual air-conditioner condensers standing on short steel frames.
    for x0,x1 in intervals:
        n=max(1,round((x1-x0)/1.428))
        for j in range(n):
            x=x0+(j+.5)*(x1-x0)/n
            for s in [-.324,.324]:
                b.block(a(x+s,y),.084,.56,z,.177,'txrack',a.t)
            b.block(a(x,y),.996,.45,z+.17,.795,'txlight',a.t)
            b.block(a(x+.114,y+.223*sign),.722,.026,z+.225,.674,'txvent',a.t)
            b.rod(a(x+.114,y+.23*sign,z+.564),a(x+.114,y+.267*sign,z+.564),.307,'txrack',12)
            for k in range(5):
                b.block(a(x+.114,y+.274*sign),.752,.022,z+.31+k*.121,.022,'txalum',a.t)
        b.block(a((x0+x1)/2,y+.325*sign),x1-x0,.119,z+.016,.118,'txjamb',a.t)
def pipe(b,a,z,*points):
    for p,q in zip(points,points[1:]):
        s=Axis(a(*p),angle(a(*p),a(*q)))
        l=dist(p,q)
        for off in (-.069,.069):b.band(s(0,off),s(l,off),.106,z+.263,.157,'txalum',.088)
        n=max(1,round(l/1.957))
        for j in range(n+1):
            b.block(s(l*j/n),.107,.423,z,.274,'txrack',s.t)
def box_monitors(b,a,x0,x1,n,z):
    # Two long banks of raised individual roof monitors on B. The order,
    # pitch, separation and dark bases are visible in both aerials.
    for x in np.linspace(x0,x1,n):
        b.block(a(x,.077),3.053,7.714,z+.021,.216,'txrack',a.t)
        b.block(a(x,.077),2.324,6.819,z+.227,1.412,'txvent',a.t)
        b.block(a(x,.077),2.401,6.931,z+1.634,.126,'txalum',a.t)
        for sign in (-1,1):
            s=sign
            x0c=x+1.173*s
            b.block(a(x0c,.084),.034,6.267,z+.317,1.221,'txglass',a.t)
            for y in np.arange(-3.09,3.4,.898):
                b.block(a(x0c,y),.14,.068,z+.258,1.333,'txgrey',a.t)
            b.block(a(x,s*3.38+.077),2.202,.074,z+.329,1.347,'txjamb',a.t)
            for u in np.arange(-.89,1.,.205):
                b.block(a(x+u,3.442*s+.077),.039,.097,z+.518,1.013,'txalum',a.t)
            b.block(a(x+1.374*s,.14),.187,7.518,z+.219,.133,'txgrey',a.t)
        for y in [-2.8,-1.36,0.,1.36,2.8]:
            b.block(a(x,y),2.473,.054,z+1.747,.037,'txlight',a.t)
        b.block(a(x,4.659),.41,1.709,z+.12,.271,'txrack',a.t)
def mechanical(b,a,g,h,i):
    rooftop_grid(b,g,h,a.t,4.398)
    if i==C:
        for (x,y,f) in [(-14.073,.57,0),(-26.978,10.54,0),(38.053,7.87,.378)]:
            packs(b,a,x,y,h,4,f)
        pipe(b,a,h,(-49.982,1.926),(-49.982,4.196),(49.268,4.618),(49.268,6.3))
        pipe(b,a,h,(-26.91,4.319),(-26.91,12.684))
        pipe(b,a,h,(-14.038,4.34),(-14.038,2.528))
        pipe(b,a,h,(38.07,4.591),(38.07,10.386))
        smalls(b,a,[(-50.42,-44.29),(-43.766,-40.293),(-24.44,-14.),(-13.65,10.11),(35.327,36.898),(37.165,43.063),(51.569,53.741)],-6.09,h,1)
        smalls(b,a,[(-36.611,-33.135),(-31.858,-19.6),(-18.99,-15.688),(4.908,10.103),(15.227,19.56),(32.699,37.448),(39.821,48.111)],13.616,h)
        b.block(a(10.559,4.018),.378,20.355,h,.509,'txblank',a.t)
        cap_tower(b,a,-6.274,11.165,h+.346,15.643,6.887,k=5,n=9)
    elif i==B:
        box_monitors(b,a,-36.37,-.374,10,h)
        box_monitors(b,a,18.05,42.348,7,h)
        packs(b,a,-6.372,8.464,h)
        packs(b,a,-9.72,-6.283,h)
        packs(b,a,46.271,8.971,h,5,0.,2.526)
        packs(b,a,46.936,2.277,h,2)
        pipe(b,a,h,(-38.731,5.912),(48.562,5.865))
        pipe(b,a,h,(-6.889,10.618),(-6.889,5.889))
        pipe(b,a,h,(-10.389,5.91),(-10.389,-4.19))
        cap_tower(b,a,9.095,13.577,h+.34,9.204,3.126,n=7,k=2)
        # West maintenance housing and inset stair vent.
        b.block(a(-49.415,-.121),8.196,10.221,h,2.851,'txblank',a.t)
        b.block(a(-49.415,-.121),8.494,10.516,h+2.839,.165,'txlight',a.t)
        b.block(a(-49.415,-.121),8.195,10.291,h+2.991,.079,'txrack',a.t)
        b.block(a(-45.306,-.387),.098,5.924,h+.81,1.421,'txvent',a.t)
        for j in range(7):b.block(a(-45.232,-.387),.149,6.122,h+.761+.219*j,.102,'txalum',a.t)
    else:
        # Offset monitor, return housing and the two banks at the east end.
        x=18.14
        b.block(a(x,-.013),34.927,10.263,h,.772,'txrack',a.t)
        b.block(a(x,-.013),33.486,9.531,h+.761,1.525,'txglass',a.t)
        for y in (-4.92,4.92):
            for dx in np.arange(1.513,35.35,1.622):
                b.block(a(dx,y),.073,.427,h+.713,1.757,'txalum',a.t)
        cap_tower(b,a,x,-.013,h+2.254,34.841,10.057,'txpanel',20,5)
        b.block(a(-1.804,-.036),5.807,6.833,h,3.509,'txblank',a.t)
        b.block(a(-1.804,-.036),6.035,7.089,h+3.464,.233,'txrack',a.t)
        for dx in (-3.2,-.416):
            b.block(a(dx,-.036),2.284,6.19,h+3.652,.097,'txgrey',a.t)
        cap_tower(b,a,-17.541,12.546,h+.31,13.775,10.394,n=9,k=6)
        packs(b,a,35.269,11.021,h,5,0.,2.441)
        packs(b,a,36.118,-10.114,h,5,0.,2.15)
        for y in (-6.747,7.274):
            pipe(b,a,h,(-30.004,y),(41.215,y))
        pipe(b,a,h,(38.762,-8.21),(38.762,12.975))

def translucent(b,a,x0,x1,y,z,h,flipped=False,kind='txpanel',pitch=1.873):
    # A folded opaque translucent-looking envelope, with perimeter shadow joints.
    if flipped:
        d=Axis(a(x1,y),a.t+pi)
    else:d=Axis(a(x0,y),a.t)
    l=x1-x0
    depth=h-z
    n=max(2,round(l/pitch))
    step=l/n
    b.block(d(l/2,-.116),l+.081,.204,z,depth,kind,d.t)
    for k in range(5):
        zz=z+k/4.*depth
        b.block(d(l/2,-.245),l+.144,.155,zz-.062,.101,'txgrey',d.t)
        b.block(d(l/2,-.267),l+.188,.233,zz+.031,.053,'txlight',d.t)
    for j in range(n+1):
        x=step*j
        b.block(d(x,-.212),.071,.214,z,depth,'txalum',d.t)
        if j%2==0:b.block(d(x,-.293),.055,.121,z,depth,'txgrey',d.t)
        if j<n:
            b.block(d(x+step*.5,-.222),.013,.008,z,depth,'txjamb',d.t)
    for x in (0,l):
        b.block(d(x,-.199),.298,.431,z-.162,depth+.294,'txlight',d.t)
def veranda(b,a,z):
    # Open-air western end of C. The column is separate from the curtain
    # wall behind, and the projecting roof is a beam and blade assembly.
    x=-46.903;w=15.924;yc=10.742
    for k in range(6):
        b.block(a(x,13.308-.177*k),w+.717,12.734-.354*k,.119,.139+.136*k,'txstep',a.t)
        b.block(a(x,19.677-.354*k),w+.737,.075,.24+.136*k,.042,'txblank',a.t)
    for s in (-1,1):
        dx=x+s*7.833
        b.block(a(dx,14.48),.397,.579,.972,z-1.013,'txlight',a.t)
        b.block(a(dx,14.484),.629,.739,.948,.574,'txstep',a.t)
        b.block(a(dx,10.766),.419,7.943,z-.522,.449,'txlight',a.t)
    for yy in [7.456,10.806,14.471]:
        b.block(a(x,yy),15.571,.337,z-.421,.347,'txblank',a.t)
    for j in range(29):
        y=7.126+.261*j
        b.block(a(x,y),15.978,.143,z-.011,.162,'txalum',a.t)
    for dx in (-5.554,-1.721,2.176,5.766):
        b.block(a(x+dx,yc),.094,7.617,z+.122,.095,'txlight',a.t)
        b.block(a(x+dx,yc),.134,7.617,z-.302,.303,'txgrey',a.t)
    # Deep glazed bay and horizontal ventilation bands facing the garden.
    screen(b,a(-38.992,7.58),a(-54.924,7.58),1.011,z-1.206,'txglass',1.206,4,.063,.171,'txalum',.079)
    for zz in [4.781,8.827,12.734]:
        b.block(a(x,7.937),15.881,.542,zz-.371,.587,'txvent',a.t)
        for j in range(5):b.block(a(x,8.243),15.938,.176,zz-.356+.131*j,.047,'txgrey',a.t)
    for dx in [-4.926,0,4.926]:
        b.block(a(x+dx,7.962),3.77,.223,.942,3.128,'txglow',a.t)
        for s in (-1,0,1):
            b.block(a(x+dx+s*1.847,8.156),.069,.174,.969,3.107,'txalum',a.t)
        for s in [-1,1]:
            b.rod(a(x+dx+.146*s,8.211,1.791),a(x+dx+.146*s,8.211,2.688),.021,'steel',8)
        b.block(a(x+dx,8.179),3.8,.212,3.671,.067,'txgrey',a.t)
    b.block(a(x,7.983),16.091,1.051,4.259,.177,'txblank',a.t)
def tower(b,a,x0,x1,y,top,warm=False,bright=False):
    def pier(x):
        b.block(a(x,y),.612,.894,.123,top-.12,'txblank',a.t)
    for x in [x0,x1]:pier(x)
    if bright:
        translucent(b,a,x0,x1,y,.187,top,True,'txglow',1.91)
    else:
        screen(b,a(x1,y+.221),a(x0,y+.221),.197,top-.334,'txglass',1.025,4,.064,.101,'txjamb')
        for zz in np.linspace(.271,top-.164,5):
            b.block(a((x0+x1)/2,y+.381),x1-x0,.357,zz-.147,.294,'txgrey',a.t)
        for dx in np.linspace(x0+.551,x1-.551,max(2,round((x1-x0)/1.06))):
            b.block(a(dx,y+.46),.053,.509,.19,top-.294,'txalum',a.t)
        if warm:
            for j in [1,2,3]:
                b.block(a((x0+x1)/2,y+.481),x1-x0,.232,j*top/4-.088,.128,'txlight',a.t)
def face_local(a,p):
    x=p[0]-a.c[0];y=p[1]-a.c[1]
    return x*a.u+y*a.v,y*a.u-x*a.v
def frontage(i,b,a,g,h,room,base,classrooms,curtain,tilebox):
    g=shape(i,a,g)
    if i==C:
        alcove=a.r(26.154,12.894,12.416,7.196)
        b.solid(safe(g-alcove),.12,h-.427,'tuash','turoof')
        b.solid(g&alcove,3.677,h-3.961,'txjamb','turoof')
        screen(b,a(32.32,9.364),a(19.997,9.364),.695,2.916,'txglass',1.037,1,.075,.099,'txalum')
        for dx in (-4.2,-1.91,1.91,4.2):
            b.block(a(26.15+dx,9.611),1.973,.122,.874,2.172,'txvitre',a.t)
            b.block(a(26.15+dx,9.686),.067,.063,.882,2.161,'txgrey',a.t)
            for sx in (-1,1):
                x=26.15+dx+.114*sx
                b.rod(a(x,9.755,1.741),a(x,9.755,2.371),.021,'steel',10)
        for j in range(6):
            b.block(a(26.14,14.812-j*.164),12.304,10.986-.328*j,.109,.117+.129*j,'txstep',a.t)
            b.block(a(26.14,20.308-j*.328),12.373,.076,.216+.129*j,.022,'txjamb',a.t)
        for side in (-1,1):
            b.block(a(26.14+side*6.142,16.914),.176,6.762,.13,.847,'txalum',a.t)
        for x in [21.147,23.651,26.148,28.655,31.197]:
            for yy in [11.093,13.227]:b.cyl(a(x,yy),.134,3.645,.051,'txlight',12)
        pad=safe(BASE_SHAPES[i].simplify(.42)&a.r(40.,-10.997,28.712,8.141))
        b.solid(pad,.079,.319,'txstep','txblank')
        b.block(a(41.603,-7.835),11.814,2.262,3.414,.12,'txrack',a.t)
        for x in (36.21,39.76,43.496,47.12):
            b.rod(a(x,-8.898,3.48),a(x,-7.116,4.489),.03,'steel')
    else:base(b,g,h,room)
    cap(b,g,h,.447,.211,'tulime','roofgrit' if i!=C else 'txtile')
    mechanical(b,a,g,h,i)
    if i==C:
        veranda(b,a,h)
        # Two recessed translucent walls, pulled forward from the lightwells.
        translucent(b,a,19.043,30.659,.984,.159,h,False,'txglow')
        translucent(b,a,-38.651,-30.288,1.072,.159,h,False,'txpanel')
    if i==B:
        # Sides enclose the deep bridge landing. The ramp enters below it.
        translucent(b,a,-1.461,13.888,-15.144,5.564,h+.095,False,'txglow',2.412)
        b.block(a(6.197,-9.441),14.672,11.661,5.437,.449,'txjamb',a.t)
        b.block(a(6.197,-9.441),14.721,11.641,5.872,.06,'txrack',a.t)
        for dx in (-1.127,13.298):
            b.block(a(dx,-14.823),.254,.286,.109,5.557,'txblank',a.t)
        for j in range(6):
            b.block(a(5.076,-10.862+.176*j),12.141,13.521-.357*j,.109,.121+j*.124,'txstep',a.t)
    for j,(p,q) in enumerate(edges(g,.924)):
        u,v=face_local(a,p);uu,vv=face_local(a,q)
        L=dist(p,q);s=angle(p,q)
        seed=1256+i+j
        if abs(v-vv)<.42 and v>11.942 and L>42.:
            # North stair volumes of A and B carry the narrow bridges.
            x0,x1,y={A:(-24.38,-10.426,17.715),B:(4.503,13.91,15.135),C:(-14.285,1.711,14.425)}[i]
            def along(x):
                return lerp(p,q,(x-u)/(uu-u))
            if i==B:
                classrooms(b,p,along(45.478),h,bays=2,seed=seed)
                curtain(b,along(45.478),along(41.688),h,shade=True)
                classrooms(b,along(41.688),along(x1),h,bays=6,seed=seed+13,pairs=False)
                classrooms(b,along(x0),q,h,bays=14,seed=seed+9)
            else:
                classrooms(b,p,along(x1),h,bays=10 if i==A else 12,seed=seed,void=(5,8) if i==C else None)
                classrooms(b,along(x0),q,h,bays=2 if i==A else 6,seed=seed+8)
            tower(b,a,x0,x1,y,h,i==A,i==C)
            continue
        if i==C and abs(v-vv)<.414 and abs(v-7.091)<.3 and u<-32:continue
        if i==C and abs(v-vv)<.407 and abs(v-1.)<.36:continue
        if i==B and abs(v-vv)<.42 and abs(v+3.582)<.481:
            screen(b,p,q,.19,h-.37,'tuglass',1.146,4,.083,.143,'tualu')
            continue
        if i==C and u<-38.6 and abs(uu-u)<.282 and vv>6.96 and v>=6.969:
            curtain(b,p,q,h);continue
        if abs(cos(s-a.t))<.26:
            if (i==A and cos(s-a.t-pi/2)<-.82):continue
            if L>15.115:abc_end(b,p,q,h,L>24)
            elif L>6.8:curtain(b,p,q,h,shade=False)
            elif L>1.16:tilebox(b,p,q,.136,h-.136,.056,.21,'tupewter')
            continue
        if i==B and u>13 and uu>40. and v<-14.511:
            # Recessed dark slot before the narrow east corner bay.
            def along(x):
                return lerp(p,q,(x-u)/(uu-u))
            classrooms(b,p,along(41.601),h,bays=7,seed=seed,gate=2)
            curtain(b,along(41.601),along(45.627),h,shade=True)
            classrooms(b,along(45.627),q,h,bays=2,seed=seed+2)
        elif 6.67<L<7.131 and i==A and u>32 and uu>32:
            classrooms(b,p,q,h,bays=2,seed=seed)
        elif L<7.082:
            if L>3.5:curtain(b,p,q,h,shade=True)
            else:tilebox(b,p,q,.155,h-.155,.067,.114,'tuftile')
        else:
            classrooms(b,p,q,h,bays=16 if i==A and L>56 else None,seed=seed,gate=-1 if v>0 or L<38 else 6)
