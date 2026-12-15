"""Fit two views of Jishi's west facade on the existing five-storey mass.

Coordinates read by hand at F9 1080x455 and F6 1023x682. A third view of
the group, F1, uses the Qihou frame only. All numbers are visual estimates.
The optional solver writes only the adjacent jishi_pose.json file.
"""
from pathlib import Path
from math import atan2, sin, cos, radians
import json
import numpy as np
from scipy.optimize import least_squares

axis = atan2(-50.6,.92)
base = np.array([-13.54,-253.813,0])
world_frame = np.array([[cos(axis),-sin(axis),0],[sin(axis),cos(axis),0],[0,0,1]])
frames = {537:(1080,455),538:(1023,682)}
camera = {
    537: [21,32,1.68,.075,.24,0,655,540,228],
    538: [13,21,.42,.02,.272,0,685,512,341],
}
# x is southward from the NW corner of the outer wing.  Negative y faces out.
# Height, piers and the eaves of the full building are kept fixed.
keys = ('shaftL shaftR glassL glassR pitch bayGap winW header '
        'baseRail rise setback roofEnd '
        'signX signY signAngle signW signH baseH canopyY canopyZ '
        'postX postY postH').split()
prior = [10.8,14.1,20.5,34.1,4.18,1.,2.9,15.68,
         4.83,4.02,1.16,18.34, 12.6,-12.3,.18,4.23,1.46,.29,-2.74,4.63,
         20.11,-6.64,2.64]
sigma = [1.9,1.9,2.1,2.3,.32,.45,.28,.5,
         .48,.167,.31,.45, 3.,3.,.20,.67,.26,.066,.78,.44,
         2.,2.6,.73]
def orient(c):
    x,d,z,a,t,r,f,cx,cy = c
    right = np.array([cos(a),-sin(a),0])
    front = np.array([sin(a)*cos(t),cos(a)*cos(t),sin(t)])
    up = np.cross(right,front)
    return np.array([x,-d,z]),np.column_stack([right*cos(r)+up*sin(r),up*cos(r)-right*sin(r),-front])

def project(c,pts):
    eye,R = orient(c)
    f,cx,cy = c[6:]
    X,Y,Z = ((np.asarray(pts)-eye)@R).T
    return np.column_stack((cx-f*X/Z,cy+f*Y/Z))

def features(p,num):
    (sl,sr,gl,gr,pitch,gap,win,h,rail,rise,setback,end,
     sx,sy,angle,w,sh,z0,dy,cz,lx,ly,lh) = p
    marks=[]
    def add(label,xyz,uv,weight=3.,check=False):
        marks.append((label,xyz,uv,weight,check))
    def flat(label,x,z,uv,weight=3.,check=False,y=-.15):
        add(label,(x,y,z),uv,weight,check)
    labelx = (sr+gl)*.5
    if num==537:
        flat('north base',0,.12,(176,413),6.)
        flat('low parapet',0,end,(206,66))
        flat('parapet return',sr+.93,end,(494,65),5.)
        flat('upper return',sr+.93,h,(494,108),5.)
        flat('shaft top L',sl,h,(414,106))
        flat('shaft top R',sr,h,(476,107))
        flat('shaft base R',sr,.12,(468,426),4.)
        flat('curtain corner L',gl,h,(608,111))
        flat('curtain corner R',gr,h,(867,115))
        flat('curtain base L',gl,.51,(610,416))
        flat('curtain base R',gr,.51,(884,411),5.)
        for k,y in enumerate([329,246,165]):
            flat('course L%d'%k,sl,rail+rise*k,([403,407,410][k],y))
            flat('course R%d'%k,sr,rail+rise*k,([470,472,474][k],y),2.8, k==1)
        for j,ys in enumerate([[(898,340),(892,260),(891,187),(884,116)],
                               [(982,338),(978,259),(974,187),(966,118)]]):
            for k,uv in enumerate(ys):
                x = gr+gap+j*pitch
                flat('window %d-%d'%(j,k),x,h-(3-k)*rise,uv,4.,j==1 and k in [0,2])
                flat('far jamb %d-%d'%(j,k),x+win,h-(3-k)*rise,
                     ([961,956,951,942][k] if j==0 else [1041,1038,1032,1024][k],uv[1]+1),4.,k==1)
        flat('upper pane',gl-0.1,h+rise,(606,39),5.,False,setback)
        flat('top pane L',gr+gap+.53,h+rise,(893,47),6.,False,setback)
        flat('eave L',sr+.95,21.33,(495,6),7.,False,-2.31)
        flat('eave R',gr,21.33,(868,19),8.,True,-2.31)
        sign_xy=[(306,387),(422,391),(305,428),(421,428)]
        post_xy=[(600,371),(604,437)]
        flat('awning L',gl-.56,cz,(600,330),4.,False,dy)
        flat('awning R',gr+.06,cz,(896,328),4.,True,dy)
    else:
        flat('north base',0,.12,(131,579),4.)
        flat('parapet return',sr+.93,end,(591,19),5.)
        flat('upper return',sr+.93,h,(591,75),4.)
        flat('shaft top L',sl,h,(494,75))
        flat('shaft top R',sr,h,(571,75))
        flat('curtain corner L',gl,h,(732,79))
        flat('curtain base L',gl,.51,(782,576))
        flat('north inflection',0,rail,(161,403),5.,True)
        for k,y in enumerate([410,275,158]):
            flat('course L%d'%k,sl,rail+rise*k,([485,490,491][k],y),3.)
            flat('course R%d'%k,sr,rail+rise*k,([579,574,572][k],y),3.,k==0)
        sign_xy=[(296,398),(636,445),(276,590),(637,593)]
        post_xy=[(937,436),(981,618)]
        flat('awning L',gl-.56,cz,(759,407),4.,False,dy)
        flat('beam',gl-.09,cz-.41,(771,438),5.)
        # Test a column of the glazed grid against F6. The heights of these
        # rails were read from F9. Do not refit the camera to these intersections.
        for j,(height,u,v) in enumerate([(14.75,766,129),(14.03,768,146),
                (12.33,772,191),(10.54,777,238),(9.90,780,256),
                (8.15,786,308),(6.42,790,360)]):
            flat('mullion %d'%j,.9*gl+.1*gr,height,(u,v),3.,True,-.01)
    for j,(i,k) in enumerate([(-1,1),(1,1),(-1,0),(1,0)]):
        add('stone sign %d'%j,(sx+i*w*.5*cos(angle),sy+i*w*.5*sin(angle),z0+k*sh),
            sign_xy[j],3.6 if num==538 else 2.6,False)
    add('stone sign foot',(sx,sy,.052),(491,626) if num==538 else (364,434),3.3,False)
    for j,uv in enumerate(post_xy):
        add('light %d'%j,(lx,ly,lh if j==0 else .12),uv,5.,num==537 and j==1)
    return marks

def residual(x):
    p=x[18:-1];ratio=x[-1]
    out=list((p-prior)/sigma)+[(ratio-1.)/.12]
    for k,num in enumerate(frames):
        c=x[9*k:9*(k+1)]
        scale=[7.,8.,.56,.24,.13,.018,190.,16.,75.] if num==537 else [6.,8.,.24,.23,.16,.015,181.,18.,23.]
        out.extend((c-camera[num])/scale)
        marks=features(p,num)
        uv=project(c,[m[1] for m in marks])
        if num==537:uv[:,0]=c[7]+(uv[:,0]-c[7])*ratio
        for (label,q,v,w,test),actual in zip(marks,uv):
            if not test:out.extend((actual-v)/w)
    return np.array(out)

def solve():
    x0=np.array(sum(camera.values(),[])+prior+[1.15])
    sol=least_squares(residual,x0,loss='soft_l1',f_scale=1.6,max_nfev=280)
    assert sol.success,sol.message
    return sol.x

def camera_record(c,num,ratio=1.):
    eye,R=orient(c)
    w,h=frames[num]
    # The two references are compatible if the banner has a different apparent
    # horizontal scale. Use a square-pixel camera and record the unscaled frame.
    return dict(frame=[w,round(h*ratio)],source_frame=[w,h],scale_x=ratio,
                local_eye=eye.tolist(),eye=(base+world_frame@eye).tolist(),
                rotation=(world_frame@R).tolist(),lens=c[6]*ratio*36/w,
                shift=[.5-c[7]/w,ratio*(c[8]-.5*h)/w])

def document(x):
    p=x[18:-1];ratio=x[-1]
    results={}
    for k,num in enumerate(frames):
        c=x[9*k:9*(k+1)]
        doc=camera_record(c,num,ratio if num==537 else 1.)
        doc['source']='F9' if num==537 else 'F6'
        marks=features(p,num)
        uv=project(c,[m[1]for m in marks])
        checks=[]
        if num==537:uv[:,0]=c[7]+(uv[:,0]-c[7])*ratio
        for (label,q,v,w,test),actual in zip(marks,uv):
            checks.append(dict(label=label,check=test,local=list(q),uv=list(v),projected=actual.round(3).tolist(),
                               error=round(float(np.linalg.norm(actual-v)),3)))
        doc.update(points=checks)
        results[num]=doc
    plan=dict(zip(keys,p.round(5).tolist()))
    plan.update(transoms=[14.75,14.03,12.33,10.54,9.90,8.15,6.42],title=[16.30,14.45,12.60])
    return dict(plan=plan,views=results)

if __name__=='__main__':
    params=solve()
    data=document(params)
    print(data['plan'])
    for k,(n,v) in enumerate(data['views'].items()):
        print(n,params[9*k:9*(k+1)].round(4))
        print('train / hold median', [np.median([r['error'] for r in v['points'] if r['check']==t])for t in [False,True]])
        print('largest',[(r['label'],r['uv'],r['projected'])for r in sorted(v['points'],key=lambda r:-r['error'])[:7]])
    Path(__file__).with_name('jishi_pose.json').write_text(json.dumps(data,indent=1)+'\n',encoding='utf8')
