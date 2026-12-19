"""Small Jiading gazetteer. Resolve pronunciations at build time only.
The readings are specific to these campus names (e.g. 世联行, 三重门, 音乐厅).
"""
import unicodedata

READINGS="""
ai=爱 an=安岸暗 ba=八吧 bai=白百 ban=办板 bao=包报 bei=北备 bi=臂
biao=标 bo=博播 bu=不步部 cai=才材菜采 can=餐 cao=操曹 ce=侧测 ceng=层
chang=场长 chao=超 che=车 cheng=城承橙程诚 chi=池翅 chong=重 chu=处雏 chuan=传船
chuang=创窗 chun=春 ci=慈磁 da=大达 dai=带待 dao=岛道 de=德 di=地第递
dian=电 diao=雕 die=蝶 ding=定顶 dong=东动栋洞 du=度读 duan=段短端 dui=队
duo=多 e=鹅 er=二尔迩 fan=翻 fang=房方防 fei=啡 fen=分粉 feng=峰蜂风
fu=复夫扶服浮辅附 gang=钢 gao=告高 ge=割格 geng=耕 gong=公共功工 gu=谷 guan=观馆
guang=光广 gui=归柜轨 guo=国 hai=害海 hang=航行 hao=号 he=和河禾 hei=黑
hong=红 hou=后 hu=湖蝴 hua=划化华花 huan=环 huang=黄 hui=会回徽慧 huo=活
ji=基季急技机济激脊集 jia=嘉夹架驾 jian=件健建践键间 jiang=桨讲 jiao=交教角 jie=接节街阶 jing=井径景晶经镜 jiu=九究
ju=剧局 ka=咖 kai=开 kan=看瞰 ke=科 ken=肯 kong=控空 kou=口
ku=库 kuai=快 kui=葵 lan=篮蓝览 lang=廊 lao=劳老 lei=肋 li=李礼立
lian=帘练联连 liang=梁 liao=料 lie=列 lin=临林 liu=六 long=龙 lou=楼
lu=芦路 luo=落 lv=氯绿 mai=脉 man=满 mao=毛 mei=媒 men=门
meng=梦 mi=蜜 mian=面 miao=苗 ming=名明 mo=模 mu=木 na=钠
nan=南 neng=能 ni=拟 nian=年 niao=鸟 ning=宁 pai=拍排 pan=畔盘蟠
pang=乓 pao=跑 pei=配 peng=朋棚 ping=乒屏平瓶评 po=坡 pu=圃谱 qi=七启器旗汽畦
qian=前 qiang=墙 qiao=桥 qie=切 qin=琴 qing=倾清青 qiu=球秋 qu=区曲
quan=全 que=榷 qun=群裙 ren=人仁 ri=日 rong=绒 ru=入 ruan=软
rui=蕊 sai=赛 san=三 se=色 shan=山 she=社舍设 shen=深身 sheng=生
shi=世事十史实室市式湿石试食驶 shu=书叔术束树菽输 shuang=双 shui=水 si=四 su=塑宿速 tai=台太态 tan=坛
tang=堂塘 tao=套桃陶 ti=体梯题 tian=天田 ting=亭厅庭艇 tong=同通铜 tu=图 tuan=团
tuo=拓 wai=外 wan=湾 wang=望网 wei=位味惟纬苇 wen=文温纹 wo=窝 wu=五务吴屋无物
xi=习息西 xia=下夏霞 xian=线 xiang=享向想翔 xiao=小校 xie=协斜械 xin=信心新 xing=形星
xiu=休 xuan=悬旋 xue=学 xun=训 yan=檐沿研验 yang=仰央样漾阳 ye=业叶 yi=一医忆椅翼艺驿
yin=荫音 ying=影映樱迎 yong=泳用 you=友幼游邮 yu=与玉羽育 yuan=园圆源苑远院 yue=乐悦越阅 yun=运韵
zai=灾 zhan=展栈站 zhen=振真臻诊震 zheng=政正 zhi=制智植致 zhong=中种 zhou=舟 zhu=主助柱竹筑
zhuan=砖 zhun=准 zi=子字自 zu=组
"""
PINYIN={c:syllable for token in READINGS.split() for syllable,letters in [token.split('=')] for c in letters}

# Each tuple gives a search intent, the corresponding place and a useful
# camera. Keep these explicit: e.g. the post office occupies a street unit,
# not the whole street, and the swimming hall is part of the sports centre.
INTENTS=[
    ('0',138,'嘉图 jt jiatu 图书馆 tsg tushuguan 借书 jieshu 还书 huanshu 自习 zixi 阅览室'),
    ('26',499,'宁远馆 nyg ningyuanguan 汽车学院 汽车与能源学院 caee auto'),
    ('42',330,'快递 kuaidi kd 取快递 qukuaidi 取件 qujian 寄件 jijian 寄快递 菜鸟 菜鸟驿站 cainiao cnyz'),
    ('36',342,'食堂 shitang st 吃饭 chifan 就餐 用餐 一食堂 yishitang 春禾苑'),
    ('38',336,'食堂 shitang st 吃饭 chifan 就餐 用餐 二食堂 ershitang 秋谷苑'),
    ('39',256,'食堂 shitang st 吃饭 chifan 就餐 用餐 朋园食堂 夏菽苑'),
    ('37',347,'食堂 shitang st 吃饭 chifan 就餐 用餐 西北风味 清真'),
    ('41',39,'邮局 youju yj 邮政 明信片 mingxinpian 寄信 jixin 邮票 同济邮局'),
    ('98',268,'校医院 xiaoyiyuan xyy 医院 yiyuan 看病 kanbing 就医 jiuyi 医务室 挂号 仁术馆 rsg'),
    ('34',202,'游泳 youyong 游泳馆 youyongguan yyg 泳池 泳馆 标准池'),
    ('34',216,'健身 健身房 jianshen jianshenfang'),
    ('34',208,'篮球 篮球馆 lanqiu'),
    ('34',212,'羽毛球 yumaoqiu'),
    ('34',211,'乒乓球 pingpangqiu'),
    ('20',76,'咖啡 咖啡馆 kafei 艺嘉咖啡'),
    ('41',556,'咖啡 咖啡馆 kafei 邮局咖啡'),
    ('you',10,'宿舍 sushe 住宿 友园宿舍'),
    ('peng',32,'宿舍 sushe 住宿 朋园宿舍'),
    ('track',213,'跑步 paobu 操场 跑道 田径场'),
    ('courts',228,'跑步 paobu 操场 南操场'),
    ('entry',17,'校门 大门 南门 nanmen 正门'),
    ('rail',224,'磁浮 磁悬浮 cifu'),
]

def spell(text):
    tokens=[]
    for char in unicodedata.normalize('NFKC',text).lower():
        if char in PINYIN:tokens.append(PINYIN[char])
        elif char.isascii() and char.isalnum():tokens.append(char)
        elif '\u3400'<=char<='\u9fff':raise ValueError(f'请补充校名用字的读音 {char} ({text})')
    return ''.join(tokens),''.join(t[0] for t in tokens)

def search_index(places,views):
    for p in places.values():
        terms=[]
        name=p['name']
        parts=[name,*name.split('·'),p.get('tag') or '',*(p.get('alias') or '').split()]
        for part in parts:
            terms.extend(term for term in spell(part) if len(term)>=2)
        p['py']=list(dict.fromkeys(terms))
    for site,frame,_ in INTENTS:
        if site not in places or str(frame) not in views:raise ValueError((site,frame))
    return INTENTS
