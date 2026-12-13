"""Autumn and Spring dining courts. P2 47–49, G1 44–45, M5, E1–E4.
Autumn 2026 retains the south roof profiles but has a new staircase and arcade.
Spring 12.8 m includes a roof plant storey. The NW dining frontage follows the
photo, with an indicative position on the west wing, not a geolocated doorway.
"""
from catalog import *
from facade import *
from scatter import cloud,oval
import weather
from dining import window as dining_window,meal
from roofs import vent
palette("""
qaearth=b56546 qaorange=c97b56 qapier=c57750 qashadow=873f31 qabrick=b56142 qafoot=736f67
qaframe=eee3d1 qawindow=4e575f qaglass=67737b qaglass2=54636d qaglass3=4f5f64
qalip=bb704f qastrip=b9bec0 qagate=386368 qadoor=386367 qasalmon=d58760 qapanel=e0dacf
nwoak=dea662 nwcorner=b58b62 nwtile=eee8dd nwwool=8f786f nwbeam=e7b978 nwcream=ede1cf
nwgold=a9794b nwflower=bc915c nwvelvet=af8769 nwseat=afa490 nwfixture=38342f nwframe=32453e
nwvoid=302920 nwblack=2e3636 nwpunch=754e31 nwrubber=464138 nwslate=a3a09a nwrise=67625b
nwcool=f7faff nwlit=fff8f1 nwmenu=fffcf8 nwled=ffd391 nwglass=6a868b nwwarm=c07b58
""")
for k in ('qaearth','qaorange','qapier','qabrick','qashadow','qalip','qasalmon'):
    weather.maps[k]=('red_brick_03',1.219,.464,.013)
for k in ('nwoak','nwbeam','nwgold','nwflower','nwvelvet','nwcorner'):
    if 'foodoak' in weather.maps:weather.maps[k]=weather.maps['foodoak']
for k in ('nwslate','nwtile'):weather.maps[k]=('granite_tile_02',3.367,.321,.008)
DOC=json.loads((ROOT/'source/autumn.json').read_text(encoding='utf8'))
SEC=json.loads((ROOT/'source/autumn_check.json').read_text(encoding='utf8'))
A=Axis(DOC['origin'],DOC['theta'])
QG=LIFE+'/秋谷苑 · 2026 建成外立面'
QOLD=LIFE+'/秋谷苑 · 2025 旧貌'
NW=LIFE+'/西北风味餐厅 · 区位推绘'
west=REG[266233209]['g'].simplify(.26)
sp0,sp1=min(edges(west,8.1),key=lambda e:lerp(*e,.5)[1])
SAX=Axis(sp0,angle(sp0,sp1))
N=Axis(SAX(11.82,0.),SAX.t)
NW_F=.564
W=11.106887150447063
H,PITCH,STEP,EYE,LX,LSTEP,LW,HX,HSTEP,TAPER,HW,LTOP,SPANDREL,UH,HREV=DOC['params']
def rect(b,a,x,y,l,w,z,h,m):b.block(a(x,y),l,w,z,h,m,a.t)
def vert(b,a,g,outer,thick,m):
    pos=len(b.v)
    b.solid(g,0.,thick,m)
    for i in range(pos,len(b.v)):
        x,z,v=b.v[i]
        b.v[i]=a(x,outer+thick-v,z)
def frame(b,a,x,y,w,z,h,bright='qaframe',fn='qaglass',high=False):
    r=lambda X,Y,L,V,Z,T,k:rect(b,a,X,Y,L,V,Z,T,k)
    r(x,y+.145,w-.115,.053,z+.059,h-.118,fn)
    for side in (-1,1):
        r(x+side*(w*.5-.046),y,w*.0+.101,.292,z,h,bright)
        r(x+side*(w*.5-.131),y+.059,.063,.105,z+.087,h-.174,'qawindow')
    for k in(z,z+h-.097):
        r(x,y,w,.307,k,.096,bright)
    for k in (z+.11,z+h-.159):
        r(x,y+.043,w-.19,.133,k,.075,'metal')
    if high:
        for k in (z+.476,z+h-.72):
            r(x,y+.034,w-.174,.11,k,.076,'qawindow')
        r(x,y+.043,.058,.103,z+.491,h-1.218,'metal')
    else:
        for k in(z+.82,z+h-.882):
            r(x,y+.045,w-.17,.138,k,.079,'metal')
        for side in (-1,1):
            r(x+side*.23*w,y+.052,.076,.105,z+.118,h-.246,'metal')
        if z>2:
            for j in range(19):r(x+(j-9)*(w-.19)/19,y-.078,.029,.054,z+h-.637,.557,'zinc')
            r(x,y-.021,w-.191,.039,z+h-.635,.557,'qawindow')
def gable(b,j,g):
    x0=j*W;z=H;face=j*STEP
    a=Axis(A(x0,face),A.t)
    b.solid(g,.13,z-.136,'qaearth','qashadow')
    # Hollow bull's-eye with a deep brick reveal. The actual roof sits below the screen.
    pitch=Polygon([(-.041,z-.12),(W+.041,z-.12),(W+.041,z),(W/2,z+PITCH),(-.041,z)])
    hole=circ((W*.5,z+EYE),.673,64)
    vert(b,a,pitch-hole,-.008,.43,'qaearth')
    for side in (-1,1):
        x1=W*.5+side*(W*.5+.084)
        x2=W*.5
        p=[a(x1,-.135,z+.043),a(x2,-.135,z+PITCH+.073),a(x2,.433,z+PITCH+.073),a(x1,.433,z+.043)]
        b.face(p if side==-1 else p[::-1],'qawindow')
        for y0 in (-.135,.43):
            wall=Polygon([(x1,z+.075),(x2,z+PITCH+.105),(x2,z+PITCH-.084),(x1,z-.106)])
            vert(b,a,wall,y0,.067,'zinc')
    rect(b,a,W/2,-.048,W,.129,.115,.37,'qafoot')
    # Slight offsets make the edge of each successive bay legible at oblique angles.
    for n in range(3):
        x=HX+TAPER*j+n*HSTEP
        frame(b,a,x,-.162,HW,H-HREV-UH,UH,fn=['qaglass','qaglass2','qaglass3'][(j+n)%3],high=True)
    for n in range(2):
        x=LX+n*LSTEP
        frame(b,a,x,-.167,LW,.461,SPANDREL-.461,fn='qaglass3'if n==0 else 'qaglass2')
        if j!=2:
            frame(b,a,x,-.167,LW,SPANDREL+1.195,LTOP-SPANDREL-1.195,fn='qaglass')
            rect(b,a,x,-.075,LW-.04,.242,SPANDREL,1.198,'qapanel')
            for k in range(30):
                rect(b,a,x+(k-14.5)*(LW-.18)/30,-.204,.024,.041,SPANDREL+.035,1.122,'qaframe')
            for s in(-1,1):rect(b,a,x+s*(LW*.5-.046),-.157,.103,.293,SPANDREL,1.2,'qaframe')
        else:
            dining_window(b,a,x,-.144,LW,4.494,2.984,4,'qawindow',True,'qaglass')
            rect(b,a,x,-1.105,LW+.448,2.239,7.64,.058,'dishglass')
            for k in range(-2,3):
                rect(b,a,x+k*(LW+.38)/4,-1.105,.072,2.308,7.57,.136,'graphite')
            for s in(-1,1):
                b.rod(a(x+s*1.765,-.08,8.35),a(x+s*1.765,-2.185,7.693),.021,'metal',7)
                rect(b,a,x,-1.113+1.103*s,LW+.515,.077,7.546,.154,'graphite')
    if j>0:
        for z0 in(.44,H-.32):
            rect(b,a,-.06,-STEP*.5,.077,STEP,z0,.105,'qalip')
def sides(b,g):
    # Preserve the older paired west-wall bays. The first three roof strips turn behind.
    for u,v in edges(g,2.7):
        d=dist(u,v);a=Axis(u,angle(u,v))
        if d<4.72:continue
        if abs(sin(a.t-A.t))<.035 and cos(a.t-A.t)>.98:continue
        n=max(1,round(d/4.176));dx=d/n
        for j in range(n):
            x=(j+.5)*dx
            for k,z in enumerate((.426,5.045,9.424)):
                ht=(3.31,2.883,2.723)[k]
                w=dx*(.69 if k<2 else .555)
                frame(b,a,x,-.172,w,z,ht,'foodwall'if j%2 else 'qapanel','qaglass'if (k+j)%2 else 'qaglass2',k==2)
            if j>0:
                rect(b,a,j*dx,-.067,.121,.171,.108,H-.18,'qaorange')
        rect(b,a,d*.5,-.099,d+.056,.213,H-.16,.195,'qawindow')
        for x in (.26,d-.26):b.cyl(a(x,-.122),.077,.23,H-.37,'qafoot',9)
    for j in range(3):
        y=j*STEP+.41;cx=(j+.5)*W
        for s in(-1,1):
            shape=A.r(cx+s*W*.25,y+24,W*.5,48)&g
            def high(p):
                x=(p[0]-A.c[0])*A.u+(p[1]-A.c[1])*A.v
                return H+.069+.37*(1.-2*abs(x-cx)/W)
            for p in polygons(shape):
                for tri in shp.constrained_delaunay_triangles(p).geoms:
                    b.face([(*v,high(v))for v in orient(tri).exterior.coords[:-1]],'qawindow')
        b.rod(A(cx,y,H+.457),A(cx,34.-6*j,H+.457),.098,'zinc',7)
    for k in range(3):
        x=21.2+k*4.61
        vent(b,A(x,19),A.t,H+.423,3.81,1.471,.96)
def outside_steps(b):
    def r(*args):return rect(b,A,*args)
    front=-3.33;rear=.08;z=.164;top=4.494
    one=9.032;run=4.81;mid=one+run;two=15.842;end=two+run
    # External double flight and wheel-height ramp, separated by an opaque parapet.
    lowwall=[(6.77,.106),(end+.03,.106),(end+.03,5.698),(two,3.617),(mid,3.617),(one,1.42),(6.77,1.42)]
    vert(b,A,Polygon(lowwall),front,.336,'qabrick')
    for x0,x1,h0,h1 in [(6.77,one,1.42,1.42),(one,mid,1.42,3.617),(mid,two,3.617,3.617),(two,end,3.617,5.698)]:
        vert(b,A,Polygon([(x0,h0),(x1,h1),(x1,h1+.107),(x0,h0+.107)]),front-.042,.423,'qalip')
    r((one+6.77)*.5,-1.497,one-6.77,2.958,.083,z-.083,'stone')
    for j,start in enumerate((one,two)):
        z0=z+(top-z)*.5*j
        for k in range(14):
            x=start+run/14*(k+.5)
            h=z0+(top-z)*.5*(k+1)/14
            r(x,-1.472,run/14+.0003,2.968,.091,h-.124,'qaearth')
            r(x-.014,-1.472,run/14+.027,2.973,h-.033,.043,'stone')
        for k in range(5):
            x=start+k*run*.25
            zz=z0+(top-z)*k/8.
            b.cyl(A(x,-.32),.024,zz,.989,'silver',7)
        for ht in (.296,.581,.741,.972):
            b.rod(A(start,-.32,z0+ht),A(start+run,-.32,z0+ht+(top-z)*.5),.019 if ht<.96 else .041,'silver',7)
    r((mid+two)*.5,-1.478,two-mid,2.961,.116,(z+top)*.5-.116,'stone')
    for ht in(.296,.581,.741,.972):
        b.rod(A(mid,-.32,(top+z)*.5+ht),A(two,-.32,(top+z)*.5+ht),.021 if ht<.96 else .041,'silver',7)
    # Vaults are negative space, with curved reveals and a genuinely open lower passage.
    extent=34.21
    gap=(extent-end-.12)/4
    voids=[]
    for j in range(4):
        cx=end+gap*(j+.5)+.082
        cut=box(cx-1.22,-.63,cx+1.22,2.443)|circ((cx,2.443),1.22,64)
        voids.append(cut)
        for theta in np.linspace(0,pi,25,endpoint=False):
            p0=theta;p1=theta+pi/25-.004
            brick=Polygon([(cx+cos(k)*v,2.443+sin(k)*v) for k,v in [(p0,1.219),(p0,1.417),(p1,1.417),(p1,1.219)]])
            vert(b,A,brick,front-.028,.195,'qaearth'if int(theta*9)%3 else 'qapier')
    opening=unary_union(voids)
    arcade=box(end-.042,.096,extent,4.392)-opening
    vert(b,A,arcade,front,.559,'qabrick')
    vert(b,A,arcade,.514,.418,'qaearth')
    r((end+extent)/2,1.613,extent-end,9.873,4.113,.379,'qapanel')
    r((end+extent)/2,1.623,extent-end,9.885,4.427,.069,'stone')
    r((end+extent)/2,1.533,extent-end,9.708,.095,.048,'concrete')
    for j in range(5):
        cx=end+gap*j+.09
        r(cx,5.672,.526,.67,.134,4.028,'qaearth')
        r(cx,front+.181,.941,.368,4.463,1.126,'qabrick')
        r(cx,front+.181,1.082,.405,5.559,.115,'qalip')
        if j==4:continue
        r(cx+gap/2,front+.145,gap,.32,4.443,.532,'qaearth')
        for ht in (5.133,5.601):
            r(cx+gap/2,front+.147,gap,.056,ht,.053,'iron')
        for k in range(10):
            r(cx+.483+(gap-.977)*(k/9),front+.147,.023,.033,4.971,.633,'iron')
    for ss in (-1.,1.):
        x=end if ss<0 else extent
        r(x,1.825,.075,9.452,5.589,.062,'iron')
        for k in range(18):
            r(x,-2.992+k*.55,.037,.042,4.486,1.09,'iron')
    # Narrow sloped walk returning along the wall, with two continuous handrails.
    x1,x2=10.55,23.711;y0=front-1.562
    ramp_points=[(x1,.11),(x2,.11),(x2,.851),(x1,.168)]
    vert(b,A,Polygon(ramp_points),y0,1.56,'stone')
    rampwall=Polygon([(x1,.102),(x2,.102),(x2,1.738),(x1,1.186)])
    vert(b,A,rampwall,y0-.185,.192,'qabrick')
    for y in(y0-.09,front-.104):
        b.rod(A(x1,y,1.226),A(x2,y,1.793),.047,'silver',8)
    for j in range(7):
        b.rod(A(7.56+2.373*j,front-.115,1.211+.081*j),A(7.56+2.373*j,front-.018,1.211+.081*j),.025,'metal',6)
    b.rod(A(7.56,front-.115,1.211),A(10.552,front-.115,1.228),.044,'silver',8)
def autumn_new():
    b=body(263927455);b.group=QG
    g=REG[263927455]['g'].simplify(.26)
    shells=[]
    for j in range(3):
        area=g&A.r((j+.5)*W,27.+j*STEP,W,54.)
        gable(b,j,area);shells.append(area)
    back=(g-A.r(1.5*W,22.,3*W,76.))&A.r(W*3+12.,38.15,24.15,56.)
    b.solid(back,.13,H-.136,'qaearth','qawindow')
    sides(b,unary_union(shells+[back],grid_size=.001))
    outside_steps(b)
    b.save()
def spring_plant(b):
    # The 12.8 m overall height belongs to the entire building. 2 x 3241 m²
    # leaves about 275 m² for the partial third floor in a footprint estimate.
    top=12.8
    a=Axis((322.331,349.614),radians(5.882))
    g=REG[266233208]['g']|REG[266233209]['g']
    q=(a.r(0,0,19.12,14.38)&g.buffer(-1.42)).simplify(.05)
    b.solid(q,10.185,2.467,'offwhite','zinc')
    b.solid(q.buffer(.116,join_style=2),12.647,.153,'metal','roofgrit')
    for p1,p2 in edges(q,5.28):
        t=angle(p1,p2);ax=Axis(p1,t);d=dist(p1,p2)
        for i in range(max(1,int(d/3.74))):
            x=1.93+3.74*i
            rect(b,ax,x,-.055,2.68,.09,10.87,1.335,'graphite')
            for j in range(11):rect(b,ax,x,-.12,2.694,.11,10.873+.126*j,.039,'silver')

# Shown on the west return for scale. The relationship to the exact bay is uncertain.
def mealroom():
    b=Body('西北风味餐厅 · 入口与空间',NW,{'资料':'P2/48–49、M5。春禾苑邻接关系有出处，门的位置与内部进深仅作示意。'})
    a=N
    r=lambda *args:rect(b,a,*args)
    z=NW_F
    r(0,7.68,19.5,15.69,.097,z-.122,'nwrise')
    r(0,7.66,19.34,15.632,z-.051,.051,'nwslate')
    for s in(-1,1):
        r(9.619*s,7.811,.185,16.,z,3.653,'nwtile')
        r(9.535*s,7.811,.057,16.,z,.125,'nwrise')
    r(0,15.472,19.462,.123,z,3.6,'foodwall')
    r(0,7.472,19.421,16.283,4.302,.22,'nwvoid')
    # South return and entrance. Four upper panes, glass canopy and two landing levels.
    for side in(-1,1):
        r(side*6.88,-.087,5.51,.29,z,4.43,'foodwall')
        for i in range(2):
            x=side*(5.53+i*2.539)
            for base in[1.041,6.264]:
                dining_window(b,a,x,-.291,1.957,base,2.605,2,'qagate',False,'nwglass')
            r(x,-.336,2.129,.407,1.01,.098,'foodalum')
        r(side*3.498,-.235,1.281,.376,.28,9.311,'qasalmon')
    r(0,-.18,7.997,.513,3.784,5.875,'qasalmon')
    for j in range(216):
        x=(j-107.5)*.037
        r(x,-.441,.009,.011,4.179 if abs(x)<2.871 else .449,5.434 if abs(x)<2.871 else 9.164,'qaorange')
    for j in range(4):
        x=(j-1.5)*1.427
        r(x,-.541,1.114,.162,5.516,2.673,'qagate')
        for t in range(2):r(x,-.63,1.035,.059,5.557+1.291*t,1.238,'nwglass')
    # Glazed entrance with standing door pulls.
    dining_window(b,a,0,-.408,5.816,z,3.31,6,'qagate',True,'dishglass')
    r(0,-.531,5.826,.049,1.79,.118,'dishglass')
    for j in (-1,1):
        text3('风味餐厅 · 门贴','西北风味餐厅',a(j*1.781,-.571,1.848),a.t,.089,'milk',NW,.004)
    for k in (-.24,.24):
        r(k,-.608,.033,.069,.821,1.87,'silver')
    for j in range(4):
        r(0,-1.011-.348*j,7.56+.29*j,.356,.099,z-.089-j*.091,'nwtile')
        r(0,-1.189-.348*j,7.57+.29*j,.048,z-.04-j*.091,.036,'foodalum')
    r(0,-.689,7.94,.587,.095,z-.094,'nwtile')
    r(0,-.608,5.71,.256,3.813,.729,'nwflower')
    for k in range(87):r((k-43)*.064,-.759,.034,.047,3.829,.702,'nwoak')
    text3('西北风味餐厅 · 门楣','西 北 风 味 餐 厅',a(0,-.811,4.164),a.t,.543,'milk',NW,.049)
    for j in range(-3,4):
        r(j*1.217,-1.89,.096,2.985,4.798,.133,'graphite')
        if j%2:
            b.rod(a(j*1.217,-.47,6.613),a(j*1.217,-3.32,4.91),.019,'silver',7)
    for j in range(3):r(0,-.434-1.47*j,7.395,.097,4.786,.123,'graphite')
    r(0,-1.893,7.299,2.883,4.896,.031,'dishglass')
    for j in(-1,1):
        r(j*4.127,-1.513,.222,2.106,.11,.584,'qapanel')
        r(j*4.127,-1.513,.285,2.168,.664,.059,'nwtile')
        for y in(-2.409,-1.46,-.61):b.cyl(a(j*4.127,y),.031,.661,.884,'silver',9)
        b.rod(a(j*4.127,-2.414,1.533),a(j*4.127,-.507,1.533),.038,'silver',9)
    # Clerestory along the flank, lining and heavy corner column.
    r(-8.51,6.046,1.862,12.31,z,3.688,'foodwall')
    for j in range(4):
        r(-7.496,1.752+j*2.779,.239,2.212,1.167,2.387,'qagate')
        r(-7.336,1.752+j*2.779,.139,2.067,1.258,2.191,'qaglass')
    r(5.606,11.338,1.177,1.177,z,3.715,'nwcorner')
    r(5.605,11.338,1.194,1.194,z,.191,'nwrise')
    r(5.605,11.338,1.244,1.244,3.82,.302,'nwcream')
    b.save()
    stalls()
    squares()
    seats()
def stalls():
    b=Body('西北风味餐厅 · 窗口与档口',NW)
    z=NW_F
    for n,(a,length,names) in enumerate([
      (Axis(N(-7.521,11.79),N.t),12.636,['西北风味快餐','特色风味']),
      (Axis(N(5.969,10.858),N.t-pi/2),10.602,['风味面食','西北小炒','香锅 · 麻辣烫'])]):
        r=lambda *args:rect(b,a,*args)
        r(length/2,3.624,length,.157,z,3.663,'nwtile')
        for j in range(19):
            r(length/2,3.527,length,.031,z+j*.188,.01,'foodbase')
        for j in range(int(length/.352)):
            r(j*.352,3.528,.01,.031,z,.1+3.49,'foodbase')
        r(length/2,.317,length,.695,z,1.023,'nwvelvet')
        r(length/2,.217,length,.997,z+.921,.103,'nwcream')
        r(length/2,-.045,length,.036,z+.837,.044,'nwled')
        r(length/2,-.017,length,.053,z,.164,'nwrise')
        r(length/2,2.453,length,1.044,z,.958,'foodalum')
        r(length/2,2.526,length,1.179,z+.939,.078,'foodsatin')
        r(length/2,.152,length,.514,3.029,.856,'nwwool')
        r(length/2,-.122,length,.041,3.652,.059,'nwlit')
        r(length/2,.968,length,2.251,3.803,.342,'nwcream')
        r(length/2,-.161,length,.056,3.823,.046,'nwlit')
        width=length/len(names)
        for j,title in enumerate(names):
            x=(j+.5)*width
            text3('档口 · '+title,title,a(x,-.145,3.325),a.t,.339 if len(title)<6 else .302,'nwmenu',NW,.021)
            r(j*width,.014,.114,.315,z+1.024,3.086-z-1.024,'foodalum')
            r(x,.131,width-.105,.045,1.604,.34,'dishglass')
            for k in range(3):
                dx=x+width*(k-1)*.275
                r(dx,2.709,width*.219,.946,2.627,.427,'foodsatin')
                r(dx,2.161,width*.223,.151,2.61,.152,'foodalum')
                r(dx,2.39,width*.166,.582,1.585,.047,'foodblack')
                b.cyl(a(dx,2.397),.218,1.611,.228,'metal',16,.258)
                b.cyl(a(dx,2.397),.268,1.832,.047,'foodsatin',16)
                b.cyl(a(dx,2.397),.045,1.872,.048,'foodblack',10)
                r(dx,.38,.498,.325,1.587,.067,'foodsatin')
                r(dx,.38,.447,.284,1.652,.007,['foodbroc','foodcard','foodnoodle'][k])
            # Screens, shelf edges and hardware.
            r(x-width*.31,-.202,.362,.14,1.577,.072,'foodink')
            r(x-width*.31,-.217,.066,.095,1.641,.153,'foodink')
            r(x-width*.31,-.221,.306,.089,1.771,.289,'foodink')
            r(x-width*.31,-.271,.266,.009,1.791,.25,'qaglass')
            for k in range(4):
                r(x+(k-1.5)*width*.2,.107,.047,.223,1.609,1.426,'foodalum')
            for ht in (1.935,2.941):r(x,.119,width-.114,.124,ht,.052,'foodalum')
        r(length,.031,.129,.323,z+1.02,3.077-z-1.024,'foodsatin')
        # Menus over the food line, without invented prices.
        for j in range(4):
            x=length*(j+.46)/4
            r(x,3.452,1.338,.137,2.016,.526,'foodink')
            r(x,3.381,1.263,.023,2.058,.448,'foodmenu')
            for k in range(4):
                r(x,3.359,1.127,.012,2.122+.084*k,.012,'foodline')
    b.save()
def squares():
    b=Body('西北风味餐厅 · 格栅与灯盘',NW);a=N
    r=lambda *args:rect(b,a,*args)
    for j in range(10):r(-7.489+1.5*j,5.729,.097,12.227,3.924,.215,'nwbeam')
    for j in range(9):r(-.73,-.27+j*1.5,13.601,.102,3.924,.215,'nwbeam')
    # Perforation pattern is a set of real inset dots, not a photograph.
    for i in range(9):
        for j in range(8):
            x=-6.74+i*1.5;y=.479+j*1.5
            if (i+j)%2==1:
                r(x,y,1.425,1.425,4.012,.079,'nwoak')
                for u in range(14):
                    for v in range(14):
                        X=x+.095*(u-6.5);Y=y+.095*(v-6.5)
                        b.face([a(X+.026*cos(k*pi/4),Y-.026*sin(k*pi/4),4.009)for k in range(8)],'nwpunch')
            elif i%2==j%2==0:
                r(x,y,.871,.878,4.032,.104,'foodalum')
                r(x,y,.789,.796,4.022,.019,'nwlit')
                if bpy:
                    d=bpy.data.lights.new('风味餐厅 · 平板灯',type='AREA');d.energy=61.;d.shape='SQUARE';d.size=.789;d.color=(1.,.95,.881)
                    ob=bpy.data.objects.new(d.name,d);collection(NW).objects.link(ob)
                    ob.location=a(x,y,3.995);ob.rotation_euler[2]=a.t
            elif j in (1,5) and i in (1,5):
                r(x,y,.9,.9,4.035,.141,'foodwall')
                r(x,y,.79,.79,4.022,.095,'nwrise')
                r(x,y,.713,.713,4.002,.079,'foodwall')
                for s in range(16):r(x,y+(s-7.5)*.043,.65,.016,3.999,.017,'foodalum')
    b.save()

def bent_chair():
    b=Body('风味餐厅 · 曲木椅原型',NW)
    for s in(-1,1):
        for v in(-1,1):
            b.rod((s*.213,v*.211,.038),(s*.189,v*.174,.443),.022,'nwoak',9,.026)
            b.cyl((s*.213,v*.211),.023,.018,.027,'nwrubber',8)
        b.rod((s*.197,-.188,.394),(s*.197,.19,.394),.029,'nwflower',8)
        b.rod((s*.173,-.173,.312),(s*.217,-.201,.746),.022,'nwoak',8,.031)
        b.rod((-.189,.171*s,.398),(.189,.171*s,.398),.028,'nwoak',8)
    b.block((0,0),.407,.383,.401,.049,'nwseat')
    oval(b,(0,0,.441),(.241,.217,.035),'nwseat',16,7)
    for k in range(12):
        u=-.244+k*.488/12;v=u+.488/12
        def p(x,side,up):
            return (x,-.251+1.281*x*x+side*.031-up*.016,.68-.44*x*x+up*.149)
        i=len(b.v)
        b.batch([p(x,y,z)for z in [0,1]for y in[0,1]for x in(u,v)],[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)],'nwoak')
    return b.save((0,0,0),True)
def seats():
    b=Body('西北风味餐厅 · 双拼餐桌',NW)
    z=NW_F;a=N
    chairs=[];trays=[]
    rng=random.Random(238413)
    for j,y in enumerate([2.524,4.438,6.352,8.266]):
        for i,x in enumerate([-5.917,-3.369,-.821,1.727]):
            if i==2 and j==0:continue
            for k in(-1,1):
                xc=x+k*.397
                rect(b,a,xc,y,.789,.756,z+.734,.04,'nwcream')
                rect(b,a,xc,y,.768,.75,z+.691,.05,'nwoak')
                b.cyl(a(xc,y),.051,z+.028,.698,'nwblack',12)
                rect(b,a,xc,y,.447,.487,z,.037,'nwblack')
                for side in(-1,1):
                    pos=a(xc+rng.uniform(-.024,.024),y+side*rng.uniform(.516,.651),z)
                    rot=a.t+(.0 if side<0 else pi)+rng.uniform(-.114,.114)
                    chairs.append((pos,rot,(1.,1.,1.)))
                if rng.random()<.15:trays.append((a(xc,y-.137,z+.775),a.t+rng.uniform(-.122,.122),(1.,1.,1.)))
    b.props={'餐椅':len(chairs),'说明':'P2/49，家具数量与餐盘为氛围布置。'}
    b.save()
    cloud('西北风味餐厅 · 曲木椅',NW,chairs,bent_chair(),None,'用餐区')
    cloud('西北风味餐厅 · 备餐盘',NW,trays,meal(),None,'用餐区')
    if HI:
        from students import pop
        for x,y,t,i,s in [(-3.972,11.113,1.63,6,.948),(-2.316,10.978,1.454,1,1.036),(5.27,6.494,-.019,4,.992)]:
            pop.place(a(x,y,z),a.t+t,'stand',i,s,'风味餐厅')
        for j,idx in [(16,3),(37,5),(52,7)]:
            p,t,_=chairs[j]
            pop.place(p,t+pi/2,'desk',idx,.972,'风味餐厅')
def views(cam):
    from mathutils import Matrix
    for i,name,doc in [(336,'秋谷苑 · 修缮后',DOC),(337,'秋谷苑 · 原视角回望',SEC)]:
        ob=cam(f'{i} {name}',doc['eye'],A(11.,0.,6.9),0,doc['lens'])
        ob.rotation_euler=Matrix(doc['rotation']).to_euler();ob.data.shift_y=doc['shift']
        ob['参照']=doc['archive']
    cam('338 秋谷苑 · 新楼梯与拱廊',A(9.37,-11.59,2.244),A(23.74,-2.17,3.401),0,26.807)
    cam('339 秋谷苑 · 台阶上',A(11.75,-1.495,3.272),A(23.422,-.58,5.146),0,24.732)
    cam('340 秋谷苑 · 拱券下',A(31.84,-.983,1.782),A(21.214,-3.125,1.983),0,21.385)
    cam('341 满天星 · 新旧食堂',A(18.16,-56.742,52.734),A(-20.093,2.215,6.104),0,23.772)
    cam('342 春禾苑 · 南侧入口',SAX(64.911,-5.743,1.732),SAX(65.196,.55,3.184),0,15.451)
    cam('343 春禾苑 · 设备层',SAX(105.,86.,43.),SAX(51.2,29.32,9.41),0,31.2)
    cam('344 西北风味餐厅 · 门廊',N(-.09,-6.03,1.721),N(.13,-.06,3.493),0,15.766)
    cam('345 西北风味餐厅 · 窗口',N(-6.375,3.133,NW_F+1.606),N(2.834,9.429,NW_F+1.33),0,20.293)
    cam('346 西北风味餐厅 · 木格天花',N(.243,10.154,NW_F+1.572),N(3.913,4.382,NW_F+2.154),0,18.89)
    cam('347 西北风味餐厅 · 餐桌',N(3.221,2.695,NW_F+1.297),N(-.701,8.975,NW_F+1.157),0,32.831)
def change_era(view):
    if not bpy:return
    for group,on in ((QG,view!=38),(QOLD,view==38)):
        collection=bpy.data.collections.get(group.rsplit('/',1)[-1])
        if collection:
            collection.hide_render=not on
            collection.hide_viewport=not on
