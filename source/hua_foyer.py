"""H foyer in G1/39. Only the visible props, seams and screen silhouettes are reproduced.
Portraits are anonymous reliefs. Neither names nor objects behind fabric are inferred.
"""
from facade import *
from scatter import oval
palette("""
hfcloth=151c22 hfrim=262c33 hfpatch=2e3441 hfstitch=555e63 hfpaper=e3e1d6 hfplaque=902e32
hfblue=418eb5 hfmat=406d89 hfmatt=457995 hfalum=91a1a5 hfgroove=797873 hftrim=b7b3aa
hfoil=dee3dd hfboard=a0977f hfbrass=b99d66 hfrope=9e1e2d hfwalnut=987957 hfsatin=979692
hfsil=a69a8b hfstamp=454c5e hfcoat=64707a hfcoat2=626566 hfcoat3=725752 hftile=cdc6b9
hfcable=3e4143 hftape=e6d34e hfchrome=b0b5b9 hfgraphite=363a3f
""")
def banner(c,x,ys,z):
    # Chrome stanchions, doubled over hems and the elastic ties around the hooks.
    b=c.b;a=c.a
    for j,y in enumerate(ys):
        p=a(x,y)
        for radius,h,zz in [(.189,.034,0.),(.153,.023,.032),(.052,.028,.065),(.025,1.017,.084),(.052,.024,1.066)]:
            b.cyl(p,radius,z+zz,h,'hfchrome',24)
        b.cyl(p,.158,z+.051,.031,'hfchrome',28,.051)
        oval(b,a(x,y,z+1.123),.054,'hfchrome',16,10)
        for zh in (.434,.937,1.051):b.cyl(p,.031,z+zh,.027,'hfrim',16)
        for side in [-1,1]:
            if (j==0 and side<0)or(j==len(ys)-1 and side>0):continue
            for h in (.435,.906):
                p0=a(x+.057,y+.064*side,z+h)
                b.rod(p0,a(x-.028,y,z+h+.047),.006,'hfoil')
                b.rod(p0,a(x-.027,y,z+h-.046),.006,'hfoil')
    for j,(low,high) in enumerate(zip(ys,ys[1:])):
        def cloth(t,r):
            ripple=.042*sin(pi*t)*cos(2.36*t+1.9*r)+.006*cos(53*t+.57*r)+.003*sin(73*t+r)
            return a(x+.061+ripple,low+.065+(high-low-.13)*t,z+.389+.561*r-.031*sin(pi*t)+.0045*sin(t*9.3))
        for i in range(46):
            t0=i/46;t1=(i+1)/46
            for lo,hi,m in [(0,.018,'hfmat'),(.018,.958,'hfblue'),(.958,1.,'hfmatt')]:
                b.face([cloth(t0,lo),cloth(t1,lo),cloth(t1,hi),cloth(t0,hi)],m,True)
        for sign in [-1,1]:
            y=(low if sign==1 else high)+.101*sign
            for zh in [.444,.906]:
                b.rod(a(x+.026,y,z+zh),a(x+.089,y,z+zh),.018,'hfchrome',11)
                b.rod(a(x+.024,y,z+zh),a(x+.021,y,z+zh),.009,'hfrope',11)
        text3('华楼 · 院名围带','同济大学电子与信息工程学院',a(x-.023,(low+high)/2,z+.668),a.t-pi/2,.223,'awhite',c.group,.004)
def drape(c,x,y,z,w,h,depth,angle0,phase):
    b=c.b;a=Axis(c.a(x,y),c.a.t+angle0)
    for xp in (-depth*.5,depth*.5):
        for yp in (-w*.5,w*.5):
            b.block(a(xp,yp),.046,.046,z+.066,h-.116,'hfgraphite',a.t)
            b.block(a(xp,yp),.146,.106,z+.051,.041,'hfgraphite',a.t)
            b.cyl(a(xp,yp),.038,z,.059,'hfgroove',10)
        b.block(a(xp,0),.029,w+.014,z+.117,.071,'hfgraphite',a.t)
    def top(t):
        k=sin(t*pi)
        return h-depth*(.098*sin(3.08*t)+.053*k+.102*k*k)+.017*sin(t*5.4+phase)-(.536 if abs(phase-2.6)<.002 else .04)*k**1.571
    def point(t,r,s):
        u=.062*sin(11.71*t+.4*r+phase)+.043*sin(t*24.342+r)+.035*cos(t*32.6+.943*r+phase)
        folds=.027*sin(55.311*t-.83*r)+.019*sin(84.47*t+.352*r+phase)
        sag=.0211*cos(13.66*t+phase)-.012*sin(t*43.4)
        shift=sin(r*pi)*sin(23.47*t+phase)*.025
        dx=s*(depth*.5+.063+(.171+u)*r**1.54+folds*r+u*.455*r+shift)
        dy=(w+.116)*(t-.5)+(t-.5)*r*.118+.032*sin(7*t+phase)*r
        return a(dx,dy,z+top(t)*(1.-r)+(.048+sag)*r)
    for j in range(91):
        t=j/91;t1=(j+1)/91
        b.face([point(t,0,-1),point(t1,0,-1),point(t1,0,1),point(t,0,1)],'hfcloth',True)
        for s in (-1,1):
            for r in range(9):
                r0=r/9;r1=(r+1)/9
                b.face([point(t,r0,s),point(t1,r0,s),point(t1,r1,s),point(t,r1,s)],'hfcloth',True)
            p=point(t,.982,s);q=point(t1,.982,s)
            b.rod(p,q,.0041,'hfstitch',4)
            if j in (1,89):
                for r in range(9):b.rod(point(t,r/9,s),point(t,(r+1)/9,s),.0031,'hfrim',4)
    for t in [0.,1.]:
        for r in range(12):
            r0=r/12;r1=(r+1)/12
            b.face([point(t,r0,1),point(t,r1,1),point(t,r1,-1),point(t,r0,-1)],'hfrim',True)
def foyer(c,Z):
    a=c.a;b=c.b;l=c.l
    c.block(l-1.137,-2.387,2.369,15.577,Z,12.29,'aframe')
    x=l-2.338
    for j in range(16):
        c.block(x,-10.033+j*1.016,.051,.023,.211,12.083,'hftrim')
    # Keep the sequence 11 + 11 + 11 + 1, without portrait likenesses.
    for j in range(4):
        z=Z+8.259-j*1.519
        for k in range(11 if j<3 else 1):
            y=3.594-k*1.161
            c.block(x-.037,y,.083,.952,z,1.344,'hftrim')
            c.block(x-.082,y,.021,.895,z+.038,1.264,'hfpaper')
            c.block(x-.094,y,.023,.904,z+.029,.187,'hfplaque')
            tint=['hfsil','hfsatin','hfboard'][(j+k)%3]
            coat=['hfcoat','hfcoat2','hfcoat3','hfstamp'][(k*7+j)%4]
            r=.21+.011*((k+3*j)%4)
            c.block(x-.103,y,.015,.231,z+.568,.143,tint)
            oval(b,a(x-.102,y,z+.844),(.016,r*.807,r*1.15),tint,16,9,a.t)
            oval(b,a(x-.102,y,z+.412),(.014,.378,.19),coat,17,9,a.t)
            b.face([a(x-.125,y-.103,z+.568),a(x-.125,y+.103,z+.568),a(x-.125,y,z+.393)],'hfoil')
            for idx in [-1,0,1]:
                c.block(x-.111,y+idx*.091,.015,.067,z+.111,.014,'hfoil')
    # Door and transom on the left of the display.
    c.block(11.87,6.437,.287,3.089,Z,3.874,'hftrim')
    c.block(11.693,6.437,.089,2.818,Z,3.569,'adarkglass')
    for y in [5.082,6.464,7.797]:
        c.block(11.589,y,.142,.058,Z,3.223,'hfalum')
    c.block(11.587,6.452,.116,2.841,Z+2.948,.066,'hfalum')
    for dy in [-.133,.133]:
        b.rod(a(11.479,6.427+dy,Z+.746),a(11.479,6.427+dy,Z+1.898),.021,'hfchrome',10)
    # Panels and loose gear lean against the wall on a dark tiled floor.
    c.block(7.616,-2.177,9.072,14.624,Z+.002,.012,'hfgraphite')
    for x0 in np.arange(3.11,11.88,.911):
        c.block(x0,-2.18,.006,14.57,Z+.013,.002,'hftrim')
    for y0 in np.arange(-9.4,5.,.916):
        c.block(7.627,y0,9.037,.006,Z+.013,.002,'hftrim')
    c.block(6.143,-3.139,4.927,11.369,Z+.015,.012,'hfmat')
    for t in [0,1,2]:
        b.line([a(6.14+2.*cos(j*pi/16),-3.15+2.*sin(j*pi/16))for j in range(1+11*t,1+11*t+11)],.021,Z+.027,.003,'hftape')
    drape(c,5.994,-6.089,Z+.028,5.182,2.268,.894,.076,.6)
    drape(c,6.212,-2.019,Z+.028,2.715,2.231,.643,-.165,2.6)
    drape(c,7.657,2.895,Z+.028,1.976,2.153,.627,.432,3.5)
    for y in [2.384,-.337,-2.768]:
        c.block(11.633,y,.429,.421,Z+.439,.035,'hfsatin')
        for s in [-1,1]:
            b.rod(a(11.445,y+.19*s,Z+.022),a(11.803,y+.19*s,Z+.451),.012,'hfchrome')
            b.rod(a(11.812,y+.19*s,Z+.024),a(11.442,y+.19*s,Z+.451),.012,'hfchrome')
        c.block(11.851,y,.041,.401,Z+.662,.128,'hfwalnut')
        for s in [-1,1]:b.rod(a(11.807,y+.19*s,Z+.211),a(11.843,y+.19*s,Z+.744),.012,'hfchrome')
    for y in [-1.448,-1.982]:
        c.block(11.633,y,.58,.504,Z+.015,.474,'hfboard')
        c.block(11.633,y,.594,.069,Z+.481,.011,'hfbrass')
    for y in [1.541,1.665,1.763,1.992]:
        b.rod(a(11.611,y,Z+.016),a(12.095,y+.01,Z+1.49),.031,'hfchrome')
    banner(c,2.742,[-9.066,-5.323,-1.597,2.327],Z)
    for yy in [3.614,5.573]:
        b.cyl(a(7.16,yy),.177,Z+.013,.078,'hfchrome',18,.042)
        b.cyl(a(7.16,yy),.021,Z+.091,1.014,'hfchrome',11)
        oval(b,a(7.16,yy,Z+1.123),.041,'hfbrass')
    pts=[a(7.16,3.614+j*1.959/20,Z+1.081-.113*sin(pi*j/20))for j in range(21)]
    for p,q in zip(pts,pts[1:]):b.rod(p,q,.026,'hfrope',9)
