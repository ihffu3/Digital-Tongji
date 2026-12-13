"""Native travelling camera and the animation elements specific to the campus tour.
This file does not add callbacks or executable scripts to the .blend.
"""
import bpy,math,sys
from mathutils import Vector,Quaternion
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from trip import SHOTS,FPS,TOTAL,BY_ID,at,stamp
from lens import setlook
CAMERA='00 嘉定校区 · 漫游'
def cameras(sc):
    return {int(c.name.partition(' ')[0]):c for c in sc.objects if c.type=='CAMERA' and c.name.partition(' ')[0].isdigit()}
def travel(q,base,frame):
    t=q.u(frame)
    # Slight ease without a full stop at each edit.
    u=.717*t+.283*t*t*(3.-2.*t)
    h=math.sin(math.pi*u)
    c=base.location.copy();rot=base.rotation_euler.to_quaternion()
    d=rot@Vector((0.,0.,-1.));z=Vector((0.,0.,1.))
    right=rot@Vector((1.,0.,0.));up=rot@Vector((0.,1.,0.))
    side=Vector((right.x,right.y,0.)).normalized()
    forward=z.cross(side)
    x,y,l=Vector(q.start).lerp(Vector(q.end),u)
    focus=c+d*q.focus
    eye=c+x*side+(y+h*q.bow)*forward+z*l
    focus+=(q.pan[0]*right+q.pan[1]*up)*(u-.5)
    if q.view==278:
        # Track the moving boat without touching its periodic animation.
        from sculling import boat
        travel=-2.72*((frame-1)%480)/FPS
        delta=Vector((travel*math.cos(boat.t),travel*math.sin(boat.t),0.))
        focus+=delta;eye+=delta
    if q.view==72:
        # Track the group centroid as the birds swim towards the west.
        focus+=Vector((-.126,-.083,0.))*((frame-q.first)/FPS)
    if q.view==21:
        rot=rot@Quaternion((0.,0.,1.),math.radians(q.roll*(u-.5)))
    else:
        new=(focus-eye).normalized()
        # Preserve any calibrated roll at the matching camera.
        level=d.to_track_quat('-Z','Y')
        rot=new.to_track_quat('-Z','Y')@(level.inverted()@rot)
    return eye,rot.normalized(),q.lens
def curves(ob):
    anim=ob.animation_data
    if not anim or not anim.action:return []
    return anim.action.layers[0].strips[0].channelbag(anim.action_slot).fcurves
def linearise(ob):
    for fc in curves(ob):
        for key in fc.keyframe_points:key.interpolation='LINEAR'
def animate_birds(sc):
    q=BY_ID[72]
    for n,ob in enumerate(sorted((ob for ob in sc.objects if '游速' in ob),key=lambda x:x.name)):
        plain=ob.location.copy()
        theta=ob.rotation_euler.z
        delta=Vector((math.cos(theta),math.sin(theta),0))*float(ob['游速'])
        amp=.023*math.sin(n*.9143)
        for f in [1]+list(range(q.first,q.last,8))+[q.last,TOTAL]:
            t=q.u(f);wave=t*(1.-t)*4.
            ob.location=plain+delta*((q.frames-1)*t/FPS)
            ob.location.z+=wave*.0027*math.sin(t*math.pi*4.812+n*2.)
            ob.rotation_euler.z=theta+wave*amp
            ob.keyframe_insert('location',frame=f)
            ob.keyframe_insert('rotation_euler',index=2,frame=f)
        linearise(ob)
def animate_water(sc):
    for mat in bpy.data.materials:
        nt=mat.node_tree
        if not nt:continue
        for effect,rate in [('风生细浪',.0133),('泳池水纹',.0092)]:
            node=nt.nodes.get(effect)
            if not node:continue
            val=node.inputs['W'];origin=val.default_value
            for f in (1,TOTAL):
                val.default_value=origin+(f-1)*rate
                val.keyframe_insert('default_value',frame=f)
            linearise(nt)
def install(sc):
    fixed=cameras(sc)
    if 0 in fixed:raise RuntimeError('安装漫游前请打开静态原场景')
    data=bpy.data.cameras.new(CAMERA)
    cam=bpy.data.objects.new(CAMERA,data)
    fixed[1].users_collection[0].objects.link(cam)
    data.display_size=.821;data.passepartout_alpha=1.
    data.clip_start=.122;data.clip_end=11920.
    data.sensor_fit='HORIZONTAL';data.sensor_width=36.
    cam.rotation_mode='QUATERNION'
    cam['说明']='25 个连续拍摄段，查看相机 00，切到 16:9。相机的照明和滑动屋盖使用配套 film.py 或启动面板切换。'
    sc.frame_start=1;sc.frame_end=TOTAL;sc.render.fps=FPS;sc.render.fps_base=1.
    sc['漫游参数']='%d 帧 · %d fps · %g 秒'%(TOTAL,FPS,TOTAL/FPS)
    for q in SHOTS:
        sc.timeline_markers.new(str(q.view).zfill(3)+' '+q.label,frame=q.first)
        last=None
        # Retain editable, sparse arc keys instead of recording every frame.
        for f in list(range(q.first,q.last,5))+[q.last]:
            p,r,l=travel(q,fixed[q.view],f)
            if last is not None and r.dot(last)<0:r.negate()
            last=r.copy()
            cam.location=p;cam.rotation_quaternion=r;data.lens=l
            cam.keyframe_insert('location',frame=f)
            cam.keyframe_insert('rotation_quaternion',frame=f)
            if f==q.first or f==q.last:data.keyframe_insert('lens',frame=f)
    linearise(cam);linearise(data)
    animate_birds(sc);animate_water(sc)
    sc.frame_set(1);sc.camera=fixed[1]
    return cam
def roof(q,f):
    if q.view==201:
        from gymnasium import roof_state
        u=max(0.,min(1.,(q.u(f)-.059)/.882))
        roof_state(u*u*(3.-2.*u))
def aim(sc,q,cam,f,first=False):
    sc.camera=cam
    sc.frame_set(f)
    if first:setlook(sc,q.view)
    roof(q,f)
def put(sc,cam):
    lines=['镜头\t画面起点（分秒帧）\t起始帧\t结束帧\t地点\t焦距 mm']
    for q in SHOTS:
        lines.append('%03d\t%s\t%d\t%d\t%s\t%.3f'%(q.view,stamp(q.first),q.first,q.last,q.label,q.lens))
    (root/'output/漫游镜头表.tsv').write_text('\n'.join(lines)+'\n',encoding='utf-8-sig')
if __name__=='__main__':
    sc=bpy.context.scene
    cam=install(sc)
    put(sc,cam)
    from edition import finish
    finish(sc)
    bpy.context.preferences.filepaths.save_version=0
    args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    target=root/(args[0] if args else 'work/tour.blend')
    print(CAMERA,TOTAL,len(curves(cam)),len(curves(cam.data)),flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
