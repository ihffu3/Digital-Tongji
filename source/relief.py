"""Subtle ground shaping for the park areas, excluding every building and hard surface.
The model is illustrative. Grid spacing and height variation are design choices.
No elevation survey or absolute datum is assumed.
"""
from terrain import *
from artworks import keepclear
import functools
CACHE=ROOT/'source/lawn_mesh.npz'
pitch=1.563
nx=1092
origin=-(nx-1)*pitch*.5
def lawn_mask():
    flats=union([college_clear,wx_clear,exclusions,bridgeway,keepclear(),poly(263927462),poly(1456436384),poly(266188700),
                 rect((-146.,-204.),86.,116.,radians(-38.9)),rect((-171.,-156.),33.,16.,radians(-39.)),
                 rect((-67.,-241.),33.,16.,radians(-40.)),circ((23.,-61.),14.9),circ((-3.,7.),16),
                 strip((-154.,-96.),(-164.,61.),31.),circ((-91.,-147.),22.),circ((-113.7,-182.),17.),
                 rect((-114.,-180.),59.,64.,radians(-35.)),rect((141.,276.),76.,20.,radians(9.)),
                 rect((352.,299.),84.,25.,radians(7.)),rect((-73.,-123.),32.,26.,radians(-38)),
                 rect((285.,-106.),90.,96.,radians(-34)),rect((-207.,196.),111.,115.,radians(-4)),
                 STAR.r(0,0,47.,58.),circ((82.88,116.58),28.),circ((320.,-227.),19.)])
    return (site.buffer(-2.1)-flats.buffer(.81,quad_segs=2)).simplify(.042)
def make():
    import cv2
    allowed=lawn_mask()
    shp.prepare(allowed)
    axis=np.arange(nx)*pitch+origin
    x,y=np.meshgrid(axis,axis)
    keep=shp.contains_xy(allowed,x,y)
    d=cv2.distanceTransform(keep.astype(np.uint8),cv2.DIST_L2,5)*pitch
    dist0=np.maximum(d-2.6,0)
    # Height crests occur only on broad lawns. Stay low around paving and shore.
    f=1.-np.exp(-(.096*dist0)**1.87)
    h=.188+.109*np.sin(x*.144+y*.09)+.08*np.sin(x*.225-y*.173)-.033*np.cos(x*.51)
    for xc,yc,sx,sy,dz in [
        (153,-359,26,34,.88),(125,-288,38,31,.69),(296,-310,32,32,.95),
        (221,-472,32,44,.963),(283,-509,27,27,.561),(40,-362,37,22,.663),
        (409,-101,18,28,.774),(408,-186,43,48,.814),(474.,381.,35.,32.,.817),
        (493,482,47,23,.695),(525,576,36,22,.704),(-281,78,32,48,.753),(-116,21,43,23,.613),
        (78,-87,32,35,.729),(198,-149,46,31,.715),(-352,171,28,21,.681),(-65.,327.,32,51,.547)]:
        h+=.94*dz*np.exp(-((x-xc)/sx)**2-((y-yc)/sy)**2)
    h=cv2.GaussianBlur((f*h).astype(np.float32),(3,3),sigmaX=.66)
    h=np.where((d>=2.21)&(h>.012),h-.022,-.032).astype(np.float32)
    # Hand-outlined regions where a ground-level camera resolves individual blades.
    views=union([circ(p,r) for p,r in [
        ((-276.,22.),87.),((-326.,-37.),39.),((-218.,64.),38.),((14,-413),70),((2,-357),42),
        ((-158.,147.),39.),((-160.,63.),43.),((-170.,-264.),59.),((-136.,-196.),67.),((-75.,-134.),49.),
        ((-22.,-89.),55.),((-5,9),47.),((119.,-352.),53.),((242.,-362.),68.),((258.,-232.),59.),((185.,-107.),43.),
        ((395.,-155.),64.),((509.,-107.),47.),((275.,-178.),55.),((114.,173.),53.),((153.,247.),51.),
        ((316.,300.),55.),((478.,394.),86.),((542.,411.),76.),((421.,319.),45.),((303.,-551.),71.),
        ((-224.,225.),53.),((24.,-225.),42.)]])
    grass=(site-(union([exclusions,bridgeway,shore,keepclear(),rect((-171,-156),28.,10.,radians(-39.)),
            rect((-67,-241),26.,12.,radians(-40.)),rect((133.,277.),69.,15.,radians(9.)),rect((324.,304.),47.,32.)])).buffer(.285,quad_segs=2))&views
    shp.prepare(grass)
    rng=np.random.default_rng(881852)
    # Sloped regions use smaller tufts, gentle ground uses broader patches.
    tufts=[]
    dy,dx=np.gradient(h,pitch,pitch)
    slope=np.hypot(dx,dy)
    for is_slope,sp in [(False,2.18),(True,1.34)]:
        p=np.arange(-830,830,sp)
        a,b=np.meshgrid(p,p*.919);a+=np.arange(a.shape[0])[:,None]%2*.5*sp
        a+=rng.uniform(-.09,.09,a.shape)*sp;b+=rng.uniform(-.1,.1,b.shape)*sp
        ii=np.clip(np.round((a-origin)/pitch).astype(int),0,nx-1)
        jj=np.clip(np.round((b-origin)/pitch).astype(int),0,nx-1)
        mask=shp.contains_xy(grass,a,b)&((slope[jj,ii]>.026)==is_slope)
        a,b=a[mask],b[mask]
        theta=rng.uniform(0,2*pi,len(a));sc=rng.uniform(.949,1.078,len(a))*sp/2.18
        rad=1.485*sc
        window=np.ones(a.shape,bool)
        for v in np.arange(0,2*pi,pi/4):
            window&=shp.contains_xy(grass,a+rad*np.cos(v),b+rad*np.sin(v))
        m=rng.random(len(a))
        sel=(window&(m<.71))|((~window)&(m<.26))
        sc[~window]*=.427
        tufts.append(np.stack([a[sel],b[sel],theta[sel],sc[sel]],axis=1))
    # Include fine outlines at ground interfaces, without crossing paths.
    np.savez_compressed(CACHE,h=h,tufts=np.concatenate(tufts).astype(np.float32))
    print('[Landscape] z',round(float(h.max()),3),'m. cells',np.count_nonzero(h>0),'grass patches',sum(len(k) for k in tufts))
@functools.lru_cache(None)
def data():
    with np.load(CACHE) as d:return d['h'],d['tufts']
def grade(x,y):
    h=data()[0]
    u=max(0,min(nx-1.001,(x-origin)/pitch));v=max(0,min(nx-1.001,(y-origin)/pitch))
    i=int(u);j=int(v);u-=i;v-=j
    return max(.0,float((1-u)*(1-v)*h[j,i]+u*(1-v)*h[j,i+1]+(1-u)*v*h[j+1,i]+u*v*h[j+1,i+1]))
def build():
    h=data()[0]
    keep=h>.008
    cells=keep[1:,1:]|keep[:-1,:-1]|keep[1:,:-1]|keep[:-1,1:]
    j,i=np.nonzero(cells)
    active=np.zeros_like(h,bool)
    for s,t in [(0,0),(1,0),(0,1),(1,1)]:active[j+t,i+s]=True
    indices=np.cumsum(active.ravel()).reshape(h.shape)-1
    faces=np.stack([indices[j,i],indices[j,i+1],indices[j+1,i+1],indices[j+1,i]],axis=1)
    jj,ii=np.nonzero(active)
    v=np.stack([origin+ii*pitch,origin+jj*pitch,h[jj,ii]],axis=1)
    b=Body('公园草坡 · 局部起伏',GROUND,{'说明':'根据可见岸坡和绿地范围生成的轻微起伏，非高程实测。'})
    b.v=v.tolist();b.f=faces.tolist();b.m=['grass']*len(faces);b.smooth=list(range(len(faces)))
    b.save()
if __name__=='__main__':
    make();build()
    print(stats)
