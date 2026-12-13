"""Housing components. Roof families in S1, façade cues from G1 and P2."""
from roofs import *
from scatter import *
palette("""
pvblue=273b56 pvblue2=385377 pvsilver=899cb0 tiledeep=623e3d tileedge=583e3a brickjoint=b9a99b
sunsand=d4be94 curtainwhite=c4c6b8 muslin=c8b4a1 greyblue=75848f velour=6b716d nightsky=242c38
officeblue=466379 brickred=a55236 brickorange=b55d3f ironbar=394551
""")
AC_POINTS=[]
def air_conditioner():
    if not AC_POINTS:return
    def model(quality):
        b=Body('分体机 · '+('金属格栅' if quality else '简模'),ASSET)
        b.block((0,0),.85,.34,0,.593,'offwhite')
        if quality:
            for x in [-.3,.3]:
                b.block((x,.09),.053,.59,-.071,.064,'metal')
                b.block((x,.31),.05,.076,-.035,.42,'metal')
            b.block((.316,-.171),.171,.017,.035,.498,'stone')
            b.block((.322,-.191),.119,.011,.43,.033,'officeblue')
            b.rod((-.066,-.164,.299),(-.066,-.209,.299),.246,'metalgrate',16)
            for x in np.arange(-.231,.241,.038):
                h=math.sqrt(.242**2-x*x)
                b.block((x-.066,-.211),.011,.018,.3-h,h*2,'trim')
                b.block((-.066,-.211),h*2,.016,.3+x,.011,'brisesoleil')
            b.rod((-.066,-.21,.299),(-.066,-.238,.299),.059,'offwhite',10)
        return b.save((0,0,0),True)
    cloud('学生社区 · 分体机组',LIFE+'/外墙设备',AC_POINTS,model(False),model(True),'建筑构件')
def dressing(b,ax,x,bot,w,height,low,dorm=True,balcony=False,index=0,seed=0):
    if not HI or w<1.55:return
    rng=random.Random(index*4083+seed)
    if rng.random()<(.486 if dorm else .26):
        col=rng.choice(['greyblue','velour','muslin','greyblue','nightsky','curtainwhite'] if dorm else ['glass4','glass3','glass2','frosted'])
        sh=rng.choice([.42,.7,.98])*height
        sx=rng.choice([-.25,.25])
        b.block(ax(x+sx*w,-.165),w*.467,.013,bot+height-sh,sh,col,ax.t)
        if dorm:
            for j in (-1.,0.,1.):
                b.block(ax(x+(sx+j*.115)*w,-.173),.014,.015,bot+height-sh,sh,'velour',ax.t)
    if dorm and not balcony and rng.random()<.664:
        AC_POINTS.append((ax(x+.51,-.245,bot+height+.024),ax.t,(1.,1.,.92)))
    if balcony:
        if rng.random()<.68:
            b.block(ax(x,-.819),w-.27,.044,low+2.53,.048,'steel',ax.t)
        if rng.random()<.17:
            b.block(ax(x-.361,-.82),.421,.039,low+1.621,.94,rng.choice(['offwhite','greyblue','muslin','velour']),ax.t)
def rooftop_panel(b,ax,x,y,l,w,z,dz=.38,cols=3,m='pvblue'):
    # Paired front and rear supports on a tilted metal deck. The origin is centred.
    for s in [-1,1]:
        for u in [-1,1]:
            b.block(ax(x+s*l*.416,y+u*w*.428),.059,.071,z,.21+dz*(.5+u*.425),'metal',ax.t)
    def p(s,u,d=0.):return ax(x+s*l,y+u*w,z+.219+dz*(.5+u)+d)
    b.face([p(-.5,-.5),p(.5,-.5),p(.5,.5),p(-.5,.5)],m)
    if HI:
        for j in range(cols+1):
            u=j/cols-.5
            b.rod(p(u,-.5,.017),p(u,.5,.017),.021,'pvsilver',4)
        for s in (-.5,0,.5):
            b.rod(p(-.497,s,.019),p(.497,s,.019),.027,'pvsilver',4)
def dorm_roof(b,i,g,c,l,w,t,num,h,you):
    root=Axis(c,t)
    brick=not you
    if you and 7<=num<=15:
        from blocks import pitched
        rise=2.34 if num>=13 else 2.78
        pitched(b,g,h,t,'tile' if num not in (7,11) else 'tiledeep' if num==7 else 'slate',rise)
        for q,v in edges(g,10):
            if abs(cos(angle(q,v)-t))<.84:continue
            b.band(q,v,.213,h-.151,.221,'tileedge',.16,.33)
        if not HI:return
        for x in np.arange(-l*.45,l*.46,3.31):
            for j in [-1,1]:
                if num>=13:continue
                if j==1 and num in (8,9,10,12):continue
                if num==12 and x<3:continue
                y=j*(w*.119)
                if not g.contains(root.r(x,y,3.2,4.96)):continue
                s=w*.145
                low=h+rise*(1.-(abs(y)+s*.5)/(w*.52+.45))
                a=Axis(root(x,y),t if j==-1 else t+pi)
                rooftop_panel(b,a,0,0,3.145,s,low,.94*rise*s/(w*.52+.45),3,'pvstrip' if int(x)%5 else 'pvblue2')
        if num>11:
            for dx in [-.29,0,.29]:
                p=root(dx*l,0)
                b.block(p,1.13,w*.94,h+.116,.092,'ironbar',t)
                for j in (-1,1):b.rod(root(dx*l,0,h+rise+.095),root(dx*l,w*.47*j,h+.323),.106,'cement',5)
        return
    parapet(b,g,h,.64,.21,'brick' if brick else 'limestone')
    rooftop_grid(b,g,h,t,3.77)
    inner=g.buffer(-.417)
    for p,q in edges(inner,8.):
        b.band(p,q,.082,h+.426,.144,'silver',.07)
    for x in np.arange(-l*.45,l*.45,12.2):
        sub=g.intersection(LineString([root(x,-w*.71),root(x,w*.71)]))
        if sub.is_empty:continue
        for seg in lines(sub):
            p=seg.interpolate(.51,normalized=True).coords[0];d=seg.length
            if d<6.:continue
            if you and num>=16:
                if g.contains(rect(p,4.56,4.,t)):vent(b,p,t,h,4.,3.36,1.23,True)
            elif you and num in (4,5,6):
                if g.contains(rect(p,4.1,9.73,t)):
                    rooflight(b,p,3.95,9.53,t,h,'frosted')
                    for j in range(8):b.block(shift(p,(j-3.5)*1.35,t+pi/2),3.89,.18,h+.706,.058,'chalk',t)
            elif g.contains(rect(p,3.26,3.52,t)):vent(b,p,t,h,2.82,1.8,1.44,False)
    if not you or num in (1,2,3,19,20):
        for x in np.arange(-l*.46,l*.46,3.531):
            for seg in lines(g.intersection(LineString([root(x,-w*.64),root(x,w*.64)]))):
                if seg.length<9.:continue
                for f in (.22,.774):
                    p=seg.interpolate(f,normalized=True).coords[0]
                    if not inner.contains(rect(p,3.52,3.24,t)):continue
                    rooftop_panel(b,Axis(p,t),0,0,3.389,2.967,h,.432,4,'pvblue' if (x%5)>1 else 'pvblue2')
    if l>47:
        for f in (-.394,.37):
            x=l*f
            for seg in lines(g.intersection(LineString([root(x,-w*.6),root(x,w*.6)]))):
                p=seg.interpolate(.5,normalized=True).coords[0]
                if not g.contains(rect(p,3.21,3.43,t)):continue
                b.block(p,3.11,3.37,h,1.86,'oldbrick' if brick else 'stone',t)
                b.block(p,3.37,3.56,h+1.86,.124,'trim',t)
                b.block(shift(p,-1.75,t+pi/2),2.16,.166,h+.59,.88,'metalgrate',t)
def building_entry(b,g,h,i,num,tower=False):
    # Place a labelled front on an outward facing elongated wall.
    if not HI:return
    full=REG[i]['name'].split('号')[0]
    ed=[(p,q) for p,q in edges(g,12.) if cos(angle(p,q))<-.26]
    if not ed:return
    p,q=max(ed,key=lambda e:dist(*e))
    t=angle(p,q)
    ax=Axis(lerp(p,q,.5),t)
    z=3.28 if not tower else 3.74
    m='oldbrick' if '朋园' in full else 'basalt'
    b.block(ax(0,-1.392),6.608,3.38,.092,.147,'stone',t)
    b.block(ax(0,-.39),5.36,.91,.239,z-.24,'metalgrate',t)
    b.block(ax(0,-.853),4.87,.108,.28,z-.32,'glass3',t)
    for xx in [-2.26,-.85,0,.85,2.26]:b.block(ax(xx,-.959),.082,.127,.281,z-.342,'silver',t)
    b.block(ax(0,-1.273),6.71,3.87,z,.25,m,t)
    b.block(ax(0,-3.15),6.81,.28,z-.169,.609,m,t)
    for xx in [-2.963,2.963]:
        b.block(ax(xx,-2.766),.246,.232,.201,z-.163,m,t)
        b.block(ax(xx,-2.766),.337,.36,.132,.417,'stone',t)
    text3('宿舍门头 · '+full,full+' 号楼',ax(0,-3.306,z+.144),t,.479,'offwhite',LIFE+'/楼幢指示',.021)
    for p,q in edges(g,7.1):
        d=dist(p,q);k=angle(p,q);ax=Axis(p,k)
        if d>=24:continue
        b.block(ax(d*.5,-.359),1.871,.147,h*.785,1.856,m,k)
        text3('楼号 · '+full,str(num),ax(d*.5,-.454,h*.785+.941),k,1.42,'ivory',LIFE+'/楼幢指示',.015)
        break
