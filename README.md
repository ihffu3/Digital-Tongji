<div align="center">

# 数字同济 · 嘉定校区

**DIGITAL TONGJI　/　JIADING CAMPUS**

从济海上空落到湖边，沿蝴蝶桥走进图书馆，再靠近一朵樱花。

[**下载离线沙盘**](https://github.com/ihffu3/Digital-Tongji/archive/refs/heads/main.zip)&nbsp; · &nbsp;[使用说明](三维校园使用说明.md)&nbsp; · &nbsp;[浏览图集](output/图集)

[![从济海上空望向图书馆、校前区和教学楼群。由嘉定校区三维模型渲染](docs/jiading.jpg)](docs/jiading.jpg)

**144**&nbsp;项建筑与构筑物　　**173**&nbsp;个地点<br>
**478**&nbsp;个固定视角　　**161**&nbsp;项资料

[精度说明](output/建模说明.md)&nbsp; · &nbsp;[重建模型](#重建模型)&nbsp; · &nbsp;[版本记录](CHANGELOG.md)

</div>

## 三十秒上手

1. 下载上方 ZIP，**完整解压**到同一个目录。
2. 双击根目录下的 **打开三维校园.html**，使用支持 WebGL 2 的现代浏览器。实时沙盘、地图、楼宇名录和图集都能离线使用。
3. 按 <kbd>/</kbd>，输入 **026** 跳到蝴蝶桥。滚轮靠近桥面，按 <kbd>F</kbd> 切换自由视角。想看花蕊和翅脉，直接搜 **389**。

> 下载包约 500 MiB，解压后约 600 MiB，含网页所需的模型、缩略图、渲染图和重建输入。单独保存 HTML 会缺少资源。只有查看外部资料和首次准备建模工具需要联网。

<details>
<summary>用 Git 下载最新版本</summary>

```sh
git clone --depth 1 https://github.com/ihffu3/Digital-Tongji.git
```

</details>

[![实时沙盘中的蝴蝶桥，斜阳照亮了桥面，木栈道旁可以看到水中倒影和两名行人。画面保留浏览器内的视角和光照按钮](docs/sandbox.jpg)](docs/sandbox.jpg)

**在浏览器里看夕阳**　上图直接截自离线沙盘。打开 **026**，选右上角的「斜阳」，沿着栈道走几步，看桥拱的倒影随视线变化。再去 **202** 的泳池边看水面和尽头的玻璃，或在 **414** 切换到「暮色」，抬头看环廊亮灯。

## 十八个观察点

点击图片看大图，也可以在沙盘中搜索编号，离开固定机位继续探索。以下都是场景渲染。

| [![蝴蝶桥和临水步道](output/导览资源/thumb/026.jpg)](output/图集/026.jpg) | [![德楼橙色阶梯教室和连廊](output/导览资源/thumb/368.jpg)](output/图集/368.jpg) | [![图书馆木色中庭和电子阅览区](output/导览资源/thumb/144.jpg)](output/图集/144.jpg) |
| :---: | :---: | :---: |
| **026**　蝴蝶桥 | **368**　德楼 | **144**　嘉图阅览区 |
| [![从材料学院广场看德才馆的石翼和横向窗带](output/导览资源/thumb/421.jpg)](output/图集/421.jpg) | [![中央大道上的交通标线与玻璃连廊](output/导览资源/thumb/414.jpg)](output/图集/414.jpg) | [![通达馆的西侧转角门廊和横向格栅](output/导览资源/thumb/433.jpg)](output/图集/433.jpg) |
| **421**　德才馆 | **414**　仰望星空 | **433**　通达馆 |
| [![游泳馆标准池及其弧形屋盖](output/导览资源/thumb/202.jpg)](output/图集/202.jpg) | [![集翔苑水面的天鹅幼鸟](output/导览资源/thumb/381.jpg)](output/图集/381.jpg) | [![樱花上的蜜蜂、翅脉和花粉](output/导览资源/thumb/389.jpg)](output/图集/389.jpg) |
| **202**　游泳馆 | **381**　雏鸟绒毛 | **389**　樱花与蜜蜂 |
| [![从入口门牌下仰望朋园两栋塔楼](output/导览资源/thumb/437.jpg)](output/图集/437.jpg) | [![七号楼迎新处上方的蓝色顶棚与六边形灯](output/导览资源/thumb/441.jpg)](output/图集/441.jpg) | [![红砖阳台上晾着的衣服和金属衣架](output/导览资源/thumb/445.jpg)](output/图集/445.jpg) |
| **437**　朋园七号楼 | **441**　迎新处 | **445**　宿舍阳台 |
| [![开物馆东门、竖排院名与右侧倾斜的石肋](output/导览资源/thumb/449.jpg)](output/图集/449.jpg) | [![开物馆中庭上方的连桥、灯笼和右侧院史墙](output/导览资源/thumb/451.jpg)](output/图集/451.jpg) | [![开物书吧木桌、彩旗、书架与吧台](output/导览资源/thumb/459.jpg)](output/图集/459.jpg) |
| **449**　开物馆东门 | **451**　中庭连桥 | **459**　开物书吧 |
| [![智信馆玻璃体跨过入口，低层裙楼沿街转折](output/导览资源/thumb/165.jpg)](output/图集/165.jpg) | [![共享大厅的蓝色迎新屏和四张红桌](output/导览资源/thumb/466.jpg)](output/图集/466.jpg) | [![站在讲台回望蓝绿色翻板椅和木吊顶](output/导览资源/thumb/472.jpg)](output/图集/472.jpg) |
| **165**　智信馆 | **466**　迎新大厅 | **472**　117 报告厅 |

**站上智信馆的讲台**　从 [463 玻璃悬挑](output/图集/463.jpg) 绕过 [465 院牌](output/图集/465.jpg)，进大厅看迎新桌上的 [470 资料牌](output/图集/470.jpg)。再到报告厅，沿 [474 翻板椅](output/图集/474.jpg) 侧面的过道走到第一排，抬头看 [475 木吊顶](output/图集/475.jpg) 的灯槽。[五组照片对照](output/建模说明.md#智信馆的悬挑和迎新大厅)记录了楼体和门厅的估算过程。

**穿过开物馆**　从 [450 北翼](output/图集/450.jpg) 走近东门，石肋从左到右逐渐立直。到 [451 中庭](output/图集/451.jpg) 抬头看连桥，再从 [452](output/图集/452.jpg) 回望玻璃门。走到 [456 院史墙](output/图集/456.jpg) 前能看到齿轮浮雕。[四个实拍角度](output/建模说明.md#从两侧看开物馆的中庭)记录了这条路线的复原依据。

**从草坪到门厅**　站在 [438 六号楼南面](output/图集/438.jpg)，顺着红色立柱往上看。在 [437 七号楼](output/图集/437.jpg) 找到扶梯，切到 [441 迎新处](output/图集/441.jpg)，抬头能看见三联六边形吊灯。[两张地面照片](output/建模说明.md#从草坪到门厅的朋园实拍对照)帮助确定了立柱和门洞的位置。

**从窗带到晶格**　从 [422 西端石翼](output/图集/422.jpg) 沿横窗找到德才馆入口，穿过 [426 门厅](output/图集/426.jpg)，走近 [428 展柜](output/图集/428.jpg) 里的氯化钠晶格。再去 [435 通达馆](output/图集/435.jpg) 看门柱题字。想知道入口方向和高度如何确定，可以对照[两座学院楼的六个实拍机位](output/建模说明.md#德才馆与通达馆的实拍对照)。

**同一座连廊，三个角度**　从 [418 地面星纹](output/图集/418.jpg) 仰看 [413 星环](output/图集/413.jpg)，切到 [415 环岛上空](output/图集/415.jpg) 俯望花坛。[三张照片](output/建模说明.md#从三张照片重建仰望星空)帮助估计了天井的开口和廊体高度。

**课间的校园**　在「选择视角」里找「校园生活」，从 [401 栋梁桥](output/图集/401.jpg) 走到 [407 田径场](output/图集/407.jpg)，再去 [411 嘉图](output/图集/411.jpg) 看自习的同学。按 <kbd>B</kbd> 点选人物，试试让身后的校园虚化。

## 自由探索

先点击三维画面获得键盘焦点。环绕与自由共用一套随观察距离变化的移动速度。

| 想做什么 | 操作 |
| --- | --- |
| 环绕、平移、靠近 | 左键拖动、右键拖动、滚轮或双击目标 |
| 飞到别处 | <kbd>F</kbd> 切换模式，<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> 平移，<kbd>Q</kbd> 下降，<kbd>E</kbd> 上升 |
| 放慢或加速 | 自由模式按住 <kbd>C</kbd> 慢移，按住 <kbd>Shift</kbd> 加速 |
| 给近景对焦 | 按 <kbd>B</kbd> 点选主体，或按回车对焦中心。再按 <kbd>B</kbd> 恢复全景清晰 |
| 移动光影 | 在日景或斜阳下打开「图层与剖切」，调节太阳方位与高度角 |
| 查看内部 | 切换白模、单独显示选中楼宇，或拖动水平剖切面 |
| 找回视角 | <kbd>Home</kbd> 返回全校，<kbd>/</kbd> 搜索，<kbd>?</kbd> 查看帮助 |

**室内近看**　在「图层与剖切」中将画质设为「高清」，按 <kbd>/</kbd> 找到下图的机位。靠近椅背或桌沿，等镜头停稳，观察杯底、扶手和座垫边缘的阴影。

| [![实时沙盘中的德才馆报告厅，蓝色织物椅背和木扶手](docs/seats.jpg)](docs/seats.jpg) | [![实时沙盘中的开物书吧，杯碟、木桌和柜台](docs/coffee.jpg)](docs/coffee.jpg) |
| :---: | :---: |
| **431**　报告厅 · 实时截图 | **461**　开物书吧 · 实时截图 |

## 重建模型

只浏览沙盘可以跳过此节。要编辑场景或用 Cycles 精细查看当前构图，可以在 Windows x64 的项目根目录打开 PowerShell，运行下面的命令。

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\rebuild.ps1
```

[重建脚本](scripts/rebuild.ps1)将 Blender 4.5.17 LTS 便携版和 Shapely 2.1.2 下载到项目内，核对 SHA-256 后解包。它先生成场景，再重新打开结果核对网格、楼宇和贴图。请预留数 GB 磁盘空间。已有同名模型时脚本会停止，更新版本请使用干净副本。

| 入口 | 用途 |
| --- | --- |
| `打开三维校园.html` | 直接进入离线实时沙盘 |
| `打开三维校园.cmd` | 重建后启用本机精细查看，浏览器选好角度再按需渲染 |
| `打开嘉定校区.cmd` | 重建后打开 Blender，按 <kbd>N</kbd> 展开「嘉定」面板 |
| `output/同济大学嘉定校区.blend` | 脚本生成的可编辑主场景，包含打包材质与相机 |

<details>
<summary>从源码重新导出网页模型</summary>

发布包已有网页资源。需要改模型、相机或着色器时，另备 Node.js 和 npm，下面的命令从现有主场景重新导出网页和地点索引。

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\rebuild.ps1 -ViewerOnly
```

从全新副本一次性重建模型和网页，用 `-WithViewer` 替代 `-ViewerOnly`。脚本按锁文件在 `tools/guide-dev` 重装依赖，会更新 `output` 下的网页、模型分块和缩略图。已有图集大图会保留，如要更换构图，需要另行渲染相应照片。

导出器按 `source/material_slots.json` 和 `source/prototype_slots.json` 分配编号，使未受影响的模型分块保持稳定。添加材质或实例原型后，先检查导出结果，再将 `work` 下对应的两份编号表同步回 `source`。保留旧编号，避免重排已有条目。

</details>

## 模型与现实的距离

校界、路网、水体和建筑基底来自公开地图，结合校方图文、卫星影像和不同时期的照片交叉核对。嘉图、游泳馆、教学楼和部分生活空间有专门建模。近景的花期、动物、人物与照明属于场景设计。

144 项登记包含附属构筑物。14 项高度取自公开资料，其余包含楼层、照片和体量估计。146 个室内视角集中于代表性空间，多个机位可能位于同一房间。部分场景展示不同年份的状态，校外只保留远景体量。请勿用作测绘、工程或通行依据。

[楼宇索引](output/楼宇索引.csv) · [建模源码](source/) · [实时查看器](source/explore/) · [资料索引](source/references.tsv) · [地理数据](data/geo/) · [素材与许可](THIRD_PARTY.md)

本项目为独立的非官方重建。地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，另含 [Overture Maps](https://docs.overturemaps.org/attribution/#buildings) 与 [Shi 等的东亚建筑数据](https://doi.org/10.5281/zenodo.8174931)。材质及环境光来自 [Poly Haven](https://polyhaven.com/)。
