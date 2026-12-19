"""Human-readable notes and indices packed as plain text data. No startup code."""
from pathlib import Path
import bpy,csv,json
root=Path(__file__).resolve().parents[1]
def plain(label,rows):
    t=bpy.data.texts.get(label) or bpy.data.texts.new(label)
    t.clear();t.use_module=False;t.use_fake_user=True
    t.write('\n'.join(rows)+'\n')
    t.current_line_index=0;t.current_character=0
def finish(sc):
    from motion import cameras
    from lens import aspect,select
    from trip import TOTAL,FPS,SHOTS,stamp
    fixed=cameras(sc)
    assert sorted(fixed)==list(range(len(fixed))) and len(fixed)>335
    # Bring updated provenance into a static build without reshaping it.
    for row in json.loads((root/'work/register.json').read_text(encoding='utf8')):
        ob=sc.objects[row['name']]
        assert ob['编号']==row['id']
        ob['参考']=row['sources'];ob['备注']=row['remarks']
    sc.frame_set(1)
    select(sc,1,3024)
    sc.render.filepath='//试渲染/'
    sc.render.resolution_percentage=100
    sc.render.use_lock_interface=True
    sc['查阅']='在文本编辑器中选择“01 · 打开嘉定校区”。另有机位、楼宇与出处清单。'
    sc['漫游说明']='00 为剪辑相机，起始为 01 全校鸟瞰。通过项目文件夹下的“打开嘉定校区.cmd”进入配套调光版。'
    sc['底图']='© OpenStreetMap contributors, ODbL 1.0 | https://www.openstreetmap.org/copyright'
    sc['时相']='多时相合成，卫星参考样区为 2025-05-02，部分建成更新见 2026 年公开图文。'
    text=f"""同济大学嘉定校区    |    三维校园
上海 · 嘉定    31°17′N 121°13′E    场景原点详见场景自定义属性

01  进入模型
希望直接浏览时，双击项目根目录的“打开三维校园.cmd”，可自由缩放、选点、进楼和精细查看。
在 Blender 中初始为全校总览。鼠标中键旋转，Shift + 中键平移，滚轮缩放。
数字小键盘 0 进入或退出相机。也可使用“视图 → 摄像机 → 活动摄像机”。
在大纲视图中搜索中文楼名并选中，鼠标移到三维区按小键盘 . 聚焦。
通过三维区右上角的“显示叠加层”开关可查看对象轮廓和辅助线。
主体对象的自定义属性保留编号、尺寸依据与资料索引，内部空间另分集合。
地形和建筑以米为单位。X 向东，Y 向北，Z 向上。

02  选择地点
建议在完整工程下双击“打开嘉定校区.cmd”。在三维区按 N 展开侧栏，选“嘉定”。
可以搜索建筑、按编号切换机位、定位短片镜头、切换树木与人物、调节游泳馆屋顶。
不使用启动面板时，仍可在集合 12 里选中一台相机，按 Ctrl + 数字小键盘 0 切换。
完整清单在此文本编辑器的“02 · 固定机位”中，画幅随照片和构图而异。

03  动画
相机 00 有 {len(SHOTS)} 段可编辑运动，{TOTAL} 帧，{FPS} 帧 / 秒，16:9。
相机、人物、赛艇、水鸟、水纹和旗帜等动画保存在项目中。
面板预设按机位调整日光、灯光、曝光、展陈、历史列车和屋盖。
单独打开文件时默认为日景，切换相机不会自动加载这些效果。
原始 3D 场景使用 Cycles 和 AgX，F12 渲染当前帧。渲染动画的默认写入目录为同级“试渲染”。

04  读图范围
地表、道路、岸线和主要建筑以校图、公开地图、卫星影像与多时相照片交叉对读。
高度、立面模数、结构内侧和部分位置含推算。层高与檐口、塔冠和机房的口径可能不同。
室内以有资料的代表性公共空间为主。人物、陈设、夜间灯光及花期为展示设计。
磁浮试验线包含历史展示，试验车只在指定镜头可见。规划图和历史照片均有时间差。
秋谷苑以修缮后为主，038 单独展示早期外观。西北风味餐厅的位置与屋内进深为推测。
德楼至华楼的层数、高差与窗格由公开航拍和局部照片交叉推算。367、372 为近似航拍观察点。
安楼西端据校方开业照片推绘餐厅，店内布局、招牌和菜单示意。华楼展板为抽象剪影。
安楼 A106、A216 依据历史课堂照片，平面位置、座位数量及联系走廊推绘，课件自制。
梦想嘉园按同济新闻网报道与室内照片推绘，入口和各服务空间的位置关系及尺寸含推断。
396 至 400 号按 2023 年校园报道推绘惟新花园，苗圃布置、植被和地坪高度含推算。
401 至 412 号展示步道、跑道、广场和阅览区的生活场景。人物均为虚构，座位与动线属场景设计。
413 至 420 号为仰望星空和环岛。前三处对照两张地面照片和一张航拍，构件尺寸与照明仍为推绘。
421 至 432 号为德才馆。校方公布的高度为 23.65 米。报告厅所在体量和室内动线为推测，晶格展品自制。
433 至 436 号为通达馆。西侧门柱题字取 2026 年状态。北部低楼暂按 D6 所列的 14 米实验附楼表现。
437 至 448 号为朋园新社区。入口和六号楼南立面按报道照片对照，迎新布置、室内分隔及家具位置含推测。
449 至 462 号为开物馆。东入口、北翼与中庭连桥据多向实拍推绘。楼高和书吧位置为估算，院史展陈为自制。
501 至 516 号为致臻楼。转角按竣工照片 Y6，门头按参观合照 Y7。高度 23.95 米见 Y1 和 Y12。实训大厅、实践教室和六台激光切割机据 Y7 至 Y10 推绘，楼内位置与陈设为示意。
济事楼的西南外翼按五层、东北内翼按四层处理，与基建处说明、软件学院照片相符。采购资料与基建处的南北翼层数记载相反，见 F1、F4 至 F9。
517 至 522 号沿校门、水池和林荫道走到“仰望星空”。水面分区和铺地按照片对照，植物株位近似。
523 至 528 号为友园 7–8 号楼门厅。U16 载两层、高 9.45 米，U3 正面照片用于窗格、斜檐和门洞，遮挡处和进深为推绘。
529 至 536 号为惟新馆 X 媒体实验室。场地按 A5、A7 的筹建资料设计，长 23.5 米、宽 16.5 米、可用高 7.5 米。舞台朝向和在馆内的位置为推测，不能据此判断现状。
537 至 544 号为济事楼与启后门。西立面以 F6、F9 照片对照，保留当时的院名石，车位、门扇、百叶和玻璃后的物件为推绘。
046 和 545 至 548 号为中央大道《山影》。按 G3、PL1 两张实景比对卫星图，近照右排可辨 32 根，另两排的根数、柱距、断面及位置为推绘。
549 至 552 号展示西北院落和东门南侧附房，屋顶取 2025 年卫星图并与 2021 年对照，门窗和高度为估算。
039、241 与 553 至 558 号按 JS3 至 JS6 复核同济邮局南排店面。街角、车架和花箱以 2024 年开业实景推绘，室内进深未实测。
048 和 559 至 562 号为济忆广场，立字、橙色连架、转角面包亭和穿孔展板据 J1 与 JY1 至 JY3 推绘，小屋顺序和间距含估计。
499 和 500 号从同一位置对比宁远馆 2026 年与较早的草坪字牌。185、479 至 482、499 号按六张照片推算机位。481 沿法向向前移 25.82 米避开致臻楼，499、500 画幅略放宽。2023 年车展与不同年份的展示厅分别推绘，展厅在楼中的方位和陈设并未实测。
165、463 至 466 号按智信馆五张照片推算相机。467 至 478 号补充立面、门厅、117 报告厅和天窗。屏幕尺寸参照 2023 年采购需求，厅室位置与排座为推演，迎新画面为自制。
校界外的简模用作远景。这里不提供地下管线、完整地下层、逐间宿舍或施工资料。
本项目适合校园导览、构图与空间研究，不可用作现状测绘、工程设计或实际通行依据。

© OpenStreetMap contributors · ODbL 1.0
https://www.openstreetmap.org/copyright
校图、影像、文献及纹理出处详见“05 · 参考索引”。
"""

    plain('01 · 打开嘉定校区',text.rstrip().splitlines())
    fixed_rows=['编号    画面宽 × 高    地点']
    for i,cam in sorted(fixed.items()):
        if i==0:continue
        w=3024 if i in(1,2) else 1920
        h=round(w*aspect(i))
        cam['建议宽高']=[w,h]
        cam['导览编号']=i
        fixed_rows.append(f'{i:03d}    {w} × {h:<5d}   '+cam.name.partition(' ')[2])
    plain('02 · 固定机位',fixed_rows)
    plain('03 · 漫游分镜',['起点         起始帧    结束帧    机位    地点']+[
        f'{stamp(q.first)}    {q.first:4d}      {q.last:4d}      {q.view:03d}    {q.label}' for q in SHOTS])
    with (root/'output/楼宇索引.csv').open(encoding='utf-8-sig',newline='')as fp:rows=list(csv.reader(fp))
    plain('04 · 楼宇与构筑物',['    '.join(c) for c in rows])
    plain('05 · 参考索引',(root/'source/references.tsv').read_text(encoding='utf-8-sig').replace('\t','    ').strip().splitlines())
    for scr in bpy.data.screens:
        for area in scr.areas:
            if area.type=='TEXT_EDITOR':area.spaces.active.text=bpy.data.texts['01 · 打开嘉定校区']
    print('EDITION',len(fixed),'cameras',len(rows)-1,'records',len(bpy.data.texts),'notes',flush=True)
