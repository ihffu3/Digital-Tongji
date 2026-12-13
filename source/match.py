"""Independent perspective cross-check using the public aerial published with Y2.
Measurements are hand picked at 1340 x 1003 with an assumed central pinhole.
The check set is not used to estimate the camera. Distances here are pixels, not survey errors.
Run using the external Python environment, not Blender.
"""
import math, json, cv2
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
from math import radians,cos,sin
ring=json.loads(Path(__file__).with_name('ring_pose.json').read_text(encoding='utf8'))['design']
td=radians(-34.4)
tower=[285.55-10.2*cos(td)-26.7*sin(td),-105.1-10.2*sin(td)+26.7*cos(td),40]
fit=[
 ('校名石',(-147.05,-229.5,1.6),(265,462)),
 ('同心楼圆厅',(-280.6,-59.8,20.65),(304,289)),
 ('启后门',(3.2,-227.6,23.5),(416,506)),
 ('智源石广场',(-161.4,165.27,0),(570,232)),
 ('仰望星空圆环',(117.15,167.99,round(ring[0]+ring[1],2)),(835,287)),
 ('北田径场',(288.2,624.7,0),(1147,164)),
 ('南田径场',(201.2,412.1,0),(1014,223)),
 ('桃李桥花池',(197.1,-227.6,1),(678,656)),
 ('艺嘉楼上部',tower,(935,519)),
 ('采漾桥桥面',(19.8,-410.1,.6),(228,744)),
 ('屏岛栈桥',(238.5,-378.,0),(584,903)),
]
check=[
 ('图书馆屋面',(-187.04,231.51,65.1),(584,133)),
 ('承前门',(-157.5,-83,23.5),(386,328)),
 ('星环南侧环岛',(82.88,116.58,0),(768,326)),
 ('篮球场地心',(84.3,329.1,0),(876,230)),
 ('济海双桥西',(-30.2,-15.15,.2),(561,363)),
 ('济海双桥东',(1.64,-36.16,.2),(582,390)),
 ('桃李桥西',(117.6,-228.7,.2),(561,605)),
 ('桃李桥东',(232.7,-227.1,.2),(730,678)),
 ('艺嘉楼主屋面',(285.55,-105,12.7),(898,578)),
 ('朋园2号楼（弧形）',(439,-98,19.6),(1141,656)),
 ('朋园5号楼（高楼）',(460,-4,30.2),(1203,550)),
 ('测试场西端',(-474,309,0),(429,115)),
 ('惟新楼',(-402,105.6,16.2),(342,196))
]
width=1340;height=1003
xyz=np.array([p[1] for p in fit+check],np.float64)
xy=np.array([p[2] for p in fit+check],np.float64)
def K(f):return np.array([[f,0,width*.5],[0,f,height*.5],[0,0,1.]])
def residual(x,num=len(fit)):
    v,jac=cv2.projectPoints(xyz[:num],x[:3],x[3:6],K(x[6]),None)
    return (v[:,0]-xy[:num]).reshape(-1)
if __name__=='__main__':
    n=len(fit)
    ok,r,t=cv2.solvePnP(xyz[:n],xy[:n],K(1000.),None)
    result=least_squares(residual,np.r_[r[:,0],t[:,0],1000.],loss='soft_l1',f_scale=4)
    x=result.x
    R=cv2.Rodrigues(x[:3])[0]
    eye=-R.T@x[3:6]
    Q=R.T@np.diag([1,-1,-1])
    err=residual(x,len(xyz)).reshape((-1,2))
    mag=np.linalg.norm(err,axis=1)
    doc=dict(archive='Y2 / yi_11.jpg',width=width,height=height,eye=eye.tolist(),rotation=Q.tolist(),lens=x[6]*36/width,train_median_px=np.median(mag[:n]),check_median_px=np.median(mag[n:]))
    print(doc)
    doc['points']=[]
    for i,(name,w,p) in enumerate(fit+check):
        print('+' if i<n else '?',name,np.round(err[i],1),round(mag[i],2))
        doc['points'].append(dict(name=name,fit=i<n,world=w,observed=p,projected=(xy[i]+err[i]).tolist(),err_px=float(mag[i])))
    (Path(__file__).parent/'match.json').write_text(json.dumps(doc,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
