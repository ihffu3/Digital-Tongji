"""Art-directed blue hour. Independent switch and street light layer.
Y2 / 03 and S8 describe the relative brightness, not an illuminance survey."""
import bpy,math
from math import sin,cos,pi,radians
from mathutils import Vector
from kit import linear,Axis,collection
GROUP='16  蓝调时刻 · 路灯与投光'
NIGHTS=frozenset(range(233,247))|{255,419}
GLASS='glass glass2 glass3 glass4 glasswarm gdeep greenpane skyglass darkglass blueglass adarkglass iglass iglass2 iwindowglass eglass marketglass marketglass2 sportglass facglass facglass2 facglass3 facglass4 facglass5 facglass6 facglass7 facglass8 mdglass0 mdglass1 mdglass2 mdglass3 mdglass4 readingglass1 readingglass2 readingglass3 readingglass4'.split()
# Emission values are restored to the original settings between views.
LEVELS={'rxglass':.181,'rxskyglass':.231,'rxsootglass':.144,'rxwarmglass':.103,
        'nightlight':49.6,'lamp':5.94,'yijceiling':3.18,'yijlight':6.11,'litname':2.717,'postlamp':5.32,'libglow':4.97,
        'litletters':2.524,'pglow':15.681,'pgtrim':7.93,'aqled':1.831,'libfacadeglass':.051,'yijglass':.614,'yijblind':.436,'tjroundglass':.135,
        'tjceiling':1.409,'atriumglass':.121,'wxglass':.148,'museumglass':.071,'aqglass':.177,'ledstrip':2.4,'archlamp':1.918,
        'tilelight':.334,'postglass':.113,'wxglow':3.419,'facled':1.415,'yijsign':.915,'oillamp':1.408,'mdlight':3.776,
        'gatelight':.128,'redlamp':1.96,'brakelamp':.862,'fleetled':1.664,'blade_light':.901}
def install():
    if GROUP in bpy.data.collections:return
    col=collection(GROUP)
    col.hide_render=True;col.hide_viewport=True
    for name in GLASS+list(LEVELS):
        mat=bpy.data.materials.get(name)
        if mat is None or not mat.use_nodes:continue
        nt=mat.node_tree;nd=nt.nodes;link=nt.links.new;bs=nd.get('Principled BSDF')
        if not bs or bs.inputs['Emission Strength'].is_linked:continue
        strength=bs.inputs['Emission Strength']
        old=strength.default_value
        mat['平时']=old
        if name in GLASS:
            # One random value per disconnected pane, constant over the animation.
            # Reserve the lower range for dark rooms and a few cooler white panes.
            geom=nd.new('ShaderNodeNewGeometry');geom.location=(-763,-1205);geom.label='玻璃分格'
            ramp=nd.new('ShaderNodeValToRGB');ramp.location=(-510,-1155);ramp.label='窗中灯色'
            cr=ramp.color_ramp;cr.interpolation='CONSTANT'
            cr.elements[0].color=linear('080709');cr.elements[1].position=.997;cr.elements[1].color=linear('fff1d2')
            for p,hexcolor in [(.493,'1d2025'),(.604,'36383d'),(.686,'ffc481'),(.704,'927964'),(.791,'8a8d87'),(.885,'eee0c9'),(.948,'c3dbe3')]:
                e=cr.elements.new(p);e.color=linear(hexcolor)
            link(geom.outputs['Random Per Island'],ramp.inputs[0])
            link(ramp.outputs[0],bs.inputs['Emission Color'])
            if old<.001:mat.cycles.emission_sampling='NONE'
            mat['暮色']=.87 if name.startswith(('fac','market')) else .57
        else:
            mat['暮色']=LEVELS[name]
            if old<.001:
                if 'glass' in name or name=='yijblind':
                    bs.inputs['Emission Color'].default_value=linear('ffdda4' if name in ('museumglass','wxglass','postglass') else 'f5eed3')
                elif name=='pglow':bs.inputs['Emission Color'].default_value=linear('ff7731')
                elif name in ('redlamp','yijsign','brakelamp'):bs.inputs['Emission Color'].default_value=linear('f94526')
                else:bs.inputs['Emission Color'].default_value=linear('ffd398')
    # Duplicate the indexed placement geometry from streets.py with shared light data.
    def source(label,kind,flux,col,radius,spread=1.84):
        d=bpy.data.lights.new(label,type=kind);d.energy=flux;d.color=col
        if kind=='SPOT':d.spot_size=spread;d.spot_blend=.78
        if kind=='AREA':
            d.shape='DISK';d.size=radius;d.spread=spread
        else:d.shadow_soft_size=radius
        d.use_custom_distance=True;d.cutoff_distance=67. if flux>180 else 22.
        return d
    def setlight(data,p,target=None):
        ob=bpy.data.objects.new(data.name,data);col.objects.link(ob);ob.location=p
        if target is not None:ob.rotation_euler=(Vector(target)-Vector(p)).to_track_quat('-Z','Y').to_euler()
        return ob
    small=source('漫步 · 庭灯','POINT',17.63,(1.,.678,.415),.281)
    main=source('林荫道 · 灯光','SPOT',739.,(1.,.755,.531),.47,2.314)
    avenue=source('中央大道 · 灯光','SPOT',924.,(1.,.815,.636),.569,2.493)
    for label,light,scale in [('路灯 · 支路',main,.793),('中央大道 · 挂旗弯臂灯',avenue,1.),('步道庭灯',small,1.)]:
        ob=bpy.data.objects.get(label)
        if not ob:continue
        geom=ob.data
        for idx,v in enumerate(geom.vertices):
            x,y,z=v.co
            t=geom.attributes['orientation'].data[idx].vector[2]
            a=Axis((x,y),t)
            if light==small:setlight(light,a(0.,-.319,z+2.968))
            else:setlight(light,a(0.,-2.43*scale,z+9.077*scale),a(0.,-4.18*scale,z))
    from sky_ring import tree_lamps
    up=source('仰望星空 · 照树灯','SPOT',210.,(1.,.625,.285),.228,1.28)
    for pos,aim in tree_lamps():
        setlight(up,pos,aim)
    # Low wall washers on the arts foyer, bridge and the south entrance.
    from planted import yj
    from plan import entry,bridges
    wash=source('艺嘉楼 · 檐下光','AREA',284.,(1.,.844,.681),1.213,2.135)
    base=source('艺嘉楼 · 地面洗墙','AREA',159.,(1.,.836,.694),1.216,1.88)
    for j in range(10):
        x=-37.46+7.814*j
        setlight(wash,yj(x,-35.722,3.981),yj(x,-39.477,-.001))
        setlight(base,yj(x,-38.123,.418),yj(x,-35.71,6.367))
    gallery=source('东侧回廊 · 照明','AREA',19.33,(1.,.746,.509),1.053,2.416)
    for k in range(10):
        setlight(gallery,yj(30.479,8.33-k*4.168,3.757),yj(29.448,7.765-k*4.168,1.245))
    bridge=source('跨水 · 桥面微光','AREA',15.68,(1.,.793,.56),.635,2.625)
    for i in ['A03',838873489]:
        _,g,w,n=bridges[i];p,q=g.coords[0],g.coords[-1]
        a=Axis(p,math.atan2(q[1]-p[1],q[0]-p[0]))
        for j in range(1,round(g.length/6),2):
            for s in [-1,1]:
                v=s*(w*.5-2.151)
                setlight(bridge,a(j*6,v,.644),a(j*6,v*.62,.187))
    spot=source('校名石 · 投光','SPOT',143.172,(1.,.69,.431),.257,1.627)
    for x in [-3.517,-1.008,1.341,3.596]:
        setlight(spot,entry(x,-4.398,1.123),entry(x*.713,0.,2.541))
    print('[Dusk]',len(col.objects),'lights,',sum(1 for m in bpy.data.materials if '暮色' in m),'materials',flush=True)
def switch(sc,on):
    if GROUP not in bpy.data.collections:
        if on:install()
        else:return
    c=bpy.data.collections[GROUP]
    if c.hide_render==on or c.hide_viewport==on or bool(sc.get('夜景照明',False))!=on:
        sc['夜景照明']=bool(on)
        c.hide_render=not on;c.hide_viewport=not on
        for mat in bpy.data.materials:
            if '暮色' not in mat:continue
            bs=mat.node_tree.nodes.get('Principled BSDF')
            if bs:bs.inputs['Emission Strength'].default_value=mat['暮色' if on else '平时']
    if sc.node_tree:
        for key in ['桥灯柔光','蓝调远景']:
            if (g:=sc.node_tree.nodes.get(key)):g.mute=not on
def mood(sc,v):
    switch(sc,True)
    nd=sc.world.node_tree.nodes
    sun=bpy.data.objects.get('午后阳光')
    nd['时段'].inputs[0].default_value=.661
    nd['天光方向'].inputs['Rotation'].default_value[2]=radians(56. if v not in (237,238,242) else -139.)
    nd['天空平衡'].inputs[1].default_value=(.573,.686,1.198)
    bg=nd['Background'];bg.inputs['Strength'].default_value=.155
    sun.data.color=(.618,.724,1.)
    sun.data.energy=.251;sun.data.angle=radians(22.)
    sun.rotation_euler=Vector((-.68,.712,-.571)).to_track_quat('-Z','Y').to_euler()
    sc.view_settings.exposure={233:1.205,234:1.215,235:1.163,236:.952,237:1.022,238:1.039,239:1.06,240:.939,241:.677,242:1.171,243:1.093,244:1.075,245:1.178,246:1.216,255:1.521}.get(v,1.14)
    if not sc.use_nodes:return
    nt=sc.node_tree;nodes=nt.nodes
    fog=(.0868,.1077,.1537,1.) if v!=243 else (.0463,.0614,.0973,1.)
    nodes['空气色'].inputs[2].default_value=fog
    nodes['远景透视'].inputs[1].default_value=1.0
    nd['远方云天'].inputs[1].default_value=tuple(k/bg.inputs['Strength'].default_value for k in fog[:3])+(1.,)
    sc.world.mist_settings.start=488 if v==243 else 29
    sc.world.mist_settings.depth=3227.
    if not (n:=nodes.get('蓝调远景')):
        n=nodes.new('CompositorNodeMath');n.name='蓝调远景';n.label=n.name;n.location=(-483,-406)
        n.operation='POWER';n.inputs[1].default_value=1.758
        nt.links.new(nodes['距离'].outputs[0],n.inputs[0])
        nt.links.new(n.outputs[0],nodes['远景透视'].inputs[0])
    n.mute=False
    if not nodes.get('桥灯柔光'):
        g=nodes.new('CompositorNodeGlare');g.name='桥灯柔光';g.label=g.name;g.location=(190,175)
        g.glare_type='FOG_GLOW';g.quality='HIGH'
        g.inputs['Threshold'].default_value=1.732
        g.inputs['Smoothness'].default_value=.228
        g.inputs['Strength'].default_value=.319
        g.inputs['Size'].default_value=.413
        nodes['成像'].location=(511,169)
        nt.links.new(nodes['空气色'].outputs[0],g.inputs[0])
        nt.links.new(g.outputs[0],nodes['成像'].inputs[0])
    nodes['桥灯柔光'].mute=False
def dusk_views(cam):
    from planted import yj as a
    from plan import entry as e
    cam('233 艺嘉楼 · 天光尚在',a(136.643,-136.288,80.879),a(-8.733,-5.311,14.428),0,34.994)
    cam('234 艺嘉楼 · 入夜',a(75.944,-72.147,2.149),a(-7.744,-.724,17.72),0,28.355)
    cam('235 艺嘉楼 · 东廊灯下',a(30.407,8.84,2.115),a(30.124,-15.4,3.314),0,23.496)
    cam('236 嘉图 · 一灯一卷',(-125.938,45.412,3.081),(-163.417,202.548,26.379),0,32.788)
    cam('237 嘉图 · 水镜',(-49.917,11.154,12.397),(-176.721,196.538,19.362),0,53.161)
    cam('238 济海 · 蝴蝶桥灯影',(-313.2,-9.4,1.75),(-266.7,24.2,3.47),0,47.371)
    from landmarks import STAR
    cam('239 仰望星空 · 夜行',STAR(2.1,-25.91,1.894),STAR(.526,8.7,9.029),0,27.617)
    cam('240 正门 · 晚归',e(.137,-28.931,2.617),e(0.,-.208,4.127),0,39.472)
    cam('241 同济邮局 · 晚间营业',(314.566,291.775,1.76),(312.614,302.159,2.18),0,36.71)
    cam('242 体育中心 · 暮色',(241.022,477.418,56.414),(175.32,603.968,4.624),0,30.425)
    cam('243 嘉园 · 灯火',(659.,-645.,548.),(-51.81,132.251,-7.432),0,38.258)
    cam('244 校园中轴 · 归途',(35.84,-91.697,71.448),(144.512,206.21,3.731),0,42.451)
    cam('245 桃李桥 · 夜风',(123.207,-226.832,2.553),(171.148,-227.768,5.126),0,51.698)
    cam('246 朋园 · 夜色',(409.966,-326.631,48.615),(614.64,-187.448,19.941),0,40.987)
