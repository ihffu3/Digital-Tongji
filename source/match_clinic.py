"""G1/56. Fit front grid in local coordinates, approximate ground tie from S1.
No interior inference. The dimensions are estimates, even with a good image fit.
"""
from kit import *
from scipy.optimize import least_squares
import cv2
from math import radians
# East building, left jamb at the south-facing front facade.
a=Axis((98.667,388.951),radians(29.3))
uv=np.array([[319,122],[595,156],[317,285],[742,315],[318,473],[735,459],
             [295,83],[604,127],[889,175],[463,14],[410,149],[461,154],
             [486,246],[536,249],[415,324],[543,332],[419,421],[549,424],
             [800,272],[989,286],[841,614],[1039,612]],float)
def positions(x):
    W,w,d,ht,step,g,r1,r2,u,v,q,s,ext,low,lww,top=x[8:]
    p=ht-step;b=ht-2*step
    return np.array([
      (0,0,ht),(w,0,ht),(0,-.031,p),(q,-.031,p),(0,-.031,b),(q,-.031,b),
      (-.34,-.414,ht+.643),(w+.12,-.414,ht+.643),(W+.29,-.368,ht+.522),
      (w*.5,-.021,ht+g),
      (r1,-.063,ht-u),(r1+v,-.063,ht-u),(r2,-.063,p+s),(r2+v,-.063,p+s),
      (r1,-.063,p-u),(r2+v,-.063,p-u),(r1,-.063,b+s),(r2+v,-.063,b+s),
      (W-lww,-ext,top),(W,-ext,top),(W-lww,-ext,low),(W,-ext,low)])
def project(x):
    v=(positions(x)-x[3:6])@cv2.Rodrigues(x[:3])[0].T
    return v[:,:2]/v[:,2:]*x[6]+[540,x[7]]
def solve():
    e=np.array((-3.1,-10.967,1.61));d=np.array([4.,0.,4.97])-e;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    ini=np.r_[rot,e,632.,405.,12.55,5.45,11.16,10.696,3.432,2.41,1.716,3.248,.436,1.124,.0,.889,2.764,.569,3.328,7.43]
    ini[18]=8.51
    weights=np.array([0,0,0,0,0,10,.006,.089,5.,3.,2.,7.,11.,2.,3.,3.,2.,4.,3.,4.,3.,12.,3.,7.])
    def obj(x):
        return np.r_[(project(x)-uv).ravel(),(x-ini)*weights, (x[-1]-x[11]+x[12])*14.]
    return least_squares(obj,ini,loss='soft_l1',f_scale=5).x
if __name__=='__main__':
    x=solve()
    R=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    ra=np.array([[cos(a.t),-sin(a.t),0],[sin(a.t),cos(a.t),0],[0,0,1]])
    doc=dict(archive='G1 / real_56.jpg',width=1080,height=810,eye=a(*x[3:6]),rotation=(ra@R).tolist(),lens=x[6]*36/1080.,shift=(x[7]-405.)/1080,origin=a(),theta=a.t,params=x[8:].tolist(),points=[])
    print(np.round(x,3));print('camera',doc['eye'])
    for j,(p,w,q) in enumerate(zip(uv,positions(x),project(x))):
        doc['points'].append(dict(name=['左檐','山墙右角','三层腰带左','三层腰带右','二层腰带左','二层腰带右','挑檐左','挑檐右','侧廊檐','屋脊','三层窗1左上','三层窗1右上','三层窗2左下','三层窗2右下','二层窗1左上','二层窗2右上','二层窗1左下','二层窗2右下','格栅左上','格栅右上','格栅左下','格栅右下'][j],fit=True,world=a(*w),observed=p.tolist(),projected=q.tolist(),err_px=dist(p,q)))
    print(np.round(np.array([p['err_px'] for p in doc['points']]),2))
    (ROOT/'source/clinic.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
