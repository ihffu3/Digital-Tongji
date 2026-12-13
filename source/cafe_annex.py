"""A west wing rental corner and approach. AN6 01–03, G1 63 and 65.
The identifiable stepped street corner and public cafe are built in 3D.
The back of house is closed. Layout, menu and teaching studio are indicative.
"""
from classroom import Local,chair
from roofs import *
from scatter import oval
FLOOR=1.644
GROUP=TEACH+'/观景平台餐厅'
palette("""
acglass=617a83 acsteel=979893 acivory=e4e3de acgrey=76797a acwire=453d34 acdark=242124
acash=51535b acfoot=42484c acbronze=847464 acrim=b9b4a6 acgold=dcbd86 acwood=b38b64
acboard=bb7952 acmaple=dab68c acbase=403d3c acstone=646267 acvein=877f72
acred=ba2326 acdeep=8b191d acseat=d76645 acbeige=ece6d5 acbevel=dad5ca acbottle=475d62
accushion=cd7357 acposter=efe1c9 acmenu=633324 acshade=52201a acpaper=f8f3df
acgrille=454a4d acgrille2=807c73 acmesh=414244 aclit=fff3c7 acrearlight=ffead7
acmoss=3e6652 acherb=658a4a acbread=e6b671 acwall=f0eee7 acpot=b07c48 acstripe=cd353a
""")
def plan():
    g=REG['X22']['g'].simplify(.42)
    c,l,w,t=extent(g)
    if l>w:l,w=w,l;t-=pi/2
    return Axis(c,t),l,w
def axis():
    a,l,w=plan()
    return Axis(a(-l/2+5.552,w/2-.197),a.t+pi)
def scene(title):
    return Local(Body('观景平台 · '+title,GROUP,{'出处':'AN6 及 G1/63','说明':'参照临窗座位、天花灯和柜台局部推绘，店内平面、菜单和家具示意。'}),axis(),FLOOR)
def glazing(c,x0,x1,y,h,n,red=False):
    b=c.b
    w=(x1-x0)/n
    for j in range(n):
        x=x0+(j+.5)*w
        c.face([(x-w/2,y,.041),(x+w/2,y,.041),(x+w/2,y,h-.033),(x-w/2,y,h-.033)],'arailglass')
        if red:
            c.B(x,y-.008,w-.034,.006,1.091,.017,'acred')
            c.B(x,y-.008,w-.035,.006,1.126,.011,'acred')
    for j in range(n+1):
        c.B(x0+j*w,y,.046,.109,0,h,'acivory')
    c.B((x0+x1)*.5,y,x1-x0+.046,.114,h-.049,.055,'acrim')
    c.B((x0+x1)*.5,y,x1-x0+.045,.094,.002,.044,'acgrey')
def street(b,a,l,w):
    u=axis();w0=5.39;front=Local(b,u,0)
    z=FLOOR
    b.block(a.c,l-.447,w-.365,.113,z-.117,'acdark',a.t)
    # Ground floor volume retains a real recess and two clear glazed faces.
    main=a.r(0,0,l-.626,w-.558)
    recess=u.r(.07,5.137,11.413,14.111)
    studio=u.r(-10.346,1.66,10.211,6.987)
    b.solid(main-(recess|studio),z,4.663-z,'tuvent')
    b.block(a.c,l-.229,w-.238,4.599,.257,'acivory',a.t)
    b.block(a.c,l-.177,w-.192,4.839,15.386-4.839,'acgrille',a.t)
    # Front louvres are individual angled blades, with periodic vertical keys.
    for side in [-1,1]:
        y=side*(w/2-.014)
        for j in range(37):
            zz=4.877+.279*j
            b.face([a(-l/2,y+.252*side,zz),a(l/2,y+.252*side,zz),a(l/2,y+.019*side,zz+.267),a(-l/2,y+.019*side,zz+.267)],'tuash'if j%4 else 'tuftile')
            b.block(a(0,y+side*.24),l,.046,zz,.039,'flashed',a.t)
        for k in range(11):
            x=l*(k/10-.5)
            b.block(a(x,y+side*.151),.094,.389,4.713,10.674,'tualu',a.t)
        x0=1.25
        for j in [-1,1]:
            x=x0+j*.202
            b.block(a(x,y+.29*side),.081,.223,4.777,10.62,'tualu',a.t)
        b.block(a(0,y+.046*side),l+.112,.513,4.591,.173,'tutop',a.t)
        for k in range(16):
            x=(k-7.5)*(l-.4)/16.
            b.cyl(a(x,y-.096*side),.071,4.564,.034,'aclit',14)
    c=front.at(z=z)
    # Hinged double doors, set back on the landing.
    glazing(c,-5.315,-1.762,-.031,2.91,3)
    glazing(c,1.762,5.394,-.031,2.91,3)
    glazing(c.at(5.392,.01,0,pi/2),0,12.135,0,2.916,10)
    for s in [-1,1]:
        v=c.at(1.761*s,0,0,pi/2)
        glazing(v,0,1.184,0,2.907,1)
        d=c.at(1.757*s,1.198,0,-.075*s)
        x=s*-.871
        d.B(x,.003,1.73,.044,.047,2.617,'arailglass')
        d.B(x,-.026,1.697,.018,.157,.293,'acred')
        for r in [0.,2.596]:
            d.B(x,0,1.762,.097,r,.061,'acivory')
        for x1 in [0,-s*1.729]:
            d.B(x1,0,.052,.096,.018,2.673,'acivory')
        d.R((-s*1.536,-.187,.651),(-s*1.536,-.187,1.722),.022,'steel',9)
        for zz in [.741,1.618]:d.R((-s*1.536,-.015,zz),(-s*1.536,-.186,zz),.019,'steel')
        d.B(x,.03,1.762,.074,2.659,.243,'acrim')
    for x in [-5.339,5.339]:
        c.B(x,.041,.193,.203,.01,2.837,'acivory')
        c.B(x,.047,.219,.237,.014,.127,'acgrey')
    c.B(.0,-.116,10.816,.18,2.717,.139,'acred')
    c.B(5.365,6.109,.163,12.267,2.717,.139,'acred')
    c.B(-1.962,.111,.676,.058,2.015,.684,'klight')
    text3('安楼西端 · 临窗灯箱','K',c.point(-1.962,.069,2.356),u.t,.695,'acred',TEACH,.009)
    # Raised wordmark and paired stripe panels stand in for the portrait sign.
    c.B(0,-.517,1.992,.177,4.07,1.942,'acdark')
    c.B(0,-.625,1.963,.075,4.093,1.899,'acivory')
    for sx in [-1,1]:c.B(.78*sx,-.677,.282,.041,4.626,1.306,'acred')
    text3('安楼西端 · 入口字标','KFC',c.point(0,-.696,5.133),u.t,.752,'acdeep',TEACH,.016)
    c.B(0,-.688,.86,.036,4.652,.053,'acdeep')
    # The stair has a narrow centre flight and three deep flanking terraces.
    width=3.973;run=3.253;start=-3.344
    rise=(FLOOR-.144)/10
    for j in range(10):
        x=start+(j+.5)*run/10
        top=.144+rise*(j+1)
        front.B(0,x,width,run/10+.002,.116,top-.116,'acash')
        front.B(0,x-.019,width+.046,run/10+.033,top-.031,.035,'acstone')
        front.B(0,x-.188,width,.029,top-.008,.012,'acrim')
    front.B(0,-.08,3.988,.175,.161,FLOOR-.162,'acash')
    for s in [-1,1]:
        x=s*(width/2+.01)
        for y in np.linspace(start+.19,-.27,4):
            zz=.223+rise*(1+floor((y-start)*10/run))
            front.C(x,y,.027,.112,.897+zz,'steel',10)
            front.C(x,y,.046,zz-.092,.089,'tutrim',12)
        for zz in [.523,1.032]:
            front.R((x,start,.144+zz),(x,-.069,FLOOR+zz),.029,'steel',12)
        tx=s*3.743
        for j in range(3):
            y=-2.903+j*1.01
            front.B(tx,y,3.438,1.013,.085,.248+j*.247,'acdark')
            front.B(tx,y,3.455,1.027,.324+j*.247,.057,'acbase')
        front.B(tx,-.077,3.445,.317,.124,FLOOR-.121,'acdark')
        front.B(tx,-.156,3.462,.229,FLOOR-.042,.044,'acrim')
        for j in range(5):
            front.B(tx-1.41+.685*j,-.239,.009,.017,.873,.714,'acfoot')
    # Narrow academy entrance to its left, seen from G1/63.
    r=front.at(-10.395,0)
    r.B(0,-.087,9.911,.481,.159,FLOOR-.163,'acdark')
    for j in range(10):
        y=-3.96+j*.361
        top=.144+rise*(j+1)
        r.B(0,y,9.727,.361,.119,top-.121,'acbase')
        r.B(.261,y,2.381,.359,top-.033,.038,'acwood')
        r.B(.26,y-.174,2.381,.029,top-.058,.064,'acmaple')
    r.B(0,-.314,9.821,.489,1.59,.054,'acfoot')
    r.B(0,2.223,9.897,4.486,1.542,.101,'kdesk')
    r.B(0,5.142,9.869,.172,1.543,3.042,'acbeige')
    r.B(-4.891,2.511,.261,5.024,1.62,2.986,'acstone')
    r.B(4.893,2.51,.31,5.107,1.634,2.972,'acdark')
    glazing(r.at(0,0,FLOOR),-4.87,4.88,.269,2.891,8,True)
    for x in [-4.827,4.692]:
        r.B(x,-.146,.376,.725,1.632,3.118,'acstone')
    r.B(4.678,-.524,.284,.062,1.81,2.577,'acdeep')
    for j,ch in enumerate('同济大学劳动教育实践基地'):
        text3('安楼 · 实践基地铭牌',ch,r.point(4.678,-.579,4.216-j*.194),u.t,.159,'acgold',TEACH,.007)
    for y in np.arange(.16,5.151,.149):
        r.B(0,y,9.983,.039,4.466,.127,'tutint')
    for x in [-3,-1,1,3]:
        r.B(x,3.62,1.57,.76,1.65,.742,'kbeech1')
        r.B(x,3.62,1.62,.794,2.391,.057,'kchalk')
        r.B(x,2.95,.424,.39,1.659,.465,'acgrey')
    # Glazed returns toward the lake.
    for dx in [-20.946,-18.137,-15.334]:
        front.B(dx,.017,.449,.683,.117,4.541,'tufascia')
    for j in range(2):
        x=-19.57+j*2.81
        front.B(x,-.046,2.56,.162,1.63,2.868,'tuglass')
        front.B(x,-.154,.054,.141,1.64,2.861,'tuwhite')
    front.B(-8.129,34.732,26.911,.191,.126,4.512,'tuglass')
    for x1 in np.arange(-21.515,5.438,1.713):
        front.B(x1,34.871,.121,.272,.127,4.581,'tualu')
    for v in np.arange(12.,34.296,2.797):
        front.B(5.233,v+.693,.051,2.641,.272,4.143,'tuglass3')
        front.B(5.332,v+.693,.237,.269,.127,4.601,'tupewter')

def drinks(c,x,y,z,seed):
    v=c.at(x,y,z)
    v.C(0,0,.035,0,.119,'acred' if seed%3==0 else 'acpaper',17,.047)
    for j in (0,1):
        v.C(0,0,.047,.113+j*.006,.008,'acivory',18,.05-.007*j)
    v.R((.016,0,.122),(.025,.01,.184),.0033,'acdeep',6)
    v.C(0,0,.041,.063,.013,'acivory' if seed%3==0 else 'acred',18,.043)
def round_table(c,r=.396,red=False,coffee=0):
    c.C(0,0,.218,.002,.029,'acdark',24,.212)
    c.C(0,0,.058,.031,.663,'acfoot',15,.035)
    c.C(0,0,.143,.685,.042,'acfoot',16,.174)
    c.C(0,0,r,.719,.038,'acbevel',42)
    c.C(0,0,r-.003,.757,.005,'acpaper',42)
    if red:
        disc=circ(c.a.c,r-.007,16)
        for x in [-.187,.188]:
            c.b.solid(c.a.r(x,0,.171,.814)&disc,c.z+.762,.002,'acstripe')
    c.B(0,0,.132,.074,.765,.002,'acdark')
    for j in [-1,1]:c.B(j*.044,0,.032,.048,.767,.002,'acivory')
    if coffee:
        drinks(c,-.158,.065,.766,coffee);drinks(c,.149,-.082,.766,coffee+1)
        c.rosette(-.017,-.213,.175,.088,.765,.009,'acbronze',.014)
        c.rosette(-.017,-.213,.164,.078,.774,.003,'acdark',.012)
def dining(c):
    rng=random.Random(1066)
    for k in range(13):
        x,y,angle=([(-3.116,1.218,.292),(3.148,1.201,-.252),
                    (4.294,2.949,1.27),(4.222,4.774,1.693),(4.224,6.59,1.379),(4.213,8.457,1.644),
                    (1.727,3.127,1.28),(1.647,5.087,.186),(1.697,7.282,.161),
                    (-3.724,3.193,1.631),(-3.611,4.881,1.83),(-3.74,6.533,1.417),
                    (4.19,10.346,1.66)])[k]
        v=c.at(x,y,0,angle)
        round_table(v,.412 if k<6 else .386,red=(k%3==2 or k==1),coffee=k if k in (2,4,7,10)else 0)
        for side in [-1,1]:
            p=v.at(side*.592,rng.uniform(-.063,.063),0,side*pi/2+rng.uniform(-.16,.19))
            chair(p,'red' if (side+2*k)%3 else 'gray',True)
    for x in [-4.858,-1.784,1.809,4.923]:
        c.B(x,.382,.251,.446,0,2.916,'acred')
    for x in [-5.197,5.117]:
        for y in [3.978,7.849,11.711]:
            c.B(x,y,.32,.376,.019,2.937,'acdeep')
            c.B(x-.018,y,.412,.399,.013,.235,'acfoot')
    # Narrow wooden sill and cables of the table lamps.
    c.B(5.208,6.092,.343,12.109,.856,.074,'acmaple')
    for x,y in [(3.216,.89),(-3.14,.94)]+[(4.397,y)for y in (2.949,4.774,6.59,8.457,10.346)]:
        c.C(x,y,.008,2.166,.739,'acwire',7)
        c.C(x,y,.049,2.133,.112,'acgold',12)
        oval(c.b,c.point(x,y,2.063),(.126,.126,.132),'aclit',18,11,c.a.t)
        c.C(x,y,.109,2.858,.037,'acdark',14)
    # Commercial tile ceiling, disc lights and extraction grilles.
    c.B(.041,6.151,10.911,12.287,2.876,.042,'acwall')
    for y in np.arange(.064,12.176,.631):c.B(.019,y,10.662,.016,2.862,.016,'acrim')
    for x in np.arange(-5.1,5.338,.621):c.B(x,6.081,.016,12.277,2.861,.015,'acrim')
    for k in range(6):
        y=.931+k*1.893
        for j in range(6):
            x=-4.173+j*1.69
            c.C(x,y,.089,2.832,.033,'acgrey',15)
            c.C(x,y,.074,2.825,.009,'acrearlight',15)
        if k%2==1:
            for x in [-2.741,2.224]:
                c.B(x,y,.719,.738,2.842,.032,'acivory')
                c.B(x,y,.579,.574,2.835,.007,'acgrey')
                c.B(x,y,.495,.481,2.822,.015,'acbeige')
    for x in [-2.826,.148,3.278]:
        for y in [1.113,4.454,7.717,10.833]:
            c.light(x,y,2.781,63 if y<3 else 51,2.33,2.44,tint(x,y))
def tint(x,y):
    return (1.,.782,.495) if y<2 or x>2 else (1.,.852,.664)
def menu(c,x,y,z,w,h,index):
    p=c.at(x,y,z)
    p.B(0,0,w+.028,.062,0,h+.054,'acdark')
    p.B(0,-.039,w,.015,.026,h,'acmenu' if index in (0,3)else'kpaper')
    p.B(-w*.411,-.062,.029,.009,h*.836,.092,'acstripe')
    p.B(-w*.368,-.062,.029,.009,h*.836,.092,'acstripe')
    p.B(-w*.325,-.062,.029,.009,h*.836,.092,'acstripe')
    p.B(.047,-.059,w*.561,.012,h*.864,.036,'acmaple' if index in (0,3)else 'acdeep')
    for j in range(2):
        a=p.at(w*(.234 if j else -.221),-.055,.021)
        if (index+j)%3:
            for y1,top,r,m in [(.177,.049,.137,'acbread'),(.214,.048,.144,'acshade'),(.245,.019,.148,'acherb'),(.267,.023,.134,'acred'),(.309,.076,.137,'acbread')]:
                oval(a.b,a.point(0,-.014,y1), (r,.009,top),m,17,6,a.a.t)
        else:
            for sign in [-1,1]:
                a.face([(.095*sign,-.007,.136),(.135*sign,-.007,.345),(0,-.007,.325),(0,-.007,.146)],'acstripe')
            a.B(0,-.014,.206,.009,.225,.027,'acpaper')
            a.R((0,-.022,.341),(.016,-.022,.404),.006,'acstripe')
        for k in [0,1]:
            a.B(0,-.02,.244 if k else .174,.011,.056+.021*k,.009,'acbronze')
def counter(c):
    c.B(-5.373,5.854,.119,12.,.01,2.859,'acbeige')
    c.B(.007,12.041,10.732,.124,0,2.911,'acbeige')
    for i in range(26):
        x=-4.863+i*.372
        c.R((x,11.956,.27),(x+.861,11.956,2.532),.011,'acred',5)
        c.R((x+.861,11.951,.28),(x,11.951,2.536),.012,'acred',5)
    c.B(-1.864,10.362,6.844,3.378,0,2.829,'acdark')
    c.B(-1.769,8.656,6.932,.247,.107,.824,'acwood')
    c.B(-1.769,8.582,6.955,.799,.904,.071,'acsteel')
    c.B(-1.769,8.427,6.905,.492,1.757,.478,'acdeep')
    c.B(-1.769,8.132,7.039,.231,1.714,.398,'acred')
    c.B(-1.769,8.099,7.03,.279,2.111,.71,'acdark')
    c.glyph('C O F F E E',-3.656,7.995,1.912,.207,'aclit')
    c.glyph('取 餐',.781,7.996,1.912,.196,'aclit')
    for j in range(6):
        x=-4.659+j*1.159
        menu(c,x,7.926,2.124,1.123,.624,j)
        c.B(x,8.492,.893,.151,.994,.661,'acfoot')
        c.B(x,8.406,.754,.052,1.083,.533,'kvent')
        if j in [3,4]:
            c.B(x,8.136,1.147,.485,.979,.548,'arailglass')
            for h0 in [1.113,1.364,1.517]:c.B(x,8.13,1.149,.492,h0,.028,'acsteel')
            for u in range(4):
                for z in [1.154,1.402]:c.B(x+(u-1.5)*.258,8.111,.218,.236,z,.096,'acbread')
        else:
            c.B(x,8.234,.317,.177,1.012,.124,'acdark')
            c.B(x,8.247,.078,.125,1.101,.247,'acgrey')
            c.B(x,8.167,.359,.097,1.237,.211,'acdark')
            c.B(x,8.107,.319,.011,1.254,.177,'kmarine')
            c.B(x,8.096,.226,.006,1.34,.043,'kpaper')
    for i in range(38):
        x=-5.035+i*.175
        c.B(x,8.521,.037,.049,.098,.773,'acboard')
    for x in [-1.813,-.528]:
        c.rosette(x,6.32,.565,.43,.045,.074,'acfoot',.034)
        c.B(x,6.316,.194,.195,.091,1.009,'acivory')
        c.B(x,6.32,.524,.165,.915,.997,'acbeige')
        c.B(x,6.221,.451,.031,1.024,.806,'acdark')
        c.B(x,6.196,.391,.021,1.068,.721,'kslide')
        c.B(x,6.18,.34,.013,1.64,.102,'acred')
        for k in range(3):
            c.B(x,6.178,.223,.01,1.301+k*.104,.022,'koutline')
    c.B(2.343,9.635,.137,4.639,0,2.839,'acbeige')
    c.B(2.418,9.655,.035,2.967,1.17,.847,'acposter')
    for j in range(8):c.B(2.447,8.487+j*.347,.032,.132,1.268,.647,'acred' if j%3 else 'acbronze')
def layout():
    c=scene('室内与临窗餐位')
    c.B(.041,6.012,10.807,12.321,-.053,.052,'acbase')
    rand=random.Random(202503)
    for j in range(16):
        for k in range(19):
            c.B(-4.989+.666*j,.289+.631*k,.662,.627,0,.015,rand.choice(['acbeige','kpaper','acbeige','acbevel']))
    dining(c);counter(c)
    c.finish()

def wing(b,g,h):
    a,l,w=plan()
    street(b,a,l,w)
    # The western side has a single long screen in three sections (G1/65).
    u=Axis(a(-l/2,0),a.t+pi/2)
    for s in [-1,1]:
        x=s*(l*.5-.087)
        for y in [-w/2+1.223,w/2-1.258]:
            tilebox=Axis(a(x,y),a.t)
            b.block(tilebox.c,.288,2.514,4.727,h-4.702,'tuash',a.t)
        for y in np.arange(-w/2+2.421,w/2-2.219,2.16):
            b.block(a(x+.104*s,y),.261,.092,4.687,h-4.673,'tualu',a.t)
    for zz in np.arange(4.791,15.348,.323):
        if zz<6.29 or zz>13.313:
            b.block(a(-l/2-.007,0),.225,w-4.644,zz,.288,'tuash',a.t)
    p=a(-l/2,-w/2+2.217);q=a(-l/2,w/2-2.217)
    louvres(b,p,q,6.361,6.988,.182,2.814)
    # The outer corner faces west, so lay the fine blades on its exposed face.
    for zz in np.arange(6.382,13.344,.198):
        b.block(a(-l/2-.192,0),.372,w-4.537,zz,.065,'tufin',a.t)
    for y in [-6.55,6.55]:
        b.block(a(-l/2-.257,y),.163,.38,4.738,h-4.561,'tuwhite',a.t)
    b.block(a.c,l+.264,w+.222,h-.172,.217,'tuftile',a.t)
    b.block(a.c,l-.251,w-.38,h+.046,.049,'roofgrit',a.t)
    parapet(b,g,h+.077,.354,.207,'silverash')
    rooftop_grid(b,g,h+.082,a.t)
    for sx in [-1,1]:
        for y in [-14.02,-11.142,-8.264,-5.386,5.386,8.264,11.142,14.02]:
            vent(b,a(7.136*sx,y),a.t,h+.123,6.611,1.941,1.291,True)
        b.block(a(7.121*sx,0),6.898,.23,h+.078,.142,'zinc',a.t)
    for x in np.arange(-10.417,10.711,2.061):
        fan(b,a(x,0),h+.134,.452)
    for y in [-13.114,13.114]:
        b.block(a(0,y),2.08,7.068,h+.114,.196,'acgrey',a.t)
        for j in range(6):b.block(a(.0,y-2.836+j*1.117),2.031,.104,h+.316,.056,'acivory',a.t)
    layout()
def views(cam):
    u=axis()
    for i,name,eye,aim,lens in [
        (375,'安楼西端 · 玻璃转角',(-5.717,-10.487,1.28),(-.117,1.418,4.118),26.71),
        (376,'观景平台 · 窗边圆桌',(1.38,5.807,3.182),(4.374,3.312,2.899),23.632),
        (377,'观景平台 · 取餐台示意',(3.196,2.726,3.322),(-1.367,7.875,3.158),24.366),
        (378,'安楼西端 · 实践基地铭牌',(-7.841,-4.971,1.716),(-4.959,-.652,2.783),26.18),
        (379,'观景平台 · 百叶与屋面',(48.394,-30.287,34.349),(-17.323,13.292,9.982),39.684)]:
        ob=cam(str(i)+' '+name,u(*eye),u(*aim),0,lens)
        if ob:ob.data.clip_start=.043
