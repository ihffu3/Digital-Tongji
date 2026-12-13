"""Small outdoor installations modelled as geometry from G1, G3.
Independent east/north anchors allow later survey corrections. No photos used as textures.
"""
from gardens import *
import roofs
from memorial import move_vertical
palette("""
jadebronze=588076 oilbronze=3f443e greenbronze=8bafa1 agedcopper=85a799 turq=74a49f
inox=b7c0c7 artblack=2f3030 redcoat=ad2024 rubygloss=d91e35 bluecoat=0064aa redclay=983825
whitepaint=f4f1e5 goldpaint=e9c688 oillamp=5d605d ironpipe=58372b rockbase=424447 blackmetal=333639
bamboo=638735 bamboo0=36562b bamboo1=537323 bamboo2=759f42 bamboo3=a3b354 bamboo4=8a8741
""")
ART=STREET+'/校园雕塑'
spots={
    'TJ':((25.,-227.37),-90.,.107),'blue':((14.7,-231.77),-88.,.107),
    '门':((151.,-227.62),-90.,.18),'舟':((305.,-228.16),-90.,.107),
    '龙舟':((255.5,-232.48),178.,.105),
    '山影':((-58.7,-96.),-35.,.024),
    '瓶':((182.4,-101.5),-28.,.016),
    '屏':((246.85,-357.8),-25.,.02),'亭':((124.5,-358.),32.,.013),
    '高升':((120.,370.),-28.,.015)}
def spot(k):
    c,deg,z=spots[k]
    return Axis(c,radians(deg)),z
def keepclear():
    gs=[]
    for k,l,d in [('TJ',11,5),('blue',3.8,4),('舟',8.32,8.7),('龙舟',7.62,6.73),('山影',10.7,8.56),('瓶',7.5,5.69),('屏',11.32,9.77),('亭',11.4,6.4),('高升',11.,8.65)]:
        a,z=spot(k);gs.append(a.r(0,0,l,d))
    gs.extend([strip((242,-375),(246,-351),7.),strip((13,-225),(33,-224),9.8),
               strip((226.,-385.),(247.,-356.),8.93,5.),circ((237.4,-367.4),3.96),
               strip((-69.,-109.),(-57.,-91.),15.01,6.),circ((124.5,-358.),8.55),
               strip((132.,-369.3),(124.5,-358.),9.65,6.3),circ((255.5,-232.48),7.7),
               strip((116.,-369.),(128.,-352.),7.2),strip((245.1,-218.1),(256,-234),6.7),
               strip((170,-113),(183,-100),6.1),strip((-64,-108),(-58,-94),7.)])
    return union(gs)
def art(name,src):
    return Body(name,ART,{'依据':src,'说明':'外形参照公开照片，比例、方位及准确位置待现场复核。'})
def relief(b,a,g,depth,m,y=0):
    q=Body('板','')
    q.solid(g,-depth*.5,depth,m)
    move_vertical(b,q,a,y)
def smooth_profile(pts,level=2):
    for _ in range(level):
        pts=[u for p,q in zip(pts,pts[1:]+pts[:1]) for u in (lerp(p,q,.25),lerp(p,q,.75))]
    return Polygon(pts).buffer(0)
def love():
    b=art('I ♥ TJ · 启后门东','G1/24 G3/12')
    a,z=spot('TJ')
    b.block(a(),7.434,1.675,z,.178,'blackmetal',a.t)
    b.block(a(),7.132,1.49,z+.178,.277,'plinth',a.t)
    base=z+.455
    h=2.07
    i=box(-3.184,base,-2.846,base+h)
    heart=smooth_profile([(-.66,base+.023),(-1.667,base+.024),(-2.13,base+.173),(-2.51,base+.582),
            (-2.53,base+.926),(-2.37,base+1.21),(-2.032,base+1.31),(-1.957,base+1.58),
            (-1.632,base+1.842),(-1.181,base+1.851),(-.77,base+1.57),(-.61,base+1.052),(-.603,base+.014)],3)
    t=box(.292,base,.621,base+1.774)|box(-.37,base+1.642,1.34,base+2.011)
    j=box(2.34,base+.592,2.792,base+2.03)|box(1.821,base,2.19,base+.34)
    j=j|((circ((2.126,base+.684),.67)-circ((2.126,base+.684),.243))&box(1.,base,2.8,base+.687))
    for g,m in [(i,'whitepaint'),(t,'whitepaint'),(heart,'rubygloss'),(j,'rubygloss')]:
        relief(b,a,g,.311,'redcoat')
        relief(b,a,g,.025,m,-.167)
        relief(b,a,g,.015,m,.161)
    b.block(a(0,-1.54),7.2,1.28,z,.17,'stone',a.t)
    hedge([a(-3.42,-1.53),a(3.42,-1.53)],1.19,.68,'holly',z+.17)
    b.save()
    b=art('启后门 · 蓝色抽象装置','G1/24')
    a,z=spot('blue')
    b.block(a(),2.36,1.43,z,.353,'ash',a.t)
    g=box(-.829,z+.352,.841,z+2.759)-circ((.583,z+2.062),.926)
    g=union([g,Polygon([(-.024,z+2.14),(.838,z+2.348),(.838,z+1.606)]),box(.655,z+.535,.819,z+1.91)])
    relief(b,a,g,.581,'bluecoat')
    b.save()
def gate():
    b=art('同门共业 · 桃李桥','G1/22 G3')
    a,z=spot('门')
    for j in [-1,1]:
        b.block(a(1.23*j,0),.413,.957,z,4.26+.142*j,'oilbronze',a.t)
        b.block(a(1.23*j,0),.47,1.005,z,.09,'artblack',a.t)
    b.block(a(),2.344,.483,z+3.31,.239,'oilbronze',a.t)
    b.block(a(),2.27,.466,z+3.77,.218,'oilbronze',a.t)
    for x in [-1.226,-.148]:b.block(a(x,0),.242,.923,z,.921,'oilbronze',a.t)
    for h in [.303,.801]:b.block(a(-.656,0),1.119,.627,z+h,.138,'oilbronze',a.t)
    for j,k in enumerate('同门共业'):
        text3('同门共业 · '+k,k,a(1.22,-.493,z+3.096-j*.267),a.t,.234,'goldpaint',ART,.008)
    b.save()
def dragon():
    a,z=spot('龙舟')
    b=art('划龙舟 · 三桨','G1/21 G3/11')
    p=[(-1.02,.09),(-1.47,.46),(-1.76,.962),(-1.74,1.43),(-1.706,2.607),(-1.55,2.824),
       (-1.32,2.97),(-1.238,3.151),(-1.37,3.309),(-1.589,3.373),(-1.309,3.374),(-1.12,3.206),
       (-1.168,2.978),(-1.036,2.83),(-.937,2.58),(-1.109,2.776),(-1.443,2.673),(-1.479,2.37),
       (-1.54,1.311),(-1.417,.954),(-.918,.521),(-.608,.347),(.801,.357),(1.334,.646),
       (1.477,.978),(1.467,2.015),(1.6,2.286),(1.82,2.465),(1.47,2.871),(.932,3.416),
       (1.556,3.04),(1.849,2.738),(2.,2.422),(1.933,1.743),(1.856,2.294),(1.676,2.042),
       (1.783,1.686),(1.91,1.282),(1.853,.771),(1.431,.189),(1.173,.053),(.535,.047),(-.776,.036)]
    g=smooth_profile([(x,y+z) for x,y in p],2)
    relief(b,a,g,.461,'agedcopper')
    b.block(a(0,0),1.926,.461,z,.084,'oilbronze',a.t)
    for j in [-1,0,1]:
        x=.642*j
        b.rod(a(x,-.677,z+.065),a(x+.058,.173,z+2.523),.032,'inox',10,.024)
        b.block(a(x,-.672),.116,.427,z,.102,'oilbronze',a.t)
    b.save()
def reflection():
    b=art('同心舟 · 镜面弧片','G1/23 G3/10')
    a,z=spot('舟')
    b.block(a(),2.894,1.18,z,.416,'rockbase',a.t)
    b.block(a(),2.922,1.214,z+.416,.046,'blackmetal',a.t)
    text3('题名 · 同心舟','同 心 舟',a(0,-.594,z+.244),a.t,.167,'silver',ART,.007)
    for r,depth,h0,y,end1,end2 in [(1.55,.38,1.994,0,137,422),(1.441,.31,1.994,.32,136,383),
            (1.373,.24,1.994,-.29,162,414),(.691,.428,1.901,.0,70.,381),(.582,.266,1.901,.29,12.,307)]:
        pts=arc((0,z+h0),r,radians(end1),radians(end2),98)+arc((0,z+h0),r-.089,radians(end2),radians(end1),98)
        relief(b,a,Polygon(pts),depth,'inox',y)
    for i in [-1,1]:
        b.rod(a(i*.361,.229,z+.542),a(i*.324,.14,z+1.323),.033,'inox',10)
        b.rod(a(i*.579,.198,z+.577),a(i*.399,-.11,z+.593),.042,'inox',8)
        b.rod(a(i*.383,.238,z+1.422),a(i*.433,.022,z+1.41),.034,'inox',8)
    bamboo_screen(b,Axis(a(0,1.684),a.t),7.113,1.227,z)
    b.save()
def bamboo_screen(b,a,l,w,z,rng=None):
    rng=rng or random.Random(204)
    b.block(a(),l,w,z,.174,'mulch',a.t)
    for s in [-1,1]:b.block(a(0,w*.5*s),l,.093,z,.217,'stone',a.t)
    for j in range(round(l*w*5.5)):
        x=rng.uniform(-l*.47,l*.47);y=rng.uniform(-w*.47,w*.47)
        h=rng.uniform(3.4,5.77)
        r=rng.uniform(.018,.042)
        p=a(x,y,z+.15);q=a(x+rng.uniform(-.36,.36),y+rng.uniform(-.42,.43),z+h)
        b.rod(p,q,r,rng.choice(['bamboo','bamboo2','bamboo4']),7,r*.51)
        if not HI:continue
        for k in range(14):
            f=(k+.13)/14
            v=lerp(p,q,f);m='bamboo'+str(rng.randint(0,4));t=k*2.4+x
            b.rod(v,lerp(p,q,f+.004),r*(1.09-.38*f),'bamboo4',6)
            if k<4 or rng.random()<.21:continue
            u=(*shift(v,rng.uniform(.25,.74),t),v[2]+rng.uniform(.16,.517))
            b.rod(v,u,.008,'bamboo1',4)
            for i in range(9):
                o=lerp(v,u,.36+.08*i)
                leaf(b,o,t+(-1)**i*rng.uniform(.31,1.111),rng.uniform(.151,.291),.023,rng.uniform(-.946,.72),rng.uniform(-1.3,1.4),m)

def screens():
    a,z=spot('屏')
    b=art('屏岛 · 开屏','G1/10–12')
    b.block(a(),2.861,.784,z,.421,'stone',a.t)
    b.block(a(),2.768,.727,z+.421,.09,'cement',a.t)
    for k in range(-4,5):
        theta=radians(90.-k*10.5)
        x0=k*.249
        scale=3.6
        x1=x0+scale*cos(theta);z1=z+.481+scale*sin(theta)
        b.rod(a(x0,0,z+.448),a(x1,0,z1),.046,'steel',11,.036)
        b.rod(a(x0,0,z+.452),a(x0+.056*cos(theta),0,z+.452+.056*sin(theta)),.067,'graphite',8)
    for radius in [1.625,2.52]:
        pts=[]
        for i in range(-4,5):
            theta=radians(90.-i*10.5)
            pts.append(a(i*.249+radius*cos(theta),.054,z+.481+radius*sin(theta)))
        for p,q in zip(pts,pts[1:]):b.rod(p,q,.06,'metalgrate',10)
    boulder(b,Axis(a(1.775,1.12),a.t-.32),2.85,1.59,.86,z,'rockgrey',20,seed=112)
    boulder(b,Axis(a(2.461,-.109),a.t-.15),1.56,1.08,.58,z,'rockgrey',18,seed=89)
    boulder(b,Axis((231.45,-377.2),a.t+.4),4.,1.5,1.11,.004,'rockgrey',24,seed=13)
    b.save()
def pavilion():
    a,z=spot('亭')
    b=art('会心不远亭 · 日月','G1/16')
    b.block(a(),7.57,2.83,z,.14,'plinth',a.t)
    b.block(a(),7.37,2.72,z+.14,.094,'stone',a.t)
    b.block(a(),7.36,2.72,z+3.753,.217,'concrete',a.t)
    b.block(a(),7.37,2.731,z+3.97,.047,'plinth',a.t)
    for x,t,cut in [(-3.56,-pi/2,'sun'),(0,-pi/2+.50,'moon'),(3.56,pi/2,'')]:
        p=Axis(a(x,0),a.t+t)
        g=box(-1.35,z+.211,1.35,z+3.754)
        if cut=='sun':hole=circ((0,z+2.018),1.052,64)
        if cut=='moon':hole=circ((0,z+2.021),1.124,64)-circ((.514,z+2.127),1.117,64)
        if cut:g=g-hole
        relief(b,p,g,.204,'concrete')
        if cut:
            lining=(hole.buffer(.044)-hole)
            relief(b,p,lining,.231,'inox')
    for x in [-1.89,1.89]:
        b.block(a(x,-.432),3.223,.576,.747,.196,'stone',a.t)
        b.block(a(x,-.432),3.171,.612,.943,.063,'plinth',a.t)
        for side in (-1,1):
            b.block(a(x+1.168*side,-.432),.164,.48,.227,.532,'plinth',a.t)
    b.block(a(.63,-1.318),.16,.146,.185,3.577,'inox',a.t)
    b.block(a(-.619,1.285),.16,.146,.185,3.577,'inox',a.t)
    text3('会心不远 · 匾额','会 心 不 远',a(2.814,-1.371,3.841),a.t,.146,'goldpaint',ART,.008)
    b.save()
def ridge():
    a,z=spot('山影')
    b=art('山影 · 中央大道绿地','G3/08')
    terms=['富强 民主','文明 和谐','自由 平等','公正 法治','爱国 敬业','诚信 友善']
    for idx,x0 in enumerate([-2.65,0.,2.65]):
        u=Axis(a(x0,[-.36,1.48,-.33][idx]),a.t+[-.306,.076,.456][idx])
        for side in (-1,1):
            v=Axis(u(.612*side,.236),u.t+.323*side)
            for k in range(13):
                x=(k-6)*.097

                h=3.28+.594*sin((x+.628*side+.335*idx)*1.941)+.2*(idx==2)
                b.cyl(v(x,0),.046,z,h,'blackmetal',10)
            for j,letter in enumerate(terms[2*idx+int(side>0)]):
                if letter==' ':continue
                text3('山影 · '+letter,letter,v(0,-.077,z+2.329-.388*j),v.t,.313,'redcoat',ART,.011)
        b.block(u(0,-1.055),.331,.152,.058,.137,'oillamp',u.t)
        b.block(u(0,-1.055),.276,.132,.195,.023,'lamp',u.t)
    b.save()
    a,z=spot('高升')
    b=art('高升 · 场边草地','G3/09')
    for x,y,s,h in [(-4.24,.73,'创新',2.521),(-1.68,.016,'协调',3.113),(-.35,2.1,'绿色',4.519),(1.8,-1.76,'开放',2.677),(4.11,1.971,'共享',2.892)]:
        p=a(x,y)
        b.cyl(p,.211,z,h,'silver',24)
        b.cyl(p,.277,z+h-.9,.932,'whitepaint',26)
        for j,k in enumerate(s):text3('高升 · '+k,k,a(x,y-.28,z+h-.26-.341*j),a.t,.306,'redcoat',ART,.018)
    b.save()
def vessel():
    a,z=spot('瓶')
    b=art('济海岸 · 双瓶构架','G1/25')
    def cage(centre,axis,bend,sign=1):
        n=11
        prev=[]
        for j,(height,r) in enumerate([(.111,.487),(.47,1.),(1.14,1.37),(1.918,1.366),(2.676,.953),(3.289,.504),(3.884,.364),(4.66,.313),(5.423,.298)]):
            def vtx(t):
                if bend:return a(centre[0]+sign*height,centre[1]+r*cos(t),z+1.36+r*sin(t))
                return a(centre[0]+r*cos(t),centre[1]+r*sin(t),z+height)
            pts=[vtx((k+.5*(j%2))*2*pi/n) for k in range(n)]
            for i,p in enumerate(pts):
                q=pts[(i+1)%n]
                b.rod(p,q,.025,'ironpipe',6)
                oval(b,p,.066,'rockbase',6,4)
                if j:
                    for u in [prev[i],prev[(i+1 if j%2 else i-1)%n]]:
                        b.rod(p,u,.024,'ironpipe',6)
            prev=pts
    cage((-1.14,.167),0,False)
    cage((1.52,-.16),0,True,-1)
    b.save()
def installations():
    love();gate();dragon();reflection();screens();pavilion();ridge();vessel()
if __name__=='__main__':installations();print(stats)
