"""Jiashi's S111 frontage, from G1/40–43 (guide) and JS3 (May 2024).

The OSM POI JS4 is in the south building. JS5–6 list the same street
address and may share a single source. Neither proves a surveyed shop
boundary. The opening height is an assumption, and the interior, west
return and neighbouring stalls are photo-based interpretations.
"""
from catalog import *
from facade import shell, text3
from arbor import leaf

SOUTH=266233212
# Western half of the projecting 14 m section of the street-facing edge.
# Positive local X points west along the counter; Y into the southern row.
A=Axis((286.192815525,287.558256012),-3.04164074535)
C=Axis(A(-1.462,4.512),A.t+pi/2)
FLOOR=.137
GLASS=-.405
HEAD=FLOOR+2.987
RAIL=FLOOR+2.09
JAMB=.59
APERTURE=1.48
PLANTERS=(-2.14,1.138)
DECK=-2.758
VIEWS={
    # eye, yaw from inward normal, pitch, focal length in mm, vertical shift.
    39:((-.73368,-7.79085,1.81131),.02377,.04149,27.32996,.01468),
    554:((1.81883,-4.81542,1.08085),-.48944,.02836,22.24703,.04234),
}
palette("""
jhpbeacon=3ef8ab jhpbrick1=686363 jhpbrick2=756d68 jhpbrick3=595451 jhpbrick4=848078 jhpbrick5=807672
jhpbrass=ebda83 leaf_jhpfern=809f4e leaf_jhpfrond=678f38 leaf_jhptip=90ae57 leaf_jhpshade=47715c leaf_jhpsoft=6a9151
jhpjoint=bab6a9 jhpplinth=69625b jhppier=686262 jhpbeam=c5bba7 jhpsill=998d7e
jhppostal=075947 jhpframe=0b493e jhpbox=05735a jhplime=b4d842 jhpgold=e4ca76
jhpiron=171e1c jhpsage=778866 jhppad=375943 jhpcable=282827 jhpleather=332a25
jhpplank1=815847 jhpplank2=835f4e jhpplank3=785046
jhpmortar=cac7bf jhpbench=6d9b60 jhpstone=aaa69b jhpgranite=8f8b80
jhpwood=c49872 jhpoak=976442 jhplatte=cfb484 jhpcream=f2d9b0 jhpmint=75ae85
jhplemon=d4cb60 jhpberry=9b443d jhpblue=4d7586 jhpcard=f1e5ce jhpink=344948
""")

def box3(b,a,x,y,z,w,d,h,m):
    b.block(a(x,y),w,d,z,h,m,a.t)

def lettering(tag,msg,a,x,y,z,size,mat='litname',depth=.006):
    return text3('嘉实街 · '+tag,msg,a(x,y,z),a.t,size,mat,LIFE+'/公共标识',depth)

def loop3(b,a,x,y,z,r,tube,mat,n=24,start=0.,end=2*pi):
    q=a(x+r*cos(start),y,z+r*sin(start))
    for j in range(n):
        t=start+(end-start)*(j+1)/n
        p=a(x+r*cos(t),y,z+r*sin(t))
        b.rod(q,p,tube,mat,6)
        q=p

def postal_bay(p):
    x,y=p[0]-A.c[0],p[1]-A.c[1]
    return -10.49<x*A.u+y*A.v<9.83 and -.15<y*A.u-x*A.v<1.86

def wall_tiles(b,a,x0,x1,y,z0,z1,pitch=.211,height=.0825,gap=.008):
    """A masonry skin over a structural backing, with staggered end cuts."""
    if not HI:return
    rng=random.Random(round(1000*(x0+x1+y)))
    for j in range(ceil((z1-z0)/height)):
        z=z0+j*height
        h=min(height-gap,z1-z-.002)
        if h<.006:continue
        for k in range(ceil((x1-x0)/pitch)+1):
            s=x0+pitch*(k-.5*(j%2))
            l=max(x0,s);r=min(x1,s+pitch-gap)
            if r-l<.011:continue
            key=rng.choice(['jhpbrick1','jhpbrick2','jhpbrick3','jhpbrick4','jhpbrick1','jhpbrick5'])
            b.face([a(l,y,z),a(r,y,z),a(r,y,z+h),a(l,y,z+h)],key)

def soffit(b):
    # Cover the centre and the first neighbouring western opening without
    # a second, lower beam crossing the postal sign. Rails are continuous.
    x0,x1=-10.50,9.88
    for x,w,y,d in [(-3.5,14.,-1.519,3.192),(6.69,6.38,-.81,4.61)]:
        box3(b,A,x,y,4.314,w,d,.224,'jhpbeam')
    box3(b,A,-.31,-3.054,4.048,20.38,.219,.593,'jhpbeam')
    box3(b,A,-.31,-3.175,4.565,20.38,.048,.097,'silver')
    box3(b,A,-3.5,-.39,4.062,14.,.369,.272,'jhpbeam')
    for z,d,w,mat in [(6.818,.131,.127,'metal'),(7.75,.25,.23,'stone')]:
        box3(b,A,-3.5,-.37,z,14.,d,w,mat)
    for x in [-10.18,-7.16,-4.702,-2.52,1.825,5.793,9.64]:
        box3(b,A,x,-1.62,4.081,.21,2.861,.284,'jhpbeam')
    # The two nearest projected supports sit beyond the glazed frontage.
    for x in [-9.973,-4.733,5.814,9.49]:
        box3(b,A,x,-2.858,.105,.381,.416,4.014,'jhpbeam')
        box3(b,A,x,-2.858,.103,.494,.534,.653,'jhpsill')
        box3(b,A,x,-2.858,.756,.508,.551,.056,'jhpmortar')
        box3(b,A,x,-2.858,.888,.107,.43,2.754,'jhpsill')
    for x in [-8.599,-5.893,-1.971,1.089,4.04,7.63]:
        b.cyl(A(x,-1.913),.165,4.276,.042,'plinth',16)
        b.cyl(A(x,-1.913),.148,4.247,.034,'lamp',16,.157)
    if not HI:return
    # Reflective shallow canopy directly above the post office fascia.
    box3(b,A,-.167,-.793,4.026,4.257,.897,.061,'steel')
    box3(b,A,-.167,-1.232,4.029,4.271,.043,.088,'silver')
    for i in range(29):
        box3(b,A,-2.235+i*.147,-.799,4.019,.012,.814,.011,'steel')
    # The side connection behind the grey pier is partially screened.
    box3(b,A,-3.451,1.604,.126,2.563,.165,3.761,'nightolive')
    for j in range(18):
        box3(b,A,-4.666+j*.143,1.498,.144,.032,.053,2.944,'jhpframe')
    rng=random.Random(71364)
    for i in range(235):
        x=rng.uniform(-4.629,-2.259)
        p=A(x,1.464,rng.uniform(.266,2.915))
        leaf(b,p,A.t+rng.uniform(-2.96,-.17),rng.uniform(.127,.224),rng.uniform(.029,.063),
             rng.uniform(-.91,.91),rng.uniform(-.45,.45),rng.choice(['darkleaf','leaf_jhpshade','leaf_jhpsoft']))
    # Pale drainage elbow visible over the eastern passage in G1/40.
    path=A.pts((-4.615,-.558,4.207),(-4.615,-.558,3.674),(-4.571,-.558,3.621),(-4.494,-.558,3.596),(-2.331,-.558,3.596),(-2.263,-.558,3.525),(-2.263,-.558,.132))
    for p,q in zip(path,path[1:]):b.rod(p,q,.053,'cement',10)
    for z in [.31,1.734,3.131]:b.cyl(A(-2.263,-.558),.064,z,.066,'silver',12)

def postal_pier(b):
    x,y=-2.764,-.999
    box3(b,A,x,y,.102,.668,.741,4.221,'jhppier')
    box3(b,A,x,y,.105,.749,.828,.978,'jhpplinth')
    box3(b,A,x,y,1.071,.758,.839,.072,'jhpsill')
    for s in [-1,1]:
        xx=x+s*.235
        box3(b,A,xx,y-.389,1.143,.199,.112,3.122,'jhppier')
        wall_tiles(b,A,xx-.099,xx+.099,y-.448,1.146,4.179,.193,.078,.005)
    wall_tiles(b,A,x-.134,x+.134,y-.372,1.146,4.288,.195,.078,.005)
    wall_tiles(b,A,x-.37,x+.37,y-.416,.145,1.058,.184,.081,.005)
    right=Axis(A(x+.335,y),A.t+pi/2)
    wall_tiles(b,right,-.368,.368,-.003,1.145,4.201,.192,.078,.005)
    # Vertical capsule on the arcade side. Letters run downward, as in JS3.
    box3(b,A,x,-1.642,1.897,.192,.394,1.491,'jhppostal')
    for z in [1.899,3.386]:
        b.rod(A(x-.096,-1.642,z),A(x+.096,-1.642,z),.197,'jhppostal',16)
    for side in (-1,1):
        a=Axis(A(x+side*.098,-1.642),A.t+side*pi/2)
        for z,t in [(1.899,pi),(3.386,0.)]:
            loop3(b,a,0,-.004,z,.178,.01,'jhplime',11,t,t+pi)
        for xp in [-.18,.18]:box3(b,a,xp,-.004,1.89,.019,.016,1.50,'jhplime')
        o=lettering('竖牌','POST COFFEE',a,0,-.017,2.638,.254,depth=.004)
        if o:
            from mathutils import Matrix
            o.rotation_euler=(o.rotation_euler.to_matrix()@Matrix.Rotation(-pi/2,3,'Z')).to_euler()

def stalls(b):
    """Only the printer to the east and the G1 noodle-shop frontage are identified."""
    for left,right,key in [(-10.495,-4.73,'cafe4'),(1.857,5.798,'milk'),(5.811,9.884,'cafe5')]:
        x=(left+right)/2
        w=right-left
        box3(b,A,x,.537,.13,w,1.82,3.933,'warm')
        box3(b,A,x,-.404,.15,w-.218,.077,2.949,'marketglass2' if left<0 else 'marketglass')
        box3(b,A,x,-.481,3.157,w-.014,.116,.846,key)
        box3(b,A,x,-.487,3.124,w,.137,.039,'silver')
        for edge in [left+.105,right-.105]:
            box3(b,A,edge,-.49,.12,.193,.229,3.015,'jhppier')
        for j in range(5):
            xx=x+(j-2)*(w-.321)/5
            box3(b,A,xx,-.477,.205,(w-.474)/5,.041,2.84,'darkglass' if left<0 else 'jhpmortar')
            if HI:
                for k in range(6):
                    box3(b,A,xx+(k-2.5)*(w-.44)/30,-.513,2.164 if left<0 else .28,.017,.021,
                         .741 if left<0 else 1.654,'greyblue' if left<0 else 'milk')
        box3(b,A,x,-.521,2.121,w-.316,.065,.072,'ironbar')
        for s in (-1,1):
            box3(b,A,x+.635*s,-.55,.164,.067,.088,2.984,'ironbar')
            box3(b,A,x+.588*s,-.579,.146,1.113,.047,1.946,'postglass')
            box3(b,A,x+.105*s,-.663,.815,.043,.052,.648,'jhpoak')
            for z in (.87,1.393):box3(b,A,x+.105*s,-.618,z,.028,.093,.031,'metal')
        if left<0:
            lettering('文印店','打 印   复 印',A,x,-.561,3.559,.446)
            # JS3 shows a muted notice board behind the print-shop glass.
            if HI:
                for s in (-1,1):
                    cx=x+s*1.724
                    box3(b,A,cx,-.512,.608,1.351,.027,1.414,'jhpblue')
                    for j in range(6):
                        box3(b,A,cx,-.532,1.794-j*.184,1.044-.078*(j%3),.014,.058,'milk')
                    for j in range(3):
                        box3(b,A,cx-.353+j*.353,-.533,.692,.219,.015,.128,
                             ('jhplatte','jhpbox','jhpberry')[j])
                    b.face(A.pts((cx-.672,-.55,.604),(cx+.672,-.55,.604),
                                 (cx+.672,-.55,2.028),(cx-.672,-.55,2.028)),'postglass')
        elif left<2:
            lettering('面店','渔 小 仙',A,x-.559,-.566,3.568,.398,'cafe4')
            box3(b,A,x+.843,-.56,3.319,1.055,.042,.183,'jhpberry')
            lettering('面店小字','姑苏浇头面',A,x+.843,-.59,3.411,.161)
            for z in (2.358,2.478,2.598,2.718,2.838,2.958):
                box3(b,A,x,-.543,z,w-.352,.05,.028,'silver')
            box3(b,A,left+.128,-.625,1.545,.323,.042,.584,'jhpblue')
            for j in range(5):box3(b,A,left+.128,-.65,1.994-j*.059,.219-.018*(j%3),.01,.009,'stone')
            if HI:
                # The left light of the adjacent shop is visible in G1/40.
                cx=left+.868
                box3(b,A,cx,-.568,2.198,1.143,.033,.409,'milk')
                for j in range(3):
                    box3(b,A,cx-.344+j*.344,-.59,2.247,.309,.017,.148,'jhplatte')
                    for k in range(3):
                        box3(b,A,cx-.344+j*.344,-.59,2.432+k*.047,.226-.018*k,.012,.013,'jhpink')
                for j in range(12):
                    xx=left+.336+j*.081
                    y=-.592-.031*(j%2)
                    b.face(A.pts((xx,y,.171),(xx+.079,-1.216-y,.171),
                                 (xx+.079,-1.216-y,2.094),(xx,y,2.094)),'milk' if j%3 else 'jhpmortar')
                b.face(A.pts((left+.245,-.653,.168),(left+1.377,-.653,.168),
                             (left+1.377,-.653,2.118),(left+.245,-.653,2.118)),'postglass')
                box3(b,A,left+.374,-.718,.89,.038,.065,.61,'jhpoak')
        else:
            box3(b,A,x,-.56,3.506,w-.415,.049,.055,'goldcream')
    box3(b,A,9.824,.61,.126,.168,2.208,3.897,'jhpsill')
    box3(b,A,-10.387,.595,.126,.197,2.177,3.916,'jhpsill')

def portal(b):
    """Glazed transom, three-light sidelights and two outward-opened leaves."""
    y=GLASS
    # The 2.09 m datum is a scaling assumption from the photograph.
    for l,r,h in [(-2.157,-APERTURE,HEAD),(APERTURE,1.853,HEAD),
                  (-APERTURE,-JAMB,.67),(JAMB,APERTURE,.67)]:
        box3(b,A,(l+r)/2,-.139,.126,r-l,.567,h-.126,'jhpjoint')
        wall_tiles(b,A,l,r,-.425,.139,h)
    box3(b,A,-.15,-.112,HEAD,4.03,.538,.908,'jhpbrick2')
    for x in (-APERTURE,-JAMB,JAMB,APERTURE):
        base=.619 if abs(x)>1.2 else FLOOR
        box3(b,A,x,y,base,.049,.095,HEAD-base,'jhpframe')
    for z in (RAIL,FLOOR+2.57,HEAD):
        box3(b,A,0,y,z-.024,2*APERTURE+.044,.095,.048,'jhpframe')
    # Glazing excludes the walk-through opening from floor to lintel.
    for x1,x2,z1,z2 in [(-APERTURE,APERTURE,RAIL,HEAD),(-APERTURE,-JAMB,.663,RAIL),
                        (JAMB,APERTURE,.663,RAIL)]:
        b.face(A.pts((x1,y,z1),(x2,y,z1),(x2,y,z2),(x1,y,z2)),'postglass')
    for s in [-1,1]:
        xc=s*(APERTURE+JAMB)*.5
        box3(b,A,xc,y,.642,.038,.074,RAIL-.642,'jhpframe')
        for z in [.673,1.196,1.708]:
            box3(b,A,xc,y,z-.021,APERTURE-JAMB,.081,.042,'jhpframe')
        box3(b,A,xc,y-.018,.628,APERTURE-JAMB,.194,.033,'jhpsill')
        # Narrow leaves stand just outside the plane of the green jambs.
        t=A.t-s*pi*.5
        d=Axis(A(s*JAMB,y-.033),t)
        w=.569
        x=s*w
        for j in [0,x]:box3(b,d,j,0,FLOOR+.023,.037,.044,2.057,'jhpframe')
        for z in (FLOOR+.024,RAIL-.04):box3(b,d,x/2,0,z,w,.044,.032,'jhpframe')
        b.face(d.pts((0,0,FLOOR+.045),(x,0,FLOOR+.045),(x,0,RAIL-.032),(0,0,RAIL-.032)),'postglass')
        for side in [-1,1]:
            b.rod(d(x*.876,side*.063,.638),d(x*.876,side*.063,1.676),.014,'steel',8)
            for z in [.698,1.612]:b.rod(d(x*.876,0,z),d(x*.876,side*.064,z),.011,'steel',6)
        for z in [.249,1.138,2.048]:b.cyl(d(0),.027,z,.072,'ironbar',8)
    # Fascia and stand-off letters, deliberately simplified symbol marks.
    sign_l,sign_r=-2.146,1.855
    box3(b,A,(sign_l+sign_r)/2,-.457,HEAD+.05,sign_r-sign_l,.136,.845,'jhppostal')
    box3(b,A,-.146,-.546,HEAD+.073,3.98,.036,.026,'jhpframe')
    lettering('主题邮局','同济大学主题邮局',A,-.149,-.563,3.608,.294,'litname',.014)
    for j in range(3):
        box3(b,A,-1.625-.041*j,-.562,3.795-.061*j,.19+.04*j,.044,.033,'jhpbrass')
    box3(b,A,-1.667,-.562,3.629,.04,.041,.186,'jhpbrass')
    lettering('中国邮政','中国邮政',A,-1.656,-.569,3.521,.11,'litname',.005)
    lettering('邮政英文','CHINA POST',A,-1.656,-.568,3.421,.087,'litname',.004)
    for r in [.2,.233]:loop3(b,A,1.313,-.565,3.612,r,.011,'jhpbrass')
    lettering('校徽位置','同济',A,1.313,-.574,3.61,.156,'jhpbrass',.004)
    box3(b,A,0,-.464,2.719,2.867,.038,.027,'jhpframe')
    lettering('英文窗标','POST COFFEE',A,-.566,-.498,2.769,.307,'litname',.012)
    lettering('咖啡邮局','咖啡邮局',A,.951,-.498,2.769,.238,'litname',.011)
    box3(b,A,-1.793,-.452,1.501,.525,.044,.875,'milk')
    box3(b,A,-1.793,-.48,1.964,.525,.024,.414,'jhppostal')
    lettering('挂牌','中国邮政',A,-1.793,-.502,2.135,.093,'litletters',.004)
    lettering('挂牌英文','CHINA POST',A,-1.793,-.502,2.035,.068,'litletters',.003)
    lettering('挂牌店名','同济大学主题邮局',A,-1.793,-.484,1.861,.065,'jhpink',.003)
    for j in range(6):
        box3(b,A,-1.824,-.479,1.789-.041*j,.337-.038*(j%4),.006,.011,'jhpink')
    for j in range(3):box3(b,A,-1.763-.031*j,-.497,2.307-.034*j,.117+.014*j,.011,.019,'jhpbrass')

def deck(b):
    x0,x1=-4.69,1.842
    box3(b,A,(x0+x1)/2,-1.433,.084,x1-x0,2.87,.042,'shadowwood')
    count=round((x1-x0)/.147)
    gap=(x1-x0)/count
    for i in range(count):
        box3(b,A,x0+gap*(i+.5),-1.438,.125,gap-.004,2.868,.012,'jhpplank'+str(1+i%3))
    box3(b,A,(x0+x1)/2,-2.871,.115,x1-x0,.024,.022,'jhpsill')

def fern(b,x,y,z,rng,spread=.278):
    """Bent fronds with paired, tapering, slightly twisted pinnae."""
    for i in range(13):
        t=pi*2*i/13+rng.uniform(-.133,.133)
        d=Axis(A(x,y),A.t+t)
        radius=spread*rng.uniform(.59,1.474)
        rise=rng.uniform(.349,.619)
        drop=.409+.983*radius/spread
        bend=rng.uniform(-.056,.056)
        def pt(u,w=0):
            return d(radius*u,w+bend*sin(pi*u),z+rise*(2.031*u-drop*u*u))
        last=pt(0)
        for j in range(1,12):
            u=j/11
            p=pt(u)
            b.rod(last,p,.0034,'leaf_jhpfern',4,.002)
            last=p
            if j==1:continue
            r=.013+.055*(sin(pi*u)**.64)
            for s in (-1,1):
                key=rng.choice(['leaf_jhpsoft','leaf_jhpfern','leaf_jhpfrond','leaf_jhptip','leaf'])
                tip=pt(u+.016,r*s)
                shoulder=pt(u+.067,r*s*.743)
                offset=.011*(1-u)
                verts=[pt(u-.068),tuple(tip[k]+(offset if k==2 else 0)for k in range(3)),shoulder,pt(u+.021)]
                b.face(verts if s<0 else verts[::-1],key)

def planter(b,x,edge=DECK,w=1.289,h=.728):
    base=FLOOR if x> -3.4 else .104
    box3(b,A,x,edge+.217,base,w,.434,h,'jhpbox')
    box3(b,A,x,edge+.217,base+h,w-.042,.39,.013,'mulch')
    lettering('花箱','咖   啡   邮   局',A,x,edge-.011,base+h*.66,.095,'milk',.003)
    lettering('花箱英文','POST COFFEE',A,x,edge-.011,base+h*.525,.135,'milk',.003)
    rng=random.Random(round(262414+x*826))
    for i in range(3):
        p=x+w*(i-1)*.334
        if HI:
            fern(b,p,edge+.223,base+h+.011,rng,.241 if x<0 else .31)
            for j in range(18):
                leaf(b,A(p+rng.uniform(-.163,.163),edge+rng.uniform(.116,.316),base+h+.011),
                     A.t+j*2.4,rng.uniform(.13,.203),.045,rng.uniform(.49,1.357),.36,
                     rng.choice(['leaf_jhpfrond','leaf_jhpshade','leaf_jhpfern','leaf_jhpsoft']))
        else:
            for j in range(10):
                leaf(b,A(p,edge+.223,base+h+.011),A.t+j*2.4,.239,.058,.847,.43,'leaf_jhpshade')

def postbox(b):
    x,y=1.272,-1.179
    b.cyl(A(x,y),.251,FLOOR,.066,'jhpiron',20)
    b.cyl(A(x,y),.23,FLOOR+.059,.971,'jhppostal',24)
    b.cyl(A(x,y),.254,1.166,.072,'jhpgold',24,.236)
    b.cyl(A(x,y),.228,1.228,.186,'jhppostal',24)
    b.cyl(A(x,y),.254,1.396,.077,'jhpframe',24)
    b.cyl(A(x,y),.262,1.462,.043,'jhppostal',24,.196)
    b.cyl(A(x,y),.196,1.5,.036,'jhppostal',24,.027)
    box3(b,A,x,y-.216,1.266,.242,.048,.059,'jhpiron')
    box3(b,A,x,y-.226,1.331,.294,.122,.031,'jhpframe')
    for m in [-.1,.1]:b.cyl(A(x+m,y-.233),.027,1.345,.027,'jhpgold',8)
    for i in range(3):
        box3(b,A,x+.013-i*.011,y-.23,1.026-.03*i,.124+.018*i,.011,.019,'jhpgold')
    lettering('邮筒','邮 政',A,x,y-.238,.903,.073,'milk',.003)

def roadster(b):
    """Parked postal roadster, scaled from the 28-inch wheel described in JS3."""
    a=Axis(A(-1.457,-1.068),A.t-.163)
    r=.356
    hub=FLOOR+r
    ends=(-.545,.545)
    tube='jhpframe'
    for x in ends:
        loop3(b,a,x,0,hub,.336,.021,'tire',38)
        loop3(b,a,x,0,hub,.311,.008,'steel',36)
        b.rod(a(x,-.064,hub),a(x,.064,hub),.026,'metal',10)
        if HI:
            for j in range(24):
                t=j*pi/12
                b.rod(a(x,.034*(-1)**j,hub),a(x+.311*cos(t),0,hub+.311*sin(t)),.0018,'silver',4)
        for y in (-.019,.019):loop3(b,a,x,y,hub,.373,.012,tube,21,.211,2.423 if x<0 else 3.01)
    for side in [-1,1]:
        for p,q in [((-.545,.043*side,hub),(-.395,.022*side,.974)),
                    ((.545,.046*side,hub),(.171,.019*side,1.005)),
                    ((.545,.046*side,hub),(.056,.021*side,.438))]:
            b.rod(a(*p),a(*q),.013,tube,8)
    for p,q in [((-.413,.949),(.17,.955)),((-.431,.837),(.056,.438)),
                ((.056,.438),(.193,1.042)),((-.425,.848),(-.364,1.068))]:
        b.rod(a(p[0],0,p[1]),a(q[0],0,q[1]),.022,tube,9)
    for side in [-1,1]:
        b.rod(a(-.364,0,1.071),a(-.45,.196*side,1.09),.013,'steel',8)
        b.rod(a(-.45,.196*side,1.09),a(-.318,.258*side,1.095),.015,'steel',8)
        b.rod(a(-.318,.258*side,1.095),a(-.202,.266*side,1.093),.019,'jhpiron',8)
        for x in [.169,.249]:b.rod(a(x,.053*side,1.039),a(x,.053*side,1.096),.011,'metal',6)
    # Curved saddle, edge piping and a pair of visible compression springs.
    rows=[]
    for x,w,z,th in [(.007,.009,1.099,.009),(.023,.036,1.1,.018),(.063,.04,1.103,.021),
                     (.138,.054,1.103,.023),(.188,.087,1.109,.026),(.237,.107,1.114,.033),
                     (.274,.108,1.116,.036),(.295,.097,1.117,.035),(.308,.068,1.116,.029),
                     (.318,.029,1.116,.016),(.32,.007,1.116,.004)]:
        rows.append([a(x,w*cos(pi*i/8),z+th*sin(pi*i/8)) for i in range(16)])
    for row,nxt in zip(rows,rows[1:]):
        for i in range(16):
            b.face([row[i-1],row[i],nxt[i],nxt[i-1]],'jhpiron',True)
        for i in [0,8]:b.rod(row[i],nxt[i],.003,'jhpleather',5)
    b.face(rows[0][::-1],'jhpiron')
    b.face(rows[-1],'jhpiron')
    box3(b,a,.315,0,1.107,.008,.053,.016,'jhpberry')
    for s in [-1,1]:
        p=a(.216,.055*s,1.037)
        for k in range(1,23):
            t=k*6*pi/22
            q=a(.216+.027*cos(t),.055*s+.023*sin(t),1.039+.0032*k)
            b.rod(p,q,.0033,'steel',5)
            p=q
    # Raised rear mudguard between the stays.
    for j in range(18):
        u=.142+j*.146
        p=lambda t,y:a(.545+.373*cos(t),y,hub+.373*sin(t))
        b.face([p(u,-.023),p(u,.023),p(u+.148,.023),p(u+.148,-.023)],'jhpframe')
    for y in [-.091,-.039,.039,.091]:
        b.rod(a(.278,y,.924),a(.808,y,.924),.011,tube,8)
        if abs(y)>.05:b.rod(a(.545,y,hub),a(.754,y,.924),.009,tube,8)
    for x in [.278,.643,.808]:b.rod(a(x,-.092,.924),a(x,.092,.924),.009,tube,7)
    for x,rim in [(.058,.093),(.545,.046)]:loop3(b,a,x,-.054,hub-.045*(x<.1),rim,.007,'steel',16)
    for z,dz in ((.536,.537),(.35,.447)):b.rod(a(.057,-.056,z),a(.545,-.056,dz),.006,'steel',5)
    for s in [-1,1]:
        b.rod(a(.058,-.064*s,.447),a(.108*s+.058,-.092*s,.447-.106*s),.01,'metal',7)
        box3(b,a,.108*s+.058,-.139*s,.433-.106*s,.072,.093,.028,'jhpiron')
        b.rod(a(.545,.066*s,hub),a(.678,.142*s,FLOOR+.004),.008,'jhpiron',6)

def camp_chair(b):
    # G1, photographed after opening. The seasonal event panels are omitted.
    a=Axis(A(-.948,-1.772),A.t+.174)
    for s in (-1,1):
        x=s*.242
        b.rod(a(x,-.18,FLOOR),a(x,.18,.549),.012,'steel',7)
        b.rod(a(x,.21,FLOOR),a(x,-.182,.585),.012,'steel',7)
        b.rod(a(x,.143,.533),a(x,.219,.977),.011,'jhpiron',7)
        box3(b,a,x,.002,.673,.042,.363,.024,'jhpoak')
        b.rod(a(x,-.122,.527),a(x,-.121,.682),.008,'steel',6)
    for y,z in [(-.18,FLOOR),(.21,FLOOR),(.219,.972)]:b.rod(a(-.24,y,z),a(.24,y,z),.011,'steel',6)
    box3(b,a,0,0,.495,.481,.38,.038,'jhpsage')
    b.face(a.pts((-.241,.156,.587),(.241,.156,.587),(.241,.216,.967),(-.241,.216,.967)),'jhpsage')
    c=Axis(A(-1.284,-2.281),A.t-.413)
    box3(b,c,0,0,.138,.334,.31,.033,'jhpwood')
    for i in range(3):
        for s in (-1,1):
            box3(b,c,0,s*.151,.171+i*.055,.336,.024,.048,'muslin')
            box3(b,c,s*.162,0,.171+i*.055,.023,.281,.048,'muslin')

def cup(b,a,x,y,z,r=.04,h=.102,m='milk',lid=True):
    b.cyl(a(x,y),r*.72,z,h,m,12,r)
    b.cyl(a(x,y),r*.89,z+h*.28,h*.405,'jhpbox',12,r*.935)
    if lid:
        b.cyl(a(x,y),r*1.056,z+h,.012,'milk',12)
        b.cyl(a(x,y),r*.97,z+h+.012,.009,'jhpmortar',12,r*.88)
    else:b.cyl(a(x,y),r*.871,z+h,.003,'jhpplank3',12)

def menu(b):
    # Four simplified illuminated menus and the suspended order/pick-up line.
    box3(b,C,-.21,2.237,2.756,3.925,.21,.581,'jhpframe')
    for i,key in enumerate(['jhpcream','jhpblue','jhpberry','jhplime']):
        x=-1.422+i*.811
        box3(b,C,x,2.094,2.79,.811,.079,.486,'jhpiron')
        box3(b,C,x,2.044,2.814,.772,.026,.436,key)
        for j in range(2):
            nx=x-.132+j*.221
            b.face(C.pts((nx-.061,2.024,2.859),(nx+.061,2.024,2.859),
                         (nx+.084,2.024,3.102),(nx-.084,2.024,3.102)),'litletters')
            box3(b,C,nx,2.015,3.115,.178,.014,.016,'postlamp')
            box3(b,C,nx,2.015,2.916,.125,.014,.062,'jhpframe' if j==0 else 'jhpwood')
        for j in range(3):box3(b,C,x-.173,2.02,3.196-j*.025,.343-.042*j,.01,.009,'milk')
        for j in range(3):
            box3(b,C,x+.264,2.016,3.114-j*.053,.153-.015*j,.013,.023,'jhpcard')
        lettering('饮品图板',('01','02','03','04')[i],C,x+.262,2.012,3.178,.096,'milk',.003)
    for x in [.14-.099,.14+.099]:box3(b,C,x,2.286,1.917,.021,.023,.388,'jhpbeacon')
    for z in [1.891,2.311]:
        box3(b,C,.14,2.287,z,.315,.043,.028,'jhpbeacon')
        box3(b,C,.14,2.282,z+.033,.277,.043,.016,'jhpbeacon')
    box3(b,C,.14,2.282,2.24,.118,.041,.024,'litletters')
    for x in [-1.941,-.576,.654,1.914]:
        b.rod(C(x,-.086,3.201),C(x,-.086,3.676),.005,'silver',6)
    box3(b,C,0,-.084,2.996,3.92,.031,.216,'jhplime')
    box3(b,C,1.941,1.092,2.996,.036,2.337,.215,'jhplime')
    for z in [2.997,3.197]:
        box3(b,C,0,-.101,z,3.931,.015,.015,'postlamp')
        box3(b,C,1.934,1.089,z,.018,2.365,.014,'postlamp')
    for x in [-1.938,-.952,.034,.984,1.938]:box3(b,C,x,-.104,2.996,.009,.019,.212,'litletters')
    lettering('点单','ORDER',C,-.923,-.114,3.097,.135,'litname',.003)
    lettering('取餐','PICK UP',C,1.375,-.114,3.097,.129,'litname',.003)

def service(b):
    # Local C faces into the interior from the east wall. Preserve a clear
    # aisle at its right end and a level central route parallel to it.
    box3(b,C,.386,2.448,.134,5.514,.244,3.577,'jhpplinth')
    box3(b,C,2.566,2.313,.144,.845,.058,2.126,'jhpgranite')
    box3(b,C,2.565,2.279,2.217,.877,.022,.045,'jhpsill')
    box3(b,C,2.249,2.244,1.069,.153,.057,.022,'steel')
    for x in (2.124,3.008):box3(b,C,x,2.275,.151,.033,.04,2.105,'jhpbrick3')
    box3(b,C,1.86,2.272,1.792,.278,.035,.176,'milk')
    for j in range(4):box3(b,C,1.841,2.246,1.921-.03*j,.188-j*.023,.022,.011,'jhpink')
    box3(b,C,2.439,2.244,2.674,.395,.096,.185,'silver')
    box3(b,C,2.439,2.193,2.696,.36,.015,.119,'jhpblue')
    for j in range(7):box3(b,C,2.284+j*.052,2.18,2.731,.016,.013,.065,'steel')
    box3(b,C,-.279,2.015,.152,4.113,.636,.877,'jhpgranite')
    box3(b,C,-.261,2.011,1.029,4.176,.681,.064,'silver')
    for i in range(7):
        box3(b,C,-2.005+i*.589,1.678,.228,.565,.039,.729,'jhpstone')
    for x in (-1.283,.828,1.382):
        box3(b,C,x,2.0,1.088,.355,.33,.023,'jhpiron')
        b.rod(C(x,2.202,1.092),C(x,2.202,1.382),.012,'steel',7)
        b.rod(C(x,2.202,1.382),C(x,2.008,1.382),.012,'steel',7)
    box3(b,C,-1.841,1.997,1.095,.529,.475,.471,'steel')
    box3(b,C,-1.841,1.756,1.156,.436,.036,.291,'jhpiron')
    box3(b,C,-1.697,1.725,1.489,.111,.012,.044,'jhpblue')
    for x in [-.897,-.722,-.405,-.211,1.038,1.137,1.684]:
        cup(b,C,x,1.895,1.093,.041,.099,'milk',False)
    # Utensils, syrup pumps and upper rack behind the service counter.
    for j in range(5):
        x=-1.371+j*.113
        b.cyl(C(x,1.785),.041,1.093,.227,'jhplatte' if j%2 else 'jhpwood',10)
        b.cyl(C(x,1.785),.042,1.147,.103,'jhpcard',10)
        b.cyl(C(x,1.785),.016,1.318,.059,'steel',8)
        b.rod(C(x,1.785,1.38),C(x+.06,1.757,1.38),.006,'jhpiron',5)
    box3(b,C,.531,2.0,1.091,.243,.374,.53,'jhpiron')
    b.cyl(C(.531,2.01),.089,1.62,.122,'jhpframe',12,.124)
    b.cyl(C(.531,2.01),.133,1.741,.022,'jhpiron',12)
    box3(b,C,.531,1.808,1.475,.134,.044,.073,'metal')
    box3(b,C,.531,1.811,1.151,.168,.108,.085,'jhpink')
    box3(b,C,-.109,.314,.137,3.987,.598,.905,'jhpframe')
    box3(b,C,-.109,.021,.154,3.965,.054,.024,'postlamp')
    box3(b,C,.303,.305,.779,3.257,.673,.283,'jhpwood')
    box3(b,C,.303,.305,1.062,3.265,.692,.037,'silver')
    box3(b,C,-.131,.203,1.095,1.101,.057,.322,'jhppostal')
    lettering('台面','POST COFFEE',C,-.367,.166,1.183,.072,'milk',.003)
    # Glass cooler on the left. Bottle rows, two rails and an opening frame.
    x=-1.721
    box3(b,C,x,.332,.733,.719,.622,.064,'steel')
    for z in [.812,1.026,1.249]:
        box3(b,C,x,.315,z,.686,.552,.013,'silver')
        if z>1.22:continue
        for j in range(7):cup(b,C,x+(j-3)*.083,.173,z+.013,.035,.125,'jhpcream')
    for s in (-1,1):
        for y in [.052,.608]:
            box3(b,C,x+s*.338,y,.802,.018,.024,.521,'jhpiron')
        xx=x+s*.338
        b.face(C.pts((xx,.054,.791),(xx,.606,.791),(xx,.606,1.319),(xx,.054,1.319)),'postglass')
    b.face(C.pts((x-.335,.05,.798),(x+.335,.05,.798),(x+.335,.05,1.308),(x-.335,.05,1.308)),'postglass')
    box3(b,C,x,.331,1.31,.713,.607,.035,'jhpiron')
    box3(b,C,x,.345,1.299,.662,.526,.024,'postlamp')
    # Machine, purchase terminal, sugar sachets and cup rack.
    box3(b,C,-.144,.454,1.099,.692,.385,.39,'jhpiron')
    box3(b,C,-.144,.405,1.359,.672,.402,.118,'steel')
    box3(b,C,-.144,.39,1.477,.684,.444,.033,'jhpframe')
    for j in range(6):
        b.cyl(C(-.401+j*.102,.404),.037,1.512,.047,'milk',10,.041)
    for j in range(8):
        box3(b,C,-.437+j*.081,.193,1.4,.037,.034,.041,'jhpiron')
    for x in [-.884,.381]:
        b.cyl(C(x,.228),.069,1.097,.155,'metal',10,.061)
        loop3(b,C,x+.065,.239,1.177,.053,.007,'steel',12)
    for j in range(4):box3(b,C,-.837,.085,1.104+j*.004,.233,.132,.003,'jhpcard')
    box3(b,C,-.989,.34,1.103,.224,.144,.046,'jhpframe')
    box3(b,C,-.987,.382,1.126,.035,.035,.139,'steel')
    box3(b,C,-.983,.377,1.232,.279,.04,.185,'jhpiron')
    box3(b,C,-.983,.354,1.242,.25,.015,.165,'jhpblue')
    for x in [.577,1.683]:
        b.cyl(C(x,.184),.064,1.105,.155,'jhpiron',12)
        for j in range(9):
            b.rod(C(x,.184,1.226),C(x+.067*cos(j*1.8),.184+.067*sin(j*1.8),1.338+.037*(j%2)),.007,'milk',5)
    cup(b,C,.821,.134,1.099,.058,.164)
    box3(b,C,1.082,.141,1.098,.128,.021,.204,'jhpbox')
    box3(b,C,1.082,.156,1.101,.139,.109,.012,'jhpframe')
    for j in range(4):
        box3(b,C,1.082,.124,1.244-j*.014,.074-j*.008,.007,.004,'milk')
    menu(b)

def stamp_counter(b):
    # G1/43 and JS3. The seasonal 2024 festival backdrop is not permanent.
    a=Axis(A(1.814,2.03),A.t-pi/2)
    box3(b,a,0,-.057,.137,3.217,.143,3.459,'jhpwood')
    for j in range(9):
        x=(j-4)*.355
        box3(b,a,x,-.144,2.231,.351,.017,1.369,'jhpwood' if j%3 else 'jhplatte')
        box3(b,a,x,-.316,.138,.351,.326,.913,'jhpwood' if j%3 else 'jhplatte')
    for s in (-1,1):box3(b,a,s*1.439,-.282,1.042,.326,.295,1.199,'jhpwood')
    box3(b,a,0,-.144,1.036,2.545,.017,1.214,'jhpmortar')
    box3(b,a,0,-.322,1.036,2.594,.449,.068,'jhppostal')
    box3(b,a,0,-.262,2.198,2.578,.228,.056,'jhpframe')
    box3(b,a,0,-.268,2.189,2.387,.067,.013,'postlamp')
    lettering('明信片','POST COFFEE',a,0,-.178,2.721,.271,'jhpframe',.011)
    # Two curved strings of hanging illustrated cards.
    for j,count in [(0,8),(1,5)]:
        def position(u):return ((u-.5)*2.262,-.24,2.122-.227*sin(pi*u)-j*.224)
        for k in range(20):
            b.rod(a(*position(k/20)),a(*position((k+1)/20)),.003,'jhpleather',4)
        for k in range(count):
            x,y,z=position(.093+.814*k/(count-1))
            if j and abs(x)>.79:continue
            box3(b,a,x,y,z-.184,.221,.012,.148,'jhpcard')
            box3(b,a,x,y-.008,z-.169,.196,.008,.079,['jhpblue','jhpgold','jhpbox','jhpmint','jhpberry'][(k+j)%5])
            # Tiny original line silhouettes, never copies of the printed cards.
            if k%3==0:
                for m in range(7):
                    h=.016+.007*((2*m+k)%5)
                    box3(b,a,x-.078+.024*m,y-.015,z-.159,.016,.003,h,'milk')
            elif k%3==1:
                loop3(b,a,x,y-.015,z-.156,.057,.003,'jhpcard',11,0,pi)
                box3(b,a,x,y-.015,z-.153,.161,.005,.006,'jhpcard')
            else:
                for m in range(3):
                    b.face(a.pts((x-.079+m*.049,y-.015,z-.159),(x+.005+m*.049,y-.015,z-.159),
                                 (x-.032+m*.049,y-.015,z-.118+.009*(m%2))),'milk')
            for m in range(2):
                box3(b,a,x+.014,y-.016,z-.061+.011*m,.13-.019*m,.003,.004,'jhpmortar')
            box3(b,a,x,y-.013,z-.08,.119,.009,.014,'jhpink')
            box3(b,a,x,y-.017,z-.059,.014,.022,.094,'jhpoak')
    for i in range(8):
        x=-1.062+i*.197
        box3(b,a,x,-.313,1.104,.165,.168,.027,'milk')
        b.cyl(a(x,-.302),.043,1.131,.021,'jhpstone',10)
        b.cyl(a(x,-.302),.023,1.152,.074,'milk',10,.035)
        b.cyl(a(x,-.302),.026,1.222,.009,'jhpink' if i%2 else 'jhpbrick2',10)
        box3(b,a,x,-.405,1.112,.094,.019,.008,'jhpink')
    for i in range(5):
        box3(b,a,-.223,-.448,1.104+i*.005,.219,.124,.004,'jhpcard' if i%2 else 'milk')
    # A framed display and a binder instead of the photographed promotional art.
    box3(b,a,1.011,-.304,1.105,.429,.144,.493,'steel')
    box3(b,a,1.011,-.382,1.154,.394,.013,.393,'jhpbox')
    for j in range(2):box3(b,a,1.011,-.391,1.22+j*.163,.283,.012,.117,'jhpcard')
    box3(b,a,.477,-.402,1.105,.367,.259,.044,'jhpleather')

def chair(b,p,t):
    a=Axis(p,t)
    for s in (-1,1):
        for q in (-1,1):
            b.rod(a(.19*s,.198*q,FLOOR),a(.151*s,.153*q,.56),.021,'jhpoak',7,.027)
        b.rod(a(.16*s,.152,.517),a(.18*s,.193,.951),.019,'jhpoak',7)
        b.rod(a(.16*s,.156,.482),a(.16*s,-.169,.482),.015,'jhpwood',6)
    box3(b,a,0,0,.519,.418,.414,.049,'jhpoak')
    box3(b,a,0,-.011,.567,.401,.393,.036,'jhpbench')
    box3(b,a,0,.192,.837,.393,.036,.134,'jhpwood')
    box3(b,a,0,.168,.868,.374,.028,.101,'jhpbench')
    b.rod(a(-.201,.191,.972),a(.201,.191,.972),.025,'jhpoak',8)

def seating(b):
    # Rear seats, gift shelf and bench from the axial glimpse through G1/40.
    box3(b,A,-.14,8.659,.145,3.976,.188,3.54,'milk')
    box3(b,A,-.14,8.244,.137,3.85,.489,.837,'jhpwood')
    box3(b,A,-.14,8.224,.972,3.938,.509,.083,'jhpframe')
    box3(b,A,1.417,8.088,1.055,.812,.829,2.59,'jhpwood')
    for z in [1.51,1.938,2.346]:
        box3(b,A,-.453,8.429,z,2.366,.237,.031,'jhpwood')
        for j in range(6):
            x=-1.483+j*.377
            if j%3:
                cup(b,A,x,8.408,z+.037,.063,.149,'jhppostal' if j%2 else 'jhpcard')
            else:
                box3(b,A,x,8.398,z+.035,.223,.153,.167,'jhpblue' if z<1.6 else 'jhpbox')
                box3(b,A,x,8.316,z+.135,.162,.014,.021,'jhpcard')
    for x in [-1.267,-.442,.549]:
        b.cyl(A(x,7.742),.203,.852,.068,'jhpbench',16)
        b.cyl(A(x,7.742),.036,FLOOR,.715,'jhpoak',8)
        b.cyl(A(x,7.742),.17,FLOOR,.026,'jhpoak',12)
        b.rod(A(x-.138,7.653,.903),A(x-.138,7.564,1.204),.013,'jhpwood',6)
        b.rod(A(x+.138,7.653,.903),A(x+.138,7.564,1.204),.013,'jhpwood',6)
        box3(b,A,x,7.551,1.104,.369,.041,.123,'jhpbench')
    box3(b,A,.533,6.182,.867,1.331,.78,.054,'jhpwood')
    for s in (-1,1):
        for q in (-1,1):
            b.rod(A(.533+s*.563,6.182+q*.293,FLOOR),A(.533+s*.532,6.182+q*.28,.86),.031,'jhpoak',8)
            chair(b,A(.533+s*.341,6.182+q*.579),A.t+(pi if q<0 else 0))
    cup(b,A,.921,6.243,.921,.046,.123)
    for j in range(3):
        box3(b,A,.268,6.214,.921+j*.018,.191,.251,.017,['jhpcard','jhpberry','jhpframe'][j])
    for x,y in [(.151,6.183),(.901,6.183),(-.423,7.991),(-1.264,7.991)]:
        b.cyl(A(x,y),.007,2.467,1.179,'metal',6)
        b.cyl(A(x,y),.058,2.391,.099,'steel',10,.024)
        b.cyl(A(x,y),.167,2.279,.132,'jhpbench',16,.049)
        b.cyl(A(x,y),.137,2.27,.022,'postlamp',16)

def interior(b,room):
    b.solid(room,.104,.033,'jhpstone','jhpmortar')
    b.solid(room,3.666,.132,'milk')
    # Blind side behind the glazing to the left of the entrance, and return
    # glazing beside the cooler. No assumption of a second public entrance.
    box3(b,A,-2.103,.894,.137,.113,2.477,3.52,'jhpplinth')
    box3(b,A,-2.999,2.161,.137,1.947,.127,3.546,'marketglass')
    for x in [-3.926,-3.217,-2.523,-2.077]:
        box3(b,A,x,2.236,.141,.054,.073,3.408,'jhpframe')
    box3(b,A,-2.997,2.236,3.012,1.911,.078,.039,'jhpframe')
    box3(b,A,1.807,4.177,.139,.096,8.791,3.533,'milk')
    box3(b,A,1.746,5.993,.136,.056,4.69,.898,'jhpwood')
    box3(b,A,-2.02,8.024,.133,.121,1.007,3.533,'milk')
    box3(b,A,-2.928,7.634,.142,1.911,.152,3.52,'milk')
    # Small warm ceiling sources and slim supply slot at the entry.
    for x in [-1.197,.01,1.192]:
        for y in [.296,1.642,3.096,4.652,6.3,7.766]:
            b.cyl(A(x,y),.062,3.648,.026,'jhpiron',10)
            b.cyl(A(x,y),.041,3.63,.022,'postlamp',10)
    for y in [.964,4.24]:
        box3(b,A,0,y,3.647,1.862,.124,.021,'jhpgranite')
        for j in range(3):box3(b,A,0,y+.034*(j-1),3.639,1.763,.012,.011,'jhpiron')
    # Small postcard terminal by the door, facing the customer.
    a=Axis(A(1.356,.36),A.t-pi*.5)
    box3(b,a,0,0,FLOOR,.587,.391,1.018,'jhpbox')
    box3(b,a,0,-.099,1.141,.62,.485,.063,'milk')
    box3(b,a,0,.04,1.188,.595,.103,.672,'jhppostal')
    box3(b,a,0,-.024,1.262,.437,.039,.527,'jhpiron')
    box3(b,a,0,-.048,1.298,.393,.018,.435,'jhpblue')
    for j in range(3):box3(b,a,0,-.062,1.433+j*.053,.227-j*.023,.014,.023,'jhpcream')
    box3(b,a,0,-.208,1.063,.397,.022,.041,'jhpiron')
    stamp_counter(b)
    service(b)
    seating(b)
    # Local indirect fill on the worktop and rear table. Both lights sit
    # underneath the ceiling inside the shop and fade within the street.
    if bpy:
        for label,x,y,power,w in [('点单',-1.34,4.328,52.,2.197),('陈列',.285,1.772,31.,1.43),('座席',.157,6.352,37.,1.622)]:
            data=bpy.data.lights.new('嘉实邮局 · '+label,type='AREA')
            data.energy=power
            data.color=(1.,.914,.802)
            data.shape='DISK'
            data.size=w
            data.use_custom_distance=True
            data.cutoff_distance=8.01
            ob=bpy.data.objects.new(data.name,data)
            collection(LIFE).objects.link(ob)
            ob.location=A(x,y,3.553)

def spaces():
    main=A.r(-.166,4.354,4.02,8.875)
    counter=A.r(-2.927,4.864,2.229,5.667)
    recess=A.r(-3.415,.525,2.638,2.086)
    return safe(main|counter),recess

def frontage(b,g,h):
    room,recess=spaces()
    b.props['定位依据']='JS4 对应南排。JS5 与 JS6 同列 S111，可能同源。开间与廊深据街景推断。'
    b.props['时相']='2024 年开业报道 JS3 及 G1/40–43。门廊、陈列和室内进深按照片推绘，未实测。'
    b.solid(g-(room|recess),.121,3.849,'jhpmortar','concrete')
    shell(b,g,3.97,h-4.41,1,'warm','office',4.,SOUTH)
    soffit(b)
    stalls(b)
    postal_pier(b)
    portal(b)
    deck(b)
    for x in PLANTERS:planter(b,x)
    planter(b,-3.921,DECK+.027,1.164,.528)
    postbox(b)
    if HI:
        roadster(b)
        camp_chair(b)
        interior(b,room)
    else:
        b.solid(room,.105,.032,'jhpmortar')
        box3(b,A,-.142,6.343,.146,3.863,.151,3.65,'postrear')
    if bpy:
        for name,strength in [('jhpbeacon',3.28),('jhplime',.633),('jhpbrass',1.31)]:
            m=mat(name)
            bs=m.node_tree.nodes.get('Principled BSDF')
            bs.inputs['Emission Color'].default_value=m.diffuse_color
            bs.inputs['Emission Strength'].default_value=strength
        from mathutils import Vector
        # The lit arcade is in permanent shade in G1. Local, low-power area
        # lights approximate the diffuse spill from its pale concrete soffit.
        for label,x,y,z,flux,size,xx,yy,zz in [
                ('东廊',-3.633,-2.377,3.994,57.,1.819,-3.321,-.565,1.052),
                ('檐灯',.275,-2.376,4.057,74.,2.479,.105,-.193,1.84),
                ('门楣',-.361,-1.956,3.274,14.,1.497,-.36,-.519,3.568)]:
            data=bpy.data.lights.new('嘉实邮局 · '+label,type='AREA')
            data.energy=flux
            data.color=(1.,.935,.847)
            data.shape='DISK'
            data.size=size
            data.use_custom_distance=True
            data.cutoff_distance=6.57
            ob=bpy.data.objects.new(data.name,data)
            collection(LIFE).objects.link(ob)
            ob.location=A(x,y,z)
            ob.rotation_euler=(Vector(A(xx,yy,zz))-ob.location).to_track_quat('-Z','Y').to_euler()

def photo(cam,vid):
    pos,yaw,pitch,lens,shift=VIEWS[vid]
    x,y,z=pos
    eye=A(*pos)
    aim=A(x+7.38*sin(yaw),y+7.38*cos(yaw),z+7.38*math.tan(pitch))
    label={39:'39 同济邮局 · 嘉实街',554:'554 同济邮局 · 花箱与青砖'}[vid]
    ob=cam(label,eye,aim,0,lens)
    if ob is not None:ob.data.shift_y=shift
    return ob

def dusk(cam):
    return cam('241 同济邮局 · 晚间营业',A(2.898,-8.235,1.727),A(-.173,-.398,2.207),0,29.98)

def views(cam):
    cam('553 嘉实生活街 · 南排骑楼',A(-5.472,-7.34,1.707),A(-1.334,-.367,2.525),0,21.752)
    photo(cam,554)
    cam('555 同济邮局 · 车架与竖牌',A(-.145,-1.249,1.049),A(-2.704,-1.832,1.097),0,23.079)
    cam('556 同济邮局 · 咖啡台',C(.096,-2.426,1.50),C(-.113,.542,1.771),0,18.97)
    cam('557 同济邮局 · 盖戳与明信片',A(-.912,2.798,1.392),A(1.393,2.027,1.722),0,25.167)
    cam('558 同济邮局 · 从后座望街',A(-.561,7.211,1.56),A(-.402,1.729,1.461),0,23.145)
