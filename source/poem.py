"""Recover the four characters of the small boulder on the flag lawn from G1/29.
Only vector profiles are used, not the original photograph.
"""
from kit import *





# Fit the main thin strokes independently so that adjoining strokes do not blur.
# Coordinates measured on the sign's enlarged calibration plane.
paths=[
[(56,183),(61,209),(59,235),(57,215)],[(61,187),(79,179),(88,180),(88,237),(85,245),(81,239)],
[(67,192),(81,191)],[(61,207),(76,202),(77,211),(67,217),(65,208),(78,209)],
[(147,175),(139,188),(128,197)],[(142,190),(151,184),(158,185),(156,202),(155,234),(152,246),(148,242)],
[(136,190),(137,211),(128,228)],[(137,199),(145,205),(141,209)],
[(119,222),(141,212),(162,207),(179,208)],[(145,217),(142,224),(148,226)],
[(220,196),(223,207),(219,222)],[(241,190),(236,214),(233,217)],
[(214,210),(231,204),(247,203)],[(210,226),(229,218),(251,217),(257,221)],[(219,225),(211,235)],[(240,224),(249,233),(250,236)],
[(304,188),(311,193),(309,196)],[(294,198),(301,203),(299,206)],[(287,230),(306,206)],
[(328,175),(333,179),(331,183)],[(308,190),(329,185),(342,182),(350,184)],
[(321,189),(327,201),(339,207),(348,208)],[(335,189),(330,198),(315,208)],
[(323,207),(321,216),(311,235)],[(337,199),(337,225),(335,250),(333,262)]]
cells=[]
for j,path in enumerate(paths):
    xy=[((u-202)*.00486,(210-v)*.00451-.053) for u,v in path]
    for k,(p,q) in enumerate(zip(xy,xy[1:])):
        rad=.0118*(.797 if j in [0,2,4,17,18] else 1.)*(.783 if k and k==len(xy)-2 else 1.)
        cells.append(LineString([p,q]).buffer(rad,quad_segs=3))
        cells.append(Point(*lerp(p,q,.66)).buffer(rad*1.347,quad_segs=4))
q=union(cells).buffer(.0014,quad_segs=2).simplify(.0021)
print(len(cells),q.bounds,q.area)
(ROOT/'source/poem.json').write_text(shp.to_geojson(q),encoding='utf8')
