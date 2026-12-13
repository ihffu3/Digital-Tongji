"""Local pinhole fits for the Materials building. Only pixel readings are stored.

The official parapet height is an external constraint. Dimensions in PLAN use
the campus map, oblique photos and overlapping generations of satellite imagery.
The photograph in the school page header is a narrow crop with an unknown
principal point. Camera positions include lens shift and are illustrative.
This tests internal alignment. All images informed the design. Only the checks
within each photo are withheld when finding its final camera parameters.
"""
from pathlib import Path
import json
from math import cos,sin,radians
import numpy as np
from scipy.optimize import least_squares
from match_ring import axes

# Front left jamb at elevation 9.04 in the survey frame dc. x follows the
# orange bands and y is positive towards the internal court.
PLAN=dict(origin=[-29.387,-3.565],height=23.65,length=62.51,wall=22.32,
          turn=29.58,shift=[1.82,-.771],width=1.485,grooves=[2.769,4.731,6.693,8.655],
          sill=9.04,return_end=[65.94,-8.095],first=5.837,pitch=4.129,opening=2.377,
          fascia=1.169,face=.193,piers=[4.127,61.761,21],jamb=.688,
          sign=[12.28,-23.70,-.648,4.48,1.305,.542])
SIZE={421:(1080,810),422:(1920,650),423:(800,533)}
SOURCE={421:'G1 / 51',422:'D4 / school header',423:'D3 / group by school sign'}
# Top and bottom boundaries of the ceramic ribbons, sampled on vertical lines.
RIBBON={
421:{571:(288,308,341,362,396,420,451,474,506),650:(292,313,347,366,399,422,455,475),
     800:(304,326,354,377,406,429,460,480),865:(310,330,358,380,411,432,463,482),
     1051:(325,345,375,392,420,439,469,484)},
422:{912:(110,167,233,286,354,409,478,534,606),1030:(160,211,274,321,384,434,499,551,618),
     1125:(198,248,305,350,409,456,516,564,627),1212:(237,281,334,375,431,474,532,575,635),
     1350:(294,334,382,418,467,505,555,596),1430:(329,364,410,442,489,522,571,607),
     1560:(381,414,454,483,521,554,594,626)},
423:{4:(30,61,110,142,190,222),71:(44,75,128,152,197,228),146:(61,90,133,163,205,235),
     214:(75,104,144,172,213,241),267:(87,114,152,176,219,246),368:(110,133,171,195,230,256),
     501:(140,161,198,214,246,267),549:(152,170,206,221,251,271),693:(185,201,226,242)}}
EXTRA={421:{650,865},422:{1125,1350},423:{146,267,549}}
POSTS={
421:[451,489,528,564,601,635,671,704,736,768,800,832,864,896,927,958,986,1017,1045],
422:[869,934,995,1051,1106,1154,1198,1238,1276,1315,1348,1382,1412,1441,1470,1498,1525,1550,1572,1595,1614],
423:[15,72,126,176,219,264,303,344,378,412,447,474,502,528,555,580,602,624,644,667,687]}
TOP={421:[[346,282],[361,274],[375,266],[390,259]],422:[[641,78],[691,72],[740,63],[788,55]]}
SLOTS={421:[[323,469],[337,467],[350,462],[364,458]],422:[[541,492],[592,487],[647,482],[694,477]]}
START={421:[-1.7,-54.,1.65,788.,.233,.084,0.,540.,499.],
       422:[-19.68,-30.8,3.37,1195.,.618,.065,.06,827.,588.],
       423:[8.6,-28.39,.97,489.,.38,.02,0.,295.,340.]}

def project(p,points):
    a=(np.asarray(points)-p[:3])@axes(p).T
    return p[3]*a[...,:2]/a[...,2:3]+p[7:9]

def residuals(view,p,plan=PLAN):
    q=lambda P:project(p,P)
    a=radians(plan['turn'])
    side=np.array([-sin(a),cos(a)])
    h,L=plan['height'],plan['length']
    delta=np.array(plan['shift'])
    c=np.array(plan['return_end'])
    out=[]
    def use(name,errors,weight=1.,check=False):
        out.append((name,np.asarray(errors),weight,check))
    if view!=423:
        slits=np.outer(plan['grooves'][::-1],side)
        test=np.array([[*(side*plan['wall']+delta),h],[*delta,h]])
        use('west parapet',q(test)-([[269,317],[412,247]] if view==421 else [[350,132],[865,37]]),3.)
        use('top of fins',q(np.c_[slits+delta,[h]*4])-TOP[view],4.)
        use('feet of fins',q(np.c_[slits,[plan['sill']]*4])-SLOTS[view],check=True)
    if view==421:
        rim=q([[plan['width'],0,h],[L,0,h]])
        line=rim[0,1]+np.diff(rim[:,1])[0]*(1050.-rim[0,0])/np.diff(rim[:,0])[0]
        use('east end of eave',line-309,3.)
        use('rear wing',q([-35.561,68.742,h])-[118,425],check=True)
    if view==422:
        use('return',q([[L,0,h],[*c,h],[*(c+[16.11,0]),h]])-[[1636,391],[1833,373],[1906,417]],8.)
    if view==423:
        use('inner corner',q([L,0,h])-[707,131],4.)
    # The first pier is a partial bay. Pier measurements are one-dimensional.
    xx=np.linspace(*plan['piers'])[:len(POSTS[view])]
    z=plan['first']+(1 if view==422 else 3)*plan['pitch']+plan['opening']*.5
    error=q(np.c_[xx,xx*0.+plan['jamb'],xx*0.+z])[:,0]-POSTS[view]
    withheld=np.arange(len(xx))%3==1
    use('window dividers',error[~withheld],4.)
    use('other dividers',error[withheld],check=True)
    rows=[h-plan['fascia']]+[plan['first']+plan['pitch']*j+v for j in range(3,-1,-1) for v in (plan['opening'],0.)]
    if view==423:rows=rows[2:]
    lines=q([[[0,plan['face'],z],[L,plan['face'],z]] for z in rows])
    u,v=lines[:,0],lines[:,1]
    for x,ys in RIBBON[view].items():
        y=u[:,1]+(x-u[:,0])*(v[:,1]-u[:,1])/(v[:,0]-u[:,0])
        use('bands '+str(x),y[:len(ys)]-ys,2.75,x in EXTRA[view])
    if view!=422:
        x,y,t,w,ht,b=plan['sign']
        stones=q([[x+.5*w*j*cos(t),y+.5*w*j*sin(t),b+it*ht] for it in (1,0) for j in (-1,1)])
        if view==421:use('sign top',stones[:2]-[[641,564],[744,563]],2.3)
        else:
            use('sign top',stones[:2]-[[249,280],[667,259]],3.)
            # The lower right corner is obscured in the original image.
            use('lower edge',stones[2,1]-394.,check=True)
    return out

def solve(view):
    w,h=SIZE[view]
    def score(p):
        prior=np.array([(p[2]-1.65)/(.56 if view==421 else 2.),
                        (p[3]-.74*w)/(.26*w),(p[7]-.5*w)/(.02*w if view==421 else .16*w),
                        (p[8]-.5*h)/(.14*w if view!=422 else .39*w)])
        return np.concatenate([prior]+[x.ravel()/s for _,x,s,test in residuals(view,p) if not test])
    p=least_squares(score,START[view],loss='soft_l1',max_nfev=360).x
    t=radians(61.612)
    basis=np.array([[cos(t),-sin(t),0],[sin(t),cos(t),0],[0.,0.,1.]])
    rot=basis@axes(p).T@np.diag([1.,-1.,-1.])
    origin=np.array([-231.71,355.871,0])
    local=p[:3]+[*PLAN['origin'],0]
    cam=dict(source=SOURCE[view],frame=[w,h],local_eye=local.round(4).tolist(),eye=(basis@local+origin).tolist(),
             lens=36.*p[3]/w,shift=[.5-p[7]/w,(p[8]-.5*h)/w],rotation=rot.tolist())
    for check,label in [(False,'fit'),(True,'check')]:
        dist=[]
        groups={}
        for name,d,s,test in residuals(view,p):
            if check!=test:continue
            g=np.linalg.norm(d,axis=1) if d.ndim==2 else np.abs(d)
            values=list(np.atleast_1d(g))
            dist.extend(values);groups[name]=[round(float(x),2) for x in values]
        cam[label]=dict(n=len(dist),median_px=round(float(np.median(dist)),3),
                        p90_px=round(float(np.percentile(dist,90)),3),
                        max_px=round(float(np.max(dist)),3),by_feature=groups)
    return cam

if __name__=='__main__':
    data=dict(plan=PLAN,views={i:solve(i)for i in SIZE})
    for key,v in data['views'].items():
        d=v['check']
        print(key,v['local_eye'],round(v['lens'],2),np.round(v['shift'],3),d['n'],d['median_px'],d['p90_px'],d['max_px'])
    Path(__file__).with_name('decai_pose.json').write_bytes((json.dumps(data,indent=1,ensure_ascii=False)+'\n').encode('utf8'))
