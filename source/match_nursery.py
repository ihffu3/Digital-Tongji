"""WX1 photograph at 1224 px wide. Register the planting beds to a shared floor.
The 8 edge targets mix S1/S11 and existing model assumptions. Piers regularize
the fit at lower weight. Do not interpret the residuals as survey accuracy.
"""
import numpy as np,cv2,json
from planted import wx,ROOT
from scipy.optimize import least_squares
from math import *
W,H=1224,917
pts=[
('立面西南檐',(-44.5,-32.85,5.68),(524,183)),
('立面西南角',(-44.5,-32.85,.149),(531,239)),
('屋顶南角',(-40.54,-19.01,10.53),(347,53)),
('屋顶南脚',(-40.54,-19.01,5.84),(359,153)),
('斜桥低左',(-64.4,-2.865,-3.58),(670,402)),
('斜桥低右',(-66.781,-2.865,-3.58),(751,407)),
('斜桥高左',(-64.4,-15.021,-1.43),(730,290)),
('斜桥高右',(-66.781,-15.021,-1.43),(773,293)),
('1',(-43.56,-27.701,-3.65),(473,285)),
('2',(-43.56,-19.389,-3.65),(415,296)),
('3',(-43.56,-11.077,-3.65),(345,310)),
('4',(-43.56,-2.765,-3.65),(206,325))]
def rot(x):return cv2.Rodrigues(x[:3])[0]
def pr(x,a):
 p=(np.float64(a)-x[3:6])@rot(x).T
 return np.array([W/2,H/2])+p[:,:2]/p[:,2:]*x[6]
def plane(x,pts,z=-3.65):
 uv=np.array(pts).reshape(-1,2)
 d=np.c_[uv[:,0]-W/2,uv[:,1]-H/2,np.repeat(x[6],len(uv))]@rot(x)
 return x[3:6]+(z-x[5])/d[:,2:]*d
n=8
def err(x):
 p=np.float64([p for _,p,_ in pts]);xy=np.float64([q for _,_,q in pts])
 e=pr(x,p)-xy
 return e
def ln(x,a,b,p,q):
 pts=pr(x,[a,b]);d=pts[1]-pts[0]
 return (np.array([p,q])-pts[0])@np.array([d[1],-d[0]])/np.linalg.norm(d)
def loss(x):
 return np.r_[err(x)[:4].flatten()*.774,err(x)[8:12].flatten()*.265,err(x)[4:6].flatten()*.96,err(x)[6:8].flatten()*.84,
  ln(x,[-44.5,-32,4.75],[-44.5,11.,4.75],(0,136),(515,195)),
  ln(x,[-44.5,-32,-.414],[-44.5,11.,-.414],(0,291),(517,250)),
  ln(x,[-43.56,-27,-3.65],[-43.56,8,-3.65],(0,373),(487,285)),
  ln(x,[-65.5,-15,-1.43],[-81.5,-2,.217],(776,295),(1224,303)),
  (x[5]-1.667)*49,(x[3]+68)*7,(x[4]-12.538)*108]
eye=np.float64([-74.2,8.2,1.735])
d=np.array([-61.,-11.,-3.6])-eye;d/=np.linalg.norm(d)
r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
r0=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
a=least_squares(loss,np.r_[r0,eye,463.],loss='soft_l1',f_scale=10,
bounds=([-10.]*3+[-82.,2.,.72,260],[10.]*3+[-61.,13.36,2.9,970]))
x=a.x

if __name__=='__main__':
 rr=np.array([[wx.u,-wx.v,0],[wx.v,wx.u,0],[0,0,1]])@rot(x).T@np.diag([1,-1,-1])
 obs=[(113,673),(399,803),(908,522),(454,443),(830,483),(946,494),(1088,418),(813,386),(784,362),(1021,392)]
 doc=dict(source='WX1 wxgarden_07',frame=[W,H],eye=wx(*x[3:6]),lens=36*x[6]/W,rotation=rr.tolist(),
          edge_error=[round(float(t),2)for t in np.linalg.norm(err(x),axis=1)[:8]],
          local_floor=plane(x,obs).round(3).tolist())
 print('fit',np.median(doc['edge_error']),doc['eye'],doc['lens'],doc['local_floor'])
 (ROOT/'source/nursery_pose.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf-8')
