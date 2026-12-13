"""Inspect the saved Blender file, without updating or saving any scene.
Stores a mesh and instancing manifest for the offline viewer and QA tables.
"""
from pathlib import Path
from collections import Counter
import sys, bpy, json, numpy as np
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from trip import SHOTS,FPS,TOTAL
from motion import cameras
def json_out(name,value):
    (root/'work'/name).write_text(json.dumps(value,ensure_ascii=False,indent=1),encoding='utf8')
def paths(node,path,out):
    for c in node.children:
        key=path+'/'+c.name if path else c.name
        out[c.name]=key
        paths(c,key,out)
def bounds(ob):
    xyz=np.array([(ob.matrix_world@Vector(c))[:]for c in ob.bound_box])
    return [np.round(vals,4).tolist() for vals in (xyz.min(0),xyz.max(0))]
def main(sc):
    bpy.context.view_layer.update()
    register=json.loads((root/'work/register.json').read_text(encoding='utf8'))
    f=cameras(sc)
    assert sorted(f)==list(range(len(f))) and f[1]==sc.camera
    assert sc.frame_start==1 and sc.frame_end==TOTAL and sc.render.fps==FPS
    assert [q.first for q in SHOTS]==sorted(m.frame for m in sc.timeline_markers)
    assert all(t.use_module==False for t in bpy.data.texts)
    names={r['name']:r['id']for r in register}
    assert len(names)==len(register)
    missing=sorted(set(names)-set(sc.objects.keys()))
    meshes={}; invalid=[]
    for m in bpy.data.meshes:
        nv,nf,nl=len(m.vertices),len(m.polygons),len(m.loops)
        verts=np.empty(nv*3,np.float32)
        m.vertices.foreach_get('co',verts)
        ok=bool(np.isfinite(verts).all())
        mn=mx=0
        if nf:
            ids=np.empty(nf,np.int32)
            m.polygons.foreach_get('material_index',ids)
            mn,mx=int(ids.min()),int(ids.max())
            ok &= mn>=0 and mx<max(1,len(m.materials))
            idx=np.empty(nl,np.int32)
            m.loops.foreach_get('vertex_index',idx)
            ok &= int(idx.min())>=0 and int(idx.max())<nv
        if not ok:invalid.append(m.name)
        meshes[m.name]=dict(verts=nv,faces=nf,tri=nl-2*nf,slots=len(m.materials),users=m.users)
    cols={}
    paths(sc.collection,'',cols)
    objs=[]
    for o in sc.objects:
        if o.type not in ('MESH','CURVE','FONT','SURFACE'):continue
        c=o.users_collection[0].name
        record=dict(name=o.name,kind=o.type,group=cols.get(c,c),mesh=o.data.name,visible=o.visible_get(),
                    render=not o.hide_render,reg=names.get(o.name,''),bounds=bounds(o))
        if o.type=='MESH':
            record.update(meshes[o.data.name])
        if o.get('点位数'):
            record.update(count=o['点位数'])
            assert o['点位数']==len(o.data.vertices)
            mod=next(m for m in o.modifiers if m.type=='NODES')
            record['assets']=[n.inputs['Object'].default_value.name for n in mod.node_group.nodes if n.type=='OBJECT_INFO']
        objs.append(record)
    packed=[x.name for x in bpy.data.images if x.packed_file]
    unpacked=[x.name for x in bpy.data.images if x.source in ['FILE','TILED','MOVIE','SEQUENCE'] and not x.packed_file]
    external=[str(s) for s in bpy.utils.blend_paths(absolute=True,packed=False)if s]
    info={'blender':bpy.app.version_string,'camera':sc.camera.name,'fixed':len(f)-1,
          'timeline':dict(shots=len(SHOTS),frames=TOTAL,fps=FPS),'indexed':len(names),
          'missing':missing,'invalid':invalid,'unpacked':unpacked,'external':external,
          'packed':packed,'types':dict(Counter(o.type for o in sc.objects)),
          'blocks':{k:len(getattr(bpy.data,k))for k in ('collections','objects','meshes','materials','node_groups','lights','actions','texts','cameras','images','fonts','libraries')},
          'unique_mesh':{k:sum(r[k]for r in meshes.values())for k in ('verts','faces','tri')},
          'clouds':sum('count'in r for r in objs),'points':sum(r.get('count',0)for r in objs)}
    json_out('scene_inventory.json',info)
    json_out('scene_objects.json',objs)
    print('AUDIT',len(names),'missing',missing,'invalid',invalid,'unpacked',unpacked,'external',external[:10])
    print('DATABLOCKS',info['blocks'])
    print('MESHES',info['unique_mesh'],'clouds',info['clouds'],'points',info['points'])
    assert not (missing or invalid or unpacked or bpy.data.libraries)
if __name__=='__main__':main(bpy.context.scene)
