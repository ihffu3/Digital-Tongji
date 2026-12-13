"""Open campus shuttle and paired waiting canopies below the eastern and western spans.
Rear frame and safety-colour trim informed by G1/32.
"""
from streets import *
from automotive import patch,trim
from facade import text3
palette('fleetnavy=203658 fleetedge=5375a1 fleetbase=414751 fleetwhite=e6e5da orangefoam=ed582a reflector=e60617 fleetseat=c49b66 fleetled=edf2fb fleetchrome=bec7cc busstop=dba62a')
def bodywork(b):
    def rim(z,x1,x2,y,r):
        pts=[]
        for k,(x,y0) in enumerate([(x2-r,y-r),(x1+r,y-r),(x1+r,-y+r),(x2-r,-y+r)]):
            for a in np.linspace(pi/2*k,pi/2*(k+1),7):
                pts.append((x+r*cos(a),y0+r*sin(a),z))
        return pts
    def molding(prof,paint,top=True):
        rings=[rim(*v) for v in prof]
        b.face(rings[0][::-1],paint)
        patch(b,rings,paint,True,True,True)
        if top:b.face(rings[-1],paint)
    molding([(2.025,-2.281,2.355,.754,.132),(2.063,-2.305,2.401,.787,.143),
             (2.167,-2.305,2.401,.787,.143),(2.206,-2.264,2.349,.745,.138),
             (2.234,-2.16,2.29,.662,.15)],'fleetwhite')
    molding([(2.035,-2.298,2.379,.77,.135),(2.057,-2.306,2.4,.789,.144)],'fleetnavy',False)
    for v in range(-3,4):b.block((.018,v*.176),4.201,.047,2.233,.017,'fleetwork')
    for v in range(-2,3):
        b.block((.256,v*.22),3.26,.018,2.016,.014,'fleetchrome')
    for v in [-1,1]:
        b.block((.069,.779*v),2.636,.059,.229,.058,'matblack')
        b.block((.069,.816*v),2.623,.027,.251,.109,'fleetchrome')
        for k in range(-6,7):
            b.block((k*.186,.832*v),.092,.013,.282,.036,'steelrim')
        for x in (-1.6,1.738):
            trim(b,[(x+.329*cos(a),v*.747,.292+.329*sin(a)) for a in np.linspace(0.,pi,22)],.027,'fleetnavy')
            b.rod((x,.738*v,.287),(x,.789*v,.287),.167,'fleetchrome',20)
            b.rod((x,.792*v,.287),(x,.811*v,.287),.068,'graphite',12)
            for k in range(7):
                t=k*pi/3.5
                y=.287+.127*sin(t);xx=x+.127*cos(t)
                b.rod((xx,.787*v,y),(xx,.798*v,y),.024,'autosill',7)
    molding([(.269,1.998,2.342,.714,.134),(.307,1.931,2.382,.755,.157),
             (.424,1.897,2.381,.753,.167),(.544,1.891,2.349,.742,.182)],'fleetnavy')
    molding([(.507,1.912,2.354,.731,.142),(.661,1.941,2.344,.719,.15),
             (.749,1.936,2.31,.7,.131),(.849,1.925,2.183,.699,.085)],'fleetwhite')
    molding([(1.868,1.859,2.167,.686,.074),(1.944,1.814,2.337,.727,.134),(2.047,1.79,2.393,.711,.079)],'fleetwhite')
    molding([(.26,-2.277,-1.81,.684,.132),(.315,-2.31,-1.81,.714,.11),(.604,-2.301,-1.836,.717,.11)],'fleetnavy')
    molding([(.563,-2.298,-2.072,.714,.118),(.798,-2.235,-2.055,.687,.119),(.873,-2.201,-2.054,.676,.107)],'fleetwhite')
    for d in [1,-1]:
        for h in [.311,.453]:
            b.block((2.378,.471*d),.024,.157,h,.017,'reflector')
        oval(b,(2.321,.511*d,.648),(.053,.176,.091),'fleetbase',16,7)
        oval(b,(2.352,.518*d,.661),(.032,.134,.061),'fleetchrome',16,7)
        for k in [-.056,.02]:
            b.rod((2.365,d*(.517+k),.653),(2.395,d*(.517+k),.653),.039,'fleetled',14)
        b.rod((2.361,.636*d,.651),(2.377,.636*d,.651),.026,'orangefoam',12)
        trim(b,[(2.322,.556*d,.792),(2.338,.399*d,.784),(2.346,.051*d,.771)],.009,'fleetbase')
        b.rod((-2.268,.506*d,.67),(-2.32,.506*d,.67),.093,'fleetbase',16)
        b.rod((-2.304,.506*d,.67),(-2.327,.506*d,.67),.072,'reflector',16)
        b.rod((-2.308,.506*d,.67),(-2.336,.506*d,.67),.045,'orangefoam',16)
        oval(b,(2.046,.84*d,1.523),(.033,.094,.116),'carwindow',12,7)
        b.block((-2.029,d*.632),.019,.037,1.685,.291,'fleetchrome')
        for k in range(-2,4):
            b.rod((-2.109,.106*k,1.061),(-2.109,.106*k,1.945),.008,'fleetchrome',5)
    for k in range(5):b.block((-2.122,0),.037,1.32,1.077+.197*k,.022,'fleetchrome')
    for z in [.913,1.95]:
        b.block((-2.162,0),.079,1.38,z,.065,'fleetbase')
    # Round orange flotation ring on the rear rack, with ties and four inset bands.
    for i in range(44):
        def v(k):return -2.221,.311*cos(k*pi/22),1.498+.311*sin(k*pi/22)
        b.rod(v(i),v(i+1),.072,'orangefoam' if i%11 else 'inkgold',12)
    for d in [-1,1]:
        b.rod((-2.177,.371*d,.937),(-2.177,.371*d,1.991),.018,'graphite')
    b.block((-2.311,0),.024,.863,.298,.251,'fleetnavy')
    b.block((2.389,0),.029,.407,.306,.147,'fleetblue')
    b.block((2.317,0),.083,.391,.54,.16,'fleetbase')
    for k in range(5):b.block((2.364,0),.014,.36,.555+.027*k,.01,'fleetchrome')
    b.rod((2.166,-.657,.928),(1.882,-.653,2.011),.017,'matblack',7)
    b.rod((2.186,.661,.928),(1.874,.672,2.011),.019,'matblack',7)
    for x in [-1.484,-.608,.274,1.16]:
        for v in [-1,1]:
            trim(b,[(x,.688*v,1.158),(x+.128,.688*v,1.244),(x+.217,.688*v,1.243),(x+.238,.688*v,1.13)],.019,'fleetchrome')
            oval(b,(x+.192,.31*v,.889),(.206,.306,.039),'fleetseat',12,6)
        b.block((x-.058,0),.012,1.29,1.011,.168,'fleetnavy')
        for k in range(12):
            b.block((x-.064,k*.105-.567),.02,.084,1.039,.114,'fleetedge')
def busletters(records):
    for j,(p,t,sz) in enumerate(records):
        a=Axis(p[:2],t);z=p[-1]
        text3('接驳车 · 车尾 %02d'%j,'平安同济',a(-2.332,0,.428+z),t-pi/2,.169,'fleetwork',MOB+'/中央大道',.005)
        text3('接驳车 · 车牌 %02d'%j,'同 济 '+str(j+1).zfill(2),a(2.411,0,.379+z),t+pi/2,.071,'fleetled',MOB+'/中央大道',.005)
def waiting():
    a=STAR
    b=Body('星环下 · 上下客站',FURN,{'依据':'G1/32。站台和小棚按照片估计尺寸。'})
    for d in [-1,1]:
        m='starcarmine' if d==1 else 'starteal'
        for j in [-1,1]:
            b.block(a(10.926*d,19.71*j),6.193,23.769,.07,.054,'concrete',a.t)
            for idx in range(33):
                k=7.88+.726*idx
                b.block(a(7.915*d,k*j),.167,.713,.081,.166,'busstop' if j>0 and d>0 or d<0 and j<0 else 'stone',a.t)
            b.block(a(12.593*d,21.377*j),2.763,12.411,2.799,.102,m,a.t)
            b.block(a(12.727*d,21.377*j),2.346,12.367,2.899,.034,'yijglassrail',a.t)
            for y in np.arange(-6.,6.05,2.):
                b.block(a(12.453*d,21.377*j+y),2.69,.043,2.928,.048,'metal',a.t)
            for y in [-5.982,-1.999,1.999,5.982]:
                b.block(a(13.359*d,21.377*j+y),.127,.107,.111,2.7,'wayfind',a.t)
                b.block(a(12.744*d,21.377*j+y),1.84,.083,2.699,.104,'wayfind',a.t)
                b.rod(a(13.38*d,21.377*j+y,2.067),a(12.34*d,21.377*j+y,2.724),.043,'steel',6)
            for y in [-4.,0.,4.]:
                b.block(a(13.311*d,21.377*j+y),.06,3.74,.805,1.286,'yijglassrail',a.t)
                b.block(a(13.253*d,21.377*j+y),.031,3.61,1.636,.105,m,a.t)
                for k in range(5):b.block(a((12.48+.079*k)*d,21.377*j+y),.064,3.593,.511,.056,'teak2',a.t)
                for f in [-1.,1.]:b.block(a(12.674*d,21.377*j+y+1.42*f),.424,.069,.123,.417,'graphite',a.t)
            if j==1 and d==1:
                text3('复楼 · 站名','同济大学     校区巴士',a(11.188,21.377,2.764),a.t-pi/2,.225,'fleetwork',FURN,.006)
                b.block(a(11.223,21.377),.068,7.552,2.553,.357,m,a.t)
    b.save()
