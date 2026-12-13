"""Blender 4.5 本次启动的模型面板。文件 > 打开其他工程后，面板会自动隐藏。
不安装插件，不写入用户启动文件，不要求启用 .blend 的自动执行。
"""
import bpy,sys,csv
from pathlib import Path
from bpy.props import EnumProperty,IntProperty,BoolProperty
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from lens import select,setlook,optix
from motion import cameras,roof,CAMERA
from trip import at,SHOTS,FPS,TOTAL,stamp
from gymnasium import ROOFNAME,SLIDING
from mathutils import Vector
SCENE='同济大学 · 嘉定校区'
def available(sc):
    return sc and '漫游参数' in sc and sc.objects.get(CAMERA) is not None
def number(sc):
    code=sc.camera.name.partition(' ')[0] if sc.camera else ''
    return int(code)if code.isdigit()else -1
def setview(sc,cam):
    ctx=bpy.context
    if not ctx.screen:return
    area=ctx.area
    if area is None or area.type!='VIEW_3D':
        area=next((a for a in ctx.screen.areas if a.type=='VIEW_3D'),None)
    if not area:return
    sp=area.spaces.active
    if sp.type=='VIEW_3D':
        sp.camera=cam
        r=sp.region_3d
        if r:
            r.view_perspective='CAMERA'
            r.view_camera_zoom=9.5;r.view_camera_offset=(.0,.0)
        area.tag_redraw()
def set_frame(sc):
    global last
    if not available(sc) or not sc.camera or sc.camera.name!=CAMERA:
        last=None
        return
    q=at(sc.frame_current)
    if last!=q.view:
        setlook(sc,q.view)
        last=q.view
    roof(q,sc.frame_current)
def campus_change_frame(sc,*_):
    set_frame(sc)
def set_city_view(active):
    c=next((o for o in bpy.data.collections if o.name.startswith('14  ')),None)
    if c:c.hide_viewport=not active
    shadow=bpy.data.objects.get('地台投影面 · 场景边界以外')
    if shadow:shadow.hide_viewport=active
def visit(sc,n,width,f=None):
    global last
    cams=cameras(sc)
    if n not in cams:return False
    last=None
    if n==0:
        sc.camera=cams[0]
        sc.render.resolution_x=width;sc.render.resolution_y=round(width*9/16)
        sc.frame_set(f if f is not None else 1)
        set_frame(sc)
        set_city_view(True)
    else:
        sc.camera=cams[n]
        sc.frame_set(1)
        select(sc,n,width)
        set_city_view(n not in (1,2,13,79,80,83))
    setview(sc,cams[n])
    return True
def enum_views():
    return tuple((str(n),str(n).zfill(3)+'  '+cam.name.partition(' ')[2],cam.name)
                 for n,cam in sorted(cameras(bpy.context.scene).items()))
def enum_buildings():
    with (root/'output/楼宇索引.csv').open(encoding='utf-8-sig',newline='')as fp:
        data=list(csv.reader(fp))[1:]
    return tuple((row[1],row[1]+'    '+row[2][4:],row[8])for row in data)
VIEWS=enum_views()
COUNT=len(VIEWS)-1
BUILDINGS=enum_buildings()
TOUR=tuple((str(q.first),stamp(q.first)+'   '+q.label,str(q.view)) for q in SHOTS)
last=None
def width(ctx):return int(ctx.window_manager.jiading_width)
class JIADING_OT_Camera(bpy.types.Operator):
    bl_idname='jiading.camera'
    bl_label='机位搜索'
    bl_description='键入编号或中文关键词以选取机位，同时应用设计的光照和画幅'
    bl_property='view'
    view:EnumProperty(name='地点',items=VIEWS)
    def invoke(self,context,event):
        context.window_manager.invoke_search_popup(self)
        return {'RUNNING_MODAL'}
    def execute(self,context):
        if visit(context.scene,int(self.view),width(context)):return {'FINISHED'}
        self.report({'WARNING'},'找不到相机')
        return {'CANCELLED'}
class JIADING_OT_Go(bpy.types.Operator):
    bl_idname='jiading.jump'
    bl_label='切换机位'
    bl_description='切换地点并调节光照、画幅、临时布置和屋盖，可用 F12 渲染'
    target:IntProperty(default=1,min=-3,max=COUNT)
    def execute(self,context):
        sc=context.scene;n=self.target
        v=max(number(sc),1)
        if n==-1:n=(v-2)%COUNT+1
        if n==-2:n=v%COUNT+1
        if n==-3:n=context.window_manager.jiading_pick
        return {'FINISHED'}if visit(sc,n,width(context))else{'CANCELLED'}
class JIADING_OT_Building(bpy.types.Operator):
    bl_idname='jiading.building'
    bl_label='楼宇定位'
    bl_property='place'
    bl_description='按名称检索，选中建筑主体并转为可旋转的三维观察视图'
    place:EnumProperty(name='建筑与构筑物',items=BUILDINGS)
    @classmethod
    def poll(cls,context):return context.mode=='OBJECT'
    def invoke(self,context,event):
        context.window_manager.invoke_search_popup(self)
        return {'RUNNING_MODAL'}
    def execute(self,context):
        obj=context.view_layer.objects.get(self.place)
        if not obj or not obj.visible_get():
            self.report({'WARNING'},'该对象不可见，可先在大纲视图中开启对应集合')
            return {'CANCELLED'}
        for old in context.selected_objects:old.select_set(False)
        obj.select_set(True);context.view_layer.objects.active=obj
        area=context.area
        if area and area.type=='VIEW_3D':
            sp=area.spaces.active;rv=sp.region_3d
            sp.overlay.show_overlays=True
            rv.view_perspective='PERSP'
            rv.view_location=obj.matrix_world @ (sum((Vector(v)for v in obj.bound_box),Vector())/8.)
            rv.view_distance=max(21.,max(obj.dimensions)*1.52)
            rv.view_rotation=Vector((-.48,.83,-.64)).to_track_quat('-Z','Y')
            area.tag_redraw()
        self.report({'INFO'},str(obj.name)+'   '+str(obj.get('高度依据','')))
        return {'FINISHED'}
class JIADING_OT_Sequence(bpy.types.Operator):
    bl_idname='jiading.sequence'
    bl_label='漫游分镜'
    bl_description='跳到所选分镜起点。按空格播放或停止，也可拖动时间轴'
    bl_property='cut'
    cut:EnumProperty(name='选择片段',items=TOUR)
    def invoke(self,context,event):
        context.window_manager.invoke_search_popup(self)
        return {'RUNNING_MODAL'}
    def execute(self,context):
        return {'FINISHED'}if visit(context.scene,0,width(context),int(self.cut))else{'CANCELLED'}
class JIADING_OT_Home(bpy.types.Operator):
    bl_idname='jiading.home'
    bl_label='返回总览'
    bl_description='恢复第一帧、正交鸟瞰、日间布光和默认树木与人物显示'
    def execute(self,context):
        sc=context.scene
        visit(sc,1,width(context))
        for c in sc.collection.children:
            if c.name[:2]in('10','15'):c.hide_viewport=False
        if context.area and context.area.type=='VIEW_3D':
            sp=context.area.spaces.active;r=sp.region_3d
            sp.overlay.show_overlays=False
            r.view_perspective='ORTHO';r.view_location=(27,105,0);r.view_distance=1400
            r.view_rotation=sc.camera.rotation_euler.to_quaternion()
        return {'FINISHED'}
class JIADING_PT_Panel(bpy.types.Panel):
    bl_idname='JIADING_PT_Campus'
    bl_label='同济大学 · 嘉定校区'
    bl_space_type='VIEW_3D'
    bl_region_type='UI'
    bl_category='嘉定'
    @classmethod
    def poll(cls,context):return available(context.scene)
    def draw(self,context):
        lay=self.layout;sc=context.scene;n=number(sc);w=context.window_manager
        row=lay.row(align=True)
        row.operator('jiading.home',text='总览',icon='HOME')
        row.operator('jiading.building',icon='VIEWZOOM')
        lay.separator()
        row=lay.row(align=True);row.scale_y=1.17
        row.operator('jiading.camera',text=f'搜索  ·  {COUNT} 个机位',icon='CAMERA_DATA')
        row=lay.row(align=True)
        row.operator('jiading.jump',text='',icon='TRIA_LEFT').target=-1
        row.prop(w,'jiading_pick',text='编号')
        row.operator('jiading.jump',text='前往').target=-3
        row.operator('jiading.jump',text='',icon='TRIA_RIGHT').target=-2
        lay.prop(w,'jiading_width',text='切换时宽度')
        if sc.camera:lay.label(text=sc.camera.name)
        lay.separator()
        g=lay.grid_flow(columns=2,even_columns=True,align=True)
        for code,label in [(2,'正北总图'),(30,'金色航拍'),(17,'校名石'),(21,'仰望星空'),(72,'屏岛水鸟'),(278,'同舟河'),(144,'电子阅览'),(201,'体育中心'),(334,'汽车展厅'),(263,'艺嘉咖啡'),(309,'友园'),(350,'梦想嘉园'),(247,'朋园'),(237,'嘉图夜景'),(243,'夜航')]:
            g.operator('jiading.jump',text=label,depress=n==code).target=code
        roofobj=bpy.data.objects.get(ROOFNAME)
        if roofobj and roofobj.data.shape_keys and n!=0:
            sk=roofobj.data.shape_keys.key_blocks[SLIDING]
            lay.prop(sk,'value',text='泳馆屋盖开度',slider=True)
        lay.separator()
        row=lay.row(align=True)
        row.operator('jiading.jump',text='从头漫游',icon='REW').target=0
        row.operator('jiading.sequence',text='分镜',icon='SEQ_STRIP_META')
        if n==0:
            q=at(sc.frame_current)
            lay.label(text=stamp(sc.frame_current)+'    '+q.label)
            row=lay.row(align=True)
            row.operator('screen.animation_play',text='暂停' if context.screen.is_animation_playing else '播放',icon='PAUSE' if context.screen.is_animation_playing else 'PLAY')
            row.prop(sc,'frame_current',text='帧')
        lay.separator()
        lay.label(text='视口显示')
        row=lay.row(align=True)
        for c in sc.collection.children:
            if c.name[:2] in ('10','15'):
                row.prop(c,'hide_viewport',text={'10':'树木','15':'人物'}[c.name[:2]],toggle=True,invert_checkbox=True,icon='HIDE_ON' if c.hide_viewport else 'HIDE_OFF')
        row=lay.row(align=True)
        row.prop(context.space_data.overlay,'show_overlays',text='辅助线',toggle=True)
        row.operator('view3d.view_camera',text='相机视图',icon='VIEW_CAMERA')
        if context.object and '编号' in context.object:
            a=context.object;bx=lay.box()
            bx.label(text=a.name)
            bx.label(text='主体参考高 '+str(round(float(a.get('主体高度 m',0)),2))+' m')
            bx.label(text='依据  '+str(a.get('高度依据','')))
            bx.label(text='索引  '+str(a.get('参考','')))
def shortcut(self,ctx):
    if available(ctx.scene):self.layout.operator('jiading.camera',text='嘉定机位',icon='CAMERA_DATA')
CLASSES=(JIADING_OT_Camera,JIADING_OT_Go,JIADING_OT_Building,JIADING_OT_Sequence,JIADING_OT_Home,JIADING_PT_Panel)
def register():
    for cls in CLASSES:bpy.utils.register_class(cls)
    bpy.types.WindowManager.jiading_width=EnumProperty(name='画面宽度',items=tuple((str(v),str(v)+' px','')for v in(1280,1920,3024,3840,5120)),default='1920')
    bpy.types.WindowManager.jiading_pick=IntProperty(name='机位号',min=0,max=COUNT,default=1)
    bpy.types.VIEW3D_HT_header.append(shortcut)
    bpy.app.handlers.frame_change_pre.append(campus_change_frame)
    sc=bpy.context.scene
    sc.render.use_lock_interface=True
    if not bpy.app.background:
        optix(sc)
        for area in bpy.context.screen.areas:
            if area.type=='VIEW_3D':area.spaces.active.show_region_ui=True
    print('嘉定校区面板就绪',len(BUILDINGS),len(VIEWS)-1,len(TOUR),flush=True)
if __name__=='__main__' and available(bpy.context.scene):register()
