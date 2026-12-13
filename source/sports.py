"""Running tracks, ball sport facilities, driving range and surface testing grounds."""
from terrain import *
palette("""
blueball=32557a rtrack=af4031 rtrack2=ad4839 darktrack=973e36 sportgrass=3e7850 sportgrass2=447c52 sportgrass3=254d3d sportgrass4=2b5441
fence=265b53 sandy=d9c498 deepcourt=275b77 clayball=b8583f midfield=427551 shoal=decbaf
""")
def net(b,p,q,z,h,m='fence',pitch=3.8,grid=.8,posts=True,r=.065):
    L=dist(p,q)
    if posts:
        for j in range(ceil(L/pitch)+1):
            b.cyl(lerp(p,q,j/ceil(L/pitch)),r,z,h,m,6)
        b.band(p,q,r*1.45,z+h-.08,.08,m)
        b.band(p,q,r*1.45,z+.12,.08,m)
    if HI and grid and h/grid>1:
        for j in np.arange(grid,L,grid):
            b.block(lerp(p,q,j/L),.019,.019,z,h,m)
        for j in np.arange(grid,h,grid):
            b.band(p,q,.018,z+j,.018,m)
def tor(b,o,r,z,width,m,n=20):
    if HI:
        pts=arc(o,r,n=n)
        for p,q in zip(pts,pts[1:]):b.rod((*p,z),(*q,z),width/2,m,5)
    else:b.cyl(o,r,z,width,m,10)
def lights(b,c,t,h=20,f=1):
    a=Axis(c,t)
    b.cyl(c,.42,0,.65,'plinth',10)
    b.cyl(c,.18,.65,h-.5,'metal',10,.105)
    l=1.2*f+.49
    b.block(a(0,0),.17,l,h-.55,.14,'metal',t)
    for j in range(3*f):
        for k in range(f):
            d=(j-(3*f-1)/2)*.415
            b.block(a(0,d),.32,.39,h-.45+k*.54,.5,'graphite',t)
            b.block(a(.173,d),.062,.34,h-.415+k*.54,.44,'lamp',t)
    if HI:
        b.block(a(-.35,0),.8,l,h-.65,.11,'zinc',t)
        b.block(a(-.74,0),.08,l,h+.23,.08,'metal',t)
        for j in [-.48,0,.48]:b.block(a(-.74,j*l),.08,.08,h-.54,.83,'metal',t)
def goal(b,c,t,z):
    a=Axis(c,t)
    for s in (-1,1):
        b.cyl(a(0,s*3.66),.063,z,2.44,'white',8)
        b.rod(a(0,s*3.66,z),a(2.1,s*3.66,z),.046,'white')
        b.rod(a(0,s*3.66,z+2.44),a(1.06,s*3.66,z+2.44),.044,'white')
        b.rod(a(1.06,s*3.66,z+2.44),a(2.1,s*3.66,z),.035,'white')
    b.rod(a(0,-3.66,z+2.44),a(0,3.66,z+2.44),.063,'white',8)
    if HI:
        for y in np.arange(-3.66,3.67,.218):
            b.rod(a(1.06,y,z+2.44),a(2.1,y,z),.006,'cement',4)
            b.rod(a(0,y,z+2.44),a(1.06,y,z+2.44),.006,'cement',4)
        for h in np.arange(0,2.45,.204):
            b.rod(a(2.1-h*.424,-3.66,z+h),a(2.1-h*.424,3.66,z+h),.006,'cement',4)
palette('redlane=a44234 sandlip=bca17c jumpbar=993827 jumpbuff=c8ad7e')
def jump_zone(b,a):
    b.solid(track_ext-stadium(a.c,a.t,46.27),.054,.071,'rtrack','redlane',False)
    # S1, east straight. Two opposing pairs of pits, take-off boards and kerbs.
    for v,lo,hi in [(-48.487,-6.761,71.921),(-51.545,2.624,78.485)]:
        x0=lo+4.372;x1=hi-4.372
        b.block(a((lo+hi)*.5,v),hi-lo,2.814,.126,.007,'rtrack2',a.t)
        for u in (-1,1):
            b.band(a(x0+4.716,v+u*.609),a(x1-4.716,v+u*.609),.045,.134,.009,'courtline')
        for x,d in [(x0,1.),(x1,-1.)]:
            b.block(a(x,v),8.796,2.817,.131,.014,'jumpbar',a.t)
            b.block(a(x,v),8.567,2.611,.136,.011,'sandy',a.t)
            for m in (-1,1):
                b.block(a(x,v+m*1.364),8.799,.086,.143,.017,'sandlip',a.t)
                b.block(a(x+4.324*m,v),.134,2.78,.143,.023,'sandlip',a.t)
            for n in [1.641,10.62]:
                b.block(a(x+(4.483+n)*d,v),.232,1.234,.134,.016,'courtline',a.t)
                b.block(a(x+(4.633+n)*d,v),.059,1.231,.134,.014,'jumpbar',a.t)
            for j in range(12):
                b.block(a(x+(6.8+j*1.051)*d,v+.798),.047,.243 if j%4==0 else .127,.143,.009,'courtline',a.t)
    # Home straight facing the grandstand.
    for j in range(9):
        v=36.5+j*1.22
        for p,q in [(-79.01,-42.207),(42.207,73.573)]:
            b.band(a(p,v),a(q,v),.071,.144,.006,'courtline')
        if j<=6:
            b.band(a(-77.814,46.31+j*1.219),a(73.03,46.31+j*1.219),.067,.143,.011,'courtline')
    for x in (-61.631,38.369,48.369,58.369):
        b.block(a(x,45.002),.081,17.046,.148,.007,'courtline',a.t)
    for j in range(15):
        b.band(a(-59.689-1.041*j,54.),a(-59.689-1.041*j,54.363),.066,.145,.011,'courtline')
    b.plane((track_ext.buffer(.127)-track_ext)-stadium(a.c,a.t,46.35),.126,'cement')
def soccer(b,a,n):
    # True lane widths, 36.50 m inside radius. Standard pitch, goals and arcs.
    c=a.c;t=a.t;z=.176
    outer=stadium(c,t,46.34);inner=stadium(c,t,36.47)
    b.solid(outer,.024,.097,'concrete','rtrack' if n==0 else 'rtrack2',False)
    b.plane(outer-stadium(c,t,46.26),.124,'cement')
    for j in range(9):
        r=36.5+1.22*j
        b.plane(stadium(c,t,r+.068)-stadium(c,t,r-.067),.125,'courtline')
        for sign in (1,-1):
            b.block(a(42.195*sign,sign*(41.36)),.105,9.77,.126,.013,'white',t)
            if j<8:
                stagger=(3.833*j)/(r+.61)
                p=shift(a(42.195*sign,0),r,a.t+sign*pi/2-stagger)
                q=shift(a(42.195*sign,0),r+1.22,a.t+sign*pi/2-stagger)
                b.band(p,q,.105,.127,.011,'white')
    if n==0:
        b.plane(inner-a.r(0,0,112,69.2),.132,'darktrack')
        b.block(a.c,110,69.5,.132,.012,'sportgrass',t)
        jump_zone(b,a)
    else:
        for s in (-1,1):
            for f in (-1,1):b.plane(fillet(a.poly((s*62,f*4),(s*62,f*25),(s*76,f*4)),1.4),.131,'sportgrass')
        b.block(a.c,109,68.5,.133,.015,'sportgrass3',t)
    for j in range(18):
        b.block(a((j-8.5)*105/18,0),105/18+.002,68.,.15,.023,(['sportgrass','sportgrass2'] if n==0 else ['sportgrass3','sportgrass4'])[j%2],t)
    b.plane(a.r(0,0,105.15,68.15)-a.r(0,0,104.88,67.88),z,'white')
    b.block(a.c,.13,68.,z,.014,'white',t)
    b.plane(ring(c,9.21,.135),z+.005,'white')
    b.cyl(c,.21,z,.018,'white')
    for s in (-1,1):
        x=52.5*s
        goal(b,a(x,0),t+(s<0)*pi,z)
        for dx,dy in [(16.5,40.32),(5.5,18.32)]:
            b.line(a.pts((x,-dy*.5),(x-dx*s,-dy*.5),(x-dx*s,dy*.5),(x,dy*.5)),.13,z,.014,'white',.11)
        b.cyl(a(41.5*s,0),.19,z,.026,'white')
        b.plane(ring(a(41.5*s,0),9.22,.15).intersection(a.r(0,0,72,54)),z+.004,'white')
        for f in [-1,1]:
            p=a(x,f*34)
            b.plane(ring(p,1.09,.11,20).intersection(a.r(0,0,105,68)),z+.007,'white')
            b.cyl(p,.027,z,1.48,'white',6)
            b.face([(*p,z+1.46),(*p,z+1.15),(*shift(p,.46,t),z+1.24)],'yellow')
    for x in (-59,59):
        for s in (-1,1):
            p=a(x,s*46.) if n else a((76.056 if x>0 else -75.043),(-35.181 if s<0 else 36.184))
            if footprints.distance(Point(p))<2.:continue
            lights(b,p,angle(p,c),23.7 if n==0 else 16.,2 if n==0 else 1)
    for s in (-1,1):
        net(b,a(78.5*s,-14),a(78.5*s,14),.14,4,'fence',4.75,.57)
def basket(b,c,t):
    a=Axis(c,t)
    b.plane(a.r(0,0,28,15)-a.r(0,0,27.83,14.83),.161,'courtline')
    b.block(a.c,.087,15,.162,.011,'white',t)
    b.plane(ring(a.c,1.84,.09,32),.163,'courtline')
    for f in [-1,1]:
        b.block(a(11.11*f,0),5.73,4.87,.148,.01,'deepcourt',t)
        b.line(a.pts((14*f,2.46),(8.2*f,2.46),(8.2*f,-2.46),(14*f,-2.46)),.09,.161,.012,'courtline',.05)
        b.plane(ring(a(8.2*f,0),1.85,.09,24),.165,'courtline')
        b.plane(ring(a(12.425*f,0),6.80,.096).intersection(a.r(0,0,24.82,14.7)),.164,'courtline')
        for s in (-1,1):b.block(a(13.19*f,6.75*s),1.61,.095,.161,.011,'white',t)
        b.block(a(15.03*f,0),.81,.84,.143,.34,'fence',t)
        b.block(a(15.03*f,0),.26,.29,.48,3.08,'jade',t)
        b.block(a(13.94*f,0),2.28,.19,3.33,.24,'fence',t)
        b.rod(a(15*f,0,2.2),a(13.1*f,0,3.47),.068,'fence')
        b.block(a(12.8*f,0),.085,1.82,2.9,1.05,'frosted',t)
        for h in (2.89,3.94):b.block(a(12.8*f,0),.12,1.86,h,.04,'white',t)
        for s in [-1,1]:
            b.block(a(12.8*f,s*.919),.12,.04,2.9,1.049,'white',t)
            b.block(a(12.75*f,s*.286),.025,.045,3.143,.447,'line',t)
        for h in [3.147,3.572]:b.block(a(12.745*f,0),.023,.611,h,.043,'line',t)
        b.block(a(12.61*f,0),.354,.14,3.138,.054,'red',t)
        tor(b,a(12.37*f,0),.228,3.194,.031,'red',22)
        if HI:
            for j in range(10):
                p=shift(a(12.37*f,0),.224,j*pi/5)
                q=shift(a(12.37*f,0),.128,(j+.24)*pi/5)
                b.rod((*p,3.194),(*q,2.793),.005,'line',5)
                r=shift(a(12.37*f,0),.128,(j-.65)*pi/5)
                b.rod((*p,3.194),(*r,2.793),.0045,'line',5)
            tor(b,a(12.37*f,0),.128,2.793,.014,'line',14)
def tennis(b,c,t,tid):
    a=Axis(c,t)
    b.block(c,23.77,10.97,.14,.01,'bluecourt' if tid>=4 else 'deepcourt',t)
    b.plane(a.r(0,0,23.84,11.04)-a.r(0,0,23.68,10.88),.152,'courtline')
    for v in [-1,1]:
        b.block(a(0,4.115*v),23.77,.08,.15,.017,'white',t)
        b.block(a(6.4*v,0),.08,8.22,.15,.017,'white',t)
        b.cyl(a(0,v*6.38),.063,.13,1.13,'iron',8)
    b.block(c,12.8,.08,.15,.017,'white',t)
    net(b,a(0,-6.4),a(0,6.4),.173,.98,'iron',1,.159,False)
    b.line(a.pts((0,-6.4),(0,6.4)),.064,1.126,.062,'white')
def fields():
    for j,(c,t) in enumerate(FIELDS):
        b=Body(['北区田径场 · 主场','南区田径场'][j],SPORT)
        soccer(b,Axis(c,t),j)
        b.save()
    b=Body('室外篮球场 · 十二片',SPORT)
    a=BASKET
    b.solid(courts[1],.024,.118,'concrete','midfield',False)
    for x in range(6):
        for y in (-16,16):basket(b,a((x-2.5)*15.9,y),a.t+pi/2)
    for p,q in edges(courts[1]):net(b,p,q,.14,3.35,'fence',4.5,.81)
    for s in (-1,1):
        for t in (-46,0,46):lights(b,a(t,33*s),a.t-pi/2*s,9.35)
    b.save()
    b=Body('网球场 · 六片',SPORT)
    a=TENNIS
    b.solid(courts[0],.024,.115,'concrete','court',False)
    for p,q in edges(courts[0]):net(b,p,q,.14,3.89,'fence',4.5,.66)
    for i in range(3):
        for j in [0,1]:tennis(b,a((i-1)*32.,(j-.5)*17.3),a.t,i*2+j)
    for x in (-16,16):net(b,a(x,-18),a(x,18),.14,3.69)
    for s in (-1,1):
        for t in (-32,0,32):lights(b,a(t,18*s),a.t-pi/2*s,10.35)
    b.save()
    b=Body('体操场 · 高尔夫练习场',SPORT)
    b.solid((poly(263914853)-sportgrounds.intersection(courts[1]))-drive,.009,.117,'concrete','sandy',False)
    for i in (263927462,1456436384):
        g=poly(i)-drive
        b.plane(g,.036,'lawn')
    for i in (263927463,263927464):
        b.plane(poly(i),.041,'shoal')
    for p in ((-363,240),(-328,228),(-351,220),(-303,212)):
        b.plane(circ(p,3.81),.039,'green')
        b.cyl(p,.034,.039,1.63,'white',6)
        b.face([(*p,1.59),(*p,1.23),(*shift(p,.6,0),1.51)],'red')
    n=10
    for j in range(n):
        p=lerp((-353,271),(-303,224),j/(n-1))
        b.block(p,4.45,2.82,.06,.149,'deck',-.753)
        b.block(p,3.28,2.67,.209,.08,'darklawn',-.753)
    b.save()

def testgrounds():
    from proving import all_tracks
    all_tracks()

def sports():
    fields();testgrounds()
if __name__=='__main__':
    sports()
    print(stats)
