"""Photographic cross-check, Tongji News/Yuan Qu landscape at 1268x592.
An oblique viewpoint relates the stone to the distant flag, gateways and pool.
These are image residuals and subject to uncertainty on all three axes.
"""
from kit import *
from scipy.optimize import least_squares
a=Axis((-147.05,-229.5),radians(-40.6))
w,h=1268,592
samples=[
 ('校名石凿面',a(.156,-1.08,2.72),(636.,423.)),
 ('石峰',a(-1.53,-.917,4.39),(598.,381.)),
 ('花台中心',a(0,0,.211),(635.5,482.5)),
 ('三重门',(-91.13,-147.57,5.54),(830.,314.)),
 ('承前门',(-157.78,-90.31,28.5),(395.,187.)),
 ('旗杆',(-73.45,-117.1,24.65),(849.,204.)),
 ('旗台',(-73.45,-117.1,1.86),(851.,325.)),
]
check=[
 ('曲水圆心',(-113.65,-181.76,.05),(781.,364.)),
 ('图书馆楼顶',(-187.04,231.51,65.1),(388.,183.)),
 ('同德楼檐',(-86.1,-100.5,18.8),(715.,239.)),
]
def rotation(yaw,dip):
    x=cos(yaw);y=sin(yaw)
    return np.array([[y,-x,0],[x*sin(dip),y*sin(dip),cos(dip)],[-x*cos(dip),-y*cos(dip),sin(dip)]]).T
def project(X,p):
    eye=X[:3];f=X[5];Q=rotation(*X[3:5])
    u,v,z=(p-eye)@Q
    return [w*.5-f*u/z,h*.5+f*v/z]
def residual(X):
    delta=np.array([np.subtract(project(X,p),pix) for title,p,pix in samples])
    err=delta.reshape(-1).tolist()
    c=a.c
    t=atan2(c[1]-X[1],c[0]-X[0])
    for r,x in [(-5.97,493),(5.97,779)]:
        err.append(.75*(project(X,(*shift(c,r,t-pi/2),.35))[0]-x))
    return err
if __name__=='__main__':
    v=least_squares(residual,[*a(8.,-35.),9.312,1.11,.074,811.],loss='soft_l1',f_scale=4.75,max_nfev=500).x
    print('solution',v)
    data={'reference':'G4 / gates_02.jpg','width':w,'height':h,'eye':v[:3].tolist(),
        'rotation':rotation(*v[3:5]).tolist(),'lens':v[5]*36/w,'points':[]}
    for k,(name,p,pix) in enumerate(samples+check):
        q=project(v,p);e=dist(q,pix)
        data['points'].append(dict(name=name,world=p,observed=pix,projected=q,err_px=e,fit=k<len(samples)))
        print(name,pix,np.round(q,2),round(e,2))
    (ROOT/'source/entry.json').write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding='utf8')
