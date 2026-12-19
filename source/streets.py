"""Street furnishings at the scale of a pedestrian. Instanced, measured in metres.
Spacing and bay occupancy are design approximations. Reference G1/32 for the avenue.
"""
from artworks import *
from memorial import move_vertical
palette("""
polewhite=e5e9e7 enamel=ececea inkgold=eecf8b bunting=ba1221 banneredge=991028
marigold=ffd758 roadblue=236a92 wayfind=12665e nightlight=ffe3ae stopred=d03b2c
teak1=a56b40 teak2=bd8452 teak3=c08857 teakedges=795137 matblack=262728
dustbin=44545a stripe=f2de93 tilegrey=9fa6aa sunnyyellow=e8ae2a
""")
unit_scale=(1.,1.,1.)
FURN='11  车辆与街具/道路家具'
MOB='11  车辆与街具/交通'
SD='街道物件'
def median_geometry():
    b=Body('中央大道 · 分隔岛与导流线',ROAD)
    b.solid(medians,.074,.211,'concrete','cement',False)
    b.solid(medians.buffer(-.19),.285,.014,'soil','mulch',False)
    for j,(l,r) in enumerate(median_parts):
        n=round((r-l)/4.5)
        hedge([station(spine,s).c for s in np.linspace(l-.23,r+.23,n+1)],1.376,.69,'holly' if j%2 else 'box',.299)
        for s,sgn in [(l,-1),(r,1)]:
            a=station(spine,s)
            for w in (-1,1):
                b.band(a(0,w*1.132),a(sgn*5.942,w*.18),.132,.086,.01,'gold')
            for d in np.arange(.36,5.26,.942):
                y=1.075-.156*d
                b.band(a(d*sgn,-y),a((d+.64)*sgn,0),.17,.086,.007,'gold',.042)
                b.band(a((d+.64)*sgn,0),a(d*sgn,y),.17,.086,.007,'gold',.042)
        if HI:
            for s in np.arange(l+.65,r-.65,1.065):
                a=station(spine,s)
                for side in [-1,1]:b.block(a(0,side*.852),.018,.188,.285,.003,'plinth',a.t)
    b.save()
    b=Body('中央大道 · 人行横道与转向',ROAD)
    for s in [87,116,175,323,392,421,546,636]:
        a=station(spine,s)
        for off in np.arange(-7.02,7.11,.782):
            b.block(a(0,off),3.864,.426,.104,.009,'white',a.t)
        for sign in [-1,1]:
            b.block(a(-sign*3.12,-sign*3.943),.276,7.12,.104,.009,'line',a.t)
    # Straight, left and right thermoplastic arrows.
    for s,d in [(64,1),(123,-1),(164,1),(192,-1),(314,1),(431,-1),(387,1),(445,1),(550,-1),(623,1)]:
        base=station(spine,s)
        for j in [0,1]:
            a=Axis(base(0,-d*(2.144+3.673*j)),base.t+(pi if d<0 else 0))
            b.plane(a.poly((-2,-.123),(.788,-.123),(.508,-.519),(2.088,0),(.508,.519),(.788,.123),(-2,.123)),.103,'line')
            if j==0 and s in [64,387,431,123]:
                b.plane(a.poly((-1.37,.123),(-1.04,.78),(-1.42,.655),(-.861,1.45),(-.55,.634),(-.838,.76),(-1.072,.123)),.102,'line')
    b.save()
def banners(b):
    g=shp.from_geojson((ROOT/'source/inscription.json').read_text(encoding='utf8'))
    pieces=[]
    for i,x in enumerate([-1.236,-.248,.674,1.532]):
        char=union([p for p in g.geoms if abs(p.centroid.x-x)<.412])
        pieces.append(translate(scale(char,.49,.49,origin=(x,2.706)),-x,4.304-.456*i-2.706))
    for d in [-1,1]:
        p=d*.638
        for z in [2.716,4.633]:b.rod((0.,0,z),(0.,1.18*d,z),.022,'silver',8)
        b.block((0,p),.019,.947,2.718,1.91,'bunting')
        b.block((0,p+.425*d),.022,.033,2.739,1.863,'inkgold')
        b.block((0,p-.411*d),.022,.021,2.739,1.863,'banneredge')
        cap=Body('旗字','')
        cap.plane(union(pieces),0.,'inkgold')
        for t in [pi/2,-pi/2]:move_vertical(b,cap,Axis((0,p),t),-.015)
def lamppost(high,banner=False):
    b=Body(('挂旗' if banner else '')+'弯臂灯'+(' · 细节' if high else ' · 预览'),FURN)
    b.block((0,0),.503,.493,-.104,.165,'concrete')
    b.cyl((0,0),.187,.06,.311,'metal',12,.113)
    b.cyl((0,0),.094,.368,7.441,'polewhite',12,.061)
    last=(0,0,7.796)
    for a in np.linspace(0,1.28,10 if high else 5)[1:]:
        q=(0,-1.44*(1-cos(a)),7.792+1.425*sin(a))
        b.rod(last,q,.055,'polewhite',8);last=q
    b.rod(last,(0,-2.3,9.41),.049,'polewhite',8)
    oval(b,(0,-2.43,9.4),(.216,.542,.092),'silver',12,5)
    oval(b,(0,-2.43,9.34),(.179,.469,.076),'nightlight',12,5)
    if high:
        for i in [-1,1]:
            for j in [-1,1]:b.cyl((i*.132,j*.132),.018,.061,.068,'iron',6)
        b.cyl((0,0),.114,.37,.04,'iron',10)
        b.block((0,-.095),.078,.014,.66,.292,'metal')
        if banner:banners(b)
    elif banner:
        for i in [-1,1]:b.block((0,.638*i),.018,.948,2.718,1.91,'bunting')
    return b.save((0,0,0),True)
def pathlight():
    b=Body('庭园灯',FURN)
    b.block((0,0),.33,.33,-.12,.19,'concrete')
    b.cyl((0,0),.12,.07,.426,'dustbin',10,.082)
    b.cyl((0,0),.063,.47,2.19,'dustbin',10,.052)
    b.cyl((0,0),.135,2.66,.146,'dustbin',12,.274)
    b.cyl((0,0),.233,2.8,.294,'nightlight',12,.274)
    for d in [.0,.154,.294]:b.cyl((0,0),.283,2.795+d,.017,'dustbin',16)
    b.cyl((0,0),.33,3.094,.113,'dustbin',16,.066)
    return b.save((0,0,0),True)
def bin_pair():
    b=Body('果皮箱 · 分类双桶',FURN)
    b.block((0,0),.875,.414,-.107,.173,'basalt')
    for x,m in [(-.21,'roadblue'),(.21,'slate')]:
        b.block((x,0),.39,.39,.05,.64,'railgrey')
        b.block((x,0),.39,.39,.69,.057,m)
        b.block((x,-.188),.24,.015,.378,.217,m)
        b.block((x,0),.337,.34,.747,.01,'matblack')
        b.block((x,-.202),.157,.016,.47,.019,'white')
        for j in [-1,1]:b.block((x+j*.181,0),.03,.393,.742,.217,'iron')
        b.block((x,0),.412,.444,.946,.061,'dustbin')
    b.block((0,0),.95,.478,1.,.039,'railgrey')
    return b.save((0,0,0),True)
def bench():
    b=Body('户外座椅 · 木条与铸铁',FURN)
    b.block((0,0),2.05,.78,-.13,.158,'stone')
    for i in [-1,1]:
        x=.68*i
        b.block((x,0),.149,.556,.02,.049,'graphite')
        for j in [-1,1]:
            b.rod((x,j*.203,.054),(x,j*.168,.381),.033,'iron',8)
            b.rod((x,j*.175,.367),(x,j*.175,.599),.023,'graphite',8)
        b.block((x,0),.078,.478,.333,.05,'graphite')
        b.block((x,0),.062,.394,.587,.042,'graphite')
        b.rod((x,.192,.372),(x,.353,.922),.027,'iron',8)
    for i in range(6):
        b.block((0,i*.086-.235),1.834,.075,.384,.052,'teak'+str(i%3+1))
        for x in [-.682,.682]:b.cyl((x,i*.086-.235),.008,.436,.005,'zinc',6)
    for i in range(5):
        b.block((0,.2+i*.024),1.831,.039,.481+.091*i,.076,'teak'+str(i%3+1))
    return b.save((0,0,0),True)
def cover():
    b=Body('雨水井盖',FURN)
    b.cyl((0,0),.376,0,.007,'basalt',24)
    b.cyl((0,0),.337,.007,.003,'matblack',24)
    b.cyl((0,0),.319,.01,.004,'slate',24)
    for i in range(-3,4):b.block((i*.075,0),.035,2*sqrt(.073-(i*.075)**2),.014,.005,'iron',0)
    return b.save((0,0,0),True)
class Posts:
    def __init__(self):
        self.rng=random.Random(1106)
        self.occupied=collections.defaultdict(list)
        trees=json.loads((ROOT/'source/trees.json').read_text(encoding='utf8'))
        for x,y,z,k,h,w,t,tag in trees:self.add((x,y),.96 if k=='shrub' else .69)
        self.occupied_roads=[]
        self.group=collections.defaultdict(list)
        # Keep the A west terrace, C portico steps and illuminated entry
        # paths clear of automatically placed posts, bins and benches.
        from cafe_annex import axis as ann_axis
        from catalog import teaching_frame
        forecourts=[ann_axis().r(-4.98,-2.426,25.931,8.563),
                    teaching_frame(263922903).r(-46.489,17.18,18.735,9.419),
                    teaching_frame(263922903).r(26.14,17.191,14.615,9.441)]
        self.avoid=union(forecourts+[water.buffer(.49),facilities.buffer(.34),footprints.buffer(1.09),circ(entrance,24.8),circ(entry(0,-52.8),20.33),
                          poly(135405204).buffer(7.1),poly(263925946).buffer(7.1),circ(libsq,24.9),bridgeway,circ(circle,22.2),
             rect((152.,278.),37.3,17.1,radians(-3)),rect((321.,302.),28.,44.),rect((-147.,-81.),14.,32.),rect((-4.,-228.),44.,13.),
             rect((-89.,-147.),19,28,radians(-39)),rect((-173.,-270.),33.,29.,radians(-39)),
             keepclear(),reserved,poly(266188700).buffer(1.62),rect((0.,6.),22.,34.,radians(-32)),
             rect((-70.,-239.),28.,12.,radians(-40)),rect((-174.,-157.),29.,12.,radians(-40)),
             rect((25.,-62.),12.,13.)])
        self.nowalk=walk.buffer(.28,quad_segs=2)
        self.noroad=drive.buffer(.36,quad_segs=2)
        self.span=union([REG[i]['g'].buffer(1.25) for i in specials])
        self.mains=drive.buffer(3.4)
        self.footing=union([rpad,pathway,usablepark,pave])
        self.possible=usablepark.buffer(-.13,quad_segs=2)
        for o in [dry,drive,site,walk,park,self.avoid,self.nowalk,self.noroad,self.mains,self.span,self.footing,self.possible]:shp.prepare(o)
    def add(self,p,d):
        self.occupied[(floor(p[0]/5),floor(p[1]/5))].append((p[0],p[1],d))
    def near(self,p,d):
        x,y=p;ix=floor(x/5);iy=floor(y/5)
        k=1 if d<2.45 else 2
        for i in range(ix-k,ix+k+1):
            for j in range(iy-k,iy+k+1):
                for u,v,r in self.occupied[(i,j)]:
                    if (x-u)**2+(y-v)**2<(d+r)**2:return True
        return False
    def reject(self,p,d=.36,foot=False,high=False,allow_walk=False):
        if not shp.contains_xy(site,*p) or self.near(p,d):return True
        if shp.contains_xy(self.mains if foot else self.noroad,*p) or shp.contains_xy(self.avoid,*p) or shp.contains_xy(park,*p):return True
        if not allow_walk and shp.contains_xy(self.nowalk,*p):return True
        if high and shp.contains_xy(self.span,*p):return True
        return False
    def place(self,key,p,t,d,sc=unit_scale,z=None):
        self.add(p,d)
        z=z if z!=None else (.096 if shp.contains_xy(self.footing,*p) else .004)
        self.group[key].append(((*p,z),t,sc))
    def lamp_positions(self):
        light_group=self.group['路灯']
        indexes=[x for x in roads if x[0]=='avenue']+sorted([x for x in roads if x[0]!='avenue'],key=lambda r:-r[2])
        for i,g,w,n in indexes:
            if i in bridges or g.length<26 or n in ('仰望星空环岛','大学桥环岛'):continue
            major=i=='avenue' or n in ('嘉三路','同嘉大道','中央大道','嘉园路','嘉一路','嘉二路')
            step=29.4 if major else 36.
            count=max(1,round(g.length/step))
            for side in ([-1,1] if major and (w>8 or i=='avenue') else [1]):
                for loc in (np.arange(68.98,g.length-4.,28.55) if i=='avenue' else [(j+.5)*g.length/count for j in range(count)]):
                    for df in [0,1.712,-1.66,2.937,-3.167,5.67,-6.2]:
                        a=station(g,loc+df)
                        p=a(0,side*(w*.5+.697))
                        if self.reject(p,.435,False,True) or self.near(p,.921):continue
                        if any((x-p[0])**2+(y-p[1])**2<130 for x,y in self.occupied_roads):continue
                        t=a.t+(pi if side<0 else 0)
                        v=1. if major else .793
                        self.place('迎宾灯' if major else '路灯',p,t,1.085,(v,v,v))
                        self.occupied_roads.append(p)
                        break
            if HI:
                for s in np.arange(6.96,g.length-3.,39.15):
                    a=station(g,s);p=a(0,.243*int(w))
                    if not self.near(p,.593) and shp.contains_xy(drive,*p) and not shp.contains_xy(self.avoid,*p):self.place('井盖',p,a.t,.55,z=.073)
        for i,g,w,n in walks:
            if i in bridges or g.length<21.9:continue
            side=self.rng.choice([-1,1])
            for s in np.arange(11.36,g.length-4.,24.5):
                a=station(g,s)
                p=a(0,side*(w/2+.48))
                if not self.reject(p,.47,True):self.place('庭灯',p,a.t,.673)
            for j,s in enumerate(np.arange(self.rng.uniform(9,28),g.length-4.,43.46)):
                a=station(g,s)
                for d in [side,-side]:
                    q=a(0,d*(w/2+1.19))
                    if self.reject(q,1.125,True):continue
                    if any(self.reject(a(x,d*(w/2+1.19)),.51,True) for x in [-1.,1.]):continue
                    self.place('座椅',q,a.t+(pi if d<0 else 0),1.13)
                    r=a(1.98,d*(w/2+1.08))
                    if not self.reject(r,.532,True) and j%2==0:self.place('果皮箱',r,a.t+(pi if d<0 else 0),.55)
                    break
        return self
    def signs(self):
        # A blade is aligned with, and labelled after, the road itself.
        road_names={'嘉三路':'JIASAN RD.','嘉四路':'JIASI RD.','中央大道':'ZHONGYANG AVE.','嘉一路':'JIAYI RD.','嘉二路':'JIAER RD.',
                '同嘉大道':'TONGJIA AVE.','嘉园路':'JIAYUAN RD.','绿环路':'LVHUAN RD.','同甲路':'TONGJIA RD.','同乙路':'TONGYI RD.',
                '同丁路':'TONGDING RD.','同丙路':'TONGBING RD.','春归路':'CHUNGUI RD.','李庄环路':'LIZHUANG RING RD.'}
        signs=[]
        for i,g,w,n in sorted(roads,key=lambda r:-r[1].length):
            if n not in road_names or g.length<48 or i in bridges:continue
            for s in [11.74,g.length-12.94]+([108.4,401.94] if i=='avenue' else []):
                for d in [1,-1]:
                    a=station(g,s);p=a(0,d*(w*.5+1.19))
                    if self.reject(p,1.11,False,True) or any(dist(p,q)<54 for q in signs):continue
                    signs.append(p)
                    self.add(p,.886)
                    a=Axis(p,a.t+(pi if d<0 else 0))
                    name='路牌 · '+n
                    b=Body(name,FURN)
                    b.cyl(p,.146,.0,.206,'cement',12)
                    b.cyl(p,.051,.15,2.989,'metal',10)
                    b.block(p,1.545,.076,2.344,.625,'enamel',a.t)
                    b.block(p,1.504,.088,2.366,.569,'roadblue',a.t)
                    b.block(p,1.403,.101,2.556,.012,'white',a.t)
                    b.save()
                    for face in [1,-1]:
                        t=a.t if face==1 else a.t+pi
                        text3(name+' · 地名',n,a(0,-face*.052,2.741),t,.26,'white',FURN,.003)
                        text3(name+' · 拼音',road_names[n],a(0,-face*.052,2.451),t,.119,'white',FURN,.003)
                    break
        return self
    def finish(self):
        from jishi_front import seat_furniture
        seat_furniture(self.group)
        from jiyi import furniture as jiyi_furniture
        jiyi_furniture(self.group)
        # P2/05 shows one continuous green in front of the sixth residence.
        # Reposition the furniture near the new paths after placement so
        # this local edit cannot move seating elsewhere on campus.
        from catalog import PG
        for k,x,y,u,v in [('座椅',-79.53,13.51,-78.3,24.31),('庭灯',-81.2,18.4,-80.09,24.27),
                           ('果皮箱',-77.55,13.62,-76.28,24.23),('庭灯',-56.61,17.91,-55.997,24.21),
                           ('座椅',-39.75,-11.79,-46.7,-8.277),('庭灯',-38.97,-9.56,-46.32,-10.275)]:
            for i,(loc,turn,sc) in enumerate(self.group[k]):
                if dist(loc[:2],PG(x,y))<.175:self.group[k][i]=(PG(u,v,.096 if v>0 else .164),turn,sc)
        for k,label,template in [('路灯','路灯 · 支路',None),('迎宾灯','中央大道 · 挂旗弯臂灯',None),('庭灯','步道庭灯',pathlight),('井盖','铸铁井盖',cover),
                                  ('果皮箱','双桶分类箱',bin_pair),('座椅','步道休息椅',bench)]:
            ps=self.group[k]
            if k=='路灯':
                # A paired standard is modelled from G1 at the Decai plaza.
                ps[:]=[p for p in ps if dist(p[0][:2],(-210.64,321.24))>1.]
                from planted import kw
                for i,(loc,turn,sc) in enumerate(ps):
                    if dist(loc[:2],kw(78.05,24.52))<.16:ps[i]=(kw(75.876,36.71,.14),turn,sc)
                    if dist(loc[:2],kw(87.24,15.23))<.16:ps[i]=(kw(85.75,8.736,.085),turn,sc)
            if not ps:continue
            cloud(label,FURN,ps,template() if template else lamppost(False,k=='迎宾灯'),lamppost(True,k=='迎宾灯') if not template and HI else None,SD)
        return self
def streets():
    median_geometry()
    desk=Posts().lamp_positions().signs().finish()
    from vehicles import mobility
    mobility(desk)
    if HI:
        from students import pop
        pop.outside(desk)
        from waymark import insert
        insert()
    print('[Streets]',{k:len(v) for k,v in desk.group.items() if v},flush=True)
if __name__=='__main__':
    median_geometry()
    desk=Posts().lamp_positions().signs().finish()
    print({k:len(v) for k,v in desk.group.items()})
    print([p for p in desk.group['迎宾灯'][:4]])
    print(stats)
