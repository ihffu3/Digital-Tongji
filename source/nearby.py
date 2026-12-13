"""Overture Maps Foundation Buildings 2026-11-18.0, using local XY metres."""
from terrain import *
data=json.loads((ROOT/'data/geo/nearby.local.geojson').read_text(encoding='utf8'))
ovt=[(shp.geometry.shape(q['geometry']),q['properties']) for q in data['features']]
inside_ovt=[(g,a) for g,a in ovt if site.contains(g.centroid)]
def qa():
    print(len(inside_ovt),Counter(a['@geometry_source'] for g,a in ovt))
    print(Counter(k for g,a in ovt for k in a if 'height' in k or 'floor' in k))
    print('campus',Counter(a.get('@geometry_source') for g,a in inside_ovt))
    for g,a in sorted(inside_ovt,key=lambda q:-q[0].area):
        if g.area<36 or g.intersection(footprints).area>.46*g.area:continue
        c,l,w,t=extent(g)
        print(a['id'][:8],round(g.area),np.round(c,1),round(l,1),round(w,1),round(degrees(t),1),a.get('height',''),a.get('class',''),a['@geometry_source'][:6])
    print('heights',[(np.round(g.centroid.coords[0]).astype(int).tolist(),p.get('height'),p.get('num_floors')) for g,p in inside_ovt if p.get('height') or p.get('num_floors')][:18])
if __name__=='__main__':qa()
