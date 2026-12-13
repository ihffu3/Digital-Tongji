"""Pack an offline, real-time exterior edition directly from the saved scene.
Run in Blender. No remote tiles or external scripts are required in the viewer.
The mesh and point layout remain in X east, Y north, Z up. The renderer uses a
shorter triangle list for distant buildings, and stand-ins at the original tree
locations. Full meshes, interiors and detailed plants remain in the .blend.
Base map & derivatives © OpenStreetMap contributors, ODbL 1.0.
"""
from pathlib import Path
from collections import defaultdict,Counter
import base64, gzip, json, math, struct, sys, time
import bpy,numpy as np
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from atlas_places import SITE_IDS,PLACES
def load(file):return json.loads((root/'work'/file).read_text(encoding='utf8'))
reg={r['name']:str(SITE_IDS.index(r['id']))for r in load('register.json')}
palette=[]
def material(m):
    if m is None:return [190,187,178,0]
    c=np.clip(np.array(m.diffuse_color[:3],float),0.,1.)
    k=m.name.lower().split('.')[0]
    c=np.where(c<.0031308,c*12.92,1.055*c**(1./2.4)-.055)
    rgb=np.rint(c*255).astype(int).tolist()
    tag=0
    if k in ('water','lake','pool','poolwater'):tag=1
    elif any(a in k for a in ('glass','glaz','pane','window','curtain','frost','transluc','gdeep')):tag=2
    elif k.startswith('crown_')or k in ('sakura','maple','willow','pine','bush','hedge','petals','darkleaf')or k.startswith(('leaf','bloom_')):tag=3
    elif k in ('grass','lawn','meadow','darklawn','green','turf','turf2','soil','mulch','moss'):tag=4
    elif k in ('road','road2','road3','bike','concreteway','asphalt','darkroad'):tag=5
    elif ('lit' in k or 'lamp'in k or 'ledlight'in k)and max(rgb)>164:tag=6
    elif k.startswith('pv') or k in ('silver','foil','trim','iron','steel','metal','zinc','aluminum','graphite'):tag=7
    return rgb+[tag]
pal_idx={}
def idx(m):
    if m not in pal_idx:
        x=material(m)
        if x not in palette:palette.append(x)
        pal_idx[m]=palette.index(x)
    return pal_idx[m]
def get(arr,key,dim=3,typ=np.float32):
    x=np.empty(len(arr)*dim,dtype=typ)
    arr.foreach_get(key,x)
    return x.reshape(-1,dim) if dim>1 else x
def raw(mesh,mat=None):
    mesh.calc_loop_triangles()
    pts=get(mesh.vertices,'co')
    if mat is not None:
        pts=pts@mat[:3,:3].T+mat[:3,3]
    tri=get(mesh.loop_triangles,'vertices',3,np.int32)
    color=np.array([idx(m) for m in mesh.materials]or[idx(None)],np.int32)
    material_id=color[get(mesh.loop_triangles,'material_index',1,np.int32)]
    return pts,tri,material_id
def groups(node,path,out):
    for c in node.children:
        key=path+'/'+c.name if path else c.name
        out[c.name]=key
        groups(c,key,out)
def select(g,n):
    """Return view layer + preferred click target; skip enclosed furniture."""
    k=g[:2]
    if n in reg:return 'building',reg[n]
    if k=='01':return 'ground',''
    if k=='02':
        links={'蝴蝶桥':'bridge','桃李桥':'taoli','采漾桥':'canal','栋梁桥':'shore','屏岛':'birds','大学桥':'road','中央大道':'main'}
        return 'bridge' if '跨水桥梁' in g else 'roads',next((v for q,v in links.items()if q in n),'')
    if k=='03':
        if '地上空间' in g:
            if not any(x in n for x in ('楼板','内筒','结构','大厅外')):return
        return 'trim',next((v for x,v in [('图书馆','0'),('承前门','3'),('启后门','5'),('同德楼','2'),('济人楼','4')] if x in n),'')
    if k=='04':
        if '教学楼公共空间' in g:return
        if '艺嘉楼' in g and '屋面' not in n and '斜向' not in n and '下沉庭院' not in n:return
        return 'trim','20'if'艺嘉' in n else '7'if'仰望星空'in n else ''
    if k=='05':
        if any(n.startswith(a)for a in ('展车','展台','宁远馆 · 车型','开物馆 · 休息厅','德才馆 · 研讨','惟新馆 · 新媒体','惟新馆 · 红厅')):return
        i=next((str(j)for j,k in enumerate(('惟新馆','通达馆','智信馆','开物馆','德才馆','宁远馆','致臻楼','多灾害','宁和馆','宁拓馆','宁新馆','地震工程馆','磁浮试验中心'),21)if k in g),'')
        return 'trim',i
    if k=='06':
        if '驿站' in g and not any(k in n for k in ('门廊','门头','门楣','入口','雨棚')):return
        if '样板层' in g or '档口'in n or '灯盘' in n or '双拼'in n or '一楼用餐区'in n or '二楼风味'in n:return
        i=next((v for x,v in [('一食堂','36'),('西北风味','37'),('朋园7号楼','96'),('夏菽苑','39'),('友园青年','55'),('驿站','42')]if x in g+n),'')
        return 'trim',i
    if k=='07':
        if '展板'in n or '诊室'in n or '候诊'in n:return
        return 'trim','121' if '仁术馆'in g else ''
    if k=='08':
        if '泳馆'in g and '滑动屋盖' not in n or '球类馆'in g or '训练剪影'in g:return
        links=[('屋盖','34'),('室外','track'),('坐席','track'),('网球','courts'),('田径场','track'if'北区'in n else 'courts'),('体育中心','34'),('体育场','track'),('磁浮','rail'),('赛艇会','crew'),('测评','tests'),('东南','southeast')]
        if '篮球场'in n:return 'sports','courts'
        if '网球场'in n:return 'sports','courts'
        return 'sports',next((v for x,v in links if x in n+g),'')
    if k=='09':
        if '水禽' in g:return
        links=[('校名石','entry'),('砖柱','brick'),('嘉园','garden'),('满天星','square'),('慈湖','cihu'),('朋园西侧','boardwalk'),('屏岛','birds'),('会心不远','pavilion'),('同心舟','sculpture')]
        return 'feature',next((v for x,v in links if x in n+g),'')
    if k=='10':
        if '校名石花坛'in g:return
        return 'feature','flowers'
    if k=='11':
        if n.startswith(('路牌','接驳车 · 车尾','接驳车 · 车牌')):return
        return 'street',''
def class_cloud(g,n):
    if '树木点位' in g:return 'trees'
    if '绿篱'in g or '屋面植被' in n or '食堂绿植' in g:return 'hedges'
    if '外墙设备'in g:return 'air'
    if '看台'in n and '室外'in n:return 'seats'
    if '交通'in g and '非机动车' not in g:return 'cars'
    if '道路家具'in g and '井盖' not in n:return 'street'
    if '非机动车'in g:return 'bikes'
    if '花开四济'in g or '花畦'in n or '沿阶草'in n:return 'flowers'
    if '岸石'in g:return 'stones'
def area2(p,i):
    da=p[i[:,1]]-p[i[:,0]]
    db=p[i[:,2]]-p[i[:,0]]
    return np.linalg.norm(np.cross(da,db),axis=1)
def extract(o,layer,ev,db):
    data=o.evaluated_get(ev)
    mesh=data.data
    p,i,clr=raw(mesh,np.array(data.matrix_world,dtype=np.float32))
    if not len(i):return
    a=area2(p,i)
    # thresholds below are twice the triangle area in square metres.
    if layer=='ground':minimum,lookup=0.,.0
    elif layer=='roads':minimum,lookup=.00035,.012
    elif layer=='bridge':minimum,lookup=.001,.025
    elif layer=='sports':minimum,lookup=.002,.021
    elif layer=='trim' or layer=='feature':minimum,lookup=.0021,.039
    elif layer=='street':minimum,lookup=.0017,.025
    else:minimum,lookup=.003,.219
    ok=a>minimum
    return (p,i[ok],clr[ok],a[ok]>=lookup)
def merge(entries):
    p=[];i=[];c=[];r=[];base=0
    for x,t,k,f in entries:
        if not len(t):continue
        p.append(x);i.append(t+base);base+=len(x)
        c.append(k);r.append(f)
    if not i:return
    pt=np.concatenate(p)
    tri=np.concatenate(i)
    co=np.concatenate(c)
    near=np.concatenate(r)
    return pt,tri,co,near
def simpl_tree(a,seed):
    """Faceted botanical symbols. Use the actual point scale, canopy dimensions
    and crown colours of each source asset. Avoid a million copies of branch meshes."""
    rng=np.random.default_rng(seed+715)
    p,i,k=raw(a.data)
    z0=p[:,2].min()
    top=float(p[:,2].max())
    w=(p.max(0)-p.min(0))*.5
    colors=[idx(m)for m in a.data.materials if m.name.startswith('crown_')]
    if not colors:colors=[int(np.bincount(k).argmax())]
    colors.sort(key=lambda q:sum(palette[q][:3]))
    wood=next((idx(m)for m in a.data.materials if idx(m)not in colors),colors[0])
    tree=a.name
    if '水杉'in tree:rings=[(.204,.74),(.371,.93),(.61,.70),(.853,.298),(.976,.061)]
    elif '垂柳'in tree:rings=[(.188,.86),(.514,.967),(.755,.805),(.913,.529),(.989,.163)]
    elif '灌木'in tree:rings=[(.033,.557),(.371,.91),(.733,.834),(.984,.265)]
    else:rings=[(.306,.438),(.497,.815),(.709,.916),(.905,.632),(.988,.271)]
    n=7
    v=[];t=[];m=[]
    def fac(x,y,z,c):
        t.append([x,y,z]);m.append(c)
    for j,(h,r) in enumerate(rings):
        for u in range(n):
            a0=math.tau*u/n+.331*j
            radius=r*rng.uniform(.839,1.071)
            v.append([w[0]*radius*math.cos(a0),w[1]*radius*math.sin(a0),top*(h+rng.uniform(-.042,.016))])
        if j:
            for u in range(n):
                x=(j-1)*n+u;y=(j-1)*n+(u+1)%n
                for face in [(x,y,x+n),(y,y+n,x+n)]:
                    l=np.clip(int(j+int(rng.integers(-1,2))-.5),0,len(colors)-1)
                    fac(*face,colors[l])
    for u in range(1,n-1):
        k=(len(rings)-1)*n
        fac(k,k+u,k+u+1,colors[-1])
        fac(0,u+1,u,colors[0])
    if '灌木'not in tree:
        k=len(v)
        for h,r in [(z0,.164),(.518*top,.103)]:
            for j in range(5):
                t0=j*math.tau/5
                v.append([math.cos(t0)*r,math.sin(t0)*r,h])
        for j in range(5):
            x=k+j;y=k+(j+1)%5
            fac(x,y,x+5,wood);fac(y,y+5,x+5,wood)
    p=np.array(v,np.float32);tri=np.array(t,np.int32)
    return p,tri,np.array(m,np.int32)
def cloud(o,layer,seed):
    dg=next(m.node_group for m in o.modifiers if m.type=='NODES')
    model=next(u.inputs['Object'].default_value for u in dg.nodes if u.type=='OBJECT_INFO')
    if layer=='trees':p,i,k=simpl_tree(model,seed)
    else:p,i,k=raw(model.data)
    a=area2(p,i)
    near=np.ones(len(i),bool)
    if layer=='street':near=a>.0092
    if layer=='cars':near=a>.021
    pts=get(o.data.vertices,'co')
    angle=get(o.data.attributes['orientation'].data,'vector')[:,2:3]
    scales=get(o.data.attributes['size'].data,'vector')
    instances=np.hstack((pts,angle,scales))
    return (p,i,k,near),instances

GRID=np.array([512,512,1024],np.float64)
def pack(p,i,k,far,inst=None):
    """Delta-encode signed integer components one axis / byte plane at a time.
    An index addresses a unique (position, colour) pair. The first subrange
    contains only the coarser set of faces, used while orbiting at a distance."""
    order=np.concatenate((np.flatnonzero(far),np.flatnonzero(~far)))
    i=i[order].astype(np.int64)
    key=(i<<13)+k[order,None]
    u,inv=np.unique(key.ravel(),return_inverse=True)
    assert max(k)<8192
    co=u&8191
    x=p[u>>13]
    assert np.isfinite(x).all()
    v=np.rint(x*GRID).astype('<i4')
    tri=inv.ravel().astype('<i4')
    def delta(x):
        s=np.diff(x,prepend=np.int32(0)).astype('<i4')
        return s.view('u1').reshape(-1,4).T.tobytes()
    out=bytearray()
    for j in range(3):out+=delta(v[:,j])
    out+=co.astype('<u2').tobytes()
    out+=delta(tri)
    count=0
    if inst is not None:
        count=len(inst)
        assert np.isfinite(inst).all()
        out+=inst.astype('<f4').tobytes()
    return out,dict(n=len(v),t=len(i),f=int(far.sum()),q=count)
def lamps():
    # The night layer is kept hidden in the saved day scene. Read local object
    # transforms, rather than the dependency graph for the hidden collection.
    group=bpy.data.collections.get('16  蓝调时刻 · 路灯与投光')
    if not group:return []
    from mathutils import Vector
    rows=[]
    for obj in group.objects:
        if obj.type!='LIGHT':continue
        d=obj.data
        px=obj.location
        aim=obj.rotation_euler.to_quaternion()@Vector((0.,0.,-1.))
        ground=px+aim*(min(20.,-px.z/aim.z)if aim.z<-.15 and d.type!='POINT'else 0.)
        rows.append([round(float(x),3)for x in [*px,d.energy,*d.color,ground.x,ground.y]])
    return rows
def main(sc):
    st=time.time()
    bpy.context.view_layer.update()
    ev=bpy.context.evaluated_depsgraph_get()
    cols={};groups(sc.collection,'',cols)
    blobs=[];mapkeys=set();index=[];pool=defaultdict(list)
    def append(layer,id,parts,inst=None,name=''):
        if parts is None:return
        out,rec=pack(*parts,inst)
        rec.update(l=layer,k=id)
        if name:rec.update(a=name)
        if id in reg.values():mapkeys.add(id)
        blobs.append(out);index.append(rec)
    for o in sc.objects:
        if o.type!='MESH' or not o.visible_get() or o.hide_render:continue
        g=cols[o.users_collection[0].name];n=o.name
        if '点位数'in o:
            choice=class_cloud(g,n)
            if not choice:continue
            geometry,mats=cloud(o,choice,len(blobs))
            append(choice,'',geometry,mats,n)
            continue
        pair=select(g,n)
        if pair:
            layer,id=pair
            item=extract(o,layer,ev,None)
            if item is not None:
                if id or layer in ('feature','trim','bridge','street','roads'):
                    pool[pair].append(item)
                else:append(layer,id,item,None,n)
    for (layer,id),entries in pool.items():append(layer,id,merge(entries))
    missing=sorted(set(reg.values())-mapkeys)
    assert not missing,missing
    manifest=dict(version=1,scale=GRID.tolist(),palette=palette,meshes=index,lamps=lamps(),credits='© OpenStreetMap contributors, ODbL 1.0')
    info=json.dumps(manifest,separators=(',',':'),ensure_ascii=False).encode('utf8')
    data=struct.pack('<I',len(info))+info+b''.join(blobs)
    print('MESH',len(index),len(palette),len(data),round(time.time()-st,2),flush=True)
    raw64=base64.b64encode(gzip.compress(data,compresslevel=6,mtime=0)).decode('ascii')
    stats=defaultdict(Counter)
    for r in index:
        stats[r['l']].update({'draws':1,'vertices':r['n'],'triangles':r['t'],'instances':r['q'],'near':r['t']*max(1,r['q']),'far':r['f']*max(1,r['q'])})
    report=dict(size=len(data),js=len(raw64),layers=stats,reg=len(mapkeys),
                all=dict(sum(stats.values(),Counter())))
    print('ALL',report['all'],round(len(raw64)/1024**2,3),'MiB',flush=True)
    (root/'work/space_manifest.json').write_bytes(info)
    (root/'work/space_stats.json').write_text(json.dumps(report,indent=1,ensure_ascii=False),encoding='utf8')
    path=root/'output/导览资源/campus.bin.js'
    path.with_suffix('.part').write_text("/* © OpenStreetMap contributors · ODbL 1.0 */\nwindow.JIADING_GEOMETRY='"+raw64+"';\n",encoding='utf8')
    path.with_suffix('.part').replace(path)
    print('Elapsed',round(time.time()-st,2),'s')
if __name__=='__main__':main(bpy.context.scene)
