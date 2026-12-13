"""Blender worker for a single local interactive viewer. No animation is rendered."""
import json,math,os,re,sys,time,traceback
from pathlib import Path
import bpy
from mathutils import Matrix,Vector
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'source'))
from lens import optix,setlook
from weather import direct_sun
from night import NIGHTS,mood
from gymnasium import roof_state

def prepare(sc):
    sc.frame_set(1)
    cam=bpy.data.objects.new('自由观察 · 当前视角',bpy.data.cameras.new('自由观察'))
    sc.collection.objects.link(cam)
    sc.camera=cam
    sc.render.engine='CYCLES'
    optix(sc)
    sc.render.resolution_percentage=100
    sc.render.pixel_aspect_x=sc.render.pixel_aspect_y=1
    sc.render.use_file_extension=True
    sc.render.use_border=False
    sc.render.use_persistent_data=True
    sc.render.use_motion_blur=False
    sc.render.image_settings.file_format='JPEG'
    sc.render.image_settings.quality=96
    sc.render.image_settings.color_mode='RGB'
    sc.cycles.use_auto_tile=False
    sc.cycles.use_denoising=True
    sc.cycles.denoising_use_gpu=sc.cycles.device=='GPU'
    sc.cycles.denoising_quality='HIGH'
    print('READY',sc.cycles.device,flush=True)
    return cam

def update(sc,cam,d):
    mode=d['mode']
    eye=Vector(d['eye'])
    forward=(Vector(d['target'])-eye).normalized()
    right=forward.cross(Vector(d['up'])).normalized()
    if right.length<.1:raise ValueError('vertical axis')
    up=right.cross(forward).normalized()
    mx=Matrix((right,up,-forward)).transposed().to_4x4()
    mx.translation=eye
    cam.matrix_world=mx
    sc.camera=cam
    sc.render.resolution_x=d['width']
    sc.render.resolution_y=d['height']
    data=cam.data
    data.sensor_fit='HORIZONTAL'
    data.sensor_width=72
    data.shift_x,data.shift_y=d.get("shift",[0,0])
    data.sensor_height=48
    data.dof.use_dof=False
    data.clip_end=41000
    data.clip_start=d['near']
    if d['ortho']>0:
        data.type='ORTHO'
        data.ortho_scale=d['ortho']
    else:
        data.type='PERSP'
        data.lens=36*d['height']/d['width']/math.tan(math.radians(d['fov'])/2)
    focus,blur=d.get('optics',[0,0])
    if focus>0 and blur>0:
        # A point at infinity traces radius / (2 * focus * tan(vFov/2))
        # of the vertical frame. The real renderer uses the same focus
        # plane and entrance pupil as the interactive depth preview.
        rad=blur*(d['ortho']*d['height']/d['width'] if d['ortho'] else 2*focus*math.tan(math.radians(d['fov'])*.5))
        data.dof.focus_object=None
        data.dof.use_dof=True
        data.dof.focus_distance=focus
        data.dof.aperture_blades=9
        data.dof.aperture_fstop=max(.00001,(1 if d['ortho']else data.lens*.001)/(2*max(rad,.00001)))
    v=d['view']
    if v in NIGHTS and not mode['night']:v=0
    if mode.get('era') and v!=324:v=mode['era']
    show_city=mode['land']or mode['city']
    sun=mode.get('sunAz',-103)
    setlook(sc,v,light=(sun,mode.get('gold',False)),city=show_city,haze=show_city and not mode['inside'] and not d['ortho'])
    height=mode.get('lowEl' if mode.get('gold',False) else 'sunEl')
    if not mode['night'] and height is not None:
        direct_sun(bpy.data.objects['午后阳光'],sun,height)
    if mode['night']and v not in NIGHTS and not mode.get('recital'):mood(sc,v or 243)
    if mode.get('recital') and not mode['night']:
        from recital import music_lighting
        music_lighting(False)
    roof_state(mode['roof'])
    # Mirror the viewer's vegetation switch for grass, hedges and flower beds too.
    for obj in sc.objects:
        if obj.get('植被图层',False):obj.hide_render=not mode['trees']
    for name,visible in [('树木点位',mode['trees']),('15  校园生活',mode['people'])]:
        for c in bpy.data.collections:
            if c.name.startswith(name):c.hide_render=not visible
    for o in sc.objects:
        if o.name.startswith('试验线 · 2020'):
            o.hide_render=not mode['train']
            o.hide_viewport=o.hide_render
    sc.cycles.samples=d['samples']+(6 if data.dof.use_dof else 0)
    sc.cycles.adaptive_threshold=.044 if d['samples']>=30 else .061
    if sc.cycles.device!='GPU':
        sc.cycles.samples=min(10,sc.cycles.samples)
        sc.render.resolution_percentage=70
    bpy.context.view_layer.update()

def run(folder):
    if folder.parent!=(ROOT/'tmp').resolve() or not re.fullmatch(r'session-[a-z0-9_]+',folder.name):raise ValueError(folder)
    sc=bpy.context.scene
    cam=prepare(sc)
    idle=time.monotonic()
    while folder.exists()and time.monotonic()-idle<124:
        msg=next((p for p in folder.glob('*.json')if re.fullmatch(r'[0-9a-f]{22}',p.stem)),None)
        if msg is None:
            time.sleep(.133);continue
        working=msg.with_suffix('.working')
        try:
            msg.replace(working)
            spec=json.loads(working.read_text(encoding='ascii'))
            update(sc,cam,spec)
            out=msg.with_suffix('.pre.jpg')
            sc.render.filepath=str(out)
            print('SHOT',spec['view'],spec['width'],spec['height'],cam.location[:],cam.data.lens,flush=True)
            began=time.monotonic()
            bpy.ops.render.render(write_still=True)
            if not out.is_file()or out.stat().st_size<1200:raise RuntimeError('Missing rendered frame')
            out.replace(msg.with_suffix('.jpg'))
            print('FINISH',round(time.monotonic()-began,2),'seconds',flush=True)
        except Exception as ex:
            traceback.print_exc()
            msg.with_suffix('.error').write_text(str(ex)[:500],encoding='utf-8')
        finally:
            working.unlink(missing_ok=True)
            idle=time.monotonic()
if __name__=='__main__':run(Path(sys.argv[sys.argv.index('--')+1]).resolve())
