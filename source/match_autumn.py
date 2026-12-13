"""P2/47 facade study. Height and frontage are approximate. Registered front comes
from the S1 / OSM site outline. Window points are image-space observations, not a survey.
"""
from catalog import *
from scipy.optimize import least_squares
import cv2
g=REG[263927455]['g']
p0,p1=min(edges(g.simplify(.26),8.1),key=lambda e:lerp(*e,.5)[1])
axis=Axis(p0,angle(p0,p1))
w=dist(p0,p1)/3
# Edges and four circles/arrises, three pairs of coupled ground and high windows.
R=np.array([
(250,184),(404,163),(522,245),(574,235),(661,301),(688,286),(760,339),
(399,209),(574,275),(692,320),(164,619),
(238,604),(351,601),(285,335),(376,347),
(389,600),(478,597),(409,352),(486,363),
(522,385),(571,391),(593,395),(649,403),
(303,223),(350,231),(379,237),(424,247),(449,252),(488,261),
(563,301),(594,308),(613,312),(642,318),
(688,343),(714,348),(727,351),(749,357),
(291,305),(340,312),(443,327),(486,335),(563,366),(597,371),(728,406),(756,407),
(265,470),(360,476),(399,477),(480,481),(520,493),(573,495),(599,496),(652,500)
],float)
def points(x):
    h,pitch,step,zr,u,d,b,q,sp,dx,win,top,base,wh,ah=x[8:]
    # Vertical bands in successive bays. At each join the front steps back slightly.
    def pt(j,r,z,off=0.):return (j*w+r,j*step+off,z)
    arr=[pt(0,0,h),pt(0,w*.5,h+pitch),pt(0,w,h),pt(1,w*.5,h+pitch),pt(1,w,h),pt(2,w*.5,h+pitch),pt(2,w,h)]
    arr+=[pt(j,w*.5,h+zr)for j in range(3)]
    arr+=[pt(0,0,.115)]
    def low(j,k,z):return [pt(j,u+k*d+s*b/2,z,-.124)for s in(-1,1)]
    def high(j,k,z):return [pt(j,q+j*dx+k*sp+s*win/2,z,-.116)for s in(-1,1)]
    for k in [0,1]:arr+=low(0,k,bottom)+low(0,k,top)
    for k in [0,1]:arr+=low(1,k,top)
    for j in range(3):
        for k in range(3 if j==0 else 2):arr+=high(j,k+(1 if j else 0),h-ah)
    for j,k in [(0,0),(0,2),(1,1),(2,2)]:arr+=high(j,k,h-ah-wh)
    for j in [0,1]:
        for k in [0,1]:arr+=low(j,k,base)
    return np.array(arr)
bottom=.461
def project(x,c):
    q=(c-x[3:6])@cv2.Rodrigues(x[:3])[0].T
    return q[:,:2]*x[6]/q[:,2:]+[540.,x[7]]
def solve():
    e=np.array((-4.19,-15.68,1.75));d=np.array([11.5,0.,7.52])-e;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    rot=cv2.Rodrigues(np.stack([r,y,d]))[0].ravel()
    x0=np.r_[rot,e,699.,360.,13.18,2.37,.66,1.01,3.69,5.36,3.57,2.82,3.57,-.72,1.87,8.44,4.49,2.94,1.26]
    weights=np.array([0,0,0,0,0,9,.003,.065,4.5,4.,4.,4.,3.,5.,5.,2.,4.,5.,7.,4.,6.,4.,4.])
    def loss(x):return np.r_[(project(x,points(x))-R).ravel(),(x-x0)*weights]
    return least_squares(loss,x0,loss='soft_l1',f_scale=5).x
def secondary(x,ra):
    """Keep the shape fixed and fit a second pose on the earlier photograph.
    The remaining observations check only the preserved parts of this facade.
    """
    obs=np.array([[435,94],[593,79],[711,197],[730,192],[803,270],[818,263],[888,339],
      [596,148],[735,247],[823,312],[430,702],[504,692],[600,679],[506,325],[590,347],[637,677],
      [707,674],[629,353],[695,372],[761,411],[810,426],[506,170],[552,185],[584,198],[625,211],[655,227],[687,237]],float)
    idx=[*range(19),21,22,*range(23,29)]
    measured=points(x)[idx]
    use=[0,1,2,3,4,5,6,10,11,15,16,19,20]
    e=np.array((-11.2,-15.68,1.73));d=np.array([3.4,0.,6.9])-e;d/=np.linalg.norm(d)
    r=np.cross(d,[0,0,1]);r/=np.linalg.norm(r);y=np.cross(d,r)
    ini=np.r_[cv2.Rodrigues(np.stack([r,y,d]))[0].ravel(),e,870.,405.]
    def fj(v):
        # Keep the recovered eye in the plaza. An unconstrained resection of
        # the mostly planar facade put the observer in the commercial strip.
        return np.r_[(project(v,measured)[use]-obs[use]).ravel(),(v[5]-1.7)*9.,(v[7]-405)*.046,(v[3]+17.50)*100.]
    a0=least_squares(fj,ini)
    a=least_squares(fj,a0.x,loss='soft_l1',f_scale=6.).x
    rot=cv2.Rodrigues(a[:3])[0].T@np.diag([1,-1,-1])
    out=dict(archive='G1 / real_45.jpg',width=1080,height=810,eye=axis(*a[3:6]),rotation=(ra@rot).tolist(),
      lens=a[6]*36/1080.,shift=(a[7]-405.)/1080.,points=[],pose=a.tolist())
    for j,(p,w0,q)in enumerate(zip(obs,measured,project(a,measured))):
        out['points'].append(dict(name='保留构件 '+str(j),fit=j in use,observed=p.tolist(),projected=q.tolist(),world=axis(*w0),err_px=dist(p,q)))
    print('Second pose',np.round(a,2),'medians',[np.median([d['err_px']for d in out['points']if d['fit']==v])for v in [True,False]])
    (ROOT/'source/autumn_check.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
if __name__=='__main__':
    x=solve()
    rot=cv2.Rodrigues(x[:3])[0].T@np.diag([1,-1,-1])
    ra=np.array([[cos(axis.t),-sin(axis.t),0],[sin(axis.t),cos(axis.t),0],[0,0,1]])
    doc=dict(archive='P2 / peng2_47.jpg',width=1080,height=720,eye=axis(*x[3:6]),rotation=(ra@rot).tolist(),
             lens=x[6]*36/1080.,shift=(x[7]-360.)/1080.,origin=axis(),theta=axis.t,params=x[8:].tolist(),points=[],pose=x.tolist())
    print('grid',w,np.round(x,3))
    uv=project(x,points(x))
    for n,(p,a,q) in enumerate(zip(R,points(x),uv)):
        doc['points'].append(dict(name=['西侧檐','第一脊','第一谷','第二脊','第二谷','第三脊','东侧檐','西圆窗','中圆窗','东圆窗','左墙脚'][n] if n<11 else '窗框 '+str(n-10),fit=True,world=axis(*a),observed=p.tolist(),projected=q.tolist(),err_px=dist(p,q)))
    print('err',np.round(np.linalg.norm(R-uv,axis=1),1))
    print('median',np.median(np.linalg.norm(R-uv,axis=1)))
    print('fitted',np.rint(uv[:23]).astype(int).reshape(-1))
    (ROOT/'source/autumn.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
    secondary(x,ra)
