"""Fourteen-level Jiading library study. Local X towards the entrance, local -Y towards the water.
Named spaces and program: L1–L9, G1/64, 67–70, S1. Partitions, furnishings, book counts and
spans are approximate. All works on display are schematic. Nothing copied into the materials.
"""
from atria import Room
from facade import *
from scatter import cloud,oval
from roofs import vent
ID=628240638
A=Axis(tuple(poly(ID).centroid.coords[0]),radians(-34.2))
GR=CENT+'/嘉定图书馆 · 地上空间'
PROTOS='图书馆设施'
Z0=1.096
H=4.534
def level(n):return Z0+H*(n-1)
names={1:'01–04 · 共享大厅',2:'01–04 · 共享大厅',3:'01–04 · 共享大厅',4:'01–04 · 共享大厅',
       5:'05–06 · 荣誉堂',6:'05–06 · 荣誉堂',7:'07–08 · 电子阅览',8:'07–08 · 电子阅览',
       9:'09–10 · 阅览与绿庭',10:'09–10 · 阅览与绿庭',11:'11–13 · 高区书库',
       12:'11–13 · 高区书库',13:'11–13 · 高区书库',14:'14 · 文榷堂'}
def layer(n):return GR+'/'+names[n]
palette("""
libfacadeglass=354650 libinnerglass=b1c4c5 libedge=495359 libreveal=596064 libcore=888786
libplate=898a88 libwhite=e5e5df libivory=efebe0 libchalk=d7d6d2 libcol=a09c94 libconcrete=b1aea6
libplank=ac8564 libgrain=c0956a libborder=ccad85 libherring=c0a07b libwhitewood=d3aa85
libsienna=96553b libveneer=90593c libdeepwood=76452f libseat=343738 libblack=2d3031 libmarble=a89889
libsteel=bac1c4 libbrass=c59a55 libboard=ede9e1 libstripe=7e796d libstone=aaa89d libgreytile=827e79
libparquet1=af7750 libparquet2=b57e58 libparquet3=a5714c libparquet4=b98762 libparquet5=b48563
libarchive=697177 libgallery=b4a391 libsign=764432 libcarpet=b54f34 libred=ad2f26 libsepia=aa7861
libshelf=dba767 libshelftop=e1b67b libbookedge=f6e8c8 libbooklabel=dcd9c6 libshade=677064
libstone1=998164 libstone2=584333 libstone3=b29575 libstone4=d0b699 libstone5=8c6646 libstone6=a2764e
libleaf=4f7929 libleaf2=5a8035 libleaf3=6f993c libearth=433725 libmetal=93908c libfoil=585d60
libtable=c98e52 libscreen=b9d2e3 libscreen2=7198ac libscreen3=c8dbe1 libpaper=e8e5da libshadeblue=69849a
libtabletop=e1b068 libdesk=cc955a libcloth=646768 libterrace=976545 libsienna2=8e4530 libfront=7294a0
libimage=9e8572 libgold=bc9457 libwarm=ffe6b9 libglow=fff7ef libcove=f3e7cb libmat=618282
libcopper=aaa084 libplaque=72432e libfloor=c4beba libfloor2=aeada6 libceiling=afa9a6
""")
for j,m in enumerate(['517378','638479','e8ded3','717b7a','af6a46','7f392d','345473','436366','95afad','afac7c','5a4a40','e2d7ae','406297','97593f','435363','d2d0be']):
    PALETTE[f'bookspine{j}']=m
def box(b,x,y,l,w,z,h,m,a=A):b.block(a(x,y),l,w,z,h,m,a.t)
def title(key,label,x,y,h,t,size,m,group,depth=.013):
    text3(key,label,A(x,y,h),A.t+t,size,m,group,depth)
def unit(name):
    return Body(name,PROTOS)
def case(index,high):
    b=unit(('双面书架 · '+str(index)) if high else '双面书架 · 示意')
    # 0.93 m per side and six shelves. Individual spines have independent thickness and height.
    b.block((0,0),1.016,.562,0,.087,'libarchive')
    b.block((0,0),.974,.508,.085,1.977,'libshade' if high else 'libcore')
    for x in [-.518,.518]:b.block((x,0),.053,.615,.018,2.228,'libshelf')
    b.block((0,0),1.071,.609,2.211,.045,'libshelftop')
    rng=random.Random(11354+index)
    if high:
        for h in range(6):
            bottom=.108+h*.354
            b.block((0,0),.992,.599,bottom,.022,'libwhite')
            for s in [-1,1]:
                x=-.484
                while x<.458:
                    w=rng.uniform(.022,.071)
                    if rng.random()<.09:x+=rng.uniform(.024,.166);continue
                    w=min(w,.484-x)
                    z=rng.uniform(.21,.314)
                    y=.278+rng.uniform(-.011,.014)
                    key='bookspine'+str(rng.randrange(16))
                    b.block((x+.5*w,(y-.119)*s),w-.002,.238,bottom+.024,z,key)
                    b.block((x+.5*w,(y+.001)*s),w-.003,.004,bottom+.059,.027,'libbooklabel')
                    if w>.032 and rng.random()>.57:
                        b.block((x+.5*w,(y+.001)*s),w*.62,.004,bottom+z-.05,.009,'libpaper')
                    x+=w
        for s in [-1,1]:
            b.block((.547*s,0),.011,.39,1.692,.144,'libarchive')
            for k in range(4):b.block((.555*s,-.137+.084*k),.012,.048,1.751,.032,'libchalk')
    return b.save((0,0,0),True)
def chair(high):
    b=unit('阅览椅 · '+('细节' if high else '预览'))
    b.block((0.,0),.431,.42,.394,.054,'libseat')
    b.block((0.,-.218),.427,.037,.536,.292,'libcloth')
    if high:
        oval(b,(0.,0,.446),(.233,.227,.039),'libcloth',12,6)
        for s in [-1,1]:
            b.rod((s*.196,-.17,.034),(s*.196,-.266,.814),.015,'libsteel',7)
            b.rod((s*.196,.179,.016),(s*.196,.147,.408),.016,'libsteel',7)
            b.rod((s*.196,.179,.027),(s*.196,-.174,.027),.015,'libsteel',6)
        b.rod((-.188,-.236,.799),(.188,-.236,.799),.023,'libblack')
    return b.save((0,0,0),True)
def computer(high):
    b=unit('阅览一体机 · '+('细节' if high else '预览'))
    b.block((0,0),.208,.168,0,.018,'libblack')
    b.block((0.,.046),.066,.037,.016,.254,'libfoil')
    b.block((0,0),.501,.054,.127,.323,'libblack')
    b.block((0,-.028),.473,.012,.158,.273,'libscreen')
    b.block((-.011,-.237),.351,.127,.001,.022,'libblack')
    if high:
        for i in range(3):
            b.block((-.033,-.037),.3,.006,.197+.041*i,.011,'libwhite')
            b.block((-.158+i*.043,-.037),.027,.007,.369,.031,'libscreen2')
        b.block((-.193,-.038),.072,.006,.289,.245,'libscreen2')
        for i in range(5):
            for j in range(15):
                b.block((-.153+.02*j,-.281+.021*i),.018,.017,.023,.006,'libfoil')
        oval(b,(.229,-.233,.017),(.033,.057,.018),'libseat',9,4)
        b.rod((.229,-.183,.004),(.107,-.008,.004),.0021,'libblack',5)
    return b.save((0,0,0),True)
def table(high):
    b=unit('双面书桌 · '+('细节' if high else '预览'))
    b.block((0,0),2.521,1.468,.704,.073,'libtabletop')
    for s in [-1,1]:
        b.block((s*1.196,0),.074,1.441,.041,.671,'libdesk')
        b.block((s*1.196,0),.092,1.418,.0,.07,'libfoil')
        b.block((s*1.18,0),.049,.083,.779,.572,'libsteel')
    b.block((0,0),2.342,.051,.774,.356,'libmat')
    b.block((0,0),2.509,.132,1.351,.116,'libsteel')
    if high:
        b.block((0,0),2.437,.116,1.339,.026,'libcove')
        for y in [-1,1]:
            b.block((0,.084*y),2.271,.044,.769,.129,'libwhite')
            for x in [-.641,.641]:
                b.block((x,.11*y),.122,.016,.798,.067,'libedge')
                b.block((x+.066,.079*y),.053,.018,1.383,.061,'libbrass')
    return b.save((0,0,0),True)
def furniture(points):
    makers={'席位':chair,'终端':computer,'长桌':table}
    for j in range(6):
        makers['书架'+str(j+1)]=lambda h,j=j:case(j,h)
    for key,f in makers.items():
        lo,hi=f(False),f(True)
        for label,types in points.items():
            if key not in types:continue
            cloud('嘉图 · '+label[:5]+' / '+key,GR+'/'+label,types[key],lo,hi,PROTOS)
def front(b):
    t=A.t;rng=random.Random(748)
    box(b,0,0,53.8,53.8,.081,Z0-.083,'plinth')
    for side in [0,1]:
        u=Axis(A.c,t+side*pi/2)
        schism=[0,10,18,34,52] if side==0 else [0,13,26,42,52]
        for j in range(14):
            low=level(j+1)
            for k in range(26):
                width=1.992
                x=(k-12.5)*width
                b.face([u(x-width/2,-26.227,low),u(x+width/2,-26.227,low),
                        u(x+width/2,-26.227,low+H),u(x-width/2,-26.227,low+H)],'libfacadeglass')
                if j<13:
                    thick=.17 if (j+1 in (1,2,3,5,7,9,11,12) and x>10.6 and side==0) else .69
                    b.block(u(x,-26.15),width-.064,.108,low+H-.45-thick,thick,'readingglass'+str(rng.choice([1,2,2,4])),u.t)
                    if rng.random()<.135 and 1<j<13:
                        b.block(u(x,-25.786),width-.078,.049,low+2.476,1.082,'libshade',u.t)
                if j<13:
                    b.block(u(x,-26.171),width-.064,.129,low,.221,'readingglass1',u.t)
            b.block(u(0,-26.235),51.92,.198,low+4.034,.493,'readingglass3',u.t)
            for h0 in (.214,3.39,4.027,4.48):b.block(u(0,-26.339),51.9,.075,low+h0,.062,'steelblue',u.t)
        for j in range(53):
            x=(j-26)*.996
            heavy=j in schism
            b.block(u(x,-26.51 if heavy else -26.4),.584 if heavy else .091,.903 if heavy else .273,.84,64.26,'mullion' if heavy else 'brisesoleil',u.t)
            if not j%2:b.block(u(x,-26.014),.103,.347,.91,64.128,'libedge',u.t)
        for j in schism:
            x=(j-26)*.996
            for s0 in (-1,1):b.block(u(x+s0*.276,-26.975),.08,.11,.9,64.1,'steelblue',u.t)
            for k in range(14):
                b.block(u(x,-26.983),.544,.049,level(k+1)+3.694,.292,'purlin',u.t)
        b.block(u(0,-26.25),52.3,.66,64.7,.4,'zinc',u.t)
        end=-1 if side==0 else 1
        b.block(u(end*25.89,-26.31),1.08,.96,.91,64.15,'limestone',u.t)
        for j in range(1,44):b.block(u(end*25.89,-26.795),1.08,.023,j*1.46,.027,'bank',u.t)
    # The opposite two sides have narrow vertical slit windows, not a solid core.
    for side in [2,3]:
        u=Axis(A.c,t+side*pi/2)
        slots=(-18.6,-6.7,6.7,18.6)
        start=-26.045
        for end in [x-1.035 for x in slots]+[26.045]:
            xc=(start+end)*.5
            b.block(u(xc,-25.92),end-start,.692,.91,64.19,'limestone',u.t)
            for j in range(1,44):b.block(u(xc,-26.269),end-start,.039,j*1.46,.037,'ash',u.t)
            start=end+2.07
        for x in slots:
            b.block(u(x,-25.91),2.07,.08,1.,64.,'libfacadeglass',u.t)
            for y in (x-1.,x+1.):b.block(u(y,-26.07),.118,.539,1.195,63.873,'zinc',u.t)
            for j in range(14):
                b.block(u(x,-26.039),2.109,.162,level(j+1),.289,'stone',u.t)
                b.block(u(x,-26.039),2.108,.142,level(j+1)+3.134,.091,'metal',u.t)

def make_roof(b):
    # S1 shows a shaded aperture offset to the northwest, the plant at three corners
    # and the unroofed four-part garden at the fourth corner.
    aperture=A.r(-2.243,4.303,23.963,24.297)
    garden=A.r(18.15,-17.932,15.821,16.437)
    roof=A.r(0,0,52.01,52.01)-(aperture|garden)
    b.solid(roof,64.16,.843,'libwhite','libconcrete')
    b.solid(roof.buffer(-.385,join_style=2),65.003,.063,'libwhite','libchalk')
    parapet(b,A.r(0,0,52.191,52.191),65.01,.173,.212,'libsteel')
    parapet(b,garden.buffer(.261,join_style=2),65.051,.24,.231,'libfoil')
    b.solid(aperture,64.511,.065,'atriumtopglass')
    # Thirteen light scoops and their braced end plates.
    for j in range(14):
        x=-14.173+j*1.844
        box(b,x,4.303,.114,24.241,64.081,1.251,'libsteel')
        box(b,x,4.303,.172,24.341,65.319,.071,'libwhite')
        if j<13:
            for y in [-7.78,16.38]:
                b.face([A(x,y,65.339),A(x+1.86,y,64.731),A(x,y,64.731)],'libwhite')
            b.face([A(x,-7.791,65.337),A(x+1.858,-7.791,64.752),A(x+1.858,16.396,64.752),A(x,16.396,65.337)],'libinnerglass')
    for j in range(12):
        y=-7.731+j*2.19
        box(b,-2.243,y,24.135,.086,64.41,.132,'libsteel')
        box(b,-2.243,y,24.135,.094,64.595,.121,'libsteel')
        if j%3==2:
            box(b,-2.243,y,24.237,.213,63.907,.498,'libwhite')
    for x,y,l,w in [(-20.87,-18.426,9.884,13.572),(-21.16,21.111,9.136,9.258),(20.919,17.683,9.577,15.713)]:
        box(b,x,y,l,w,65.047,.593,'limestone')
        box(b,x,y,l-.417,w-.423,65.641,.065,'libfoil')
        for z in [65.553,65.646]:parapet(b,A.r(x,y,l,w),z,.248,.085,'libwhite')
        for j in [-1,0,1]:
            b.cyl(A(x,y+j*w*.228),1.097,65.712,.556,'libreveal',16)
            b.cyl(A(x,y+j*w*.228),1.144,66.246,.141,'libsteel',16)
            b.cyl(A(x,y+j*w*.228),.856,66.387,.022,'libblack',16)
    for x,y,n,h in [(-11.55,20.41,7,pi/2),(-12.31,-13.0,6,0),(-11.62,-19.94,6,0),(13.79,-6.46,3,pi/2),(20.189,-6.496,3,pi/2)]:
        for j in range(n):
            q=A(x+j*2.647,y) if h==pi/2 and y>0 else A(x,y+j*4.467) if h==pi/2 else A(x+j*3.594,y)
            vent(b,q,A.t+h,65.08,3.418,1.637,.989,False)
    for x in [10.392,18.025,25.759]:
        box(b,x,-17.91,.22,16.435,64.785,.317,'libchalk')
    for y in [-25.717,-17.933,-9.719]:
        box(b,18.,y,15.814,.205,64.791,.325,'libchalk')
    for x in [-13.628,9.67]:
        box(b,x,4.372,.109,24.429,65.372,.085,'libmetal')
def galleryhole(n):
    if n in (2,3,4):return A.r(.214,0,20.47,20.34)
    if n in (6,10):return union([A.r(-1.467,-1.528,27.284,26.289),A.r(18.813,-18.557,14.336,14.784)])
    if n==8:return A.r(.00,.0,21.232,21.232)
    if n in (12,13):return A.r(-2.241,4.303,19.691,18.482)
    if n==14:return A.r(-2.241,4.303,21.721,21.354)
    return Polygon()
def unique_room(n,explain=''):
    group=layer(n)
    return Body('嘉图 · %02d 层'%n,group,{'依据':'L1–9、G1/67–70、S1','参考范围':explain or '以公开说明与可见局部推测。房间划分、陈设数量、摆位与通高均供展示。'})
class Study(Room):
    def __init__(self,n,points):
        self.a=A;self.w=25.8;self.l=25.8;self.n=n
        self.b=unique_room(n);self.group=layer(n);self.tag='嘉图 %02d'%n
        self.hole=galleryhole(n)
        self.points=points[names[n]]
        self.rng=random.Random(14392+n*58)
        self.z=level(n);self.bookmarks=[]
    def item(self,key,x,y,z=None,theta=0.,size=(1.,1.,1.)):
        self.points[key].append((A(x,y,self.z if z is None else z),A.t+theta,size))
    def base(self):
        b=self.b;z=self.z;n=self.n
        floor=A.r(.187,-.167,51.613,51.63)-self.hole
        if n==3:floor-=A.r(-10.044,-1.699,11.184,11.406)
        if n!=1:b.solid(floor,z-.424,.422,'libwhite','libfloor2' if n>10 else 'libfloor')
        else:b.solid(floor,z-.053,.052,'libfloor2','libfloor')
        # Distinguish the polished aggregate, parquet, stack grids and neutral stone.
        if n in [5,7,9]:
            inlay=A.r(0,0,38.3,38.3)
            b.plane(inlay,z+.001,'libplank')
            for j in range(-6,6):
                for k in range(-6,6):
                    x=(j+.5)*3.171;y=(k+.5)*3.171
                    for h in range(7):
                        self.block(x+(h-3)*.413,y,.411,2.916,z+.001,.002,'libparquet'+str(self.rng.randint(1,5)))
                for s in [0,1]:
                    t=(j+1)*3.171
                    self.block(t*s,t*(1-s),.181 if s else 38.,38. if s else .181,z+.001,.003,'libborder')
            for j in range(-6,7):
                for k in range(-6,7):self.block(j*3.171,k*3.171,.243,.243,z+.004,.003,'libgrain')
        for p,q in edges(self.hole,.6):
            t=angle(p,q)
            if n in (2,3,4):
                gaps=union([A.r(0.,10.045,20.689,1.068),A.r(10.442,7.386,1.071,5.971),A.r(-10.071,7.386,1.172,5.971)])
                if n in (2,3):gaps|=A.r(-10.041,-1.681,1.124,11.436)
                for ln in lines(LineString([p,q])-gaps):
                    u,v=ln.coords[0],ln.coords[-1]
                    b.band(u,v,.164,z-.556,1.237,'libwhite')
                    b.band(u,v,.038,z+.681,.438,'libinnerglass')
                    b.band(u,v,.093,z+1.101,.064,'libsteel')
                if abs(dist(p,q)-20.47)<.02 and dist(lerp(p,q,.5),A(.214,10.17))<.05:
                    self.rail(A(-5.475,10.203,z),A(6.655,10.203,z))
                continue
            if n in [6,10] and dist(lerp(p,q,.5),A(-1.467,11.62))<.54:
                for x,xx in [(-15.111,-9.219),(-6.037,12.21)]:
                    box(b,(x+xx)*.5,11.634,xx-x,.216,z-.662,1.793,'libveneer')
                    box(b,(x+xx)*.5,11.634,xx-x,.246,z+1.129,.047,'libbrass')
                continue
            if abs(dist(p,q)-14.784)<.08 and dist(lerp(p,q,.5),A(25.98,-18.557))<1:continue
            if dist(lerp(p,q,.5),A(18.813,-25.92))<1.6:continue
            if n in [6,10]:
                b.band(p,q,.197,z-.662,1.794,'libveneer',.03,.028)
                b.band(p,q,.226,z+1.129,.047,'libbrass',.039,.03)
                b.band(p,q,.227,z-.578,.059,'libmetal',.026,.033)
                for k in range(round(dist(p,q)/2.43)):
                    u=lerp(p,q,(k+.5)/round(dist(p,q)/2.43));v=shift(u,.12,t+pi/2)
                    b.rod((*u,z+.02),(*v,z+.02),.182,'libwhite',14)
                    b.rod((*u,z+.02),(*shift(u,.165,t+pi/2),z+.02),.127,'libedge',14)
            else:
                b.band(p,q,.164,z-.556,1.575 if n>=12 else 1.237,'libwhite',.061)
                if n<12:
                    b.band(p,q,.038,z+.681,.438,'libinnerglass',.036)
                    b.band(p,q,.093,z+1.103,.064,'libsteel',.035)
                    for j in range(round(dist(p,q)/2.235)):
                        u=lerp(p,q,j/round(dist(p,q)/2.235))
                        b.block(u,.041,.078,z+.683,.44,'libsteel',t)
                else:b.band(p,q,.196,z+1.016,.046,'libchalk')
        # A clear square bay in the centre. Four column pairs remain visible from the shared halls.
        for x in [-20.843,-10.465,10.465,20.843]:
            for y in [-20.789,-10.453,10.453,20.789]:
                if n==14 and x>0 and y<0:continue
                b.cyl(A(x,y),.429,z,H-.09,'libcol' if n<11 else 'libivory',28)
                b.cyl(A(x,y),.445,z,.16,'libsteel',24)
        for x,y,l,w in [(-21.544,20.191,7.932,10.671),(-22.239,-19.98,6.323,10.717),(21.631,21.726,8.862,7.821)]:
            box(b,x,y,l,w,z,H-.396,'libwhite' if n>10 else 'libconcrete')
            for s in [-1,1]:
                box(b,x+1.713*s,y-w*.51,2.347,.32,z,2.779,'libreveal')
                box(b,x+1.713*s,y-w*.51-.171,2.113,.061,z+.07,2.614,'libsteel')
                box(b,x+1.713*s,y-w*.51-.208,.039,.044,z+.071,2.622,'libarchive')
    def rack(self,x,y,count=5,t=0):
        for j in range(count):
            off=(j-(count-1)/2)*1.082
            xx=x+off*cos(t);yy=y+off*sin(t)
            bbox=A.r(xx,yy,.627 if t else 1.072,1.072 if t else .627)
            if self.n in [2,3] and bbox.intersects(A.r(-10.044,-1.699,11.594,11.911)):continue
            if not self.hole.is_empty and self.hole.intersects(bbox):continue
            if any(abs(xx-dx)<.946 and abs(yy-dy)<.927 for dx in [-20.842,-10.465,10.465,20.843] for dy in [-20.789,-10.453,10.453,20.789]):continue
            if (xx<-18.37 and yy<-14.36 or xx<-17.24 and yy>14.56 or xx>16.93 and yy>17.468):continue
            if abs(xx)>24.837 or abs(yy)>24.836:continue
            self.item('书架'+str(self.rng.randrange(1,7)),xx,yy,theta=t)
    def stacks(self):
        n=self.n
        if n>=11:
            for x in np.arange(-16.574,15.941,1.627):
                self.rack(x,18.986,7,pi/2)
                self.rack(x,-11.986,9,pi/2)
                self.rack(x,-21.574,5,pi/2)
            for y in np.arange(-5.31,13.48,1.426):
                self.rack(-18.477,y,8)
                self.rack(17.54,y,11)
            return
        for x in np.arange(-15.922,15.247,2.166):self.rack(x,19.678,7,pi/2)
        for y in np.arange(-13.68,14.74,2.221):self.rack(-19.864,y,7)
        if n in (3,4,7,8):
            for y in np.arange(-9.,10.,1.811):self.rack(-13.244,y,3)
    def desk(self,x,y,t=0,pc=False):
        self.item('长桌',x,y,theta=t)
        a=Axis((x,y),t);rng=self.rng;b=self.b;z=self.z
        for f in [-1,1]:
            for s in [-1,1]:
                x0,y0=a(.607*s,f*rng.uniform(.967,1.176))
                self.item('席位',x0,y0,theta=t+(pi if f>0 else 0)+rng.uniform(-.151,.151))
                if pc:self.item('终端',*a(.589*s,f*.341),z+.782,t+(pi if f>0 else 0))
                elif rng.random()<.477:
                    pt=a(.597*s,f*.46)
                    p=Axis(A(*pt),A.t+t+rng.uniform(-.184,.184))
                    b.block(p.c,.239,.164,z+.777,.034,'libpaper',p.t)
                    b.block(p.c,.247,.173,z+.811,.004,'bookspine'+str(rng.randint(0,15)),p.t)
    def perimeter(self):
        garden=self.n in (5,6,9,10)
        for y in [-23.194,-18.313]:
            for x in [-13.991,-6.521,-3.91,-1.287,1.367,3.978,6.592,13.772,16.393,22.964]:
                if garden and x>8.:continue
                self.desk(x,y)
        for x in [18.314,23.452]:
            for y in [-12.915,-7.136,-4.506,-1.857,.767,3.397,6.055,13.497]:
                if garden and y<-10:continue
                self.desk(x,y,pi/2)

    def lights(self):
        z=self.z;n=self.n;b=self.b
        ceiling=level(n+1)-.454 if n<14 else 64.145
        above=galleryhole(n+1).buffer(.14,quad_segs=1) if n<14 else A.r(-2,4,24.57,25.2)|A.r(18.,-17.94,16.362,16.611)
        major=n in (4,6,8,10,13)
        # Recessed linear strips between bays. No luminous rectangles in the atrium openings.
        for x in [-17.424,-8.147,0.,8.147,17.424]:
            for y in np.arange(-23.44,23.67,3.253):
                if n in (6,10) and abs(x)<11 and abs(y)<14:continue
                if n==2 and A.r(-10.044,-1.699,11.863,11.698).intersects(A.r(x,y,6.18,.16)):continue
                if above.intersects(A.r(x,y,6.18,.16)):continue
                self.block(x,y,6.125,.33,ceiling-.166,.173,'libedge')
                self.block(x,y,6.004,.217,ceiling-.171,.011,'libglow')
        if n in (6,10):
            for x in [-9.42,-.51,8.428]:
                for y in [-9.44,-.91,7.812]:
                    self.block(x,y,8.837,8.526,ceiling-.217,.311,'libfoil')
                    for k in [-1,1]:
                        self.block(x+4.172*k,y,.217,8.494,ceiling-.281,.078,'libglow')
                        self.block(x,y+4.136*k,8.367,.213,ceiling-.283,.079,'libglow')
                        self.block(x+1.428*k,y,.184,2.944,ceiling-.282,.091,'libcove')
                        self.block(x,y+1.411*k,2.773,.191,ceiling-.284,.09,'libcove')
            self.lamp(.32,-.81,ceiling-.466,20.37,22.87,3614,(1.,.894,.712))
        elif major:
            self.lamp(-.75,-.519,ceiling-.351,15.268,16.105,2102 if n!=4 else 3184)
            if n in (4,8):
                for k in range(-5,6):
                    self.block(0.,k*2.109,21.069,.172,ceiling-.317,.302,'libwhite')
                    self.block(k*2.109,0.,.172,21.069,ceiling-.317,.302,'libwhite')
        if n in [1,2,5,7,9,11,13,14]:
            self.lamp(-15.531,10.681,ceiling-.301,6.433,8.29,374,(.928,.968,1.))
            self.lamp(-3.171,-17.761,ceiling-.322,15.674,4.242,469,(1.,.894,.721))
    def foster(self,x,y,h):
        # Reuse the lobed-leaf plant in the winter gardens and by the glazing.
        self.grow(x,y,self.z+.106,h,int(abs(x*47.16+y*7.15)),False)
    def green(self):
        z=self.z;b=self.b
        box(b,18.678,-18.648,13.328,13.671,z,.014,'libterrace')
        for k in range(66):box(b,12.198+k*.199,-18.65,.014,13.462,z+.014,.003,'libdeepwood')
        for s in [0,1]:
            x,y=(15.033,-20.591) if s else (21.407,-15.582)
            box(b,x,y,3.013,4.918,z+.014,.317,'libwhite')
            box(b,x,y,2.767,4.68,z+.331,.031,'libearth')
            for k in range(9):
                self.foster(x+self.rng.uniform(-.873,.849),y+self.rng.uniform(-2.,2.),(3.65 if not k else self.rng.uniform(1.157,2.148)))
        for x,y,t in [(14.51,-13.311,0.),(18.073,-21.018,pi/2),(21.88,-23.192,0.)]:
            self.block(x,y,.08,.07,z,.72,'libsteel')
            b.cyl(A(x,y),.461,z+.719,.04,'libwhitewood',20)
            for k in [-1,1]:
                self.item('席位',x+cos(t)*k*.854,y+sin(t)*k*.854,z+.017,t+pi/2*k)
        for j in range(10):
            box(b,11.693,-24.97+j*1.361,.087,.064,z+.021,8.36,'libgrain')
        self.lamp(18.031,-17.718,z+7.386,8.414,8.342,329,(.869,.935,1.))
    def lobby(self):
        z=self.z;b=self.b
        # Main entry on +X, crossing stone and an interpretation of the circular inlay in G1/70.
        for j in range(-11,12):
            box(b,0.,j*2.192,51.6,.039,z,.003,'libgreytile')
            box(b,j*2.192,0.,.039,51.6,z,.003,'libgreytile')
        for v in [0,1]:
            box(b,.683,0,3.549 if v else 49.187,49.187 if v else 3.549,z+.003,.003,'libgreytile')
        c=A(.683,0);b.cyl(c,1.752,z+.008,.014,'libmetal',108)
        b.cyl(c,1.694,z+.022,.009,'libstone2',108)
        rng=self.rng
        for j in range(16):
            t=j*2.399;r=.316*sqrt(j)
            center=shift(c,r,t)
            rr=rng.uniform(.293,.437)
            for k in range(9):
                ringp=[]
                for u in np.linspace(0,2*pi,32,endpoint=False):
                    h=(9-k)*rr/9.+.027
                    ringp.append(shift(center,h*(1+.103*sin(3*u+j)+.049*cos(7*u-j)),u))
                b.plane(Polygon(ringp),z+.031+.00031*k,'libstone'+str(1+(k+2*j)%6))
        # Western service desk.
        box(b,-10.593,0,1.754,11.845,z,.923,'libveneer')
        box(b,-10.404,0,2.19,11.924,z+.923,.083,'libwhite')
        for j in range(66):box(b,-9.676,-5.873+j*.181,.117,.029,z+.096,.742,'libgrain')
        box(b,-14.703,0.,.518,14.226,z,4.101,'libdeepwood')
        for j in range(52):box(b,-14.397,-7.024+j*.277,.185,.209,z+.142,3.93,'libveneer')
        title('总服务台 · 馆名','同 济 大 学 图 书 馆',-14.261,0,z+2.67,pi/2,.684,'libbrass',self.group)
        title('总服务台 · 英文','T O N G J I    U N I V E R S I T Y    L I B R A R Y',-14.261,0,z+1.954,pi/2,.248,'libboard',self.group)
        for y in [-4.27,-1.43,1.43,4.27]:
            self.item('终端',-10.876,y,z+1.006,pi/2);self.item('席位',-12.102,y,theta=-pi/2)
        for x in [-16.863,7.172,15.881]:self.grow(x,-6.953,z,2.707,14+int(x*2))
        for j in range(7):
            # A shallow display stand with books facing the daylit windows.
            x=-9.+j*3.699;y=-16.71
            for k in range(3):
                box(b,x,y+k*.265,2.335,.278,z,.69+.217*k,'libplank')
                for h in range(7):
                    xx=x-1.009+.321*h
                    box(b,xx,y+k*.265,.203,.058,z+.69+.217*k,.279,'bookspine'+str((9*j+k*3+h)%16))
                    box(b,xx,y+k*.265-.034,.163,.01,z+.891+.217*k,.032,'libwhite')
        # Entry vestibule, warm pendant strip and straight steel flights on the northern side.
        for y in [-6.,6.]:
            box(b,21.768,y,8.41,.07,z,3.956,'libinnerglass')
            for x in [17.611,19.716,21.821,23.926]:box(b,x,y,.092,.123,z,4.059,'libsteel')
            for i in range(3):box(b,21.871,y,8.546,.113,z+1.817*i,.091,'libsteel')
        self.lamp(0.,.286,12.661,16.844,8.538,1102)
        self.lamp(-11.925,-.49,z+3.83,2.174,11.432,252)
        for j in range(3):
            zz=z+j*H
            x0=6.814 if j%2==0 else -5.591
            x1=-5.591 if j%2==0 else 6.814
            cy=6.146 if j%2==0 else 8.578
            self.flight(x0,cy,x1,H,2.11,zz,32,False,'libgreytile')
            x=-7.855 if j%2==0 else 8.421
            box(b,x,7.623,4.542 if x<0 else 3.325,5.447,zz+H-.261,.261,'libsteel')
            self.rail(A(x-1.914 if x<0 else x-1.483,4.989,zz+H),A(x+2.167 if x<0 else x+1.635,4.989,zz+H))
        # 2–3 floor reading room projection. Timber seams, sloping glazing on the underside.
        for j in range(70):
            f=j/70
            x=-7.226+.676*cos(f*pi);y=-7.273+11.129*f
            box(b,-4.622+.154*cos(f*pi),y,.309,.172,z+H,6.847,'libdeepwood' if j%4 else 'libveneer')
            box(b,-4.455+.154*cos(f*pi),y,.03,.133,z+H+.126,6.239,'libsienna')
        # Suspended auditorium crossing levels two and three. The seat count is from L2.
        # Its interior finish and orientation are schematic.
        zz=z+H
        box(b,-10.088,-1.699,11.269,11.478,zz-.423,.423,'libwhite')
        box(b,-10.088,-1.699,11.243,11.464,zz+6.802,.179,'libdeepwood')
        for y in [-7.328,3.923]:
            box(b,-10.09,y,11.19,.206,zz,6.81,'libveneer')
            box(b,-10.09,y,.96,.221,zz,6.812,'libdeepwood')
        box(b,-15.566,-1.686,.244,11.31,zz,6.821,'libdeepwood')
        box(b,-4.934,-1.694,.598,11.021,zz,6.837,'libdeepwood')
        box(b,-4.937,-1.694,.719,10.904,zz,.3,'libdeepwood')
        box(b,-4.676,-1.694,.65,10.996,zz+6.727,.186,'libveneer')
        for k in [0,1]:
            y=-7.222+k*10.93
            box(b,-4.674,y,.723,.198,zz,6.862,'libveneer')
        box(b,-5.28,-1.71,.113,6.644,zz+1.234,3.734,'libwhite')
        box(b,-6.209,-1.667,1.878,10.562,zz,.339,'libplank')
        for j in range(8):
            xx=-7.99-.949*j;h=j*.177
            box(b,xx,-1.683,.95,10.692,zz,.035+h,'libcore')
            for s in [-1,1]:
                for row in range(7):
                    self.item('席位',xx,-1.693+s*(.846+row*.609),zz+.035+h,-pi/2)
        for x in [-14.441,-11.551,-8.623,-6.173]:
            for y in [-5.913,-3.062,-.353,2.326]:b.cyl(A(x,y),.116,zz+6.748,.058,'libwarm',14)
        self.lamp(-10.411,-1.72,zz+6.682,7.628,8.323,332)
        self.lamp(-6.327,-1.712,zz+5.76,1.135,5.543,97)
    def reading_corner(self):
        # L5: 2024 reading corner. Paired walnut display plinths, glass cases, rugs and small seats.
        b=self.b;z=self.z
        box(b,-.68,-17.218,22.833,10.792,z,.011,'libivory')
        for j in range(65):box(b,-.68,-22.093+.158*j,22.219,.073,z+3.824,.171,'libdeepwood')
        for k in range(5):
            x=-8.731+k*4.115;y=-17.52+1.392*(-1)**k
            box(b,x,y,.969,2.256,z+.011,.569,'libplank')
            box(b,x,y,1.024,2.272,z+.578,.043,'libgrain')
            for j in range(6):
                box(b,x,y-.867+j*.341,.193,.245,z+.616,.34,'bookspine'+str((j+3*k)%16))
                box(b,x+.104,y-.857+j*.341,.011,.143,z+.817,.035,'libpaper')
            self.item('席位',x+.886,y+.734,z+.011,pi*.552)
            self.item('席位',x-.916,y-.641,z+.011,-pi*.438)
            if k%2==1:
                b.cyl(A(x,y+2.74),1.235,z+.012,.008,'libcarpet',48)
                for j in range(3):b.cyl(A(x-.813+j*.81,y+2.571),.309,z+.021,.211,'libmat' if j==2 else 'libgrain',18)
        box(b,9.181,-16.128,.226,4.572,z+2.531,.944,'libwhite')
        title('二层 · 阅读专区','弘文之星阅读专区',9.303,-16.128,z+3.016,pi/2,.435,'libblack',self.group)
        for xx in [3.883,7.246,10.771]:
            yy=-14.314
            b.cyl(A(xx,yy),1.365,z+.012,.021,'libcarpet',40)
            for j in range(3):
                x=xx+.504*(j-1);y=yy+.324*((j%2)*2-1)
                b.cyl(A(x,y),.265,z+.037,.14,'libveneer' if j!=1 else 'libmat',18)
                oval(b,A(x,y,z+.175),(.263,.263,.057),'libgrain' if j%2 else 'libconcrete',12,6)
        self.grow(9.752,-21.229,z+.019,2.262,12)
        self.grow(3.17,-19.013,z+.019,1.614,11)
        self.lamp(2.912,-17.867,z+3.799,12.879,7.614,503)

    def flank(self):
        b=self.b;z=self.z
        # Wrapped wood on the stair between the double-height spaces and overlooking galleries.
        for k in range(28):
            t0=-.72*pi+k*.057*pi;t1=t0+.057*pi
            zz=z+H*(k+1)/28
            def p(t,r,h):return A(-5.59+cos(t)*r,9.845+sin(t)*r,h)
            q=Polygon([p(t,r,0)[:2] for r,t in [(1.151,t0),(3.267,t0),(3.267,t1),(1.151,t1)]])
            b.solid(q,zz-.124,.124,'libdeepwood','libparquet3')
            for r in [1.147,3.276]:
                for s in range(2):
                    low=zz-H/24-.178
                    u=t0+(t1-t0)*s/2;v=u+.5*(t1-t0)
                    b.face([p(u,r,low),p(v,r,low+.082),p(v,r,low+1.414),p(u,r,low+1.332)],'libveneer',True)
                b.rod(p(t0,r,zz+.985),p(t1,r,zz+1.147),.041,'libdeepwood',8)
        box(b,-7.534,12.355,3.518,2.617,z+H-.186,.186,'libgrain')
    def honor(self):
        z=self.z;b=self.b
        self.flank()
        for x in [-11.971,-9.353,-6.738,-3.376,-.762,1.851,5.318,7.93,10.548]:
            for y in [-12.064,-8.148,-4.281,-.442,3.512]:
                if abs(x)>8.52 and abs(y+10.45)<2.62:continue
                self.desk(x,y)
        for x in [-11.999,-9.368,-.419,2.199,5.691,8.31,10.926]:
            for y in [7.446,11.31]:
                if abs(x)>9.08 and y>9:continue
                self.desk(x,y)
        # Frames, name strips and abstract silhouettes stand in for the original oil paintings.
        for wall in range(4):
            w=Axis(A(-1.467,-1.528),A.t+wall*pi/2)
            d=13.143 if wall%2==0 else 13.642
            for j in range(-4,5):
                x=j*2.675
                if (wall==2 and 1<=j<=3) or (abs(x)>8.8 and wall==3):continue
                def wm(u,v,w1,d1,y,h,m):b.block(w(x+u,d+v),w1,d1,z+H+y,h,m,w.t)
                wm(0,-.195,1.327,.099,.151,1.581,'libgold')
                wm(0,-.259,1.24,.072,.211,1.466,'libwhite')
                wm(0,-.302,1.073,.022,.271,1.349,'libimage')
                c='libdeepwood' if (j+wall)%3 else 'libcore'
                oval(b,w(x,d-.328,z+H+1.161),(.214,.026,.279),c,12,6,w.t)
                oval(b,w(x,d-.325,z+H+.641),(.473,.032,.291),c,14,7,w.t)
                wm(0,-.337,.565,.034,.081,.122,'libbrass')
        self.green()
    def digital(self):
        z=self.z;b=self.b
        # Three circular rows with four clear radial aisles. Sixty visible workstations.
        for radius,count in [(3.498,3),(6.116,5),(8.794,7)]:
            for block0 in range(4):
                u=pi*.5*block0
                delta=1.054/radius
                start=u+delta*.5;end=u+pi/2-delta*.5
                disk=Polygon([A(r*cos(t),r*sin(t)) for r,ts in [(radius,np.linspace(start,end,34)),(radius-.816,np.linspace(end,start,34))] for t in ts])
                b.solid(disk,z+.677,.064,'libveneer','libtabletop')
                wall=Polygon([A(r*cos(t),r*sin(t)) for r,ts in [(radius,np.linspace(start,end,34)),(radius-.101,np.linspace(end,start,34))] for t in ts])
                b.solid(wall,z+.009,1.351,'libsienna','libplank')
                for j in range(count):
                    t=start+(end-start)*(j+.5)/count
                    x,y=cos(t),sin(t)
                    self.item('终端',(radius-.352)*x,(radius-.352)*y,z+.742,t-pi/2)
                    self.item('席位',(radius-1.117)*x,(radius-1.117)*y,z+.006,t-pi/2)
                    b.block(A(x*(radius-.424),y*(radius-.424)),.632,.054,z+.081,.636,'libveneer',A.t+t-.098)
    def archives(self):
        z=self.z;b=self.b
        # Study of the long hanging scroll on the stepped perimeter of G1/67.
        for s in [-1,1]:
            for x in [-9.199,7.961]:
                x1=x+1.46*s
                box(b,x1,-14.272,.41,5.338,z,3.27,'libsteel')
        path=[(-.317,12.705,level(14)+1.111),(-.317,12.684,level(13)+1.465),(-.317,11.244,level(12)+3.344),
              (-.317,11.235,level(12)+1.326),(-.317,10.273,level(11)+3.625),(-.317,10.271,z+.619)]
        for j,(p,q) in enumerate(zip(path,path[1:])):
            x,y,h=p;v,d,f=q
            b.face([A(x-1.174,y,h),A(v-1.174,d,f),A(v+1.174,d,f),A(x+1.174,y,h)],'libsepia')
            for rr in [-1.,1.]:
                b.rod(A(x+rr*1.172,y,h),A(v+rr*1.172,d,f),.025,'libbrass',7)
            b.rod(A(v-1.237,d,f),A(v+1.237,d,f),.023,'libdeepwood',7)
        for j,t in enumerate('同济大学图书馆'):
            title('嘉图 · 书卷'+str(j),t,.241,12.649,level(14)+.449-.523*j,0,.392,'libboard',self.group)
        for x in [-7.536,-3.568,4.114]:
            self.lamp(x,3.47,z+10.381,3.633,8.883,178)
    def exhibit(self):
        z=self.z;b=self.b
        # Sky garden in the southeast corner. Three glazed walls and the opening to the sky.
        box(b,18.041,-17.931,15.282,16.17,z,.073,'libterrace')
        for j in range(63):box(b,10.611+j*.239,-17.815,.017,16.092,z+.073,.003,'libdeepwood')
        for x,y,u,v in [(10.408,-25.674,10.408,-9.95),(10.408,-9.95,25.79,-9.95)]:
            self.clerestory(A(x,y),A(u,v),z,4.089,9,2,True)
        for j,(x,y,w,d) in enumerate([(14.116,-20.536,3.486,4.614),(22.661,-14.216,2.671,3.982),(22.237,-22.647,3.052,3.846)]):
            box(b,x,y,w+.36,d+.36,z+.074,.423,'libwhite')
            box(b,x,y,w,d,z+.491,.026,'libearth')
            for k in range(8):
                self.grow(x+self.rng.uniform(-1.,1.),y+self.rng.uniform(-1.323,1.323),z+.466,3.049 if k==1 else self.rng.uniform(.629,1.944),23+j*10+k,False)
            for k in range(6):box(b,x-1.67+k*.063,y,.051,d+.338,z+.496,.061,'libgrain')
        for x in [12.939,17.914,22.329]:
            self.item('席位',x,-11.527,z+.083,pi)
        # Top-floor gallery: veneer fins, two halls, lit glass cases and axial lanterns (L7).
        for x in [-17.881,12.216]:
            box(b,x,4.951,.243,25.183,z,4.072,'libivory')
            for t in np.arange(-7.341,17.01,.139):
                box(b,x-.124,t,.074,.118,z,3.819,'libplank')
        box(b,-4.319,-9.275,28.81,.395,z,4.145,'libplank')
        for j in range(192):
            box(b,-18.608+.146*j,-9.516,.112,.13,z,4.143,'libgrain')
        box(b,-4.393,-16.733,28.763,.142,z,4.165,'libivory')
        box(b,-4.343,-13.025,28.737,7.472,z,.018,'libmarble')
        for x in np.arange(-18.23,9.98,1.07):
            for j in [-16.107,-12.881,-10.12]:
                box(b,x,j,1.061,1.191,z+.019,.005,'libfloor2')
        for j in range(9):
            x=-15.93+j*2.578;y=-16.033
            box(b,x,y,2.263,.975,z,.714,'libveneer')
            for k in range(23):box(b,x-1.086+k*.097,y+.49,.037,.042,z+.115,.592,'libgrain')
            box(b,x,y,2.33,1.074,z+.714,.119,'libplank')
            box(b,x,y,2.276,.982,z+.831,.42,'libinnerglass')
            box(b,x,y,2.309,1.052,z+1.254,.067,'libgrain')
            box(b,x,y,2.129,.934,z+1.247,.017,'libwarm')
            for s in [-1,1]:
                box(b,x+s*1.1,y+.478,.041,.047,z+.824,.426,'libbrass')
                box(b,x+.496*s,y,.428,.584,z+.834,.051,'bookspine'+str((j*7+s)%16))
                box(b,x+.496*s,y,.332,.456,z+.888,.012,'libpaper')
                box(b,x+.546*s,y-.623,.898,.053,z+1.821,.975,'libbrass')
                box(b,x+.546*s,y-.571,.842,.058,z+1.875,.871,'libpaper')
                oval(b,A(x+.568*s,y-.527,z+2.287),(.257,.016,.266),'libmat',12,8,A.t)
        for k in range(5):
            x=-13.37+4.713*k;y=-12.476
            b.cyl(A(x,y),.014,z+3.037,1.014,'libdeepwood',8)
            oval(b,A(x,y,z+2.976),(.24,.24,.342),'libwarm',20,9)
            b.cyl(A(x,y),.084,z+2.592,.071,'libred')
            for h in [2.716,3.239]:b.cyl(A(x,y),.149,z+h,.023,'libbrass',18)
            self.lamp(x,y,z+3.689,2.743,2.114,95,(1.,.83,.62))
        box(b,-4.404,-12.474,28.085,.583,z+3.651,.461,'libblack')
        for k in range(178):box(b,-18.232+k*.157,-12.477,.046,.629,z+3.624,.086,'libmetal')
        for x in [-15.266,-.12,5.713]:
            box(b,x,-9.679,1.212,.17,z+.84,2.64,'libplaque')
            for j,v in enumerate('文榷堂'):
                title('展厅 · '+str(j),v,x,-9.786,z+2.994-.717*j,0,.512,'libbrass',self.group)
        for y in [-9.976,-16.035]:
            self.grow(8.925,y,z+.026,1.911,37)
        for k in range(6):
            for j in [-1,1]:
                self.item('长桌',16.594+j*2.192,1.299+2.649*k,z+.012,pi/2)
                self.item('席位',16.607+j*3.21,1.299+2.649*k,z+.013,pi/2*j)
        self.lamp(16.916,6.958,z+3.641,7.976,11.143,404)
    def build(self):
        n=self.n;self.base()
        if n==1:self.lobby()
        if n==2:self.reading_corner()
        if n==7:self.digital()
        if n==11:self.archives()
        if n==14:self.exhibit()
        if n in (5,9):self.honor()
        if 2<=n<=13:self.stacks()
        if 3<=n<=10:self.perimeter()
        self.lights()
        self.b.save()
def inside():
    points=collections.defaultdict(lambda:collections.defaultdict(list))
    for n in range(1,15):Study(n,points).build()
    furniture(points)
    if HI:
        from students import pop
        pop.readers(points)
    counts=collections.Counter()
    for label,types in points.items():
        for key,v in types.items():counts[key]+=len(v)
    print('[Reading room]',dict(counts),flush=True)
def cameras(cam):
    plan=[
    ('137 嘉图 · 东入口',(53.9,-9.996,3.136),(24.42,.271,6.873),25.97,0),
    ('138 嘉图 · 共享大厅',(8.255,-2.391,1.754),(-8.214,2.547,5.285),17.745,1),
    ('139 嘉图 · 中庭上空',(11.889,-7.344,2.246),(-3.1,3.12,-.019),18.339,3),
    ('140 嘉图 · 地质嵌饰',(2.983,-3.592,3.795),(.678,.283,0),36.36,1),
    ('141 嘉图 · 弘文之星',(14.651,-15.563,1.698),(1.298,-17.003,1.512),23.231,2),
    ('142 嘉图 · 荣誉堂',(7.604,-10.214,1.699),(-2.921,2.331,3.381),18.929,5),
    ('143 嘉图 · 林荫阅览区',(12.496,6.714,2.644),(-3.273,-2.461,-1.943),24.41,6),
    ('144 嘉图 · 电子阅览',(1.181,11.331,2.383),(-.671,-.484,-1.434),23.184,8),
    ('145 嘉图 · 环形书桌',(1.461,2.438,1.545),(-3.123,-3.84,1.416),24.97,7),
    ('146 嘉图 · 窗边书桌',(18.645,-.393,1.597),(24.363,-9.024,.942),28.47,9),
    ('147 嘉图 · 跃层绿庭',(13.288,-12.717,1.634),(22.558,-22.774,1.704),22.121,9),
    ('148 嘉图 · 书库天井',(6.336,-6.73,1.941),(-2.767,10.161,-4.05),22.241,14),
    ('149 嘉图 · 文榷堂',(9.382,-13.366,1.655),(-6.773,-12.661,1.801),23.614,14),
    ('150 嘉图 · 空中花园',(11.607,-12.233,1.741),(21.334,-23.393,1.696),24.269,14),
    ('151 嘉图 · 天际线',(8.16,-27.249,1.93),(15.069,-67.613,-11.784),25.766,14),
    ('153 嘉图 · 报告厅',(-14.835,2.968,2.911),(-6.811,-2.226,1.775),19.97,2),
    ('152 嘉图 · 屋面',(76.187,-40.173,131.241),(-1.331,1.965,59.317),36.277,0)]
    for name,p,q,f,n in plan:
        def pos(v):return A(v[0],v[1],v[2]+(level(n) if n else 0.))
        ob=cam(name,pos(p),pos(q),0,f)
        ob.data.clip_start=.061
        if n:ob['依据']='L1–9、G1、S1 · 可见空间意向，内部尺寸与陈设为推测。'
