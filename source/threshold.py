"""Campus entrance, map case and removable installation seen in the 2021 photographs.
The diagram in the case is constructed from the model's own boundary, lake and buildings.
"""
from terrain import *
from scatter import oval
from memorial import move_vertical
palette("""
gatecopper=76442c tjultramarine=004881 tjcarol=0b8ca4 palemint=bad2bc tealb=6fadb1 mapline=99754a
gateblue=256b93 mapgrey=646263 mapred=c5222b gateviridian=46a688 signbronze=4d352b firebrick=961a28
""")
group=STREET+'/校前广场 · 导览与照明'
def wayfinder():
    b=Body('校园导览牌 · 立体总图',group,{'说明':'G4 牌面位置与外形。图面以本工程模型重新绘制，非校方原件。'})
    a=Axis((-121.48,-226.6),radians(-49.5));t=a.t
    for s in (-1,1):
        b.block(a(.819*s,0),.102,.18,.061,2.921,'gatecopper',t)
        b.block(a(.819*s,0),.168,.215,.064,.315,'signbronze',t)
    b.block(a(),1.572,.092,.433,2.458,'signbronze',t)
    b.block(a(0,-.063),1.463,.039,.501,2.316,'porcelain',t)
    b.block(a(),1.805,.204,2.89,.052,'gatecopper',t)
    b.block(a(0,-.086),1.439,.008,.538,.423,'tjcarol',t)
    b.block(a(0,-.086),1.439,.007,2.66,.151,'tjultramarine',t)
    text3('校门导览 · 标题','同济大学  嘉定校区',a(-.228,-.091,2.731),t,.091,'white',group,.0024)
    text3('校门导览 · 英文','TONGJI UNIVERSITY   JIADING CAMPUS',a(.0,-.097,.785),t,.051,'white',group,.0025)
    text3('校门导览 · 图例','校园导览     教学   科研   图书   运动   生活',a(0,-.097,.676),t,.057,'white',group,.0024)
    q=Body('校门总图','')
    def show(g,z,m):
        p=scale(g,.000805,.000805,origin=(0,0))
        q.plane(translate(p,0.,1.785),z,m)
    show(site.simplify(2.64),.001,'palemint')
    show(water.intersection(site).simplify(3.5),.0015,'tealb')
    show(drive.intersection(site).simplify(3.5),.002,'white')
    for i,r in REG.items():
        if r['g'].area<370:continue
        show(r['g'].simplify(3.4),.0025,'mapgrey' if r['h']<23 else 'mapline')
    show(circ(entrance,24,24),.003,'mapred')
    move_vertical(b,q,a,-.087)
    for j in range(2):
        for k in range(6):
            x=-.581+k*.225
            z=1.014+j*.033
            b.block(a(x,-.088),.028,.006,z,.021,'mapline' if j else 'tealb',t)
            b.block(a(x+.091,-.088),.123,.006,z+.005,.008,'mapgrey',t)
    for j in [-1,1]:
        b.block(a(.674*j,-.084),.027,.014,1.1,1.47,'white',t)
    b.save()
def axial_lights():
    b=Body('校前广场 · 弯臂灯及路牌',group)
    # Inferred from the position of the poles, with bent steel swan necks.
    for j,(x,y) in enumerate([(-169.33,-217.58),(-135.0,-246.01),(-180.97,-207.71),(-118.64,-258.41)]):
        s=1 if j%2==0 else -1
        a=Axis((x,y),radians(-35));t=a.t
        b.cyl(a(),.161,.025,.328,'concrete',16)
        b.cyl(a(),.096,.353,.34,'entrancesilver',18,.074)
        b.cyl(a(),.074,.693,5.237,'entrancesilver',16,.051)
        path=[a(s*1.042*(1-cos(u*pi/40)),0,5.93+1.111*sin(u*pi/40)) for u in range(21)]
        path+=[a(s*1.519,0,7.041)]
        for p,q in zip(path,path[1:]):b.rod(p,q,.051,'entrancesilver',10)
        oval(b,a(1.649*s,0,7.037),(.417,.194,.101),'metal',12,7,t)
        oval(b,a(1.657*s,0,6.99),(.332,.153,.072),'archlamp',12,7,t)
        if j==0:
            b.rod(a(0,0,3.44),a(-1.743,0,3.44),.041,'entrancesilver',8)
            for i,m in enumerate(['tjultramarine','gateviridian']):
                u=-.42-.814*i
                b.block(a(u,0),.775,.066,2.61,.79,m,t)
                for v in [2.635,3.35]:b.block(a(u,-.035),.718,.005,v,.016,'porcelain',t)
                text3('校前导向 · '+str(i),'同济大学' if not i else '嘉定校区',a(u,-.037,3.),t,.164,'white',group,.005)
    b.save()
    from streets import bin_pair
    me=bin_pair()
    for p in [(-158.11,-209.02),(-122.15,-230.57)]:
        instance(me,group,'校前广场 · 双桶',(*p,.156),radians(-32))
def display():
    # Short-term elements shown in G4 only. Keep individually optional.
    label=STREET+'/2021 图像对照 · 临时布置'
    b=Body('嘉园广场 · 临时布置支架',label,{'来源':'G4，2021 年校方报道附图。G1 较新照片中未见，日常视图隐藏。'})
    for s,(p,q,title) in enumerate([((-145.27,-206.15),(-141.72,-208.45),'不忘初心'),
                                   ((-135.7,-213.31),(-132.13,-215.35),'牢记使命')]):
        t=angle(p,q)
        for j,w in enumerate(title):
            a=Axis(lerp(p,q,j/3),t)
            for u in [-.169,.169]:
                b.cyl(a(u,0),.022,.084,.687,'entrancesilver',6)
            b.block(a(),.526,.293,.03,.092,'plinth',t)
            for size,z,m,dy in [(.823,.835,'porcelain',-.008),(.72,.835,'firebrick',-.042)]:
                ob=text3('嘉园 · '+w,w,a(0,dy,z),t,size,m,label,.016)
                if ob and m=='porcelain':ob.data.offset=.014
    for px,py in [(-148.72,-207.29),(-148.3,-207.58),(-130.64,-217.65),(-130.08,-218.083),(-129.48,-218.38),(-126.63,-220.73)]:
        a=Axis((px,py),radians(-32))
        for j in [-1,1]:
            for k in [-1,1]:
                b.rod(a(.227*j,.227*k,.127),a(.227*j,0,.934),.017,'aluminium' if 'aluminium' in PALETTE else 'steel',6)
            b.face([a(x,d*j,z) for x,d,z in [(-.221,.182,.286),(.221,.182,.286),(.221,0,.934),(-.221,0,.934)]],'porcelain')
        b.block(a(),.562,.051,.927,.048,'concrete',a.t)
    b.save()
    if bpy:collection(label).hide_render=True;collection(label).hide_viewport=True
def add():
    wayfinder()
    axial_lights()
    display()
if __name__=='__main__':add();print(stats)
