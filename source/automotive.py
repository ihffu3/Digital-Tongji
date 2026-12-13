"""Roadside motor vehicles, exterior shells. The +X end leads.
Independent axle surfaces and cut wheel housings keep low angles usable.
All dimensions in metres. No brand plates, no real registration numbers.
"""
from scatter import *
palette("""
tread=1c1e22 autosill=24232b darktire=15171c treadrelief=25262b wheelcast=b4b8b9
brushedrim=e0e3e4 discbrake=4b4b4e smokeauto=273136 sportglass=17262e
paintseam=252934 ledstrip=f2f9ff lensruby=cd181e lowergrill=121418 redtrim=781116
autogrid=33363a grillechrome=888c8e fleetgreen=60a789
""")
# A quad grid; use an independent patch only where a real crease or joint occurs.
def patch(b,rows,m,flip=False,smooth=True,loop=False):
    n=len(rows[0]);faces=[]
    for i in range(len(rows)-1):
        for j in range(n-1+int(loop)):
            p=i*n+j;q=i*n+(j+1)%n
            f=(p,p+n,q+n,q)
            faces.append(f[::-1] if flip else f)
    if smooth:b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    b.batch([v for row in rows for v in row],faces,m)
def trim(b,pts,r,m,n=5):
    for p,q in zip(pts,pts[1:]):
        if dist(p,q)>1.e-5:b.rod(p,q,r,m,n)
def alloy(b,x,s,d=.811,z=.323,w=.104):
    # Sidewall, rim flange, milled spokes, tyre grooves, brake disc.
    def p(r,a,k):return x+cos(a)*r,s*(d+k),z+sin(a)*r
    def wheel(a,m,n=28):
        patch(b,[[p(r,i*2*pi/n,k) for i in range(n)] for r,k in a],m,s<0,True,True)
    def axle(k1,k2,r,m,n=24):
        b.rod(p(0,0,k1),p(0,0,k2),r,m,n)
    wheel([(.201,-w),(.269,-w),(.315,-.093),(.323,-.068),(.323,-.026),(.317,-.023),
           (.317,-.016),(.323,-.013),(.323,.013),(.317,.016),(.317,.023),(.323,.026),(.323,.068),
           (.319,.083),(.303,.096),(.266,.108),(.243,.109),(.211,.105),(.211,.062),(.201,-w)],'tread',32)
    wheel([(.269,.107),(.271,.109),(.277,.107)],'treadrelief',32)
    wheel([(.212,-.038),(.221,.101),(.216,.112),(.202,.111),(.2,.067)],'wheelcast')
    axle(-.032,.024,.211,'darktire');axle(.024,.046,.167,'discbrake')
    axle(.046,.084,.061,'grillechrome',15);axle(.082,.107,.034,'wheelcast',14)
    for k in range(5):
        u=(k*.4+.256)*pi
        b.rod(p(.044,u,.079),p(.044,u,.095),.008,'wheelcast',6)
        for side in [-1,1]:
            f=[p(.044,u+side*.074,.103),p(.169,u+side*.168,.114),p(.213,u+side*.337,.102),
               p(.21,u+side*.175,.106),p(.146,u+side*.026,.117),p(.036,u-side*.123,.103)]
            b.face(f if side*s>0 else f[::-1],'wheelcast')
            b.face([f[0],f[1],f[2],(f[2][0],f[2][1]-s*.026,f[2][2]),(f[0][0],f[0][1]-s*.026,f[0][2])],'grillechrome')
def passenger(m,suv):
    b=Body('车身曲面 · '+m+(' SUV' if suv else ' 轿车'),'')
    axles=(-1.387,1.381)
    u=1. if suv else 0.
    w=.018*u
    # Table = chainage, half-width, shoulder, crown. Nose and tail taper in plan.
    profile=[(-2.239,.607,.717,.808),(-2.218,.718,.741,.836),(-2.16,.821,.809,.862),(-2.073,.891,.848,.892),
             (-1.952,.916,.857,.903),(-1.731,.926,.883,.929),(-1.38,.936,.891,.935),(-1.092,.925,.864,.928),
             (-.73,.913,.854,.922),(.424,.912,.813,.921),(.917,.912,.801,.906),
             (1.146,.929,.806,.894),(1.376,.933,.812,.869),(1.534,.932,.801,.855),
             (1.823,.916,.774,.821),(2.006,.875,.737,.799),(2.142,.821,.698,.753),
             (2.217,.754,.675,.726),(2.263,.613,.642,.688),(2.273,.491,.614,.661)]
    def width(x,index=1):
        return np.interp(x,[v[0] for v in profile],[v[index] for v in profile])+(w if index==1 else .072*u)
    def arch(x):
        dx=min(abs(x-e) for e in axles)
        return .313+sqrt(.366**2-dx**2) if dx<=.366 else max(.163,.313-(dx-.366)*8.4)
    xs=sorted({v[0] for v in profile}|{x+d for x in axles for d in (-.386,.386)}|
              {x+.366*cos(i*pi/14) for x in axles for i in range(15)})
    widthmap={x:(width(x),width(x,2),width(x,3)) for x in xs}
    def shoulder(x,s):
        a,z,h=widthmap[x];p=arch(x)
        return [(x,s*(a-.033),p),(x,s*(a-.021),p+.05),(x,s*(a-.011),p+(z-p)*.49),
                (x,s*a,z-.055),(x,s*(a+.003),z-.013),(x,s*(a-.005),z),(x,s*(a-.037),z+.027),
                (x,s*(a-.084),z+.424*(h-z)),(x,s*(a-.19),h-.019),(x,s*.425,h-.006),(x,0,h)]
    for s in (-1,1):
        patch(b,[shoulder(x,s) for x in xs],m,s==1)
        patch(b,[[(x,s*(widthmap[x][0]-.033),arch(x)),(x,.64*s,arch(x)+.035)] for x in xs],'autosill',s<0)
        for c in axles:
            xx=[x for x in xs if abs(x-c)<.387]
            patch(b,[[(x,s*(widthmap[x][0]-.023),arch(x)),(x,s*(widthmap[x][0]+.004),arch(x)+.024),
                      (x,s*(widthmap[x][0]-.004),arch(x)+.039)] for x in xx],'autosill' if suv else m,s>0)
            b.rod((c,.46*s,.36),(c,.711*s,.36),.344,'darktire',22)
            alloy(b,c,s,.812+w)
        # Conceal the bottom return of the rocker between housings.
        b.block((0,s*(.865+w)),1.996,.068,.142,.112,'autosill')
        b.block((0,s*(.909+w)),1.957,.024,.189,.039,'steelrim' if suv else m)
    b.block((0,0),4.352,1.222,.155,.586,'autosill')
    for x in [xs[0],xs[-1]]:
        xside=shoulder(x,-1); yside=shoulder(x,1)
        ring0=xside+yside[-2::-1]
        b.face(ring0 if x<0 else ring0[::-1],m)
    # Upper shell. The shoulder strip, window surfaces, A/B/C pillars and DLO brightwork
    # all sample this same set of curved cross-sections.
    z0=.828+.073*u
    zh=1.423+.212*u
    def section(t):
        xr=-1.854-.242*u+.812*t-.551*u*t-.083*t*(1-t)
        xf=1.218-.861*t+.09*u*t+.061*t*(1-t)
        y=.864+w-.176*t+.101*t*(1.-t)
        return xr,xf,y
    def side(s,t,k,de=.0):
        xr,xf,y=section(t);x=xr+(xf-xr)*k
        z=z0+(zh-z0)*t+(.062-.056*k)*(1-t)+.02*(1-abs(2*k-1)**2)*t
        return x,s*(y+de-.036*(2*k-1)**4),z
    def pane(s,t,j,de=0):
        pt=side(1,t,1. if s>0 else 0.)
        return pt[0]+s*(.15-.083*t+de)*(1.-j*j),pt[1]*j,pt[2]+(.062+.013*t)*(1.-j*j)
    tgrid=[0.,.07,.173,.32,.52,.684,.809,.91,1.]
    js=np.linspace(-1,1,15)
    for s in [-1,1]:
        patch(b,[[side(s,t,j) for j in np.linspace(0,1,15)] for t in tgrid],m,s<0)
        # A softened trapezoidal cutline, proud of the painted shell by 6 mm.
        def interval(t):
            return .059+.053*u+.013*t+.032*(2*t-1)**8, .973-.024*t-.018*(2*t-1)**8
        def win(t,k,dd=.006):
            k0,k1=interval(t)
            return side(s,t,k0+(k1-k0)*k,dd)
        tt=(.081,.099,.146,.293,.586,.779,.863,.9,.912)
        patch(b,[[win(t,j) for j in np.linspace(0,1,15)] for t in tt],'sportglass',s<0)
        for t0 in [tt[0],tt[-1]]:
            trim(b,[win(t0,j,.012) for j in np.linspace(0,1,13)],.011 if t0<.5 else .008,'wheelcast')
        for j in [0.,1.]:
            trim(b,[win(t,j,.012) for t in tt],.012,'wheelcast')
        for x in [-1.186 if suv else -.979,-.183]:
            patch(b,[[side(s,t,(x+e-.065*t-section(t)[0])/(section(t)[1]-section(t)[0]),.014)
                      for e in [-.086,-.068,.013,.042]] for t in tt if x>-.8 or t<(.94 if suv else .79)],'smokeauto',s<0)
        patch(b,[[pane(s,t,j) for j in js] for t in tgrid],'carwindow',s>0)
        for j in (-1.,1.):
            trim(b,[pane(s,t,j) for t in tgrid],.031,m)
        trim(b,[pane(s,.085,j,.01) for j in js],.013,'paintseam')
        # Belt seam, recessed door joints, pull handles, side indicator and mirrors.
        for x in (-.941,-.184,.957):
            pts=[(x+k,s*(width(x+k)+v),z) for k,v,z in [(.0,-.021,.219),(.0,-.006,.456),(-.005,.002,.66),
                                                          (-.021,.002,width(x,2)-.02),(-.032,-.026,width(x,2)+.019)]]
            trim(b,pts,.005,'paintseam',4)
        for x in [-.737,.061]:
            oval(b,(x,s*(.922+w),.763+.041*u),(.095,.021,.021),'autosill',10,5)
            oval(b,(x,s*(.937+w),.767+.041*u),(.099,.023,.015),'steelrim' if suv else m,10,5)
        b.rod((.779,.849*s,z0+.038),(.768,.99*s,z0+.134),.037,'autosill',7)
        oval(b,(.77,1.012*s,z0+.137),(.094,.125,.069),m,14,8)
        oval(b,(.701,1.013*s,z0+.142),(.022,.099,.047),'carwindow',12,6)
        trim(b,[(.818,.955*s,z0+.118),(.823,1.096*s,z0+.128)],.009,'ledstrip')
    for offset in [-.67,.1]:
        trim(b,[pane(1,.126+k*.078,offset+.697*k,.021) for k in np.linspace(0,1,7)],.009,'autosill')
    def roof(k,j,r=0):
        x,y,z=side(1,1.,k)
        return x+.067*(2*k-1)*(1.-j*j),y*j,z+.075*(1.-j*j)+r
    patch(b,[[roof(k,j) for j in js] for k in np.linspace(0.,1.,11)],m)
    patch(b,[[roof(k,j,.006) for j in np.linspace(-.814,.814,11)] for k in np.linspace(.155,.839,9)],'sportglass')
    for s in [-1,1]:
        if suv:
            trim(b,[roof(k,s*.827,.037) for k in np.linspace(.06,.914,8)],.025,'wheelcast',8)
            for k in [.12,.81]:b.rod(roof(k,s*.827),roof(k,s*.827,.038),.033,'autosill',6)
        trim(b,[roof(k,s,0) for k in np.linspace(0,1,12)],.034,m,7)
    # Radiator mesh and the signature light surfaces are modelled, including side returns.
    b.block((2.273,0),.032,1.034,.265,.242,'lowergrill')
    for j in range(6):b.block((2.289,0),.014,1.012-.036*j,.273+.039*j,.011,'autogrid')
    for j in range(-10,11):b.block((2.287,.044*j),.014,.009,.27,.224,'autogrid')
    b.block((2.276,0),.033,.983,.516,.1,'autosill')
    b.block((2.299,0),.019,1.033,.586,.011,'brushedrim')
    for s in [-1,1]:
        b.block((2.304 if s>0 else -2.26,0),.023,.453,.351 if s>0 else .47,.131,
                'fleetgreen' if m=='carwhite' and not suv else 'fleetblue')
        b.block((2.311 if s>0 else -2.269,0),.014,.407,.358 if s>0 else .478,.007,'steelrim')
        for end in [-1,1]:
            shape=([(2.279,.423,.526),(2.272,.529,.546),(2.237,.688,.557),(2.152,.82,.594),(2.039,.877,.66),(1.85,.913,.729)]
                   if end>0 else [(-2.253,.313,.668),(-2.253,.621,.655),(-2.232,.745,.657),(-2.146,.847,.681),(-2.024,.926,.71),(-1.912,.939,.724)])
            def lens(k,dx=.0):
                return [(x+end*dx,s*(y+w+.314*dx),z+.061*u+(.125 if i<3 else .079 if i<5 else .012)*k)
                        for i,(x,y,z) in enumerate(shape)]
            patch(b,[[(x-.057*end,.938*y,z-.012) for x,y,z in lens(0)],lens(0),lens(.94),[(x-.091*end,.876*y,z-.054) for x,y,z in lens(.94)]],'smokeauto' if end>0 else 'redtrim',s==end)
            patch(b,[lens(.49,.011),lens(.94,.011)],'wheelcast' if end>0 else 'lensruby',s==end)
            trim(b,lens(.126,.015),.013,'ledstrip' if end>0 else 'lensruby')
            trim(b,lens(.913,.015),.01,'ledstrip' if end>0 else 'lensruby')
        oval(b,(2.241,.642*s,.369),(.056,.111,.067),'autosill',10,4)
        oval(b,(2.283,.634*s,.388),(.023,.069,.026),'wheelcast',10,4)
        b.rod((-2.214,.632*s,.211),(-2.278,.632*s,.211),.061,'wheelcast',12)
        b.rod((-2.274,.632*s,.211),(-2.282,.632*s,.211),.049,'autosill',12)
    return b.save((0,0,0),True)
