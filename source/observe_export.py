"""Produce the offline close-inspection edition. Run with Blender in background.

The default master stays read-only. We export the actual mesh, including
material seams, architectural text, window mullions, and the public interiors.
The viewer loads low-frequency geometry first and refines by position.
X east, Y north, Z up. Distances are local metres.
Base map and derivatives © OpenStreetMap contributors, ODbL 1.0.
"""
from pathlib import Path
from collections import defaultdict,Counter
from math import *
import numpy as np
import base64,gzip,struct,json,sys,time,re,os,hashlib,tempfile,argparse
import bpy
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
import space_export as old
from weather import maps
import skylight
from atlas_places import SITE_IDS
args=sys.argv[sys.argv.index('--')+1:] if '--'in sys.argv else []
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('destination',nargs='?',default='output/导览资源/model')
parser.add_argument('--binary',action='store_true',help='Also write .bin.gz siblings for HTTP(S) hosting')
options=parser.parse_args(args)
OUT=root/options.destination
OUT.mkdir(exist_ok=True,parents=True)
GEN=3
SCALE=4096
names={r['name']:str(SITE_IDS.index(r['id']))for r in old.load('register.json')}
BASE=list(dict.fromkeys(m[0] for m in maps.values()))
# Material numbers are part of the compressed mesh payload in every tile.
# Preserve existing slots when a new object is added before an old one.
# Original and dependency-graph materials can have the same Blender name.
# Keep those occurrences in order, even when an older slot is retired.
namesmat=json.loads((root/'source/material_slots.json').read_bytes())
slots=defaultdict(list)
for index,name in enumerate(namesmat):slots[name].append(index)
used=Counter()
mats=[[128,128,128,0,0,0,0,0] for _ in namesmat]
kinds=[0]*len(mats)
matids={}

def bind_material(name,values):
    occurrence=used[name]
    used[name]+=1
    if occurrence>=len(slots[name]):
        slots[name].append(len(mats))
        namesmat.append(name);mats.append(values);kinds.append(values[3])
    i=slots[name][occurrence]
    mats[i]=values
    kinds[i]=values[3]
    return i

stage=defaultdict(list)
faces=Counter()
# Referenced across packets. Index by (name, level) so new templates cannot
# renumber an otherwise unchanged library. An optional third item preserves
# the procedural canopy seed independently of the order of traversal.
prototypes=json.loads((root/'source/prototype_slots.json').read_bytes())
reserved={tuple(p[:2]):i for i,p in enumerate(prototypes,1)}
assert len(reserved)==len(prototypes), 'Duplicate template slot'
asset_ids={}
identical=defaultdict(list)
linked={}
lights=[]
mirrors=[]
sites=set()
stats=Counter()
def roundn(v):return round(float(v),4)
def bbox(x):return [roundn(k)for k in (*x.min(0),*x.max(0))]
# A light shade of stone is not an emitter. Identify actual luminaires
# and backlit displays, irrespective of colour, with separate dusk accents.
EMITTERS=frozenset("""
lamp nightlight archlamp boatlamp postlamp redlamp brakelamp fleetled perflamp
jhpbeacon jhpbrass jhplime
aclit acrearlight aqled klight kslide kscreenlit kstriplight yijlight caflit foodlit
nwlit nwled nwmenu drlit drstrip drlamp drled studiolight liblit libled litpanel litline
vclite vcflare vcbulb zzlight vccode vcchart
nyglow nystrip nywarm nyorange nyscreen nyember
zxvelum zxled zxsnow zxwhite zxflare kwvelum kwatrium aqlight pgstrip litname litletters mdlight cliniclight facled dcled ledstrip
""".split())
NIGHT_ACCENTS={'gatelight':.128,'blade_light':.901,'tilelight':.334,'pglow':1.,'wxglow':1.}


def getmat(m):
    if m in matids:return matids[m]
    k=m.name.lower().split('.')[0]if m else 'none'
    r,g,b,t=old.material(m)
    # 8 clear glass, 9 timber, 10 metallic mirror, 11 soft leaf, 12 paper.
    if k in ('pgchrome','pgfin','pgalloy','pgbrushed','pgsteel','pgglyph','pgrailcap'):t=7
    if k.startswith(('zzpane','vcglass')) or k in ('zzdoor','zzblue'):t=2
    if k in ('vcchrome','vcsilver','vcbolt','vciron','vcaloy','zzchrome','zzsteel','vcmotor','vchinge'):t=7
    if k in ('vcbench','vcpine','vcrow'):t=9
    if k in ('vcorange','vcarm','vcyellow','vcfloor','vctile','vcblue','vcrib','vcblack','vccoat','vcdiag'):t=17
    if k.startswith('nyglass') or k in ('nyjade','nyjade1','nyjade2','nyjade3','nytear','nycanopy'):t=2
    if k in ('nynickel','nygrid','nybrass','nybronze','nyrivet','nytool','nyface','nycorner'):t=7
    if k in ('nylid','nybeech','nyhoney'):t=9
    if k in ('nypiano','nylacquer','nysharp','nykey','nybody','nycar','nyred','nyacrylic','nystripes'):t=17
    if k=='nymusic':t=12
    if k.startswith('zxg') and k[3:].isdigit():t=2
    if k in ('zxchrome','zxmesh','zxbrass','zxbronze','zxalum','zxwire','zxmill'):t=7
    if k in ('zxash','zxback','zxmaple','zxmaple2'):t=9
    if k in ('kwsteel','kwstain','kwletter','kwrim','kwgold'):t=7
    if k in ('kwmetal','kwmetal2','kwmetal3'):t=21
    if k in ('pgcork','pgboards','kwcedar','kwbench','kwwalnut','kwsoffit','kwwicker','kwwicker2','kwcoffee2','kwcoffee3','kwbrown'):t=9
    if 'panel' in k or k in ('curtainwhite','pgcurtain'):t=0
    if k in ('txvitre','txpanel','txglow'):t=2
    if k in ('hfchrome','tutop','acrim','txalum','tualu','txgrey','tufin','tutrim','acgrille','acgrey','tusilver'):t=7
    if k in ('postglass','clearvehicle','yijglass','yijglassrail','arailglass','atriumtopglass',
             'pgclear','dishglass','cafeview','clubview','orchardglass','orchardmilk','ventureclear',
             'sharedpane','yucourtglass','libfacadeglass','libinnerglass','tjroundglass','xcglasswall','atriumglass','drglass'):t=8
    if any(s in k for s in ('maplewood','oak','wood','plank','veneer','teak','parquet','pinewood','bamboo','mapleboard','birch','timber','drslat','drash','drplank','drgrain','drbeech','drtan','cafefawn','libgrain')):t=9
    if k in ('drmirror','mirror','polishedglass','poolmirror'):t=10
    if k.startswith(('leaf_','leaflet','bloom_','grassblade','crown_','sakura_','blade_')) or k in ('darkleaf','leaf','willow','flower','reed','stem','petals','maple','pine','hedge','grassblade','lawnblade'):t=11
    if any(k.startswith(s)for s in ['libpage','book_','bookedge','drpaper','drbook']):t=12
    if t==6:t=0
    if k in EMITTERS:t=6
    if k in NIGHT_ACCENTS:t=22
    if k.startswith(('birdneck','birdcover','birdflight','birdrachis','feather','wing','mhead','mbody')) or k=='quill':t=14
    if k.startswith(('birdchick','birdwhite','down')) or k in ('wingcream','feathercream','winggray'):t=15
    if k in ('rediris','pupil','eyehigh','birdglaze','billivory','billred','billdark','billcoal','billrose','birdnail','birdmask'):t=16
    if k in ('resinblack','pianoblack','pianowhite','drblack','acrimred'):t=17
    if k in ('hammerbrass','perfbrass','reedgold','lowwire','inox','artblack'):t=7
    if k=='plkarst':t=18
    if k in ('gdvege','gdshade','gdvein','gdleaf','gdfern','gdleafshade','gdwaxy','gdbroad'):t=11
    if k in ('gdmetal','gdbrass','gdsteel','dcmetal','dcbrass','dcrail','dcsign','dcpanel'):t=7
    if k in ('rxglass','rxskyglass','dcskyglass','insectwing'):t=8
    if k in ('castback','castframe','castmetal','castmark','castinset','castcenter'):t=20
    if k in ('rxcable','rxsoffit','rxchannel'):t=7
    if k in ('rxsilver','rxskin','rxrail','rxfin','rxwhite','rxframe','rxflute','rxbronze','rxpost','rxcrown','rxband','rxmesh'):t=7
    if k in ('insecteye','dcpearl','dcgem'):t=17
    if k in ('aqwater','poolwater','water','lake','pool','riverwater','canalwater'):t=1
    # The green postbox has a painted finish. Keep varnished furniture
    # and masonry separate, even where the palette has a similar hue.
    if k in ('jhpbrass','jhpiron','jhpgold','jysteel','jytype','ydsteel','ydseam','ydflashing'):t=7
    if k in ('jhppostal','jhpframe','jhpbox','jhpbench','jyrail','jyrust'):t=17
    if k=='jhpcard':t=12
    if k=='ydglass':t=2
    # Small highlights distinguish the steel canopy, keys and pedal from
    # the soft seats and the continuous, matte practice floor.
    if k in ('jssteel','jsbronze','jsletter','jsmullion','xmbrass','xmsteel','xmhandle','xmduct'):t=7
    if k in ('xmpiano','xmebony','xmbone'):t=17
    if k=='xmscore':t=12
    if k=='xmfloor':t=24
    # Woven upholstery includes the seat piping but excludes the varnished
    # wooden back, frame and armrests. A short pile softens the highlights.
    if k in ('libseat','libcloth','libcarpet','yjseat4','yjcarpet','kseatgray',
             'dcblue','dcplush','dcpiping','zxplush','zxteal','zxseam','nwseat','nwwool','pgfabric','pgfold',
             'pgcurt','pgcarpet','drseat','perfseat','perfseat2','perfcarpet',
             'jsdrape','jslinen','jsdusk','xmchair','xmseat','xmback','xmside','xmwool','xmpad'):t=23
    if k in ('libtabletop','libdesk','kwcedar','kwbench','kwwalnut','kwsoffit'):t=9
    if k=='aquatic':t=13
    if k in ('yuparapet','yupeach','yutop','yutilewhite','yustone','yukit','yushell')and k not in maps:tx=('concrete_panels',4.45,.21,.01)
    elif k in ('yuroof','yutile','yubricks'):tx=('clay_roof_tiles_03',2.7,.51,.01)
    elif k=='jshale':tx=('red_brick_03',1.42,.174,.011)
    elif k in ('qaearth','qaorange','qapier','qabrick','qasalmon','yurust','pobrick'):tx=('red_brick_03',1.41,.55,.01)
    elif 'bark'in k:tx=('tree_bark_03',1.47,.77,.01)
    else:tx=maps.get(k)
    tex=BASE.index(tx[0])+1 if tx else 0
    scale=round(tx[1]*25)if tx else 0
    strength=round(tx[2]*244)if tx else 0
    typetex=164 if k in ('rxglass','rxskyglass') else 233 if k=='orchardmilk' else 186 if k in ('libfacadeglass','yijglass') else 128 if k in ('dcskyglass','tjroundglass','arailglass','xcglasswall') else 83
    if t==22:typetex=round(255*NIGHT_ACCENTS[k])
    a=[int(p)for p in (r,g,b,t,tex,min(255,scale),strength,typetex)]
    n=bind_material(m.name if m else '@default',a)
    matids[m]=n
    return n
def raw(me,matrix=None):
    me.calc_loop_triangles()
    p=old.get(me.vertices,'co')
    if matrix is not None:p=p@matrix[:3,:3].T+matrix[:3,3]
    i=old.get(me.loop_triangles,'vertices',3,np.int32)
    a=np.array([getmat(m) for m in me.materials]or[getmat(None)],np.int32)
    c=a[old.get(me.loop_triangles,'material_index',1,np.int32)]
    return p,i,c
def assign(o,g):
    n=o.name;k=g[:2]
    if '友园 9–10 ·'in g:return 'farm','feature'
    if '秋谷苑 · 2025 旧貌'in g:return '38','trim'
    if '2021 图像对照'in g:return 'entry','fine'
    if n in names:return names[n],'building'
    if k=='14':return '','city'
    if k=='15':return ('0' if '图书馆'in g else '37' if '风味' in g else 'track' if '田径'in g else ''),'people'
    if k=='01':return '','ground'
    if k=='03'and '地上空间'in g:return '0','inside'
    if k=='04':
        if n.startswith(('安楼西端 ·','安楼 · 实践基地铭牌')):return '120','trim'
        if '观景平台餐厅' in g:return '120','inside'
        if '教学楼公共空间'in g:return {'A':'8','D':'11','E':'12','F':'13','G':'14','H':'15'}.get(n[0],''),'inside'
        if '艺嘉楼' in g:return '20','trim'if any(s in n for s in ('屋面','斜向','庭院','露天','投影','入口','坡地'))else 'inside'
    if k=='05':
        for i,s in enumerate(('惟新馆','通达馆','智信馆','开物馆','德才馆','宁远馆','致臻楼','多灾害','宁和馆','宁拓馆','宁新馆','地震工程馆','磁浮试验中心'),21):
            if s in g+n:
                room=any(z in n for z in ('室内','休息厅','会客','研讨','红厅','新媒体','展车','展柜','车型','展台','餐椅','方程式','展厅'))
                return str(i),'inside' if room else 'trim'
    if k=='06':
        for key,s in [('96','七号楼入口与门厅'),('96','朋园7号楼'),('95','朋园6号楼'),('42','驿站'),('39','夏菽苑'),('70','梦想嘉园'),('37','西北风味'),('55','友园青年'),('55','青年社区'),('52','9–10'),('95','样板层'),('38','秋谷苑')]:
            if s in g+n:
                exterior=any(part in n for part in ('外立面','门头','屋檐','外墙','外壳','露台','店招','门廊','楼体','外观','窗带','立面','标志','门牌','天棚','入口','雨棚','室外','幕墙','登高','广场','灯笼','前场'))
                return key,'trim' if exterior else 'inside'
    if k=='07':
        if '仁术馆' in g+n:return '98','inside' if any(s in n for s in ('候诊','诊室','座椅','诊疗','前台'))else 'trim'
        if '校史'in g:return '91','trim'
        if '生态园'in g:return '103','trim'
    if k=='08':
        if '滑动屋盖' in n:return '34','slide'
        if '试验线 · 2020' in n:return 'rail','demo'
        if any(s in g for s in ('泳馆','球类馆')):return '34','inside'
        if '四人双桨' in g:return 'crew','feature'
    if k=='09'and '水禽'in g:return 'birds','fine'
    if '树木点位'in g and n.startswith('低枝春樱'):return 'peak','fine'
    if '蟠龙广场与樱花大道'in g:return 'peak','feature'
    if '创业谷'in g or n.startswith('创业谷 · '):
        return '88','inside' if '玻璃展廊' in n or '展示厅' in n else 'trim'
    if k=='10'and '校名石'in g:return 'entry','fine'
    pair=old.select(g,n)
    if pair:return pair[1],pair[0]
    return '','feature'
def region(c):
    return 'q'+str(max(0,min(5,int((c[0]+840)/280))))+str(max(0,min(5,int((c[1]+840)/280))))
def instance_kind(o,g):
    k=g[:2];n=o.name
    if k=='14':return 'fringe'if '树' in n or '对岸' in n+g else 'city'
    if k=='15':return 'people'
    if '树木点位'in g:return 'trees'
    if '同耕小园 · 散土'in n or '惟新花园 · 砾石'in n:return 'stones'
    if '友园 · 沿阶幼苗'in n or '惟新花园 · 幼草'in n:return 'veg'
    if '绿篱'in g:return 'hedges'
    if k=='10':
        if '花田'in n:return 'blooms'
        if '近景草叶'in g:return 'grass'
        if '岸边'in g:return 'reeds'
        return 'flowers'
    if k=='03':return 'books'if'书架'in n else 'reading'
    if '座席'in n or '席'in n or '座椅'in n and '道路家具'not in g:return 'seats'
    if k=='04'and '植被'in n:return 'hedges'
    if '沿阶'in n or '花畦'in n:return 'flowers'
    if k=='07' and '园'in g:return 'veg'
    return old.class_cloud(g,n)or 'furniture'
def pack(p,t,c,ordr,scale=SCALE,instance=None):
    t=t[ordr].astype(np.int64)
    key=(t<<13)+c[ordr,None];u,inv=np.unique(key.ravel(),return_inverse=True)
    co=u&8191;x=p[u>>13]
    assert len(mats)<8192 and np.isfinite(x).all()
    v=np.rint(x.astype(np.float64)*scale).astype('<i4')
    rec=dict(n=len(v),t=len(t),b=bbox(x))
    if instance is not None:
        copy=linked_copy(instance,u,v,ordr,rec)
        if copy is not None:return copy,rec
    def delta(col):
        return np.diff(col,prepend=np.int32(0)).astype('<i4').view('u1').reshape(-1,4).T.tobytes()
    out=bytearray()
    for j in range(3):out+=delta(v[:,j])
    out+=co.astype('<u2').tobytes()
    out+=delta(inv.ravel().astype('<i4'))
    return out,rec

def linked_copy(instance,u,v,order,rec):
    """Encode repeated indoor meshes relative to an earlier mesh in this tile.

    World-space rounding, area sorting and tiny degenerate faces can differ
    between instances. Store exact integer residuals and triangle ranks so
    the original draw ranges, picking and collision triangles survive intact.
    """
    key,mesh,world,indices=instance
    label=(key,mesh.as_pointer())
    if len(indices)>65535:return
    linear=world[:3,:3].astype(np.float64)
    if label not in linked:
        if abs(np.linalg.det(linear))<1e-10:return
        rank=np.full(len(mesh.loop_triangles),-1,np.int32)
        rank[indices[order]]=np.arange(len(indices))
        linked[label]=(len(stage[key]),u,v,np.linalg.inv(linear),rank)
        return
    ref,source,base,inv,rank=linked[label]
    if not np.array_equal(source,u):return  # different vertex/material seams
    faces_order=rank[indices[order]]
    if faces_order.min()<0:return
    # Use integer affine arithmetic in both Python and the JS worker.
    matrix=np.rint((linear@inv)*65536).astype(np.int64)
    if np.abs(matrix).max()>2**23 or np.abs(base).max()>2**26:return
    predicted=((base-base[0])@matrix.T)//65536
    residual=v-v[0]-predicted
    if np.abs(residual).max()>2:return
    rec.update(ref=ref,origin=v[0].tolist(),linear=matrix.ravel().tolist())
    corrections=((residual+2)@[1,5,25]).astype('u1')
    steps=np.diff(faces_order,prepend=np.int32(0)).astype('<u2')
    return corrections.tobytes()+steps.view('u1').reshape(-1,2).T.tobytes()

def add(key,p,i,m,meta,a=None,instance=None):
    if not len(i):return
    if a is not None:
        order=np.argsort(-a,kind='stable')
        counts=np.searchsorted(-a[order],[-5,-1.1,-.24,-.053,-.011,-.0023,-.00043,-.000057],side='right')
        steps=[int(q)for q in counts]
    else:
        order=np.arange(len(i));steps=[]
    data,rec=pack(p,i,m,order,SCALE*(64 if meta.get('micro') or meta.get('relief') else 1),instance)
    rec.update(meta)
    if steps:rec.update(c=steps)
    stage[key].append((rec,data))
    if 'ref'in rec:stats['linkedFaces']+=len(i)
    else:faces[key]+=len(i)
    return rec,data
def near_camera(o,g,ev):
    n=o.name
    site,layer=assign(o,g)
    if layer=='building':sites.add(site)
    d=o.evaluated_get(ev)
    world=np.array(d.matrix_world,np.float32)
    if g[:2]=='14' and o.parent==None and np.linalg.norm(world[:3,3]-np.asarray(o.location))>.5:
        raise RuntimeError((o.name,o.location,world[:3,3]))
    p,t,mid=raw(d.data,world)
    if len(t)==0:return
    base={'l':layer,'k':site,'a':n}
    # In the theatre the seat banks include their own centre steps. Keep
    # every face for collision, but only let a tread support a walker.
    if n.startswith('惟新馆 · 新媒体实验剧场 · '):
        if n.endswith(('阶梯看台与座椅','两侧楼梯与平台')):
            base['treads']=[getmat(m) for m in d.data.materials if m and m.name.split('.')[0]=='xmtread']
            assert base['treads'],n
        elif n.endswith(('立式钢琴与琴凳','调音台与工作席','活动长凳与过道')):
            base['obstacle']=1
    if n.startswith('低枝春樱'):base.update(micro=1,foliage=1)
    if n.startswith(('中央大道 · 仰望星空铸饰','星空方位 ·','星空 · 1907')):
        base.update(relief=1,k='7')
    if '秋谷苑 · 2025 旧貌'in g:base['era']=38
    if '秋谷苑 · 2026 建成外立面'in g:base['era']=-38
    if '2021 图像对照'in g:base['era']=100
    if '宁远馆 · AUTO 旧牌'in g:base['era']=185
    if '宁远馆 · CAEE 新牌'in g:base['era']=-185
    if '友园 9–10 · 2025 花园'in g:base['era']=323
    if '友园 9–10 · 2026 同耕小园'in g:base['era']=-323
    a=old.area2(p,t)
    valid=a>1e-10
    cs=np.array(kinds,np.uint8)[mid]
    trans=(cs==8)|(cs==13)
    # Fit a plane and an extent to each thin built-in wall mirror so free
    # exploration gets the same reflection from every viewing direction.
    if (cs==10).any():
        points=p[t[cs==10].reshape(-1)].astype(np.float64)
        center=points.mean(axis=0)
        _,axes=np.linalg.eigh(np.cov(points.T))
        if abs(axes[2,0])<.01:
            size=(points-center)@axes
            low=size.min(0);high=size.max(0)
            center=center+axes@((low+high)/2)
            mirrors.append([round(float(v),7)for v in [*center,*axes[:,0],*((high-low)/2)]])
    # Surface loads in three stages. No nondegenerate triangle is discarded.
    # The same batch origin & quantisation are used across LOD boundaries.
    if layer=='slide':
        bs=o.data.shape_keys.key_blocks
        q=old.get(bs[0].data,'co')
        shift=old.get(bs[1].data,'co')-q
        motion=shift@np.array(o.matrix_world,dtype=np.float32)[:3,:3].T
        steps,u=np.unique(np.round(motion,4),axis=0,return_inverse=True)
        for j,v in enumerate(steps):
            keep=(u.ravel()[t[:,0]]==j)&valid
            if keep.any():add('core',p,t[keep],mid[keep],{**base,'move':v.tolist()},a[keep])
        return
    ratio={
      'ground':(0.,0.),'roads':(.055,.0012),'bridge':(.14,.004),
      'building':(.47,.011),'trim':(.433,.008),'sports':(.23,.009),
      'street':(.247,.0092),'feature':(.263,.007),'city':(.21,.01)
    }
    # Spatially very large surfaces get cut into buckets by triangle centroid.
    ext=p.max(0)-p.min(0)
    large=(np.max(ext[:2])>220 and len(t)>9900)or len(t)>85000
    mean=p[t].mean(1)
    if large:
        spacing=361 if layer=='city' else 73 if layer in ('building','trim','inside') else 144
        tile=((mean[:,0]//spacing).astype('i4')*500+(mean[:,1]//spacing).astype('i4'))
    else:tile=np.zeros(len(t),'i4')
    if layer in ('inside','fine','demo'):
        cuts=np.full(len(t),2,np.int64)
    else:
        high,low=ratio.get(layer,(.34,.011))
        cuts=np.where(a>=high,0,np.where(a>=low,1,2))
        if layer=='city':cuts[:]=3
    combo=tile.astype('i8')*16+cuts+trans.astype('i8')*4
    order=np.flatnonzero(valid)
    order=order[np.argsort(combo[order],kind='stable')]
    for mask in np.split(order,1+np.flatnonzero(np.diff(combo[order]))):
        if not len(mask):continue
        j=mask[0];ix=int(cuts[j])
        dest=['core','skin',None,'city'][ix]
        if dest is None:
            # A thin strip spanning the entire map would otherwise make a
            # central tile (with several other buildings) load in every room.
            dest='skin' if layer=='roads' and not large and max(ext[:2])>700 else region(mean[mask].mean(0))
        info={**base,'z':ix}
        if trans[j]:info['glass']=1
        instance=None
        if (layer=='inside' and o.data.users>1 and len(mask)>1000 and not trans[j]
                and not (base.keys() & {'treads','micro','relief'})):
            instance=(dest,d.data,world,mask)
        if ix==2 and (site=='birds' and layer=='fine' or site=='peak' and ('孔洞'in n or base.get('micro'))):
            dest='microBirds' if site=='birds' else 'microPeak'
            # Retain silhouettes from the opposite bank without fetching
            # feathers or karst detail. Blossoms are already culled at 19 m.
            if not base.get('micro'):
                pts,tri,mat=reduced_actor(p,t[mask],mid[mask],.021 if site=='birds' else .038)
                if len(tri):
                    add('vista',pts,tri,mat,{**info,'proxy':dest},old.area2(pts,tri))
        add(dest,p,t[mask],mid[mask],info,a[mask],instance)
    stats['nonzero']+=int(valid.sum())
def reduced_actor(vertices,triangles,materials,step=.019):
    """Merge small details on distant figures in a 19 mm grid.

    All triangles sharing a vertex use a common cluster, including along
    material edges. A separate near mesh keeps the complete portrait.
    """
    pos=np.rint(vertices.astype(np.float64)/step).astype(np.int64)
    cell=(pos[:,0]<<36)+(pos[:,1]<<18)+pos[:,2]
    _,groups,counts=np.unique(cell,return_inverse=True,return_counts=True)
    compact=np.stack([np.bincount(groups,weights=v)/counts for v in vertices.T],axis=1)
    ix=groups[triangles]
    a,b,c=ix.T
    keep=np.flatnonzero((a!=b)&(b!=c)&(c!=a))
    keys=np.sort(ix[keep],axis=1).astype(np.int64)
    _,unique=np.unique((keys[:,0]<<40)+(keys[:,1]<<20)+keys[:,2],return_index=True)
    chosen=keep[np.sort(unique)]
    return compact,ix[chosen],materials[chosen]

def figure_assets(name,mesh):
    return [template(name,mesh,'lives','people',tier)for tier in (0,1)]

def clipped_hedge(mesh):
    """Round the shoulder of the one-box botanical proxy at medium distance.

    This tier follows the height of the leafy crown and overlaps the next
    segment at bends. Close approaches still use individual branches.
    """
    box=old.get(mesh.vertices,'co')
    hx,hy,sz=box.max(axis=0)
    v=[];f=[]
    for j,(x,y,z) in enumerate(((1.071,1.02,.0),(1.092,1.063,.82),
                               (1.061,1.027,.979),(.945,.831,1.038))):
        for i,(u,w) in enumerate([(-1,-1),(-.5,-1),(0,-1),(.5,-1),(1,-1),(1,0),
                                (1,1),(.5,1),(0,1),(-.5,1),(-1,1),(-1,0)]):
            noise=.024*sin(71*i+j*7.11)
            v.append((u*x*hx,w*(y+noise)*hy,(z+(noise if j>0 else 0.))*sz))
            if j:
                a=(j-1)*12+i;b=(j-1)*12+(i+1)%12
                f.extend([(a,b,b+12),(a,b+12,a+12)])
    v.append((0.,0.,1.054*sz))
    f.extend([(36+i,36+(i+1)%12,48)for i in range(12)])
    f.extend([(0,i+1,i)for i in range(1,11)])
    # Only the proxy gets the dappled shader. Do not add noise to real leaves.
    original=getmat(mesh.materials[0])
    col=list(mats[original])
    col[3]=19
    idx=bind_material('@hedge/'+mesh.name,col)
    return np.array(v,np.float32),np.array(f,np.int32),np.full(len(f),idx,np.int32)

def template(key,mesh,load,cat,tier=0,simple=False,model=None):
    label=(key,tier)
    if label in asset_ids:return asset_ids[label]
    if label not in reserved:
        prototypes.append(list(label))
        reserved[label]=len(prototypes)
    uid=asset_ids[label]=reserved[label]
    if simple:
        row=prototypes[uid-1]
        if len(row)==2:row.append(uid)
        pts,i,clr=old.simpl_tree(model,row[2])
        # old.simpl_tree indexes its local colour table; translate colours
        # back to the corresponding material in the high-resolution palette.
        by={old.idx(m):getmat(m) for m in model.data.materials}
        fallback=next(iter(by.values()))
        k=np.array([by.get(x,fallback) for x in clr],np.int32)
    elif cat=='hedges' and tier==0 and key.startswith('绿篱 · ') and len(mesh.vertices)==8:
        pts,i,k=clipped_hedge(mesh)
    else:
        pts,i,k=raw(mesh)
        if cat=='people' and tier==0:pts,i,k=reduced_actor(pts,i,k)
    if len(i)==0:raise ValueError(key)
    info={'l':cat,'k':'','a':key,'proto':uid,'tier':tier}
    rec,data=add(load,pts,i,k,info)
    # Compare exactly what the GPU sees. Identical palette values under
    # different Blender names are OK. A different index winding, seam,
    # shader (smooth people) or single quantised coordinate is not.
    n=rec['n']
    color=np.frombuffer(data,'<u2',count=n,offset=12*n)
    h=hashlib.sha256(data[:12*n])
    h.update(np.array(mats,np.uint8)[color].tobytes())
    h.update(data[14*n:])
    identical[(n,rec['t'],cat=='people',h.digest())].append((load,rec,data))
    return uid

def merge_templates():
    """Keep old placement IDs as aliases of one geometry, even across packs."""
    archived=set()
    for group in identical.values():
        if len(group)<2:continue
        group.sort(key=lambda v:(v[0]=='city',v[1]['proto']))
        load,first,data=group[0]
        first['aliases']=[r['proto'] for _,r,_ in group[1:]]
        archived.update(first['aliases'])
        for pack_name,r,_ in group[1:]:
            faces[pack_name]-=r['t']
            stats['sharedFaces']+=r['t']
        sources={k for k,_,_ in group}
        # Campus canopy assets stay in their established LOD packets.
        # Sharing two unrelated categories must not pull a whole district
        # or every detailed plant into the work set of an indoor viewer.
        if len(sources)>1 and sources-{'city'} not in ({'plants'},{'leaves'},{'lives'}):
            archived.add(first['proto'])
            stage['shared'].append((first,data))
            faces[load]-=first['t']
            faces['shared']+=first['t']
    for key,rows in stage.items():
        if key!='shared':
            stage[key]=[(r,data) for r,data in rows if r.get('proto') not in archived]
    stats['sharedSlots']=sum(len(group)-1 for group in identical.values())
    identical.clear()
    linked.clear()

def points(key,g,tag,name,items,objects,site=''):
    if not len(items):return
    row=dict(points=len(items),l=tag,k=site,a=name,b=bbox(items[:,:3]),assets=objects)
    if '宁远馆 · AUTO 旧牌'in g:row['era']=185
    if '宁远馆 · CAEE 新牌'in g:row['era']=-185
    if '友园 9–10 · 2025 花园'in g:row['era']=323
    if '友园 9–10 · 2026 同耕小园'in g:row['era']=-323
    stage[key].append((row,items.astype('<f4').tobytes()))
    stats['placements']+=len(items)
def cloud(o,g):
    n=o.name
    tag=instance_kind(o,g)
    dg=next(m.node_group for m in o.modifiers if m.type=='NODES')
    models=[u.inputs['Object'].default_value for u in dg.nodes if u.type=='OBJECT_INFO']
    pts=old.get(o.data.vertices,'co')
    ang=old.get(o.data.attributes['orientation'].data,'vector')[:,2:3]
    sizes=old.get(o.data.attributes['size'].data,'vector')
    trs=np.hstack((pts,ang,sizes))
    site=assign(o,g)[0]
    if '花田'in n:site='flowers'
    if tag=='trees':
        dest='core'
        u=models[0]
        kinds0=[template(u.name,u.data,dest,tag,0,True,u),template(u.name,u.data,'plants',tag,1)]
        if len(models)>1:
            v=models[-1]
            kinds0.append(template(v.name,v.data,'leaves',tag,2))
    else:
        if tag in ('city','fringe'):dest='city'
        elif tag in ('reading','books','furniture','seats'):dest='fittings'
        elif tag in ('street','cars','bikes','air','hedges','stones'):dest='skin'
        elif tag in ('flowers','grass','reeds','blooms','veg'):dest='plants'
        else:dest='lives'
        u=models[0]
        kinds0=figure_assets(u.name,u.data) if tag=='people' else [template(u.name,u.data,dest,tag)]
        if len(models)>1 and tag!='people':
            v=models[-1]
            if v.data!=u.data:
                detail=dest if dest in ('city','fittings') else 'leaves' if tag in ('hedges','reeds','grass','blooms','flowers','veg') else 'lives'
                kinds0.append(template(v.name,v.data,detail,tag,1))
    points(dest,g,tag,n,trs,kinds0,site)
def actors(sets,ev):
    for name,objs in sets.items():
        me=objs[0].evaluated_get(ev).data
        ids=figure_assets(name,me)
        positions=[]
        for o in objs:
            e=o.evaluated_get(ev)
            pos,rot,sc=e.matrix_world.decompose()
            positions.append([*pos,rot.to_euler().z,*sc])
        points('lives','','people',name,np.array(positions),ids)
def emit(path,key,records):
    info=json.dumps(records,ensure_ascii=False,separators=(',',':')).encode('utf-8')
    tmp=path.with_suffix('.next')
    tmp.write_bytes(b'/* \xc2\xa9 OpenStreetMap contributors, ODbL 1.0 */\nwindow.JD_BUFFER('+json.dumps(key).encode()+b',"'+base64.b64encode(info)+b'");\n')
    tmp.replace(path)
def emit_chunk(key,sets):
    index=[r for r,b in sets]
    start={'version':GEN,'scale':SCALE,'key':key,'meshes':index}
    if key=='core':
        start.update(palette=mats,texnames=BASE,lamps=old.lamps(),extras=lights,mirrors=mirrors)
    info=json.dumps(start,ensure_ascii=False,separators=(',',':')).encode('utf8')
    data=struct.pack('<I',len(info))+info+b''.join(b for r,b in sets)
    gz=gzip.compress(data,compresslevel=6,mtime=0)
    if options.binary:
        binary=OUT/(key+'.bin.gz')
        tmp=OUT/(key+'.bin.gz.part')
        tmp.write_bytes(gz)
        tmp.replace(binary)
    name=key+'.js'
    path=OUT/name
    tmp=OUT/(name+'.part')
    tmp.write_bytes(b'/* \xc2\xa9 OpenStreetMap contributors, ODbL 1.0 */\nwindow.JD_BUFFER('+json.dumps(key).encode()+b',"'+base64.b64encode(gz)+b'");\n')
    tmp.replace(path)
    tiles=np.array([r['b'] for r in index if not r.get('proto')])
    dim=bbox(tiles.reshape((-1,3)))if len(tiles)else []
    return {'bytes':path.stat().st_size,'binary':len(gz),'raw':len(data),'faces':faces[key],'draws':len(sets),'b':dim,'sha':hashlib.sha256(gz).hexdigest()[:16]}
def textures():
    skylight.export(root,OUT)
    payload=[]
    # Re-encode the original 1K sRGB bytes without applying a scene view
    # transform (save_render would tone-map the albedo and change colours).
    with tempfile.TemporaryDirectory(dir=root/'work') as folder:
        for k in BASE:
            src=root/'ref/cc0'/(k+'_diff_1k.jpg')
            tmp=Path(folder)/src.name
            img=bpy.data.images.load(str(src),check_existing=False)
            try:
                if tuple(img.size)!=(1024,1024):raise ValueError(src.name)
                img.save(filepath=str(tmp),quality=80,save_copy=True)
            finally:bpy.data.images.remove(img)
            payload.append('data:image/jpeg;base64,'+base64.b64encode(tmp.read_bytes()).decode())
    body='/* Poly Haven · CC0 */\nwindow.JD_TEXTURES('+json.dumps(payload,separators=(',',':'))+');\n'
    if len(body.encode('utf8'))>3.5*1048576:raise ValueError('Surface texture budget exceeded')
    (OUT/'surface.js').write_text(body,encoding='utf8')
def main():
    sc=bpy.context.scene
    # Matrix evaluation is skipped for a hidden collection. Request an on-screen
    # dependency graph for the off-site neighbourhood and the maglev demonstrator.
    for col in bpy.data.collections:
        if col.name.startswith('14  ')or col.name in ('秋谷苑 · 2025 旧貌','2021 图像对照 · 临时布置','友园 9–10 · 2025 花园','友园 9–10 · 2026 同耕小园','宁远馆 · AUTO 旧牌','宁远馆 · CAEE 新牌'):col.hide_viewport=False
    for ob in sc.objects:
        if ob.name.startswith('试验线 · 2020'):ob.hide_viewport=False
    sc.frame_set(1);bpy.context.view_layer.update()
    ev=bpy.context.evaluated_depsgraph_get()
    cols={};old.groups(sc.collection,'',cols)
    walking=defaultdict(list)
    t=time.time()
    for j,o in enumerate(sc.objects):
        g=cols.get(o.users_collection[0].name,'')
        if o.type=='LIGHT' and g[:2] not in ('16','14') and not o.hide_render and o.visible_get():
            d=o.data
            if d.type in ('POINT','SPOT','AREA'):
                mx=np.array(o.matrix_world)
                orient=-mx[:3,2]
                if d.type=='POINT':orient[:]=0
                solo=d.energy
                if '侧台功率'in d:solo=d['侧台功率']
                if '独奏功率'in d:solo=d['独奏功率']*2.736
                if '演奏原始功率'in d:solo=d['演奏原始功率']*(.128 if '观众席'in d.name or '高侧光'in d.name else .204)
                lights.append([roundn(q) for q in [*mx[:3,3],d.energy,*d.color,getattr(d,'size',.2),getattr(d,'size_y',.2),*orient,getattr(d,'spot_size',0),solo]])
        if o.type!='MESH' or not g:continue
        city=g.startswith('14')
        demo=o.name.startswith('试验线 · 2020')
        if not city and not demo and (not o.visible_get()or o.hide_render):continue
        if '点位数'in o:cloud(o,g)
        elif g[:2]=='15' and o.data.shape_keys:walking[o.data.name].append(o)
        else:near_camera(o,g,ev)
        if j%250==0:print(j,g[:22],round(time.time()-t,1),flush=True)
    actors(walking,ev)
    merge_templates()
    assert set(names.values())==sites,(set(names.values())-sites)
    print('Staging',len(mats),'materials',len(asset_ids),'assets',len(sites),'sites',len(lights),'lamps',stats,flush=True)
    textures()
    print('Mirror walls',mirrors,flush=True)
    report={'groups':{},'stats':dict(stats),'count':len(sites),'version':GEN,'tri':sum(faces.values()),'lamps':len(lights)}
    for k,parts in sorted(stage.items()):
        info=emit_chunk(k,parts)
        if k in ('microBirds','microPeak'):info['micro']='birds' if k=='microBirds' else 'peak'
        if k.startswith('q'):
            # A small room index lets the viewer prioritise the current
            # building before loading scenery visible beyond its windows.
            info['rooms']=sorted({r['k'] for r,b in parts if r['k'] and r['l']=='inside'})
            info['sites']=sorted({r['k'] for r,b in parts if r['k'] and r['l']=='building'})
        report['groups'][k]=info
        if not k.startswith('q'):print(k,len(parts),faces[k],info['raw']//1024,info['bytes']//1024,flush=True)
    report['bytes']=sum(d['bytes'] for d in report['groups'].values())
    (root/'work/observe_stats.json').write_text(json.dumps(report,indent=1,ensure_ascii=False),encoding='utf8')
    (root/'work/material_slots.json').write_text(json.dumps(namesmat,indent=1,ensure_ascii=False)+'\n',encoding='utf8')
    rows=',\n'.join(' '+json.dumps(v,ensure_ascii=False) for v in prototypes)
    (root/'work/prototype_slots.json').write_text('[\n'+rows+'\n]\n',encoding='utf8')
    (root/'work/observe_palette.json').write_text(json.dumps(dict(zip(namesmat,mats)),ensure_ascii=False),encoding='utf8')
    (root/'work/observe_manifest.json').write_text(json.dumps({k:[a for a,b in sets]for k,sets in stage.items()},separators=(',',':'),ensure_ascii=False),encoding='utf8')
    (OUT/'manifest.js').write_text('window.JD_MANIFEST='+json.dumps(report,separators=(',',':'),ensure_ascii=False)+';\n',encoding='utf8')
    print('Total',report['tri'],report['bytes']/1048576,'MiB',round(time.time()-t,2),'seconds',flush=True)
if __name__=='__main__':main()
