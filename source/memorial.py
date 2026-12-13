"""Photo-constrained entrance sculpture and garden. Dimensions estimated from G1, S1."""
from terrain import *
import weather
palette("""
gateplaza=a69887 gateband=847c73 gatelight=b0aaaa
blackstone=373539 bluestone=514e4c steelbar=b3b9b3 grail=979b9d brickgrey=675e56
ochrestone=b89464 darkseam=694529
blade_cut=93a637 blade_star=5a832d blade_light=b0b745 blade_deep=3c6325
bloom_gold=ffae15 bloom_yellow=f5cf3d bloom_coral=ce4430 seed=8d4c21
redlamp=d9352e moonstone=d1c6aa flag=f8f8ef polished=757269 bronze=775242
corona0=6b1517 corona1=8d1c1f corona2=b02724 corona3=cf3930 corona4=b51e22 corona5=e03b37 corona6=dc4433 corona7=c12426
entrancesilver=cad0cc archlamp=f6f8eb richred=b51f39
""")
def move_vertical(dst,src,ax,offset):
    dst.batch([ax(x,offset-y,z) for x,z,y in src.v],src.f,'chalk')
    if src.f:dst.m[-len(src.f):]=src.m
def shallow_rock(b,ax,high=True):
    """Build a continuous relief around a recessed face; survey plane X Z, front normal -Y."""
    rnd=random.Random(1094)
    trace=[(392,640),(387,605),(380,587),(377,547),(383,522),(399,488),(419,446),
           (431,417),(453,392),(473,366),(483,362),(498,367),(538,375),(576,384),
           (600,392),(634,395),(655,401),(685,413),(705,418),(732,423),(756,420),
           (779,427),(787,446),(800,473),(812,500),(818,523),(813,547),(797,571),
           (778,587),(753,618),(743,638),(688,648),(523,648),(464,642)]
    world=lambda x,y:((x-598)*.0133,(630-y)*.0133+.823)
    outline=Polygon([world(x,y) for x,y in trace])
    a,z=world(610,488)
    plate=box(*world(473,525),*world(747,452))
    # Insert corner rays as well as intermediate ones to preserve all corners.
    angles=set()
    for shp0 in [plate,outline]:
        for p,q in edges(shp0):
            n=max(1,ceil(dist(p,q)/(.046 if HI else .28)))
            for j in range(n):
                v=lerp(p,q,j/n)
                angles.add(round(atan2(v[1]-z,v[0]-a),6))
    angles=sorted(angles)
    def sample(obj,u):
        p=LineString([(a,z),(a+7*cos(u),z+7*sin(u))])
        return tuple(nearest_points(Point(a,z),obj.exterior.intersection(p))[1].coords[0])
    B=[sample(plate,v) for v in angles];C=[sample(outline,v) for v in angles]
    ng=len(B)
    def stitch(l,r,group=0):
        for i in range(ng):
            j=(i+1)%ng
            p,q,s,t=l[i],l[j],r[j],r[i]
            if group==0:material='cutshade'
            else:
                x,y,h=t
                f=sin(3.7*x+1.34*h)+.54*cos(h*1.3-x*2.7)+.35*sin(x*7+h*4.1)
                material='rocklight' if f>1.14 else 'rockgold' if f>.03 else 'rockskin'
                if group!=3:material='rockskin'
                if group==3:material='rockskin' if f<.46 else 'rockgold'
            v=[ax(*e) for e in [p,t,s,q]]
            if group==0:b.face(v,material)
            else:
                if rnd.random()>.5:v=v[1:]+v[:1]
                b.face([v[0],v[1],v[2]],material,True)
                b.face([v[0],v[2],v[3]],material,True)
    recess=-1.076
    last=[(x,recess,h) for x,h in B]
    n=59 if HI else 8
    for i in range(n+1):
        band=[]
        f=i/n
        for u,p,q in zip(angles,B,C):
            x,h=lerp(p,q,f)
            w=sin(2*x+1.9*h)*.047+sin(5.4*x-1.6*h)*.051+.041*cos(4*h+.3*x)
            w+=.014*sin(12*x+8*h)*sin(h*18-x*6)+.006*cos(32*x+2.6*h)
            y=-1.156+.285*f**3.4+.076*sin(3.1*u-1)*f+w*(.32+f)
            y-=.19*min(f*3.8,1)*math.exp(-((x+2.17-.48*(h-1.75))/.37)**4-((h-2.1)/1.02)**4)
            y+=.156*f*math.exp(-((x+.3)/1.1)**4-((h-1.6)/.64)**4)
            # Left exfoliation line, central basal cavity and right traces of ferrous staining.
            u=x+2.67-.849*(h-1.056)-.043*sin(h*6)
            y+=.109*f*math.exp(-(u/.058)**2-((h-1.67)/.61)**4)
            y-=.039*f*math.tanh(17*u)*math.exp(-(u/.28)**2-((h-1.67)/.67)**4)
            y+=.315*f*math.exp(-((x-.296)/.492)**6-((h-1.175)/.285)**6)
            y+=.056*f*math.exp(-((x-.395)/.49)**4-((h-1.436)/.074)**2)
            band.append((x,y,h))
        stitch(last,band,0 if i==0 else 1);last=band
    for i,(y,r) in enumerate([(-.39,1.011),(-.11,1),(.41,.971),(.81,.906),(1.06,.758),(1.2,.531),(1.28,.27)]):
        band=[]
        for v,(x,h) in zip(angles,C):
            k=r+.026*sin(9.1*v-y)+rnd.uniform(-.009,.009)
            band.append((x*k+.04*sin(3*h),y+.06*sin(4.5*v)+rnd.uniform(-.047,.047),(h-2.2)*k+2.2-.1*y))
        stitch(last,band,3);last=band
    for i in range(ng):
        b.face([ax(*last[(i+1)%ng]),ax(*last[i]),ax(0,1.34,2.21)],'rockskin',True)
    # Cut each calligraphic stroke through the facing and recess its enamel surface.
    strokes=shp.from_geojson((ROOT/'source/inscription.json').read_text(encoding='utf8'))
    detail=Body('题字','')
    detail.plane(plate-strokes,.0,'rockcut')
    detail.plane(strokes,-.016,'ink')
    for p,q in edges(strokes):
        detail.face([(*p,.0),(*q,.0),(*q,-.016),(*p,-.016)],'darkseam')
    move_vertical(b,detail,ax,recess)
def flower_patch(b,p,rng,size=1,accent='bloom_gold',count=8):
    x,y,z=p
    for i in range(count):
        t=2*pi*i/count+rng.uniform(-.44,.44)
        length=rng.uniform(.067,.162)*size
        tip=shift(p,length,t)
        mid=lerp(p[:2],tip,.54)
        side=length*.226
        h=z+length*rng.uniform(.29,.74)
        m=rng.choice(['blade_star','blade_deep','blade_deep','blade_star','blade_light','blade_cut'])
        a=(*shift(mid,side,t+pi/2),h)
        c=(*shift(mid,-side,t+pi/2),h-.01)
        d=(*tip,h+rng.uniform(-.034,.037))
        e=(*mid,h+.014)
        b.face([p,c,d,e],m,True);b.face([p,e,d,a],m,True)
    if accent:
        fz=z+rng.uniform(.105,.174)*size
        c=shift(p,rng.uniform(.0,.084),rng.random()*pi*2)
        b.rod(p,(*c,fz),.0042*size,'blade_star',4)
        for j in range(7):
            t=j*2*pi/7
            l=rng.uniform(.03,.045)*size
            b.face([(*c,fz),(*shift(c,l*.75,t-.46),fz+.02),(*shift(c,l,t),fz+.022),(*shift(c,l*.75,t+.46),fz+.017)],accent,True)
        b.cyl(c,.014*size,fz,.009*size,'seed',6)
def flower_ring():
    n=24;step=2*pi/n
    red={'blade_deep':'corona0','blade_star':'corona1','blade_cut':'corona2','blade_light':'corona3',
        'bloom_gold':'corona4','bloom_yellow':'corona5','seed':'corona6','bloom_coral':'corona7'}
    for k in range(3):
        b=Body('校名石 · 季花分区 '+str(k+1),GREEN)
        rng=random.Random(83+k*95)
        for j in range(5,317 if HI else 36):
            r=math.sqrt(rng.uniform(1.04**2,4.94**2));t=rng.uniform(0,step)
            z=(.601+.17*(4.8-max(2.57,r)) if r<4.025 else .588+.041*(4.91-r))
            start=len(b.m)
            flower_patch(b,(*shift((0,0),r,t),z),rng,1.139 if HI else 2.2,rng.choice(['bloom_gold','bloom_yellow','bloom_gold']) if r<4.025 and rng.random()<.243 else None,8 if HI else 4)
            if r<4.025:
                b.m[start:]=[red.get(s,s) for s in b.m[start:]]
        me=b.save((0,0,0),True)
        if me:
            for m in me.materials:
                for g,cr in red.items():
                    if m.name==cr:m['花期01']=PALETTE[cr];m['花期02']=PALETTE[g]
        for j in range(k,n,3):instance(me,GREEN+'/校名石花坛','花坛 · '+str(j+1),(*entrance,0.),entry.t+step*j)
def sculpture():
    a=entry;t=a.t
    b=Body('校名石 · 凿面与嵌字',STREET,{'依据':'G1/02 正面摄影轮廓、S1 位置。侧面和背面为推断。'})
    shallow_rock(b,a)
    # Share normals across the sculpted surface, retaining sharp edges on the inscription.
    points={};welded=[];smooth=set(b.smooth)
    for j,face in enumerate(b.f):
        v=[]
        for k in face:
            p=b.v[k]
            key=p if j in smooth else (j,k)
            if key not in points:points[key]=len(welded);welded.append(p)
            v.append(points[key])
        b.f[j]=tuple(v)
    b.v=welded
    ob=b.save()
    if HI and ob:
        # Vertex field in the local stone plane. Manual traces from G1/02, independent of the rock map.
        x,y,z=np.array(welded).T
        u=(x-a.c[0])*a.u+(y-a.c[1])*a.v
        v=(y-a.c[1])*a.u-(x-a.c[0])*a.v
        s=np.sin
        def weight(c,h,w,d,k=0.,n=2):
            w0=(u-c+k*(z-h)+.024*s(z*11+1.7*u)+.017*s(u*35+z*23))/w
            d0=(z-h+.03*s(7*u-.9*z)+.012*s(29*u+1.92*z))/d
            return np.exp(-(w0**n+d0**n))
        iron=.68*weight(.193,3.828,1.59,.706,0,4)+.71*weight(-1.176,3.952,.252,.716,-.101,4)
        iron+=.59*weight(.15,3.882,.115,.664,.12)+.42*weight(1.551,3.808,.086,.749,.35)
        iron+=.947*weight(.246,1.178,.529,.275,0,6)+.62*weight(.221,1.422,.447,.074,0,4)
        iron+=.773*weight(1.498,1.689,.074,.66,-.128)+.51*weight(1.691,1.596,.082,.736,.09)
        iron+=.995*weight(1.976,1.883,.103,.622,.301)+.629*weight(1.496,1.342,.279,.453,-.31)
        iron+=.96*weight(-2.183,1.603,.093,.679,-.849)+.31*weight(-1.434,1.87,.13,.52,.577)
        iron+=.41*weight(-1.676,2.753,.733,.062,-.31)
        damp=np.clip(.82-.61*v,0.,1.)*np.clip(1.-np.clip(iron,0,1.59)*.557,.087,1.13)
        values=(damp*np.clip(1+.16*v,0,1)+.14).astype(np.float32)
        values[v>-.1]=1.
        ob.data.attributes.new('iron_stains','FLOAT','POINT').data.foreach_set('value',values)

    b=Body('南门 · 双阶花坛与地灯',STREET)
    r0=5.97;z=.145
    for j in range(2):
        r=r0-j*.54;h=.191
        b.cyl(entrance,r,z,h,'blackstone',96)
        b.cyl(entrance,r+.027,z+h-.054,.054,'bluestone',96)
        if HI:
            for i in range(66):
                u=t+i*2*pi/66
                b.block(shift(entrance,r,u),.047,.014,z+.008,h-.019,'brickgrey',u)
        for i in range(9):
            u=t+i*2*pi/9
            for s in [-1,1]:
                b.block(shift(shift(entrance,r+.005,u),.076*s,u+pi/2),.021,.15,z+.055,.059,'redlamp' if s<0 else 'chalk',u)
        z+=h
    b.cyl(entrance,5.03,z-.02,.125,'blade_deep',96,4.76)
    b.cyl(entrance,4.76,z+.105,.022,'blade_deep',96,4.)
    b.cyl(entrance,4.004,z+.106,.156,'corona0',96,3.942)
    b.cyl(entrance,3.942,z+.262,.179,'corona1',96,2.32)
    b.cyl(entrance,2.32,z+.437,.034,'corona1',56,1.72)
    for i in range(9):
        u=t+(i+.56)*2*pi/9
        p=shift(entrance,4.321,u)
        b.cyl(p,.046,.5,.273,'steel',8)
        b.block(p,.168,.213,.754,.154,'zinc',u)
        b.block(shift(p,.094,u+pi),.025,.191,.81,.075,'lamp',u)
        for j in [-1,1]:b.block(shift(p,j*.119,u+pi/2),.17,.037,.759,.149,'steel',u)
    b.save()
    flower_ring()
def university_bridge():
    a=entry;t=a.t
    b=Body('大学桥 · 主入口广场与桥面',ROAD+'/跨水桥梁',{'说明':'两条通行线共享校园入口铺装。'})
    b.block(a(0,-31.5),44.7,26.4,-.46,.589,'plinth',t)
    b.block(a(0,-31.5),44.6,26.6,.129,.01,'paving',t)
    for s in (-1,1):
        u=s*22.09
        b.block(a(u,-31.6),.54,24,.134,.38,'stone',t)
        for j in range(10):
            b.block(a(u,-42.9+j*2.51),.4,.36,.514,.63,'limestone',t)
        b.block(a(u,-31.6),.45,23.5,1.14,.13,'limestone',t)
        if HI:
            for j in range(40):b.block(a(u,-42.9+j*.581),.12,.13,.4,.73,'cement',t)
    floorplan=(circ(entrance,26.27,96)|a.r(0,-22.5,44.6,45))&site
    floorplan=(floorplan&dry)|(a.r(0,-31.5,44.6,26.61))
    b.plane(floorplan,.141,'gateplaza')
    b.plane(circ(entrance,12.37,96),.143,'gateband')
    b.plane(ring(entrance,12.47,.23,96),.144,'bluestone')
    b.plane(ring(entrance,8.09,.14,96),.144,'bluestone')
    b.plane(ring(entrance,6.5,.11,96),.144,'bluestone')
    for i in range(48):
        u=t+i*pi/24
        b.band(shift(entrance,6.13,u),shift(entrance,12.37,u),.024,.144,.002,'polished')
    for s in (-1,1):
        for j in range(3):
            off=s*(13.4+4.1*j)
            b.plane((a.r(off,-20,.376,90)&floorplan),.144,'gatelight')
        for k in (-4.15,4.15):
            b.block(a(s*5.7+k,-31.45),.22,26.5,.145,.004,'chalk',t)
    for j in range(13):
        y=-43+j*4.14
        b.plane((a.r(0,y,50,.325)&floorplan)-circ(entrance,12.47),.145,'gatelight')
    for j in [-3,-2,-1,0,1,2,3]:
        b.plane((a.r(j*4.15,-14.01,.273,76.)&floorplan)-circ(entrance,12.48),.1451,'gatelight')
    f=a(0,-52.8)
    b.plane(circ(f,18.53),.13,'paving2')
    b.plane(circ(f,15.9),.132,'paving')
    for j in range(12):
        u=t+j*pi/6
        b.plane(Polygon([f,shift(f,15.9,u+.04),shift(f,15.9,u-.04)]),.133,'greywalk')
    b.plane(circ(f,4.86),.134,'apron')
    # A single row of tapered stones follows the centreline on the bridge.
    for j in range(11):
        y=-7.544-1.723*j
        p=a(.293,y)
        b.block(p,.407,.514,.149,.042,'stone',t)
        b.batch([a(.293+x*w,y+d*length,z) for z,w,length in [(.191,.206,.255),(.533,.151,.204),(.56,.126,.176)]
                   for x,d in [(-1,-1),(1,-1),(1,1),(-1,1)]],
             [(3,2,1,0),(8,9,10,11)]+[(i+k*4,(i+1)%4+k*4,(i+1)%4+(k+1)*4,i+(k+1)*4) for k in range(2) for i in range(4)],'rockcut')
    for j in [-1,1]:
        for x,y in [(18.937,-8.31),(15.837,12.131),(19.324,5.931)]:
            q=a(x*j,y);b.cyl(q,.064,.178,.442,'iron',10)
            b.cyl(q,.086,.619,.112,'lamp',10)
        # Wide rings around mature trees on either side of the threshold.
        p=(-159.62,-206.7) if j<0 else (-120.06,-229.77)
        b.cyl(p,2.348,.128,.181,'stone',48)
        b.cyl(p,2.154,.309,.014,'mulch',48)
    for j in [-1,1]:
        b.block(a(18.33*j,-40.34),4.1,2.35,.142,2.52,'glass2',t)
        b.block(a(18.33*j,-40.34),5.6,3.45,2.67,.32,'metal',t)
        b.block(a(18.33*j,-40.34),5.8,3.55,2.99,.074,'blueglass',t)
        for k in (-1,1):
            for l in (-1,1):
                b.block(a(18.33*j+1.98*k,-40.34+1.14*l),.13,.13,.148,2.52,'trim',t)
    b.save()
def entrance_monument():
    university_bridge()
    sculpture()
    if HI:
        from threshold import add
        add()
if __name__=='__main__':
    entrance_monument()
    print(stats)
