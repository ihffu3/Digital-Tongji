"""Low-detail off-campus context using clipped Overture footprints and OSM streets."""
from nearby import *
from scatter import *
from arbor import prototype
CITY='14  校外参照 · 远景简模'
palette("""
extlot=a6a79b extgrass=758057 extsoil=8b9174 extroad=555957 extrail=777978
e0=c9c6b7 e1=d8d2c2 e2=b2b5b5 e3=8f9697 e4=ab9380 e5=b1aa9f
etile=864e3f estrip=647787 eglass=485965 emet=99a2a1 edirt=938472
""")
def context():
    from frontage import teach,skip_standard,surroundings
    teach(CITY)
    rng=random.Random(122)
    ext=box(-1540,-1400,1532,1440)-board.buffer(-1.63)
    landscape=box(-7800,-7800,7800,7800)-board.buffer(-3)
    green=Body('外缘 · 远景地表',CITY)
    green.plane(landscape,-.91,'extgrass')
    land=union(poly(i) for i,(p,tg) in ways.items() if tg.get('natural')=='water' and len(p)>3 and Polygon(p).intersects(ext))
    land=union([land,poly(135485623),poly(384791122),poly(135382301)])&ext
    ext=ext-land
    green.plane(land,-.721,'water')
    green.plane(ext,-.062,'extgrass')
    types={}
    for i,(p,tg) in ways.items():
        k=tg.get('landuse')
        if len(p)>3 and k in ['commercial','industrial','residential','retail','construction']:
            poly0=poly(i).intersection(ext)
            if not poly0.is_empty:types[i]=poly0
    housing=union(g for i,g in types.items() if ways[i][1].get('landuse')=='residential')
    shp.prepare(housing)
    green.plane(housing,-.054,'extsoil')
    inds=union(g for i,g in types.items() if ways[i][1].get('landuse')!='residential')
    green.plane(inds,-.048,'extlot')
    ex=[]
    for i,(p,tg) in ways.items():
        k=tg.get('highway')
        if not k or len(p)<2:continue
        if k in ('footway','steps','path'):continue
        w=10.5 if k=='trunk' else 8.6 if k in ('primary','secondary') else 6.9 if k in ('tertiary','residential') else 4.47
        for g in lines(LineString(p).intersection(ext)):ex.append((g,w))
    externaldrive=union(g.buffer(w/2,quad_segs=3) for g,w in ex)
    green.plane(externaldrive.buffer(1.42,quad_segs=2)-board,-.025,'greywalk')
    green.plane(externaldrive-board,-.014,'extroad')
    # Elevated metro corridor north of Changji East Road.
    for i,(p,tg) in ways.items():
        if tg.get('railway') not in ('subway','light_rail','rail') or len(p)<2 or tg.get('tunnel'):continue
        for g in lines(LineString(p).intersection(ext)):
            if g.centroid.y<754:continue
            xy=list(g.simplify(.4).coords)
            green.line(xy,4.75,7.32,1.69,'concrete',.33)
            green.line(xy,3.57,9.01,.23,'extrail',.24)
            for j in np.arange(2,g.length,26):green.cyl(g.interpolate(j).coords[0],.83,-.05,7.43,'stone',8)
    green.save()
    near=Body('外缘 · 街坊与厂房',CITY,{'资料':'Overture Maps Buildings · OSM + East Asian Buildings · 高度推断'})
    far=Body('外缘 · 天际线',CITY)
    n=0;extbuild=[]
    for geom,a in ovt:
        if a.get('is_underground') or geom.area<36 or not ext.contains(geom.centroid):continue
        for g in polygons(geom):
            if g.area<36:continue
            c=g.centroid
            if g.distance(board)<1.26 or g.intersection(land).area>g.area*.35:continue
            g=g.simplify(.92)
            if g.is_empty or g.area<34:continue
            x,y=c.coords[0]
            house=housing.contains(c) or a.get('class') in ('residential','apartments','house')
            levels=a.get('num_floors')
            if not levels:
                if house:
                    if g.area<170:levels=rng.choice([2,2,3])
                    elif x>540 and y>280:levels=rng.choice([11,11,12,15])
                    elif x>479 and y>0 and g.area>465:levels=rng.choice([18,21,24])
                    elif y<0 and x<0 and g.area>630:levels=rng.choice([6,9,11,13])
                    elif y<-350:levels=rng.choice([5,6,6,7])
                    else:levels=rng.choice([3,4,5])
                else:
                    if g.area>1200:levels=rng.choice([2,3,3,4])
                    elif g.area>310:levels=rng.choice([2,3,4,5,6])
                    else:levels=rng.choice([1,2,2,3])
            z=float(a.get('height') or (levels*(3.14 if house else 3.94)+.45))
            m=rng.choice(['e0','e1','e2','e4','e5']) if house else rng.choice(['e0','e1','e2','e2','e3','e5'])
            top='etile' if house and levels<7 and rng.random()<.47 else rng.choice(['e3','emet','e2','e5','roof'])
            nearby=c.distance(site)<352
            b=near if nearby else far
            if skip_standard((x,y)):
                n+=1;extbuild.append(g);continue
            b.solid(g,-.095,z+.095,m,top,False)
            n+=1;extbuild.append(g)
            if g.area<180:continue
            if nearby:
                c1,l,w,t=extent(g)
                b.block(c1,min(l*.4,9.),min(w*.6,5.4),z,1.56,'e3',t)
                b.block(c1,min(l*.4,9.)+.54,min(w*.6,5.4)+.54,z+1.51,.22,'e1',t)
            if not nearby and levels<5:continue
            for p,q in edges(g,5.8):
                d=dist(p,q)
                if d<9 and not nearby:continue
                v=Axis(p,angle(p,q))
                count=max(2,round(d/3.57))
                for j in range(int(levels)):
                    lo=(j+.298)*z/levels
                    b.band(p,q,.106,lo,z/levels*.428,'estrip' if j%4 else 'eglass',-.926,.048)
                if nearby:
                    for j in range(1,count):b.block(v(j*d/count,-.099),.74,.21,0,z,m,v.t)
    print('[Context] %d external footprints'%n,flush=True)
    near.save();far.save()
    f=ROOT/'data/geo/skyline.local.geojson'
    if f.is_file():
        more=json.loads(f.read_text(encoding='utf8'))['features']
        shells=Body('外缘 · 远郊体量',CITY,{'资料':'Overture 建筑投影轮廓。高度以估算为主，仅作远景参照。'})
        rng1=random.Random(33);total=0
        for feature in more:
            q=feature['properties']
            if q.get('is_underground'):continue
            geom=shp.geometry.shape(feature['geometry'])
            for g in polygons(geom):
                if g.area<253:continue
                c=g.centroid
                if c.x*c.x+c.y*c.y>2960**2:continue
                cxy,l0,w0,t=extent(g)
                k=q.get('class')
                urban=(c.y<-380 or c.x>1170 and c.y<900 or c.x<-1070 and c.y<0)
                tower=k in ('apartments','residential') or (urban and 375<g.area<1040 and w0>=10.6 and w0<=26.7 and l0<80.)
                sh=rng1.choice((28,32,45,48,57,63,73)) if tower else (rng1.choice((8,12,17,17,21,24)) if urban else rng1.choice((8,10,12,16,19)))
                if q.get('num_floors'):sh=q['num_floors']*3.1
                r=g.simplify(2.32)
                shells.solid(r,-.95,sh+.95,rng1.choice(['e0','e2','e3','e5']),'emet',False)
                if tower:
                    for p,q0 in edges(r,12):
                        for z in np.arange(4.,sh-1.,3.23):shells.band(p,q0,.13,z,1.46,'estrip',-.51,.045)
                total+=1
        print('[Context] %d additional skyline volumes'%total,flush=True)
        shells.save()
    # Light background trees soften the transition at the site edge.
    from canal import canal
    quay=canal(CITY,ext)
    from lakeside import approaches
    approaches_lake=approaches(CITY)
    avoid=union([approaches_lake,union(extbuild).buffer(2.7,quad_segs=1),externaldrive.buffer(.21),board.buffer(.8),quay])
    shp.prepare(avoid);shp.prepare(ext)
    surroundings(CITY,ext,avoid,land,inds,ex,externaldrive)
    if bpy:
        col=collection(CITY);col.hide_render=True;col.hide_viewport=True
if __name__=='__main__':context();print(stats)
