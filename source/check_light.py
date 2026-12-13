"""Verify editable and interactive camera lighting without rendering a film.

Run in Blender with the generated model loaded. This process does not save it.
"""
import bpy,json,math,sys
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from day_angles import viewer_light
from lens import select
from night import NIGHTS
from live import camera,bookmark
from inspect_frame import update

def direction(az,el):
    theta=math.radians(az)
    height=math.radians(el)
    return Vector((math.cos(height)*math.cos(theta),math.cos(height)*math.sin(theta),math.sin(height)))

def run():
    scene=bpy.context.scene
    sun=bpy.data.objects['午后阳光']
    def diff(az,el):
        measured=sun.rotation_euler.to_quaternion()@Vector((0.,0.,1.))
        return math.degrees((measured-direction(az,el)).length)
    ids=sorted(int(cam.name.partition(' ')[0]) for cam in scene.objects
               if cam.type=='CAMERA' and cam.name.partition(' ')[0].isdigit() and int(cam.name.partition(' ')[0])>0)
    checks=[]
    for n in ids:
        if n in NIGHTS or n in (291,292,293):continue
        az,late,day,low=viewer_light(n)
        select(scene,n,960)
        checks.append((diff(az,low if late else day),n))
    print('VIEW LIGHTS',len(checks),'max delta (degrees, view)',max(checks),flush=True)
    assert max(checks)[0]<.025
    poses=json.loads((root/'source/ring_pose.json').read_bytes())
    for n,item in poses['views'].items():
        cam=select(scene,int(n),960)
        assert (Vector(item['eye'])-cam.location).length<2.e-5
        assert abs(cam.data.lens-item['lens'])<1.e-4
        actual=cam.rotation_euler.to_matrix()
        assert max(abs(actual[i][j]-item['rotation'][i][j]) for i in range(3)for j in range(3))<1.e-5
        assert scene.render.resolution_y==720
    print('CALIBRATIONS',len(poses['views']),flush=True)
    data=bpy.data.cameras.new('check')
    temp=bpy.data.objects.new('check',data)
    scene.collection.objects.link(temp)
    for az,day,low,gold,view in [(-111,4,14,False,414),(41,51,7,False,418),(148,72,14,True,30),
                               (-159,43,87,True,122),(5,63,14,False,123)]:
        opts=dict(sunAz=az,sunEl=day,lowEl=low,gold=gold,people=True,trees=True,land=True)
        c=dict(x=0,y=0,z=0,d=24,tilt=1.4,fov=59,az=.16,ortho=False)
        saved=bookmark(dict(cursor=c,chosen='7',mode=opts,current=view))
        src=camera(dict(mode=saved['mode'],eye=[100,123,35],target=[116,136,4],
                        up=[0,0,1],fov=61,view=view,ortho=0,width=1200,height=960))
        update(scene,temp,src)
        angle=diff(az,low if gold else day)
        print('INTERACTIVE',view,az,day,low,gold,angle,flush=True)
        assert angle<.0001
    for height in (-10,0,88,90,False,float('nan')):
        try:bookmark(dict(cursor=c,mode={**opts,'sunEl':height}))
        except ValueError:continue
        raise AssertionError(height)
    print('SUN AND VIEW TESTS PASSED',flush=True)

if __name__=='__main__':run()
