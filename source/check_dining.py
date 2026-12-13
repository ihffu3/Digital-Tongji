"""Validate the dining layout. Chair rectangles vs other chairs, fixed
columns, planters, service desk and sleeping suite desk clearance in plan."""
from dining import *
from shapely.strtree import STRtree
class Builder(Body):
    def __init__(self):
        Body.__init__(self,'核查',G)
        self.obstacles=[]
    def block(self,c,l,w,z,h,m,t=0):
        if (.29<z+h and z<.892 and min(l,w)>.06 and h>.19 and m not in ('foodalum',)) or (m=='foodice' and h<.054 and l>1.):
            self.obstacles.append((rect(c,l,w,t),m))
    def cyl(self,c,r,z,h,m,n=12,r2=None,smooth=True):
        if .3<z+h and z<.864 and r>.07:self.obstacles.append((circ(c,r,12),m))
    def solid(self,g,z,h,m,top=None,base=True):
        if .3<z+h and z<.864 and g.area<2.43:
            for q in polygons(g):self.obstacles.append((q,m))
def check(up=True,verbose=False):
    b=Builder();placements=collections.defaultdict(list)
    ceiling(b,0,4.331,up);tables(b,0,up,placements)
    obs=b.obstacles
    count=len(obs)
    for k in range(4):
        for p,t,s in placements[k]:
            obs.append((rect(p[:2],.442,.423,t),'椅'+str(k)))
    tree=STRtree([g for g,m in obs]);touch=[]
    def uv(g):
        p=np.array(g.centroid.coords[0])-np.array(PG.c)
        return tuple(round(float(x),2) for x in Axis((0,0),-PG.t)(*p))
    for i,(g,m) in enumerate(obs):
        if i<count:continue
        for j in tree.query(g):
            if j>=i:continue
            q,n=obs[j];a=(q&g).area
            if a>.002:touch.append((m,uv(g),n,uv(q),round(a,4)))
    if verbose:
        for info in touch:print(*info)
        print('chairs',len(obs)-count,'conflicts',len(touch),collections.Counter(k[2] for k in touch))
    return touch
if __name__=='__main__':check(True,True)
