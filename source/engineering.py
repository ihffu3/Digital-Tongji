"""Western campus, directional facades and green roofs.
md: N2 N3 N4 N5 • photos 03–05/12/14/16/17/19/23–25 + drawings 29–31.
zz: Y1 concept views 07–08 crossed with roof traces from S1.
"""
from planted import md,zz,md_lawn,md_site
from facade import *
from scatter import oval
palette("""
mdstone=d7d6d0 mdwhite=ebeae5 mdrib=e2e2de mdsill=bfc1be
mdfilm=a4b7c1 mdglass0=34424e mdglass1=324659 mdglass2=526372 mdglass3=405061 mdglass4=4d5b67
mdal=586068 mdsatin=939799 mdgrey=787e7c mdridge=9b9f9f mdlight=ffedcd
mdgrass=64753c mdgrass2=576938 mdgrass3=7f8a44 mdshale=858881
zzwhite=efeeea zzwall=e1e1db zztrim=d0d4d4 zzcast=d2d2cd zzseat=948d7f
zzroof=8f826c zzlow=635e4d zzgarden=7a6846 zzsoil=695942 zzgreen=4f642f
""")
def panes(b,p,q,low,top,nx,nz=1,mul='trim',frame=.071,depth=.142,tone=0):
    lng=dist(p,q)
    u=Axis(p,angle(p,q));rng=random.Random(round(p[0]*57))
    sw=lng/nx
    if not HI:
        b.band(p,q,.092,low,top-low,'glass')
        return
    dz=(top-low)/nz
    for j in range(nx):
        x=(j+.5)*sw
        for k in range(nz):
            z=low+k*dz
            col='mdglass'+str(rng.choice([0,1,1,2,3,4,3]) if not tone else rng.choice([2,3,4,4]))
            b.block(u(x,0.),sw-.012,.086,z,dz-.008,col,u.t)
            if nz>1 and dz>2.81:
                b.block(u(x,-.018),sw-.021,.07,z+dz-.794,.782,'mdfilm' if tone else 'mdglass3',u.t)
                b.block(u(x,-.056),sw,.049,z+dz-.837,.052,mul,u.t)
        b.block(u(x-.5*sw,0.),frame,depth,low,top-low,mul,u.t)
    b.block(u(lng,0.),frame,depth,low,top-low,mul,u.t)
    for j in range(nz+1):
        b.band(p,q,depth,low+(top-low-frame)*j/nz,frame,mul)
def roof_mech(b,c,l,w,z,t,fan=True):
    b.block(c,l,w,z,.212,'mdal',t)
    b.block(c,l-.14,w-.15,z+.213,.942,'silver',t)
    b.block(c,l-.095,w-.09,z+1.155,.132,'trim',t)
    u=Axis(c,t)
    for k in [-1,1]:
        a=u(0,.5*w*k)
        b.block(a,l-.21,.026,z+.343,.712,'mdal',t)
        for j in range(7):b.block(a,l-.144,.092,z+.397+j*.1,.036,'zinc',t)
    if fan:
        for j in range(max(1,int(l/1.82))):
            p=u((j+.5)*l/max(1,int(l/1.82))-l*.5,-.011)
            r=min(.652,w*.366)
            b.cyl(p,r+.077,z+1.288,.135,'zinc',18)
            b.cyl(p,r,z+1.422,.026,'iron',18)
            for k in range(4):b.block(p,.069,r*1.9,z+1.449,.035,'mdsatin',k*pi/4)
def flue(b,ax,x,y,z,top,r):
    p=ax(x,y)
    b.cyl(p,r,z,top-z,'silver',32)
    b.cyl(p,r*.934,top,.012,'graphite',28)
    b.cyl(p,r*1.024,top-.099,.098,'metal',28)
    if HI:
        for v in np.arange(z+.68,top-.241,2.253):
            b.cyl(p,r+.037,v,.064,'zinc',28)
def screen_slab(b,p,q,z,h,step=.23,side=.033):
    l=dist(p,q);n=max(1,round(h/step))
    b.band(p,q,.194,z,h,'mdgrey')
    if not HI:return
    for i in range(n):
        b.band(p,q,.132,z+i*h/n,h/n*.481,'mdsill',0,.097+side)
    u=Axis(p,angle(p,q))
    for v in np.arange(0,l,.937):
        b.block(u(v,-.101),.016,.129,z,h,'mdal',u.t)
def arch(b):
    # Recessed front face of the open-ended vault and a long upper canopy
    a=md;t=a.t;end=83.23;back=-18.531;centre=-40.518
    y0=-48.42;y1=-32.62
    def segment(x0,x1,y0,y1,lo,top,m):
        b.block(a((x0+x1)/2,(y0+y1)/2),abs(x1-x0),abs(y1-y0),lo,top-lo,m,t)
    def extrude(x0,x1,cross,mat,endmat):
        # Cross section in y,z coordinates, swept toward the main approach
        pts=list(cross.exterior.coords)
        for (y,z),(v,w) in zip(pts,pts[1:]):
            b.face([a(x0,y,z),a(x1,y,z),a(x1,v,w),a(x0,v,w)],mat,abs(z-w)<.49)
        for tri in shp.constrained_delaunay_triangles(cross).geoms:
            if tri.area<1e-6:continue
            uv=list(orient(tri).exterior.coords)[:3]
            b.face([a(x1,y,z) for y,z in uv],endmat)
            b.face([a(x0,y,z) for y,z in reversed(uv)],endmat)
    def cut(r):
        return union([circ((centre,2.165),r,112),box(centre-r,-1.,centre+r,2.17)])
    outer=box(y0,.11,y1,9.287)-cut(6.491)
    extrude(back,end,outer,'mdstone','mdwhite')
    extrude(end-.365,end+.095,box(y0,.101,y1,13.856)-cut(6.499),'mdwhite','mdwhite')
    # Visible end shading, steel roller screen and secondary doorway
    segment(back-33.55,back,y0,y1,.132,9.41,'mdstone')
    segment(back-.04,back+.2,y0+.79,y1-.793,.1,8.021,'mdgrey')
    screen_slab(b,a(back+.211,y0+1.),a(back+.211,y1-1.),.171,7.013)
    for x in [back+2.543,10.46,45.36,end-2.27]:
        for y in [centre-3.18,centre+3.18]:
            b.block(a(x,y),.186,.186,6.527,1.211,'mdlight',t)
    for s in [-1,1]:
        side=centre+s*6.449
        b.block(a((end+back)*.5,side),end-back,.123,.105,1.126,'mdsill',t)
        for v in (.352,1.051):b.block(a((end+back)*.5,side),end-back,.225,v,.053,'zinc',t)
    segment(-52.071,end,y0,y1,9.289,9.746,'mdstone')
    for y in [y0+1.87,y1-1.87]:
        b.block(a(15.628,y),135.205,3.737,13.212,.656,'mdstone',t)
    for x in [-51.61,-19.323,4.232,33.572,82.862]:
        b.block(a(x,centre),.904,15.684,13.221,.644,'mdstone',t)
    for x in [-51.67,-35.02,-21.464,4.21,33.37]:
        for y in [y0+3.472,y1-3.472]:
            b.block(a(x,y),.436,.442,9.64,3.69,'mdstone',t)
    for y in (y0+.211,y1-.214):
        balustrade(b,a(-51.82,y),a(82.86,y),9.746,1.024,'zinc',1.729)
    for x,w in [(-42.8,16.23),(-14.48,10.077),(31.4,12.2)]:
        b.block(a(x,centre),w,8.11,9.746,3.29,'slate',t)
        for s in [-1,1]:
            screen_slab(b,a(x-s*w*.497,centre-s*4.054),a(x+s*w*.497,centre-s*4.054),9.77,3.17)
    for x in [-2.,13.8,15.94,18.08,43.84,45.98,48.12,65.37,67.51,69.65]:
        flue(b,a,x,-40.37,9.752,14.846,.763)
        b.rod(a(x,-40.37,10.771),a(x,-34.73,10.771),.681,'metal',22)
    for x in [-28.449,8.241,24.37,55.41,76.38]:
        b.block(a(x,-40.449),7.996,6.769,9.746,.326,'mdsill',t)
        b.block(a(x,-40.449),7.51,6.249,10.072,.057,'mdgrass',t)
    segment(-52.012,-51.53,y0,y1,9.66,13.82,'mdstone')
    # Front external stairs to the raised hall, two runs with a middle landing
    x=71.163;y=-30.8
    last={}
    for j in range(32):
        xx=x-j*.449-(j>=16)*1.329
        wid=.449+1.329*(j==15)
        top=.167+(j+1)*.192
        b.block(a(xx-wid/2,y),wid+.006,3.251,top-.117,.117,'mdstone',t)
        for s in [-1,1]:
            b.block(a(xx-wid/2,y+s*1.582),.044,.03,top,1.091,'steel',t)
            b.block(a(xx,y+s*1.582),.041,.036,top,1.083,'steel',t)
            p=a(xx-wid*.5,y+s*1.582,top+1.074)
            if j:b.rod(last[s],p,.046,'steel',7)
            last[s]=p
    b.block(a(53.736,-30.747),3.896,3.362,6.129,.182,'mdstone',t)
    for s in [-1,1]:
        for j in range(2):
            first=x-j*8.513
            b.rod(a(first,y+s*1.454,.124+j*3.072),a(first-7.189,y+s*1.454,3.159+j*3.072),.136,'mdsill',5)
    # The stair is adjacent to the outer vault. Its landings meet the glazed short end.

def mdr():
    b=body(1459780532);a=md;t=a.t
    arch(b)
    # 19 m research bar with a recessed blue-glass end and a planted roof
    length=103.82;centre=-22.034
    b.block(a(.59,centre),length,19.41,.132,6.061,'mdstone',t)
    b.block(a(-.021,centre),length-1.34,18.992,6.193,16.899,'mdgrey',t)
    b.block(a(.59,centre),length,19.41,23.092,.908,'mdwhite',t)
    for si in [-1,1]:
        wall=centre+si*9.16
        x=52.43 if si==1 else -51.25
        panes(b,a(x,-22.034-si*8.788),a(x,-22.034+si*8.788),6.174,23.12,15,4,'trim',.081,.232)
        for k in (-1,1):b.block(a(x-.25*si,centre+k*9.251),.641,.913,6.12,17.158,'mdwhite',t)
        for j in range(4):
            low=6.183+4.24*j
            b.block(a(.59,centre+si*9.595),length,.225,low,1.017,'mdwhite',t)
            p=a(si*51.6+.59,centre+si*9.55)
            q=a(-si*51.6+.59,centre+si*9.55)
            panes(b,p,q,low+1.017,low+4.249,58,1,'metal',.117,.232)
            for x1,x2 in [(-51.17,-42.91),(-32.98,-17.812),(-12.33,-4.636),(23.61,32.015)]:
                b.block(a((x1+x2)/2,centre+si*9.62),x2-x1,.229,low+.096,4.195,'mdstone',t)
        if si<0:
            for i in range(6):
                b.block(a(-30.43+15.91*i,-31.62),2.44,.197,.27,3.216,'mdal',t)
    b.block(a(.59,-20.96),101.13,14.622,24.,.041,'mdgrass',t)
    for j in range(41):
        b.block(a(-49.51+j*2.421,-29.845),2.346,1.713,24.,.13,'steel',t)
        b.block(a(-49.51+j*2.421,-29.845),2.235,1.49,24.13,.03,'pv',t)
    # Large laboratory hall on the opposite side of the daylight slot
    floor=a.r(10.64,12.574,83.72,37.29)
    base=a.r(9.11,12.574,80.66,37.29)
    b.solid(base,.13,23.589,'mdstone','metal')
    b.block(a(50.824,18.821),3.352,24.795,.132,23.854,'mdwhite',t)
    b.block(a(50.824,-2.114),3.352,7.906,.132,23.854,'mdwhite',t)
    b.block(a(50.824,4.249),3.352,5.107,6.463,17.52,'mdwhite',t)
    b.block(a(49.931,4.101),1.064,5.419,.133,6.332,'mdal',t)
    for x in (50.76,50.978,51.197):
        b.block(a(x,2.141),.162,.144,.133,6.187,'mdsill',t)
    b.block(a(49.967,4.437),1.5,4.162,.154,5.716,'shadow',t)
    b.block(a(51.329,-4.706),2.449,13.88,6.182,.289,'mdwhite',t)
    for j in range(7):
        y=-2.3+j*4.719
        b.block(a(52.509,y),.018,.013,.193,23.758,'mdsill',t)
    for j in range(14):b.block(a(52.511,12.62),.014,37.034,7.04+j*1.25,.014,'mdsill',t)
    # Tall metal fin panels and horizontal ribs on the long side
    for k in range(8):
        x=-25.854+10.234*k
        b.block(a(x,31.369),10.124,.334,.144,23.324,'mdstone',t)
        for j in range(96):
            b.block(a(x,31.567),10.154,.087,.869+j*.232,.073,'mdrib',t)
        if k in [0,1,2,3,5,6]:
            flue(b,a,x+3.498,32.,1.32,23.776,.227)
            for z in [3.57,9.166,14.388,19.401]:b.block(a(x+3.498,31.841),.691,.661,z,.084,'mdal',t)
    # Skylight strips and a parapet spanning the full roof
    b.solid(floor,23.478,.144,'mdstone','mdsatin')
    parapet(b,floor,23.621,.379,.432,'mdwhite')
    for k in range(7):
        x=-24.631+k*11.821
        b.block(a(x,16.853),11.489,27.926,23.629,.126,'mdridge',t)
        b.block(a(x+4.76,16.853),.964,27.947,23.76,.201,'mdal',t)
        b.block(a(x+4.68,16.853),.729,27.659,23.963,.031,'skyglass',t)
        if HI:
            for j in range(9):b.block(a(x-5.166+j*1.101,16.844),.032,27.66,23.751,.05,'silver',t)
            for j in range(14):b.block(a(x+4.704,3.824+j*1.991),.831,.047,23.992,.042,'trim',t)
    for j in range(11):
        x=-27.418+j*7.57
        b.block(a(x,-1.012),7.5,8.773,23.72,.249,'mdwhite',t)
        if j in (2,3,4,6,7):
            roof_mech(b,a(x,-1.064),5.101,2.952,23.98,t)
        else:b.block(a(x,-1.25),7.014,7.936,23.98,.046,'mdgrass',t)
    for x in np.arange(-30.95,52.05,4.24):
        b.block(a(x,-1.238),.275,8.462,24.041,.217,'mdwhite',t)
    # Full-height slot with a low covered gallery
    b.block(a(.616,-9.21),103.84,6.395,6.192,.322,'mdwhite',t)
    panes(b,a(-51.21,-12.198),a(52.426,-12.198),.198,6.173,64,2,'mdal',.103,.118)
    for j in range(3):
        x=-16.42+23.48*j
        panes(b,a(x+6.,-6.19),a(x-6.,-6.19),.474,5.865,8,2,'zinc')
        b.block(a(x,-11.561),6.36,1.638,3.317,.153,'mdsill',t)
        for s in [-1,1]:b.block(a(x+s*3.025,-10.96),.074,.074,.176,3.24,'zinc',t)
        b.block(a(x,-12.096),3.47,.157,.148,3.14,'mdglass0',t)
    for j in range(23):
        x=-49.86+4.551*j
        b.cyl(a(x,-9.263),.122,.167,.016,'mdlight',12)
        b.block(a(x,-9.219),1.163,.117,6.162,.04,'mdlight',t)
    # Walks and diagonal lawn joints, read against the entrance aerial
    basep=md_site.buffer(-.152,join_style=2)
    b.solid(basep,.067,.069,'concrete','apron',False)
    b.solid(md_lawn,.137,.056,'mdsill','grass')
    axes=[((52.17,-9.25),(86.16,-9.25),5.33),((62.1,-32.712),(61.16,32.69),1.054),
          ((68.426,-32.577),(63.787,32.054),1.691),((76.661,-32.384),(67.765,32.341),.621)]
    for p,q,w in axes:
        b.solid(strip(a(*p),a(*q),w)&basep,.168,.049,'cement','paving')
    for x in [65.,69.94,74.77,79.81,84.07]:
        b.cyl(a(x,-27.007),.091,.184,.591,'graphite',8)
        b.cyl(a(x,-27.007),.097,.772,.134,'mdlight',8)
    if HI and bpy:
        for j in range(6):
            l=bpy.data.lights.new('光廊反射 · '+str(j+1),'AREA')
            l.shape='RECTANGLE';l.size=12.52;l.size_y=4.568;l.energy=64.
            l.color=(1.,.93,.844);l.use_custom_distance=True;l.cutoff_distance=11.
            ob=bpy.data.objects.new(l.name,l);ob.location=a(-41.65+j*16.88,-9.214,5.749)
            ob.rotation_euler=(0.,0.,t)
            collection(LAB+'/光廊布光').objects.link(ob)
    # Off-white perimeter of the secondary outdoor staircase and open trellises
    b.block(a(35.321,-58.056),71.547,5.893,.127,.227,'stone',t)
    for s in (-1,1):
        b.block(a(35.321,-58.056+2.773*s),72.316,.324,.345,.663,'mdstone',t)
    for x in np.arange(.529,70.817,2.181):
        b.block(a(x,-58.056),.337,5.935,1.007,.312,'mdal',t)
    for y in [-53.988,-62.173]:
        b.block(a(35.147,y),68.24,1.137,.116,.873,'hedge',t)
    b.save()


def practice():
    b=body(1459780531);a=zz;t=a.t
    def span(x0,y0,x1,y1,low,high,m='zzwall'):
        b.block(a((x0+x1)/2,(y0+y1)/2),abs(x1-x0),abs(y1-y0),low,high-low,m,t)
    def rows(p,q,n,z,nf,dh,ww,hh,m):
        u=Axis(p,angle(p,q));w=dist(p,q)/n
        for j in range(n):
            x=(j+.5)*w
            for f in range(nf):
                base=z+dh*f
                b.block(u(x,-.019),ww+.269,.121,base-.139,hh+.309,'zztrim',u.t)
                b.block(u(x,-.086),ww,.146,base,hh,'mdglass'+str((j//2+f*j+1)%5),u.t)
                for s in [-1,1]:
                    b.block(u(x+s*(ww+.095)/2,-.186),.148,.37,base-.166,hh+.302,m,u.t)
                    b.block(u(x,-.183),ww+.151,.355,base-.133+(s+1)*(hh+.131)*.5,.132,m,u.t)
                if HI and ww>1.21:
                    b.block(u(x,-.153),.058,.09,base,hh,'metal',u.t)
                    b.block(u(x,-.157),ww,.076,base+hh*.748,.061,'metal',u.t)
    # 52 m wide south glass box, separate tall training hall on its north-west
    # side, two-storey entrance void towards the southeast.
    court=a.r(1.308,.18,43.536,23.892)
    outer=a.r(0.,-3.73,90.718,53.581)
    lower=a.r(.28,-5.886,89.9,65.416)
    recess=a.r(-.63,-33.756,27.749,9.756)
    road_entry=a.r(-42.589,16.37,5.865,15.24)
    b.solid(lower-recess-road_entry,.109,4.688,'zzwall')
    b.solid(lower-recess,4.78,4.378,'zzwall')
    b.solid(lower,9.158,.396,'zzwhite','concrete')
    b.solid(outer.buffer(-1.01,join_style=2)-court,9.556,4.651,'mdglass1')
    b.solid(outer-court,14.205,9.736,'zzwall','apron')
    # Upper courses and setback glass band
    for p,q in edges(outer):
        u=Axis(p,angle(p,q));l=dist(p,q)
        panes(b,u(.13,.986),u(l-.13,.986),9.581,14.201,round(l/1.573),1,'metal',.099,.17,1)
        b.band(p,q,.721,14.138,.261,'zzwhite')
        b.band(p,q,.523,23.541,.398,'zzwhite')
    for p,q in edges(court):
        panes(b,p,q,9.563,23.569,round(dist(p,q)/1.615),3,'steel',.082,.137,1)
        for j in range(round(dist(p,q)/4.378)):
            b.block(lerp(p,q,(j+.5)/round(dist(p,q)/4.378)),.47,.37,9.566,14.058,'zzwhite',t)
    for si in [-1,1]:
        x=45.395*si
        panes(b,a(x,-3.718-si*25.944),a(x,-3.718+si*25.944),14.513,23.469,27,2,'zzcast',.117,.26,1)
        for j in np.arange(-29.33,22.485,3.814):
            b.block(a(x+si*.319,j),1.091,.118,14.363,9.31,'zztrim',t)
        for j in range(2):b.block(a(x+si*.177,-3.733),.846,53.716,14.151+j*9.376,.382,'zzwhite',t)
        for y in [-30.177,22.868]:b.block(a(x+si*.253,y),.801,.694,14.423,9.323,'zzwhite',t)
        rows(a(x-si*.159,9.023*si),a(x-si*.159,-36.086*si),12,.861,2,4.414,2.034,3.138,'zzwhite') if si>0 else None
    rows(a(-44.683,8.514),a(-44.683,-36.813),12,.816,2,4.398,2.078,3.158,'zzwhite')
    rows(a(-44.686,25.671),a(-44.686,8.514),5,5.183,1,4.394,1.839,3.166,'zzwhite')
    rows(a(-43.731,-30.542),a(43.684,-30.542),35,15.011,2,4.181,1.202,3.326,'zzwhite')
    rows(a(44.681,23.083),a(-44.739,23.083),31,15.032,2,4.168,1.182,3.262,'zzwhite')
    for y in [-30.557,23.126]:
        for z in [14.87,18.986,23.097]:
            b.block(a(0,y),90.34,.128,z,.105,'zztrim',t)
    # Lower east entry, projecting screen, piers, deep shadow at portico
    panes(b,a(-14.517,-28.937),a(13.158,-28.937),.213,9.161,13,2,'metal',.142,.29,1)
    for x in [-14.09,-6.751,5.831,12.873]:
        b.block(a(x,-29.417),.497,.765,.139,9.014,'zzwhite',t)
    for x in np.arange(-10.54,11.42,2.151):
        b.block(a(x,-30.043),.056,.106,.212,3.146,'silver',t)
    for sg in [-1,1]:
        start,end=((-43.22,-16.26) if sg<0 else (14.95,43.515))
        rows(a(start,-38.608),a(end,-38.608),10,1.072,2,4.326,1.094,2.719,'zztrim')
    for j in range(4):
        b.block(a(-.59,-38.731+j*.554),27.61,.582,.115,.069*(j+1),'concrete',t)
    b.block(a(-.55,-33.727),27.61,7.153,.109,.276,'apron',t)
    b.block(a(0,-47.144),31.831,16.349,.024,.101,'paving2',t)
    for j in range(7):b.block(a(0,-39.719-j*2.207),31.874,.949,.125,.007,'paving',t)
    b.block(a(-40.351,16.154),5.213,15.2,4.528,.309,'zztrim',t)
    panes(b,a(-39.725,23.869),a(-39.725,8.99),.168,4.628,8,1,'metal',.117,.24)
    # Large west lab, framed arcades and the narrow second roof in S1
    span(-44.53,26.824,45.418,41.913,.116,13.826,'zzwall')
    span(-44.58,26.671,-32.241,41.96,13.811,23.804,'zzwall')
    span(32.417,26.671,45.308,41.96,13.812,23.783,'zzwall')
    panes(b,a(-44.61,32.371),a(-44.61,26.882),10.22,23.576,4,3,'silver')
    rows(a(43.853,41.941),a(-43.731,41.941),22,1.167,2,4.376,2.546,3.28,'zztrim')
    span(-31.983,27.101,32.18,41.482,13.832,14.132,'tar')
    for j in range(9):
        x=-27.679+j*6.893
        b.block(a(x,33.614),3.683,11.259,14.126,.673,'trim',t)
        b.block(a(x,33.611),3.421,10.677,14.801,.147,'frosted',t)
        for k in range(5):b.block(a(x,29.475+k*2.068),3.472,.113,14.949,.137,'steel',t)
        roof_mech(b,a(x,40.114),3.57,1.823,14.148,t)
    for s in [-1,1]:
        b.block(a(38.477*s,34.193),12.278,14.058,23.806,.087,'zzgarden',t)
    # Planted terrace at the bottom of the light court, roof membrane and
    # separated equipment banks. The planted area is interpreted from S1.
    b.solid(court,9.411,.164,'stone','deck')
    for x in [-16.732,18.917]:
        b.block(a(x,-.047),6.72,22.681,9.575,.08,'zzgreen',t)
        for j in range(5):b.block(a(x,-9.362+j*4.592),6.723,.319,9.655,.036,'stone',t)
    b.block(a(1.27,-.763),27.274,16.11,9.576,.067,'zzgarden',t)
    for x in np.arange(-16.,20.,5.735):
        for y in [-8.616,9.11]:
            b.cyl(a(x,y),.143,9.652,2.177,'trunk',8)
            oval(b,a(x,y,12.071),(1.739,1.677,1.818),['hedge','leaf2','leaf5'],11,7,t,.166)
    for y in [-9.54,9.299]:b.block(a(1.131,y),27.588,1.71,9.656,.214,'lawn',t)
    parapet(b,outer-court,23.933,.347,.174,'zzwhite')
    span(-36.327,-29.256,30.334,-12.608,23.953,24.044,'zzroof')
    for j in range(33):
        x=-35.413+j*1.996
        b.block(a(x,-20.82),.039,16.366,24.045,.015,'zzlow',t)
    for x in [-28.12,31.274]:
        for j in range(4):roof_mech(b,a(x,-9.15+j*6.627),4.31,2.572,23.96,t,True)
    for x in [35.222,39.44,43.136]:
        b.block(a(x,8.233),2.923,17.54,23.963,.551,'zztrim',t)
        screen_slab(b,a(x-1.31,-.572),a(x+1.31,-.572),24.211,1.333)
    for k in range(12):
        b.block(a(-18.+3.236*k,17.025),2.984,6.612,23.949,.303,'zztrim',t)
        b.block(a(-18.+3.236*k,17.025),2.733,6.192,24.252,.142,'pv',t)
    for k in range(10):
        for v in [-1,1]:
            x=-40.82+8.751*k
            if v==-1 and abs(x)<13:continue
            roof_mech(b,a(x,-35.712+3.038*(v==1)),3.336,2.1,9.621,t)
    b.save()
if __name__=='__main__':
    import weather
    mdr();practice()
    print(stats)
