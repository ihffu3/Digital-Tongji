"""Reproducible cross-check against JT1. Public 1080x608 aerial from Feb 2021.
Points marked 'test' are held out from fitting. The camera has an assumed
centred principal point, square pixels, no lens distortion. No survey accuracy.
Use standalone Python. 3D points rely on M1, S1 and OSM, in campus coordinates.
"""
import cv2, numpy as np
from scipy.optimize import least_squares
from catalog import *
import json
def corner(i,x,y,height=None):
    # Keep the unrefined digitisation for both A landmarks. The split
    # of the louvred wing was refined after the JT1 check, from AN5.
    import catalog
    raw={266167562:catalog._old_a, 'X22':catalog.ap.intersection(rect((-64,173),50,65,radians(-35)))}
    g=raw.get(i,BASE_SHAPES.get(i,REG[i]['g'])).simplify(.42)
    c,l,w,t=extent(g)
    a=Axis(c,t)
    return a(l*x/2,w*y/2,height or REG[i]['h'])
def bounds_2d(p,z=0):
    return (*p,z)
def world(u,v,z):
    return STAR(u,v,z)
def local(a,p):
    dx=p[0]-a.c[0];dy=p[1]-a.c[1]
    return a.u*dx+a.v*dy,a.u*dy-a.v*dx
fit=[
 ('投掷场及跑道',(201.2,412.1,.01),(445.,52.)),
 ('A东南基座',(20.2,94.0,.15),(453.,435.)),
 ('D西南基座',world(37.5,-118.2,.135),(674.,432.)),
 ('D东南基座',world(80.7,-119.5,.135),(796.,431.)),
 ('跨路圆环',world(0,0,16.4),(566.,232.)),
 ('圆环西南',world(-22.5,-28.25,16.4),(507.,262.)),
 ('圆环东北',world(22.5,28.25,16.4),(622.,201.)),
 ('圆环东南',world(22.5,-28.25,16.4),(623.,262.)),
 ('圆环西北',world(-22.5,28.25,16.4),(511.,201.)),
 ('A东南',corner(266167562,1,-1),(454.,383.)),
 ('A东北',corner(266167562,1,1),(455.,337.)),
 ('A西翼',corner('X22',-1,1),(139.,390.)),
 ('B东南',corner(263922904,1,-1),(462.,288.)),
 ('B西南',corner(263922904,-1,-1),(176.,292.)),
 ('C东北',corner(263922903,1,1),(472.,202.)),
 ('C西北',corner(263922903,-1,1),(207.,207.)),
]
test=[
 ('环岛',(82.88,116.58,.15),(565.,360.)),
 ('篮球场',(84.3,329.1,.01),(293.,154.)),
 ('D西南',corner(266169310,-1,-1),(671.,383.)),
 ('D西北',corner(266169310,-1,1),(669.,337.)),
 ('D东北主楼',world(82,-85,18.1),(791.,335.)),
 ('D东南主楼',world(81,-117,18.1),(798.,382.)),
 ('D最东低楼',world(148,-120,13.),(992.,387.)),
 ('F西南',corner(266160342,-1,1),(667.,278.)),
 ('F西北',corner(266160342,1,1),(664.,199.)),
 ('F北翼东',world(86.9,35,17.8),(773.,196.)),
 ('G西南',corner(263922908,-1,-1),(913.,277.)),
 ('H西北',corner(263922907,-1,1),(853.,197.)),
]
def K(f,wh=(1080,608)):
    return np.array([[f,0,wh[0]*.5],[0,f,wh[1]*.5],[0,0,1.]])
def solve(pts,wh=(1080,608)):
    models=np.asarray([p[1]for p in pts],float)
    photo=np.asarray([p[2]for p in pts],float)
    def err(z):
        return (cv2.projectPoints(models,z[:3],z[3:6],K(z[6],wh),None)[0][:,0]-photo).flatten()
    solved,r,t=cv2.solvePnP(models,photo,K(1100.,wh),None)
    result=least_squares(err,np.r_[r[:,0],t[:,0],1100.],loss='soft_l1',f_scale=3.5)
    p=result.x
    R=cv2.Rodrigues(p[:3])[0]
    eye=-R.T@p[3:6]
    return eye,R,p[6]
class Photo:
    def __init__(self,pts,wh=(1080,608)):
        self.wh=wh
        self.xyz,self.R,self.f=solve(pts,wh)
    def pixel(self,p):
        coords=self.R@(np.asarray(p)-self.xyz)
        uv=K(self.f,self.wh)@coords
        return uv[:2]/uv[2]
    def ray(self,uv):
        return self.R.T@np.linalg.solve(K(self.f,self.wh),np.r_[uv,1.])
    def height(self,p,uv):
        ray=self.ray(uv)
        return ((np.asarray(p[:2])-self.xyz[:2])@ray[:2])/(ray[:2]@ray[:2])*ray[2]+self.xyz[2]
    def ground(self,uv,z):
        ray=self.ray(uv)
        return self.xyz+(z-self.xyz[2])/ray[2]*ray
    def save(self,fit=fit,test=test,source='JT1 · dext_00',out='teach_match.json'):
        print('eye',self.xyz.round(2),'f',self.f,'lens',self.f*36/self.wh[0])
        r=dict(source=source,eye=self.xyz.tolist(),rotation=(self.R.T@np.diag([1,-1,-1])).tolist(),lens=self.f*36/self.wh[0],points=[])
        for i,(name,world0,uv)in enumerate(fit+test):
            pix=self.pixel(world0);error=pix-uv
            z=self.height(world0,uv)
            print('+'if i<len(fit)else'?',name,'Δ',error.round(2),'z',round(z,1))
            r['points'].append(dict(name=name,fit=i<len(fit),world=world0,pixel=uv,prediction=list(pix),err=float(np.linalg.norm(error)),height=float(z)))
        for key,subset in [('fit',r['points'][:len(fit)]),('test',r['points'][len(fit):])]:
            r[key+'_median_px']=float(np.median([p['err']for p in subset]))
        (Path(__file__).parent/out).write_text(json.dumps(r,ensure_ascii=False,indent=1),encoding='utf-8')
if __name__=='__main__':
    Photo(fit).save()
