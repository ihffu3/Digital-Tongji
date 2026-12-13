"""Solve the college's east oblique, A2. Use S1 roof, base and landscape positions.
The image is earlier than the most recent tree cover. Geometry units are not survey data.
"""
from kit import *
import cv2
from scipy.optimize import least_squares
# z units in m. Variables: pose, lens, exposed podium height.
wx=Axis((-402.235,105.549),radians(.407))
skyline=[
    ('东南基脚',wx(44.505,-32.831,.023),(91,297)),
    ('东北基脚',wx(44.505,32.831,.023),(706,419)),
    ('东南压顶',wx(44.505,-32.831,6.),(91,245)),
    ('东北压顶',wx(44.505,32.831,6.),(705,353)),
    ('西北压顶',wx(-44.505,32.831,6.),(995,173)),
    ('旋形台阶中心',(-340.19,157.4,.61),(841,521)),
    ('南段木平台外角',(-290.86,117.58,.071),(9,657)),
    ('北段木平台外角',(-297.627,146.24,.071),(440,722))]
# Kept as initial guesses only: the pier's NE return and the small pergola are
# indistinct under S1 foliage. Their first estimates were wrong and were later
# reprojected from A2. These are not independent out-of-sample survey checks.
extras=[
    ('木平台跨角',(-304.72,144.33,.115),(511,669)),
    ('步桥东南端',(-298.72,163.53,.016),(698,787)),
    ('水岸小亭',(-310.26,134.28,.13),(395,523))]
n=len(skyline)
pts=skyline+extras
xy=np.array([p[-1] for p in pts],np.float64)
def predict(x):
    xyz=np.array([p[1] for p in pts],np.float64)
    xyz[2:5,2]=x[7]
    rr=cv2.Rodrigues(x[:3])[0]
    v=(xyz-x[3:6])@rr.T
    return np.array([500,492])+v[:,:2]/v[:,2:3]*x[6]
def loss(x):
    return np.r_[(predict(x)[:n]-xy[:n]).reshape(-1),(x[5]-62.1)*1.51,x[7]-6.21]
if __name__=='__main__':
    eye=np.float64([-195.6,209,62.17])
    d=np.array([-336.,121.,.14])-eye;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    a=least_squares(loss,np.r_[rot,eye,1850.,6.],loss='soft_l1',f_scale=6,
            bounds=([-10.]*3+[-218.,188.,50.,650.,3.9],[10.]*3+[-148.,264.,72.,4400.,8.4]))
    x=a.x;pr=predict(x)
    R=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    doc=dict(archive='A2 / wxsurf_02.jpg',width=1000,height=984,eye=x[3:6].tolist(),rotation=R.tolist(),lens=x[6]*36/1000.,podium=x[7])
    print(doc)
    doc['points']=[]
    for j,(name,w,p) in enumerate(pts):
        if 2<=j<5:w=(*w[:2],x[7])
        err=dist(pr[j],p)
        print('+' if j<n else '?',name,np.round(pr[j],1),round(err,3))
        doc['points'].append(dict(name=name,fit=j<n,world=w,observed=p,projected=pr[j].tolist(),err_px=err))
    (ROOT/'source/weixin.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
