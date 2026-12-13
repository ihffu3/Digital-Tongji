from pathlib import Path
import sys

from kit import *
import cv2
from scipy.optimize import least_squares
a=Axis((-81.286,291.797),radians(55.041))
# Z1, OSM and S1. Pinhole approximation with vertical shift. Fitted box edges
# are roof limits, not slab dimensions. No claim of camera EXIF or survey data.
xy=np.array([[507,551],[76,424],[854,407],[507,229],[79,238],[856,236],[268,221],[849,198],[1014,218],[268,153],[849,79],[1014,154],[718,25],[1030,27]],float)
def xyzs(x):
    h,left,z,d,e,w,l,r=x[8:16]
    return np.array([a(*p) for p in [
    (61.31,83.49,.14),(61.49,left,.14),(r,83.49,.14),
    (61.31,83.49,h),(61.49,left,h),(r,83.49,h),
    (d,e-l,z),(d,e,z),(d-w,e,z),(d,e-l,z+x[16]),(d,e,z+x[16]),(d-w,e,z+x[16]),
    (-83.2,26.4,65.12),(-137.82,77.24,65.12)]])
def projection(x):
    v=(xyzs(x)-x[3:6])@cv2.Rodrigues(x[0:3])[0].T
    t=v[:,:2]/v[:,2:]
    return t*x[6]+[540,x[7]]
def fun(x):
    return np.r_[(projection(x)-xy).ravel(),(x[8]-16.9)*3,(x[9]-33.5)*6,(x[10]-20.7)*2,(x[11]-33.45)*1.6,(x[12]-87.32)*.9,(x[13]-56.7)*2.3,(x[14]-71.3)*.85,(x[15]-8.6)*.91,(x[16]-8.7)*3,(x[7]-304.)*.03]
def solve():
    eye=np.array(a(95.,117.,15.))
    d=np.array(a(23,55.,12.))-eye;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    s=least_squares(fun,np.r_[rot,eye,930,304,17.,33.5,20.94,33.45,90.5,56.7,71.3,8.6,8.7],loss='soft_l1',f_scale=7)
    x=s.x;print('cost',s.cost,np.round(x,2))

    return x
if __name__=='__main__':
    x=solve()
    R=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    doc=dict(archive='Z1 / zxin_03.jpg',width=1080,height=608,eye=x[3:6].tolist(),rotation=R.tolist(),lens=x[6]*36/1080.,
             shift=(x[7]-304.)/1080,podium=x[8],roof=x[10]+x[16],capsule=[x[11]-x[13],x[11],x[12]-x[14],x[12]],points=[])
    labels='裙楼北角 裙楼东角 裙楼入口侧 裙楼北檐 裙楼东檐 裙楼入口檐 玻璃体东下 玻璃体北下 玻璃体西下 玻璃体东上 玻璃体北上 玻璃体西上 图书馆东檐 图书馆西檐'.split()
    for name,p,w,q in zip(labels,xy,xyzs(x),projection(x)):
        err=dist(p,q)
        print(name,round(err,2))
        doc['points'].append(dict(name=name,fit=True,world=w.tolist(),observed=p.tolist(),projected=q.tolist(),err_px=err))
    (ROOT/'source/zhixin.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
