"""Generative student exhibition models, proportioned to C2. Local X points forward.
No manufacturer or team livery, identifiers, badges or sponsorship marks."""
from automotive import patch,trim,alloy
from scatter import *
palette('xlegacy=e6e6e3 xlegacyblue=21618d xlegacygold=d58b33 xcarbon=19191e xframe=36383c xseat=6c251d xfilm=405457 xwhite=ded9ce xcam=a9b3ba')
def tyres(b,x,d,scale):
    for s in (-1.,1.):
        offset=len(b.v)
        alloy(b,x/scale,s,d/scale)
        b.v[offset:]=[(p[0]*scale,p[1]*scale,p[2]*scale) for p in b.v[offset:]]
def section(b,rings,m):
    # A curved, elliptical section with the longitudinal seam at the sill.
    sets=[]
    for x,w,z,r in rings:
        sets.append([(x,w*cos(pi*j/8),z+r*sin(pi*j/8)) for j in range(16)])
    patch(b,sets,m,True,True,True)
    b.face(sets[0][::-1],m);b.face(sets[-1],m)
def openwheel(name,metal,col,mark):
    b=Body(name,'')
    b.block((-.09,0),2.018,1.031,.048,.038,'xcarbon')
    for x,d in [(-.83,.636),(.845,.687)]:tyres(b,x,d,.777)
    section(b,[(-1.082,.183,.251,.174),(-.977,.264,.32,.229),(-.711,.287,.352,.292),
               (-.581,.292,.342,.289),(-.383,.291,.238,.142),(.018,.244,.244,.232),
               (.342,.236,.323,.263),(.62,.169,.329,.18),(1.026,.122,.309,.088),
               (1.351,.131,.247,.064),(1.379,.104,.223,.042)],metal)
    # Seat, head restraint, padded roll hoop, mirrors.
    b.block((-.437,0),.149,.362,.283,.301,'xframe',.0)
    oval(b,(-.464,0,.602),(.091,.158,.248),'xcarbon',18,12)
    oval(b,(-.299,0,.366),(.239,.202,.117),'xseat',18,10)
    b.block((-.495,0),.085,.194,.652,.227,'xcarbon')
    hoop=[(-.573,-.255,.352),(-.574,-.224,.816),(-.572,-.182,.981),(-.571,-.118,1.025),
          (-.567,.106,1.025),(-.568,.182,.981),(-.573,.225,.816),(-.573,.254,.351)]
    trim(b,hoop,.022,'xframe',9)
    trim(b,[(.031,.19*cos(i*pi/12),.527+.115*sin(i*pi/12)) for i in range(25)],.016,'xcarbon',8)
    b.rod((.11,0,.406),(.036,0,.531),.018,'grillechrome')
    for s in (-1,1):
        b.rod((-.52,s*.181,.949),(-.976,s*.247,.32),.016,'xframe')
        b.rod((-.477,s*.213,.453),(.211,s*.241,.47),.018,'xframe')
        b.rod((-.532,s*.211,.683),(-.166,s*.296,.414),.017,col)
        for x,d in [(-.83,.636),(.845,.687)]:
            for z in [.116,.363]:
                for u in [-.254,.239]:
                    b.rod((x+u,s*.144,z),(x,s*(d-.088),.225+(z-.23)*.774),.012,'xframe',7)
            b.rod((x,s*.173,.413),(x,s*(d-.149),.171),.019,'wheelcast')
        for z in [.121,.253]:
            b.rod((.194,s*.171,z),(.022,s*.469,.574),.009,'xframe')
        b.rod((.022,s*.409,.575),(.022,s*.494,.572),.036,col,12,.047)
        y=s*.379
        oval(b,(-.17,y,.21),(.502,.17,.159),metal,18,11)
        for i in range(3):
            b.rod((-.586,s*(.497-.038*i),.184),(.184,s*(.484-.006*i),.308+i*.016),.013,col)
        b.block((-.216,s*.529),.916,.027,.063,.05,'xcarbon')
        b.block((-1.076,s*.483),.48,.023,.55,.303,metal)
        b.block((1.209,s*.708),.474,.019,.066,.218,metal)
        b.rod((.681,s*.143,.368),(1.228,s*.105,.316),.014,col)
        b.rod((-.804,s*.139,.395),(-1.118,s*.279,.675),.023,'xcarbon')
    for j in range(2):
        b.block((-1.091,0),.329,.96,.634+j*.151,.031,'xcarbon')
        b.block((1.268-j*.123,0),.311-j*.102,1.401,.095+.1*j,.036,'xcarbon')
    b.block((1.421,0),.017,1.387,.094,.033,col)
    # Race numbers assembled from seven segmented decals laid over the inclined nose.
    paths=[((-.093,-.056),(-.093,.056)),((-.093,.056),(.0,.056)),((.0,.056),(.091,.056)),((.091,-.056),(.091,.056)),((.091,-.056),(.0,-.056)),((.0,-.056),(-.093,-.056)),((0,-.056),(0,.056))]
    idx=[[0,1,2,3,4,5],[0,5,6,2,3],[0,1,6,4,3],[1,2]][mark]
    for i in idx:
        def point(v):return .557+v[0],v[1],.533-.285*v[0]
        b.rod(point(paths[i][0]),point(paths[i][1]),.011,'xwhite')
    return b.save((0,0,0),True)
from classic import classic
def install(a,group,z):
    for i,(x,y,ang) in enumerate([(14.673,44.147,0.),(14.382,41.453,-.271),(14.564,46.967,.265)]):
        me=classic(tyres) if not i else openwheel('展车 · 学生方程式 '+str(i),'xcarbon' if i==1 else 'xframe','xwhite' if i==1 else 'facredcoat',i)
        obj=instance(me,group,me.name,a(x,y,z),a.t+ang)
        if not obj:continue
        if i==0:mini=me
        obj['说明']='参考 C2 摄影中的类型和陈列方式，独立建模的示意展车。省略队徽、商标与赞助信息。'
    if HI and bpy:
        b=Body('宁远馆 · 车型展台与图版',group,{'参考':'C2 • autocol/04。常设中庭与一次展览陈设的组合。'})
        # Loose dark cloth at the back of the hall and small design studies.
        for k in [-1,1]:
            y=44.18+k*2.332
            b.block(a(4.338,y),1.001,4.363,z+.804,.081,'xccrimson',a.t)
            for j in range(54):
                p=y-2.146+j*.081
                b.block(a(4.846+.032*cos(j*pi),p),.079,.082,z+.019,.846,'xccrimson',a.t)
            for j in range(4):
                p=y-1.573+j*1.031
                b.block(a(4.328,p),.735,.811,z+.893,.063,'facwhite',a.t)
                s=.111+j*.008
                instance(mini,group,'展台 · 轿车缩比模型',a(4.316,p,z+.956),a.t+pi*.41,(s,s,s))
                b.block(a(4.735,p),.026,.32,z+.891,.176,'facwhite',a.t)
                for m in range(3):
                    b.block(a(4.751,p),.006,.166 if m else .278,z+.937+m*.041,.011,'facwire',a.t)
        for s in [-1.,1.]:
            t=44.177+s*(8.707-2.844)
            for j in range(5):
                x=5.043+j*1.799
                for k in range(3):
                    l=z+.293+k*.558
                    b.block(a(x,t),1.424,.023,l,.321,'facwhite',a.t)
                    if k==0:
                        for u in range(22):
                            h=.041+.168*(.5+.5*sin(u*.437+j*1.231))
                            b.block(a(x-.634+.058*u,t-s*.022),.035,.012,l+.066,h,'facglass8' if u%5 else 'facredcoat',a.t)
                    elif k==1:
                        for u in range(7):
                            b.block(a(x-.29,t-s*.022),.696-.089*(u%3),.023,l+.04+u*.038,.017,'facwire',a.t)
                        b.block(a(x+.343,t-s*.021),.519,.025,l+.05,.223,'xcglasswall',a.t)
                    else:
                        for u in range(4):
                            m=['facglass6','facglass8','facredcoat','xcglasswall'][(u+j)%4]
                            b.block(a(x-.507+.336*u,t-s*.024),.293,.026,l+.042,.238,m,a.t)
                            for dd in [-1,1]:b.block(a(x-.507+.336*u+.087*dd,t-s*.045),.029,.022,l+.048,.167,'facbeam',a.t)
                        for h in np.linspace(.107,1.514,8):
                            b.block(a(x+.768,t),.009,.016,z+.29+h,.079,'facwire',a.t)
        b.save()
