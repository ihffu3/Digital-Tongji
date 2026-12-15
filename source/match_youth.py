"""Internal projection check for the Young Residents' Centre, Youyuan 7-8.

U3/01 is a frontal photograph (1024x681). Pixels record the wall behind the
opening separately from the canopy edge. A public height and the mapped plan
anchor the scale. With one image the resulting depths remain estimates.
"""
from math import pi, atan2, sin, cos, degrees
from pathlib import Path
import json
import numpy as np
from scipy.optimize import least_squares
from match_decai import project
from match_ring import axes

W=12.53519729956
front=-11.35331819866-.303
frame=(1024,681)
# Camera is in the local coordinate frame used in youth.py, plus Y to the entrance.
# x, setback, height, focal length in pixels, rotation, principal point,
# reveal half-width, window depth, glass bottom and top, opening height,
# outer yellow return, crown underside, glass half-width, door depth and width.
seeds=np.array([0.,-20.9,1.66,682.,.0,.19,0.,512.,340.5,
    5.32,2.05,3.92,7.31,3.08,2.62,8.96,5.18,4.4,4.5,.92])
sigma=np.array([.58,3.1,.21,132.,.034,.11,.03,9.,9.,
    .25,.57,.29,.50,.22,.32,.37,.26,1.3,.52,.91])

def observations(p):
    half,inset,sill,head,soffit,paint,crown,glass,gate,gatew,edge=p[9:]
    points=[]
    def pin(name,x,y,z,u,v,verify=False):
        points.append((name,(x,front+y,z),(u,v),verify))
    for s,label in [(-1,'L'),(1,'R')]:
        def edge_pt(tag,x,y,z,left,right,check=False):
            pin(label+' '+tag,s*x,y,z,*(left if s<0 else right),check)
        edge_pt('pier toe',W/2,0,.18,(37,598),(985,595),s>0)
        edge_pt('revealed toe',half,edge,.18,(159,582),(860,581))
        edge_pt('yellow outside',W/2,0,paint,(60,436),(960,435))
        edge_pt('canopy inside',half,edge,soffit,(183,413),(836,412))
        edge_pt('sill',glass,inset,sill,(207,350),(819,348))
        edge_pt('head',glass,inset,head,(222,190),(799,185))
        edge_pt('door',gatew,gate,.18,(302,553),(728,551),s<0)
        edge_pt('door top',gatew,gate,soffit-.03,(307,437),(721,436))
        edge_pt('side junction',half,inset,head+.14,(209,180),(816,174),True)
        edge_pt('fascia return',half,edge,sill-.14,(200,359),(821,357),True)
        edge_pt('canopy outer',W/2,0,crown,(122,86),(902,74),s<0)
    pin('top middle',0,0,crown,512,80)
    pin('centre mullion',0,inset,head,510,187,True)
    pin('middle mullion base',0,inset,sill,509,349,True)
    for i,(u,v) in enumerate([(184,85),(242,84),(301,84),(360,83),(419,82),(479,81),(539,81),(599,80),(660,79),(722,78),(783,76),(843,76)]):
        pin('soffit seam %02d'%i,W*((i+1)/13-.5),0,crown,u,v,True)
    return points

def errors(p):
    group=observations(p)
    delta=project(p[:9],[row[1] for row in group])-np.array([row[2] for row in group])
    return group,delta

def solve():
    def target(p):
        group,d=errors(p)
        return np.r_[d[[not rec[3] for rec in group]].flatten()/3,(p-seeds)/sigma]
    limits=np.array([[-1.6,1.6],[-30,-15],[1.2,2.28],[325,1300],[-.22,.22],[-.15,.61],[-.1,.1],[470,554],[302,381],
        [4.9,5.72],[.95,4.25],[3.57,4.41],[6.91,8.92],[2.84,3.51],[2.3,3.08],[8.05,9.33],[4.68,5.56],[2.15,7.5],[3.5,5.51],[.0,2.56]])
    p=least_squares(target,seeds,bounds=limits.T,loss='soft_l1',f_scale=1.33,max_nfev=850).x
    group,d=errors(p)
    print('parameters',np.round(p,5))
    for sel in [False,True]:
        rows=[(row[0],x) for row,x in zip(group,d)if sel==row[3]]
        e=np.linalg.norm([r[1]for r in rows],axis=1)
        print('check' if sel else 'fit',len(e),e.mean(),e.max())
        print(' '.join('%s %d/%d'%(tag,u,v)for tag,(u,v)in rows if 'seam' not in tag))
    return p
def report(p):
    group,d=errors(p)
    frame_info={}
    for check in (False,True):
        part=[(label,xy,e) for (label,_,xy,verify),e in zip(group,d) if verify==check]
        err=np.linalg.norm([e for _,_,e in part],axis=1)
        frame_info['held' if check else 'fit']=dict(
            count=len(part),mean_px=round(float(err.mean()),4),max_px=round(float(err.max()),4),
            marks={k:dict(photo=xy,delta_px=np.round(e,3).tolist()) for k,xy,e in part})
    return frame_info

def bundle():
    p=solve()
    fields='half inset sill head soffit paint crown glass depth gate pier'.split()
    return dict(source='U3/01',image=list(frame),
                lens=float(p[3]*36/frame[0]),shift=[.5-p[7]/frame[0],(p[8]-frame[1]/2)/frame[0]],
                eye=p[:3].round(7).tolist(),axes=(axes(p).T @ np.diag([1.,-1.,-1.])).round(9).tolist(),
                front=front,facade=dict(zip(fields,p[9:].round(7).tolist())),**report(p))

if __name__=='__main__':
    Path(__file__).with_name('youth_pose.json').write_text(json.dumps(bundle(),indent=2,ensure_ascii=False)+'\n',encoding='utf8')
