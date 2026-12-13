"""Venture Valley. The sunken square follows the community plan P7/08 and /14.
D1/08–11 for signs, exhibition treatment, shelving and a seating vignette.
The room layout behind the glass is a reconstruction, not a floor plan.
"""
from facade import *
from planted import valley as a,valley_studio
from scatter import oval,cloud
palette("""
ventureclear=354554 ventblond=b99568 ventoak=ad7c52 ventash=deccaf ventpine=83765f
ventred=d2342e ventbrown=6b423a ventgold=f5bd51 ventsand=fbdeaa ventsun=f8b224
ventpost=333338 ventblack=222126 ventgrey=a99d96 ventfloor=c6c2b6 ventwarm=fdf5ee
ventrack=ededec ventsteel=58585c venttab=efe8df ventinfo=c9e0ed ventgrass=234b33
ventleaf=568037 venthole=4d4945 ventedge=d7d1c4
""")
M=STREET+'/朋园 · 创业谷'
T=a.t;Z=-2.842
def box0(b,x,y,l,w,z,h,m):b.block(a(x,y),l,w,z+Z,h,m,T)
def beam(b,p,q,r,c,n=8):
    def u(x,y,z):return a(x,y,z+Z)
    b.rod(u(*p),u(*q),r,c,n)
def display(b):
    # The north room shares the long opening with the exterior planter.
    b.solid(valley_studio,Z-.697,.685,'concrete','ventfloor')
    box0(b,0,-16.266,32.264,13.996,-.018,.02,'ventfloor')
    box0(b,0,-16.262,32.65,14.207,2.772,.201,'ventedge')
    box0(b,0,-22.99,32.55,.332,-.21,3.122,'ventwarm')
    for x in (-16.114,16.114):
        box0(b,x,-16.1,.339,14.36,-.177,3.024,'ventwarm')
    for xx in [-12.32,-6.213,.0,6.23,12.32]:
        box0(b,xx,-16.131,.427,.436,.0,2.801,'ventedge')
        box0(b,xx,-16.14,.566,13.615,2.605,.169,'ventwarm')
        box0(b,xx,-9.728,.371,.406,.011,2.759,'ventwarm')
    for j in range(-11,12):
        x=j*1.394
        box0(b,x,-9.373,1.349,.021,.073,2.524,'ventureclear')
        box0(b,x-.696,-9.377,.087,.092,.0,2.689,'ventblack')
        for dz in [.057,2.1,2.59]:box0(b,x,-9.353,1.356,.093,dz,.082,'ventpost')
        if abs(j)%6==1:
            for v in (-1,1):box0(b,x+.521*v,-9.296,.037,.044,.839,.594,'ventblack')
        else:
            box0(b,x,-9.337,.957,.013,1.203,.282,'ventedge')
            box0(b,x,-9.313,.126,.011,1.226,.224,'ventred')
    for sign in [-1,1]:
        box0(b,sign*16.522,-9.295,1.045,.674,-.113,3.021,'ventpost')
    for i in range(6):
        y=-10.918-i*2.108
        box0(b,0,y,31.761,.066,2.536,.087,'ventrack')
        for j in range(7):
            x=-13.415+4.47*j
            box0(b,x,y,1.39,.092,2.489,.069,'yijlight')
        if i%2:
            beam(b,(-6.271,y-.182,2.554),(15.928,y-.182,2.554),.043,'ventred')
def seating(b):
    rng=random.Random(153)
    # Multi-level open shelving with cantilevered boxes, books and planters.
    for k in range(4):
        x=3.611+k*3.325;y=-13.075 if k%2 else -13.411
        for i in range(5):
            z=.074+.412*i
            box0(b,x,y,2.008,.318,z,.042,'ventblond')
            for s in [-1,1]:
                box0(b,x+s*.895,y,.038,.304,z-.064,.484 if i<4 else .081,'ventpost')
            box0(b,x+(-1)**i*.452,y,.044,.31,z-.342 if i else .0,.38 if i else .097,'ventoak')
            if i>3:continue
            for j in range(rng.randint(3,10)):
                l=.04+rng.random()*.006;h=.192+rng.random()*.097
                m=rng.choice(['ventpost','ventred','ventgold','venttab','ventbrown','ventedge','ventpine'])
                q=x-.812+j*.051 if i%2 else x+.816-j*.051
                box0(b,q,y,l,.163,z+.047,h,m)
                box0(b,q,y-.091,l,.006,z+h*.737,.024,'venttab')
            if i==1:
                box0(b,x,y,.295,.251,z+.04,.157,'ventwarm')
                for j in range(14):
                    ang=j*2.37
                    oval(b,a(x+.121*cos(ang),y+.113*sin(ang),Z+z+.24+.073*sin(j)),(.104,.044,.031),'ventgrass' if j%2 else 'ventleaf',7,4,T+ang)
        box0(b,x,-11.448,2.208,.841,.064,.346,'ventsun')
        box0(b,x,-11.767,2.208,.216,.41,.424,'ventsun')
        for s in [-1,1]:box0(b,x+s*.985,-11.448,.181,.842,.407,.191,'ventgold')
    # Worktables. Lightweight criss-cross seat shells, as in the reference.
    locations=[(x,y)for x in (3.017,7.441,11.73)for y in (-15.376,-19.116)]
    for i,(x,y) in enumerate(locations):
        box0(b,x,y,2.316,1.121,.734,.053,'venttab')
        for u in [-1,1]:
            for v in [-1,1]:beam(b,(x+u*1.006,y+.421*v,.027),(x+u*.736,y+.279*v,.743),.035,'ventedge')
            for j in [-1,0,1]:
                px=x+.719*j;py=y+u*.867
                m='ventred' if (i+j+u)%4==0 else 'ventpost'
                for k in [-1,1]:
                    for v in [-1,1]:
                        beam(b,(px+.213*k,py+.181*v,.014),(px-.085*k,py+.084*v,.415),.014,'ventsteel')
                oval(b,a(px,py,Z+.423),(.252,.231,.037),m,14,5,T)
                for k in range(6):
                    d=k/5
                    beam(b,(px-.217+.434*d,py+.163*u,.428),(px+.214-.427*d,py+.243*u,.816-abs(d-.5)*.114),.016,m)
                    beam(b,(px+.216,py+.124*u,.45+.27*d),(px-.216,py+.126*u,.457+.28*d),.014,m)
                for side in [-1,1]:beam(b,(px+side*.213,py+.106*u,.414),(px+side*.214,py+.218*u,.782),.017,m)
                beam(b,(px-.214,py+.214*u,.78),(px+.214,py+.214*u,.78),.018,m)
def exhibits(b):
    box0(b,-7.773,-20.661,15.318,.173,.0,2.689,'ventrack')
    box0(b,-.118,-18.311,.214,8.973,.0,2.824,'ventwarm')
    # Perforated white exhibition wall, warm panels, overhead track lighting
    for i in range(7):
        x=-14.613+i*2.003
        box0(b,x,-20.505,1.959,.125,.1,2.43,'ventedge')
        box0(b,x,-20.418,1.162,.062,.412,1.958,'ventred' if i%3==0 else 'ventsand')
        box0(b,x,-20.379,1.142,.017,2.133,.226,'ventred')
        box0(b,x,-20.373,.913,.023,.592,.521,'ventwarm')
        box0(b,x,-20.372,.915,.024,1.339,.59,'ventbrown' if i%2 else 'ventgold')
        for j in range(4):box0(b,x,-20.351,.728-.107*j,.014,.718+.064*j,.027,'ventash')
        for k in [-3,-2,-1,1,2,3]:
            for j in range(24):
                box0(b,x+.556*(1 if k>0 else -1)+.101*k,-20.431,.039,.013,.222+j*.093,.039,'venthole')
        beam(b,(x,-19.78,2.614),(x,-19.924,2.366),.065,'ventwarm')
        beam(b,(x,-19.924,2.366),(x,-19.948,2.314),.061,'yijlight')
    box0(b,-8.,-19.81,15.242,.063,2.576,.069,'ventpost')
    box0(b,-15.76,-16.338,.113,3.852,.513,2.043,'ventpost')
    box0(b,-15.69,-16.338,.056,3.657,.616,1.851,'ventinfo')
    text3('创业谷 · 展示厅','同济大学   创业谷',a(-15.644,-16.33,Z+1.582),T+pi/2,.303,'ventred',M,.009)
    for i in range(4):
        x=-12.905+i*2.928
        box0(b,x,-16.436,1.058,1.047,.0,.836,'ventwarm')
        box0(b,x,-16.436,1.084,1.071,.83,.059,'ventedge')
        for j in range(4):box0(b,x-.289+j*.193,-16.439,.164,.361,.887,.159+(i+j)%4*.124,'ventgold' if (j+i)%3 else 'ventred')
def studio():
    b=Body('创业谷 · 玻璃展廊与共创区',M,{'参考':'D1/10、11；棚下空间按活动照片及外观推断，墙线与家具非实测。'})
    display(b)
    if HI:
        seating(b);exhibits(b)
        if bpy:
            for x in [-11.836,-4.31,4.31,11.818]:
                for y in [-12.983,-18.051]:
                    d=bpy.data.lights.new('创业谷 · 阅读灯','AREA');d.shape='RECTANGLE';d.size=4.491;d.size_y=2.417
                    d.energy=149.94 if x>0 else 127.411;d.color=(1.,.907,.783)
                    d.use_custom_distance=True;d.cutoff_distance=12.9
                    ob=bpy.data.objects.new(d.name,d);collection(M).objects.link(ob);ob.location=a(x,y,-.549);ob.rotation_euler.z=T
    b.save()
def views(cam):
    def p(x,y,z):return a(x,y,Z+z)
    cam('303 创业谷 · 共创空间',p(10.994,-18.113,1.476),p(7.45,-12.769,1.37),0,23.46)
    cam('304 创业谷 · 窗前',p(5.676,-15.365,1.361),p(3.37,-10.259,1.281),0,23.115)
    cam('305 创业谷 · 展廊',p(-1.741,-18.609,1.472),p(-12.676,-18.278,1.563),0,21.818)
    cam('306 创业谷 · 立体字',p(11.998,-5.771,1.682),p(2.118,5.99,3.157),0,29.673)
    cam('307 创业谷 · 朋园三号楼',p(-12.753,1.12,1.532),p(.116,-9.412,4.236),0,19.149)
