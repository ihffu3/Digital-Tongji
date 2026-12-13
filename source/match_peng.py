"""P2/32. Fit a pinhole camera with a vertical shift. The oblique photo
combines roof and facade landmarks. Assumptions belong to the visual model."""
from kit import *
import cv2
from scipy.optimize import least_squares
a=Axis((632.37,-183.76),radians(-33.52))
obs=[
 ('8号楼东檐',74.6,-46.6,'h',139,223),('8号楼西檐',21.8,-45.8,'h',379,238),
 ('8号楼东基',74.6,-46.6,'g',149,531),
 ('7号楼东檐',29.6,13.,'h',494,201),('7号楼西檐',-29.8,14.1,'h',703,226),
 ('7号楼后檐',29.8,-14.1,'h',458,219),('7号楼裙房交线',29.6,13.,'p',500,491),
 ('6号楼东檐',-31.8,45.7,'h',879,209),('6号楼西檐',-86.5,46.5,'h',999,231),
 ('6号楼后檐',-31.8,24.8,'h',806,224),
 ('6号楼楼脚',-86.5,46.5,'g',991,500),
 ('食堂东檐',41.2,42.,'d',579,536),('食堂东侧后角',40.2,-1.7,'d',441,482),
 ('食堂西檐',-31.8,42.8,'d',819,483),('食堂东角',41.2,42.,'g',578,631),
 ('食堂西角',-31.8,42.8,'g',818,542),
 ('8号楼前厅东角',52.2,-31.6,'k',249,480),('8号楼前厅西角',32.2,-31.6,'k',405,461)]
xy=np.array([p[-2:] for p in obs])
def world(x):
    h,d,p,k=x[8:12]
    pts=[]
    l,w=x[12:14]
    for i,(nm,u,v,b,y0,y1) in enumerate(obs):
        if i<3:
            u=x[14]+l*(.5 if i!=1 else -.5);v=x[15]+.5*w
        elif i<7:
            u=x[16]+l*(.5 if i!=4 else -.5);v=x[17]+w*(-.5 if i==5 else .5)
        elif i<11:
            u=x[18]+l*(.5 if i in (7,9) else -.5);v=x[19]+w*(-.5 if i==9 else .5)
        elif i<16:
            u=x[20] if i in (11,12,14) else x[21];v=x[22] if i!=12 else x[23]
        else:
            u=x[24] if i==16 else x[25];v=x[26]
        pts.append(a(u,v,{'h':h,'d':d,'p':p,'k':k,'g':.125}[b]))
    return np.array(pts)
def project(x):
    p=(world(x)-x[3:6])@cv2.Rodrigues(x[:3])[0].T
    return p[:,:2]/p[:,2:]*x[6]+[540,x[7]]
prior=np.array([58.,10.9,9.6,8.2,50.2,18.7,48.7,-58.5,0.,0.,-59.,34.5,33.,-24.,40.,-1.,57.,27.,-32.])
weights=np.array([1.322,5.7,6.,3.51,1.415,1.375,2.3,2.3,2.3,2.3,2.3,2.3,1.,1.,1.,1.,1.5,1.5,1.5])
def fit(x):
    return np.r_[(project(x)-xy).ravel(),(x[8:]-prior)*weights,(x[7]-360.)*.025]
def solve():
    eye=np.array(a(84.,154.,32.01))
    d=np.array(a(6.,3.,27.))-eye;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    s=least_squares(fit,np.r_[rot,eye,1050.,360.,prior],loss='soft_l1',f_scale=6)
    x=s.x
    print('parameters',np.round(x,3))
    print('local eye',Axis((0,0),-a.t)(x[3]-a.c[0],x[4]-a.c[1]))
    print('errors',np.round(project(x)-xy,2))
    return x
if __name__=='__main__':
    x=solve()
    R=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    doc=dict(archive='P2 / peng2_32.jpg',width=1080,height=720,eye=x[3:6].tolist(),rotation=R.tolist(),lens=x[6]*36/1080.,
             shift=(x[7]-360.)/1080,roof=x[8],podium=x[9],points=[])
    for key,p,w,q in zip(obs,xy,world(x),project(x)):
        doc['points'].append(dict(name=key[0],fit=True,world=w.tolist(),observed=p.tolist(),projected=q.tolist(),err_px=dist(p,q)))
    (ROOT/'source/peng.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')

obs2=[('6号楼西南檐',6,-1,-1,'h',279,240),('6号楼东北檐',6,1,-1,'h',411,248),
      ('6号楼山墙后檐',6,-1,1,'h',247,243),('6号楼落脚',6,-1,-1,'g',280,457),
      ('7号楼西南檐',7,-1,-1,'h',529,245),('7号楼东北檐',7,1,-1,'h',623,253),
      ('7号楼山墙后檐',7,-1,1,'h',476,247),('7号楼底板南角',7,-1,-1,'p',529,419),
      ('7号楼底板东角',7,1,-1,'p',621,407),('7号楼落脚',7,1,-1,'g',617,430),
      ('8号楼西南檐',8,-1,-1,'h',783,245),('8号楼东北檐',8,1,-1,'h',848,254),('8号楼山墙后檐',8,-1,1,'h',717,247),
      ('8号楼落脚',8,-1,-1,'g',777,449),('8号楼东角',8,1,-1,'g',842,435)]
def world2(x):
    l,w=x[12:14]
    arr=[]
    for nm,j,u,v,b,xx,yy in obs2:
        slot=14+2*(8-j)
        arr.append(a(x[slot]+.5*l*u,x[slot+1]+.5*w*v,{'h':x[8],'p':x[10],'g':.126}[b]))
    return np.array(arr)
xy2=np.array([p[-2:] for p in obs2])
def project2(x):
    y=x[-8:]
    p=(world2(x)-y[3:6])@cv2.Rodrigues(y[:3])[0].T
    return p[:,:2]/p[:,2:]*y[6]+[540,y[7]]
def second():
    x=solve()
    eye=np.array(a(-147.,-126.,39.34))
    d=np.array(a(-2.,-4.,29.86))-eye;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    cam=least_squares(lambda y:(project2(np.r_[x,y])-xy2).ravel(),np.r_[rot,eye,707,360.],loss='soft_l1',f_scale=4.).x
    print('before second pass',np.round(project2(np.r_[x,cam])-xy2,1))
    def allres(u):
        return np.r_[fit(u[:-8]),(project2(u)-xy2).ravel(),(u[-1]-360.)*.024]
    res=least_squares(allres,np.r_[x,cam],loss='soft_l1',f_scale=4.4)
    x=res.x
    print('bundle',np.round(x[8:-8],3),'est. camera',np.round(x[-8:],3))
    print('errors',np.round(np.r_[project(x)-xy,project2(x)-xy2],1))
    for i,(k,pts,xyz,qs,obs0,cam0) in enumerate([('32',xy,world(x),project(x),obs,x[:8]),('03',xy2,world2(x),project2(x),obs2,x[-8:])]):
        R=cv2.Rodrigues(cam0[:3])[0].T@np.diag([1,-1,-1])
        doc=dict(archive=f'P2 / peng2_{k}.jpg',width=1080,height=720,eye=cam0[3:6].tolist(),rotation=R.tolist(),lens=cam0[6]*36/1080.,
            shift=(cam0[7]-360.)/1080,layout=x[8:-8].tolist(),points=[])
        for key,p,w,q in zip(obs0,pts,xyz,qs):
            doc['points'].append(dict(name=key[0],fit=True,world=w.tolist(),observed=p.tolist(),projected=q.tolist(),err_px=dist(p,q)))
        (ROOT/('source/peng'+k+'.json')).write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
if __name__=='__main__':second()
