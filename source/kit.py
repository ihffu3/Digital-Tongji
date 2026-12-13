"""Metric solid and surface primitives. X east, Y north. All dimensions in metres."""
from geo import *
import random,os,collections
from math import pi, sin, cos, radians, degrees, atan2, hypot, sqrt, floor, ceil, dist
from shapely.geometry.polygon import orient
from shapely.affinity import translate,rotate,scale
from shapely.ops import nearest_points
import numpy as np
try:
    import bpy
except ImportError:
    bpy=None
LITE='--lite' in sys.argv
HI=not LITE
PALETTE={}
MATS={}
GROUPS={}
OBJECTS={}
stats=collections.Counter()
errors=[]
def palette(s):
    for pair in s.split():
        name,col=pair.split('=')
        PALETTE[name]=col
palette("""
porcelain=f8f5ec chalk=e6e7e5 silver=c8cdd0 stone=bcb8b0 ash=afa9a0 limestone=ded5c4 honey=dac19e sand=b5a087
ivory=ece4d4 warm=bfaa8d plinth=8a8c8a concrete=a6a6a0 cement=d1d0cb basalt=606971 graphite=434c54 iron=303b43
zinc=82929a metal=9baab2 trim=d9dce0 charcoal=212d36 shadow=1d2a31 slate=626664 gravel=898982 tar=555959 roof=787d7e
clay=ad5844 tile=8e4435 terra=ba6d4c umber=855441 brick=9c5242 oldbrick=915b4b oxblood=763f39 brown=685449 copper=ac8058
mossroof=70825c bricklight=c77e5e roofsand=b29c88 foil=9babae
glass=426177 glass2=56798a glass3=354e61 glass4=78929d blueglass=427494 gdeep=253e52 skyglass=81a5b8 darkglass=233748
greenpane=61908b frosted=a4bdc5 lightglass=88acbb glasswarm=b3a990 amber=e2c48b pv=31485e
water=479595 pool=72bfc0 lake=37858b bank=a8a193 wall=8c8782 path=e1d6bf path2=c3bcae paving=d6d2c7 paving2=b5b6b2 greywalk=a2aaad
road=60676c road2=717677 road3=52595e concreteway=9a9a94 bike=9f6860 line=fdf5df gold=edb752 white=fffcf3
grass=94ad69 lawn=9ab674 meadow=829e56 green=718e4d darklawn=5a824b turf=4e995c turf2=5da360
rust=bd5945 track=c45c4e track2=af5346 court=538c75 bluecourt=41769a courtline=faf8e8 brickcourt=c7785e tennis=5184a0
darkleaf=356445 leaf=528048 leaf2=6e944a leaf3=8da752 leaf4=45774c leaf5=a2b85c leaf6=376d57 leaf7=678f55
sakura=e4b6b2 petals=f4d6ca maple=ca7745 ochre=e2ac52 willow=7aa054 bush=628441 pine=2d624b hedge=486736
wood=9a6947 trunk=5a4436 shadowwood=675444 deck=b68b63 dirt=9f8a67 soil=967959 mud=907d5e mulch=79533e
red=c04435 blue=4778a4 yellow=f5ba35 jade=24927d ocher=ce943c black=202426 steel=a2a8a5
carblue=406598 carred=b54b40 carwhite=edeae1 cargrey=8b969e carblack=3e494d carwindow=273b48 tire=252c31
edge=ddd6c9 base=adaba2 ground=f1eee5 deep=698178 ruby=aa332c lamp=fbeaca sign=175672
""")
def linear(s):
    def f(v):
        v=v/255
        return v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4
    return tuple(f(int(s[i:i+2],16)) for i in (0,2,4))+(1.,)
def mat(key):
    if key in MATS:return MATS[key]
    c=linear(PALETTE[key])
    m=bpy.data.materials.new(key)
    m.diffuse_color=c
    gl='glass' in key or key in ('gdeep','greenpane','frosted','pv','carwindow')
    lake=key in ['water','lake','pool']
    met=key in ('silver','trim','metal','foil','zinc','steel','iron','graphite')
    rough=.19 if gl else .17 if lake else .38 if met else .73
    m.roughness=rough
    m.metallic=.37 if gl else .35 if met else .06 if lake else 0.
    m.use_nodes=True
    tree=m.node_tree
    nd=tree.nodes; link=tree.links.new
    bs=nd.get("Principled BSDF")
    bs.inputs['Base Color'].default_value=c
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Metallic'].default_value=m.metallic
    bs.inputs['Specular IOR Level'].default_value=.57 if gl or lake else .25
    if gl:
        bs.inputs['Coat Weight'].default_value=.31
        bs.inputs['Coat Roughness'].default_value=.13
    if key in ('amber','lamp'):
        bs.inputs['Emission Color'].default_value=c
        bs.inputs['Emission Strength'].default_value=.37
    if HI and (lake or key in ('grass','lawn','meadow','green','darklawn','road','paving','path','paving2','concrete','tar','roof','gravel','tile','base','stone','rust','track','slate','deck','chalk','brick','oldbrick','clay','bricklight','mulch') or 'leaf' in key):
        geo=nd.new('ShaderNodeNewGeometry');geo.location=(-920,160)
        noise=nd.new('ShaderNodeTexNoise');noise.location=(-710,160)
        terrain=key in ('grass','lawn','green','meadow','darklawn')
        noise.inputs['Scale'].default_value=.069 if terrain else .098 if lake else .55 if 'leaf' in key else 1.7
        noise.inputs['Detail'].default_value=5
        noise.inputs['Roughness'].default_value=.59
        link(geo.outputs['Position'],noise.inputs['Vector'])
        ramp=nd.new('ShaderNodeValToRGB');ramp.location=(-470,200)
        delta=.34 if terrain or lake or 'leaf' in key else .12
        for j,el in enumerate(ramp.color_ramp.elements):
            el.position=.21+.58*j
            el.color=tuple(a*(1+delta*(2*j-1)) for a in c[:3])+(1.,)
        link(noise.outputs['Fac'],ramp.inputs['Fac']); link(ramp.outputs['Color'],bs.inputs['Base Color'])
        if lake or 'leaf' in key or terrain:
            rip=nd.new('ShaderNodeTexNoise');rip.location=(-750,-245)
            rip.inputs['Scale'].default_value=2.25 if lake else 5.
            rip.inputs['Detail'].default_value=3
            link(geo.outputs['Position'],rip.inputs['Vector'])
            bump=nd.new('ShaderNodeBump');bump.location=(-330,-140)
            bump.inputs['Strength'].default_value=.24 if lake else .36
            bump.inputs['Distance'].default_value=.047 if lake else .08
            link(rip.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
    if HI:
        from weather import detailing
        detailing(key,m)
    MATS[key]=m
    return m
def collection(group):
    if group in GROUPS:return GROUPS[group]
    parent,_,tag=group.rpartition('/')
    col=bpy.data.collections.new(tag)
    (collection(parent) if parent else bpy.context.scene.collection).children.link(col)
    GROUPS[group]=col
    return col
def polygons(g):
    if isinstance(g,Polygon):
        if not g.is_empty and g.area>1.e-5:yield g
    elif hasattr(g,'geoms'):
        for q in g.geoms:yield from polygons(q)
def lines(g):
    if g.geom_type in ('LineString','LinearRing'):
        if not g.is_empty and g.length>.005:yield g
    elif hasattr(g,'geoms'):
        for q in g.geoms:yield from lines(q)
def loop(g):
    for p in polygons(g):
        p=orient(p)
        for line in [p.exterior,*p.interiors]:
            yield list(line.coords)
def edges(g,minimum=.01):
    for pts in loop(g):
        for a,b in zip(pts,pts[1:]):
            if dist(a,b)>minimum:yield a,b
def unit(a,b):
    x=b[0]-a[0];y=b[1]-a[1];d=hypot(x,y)
    return (x/d,y/d)
def angle(a,b):return atan2(b[1]-a[1],b[0]-a[0])
def lerp(a,b,t):return tuple(x+(y-x)*t for x,y in zip(a,b))
def shift(a,d,theta):return (a[0]+d*cos(theta),a[1]+d*sin(theta))
def circ(c,r,n=48):return Point(c).buffer(r,quad_segs=max(3,n//4))
def rect(c,l,w,theta=0):
    return Polygon(corners(c,l,w,theta))
def corners(c,l,w,theta=0):
    x,y=c
    dx,dy=l*.5*cos(theta),l*.5*sin(theta)
    vx,vy=-w*.5*sin(theta),w*.5*cos(theta)
    return [(x-dx-vx,y-dy-vy),(x+dx-vx,y+dy-vy),(x+dx+vx,y+dy+vy),(x-dx+vx,y-dy+vy)]
def ring(c,r,thick,n=64):
    return circ(c,r,n)-circ(c,r-thick,n)
def extent(g):
    r=list(g.minimum_rotated_rectangle.exterior.coords)
    a,b,c,d=r[:4]
    if dist(a,b)<dist(b,c):a,b,c=b,c,d
    t=(angle(a,b)+pi*.5)%pi-pi*.5
    return tuple(g.minimum_rotated_rectangle.centroid.coords[0]),dist(a,b),dist(b,c),t
class Axis:
    def __init__(self,c,t=0):
        self.c=c;self.t=t;self.u=cos(t);self.v=sin(t)
    def __call__(self,x=0,y=0,z=None):
        p=(self.c[0]+x*self.u-y*self.v,self.c[1]+x*self.v+y*self.u)
        return p+(z,) if z!=None else p
    def r(self,x,y,l,w):return rect(self(x,y),l,w,self.t)
    def poly(self,*vs):return Polygon([self(*v) for v in vs])
    def pts(self,*vs):return [self(*v) for v in vs]
def arc(c,r,start=0,end=2*pi,n=48):
    return [shift(c,r,start+(end-start)*i/n) for i in range(n+1)]
def strip(a,b,width,ext=0):
    return rect(lerp(a,b,.5),dist(a,b)+ext,width,angle(a,b))
def union(geoms):
    return unary_union([g for g in geoms if g is not None and not g.is_empty])
def safe(g):
    return g if g.is_valid else g.buffer(0)
def cross(a,b):
    return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
class Body:
    def __init__(self,name,group,props=None):
        self.name=name;self.group=group;self.props=props or {}
        self.v=[];self.f=[];self.m=[];self.smooth=[]
    def face(self,pts,m,smooth=False):
        i=len(self.v); self.v.extend(pts)
        self.f.append(tuple(range(i,len(self.v))))
        self.m.append(m)
        if smooth:self.smooth.append(len(self.f)-1)
    def batch(self,pts,faces,m):
        i=len(self.v)
        self.v.extend(pts)
        self.f.extend(tuple(i+j for j in q) for q in faces)
        self.m.extend([m]*len(faces))
    def block(self,c,l,w,z,h,m,t=0):
        if l<=0 or w<=0 or h<=0:return
        p=corners(c,l,w,t);i=len(self.v)
        self.v.extend([(x,y,z) for x,y in p]+[(x,y,z+h) for x,y in p])
        self.f.extend([(i+3,i+2,i+1,i),(i+4,i+5,i+6,i+7),(i,i+1,i+5,i+4),(i+1,i+2,i+6,i+5),(i+2,i+3,i+7,i+6),(i+3,i,i+4,i+7)])
        self.m.extend([m]*6)
    def band(self,a,b,w,z,h,m,ext=0,off=0):
        d=dist(a,b)
        if d<.002 or d+ext<.001:return
        t=angle(a,b)
        self.block(shift(lerp(a,b,.5),off,t-pi/2),d+ext,w,z,h,m,t)
    def line(self,p,w,z,h,m,ext=0,off=0):
        for a,b in zip(p,p[1:]):self.band(a,b,w,z,h,m,ext,off)
    def plane(self,g,z,m,down=False):
        if g.is_empty:return
        for q in polygons(safe(g)):
            if not q.interiors and len(q.exterior.coords)<=5:
                self.face([(x,y,z) for x,y in orient(q,-1 if down else 1).exterior.coords[:-1]],m)
                continue
            tris=shp.constrained_delaunay_triangles(q)
            arr=shp.get_coordinates(tris).reshape(-1,4,2)[:,:3]
            u=arr[:,1]-arr[:,0];v=arr[:,2]-arr[:,0]
            flip=(u[:,0]*v[:,1]-u[:,1]*v[:,0]<0)!=down
            arr[flip]=arr[flip,::-1]
            for a,b,c in arr.tolist():
                self.face([(*a,z),(*b,z),(*c,z)],m)
    def solid(self,g,z,h,m,top=None,base=True):
        if h<=0 or g.is_empty:return
        g=safe(g)
        for a,b in edges(g,.0005):
            self.face([(*a,z),(*b,z),(*b,z+h),(*a,z+h)],m)
        self.plane(g,z+h,top or m)
        if base:self.plane(g,z,m,True)
    def cyl(self,c,r,z,h,m,n=12,r2=None,smooth=True):
        if r<=0 or h<=0:return
        if r2==None:r2=r
        p=arc(c,r,n=n)[:-1];q=arc(c,r2,n=n)[:-1]
        i=len(self.v)
        self.v.extend([(*u,z) for u in p]+[(*u,z+h) for u in q])
        if smooth:self.smooth.extend(range(len(self.f),len(self.f)+n))
        for j in range(n):
            a=i+j;b=i+(j+1)%n
            self.f.append((a,b,b+n,a+n))
        self.f.extend([tuple(range(i+n-1,i-1,-1)),tuple(range(i+n,i+n*2))])
        self.m.extend([m]*(n+2))
    def rod(self,a,b,r,m,n=6,r2=None):
        d=dist(a,b)
        if d<.002:return
        w=tuple((y-x)/d for x,y in zip(a,b))
        u=cross(w,(0,0,1) if abs(w[2])<.8 else (0,1,0))
        f=math.hypot(*u)
        u=tuple(x/f for x in u);v=cross(w,u)
        if r2==None:r2=r
        circle=[tuple(x*cos(j*2*pi/n)+y*sin(j*2*pi/n) for x,y in zip(u,v)) for j in range(n)]
        i=len(self.v)
        self.v.extend(tuple(x+rr*v for x,v in zip(p,e)) for p,rr in [(a,r),(b,r2)] for e in circle)
        for j in range(n):
            k=i+j;l=i+(j+1)%n
            self.f.append((k,l,l+n,k+n))
        self.f.extend([tuple(range(i+n-1,i-1,-1)),tuple(range(i+n,i+n*2))])
        self.m.extend([m]*(n+2))
    def save(self,origin=None,template=False):
        if not self.v:return None
        names=list(dict.fromkeys(self.m))
        for key in names:assert key in PALETTE,(self.name,key)
        stats['mesh']+=1;stats['faces']+=len(self.f);stats['verts']+=len(self.v)
        if not bpy:return None
        me=bpy.data.meshes.new(self.name)
        points=np.array(self.v,dtype=np.float64)
        if origin==None:
            origin=((points.max(axis=0)+points.min(axis=0))*.5).tolist()
            origin[2]=0.
        me.from_pydata((points-origin).tolist(),[],self.f)
        for key in names:me.materials.append(mat(key))
        if len(names)>1:
            ids={k:i for i,k in enumerate(names)}
            me.polygons.foreach_set('material_index',np.fromiter((ids[m] for m in self.m),np.int32,len(self.m)))
        if self.smooth:
            r=np.zeros(len(self.f),bool);r[self.smooth]=True;me.polygons.foreach_set("use_smooth",r)
        if me.validate(verbose=False):errors.append(self.name)
        me.update()
        if HI:
            from weather import uv_coords,maps
            if any(k in maps for k in names):uv_coords(me)
        if template:return me
        o=bpy.data.objects.new(self.name,me)
        collection(self.group).objects.link(o)
        o.location=origin
        for k,v in self.props.items():o[k]=v
        OBJECTS[self.name]=o
        return o
def instance(proto,group,name,pos,theta=0,sc=(1,1,1)):
    stats['instanced']+=1
    if not bpy:return
    o=bpy.data.objects.new(name,proto)
    o.location=pos;o.rotation_euler[2]=theta;o.scale=sc
    collection(group).objects.link(o)
    return o
