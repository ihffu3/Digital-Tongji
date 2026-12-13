"""艺嘉楼地下一层 • 由地面入口厅下行，在礼堂座席之下。
Y2 sections 67/69, plan 59 and unoccupied view 37; P2 newly opened, photos
42–44. Furniture, services and colours approximate, no business identity assumed.
"""
from arts_centre import *
palette("""
cafetile=8d8986 cafegrey=c5c3ba caflit=ffeece cafecream=ffddb4 cafeview=abbbbc
cafesugar=f1e6d9 cafearrow=e9d3a7 cafefawn=c69258 cafeteria=be8f69
cafeleather=a26d53 cafedark=533c2a cafebrown=884831 cafewhite=efe9dc
cafeoffice=47433d cafegold=ddad66 cafeblonde=dab282 cafemilk=f5ebe0
cafemail=2770b3 cafemenu=14171b cafefibre=d7b180 cafesage=4b7041 cafepine=2b593a
""")
G=GROUP+'/下沉庭院 · 咖啡厅'
z=basement+.057
def loc(x,y,h=0):return a(x,y,z+h)
def part(name):
    return Body('艺嘉咖啡 · '+name,G,{'隶属':'1456310339','参照':'Y2 / 37, 59, 67, 69 · P2 / 42–44','说明':'天花依附礼堂下部，室内构件与座位依竣工、开业照片推绘'})
def ceiling(y):return z+9.043-.437*(y+38.59)
def box(b,x,y,l,d,h,H,m):b.block(a(x,y),l,d,z+h,H,m,t)
def hall(b):
    slab(b,6.292,-38.58,28.824,-25.44,basement+.032,.025,'cafetile')
    slab(b,6.315,-38.58,6.541,-25.43,z,5.309,'concrete')
    slab(b,6.427,-36.228,6.681,-25.436,z,4.33,'cafeblonde')
    slab(b,6.422,-38.631,6.548,-25.446,z+5.247,3.998,'stone')
    slab(b,6.292,-25.69,28.836,-25.42,z,4.015,'concrete')
    slab(b,6.541,-25.761,28.866,-25.544,z,3.876,'cafeblonde')
    for x in np.arange(6.611,28.722,.396):
        box(b,x,-25.764,.009,.012,0,3.848,'cafeteria')
    # Single-height door to the rear, and illustrated skirting strips.
    box(b,8.293,-25.787,1.172,.08,0,2.54,'yijshadow')
    box(b,8.293,-25.851,1.052,.088,0,2.48,'cafedark')
    box(b,8.663,-25.917,.057,.07,.889,.359,'zinc')
    box(b,17.726,-25.824,22.11,.124,.002,.096,'cafegrey')
    # South and east glazing onto sunken courts; transoms and projecting entrance leaves.
    for p,q,n,span in [(a(6.294,-38.597),a(28.86,-38.597),16,9.204),(a(28.86,-38.597),a(28.86,-25.491),9,0)]:
        u=Axis(p,angle(p,q));w=dist(p,q)/n
        top=lambda x:z+span if span else ceiling(x-38.597)+.116
        for j in range(n):
            x=w*j
            b.face([(*u(x,0),z),(*u(x+w,0),z),(*u(x+w,0),top(x+w)),(*u(x,0),top(x))],'cafeview')
            for h in ([.05,3.068,5.356,8.647] if span else [.049,2.71]):
                b.block(u(x+w/2,-.011),w,.213,z+h-.032,.065,'yijshadow',u.t)
            if j in ([1,6,11,14] if span else [1,4,7]):
                b.block(u(x+w/2,0),w,.144,z+1.747,.071,'yijshadow',u.t)
            if span and j in [9,10]:
                b.block(u(x+w/2,.065),w,.203,z+2.756,.154,'yijshadow',u.t)
                outward=1 if j==9 else -1
                for side in [-1,1]:
                    b.block(u(x+w/2+outward*.58,side*.197),.038,.032,z+.676,1.365,'zinc',u.t)
                    for h in [.721,1.993]:b.block(u(x+w/2+outward*.58,side*.094),.032,.227,z+h,.026,'iron',u.t)
        for j in range(n+1):b.block(u(j*w,0),.068,.199,z-.013,top(j*w)-z+.035,'yijshadow',u.t)
    for x in [6.535,14.51,23.36,28.713]:
        b.block(a(x,-38.243),.559,.664,z,9.163,'concrete',t)
    # External stair under the east ramp runs adjacent to the glazed wall.
    slab(b,29.001,-38.343,31.723,-36.494,z-.057,.059,'paving')
    staircase(b,loc(30.555,-36.56),a(30.555,-24.587,z0),2.351,32,'paving',rails=(1,-1))
    slab(b,28.999,-24.63,31.723,-19.211,z0-.229,.23,'concrete')
    # Interior stair and the landing towards the entrance on the ground floor.
    p=loc(17.905,-37.087);q=loc(13.12,-37.087,(z0-z)/2);s=loc(11.38,-37.087,(z0-z)/2)
    staircase(b,p,q,1.873,16,'paving',rails=(1,-1))
    slab(b,11.38,-38.03,13.12,-36.14,q[2]-.364,.363,'concrete')
    for y in (-37.983,-36.19):railing(b,a(13.12,y,s[2]),a(11.38,y,s[2]))
    staircase(b,s,a(6.297,-37.087,z0),1.873,16,'paving',rails=(1,-1))
    # Long warm wood strips on staggered raised planting ledges.
    rng=random.Random(209)
    for j in range(17):
        y=-35.947+j*.595;high=ceiling(y+.56)-z-.411
        box(b,6.933,y,.526,.592,.013,high,'cafeblonde' if j%3 else 'cafefibre')
        for k in range(1,int(high/.115)):
            box(b,7.201,y,.021,.592,.115*k,.006,'cafeteria')
        for h in [1.682,2.108,2.56,3.622,4.261,5.22,6.17,6.918]:
            if h+.343>high or (rng.random()<.372 and not(2<j<13 and h in (1.682,3.622))):continue
            box(b,7.28,y,.329,.596,h,.206,'cafepine')
            for k in range(14):
                oval(b,loc(7.432+rng.uniform(-.064,.017),y+rng.uniform(-.316,.313),h+rng.uniform(-.119,.238)),(.112,.128,rng.uniform(.093,.188)),rng.choice(['cafesage','cafepine','yjleaf0']),6,3,rng.random()*pi)
def rafts(b):
    # The plane slopes in the cross section. Air slots, hangers and acoustic
    # panels alternate in two axes, leaving openings that reveal the inclined beams.
    inclined(b,a(17.614,-38.592,ceiling(-38.592)+.163),a(17.614,-25.36,ceiling(-25.36)+.163),22.48,.176,'yijcream')
    for x in np.arange(6.763,28.86,1.414):
        inclined(b,a(x,-38.43,ceiling(-38.43)),a(x,-25.511,ceiling(-25.511)),.243,.377,'stone')
    for y in (-37.433,-31.36,-26.952):
        b.rod(a(6.718,y,ceiling(y)-.372),a(28.732,y,ceiling(y)-.372),.032,'yijsign',9)
    for j in range(15):
        y=-37.731+j*.824
        b.block(a(17.542,y),21.53,.034,ceiling(y)-.434,.071,'caflit',t)
        for i in range(24):
            x=7.327+i*.889+.034*sin(j*.681)
            h=ceiling(y)-.609+.043*sin(i*.891+j*.763)
            if (i+j)%2==0:
                b.block(a(x,y),.809,.781,h-.076,.076,['cafeblonde','cafefibre','cafearrow','cafeblonde','cafeteria'][(i+2*j)%5],t)
                for d in [-.314,.314]:
                    b.block(a(x+d,y),.012,.012,h,.535,'cafegrey',t)
            else:
                inclined(b,a(x,y-.357,h+.337),a(x,y+.357,h+.06),.829,.051,'cafecream')
    for x in (11.357,20.398,26.122):
        local_light('咖啡 · 方格吊顶',x,-33.642,z+5.92,5.962,5.775,433,(1.,.771,.496))
    # Cool reflected daylight from the adjacent courts.
    for x in (11.262,21.552,26.1):
        local_light('咖啡 · 天井反照',x,-40.794,z+6.796,6.497,3.893,1034,(.687,.85,1.),.738)
    local_light('咖啡 · 东向光井',30.183,-32.134,z+3.231,2.451,6.653,569,(.741,.843,1.))
    for x in (9.724,20.63):
        local_light('咖啡 · 墙边',x,-26.997,z+3.008,5.943,1.862,113,(1.,.854,.697))


def milk(b,x,y,l,d,h,H,m,r=.14):
    g=a.r(x,y,l-r*2,d-r*2).buffer(r,quad_segs=7)
    b.solid(g,z+h,H,m)
def carafe(b,x,y,h,r=.046,m='cafewhite'):
    b.cyl(a(x,y),r*.82,z+h,r*2.33,m,14,r)
    b.cyl(a(x,y),r*1.066,z+h+r*2.33,r*.194,'cafedark',14,r*.946)
def equipment(b):
    # Four upright refrigerators with reflective doors, gaskets and runners.
    for i in range(4):
        x=11.357+i*.721
        box(b,x,-26.262,.719,.861,0,2.121,'cafemenu')
        box(b,x,-26.708,.65,.042,.194,1.792,'cafeoffice')
        for j in range(6):
            h=.253+j*.294
            box(b,x,-26.82,.637,.202,h,.031,'cafegrey')
            for k in range(5):
                u=x+(k-2)*.107
                b.cyl(a(u,-26.839),.039,z+h+.031,.169,['cafearrow','cafewhite','cafemilk','cafebrown'][(j+i+k)//2%4],9)
                b.cyl(a(u,-26.839),.028,z+h+.193,.039,'cafegrey',9)
        for d in [-1,1]:box(b,x+d*.337,-26.816,.043,.337,.167,1.845,'cafemenu')
        box(b,x,-26.953,.641,.014,.174,1.831,'cafeview')
        box(b,x-.293,-26.983,.028,.066,.731,.776,'zinc')
        for j in range(5):box(b,x,-26.775,.537,.258,.035+.026*j,.009,'cafegrey')
    # Back of house & flush refrigeration
    box(b,20.841,-26.774,12.132,1.013,0,1.008,'cafegrey')
    box(b,20.841,-26.763,12.222,1.176,.998,.077,'zinc')
    box(b,20.841,-26.092,12.152,.372,1.064,1.018,'metal')
    box(b,20.841,-26.116,12.152,.456,2.088,1.452,'cafearrow')
    for j in range(2):
        box(b,20.961,-26.507,10.372,.426,2.111+j*.619,.064,'cafemilk')
        box(b,20.961,-26.69,10.354,.058,2.09+j*.619,.018,'caflit')
    for x in (15.531,25.821):
        box(b,x,-26.734,1.341,1.014,1.032,1.731,'metal')
        for k in range(2):
            box(b,x-.327+k*.655,-27.251,.605,.084,1.123,1.458,'zinc')
            box(b,x-.046+k*.102,-27.311,.032,.062,1.664,.469,'iron')
    for k in range(4):
        x=17.21+2.006*k
        box(b,x,-26.744,1.542,.776,1.071,.826,'iron')
        box(b,x,-27.135,1.474,.054,1.235,.543,'cafemenu')
        box(b,x,-27.2,1.49,.051,1.729,.03,'zinc')
    for j in range(12):
        x=21.074+j*.205
        b.cyl(a(x,-26.631),.081,z+2.181,.261,'cafedark' if j%3==0 else 'cafebrown',12)
        b.cyl(a(x,-26.631),.076,z+2.448,.033,'cafegrey',12)
    # Curved ends, fluted counter face, kickplate and waterfall shelf.
    milk(b,20.951,-29.869,11.411,1.231,.027,.98,'cafegrey',.336)
    milk(b,20.951,-29.869,11.468,1.304,.955,.06,'caflit',.385)
    milk(b,20.951,-29.869,11.551,1.359,.989,.065,'cafemilk',.408)
    for x in np.arange(15.581,26.131,.041):
        if 16.361<x<18.926:continue
        box(b,x,-30.514,.021,.079,.073,.877,'cafewhite')
    for x,d in ((15.981,1),(25.921,-1)):
        y=-29.47
        milk(b,x,y+1.038,1.039,2.686,.025,.981,'cafegrey',.094)
        milk(b,x,y+1.038,1.098,2.758,.984,.07,'cafewhite',.11)
    # Curved glazed pastry display; oblique top and triple chilled shelves.
    for x in [16.332,18.965]:
        box(b,x,-30.213,.049,.979,.414,.949,'zinc')
    for h in [.391,.692,.989]:
        box(b,17.664,-30.435,2.659,.744,h,.053,'metal')
        for i in range(6):
            x=16.58+.433*i
            b.cyl(a(x,-30.614),.163,z+h+.054,.025,'cafewhite',12)
            b.cyl(a(x,-30.614),.121,z+h+.077,.091,'cafebrown' if i%3 else 'cafegold',12)
            b.cyl(a(x,-30.614),.123,z+h+.161,.023,'cafearrow',13)
    for j in range(9):
        p=pi*.5*j/9;q=pi*.5*(j+1)/9
        r=lambda x,s:loc(x,-30.461-.405*cos(s),.423+.945*sin(s))
        b.face([r(16.349,p),r(18.921,p),r(18.921,q),r(16.349,q)],'cafeview')
        for x in [16.348,18.929]:b.rod(r(x,p),r(x,q),.018,'zinc',6)
    box(b,17.635,-30.844,2.66,.047,.053,.389,'cafegrey')
    box(b,17.643,-30.221,2.647,.447,1.352,.024,'cafeview')
    # Espresso machine with dual groups, short portafilters, cups and two grinders.
    box(b,22.932,-29.774,1.256,.701,1.051,.492,'cafegrey')
    box(b,22.932,-30.141,1.281,.081,1.146,.348,'zinc')
    box(b,22.932,-30.196,1.16,.045,1.22,.184,'cafewhite')
    for u in [22.581,22.944,23.302]:
        b.rod(loc(u,-29.426,1.356),loc(u,-29.153,1.34),.036,'cafemenu',10)
        for j in range(2):
            b.cyl(a(u+j*.126,-29.934),.042,z+1.545,.079,'cafewhite',10,.051)
    for x in [21.766,24.056]:
        box(b,x,-29.663,.366,.412,1.056,.389,'cafemilk')
        b.cyl(a(x,-29.741),.064,z+1.441,.296,'cafedark',12,.173)
        b.cyl(a(x,-29.741),.178,z+1.732,.044,'cafemenu',14)
        for i in range(3):carafe(b,x-.137+i*.141,-30.081,1.052,.051)
    for x in [19.509,25.393]:
        box(b,x,-29.889,.316,.316,1.052,.041,'cafemenu')
        box(b,x,-29.896,.072,.071,1.077,.229,'iron')
        box(b,x,-29.887,.572,.109,1.256,.316,'cafemenu')
        box(b,x,-29.947,.539,.015,1.278,.269,'cafeoffice')
    # Suspended valance, softbox, ribbed timber returns and three tilted menu monitors.
    milk(b,20.946,-29.152,11.914,2.698,3.355,.326,'cafeblonde',.28)
    milk(b,20.946,-29.152,11.336,2.279,3.346,.022,'foodlit',.262)
    for x in np.arange(15.335,26.911,1.031):
        for y in [-30.126,-28.188]:
            b.rod(loc(x,y,3.666),a(x,y,ceiling(y)),.019,'iron',7)
    for x in (22.242,23.617,24.992):
        b.rod(loc(x,-30.29,3.393),loc(x,-30.791,3.07),.041,'iron',8)
        def screenbox(w,d,h,m,r=0):
            pts=[]
            for u,v,e in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]:
                q=v*d*.5+r
                pts.append(loc(x+u*w*.5,-30.713+.899*q-.438*e*h*.5,3.019+.899*e*h*.5+.438*q))
            b.batch(pts,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
        screenbox(1.236,.085,.698,'cafemenu')
        screenbox(1.16,.012,.631,'yijshadow',-.046)
    local_light('咖啡 · 吧台',21.,-29.11,z+3.293,10.837,1.977,197,(1.,.937,.855))
    # Recessed red and blue return bin by the counter.
    for s in [-1,1]:
        b.rod(loc(22.26+s*.201,-30.87,0),loc(22.26+s*.201,-30.76,.717),.016,'iron',8)
        b.rod(loc(22.26+s*.201,-30.51,0),loc(22.26+s*.201,-30.76,.717),.016,'iron',8)
    box(b,22.26,-30.752,.341,.236,.396,.341,'cafemail')
    box(b,22.26,-30.752,.372,.248,.668,.086,'yijsign')


def club(m):
    # Tub chair, a continuous bent back, piped rim and rear cutout.
    b=Body('休闲椅 · '+m,G)
    b.cyl((0,0),.279,.342,.101,m,28,.296)
    b.cyl((0,0),.246,.432,.035,m,28,.244)
    n=30
    sections=[]
    for j in range(n+1):
        h=-.369+(pi+.738)*j/n
        roof=.664+.072*sin(h)
        def pt(rad,hgt):
            return rad*cos(h),rad*sin(h),hgt
        sections.append([pt(.248,.399),pt(.246,roof-.026),pt(.251,roof-.004),pt(.285,roof+.002),pt(.303,roof-.019),pt(.304,.368),pt(.296,.332),pt(.263,.341)])
    for p,q in zip(sections,sections[1:]):
        for i in range(8):
            j=(i+1)%8
            b.face([p[i],p[j],q[j],q[i]],m)
    b.face(sections[0][::-1],m);b.face(sections[-1],m)
    for h in [-.09,1.168,1.971,pi+.09]:
        p=lambda r,q:(r*cos(q),r*sin(q))
        b.solid(Polygon([p(.267,h-.254),p(.267,h+.254),p(.303,h+.254),p(.303,h-.254)]),.005,.368,m)
    return b.save((0,0,0),True)
def spindle():
    b=Body('长桌 · 拼木椅',G)
    g=rect((0,0),.308,.293,0).buffer(.065,quad_segs=4)
    b.solid(g,.391,.081,'cafebrown')
    for x in [-1,1]:
        for y in [-1,1]:b.rod((x*.218,y*.213,.006),(x*.178,y*.152,.421),.018,'cafefawn',10,.027)
        b.rod((x*.176,.188,.439),(x*.177,.245,.796),.021,'cafefawn',10)
    for i in range(12):
        x,y=(i-6)*.038,(i-5)*.038
        b.band((x,.251-x*x),(y,.251-y*y),.029,.683,.153,'cafeblonde',.004)
    return b.save((0,0,0),True)
def tables(b):
    seed=random.Random(9094);poses=collections.defaultdict(list)
    for j,(x,y) in enumerate([(18.532,-33.916),(21.563,-33.171),(24.573,-33.171),(27.257,-33.912),
                    (20.048,-36.462),(23.091,-35.882),(25.791,-36.214),(8.905,-34.873),(11.387,-34.875)]):
        b.cyl(a(x,y),.319,z,.668,'cafeblonde',32,.264)
        b.cyl(a(x,y),.537,z+.664,.058,'cafeblonde',40,.55)
        b.cyl(a(x,y),.548,z+.718,.017,'cafearrow',40,.542)
        theta=(-.13 if j%2 else .085)+(.773 if j in (4,5,6) else 0.)
        for k in range(4):
            h=theta+k*pi/2
            r=seed.uniform(.729,.848) if j<7 else .695
            pos=loc(x+r*cos(h),y+r*sin(h),.005)
            id=(k+int(j>4))%2
            poses[id].append((pos,t+h-pi/2+seed.uniform(-.081,.081),(1.,1.,1.)))
        if j in (1,4,7):carafe(b,x+.21,y+.122,.741,.061)
    # Resting bench and a six metre common table.
    box(b,9.008,-26.281,3.187,.824,.069,.343,'cafedark')
    for j in range(13):
        box(b,7.534+j*.243,-26.026,.238,.281,.341,.664,'cafeteria')
        box(b,7.534+j*.243,-26.499,.239,.678,.349,.113,'cafeteria')
    for i,(x,y,w,d,n) in enumerate([(9.171,-27.558,2.1,.843,2),(12.344,-31.112,6.249,1.221,8)]):
        milk(b,x,y,w,d,.701,.071,'cafeblonde',.058)
        for side in [-1,1]:
            for s in [-1,1]:
                box(b,x+(w*.5-.19)*s,y+(d*.5-.162)*side,.072,.076,.003,.716,'cafemenu')
            if side==1 and i==0:continue
            box(b,x,y+(d*.5-.162)*side,w-.297,.071,.603,.103,'cafemenu')
            for j in range(n):
                u=x+(j-(n-1)*.5)*.757
                poses[2].append((loc(u,y+side*(d*.5+.176+seed.uniform(-.032,.077)),.007),t+(.0 if side==1 else pi)+seed.uniform(-.105,.105),(1.,1.,1.)))
        for j in range(2):carafe(b,x+j*1.03-.372,y,.772,.062)
    for j,label in enumerate(['象牙白','红陶','长桌']):
        mesh=club('cafemilk' if j==0 else 'cafeleather') if j<2 else spindle()
        cloud('艺嘉咖啡 · '+label,G,poses[j],mesh,None,'座位')
def cafe():
    for name,fn in [('下沉庭院与内梯',hall),('礼堂下的层叠方格',rafts),('吧台与陈列柜',equipment),('共享桌与散座',tables)]:
        b=part(name);fn(b);b.save()
def coffee_views(cam):
    cam('262 艺嘉咖啡 · 从落地窗看吧台',loc(15.818,-35.777,1.542),loc(22.117,-30.427,1.939),0,18.665)
    cam('263 艺嘉咖啡 · 楼梯与绿墙',loc(26.981,-32.218,1.673),loc(11.236,-31.282,2.203),0,19.868)
    cam('264 艺嘉咖啡 · 长桌',loc(8.094,-33.862,1.601),loc(19.635,-30.891,2.119),0,21.437)
    cam('265 艺嘉咖啡 · 临窗散座',loc(21.306,-31.812,1.333),loc(25.639,-35.56,1.181),0,24.413)
    cam('266 艺嘉咖啡 · 陈列柜',loc(15.564,-33.231,1.493),loc(19.783,-30.277,1.543),0,35.679)
    cam('267 艺嘉楼 · 下沉庭院内',loc(27.167,-44.927,1.798),loc(19.116,-38.541,1.853),0,25.202)
