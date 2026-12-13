"""Courtyard and footpath reference shapes. Independent from Blender API.
Cihu spans the apparent site outline in OSM and is off campus according to G1.
The public path is modeled to the water, with a separate label.
"""
from catalog import *
p3=Axis((523.,-102.),radians(-34))
valley=Axis(po_xy(3,40.512,-17.155),PA.t+pi)
valley_floor=valley.r(0,0,34.5,19.42)
valley_apron=valley.r(0,0,37.62,21.87)
valley_studio=valley.r(0.,-16.412,32.682,13.672)
flowers=Axis((282.57,-194.41),radians(-1.7))
yard=flowers.r(0,0,48.8,30.86)
pergola_axis=Axis((256.77,-176.9),radians(92.06))
colonnade=pergola_axis.r(0,0,27.38,4.25)
garden_entry=LineString([pergola_axis(-13.4,0), (245.,-204.5)]).buffer(1.174)
west_park=LineString([(370.,-102.),(378.2,-108.2),(393.5,-113.6),(400.,-120.4),(399.,-130.5),
                      (390.6,-143.9),(387.1,-155.9),(393.,-167.2),(402.3,-171.7),(411.2,-173.),
                      (418.3,-180.4),(421.4,-190.5),(417.,-197.6),(408.7,-205.)])
# Shore and island outlines interpreted from S1. Small outer platforms are separately modelled.
ci_island=Polygon([(526,414),(533,421),(542,423),(553,418),(559,410),(554,398),(548,393),
                   (541,390),(534,390),(530,400),(527,407)])
ci_east=Polygon([(568.5,419),(575,428),(584,426),(592,420),(588,411),(581,405),(573,409)])
ci_pond=Polygon([(508,346),(508,341),(497,337),(491,341),(488,348),(493,353),(502,351)])
ci_bay=Polygon([(450,401),(452,411),(457,414),(464,410),(463,398),(458,391),(452,394)])
ci_land=union([ci_bay,ci_island,ci_east,ci_pond]).buffer(3.32).buffer(-2.59)
ciwalks=[
    [(546,456),(546,448),(536.5,440.2),(543.42,431.4),(536.95,420.2),(537.9,409.2)],
    [(538.6,407.3),(550.1,409.1),(557.1,413.2),(563.9,423.6),(578.6,422.6),(584.2,419.4),(599.66,423.7),(603.51,420.51)],
    [(446.25,402.5),(452.3,403.5),(457.6,403.2)],
    [(421.3,312.6),(432.91,328.5),(441.8,347.4),(440.8,359.8),(440.1,371.1),(445.95,389.12),(446.25,402.5),(450.,415.56),(462.7,430.4),(485.,439.4),(502.0,444.49),(510.3,457.2)],
    [(520.67,459.4),(535.74,457.25),(546.,456.),(559.,457.03),(571.,457.5),(582.55,456.7),(594.1,454.38),(608.27,449.17),(610.391,451.078)]]
ci_path=union(LineString(ps).buffer(1.625,quad_segs=2) for ps in ciwalks)
ci_arbor=Axis((537.1,404.7),radians(41.6))
ci_platform=ci_arbor.r(0,0,12.7,13.2)
ci_landing=circ((495.4,380.3),8.3)
ci_adjoining=union([ci_path,ci_platform,circ((457.55,403.5),3.4),circ((583.7,419.6),3.3),
              circ((559.,454.3),3.),circ((571.,454.3),3.),circ((582.6,454.),3.)])
reserved=union([valley_apron.buffer(.39),colonnade,west_park.buffer(1.872),yard.buffer(.43),
            garden_entry,ci_adjoining.buffer(.49)])
gym_axis=Axis((171.,618.),radians(-2.05))
gym_steps=Axis((177.2,557.94),radians(12.3))
gym_face=Polygon([(142,537),(177,534),(212,530.35),(230,534),(229,557),(212,564),(204,594),(145,592),(142,576),(133,558)])
gym_terrace=Polygon([(140.,677.),(146.,693.),(174.,690.),(208.,709.),(233.,709.),(227.,677.),(210.,665.),(144.,665.)])
reserved=union([reserved,gym_face,gym_terrace,gym_axis.r(52.631,8.1,14.84,136.1)])

# Position and axes from S1 + OSM. Local grid from Y2 roof, level 1 & section.
yj=Axis((285.55,-105.1),radians(-34.4))
yj_pit=yj.r(18.90,-42.,25.2,8.4)
yj_lobby=yj.r(18.90,-35.411,25.2,6.68)
yj_beacon=yj.r(30.481,-28.721,3.71,18.962)
yj_hole=(yj_pit|yj_lobby).convex_hull|yj_beacon
yj_hall=yj.r(12.75,-11.51,32.58,43.74)
wx=Axis((-402.235,105.549),radians(.407))
wx_pit=wx.poly((-74.687,20.541),(-44.374,20.541),(-44.374,32.59),(44.137,32.59),
               (44.137,-32.57),(1.168,-32.57),(-13.682,-42.395),(-33.627,-54.975),(-63.39,-23.195),
               (-82.811,-3.694),(-83.88,-2.37),(-68.493,12.816),(-74.687,12.816))
wx_north=wx.poly((-34.032,28.468),(-29.811,48.1),(-8.111,50.57),(8.031,32.743))
wx_pier=Axis((-298.11,131.039),radians(102.845))
wx_quay=wx_pier.r(0,0,31.84,10.892)
wx_square=(-340.19,157.4)
wx_clear=union([wx_pit.buffer(2.351),wx_north,wx_quay,wx.r(-80.11,14.482,13.227,39.472),
                circ(wx_square,11.492),Polygon([wx_square]+arc(wx_square,26.13,radians(-35.1),radians(47.6),34)),wx.r(-34.421,-55.44,15.689,9.727),strip((-338.,97.841),(-323.72,127.82),4.097),
                strip((-323.72,127.82),(-303.407,144.32),4.114),strip((-309.883,144.),(-296.883,164.274),6.124),
                rect((-323.721,127.821),8.282,9.144),circ((-302.71,161.982),5.22),strip((-320.57,145.161),(-300.411,159.24),5.431),
                strip((-320.,158.),(-310.12,160.),3.36),strip((-303.64,162.06),(-296.017,170.21),4.8)])
# S2/S3 lengths. Pool widths, depths and the position of the 25 m basin are estimates.
pool_main=gym_axis.r(-42.551,-7.218,21.0,50.)
pool_warm=gym_axis.r(-19.519,-5.728,10.0,25.)
all_voids=union([valley_floor,valley_studio,yj_hole,yj_hall,wx_pit,pool_main.buffer(.276,join_style=2),pool_warm.buffer(.276,join_style=2)])
reserved=union([reserved,wx_clear])
reserved=union([reserved,yj.r(0,0,77.78,88.65),yj_pit.buffer(1.5)])


# H1 and G1/13–15. Two larger houses flanking a circular lawn,
# two smaller footprints to the north. Rear details are interpretive.
HISTORY_C=(313.74,-553.91)
houses={}
for i in (1456440746,1456440747,1456440748,1456440749):
    c,_,_,t=extent(REG[i]['g'])
    houses[i]=Axis(c,t+{1456440746:-pi/2,1456440747:pi/2}.get(i,0.))
history_lawn=circ(HISTORY_C,5.51,88)
history_axis=LineString([(313.24,-510.16),(313.4,-530.4),(313.69,-542.96),HISTORY_C])
history_paths=(union([LineString([a(0,-6.1 if i>=1456440748 else -8.24),a(0,-11.),HISTORY_C]).buffer(1.914 if i>=1456440748 else 2.864,quad_segs=5)
                      for i,a in houses.items()]+[circ(HISTORY_C,8.68,88),history_axis.buffer(1.61)]).buffer(1.95).buffer(-1.95)-history_lawn)
reserved=union([reserved,history_lawn,history_paths.buffer(.69),strip((313.71,-536.39),(313.75,-567.73),19.861),
    *[a.r(0.,-10.,19.3,14.571) for a in houses.values()]])


# Campus lab fronts, marked clear in the published overhead photographs.
md_lawn=md.poly((54.,-32.38),(87.23,-32.38),(85.935,-8.48),(80.12,13.19),(75.125,31.403),(54.,31.403))
md_site=md.poly((-53.,-52.2),(-53.,-34.4),(-52.38,-34.4),(-52.38,33.47),(74.051,33.126),
         (82.317,8.22),(87.871,-16.58),(89.935,-39.97),(89.75,-50.37),(83.2,-53.179))
reserved=union([reserved,md_site.buffer(.42),zz.r(0,-.5,98.871,88.383),
               strip(yj(-43.62,-53.14),yj(-35.148,-39.728),7.18,1.937)])

# Survey axes for the five college courts. Coordinates follow the long façades.
zx=Axis((-81.286,291.797),radians(55.041))
dc=Axis((-231.71,355.871),radians(61.612))
ny=Axis((-340.84,467.32),radians(-31.121))
kw=Axis((-184.594,438.041),radians(.598))
td=Axis((-12.694,448.6),radians(-3.417))
golf=Axis((-294.624,182.563),radians(28.47))
college_clear=union([zx.r(9.73,87.98,109.96,18.21),zx.r(-1.623,97.923,27.486,16.658),zx.r(24.15,14.713,93.63,33.673),zx.r(64.059,55.667,10.,51.427),
                    dc.r(2.33,-13.178,80.472,25.74),dc.r(-5.102,28.277,62.335,33.876),
                    ny.r(6.31,-3.725,92.662,9.563),ny.r(54.91,51.834,22.851,67.001),
                    td.r(-6.019,73.533,44.711,18.349),td.r(-4.138,-63.995,33.072,21.191),
                    td.r(-41.509,-3.564,39.43,31.427),td.r(-34.312,3.541,47.578,23.374),
                    strip(td(-34.393,-4.848),td(-65.441,13.112),6.553),
                    kw.r(-14.271,-7.441,31.724,16.074),kw.r(58.49,18.267,12.976,34.572),
                    golf.r(.397,-4.826,30.947,18.926),strip((-352,269),(-300,218),6.9)])
reserved=union([reserved,college_clear])

# Northwest research district, principal axes from measured long edges.
nh=Axis((-275.97,573.595),-.0376578387)
nt=Axis((-134.1,557.012),-.044076)
nx=Axis((-47.9,591.7),-.038579)
eq=Axis((-481.1,608.5),-.862188)
ml=Axis((-698.4,469.9),.7077)
lab_courts=union([nh.r(17.022,-10.074,39.51,22.276),nh.r(61.558,4.496,34.79,15.404),nh.r(-12.571,12.224,22.3,24.977),
                  nh.r(-10.78,91.744,22.713,53.693),nt.r(24.869,-4.683,57.67,9.661),nx.r(41.541,-32.067,80.972,25.133),
                  eq.r(89.54,55.653,34.973,15.826),eq.r(70.953,72.77,18.212,47.782),ml.r(104.732,-13.192,17.218,22.953)])
reserved=union([reserved,lab_courts])

clinic_clear=union([RC.r(5.472,-3.46,21.912,14.78),RC.r(5.137,-10.36,14.332,11.19),RS.r(.7,1.32,27.71,22.261),RS.r(-3.467,18.197,11.561,31.978)])
boat_plaza=Polygon([(-549.,262.),(-535.413,260.19),(-511.194,240.765),(-522.667,231.471),(-543.713,235.28),(-549.,246.621)])
garden_clear=union([ECO.r(-59.129,2.636,15.328,27.52),ECO.r(-91.869,39.614,15.99,17.066),
                    ECO.r(4.338,3.533,35.276,37.114),ECO.r(-42.,38.,18.672,14.1),ECO.r(-92.,-13.,18.,9.)])
reserved=union([reserved,clinic_clear,boat_plaza,garden_clear])
# West-facing approaches to the student centres. S1 and U3, U7.
YU_AX={}
for uid in YU_COURTS:
    yc,yl,yw,yt=extent(REG[uid]['g']);YU_AX[uid]=Axis(yc,yt-pi/2)
ypaving=union(u.r(0.,(-extent(REG[i]['g'])[1]*.5-27.1)/2,11.8 if i in (263922893,263922890) else 7.22,31.-extent(REG[i]['g'])[1]/2)for i,u in YU_AX.items() if i!=266166378)
yugarden=YU_AX[263922890].r(1.,36.481,17.12,44.571)
YU_BR=[]
for p,q,d in [(266166370,266163791,11.455),(266163791,266163793,4.311),(266165630,266165629,4.816),(266165629,266163795,4.621)]:
    pu,pl,pw,pt=extent(REG[p]['g']);qu,ql,qw,qt=extent(REG[q]['g'])
    dx={266166370:-16.75,266163791:35.923}.get(p,19.848);tx={266163791:-42.233,266163793:.102}.get(q,19.122)
    YU_BR.append(strip(Axis(pu,pt)(dx,.0),Axis(qu,qt)(tx,.0),d+1.144))
reserved=union([reserved,ypaving.buffer(1.284),yugarden,union(YU_BR)])
