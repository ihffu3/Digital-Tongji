# 数据、素材与署名

本项目是独立的校园空间重建练习，与同济大学无隶属或官方发布关系。校名、楼名和现场标识用于说明所描绘的地点。各项外部数据、软件和素材分别受原许可约束。

## 地理数据

[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/)

[校界、道路、水体和建筑基底](data/geo/jiading.osm)取自 OpenStreetMap。保留几何所需的节点、路径、关系和部分标签，移除编辑者、联系方式等无关字段。项目对轮廓、位置、用途、层数和高度做了部分修正。地图、网页沙盘、Blender 模型及效果图中的相关空间数据均基于这些来源。

[近邻](data/geo/nearby.local.geojson)和[远景](data/geo/skyline.local.geojson)使用 [Overture Maps Foundation · Buildings](https://docs.overturemaps.org/attribution/#buildings) 的 2026-11-18.0 数据。提取时按范围筛选，转为以东经 121.20945°、北纬 31.28652° 为原点的局部米制坐标，X 向东，Y 向北。文件虽采用 GeoJSON 结构，坐标已转换，逆变换见 [geo.py](source/geo.py) 的 `ll`。场景中另做了简化、去重和估高。

本次筛选的 4,479 条周边记录中，674 条几何源于 OpenStreetMap，3,805 条源于 Qian Shi 等的 [A First High-quality Vector Data of Buildings in East Asian Countries Based on a Comprehensive Large-scale Mapping Framework](https://doi.org/10.5281/zenodo.8174931)（2023，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。逐条来源和版本保存在文件属性中。

经整理的衍生地理数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。[数据文件](data/geo/)和[建模源码](source/)随项目提供，可用来查看原点、要素编号、几何处理、楼宇登记及估算方式。分发相关作品时请保留地图署名、数据库来源及各自的许可说明。

## 表面与环境光

[Poly Haven](https://polyhaven.com/) 依据 [CC0](https://polyhaven.com/license) 提供下列资源。[ref/cc0](ref/cc0/) 收录 12 组 1K 颜色、置换和粗糙度贴图，以及 2 张 4K HDR 环境图。模型使用了缩放、混色与程序化材质。

| 用途 | 素材页 |
| --- | --- |
| 路面与铺地 | [Clean Asphalt](https://polyhaven.com/a/clean_asphalt) · [Concrete Panels](https://polyhaven.com/a/concrete_panels) · [Concrete Pavement 03](https://polyhaven.com/a/concrete_pavement_03) · [Concrete Pavers 02](https://polyhaven.com/a/concrete_pavers_02) |
| 砖瓦与石材 | [Clay Roof Tiles 03](https://polyhaven.com/a/clay_roof_tiles_03) · [Granite Tile 02](https://polyhaven.com/a/granite_tile_02) · [Granite Wall](https://polyhaven.com/a/granite_wall) · [Red Brick 03](https://polyhaven.com/a/red_brick_03) · [Rock Face](https://polyhaven.com/a/rock_face) |
| 植被与地面 | [Leafy Grass](https://polyhaven.com/a/leafy_grass) · [Tree Bark 03](https://polyhaven.com/a/tree_bark_03) · [Brown Mud Dry](https://polyhaven.com/a/brown_mud_dry) |
| 环境光 | [Kloofendal 38d Partly Cloudy Puresky](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky) · [Wasteland Clouds Puresky](https://polyhaven.com/a/wasteland_clouds_puresky) |

## 软件与参考资料

- 网页内嵌 [Three.js](https://threejs.org/) 0.187.0。随附 [MIT 许可全文](output/导览资源/three-LICENSE.txt)。
- [Blender](https://www.blender.org/about/license/) 与 [Shapely](https://pypi.org/project/shapely/2.1.2/) 在本地重建时下载。开发与测试工具的版本见 [package-lock.json](tools/guide-dev/package-lock.json)。
- 用于交叉核对的校方图文、建筑摄影、规划图及 [Esri / Vantor 历史影像](https://livingatlas.arcgis.com/wayback/) 的出处见[资料索引](source/references.tsv)。仓库不分发这些原片、地图切片或文档。首页和图集均为模型渲染画面。
- 本仓库未另行选定原创代码和原创美术部分的通用授权。上述外部数据与软件的许可只适用于对应部分。
