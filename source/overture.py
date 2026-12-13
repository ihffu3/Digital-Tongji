"""Check building completeness and make the adjacent neighbourhood a switchable context."""
from geo import *
from pmtiles.reader import Reader
from functools import lru_cache
from shapely.ops import transform
import mapbox_vector_tile,requests,gzip,re,time
path=ROOT/'ref/overture';path.mkdir(exist_ok=True)
ver='2026-11-18.0'
url='https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/'+ver+'/buildings.pmtiles'
session=requests.Session()
@lru_cache(None)
def get_bytes(o,n):
    f=path/('%s_%d_%d.dat'%(ver,o,n))
    if f.exists() and f.stat().st_size==n:return f.read_bytes()
    assert n<16*1024**2
    for j in range(3):
        try:
            with session.get(url,headers={'Range':f'bytes={o}-{o+n-1}','User-Agent':'TongjiJiadingScene/1.0'},timeout=(10,28),stream=True) as r:
                r.raise_for_status()
                if r.status_code!=206:raise ValueError(('range',r.status_code))
                d=r.content
            assert len(d)==n
            f.write_bytes(d)
            print('requested',o,n,flush=True)
            return d
        except Exception as err:
            print(repr(err),flush=True)
            if j==2:raise
            time.sleep(2)
def load(outer=False):
    rr=Reader(get_bytes)
    h=rr.header()
    z=int(h['max_zoom'])
    print('maxzoom',z,flush=True)
    assert 12<=z<=17
    areas={}
    identifiers={}
    inner=box(-1500,-1400,1530,1460)
    test=Point(0.,0.).buffer(3190.,quad_segs=8)-inner if outer else inner
    xlo,ylo,xhi,yhi=test.bounds
    xmin,ymin=map(int,tiles(xlo-10,yhi+10,z))
    xmax,ymax=map(int,tiles(xhi+10,ylo-20,z))
    for xx in range(xmin,xmax+1):
        for yy in range(ymin,ymax+1):
            q=rr.get(z,xx,yy)
            if q is None:continue
            tile=mapbox_vector_tile.decode(gzip.decompress(q) if q.startswith(b'\x1f\x8b') else q,default_options={'y_coord_down':True})
            if not areas:print([(k,t['extent'],len(t['features'])) for k,t in tile.items()],flush=True)
            for k,data in tile.items():
                if k not in ('building','buildings'):continue
                n=data['extent']
                for row in data['features']:
                    attrs=row['properties']
                    uid=attrs.get('id') or row.get('id')
                    if not areas:print(str(attrs)[:320],flush=True)
                    g=shp.geometry.shape(row['geometry'])
                    if g.geom_type not in ('Polygon','MultiPolygon'):continue
                    g=transform(lambda x,y:untiles(xx+x/n,yy+y/n,z),g)
                    g=g.buffer(0)
                    if not test.contains(g.centroid) or outer and g.area<246:continue
                    if not uid:uid=str(g.centroid)
                    areas[uid]=areas[uid].union(g) if uid in areas else g
                    identifiers[uid]=attrs
    f=[{'type':'Feature','geometry':shp.geometry.mapping(shp.set_precision(g,.01)),'properties':identifiers[i]} for i,g in areas.items() if g.area>9]
    print('count',len(f))
    (path/('skyline.local.geojson' if outer else 'nearby.local.geojson')).write_text(json.dumps({'type':'FeatureCollection','name':ver,'features':f},ensure_ascii=False,separators=(',',':')),encoding='utf8')
if __name__=='__main__':load('--outer' in sys.argv)
