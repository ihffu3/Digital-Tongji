"""Test kinematic lengths on 384 evenly spaced phases, both sides. The
separations are between samples at reference axes, not full surface distances."""
from sculling import *
from terrain import water
def values(u,d):
    hip,tilt,sh,ank,h,st,r=frame(u,d)
    hp=hip+np.array([-.013,d*.097,.0])
    k=np.array(knee(hp,ank));e=joint(sh,h,d)
    p=gate(d);j=joint(sh,h,d)
    a=min(.935,max(0,(p-k)@st))
    tip=p+1.94*st
    return [np.linalg.norm(k-(p-a*st)),np.linalg.norm(h-k),np.linalg.norm(h-sh),np.linalg.norm(j-sh),np.linalg.norm(j-h),np.linalg.norm(k-hp),np.linalg.norm(ank-k),tip[2]+.066]
def diagnostic():
    samples=np.stack([values(u,d) for u in np.arange(0.,1.,1/384.)for d in [-1,1]])
    keys=['膝参照点至桨轴','膝至握把中心','肩至握把','上臂','肘至握把','大腿','小腿','桨叶对水位']
    res={k:np.round(v,5).tolist()for k,v in zip(keys,np.stack([samples.min(0),samples.max(0)],axis=1))}
    corridor=boat.r(-27.2,0.,68.5,5.8)
    res['河段包络在水面']=bool(water.covers(corridor))
    res['到水面边缘最短距离']=round(corridor.distance(water.boundary),4)
    res['周期帧']=48
    print(res)
    assert res['河段包络在水面'] and samples[:,2].max()<.7061
    assert samples[:,0].min()>.08 and samples[:,1].min()>.1
    assert max(samples[:,3:7].ptp(0) if hasattr(samples,'ptp') else np.ptp(samples[:,3:7],axis=0))<.001
    (ROOT/'work/sculling_check.json').write_text(json.dumps(res,ensure_ascii=False,indent=2),encoding='utf8')
if __name__=='__main__':diagnostic()
