"""Ground-level sketches of the west portal, after T5–T7.

Image coordinates are point readings, not source photographs. The 2026
portrait photograph is cropped below the bottom of the facade. Fit tolerances
are in pixels and the absolute scale uses an estimated five-storey height.
The image comparisons guide the geometry. Hold-outs are used only after
fitting the pose, and are not independent external survey data.
"""
import json
from math import atan2,cos,sin,radians
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
from match_ring import axes
from match_decai import project

FRAMES={433:(1024,577),434:(1080,390),435:(746,711)}
SOURCES={433:'T6 / 02',434:'T7 / 09',435:'T5 / 10'}
START={433:[2.,-21.,1.62,506.,.34,.34,0.,512.,288.],
       434:[27.,-14.,1.71,574.,-.592,.438,0.,540.,195.],
       435:[10.,-25.,1.61,858.,-.067,.125,0.,373.,517.]}
# upper beam base and depth, left corner pier, right pier edges, rear wall depth
# and glazed area, brown panels on left, nose of soffit, end of fifth floor,
# stone end wall, roof edge, and mullion heights above the entrance.
INITIAL=[17.25,.92,1.266,1.66,16.16,19.31,13.31,5.35,16.08,-1.31,-1.99,31.37,31.36,32.97,37.12,21.96,4.323,3.187]
BANDS=[.413,.27,.527,.29,.816,.971,1.41,.873,.817,.681,.891,1.23,1.23,.91,.57,.239,.179,.311]

def observations(i,p,model):
    H,band,col,th,left,right,depth,g0,g1,side,nose,W,end,slat,edge,roof,pitch,rail=model
    q=lambda pts:project(p,pts)
    out=[]
    def mark(tag,xyz,xy,s=2.8,test=False):
        out.append((tag,q(xyz)-xy,s,test))
    def vert(tag,x,y,a,b,s=2.4,test=False):
        v=q([[x,y,0.],[x,y,19.]])
        r=np.array([a,b])-v[0]
        dx,dy=v[1]-v[0]
        out.append((tag,(r[:,0]-dx*r[:,1]/dy),s,test))
    def level(tag,y,z,xy,s=2.4,test=False):
        v=q([[0.,y,z],[24.,y,z]])
        r=np.array(xy)-v[0]
        dx,dy=v[1]-v[0]
        out.append((tag,r[:,1]-dy*r[:,0]/dx,s,test))
    if i==435:
        mark('outer soffit',[[side,nose,H],[side,nose,H+band]],[[103,92],[104,59]])
        level('edge beam',nose,H,[(384,93),(722,94)])
        level('edge beam top',nose,H+band,[(321,60),(641,61)],test=True)
        # Two-column portal, dated May 2026. Horizontal joints at 4.30 m.
        for key,x,l,u in [('c0',col-th/2,[127,132],[89,517]),('c1',col+th/2,[159,119],[132,493]),
                           ('r0',left,[575,121],[585,534]),('r1',right,[670,117],[694,629])]:
            vert(key,x,0.,l,u)
        mark('right pier foot',[[right,0.,.14]],[[695,660]],6.)
        mark('vertical letters',[[.5*(left+right),0.,13.64],[.5*(left+right),0.,4.964]],[[629,224],[641,494]],7.,True)
        mark('rear soffit',[[g0,depth,H],[g1,depth,H]],[[307,261],[526,262]],3.4)
        for j,x in enumerate([305,327,348,371,393,414,437,459,481,504,526]):
            vert('glass %02d'%j,g0+(g1-g0)*j/10,depth,[x,381],[x-1 if j<3 else x,456],2.6,0<j<10)
        for j,y in enumerate([536,459,383,309]):
            level('head rail %d'%j,depth,rail+j*pitch,[(309,y),(516,y+.5)],3.1,j%2==0)
        for j,y in enumerate([479,403,328]):
            level('transom %d'%j,depth,rail+(j+1)*pitch-.974,[(333,y),(492,y)],3.1,True)
    if i==433:
        mark('outer soffit',[[side,nose,H],[side,nose,H+band],[side,nose,roof]],[[360,81],[364,64],[374,1]])
        mark('fifth floor',[[W,nose,H],[W,nose,H+band],[W,nose,roof]],[[858,194],[851,178],[845,131]],5.)
        level('soffit check',nose,H,[(487,110),(687,156)],4.,True)
        mark('corner slab',[[col-th/2,0.,.15],[col+th/2,0.,.15]],[[304,544],[337,544]],3.7)
        vert('c0',col-th/2,0.,[370,111],[304,537])
        vert('c1',col+th/2,0.,[392,114],[338,536])
        vert('r0',left,0.,[657,169],[711,528])
        vert('r1',right,0.,[705,180],[769,502])
        for j,x in enumerate([781,822,864,904,941]):
            vert('lights %d'%j,right+(.45+j)*(end-.23-right)/5,.141,[x,501],[x-9,461],6.1,True)
        mark('foot',[[left,0.,.15],[right,0.,1.178]],[[714,533],[769,505]],4.)
        mark('rear soffit',[[g0,depth,H],[g1,depth,H]],[[435,247],[572,274]],4.)
        for j,(x,y) in enumerate([(420,434),(437,435),(453,436),(468,436),(484,437),(501,438),(515,439),(530,439),(545,439),(559,440),(574,441)]):
            mark('glass %02d'%j,[[g0+(g1-g0)*j/10,depth,rail+.264]],[[x,y]],3.8,j not in (0,10))
        for j,(a,b) in enumerate([(376,389),(308,333),(262,286)]):
            level('rear rail %d'%j,depth,rail+(1.03 if j else .07)+(j+1)*pitch,[(427,a),(559,b)],5.2,True)
        vert('screen',slat,0.,[867,136],[983,486],8.)
        vert('end',edge,0.,[917,149],[1021,399],6.)
    if i==434:
        mark('soffit',[[side,nose,H],[side,nose,H+band],[side,nose,roof]],[[318,209],[320,200],[332,154]],3.8)
        level('soffit check',nose,H,[(432,148),(567,52)],4.7)
        level('upper beam',nose,H+band,[(453,115),(574,32)],4.7,True)
        vert('corner',col-th/2,0.,[339,219],[293,377],4.5)
        vert('r0',left,0.,[431,158],[394,382])
        vert('r1',right,0.,[468,132],[439,379])
        vert('screen',slat,0.,[642,7],[697,377])
        vert('slot',end,0.,[613,7],[645,374])
        vert('end',edge,0.,[793,24],[943,385])
        for j,(xt,yt,xb,yb) in enumerate([(470,135,449,359),(498,126,480,377),(526,107,519,370),(554,81,560,379),(587,54,608,373)]):
            vert('split %d'%j,right+(.5+j)*(end-right)/5,0.,[xt,yt],[xb,yb],3.,True)
    return out

def pose_error(i,p,model):
    sig=[1.03,159.,35.,71.] if i!=434 else [1.7,217.,121.,167.]
    prior=(p[[2,3,7,8]]-np.array(START[i])[[2,3,7,8]])/sig
    return np.concatenate([prior,[p[6]/.017]]+[d.ravel()/s for key,d,s,test in observations(i,p,model) if not test])

def joint():
    def err(x):
        res=[(x[:18]-INITIAL)/BANDS]
        for j,i in enumerate(FRAMES):res.append(pose_error(i,x[18+j*9:27+j*9],x[:18]))
        return np.concatenate(res)
    initial=np.r_[INITIAL,*START.values()]
    sol=least_squares(err,initial,max_nfev=160,loss='soft_l1',x_scale='jac').x
    names='soffit band column pier left right depth glassLeft glassRight offset nose length end slot edge roof pitch rail'.split()
    model=sol[:18].round(3)
    plan=dict(zip(names,map(float,model)))
    def matrix(t):return np.array([[cos(t),-sin(t),0.],[sin(t),cos(t),0.],[0.,0.,1.]])
    t=radians(-3.417)
    basis=matrix(t+atan2(-31.44,-19.752))
    origin=np.array([-12.694,448.6,0])+matrix(t)@np.array([-40.279,-1.694,0])
    views={}
    for j,i in enumerate(FRAMES):
        p=least_squares(lambda v:pose_error(i,v,model),sol[18+j*9:27+j*9],loss='soft_l1').x
        w,h=FRAMES[i]
        rot=basis@axes(p).T@np.diag([1.,-1.,-1.])
        v=dict(source=SOURCES[i],frame=[w,h],local_eye=p[:3].round(4).tolist(),eye=(basis@p[:3]+origin).tolist(),
               lens=36*p[3]/w,shift=[.5-p[7]/w,(p[8]-.5*h)/w],rotation=rot.tolist())
        for check,label in [(False,'fit'),(True,'check')]:
            dist=[];groups={}
            for name,d,sd,test in observations(i,p,model):
                if test!=check:continue
                errors=np.linalg.norm(d,axis=1) if d.ndim==2 else np.abs(d)
                dist.extend(errors);groups[name]=[round(float(value),2) for value in errors]
            v[label]=dict(n=len(dist),median_px=round(float(np.median(dist)),3),p90_px=round(float(np.percentile(dist,90)),3),
                       max_px=round(float(np.max(dist)),3),by_feature=groups)
        views[i]=v
    return dict(plan=plan,views=views)

if __name__=='__main__':
    data=joint()
    for key,v in data['views'].items():
        d=v['check']
        print(key,v['local_eye'],round(v['lens'],2),np.round(v['shift'],3),d['n'],d['median_px'],d['p90_px'],d['max_px'])
    Path(__file__).with_name('tongda_pose.json').write_bytes((json.dumps(data,indent=1,ensure_ascii=False)+'\n').encode('utf8'))
