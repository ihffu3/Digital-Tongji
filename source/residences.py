"""Illustrative accommodation. Two published furnishing schemes, P2/08–16.
The article describes both types; illustrative allocation on one display floor."""
from pengyuan import *
from scatter import oval
palette('pgstrip=fcf8ed pgveil=bab1a6 pgboards=e4ca9f pgpaint=e6d8c9 pgline=817567 pgblue=55718c pgtile=8e8984 pgthin=c5a17f pgrug=abc3c4 pgclear=83a3ae pgcream=d3b38a')
Z=storey(6,5);T=storey(6,6)
A=place(6)
# Bedroom coordinates: X right when viewed from the balcony; Y inward.
def rax(k):return Axis(A(units(k),-W+.993),A.t)
def roomlight(a,x,y,z,pow,w,l):
    if not bpy:return
    d=bpy.data.lights.new('朋园 · 顶灯',type='AREA')
    d.energy=pow;d.shape='RECTANGLE';d.size=w;d.size_y=l;d.color=(1.,.871,.756)
    ob=bpy.data.objects.new(d.name,d)
    ob.location=a(x,y,z);ob.rotation_euler[2]=a.t;collection(ROOM).objects.link(ob)
def seat(b,a,x,y,z,s):
    # Pressed white seat shell, tapered tubular frame and a curved back.
    u=Axis(a(x,y),a.t-s*pi/2)
    def block(x,y,l,w,h,d,m):pg(b,u,x,y,l,w,z+h,d,m)
    for r in (-1,1):
        b.rod(u(r*.177,-.201,z+.422),u(r*.212,-.217,z+.024),.012,'pgchrome',7)
        b.rod(u(r*.147,.166,z+.423),u(r*.221,.216,z+.024),.012,'pgchrome',7)
        b.rod(u(r*.212,-.217,z+.024),u(r*.221,.216,z+.024),.013,'pgchrome',7)
        for q in (-1,1):b.cyl(u(r*.221,.218*q),.016,z,.048,'pgcarbon',8)
    block(0,0,.444,.441,.396,.038,'pgchair')
    oval(b,u(0,.019,z+.426),(.218,.214,.03),'pgchair',14,6,u.t)
    for j in range(8):
        def p(k,high):
            q=(k-4)/4
            return u(q*(.18+.031*high),-.192-.044*high+.053*q*q,z+.41+high*(.409-.036*q**4))
        for j1 in range(4):
            h=j1/4.
            b.face([p(j,h),p(j+1,h),p(j+1,h+.25),p(j,h+.25)],'pgchair',True)
        b.rod(p(j,1),p(j+1,1),.012,'pgchair',6)
def desk(b,a,y,width,s,m,z,yellow=False):
    # One integrated desk and storage module with a pegboard and task light.
    def block(x,y,l,w,h,d,mat):pg(b,a,s*x,y,l,w,z+h,d,mat)
    block(1.237,y,.68,width,.734,.048,'pgmilk')
    block(1.225,y,.711,width,.686,.054,m)
    for yy in [y-width*.5+.019,y+width*.5-.019]:
        block(1.248,yy,.627,.036,.127,1.771,m if yellow else 'pgroom')
        block(1.219,yy,.654,.02,.012,.717,m if yellow else 'pgbright')
        block(1.373,yy,.438,.039,1.77,.615,m)
    block(1.541,y,.04,width,.781,.173,'pgroom')
    block(1.537,y,.045,width,1.021,.448,'pgwarm' if yellow else 'pgcream')
    for col in range(max(3,int((width-.096)/.067))):
        for row in range(6):
            yy=y-width/2+.051+col*.067
            p=a(s*1.513,yy,z+1.054+row*.066)
            b.rod(p,a(s*1.503,yy,z+1.054+row*.066),.0058,'pgline',5)
    for h in [1.493,1.797,2.398]:block(1.384,y,.422,width,h,.034,m)
    block(1.545,y,.057,width,1.459,.965,m)
    if yellow:
        for kk in [-1,1]:
            block(1.171,y+kk*width*.25,.037,width*.5-.019,1.839,.551,'pgmilk')
            block(1.142,y+kk*.083,.024,.033,1.879,.144,'pgwood')
    else:block(1.363,y,.441,.027,1.81,.56,m)
    block(1.242,y,.061,width-.113,1.466,.026,'pgstrip')
    block(1.532,y-.21,.044,.213,.843,.079,'pgmilk')
    for k in range(2):
        for j in [-1,1]:block(1.505,y-.268+k*.081+j*.014,.008,.009,.867,.022,'pgcarbon')
    seat(b,a,.693*s,y,z,s)
def bunks(b,a,y,s,m,z,bunk):
    def block(x,u,l,w,h,d,mat):pg(b,a,s*x,y+u,l,w,z+h,d,mat)
    for q in [-1,1]:
        block(1.134,q*1.021,.939,.046,.02,2.311 if bunk else 1.141,m)
        block(1.13,q*1.018,.895,.052,.607 if not bunk else 1.504,.439,'pgpine')
    levels=[.244,1.483] if bunk else [.363]
    for j,h in enumerate(levels):
        block(1.127,0,.941,2.078,h-.147,.149,m)
        for k in range(14):
            block(1.102,-.941+k*.145,.877,.14,h,.052,'pgboards' if k%4 else 'pgpine')
            for x in [.726,1.494]:b.cyl(a(x*s,y-.941+k*.145),.007,z+h+.052,.003,'pgline',6)
        if not j:
            for k in [-1,1]:
                u=k*.498
                block(1.121,u,.9,.987,.018,h-.092,m)
                block(.656,u,.036,.968,.019,h-.08,'pgmilk' if not bunk else m)
                block(.634,u,.019,.16,h-.113,.032,'pgwood')
        else:
            for u in [-.46,.79]:
                for v in [-.185,.185]:
                    b.rod(a(.654*s,y+u+v,z+h-.049),a(.654*s,y+u+v,z+h+.356),.012,'pgchrome',7)
                b.rod(a(.654*s,y+u-.185,z+h+.342),a(.654*s,y+u+.185,z+h+.342),.018,'pgchrome',7)
        if bunk:
            for k in [-1,1]:
                xx=.601*s;yy=y+.067+k*.188
                b.rod(a(xx,yy,z+.099),a(xx,yy,z+1.916),.024,'pgchair',9)
            for k in range(5):
                b.rod(a(.581*s,y-.122,z+.325+k*.283),a(.581*s,y+.256,z+.325+k*.283),.023,'pgchair',9)
def wardrobe(b,a,y,d,s,m,z):
    for r in [-1,1]:
        u=.5*r*d
        pg(b,a,s*1.174,y+u,.788,.034,z+.026,2.377,m)
    pg(b,a,s*1.176,y,.783,d,.04+z,2.361,m)
    for q in [-1,1]:
        pg(b,a,s*.769,y+q*d/4,.045,d*.5-.019,z+.101,2.217,'pgmilk')
        pg(b,a,s*.739,y+q*.053,.028,.021,z+1.004,.173,'pgchrome')
    pg(b,a,s*1.169,y,.829,d+.012,z+2.384,.048,'pgroom')
def bedroom(b,k):
    yellow=k==4;a=rax(k);z=Z+.021
    ac='pgyellow' if yellow else 'pgapricot'
    def block(x,y,l,w,h,d,m):pg(b,a,x,y,l,w,z+h,d,m)
    block(0,3.034,3.289,6.023,-.027,.028,'pgfloor' if yellow else 'pgroom')
    if yellow:
        for j in range(17):
            for h in range(4):
                block((j-8)*.19,.753+h*1.497,.187,1.491,.002,.006,['pgfloor','pgboards','pgpine','pgfloor'][(j*3+h*11)%4])
    for s in (-1,1):
        block(1.622*s,3.058,.121,6.218,0.,T-z-.089,'pgroom')
        block(1.545*s,3.012,.042,6.002,0,.073,'pgthin')
        block(1.308*s,0,.62,.206,0.,2.621,'pgroom')
        block(.638*s,.072,.735,.187,0.,.932,'pgmilk')
        block(.638*s,.055,.746,.038,.919,1.367,'pgclear')
        for x in [.368,1.013]:
            block(x*s,.104,.068,.078,.021,2.382,'pgonyx')
        block(.68*s,.141,.739,.146,.917,.053,'pgscreen')
        block(.649*s,.066,.76,.079,1.438,.047,'pgonyx')
        for j in range(12):
            block(s*(1.03+.021*j),.249+.031*(j%2),.029,.033,.036,2.395,'pgcurt' if j%3 else 'pgveil')
        block(1.051*s,6.022,1.121,.134,.091,2.701,'pgmilk')
    block(0,0,3.297,.248,2.345,.671,'pgroom')
    block(0,.173,.934,.213,2.394,.302,'pgmilk')
    block(0,.281,.809,.028,2.435,.029,'pgscreen')
    block(0,6.062,3.283,.147,2.317,.617,'pgmilk')
    # Glazed balcony leaf pivoted inward.
    u=Axis(a(.389,.076),a.t+pi*.427)
    for dx in [0.,-.731]:pg(b,u,dx,0.,.052,.078,z+.011,2.346,'pgonyx')
    pg(b,u,-.36,0.,.693,.032,z+.068,2.214,'pgclear')
    for ht in [.041,1.186,2.269]:pg(b,u,-.361,0,.771,.072,z+ht,.055,'pgonyx')
    block(0,6.034,1.028,.031,.009,2.388,'pgdoor')
    block(.38,5.987,.159,.072,1.02,.042,'pgchrome')
    if yellow:
        for s in [-1,1]:
            desk(b,a,1.274,1.346,s,ac,z,True)
            wardrobe(b,a,2.403,.819,s,ac,z)
            bunks(b,a,3.952,s,ac,z,False)
            wardrobe(b,a,5.522,.762,s,'pgwood',z)
    else:
        for i in range(4):desk(b,a,.943+i*1.054,1.048,1,ac,z)
        for y in [1.622,3.827]:bunks(b,a,y,-1,ac,z,True)
        wardrobe(b,a,5.419,1.002,1,'pgwood',z)
        wardrobe(b,a,5.419,1.002,-1,'pgwood',z)
    for y in [1.441,4.472]:
        block(0.,y,.086,1.261,T-z-.186,.047,'pgstrip')
        roomlight(a,0.,y,T-.236,18.432,.284,1.753)
    b.rod(a(-1.419,.327,z+2.459),a(1.419,.327,z+2.459),.012,'pgchrome',7)
def suites():
    b=Body('朋园 · 黄白双人间与橙色四人间',ROOM,{'依据':'P2/08–16。示例房间，楼层和位置为展示选取；无实际房号。'})
    a=A;z=Z
    span=T-Z
    # Set back both end walls of the slab to match the return glazing.
    from peng_facade import outline
    mask=outline(a,6).buffer(-.21,join_style=2)
    b.solid(a.r(0,0,PGL-1.167,PGW-1.989)&mask,z-.218,.229,'pgroom')
    b.solid(a.r(0,0,PGL-.783,PGW-1.723)&mask,T-.126,.126,'pgroom')
    pg(b,a,0.,0.,PGL-.844,2.524,z,.022,'pgcarpet')
    for k in (4,5):bedroom(b,k)
    for s in [-1,1]:
        for k in range(-6,7):
            x=units(k+4)
            if abs(x)>23.:continue
            if not (s<0 and k in (0,1)):
                pg(b,a,x,s*1.281,bay,.153,z+.018,span-.112,'pgroom')
                pg(b,a,x,s*1.188,1.021,.077,z+.021,2.376,'pgthin')
            pg(b,a,x,s*1.105,.979,.087,z+.042,2.352,'pgdoor')
            pg(b,a,x+.349,s*1.036,.147,.077,z+1.023,.039,'pgchrome')
            for dx in [-.536,.536]:
                pg(b,a,x+dx,s*1.144,.036,.149,z+.026,2.536,'pgwarm')
            pg(b,a,x,s*1.12,1.122,.138,z+2.388,.084,'pgwarm')
            pg(b,a,x-.742,s*1.181,.261,.047,z+1.653,.125,'pgnavy')
        pg(b,a,s*(L-1.018),0.,.089,2.209,z+.198,span-.39,'pgclear')
        pg(b,a,0.,s*.965,.088,.133,T-.391,.218,'pgscreen')
    for i in range(62):
        pg(b,a,i*.76-23.,0.,.047,1.948,T-.254,.055,'pgmesh')
    for i in range(14):
        pg(b,a,i*3.291-21.941,0.,.081,1.817,T-.293,.049,'pgstrip')
        if i%2==0:roomlight(a,i*3.291-21.934,0.,T-.344,29.81,1.441,2.345)
    b.save()
def room_views(cam):
    a=rax(4);c=rax(5)
    cam('249 朋园 · 明黄双人间',a(0.,5.774,Z+1.466),a(.0,.985,Z+1.245),0,20.316)
    cam('250 朋园 · 窗边书桌',a(-.372,2.854,Z+1.432),a(1.219,1.328,Z+1.255),0,21.014)
    cam('251 朋园 · 橙色四人间',c(.029,5.642,Z+1.413),c(.003,.401,Z+1.29),0,17.897)
    cam('252 朋园 · 公共走廊',A(-10.763,.35,Z+1.62),A(12.291,-.418,Z+1.34),0,24.091)
