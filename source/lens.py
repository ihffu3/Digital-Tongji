"""View-specific light, long-distance aerial perspective and optional surrounding city."""
import bpy
from weather import daylight,direct_sun
def atmosphere(sc,start=34,reach=2080,density=.66,warm=False):
    sc.use_nodes=True
    nt=sc.node_tree
    nodes=nt.nodes;link=nt.links.new
    layer=sc.view_layers[0]
    layer.use_pass_mist=True
    layer.use_pass_z=True
    cfg=sc.world.mist_settings
    cfg.use_mist=True;cfg.start=start;cfg.depth=reach;cfg.falloff='LINEAR'
    if not nodes.get('远景透视'):
        nodes.clear()
        def node(t,x,y,name):
            nd=nodes.new('CompositorNode'+t);nd.location=(x,y);nd.name=name;nd.label=name
            return nd
        rl=node('RLayers',-960,170,'嘉定校区')
        far=node('Math',-742,-186,'保留天空');far.operation='LESS_THAN'
        far.inputs[1].default_value=8090
        link(rl.outputs['Depth'],far.inputs[0])
        m=node('Math',-526,-105,'距离');m.operation='MULTIPLY'
        link(far.outputs[0],m.inputs[0]);link(rl.outputs['Mist'],m.inputs[1])
        n=node('Math',-313,20,'远景透视');n.operation='MULTIPLY';n.use_clamp=True
        link(m.outputs[0],n.inputs[0])
        blend=node('MixRGB',-66,190,'空气色')
        link(n.outputs[0],blend.inputs[0]);link(rl.outputs['Image'],blend.inputs[1])
        dest=node('Composite',190,190,'成像')
        link(blend.outputs[0],dest.inputs[0])
    air=(.422,.385,.364,1.) if warm else (.155,.213,.296,1.)
    nodes['空气色'].inputs[2].default_value=air
    nodes['远景透视'].inputs[1].default_value=density
    # Match the real horizon of the sky dome with the limiting aerial perspective.
    world=sc.world.node_tree;nd=world.nodes;wire=world.links.new
    bg=nd.get('Background')
    if bg and bg.inputs[0].is_linked:
        if nd.get('远方云天')==None:
            prev=bg.inputs[0].links[0].from_socket
            xyz=nd.new('ShaderNodeSeparateXYZ');xyz.location=(-942,570)
            wire(next(n for n in nd if n.type=='TEX_COORD').outputs['Generated'],xyz.inputs[0])
            absz=nd.new('ShaderNodeMath');absz.operation='ABSOLUTE';absz.location=(-725,580)
            wire(xyz.outputs[2],absz.inputs[0])
            span=nd.new('ShaderNodeMapRange');span.location=(-500,568)
            span.inputs[1].default_value=.017;span.inputs[2].default_value=.086
            span.interpolation_type='SMOOTHSTEP';span.clamp=True
            wire(absz.outputs[0],span.inputs[0])
            fade=nd.new('ShaderNodeMixRGB');fade.name='远方云天';fade.location=(-95,405)
            wire(span.outputs[0],fade.inputs[0]);wire(prev,fade.inputs[2]);wire(fade.outputs[0],bg.inputs[0])
        gain=bg.inputs['Strength'].default_value
        nd['远方云天'].inputs[1].default_value=tuple(k/max(gain,.01) for k in air[:3])+(1.,)
def spring(sc,on=False,display=False):
    """Photograph comparison options. Safe to call even in the lightweight model."""
    code='花期02' if on else '花期01'
    def f(q):
        v=int(q,16)/255
        return v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4
    for m in bpy.data.materials:
        if code not in m:continue
        value=m[code]
        c=tuple(f(value[i:i+2]) for i in (0,2,4))+(1.,)
        m.diffuse_color=c
        m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=c
    c=bpy.data.collections.get('2021 图像对照 · 临时布置')
    if c:
        c.hide_render=not display
        c.hide_viewport=not display
def setlook(sc,vid,light=None,city=None,haze=None):
    view=int(vid)
    if bpy.data.collections.get('秋谷苑 · 2025 旧貌'):
        from commons import change_era
        change_era(view)
    if bpy.data.collections.get('友园 9–10 · 2025 花园'):
        from cultivation import change
        change(view)
    if bpy.data.collections.get('宁远馆 · AUTO 旧牌'):
        from ningyuan import change as signs
        signs(view)
    from day_angles import lighting,daylight_height
    # Shots 097 and 017 are adjacent. Keep the same flower bed through the edit.
    filming=sc.camera and sc.camera.name.startswith('00 ')
    spring(sc,view in (17,18,101) and not filming,view==100)
    from night import switch,NIGHTS,mood
    if view not in NIGHTS:switch(sc,False)
    az,late=light or lighting(view)
    if (ob:=bpy.data.objects.get('试验线 · 2020 样车')) is not None:
        ob.hide_render=view not in (223,224,225)
        ob.hide_viewport=ob.hide_render
    daylight(sc,az,late)
    if view in (122,123):
        from mathutils import Vector
        sun=bpy.data.objects['午后阳光']
        sun.rotation_euler=Vector((.071,-.363,-1.) if view==122 else (-.324,-.958,-.692)).to_track_quat('-Z','Y').to_euler()
        sun.data.energy=3.955 if view==122 else 3.521
        sc.view_settings.exposure=.412 if view==122 else 1.015
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.329
    if not late and view==61:
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.467
        sc.view_settings.exposure=1.823
        bpy.data.objects['午后阳光'].data.energy=2.864
    if not late and view in (21,50,51,52,53,54,55,48,49):
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.075
        sc.view_settings.exposure=.884
        bpy.data.objects['午后阳光'].data.energy=3.461

    if view in (104,105):
        sc.view_settings.exposure=1.23
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.469
        bpy.data.objects['午后阳光'].data.energy=3.72
    if view==81:sc.view_settings.exposure=1.64
    if view in (79,80,83):
        sc.view_settings.exposure=.475 if view!=83 else 2.57
    if 125<=view<=136:
        sc.view_settings.exposure={125:1.831,126:1.82,127:1.59,128:1.59,129:1.445,130:1.54,131:1.448,132:1.491,133:1.676,134:1.517,135:1.27,136:1.18}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.263
    if 138<=view<=150:
        sc.view_settings.exposure={138:1.184,139:1.134,140:.051,141:.756,142:.395,143:.407,144:.541,145:.472,146:.978,147:.706,148:.563,149:.946,150:.584}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.198
    if view in (157,158,159):sc.view_settings.exposure={157:-.781,158:.251,159:.829}[view]
    if view==172:sc.view_settings.exposure=.818
    if view==182:
        sc.view_settings.exposure=1.072
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.298
    if view in (188,189,334,335):sc.view_settings.exposure=.472
    if 201<=view<=207 or bpy.data.objects.get('泳馆 · 两组滑动屋盖'):
        from gymnasium import roof_state
        roof_state(1. if view in (201,205,207) else .0)
    if 202<=view<=206:sc.view_settings.exposure={202:.582,203:.607,204:.586,205:.14,206:1.241}[view]
    if view in (208,209,210,211,212,214):sc.view_settings.exposure={208:1.179,209:1.185,210:1.065,211:-.475,212:-.76,214:1.267}[view]
    if view in (215,216,217):sc.view_settings.exposure={215:.912,216:1.273,217:1.383}[view]
    if 249<=view<=252:sc.view_settings.exposure={249:1.375,250:1.127,251:1.49,252:1.217}[view]
    if 256<=view<=260:sc.view_settings.exposure={256:1.026,257:.915,258:.858,259:.924,260:1.048}[view]
    if view in (262,263,264,265,266,267):sc.view_settings.exposure={262:.647,263:.548,264:.55,265:.598,266:.358,267:.552}[view]
    if view in (25,29,268,269,270,271,272,273,274,275,276,277,278,279,280):
        sc.view_settings.exposure={25:.49,29:.816,268:.502,269:.26,270:.218,271:.187,272:.217,273:.27,274:.532,275:1.401,276:.128,277:.058,278:.145,279:.21,280:.138}[view]
    if view in (25,29,36,40,44,46,47,61,268,269):
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.26 if view!=61 else 1.756
        sc.view_settings.exposure={25:.653,29:.921,36:.992,40:1.087,44:.432,46:1.069,47:1.241,61:2.016,268:.401,269:.437}[view]
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.973 if view not in (268,269,61) else 2.241 if view==61 else 1.04
        sun.data.angle=.164 if view in (268,269) else .042
    if view in (93,109,111):
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.168
        sc.view_settings.exposure={93:1.567,109:.837,111:.612}[view]
    if view in (50,51,52,53,54,55,129,160,161,166,170,171,182,192,195,196,198,281,282,283,284,285,286):
        sc.view_settings.exposure={50:1.022,51:1.231,52:1.031,53:1.043,54:1.234,55:1.091,129:1.725,160:.771,161:.757,166:1.091,170:.814,171:.602,182:1.184,192:.437,195:.691,196:.617,198:.846,281:.20,282:.723,283:.462,284:.21,285:1.011,286:.256}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.472 if view in (129,166,170,171,182,198,285) else 1.284
        bpy.data.objects['午后阳光'].data.energy=2.958 if view in (50,51,52,53,54,55,160,161,166,170,171) else 3.547
    if view in (29,45,103,109,277):
        sc.view_settings.exposure={29:1.042,45:1.088,103:.863,109:1.073,277:.876}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.476
        bpy.data.objects['午后阳光'].data.energy=3.368
    if view==183:sc.view_settings.exposure=.828
    if view==168:sc.view_settings.exposure=-.115
    if bpy.data.materials.get('perfglow'):
        from recital import music_lighting
        music_lighting(view in (291,292,293))
    if 288<=view<=294:sc.view_settings.exposure={288:.665,289:.623,290:-.146,291:.934,292:1.268,293:.872,294:.368}[view]
    if view in (296,297,298,299,300,301,302,303,304,305,306,307):
        sc.view_settings.exposure={296:.471,297:.417,298:.386,299:.281,300:.56,301:.314,302:.377,303:.471,304:.535,305:.361,306:.43,307:.333}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.168
    if view==153:sc.view_settings.exposure=1.604
    if view in (56,57,306):
        sc.view_settings.exposure={56:1.375,57:1.102,306:1.44}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.447
        bpy.data.objects['午后阳光'].data.energy=2.39
    if 330<=view<=333:sc.view_settings.exposure={330:.119,331:.611,332:.764,333:.673}[view]
    if 325<=view<=329:sc.view_settings.exposure=.477 if view in (326,327) else .185
    if 308<=view<=324:sc.view_settings.exposure={310:.331,312:.12,314:.278,315:.398,316:.728,317:.478,318:.507,319:1.08,320:.751,321:.772,322:.746,323:.412,324:.315}.get(view,.181)
    if view==151:sc.view_settings.exposure=1.087
    if 336<=view<=347:
        sc.view_settings.exposure={336:.48,337:.527,338:.421,339:.486,340:1.116,341:.31,342:.617,343:.162,344:.532,345:.743,346:.73,347:.773}[view]
        if view in (336,344):
            bpy.data.objects['午后阳光'].data.energy=2.315
            sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.631
    if view in (380,381,382):sc.view_settings.exposure={380:.369,381:.159,382:.182}[view]
    if view in (27,383,384,385,386,387,388,389):
        sc.view_settings.exposure={27:.747,383:.716,384:.685,385:.522,386:.69,387:.507,388:.693,389:.423}[view]
    if (view in (323,324) or 390<=view<=395) and not late:
        sc.view_settings.exposure=.958 if view==390 else .864
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.728
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.596;sun.data.angle=.05969
    if 396<=view<=400 and not late:
        sc.view_settings.exposure=.928
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.728
        sun=bpy.data.objects['午后阳光'];sun.data.energy=2.596;sun.data.angle=.05969
    if 375<=view<=379:sc.view_settings.exposure={375:.447,376:.421,377:.284,378:.527,379:.187}[view]
    if 360<=view<=366:sc.view_settings.exposure={360:-.315,361:-.238,362:-.413,363:.023,364:-.097,365:.096,366:.302}[view]
    if 348<=view<=359:
        sc.view_settings.exposure={348:.354,349:.12,350:.156,351:.228,352:.066,353:.053,354:.288,355:.147,356:.364,357:.203,358:.162,359:.169}[view]
    from daily import VIEWS as LIFE_VIEWS
    if view in LIFE_VIEWS and not late:sc.view_settings.exposure=LIFE_VIEWS[view][4]
    # At ground level a frame contains bright sky, glass and the ceiling
    # in deep shadow. Keep the penumbra visible and avoid clipping the fins.
    crossing=view in (21,50,51,53,54,55,122,239,374) or 413<=view<=420
    sc.view_settings.look='None' if crossing and not late else 'AgX - Medium High Contrast'
    if crossing and not late:
        street=view in (21,50,51,53,54,55,413,414,417)
        sc.view_settings.exposure={21:1.29,50:1.18,51:1.49,53:1.26,54:1.2,55:1.23,122:.28,374:.609,
            413:1.131,414:1.492,415:.604,416:.543,417:1.119,418:.593,420:.483}.get(view,1.14)
        sun=bpy.data.objects['午后阳光']
        sun.data.angle=.071
        sun.data.energy=2.17 if street else 3.278
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.13 if view==413 else 1.31 if street else 1.277
        if view in (122,418,50,51,53,54,55,414):
            direct_sun(sun,az,daylight_height(view))
    if 421<=view<=432 and not late:
        sc.view_settings.look='None'
        sc.view_settings.exposure={421:.605,422:.772,423:.958,424:.815,425:1.124,
            426:.984,427:.826,428:.743,429:.419,430:.42,431:.45,432:.454}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.32
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.73;sun.data.angle=.0632
    if 433<=view<=436 and not late:
        sc.view_settings.look='None'
        sc.view_settings.exposure={433:.497,434:.421,435:.724,436:.43}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.473
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.379;sun.data.angle=.0698
    if 437<=view<=448 and not late:
        sc.view_settings.look='AgX - Medium High Contrast' if 441<=view<=445 else 'None'
        sc.view_settings.exposure={437:.81,438:.64,439:1.1,440:.54,441:.923,442:.672,443:.731,444:.832}.get(view,.65)
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.413
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.46;sun.data.angle=.071
    if (175<=view<=179 or 449<=view<=462) and not late:
        sc.view_settings.look='AgX - Medium High Contrast'
        sc.view_settings.exposure={175:.486,176:.691,177:.783,178:.316,179:.434,449:.493,450:.46,
              451:.689,452:.686,453:.614,454:.851,455:.613,456:.71,457:.562,458:.518,
              459:.239,460:.453,461:.406,462:.435}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.132
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.148;sun.data.angle=.048
    if (165<=view<=169 or 463<=view<=478) and not late:
        sc.view_settings.look='AgX - Medium High Contrast'
        sc.view_settings.exposure={165:.649,166:.883,167:.64,168:-.386,169:.512,463:.537,464:.681,
            465:.739,466:-.452,467:.667,468:.633,469:.64,470:-.466,471:-.422,472:-.758,473:-.209,474:-.711,
            475:-.667,476:-.295,477:.548,478:.49}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.241
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.173;sun.data.angle=.054
    if (185<=view<=190 or 479<=view<=500 or view in (334,335)) and not late:
        sc.view_settings.look='AgX - Medium High Contrast'
        sc.view_settings.exposure=.548
        if view in (188,189,334,335,482,488,489,490,491):sc.view_settings.exposure=.071
        if 492<=view<=496:sc.view_settings.exposure=.334
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.234
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.069;sun.data.angle=.067
    if 501<=view<=516 and not late:
        sc.view_settings.look='AgX - Medium High Contrast'
        sc.view_settings.exposure=.467 if view<510 and view not in (506,507) else -.52 if view in (510,511,512,513) else .078
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.196
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.196;sun.data.angle=.071
    if 517<=view<=522 and not late:
        # Open up the shaded walks without overexposing the white portals.
        sc.view_settings.exposure={517:.39,518:.41,519:.51,520:.756,521:.879,522:.756}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.252 if view>=520 else .952
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.254 if view>=520 else 3.989
        sun.data.angle=.044
    if 523<=view<=536 and not late:
        sc.view_settings.look='AgX - Medium High Contrast'
        sc.view_settings.exposure={523:.51,524:.568,525:.828,526:-.109,527:-.124,528:.29}.get(view,.10)
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.166
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.396
        sun.data.angle=.069
    if 537<=view<=544 and not late:
        sc.view_settings.exposure={537:.376,538:.371,539:.427,540:.349,541:.189,
                                   542:.197,543:.329,544:.27}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.063
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.128
        sun.data.angle=.065
    if 545<=view<=548 and not late:
        sc.view_settings.exposure={545:.644,546:.522,547:.267,548:.745}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.246
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.065
        sun.data.angle=.089
    if (view==39 or 553<=view<=558) and not late:
        sc.view_settings.exposure={39:.618,553:.477,554:.676,555:.708,
                                   556:.509,557:.583,558:.38}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.177
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=3.175
        sun.data.angle=.096
    if (view==48 or 559<=view<=562) and not late:
        sc.view_settings.exposure={48:1.023,559:1.069,560:.815,561:.701,562:.831}[view]
        sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=1.613
        sun=bpy.data.objects['午后阳光']
        sun.data.energy=2.984
        sun.data.angle=.069
    if city==None:city=view not in (1,2,13,79,80,83)
    col=next((col for col in bpy.data.collections if col.name.startswith('14  ')),None)
    if col:col.hide_render=not city
    shadow=bpy.data.objects.get('地台投影面 · 场景边界以外')
    if shadow:shadow.hide_render=city
    use=(city and col and sc.camera.data.type=='PERSP') if haze==None else haze
    if use:
        if view==30:
            if late:
                from mathutils import Vector
                from math import radians,sin,cos
                el=radians(18.3)
                d=Vector((-cos(radians(az))*cos(el),-sin(radians(az))*cos(el),-sin(el)))
                sun=bpy.data.objects['午后阳光']
                sun.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
                sun.data.energy=6.95;sun.data.color=(1.,.795,.572)
                sc.world.node_tree.nodes['时段'].inputs[0].default_value=.53
                sc.world.node_tree.nodes['天空平衡'].inputs[1].default_value=(.74,1.07,1.67)
                sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.608
                sc.view_settings.exposure=.31
            atmosphere(sc,529,2150,.435,late)
        elif view==367:atmosphere(sc,417,2214,.569,late)
        else:atmosphere(sc,56,2275,.957,late)
    else:sc.use_nodes=False
    if view in NIGHTS:mood(sc,view)
def aspect(v):
    if int(v) in (39,556,557):return .75
    if 553<=int(v)<=558:return 853/1280 if int(v) in (554,555) else .625
    if 559<=int(v)<=562:return 2/3
    if 537<=int(v)<=544:return {537:572/1080,538:682/1023,540:.84}.get(int(v),.625)
    if int(v)==46:return 616/924
    if int(v)==545:return 893/1024
    if 546<=int(v)<=548:return 2/3
    if int(v)==523:return 681/1024
    if 524<=int(v)<=536:return .625
    if 517<=int(v)<=522:return .75 if int(v) in (518,519,520) else 2/3
    if 501<=int(v)<=516:return {501:433/650,502:.75,510:.75,511:.75,513:.75,509:.596}.get(int(v),2/3)
    if int(v) in (185,188,189,334,335) or 479<=int(v)<=500:
        return {480:268/800,481:556/1267,489:.71,495:.75,498:.556,499:.75,500:.75}.get(int(v),2/3)
    if 463<=int(v)<=478 or int(v)==165:
        return {165:608/1080,463:540/905,464:810/1080,465:1080/1719,466:505/674,473:459/622}.get(int(v),2/3)
    if 449<=int(v)<=462:
        return {449:1067/1600,450:459/1079,451:.75,452:.75,459:.75}.get(int(v),2/3)
    if int(v)==438:return 1.5
    if 437<=int(v)<=448:return 2/3
    if int(v)in(27,396,397,413,414,415):return .75
    if 433<=int(v)<=435:return {433:577/1024,434:390/1080,435:711/746}[int(v)]
    if int(v)==421:return .75
    if int(v)==422:return 650/1920
    if int(v)==423:return 533/800
    if int(v)==383:return 684/1028
    if int(v)==367:return 608/1080
    if int(v)==372:return 567/745
    if 336<=int(v)<=347:return {336:2/3,337:3/4,344:2/3,345:720/1080}.get(int(v),.626)
    if int(v) in range(247,256):return 2/3
    return .75 if 125<=int(v)<=136 else {1:.711,2:.992,4:.625,13:.592,268:.75,269:.75,270:.75,273:.643,274:.652,21:1.,30:1003/1340,31:608/1080,53:.75,54:.75,55:.75,90:.75,97:592/1268,99:.732,100:592/1268,154:.984,155:.439,156:.75,157:.75,158:.75,159:.653,165:608/1080,166:.75,167:.604,168:.7,170:.758,171:.511,172:.72,174:.778,175:.676,177:.753,178:.75,180:.721,183:.676,185:.666,186:.267,187:.757,188:.666,189:.649,191:.5625,192:.597,195:.643,196:.73,197:.673,198:.768,201:.68,202:.633,203:.581,204:.737,205:.641,206:.64,207:.61}.get(int(v),.64)
def select(sc,view,w):
    cam=next(c for c in sc.objects if c.type=='CAMERA' and c.name.startswith(str(view).zfill(2)+' '))
    sc.camera=cam
    sc.render.resolution_x=w
    sc.render.resolution_y=round(w*aspect(view))
    setlook(sc,view)
    if int(view) in (392,393):
        cam.data.dof.use_dof=True
        cam.data.dof.aperture_fstop=6.347 if int(view)==392 else 4.79
        cam.data.dof.aperture_blades=8
        cam.data.dof.focus_distance=1.55 if int(view)==392 else 2.411
    if int(view) in (380,381,383,387,388,389,400,418,428,431):
        focus,stop={380:(1.92,4.56),381:(.648,12.),383:(24.67,2.732),387:(.263,7.48),388:(41.82,3.282),389:(.109,21.),400:(1.242,3.447),418:(1.52,7.274),428:(1.304,13.36),431:(2.06,5.824)}[int(view)]
        dof=cam.data.dof
        dof.use_dof=True
        dof.aperture_blades=9
        dof.aperture_fstop=stop
        dof.focus_distance=focus
    from daily import VIEWS as LIFE_VIEWS
    if int(view) in LIFE_VIEWS:
        stop,focus=LIFE_VIEWS[int(view)][-2:]
        cam.data.dof.use_dof=True
        cam.data.dof.aperture_blades=9
        cam.data.dof.aperture_fstop=stop
        cam.data.dof.focus_distance=focus
    return cam
def optix(sc):
    try:
        p=bpy.context.preferences.addons['cycles'].preferences
        p.compute_device_type='OPTIX';p.refresh_devices()
        for dev in p.devices:dev.use=dev.type=='OPTIX'
        if any(dev.use for dev in p.devices):sc.cycles.device='GPU'
    except Exception as e:print('CPU fallback',e)
