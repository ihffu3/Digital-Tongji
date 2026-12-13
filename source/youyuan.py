"""Youyuan, 1–20. Eave outlines from S1, S11 and Y2/11.
The bay spacing and assembly below each roof are camera reconstructions.
Corners and walkways are not surveyed. U1, U2, U5, U6 for massing.
"""
from facade import *
from housing import rooftop_panel,AC_POINTS,air_conditioner
from oldpeng import window,piece
from scatter import cloud,oval
palette("""
yustone=dedbd0 yukit=eae4d8 yushell=f0e7dd yuparapet=cdcece yuclip=7c7979
yuglass=394654 yudarkglass=203145 yutone=2e323b yugray=464752 yumetal=5b6976
yugrate=929799 yubrass=bcb3a4 yuroof=884c40 yubricks=733f3a yutile=884036
yulang=522f2f yugable=4d4847 yuwing=6a5049 yurust=b37956 yuearth=c78666
yupeach=d79875 yucoral=ce8d6b yupy=b66c51 yutop=cecec8 yutilewhite=e3e5e0
yuroofbar=989891 yugale=7a878b yuborder=7b736a yustrip=9fadb3
yuriser=363331 yublue=334455 yusky=738291 yufold=68524e
yusolar=25374d yuku=344055 yuflat=969a99 yueastglass=385461 yuleaf=91974b
""")
YOU={int(re.search(r'\d+',r['name'])[0]):i for i,r in REG.items() if re.match(r'^友园\d+号楼',r['name'])}
GROUP=LIFE+'/友园 · 屋面及外墙'
def local(i):
    p,l,w,t=extent(REG[i]['g'])
    return Axis(p,t),l,w
def balcony(b,p,d,h,levels,n,side,number,counter=0):
    """CCW facade, origin at the plane of the innermost opening."""
    l=dist(p,d);ang=angle(p,d)
    count=max(1,round(l/3.577)) if not number else number
    front=side<0
    peach=n==9 and not front or n==10 and front
    if n==10 and not front:
        # U11 / 19: white wall and equally spaced, dark two-leaf windows.
        height=(h-.631)/levels
        u=Axis(p,ang)
        piece(b,u,l/2,-.386,l+.013,.824,.115,h-.279,'yutilewhite')
        for k in range(levels):
            low=.301+k*height
            window(b,u,l/2,-.816,1.791,low+.743,1.868,n*293+counter*33+k,columns=2)
            piece(b,u,l/2,-.962,1.942,.311,low+.622,.109,'yuparapet')
            piece(b,u,l/2,-.869,1.659,.079,low+.917,.037,'yutone')
            if k:AC_POINTS.append((u(l/2,-1.029,low-.218),ang,(.937,.93,.881)))
        piece(b,u,l/2,-.817,l+.03,.189,h-.304,.312,'yutop')
        return
    group=7<=n<=12
    deep=1.302 if front else .734
    w=l/count;z=.318;step=(h-z-.238)/levels
    u=Axis(p,ang)
    color='yucoral' if peach else 'yukit'
    b.band(p,d,deep+.048,.038,.179,'yustone',.077,deep*.497)
    # All slab edges, including the flat lintel above the topmost room.
    for k in range(levels+1):
        high=z+step*k
        b.band(p,d,deep+.126,high-.212,.236,'yustone',.109,deep*.5)
        b.band(p,d,.188,high-.217,.729 if k<levels else .496,color,.138,deep+.041)
        if k and HI:b.band(p,d,.072,high-.255,.047,'yuclip',.118,deep+.054)
    for j in range(count):
        xx=(j+.5)*w
        rng=random.Random(int(n*20269+(counter+j)*211+side))
        for k in range(levels):
            low=z+k*step
            div='yushell' if k or not peach else 'yupeach'
            x=j*w+.036
            if k==0 or front:
                piece(b,u,x,-deep*.465,.151,deep+.021,low,step-.144,div)
            if front:
                window(b,u,xx,-.087,w-.456,low+.186,2.413,n*1999+(counter+j)*11+k,columns=3)
                if HI:
                    piece(b,u,xx,-deep+.044,w-.221,.039,low+1.083,.056,'yutone')
                    piece(b,u,xx,-deep+.036,w-.213,.057,low+.528,.049,'yugray')
                    # Square steel railing with individually modelled balusters.
                    num=max(6,round(w/.181))
                    for s in range(num+1):
                        size=.036 if s%6==0 else .016
                        piece(b,u,xx+(s/num-.5)*(w-.221),-deep+.04,size,size,low+.504,.592,'yugray')
                    piece(b,u,xx,-deep+.29,w-.418,.04,low+2.599,.036,'yugrate')
                    if rng.random()<.124:
                        piece(b,u,xx+.33,-deep+.291,.451,.019,low+1.726,.873,rng.choice(['muslin','greyblue','yushell','velour']))
                    if group and j%2==0:
                        piece(b,u,xx+.359*w,-.503,.384,.928,low+.036,step-.173,'yustone')
                        for r in range(10):
                            piece(b,u,xx+.359*w,-.985,.292,.092,low+1.838+r*.096,.059,'yugrate')
            else:
                if not k:
                    if peach:
                        piece(b,u,xx,-.276,w-.213,.53,low,.609,'yupeach')
                        piece(b,u,xx,-.304,w-.202,.638,low+2.448,.573,'yupeach')
                    window(b,u,xx,-.082,w-.931,low+.486,2.011,n*253+(counter+j)*7+k,columns=3)
                else:
                    piece(b,u,xx,-.344,w-.658,.706,low+.507,2.428,'yushell')
                    window(b,u,xx,-.725,w-.859,low+.572,2.195,n*253+(counter+j)*7+k,columns=4)
                    piece(b,u,xx,-.761,w-.67,.322,low+.484,.099,'yuparapet')
                    if HI:
                        piece(b,u,xx,-.887,w-.841,.063,low+1.348,.058,'yugray')
                        for t in [-.45,-.236,0,.236,.45]:
                            piece(b,u,xx+t*(w-.894),-.887,.033,.041,low+.531,.856,'yutone')
                        AC_POINTS.append((u(xx,-1.048,low-.072),ang,(1.,1.,.879)))
        if HI and (counter+j)%5==0:
            xpos=j*w+.158
            for offs in [.0,.106]:
                b.cyl(u(xpos+offs,-deep-.095),.044,.189,h-.252,'yuparapet',6)
            for lev in range(levels):piece(b,u,xpos+.047,-deep-.074,.217,.105,z+lev*step+.186,.042,'yugrate')
    piece(b,u,l-.041,-deep*.449,.143,deep+.026,.185,h-.164,color)
def section(n,l,w):
    # Outlines sampled from aerial and OSM in metres. Return the valid inboard
    # front/back at a local station. 11/12 have discrete steps, rather than fins.
    if n==7:
        pos=[-72.,-63.,-56.,-48.,-37.,-27.,-20.,-10.,3.,12.,19.,27.,34.,43.,52.,61.,72.]
        yy=[-10.,-7.9,-6.21,-5.04,-4.22,-4.45,-5.264,-7.291,-11.135,-13.527,-14.93,-15.453,-15.612,-15.041,-13.226,-10.764,-7.049]
    elif n==8:
        pos=[-44,-34,-26,-19,-10,1,11,18,27,35,44];yy=[-7.09,-6.65,-6.69,-7.49,-8.9,-11.365,-12.695,-12.94,-12.405,-11.486,-8.748]
    elif n in (9,10):
        pos=[-42,-31,-21,-13,-4,7,17,26,35,42];yy=([-7.52,-7.33,-7.46,-8.59,-10.24,-12.21,-12.72,-12.53,-11.55,-9.56] if n==9 else [-7.27,-7.12,-7.559,-8.36,-9.85,-11.843,-12.913,-12.391,-10.97,-9.329])
    else:pos=yy=[]
    def face(x,k=None):
        if n<=10:return (float(np.interp(x,pos,yy)),w/2)
        if n==11:return (([-1.21,-3.291,-5.493,-7.822,-10.01,-12.11,-w/2][k]),w/2)
        if n==12:return (-w/2,[2.335,3.918,5.456,7.61,9.942,11.41,w/2][k])
        return -w/2,w/2
    return face
def segments(n,l,w):
    face=section(n,l,w)
    if n<=10:
        count=round((l-1.)/3.55)
        xx=np.linspace(-l*.5+.36,l*.5-.36,count+1).tolist()
    elif n<13:
        xx=[-l*.5+.33,-6.513,.817,7.862,14.214,20.535,27.25,l*.5-.32]
    else:xx=[-l*.5+.24,-2.116,2.116,l*.5-.24]
    for j,(x,x1) in enumerate(zip(xx,xx[1:])):
        y,t=face(x,j);y1,t1=face(x1,j)
        yield j,x,x1,y,y1,t,t1
def twin_roof(b,n,a,h,j,x,x1,y,y1,t,t1):
    # Both wings slope from the central spine to the exterior. Paper-thin
    # slats over a shallow barrel roof bridge the wider part of the court.
    sep=(9.36 if n==7 else 9.21 if n<11 else 7.32 if n<=12 else 8.71)
    e=2.377 if n<=12 else 2.06
    if n>=13 and j==1:return
    def wing(x,y,t):
        mid=(y+t)*.5
        r=min(y+sep,mid);s=max(t-sep,mid)
        return a(x,y-.434,h),a(x,r,h+e),a(x,s,h+e),a(x,t+.496,h)
    A,B,C,D=wing(x,y,t);E,F,G,H=wing(x1,y1,t1)
    for s,(p,q,r,u) in enumerate(((A,E,F,B),(D,H,G,C))):
        col=('yugable' if s or x< -32. else 'yufold') if n==7 else 'yugable' if n==11 else 'yuroof'
        if n==7 and s==0 and x< -27.:col='yugable'
        b.face([p,q,r,u] if not s else [p,u,r,q],col)
        b.rod(r,u,.099,'yulang' if n>=8 and n!=11 else 'yuborder',6)
        b.band(p,q,.189,h-.212,.259,'yuparapet',.052)
        for aa,bb in ((p,u),(q,r)):
            b.face([aa,bb,(*bb[:2],h-.018),(*aa[:2],h-.018)],'yustone')
        b.face([u,r,(*r[:2],h-.023),(*u[:2],h-.023)],'yutilewhite')
        if HI:
            if n not in (4,5,6):
                count=max(1,round((x1-x)/1.072))
                for k in range(count):
                    v=k/count
                    source=tuple(m+(d-m)*v for m,d in zip(p,q))
                    dest=tuple(m+(d-m)*v for m,d in zip(u,r))
                    b.rod(source,dest,.023,'yuborder' if n in (7,11) else 'yubricks',4)
    if max(dist(B[:2],C[:2]),dist(F[:2],G[:2]))<.062:return
    def midsection(x,y,t,v):
        l=max(0.,t-y-2*sep)
        return a(x,(y+t)/2+l*(v-.5),h+.107+(.774 if n<=10 else .441)*sin(pi*v))
    strips=7
    count=round((x1-x)/1.44)+1
    def p(r,v):return midsection(x+(x1-x)*r,y+(y1-y)*r,t+(t1-t)*r,v)
    for k in range(strips):
        v=k/strips;v1=v+1./strips
        b.face([p(0,v),p(1,v),p(1,v1),p(0,v1)],'yusky' if k in [0,6] else 'frosted')
        if HI:
            for i in range(count):b.rod(p(i/count,v),p(i/count,v1),.053,'yuparapet',5)
            if k%2==0:b.rod(p(0,v),p(1,v),.044,'yuclip',5)
    if (n==7 and x<32.2<=x1) or (n in (11,12) and j==6):
        cx=(x+x1)/2;cy=(y+y1+t+t1)/4
        amax=(t+t1-y-y1)*.5-2*sep
        piece(b,a,cx,cy,1.991,amax,h,1.14,'yuparapet')
        piece(b,a,cx,cy,2.194,amax+.122,h+1.14,.258,'yustone')

def endwall(b,n,ax,width,h,levels,sign):
    # One slit at the stair, perforated gable, and in the south sector
    # a tall glazed strip between the two projecting ends.
    side=1 if sign>0 else -1
    w=width
    color='yushell' if n<13 else 'yukit'
    piece(b,ax,0,-.009,w+.046,.221,.144,h-.121,color)
    fh=(h-.486)/levels
    if n in (4,5,6,19,20) or (16<=n<=18 and sign>0) or n in (7,8,9,10) and sign>0:
        l=3.41 if n<=6 else 4.135
        piece(b,ax,0,-.148,l,.182,.247,h+.461,'yugray')
        for s in [-1,1]:
            piece(b,ax,s*(l/2+1.137),-1.023,2.233,2.247,.131,h+.483,color)
            piece(b,ax,s*(l/2+1.124),-2.191,2.145,.143,.129,.579,'yuparapet')
            piece(b,ax,s*(l/2+1.142),-2.193,.115,.113,.731,h-.131,'yuparapet')
            for k in range(1,levels+1):
                piece(b,ax,s*(w*.5-.15),-.138,.324,.41,k*fh,.11,'yuparapet')
        for k in range(levels):
            low=fh*k+.258
            window(b,ax,0,-.269,l-.199,low+.261,fh-.548,361+k+n,columns=4,shades=False)
            piece(b,ax,0,-.47,l,.528,low-.06,.242,'yuparapet')
            if HI:
                for j in [-1,0,1]:piece(b,ax,j*.894,-.512,.087,.39,low+.149,fh-.201,'yuborder')
        piece(b,ax,0,-1.031,l+4.846,2.657,h+.457,.221,'yuparapet')
    else:
        q=1 if w<11 else 2 if w<20 else 4
        pos=[(j-(q-1)*.5)*min(4.37,w/q*.932)for j in range(q)]
        if n in (13,14,15):pos=[-.69,.927]
        for k in range(levels):
            for x in pos:
                window(b,ax,x,-.11,1.186 if q>1 else 1.57,.88+k*fh,1.819,n*k+21,columns=2,shades=False)
                piece(b,ax,x,-.231,1.437,.229,.821+k*fh,.107,'yuparapet')
        if n==11 or n==12:
            piece(b,ax,0,-.24,2.031,.337,.237,h+2.14,'yutilewhite')
            for k in range(levels):
                window(b,ax,0,-.449,1.334,1.031+k*fh,1.586,n*k+24,columns=2,shades=False)
        if n<=3 or n>15:
            for x in [-.301*w,.301*w]:
                piece(b,ax,x,-.253,.561,.544,.125,h+.625,'yustone')
                piece(b,ax,x,-.53,.26,.041,.706,h-.252,'yubrass')
    piece(b,ax,0,-.032,w+.222,.29,h-.021,.192,'yuparapet')
def sloping(b,n,a,l,w,h,levels):
    q=list(segments(n,l,w));index=0
    for j,x,x1,y,y1,t,t1 in q:
        south,north=1.287,.727
        if n in (13,14,15) and j==1:
            piece(b,a,0,0.,x1-x,w+.294,.114,h+.814,'yukit')
            piece(b,a,0,.0,x1-x+.254,w+.623,h+.877,.266,'yuparapet')
            for s in (-1,1):
                u=Axis(a(0,w*.5*s),a.t+(0 if s<0 else pi))
                piece(b,u,0,-.14,2.818,.058,.133,h+.132,'yudarkglass')
                for k in range(2*levels):
                    low=(h-.077)*k/(2*levels)+.318
                    piece(b,u,0,-.221,2.677,.067,low+.104,(h-.29)/(levels*2)-.188,'yueastglass')
                    piece(b,u,.0,-.343,.122,.227,low,(h-.073)/(levels*2)+.012,'yukit')
                piece(b,u,0,-.997,3.151,1.681,3.11,.238,'yuparapet')
            continue
        p0,p1,p2,p3=a(x,y+south),a(x1,y1+south),a(x1,t1-north),a(x,t-north)
        b.solid(Polygon([p0,p1,p2,p3]),.128,h-.159,'yustone','yuflat')
        ncount=1 if n<=10 else max(1,round((x1-x)/3.66))
        balcony(b,p0,p1,h,levels,n,-1,ncount,index)
        balcony(b,p2,p3,h,levels,n,1,ncount,index)
        twin_roof(b,n,a,h,j,x,x1,y,y1,t,t1)
        if j and n in (11,12):
            _,_,_,_,y0,_,t0=q[j-1]
            yb=(min(y,y0),max(y,y0)+south) if n==11 else (min(t,t0)-north,max(t,t0))
            piece(b,a,x,(yb[0]+yb[1])/2,.178,yb[1]-yb[0],.092,h+.041,'yukit')
            piece(b,a,x+.128,(yb[0]+yb[1])/2,.081,.076,.122,h-.161,'yuparapet')
        index+=ncount
    for s in [-1,1]:
        if s<0:_,x,_,y,_,t,_=q[0]
        else:_,_,x,_,y,_,t=q[-1]
        endwall(b,n,Axis(a(x,(y+t)/2),a.t+s*pi/2),t-y,h,levels,s)
    if n==7:
        # The western return steps back where the two wings meet the path.
        u=Axis(a(-l*.5+.337,-.33),a.t-pi/2)
        piece(b,u,-.147,-.376,4.781,.83,.161,h+.26,'yukit')
        screen(b,u(-1.723,-.803),u(1.644,-.803),.271,h-.431,'yuglass',.84,levels,.096,.307,'yuparapet')
def high_strip(b,a,n,a0,a1,y,sign,h,levels):
    # Dark projecting balcony bays and light pier heads of 1–6 and 16–20.
    W=a1-a0
    count=max(1,round(W/(3.617 if n<16 else 3.891)))
    pitch=W/count
    u=Axis(a((a0+a1)*.5,y),a.t+(0 if sign<0 else pi))
    col='yutilewhite' if n<=6 else 'yukit'
    deck=1.217 if sign<0 else .663
    ze=.348;dz=(h-.381-ze)/levels
    start=1 if n==6 else 0
    ledge=ze+dz-.178 if start else .153
    if not start:piece(b,u,0,-deck*.486,W,deck+.059,.033,.398,'yuparapet')
    for k in range(start,levels+1):
        z=ze+k*dz
        piece(b,u,0,-deck*.5,W+.057,deck+.08,z-.178,.212,col)
        piece(b,u,0,-deck,W+.069,.124,z-.186,.381,'yuparapet')
        if not k or not HI:continue
        piece(b,u,0,-deck+.095,W,.08,z-.246,.058,'yuclip')
    for j in range(count):
        x=(j+.5-count/2)*pitch
        rng=random.Random(n*1111+sign*39+j*333)
        wide=(j%4!=2 or n>=16)
        for q in (-1,1):
            if q==1 and j<count-1:continue
            piece(b,u,x+q*pitch*.493,-.5*deck,.146,deck+.168,ledge,h-.03-ledge,col)
            if n>=16 and j%2==0:
                piece(b,u,x+q*pitch*.493,-deck,.318,.401,.181,h+.072,col)
        for k in range(start,levels):
            z=ze+dz*k;mode=(n*7771+j*43+k*781)
            if sign<0:
                window(b,u,x,-.044,pitch-.588,z+.199,2.489,mode,columns=3)
                if HI:
                    if n<7:
                        if n==6:
                            # U14, entrance photo. Painted fascia and six separated horizontal bands.
                            piece(b,u,x,-deck,pitch-.182,.096,z+.188,.281,'yutilewhite')
                            for slot in range(6):
                                piece(b,u,x,-deck-.022,pitch-.154,.08,z+.482+.124*slot,.069,'yutone')
                            for q in (-.467,0,.467):
                                piece(b,u,x+q*pitch,-deck+.035,.055,.064,z+.462,.696,'yumetal')
                            if not j%2:
                                piece(b,u,x-pitch*.408,-.90,.077,.079,z-.641,.483,'yutilewhite')
                                piece(b,u,x-pitch*.408,-.539,.076,.801,z-.641,.079,'yutilewhite')
                            if k%3==0:piece(b,u,x-.758,-deck+.216,1.808,.059,z+2.631,.055,'yumetal')
                            if j%3!=2:AC_POINTS.append((u(x-.913,-deck+.348,z+.082),u.t,(.942,.951,.88)))
                            continue
                        piece(b,u,x,-deck,pitch-.183,.072,z+.161,.561,'yuparapet' if wide else 'yustone')
                        piece(b,u,x,-deck-.066,pitch-.292,.056,z+.201,.449,'yugrate' if wide else 'yubrass')
                        piece(b,u,x,-deck,pitch-.112,.067,z+1.071,.071,'yutone')
                        for q in [-1,0,1]:piece(b,u,x+q*pitch*.419,-deck,.058,.052,z+.631,.439,'yumetal')
                        if k%3==0:piece(b,u,x,-deck+.203,pitch-.213,.061,z+2.631,.054,'yumetal')
                    else:
                        piece(b,u,x,-deck,pitch-.323,.057,z+.194,.723,'yudarkglass' if wide else 'yuglass')
                        piece(b,u,x,-deck-.075,pitch-.297,.104,z+1.013,.068,'yumetal')
                        for q in (-.421,-.151,.151,.421):
                            piece(b,u,x+q*pitch,-deck-.082,.042,.042,z+.188,.877,'yuclip')
                        if rng.random()<.156:
                            piece(b,u,x-.179,-deck+.231,.569,.026,z+1.63,1.03,rng.choice(['poivory','muslin','greyblue']))
                        if not j%2:piece(b,u,x+.312*pitch,-deck*.61,.593,deck*.886,z+.121,dz-.26,col)
                if j%3!=2:AC_POINTS.append((u(x-.913,-deck-.232,z+.082),u.t,(.942,.951,.88)))
            else:
                window(b,u,x,-.041,2.107,z+.731,1.884,mode,columns=3)
                piece(b,u,x,-.452,2.244,.727,z+.633,.111,'yuparapet')
                if HI:
                    piece(b,u,x,-.664,2.208,.063,z+1.263,.046,'yumetal')
                    for q in (-.45,-.22,0,.22,.45):piece(b,u,x+q*2.248,-.661,.04,.04,z+.71,.593,'yumetal')
                if j%2==1:AC_POINTS.append((u(x+.789,-deck-.205,z+2.547),u.t,(.884,.919,.761)))
def flat_roof(b,n,a,l,w,h):
    bright=n in (4,5,6,19)
    col='yutop' if bright else 'yuriser' if n<=18 else 'yuku'
    base=h+.003
    piece(b,a,0,0,l+.262,w+.124,h-.293,.296,'yuparapet')
    piece(b,a,0,0,l-.145,w-.249,base,.095,col)
    for s in (-1,1):
        piece(b,a,0,s*w*.49,l+.164,.193,h-.021,.492,'yuparapet')
        piece(b,a,s*l*.499,0,.221,w,h-.035,.516,'yuparapet')
    if n in (1,2,3,16,17,18,20):
        # The north group has multiple distinct covered rooflights in both
        # historical images. A few service boxes stand above the dark membrane.
        count={16:8,17:6,18:5}.get(n,max(1,round(l/(11.37 if n<=3 else 12.656))))
        spacing=(l-4.52)/count
        for j in range(count):
            x=(j+.5-count*.5)*spacing
            if n in (16,17,18):
                def covered_access(y):
                    piece(b,a,x,y,5.846,5.434,h+.096,.563,'yubrass')
                    piece(b,a,x,y,6.124,5.696,h+.666,.158,'yugrate')
                    piece(b,a,x,y,5.584,5.353,h+.826,.035,'yukit')
                    piece(b,a,x,y,5.397,5.095,h+.862,.03,'yuglass')
                    for d in np.linspace(-2.632,2.632,7):
                        piece(b,a,x+d,y,.043,5.18,h+.886,.073,'yugrate')
                    for r in [-1.39,.0,1.391]:
                        piece(b,a,x,y+r,5.465,.063,h+.902,.079,'yugrate')
                if j in (2,5) and n==16 or n==17 and j==3 or n==18 and j==2:
                    piece(b,a,x,.0,2.389,5.013,h+.078,1.8,'yustone')
                    piece(b,a,x,.0,2.713,5.193,h+1.881,.239,'yutilewhite')
                    piece(b,a,x,2.518,1.216,.099,h+.142,1.658,'yuglass')
                else:covered_access(.0)
            elif n!=1:
                for k in [-1,1]:
                    for m in [-1,1]:
                        x2=x+spacing*m*.246
                        rooftop_panel(b,a,x2,k*w*.228,spacing*.463,w*.372,h+.131,.546,5,'yusolar' if (j+k)%3 else 'yuku')
            if n<=3 or n==20:
                piece(b,a,x,0,1.22,1.19,h+.078,.613,'yumetal')
                piece(b,a,x,0,1.375,1.312,h+.678,.176,'yukit')
    else:
        if HI:
            for s in np.arange(-.5*w+.824,.5*w-.5,.618):piece(b,a,0,s,l-.676,.04,h+.091,.066,'yustrip')
            for x in np.arange(-l/2+5.871,l*.5-1,5.871):piece(b,a,x,0,.148,w-.487,h+.139,.157,'yuparapet')
        piece(b,a,0,.056,l-.557,1.021,h+.104,.307,'yuparapet')
        for s in [-1,1]:
            rooftop_panel(b,a,l*.378,s*3.212,7.322,2.387,h+.193,.486,6,'yubrass')
    if n in (16,17,18):return
    for x in ([l*.291,-l*.391] if l>80.7 else [-l*.317]):
        piece(b,a,x,0,2.048,2.441,h+.091,1.239,'yustone')
        piece(b,a,x,0,2.431,2.689,h+1.341,.145,'yuparapet')
        for jj in [-.291,.0,.291]:piece(b,a,x+jj,-1.236, .208,.047,h+.432,.661,'yugray')
def flat(b,n,a,l,w,h,levels):
    if n in (17,18):
        axis=a
        y=.857 if n==17 else .048
        cy=(w*.5+y)*.5
        w=w*.5-y
        a=Axis(axis(.0,cy),axis.t)
        walkway(b,axis(-25.498 if n==17 else -10.967,-19.727),axis(-25.498 if n==17 else -10.967,y+1.36),4.42,5.093)
    l-=.477
    if n in (1,2,3):
        # The end pairs shift slightly at the joints as visible in the plan.
        intervals={1:[(-.50,-.383,-.22*w,.377*w),(-.383,-.145,-.284*w,.492*w),(-.145,.444,-.486*w,.479*w),(.444,.50,-.123*w,.359*w)],
                2:[(-.5,-.337,-.486*w,.286*w),(-.337,-.038,-.467*w,.482*w),(-.038,.043,-.414*w,.422*w),(.043,.354,-.47*w,.479*w),(.354,.5,-.399*w,.471*w)],
                3:[(-.5,.5,-.438*w,.474*w)]}[n]
        for j,(start,end,low,high) in enumerate(intervals):
            a0=l*start;a1=l*end
            piece(b,a,(a0+a1)*.5,(low+high+.469)*.5,a1-a0,high-low-1.872,.076,h-.094,'yustone')
            high_strip(b,a,n,a0,a1,low+1.176,-1,h,levels)
            high_strip(b,a,n,a0,a1,high-.697,1,h,levels)
            if not j or j==len(intervals)-1:
                s=-1 if not j else 1
                endwall(b,n,Axis(a(l*.5*s,(low+high)*.5),a.t+s*pi/2),high-low,h,levels,s)
                if n==3:endwall(b,n,Axis(a(l*.5,(low+high)*.5),a.t+pi/2),high-low,h,levels,1)
        g=REG[YOU[n]]['g']
        cap(b,g,h,.316,.121,'yuparapet','yuriser',False)
        # Keep rails within the narrower roof on the stepped ends.
        parapet(b,g,h,.439,.21,'yuparapet')
        land={1:[(-13.,.298,9.6,10.52),(6.914,.024,27.43,15.72)],2:[(-9.153,.347,66.896,14.291),(-39.152,-1.73,11.389,10.077),(35.898,.541,15.33,12.76)],3:[(.0,.03,16.7,10.8)]}
        for x,y,d,f in land[n]:flat_roof(b,n,Axis(a(x,y),a.t),d,f,h+.014)
    else:
        if n==6:
            from dream import house
            lid=.348+(h-.381-.348)/levels-.178
            piece(b,a,0,.277,l,w-1.852,lid,h-.074-lid,'yustone')
            house(a,l,w,lid)
        else:piece(b,a,0,.277,l,w-1.852,.116,h-.19,'yustone')
        high_strip(b,a,n,-l/2,l/2,-w/2+1.201,-1,h,levels)
        high_strip(b,a,n,-l/2,l/2,w/2-.647,1,h,levels)
        for s in [-1,1]:endwall(b,n,Axis(a(l*.5*s,0),a.t+s*pi/2),w,h,levels,s)
        flat_roof(b,n,a,l,w,h)
    if n in (4,5):
        v,vl,vw=local(YOU[n+1])
        walkway(b,a(19.848,-w*.5+1.569),v(19.122,vw*.5-.666),4.124,5.017)
    elif n in (1,2):
        v,vl,vw=local(YOU[n+1])
        walkway(b,a(-16.75 if n==1 else 35.923,.5*w-1.771),v(-42.233 if n==1 else .102,-.5*vw+1.841),11.299 if n==1 else 3.892,5.165,n==1)
def walkway(b,p,q,w,h,rust=False):
    l=dist(p,q);u=Axis(p,angle(p,q))
    piece(b,u,l/2,.0,l,w,.117,.271,'yuparapet')
    piece(b,u,l/2,.0,l,w+.218,h-.314,.247,'yustone')
    piece(b,u,l/2,.0,l,w-.149,h-.061,.061,'yuroof' if rust else 'yuflat')
    for s in [-1,1]:
        y=s*(w/2-.141)
        for x in np.linspace(.49,l-.451,round(l/3.05)+1):
            piece(b,u,x,y,.309,.302,.263,h-.485,'yustone')
        window(b,Axis(u(l*.5,y),u.t+(pi if s>0 else 0)),0,.0,.978*l,.53,h-.974,int(l),columns=round(l/1.228),shades=False)
def dormitory(i):
    r=REG[i];n=int(re.search(r'\d+',r['name'])[0]);a,l,w=local(i)
    b=body(i)
    if 7<=n<=15:sloping(b,n,a,l,w,r['h'],r['levels'])
    else:flat(b,n,a,l,w,r['h'],r['levels'])
    b.save()
def views(cam):
    def a(n,x,y,z):
        u,_,_=local(YOU[n]);return u(x,y,z)
    cam('308 友园 · 南组团',a(5,165.,-154.,138.),a(2,44.,-1.988,8.),0,44.705)
    cam('309 友园 · 双面坡屋顶',a(7,161.,-132.,150.),a(8,-14.,-9.,13.),0,35.939)
    cam('310 友园七号 · 弧面阳台',a(7,61.,-38.892,16.627),a(7,12.887,-9.505,10.939),0,31.523)
    cam('311 友园八号 · 采光带',a(8,55.344,-22.699,43.926),a(8,13.476,.61,17.58),0,39.391)
    cam('312 友园 · 相向退台',a(11,87.911,-47.312,62.667),a(12,-3.876,-21.964,9.836),0,33.619)
    cam('313 友园 · 慈湖畔的宿舍',a(14,166.41,-131.592,124.665),a(14,9.,44.,10.),0,33.62)
    cam('314 友园十六号 · 屋面天窗',a(16,18.232,-33.377,50.677),a(16,-3.421,.611,19.493),0,27.247)
    cam('315 友园 · 连廊与玻璃山墙',a(6,34.531,12.274,2.663),a(6,22.256,9.331,7.318),0,13.136)
    cam('316 友园 · 内院',a(9,-1.36,24.019,2.185),a(9,15.745,10.41,4.239),0,22.419)
