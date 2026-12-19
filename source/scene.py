"""Blender 4.5 LTS. Build with --factory-startup in background using run.ps1."""
from pathlib import Path
import sys,time
sys.path.insert(0,str(Path(__file__).resolve().parent))
from kit import *
from weather import sky
from catalog import *
from mathutils import Vector,Quaternion
def report(s):print('[TJ] '+s,flush=True)
def init():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.name='同济大学 · 嘉定校区'
    sc.unit_settings.system='METRIC';sc.unit_settings.scale_length=1.0
    sc.render.engine='CYCLES'
    sc.cycles.samples=28;sc.cycles.use_denoising=True
    sc.cycles.max_bounces=4;sc.cycles.diffuse_bounces=2;sc.cycles.glossy_bounces=2
    sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.045
    sc.cycles.sample_clamp_indirect=3.2
    sc.render.resolution_percentage=100;sc.render.resolution_x=3000;sc.render.resolution_y=2048
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGB'
    sc.view_settings.view_transform='AgX'
    sc.view_settings.look='AgX - Medium High Contrast'
    sc.view_settings.exposure=.1
    sc.world=bpy.data.worlds.new('明朗日光')
    w=sc.world;w.use_nodes=True
    bg=w.node_tree.nodes.get('Background')
    bg.inputs['Color'].default_value=(.69,.821,1.0,1.)
    bg.inputs['Strength'].default_value=.64
    data=bpy.data.lights.new('午后阳光',type='SUN')
    data.energy=3.65;data.angle=radians(4.2);data.color=(1.0,.893,.734)
    ob=bpy.data.objects.new('午后阳光',data)
    ob.rotation_euler=Vector((-.50,.58,-.95)).to_track_quat('-Z','Y').to_euler()
    ob.location=(430,-720,710);collection(CAM).objects.link(ob)
    sc['定位']='原点 121.20945°E, 31.28652°N • X东 Y北 Z上 • 米'
    sc['资料']='© OpenStreetMap contributors (ODbL 1.0) • 同济大学 • 资料及说明见项目目录'
    sc['用途']='校园外景展示和方案研究。建筑高度与构件存在估算，非测绘与施工依据。'
    sky(sc)
    return sc
def cameras(sc):
    def camera(name,eye,target,ortho=0,lens=49):
        d=bpy.data.cameras.new(name);ob=bpy.data.objects.new(name,d);collection(CAM).objects.link(ob)
        ob.location=eye
        ob['看向']=list(map(float,target))
        if ortho:d.type='ORTHO';d.ortho_scale=ortho
        else:d.lens=lens
        if target[:2]==eye[:2]:ob.rotation_euler=(0. if target[2]<eye[2] else pi,0.,radians(-33.6) if target[2]>eye[2] else 0.)
        else:ob.rotation_euler=(Vector(target)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
        d.clip_end=8000;d.clip_start=.35;d.display_size=7.4;d.passepartout_alpha=.95
        return ob
    main=camera('01 全校鸟瞰',(1210,-1540,1710),(141,188,0),2170)
    camera('02 正北总平面',(0,0,2400),(0,0,0),1730)
    camera('03 济海与教学区',(490,-677,480),(-14,118,3),928)
    camera('04 图书馆 · 济海西岸',(-133,1,35),(-187,223,27),0,49)
    camera('05 仰望星空 · 教学连廊',(213,-68,166),(101,175,7),317)
    camera('06 校前广场与南门',(-265,-545,234),(-137,-163,2),543)
    camera('07 艺嘉楼 · 屋顶花园',(389,-252,96),(286,-96,17),0,49)
    camera('08 同济体育中心',(355,222,208),(210,526,4),495)
    camera('09 汽车与工程组团',(-105,13,392),(-308,472,0),734)
    camera('10 友园与慈湖',(601,138,236),(422,424,0),611)
    camera('11 朋园新社区',(524,-402,128),(590,-175,16),373)
    camera('12 同心楼与承前门',(-348,-285,92),(-202,-66,10),0,37.684)
    camera('13 轴线 · 校园全景',(-818,-1286,1250),(0,85,0),2000)
    camera('14 图书馆 · 幕墙',(-25,90,63),(-184,224,28),0,54)
    camera('15 风洞与地震工程馆',(-751,231,269),(-370,560,6),612)
    camera('16 济事楼与桃李桥',(295,-435,183),(64,-225,6),464)
    eg=Axis((-147.05,-229.5),radians(-40.6))
    camera('17 南门 · 校名石',eg(-1.3,-20.4,1.69),eg(-.52,0,2.82),0,45)
    camera('18 校名石 · 镌刻',eg(3.36,-7.41,2.4),eg(.24,-.9,2.62),0,47)
    camera('19 小吴塘 · 蝴蝶桥',(-326.4,-42.65,2.24),(-252.,48.,14.2),0,47)
    camera('25 同舟河 · 采漾桥',(-21.,-384.,2.8),(21.,-410.,2.8),0,42)
    camera('26 蝴蝶桥 · 临水步道',(-313.2,-9.4,1.84),(-266.7,24.2,3.35),0,47)
    from panlong import camera27
    camera27(camera)
    camera('28 智源石 · 图书馆台阶',(-145.,136.,2.15),(-169.,184.,6.24),0,45)
    camera('29 林间砖廊',(-202.5,-155.,1.82),(-168.,-162.,1.98),0,42)
    camera('20 嘉园广场',(-125.,-194.,1.67),(-91.,-149.,3.8),0,48)
    camera('21 中央大道 · 仰望星空',(*STAR.c,1.75),(*STAR.c,16.6),0,10.7)
    camera('22 栋梁路 · 济海',(-160.55,46.,1.77),(-181.,208.,31.7),0,40)
    camera('23 校门全貌',eg(115,-187,111),eg(0,18,3),0,45)
    camera('24 嘉园广场 · 玉带',(-99.2,-153.7,1.55),(-91,-146,2.1),0,23)
    from mathutils import Matrix
    ref=json.loads((ROOT/'source/match.json').read_text(encoding='utf8'))
    ob=camera('30 航拍对照 · 东南向西北',ref['eye'],(0,0,0),lens=ref['lens'])
    ob.rotation_euler=Matrix(ref['rotation']).to_euler()
    ob['参照']='Y2 · 艺嘉楼航拍 • 建议画幅 1340 × 1003'
    ref=json.loads((ROOT/'source/academic.json').read_text(encoding='utf8'))
    ob=camera('31 安博诚三楼 · 图书馆方向',ref['eye'],(0,0,0),lens=ref['lens'])
    ob.rotation_euler=Matrix(ref['rotation']).to_euler()
    ob['参照']='G1 · 教学组团 • 建议画幅 1080 × 608'
    camera('32 朋园 · 红砖公寓',(385,-318,56),(625,-191,23),0,41)
    camera('33 夏菽苑与朋园',(873,-94,77),(627,-189,22),0,36)
    camera('34 友园 · 内街以北',(308,272,191),(398,482,3),0,33)
    camera('35 满天星广场',(345,252,55),(349,318,1),0,34)
    camera('36 嘉实新天地',(291.4,293.1,1.74),(346,305,2.27),0,29)
    camera('37 朋园 · 露台',(457,-241,65),(476,-66,8),0,42)
    camera('38 秋谷苑 · 修缮前南面',(340,300,1.68),(367,315,7),0,26)
    from jiashi import photo as postal_photo
    postal_photo(camera,39)
    camera('40 启后门 · 桃李路',(10.9,-227.91,1.568),(25,-227.37,1.831),0,51)
    camera('41 桃李桥 · 同门共业',(137.1,-231.1,1.746),(151.,-227.62,2.323),0,47)
    camera('42 同心舟 · 竹影',(296.57,-229.36,1.701),(305.,-228.16,1.991),0,47)
    camera('43 桃李路 · 划龙舟',(254.,-222.67,1.548),(255.5,-232.48,1.792),0,46)
    camera('44 济海 · 屏岛',(228.7,-381.5,2.381),(245.62,-360.71,2.676),0,46)
    camera('45 会心不远亭',(132.,-369.3,1.6),(124.5,-358.,2.017),0,45)
    from shanying import view46
    view46(camera)
    camera('47 济海岸 · 双瓶',(176.,-109.6,1.77),(182.4,-101.5,2.52),0,37)
    camera('48 济忆广场',(169.,279.1,1.694),(146.,274.,1.754),0,31)
    camera('49 安楼 · 观景平台',(-39.,197.,1.783),(-46.1,183.,3.11),0,27)
    camera('50 仰望星空 · 中央大道',(100.3,140.1,1.743),(126.4,181.3,6.1),0,28)
    camera('51 仰望星空 · 校车',(112.78,157.83,1.822),(128.0,177.5,4.0),0,29)
    camera('52 中央大道 · 林荫与分隔带',(169.92,240.33,2.02),(209.,308.,3.1),0,44)
    camera('53 仰望星空 · 行车中线',STAR(.1,-2.37,1.633),STAR(.34,24.1,13.24),0,25.52)
    camera('54 星环下 · 林荫',STAR(.14,-.2,1.636),STAR(.4,22.2,13.112),0,23.03)
    camera('55 正视连廊',STAR(.05,-12.2,1.65),STAR(.33,20.446,12.07),0,28.8)
    from planted import valley,flowers
    camera('56 创业谷 · 下沉庭院',valley(-10.,-7.66,-1.314),valley(-.76,5.53,.375),0,23.36)
    camera('57 朋园 · 创业谷',valley(9.2,-7.31,7.88),valley(-4.23,2.4,-.382),0,20.3)
    camera('58 花开四济 · 通达花园',flowers(-5.,-12.4,1.754),flowers(-17.8,6.,1.54),0,26.)
    camera('59 向日葵花田',flowers(-15.2,5.9,1.415),flowers(-17.4,10.22,1.437),0,38.)
    camera('60 慈湖 · 曲桥双岛',(465.,337.,73.7),(529.,409.,.18),0,29.)
    camera('61 朋园西侧 · 栈道',(397.6,-132.62,1.794),(390.48,-147.2,1.138),0,28.5)
    camera('62 慈湖 · 折桥',(538.45,436.6,1.974),(538.81,410.314,2.136),0,34.5)
    camera('63 艺嘉楼南 · 花园',(243.69,-233.52,22.2),(276.7,-182.4,.1),0,35.)
    camera('64 屏岛 · 芦苇与浅滩',(222.125,-369.872,1.377),(248.1,-359.,1.208),0,39.8)
    camera('65 临水 · 小吴塘',(-293.7,3.25,1.31),(-259.,34.,2.581),0,30.6)
    camera('66 河岸 · 湿地',(250.62,-329.11,.684),(240.,-351.73,.872),0,34.5)
    camera('67 济海 · 西南湖畔',(-124.,40.91,1.716),(-165.12,216.,25.814),0,30.22)
    from planted import gym_steps,gym_axis
    a=gym_steps
    camera('68 体育中心 · 南广场',(175.,542.,1.73),(164.,603.,7.163),0,17.4)
    camera('69 体育中心 · 彩绘台阶',a(-.57,-6.86,1.818),a(0,12.81,4.16),0,26.5)
    camera('70 主场 · 看台',(262.,584.,1.686),(226.,621.,3.746),0,25.)
    camera('71 体育中心 · 双馆',(236.,483.,48.),(179.,604.,3.919),0,30.43)
    camera('72 屏岛 · 黑天鹅一家',(267.92,-369.1,.013),(269.14,-362.4,-.382),0,48.)
    camera('73 济海 · 浮游',(265.65,-364.351,.141),(267.97,-362.49,-.314),0,43.4)
    camera('74 集翔苑 · 雏鸟',(268.65,-364.82,.103),(269.18,-362.59,-.407),0,44.)
    camera('75 济海 · 白鹅与柳影',(266.45,-370.922,.105),(270.41,-367.348,-.23),0,39.)
    from planted import yj as a
    camera('76 艺嘉楼 · 东南斜照',a(103.,-130.,67.7),a(-1.,3.,12.35),0,41.)
    camera('77 艺嘉楼 · 南厅',a(-43.34,-51.84,2.276),a(-24.,-33.89,5.515),0,19.67)
    camera('78 艺嘉楼 · 东廊',a(30.092,9.24,2.039),a(30.961,-9.8,3.581),0,22.36)
    camera('79 艺嘉楼 · 大礼堂',a(12.69,-30.12,6.031),a(12.686,-8.744,2.356),0,20.339)
    camera('80 艺嘉楼 · 舞台望向观众席',a(12.685,-3.756,-1.72),a(12.66,-25.78,3.51),0,19.611)
    camera('81 艺嘉楼 · 中庭花园',a(-13.46,26.926,24.571),a(-1.51,30.81,27.518),0,18.842)
    camera('82 艺嘉楼 · 北入口',a(50.41,59.34,3.232),a(15.36,30.21,15.76),0,18.495)
    camera('83 艺嘉楼 · 飞廊',a(2.46,26.45,16.54),a(-12.783,30.35,17.773),0,17.63)
    camera('84 艺嘉楼 · 沿湖侧',a(-99.73,-115.21,67.44),a(0.,3.71,13.19),0,40.37)
    camera('85 艺嘉楼 · 下沉庭院',a(29.52,-57.87,4.818),a(16.51,-40.,-1.035),0,22.)
    from planted import houses,HISTORY_C
    a=houses[1456440747]
    camera('86 校史分馆 · 门廊',a(-.27,-25.51,2.043),a(.07,-4.98,4.323),0,32.55)
    camera('87 校史分馆 · 同济天下',(313.8,-533.81,1.952),(313.87,-563.87,3.864),0,21.87)
    a=houses[1456440746]
    camera('88 校史分馆 · 老树旁',a(10.13,-23.51,2.445),a(-.094,-3.3,4.33),0,30.17)
    camera('89 同舟河南 · 绿荫',(355.51,-501.71,56.6),(315.42,-557.71,2.67),0,31.36)
    camera('90 多灾害防控工程馆 · 入口上空',md(171.28,-9.82,57.411),md(18.66,-6.96,5.183),0,34.887)
    camera('91 多灾害防控工程馆 · 拱廊',md(102.731,-65.182,14.05),md(51.34,-24.83,8.832),0,25.528)
    camera('92 多灾害防控工程馆 · 轴线',md(89.37,-8.422,2.694),md(46.812,-8.91,10.018),0,22.4)
    camera('93 多灾害防控工程馆 · 光廊',md(43.989,-9.156,1.722),md(-32.661,-9.298,4.091),0,28.311)
    from zhizhen import views as hall_views
    hall_views(camera)
    camera('94 致臻楼 · 科创中心',zz(-105.,-133.531,63.31),zz(-.589,-5.412,8.631),0,38.31)
    camera('95 致臻楼 · 架空入口',zz(-63.74,-59.883,2.864),zz(-21.59,-19.61,10.31),0,24.131)
    camera('96 西区 · 众楼与绿环路',(-690.32,261.31,161.22),(-317.85,536.59,9.8),0,43.104)
    ref=json.loads((ROOT/'source/entry.json').read_text(encoding='utf8'))
    ob=camera('97 正门 · 广场全景',ref['eye'],(0,0,0),lens=ref['lens'])
    ob.rotation_euler=Matrix(ref['rotation']).to_euler()
    ob['参照']='G4 · 嘉园广场 • 建议画幅 1268 × 592'
    camera('98 正门 · 花坛',eg(-.92,-33.162,1.638),eg(0.,2.1,2.25),0,53.652)
    a=Axis((-121.48,-226.6),radians(-49.5))
    camera('99 正门 · 校园导览',a(-2.78,-4.416,1.74),a(-.86,0,1.595),0,39.19)
    ob=camera('100 正门 · 2021 影像对照',ref['eye'],(0,0,0),lens=ref['lens'])
    ob.rotation_euler=bpy.data.objects['97 正门 · 广场全景'].rotation_euler
    camera('101 嘉园广场 · 远眺校外',(-99.47,-161.31,1.835),(-161.2,-254.2,9.22),0,37.38)
    camera('102 同心楼 · 小吴塘',(-306.7,1.779,2.181),(-263.62,-50.457,9.736),0,27.43)
    camera('103 同心楼 · 外阶与圆厅',(-254.48,-109.0,1.934),(-264.135,-83.39,8.738),0,22.422)
    camera('104 同心楼 · 玻璃外廊',(-291.46,-65.42,6.973),(-295.67,-51.41,6.821),0,24.22)
    camera('105 同心楼 · 圆厅上层',(-292.86,-54.28,12.681),(-283.88,-43.82,12.659),0,24.75)
    camera('106 承前门 · 梁下',(-157.431,-118.281,1.678),(-157.841,-83.236,12.676),0,19.726)
    camera('107 启后门 · 远望',(-31.44,-227.742,2.11),(3.12,-228.61,11.137),0,18.622)
    camera('108 济事楼 · 东南端',(86.147,-378.418,2.644),(56.814,-359.116,11.26),0,18.052)
    camera('109 济事楼 · 内院',(19.818,-299.19,1.864),(15.29,-271.56,7.244),0,18.812)
    camera('110 校前区 · 上空',(-303.85,-441.74,333.952),(-119.65,-179.91,0),0,32.981)
    camera('111 校前区 · 三重门回望',(-86.018,-139.311,1.722),(-107.162,-174.114,6.856),0,25.821)
    camera('112 济人楼 · 门厅',(-55.65,-171.495,2.27),(-29.12,-154.941,9.61),0,21.162)
    camera('113 同德楼 · 台阶',(-113.44,-122.41,2.202),(-101.48,-96.097,8.394),0,23.72)
    camera('114 同舟共济 · 旗台',(-80.548,-130.933,1.13),(-78.38,-125.437,1.062),0,38.85)
    camera('115 校前区 · 承前启后',(-106.375,-112.986,21.008),(-28.691,-180.864,10.82),0,35.37)
    camera('116 同心楼 · 西端',(-334.77,-17.949,24.319),(-276.441,-55.885,10.861),0,34.738)
    camera('117 济事楼 · 格栅屋面',(169.71,-380.386,111.54),(18.46,-307.38,9.643),0,30.857)
    camera('118 西南缘 · 曹安公路',(-46.72,-361.41,121.155),(-212.41,-308.725,5.335),0,29.57)
    camera('119 大学桥 · 回望科技园',(-166.872,-262.611,2.423),(-303.581,-358.815,22.294),0,33.484)
    camera('120 曹安公路 · 大学桥',(-240.89,-350.147,18.431),(-150.416,-236.2,6.325),0,41.18)
    camera('121 校园西南 · 绿苑路口',(-369.68,-97.752,107.811),(-221.12,-334.181,8.154),0,33.35)
    from plan import station,spine,DIAL_STATION
    a=station(spine,DIAL_STATION)
    camera('122 仰望星空 · 井盖',a(-1.172,0,1.101),a(-.067,0,.087),0,24.58)
    a=station(spine,53.8)
    camera('123 复楼旁 · 上客站',a(5.598,-3.451,1.657),a(.00,-6.817,1.244),0,37.15)
    a=station(spine,78)
    camera('124 中央大道 · 路口',a(5.816,-1.83,1.034),a(0,-5.731,.972),0,34.41)
    if HI:
        from atria import views
        views(camera)
        from reading import cameras as reading_views
        reading_views(camera)
        from media_house import cameras as wx_views
        wx_views(camera)
        from schools import school_views
        school_views(camera)
        from institutes import lab_views
        lab_views(camera)
        from gymnasium import gym_views
        gym_views(camera)
        from proving import track_views
        track_views(camera)
        from maglev import mag_views
        mag_views(camera)
        from students import people_views
        people_views(camera)
        from night import dusk_views
        dusk_views(camera)
        from pengyuan import peng_views
        peng_views(camera)
        from dining import food_views
        food_views(camera)
        from coffee import coffee_views
        coffee_views(camera)
        from clinic import clinic_views
        clinic_views(camera)
        from rowing import views as rowing_views
        rowing_views(camera)
        from sculling import views as scull_views
        scull_views(camera)
        from orchard import views as orchard_views
        orchard_views(camera)
        from recital import views as recital_views
        recital_views(camera)
        from oldpeng import views as oldpg_views
        oldpg_views(camera)
        from venture import views as venture_views
        venture_views(camera)
        from youyuan import views as yuan_views
        yuan_views(camera)
        from youth import views as youth_views
        youth_views(camera)
        from lakeside import views as lakeside_views
        lakeside_views(camera)
        from mailhall import views as mail_views
        mail_views(camera)
        from commons import views as commons_views
        commons_views(camera)
        from dream import views as dream_views
        dream_views(camera)
        from classroom import views as class_views
        class_views(camera)
        from teaching import views as teaching_views
        teaching_views(camera)
        from cafe_annex import views as annex_views
        annex_views(camera)
        from waterfowl import views as bird_views
        bird_views(camera)
        from panlong import views as park_views
        park_views(camera)
        from sakura import views as cherry_views
        cherry_views(camera)
        from daily import views as daily_views
        daily_views(camera)
        from sky_ring import ring_views
        ring_views(camera)
        from materials_hall import decai_views
        decai_views(camera)
        from transport_hall import transport_views
        transport_views(camera)
        from promenade import views as promenade_views
        promenade_views(camera)
        from youyuan_lobby import views as lobby_views
        lobby_views(camera)
        from jishi_front import views as jishi_views
        jishi_views(camera)
        from shanying import views as ridge_views
        ridge_views(camera)
        from yard_annex import views as yard_views
        yard_views(camera)
        from jiashi import views as jiashi_views
        jiashi_views(camera)
        from jiyi import views as jiyi_views
        jiyi_views(camera)
    sc.camera=main
    return main
def setup_view(sc,cam):
    sc.display.shading.light='STUDIO';sc.display.shading.color_type='MATERIAL'
    for scr in bpy.data.screens:
        for a in scr.areas:
            if a.type!='VIEW_3D':continue
            v=a.spaces.active;v.clip_end=10000;v.clip_start=.2
            v.overlay.show_overlays=False
            v.shading.type='SOLID';v.shading.light='STUDIO';v.shading.color_type='MATERIAL'
            v.shading.show_cavity=True;v.shading.cavity_type='WORLD'
            v.shading.curvature_ridge_factor=1.23;v.shading.curvature_valley_factor=1.25
            v.shading.show_specular_highlight=False
            v.shading.show_object_outline=False
            v.shading.background_type='VIEWPORT';v.shading.background_color=(.19,.22,.23)
            if v.region_3d:
                r=v.region_3d;r.view_distance=1400;r.view_rotation=cam.rotation_euler.to_quaternion()
                r.view_location=(27,105,0);r.view_perspective='ORTHO'
def convert_text():
    for ob in list(bpy.data.objects):
        if ob.type!='FONT':continue
        d=ob.data;me=bpy.data.meshes.new_from_object(ob)
        col=ob.users_collection[0]
        name=ob.name;loc=ob.location.copy();rot=ob.rotation_euler.copy();sz=ob.scale.copy()
        bpy.data.objects.remove(ob,do_unlink=True)
        o=bpy.data.objects.new(name,me);col.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=sz
        if d.users==0:bpy.data.curves.remove(d)
    for f in list(bpy.data.fonts):
        if f.name.startswith(('TJ-CJK','TJ-WX')):bpy.data.fonts.remove(f,do_unlink=True)
def save(sc,path):
    bpy.context.preferences.filepaths.save_version=0
    convert_text()
    setup_view(sc,sc.camera)
    bpy.context.view_layer.update()
    report('geometry: '+str(stats)+' validate modifications: '+str(errors))
    report('objects '+str(len(sc.objects))+' meshes '+str(len(bpy.data.meshes)))
    bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True)
def build():
    start=time.time();sc=init();cameras(sc)
    from landmarks import central
    central()
    report('central: %.1f s'%(time.time()-start))
    if '--massing' in sys.argv:
        from blocks import buildings
        buildings()
    if '--partial' in sys.argv or '--massing' in sys.argv:
        q=Body('临时场地',GROUND)
        w=poly(135382301)
        q.solid(site-w,-3,3,'base','grass')
        q.plane(w,-.35,'water')
        q.save()
        save(sc,ROOT/('work/partial.blend' if '--partial' in sys.argv else 'work/massing.blend'))
        return
    from blocks import buildings
    buildings()
    report('buildings: %.1f s'%(time.time()-start))
    missing=[(j,e['name']) for j,e in REG.items() if e['name'] not in OBJECTS]
    assert not missing,missing
    from siteworks import campus
    campus()
    if HI:
        from night import install
        install()
    report('site: %.1f s'%(time.time()-start))
    if not LITE:
        record()
        if '--static' not in sys.argv:
            from motion import install as travel_install,put as tour_table
            from edition import finish
            tour_table(sc,travel_install(sc))
            finish(sc)
    destination='work/lite.blend' if LITE else 'output/同济大学嘉定校区.blend'
    if '--target' in sys.argv:destination=sys.argv[sys.argv.index('--target')+1]
    save(sc,ROOT/destination)
    report('done %.1f s'%(time.time()-start))
if __name__=='__main__':build()
