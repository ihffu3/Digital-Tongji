"""P7/08 old Pengyuan site plan + S1 + OSM 697909729..733.
Photo-pixel coordinates in an inspection crop, converted to original coordinates.
One local similarity transform and one common height-dependent roof shift.
This is a consistency check, not an independent survey.
"""
from kit import *
from scipy.optimize import least_squares
base=Axis((470.,-68.),radians(-33.83))
iv=Axis((0.,0.),-base.t)
ids=[697909731,697909733,697909732,697909730,697909729]
def local(p):return iv(p[0]-470,p[1]+68)
# NW, NE, SE, SW corners of four straight blocks. Curved building uses 5 extra vertices.
pp=[[(168,184),(394,337),(350,378),(137,231)],
    [(96,321),(254,432),(328,497),(393,604),(398,633),(339,632),(269,521),(219,486),(49,364)],
    [(450,386),(697,549),(661,600),(416,426)],
    [(439,180),(787,416),(753,469),(401,225)],
    [(274,66),(369,130),(334,177),(239,114)]]
sat=[[(-74.3,4.56),(-7.96,1.25),(-9.35,-11.9),(-70.91,-11.26)],
     [(-70.81,-36.1),(-22.38,-38.25),(.94,-42.15),(30.2,-53.13),(31.11,-54.02),(25.21,-66.11),(1.52,-54.41),(-20.121,-51.83),(-76.58,-50.12)],
     [(12.,.661),(88.54,1.224),(88.976,-13.844),(10.75,-12.136)],
     [(-16.165,42.23),(88.312,41.172),(85.724,24.166),(-19.709,27.869)],
     [(-74.902,44.79),(-46.21,44.166),(-46.91,29.814),(-75.141,29.469)]]
elev=[20.,20.,20.,20.,29.2]
control=[local(poly(i).centroid.coords[0])for i in ids]
def transform(px,x):
    k,l,d,e,_,_=x
    return np.array([(u*k+v*l+d,u*l-v*k+e)for u,v in px])
def errors(x):
    plan=[transform(ps,x) for ps in pp]
    residual=[pg+h*np.array(x[4:])-np.array(s)for pg,h,s in zip(plan,elev,sat)]
    ref=np.array([np.array(Polygon(pg).centroid.coords[0])-c for pg,c in zip(plan,control)])
    return residual,ref
def loss(x):
    res,ref=errors(x)
    return np.r_[np.concatenate(res).flatten(),(1.86*ref).flatten()]
if __name__=='__main__':
    init=[.2175,.1402,-127.75,28.3,-.523,-.276]
    p=least_squares(loss,init,loss='soft_l1',f_scale=1.54)
    res,ref=errors(p.x);u=p.x
    entries=[];print('fit',np.round(u,5))
    for j,(pg,q) in enumerate(zip(pp,res)):
        points=transform(pg,u);geo=Polygon(points);c=geo.centroid
        print(j+1,np.round(np.array([c.x,c.y,geo.area]),2).tolist(),'err',np.round(np.median(np.linalg.norm(q,axis=1)),3),'centre Δ',np.round(ref[j],2).tolist())
        print(np.round(points,2).tolist())
        entries.append(dict(id=ids[j],source_pixel=np.round(np.array(pg)/1.93+[375,300],2).tolist(),roof_samples=sat[j],height=elev[j],
                        fitted_xy_m=points.round(4).tolist(),osm_residual_m=ref[j].round(4).tolist(),roof_residual_m=q.round(4).tolist()))
    summary=dict(model='p = A*(px_rectified) + b, S1_roof = p + height*d; local metres',source='P7/08, S1, OSM',view_origin=[470.,-68.,-33.83],
                 parameters=p.x.tolist(),pixel_to_view='(px - [375,300])*1.93',roof_median_m=float(np.median(np.linalg.norm(np.concatenate(res),axis=1))),
                 osm_centre_median_m=float(np.median(np.linalg.norm(ref,axis=1))),buildings=entries)
    (ROOT/'source/eastern.json').write_text(json.dumps(summary,indent=2,ensure_ascii=False),encoding='utf8')
