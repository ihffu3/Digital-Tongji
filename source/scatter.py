"""Instancing helpers. The original point mesh remains editable in Blender."""
from catalog import *
ASSET='13  原型库 · 供几何节点引用'
def nod(n,k,x,y,label=''):
    node=n.nodes.new(k);node.location=(x,y);node.label=label;return node
def hide_asset(mesh,subset='树木'):
    obj=bpy.data.objects.new(mesh.name,mesh)
    col=collection(ASSET+'/'+subset)
    col.objects.link(obj)
    col.hide_render=True;col.hide_viewport=True
    return obj
def cloud(name,group,points,proxies,details=None,subset='树木'):
    """Points are triples of (XYZ, theta radians about vertical, scale XYZ)."""
    if not points:return
    if not bpy:
        stats['instanced']+=len(points);return
    if LITE or '--separate' in sys.argv:
        for j,(p,t,s) in enumerate(points):
            instance(proxies,group,name+' '+str(j+1),p,t,s)
        return
    mesh=bpy.data.meshes.new(name+' · 实例点')
    verts,turns,sizes=zip(*points)
    mesh.from_pydata(verts,[],[])
    mesh.update()
    angles=np.zeros((len(points),3),np.float32)
    angles[:,2]=turns
    for attr,values in [('orientation',angles),('size',np.array(sizes,np.float32))]:
        data=mesh.attributes.new(attr,'FLOAT_VECTOR','POINT')
        data.data.foreach_set('vector',values.ravel())
    ob=bpy.data.objects.new(name,mesh)
    collection(group).objects.link(ob)
    ob['点位数']=len(points)
    if (group.startswith(GREEN)or '绿篱'in group or '花畦'in name or '沿阶'in name or
        (group.startswith('14') and ('树'in name or '对岸'in name+group))or
        (group.startswith('04') and '植被'in name)or(group.startswith('07')and'园'in group)):
        ob['植被图层']=True
    ob['编辑']='编辑模式移动点。尺寸及旋转保存在 size、orientation 点属性。'
    mod=ob.modifiers.new('点位布景','NODES')
    tree=bpy.data.node_groups.new('分级 · '+name,'GeometryNodeTree')
    tree.interface.new_socket(name='Geometry',in_out='INPUT',socket_type='NodeSocketGeometry')
    tree.interface.new_socket(name='Geometry',in_out='OUTPUT',socket_type='NodeSocketGeometry')
    mod.node_group=tree;link=tree.links.new
    ip=nod(tree,'NodeGroupInput',-480,470,'场地点位')
    op=nod(tree,'NodeGroupOutput',611,290)
    inst=nod(tree,'GeometryNodeInstanceOnPoints',320,290,'实例化')
    link(ip.outputs[0],inst.inputs['Points'])
    def readmodel(asset,h):
        obj=hide_asset(asset,subset)
        node=nod(tree,'GeometryNodeObjectInfo',-693,h,obj.name)
        node.transform_space='ORIGINAL';node.inputs['Object'].default_value=obj
        node.inputs['As Instance'].default_value=False
        return node.outputs['Geometry']
    source=readmodel(proxies,166)
    if details is not None and details!=proxies:
        full=readmodel(details,-130)
        toggle=nod(tree,'GeometryNodeIsViewport',-422,310,'视图轻量显示')
        switch=nod(tree,'GeometryNodeSwitch',-169,160,'渲染使用精细几何')
        switch.input_type='GEOMETRY'
        link(toggle.outputs[0],switch.inputs[0])
        link(full,switch.inputs[1]);link(source,switch.inputs[2])
        source=switch.outputs[0]
    link(source,inst.inputs['Instance'])
    for lab,attr,y in [('Rotation','orientation',-52),('Scale','size',-248)]:
        ac=nod(tree,'GeometryNodeInputNamedAttribute',55,y)
        ac.data_type='FLOAT_VECTOR';ac.inputs['Name'].default_value=attr
        link(ac.outputs['Attribute'],inst.inputs[lab])
    link(inst.outputs[0],op.inputs[0]);stats['instanced']+=len(points)
    return ob
def oval(b,c,r,m,n=8,layers=5,angle0=0,noise=0,rng=None,smooth=True):
    """Indexed ovoid, for clusters, fruit and small rounded parts."""
    if isinstance(r,(int,float)):r=(r,r,r)
    if isinstance(m,str):m=[m]
    rnd=rng or random.Random(67)
    x,y,z=c;rx,ry,rz=r
    p=[(x,y,z-rz)];fs=[];mats=[]
    for j in range(1,layers):
        a=j*pi/layers
        for k in range(n):
            t=(k+(j%2)*.43)*2*pi/n
            v=1+rnd.uniform(-noise,noise) if noise else 1
            u=rx*cos(t)*v*sin(a);w=ry*sin(t)*v*sin(a)
            p.append((x+u*cos(angle0)-w*sin(angle0),y+u*sin(angle0)+w*cos(angle0),z-rz*cos(a)*v))
    p.append((x,y,z+rz))
    for i in range(n):
        fs.append((0,1+(i+1)%n,i+1));mats.append(m[0])
    for j in range(layers-2):
        for i in range(n):
            a=1+j*n+i;d=1+j*n+(i+1)%n
            fs.append((a,d,d+n,a+n))
            mats.append(m[min(len(m)-1,int((j+rnd.random())/(layers-2)*len(m)))] if len(m)>1 else m[0])
    for i in range(n):
        fs.append((1+(layers-2)*n+i,1+(layers-2)*n+(i+1)%n,len(p)-1));mats.append(m[-1])
    if smooth:b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
    b.batch(p,fs,m[0]);b.m[-len(fs):]=mats
