"""W2. First resolve roof register against the plan and independent height priors."""
from kit import *
import cv2
from scipy.optimize import least_squares
a=Axis((-275.97,573.595),-.0376578387)
XY=np.array([[141,345],[230,401],[397,223],[182,279],[360,179],[506,228],[549,161],[421,127],[173,121],[582,267],[517,145],[551,99],[286,80],[349,49],[500,269]],float)
def xyzs(x):
    west,front,back,far,depth=x[7:12]
    return np.array([a(*p) for p in [
        (-65.1,48.75,west),(-65.1,25.3,west),(-7.1,25.3,west),(-48.1,55.7,west),
        (0,depth,front),(0,0,front),(34.7,0,front),(34.7,depth,front),
        (.28,115.6,back),(15.847,-18.428,1.31),(44.44,11.24,far),(82.59,11.24,far),
        (43.71,102.1,far),(82.6,102.12,far),(0.,.03,.19)]])
def proj(x,y=None):
    v=((xyzs(x) if y is None else y)-x[3:6])@cv2.Rodrigues(x[0:3])[0].T
    return v[:,:2]/v[:,2:]*x[6]+[400,225]
def unproject(x,i,j,z):
    ray=cv2.Rodrigues(x[0:3])[0].T@np.array([(i-400.)/x[6],(j-225.)/x[6],1.])
    p=x[3:6]+ray*((z-x[5])/ray[2])
    return Axis((0.,0.),-a.t)(*(p[:2]-a.c))
def fun(x):
    return np.r_[(proj(x)-XY)[np.arange(15)!=9,:].ravel(),(x[7]-13.5)*2.8,(x[8]-17.54)*3.4,(x[9]-17.54)*3.1,(x[10]-15.5)*1.7,(x[11]-39.7)*.86]
def run():
    eye=np.array(a(-101.,-21.,87.))
    d=np.array(a(11,34.,2.))-eye;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    s=least_squares(fun,np.r_[rot,eye,580.,13.5,17.54,17.54,15.5,39.7],loss='soft_l1',f_scale=4)
    x=s.x
    print('cost',s.cost,np.round(x,2))
    return x
if __name__=='__main__':
    x=run()
    R=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    doc=dict(archive='W2 / winde_00.jpg',width=800,height=450,eye=x[3:6].tolist(),rotation=R.tolist(),lens=x[6]*36/800.,
             roof=x[8],points=[])
    labels='西翼西北 西翼西南 西翼东南 西翼内角 主楼西北 主楼西南 主楼东南 主楼东北 后楼西北 独立参照_街心岛 东翼西南 东翼东南 东翼西北 东翼东北 主楼西南基底'.split()
    for k,(name,p,w,q) in enumerate(zip(labels,XY,xyzs(x),proj(x))):
        err=dist(p,q)
        print(name,round(err,2),np.round(q,2),np.round(unproject(x,*p,w[-1]),2))
        doc['points'].append(dict(name=name,fit=k!=9,world=w.tolist(),observed=p.tolist(),projected=q.tolist(),err_px=err))
    (ROOT/'source/ninghe.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
