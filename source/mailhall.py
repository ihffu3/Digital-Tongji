"""Mail hall. Visible interior reconstructed from U9, U11/19/38/40/42/44/46.
The 2026 OSM footprint is the exterior reference. U10 describes a smaller lease.
Only a public hall and the photographed bank of racks are laid out in detail.
"""
from facade import *
from oldpeng import piece
from youth import light
palette("""
mhgold=e88424 mhverm=e68112 mhumber=aa4e14 mhred=b95028 mhtree=355448 mhleaf=638950
mhstraw=ffde90 mhwall=dde0dc mhtray=bac0c2 mhmat=575b5e mhblack=1e2021 mhblue=2b94c5
mhtop=54575b mhpaper=eeedef mhwhite=f4f4ef mhiron=232827 mhslate=34393b mhrack=242628
mhgrey=899195 mhsky=a8b7b9 mhpale=cbd0d3 mhtile=b6bfbe mhcafe=ac763c mhsign=cfdce1
mhdesk=cfb891 mhwood=ac8359 mhbeige=e5cfad mhbread=c7966b mhbeech=d2ac89 mhmail=9e7249
mhtape=b2926b mhbox=87654c mhpost=e0edef mhberry=b74945 mhjade=1d7850 mhsilver=bcc3bc
mhglass=39515e mhcue=3374a5 mhgreen=287247 mhrose=b65856 mhteal=2e7384
""")
I=1456414426
O,L,W,T=extent(REG[I]['g'])
u=Axis(O,T+pi)
X=-12.141
a=Axis(u(X,-W/2),u.t)
Z=.16;H=3.216;Y=10.33
LEFT=-(L/2+X);RIGHT=LEFT+L
G=LIFE+'/驿站 · 取件大厅'
def p(b,x,y,l,w,z,h,c):piece(b,a,x,y,l,w,z,h,c)
def path(b,x,y,z,d,h,c,n=14):b.cyl(a(x,y),d,z,h,c,n)
def name(s,x,y,z,k,c='yijlight',angle=0,depth=.01):
    if HI:text3('驿站 · '+s,s,a(x,y,z),a.t+angle,k,c,G,depth)
def sign(x,y,z,d,opaque=False):
    color='mhpaper' if opaque else 'yijlight'
    name('CAI',x-d*1.19,y,z+d*.298,d*.83,color)
    name('NIAO',x-d*1.186,y,z-d*.279,d*.699,color)
    name('菜鸟驿站',x+1.104*d,y,z-d*.264,d*.713,color)
def envelope(b):
    for x in [LEFT,RIGHT]:
        p(b,x,.5*W,.226,W,.066,4.231,'mhwall')
        p(b,x,.5*W,.307,W,.107,.393,'mhred')
    p(b,-X,W,L,.208,.119,4.165,'mhwall')
    # Dark substrate, fluorescent aluminium baffle ceiling and sheet roof.
    p(b,-X,W*.5,L+.853,W+.691,4.107,.287,'mhtray')
    p(b,-X,W*.5,L+.47,W+.308,4.395,.066,'mhwall')
    p(b,-X,W*.5,L,W,.023,.129,'mhmat')
    p(b,-X,W*.5,L,W,.151,.009,'mhtile')
    p(b,-X,W*.5,L,W,3.306,.176,'mhblack')
    for x in np.linspace(LEFT+.091,RIGHT-.091,93):
        p(b,x,.5*W,.073,W+.294,4.459,.052,'mhgrey')
    for y in [2.441,9.112,15.411,18.877]:
        p(b,-X,y,L-.98,.213,4.504,.093,'mhpale')
    for x in np.arange(LEFT+4,RIGHT,9.5):
        p(b,x,W-.404,.677,.686,4.455,.177,'mhsilver')
        path(b,x,W-.404,4.611,.237,.118,'mhgrey')
    # Front glass, mullions, opaque side panels and the two paired doors.
    for side,end in [(-1,LEFT),(1,RIGHT)]:
        n=round((abs(end)-2.646)/1.166)
        d=(abs(end)-2.646)/n
        x0=2.646
        centre=.5*(abs(end)+x0)*side
        p(b,centre,-.011,abs(end)-x0,.172,.123,.433,'mhred')
        for j in range(n):
            x=(x0+(j+.5)*d)*side
            if x<-9.855 or x>34.4:
                p(b,x,0,d,.14,.543,2.353,'mhwall')
                p(b,x,-.099,d-.113,.057,1.366,1.249,'mhglass')
                p(b,x,-.139,d-.034,.07,1.357,.092,'mhmat')
            else:
                p(b,x,.019,d-.022,.026,.533,2.366,'yucourtglass')
            p(b,x-side*d*.5,-.011,.069,.14,.513,2.436,'mhblack')
            p(b,x,-.012,d,.164,.507,.093,'mhblack')
        p(b,side*7.321,-.121,1.017,.144,.536,2.386,'mhumber')
        p(b,side*7.321,-.202,.979,.029,.61,2.243,'mhgold')
        for j,s in enumerate(['同济大学','嘉定校区','快递服务']):
            name(s,side*7.321,-.23,1.655-j*.269,.182,'mhpaper',depth=.002)
        name('菜鸟驿站',side*7.321,-.232,2.17,.184,'mhpaper',depth=.002)
        p(b,side*2.683,-.04,.141,.232,.151,2.814,'mhblack')
        # Doors are shown in an open position as in the photograph.
        for k in range(2):
            x=side*(2.174-1.273*k)
            ang=-side*(pi*.413 if k else pi*.117)
            ax=Axis(a(x,-.419-.36*k),a.t+ang)
            piece(b,ax,.0,.0,1.218,.024,.201,2.682,'yucourtglass')
            for s in [-1,1]:
                piece(b,ax,s*.602,.0,.052,.076,.192,2.72,'mhblack')
                piece(b,ax,-.482*side,.103*s,.031,.027,.474,1.963,'mhmat')
            for z in [.194,2.822]:piece(b,ax,0,0,1.242,.084,z,.07,'mhblack')
    p(b,-X,.007,L+.132,.312,2.911,1.428,'mhblack')
    p(b,-X,-.217,L+.229,.264,2.981,1.06,'mhverm')
    p(b,-X,-.318,L+.292,.216,4.043,.127,'mhumber')
    p(b,-X,-.157,L+.326,.431,4.164,.191,'mhwall')
    p(b,-X,-.341,L+.296,.151,2.884,.127,'mhgold')
    sign(-.397,-.382,3.567,.671,True)
    name('嘉定校区快递物流服务中心',-5.548,-.391,3.29,.373,'mhwhite',depth=.037)
    for x in np.arange(-15.244,RIGHT-2.5,6.854):
        p(b,x,-.531,.451,.154,4.073,.293,'mhblack')
        p(b,x,-.611,.384,.009,4.109,.219,'mhpaper')
        p(b,x,-.312,.074,.383,4.101,.056,'mhblack')
    # Ground plane and the side collection bench.
    p(b,0,-1.772,6.437,3.712,.062,.078,'paving')
    p(b,-X,-.642,L,1.463,.091,.052,'mhtray')
    for y in [-1.062,-.432]:
        for x in [-3.738,-2.996]:path(b,x,y,.079,.028,.721,'mhsilver',7)
        p(b,-3.369,y,.864,.04,.613,.042,'mhsilver')
    p(b,-3.369,-.747,.911,.721,.742,.138,'mhsilver')
    p(b,-3.369,-.747,.754,.621,.879,.017,'mhmat')
    p(b,-3.369,-.459,.684,.084,.862,.28,'mhsilver')
def interior(b):
    for x in [-9.342,32.331]:
        p(b,x,W*.5,.203,W,.148,3.198,'mhwall')
        for j in range(11):
            p(b,x+(.126 if x<0 else -.126),.954+1.822*j,.103,1.742,.422,2.68,'mhsky')
    for x in np.arange(-9.292,32.362,.152):
        c='mhpaper' if x<-3.311 or .182<x<3.972 or x>7.826 else 'mhtray'
        p(b,x,.5*W,.107,W-.246,3.118,.246,c)
    for x in np.arange(-8.911,32.307,4.741):
        p(b,x,.5*W,.089,W-.276,3.057,.175,'mhgold')
        for y in (3.,7.185):
            path(b,x+.423,y,3.018,.304,.101,'mhtray')
            path(b,x+.423,y,3.012,.292,.011,'yijlight')
        for y in (11.684,14.711,17.786,20.308):
            p(b,x+1.28,y,1.891,.125,3.049,.104,'mhtray')
            p(b,x+1.28,y,1.852,.11,3.034,.017,'yijlight')
    for x in [-6.72,-.107,6.256,13.14,20.44,27.96]:
        for y in [3.522,8.33,13.672,18.305]:
            light(a,x,y,2.947,128 if y<10 else 107,5.189,2.311)
    # Rear aisles. The signs use deliberately generic ranges.
    for row in range(20):
        x=-7.973+row*2.013
        p(b,x,11.665,.976,.052,.169,2.293,'mhgold')
        p(b,x,11.632,.027,.019,.174,2.277,'mhpale')
        for d in (-1,1):
            off=x+.238*d
            n=8*row+(5 if d<0 else 1)
            name(str(n)+'–'+str(n+3),off,11.617,2.044,.111,'mhpaper',depth=.003)
            for r in range(3):p(b,off,11.615,.298,.011,1.541+r*.098,.019,'mhpaper')
            p(b,off,11.608,.274,.013,1.169,.21,'mhpaper')
            p(b,off,11.604,.217,.01,1.186,.166,'mhsky')
            p(b,off,11.604,.23,.012,.727,.19,'mhred')
            p(b,off,11.597,.163,.01,.838,.157,'mhteal')
        for y in np.linspace(11.7,19.609,6):
            for s in [-1,1]:
                p(b,x+s*.463,y,.041,.048,.161,2.277,'mhrack')
                for z in np.arange(.372,2.247,.349):p(b,x+s*.467,y,.055,.059,z,.048,'mhgrey')
        for k in range(6):
            p(b,x,15.68,.963,7.911,.257+k*.391,.063,'mhrack')
        if row%3:
            rng=random.Random(856+row)
            for j in range(19):
                c=rng.choice(['mhmail','mhbox','mhbeige','mhbread','mhtile','mhwhite'])
                h=rng.uniform(.119,.256);z=.333+.391*rng.randint(0,4)
                y=rng.uniform(12.101,19.18);q=x+rng.choice([-.22,.22])
                p(b,q,y,.341,.382,z,h,c)
                p(b,q,y,.041,.386,z,.01+h,'mhtape')
                p(b,q+.058,y,.093,.168,z+h,.009,'mhpaper')
    p(b,0,9.613,5.913,.23,.161,2.985,'mhsign')
    p(b,0,7.719,5.621,.632,.155,.869,'mhbeige')
    p(b,0,7.719,5.711,.728,1.025,.061,'mhsilver')
    sign(-1.263,9.478,2.422,.595)
    p(b,1.869,9.417,1.745,.13,1.114,1.816,'mhteal')
    p(b,1.869,9.321,1.365,.087,1.762,.882,'mhblack')
    p(b,1.869,9.275,1.221,.043,1.809,.787,'mhgreen')
    p(b,.636,9.441,.612,.113,1.147,1.824,'mhberry')
    for k in range(5):p(b,.636,9.364,.476,.042,2.157+.104*k,.022,'mhpaper')
    for x in [-1.921,-1.117,1.711,2.188]:
        p(b,x,7.716,.178,.22,1.083,.039,'mhmat')
        p(b,x,7.781,.051,.051,1.112,.246,'mhmat')
        p(b,x,7.727,.491,.071,1.189,.293,'mhblack')
    # Table modules. No personal mail, labels or real customer details.
    for x in [-5.622,-2.802,2.801,5.412]:
        for col in range(3):
            y=2.21+1.115*col
            p(b,x,y,.951,1.092,.168,.888,'mhgrey')
            p(b,x,y,1.015,1.102,1.051,.046,'mhsilver')
            p(b,x,y,.616,.752,1.092,.016,'mhpaper')
            p(b,x+.306,y+.473,.214,.163,1.098,1.324,'mhblack')
            p(b,x+.306,y+.382,.177,.03,1.884,.467,'mhsky')
            path(b,x+.308,y+.367,1.649,.053,.064,'mhpaper')
        p(b,x,1.649,.942,.011,.168,.873,'mhgold')
    p(b,6.422,.733,5.614,.75,.166,.929,'mhjade')
    p(b,6.422,.733,5.713,.831,1.093,.061,'mhsilver')
    p(b,-6.713,6.374,4.727,.264,1.965,.566,'mhsky')
    p(b,-6.713,6.222,4.393,.091,2.012,.433,'mhblue')
    name('同 济 大 学',-6.713,6.161,2.217,.298,'mhpaper')
def mail():
    b=body(I)
    envelope(b)
    if HI:interior(b);campus_panels(b)
    b.save()
def views(cam):
    cam('330 驿站 · 橙色门头',a(-.157,-9.781,1.745),a(.066,.171,2.618),0,19.501)
    cam('331 驿站 · 服务台',a(.027,1.913,1.517),a(-.037,8.806,1.506),0,26.146)
    cam('332 驿站 · 橙色排架',a(3.568,8.089,1.656),a(10.803,13.614,1.428),0,21.772)
    cam('333 驿站 · 吊顶格栅',a(8.847,5.671,1.564),a(.0,5.744,1.758),0,20.177)


def campus_panels(b):
    # Black and white campus elevations, occupying the photographic frieze in
    # U11. All drawn as geometry rather than copied/embedded photographs.
    for i in range(6):
        a1=Axis(a(-9.046,1.727+i*3.075),a.t+pi/2)
        def t(x,z,w,h,m,d=.0):piece(b,a1,x,-d,w,.014,z,h,m)
        rng=random.Random(1231+i)
        for j in range(2):
            z=.384+1.266*j
            t(0,z,2.996,1.218,'mhsky')
            t(0,z,2.992,.19,'mhmat',.018)
            for v in range(5):
                w=rng.uniform(.31,.54)
                h=rng.uniform(.28,.71)
                x=-1.154+.568*v
                t(x,z+.171,w,h,'mhgrey' if v%2==0 else 'mhpaper',.033)
                t(x,z+.175+h,w+.066,.026,'mhmat',.058)
                for k in range(int(h/.105)):
                    t(x,z+.188+.099*k,w-.022,.044,'mhtop',.056)
                for k in range(3):
                    t(x+(k-1)*w*.338,z+.181,.029,h-.031,'mhtray',.078)
                for s in [-1,1]:
                    if rng.random()<.346:
                        s1=x+s*w*.411
                        t(s1,z+.107,.019,.166,'mhblack',.095)
                        b.rod(a1(s1,-.097,z+.354),a1(s1,-.111,z+.354),.115,'mhmat',12)
        t(0,.974,2.963,.23,'mhsign',.153)
    name('同  济  大  学',-8.849,5.,1.213,.313,'mhpaper',pi/2)
