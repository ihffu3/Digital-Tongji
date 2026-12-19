"""Extract positions, poses and directions for the local viewer and QC reports.
Run in Blender on an open campus file. No image or geometry export.
"""
import bpy,sys,json
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from lens import aspect
def data(sc):
    rows=[]
    for c in sc.objects:
        if c.type!='CAMERA':continue
        k,_,n=c.name.partition(' ')
        if not k.isnumeric() or int(k)<1:continue
        v=int(k)
        q=c.rotation_euler.to_quaternion()
        xyz=lambda p:[round(float(x),6)for x in p]
        d={'id':v,'name':n,'eye':xyz(c.location),'dir':xyz(q@Vector((0.,0.,-1.))),'up':xyz(q@Vector((0.,1.,0.))),
            'right':xyz(q@Vector((1.,0.,0.))),'lens':round(c.data.lens,4),'ortho':round(c.data.ortho_scale,5)if c.data.type=='ORTHO' else 0,
            'near':round(c.data.clip_start,6),'shift':[round(c.data.shift_x,7),round(c.data.shift_y,7)],
            # Preserve exact frame ratios until pixel dimensions are rounded.
            'aspect':aspect(v)}
        if '看向' in c:d['target']=xyz(c['看向'])
        rows.append(d)
    rows.sort(key=lambda d:d['id'])
    assert len({d['id']for d in rows})==len(rows)
    (root/'work/camera_data.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1),encoding='utf8')
    print('Cameras',len(rows),flush=True)
    return rows
if __name__=='__main__':data(bpy.context.scene)
