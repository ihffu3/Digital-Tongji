"""Site coordinates in metres east and north. Data © OpenStreetMap contributors, ODbL 1.0."""
from pathlib import Path
import sys,math,json,xml.etree.ElementTree as ET
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/("tools/py311" if sys.version_info[:2]==(3,11) else "tools/py")))
import shapely as shp
from shapely import Point,Polygon,LineString,box,unary_union
lon,lat=121.20945,31.28652
ph=math.radians(lat)
kx=111412.84*math.cos(ph)-93.5*math.cos(3*ph)+0.118*math.cos(5*ph)
ky=111132.92-559.82*math.cos(2*ph)+1.175*math.cos(4*ph)-0.0023*math.cos(6*ph)
def local(x,y):
    return ((x-lon)*kx,(y-lat)*ky)
def ll(x,y):
    return (x/kx+lon,y/ky+lat)
def tiles(x,y,z=17):
    lo,la=ll(x,y)
    return ((lo+180)/360*2**z,(1-math.asinh(math.tan(math.radians(la)))/math.pi)*2**(z-1))
def untiles(x,y,z=17):
    return local(x*360/2**z-180,math.degrees(math.atan(math.sinh(math.pi*(1-y/2**(z-1))))))
def tags(e):
    return {t.get('k'):t.get('v') for t in e.findall("tag")}
osm=ET.parse(ROOT/'data/geo/jiading.osm')
nodes={int(e.get('id')):local(float(e.get('lon')),float(e.get('lat'))) for e in osm.findall('node')}
pois={int(e.get('id')):tags(e) for e in osm.findall('node') if e.find('tag') is not None}
ways={int(e.get('id')):([nodes[int(t.get('ref'))] for t in e.findall('nd')],tags(e)) for e in osm.findall('way')}
rels={int(e.get('id')):([(t.get('role'),int(t.get('ref'))) for t in e.findall('member') if t.get('type')=='way'],tags(e)) for e in osm.findall('relation')}
site=Polygon(ways[384531657][0]).buffer(0)
def inside(p):
    return site.contains(p)
def poly(i):
    return Polygon(ways[i][0]).buffer(0)
build={i:(poly(i),t) for i,(pts,t) in ways.items() if t.get('building') and len(pts)>2 and inside(poly(i).centroid)}
if __name__=='__main__':
    print(kx,ky,site.area,site.bounds,site.centroid,site.is_valid)
    print('ways',len(ways),'buildings',len(build))
    for i,(g,t) in sorted(build.items(),key=lambda kv:-kv[1][0].centroid.y):
        print(i,'%5d %5d %5d'%(g.centroid.x,g.centroid.y,g.area),t.get('building:levels','-'),t.get('height','-'),t.get('building'),t.get('name','-'))
    for k in ['highway','natural','waterway','landuse','leisure','railway','building:part','amenity']:
        print(k,Counter(t[k] for i,(p,t) in ways.items() if k in t and len(p)>1 and inside(LineString(p).centroid)))
    for i,(ms,t) in rels.items():
        if t.get('type')=='multipolygon' and any(i0 in ways and inside(Point(ways[i0][0][0])) for _,i0 in ms):print(i,t,ms[:10])
    print('poi',Counter(k for i,t in pois.items() if inside(Point(nodes[i])) for k in t))
