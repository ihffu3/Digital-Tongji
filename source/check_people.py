"""Topology, floor contact and pose regression for the original campus figures.
Run with the portable Python in Blender 4.5 after scripts/rebuild.ps1.
"""
from students import Body, model, np, shoe, gait, cos, sin

def pose(index,mode,phase):
    b=model(index,mode,phase)
    vertices=np.asarray(b.v)
    assert np.isfinite(vertices).all() and len(b.f)==len(b.m)
    assert vertices[:,2].min()>=-.0002,(index,mode,phase,vertices[:,2].min())
    assert 1.08<vertices[:,2].max()<1.95
    assert all(len(q)>2 and len(q)==len(set(q))for q in b.f)
    assert min(b.smooth)>=0 and max(b.smooth)<len(b.f)
    return b

def stance(run):
    b=Body('sole',None)
    shoe(b,0.,0.,0.,0.,'humlogo','humink',1,run)
    a=np.asarray(b.v)
    ground=[]
    for t in range(480):
        _,z,phi=gait(t/480,run)
        ground.append(.087+z+np.min(a[:,2]*cos(phi)+a[:,0]*sin(phi)))
    assert min(ground)>-.0002 and min(ground)<.001
    assert .1<max(ground)<.265
    print('Sole, mm',run,round(1000*min(ground),3),round(1000*max(ground),2))

if __name__=='__main__':
    n=0
    for mode,count,indices in (('walk',14,(0,1,3,4,7,11)),('run',10,(12,13,14,15,16,17))):
        stance(mode=='run')
        for i in indices:
            neutral=pose(i,mode,.0)
            for j in range(count):
                phase=(i*17%19/19+j/count)%1.
                b=pose(i,mode,phase)
                assert neutral.f==b.f and neutral.m==b.m and len(neutral.v)==len(b.v),(i,phase)
                n+=1
    for mode in ('phone','desk','seated','stand','chat'):
        for i in range(12):
            pose(i,mode,0.)
            n+=1
    print('PASS',n,'sampled poses')
