"""Evaluate the crossing and its reference cameras from measured image points.

G1/31 and G1/32 are different perspectives on two circular bands. JT3 looks
towards the southern facade from beyond the traffic island. Inputs are pixel
coordinates, not copies of the photographs. +Y runs along the avenue, +X is
transverse. Coordinates and dimensions are local model estimates in metres.

Fit only the cameras for each dimension hypothesis. Measurements marked
test are omitted from camera optimisation. Geometry was inferred from all three
photographs, so these are internal checks, not independent survey tests.
Use standalone Python, NumPy and SciPy. Scene generation reads ring_pose.json.
"""
from pathlib import Path
from math import cos,sin,pi
import json
import numpy as np
from scipy.optimize import least_squares

# G1/32. Corners of two ring lips and regularly spaced mullions.
rim_top=np.array([(240,42),(298,72),(353,93),(417,112),(487,127),(563,133),(627,128),(711,111),(779,86),(819,68)])
rim_bottom=np.array([(335,312),(391,324),(457,332),(512,335),(565,336),(637,333),(712,325),(768,315),(839,299),(1033,223)])
rim_fins=np.array([(307,148),(358,166),(420,180),(470,189),(563,195),(635,191),(704,181),(772,159),(823,140)])
cols=np.array([341,370,395,421,445,468,492,516,539,564,588,613,637,662,686,711,736,761,786,811])
def axes(p):
 x,y,z,f,yaw,pitch,roll=p[:7]
 v=np.array([sin(yaw)*cos(pitch),cos(yaw)*cos(pitch),sin(pitch)])
 r=np.array([cos(yaw),-sin(yaw),0]);u=np.cross(r,v)
 return np.array([r*cos(roll)+u*sin(roll),r*sin(roll)-u*cos(roll),v])
def projection(p,pts,vp=False):
 mat=axes(p)
 q=np.array(pts,dtype=float)
 if not vp:q-=p[:3]
 v=q@mat.T
 return np.array([540,405])+v[...,:2]*(p[3]/v[...,2:3])

# G1 / 31 zenith photo. Read the sky rim, head beam and bottom glass moulding.
cap=np.array([(428,87),(488,71),(550,65),(600,66),(650,74),(700,89),(746,112),(780,133),(810,166),(831,195),(850,244),(860,279),(864,325),(858,379),(843,425),(823,470),(795,507),(761,532),(680,574),(631,588),(561,595),(501,591),(449,580),(402,562),(359,539)])
foot=np.array([(355,81),(418,60),(480,45),(558,39),(603,40),(663,45),(710,57),(775,83),(836,115),(879,144),(927,185),(956,219),(987,267),(1017,327),(1033,389),(1034,438),(388,718),(434,732),(501,743),(558,746),(617,744),(664,739),(707,731)])
joint=np.array([(429,604),(489,627),(560,636),(629,631),(692,616),(830,489),(878,434),(900,375),(902,322),(893,267),(874,222)])
frames31=np.array([411,427,442,457,473,488,504,520,536,551,567,583,599,615,630,646,662,678,694])
def circles(cam, r, h, pts):
 # Image distance to tangent of projected rim, from analytic conic matrix.
 mat=axes(cam)
 b=mat@np.array([[r,0,-cam[0]],[0,r,-cam[1]],[0,0,h-cam[2]]])
 A=np.linalg.inv(np.array([[cam[3],0,540],[0,cam[3],405],[0,0,1]])@b)
 Q=A.T@np.diag([1,1,-1])@A
 obs=np.c_[pts,np.ones(len(pts))]
 q=obs@Q
 return np.sum(q*obs,axis=1)/(2*np.linalg.norm(q[:,:2],axis=1))
def points(c,r,h,x):
 a=np.array(x)
 return projection(c,np.stack([r*np.sin(a),r*np.cos(a),a*0+h],-1))

# JT3 (1920 x 1440). The cropped observation windows start at (545,500).
island=np.array([(52,242),(61,214),(78,191),(108,169),(168,139),(238,119),(583,113),(652,132),(715,166),(750,203),(763,230),(755,264),(733,289),(680,329),(615,357),(520,378),(455,385),(358,384),(267,372),(171,349),(105,314),(67,280)])+[545,500]
edge=np.array([(105,226),(123,185),(153,165),(202,139),(655,154),(696,185),(719,223),(702,259),(625,305),(527,335),(407,347),(283,333),(177,302),(124,262)])+[545,500]
theta=-33.6*pi/180
offset=np.array([82.88-117.15,116.58-167.99])
c=np.array([[cos(theta),sin(theta)],[-sin(theta),cos(theta)]])@offset
def photo09(v):
 return np.r_[v[:3],v[3]*.5625,v[4:7]]
def pr(v,pts):
 return projection(photo09(v),pts)/.5625

# Soffit datum, ring height, aperture radius, sill, clerestory start, dial
# position on the road, beam pitch, inferred mullion count, top reveal.
OLD=(9.35,6.95,15.80,.70,4.56,2.05,2.95,112,.0)
DESIGN=(12.68,9.72,15.50,.45,6.61,-1.13,2.475,104,-.10)
START={
    '31': [1.23,-14.67,.72,495.,-.129,.993,.063],
    '32': [.01,-11.93,1.41,784.,-.034,.318,.005],
    '09': [.7,-130.7,30.13,1293.,-.007,-.421,.007]
}
def errors(key,cam,shape):
    z,h,r,base,band,dial,pitch,count,dr=shape
    groups=[]
    def add(label,values,sigma=3.,test=False):
        # Natural pixel units. Euclidean distance for corresponding points.
        groups.append((label,np.array(values),sigma,test))
    if key in ('31','32'):
        u,v,w=(cap,foot,joint) if key=='31' else (rim_top,rim_bottom,rim_fins)
        for label,rad,level,obs in [('sky',r+dr,z+h,u),('sill',r-.084,z+base,v),('fin',r-.19,z+band,w)]:
            d=circles(cam,rad,level,obs)
            sel=np.arange(len(d))%4==1
            add(label,d[~sel])
            add(label,d[sel],test=True)
        xs=frames31 if key=='31' else cols
        angles=(np.arange(len(xs))-(10 if key=='31' else 9))*2*pi/count
        d=points(cam,r-.16,z+(.46*h if key=='31' else .418*h),angles)[:,0]-xs
        add('mullions',d[::2])
        add('mullions',d[1::2],test=True)
        if key=='32':
            add('under',projection(cam,[[0,r,z-.24],[0,28.2,z-.30]])-[[564,357],[566,444]])
            add('cornice',projection(cam,[[-10,28.25,z-.32],[10,28.25,z-.32]])[:,1]-[444,445],test=True)
            add('vanishing',projection(cam,[0,1,0],True)-[558,661],6.8)
            plate=projection(cam,[[dx,dial+dy,.073] for dy in(.58,-.58) for dx in(-.58,.58)])
            add('dial',plate-[(522,769),(611,770),(517,783),(618,784)],4.)
            far=[[i*pitch,28.,z-.24] for i in range(-3,4)]
            near=[[i*pitch,(r**2-(i*pitch)**2)**.5,z-.24] for i in range(-3,4)]
            add('ribs',projection(cam,far)[:,0]-[425,472,519,566,615,662,708],test=True)
            add('ribs',projection(cam,near)[:,0]-[357,429,496,564,632,698,772],test=True)
    else:
        shifted=photo09(cam)
        shifted[:2]-=c
        for label,rad,level,obs in [('paving',19.64,.19,island),('coping',17.27,.58,edge)]:
            d=circles(shifted,rad,level,obs*.5625)/.5625
            add(label,d[::2],4.)
            add(label,d[1::2],test=True)
        add('tree',pr(cam,[[*c,.73]])-[966,691],8.)
        add('dial',pr(cam,[[.0,dial,.074]])-[965,465],4.)
        corners=pr(cam,[[-22.72,-28.47,z+h],[22.72,-28.47,z+h],[-22.5,-28.25,z],[22.5,-28.25,z]])
        add('corners',corners-[(656,247),(1264,254),(662,379),(1253,386)],4.)
        add('back',pr(cam,[[-22.5,28.25,z+h],[22.5,28.25,z+h]])-[(768,208),(1168,214)],6.)
        add('clerestory',pr(cam,[[-22.5,-28.25,z+h*.49],[22.5,-28.25,z+h*.49]])-[(659,318),(1256,326)],test=True)
        lip=[[801,232],[854,226],[919,224],[984,225],[1038,225],[1092,229],[1129,234]]
        add('rear rim',circles(photo09(cam),r+dr,z+h,np.array(lip)*.5625)/.5625,test=True)
    return groups

def solve(key,shape):
    def score(cam):
        priors=([(cam[2]-1.54)/.63,(cam[3]-500)/89] if key=='31' else
                [(cam[2]-1.59)/.31,(cam[3]-790)/105] if key=='32' else
                [(cam[2]-29.9)/5.,(cam[3]-1294.)/164])
        return np.concatenate([np.asarray(priors)]+[d.ravel()/s for k,d,s,test in errors(key,cam,shape) if not test])
    opt=least_squares(score,START[key],loss='soft_l1',max_nfev=160)
    p=opt.x
    basis=np.array([[cos(theta),-sin(theta),0],[sin(theta),cos(theta),0],[0.,0.,1.]])
    rot=basis@axes(p).T@np.diag([1,-1,-1])
    width=1920 if key=='09' else 1080
    result=dict(source='JT3 · dext_09' if key=='09' else 'G1 · real_'+key,
                frame=[width,width*3//4],eye=(basis@p[:3]+[117.15,167.99,0.]).tolist(),
                local_eye=p[:3].round(4).tolist(),rotation=rot.tolist(),lens=36.*p[3]/width)
    for subset,label in [(False,'fit'),(True,'check')]:
        distances=[]
        for k,d,s,test in errors(key,p,shape):
            if test==subset:
                distances.extend(np.linalg.norm(d,axis=-1).tolist() if d.ndim==2 else np.abs(d).tolist())
        result[label]=dict(n=len(distances),median_px=round(float(np.median(distances)),3),
                           p90_px=round(float(np.percentile(distances,90)),3),max_px=round(float(max(distances)),3))
    return result

if __name__=='__main__':
    result={'note':'Image consistency only. Dimensions and panel counts are estimates, not as-built specifications.',
            'baseline':list(OLD),'design':list(DESIGN),'views':{}}
    for n,key in [(413,'31'),(414,'32'),(415,'09')]:
        data=solve(key,DESIGN)
        data['baseline_check']=solve(key,OLD)['check']
        result['views'][n]=data
        print(n,data['local_eye'],round(data['lens'],2),data['baseline_check'],data['check'])
    Path(__file__).with_name('ring_pose.json').write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
