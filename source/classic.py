"""An original, unbranded early sedan for the Ningyuan exhibit.
Geometry uses longitudinal stations, transverse camber, actual arch cutouts,
separate curved glazing and trims. X points towards the grille. C2/04.
"""
from scatter import *
from automotive import patch,trim
palette("""
xcbody=bcc3c8 xcseal=292b30 xcglass=3b505c xcchrome=bcc6ce xcside=596272
xclens=bfc8c8 xcindicator=d78a2c xcred=9c302c xctyre=28282a xcdash=393d42
xcseat=42444b xcrack=736d62 xcplate=184e83 xcletters=c7d8e3 xcribbon=2a7abb
xcline=b7d988 xccharcoal=202329 xcshadow=0a1011 xcpanel=747e86 xcglasswall=67a399
xcstone=acb1b4 xcjade=255956 xccrimson=891f28 xcpurple=393466
""")
def classic(tyres):
    b=Body('展车 · 银色轿车','')
    wheels=(-1.296,1.313)
    for x in wheels:tyres(b,x,.727,.93)
    def shade(x,y=0):
        return .864-.126*max(0.,x-.958)**1.3+.021*min(0,x+.846)-.024*(y/.728)**2
    def body_row(x):
        w=.852-.007*(x/2.202)**2-.096*(max(0.,abs(x)-1.974)/.23)**2
        dx=min(abs(x-k)for k in wheels)
        z=.188 if dx>.349 else .302+sqrt(max(0,.349**2-dx**2))
        # Chrome shoulder and rolled upper edge. Width reduces at each end.
        h=shade(x,w-.09)
        yl=[(w-.071,z),(w-.026,z+.015),(w-.014,z+.053),(w-.002,.354 if z<.28 else z+.058),
            (w,.466 if z<.323 else z+.071),(w-.006,.571 if z<.412 else z+.079),
            (w-.014,max(z+.089,h-.079)),(w-.017,h-.044),(w-.026,h-.021),(w-.047,h-.01),(w-.087,h)]
        top=[(y,shade(x,y))for y in np.linspace(-.667,.667,15)]
        return [(x,-v,hz) for v,hz in yl]+[(x,y,z)for y,z in top]+[(x,v,hz)for v,hz in yl[::-1]]
    xs=set(np.linspace(-2.193,2.19,54))
    for cx in wheels:
        xs.update(cx+.349*cos(pi*k/36)for k in range(37))
        xs.update([cx-.35,cx+.35])
    rows=[body_row(x) for x in sorted(xs)]
    patch(b,rows,'xcbody')
    # Fill the two end panels and the dark inner sills.
    for row in (rows[0],rows[-1]):b.face(row,'xcbody')
    b.block((0,0),4.117,1.26,.146,.312,'xcshadow')
    for s in [-1,1]:
        for x in wheels:
            trim(b,[(x+.353*cos(t),s*.856,.302+.353*sin(t))for t in np.linspace(0,pi,32)],.015,'xcbody',9)
            for q in [-1,1]:b.rod((x+q*.353,.855*s,.303),(x+q*.353,.819*s,.19),.014,'xcbody',8)
        for x0,x1 in [(-2.01,-1.623),(-.98,.995),(1.63,2.061)]:
            b.block(((x0+x1)/2,s*.851),x1-x0,.022,.438,.056,'xcseal')
            b.block(((x0+x1)/2,s*.864),x1-x0,.003,.48,.007,'xcchrome')
        b.block((.012,s*.846),1.904,.029,.178,.066,'xcseal')
        for x in [-.927,-.191,.821]:
            trim(b,[(x,s*.824,.806),(x,s*.847,.664),(x,s*.854,.383),(x+.028,s*.832,.189)],.004,'xcseal',5)
        for x in [-.719,.018]:
            b.block((x,s*.846),.163,.027,.714,.041,'xcseal')
            b.block((x,s*.864),.132,.019,.729,.021,'xcchrome')
        for y in [.647,.687]:
            trim(b,[(x,s*y,shade(x,y)+.004)for x in np.linspace(1.014,2.184,21)],.005 if y<.68 else .009,'xcside' if y<.68 else 'xcbody',5)
        b.rod((.682,s*.699,.902),(.67,s*.928,.942),.023,'xcseal',8)
        oval(b,(.651,s*.931,.954),(.082,.129,.058),'xcbody',16,10)
        oval(b,(.603,s*.939,.951),(.039,.117,.046),'xcchrome',15,7)
    # Thin blue-green abstract ribbon over the hood flowing towards the side.
    def swale(t,r):
        x=1.138+.874*t
        y=-.257+.645*(t-.473)**2+.157*t+.034*r
        return x,y,shade(x,y)+.005
    for j,color in enumerate(['xcribbon','xcline','xcchrome']):
        patch(b,[[swale(t,1.47*j+v)for v in (0,1.26)]for t in np.linspace(0,1,22)],color)
    def wave(t,c):
        x=1.13+.61*t;y=.331-.274*t+.082*c
        return x,y,shade(x,y)+.005
    patch(b,[[wave(t,c)for c in (-.35,.46)]for t in np.linspace(0,1,20)],'xcribbon')
    cockpit(b)
    bumpers(b)
    return b.save((0,0,0),True)

def cockpit(b):
    # Slight compound curvature ensures the roof grid reflects in the windscreen.
    def screen(t,s,front=True):
        factor=1. if front else -1.
        x=(1.037-.626*t if front else -1.511+.676*t)
        x+=factor*((1.-s*s)*(.083-.028*t)+.014*sin(pi*t))
        y=(.731-.104*t)*s
        z=.842+.526*t+(.018+.019*t)*(1.-s*s)+.015*sin(pi*t)
        return x,y,z
    for front in [True,False]:
        rows=[[screen(t,s,front) for s in np.linspace(-1.,1.,29)]for t in np.linspace(0,1,14)]
        patch(b,rows,'xcglass',front)
        for v in [rows[0],rows[-1]]:trim(b,v,.016,'xcseal',7)
        for s in [-1,1]:
            q=[screen(t,s,front)for t in np.linspace(.0,1.,18)]
            trim(b,q,.037 if front else .049,'xcbody',9)
            trim(b,[screen(t,s*.961,front)for t in np.linspace(.0,1.,18)],.01,'xcseal',8)
    for y in [-.61,.162]:
        v=[screen(.072+.037*i/8,y+.723*i/8)for i in range(9)]
        q=[(x+.012,t,z+.011) for x,t,z in v]
        trim(b,q,.008,'xcseal',5)
        b.rod(q[5],(.998,y*.588,.87),.012,'xcseal',6)
    # Long roof / drip rails.
    def roof(x,s):
        return (x+(.055 if x>0 else -.056)*(1-s*s),s*.629,1.379+.039*(1-s*s)+.026*(1.-((x+.213)/.622)**2))
    rows=[[roof(x,s)for s in np.linspace(-1.,1.,25)] for x in np.linspace(-.844,.418,18)]
    patch(b,rows,'xcbody')
    for sign in [-1,1]:
        trim(b,[roof(x,sign) for x in np.linspace(-.841,.415,25)],.028,'xcbody',9)
        # A-, B- and C-pillars and separate door glazing.
        def side(t,u):
            x1=-1.51+.673*t;x2=1.037-.626*t
            x=(1-u)*x1+u*x2
            return x,sign*(.731-.104*t+.014*sin(pi*t)),.842+.528*t
        for k in range(3):
            spaces=[.056,.247,.534,.974]
            lo,hi=spaces[k:k+2]
            patch(b,[[side(t,u)for u in np.linspace(lo,hi,7)]for t in np.linspace(.02,.965,10)],'xcglass',sign<0)
        b.face([side(.0,0),side(1.,0),side(1.,.088),side(.0,.084)],'xcbody')
        for u,r in [(.084,.026),(.268,.014),(.548,.028),(.973,.012)]:
            trim(b,[side(t,u)for t in np.linspace(.0,1.,10)],r,'xcseal')
        for t in [.016,.969]:
            trim(b,[side(t,v)for v in np.linspace(0,1,14)],.019,'xcseal',7)
        trim(b,[side(0,v)for v in np.linspace(0,1,14)],.028,'xcbody')
        b.block((-.221,.683*sign),2.27,.108,.826,.039,'xcseat')
        for x in [-.796,.082]:
            y=.352*sign
            oval(b,(x,y,.786),(.116,.261,.373),'xcseat',14,9)
            oval(b,(x-.05,y,1.145),(.067,.152,.101),'xcseat',13,8)
            for d in [-1.,1.]:b.cyl((x-.062,y+.069*d),.009,1.01,.148,'xcchrome',7)
    b.block((.736,.0),.339,1.293,.789,.121,'xcdash')
    trim(b,[(.557+.086*sin(t),.356+.168*cos(t),.983+.137*sin(t)) for t in np.linspace(0,2*pi,30)],.016,'xcseal',8)
    b.rod((.714,.356,.915),(.557,.356,.983),.029,'xcseal',8)
    b.rod((.475,0,1.319),(.394,0,1.254),.015,'xcseal')
    oval(b,(.393,0,1.251),(.021,.118,.044),'xcseal',14,9)
def bumpers(b):
    # Rounded returns at sill and bumper plus rubber rub strips.
    def spread(s,t,z,push):
        return (s*(push-.043*t*t-.117*(abs(t)**18)),.837*t,z+.008*t*t)
    for s in (-1,1):
        rows=[]
        for z,push in [(.158,2.136),(.166,2.187),(.194,2.251),(.262,2.276),(.393,2.285),(.443,2.263),(.482,2.215)]:
            rows.append([spread(s,t,z,push)for t in np.linspace(-1.,1.,43)])
        patch(b,rows,'xcbody',s>0)
        for z,d,r,c in [(.166,2.191,.013,'xcseal'),(.411,2.277,.026,'xcseal'),(.447,2.269,.009,'xcchrome')]:
            trim(b,[spread(s,t,z,d)for t in np.linspace(-1.,1.,37)],r,c,7)
        for k in [-1.,1.]:
            b.block((2.082*s,.814*k),.193,.054,.228,.193,'xcbody')
            b.block((2.072*s,.831*k),.205,.034,.383,.053,'xcseal')
    for s in [-1,1]:
        # Split rectangular headlights with inset lenses and separators.
        b.block((2.195,s*.552),.047,.499,.47,.195,'xcseal')
        b.block((2.211,s*.536),.033,.417,.486,.166,'xclens')
        for j in range(17):
            v=.334+.0243*j
            b.block((2.233,v*s),.006,.008,.488,.152,'xcchrome')
        for v in [.43,.628]:
            oval(b,(2.227,s*v,.571),(.014,.069,.059),'xcchrome',15,8)
            b.rod((2.237,s*v,.57),(2.244,s*v,.57),.031,'xclens',12)
        b.block((2.207,s*.777),.031,.052,.487,.179,'xcindicator')
        b.block((2.276,s*.527),.021,.217,.251,.093,'xcseal')
        b.block((2.289,s*.527),.014,.186,.072+.191,.064,'xclens')
        for q in range(5):b.block((2.297,s*.527+.024*(q-2)),.004,.009,.259,.066,'xcchrome')
        b.block((-2.194,s*.506),.031,.538,.518,.204,'xcseal')
        b.block((-2.213,s*.506),.021,.515,.536,.167,'xcred')
        b.block((-2.221,s*.635),.019,.138,.61,.067,'xcindicator')
    b.block((2.207,0),.049,.746,.451,.211,'xcbody')
    b.block((2.233,0),.012,.7,.484,.148,'xcshadow')
    for j in range(4):
        b.block((2.244,0),.021,.714-.011*j,.479+.052*j,.021,'xcchrome')
    b.rod((2.249,0,.56),(2.271,0,.56),.072,'xcchrome',24)
    b.rod((2.272,0,.56),(2.274,0,.56),.053,'xcseal',24)
    b.rod((2.278,-.036,.528),(2.278,.032,.582),.009,'xcchrome',6)
    for s in [-1.,1.]:
        x=s*(2.31 if s>0 else 2.272)
        b.block((x,.0),.023,.491,.194,.156,'xcplate')
        if s<0:
            for j in [-1,0,1]:
                b.block((x+s*.012,.127*j),.008,.057,.247,.027,'xcletters')
        for j in [-1,1]:b.rod((x+.012*j,.223*j,.325),(x+.017*j,.223*j,.325),.01,'xcchrome',9)
