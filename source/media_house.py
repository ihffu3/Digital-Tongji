"""Weixin house, its sunken forecourt and the west bank of Jihai.
S1 + G1/66 + A1–4, A2 calibrated from eight landmarks in match_weixin.py.
The foyers and the new media space are partial interpretations of public photographs.
"""
from planted import wx as a,wx_pit,wx_pier,wx_square
from facade import *
from scatter import oval
from atria import Room
ID=263927461
t=a.t;grade=.198;below=-3.651;deck=5.619
GR=LAB+'/惟新馆 · 附属及公共空间'
palette("""
wxcast=bab8b2 wxbase=797b7b wxwhite=c1beba wxconcrete=c7c6c1 wxshadow=555659 wxplaster=cececa
wxred=bb1421 wxred2=b01728 wxglass=264649 wxshade=263333 wxtop=999899 wxpanel=83918d
wxtint=395a5d wxcopper=97886f wxrib=527371 wxgrey=b6b5b0 wxmetal=93918b wxtimber=7a5d4b
wxreed=6d6f4c wxgrass=85953e wxyellow=aeb847 wxplum=72404d wxlime=829e3b wxarbor=544232
wxlemon=9dae4d wxbrick=8b6653 wxdeck=9e8e7f wxdeck2=a39483 wxdeck3=998880 wxfire=a32728 wxblue=1f3265
wxletters=484845 wxsilver=adb4af wxroof=b5b6b2 wxsign=9c8667 wxshutter=657373 wxslate=44494c
wxrose=883046 wxglow=fff7f3 wxcream=d4cbb7 wxorange=d56832 wxnavy=172039 wxvideo=458aab
wxmoon=76b6d1 wxceiling=414850 wxgallery=b7b9b7 wxsun=bc9162 wxfloor=64655a wxash=86827b
""")
def boxw(b,x,y,l,w,z,h,m):b.block(a(x,y),l,w,z,h,m,t)
def glazed(b,p,q,z,z1,spacing=1.844,green=False,solid=False):
    ln=dist(p,q);v=Axis(p,angle(p,q));n=max(1,round(ln/spacing))
    b.band(p,q,.054,z,z1-z,'wxglass' if solid else 'libinnerglass',.0,.037)
    for j in range(n+1):
        x=j*ln/n
        b.block(v(x,-.11),.091,.216,z,z1-z,'wxshade',v.t)
        if green:b.block(v(x,-.204),.115,.369,z,z1-z,'wxrib',v.t)
    for h in [.052,2.805,z1-z-.078]:
        if h<z1-z:b.band(p,q,.224,z+h,.065,'wxshade',.041,.062)
def rail(b,p,q,z,h=1.084,metal='wxmetal',space=.118):
    d=dist(p,q);s=angle(p,q)
    for f in [.085,h]:b.band(p,q,.063,z+f,.048,metal)
    n=max(1,round(d/space))
    for j in range(n+1):
        b.block(lerp(p,q,j/n),.017 if j%8 else .049,.053,z,h+.011,metal,s)
def tagged(b,name,txt,loc,theta,height,material='wxletters'):
    text3(name,txt,loc,theta,height,material,GR,.023)
def beds(b,x,y,l,w,z,key,seed):
    rng=random.Random(seed)
    boxw(b,x,y,l,w,z,.166,'wxcast')
    boxw(b,x,y,l-.192,w-.168,z+.166,.151,key)
    if HI and l>1. and w>1.:
        from gardens import hedge
        kind='purple' if key=='wxplum' else ('box' if key=='wxgrass' else 'holly')
        n=max(1,round(w/1.25))
        for j in range(n):
            yy=y+(j+.5)*w/n-w*.5
            hedge([a(x-l*.5+.132,yy),a(x+l*.5-.132,yy)],w/n-.033,.355+.042*(j%3),kind,z+.248)
    for j in range(round(l*w*.541)):
        u=x+rng.uniform(-l*.5+.13,l*.5-.13)
        v=y+rng.uniform(-w*.5+.13,w*.5-.13)
        oval(b,a(u,v,z+.273),(.479,.479,rng.uniform(.183,.326)),rng.choice([key,key,'wxgrass' if key!='wxplum' else 'wxplum']),6,4,rng.uniform(-3.1,3.1),.254,rng)
def earth():
    b=Body('惟新馆 · 下降庭院与入口双桥',GR,{'依据':'A1、A3、G1/75、S1、WX1。主楼地面相对道路局部下沉，标高推算。'})
    b.solid(wx_pit,-6.055,below+6.055,'wxbase','apron',False)
    for p,q in edges(wx_pit,.71):
        b.band(p,q,.315,below,abs(below)+.196,'wxcast',.031)
        b.band(p,q,.463,.196,.078,'wxwhite',.061)
        # Set a rail on exposed drop-offs only. Leave the bridge mouths clear.
        l=LineString([p,q])-a.r(-74.663,15.598,2.609,6.691)-a.r(-33.52,-54.34,5.419,7.546)-a.r(-83.112,-2.005,3.4,3.711)
        for line in lines(l):
            p,q=line.coords[0],line.coords[-1]
            mp=lerp(p,q,.5)
            if (mp[0]<-447.09 or mp[1]<71.7) and dist(p,q)>.42:
                rail(b,p,q,.267)
        if dist(p,q)>15. and min(p[0],q[0])<-461 and max(p[1],q[1])<107.:
            ax=Axis(p,angle(p,q));d=dist(p,q)
            b.face([ax(0,0,.18),ax(d,0,.18),ax(d,1.931,below),ax(0,1.931,below)],'nxgrit')
    from nursery import forecourt
    forecourt(b)
    for j in range(3):
        for k in range(3):
            x=-37.93+j*6.762;y=-36.683-k*5.913
            if wx_pit.buffer(-1.17).contains(a.r(x,y,5.217,4.311)):beds(b,x,y,5.16,4.416,below,'wxgrass' if j else 'wxplum',13+k)

    # Main west approach, a secondary crossing from the south, both landing on the red floor.
    for x,y,l,w,ang in [(-59.567,15.656,31.216,5.861,0.),(-33.571,-43.83,22.951,4.221,pi/2)]:
        ax=Axis(a(x,y),t+ang)
        b.block(ax.c,l,w,-.37,.562,'wxcast',ax.t)
        b.block(ax.c,l,w-.174,.192,.024,'apron',ax.t)
        for s in [-1,1]:
            yy=s*(w*.5-.098)
            rail(b,ax(-l*.499,yy),ax(l*.499,yy),.216,1.133,'wxmetal',.107)
            b.block(ax(0,yy),l,.143,.063,.201,'wxwhite',ax.t)
        for k in np.arange(-l*.5+.374,l*.5,.718):
            b.block(ax(k,0),.012,w-.296,.216,.003,'wxash',ax.t)
    apron=a.poly((-92.,-4.5),(-80.,-4.5),(-68.119,12.813),(-74.39,31.78),(-83.31,40.51),(-90.361,32.811))-wx_pit
    apron=apron|a.r(-75.079,15.691,2.389,6.331)
    b.solid(apron,.008,.12,'apron')
    for j in range(-1,18):
        g=a.r(-83.,-2.946+j*2.623,18.56,.534)&apron
        b.plane(g,.134,'wxash')
    b.solid(a.poly((-37,-55.68),(-33.722,-54.251),(-30.423,-53.13),(-28.08,-62.72),(-34.33,-70.04),(-40.535,-63.13)),.015,.1,'apron')
    for j in range(-3,4):
        boxw(b,-33.631+j*1.21,-60.361,.294,9.101,.116,.008,'wxash')
    b.save()
def upper_unit(b,x0,x1,profile,name,mat='wxpanel',face=False):
    # Ridge by ridge, model folded cladding and sloping standing seams.
    y0=profile[0][0];y1=profile[-1][0]
    for left,x in enumerate([x0,x1]):
        ring=[a(x,y0,deck),a(x,y1,deck)]+[a(x,y,h) for y,h in profile[::-1]]
        b.face(ring if left else ring[::-1],mat if not face or left else 'wxtint')
        s=1 if left else -1
        for j,((ya,h0),(yb,h1)) in enumerate(zip(profile,profile[1:])):
            n=max(1,round((yb-ya)/.497))
            for k in range(n):
                h=h0+(h1-h0)*k/n;y=ya+(yb-ya)*k/n
                boxw(b,x+.029*s,y,.063,.027,deck+.053,h-deck-.061,'wxrib')
                if face and left and k%4==1:boxw(b,x+.071*s,y,.097,.073,deck+.093,h-deck-.08,'wxshade')
            b.rod(a(x,ya,h0+.058),a(x,yb,h1+.058),.096,'wxtop',6)
    for y,h in [profile[0],profile[-1]]:
        b.face([a(x0,y,deck),a(x1,y,deck),a(x1,y,h),a(x0,y,h)],mat)
        for x in np.arange(x0+.236,x1,.493):
            boxw(b,x,y,.032,.057,deck,h-deck,'wxrib')
        boxw(b,(x1+x0)*.5,y,x1-x0,.281,h-.054,.137,'wxroof')
        if name=='北翼':
            boxw(b,8.616,y,25.258,.119,7.754,.693,'wxglass')
            for j in range(17):boxw(b,-3.84+1.546*j,y,.071,.207,7.777,.666,'wxshade')
    for j,((ya,h0),(yb,h1)) in enumerate(zip(profile,profile[1:])):
        b.face([a(x0,ya,h0),a(x1,ya,h0),a(x1,yb,h1),a(x0,yb,h1)],'wxroof' if name!='中庭' else 'wxdeck')
        for x in np.arange(x0+.178,x1,.434):
            b.rod(a(x,ya,h0+.034),a(x,yb,h1+.034),.029,'wxwhite',5)
        boxw(b,(x0+x1)*.5,ya,x1-x0,.116,h0,.057,'wxshadow')
def roof_units(b):
    upper_unit(b,14.735,34.476,[(-23.968,12.19),(-5.931,13.977),(.424,11.874)],'东翼')
    upper_unit(b,-40.538,-15.251,[(-19.014,10.529),(1.77,10.91)],'西翼',face=True)
    upper_unit(b,-1.291,10.872,[(.212,11.736),(12.028,11.496)],'中庭','wxtint',True)
    upper_unit(b,-9.176,35.533,[(19.069,10.009),(27.671,9.651)],'北翼')
    for x in [-29.012,-25.32,-21.631,-17.94]:
        boxw(b,x,17.811,2.535,6.966,deck,.123,'metal')
        boxw(b,x,17.811,2.26,6.743,deck+.123,.069,'glass3')
        for k in [-1.95,0.,1.95]:
            boxw(b,x,17.811+k,2.397,.104,deck+.167,.063,'wxwhite')
    for x in [-7.673,-4.614,31.604]:boxw(b,x,25.04,1.261,1.498,9.792,.443,'wxgrey')
    for x in range(-3,11):
        boxw(b,1.132*x,-13.246,1.126,14.457,deck+.032,.145,'wxash' if x%2 else 'wxtimber')
    for x,y,w,h in [(-11.552,-8.17,1.748,19.),(36.29,-11.676,1.638,23.111),(11.62,16.113,36.665,4.07),(-23.,6.78,1.736,5.7)]:
        beds(b,x,y,w,h,deck+.069,'wxgrass',int(308+abs(x)*4))
def shellwx():
    b=body(ID)
    outside=a.r(0,0,89.,65.716)
    lower=a.r(-.215,-.08,82.147,57.776)
    wells=[a.r(-9.843,-10.211,4.83,23.61),a.r(27.765,5.657,12.188,8.729),a.r(7.744,15.116,10.164,3.514)]
    hole=union(wells)
    foyer=a.r(-33.618,-18.515,18.511,30.414)|a.r(-32.668,10.92,25.982,29.4)
    exhibit=a.r(-.33,-6.22,20.48,19.591)
    east=a.r(39.53,3.616,13.582,14.592)
    secret=union([hole,foyer,exhibit,east])
    b.solid(lower-secret,below,3.437,'wxglass')
    for p,q in edges(lower,3.015):
        for line in lines(LineString([p,q])-secret):
            if line.length<2.1:continue
            u,v=line.coords[0],line.coords[-1]
            glazed(b,u,v,below,-.371,1.626,False,True)
    for x in np.arange(-43.615,44.2,8.719):
        for y in [-31.79,31.76]:
            if abs(x+34)<3 and y<0:continue
            b.cyl(a(x,y),.252,below,3.368,'wxcast',16)
    for y in np.arange(-25.71,25.78,8.56):
        b.cyl(a(43.558,y),.247,below,3.379,'wxcast',16)
    for j in range(7):
        y=-27.701+8.312*j
        boxw(b,-43.538,y,.632,.726,below,3.376,'wxcast')
        boxw(b,-43.538,y,.692,.766,below,.178,'wxbase')
    glazed(b,a(-40.718,-25.123),a(-40.718,18.97),below,-.376,1.381,False,True)
    b.solid(outside-(hole|east),-.416,.611,'wxconcrete','wxgrey')
    top = outside - hole - a.r(-32.25,-8.847,14.862,19.71)
    if HI:
        from xmedia import auditorium_opening
        void = auditorium_opening()
        top = top - void
    b.solid(top,4.739,.88,'wxconcrete','wxdeck')
    for p,q in edges(outside):
        b.band(p,q,.213,5.619,.118,'wxwhite',.048,-.089)
        rail(b,lerp(p,q,.022),lerp(p,q,.978),deck+.078,.761,'wxmetal',.189)
    for q in wells:
        for p,r in edges(q):
            glazed(b,p,r,-.416,4.741,1.378,True)
            b.band(p,r,.22,deck,.237,'wxconcrete')
    # Keep the first inner bay open to each entrance and set the exhibits several metres back.
    middle=a.r(.09,.12,79.421,55.)-foyer-east-hole.buffer(2.542,join_style=2)
    if HI:
        middle = middle - void
    b.solid(middle,.204,4.512,'wxglass','wxshade')
    # Western edge looks into the sunken garden. The southern bridge meets the red lobby.
    glazed(b,a(-44.076,21.113),a(-44.076,11.917),grade,4.785,1.446)
    # WX1: clear bay at the end of the shading fins and the continuous external rail.
    glazed(b,a(-42.029,11.917),a(-42.029,-32.502),grade,4.785,1.46)
    glazed(b,a(-44.056,11.917),a(-42.031,11.917),grade,4.785,1.095)
    for y in np.linspace(-28.584,11.918,34):
        boxw(b,-44.163,y,.617,.078,grade,4.562,'wxrib')
        boxw(b,-44.447,y,.062,.115,grade,4.562,'wxtop')
        for z in (.372,4.549):boxw(b,-43.197,y,1.673,.072,z,.067,'wxshade')
    rail(b,a(-44.335,-32.475),a(-44.335,11.846),grade,1.128,'wxmetal',.112)
    for y in (11.874,-28.703):
        boxw(b,-44.202,y,.258,.316,.17,4.614,'wxconcrete')
    for v in [19.814,16.733,13.723,-31.764]:
        b.cyl(a(-44.056,v),.196,grade,4.586,'wxconcrete',18)
    boxw(b,-44.091,26.962,.813,11.615,.188,4.558,'wxconcrete')
    tagged(b,'惟新 · 西','艺 术 与 传 媒 学 院',a(-44.536,26.437,3.722),t-pi/2,.479)
    for x in [-.23,42.963,-43.68]:boxw(b,x,32.53,.572,.521,.19,4.566,'wxconcrete')
    # Recessed ribbon to the north.
    boxw(b,-12.612,32.273,57.118,.986,.189,4.593,'wxconcrete')
    boxw(b,-13.243,32.752,37.584,.139,1.917,1.961,'wxtint')
    for x in np.arange(-31.93,5.,1.666):boxw(b,x,32.87,.079,.23,1.892,1.998,'wxrib')
    for x in [17.394,20.751,23.887,27.06,30.115,33.191,36.348,39.547,42.614]:
        boxw(b,x,32.354,3.291,.933,.187,4.583,'wxconcrete')
        boxw(b,x,32.823,1.951,.067,1.028,2.713,'wxglass')
    # East opening with steps visible from the library (A2).
    for start,end in [(-32.832,-3.713),(10.968,32.832)]:
        if end<0:
            boxw(b,44.049,(end+start)*.5,.922,end-start,.189,4.551,'wxconcrete')
            for j in range(8):
                y=start+1.519+3.516*j
                ww=[1.59,2.48,1.917,1.256][j%4]
                boxw(b,44.513,y,.099,ww,1.127+(j%3)*.42,1.809+(j%2)*.435,'wxglass')
                boxw(b,44.562,y,.091,.067,1.127+(j%3)*.42,1.809+(j%2)*.435,'wxmetal')
        else:glazed(b,a(43.637,start),a(43.637,end),grade,4.736,1.668,True)
    for k in range(21):
        boxw(b,36.087+.382*k,3.598,.392,14.42,below,3.811*(k+1)/21,'wxcast')
    boxw(b,43.593,3.598,1.843,14.42,below,3.834,'wxbase')
    glazed(b,a(36.03,-3.847),a(36.03,11.021),below,4.73,1.62,True)
    for s in [-1,1]:
        boxw(b,40.512,3.598+s*7.18,8.315,.261,below,8.39,'wxcast')
    # South exterior: flush concrete piers and a small number of irregular windows.
    boxw(b,-41.484,-32.528,6.04,.701,.157,4.662,'wxconcrete')
    boxw(b,8.724,-32.525,71.56,.693,.159,4.613,'wxconcrete')
    glazed(b,a(-38.54,-31.692),a(-26.914,-31.692),grade,4.748,1.344,True)
    tagged(b,'惟新 · 南','惟 新 馆',a(-40.169,-32.929,3.259),t,.638)
    # Recessed glazing turns the pier immediately east of the entrance.
    boxw(b,-21.004,-32.913,11.97,.106,.235,4.382,'wxtint')
    for j in range(10):boxw(b,-26.829+j*1.282,-33.011,.071,.279,.232,4.361,'wxrib')
    boxw(b,-20.994,-33.086,11.998,.115,3.037,.071,'wxshade')
    for j in range(4,21):
        x=-25.176+3.225*j
        h=[1.726,3.176,1.528,2.862,1.541][j%5]
        boxw(b,x,-32.918,1.184+(j%3)*.287,.117,1.115 if j%4 else 1.848,h,'wxglass')
    for j in range(19):
        x=13.133+j*.477
        boxw(b,x,6.687,.053,6.456,1.977,2.718,'wxrib')
    for s in [-1,1]:
        for y in np.arange(-31.22,32.,2.61):
            for z in [-.19,5.258]:b.cyl(a(44.505*s,y),.023,z,.043,'wxshadow',7)
    roof_units(b)
    b.save()

def turn_sign(b):
    # Die-cut letters faced in vitreous enamel, each row fitted to a different measure.
    if not bpy:return
    f=Path('C:/Windows/Fonts/ARIALNB.TTF')
    if not f.exists():f=Path('C:/Windows/Fonts/arialbd.ttf')
    font=bpy.data.fonts.load(str(f)) if f.exists() else bpy.data.fonts.get('Bfont')
    if font:font.name='TJ-WX'
    words=[]
    for j,(s,length) in enumerate([('BETTER ARTS',7.841),('BETTER MEDIA',8.697),('BETTER FUTURE',9.696)]):
        loc=a(-39.228,-18.129+length*.5,.441+2.707*(2-j)+1.291)
        ob=text3('惟新 · '+s,s,loc,t+pi/2,1.,'wxblue',GR,.024)
        if not ob:continue
        if font:ob.data.font=font
        if j!=2:
            ob.data.materials.append(mat('wxred'))
            ob.data.body_format[7].material_index=1
        words.append((ob,length,loc))
    bpy.context.view_layer.update()
    for ob,length,loc in words:
        xs,ys,zs=zip(*ob.bound_box)
        sx=length/(max(xs)-min(xs));sy=2.521/(max(ys)-min(ys))
        ob.scale=(sx,sy,1.)
        dx=(max(xs)+min(xs))*.5*sx
        ob.location=(loc[0]+dx*sin(t),loc[1]-dx*cos(t),loc[2]-(max(ys)+min(ys))*.5*sy)

class Public(Room):
    def __init__(self):
        self.tag='惟新馆';self.group=GR;self.a=a
        self.b=Body('惟新馆 · 红厅与台阶',GR,{'依据':'G1/76–77、A1。照片所见空间的近似重建，陈设为示意。'})
    def lobby(self):
        b=self.b
        self.block(-33.614,-16.157,18.476,31.459,.195,.018,'wxred')
        self.block(-33.13,12.272,20.58,25.386,.197,.021,'wxred2')
        self.block(-43.144,15.392,1.914,9.262,.196,.022,'wxred')
        # Wall from G1/76 with horizontal shuttering and shallow circular tie-rod marks.
        self.block(-39.46,-8.813,.403,19.829,.213,10.091,'wxconcrete')
        for row in range(9):
            z=.221+row*1.169
            self.block(-39.254,-8.797,.012,19.692,z,.007,'wxash')
            for k in range(10):
                y=-18.614+k*2.051
                self.block(-39.255,y,.008,.007,z,1.164,'wxgrey')
                for u in [.393,1.665]:
                    for dz in [.24,.94]:
                        p=a(-39.258,y+u,z+dz);q=a(-39.242,y+u,z+dz)
                        b.rod(p,q,.029,'wxash',10)
        turn_sign(b)
        self.block(-38.853,-17.947,.727,.836,.213,.796,'wxshadow')
        self.block(-38.853,-17.947,.752,.86,1.009,.026,'wxash')
        self.block(-32.754,-18.924,13.376,.207,4.689,5.584,'wxconcrete')
        # Stair, two flights engraved in a folded white stringer.
        n=24;z0=.213;landing=4.626;dy=.353;rise=(landing-z0)/n
        x=-37.572;y0=-7.918
        for i in range(n):
            y=y0+(i+.5)*dy;z=z0+(i+1)*rise
            self.block(x,y,3.271,dy+.009,max(z0,z-.489),min(z-z0,.492),'wxshadow')
            self.block(x,y-.035,3.294,dy+.069,z-.043,.05,'wxgrey')
            self.block(x,y-.172,3.279,.029,z+.003,.006,'wxsilver')
            if not i:
                for k in range(22):self.block(x-1.553+.148*k,y-.104,.098,.099,z+.006,.005,'wxsun' if k%2 else 'wxshade')
        y1=y0+dy*n
        for x0 in [-36.003,-35.774]:
            b.face([a(x0,y0,z0),a(x0,y1,landing-.477),a(x0,y1,landing+1.058),a(x0,y0,z0+1.061)],'wxplaster')
        b.face([a(-36.003,y0,z0+1.061),a(-36.003,y1,landing+1.058),a(-35.774,y1,landing+1.058),a(-35.774,y0,z0+1.061)],'wxplaster')
        self.block(-35.888,y0,.231,.062,z0,1.061,'wxplaster')
        self.block(-32.179,1.998,14.247,2.917,3.991,.635,'wxplaster')
        # Recessed galleries on two sides. A narrow gap is left over the connecting gallery.
        self.block(-26.315,-9.17,3.916,19.476,3.941,.685,'wxplaster')
        for p,q in [((-35.758,.576),(-28.244,.576)),((-28.244,.576),(-28.244,-18.866)),((-28.244,-18.866),(-39.22,-18.866))]:
            self.rail(a(*p,landing),a(*q,landing),False)
        for k in range(6):
            self.grow(-27.503,-1.264-3.118*k,landing,1.076,890+k)
        self.block(-25.002,-9.186,.25,19.48,4.626,5.621,'wxglass')
        self.block(-32.331,1.683,14.138,.08,5.373,4.962,'wxtint')
        for y in [-17.431,-13.21,-8.994,-4.747,-.531]:
            self.block(-28.017,y,.343,.409,.216,3.803,'wxplaster')
            self.block(-25.162,y,.179,.398,4.624,5.55,'wxcast')
        glazed(b,a(-27.985,.521),a(-27.985,-18.681),.218,3.942,1.444)
        for k in range(17):
            x=-39.289+(k+.5)*.857
            self.block(x,-8.95,.841,19.81,10.17,.154,'wxplaster')
        for k in range(4):
            y=.21-k*5.341
            self.block(-32.593,y,13.497,.693,9.348,.994,'wxplaster')
            self.block(-32.586,y-.799,6.473,.828,10.137,.057,'wxglow')
            self.lamp(-32.94,y-1.377,9.13,5.431,2.83,976,(1.,.979,.927))
        self.lamp(-34.66,-13.4,8.602,8.434,4.222,1042,(1.,.977,.882),pi/2,.884)
        for x,y in [(-33.876,-22.346),(-34.16,-28.09),(-35.221,7.804),(-34.18,15.311),(-29.948,19.991)]:
            self.block(x,y,5.54,.438,4.687,.055,'wxglow')
            self.lamp(x,y,4.577,4.732,2.21,384)
        for k,(x,y) in enumerate([(-28.824,-10.034),(-28.733,-5.732),(-35.028,-3.87),(-36.725,-28.147),(-30.525,16.93),(-40.246,19.708)]):
            self.grow(x,y,.224,1.747+.08*(k%4),824+k)
        for j in range(2):
            for i in range(3):
                # Transparent fins with abstract folded colour fields – homage to the hanging banners in G1/77.
                x=-33.684+i*1.163;y=-11.952+5.246*j;z=4.871+.198*i-.37*j
                m='wxred' if i+j in [0,1] else 'wxblue'
                self.block(x,y,1.003,.021,z,2.517,'libinnerglass')
                for s in [-1.,1.]:
                    b.rod(a(x+.401*s,y,z+2.45),a(x+.401*s,y,10.226),.008,'wxmetal',5)
                b.face([a(x-.487,y-.025,z+.723),a(x+.487,y-.025,z+.281),a(x+.487,y-.025,z+2.321),a(x-.487,y-.025,z+1.96)],m)
                for k in range(4):
                    b.rod(a(x-.474+.215*k,y-.052,z+1.154),a(x-.12+.195*k,y-.052,z+1.522),.039,'wxcream',6)
        for i in range(2):
            x=-30.139;y=-6.768+4.425*i
            for dx in [-.942,.942]:
                for dy in [-.366,.366]:
                    self.block(x+dx,y+dy,.038,.039,.22,2.631,'wxslate')
                self.block(x+dx,y,.04,.763,2.828,.039,'wxslate')
            for dy in [-.366,.366]:
                for z in [.223,2.826]:self.block(x,y+dy,1.923,.04,z,.04,'wxslate')
            self.block(x,y,1.419,.106,.929,1.797,'wxcream')
            b.rod(a(x,y-.054,1.843),a(x,y-.096,1.843),.383,'wxfire' if i else 'wxblue',32)
            tagged(b,'惟新 · 展览','ARTS    &    MEDIA',a(x,y-.088,1.229),t,.115,'wxslate')
        self.block(-35.102,-7.939,1.277,.131,.215,2.243,'wxslate')
        tagged(b,'惟新 · 导览','惟 新 馆',a(-35.102,-8.021,2.29),t,.131,'wxcream')
        for j in range(17):
            self.block(-35.169,-8.011,.752+(j%3)*.12,.009,.527+.093*j,.013,'wxcream')
        b.save()

def cameras(camera):
    from mathutils import Matrix
    doc=json.loads((ROOT/'source/weixin.json').read_text(encoding='utf-8'))
    cam=camera('154 惟新馆 · 对照 A2',tuple(doc['eye']),(-402.,105.,0.),0,doc['lens'])
    cam.rotation_euler=Matrix(doc['rotation']).to_euler();cam.data.clip_start=13.4
    camera('155 惟新馆 · 西门',a(-85.104,20.057,1.641),a(-44.265,7.084,3.873),0,24.51)
    camera('156 惟新馆 · 南门',a(-34.095,-55.479,1.639),a(-33.057,-33.184,4.386),0,33.11)
    camera('157 惟新馆 · 艺术与传媒',a(-30.311,-16.342,1.571),a(-39.47,-13.189,4.342),0,22.36)
    camera('158 惟新馆 · 红厅',a(-32.204,-15.202,1.634),a(-33.498,-2.993,3.687),0,22.93)
    camera('159 惟新馆 · 媒体展馆',a(8.404,-14.333,-2.114),a(-.847,-5.825,-2.094),0,25.13)
    camera('160 济海西岸 · 临水花架',wx_pier(12.916,-3.272,1.777),wx_pier(-7.496,.588,1.876),0,30.1)
    camera('161 济海西岸 · 回旋广场',(-309.283,164.296,4.352),(-340.19,157.4,2.067),0,30.43)
    camera('162 惟新馆 · 屋面庭园',(-335.862,34.051,66.043),(-401.294,106.096,4.143),0,31.73)
    from planted import golf as g
    camera('164 图书馆西 · 水面练习区',g(27.517,-34.927,2.373),g(-3.916,-3.656,2.738),0,38.09)
    camera('163 惟新馆 · 下沉庭园',a(-63.903,12.838,2.121),a(-47.251,-11.315,1.432),0,29.497)
    from nursery import views
    views(camera)
    if HI:
        from xmedia import auditorium_views
        auditorium_views(camera)
def weixin():
    earth()
    shellwx()
    if HI:
        p=Public()
        p.lobby()
        exhibit_wx(p)
        from xmedia import build_auditorium
        build_auditorium(GR)
    watergarden()


def exhibit_wx(room):
    z=below+.046
    b=Body('惟新馆 · 新媒体展馆',GR,{'依据':'A4。由公开信息指定展厅面积与穹幕，位置、展品与灯光为创作性示意。'})
    room.b=b
    r=room
    r.block(-.33,-6.22,20.449,19.572,below,.046,'wxfloor')
    r.block(-.33,-6.22,20.449,19.572,-.553,.097,'wxceiling')
    for x in [-10.527,9.854]:
        r.block(x,-6.22,.143,19.55,z,3.145,'wxwhite')
    for y in [-15.934,3.503]:r.block(-.33,y,20.392,.154,z,3.152,'wxgrey')
    for x in [-8.51,-4.189,1.497,6.737]:
        r.block(x,-6.21,.084,19.369,-.649,.099,'wxslate')
        for y in [-13.57,-9.028,-4.259,.274,2.523]:
            b.cyl(a(x,y),.072,-.833,.18,'wxshade',12)
            b.cyl(a(x,y),.068,-.848,.02,'wxglow',12)
    # An open projection dome and a circular dais. Faceted timber casing,
    # inward-facing sky and a scatter of tiny projected constellations.
    x=-3.236;y=-4.346
    b.cyl(a(x,y),3.86,z,.076,'wxshadow',72)
    b.cyl(a(x,y),3.805,z+.076,.018,'wxmoon',72)
    b.cyl(a(x,y),3.743,z+.094,.051,'wxslate',72)
    def shell(u,v,s=1):
        return a(x+3.86*s*cos(u)*cos(v),y+3.86*s*sin(u)*cos(v),z+1.803+s*1.219*sin(v))
    for i in range(60):
        u=2*pi*i/60;v=u+.10471975
        p=shell(u,0);q=shell(v,0);p0=shell(u,0,.967);q0=shell(v,0,.967)
        b.face([p,q,q0,p0],'wxash')
        b.rod(p0,q0,.018,'wxmoon')
        for j in range(10):
            f=j*.1569;g=f+.157
            b.face([shell(u,f),shell(v,f),shell(v,g),shell(u,g)],'wxtimber' if i%3==0 else 'wxdeck2',True)
            b.face([shell(v,f,.967),shell(u,f,.967),shell(u,g,.967),shell(v,g,.967)],'wxvideo',True)
        if i%3:b.rod(shell(u,0),shell(u,.292),.016,'wxash',5)
        if 8<=i<=32:
            b.face([(*p[:2],z+.138),(*q[:2],z+.138),q,p],'wxvideo',True)
            b.rod(p,(*p[:2],z+.127),.016,'wxmoon')
    for u in [0.,.539,3.193,3.934]:
        p=shell(u,0,.982);b.cyl(p[:2],.043,z+.112,1.707,'wxshade',12)
    rng=random.Random(1985)
    for j in range(118):
        p=shell(rng.uniform(.879,3.357),0,1.006)
        oval(b,(*p[:2],z+rng.uniform(.326,1.666)),(.024,.024,.025),'wxglow',5,3)
    # Three stacked projection planes on the rear wall and a sound-wave frieze.
    for j in range(3):
        x=-6.791+6.247*j
        r.block(x,3.352,5.774,.211,z+.442,2.194,'wxshade')
        r.block(x,3.24,5.636,.044,z+.51,2.051,'wxnavy')
        for k in range(72):
            height=.123+abs(1.517*sin(k*.12)*sin(k*.153+j*.866))
            r.block(x-2.696+k*.076,3.202,.043,.037,z+1.512-height*.5,height,'wxmoon' if k%6 else 'wxglow')
    for j in range(5):
        x=9.34;y=1.244-3.491*j
        r.block(x,y,.693,2.363,z,2.694,'wxslate')
        r.block(x-.367,y,.085,2.214,z+.933,1.512,'wxvideo')
        for k in range(9):
            r.block(x-.419,y-.83+k*.209,.029,.043,z+1.217,.748*(1+.301*cos(k+j)),'wxmoon')
    r.block(4.526,-3.86,1.644,5.736,z,2.753,'wxcream')
    r.block(4.526,-6.743,1.577,.053,z+1.013,1.221,'wxnavy')
    tagged(b,'惟新 · 新媒体展馆','新 媒 体 展 馆',a(4.526,-6.779,z+1.693),t,.215,'wxmoon')
    tagged(b,'惟新 · 数字艺术','NEW MEDIA',a(4.526,-6.779,z+1.334),t,.17,'wxglow')
    for j in range(4):
        x=-8.803+3.957*j
        r.block(x,-11.134,.889,.53,z,.92,'wxslate')
        r.block(x,-11.134,.911,.604,z+.92,.065,'wxmoon')
        m=['wxred','wxorange','wxblue','wxsun'][j]
        for k in range(21):
            u=k*.121
            b.block(a(x,-11.134),.429-.163*sin(k*.224),.272,z+.989+.039*k,.036,m,t+u)
    for x,y in [(-7.3,-10.),(1.3,-10.),(6.36,-1.94),(6.86,-12.33),(-7.143,.22)]:
        r.lamp(x,y,-.817,2.163,.618,112,(1.,.879,.698))
    r.lamp(-3.236,-4.346,z+1.736,4.041,2.449,134,(.213,.617,1.))
    b.save()

def pavilion(b,h,x,y,l,w,z):
    from pocketparks import planks
    c=Axis(h(x,y),h.t)
    for s in [-1,1]:
        xx=s*(l*.5-.274)
        for t1 in [-1,1]:
            yy=t1*(w*.5-.272)
            for d,m,z0,height in [(.286,'wxslate',z,.18),(.173,'wxarbor',z+.171,2.613),(.23,'wxtimber',z+2.668,.128)]:
                b.block(c(xx,yy),d,d,z0,height,m,h.t)
        b.block(c(xx,0),.127,w+.384,z+2.764,.216,'wxarbor',h.t)
    for t1 in [-1,1]:
        b.block(c(0,t1*(w*.5-.273)),l+.427,.165,z+2.911,.192,'wxarbor',h.t)
        yy=t1*(w*.5-.432)
        for s in [-1,1]:
            b.block(c(s*(l*.5-.532),yy),.162,.436,z,.46,'wxshadow',h.t)
        for j in range(6):
            b.block(c(0,yy-.195+j*.078),l-.678,.067,z+.452,.051,'wxtimber',h.t)
    n=round(l/.258)
    for j in range(n+1):
        b.block(c(-l*.5+j*l/n,0),.107,w+.712,z+3.086,.161,'wxtimber' if j%3 else 'wxarbor',h.t)
def fan(c,r,t0,t1,n=60):
    return Polygon([c]+arc(c,r,t0,t1,n))
def watergarden():
    from gardens import hedge
    from pocketparks import planks,boardwalk
    b=Body('惟新馆 · 旋形台阶和岸线花架',GR,{'对照':'A2 / S1。台阶和花架在两期照片之间有所不同，尺寸及地表铺装为推测。'})
    h=wx_pier;z=.216
    planks(b,Axis(h(),h.t+pi/2),8.62,29.45,z,'wxtimber',.153)
    for j in range(10):
        x=-14.612+3.25*j
        b.block(h(x,0),.222,8.468,z-.341,.184,'wxarbor',h.t)
        for y in [-4.056,-.86,3.227]:b.cyl(h(x,y),.165,-1.317,1.459,'wxarbor')
    for p,q in [(h(-14.54,-4.206),h(14.523,-4.206)),(h(-14.548,-4.204),h(-14.548,4.131)),(h(14.512,-4.206),h(14.512,-1.782))]:
        n=max(1,round(dist(p,q)/1.359))
        for j in range(n+1):
            c=lerp(p,q,j/n)
            b.block(c,.141,.141,z,1.177,'wxarbor',h.t)
            b.block(c,.161,.161,z+1.171,.051,'wxslate',h.t)
        for zz in [.143,.524,.997]:b.band(p,q,.082,z+zz,.103,'wxtimber')
    for j in range(2):
        x=-10.552+j*4.067
        planks(b,Axis(h(x,.654),h.t+pi/2),3.969,4.064,z+.154,'wxarbor',.142)
        pavilion(b,h,x,.654,3.713,3.732,z+.154)
    for x,y,l,w in [(-2.655,.192,4.621,3.251),(10.659,.343,4.1,2.767),(4.676,3.683,7.616,1.351),(-4.731,3.88,6.878,1.358)]:
        b.block(h(x,y),l,w,z,.317,'wxcast',h.t)
        b.block(h(x,y),l+.115,w+.114,z+.313,.074,'wxgrey',h.t)
        n=round(w/1.101)
        for j in range(n):
            yy=y-w*.5+(j+.5)*w/n
            hedge([h(x-l*.5+.083,yy),h(x+l*.5-.083,yy)],w/n-.116,.677,'purple',z+.378)
    for x,y,l,w in [(3.813,-.344,7.998,3.076),(8.176,1.753,2.023,1.448),(-2.293,2.467,2.168,1.573)]:
        b.block(h(x,y),l,w,z,.207,'wxbase',h.t)
        b.block(h(x,y),l-.091,w-.083,z+.205,.053,'apron',h.t)
    # Three paths between the west bank, the small pavilions and Jiayi Road.
    A=(-323.56,127.74);B=(-302.63,162.14)
    paths=[[(-346.251,101.699),(-338.,97.841),A,(-303.407,144.32)],
           [(-326.11,149.23),(-320.57,145.161),(-300.411,159.24),B,(-296.434,169.287)],
           [(-316.485,157.36),(-310.121,160.),B],[(-298.918,144.59),(-300.319,150.282),(-300.778,156.408),B]]
    paths=union(LineString(p).buffer(1.053,quad_segs=3,join_style=2) for p in paths)
    b.solid(paths,.038,.076,'wxcast','apron')
    for pt,theta in [(A,radians(33.38)),(B,radians(45.75))]:
        g=Axis(pt,theta)
        for j in range(2):b.block(pt,5.815-j*.741,5.125-j*.739,.041+.153*j,.154,'wxgrey',theta)
        planks(b,g,4.603,3.938,.485,'wxtimber')
        pavilion(b,g,0.,0.,4.024,3.417,.485)
    # A short crossing over the curved toe of the shore.
    boardwalk(b,[(-300.337,162.284),(-295.325,168.346)],2.396,.275,True,'wxtimber')
    c=wx_square
    # Topographic rings join the paving to Jiayi Road on the west.
    t0=radians(-31.647);t1=radians(44.691)
    b.solid(LineString([(-359.838,152.775),(-354.212,156.966),c]).buffer(2.464),.013,.138,'apron')
    rng=random.Random(781)
    for j,(r,z1) in enumerate([(25.392,.123),(20.778,.269),(16.583,.414),(11.423,.556),(10.81,.697),(10.231,.837)]):
        g=fan(c,r,t0,t1) if r>11.8 else circ(c,r,128)
        b.solid(g,-.054,z1+.054,'wxgallery','apron')
        rim=g-(g.buffer(-.205,join_style=2))
        b.plane(rim,z1+.009,'wxash')
        if r>11.8:b.plane(g&ring(c,r-.763,.163,184),z1+.008,'wxgrey')
        inner=[20.778,16.583,11.423,10.81,10.231,5.884][j]
        start=t0 if r>11.8 else 0.
        end=t1 if r>11.8 else 2*pi
        n=round((end-start)*r/1.307)
        for u in np.linspace(start,end,n):b.band(shift(c,inner,u),shift(c,r-.211,u),.012,z1,.004,'wxcast')
    for j in range(6):
        b.cyl(c,5.913-.572*j,.82,.158+j*.149,'wxcast',128)
        b.cyl(c,5.943-.572*j,.963+j*.149,.046,'wxgrey',128)
    b.cyl(c,2.332,1.676,.329,'wxcast',96)
    b.cyl(c,2.169,1.974,.059,'wxgrass',96)
    hedge(arc(c,1.486,n=32),1.16,.517,'holly',2.018)
    u=radians(5.364);cc=Axis(c,u)
    b.block(cc(15.418,0),8.427,2.19,.142,.64,'wxcast',u)
    b.block(cc(15.418,0),8.641,2.407,.742,.084,'wxgrey',u)
    for y in [-.521,.521]:hedge([cc(11.259,y),cc(19.659,y)],.973,.357,'box',.82)
    for k in [t0-.041,t1+.037]:hedge([shift(c,10.26,k),shift(c,25.66,k)],1.424,1.138,'purple')
    b.save()


def landing():
    """At the north-west cove the white canopy and sand apron are inside
    the mapped water driving range. The large hut in a different photograph
    cannot be placed here reliably and has not been used as the footprint."""
    from planted import golf as h
    from pocketparks import planks
    from plan import water
    b=body('X20')
    fanpad=h.poly((-10.191,-.433),(-11.74,-8.227),(-12.179,-13.582),(-5.337,-12.431),
                  (1.58,-12.694),(9.448,-13.558),(14.322,-12.129),(10.027,-.554))
    b.solid(fanpad-water,-.076,.2,'wxcast','sand')
    planks(b,h,19.984,5.365,.182,'teakgrey')
    for j,x in enumerate(np.linspace(-9.944,9.944,8)):
        for y in [1.952,-2.082]:
            b.cyl(h(x,y),.068,.159,2.957,'wxwhite',10)
            b.cyl(h(x,y),.128,.165,.229,'wxgrey',10)
        for y in [-2.617,2.617]:
            b.rod(h(x,0,3.636),h(x,y,3.117),.068,'wxwhite')
            b.rod(h(x,1.902 if y>0 else -2.032,2.577),h(x,0,3.571),.046,'wxwhite')
        if j<7:
            xx=x+19.888/14
            b.block(h(xx,-.55),2.229,2.665,.185,.052,'darklawn',h.t)
            b.block(h(xx,1.764),1.819,.432,.552,.103,'wxtimber',h.t)
            for dx in [-.711,.711]:b.block(h(xx+dx,1.757),.104,.323,.176,.382,'wxgrey',h.t)
            for y in [-2.641,2.641]:
                b.face([h(x,0,3.657),h(x,y,3.133),h(x+2.843,y,3.133),h(x+2.843,0,3.657)],'wxplaster')
            for u in np.linspace(-1.392,1.392,14):
                b.rod(h(x+u+1.45,2.108,.286),h(x+u+1.45,2.108,3.096),.004,'wxshade',4)
    for y in [-2.624,2.624]:b.block(h(0,y),20.049,.173,3.011,.108,'wxgrey',h.t)
    planks(b,Axis(h(-9.23,-7.513),h.t+pi/2),10.968,1.51,.156,'teakgrey')
    b.block(h(-10.711,1.967),1.411,.164,.412,1.737,'wxtimber',h.t)
    for x in [-11.202,-10.221]:b.block(h(x,1.977),.117,.32,.063,2.136,'wxarbor',h.t)
    for j,s in enumerate(['Green','Oxygen','Light','Friendship']):
        tagged(b,'高尔夫 · 练习区',s,h(-10.689,1.861,1.744-j*.309),h.t,.182,'wxcream')
    b.save()
