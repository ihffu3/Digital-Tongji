"""Footprint register. Heights are external massing dimensions, not surveyed elevations."""
from kit import *
import csv,re
CENT='03  校前区与地标'
TEACH='04  教学组团'
LAB='05  学院与科研'
LIFE='06  学生社区'
EXTRA='07  公共服务与附属'
GROUND='01  地形与水系'
ROAD='02  道路与桥梁'
SPORT='08  运动与试验场'
STREET='09  景观与小品'
GREEN='10  乔木与绿化'
FURN='11  车辆与街具'
CAM='12  取景与日照'
REG={}
EX='估算'
FL='按层数估算'
OFF='公开资料'
def add(i,n,z,h,lv=1,source='M1 + OSM',basis=EX,shape=None,desc=''):
    g=poly(i) if shape==None else shape
    REG[i]=dict(name=n,group=z,h=h,levels=lv,evidence=source,method=basis,g=g,desc=desc)
add(628240638,'嘉定校区图书馆',CENT,65.1,14,'L1–L9 • G1/64、67–70 + S1',OFF,desc='馆方与校方介绍采用 65.1 米、14 层。基建旧资料另载 67.3 米、12 层。地上 14 层为区分用途的示意，按 5 个共享空间分组，书架、座椅和层间联系按公开图文推断。地下未建。')
add(263913988,'同心楼',CENT,21,5,'F1 • first01–02',FL,desc='南翼5层、北翼4层，西端为圆形会议体。')
add(263925946,'同德楼',CENT,18.8,4,'F1 • first04',EX)
add(263926505,'承前门',CENT,28.5,0,'F1、G1/73、Y2/11 与 G4/02','双视角估计',desc='由 Y2 立柱高差和 G4 轮廓综合估高。')
add(135405204,'济人楼',CENT,20.5,4,'F1 • first04',EX)
add(263926504,'启后门',CENT,28.5,0,'F1 F7 G1/20 G1/24 Y2/11','估算',desc='外高参照 Y2 和承前门。F1、F7 和 G1/20 联合估计门柱宽约 4.49 米，门洞边缘内收约 1.98 米。门柱内部未实测。')
add(135405205,'济事楼',CENT,21,5,'F1 F4 F5 F6 F7 F8 F9 S1 • real24',FL,desc='按 F1 和软件学院入口照片 F6–F9，西南外翼五层、东北内翼四层。采购资料 F4、F5 的南北叫法与 F1 相反。高度按层数估计。')
# Orthorectified roof spans: see check_star.py. Adjust the connectors to the road-centred ring.
STAR=Axis((117.15,167.99),radians(-33.6))
RING_DATA=json.loads((ROOT/'source/ring_pose.json').read_text(encoding='utf8'))
RING_BASE,RING_SPAN,RING_RADIUS,RING_SILL,RING_UPPER,RING_DIAL,RING_RIB,RING_COUNT,RING_LIP=RING_DATA['design']
add(7099861,'仰望星空',TEACH,round(RING_BASE+RING_SPAN,2),0,'G1 • real30–32,65 + Y2 • yi11 + OSM r7099861 + JR1 JR2','多视角推断',
    STAR.r(0,0,45.,56.5)-circ(STAR.c,RING_RADIUS,104),'413–415 号对照两次街景和一次航拍。洞口直径约 31 米，廊顶约 22.4 米，估算 104 格。3 组检验偏差中位数为 2.79、1.60、3.91 像素，仅反映画面吻合度。')
for letter,n,i in zip('ABCDEFGH','安博诚德迩复广华',[266167562,263922904,263922903,266169310,368398620,266160342,263922908,263922907]):
    add(i,n+'楼 · 教学'+letter+'楼',TEACH,dict(A=19.1,B=17.2,C=16.85).get(letter,20.8),4 if letter in 'ABC' else 5,
        'M1 G1 G2 • real33–39/65'+(' F2 F3' if letter=='F' else ''),EX,desc='' if letter in 'ABC' else
        '中庭依 G1 的局部照片与 S1 屋面估绘。未见图纸，楼层、净空和室内格局为意向。')
for j,(i,pts) in enumerate([(384792927,[(-37.68,16.58),(-37.61,28.1),(-22.44,28.13),(-22.44,16.61)]),
                            (384792928,[(-22.39,-28.28),(-40.02,-28.47),(-39.77,-15.2),(-22.39,-15.2)]),
                            (384792929,[(22.39,28.24),(42.72,28.86),(42.41,19.21),(22.39,18.67)]),
                            (384792930,[(22.39,-28.24),(22.39,-20.12),(40.42,-19.54),(40.09,-28.12)])]):
    add(i,'仰望星空 · '+['诚','博','复北','复南'][j]+'楼连廊',TEACH,18.49,0,'G1 Y2 JT1 JT3 + OSM',EX,STAR.poly(*pts),'按环廊与教学楼上部的连接关系推算，底部开敞，非实测层高。')
add(1456310339,'艺嘉楼 · 学生活动中心',TEACH,40,9,'Y1 Y2 • yi03/11/12/14/17/25/43/58–69',OFF,desc='按竣工介绍采用9层与2层组合、总高40米。早期资料标主楼8层。楼板、花园、下沉庭院及坡道按图估绘。')
add(263927461,'惟新馆 · 艺术与传媒',LAB,13.97,2,'A1 A2 A3 A4 A5 A6 A7 WX1 • S1、S11、Y2/11、G1/66 和 75–78','多视角推断',desc='地上两层，另有地下一层。主压顶约 5.6 米，局部升高。红厅与地下展厅依照片推绘，X 媒体实验室参考筹建资料，位置和舞台方向为推断。')
add(263927458,'通达馆 · 交通',LAB,22,6,'M1 S1 S11 OSM G1/50 T4–T10 Y2 D6',EX,desc='主楼地上六层，地下另有一层。约 22 米仍为估计。入口按 T5–T7 和 T10 推绘，横向窗带下有五排竖窗，题字取 2026 年状态。D6 记载附楼实验室地上两层、高 14 米。资料未附定位图，模型将其放在北侧，位置待核。')
add(266205932,'智信馆 · 电子信息',LAB,28.1,6,'M1 S1 S11 OSM G1/52、71 Z1–10','多视角校核',desc='Z1、Z2、Z3 和 G1/52 联合估算主檐约28.1m，裙楼檐口约16.77m，未含机房。共享厅参照 Z4，117 报告厅的楼内位置和座位数为推定。')
add(384612822,'开物馆 · 机械工程与机器人',LAB,20.43,5,'M1 S1 S11 OSM G1/53–54 K1–6',EX,desc='东入口与北翼按两张外观照片重建，转角高部约 20.43 米。入口题刻按 K1，院名采用 2025 年重组后名称。')
add(384612823,'德才馆 · 材料',LAB,23.65,5,'M1 S1 S11 OSM G1/51 D3–D12',OFF,desc='地上四至五层，高 23.65 米。D12 按五层计，另列地下一层。西端石翼、窗带和院牌经三图对照。报告厅位置、室内分区及展柜为推绘。')
add(384612824,'宁远馆 · 汽车与能源',LAB,18.8,4,'M1 S1 S11 OSM G1 C1–3 C5–11 W1 W4','多视角校核',desc='W1 旧项目名为风洞中心研究大楼，按附图位置、王字形三单元和现状汽车学院入口对应宁远馆。W1 记载 4 层、总高 18.8 米，W4 同面积的空调改造公告载建筑高度 17.4 米。保留 18.8 米参考总高，两种计量口径尚未核准。C10 为 2026 年院门。展厅朝向、进深和车型细节均为推演。')
zz=Axis((-371.68145,403.82668),radians(58.465407))
add(1459780531,'致臻楼 · 工程实践教育中心',LAB,23.95,5,'Y6 Y7 Y8 Y9 Y10 Y11 Y12 Y1 N1 S1',OFF,desc='工程教育及科创中心项目竣工面积 32504.4 平方米。高度据 Y1 和 Y12，路口转角和铭牌按竣工及参观照片校准。厂房、夹层、课桌与机柜位置含推测。')
md=Axis((-478.74733,514.22413),radians(-49.0157))
# Use the finished three-part ensemble, including the long arch visible in
# the as-built aerial. OSM 1459780532 gives the primary two blocks only.
md_shape=union([md.r(15.65,-40.525,135.2,15.75),md.r(.59,-22.034,103.82,19.41),md.r(10.64,12.574,83.72,37.29)])
add(1459780532,'多灾害防控工程馆',LAB,24.,5,'N2 N3 N4 N5 • mdr03–05/12–17/23–25/29–31',OFF,
    shape=md_shape,desc='校方项目公告建筑高度24米，竣工介绍5层。按设计单位平剖面与航拍补出圆拱长廊及分离体量，外景示意。')
add(266345018,'宁和馆 · 风洞中心',LAB,17.3,4,'M1 OSM L3 S1 W2 W3 H2 H3',EX,desc='主檐按 W2 斜视图与区域高度资料拟合，西翼与后翼分别约 13.6 和 16.2 米。W1 所述 18.8m 办公研究建筑另见宁远馆。')
add(266345019,'宁拓馆 · 新能源汽车实验楼',LAB,18.6,3,'M1 OSM S1 L3 H2 H3',EX,desc='顶部浅色厂房和沿街窄体的屋面位置参照 S1，遮蔽的侧面与分窗为推绘。')
add(303455672,'宁新馆 · 新能源汽车办公楼',LAB,23.4,5,'M1 OSM S1 L3 C4 H2 H3',EX,desc='五层挂板立面、南侧前厅和低层圆角裙房参照 L3 与 C4，主楼高度近似。')
add(266170483,'地震工程馆',LAB,24,3,'Q1 • quake01/02',OFF)
add(303454714,'磁浮试验中心',LAB,20.6,2,'M1 OSM S1 R8 H2 H3',EX,desc='主厅大跨屋面与东端高低跨参照卫星图和校内照片。独立组团高度估计至主檐口。')
add(1456432428,'嘉定同济体育中心',SPORT,19.7,2,'L3 S1–S10 S12 G1/47–48',OFF,desc='S2 建筑高度 19.7 米。S4、S12 结构最高点 19.35 米，室内 1345 席、室外 1498 席。座数依 S4 分项，行列和训练池位置推绘。')
add(1456440740,'体育教学部',SPORT,7.8,2)
add(266233208,'春禾苑 · 一食堂',LIFE,12.8,3,'E1 E2 G1/44 S1',OFF,desc='全楼高 12.8 米，一、二层含食堂和浴室，三层为局部设备层。设备层范围根据总建筑面积及屋面位置推绘。')
add(266233209,'春禾苑 · 西翼',LIFE,10.2,2,'E1 E3 E5–E7 M5 G1/44 P2/48–49 S1',EX,desc='此处为西翼低区檐高。2026 年采购公示拟将春禾苑一层浴室改为风味餐厅。室内与门廊按建成照片推绘，西翼展现位置为假设，具体门址尚未核实。')
add(263927455,'秋谷苑 · 二食堂',LIFE,13.34,3,'G1/45 P2/47 M5 E2 E4 S1','双视角估计',desc='檐高约 13.34 米，脊高约 15.83 米。按 2026 年修缮后照片重建南立面与外部台阶。038 为修缮前旧貌示意。')
# Pengyuan was still being built in S1. P2/03 and P2/32 show opposite
# sides at handover. Retain the OSM register keys, fit the finished envelopes.
PG=Axis((632.37,-183.76),radians(-33.52))
pgdata=json.loads((ROOT/'source/peng32.json').read_text(encoding='utf8'))['layout']
PGH,PGD,PGB,PGK,PGL,PGW=pgdata[:6]
PG_AXES={1540669970-j:Axis(PG(*pgdata[6+2*j:8+2*j]),PG.t) for j in range(3)}
PG_E,PG_W,PG_N,PG_S,K_E,K_W,K_N=pgdata[12:]
PG_FRONT=pgdata[9]+PGW/2
PG_DINING=PG.poly((PG_W,PG_FRONT),(pgdata[8]+PGL/2,PG_FRONT),
                  (pgdata[8]+PGL/2,PG_S),(PG_E,PG_S),(PG_E,PG_N),(PG_W,PG_N))
K_D=K_N-(pgdata[7]+PGW/2)
K_AX=Axis(PG((K_E+K_W)/2,K_N-K_D/2),PG.t)
add(1560972528,'夏菽苑 · 食堂裙房',LIFE,round(PGD,2),2,'P1 P2 P4 • peng2_32–40',EX,PG_DINING,'两层食堂接朋园7号，采光天窗、用餐区与档口据建成摄影，房间分隔和桌数推估。')
add(266233207,'嘉实生活街 · 北排',LIFE,8,2,'M1 OSM S1 S11 JS3',EX,desc='街面和骑楼参照南排对街背景。楼高、开间、店招和雨棚为推绘。')
add(266233212,'嘉实生活街 · 南排',LIFE,8.2,2,'M1 OSM S1 S11 P6 G1/40–43 JS3–JS6',EX,desc='邮局据 OSM 节点定位南排，公开目录列 S111。门面及邻店参照 2024 年开业报道和校园导览。门洞高度取 2.09 米作比例假设，柱距、内部分区及陈设为推绘。')
add(1456414426,'校园快递服务中心 · 菜鸟驿站',LIFE,4.474,1,'OSM U9 U10 U11',EX,desc='卫星图早于开业。位置据校方公告，外轮廓取后期 OSM，约 1305 ㎡，与招租占地面积 600 ㎡口径存在差异。门头、吊顶和货架参考照片，进深、排布为推绘。')
PA=Axis((470.,-68.),radians(-33.83))
# P7/08 registered to S1 and OSM (match_eastern.py), squared to the 4.8 / 7.2 m grids
# where the photographs show straight walls. PG2 follows a tangent circular arc.
POLD={1:(-64.61,1.623,67.2,14.614,-.012),2:(-62.524,-37.806,105.60,14.327,0.),
      3:(22.579,.296,76.8,14.46,.0),4:(-7.825,41.16,105.60,14.721,-.0128),
      5:(-58.764,42.469,29.013,14.639,-.011)}
POLD_TURN=50.4;POLD_RAD=89.875
def po_xy(n,x,y=0.,z=None):
    l,b,L,W,g=POLD[n];u=Axis(PA(l,b),PA.t+g)
    if n!=2 or x<=POLD_TURN:return u(x,y,z)
    theta=(x-POLD_TURN)/POLD_RAD
    return u(POLD_TURN+(POLD_RAD+y)*sin(theta),(POLD_RAD+y)*cos(theta)-POLD_RAD,z)
def po_shape(n):
    l,b,L,W,g=POLD[n]
    xx=([.0]+list(np.linspace(POLD_TURN,L,30))) if n==2 else [0.,L]
    return Polygon([po_xy(n,v,-W/2)for v in xx]+[po_xy(n,v,W/2)for v in xx[::-1]])
YU_COURTS={263922893:'友园青年社区中心 · 7–8 号门厅',263922890:'友园 · 9–10 号门厅',263930546:'友园 · 11–12 号门厅',263930549:'友园 · 13–14 号门厅',263930553:'友园 · 14–15 号门厅',266166378:'友园 · 南区配楼'}
YU_LINKS={263922894:8,263922895:7,263922891:10,263922892:9,263930547:12,263930548:11,263930550:14,263930552:13,263930554:15,263930555:14}
for i,(g,t) in build.items():
    if i in REG:continue
    if i in YU_COURTS or i in YU_LINKS:
        if i in YU_LINKS:
            add(i,'友园 · '+str(YU_LINKS[i])+' 号连廊'+(' A' if i==263930550 else ' B' if i==263930555 else ''),LIFE,3.90,1,'S1 + OSM',EX,desc='连廊高度与窗格估算。')
        elif i==263922893:
            add(i,YU_COURTS[i],LIFE,9.45,2,'U16 U3 OSM S1',OFF,
                desc='友园7–8号楼之间的两层连廊。建筑高度采用 U16，窗格和斜檐按 U3 照片推绘，平屋面的退距、入口进深与室内陈设均为估计。')
        else:
            add(i,YU_COURTS[i],LIFE,7.86,2,'U7 U15 OSM S1' if i==263922890 else 'Y2 + OSM + S1',EX,
                desc='按公开活动照片构建入口与公共空间，陈设和进深为推绘。' if i==263922890 else '按屋顶和轮廓推绘，功能、层数未核实。')
        continue
    n=t.get('name','')
    if '友园' in n or i==266163793:
        num=int(re.search(r'\d+',n)[0])
        lev=7 if num==20 else 6
        if num==7:
            add(i,'友园7号楼',LIFE,19.40,6,'M1 OSM U1 U12 U13 S1 Y2',OFF,desc='U12、U13 同载建筑高度 19.40 米、地上 6 层和坡屋面。模型以 19.40 米为主体参考高，檐口、屋脊相对位置按照片推演。')
        else:
            src='M1 OSM S1 Y2'+(' U2 U6' if num in (13,16,17,18) else ' U2' if num>10 else ' U5 U7 U15' if num>=9 else '')
            desc='按 Y2 航拍、卫星屋面及相邻楼型推绘，层数、立面细部有估计。'
            if num>=9:desc='按航拍窗带及同组楼栋的总建筑面积推估普通层，含连廊或门厅的面积不等于标准层面积。'
            if t.get('building:levels')=='7':desc+='OSM 标注 7 层，模型暂取 6 层并另绘坡顶与局部屋顶构件。'
            if num==6:
                src+=' U14';desc='U14 为友园 6 号楼梦想嘉园启用图文。首层公共区参考照片与墙面平面示意，具体进深、隔断及陈设为推绘。上部宿舍仅表现外部。'
            if num in (19,20):
                src+=' U8';desc='据 SH2026002448 招标计划正文，19 号 6 层、20 号 7 层，门厅 2 层。屋面与立面按影像及相邻楼型推绘。'
            add(i,f'友园{num}号楼',LIFE,round(lev*3.18+.75,2),lev,src,FL if num in (8,19,20) else EX,desc=desc)
    elif '朋园' in n:
        num=int(re.search(r'\d+',n)[0])
        lev=17 if num>5 else 9 if num==5 else 6
        if num>=6:
            add(i,f'朋园{num}号楼',LIFE,round(PGH,2),lev,'P1 P2 P5 P9 • peng2_03/05/32/33',EX,PG_AXES[i].r(0,0,PGL,PGW),
                '以 P2 航拍估计装饰框高，地面照片核对 6、7 号立面。P9 公告的 63.85 米为项目建筑高度。层数与室内位置推绘。')
        else:add(i,f'朋园{num}号楼',LIFE,29.2 if num==5 else 20.,lev,'P3 P7 P8 S1 OSM',OFF,po_shape(num),
                 '原专家公寓。9层，高度据 P7。北面错位条窗依立面摄影，南侧参照航拍。' if num==5 else
                 '学生公寓。P7 记 5 层，基建处 P8 记 5 跃 6 层，按 5 层加局部跃层表现。阳台、楼梯间、窗洞和屋面据设计图、现场摄影及 S1 估绘。')
    elif i in (1456440748,1456440749,1456440747,1456440746):
        add(i,'校史馆建筑群 · '+str(50-i%100),EXTRA,9.37 if i<1456440748 else 8.47,2,
            'H1 G1 S1 • history07/real13–15' if i<1456440748 else 'M1 + S1 + OSM',EX,
            desc='按正面照还原门廊、山墙和展板。背立面与门牌位置估计。' if i<1456440748 else '北侧两处小体量按地图轮廓建模，立面及层数参照邻楼推测。编号为项目内识别使用。')
    elif i==263927460:
        add(i,'通达馆 · 南侧连接体',EXTRA,7.35,2,'S1 S11 OSM',EX,desc='按两翼间的小体量建模。用途、高度及层数均未核实。')
    else:
        special={703847709:'西北角附房',479430618:'试验线附房',266166374:'食堂北侧附房 A',266166373:'食堂北侧附房 B',266166376:'食堂北侧附房 C',266233217:'生活街东端附房'}
        lv=int(t.get('building:levels',2 if g.area>100 and i!=479430618 else 1))
        add(i,special.get(i,'宿舍配套 · '+str(i)[-5:]),EXTRA,round(3.4*lv+.55,2),lv,'OSM',FL if 'building:levels' in t else EX)
def added(k,name,group,xy,l,w,t,h,lv=1,src='M1 + S1'):
    add(k,name,group,h,lv,src,EX,rect(xy,l,w,radians(t)),'影像、校图补绘，位置及尺寸约略。')
RS=Axis((83.53,382.61),radians(-34.2))
RS_DATA=json.loads((ROOT/'source/clinic.json').read_text(encoding='utf8'))
RC=Axis(RS_DATA['origin'],RS_DATA['theta'])
add('X01','仁术馆 · 西侧长楼',EXTRA,7.33,2,'M1 G1 S1 O1 • real55/56',EX,RS.r(-10.441,11.98,9.76,37.8),'红瓦两层，临河一侧的窗位和檐高参考球场照片推断。')
add('X02','仁术馆 · 球场翼',EXTRA,7.33,2,'M1 G1 S1 O1 • real55',EX,RS.r(.5,.0,12.122,11.49),'据球场视角的楼层、瓦顶和立面重新估绘，功能分区未核实。')
ECO=Axis((-504.,205.),radians(43.))
add('X03','惟新馆西 · 蓝顶棚馆',EXTRA,7.2,1,'S1 O1',EX,rect(ECO(-96.274,-48.448),36.68,20.656,radians(-45.2)),'按影像中的蓝色屋顶反推棚馆体量，未核实用途。')
BOAT=Polygon([(-544.236,242.344),(-530.621,242.344),(-524.66,237.462),(-519.667,243.127),(-528.003,249.91),(-544.236,249.91)])
add('X41','世联行赛艇会 · 艇库',SPORT,6.8,2,'M1 S1 B4 • booth04–06',EX,BOAT,'滨河弯折体量、临水平台和浮桥依校图及卫星推定，题字和入口参考揭牌照，内部、层高和器材布局推估。')
add('X43','河湾 · 白色圆棚',EXTRA,7.196,1,'S1 S11 • 2019、2021、2025',EX,circ(ECO(-7.171,39.778),7.373,64),'历年卫星图可辨白色圆形轮廓与近年扇形开口，按伞状构筑物推绘。具体用途和结构待核。')
def eco_add(i,n,h,f,area,desc='卫星影像轮廓标绘，立面与高度估算，用途未详。',src='M1 S1 O1'):
    add('X'+str(i).zfill(2),'同济生态园 · '+n,EXTRA,h,f,src,EX,area,desc)
eco_add(4,'研究楼',8.479,2,ECO.r(-96.647,-2.609,36.371,19.224)|ECO.r(-106.559,14.617,16.311,15.304),'西段附楼和主屋顶按卫星影像，窗、门细节及功能据校图与 B6 推估。','M1 S1 B6')
eco_add(5,'连栋温室',5.374,1,ECO.r(4.338,3.533,28.972,32.255),'S1 可辨认八排屋面，外包约 935 平方米，B6 早期资料为 921 平方米。细部、种植与高程示意。','M1 S1 B6')
eco_add(6,'附房',5.272,1,ECO.r(-45.537,8.267,12.718,12.857))
added('X07','磁浮试验中心 · 附楼',LAB,(-646,437),33,29,41,10.8,2)
added('X08','智联测评场 · 附房',EXTRA,(-743,571),22,11,42,5)
added('X09','轨道交通试验基地 · 站房',LAB,(-365,743),23,14,-2,8,2)
# SG1 and SG2 agree on the three roof lines. The field names are retained.
for key,side,xy,length,width,angle_deg,top in (
    ('X10','北',(-483.4,695.8),30.9,7.4,-.3,4.8),
    ('X11','南',(-483.4,682.7),30.9,7.2,.2,4.8),
    ('X12','西',(-510.9,679.3),33.5,7.45,71.,5.2)):
    add(key,'测评场 · '+side+'侧附房',EXTRA,top,1,'SG1 SG2 SG5 S11 OSM',EX,
        rect(xy,length,width,radians(angle_deg)),
        '2021 和 2025 年两期影像可辨出红色四坡屋面，2019 年同处未见。轮廓含檐口，高度、墙面门窗及使用功能未核实。')
# Keep the small east return with its neighbour. Both roofs contribute to
# the footprint and the placement mask, while retaining the existing ID.
from yard_return import shape as east_yard_roof
REG['X11']['main_roof']=REG['X11']['g']
REG['X11']['g']=REG['X11']['main_roof']|east_yard_roof
REG['X11']['desc']+=' 同一编号另含院落东侧的折线屋面。角部受树遮挡，转角与进深为推绘。'
added('X13','东南场地 · 附馆',EXTRA,(496.7,-438.1),45.6,27.4,55,10.5,2,'S1 O1')
added('X14','东门 · 配套用房',EXTRA,(597.8,-357.4),44.4,13.8,54.6,7.5,2,'S1 O1')
add('X15','东门 · 南侧附房',EXTRA,4.8,1,'SG3 SG4 S11 O1 OSM',EX,
    rect((569.45,-399.92),24.1,24.,radians(56.2)),
    '2025 年影像可见三列深色屋面，亮带相距约 8 米。轮廓含檐下空间，结合相邻屋面和道路定位。临场地一侧按开敞棚廊推绘，墙体、门窗、柱网和高度均为估计。')
added('X16','校史园南侧 · 附房',EXTRA,(375,-586),31,15,-34,5.1)
added('X17','东北区 · 长廊房',EXTRA,(657.657,607.48),36.74,14.61,-86,5.438,1,'S1 S11 O1')
added('X18','东北区 · 附房',EXTRA,(626.026,644.32),14.011,10.84,80.825,4.382,1,'S1 S11 O1')
# X19 retired after a closer look at S1. The pale rectangle belongs to the jumping runway.
added('X20','高尔夫 · 水面练习棚',EXTRA,(-294.624,182.563),19.89,5.1,28.47,3.644,1,'M1 S1 G1 A2 • 水面练习区白色篷顶推测')
add('X21','朋园8号楼 · 社区前厅',LIFE,round(PGK,2),2,'P2 • peng2_32',EX,K_AX.r(0,0,K_E-K_W,K_D),'按竣工图像调整原附房，屋顶西侧局部凹入。')
added('X22','安楼 · 西端百叶翼',TEACH,(-53,160),26,24,-35,15.5,3,'G1 • real65 + S1')
rcw,rcg,rcdepth,rch=RS_DATA['params'][:4]
add('X23','仁术馆 · 校医院急诊入口',EXTRA,round(rch+.49,2),3,'M1 G1 S1 O1 • real55/56','立面斜照拟合',
    RC.r(rcw*.5,rcdepth*.5,rcw,rcdepth)|RC.r(rcw-2.382,-1.431,4.764,2.919),
    '独立楼位置参考球场、八步路与相邻红砖长楼关系，南侧立面按 22 个点估绘。未核对内部。')
eco_add(24,'西岸小屋',4.22,1,ECO.r(-151.136,45.577,9.792,9.676))
eco_add(25,'临河小屋',4.42,1,ECO.r(-133.162,-4.561,12.631,9.992),'浅蓝矩形依 S1、O1 估作低矮体量。性质与高度待核。')
eco_add(26,'西侧附房',4.02,1,ECO.r(-108.906,39.784,8.884,4.277)|ECO.r(-105.807,43.238,2.686,7.192))
eco_add(27,'温室配房',4.62,1,ECO.r(-21.157,-16.32,18.582,7.937))
eco_add(28,'连栋温室西侧附房',4.59,1,ECO.r(-21.522,-4.481,18.921,9.722),'一组红、浅灰、炭灰色屋面的低体量，称谓为分区说明。')
eco_add(29,'沿河温室',4.822,1,ECO.r(-41.979,38.647,11.762,9.81))
eco_add(42,'三翼小屋',4.483,1,union([strip(ECO(-72.416,39.619),ECO(-72.416,39.619-7.183),4.362),strip(ECO(-72.416,39.619),ECO(-78.798,42.904),4.736),strip(ECO(-72.416,39.619),ECO(-66.033,43.681),4.317)]),'可辨三叉形屋面，墙体与开口方向估计。')
added('X30','映霞桥北 · 河畔小屋',EXTRA,(-506.,62.8),21.8,9.1,-25.9,4.36,1,'S1 O1')
added('X31','测评场 · 西角小屋',EXTRA,(-744.7,614.),18.4,10.7,-42.,4.5,1,'S1 O1')
added('X32','轨道试验场 · 西段库房',EXTRA,(-605.6,741.35),21.8,13.49,-2.4,7.02,1,'S1 O1')
added('X33','测评场 · 辅助用房',EXTRA,(-532.3,684.5),26.8,7.71,65.3,4.14,1,'S1 O1')
added('X34','东北区 · 配套用房',EXTRA,(634.447,592.672),36.6,6.3,-86,4.2,1,'S1 S11 O1')
added('X35','东南场地 · 设备房',EXTRA,(481.6,-410.6),15.1,14.6,57,5.22,1,'S1 O1')
added('X36','东南场地 · 棚廊',EXTRA,(524.8,-424.9),43.,7.55,-33.9,5.66,1,'S1 O1')
added('X37','友园南区 · 长棚',EXTRA,(218.2,206.2),40.6,7.83,-30.7,3.65,1,'S1 O1')
for no,title,offset in [('X38','共享',11.),('X39','悦享',27.),('X40','韵享',43.)]:
    added(no,title+'济忆屋',EXTRA,Axis((113.,273.1),radians(10.19))(offset,-9.45),7.19,3.98,10.19,3.037,1,'G1 J1 JY1–JY3 S1')
    REG[no]['desc']='保留原有场地范围。按 2025 至 2026 年活动照片推绘公共立面和树池，屋名顺序、开间、檐高及树位为估计。'
added('X44','春归桥 · 砖红小亭',EXTRA,(522.097,328.173),4.838,3.673,5.742,3.751,1,'U4 S1')
added('X45','慈湖东岸 · 砖红小亭',EXTRA,(613.359,448.534),4.822,3.684,-43.484,3.747,1,'U4 S1')
for k in ['X44','X45']:
    REG[k]['desc']='仅按公开图文表现桥附近的小亭外观。位置、朝向和尺度为景观估计。'
added('X46','东北区 · 深色短棚',EXTRA,(661.496,552.734),16.22,6.482,-86.78,3.553,1,'S1 S11')
REG['X46']['desc']='2019、2021、2025 年不同影像均有矩形深色顶。按一层短棚估绘，用途未核实。'
add('X47','友园 · 19–20 号门厅',LIFE,7.31,2,'U8 S1 S11',FL,Axis((541.65,603.),radians(-12.37)).r(-16.363,.212,18.795,19.713),'U8 明示门厅为 2 层。两栋之间的低屋面按多期卫星影像定位，入口形式估计。')
REG['X02']['g']=REG['X02']['g']-REG['X01']['g']
REG[266167562]['evidence']+=' AN1–5'
REG[266167562]['desc']='A106 用 2022 年照片，A216 用 2021 年照片。两间教室在楼内的位置、联系走廊、座位数和遮挡部分为推绘，屏幕课件为自制。'
for i in (263922904,263922903,'X22'):
    REG[i]['evidence']+=' AN5'
ap=REG[266167562]['g']
cut=rect((-64,173),50,65,radians(-35))
_old_a=ap-cut
_c,_l,_w,_t=extent(_old_a.simplify(.42))
_a_axis=Axis(_c,_t)
cut=_a_axis.r(-57.599,0,40.147,46.)
REG['X22']['g']=safe(ap.intersection(cut))
REG['X22']['desc']='安楼西侧低翼，从安楼原轮廓切分。高位照片反算约15.5米，底层经营与实践空间分布概化。'
REG['X22']['evidence']='G1 • real63/65 + S1 + J2 J3'
REG[266167562]['g']=ap-cut
TEACH_IDS=(266167562,263922904,263922903,266169310,368398620,266160342,263922908,263922907)
BASE_SHAPES={i:REG[i]['g'] for i in TEACH_IDS}
def teaching_frame(i):
    if i==266167562:return _a_axis
    c,l,w,t=extent(BASE_SHAPES[i].simplify(.42))
    return Axis(c,t if t<0 else t-pi/2)
REG[7099861]['evidence']+=' JT1 JT3'
for i in TEACH_IDS:
    REG[i]['evidence']+=' JT1–3 Y2 S1'
for i,h in zip(TEACH_IDS[3:],(18.1,18.18,18.22,18.29,17.87)):
    r=REG[i]
    r['levels']=4
    r['method']='影像推算'
    r['h']=h
    r['desc']='按 S1、Y2 及 JT1–3 核对屋顶和外窗，用四层近似主翼。室内参照 G1 局部照片，尺寸与位置由屋顶天窗和楼体估算。'
    r['evidence']+=' AN5'
REG[263922904]['desc']='按 AN5、JT1 和 S1 估计凹进平台、连廊与两排屋面构件。构件用途未核。'
REG[263922903]['desc']='按 AN5 和 S1 补两处凹井、西端架空檐和屋顶外机。入口、天井深度及侧壁推绘。'
REG[266169310]['desc']+=' 东段三座阶梯教室为独立低翼，顶高约 13 米。'
REG[266160342]['desc']+=' 卫星图和两幅斜照中，复南楼东侧另见两座阶梯教室及架空连接，已补入。'
REG[263922907]['desc']+=' 依 G1/39 还原 34 块展板、隔离带与布幕，头像剪影化，遮布内物件无从确认。'
REG[263922908]['desc']+=' 按斜拍与卫星轮廓拆分东端低翼。'
REG['X22']['evidence']+=' AN5 AN6 JT1 JT2'
REG['X22']['desc']='西端低翼据屋顶和立面折线拆分。观景平台及餐厅入口参照 AN6、G1、J2，店内布局、家具和后场按照片局部推绘。'
# Visible F wing not included in the principal OSM outline. Keep the old
# datum for the calibrated atrium and register the extension as part of F.
fa=teaching_frame(266160342)
REG[266160342]['g']=safe(BASE_SHAPES[266160342]|fa.r(38.13,-20.48,50.14,10.544)|fa.r(25.08,-33.261,16.876,18.68)|fa.r(48.47,-33.054,16.913,18.68))
def body(i):
    a=REG[i]
    return Body(a['name'],a['group'],{'编号':str(i),'主体高度 m':a['h'],'分层参考':a['levels'],'高度依据':a['method'],'参考':a['evidence'],'备注':a['desc']})
def record():
    rows=[]
    for k,r in REG.items():
        g=r['g'];c=r.get('main_roof',g).centroid
        rows.append(dict(id=str(k),name=r['name'],group=r['group'],east_m=round(c.x,1),north_m=round(c.y,1),height_m=r['h'],floors=r['levels'],basis=r['method'],sources=r['evidence'],remarks=r['desc']))
    output=ROOT/'output'
    with open(output/'楼宇索引.csv','w',newline='',encoding='utf-8-sig') as f:
        w=csv.writer(f);w.writerow(['数据编号','建筑','分组','局部东向/m','局部北向/m','主体高度参考/m','分层参考（0为构筑物）','高度依据','资料编号','备注'])
        w.writerows(list(a.values()) for a in rows)
    (ROOT/'work/register.json').write_text(json.dumps(rows,indent=1,ensure_ascii=False),encoding='utf8')
    print('Registered',len(REG),'buildings and structures',flush=True)
if __name__=='__main__': record()
