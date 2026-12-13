"""Run on the saved file in background after controls.py."""
import bpy,sys,json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
import controls
from trip import SHOTS
sc=bpy.context.scene
if not hasattr(bpy.types.WindowManager,'jiading_width'):controls.register()
assert len(controls.VIEWS)>=336 and len(controls.BUILDINGS)==144 and len(controls.TOUR)==25
assert sc.frame_current==1 and sc.camera.name.startswith('01 ')
assert sc.render.filepath.startswith('//')
assert not bpy.utils.blend_paths(absolute=True,packed=False)
assert not any(t.use_module for t in bpy.data.texts)
icons=bpy.types.UILayout.bl_rna.functions['operator'].parameters['icon'].enum_items
for name in ('HOME','VIEWZOOM','CAMERA_DATA','TRIA_LEFT','TRIA_RIGHT','REW','SEQ_STRIP_META','PAUSE','PLAY','HIDE_ON','HIDE_OFF','VIEW_CAMERA'):
    if name not in icons:print('Invalid icon',name)
out={}
for n in [1,2,30,17,237,278,72,201,202,205,224,243,263,291,334,335]+([38,336,345]if controls.COUNT>=347 else []):
    r=bpy.ops.jiading.camera(view=str(n))
    assert r=={'FINISHED'} and controls.number(sc)==n
    out[n]=[sc.camera.name,sc.render.resolution_y,round(sc.view_settings.exposure,3)]
    if controls.COUNT>=347:
        assert bpy.data.collections['秋谷苑 · 2025 旧貌'].hide_render==(n!=38)
        assert bpy.data.collections['秋谷苑 · 2026 建成外立面'].hide_render==(n==38)
missing=[c[0]for c in controls.BUILDINGS if not sc.objects.get(c[0]) or not sc.objects[c[0]].visible_get()]
print('Missing',missing)
assert not missing
assert bpy.ops.jiading.building(place='嘉定校区图书馆')=={'FINISHED'}
assert bpy.context.object.name=='嘉定校区图书馆'
print('Building',dict(bpy.context.object.items()))
for m in SHOTS:
    assert bpy.ops.jiading.sequence(cut=str(m.first))=={'FINISHED'}
    assert controls.number(sc)==0 and sc.frame_current==m.first
    sc.frame_set(m.mid)
    level=bpy.data.objects[controls.ROOFNAME].data.shape_keys.key_blocks[controls.SLIDING].value
    assert bool(sc.get("夜景照明",False))==(m.view in (233,237,243))
    assert bpy.data.objects['试验线 · 2020 样车'].hide_render==(m.view!=224)
    if m.view==201:assert .39<level<.61
    elif m.view==205:assert level>.99
    else:assert level<.01
    print(m.view,sc.frame_current,round(sc.view_settings.exposure,3),round(level,3))
assert bpy.ops.jiading.home()=={'FINISHED'}
assert not sc.get('夜景照明') and controls.number(sc)==1
assert bpy.ops.jiading.jump(target=-1)=={'FINISHED'} and controls.number(sc)==controls.COUNT
assert bpy.ops.jiading.jump(target=-2)=={'FINISHED'} and controls.number(sc)==1
print('Controls OK',len(out),flush=True)
