"""德才馆. D3–D11, G1/51, S1 and S11. Frontage lengths in the local frame.

The two main bars terminate at the 23.65 m parapet. Elliptical structure and
roof openings are visible in aerial images. Room locations and their internal
connections are an interpretation of the public-facing spaces.
"""
from facade import *
from planted import dc
from gardens import hedge
from roofs import rooftop_grid,vent

survey=json.loads((ROOT/'source/decai_pose.json').read_bytes())
s=survey['plan']
a=Axis(dc(*s['origin']),dc.t)
H=s['height']
L=s['length']
roof=22.643
WING=s['return_end']
entry=Axis((-219.5,333.35),radians(-1.))
palette("""
dcclay=c28350 dcclay2=c78a55 dcclay3=c8844c dcclay4=bc7d4a dclight=daaa79
dcseam=6e4936 dcrail=858380 dcframe=73706a dcframe2=524e47 dcrip=817266 dcsash=acaaa6
dccavity=262f38 dcback=384552 dccurtain=a9b2b1 dcmilk=e7e4dc dcgray=afa596
dcink=2a2927 dcsign=9c998e dcyellow=d18c23 dcwine=812832 dcbrass=c69952
dcblue=173f85 dcplush=174689 dcpiping=244476 dcshadow=142e63 dcseat=b89469
dcpad=977145 dcgrip=d8b586 dcseal=313439 dcstem=323438 dcscreen=163542
dcstripe=3d6669 dcaqua=74bfb9 dcfoam=fcf7ea dcletter=efede0 dcfelt=b9b6a8
dcwall=ccc7b7 dcbolt=565653 dcwood=895637 dcwalnut=8e5c3c dcwalnut2=844f36
dcstone=716b65 dcpost=d6d4cd dcslab=ddd6ca dcborder=aaa8a4 dctile=776f66
dcmetal=b7babc dcpanel=c7c5c2 dcbrown=563120 dcskyglass=7894a3 dcstair=626566
dcplinth=3f4143 dcled=fff9e7 dcsconce=ededea dctrack=434746 dcchart=98754c
dcbook=586065 dcbrick=a84e43 dcpearl=efece6 dcgem=4e997c dcjade=5f8372 dccover=2e4b74 dcpage=e6dbc5
""")

def block(b,t,x,y,l,w,z,h,m):b.block(t(x,y),l,w,z,h,m,t.t)
def plate(b,t,label,x,y,z,size,material='dcink',depth=.006,reverse=False):
    return text3('德才馆 · '+label[:23],label,t(x,y,z),t.t+(pi if reverse else 0),size,material,b.group,depth)
def pane(b,t,x,y,w,z,h,m):
    b.face([t(x-w*.5,y,z),t(x+w*.5,y,z),t(x+w*.5,y,z+h),t(x-w*.5,y,z+h)],m)
def prism(b,bottom,top,m):
    assert len(bottom)==len(top)
    b.face(bottom[::-1],m);b.face(top,m)
    for j in range(len(top)):
        b.face([bottom[j-1],bottom[j],top[j],top[j-1]],m)

def tongue(b):
    """Four slots cut between the splayed stone blades. The crest overhangs."""
    u=radians(s['turn'])
    dx,dy=s['shift']
    def slab(d,z,k=0):
        scale0=(z-s['sill'])/(H-s['sill'])
        return a(-sin(u)*d+dx*scale0+k,cos(u)*d+dy*scale0,z)
    def part(x1,x2,z1,z2,front,back,m):
        def poly(z):return [slab(x1,z,front),slab(x1,z,back),slab(x2,z,back),slab(x2,z,front)]
        prism(b,poly(z1),poly(z2),m)
    bot=4.643;W=s['width'];end=s['wall'];split=s['sill'];gap=.553
    divisions=[0.]+[v+d for v in s['grooves']for d in (-gap/2,gap/2)]+[end]
    part(0,end,bot,split,.022,W,'facstone')
    for j,(l,r) in enumerate(zip(divisions,divisions[1:])):
        if j%2:
            part(l,r,split,H-.277,.29,W-.056,'facshade')
            part(l+.012,r-.012,split+.032,H-.374,.233,.331,'facglass8')
            for f in range(1,4):
                z=split+3.907*f
                part(l,r,z,z+.044,.215,.247,'silver')
            continue
        part(l,r,split,H,.025,W,'facstone')
        # Panel seams and narrow returns visible from in front of the wing.
        ny=max(1,round((r-l)/1.183))
        for i in range(ny):
            for zz in range(10):
                z1=split+(H-split)*zz/10+.009
                z2=split+(H-split)*(zz+1)/10-.009
                part(l+(r-l)*i/ny+.008,l+(r-l)*(i+1)/ny-.008,z1,z2,0.,.026,'facwhstone')
    for j in range(18):
        for k in range(3):
            part(end*j/18+.008,end*(j+1)/18-.008,bot+(split-bot)*k/3+.008,
                 bot+(split-bot)*(k+1)/3-.008,0.,.027,'facwhstone')
    # The rear edge leans too. Close the short return behind the tallest fin.
    def corner(z):
        return [slab(end,z,0.),slab(end,z,1.485),a(-7.856,18.046,z),a(-7.823,19.675,z)]
    prism(b,corner(bot),corner(H),'facwhstone')
    # Lettering follows the tilted plane, with x parallel to the downward side.
    if bpy:
        from mathutils import Vector,Matrix
        ux=(Vector(slab(0,7.1))-Vector(slab(1,7.1))).normalized()
        uz=(Vector(slab(1,8.1))-Vector(slab(1,7.1))).normalized()
        uy=uz.cross(ux).normalized()
        t=text3('德才馆 · 端墙铭牌','德 才 馆',slab(1.66,7.146,-.031),0,.421,'facbronzed',b.group,.021)
        if t:t.rotation_euler=Matrix([ux,ux.cross(uy),-uy]).transposed().to_euler()

def ribbons(b,det,t,length,start=0.,primary=False,seed=8817):
    """Terracotta courses, brick piers and two-stage window openings."""
    rng=random.Random(seed)
    face=s['face'];jamb=s['jamb']
    if primary:
        first,last,n=s['piers']
        posts=np.linspace(first,last,n)
    else:
        n=max(2,round((length-start)/2.894))
        posts=np.linspace(start,length,n+1)[1:-1]
    xx=[start,*posts,length]
    for j in range(4):
        z=s['first']+s['pitch']*j
        end=z+s['opening']
        lip=(s['first']+s['pitch']*(j+1))if j<3 else H-s['fascia']
        x0=start
        if primary:x0=max(.62,s['width']+s['shift'][0]*(z-s['sill'])/(H-s['sill'])-.293)
        for z0,z1,n in [(end,lip,7)]+([(5.18,z,3)] if j==0 else []):
            block(b,t,(x0+length)*.5,face+.249,length-x0,.462,z0,z1-z0,'dcseam')
            pitch=(z1-z0)/n
            for r in range(n):
                color=rng.choice(['dcclay','dcclay2','dcclay3','dcclay4'])
                block(b,t,(x0+length)*.5,face+.092,length-x0,.184,z0+r*pitch+.009,pitch-.018,color)
                if primary:
                    # The lower edge catches a fine strip of sunlight.
                    block(det,t,(x0+length)*.5,face-.007,length-x0,.022,z0+r*pitch+.01,.014,'dclight')
            for x in posts:
                block(det,t,x,face-.004,.015,.013,z0+.007,z1-z0-.014,'dcseam')
        for i,(v,w) in enumerate(zip(xx,xx[1:])):
            v=max(x0,v);width=w-v
            if width<.15:continue
            x=(w+v)*.5
            pane(b,t,x,jamb+.092,width,z,s['opening'],rng.choice(('facglass','facglass3','facglass7','facglass2','facglass8')))
            block(b,t,x,jamb,width,.172,z+.037,.085,'dcframe')
            block(b,t,x,jamb,width,.143,end-.087,.087,'dcsash')
            block(b,t,x,jamb,width,.188,end-.586,.078,'dcframe2')
            if i>0:
                block(b,t,v,jamb-.153,.617,.427,z,s['opening'],'dcframe2')
                block(det,t,v,jamb-.369,.591,.046,z+.026,s['opening']-.056,'dcrip')
                if primary:
                    for r in range(16):
                        block(det,t,v,jamb-.403,.603,.037,z+.102+.143*r,.017,'dcframe')
            if width>1.3:
                split=x+(.433 if (i//2+j)%2 else -.433)
                block(det,t,split,jamb,.046,.172,z+.051,s['opening']-.078,'dcsash')
                block(det,t,x,jamb-.083,width-.22,.044,end-.585,.021,'dcmetal')
                if primary and i>0 and i<len(xx)-2:
                    if rng.random()<.29:
                        pane(det,t,x,jamb+.059,width-.71,end-.491,.42,'dcframe2')
                        for r in range(6):
                            block(det,t,x,jamb-.091,width-.731,.056,end-.471+.069*r,.032,'dcrail')
                    if rng.random()<.21:
                        # Opening light projects outward under its hinged head.
                        x1=v+.356;x2=w-.357
                        lip0=jamb-.487
                        pts=[t(x1,lip0,z+.248),t(x2,lip0,z+.248),t(x2,jamb-.08,end-.611),t(x1,jamb-.08,end-.611)]
                        det.face(pts,'facglass7')
                        for k in range(4):det.rod(pts[k-1],pts[k],.025,'dcframe2')
                        for a0 in (x1,x2):det.rod(t(a0,lip0,z+.272),t(a0,jamb,z+.483),.011,'dcmetal')
    if primary:start=s['width']+s['shift'][0]-.381
    block(b,t,.5*(length+start),.55,length-start,1.1,H-s['fascia'],s['fascia'],'facstone')
    for j in range(round((length-start)/1.58)):
        x=start+(j+.5)*1.58
        block(det,t,x,.002,.013,.024,H-s['fascia']+.015,s['fascia']-.03,'dcgray')

def tinted(b,t,l,r,y,z,h,n,m='dcskyglass',edge=.056):
    for i in range(n+1):
        x=l+(r-l)*i/n
        block(b,t,x,y,edge,.137,z,h,'dcframe')
    for zz in (z,z+h-.068):
        block(b,t,(l+r)*.5,y,r-l,.167,zz,.068,'dcframe2')
    pane(b,t,(l+r)*.5,y,r-l,z+.052,h-.104,m)

def trim(b,g,z,t):
    b.solid(g,z-.381,.381,'facstone','tar')
    parapet(b,g,z-.009,H-z+.009,.224,'facstone')
    rooftop_grid(b,g,z+.002,t,4.21)

def portal(b,detail,group):
    # South wing, return and exposed flights.
    u,v=WING
    g=a.poly((-8.74,18.73),(1.367,.87),(L+.802,.878),(u+.862,v+.844),(u+15.11,v+.845),
              (71.,15.12),(49.65,16.88))
    void=a.r(19.38,10.117,23.06,22.18)
    shellg=g-void
    b.solid(shellg,5.127,4.714,'dcframe2','facwhite')
    b.solid(a.poly((-.185,1.63),(2.468,1.011),(-7.813,18.633),(-9.911,18.771)),5.098,4.737,'facgray')
    b.solid(g,9.841,roof-9.841,'dcframe2','tar')
    trim(b,g,roof,a.t)
    tongue(b)
    ribbons(b,detail,a,L,.42,True)
    leg=Axis(a(L,0.),a.t+atan2(v,u-L))
    ribbons(b,detail,leg,hypot(v,u-L),seed=3738)
    # Stone frame around external stairs, visible in the return of D4.
    end=Axis(a(u,v),a.t)
    block(b,end,7.996,.815,16.52,1.63,22.218,H-22.218,'facstone')
    for x in (.47,15.343):
        block(b,end,x,.632,1.31,1.263,4.659,H-4.659,'facstone')
    block(b,end,7.86,3.43,15.78,.387,4.647,H-4.876,'facgranite')
    for j in range(4):
        z=5.111+j*s['pitch']
        block(b,end,7.912,1.633,15.297,3.24,z-.316,.316,'facgranite')
        balustrade(detail,end(1.1,.186),end(14.671,.186),z,.984,'dcframe',1.38)
        for xx in [2.334,12.67]:
            block(b,end,xx,3.173,1.64,.126,z,2.451,'facglass2')
            block(detail,end,xx,3.054,.068,.141,z,2.451,'silver')
        if j==3:continue
        for k in range(24):
            block(detail,end,4.337+k*.302,1.592,.309,1.793,z+k*s['pitch']/24,.18,'facstone')
        for y in (.669,2.521):
            detail.rod(end(4.2,y,z+1),end(11.5,y,z+1+s['pitch']),.041,'silver',10)
            for k in range(8):
                block(detail,end,4.33+.906*k,y,.04,.04,z+k*s['pitch']/8,1.111,'dcrail')
    # Enclosed upper and lower strips of the back face on the court.
    for p,q in [((71.151,16.16),(49.65,17.921)),((49.65,17.921),(-7.884,19.678))]:
        t=Axis(a(*p),a.t+angle(p,q))
        ribbons(b,detail,t,dist(p,q),seed=8129)
    for j in range(4):
        z=5.81+j*s['pitch']
        t=Axis(a(u+15.31,v+.432),a.t+atan2(16.1-v-.432,71.-u-15.31))
        block(b,t,12.84,.45,25.7,1.055,z-.73,s['pitch'],'facstone')
        for k in range(7):
            block(b,t,2.34+3.356*k,-.117,1.552,.176,z,2.326,'facglass8')
    # Ground level set back behind the colonnade. The lobby remains hollow.
    plinth=a.poly((-8.62,18.04),(1.05,2.822),(L+.91,2.822),(u+1.97,v+2.59),(u+12.44,v+2.59),
                  (69.63,14.042),(49.69,15.842))
    shell(b,plinth-void,.168,4.833,1,'facgray','curtain',2.144,68153)
    b.solid(g-void,4.777,.451,'facwhite','facfloor')
    for x in [2.48,7.77,13.583,22.319,30.69,39.27,47.88,56.46,61.723]:
        block(b,a,x,1.963,.662,.77,.155,4.773,'facgranite')
    block(b,a,31.79,.498,61.955,.867,4.745,.461,'facstone')
    for x in (40.512,49.2,57.86):
        block(b,a,x,2.563,.773,.914,4.7,.543,'faclimestone')
    # Canopy fascia and lettering, following the graduation and job fair photographs.
    block(b,a,18.057,-.416,21.911,4.895,3.863,.299,'dcframe2')
    block(b,a,18.057,-2.847,21.998,.417,3.954,1.064,'facwhstone')
    for k in range(71):
        block(detail,a,18.058,-2.776+.0618*k,21.912,.034,3.811,.081,'dcmetal')
    for k in range(19):
        block(detail,a,7.148+1.211*k,-.593,.052,4.487,3.762,.085,'facwhite')
    plate(detail,a,'SMSE',10.341,-3.078,4.441,.692,'dcwine',.027)
    plate(detail,a,'同济大学材料科学与工程学院',14.792,-3.087,4.566,.341,'dcframe',.019)
    plate(detail,a,'SCHOOL OF MATERIALS SCIENCE AND ENGINEERING',14.802,-3.088,4.218,.116,'dcframe2',.009)
    block(b,a,18.12,-1.41,22.1,7.424,.069,.126,'facfloor')
    block(b,a,17.98,1.674,23.32,3.144,4.963,.24,'dcfoam')
    for k in range(18):
        block(detail,a,7.552+k*1.252,-1.347,1.241,7.42,.181,.018,'facfloor2')
    if HI:
        for j in [0,1,2,3]:
            block(detail,a,17.872,-5.304-.314*j,21.71,.32,.035,.142-.033*j,'facstone')

def north(b,detail):
    g=dc.poly((-65.393,65.177),(-55.69,47.19),(21.392,45.812),(13.656,63.229))
    shell(b,g.buffer(-1.32,join_style=2),.164,4.791,1,'facgray','curtain',2.166,68111)
    b.solid(g.buffer(-1.08,join_style=2),4.91,roof-4.97,'facgray')
    b.solid(g,4.793,.381,'faclimestone')
    trim(b,g,roof,dc.t)
    for p,q in edges(g,2.3):
        l=dist(p,q)
        if l>40:
            t=Axis(p,angle(p,q))
            ribbons(b,detail,t,l,seed=72359)
            for j in range(10):
                block(b,t,(j+.5)*l/10,1.014,.692,.751,.113,4.741,'faclimestone')
        else:
            b.band(p,q,1.441,4.885,H-4.885,'facstone',.074,-.626)
            t=Axis(p,angle(p,q))
            for i in range(4):
                x=l*.257+1.833*i
                block(b,t,x,-.133,.51,.139,9.124,14.35,'facglass8')
                block(b,t,x,-.333,.531,.522,9.124,.179,'facstone')
    g=dc.poly((11.518,13.973),(20.218,13.931),(22.467,46.445),(12.63,47.119))
    shell(b,g,4.584,13.517,3,'facstone','curtain',2.355,8125)
    cap(b,g,18.374,.4,.224,'facstone','tar')
    for yy in [16.31,24.93,33.19,41.32]:
        for x in [13.688,18.739]:block(b,dc,x,yy,.749,.774,.113,4.796,'faclimestone')
    # West gallery. Meeting room is a representative interior, see schools.py.
    g=dc.r(-26.732,31.254,12.345,34.579)
    b.solid(g,4.416,.588,'facgray','facfloor')
    for sgn in [-1,1]:
        x=-26.732+5.753*sgn
        t=Axis(dc(x,14.43),dc.t+pi/2)
        tinted(b,t,0,33.822,0,4.957,4.338,21,'dcskyglass')
        block(b,dc,x,31.244,.332,33.958,4.941,.661,'facstone')
        for y in np.arange(16.714,47.239,7.36):block(b,dc,x,y,.587,.58,.124,4.425,'facgray')
    b.solid(g,9.326,.412,'facsteel','facglass5')
    for j in range(21):
        block(b,dc,-26.721,14.459+1.642*j,12.391,.11,9.741,.077,'facsteel')
    for x,y in [(-20,6.),(17.,4.088),(34.,6.147),(-46.749,56.981),(-27.161,56.772),(-6.451,56.486),(9.446,54.465)]:
        block(b,dc,x,y,7.591,3.936,roof+.015,1.164,'facgray')
        for j in range(3):vent(detail,dc(x-2.583+j*2.587,y),dc.t+pi/2,roof+1.177,3.579,1.835,1.222)
    # Two insulated pipes between each of the service modules on the front roof.
    for x,y,r,t in [(-19.7,6.18,16.912,4.61),(-27.,56.82,9.26,54.17)]:
        for k in range(2):
            detail.rod(dc(x,y+k*.436,roof+.481),dc(r,t+k*.436,roof+.481),.127,'dcmetal',12)
        for j in range(12):
            block(detail,dc,x+(r-x)*(j+.5)/12,y+(t-y)*(j+.5)/12+.2,.184,1.14,roof+.02,.343,'facgranite')

def lobby(b,group):
    # D4 shows a pale display wall. At the 2024 employment fair a dark
    # slate surface was visible. The temporary exhibition graphics are omitted.
    x,y=19.38,10.22
    block(b,a,x,y,23.13,16.16,.117,.1,'facfloor')
    block(b,a,x,10.06,23.12,16.83,9.636,.312,'dcfoam')
    # Mezzanine at the end and along the inner side.
    floor=a.r(x,y,23.13,16.206)-a.r(23.16,7.727,18.013,12.44)
    b.solid(floor,4.447,.536,'dcfoam','facfloor2')
    block(b,a,7.89,y,.225,16.328,.16,9.605,'dcfoam')
    block(b,a,30.802,y,.316,16.189,.16,9.565,'dcwall')
    # Two-storey windows along the long axis and entrance.
    for lo,hi in [(7.927,13.912),(22.136,30.777)]:
        tinted(b,a,lo,hi,2.257,.194,4.438,round((hi-lo)/1.543))
        block(b,a,(lo+hi)/2,2.25,hi-lo,.115,3.04,.077,'dcpost')
    for lo,hi in [(13.977,17.99),(18.037,22.085)]:
        tinted(b,a,lo,hi,2.266,.186,2.832,4)
        for xx in [(lo+hi)/2-.137,(lo+hi)/2+.137]:
            for j in [1.005,1.808]:
                b.rod(a(xx,2.173,j),a(xx,2.087,j),.017,'dcmetal',10)
            b.rod(a(xx,2.084,1.005),a(xx,2.084,1.808),.019,'dcmetal',12)
        tinted(b,a,lo,hi,2.251,3.046,.831,4)
    block(b,a,18.083,2.286,8.182,.17,3.839,1.137,'dcframe2')
    for y1 in (2.038,18.19):
        for j in range(12):
            block(b,a,8.161+2.03*j,y1,.112,.189,.207,4.734,'dcframe')
    for lo,hi in [(7.927,16.368),(21.37,30.777)]:
        tinted(b,a,lo,hi,18.13,.206,4.283,5)
    tinted(b,a,7.931,30.756,18.163,5.122,4.494,13)
    tinted(b,a,16.397,21.354,18.16,.21,3.24,4)
    block(b,a,18.874,18.15,5.13,.275,3.44,1.218,'dcwall')
    block(b,a,x,18.151,23.013,.49,4.546,.677,'dcfoam')
    # Diagonal architectural ribs, brushed metal channels and luminaires.
    for j in range(5):
        xx=10.062+j*4.792
        lo=[a(xx+sx,15.917+sy,.217) for sx,sy in [(-.348,-.239),(.348,-.239),(.348,.239),(-.348,.239)]]
        hi=[a(xx+sx+.99,15.917+sy,4.464) for sx,sy in [(-.348,-.239),(.348,-.239),(.348,.239),(-.348,.239)]]
        prism(b,lo,hi,'dcfoam')
    balustrade(b,a(14.154,2.646),a(14.154,13.916),4.98,1.048,'silver',1.84)
    balustrade(b,a(14.154,13.934),a(30.52,13.934),4.98,1.048,'silver',1.73)
    for xx in (14.024,30.55):
        block(b,a,xx,8.45,.262,11.08,4.652,.573,'dcfoam')
    for j in range(10):
        xx=14.936+1.585*j
        block(b,a,xx,8.085,.125,11.532,9.367,.278,'dcwall')
        for yy in [4.56,8.082,11.62]:
            b.cyl(a(xx,yy),.103,9.293,.084,'dcframe',14)
            b.cyl(a(xx,yy),.081,9.276,.021,'dcled',14)
    wall=Axis(a(30.583,8.373),a.t-pi/2)
    for i in range(7):
        block(b,wall,(i-3)*1.703,0.,1.697,.134,.226,9.256,'dcslab')
    block(b,wall,.077,-.196,7.94,.261,2.396,4.339,'dcseal')
    block(b,wall,.077,-.331,7.681,.022,2.522,4.084,'dcscreen')
    for x in [-4.371,4.523]:
        block(b,wall,x,-.189,.397,.391,5.73,.723,'dcseal')
        b.rod(wall(x,-.389,6.13),wall(x,-.407,6.13),.146,'dcbolt',20)
    plate(b,wall,'材料科学与工程学院',.092,-.354,4.967,.632,'dcletter')
    plate(b,wall,'SCHOOL OF MATERIALS SCIENCE AND ENGINEERING',.088,-.353,4.202,.167,'dcfoam')
    block(b,wall,.076,-.358,3.493,.019,3.83,.022,'dcbrass')
    # Geometric lattice on the generic screen. No people or dated event artwork.
    for j in range(5):
        for i in range(4):
            x=-3.532+.16*i+.045*(j%2)
            z=2.844+j*.153
            b.rod(wall(x,-.355,z),wall(x,-.364,z),.028,'dcaqua',10)
    # Small reception desk, slatted front and books behind.
    block(b,a,28.974,13.4,1.137,3.732,.23,.899,'dcwood')
    block(b,a,28.938,13.4,1.366,3.939,1.113,.071,'dcfoam')
    for k in range(53):block(b,a,28.393,11.602+.0687*k,.059,.033,.311,.783,'dcbrass')
    block(b,a,28.937,13.606,.311,.489,1.186,.05,'dcbolt')
    block(b,a,28.949,13.633,.083,.076,1.204,.243,'dcseal')
    block(b,a,28.898,13.602,.087,.654,1.355,.367,'dcseal')
    block(b,a,28.85,13.602,.016,.624,1.372,.341,'dcscreen')
    # Broad stepped platform to the mezzanine. Clear the stairwell cut-out.
    for k in range(25):
        block(b,a,15.775,5.788+.322*k,2.638,.329,.212+k*.19,.19,'facfloor2')
        block(b,a,15.775,5.634+.322*k,2.64,.024,.386+k*.19,.022,'dcmetal')
    for xx in (14.49,17.06):
        b.rod(a(xx,5.69,1.336),a(xx,13.853,6.085),.038,'silver',12)
        for j in range(9):
            b.rod(a(xx,5.83+j*.966,.396+.57*j),a(xx,5.83+j*.966,1.407+.57*j),.018,'silver',8)
    # Partitions and an archive of bound volumes beneath the gallery.
    block(b,a,8.24,10.637,.587,11.258,.221,2.749,'dcwood')
    rng=random.Random(8710)
    for j in range(5):
        z=.418+.461*j
        block(b,a,8.492,10.637,.464,10.963,z,.032,'dcwalnut')
        for k in range(3):
            yy=5.28+3.705*k
            block(b,a,8.584,yy+1.62,.029,3.34,z+.028,.379,'dcseal')
            for i in range(17):
                y=yy+i*.174
                block(b,a,8.599,y,.166,.164,z+.03,rng.uniform(.217,.372),
                      rng.choice(['dcbook','dcbrick','dcjade','dccover','dcpage']))
    # A dark stone floor broken into large square tiles.
    for j in range(13):
        block(b,a,19.333,2.49+1.262*j,22.54,.008,.214,.007,'dcframe2')
    for j in range(17):
        block(b,a,8.29+j*1.381,10.13,.008,15.56,.214,.007,'dcframe2')
    for j in range(6):
        for xx in (10.227,12.867):
            b.cyl(a(xx,3.69+j*2.515),.113,4.413,.041,'dcframe',12)
            b.cyl(a(xx,3.69+j*2.515),.083,4.406,.022,'dcled',12)

# A glazed oval and its upper room. Height and footprint are based on the
# displacement of the ellipse in the aerial images. The choice of this volume
# for the second-floor lecture theatre is a spatial hypothesis.
oval=Axis(dc(-10.268,30.398),dc.t)
rx,ry=6.49,8.61
level=5.037
def curve(theta,r=0.):return oval((rx+r)*sin(theta),-(ry+r)*cos(theta))
def ellipse(r=0.):return Polygon([curve(j*pi/48,r)for j in range(96)])
def curtain(b):
    g=ellipse()
    b.solid(g.buffer(1.022),.157,.067,'facfloor2')
    b.solid(g,.215,.069,'facfloor')
    b.solid(g,4.644,level-4.644,'dcfoam','dcwalnut')
    b.solid(ellipse(.135),11.437,.337,'dcmetal','tar')
    parapet(b,ellipse(.112),11.764,.269,.178,'dcrail')
    rooftop_grid(b,g,11.779,dc.t,2.841)
    block(b,oval,0.,-.193,4.644,5.383,11.794,1.323,'facstone')
    for x in (-2.31,0.,2.31):vent(b,oval(x,-4.153),dc.t,11.794,1.931,1.057,1.108)
    # Slim exterior sunshade, with gaps aligned to the tall side windows.
    for k in range(96):
        p,q=curve(k*pi/48),curve((k+1)*pi/48)
        b.band(p,q,.19,4.328,.779,'dcframe',.014)
        b.band(p,q,.184,10.81,.653,'dcrail',.019)
        if 46<=k<50:
            b.band(p,q,.128,5.218,1.528,'dcframe2',.017)
            b.band(p,q,.137,9.018,1.761,'facglass2',.017)
        elif 12<=k<36 and k%6 in (1,2,3):
            b.face([(*p,5.1),(*q,5.1),(*q,10.886),(*p,10.886)],'dcskyglass')
        else:b.band(p,q,.055,5.406,5.385,'facglass2',.013,.042)
        for z in (5.134,8.341,10.719):
            if 46<=k<50 and z==8.341:continue
            b.band(p,q,.23,z,.096,'dcmetal',.016)
        if 3<=k<93:
            b.band(p,q,.093,.281,.337,'facgranite',.019)
            b.band(p,q,.11,3.628,.056,'dcframe',.018)
            p0,q0=curve(k*pi/48,-.043),curve((k+1)*pi/48,-.043)
            b.face([(*p0,.533),(*q0,.533),(*q0,4.426),(*p0,4.426)],'dcskyglass')
        if k%2:
            b.cyl(p,.048,.264,6.439 if k in (47,49) else 11.193,'dcframe',9)
        b.band(p,q,.168,11.021,.494,'dcframe2',.017)
    # Glazed connector to the main entrance and landing. Close openings at
    # ground level with paired glass doors, leaving a walkable threshold.
    for k in [-1,1]:
        t=Axis(oval(1.735*k,-14.682),oval.t+pi/2)
        tinted(b,t,0.,6.541,0.,.263,4.408,5)
        block(b,oval,k*1.735,-11.487,.092,6.411,3.436,.12,'dcmetal')
    block(b,oval,0.,-11.552,3.482,6.413,.144,.13,'facfloor')
    block(b,oval,0.,-11.552,3.821,6.468,4.343,.363,'dcpost')
    block(b,oval,0.,-11.552,3.744,6.477,4.713,.278,'dcstone')
    for j in (-1,1):balustrade(b,oval(1.815*j,-14.655),oval(1.815*j,-8.466),4.978,.966,'dcmetal',1.416)

def bead(b,pt,r,m):
    # Share adjacent rings so a close view has a continuous surface normal.
    x,y,z=pt
    n=24;h=13
    ps=[(x,y,z-r)]
    for j in range(1,h):
        th=j*pi/h
        ps.extend((x+r*sin(th)*cos(2*pi*k/n),y+r*sin(th)*sin(2*pi*k/n),z-r*cos(th)) for k in range(n))
    ps.append((x,y,z+r))
    def at(j,k):return 1+(j-1)*n+k%n
    fs=[]
    for k in range(n):
        fs.append((0,at(1,k+1),at(1,k)))
        for j in range(1,h-1):
            fs.append((at(j,k),at(j,k+1),at(j+1,k+1),at(j+1,k)))
        fs.append((at(h-1,k),at(h-1,k+1),len(ps)-1))
    b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
    b.batch(ps,fs,m)

def exhibition(b):
    t=oval
    # Curved perforated aluminium panels. The page-like panels use abstract
    # linework and geometric samples, not extracts from the exhibit boards.
    for j in range(22):
        l=(j-11)*pi/16;q=(j-10)*pi/16
        def loc(angle,r,z):return t(r*sin(angle),.41-r*cos(angle),z)
        def panel(r,z0,z1,off,mat):
            b.face([loc(l+off,r,z0),loc(q-off,r,z0),loc(q-off,r,z1),loc(l+off,r,z1)],mat)
        panel(3.168,.279,3.378,.002,'dcpanel')
        panel(3.133,.33,3.395,0.,'dcbolt')
        panel(3.19,.303,.413,.002,'dcmetal')
        panel(3.187,3.248,3.366,.002,'dcled')
        t0=Axis(loc((l+q)/2,3.176,0.)[:2],t.t+(l+q)/2)
        for k in range(4):
            block(b,t0,0,0,.591,.007,.518+k*.072,.014,'dcborder')
        if j%4==0:
            block(b,t0,0.,-.025,.548,.037,.816,1.948,'dcbrick')
            for k in range(9):
                block(b,t0,0.,-.054,.262,.013,1.161+k*.15,.017,'dcpage')
        else:
            block(b,t0,0.,-.02,.554,.037,.897,1.828,'dcfoam')
            block(b,t0,0.,-.048,.322,.016,2.498,.06,'dcseal')
            for k in range(16):
                block(b,t0,-.006,-.047,.41 if k%5 else .312,.008,1.051+k*.069,.008,'dcbook')
            block(b,t0,0,-.046,.36,.012,2.169,.213,['dccover','dcjade','dcbook'][j%3])
    for j in range(16):
        angle=(j-7.5)*pi/12
        u=Axis(t(4.9*sin(angle),.41-4.9*cos(angle)),t.t+angle)
        b.rod(u(0,0,4.54),u(0,.206,4.207),.084,'dcseal',10)
        b.rod(u(0,.205,4.208),u(0,.218,4.188),.066,'dcled',10)
    # Mineral samples on a low display stand with a transparent vitrine.
    u=Axis(t(.148,-5.462),t.t)
    block(b,u,0,0,2.416,.787,.271,.68,'dcpost')
    block(b,u,0,0,2.476,.841,.945,.068,'dcplinth')
    for j in (-1.,1.):
        pane(b,u,0,j*.397,2.385,1.015,.598,'dcskyglass')
        e=Axis(u(1.184*j,0),u.t+pi/2)
        pane(b,e,0,0,.783,1.015,.598,'dcskyglass')
        for d in (-1.,1.):block(b,u,j*1.178,d*.391,.021,.021,1.016,.616,'silver')
    b.plane(u.r(0,0,2.397,.809),1.614,'dcskyglass')
    # Ball-and-stick unit cell of sodium chloride. Opposite corners alternate.
    def node(i,j,k):return u(-.82+i*.138,(j-1.5)*.138,1.056+k*.138)
    for i in range(4):
        for j in range(4):
            for k in range(4):
                pt=node(i,j,k);odd=(i+j+k)%2
                r=.029 if odd else .046
                bead(b,pt,r,'dcpearl' if odd else 'dcgem')
                for d,e,g in [(1,0,0),(0,1,0),(0,0,1)]:
                    if max(i+d,j+e,k+g)<4:b.rod(pt,node(i+d,j+e,k+g),.006,'silver',8)
    for j in range(6):
        x=.062+j*.174
        b.cyl(u(x,.016),.066,1.016,.191+.033*j,['dcwalnut','facstone','dcgray','dcbrass','dcclay','silver'][j],24)
    plate(b,u,'NaCl',-.627,-.404,.806,.073,'dcink',.003)

def chair(b,t,z):
    # Rounded backs follow four horizontal cross sections. The padded
    # upholstered seat tapers towards the front edge above a pivoting frame.
    def back(zz,width,th,y,soft=0):
        return [t(width*x,y+th*o+soft*x*x,z+zz) for x,o in [(-1.,-.62),(-.92,-1.),(.92,-1.),(1.,-.62),(1.,.62),(.92,1.),(-.92,1.),(-1.,.62)]]
    levels=[(.364,.208,.043,-.221),(.53,.249,.067,-.206),(.923,.256,.073,-.154),(1.064,.229,.067,-.142),(1.102,.177,.049,-.136)]
    # Seats face local -y. Backrests rake outwards.
    for i in range(len(levels)-1):
        lo,hi=levels[i:i+2]
        def row(v):return back(v[0],v[1],v[2],v[3]+.403,-.027)
        p,q=row(lo),row(hi)
        m='dcblue' if i==0 else 'dcplush'
        if i==0:b.face(p[::-1],m)
        if i==3:b.face(q,m)
        for j in range(len(p)):
            b.face([p[j-1],p[j],q[j],q[j-1]],m)
    # Narrow welt at the sides of each upholstered back.
    for sign in (-1,1):
        for i in (0,1,2,3):
            low,high=levels[i:i+2]
            def edge(v):return t(sign*v[1]*.976,v[3]+.375-v[2]*.774,z+v[0])
            b.rod(edge(low),edge(high),.0042,'dcpiping',5)
    for k in range(2):
        x=(-1 if k==0 else 1)*.264
        def grip(h,r):
            return [t(x+r*cos(k*pi/6),y+r*sin(k*pi/6),z+h) for y,k0 in [(-.21,6),(.204,0)] for k in range(k0,k0+7)]
        prism(b,grip(.56,.021),grip(.574,.028),'dcpad')
        prism(b,grip(.574,.028),grip(.616,.028),'dcgrip')
        prism(b,grip(.616,.028),grip(.628,.0224),'dcgrip')
        block(b,t,x,-.024,.047,.313,z+.524,.042,'dcpad')
        block(b,t,x,.071,.046,.086,z+.158,.423,'dcseal')
        block(b,t,x,.047,.069,.413,z+.011,.051,'dcbolt')
        b.rod(t(x-.024,.045,z+.342),t(x+.024,.045,z+.342),.038,'dcmetal',10)
        block(b,t,x,.097,.036,.086,z+.051,.136,'dcseal')
        for s0 in (-.114,.224):b.cyl(t(x,s0),.011,z+.062,.006,'dcmetal',8)
    block(b,t,0.,.058,.547,.108,z+.296,.071,'dcseal')
    for x in [-.231,.231]:
        block(b,t,x,.031,.051,.34,z+.305,.061,'dcbolt')
        b.rod(t(x,.092,z+.311),t(x,.196,z+.469),.026,'dcseal',8)
    prism(b,back(.334,.217,.198,-.017),back(.401,.239,.217,-.019),'dcseat')
    prism(b,back(.401,.239,.217,-.019),back(.432,.235,.222,-.021),'dcblue')
    prism(b,back(.432,.235,.222,-.021),back(.465,.216,.21,-.023),'dcplush')
    for x in (-.177,.177):
        b.rod(t(x,-.213,z+.463),t(x,.173,z+.463),.003,'dcpiping',5)
    block(b,t,0.,-.246,.436,.025,z+.406,.014,'dcpiping')
    for x in [-.184,.184]:
        b.rod(t(x,.213,z+.507),t(x,.293,z+.988),.015,'dcshadow',6)

def lights_at(room,ax,items):
    old=room.a
    room.a=ax
    for item in items:room.lamp(*item)
    room.a=old

def theatre(b):
    # The blue seats, tall windows and ceiling baffles are visible in D10.
    # Rows narrow at the back to leave a continuous aisle in the oval.
    t=oval
    for k in range(96):
        theta0=k*pi/48;theta1=(k+1)*pi/48
        p,q=curve(theta0,-.205),curve(theta1,-.205)
        if 46<=k<50:
            b.band(p,q,.132,level,1.646,'dcfelt',.02)
            b.band(p,q,.132,9.046,2.221,'dcfelt',.02)
        elif 12<=k<36 and k%6 in (1,2,3):
            b.band(p,q,.12,level,1.861,'dcfelt',.012)
            b.band(p,q,.12,10.015,1.209,'dcfelt',.012)
            if k%6!=2:b.band(p,q,.135,8.271,.058,'dcmetal',.008)
            b.band(p,q,.182,6.816,.157,'dcpost',.007)
            b.band(p,q,.214,9.806,.281,'dcfoam',.007)
            # An open roller shade. Tall, thin glass spans must remain transparent.
            b.band(p,q,.036,9.458,(k//6%2)*.259+.342,'dcwall',.012,-.1)
        else:
            b.band(p,q,.132,level,6.219,'dcfelt',.02)
        if k%3==0 and k!=48:b.cyl(p,.058,level,6.101,'dcwall',8)
        if k in (18,31,63,77):
            u=Axis(curve(theta0,-.42),t.t+theta0+pi)
            block(b,u,0.,0.,.423,.354,8.742,.659,'dcseal')
            for z,r in [(8.919,.112),(9.203,.061)]:
                b.rod(u(0.,-.172,z),u(0.,-.197,z),r,'dcbolt',16)
    # Full stage width, return walls and the dark reveal around the LED panel.
    block(b,t,0.,-4.53,8.57,2.742,level,.157,'dcwood')
    block(b,t,0.,-5.944,8.446,.294,level,5.562,'dcwalnut')
    for side in (-1,1):
        block(b,t,4.173*side,-4.923,.243,2.268,level,5.597,'dcwalnut2')
        for k in range(16):
            block(b,t,4.041*side,-5.806+k*.132,.044,.126,level+.157,5.423,'dcwood' if k%3 else 'dcwalnut')
        for x,y in [(3.758,-5.49),(4.482,-3.746)]:
            block(b,t,x*side,y,.254,.236,9.044,.481,'dcseal')
    block(b,t,0,-5.072,8.236,2.11,10.016,.576,'dcwalnut')
    for k in range(40):
        block(b,t,0,-4.042-.052*k,8.167,.041,9.968,.067,'dcwood')
    for k in range(25):
        block(b,t,0.,-5.769,8.034,.108,5.235+.188*k,.182,'dcwood' if k%5 else 'dcwalnut2')
    block(b,t,0,-5.646,6.827,.184,6.04,3.778,'dcseal')
    block(b,t,0,-5.534,6.62,.043,6.139,3.566,'dcscreen')
    # Simple lattice graphic, lettered for an empty room.
    plate(b,t,'材料科学与工程学院',0.,-5.495,8.246,.441,'dcletter',.004,True)
    plate(b,t,'SCHOOL OF MATERIALS SCIENCE AND ENGINEERING',0.,-5.492,7.762,.109,'dcfoam',.003,True)
    block(b,t,0.,-5.493,2.961,.006,7.428,.018,'dcbrass')
    for i in range(18):
        for j in range(3):
            x=(i-8.5)*.35;z=6.336+j*.123+.158*(1+sin(i*.36+j*.535))
            b.rod(t(x,-5.509,z),t(x,-5.487,z),.019+j*.003,'dcaqua',9)
    for k in [-2.584,0.,2.584]:
        b.cyl(t(k,-4.662),.093,9.928,.116,'dcled',16)
    # Lectern, reading surface, gooseneck and brass motif.
    block(b,t,2.795,-3.775,.756,.51,5.197,.073,'dcwalnut')
    block(b,t,2.795,-3.775,.592,.448,5.265,1.051,'dcwalnut2')
    block(b,t,2.795,-3.775,.789,.631,6.299,.089,'dcwood')
    block(b,t,2.795,-3.75,.239,.296,6.394,.012,'dcpage')
    for x in [2.522,3.068]:
        b.rod(t(x,-3.609,6.379),t(x,-3.597,6.716),.008,'dcseal',8)
        b.rod(t(x,-3.597,6.716),t(2.795+(x-2.795)*.56,-3.841,6.769),.014,'dcseal',8)
    b.rod(t(2.795,-3.547,5.937),t(2.795,-3.529,5.937),.176,'dcbrass',32)
    b.rod(t(2.795,-3.524,5.937),t(2.795,-3.513,5.937),.158,'dccover',32)
    plate(b,t,'同济',2.795,-3.502,5.946,.123,'dcfoam',.003,True)
    # Staggered seats. Keep the two aisles lower than the chair platforms.
    for row,count in enumerate([15,16,15,16,15,16,15,14,13,12,9]):
        y=-1.968+row*.82
        z=level+.154*row
        wide=rx*sqrt(1.-((abs(y)+.402)/ry)**2)-.083
        if row:
            block(b,t,0,y,2*wide-.967,.824,level-.016,z-level+.016,'dcstone')
        block(b,t,0,y,2*wide-.974,.821,z,.027,'dcwalnut')
        for sign in (-1,1):
            block(b,t,(wide-.331)*sign,y,.663,.813,level-.012,z-level+.043,'facfloor')
            block(b,t,(wide-.331)*sign,y-.399,.651,.019,z+.019,.023,'dcbrass')
        for j in range(count):
            x=(j-(count-1)/2)*.592
            chair(b,Axis(t(x,y),t.t+.026*x),z+.031)
    # Rear landing aligned with the upper bridge from the north wing.
    corridor=ellipse(-.19).intersection(t.r(0.,7.718,8.661,2.167))
    b.solid(corridor,level-.026,1.743,'dcstone','dcwalnut')
    for sign in [-1,1]:
        block(b,t,sign*.421,8.177,.837,.138,6.752,2.278,'dcwood')
        block(b,t,sign*.421,8.096,.764,.041,6.797,2.161,'dcwalnut2')
        block(b,t,sign*.421,8.063,.411,.034,7.825,.917,'dcbook')
        block(b,t,sign*.105,8.03,.031,.042,7.564,.403,'dcbrass')
    block(b,t,0.,8.155,2.417,.244,9.007,.113,'dcwalnut')
    for x in [-.931,.931]:
        block(b,t,x,8.285,.184,.392,6.746,2.301,'dcwalnut')
        block(b,t,x*.117,8.344,.034,.059,7.561,.386,'dcbrass')
    # Ceiling coffers and light bridge.
    b.solid(ellipse(-.022),11.093,.357,'dcfoam')
    for j in range(17):
        y=-3.279+j*.574
        span=6.859-.023*y*y
        block(b,t,0.,y,span,.278,10.773+(j%3)*.043,.326,'dcwall' if j%3 else 'dcfoam')
    for x in (-3.661,3.661):
        block(b,t,x,.647,.397,10.317,10.513,.592,'dcfoam')
        block(b,t,x*.937,.651,.053,10.219,10.684,.081,'dcled')
    for j in range(4):
        block(b,t,0.,-3.84+j*3.173,7.17,.077,10.922,.171,'dcled')
    b.rod(t(0.,2.43,8.975),t(0.,2.43,10.932),.037,'dcframe2',12)
    block(b,t,0.,2.43,.304,.218,8.938,.171,'dcseal')
    b.rod(t(0,2.317,9.011),t(0,2.26,9.011),.056,'dcframe',14)
    b.rod(t(-2.931,-1.497,10.495),t(2.931,-1.497,10.495),.032,'dcmetal',10)
    for j in range(6):
        x=-2.464+j*.981
        b.rod(t(x,-1.501,10.509),t(x,-1.696,10.251),.103,'dcframe2',14)
        b.rod(t(x,-1.696,10.251),t(x,-1.706,10.229),.083,'dcled',14)

def court(b,detail):
    block(b,dc,-16.372,30.97,43.164,31.492,.008,.119,'facfloor2')
    block(b,dc,-10.37,30.397,20.663,29.916,.127,.017,'lawn')
    block(b,dc,5.669,30.472,9.918,31.183,.122,.094,'lawn')
    hedge([dc(6.33,17.394),dc(6.33,44.221)],2.179,1.044,'holly',.221)
    for x in [-21.81,1.1]:
        block(b,dc,x,30.411,2.36,31.162,.134,.067,'facfloor2')
    for x in [-1.91,-18.531]:
        block(b,dc,x,30.472,4.933,3.408,.128,.078,'facfloor2')
    curtain(b)
    # Steps take up the rake of the auditorium behind the back row.
    for y1,y2 in [(38.82,46.932)]:
        block(b,dc,-10.267,(y1+y2)/2,3.941,y2-y1,4.676,.346,'facstone')
        for sign in (-1,1):
            x=-10.267+sign*1.914
            balustrade(detail,dc(x,y1),dc(x,y2),5.022,1.088,'silver',1.61)
    t=oval
    block(b,t,0.,9.077,2.856,1.864,5.018,1.735,'facstone')
    for x in [-1.303,1.303]:
        balustrade(detail,t(x,8.431),t(x,10.004),6.753,1.084,'silver',1.)
        detail.rod(t(x,9.994,7.821),t(x,13.387,6.109),.041,'silver',10)
    for j in range(11):
        z=5.022+(10-j)*1.731/11
        block(b,t,0.,10.157+j*.307,2.843,.308,5.011,z-5.009,'facstone')
        block(detail,t,0.,10.267+j*.307,2.821,.047,z+.003,.009,'dcrail')
        if j%2==0:
            for x in [-1.303,1.303]:block(detail,t,x,10.124+j*.307,.041,.041,z,1.141,'silver')

def forecourt(b,detail):
    x,y,theta,l,h,base=s['sign']
    t=Axis(a(x,y),a.t+theta)
    block(b,t,0.,.0,l-.157,.293,.118,base-.116,'dcseal')
    block(b,t,0.,.0,l,.294,base,h,'dcsign')
    block(detail,t,0.,-.149,l-.047,.012,base+.021,h-.042,'dcgray')
    block(detail,t,0.,-.126,l,.05,base+h-.032,.034,'dcmetal')
    plate(detail,t,'同 济 大 学',-1.024,-.163,1.504,.206,'dcink',.005)
    plate(detail,t,'TONGJI UNIVERSITY',-1.021,-.164,1.301,.094,'dcink',.003)
    plate(detail,t,'材料科学与工程学院',.839,-.164,1.069,.235,'dcink',.008)
    plate(detail,t,'SCHOOL OF MATERIALS SCIENCE AND ENGINEERING',.84,-.164,.891,.091,'dcink',.003)
    # Circular inlay beside the two type sizes on the metal panel.
    for radius,mat,d in [(.149,'dcbook',.161),(.137,'dcgray',.165),(.112,'dcbook',.169),(.101,'dcgray',.173)]:
        detail.rod(t(-1.881,-.153,1.429),t(-1.881,-d,1.429),radius,mat,36)
    detail.rod(t(-1.934,-.181,1.359),t(-1.835,-.181,1.504),.017,'dcbook',10)
    # Cut curbs and low purple hedges on either side, leaving the centre open.
    block(b,t,0.,-1.584,9.643,4.993,.092,.026,'dcstone')
    for j in range(12):
        for k in range(7):
            block(detail,t,(j-5.5)*.799,-3.717+k*.71,.792,.703,.117,.01,'facfloor2' if (j+3*k)%7 else 'dcgray')
    block(detail,t,0.,-4.117,9.648,.173,.108,.014,'dccavity')
    for i in range(166):
        block(detail,t,(i-82.5)*.058,-4.116,.035,.164,.121,.008,'dcrail')
    detail.cyl(t(-2.031,-2.129),.369,.119,.019,'dcframe2',36)
    detail.cyl(t(-2.031,-2.129),.307,.135,.01,'dcrail',36)
    for j in range(9):
        x=(j-4)*.056
        block(detail,t,-2.031+x,-2.129,.025,1.91*sqrt(.283**2-x*x),.142,.007,'dcframe2')
    block(b,t,0.,-.433,7.071,2.68,.111,.018,'facfloor2')
    block(b,t,0.,.21,5.725,1.485,.112,.124,'dcplinth')
    block(b,t,0.,.21,5.553,1.34,.226,.032,'asoil')
    for sign in [-1,1]:
        q=t(sign*1.517,-.21);r=t(sign*2.866,-.21)
        hedge([q,r],.662,.42,'wine',.26)
        hedge([t(sign*2.246,.518),t(sign*4.427,.518)],1.31,.944,'purple',.114)
    for j in range(5):
        x=-.62+j*.314
        detail.rod(t(x,-.317,.24),t(x,-.314,.467),.009,'dcmetal',7)
        for k in range(7):
            u=k*2.39+.42*j
            detail.rod(t(x,-.309,.317+.017*k),t(x+.065*cos(u),-.31+.078*sin(u),.477+.014*k),.018,'dcjade',6,.004)
    for l,r,y,h in [(-9.13,-3.53,-5.906,.86),(-1.283,3.274,-4.146,.99),(-9.,-3.771,-14.971,.81),(-8.947,-3.818,-16.193,.837)]:
        block(b,entry,(l+r)*.5,y,r-l+.053,1.428,.033,.129,'dcstone')
        hedge([entry(l,y),entry(r,y)],1.329,h,'purple',.168)
    # Slender lights in the paved verge in the G1 photograph.
    for i,(x,y,h) in enumerate([(12.82,-22.849,9.531),(13.714,-22.11,4.147)]):
        t=Axis(entry(x,y),entry.t+.129)
        b.cyl(t(0.,0.),.153,.064,.192,'dcplinth',16)
        b.cyl(t(0.,0.),.086,.205,h,'dcrail',14,.056)
        detail.cyl(t(0.,0.),.121,.167,.296,'dcframe',14,.094)
        if not i:
            detail.rod(t(0.,0.,h),t(-1.241,.073,h+.346),.047,'dcrail',12)
            block(detail,t,-1.113,.073,.67,.318,h+.349,.107,'dcframe')
            block(detail,t,-1.113,.074,.546,.273,h+.332,.02,'dcled')
        else:
            detail.rod(t(-.471,0.,h),t(.471,0.,h),.033,'dcrail',10)
            for xx in [-.374,-.138,.138,.374]:
                detail.rod(t(xx,.033,h+.053),t(xx,-.144,h+.019),.073,'dcmetal',10)
                detail.rod(t(xx,-.142,h+.02),t(xx,-.151,h+.014),.056,'dcseal',10)

def building(room):
    b=room.b;group=room.group
    detail=Body('德才馆 · 窗扇与石材分缝',group)
    portal(b,detail,group)
    north(b,detail)
    court(b,detail)
    forecourt(b,detail)
    for k in range(3):room.grow(1.967,20.364+9.143*k,.218,4.886,14+k,False)
    b.save();detail.save()
    if not HI:return
    interior=Body('德才馆 · 室内门厅',group,{'对照':'D4、D8 和 D9 的入口和门厅，展板为示意。'})
    lobby(interior,group)
    interior.save()
    samples=Body('德才馆 · 室内展廊',group,{'说明':'D4 的弧形陈列。晶格教具与试样为沙盘创作。'})
    exhibition(samples);samples.save()
    seats=Body('德才馆 · 室内报告厅',group,{'说明':'参照 D10、D11。二楼报告厅在椭圆体内的位置与座位数量为推测。'})
    theatre(seats);seats.save()
    lights_at(room,a,[(11.,9.,4.26,3.7,7.,460),(22.,8.,8.914,9.,6.,1920),
                      (21.,15.95,4.21,10.,2.8,451),(11.,8.1,8.772,3.6,6.,372)])
    lights_at(room,oval,[(0.,-4.629,3.986,5.,2.78,422),(0.,3.741,4.235,6.,3.1,387),
                         (0.,-3.209,9.817,5.661,2.734,965),(0.,3.266,10.318,6.57,5.321,1498)])
    room.meeting()

def decai_views(cam):
    from mathutils import Matrix,Vector
    for n,tag,depth in [(421,'广场实景对照',62.),(422,'西端石翼',52.),(423,'材料学院院牌',5.623)]:
        data=survey['views'][str(n)]
        eye=Vector(data['eye'])
        rot=Matrix(data['rotation'])
        ob=cam(str(n)+' 德才馆 · '+tag,eye,eye+rot@Vector((0.,0.,-depth)),0,data['lens'])
        if ob:
            ob.rotation_euler=rot.to_euler()
            ob.data.clip_start=.05
            ob.data.shift_x,ob.data.shift_y=data['shift']
            ob['对照']=data['source']
    cam('424 德才馆 · 陶板与开启扇',a(14.412,-3.612,14.624),a(17.113,.485,15.301),0,39.71)
    cam('425 德才馆 · 雨棚下的入口',a(21.388,-11.671,1.611),a(17.137,1.891,2.971),0,22.672)
    cam('426 德才馆 · 入口大厅',a(18.622,4.462,1.836),a(29.612,9.971,3.472),0,18.723)
    cam('427 德才馆 · 弧形展廊',oval(1.874,-7.342,1.752),oval(-.192,-3.54,1.716),0,19.83)
    ob=cam('428 材料展柜 · 晶格模型',oval(.08,-6.633,1.624),oval(-.468,-5.439,1.222),0,37.736)
    if ob:ob.data.clip_start=.023
    cam('429 德才馆 · 二楼报告厅',oval(-.343,7.235,8.124),oval(.083,-4.71,7.209),0,22.614)
    cam('430 报告厅 · 从讲台向后看',oval(-1.83,-5.052,6.766),oval(.42,1.335,6.967),0,18.824)
    ob=cam('431 报告厅 · 木扶手与蓝座椅',oval(4.816,-2.966,6.276),oval(3.226,-1.842,5.754),0,43.875)
    if ob:ob.data.clip_start=.048
    cam('432 德才馆 · 天井与屋顶',dc(-36.871,1.636,52.373),dc(-10.782,30.008,9.676),0,27.134)
