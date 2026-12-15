"""In-scale street furnishings and traffic. Static, separate instance clouds."""
from streets import *
palette("""
rubber=232128 brakelamp=ad1d20 steelrim=c4c3c3 oliveframe=007468 fleetblue=204070 fleetwork=e9e9db
clearvehicle=95a9b2 warmseat=ba8550 vinyl=3c4548 bluebike=2689e1 yellowbike=f4b81a greenbike=01a59b
navybike=1d3a4a mattebike=797e84
""")
def tire(b,x,y,z,r,w,high):
    # Five concentric profiles, on the Y axle.
    n=24 if high else 12
    b.rod((x,y-w/2,z),(x,y+w/2,z),r,'rubber',n)
    for s in [-1,1]:
        e=y+s*w*.5
        pp=lambda u:(x,e+s*u,z)
        b.rod(pp(0),pp(.016),r*.633,'iron',n)
        if high:
            b.rod(pp(.016),pp(.018),r*.554,'slate',n)
            b.rod(pp(.018),pp(.028),r*.222,'steelrim',10)
            for j in range(7):
                a=j*2*pi/7
                b.rod((x+r*.17*cos(a),e+s*.026,z+r*.17*sin(a)),(x+r*.599*cos(a+.172),e+s*.02,z+r*.599*sin(a+.172)),r*.066,'steelrim',5,r*.092)
_vehicle_designs={}
def car(m,high,suv=False):
    if high:
        from automotive import passenger
        if (m,suv) not in _vehicle_designs:_vehicle_designs[m,suv]=passenger(m,suv)
        return _vehicle_designs[m,suv]
    b=Body('停放 · '+m+(' 越野车' if suv else ' 轿车')+(' · 细节' if high else ' · 预览'),MOB)
    old=None
    def layer(xf,xb,w,z,cut,material,c2=None):
        nonlocal old
        e=c2 or cut
        line=[(xf,-w+cut,z),(xf,w-cut,z),(xf-cut,w,z),(xb+e,w,z),(xb,w-e,z),(xb,-w+e,z),(xb+e,-w,z),(xf-cut,-w,z)]
        if old is not None:
            for i in range(8):b.face([old[i-1],old[i],line[i],line[i-1]],material,True)
        else:b.face(list(reversed(line)),'matblack')
        old=line
    layer(2.132,-2.133,.821,.155,.143,m)
    layer(2.234,-2.191,.844,.26,.154,'carblack')
    layer(2.236,-2.216,.879,.634,.195,m)
    layer(2.188,-2.192,.89,.743,.187,m)
    layer(1.221,-2.061 if suv else -1.99,.845,.894,.077,m)
    layer(1.204,-1.989 if suv else -1.71,.817,.936,.081,m)
    rz=1.586 if suv else 1.389
    layer(.49,-1.768 if suv else -1.023,.724,rz,.106,'carwindow')
    layer(.427,-1.733 if suv else -.92,.716,rz+.047,.153,m)
    b.face(old,m)
    for s in [-1,1]:
        for x in [-1.415,1.38]:tire(b,x,s*.826,.317,.317,.202,high)
        if high:
            for x in [-.99,-.22,.879]:
                b.block((x,s*.891),.148,.022,.759,.029,'silver')
            for x1,x2 in [(1.162,.393),(-.162,-.23),(-1.621,-1.02 if not suv else -1.553)]:
                b.rod((x1,.835*s,.902),(x2,.722*s,rz+.009),.046,'carblack',5)
            b.rod((.741,.754*s,.916),(.751,.96*s,.976),.04,'iron',6)
            oval(b,(.76,s*1.011,1),(.103,.131,.077),m)
            b.block((2.228,s*.52),.048,.279,.576,.137,'frosted')
            b.block((-2.218,s*.551),.041,.29,.553,.15,'brakelamp')
            b.block((2.24*s,0),.016,.441,.413,.115,'fleetblue')
            b.block((0,s*.886),2.03,.025,.293,.033,'carblack')
            if suv:b.rod((-1.693,s*.509,rz+.086),(.269,s*.509,rz+.086),.032,'steel',7)
    if high:
        b.block((2.239,0),.032,.715,.571,.146,'matblack')
        b.block((2.266,0),.033,.512,.596,.02,'silver')
        b.block((-2.225,0),.044,.451,.448,.107,'fleetblue')
        b.block((-.247,0),.893,1.141,rz+.048,.013,'carwindow')
    return b.save((0,0,0),True)
def shuttle(high):
    b=Body('校内接驳车'+(' · 细节' if high else ' · 预览'),MOB)
    b.block((0,0),4.416,1.442,.205,.246,'fleetblue')
    b.block((0,0),4.521,1.476,.438,.105,'fleetwork')
    if high:
        from coach import bodywork
        bodywork(b)
    else:b.block((.076,0),4.767,1.521,2.057,.13,'fleetwork')
    for s in [-1,1]:
        for x in [-1.6,1.738]:tire(b,x,s*.652,.287,.287,.231,high)
        b.block((.07,s*.757),2.64,.124,.244,.074,'iron')
        b.rod((2.17,s*.677,.821),(1.845,s*.669,2.101),.046,'fleetwork',8)
        b.rod((-2.095,s*.669,.388),(-2.095,s*.669,2.076),.04,'fleetwork',8)
        for x in [-1.484,-.608,.274,1.16]:
            b.rod((x,s*.684,.44),(x,s*.684,2.068),.024,'matblack',8)
            if high:
                b.rod((x,s*.686,1.061),(x+.243,s*.686,1.068),.023,'silver')
                b.rod((x+.243,s*.686,1.068),(x+.209,s*.686,.862),.023,'silver')
                b.rod((x,s*.684,1.198),(x,s*.684,1.561),.031,'teak2',8)
        if high:
            oval(b,(2.08,.84*s,1.523),(.047,.109,.137),'matblack',10,6)
            b.rod((2.031,.65*s,1.408),(2.068,.86*s,1.501),.019,'matblack',6)
            b.block((2.273,s*.53),.046,.19,.632,.121,'nightlight')
            b.block((-2.21,s*.52),.056,.167,.402,.092,'brakelamp')
            b.block((0,.769*s),4.5,.018,2.072,.025,'fleetblue')
    b.block((2.085,0),.373,1.398,.497,.352,'fleetwork')
    b.block((2.256,0),.106,1.481,.28,.228,'fleetblue')
    b.block((-2.141,0),.173,1.387,.535,.307,'fleetwork')
    b.block((1.807,0),.343,1.351,.766,.122,'iron')
    b.block((1.97,0),.681,1.487,1.889,.164,'fleetwork')
    b.face([(2.171,-.675,.824),(2.171,.675,.824),(1.844,.67,2.065),(1.844,-.67,2.065)],'clearvehicle')
    if high:
        b.rod((2.054,-.159,1.325),(2.142,-.611,1.128),.016,'matblack',6)
        b.rod((2.18,.043,.899),(2.097,-.487,1.357),.016,'iron',6)
        b.rod((1.77,.344,.788),(1.571,.344,1.014),.031,'graphite',8)
        pts=[(1.571+.134*cos(a),.344+.174*sin(a),1.014+.093*cos(a)) for a in np.linspace(0,2*pi,16)]
        for p,q in zip(pts,pts[1:]):b.rod(p,q,.018,'matblack')
    for x in [-1.484,-.608,.274,1.16]:
        b.block((x+.216,0),.362,1.24,.546,.242,'vinyl')
        b.block((x+.20,0),.434,1.315,.788,.103,'warmseat')
        b.block((x,0),.092,1.312,.874,.379,'vinyl')
        if high:
            for s in [-1,1]:
                oval(b,(x+.042,s*.312,1.076),(.076,.308,.251),'warmseat',12,6)
                b.rod((x+.013,s*.61,.848),(x-.036,s*.61,1.34),.019,'matblack')
            b.rod((x-.036,-.61,1.34),(x-.036,.61,1.34),.019,'matblack')
    return b.save((0,0,0),True)
def bicycle(m,high):
    b=Body('自行车 · '+m+(' · 细节' if high else ' · 预览'),MOB)
    def bar(p,q,r=.019,mat=m,n=6):b.rod(p,q,r,mat,n)
    def wire(x,r,n,rs,mat,z=.338,y=0):
        pts=[(x+r*cos(a),y,z+r*sin(a)) for a in np.linspace(0,2*pi,n+1)]
        for p,q in zip(pts,pts[1:]):bar(p,q,rs,mat,5)
    for x in [-.512,.512]:
        wire(x,.316,24 if high else 14,.023,'rubber')
        bar((x,-.073,.338),(x,.073,.338),.039,'graphite')
        if high:
            wire(x,.289,24,.008,'steelrim')
            for j in range(14):
                a=pi*j/7
                bar((x,.045*(1-2*(j%2)),.338),(x+.294*cos(a),0,.338+.294*sin(a)),.003,'silver',4)
        for s in [-1,1]:
            bar((x,s*.044,.338),(.349 if x>0 else -.218,s*.031,.788),.014)
    bar((-.158,0,.324),(.367,0,.724),.036)
    bar((-.213,0,.718),(.33,0,.828),.023)
    bar((-.088,0,.298),(-.239,0,.845),.026)
    bar((-.229,0,.736),(-.263,0,.936),.018,'metal')
    bar((-.512,0,.338),(-.088,0,.298),.017)
    bar((.376,0,.709),(.277,0,1.026),.022,'silver')
    bar((.277,-.271,1.026),(.277,.271,1.026),.016,'matblack')
    oval(b,(-.245,0,.936),(.145,.094,.039),'rubber',8,4)
    if high:
        wire(-.108,.102,13,.011,'iron',.336,.051)
        bar((-.106,-.106,.33),(-.106,.106,.33),.019,'graphite')
        for k in [-1,1]:
            bar((-.106,k*.102,.33),(-.106+.136*k,k*.102,.337),.015,'steel')
            b.block((-.106+.136*k,k*.12),.071,.101,.317,.023,'matblack')
            bar((.277,k*.177,1.026),(.277,k*.289,1.026),.021,'rubber')
        bar((-.133,.044,.365),(-.183,.165,.014),.011,'graphite')
        if m in ('yellowbike','bluebike','greenbike'):
            b.block((.525,0),.213,.323,.736,.019,'graphite')
            for side in [-1,1]:
                for y in np.arange(-.156,.169,.055):
                    bar((.525+.106*side,y,.747),(.525+.154*side,y*1.12,.897),.004,'graphite',4)
                bar((.525+.154*side,-.183,.899),(.525+.154*side,.183,.899),.009,'graphite',4)
                bar((.376,.183*side,.899),(.679,.183*side,.899),.009,'graphite',4)
            b.block((.685,0),.031,.256,.786,.102,m)
    return b.save((0,0,0),True)
def parking_bays(posts):
    from planted import kw,zx,ny
    rng=posts.rng
    b=Body('地面停车位 · 划线与挡轮器',MOB)
    models=[('carwhite',False),('cargrey',True),('carblack',False),('carwhite',True),('carred',False),('carblue',False)]
    used=[];cleared=0
    for c,l,w,deg in parking:
        a=Axis(c,radians(deg));n=int((l-1)/2.63)
        for sign in ([-1,1] if w>14.2 else [1]):
            for i in range(n):
                x=(i-(n-1)*.5)*2.63;y=sign*(w*.5-2.99)
                p=a(x,y);g=a.r(x,y,2.619,5.21)
                if not posts.possible.covers(g) or posts.near(p,1.35) or any(dist(p,u)<2.55 for u in used):continue
                used.append(p)
                # S1/G1: the lower Decai row is north of the stone sign.
                # Keep other rows' spacing and random stream independent.
                decai=c==(-221,337) and sign<0
                skip=decai and not (i<=2 or 8<=i<=12)
                if c==(-221,337) and sign>0 and 2<=i<=7:skip=True
                if c==(-116,490) or dist(c,kw(58.735,28.554))<.01:skip=True
                if dist(c,zx(35.38,87.70))<.02:skip=True
                if skip:cleared+=1
                if decai and i>=8:y=-2.849
                if not skip:
                    for s in [-1,1]:
                        b.block(a(x+1.271*s,y),.075,5.227,.096,.009,'line',a.t)
                        b.block(a(x+.76*s,y+sign*1.904),.57,.134,.096,.113,'rubber',a.t)
                        b.block(a(x+.76*s,y+sign*1.904),.276,.14,.21,.018,'gold',a.t)
                    b.block(a(x,y+sign*2.576),2.579,.082,.096,.009,'line',a.t)
                posts.add(p,1.26)
                if rng.random()>.561:continue
                theta=a.t-sign*pi/2+(pi if rng.random()<.217 else 0)+rng.uniform(-.036,.036)
                model=rng.choices(list(range(len(models))),[27,17,21,13,5,4])[0]
                sc=rng.uniform(.913,1.022)
                q=a(x+rng.uniform(-.13,.13),y+rng.uniform(-.129,.119))
                if not skip and not (c==(-78,437) and sign>0):
                    posts.group['汽车'+str(model)].append(((*q,.096),theta,(sc,sc,sc)))
    # A single bay along the north arcade (Z1). The old footprint in
    # parking is consumed above to keep the rest of the random stream stable.
    step=2.634
    for j in range(20):
        x=35.381+step*(j-9.5)
        b.block(zx(x,87.996),.078,5.213,.151,.006,'line',zx.t)
    b.block(zx(35.381,85.424),step*19,.084,.151,.006,'line',zx.t)
    for j,model in enumerate([3,0,1,None,2,2,1,0,1,0,2,None,1,0,2,None,2,3,0]):
        x=35.381+step*(j-9)
        for s in (-1,1):
            q=zx(x+s*.751,86.034)
            b.block(q,.578,.139,.153,.096,'rubber',zx.t)
            b.block(q,.263,.143,.245,.01,'gold',zx.t)
        if model is None:continue
        p=zx(x+.073*cos(7*j),88.063+.054*sin(2.31*j),.154)
        theta=zx.t+(-pi/2 if j in (0,2,9,12) else pi/2)+.019*sin(j*4.56)
        posts.group['汽车'+str(model)].append((p,theta,(.967+.028*cos(1.78*j),)*3))
    # C1/C10: cars and low wheel stops on the south side of the portico.
    for j,model in enumerate([1,None,3]):
        y=25.445+2.80*j
        for side in [-1,1]:
            q=ny(51.412,y+side*.728)
            b.block(q,.146,.559,.106,.113,'rubber',ny.t)
            b.block(q,.141,.289,.22,.008,'gold',ny.t)
        if model is None:continue
        posts.group['汽车'+str(model)].append((ny(53.453,y,.106),ny.t+pi*(j==0)-.006*j,(.991,)*3))
    # Kaiwu. Leave the area by the nameplate open, as in K1.
    for x,y,n,sign in [(62.736,27.692,8,1),(69.179,17.026,3,-1)]:
        for j in range(n+1):
            b.block(kw(x+2.587*j,y),.082,5.098,.134,.005,'line',kw.t)
        b.block(kw(x+1.2935*n,y+sign*2.516),2.587*n,.074,.134,.005,'line',kw.t)
        for j in range(n):
            for side in [1,-1]:
                q=kw(x+(j+.5)*2.587+side*.74,y+sign*1.916)
                b.block(q,.578,.139,.135,.097,'rubber',kw.t)
                b.block(q,.268,.141,.228,.009,'gold',kw.t)
    posts.group['汽车0'].append((kw(76.948,27.66,.138),kw.t-pi/2+.014,(.986,)*3))
    from jishi_front import parked_cars
    for j,spot in parked_cars():posts.group['汽车'+str(j)].append(spot)
    b.save()
    for j,(m,suv) in enumerate(models):
        cloud(('SUV' if suv else '轿车')+' · '+m,MOB+'/停车区',posts.group['汽车'+str(j)],car(m,False,suv),car(m,True,suv) if HI else None,SD)
    # Few occupied traffic lanes. Do not obstruct the central sight lines.
    for s,d,j in [(78,1,0),(141,-1,3),(213,1,2),(293,-1,1),(383,-1,5),(483,1,0),(597,-1,4),(614,1,1)]:
        a=station(spine,s)
        p=a(0,-d*5.71)
        m,mode=models[j]
        posts.group['通行'+str(j)].append(((*p,.073),a.t+(pi if d<0 else 0),unit_scale))
    for j,(m,mode) in enumerate(models):
        cloud('大道 · '+m,MOB+'/中央大道',posts.group['通行'+str(j)],car(m,False,mode),car(m,True,mode) if HI else None,SD)
    for s,d,h in [(53.8,-6.81,0),(170.,6.782,pi),(363.,-6.72,0)]:
        a=station(spine,s)
        p=a(0,d)
        posts.group['接驳车'].append(((*p,.073),a.t+h,unit_scale))
    cloud('校园巴士 · 开放式接驳车',MOB+'/中央大道',posts.group['接驳车'],shuttle(False),shuttle(True) if HI else None,SD)
    if HI:
        from coach import busletters,waiting
        busletters(posts.group['接驳车'])
        waiting()
    print('[Streets]',len(used)-cleared,'parking spaces')
def bike_parking(posts):
    b=Body('非机动车停放区 · 钢架与边线',MOB)
    rng=posts.rng
    options=['yellowbike','bluebike','greenbike','navybike','mattebike']
    lines_used=[]
    def bike_line(a,x,y,n,d,hero=False,level=0.):
        c=a(x,y);theta=a.t
        if any(dist(c,p)<9 for p in lines_used):return False
        def place(j):return a(x+(j-(n-1)*.5)*.742,y)
        if any(posts.reject(place(j),.706) or not hero and not shp.contains_xy(posts.footing,*place(j)) for j in range(n)):return False
        if any(posts.reject(a(x+(j-(n-1)*.5)*.742,y+s*.851),.242) for j in range(n) for s in [1,-1]):return False
        lines_used.append(c)
        b.block(c,n*.742+.08,1.992,-.039,.148+level,'basalt',theta)
        b.block(c,n*.742,1.982,level+.109,.011,'path2',theta)
        for s in [-1,1]:b.block(a(x,y+s*.915),n*.742,.054,level+.121,.005,'white',theta)
        b.block(a(x,y+d*.651),n*.742,.073,level+.124,.052,'metal',theta)
        for j in range(n):
            u=x+(j-(n-1)*.5)*.742
            p=place(j)
            posts.add(p,.712)
            for s in [-1,1]:
                b.rod(a(u+s*.091,y+d*.651,level+.166),a(u+s*.091,y+d*.725,level+.444),.018,'metal',6)
            b.rod(a(u-.097,y+d*.725,level+.444),a(u+.097,y+d*.725,level+.444),.018,'metal',6)
            if rng.random()>.81:continue
            m=rng.choices(options,weights=[22,28,14,19,16])[0]
            sc=rng.uniform(.927,1.041)
            pos=a(u,y+rng.uniform(-.095,.06)*d,level+.122)
            posts.group[m].append((pos,theta+d*pi/2+rng.uniform(-.054,.043),(sc,sc,sc)))
        return True
    from catalog import PG
    community=Axis(PG(-19.34,-11.62),PG.t)
    for x,y in [(0,0),(-.665,1.682),(1.305,-.748)]:
        if bike_line(community,x,y,8,-1,True,.046):break
    for y,d in [(11.611,1),(-11.817,-1)]:
        for u in [37,52,65,81]:
            for off in [0,1.12,-1.12,1.8]:
                if bike_line(station(spine,u),off,y,6,d,True):break
    for i,r in REG.items():
        if i in specials or r['g'].area<345 or r['group'] not in (LAB,LIFE,TEACH,EXTRA):continue
        c,l,w,t=extent(r['g']);a=Axis(c,t);k=0
        for d in [-1,1]:
            for f in [.32,-.29,.21,-.375,.14,-.15]:
                n=9 if l>49 else 6
                if k>=(2 if l>46 else 1):break
                # Keep the full approach to the reconstructed western canteen clear.
                offset=l*f+({-.29:10.32,-.375:-4.721}.get(f,0.0) if i==266233209 and d==-1 else 0.0)
                # The short side of the sixth hall now meets a stair, so
                # put the rack along the return path on the terrace side.
                if i==1540669968 and d==-1 and f==.32:
                    if bike_line(PG,-27.823,20.769,9,-d,True,.046):k+=1
                    else:
                        if bike_line(PG,-28.594,18.63,9,-d,True,.046):k+=1
                    continue
                level=.046 if i==1540669969 and d==-1 and offset<0 else .0
                if bike_line(a,offset,(w*.5+3.113)*d,n,-d,level=level):k+=1
    # Scattered bicycles in G1, parked ahead of the two short hedges.
    # The row in P2/33 leaves the steps and escalator completely clear.
    for x,y,t,paint in [(-39.04,-6.747,.07,'mattebike'),(-33.514,-6.67,-.314,'navybike'),(-19.306,-7.387,-.471,'greenbike')]:
        posts.group[paint].append((PG(x,y,.164),PG.t+t+pi/2,(1.,1.,1.)))
    from planted import kw
    for i,j in enumerate((0,1,2,4,5,7,8,9,11,13)):
        side=1 if j%3 else -1
        theta=kw.t+(.052,-.034,.018,-.087)[i%4]+(pi if side>0 else 0)
        loc=kw(66.254+side*1.089,41.976+j*.764,.146)
        posts.group[options[(2*j+1)%5]].append((loc,theta,(.98,)*3))
    from materials_hall import entry
    for x,y,turn,paint in [(5.87,-17.7,.188,'greenbike'),(4.86,-17.476,-.229,'bluebike'),
                            (7.076,-16.132,.44,'navybike'),(9.868,-13.96,.173,'bluebike'),(11.03,-13.439,-.196,'greenbike')]:
        b.block(entry(x,y),.81,1.8,.037,.096,'paving2',entry.t+turn)
        posts.group[paint].append((entry(x,y,.135),entry.t+turn+pi/2,(.966,.966,.966)))
    b.save()
    from jishi_front import parked_bikes
    for paint,spot in parked_bikes():posts.group[paint].append(spot)
    for j,m in enumerate(options):
        cloud('单车 · '+m,MOB+'/非机动车',posts.group[m],bicycle(m,False),bicycle(m,True) if HI else None,SD)
    print('[Streets]',len(lines_used),'bicycle racks')
def mobility(posts):
    parking_bays(posts)
    bike_parking(posts)
if __name__=='__main__':
    p=Posts().lamp_positions().signs()
    mobility(p)
    print({k:len(v) for k,v in p.group.items()})
    print(stats)
