"""Physically scaled surface library and freely licensed skylight. All images packed."""
from kit import *
palette("""
grass=7a9148 meadow=6b853f lawn=83994b darklawn=527643 green=60803c
water=213e38 lake=31554a pool=527063 road=4c5054 road3=454a4e greywalk=777b7e concreteway=85868a
stone=b7b5ac ash=ada698 path=b6ac9d path2=a9a29a paving=c1bdb5 paving2=a09f9d bank=908f84
brick=995942 bricklight=aa6244 tile=743f36 clay=8d4c3e terra=aa654e brickcourt=b0755d
glass=324d5c glass2=436273 glass3=304453 glass4=69808b blueglass=37576b gdeep=1b2a36 skyglass=5c7f92 darkglass=182a37
metal=939da2 zinc=738388 silver=bcc2c4 trim=d4d8d7 copper=be8867 foil=8c9699
glasswarm=91897a greenpane=406058 wood=8f6643 white=f9f8eb chalk=e1e1da
trunk=6c5542 darkbark=51463a paleebark=7e7863 rockskin=c09467 rockdark=815b46 rocklight=d2ac80
rockgold=c39761 rockgrey=868075 rockcut=d5c6a9 cutshade=795a43 dust=b69c7a ink=532e20 scholar_stone=96795b
""")
# base PBR asset, metres per repeat, weight of the albedo detail, bump depth in metres
maps={
    **{m:('concrete_pavers_02',1.677,.724,.013) for m in ('nxgrit','nxgrit4','nxwall')},
    **{m:('brown_mud_dry',1.527,.942,.064) for m in ('gdsoil','gddark','gdsand','gdclod','gdmulch')},
    'ochregravel':('brown_mud_dry',2.51,.72,.032),
    **{m:('concrete_pavement_03',3.022,.58,.007) for m in ('gdpath','gdstone','gdedge1','gdedge2','gdedge3','gdedge4','gdpaver1','gdpaver2','gdpaver3','gdpaver4')},
    **{m:('concrete_panels',5.34,.228,.008) for m in ('tuash','tufascia','tuftile','tulime','turoof','turoof2','tucement','tubase','tupewter','txblank','txtile')},
    **{m:('granite_tile_02',2.818,.354,.004) for m in ('txstep','acbase','acstone','acash','acfoot','acdark')},
    **{m:('concrete_panels',2.936,.147,.003) for m in ('tuorange','tubrick','tupanel','tusienna')},
    'pgsod':('leafy_grass',1.263,.512,.026),
    **{m:('leafy_grass',2.,.8,.066) for m in ('grass','lawn','meadow','green','darklawn')},
    **{m:('clean_asphalt',2.1,.87,.017) for m in ('road','road2','road3','greywalk','tar')},
    **{m:('concrete_pavers_02',2.86,.63,.013) for m in ('path','path2')},
    **{m:('granite_tile_02',2.64,.68,.007) for m in ('paving','paving2')},
    **{m:('concrete_panels',7.8,.31,.012) for m in ('plinth','concrete','stone','bank','concreteway','roof','wall','slate','roofgrit','roofpanel','warm','sandlight','offwhite','limestone','brisesoleil','barndoor')},
    **{m:('red_brick_03',1.24,.71,.018) for m in ('brick','oldbrick','healthwalk','clinicwall','clinicburg','healthtile','bricklight','terra','brickorange','brickred','coralbrick','ochreblock','honey','poauburn','pobrick','poport','postonelace')},
    **{m:('clay_roof_tiles_03',3.34,.68,.079) for m in ('tile','tiledeep')},
    'clay':('red_brick_03',1.41,.69,.017),
    **{m:('tree_bark_03',1.32,.89,.034) for m in ('trunk','darkbark','paleebark','ashbark')},
    **{m:('tree_bark_03',.72,.849,.017)for m in ('sakurabark','sakurabark2','sakuratwig')},
    **{m:('rock_face',2.34,.966,.169) for m in ('rockskin','rockdark','rocklight','rockgold','rockgrey','scholar_stone')},
    **{m:('rock_face',1.57,.5,.024) for m in ('rockcut','cutshade','dust')},
    'plkarst':('rock_face',.788,.973,.059),
    **{m:('granite_tile_02',2.07,.334,.003)for m in ('plgranite','plgranite1','plgranite2','plgranite3','plgranite4','plring','plcoping','plpink','plbrick','plcut')},
    **{m:('concrete_panels',8.12,.154,.002) for m in ('plstone1','plstone2','plstone3','plmarker')},
    'gateplaza':('concrete_pavement_03',1.613,.554,.003),
    **{m:('clean_asphalt',2.282,.671,.003) for m in ('gateband','gatelight')},
    **{m:('concrete_panels',8.755,.225,.012) for m in ('mdstone','mdwhite','zzwhite','zzwall','yijiafin','yijwall')},
    **{m:('leafy_grass',2.26,.61,.053) for m in ('mdgrass','mdgrass2','mdgrass3','mossroof')},
    **{m:('granite_wall',5.13,.452,.008) for m in ('faclimestone','facgranite','facstone','facwhstone','facstone2')},
    **{m:('red_brick_03',1.178,.423,.009) for m in ('facbrick','facterrashade','facpost','facwheat','zxbrick','zxbrick2','zxbrick3')},
    **{m:('concrete_panels',6.524,.274,.011) for m in ('wxconcrete','wxcast','wxwhite','facgray','facbox','facgray2','facwhite')},
    **{m:('granite_tile_02',2.847,.331,.006) for m in ('facfloor','facfloor2','wxgallery','wxfloor')},
    'tjcampusgranite':('rock_face',1.133,.347,.017),
    **{m:('granite_wall',4.85,.233,.005) for m in ('tjlight','tjlight2','tjlight3','tjgrey')},
    **{m:('red_brick_03',1.93,.342,.014) for m in ('tjwall','tjslab','tjpanel','tjcharcoal','tjbase')},
    **{m:('concrete_panels',5.34,.54,.014) for m in ('tjdeck','tjroof')},
    **{m:('concrete_pavement_03',4.218,.674,.017) for m in ('ivmix','ivconcrete','ivash','ivclay','mgpanel','mgdrip')},
    **{m:('leafy_grass',2.672,.73,.038) for m in ('ivgrass','ivlime')},
    'ivroad':('clean_asphalt',3.85,.53,.021),
    **{m:('red_brick_03',1.25,.582,.013) for m in ('pgface','pgpiers','pgside','pgbond','pgcap','pgsoffit')},
    **{m:('concrete_panels',5.256,.294,.009) for m in ('pgblock','pgdeck','pgpath','pggate','pgmarble','pgstair')},
    'pgpav':('concrete_pavers_02',2.137,.587,.009),
    **{m:('granite_wall',2.386,.098,.003) for m in ('kwivory','kwrock','kwcap','kwlight','zxwall')},
    **{m:('granite_wall',2.213,.215,.002) for m in ('nyceram','nyceram2','nysand','nytile','nycream')},
    **{m:('granite_tile_02',3.879,.243,.0018) for m in ('nyrock','nyrock2','nyrock3','nyfloor','nystone','nygray','nywall')},
    'zxstone':('granite_wall',1.739,.238,.003),'zxedge':('granite_wall',.959,.593,.008),
    **{m:('granite_tile_02',2.397,.09,.002) for m in ('kwash','kwslate','kwoff','kwtile','kwtile2','kwtile3')},
    **{m:('granite_tile_02',2.951,.436,.008) for m in ('foodgrain','foodslate','pgcarpet','cafetile','pgfloorgray')},
    **{m:('clean_asphalt',.713,.335,.006) for m in ('rtrack','rtrack2','darktrack','deepcourt','redsport','sportfloor','jumpbar','sandy')},
    **{m:('leafy_grass',1.082,.481,.02) for m in ('sportgrass','sportgrass2','sportgrass3','sportgrass4')},
    **{m:('granite_wall',3.764,.268,.004) for m in ('drstone','drspeck')},
    'granite':('granite_wall',2.78,.73,.02),'apron':('concrete_pavement_03',2.48,.77,.012)
}
palette('granite=9b938a apron=ada9a3')
CC0=ROOT/'ref/cc0'
IMAGES={}
AVG={}
def texture(f,kind=''):
    key=f+kind
    if key in IMAGES:return IMAGES[key]
    p=CC0/(f+'_'+kind+'_1k.jpg' if kind else f+'_4k.hdr')
    im=bpy.data.images.load(str(p))
    if kind in ('disp','rough'):im.colorspace_settings.name='Non-Color'
    im.pack()
    im.filepath='//../ref/cc0/'+p.name
    IMAGES[key]=im
    if kind=='diff':
        a=np.empty(len(im.pixels),np.float32);im.pixels.foreach_get(a)
        AVG[f]=a.reshape(-1,4)[::7,:3].mean(0).clip(.015,.96)
    return im
def uv_coords(me):
    # Horizontal surfaces share an ENU plane. Upright surfaces follow their own face.
    v=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v)
    idx=np.empty(len(me.loops),np.int32);me.loops.foreach_get('vertex_index',idx)
    loc=v.reshape(-1,3)[idx]
    normal=np.empty(len(me.polygons)*3,np.float32);me.polygons.foreach_get('normal',normal)
    nloops=np.empty(len(me.polygons),np.int32);me.polygons.foreach_get('loop_total',nloops)
    nm=np.repeat(normal.reshape(-1,3),nloops,axis=0)
    uv=loc[:,:2].copy();mask=np.abs(nm[:,2])<.76
    x,y,z=loc[mask].T;a,b,c=nm[mask].T
    l=np.sqrt(a*a+b*b).clip(.001,1.)
    uv[mask,0]=(y*a-x*b)/l
    uv[mask,1]=z*l-c*(a*x+b*y)/l
    if me.name.startswith('校名石 · 凿面'):
        t=radians(-40.6)
        uv[:,0]=loc[:,0]*cos(t)+loc[:,1]*sin(t)
        uv[:,1]=loc[:,2]
    lay=me.uv_layers.new(name='米制平铺',do_init=False)
    lay.data.foreach_set('uv',np.ascontiguousarray(uv,np.float32).ravel())
def node(nd,k,x,y,label=''):
    n=nd.new('ShaderNode'+k);n.location=(x,y);n.label=label;return n
def vmath(nd,op,x,y,v=None):
    n=node(nd,'VectorMath',x,y);n.operation=op
    if v is not None:n.inputs[1].default_value=v
    return n
def soft_material(key,m,nd,link,bs):
    """Subtle small-scale reflectance for the full-resolution campus figures."""
    skin=key.startswith('humskin')
    iris=key in ('hmSclera','hmPupil','hmCatch','hmRim','hmAmber')
    hair=key in ('hmDark','hmRaven','hmWarmLock','hmBrown','hmCocoa','hmAuburn','hmMid','hmGrain','hmBrow')
    lips=key in ('hmLower','hmLip','hmRosy','hmLowerDeep','hmLipDeep')
    metal=key in ('hmMetal','hmPowder','hmCopper','humzip','hmNavy','hmPhoneEdge')
    if iris or metal or key in ('hmPhone','hmScreen'):
        bs.inputs['Roughness'].default_value=.293 if metal else .143
        bs.inputs['Metallic'].default_value=.712 if metal else .014
        bs.inputs['Coat Weight'].default_value=.46 if iris else .22
        bs.inputs['Coat Roughness'].default_value=.076
        return
    if not(key.startswith('hum')or lips or hair):return
    if key in ('humsole','humlogo','humcaps','humpaper','humcover'):return
    if skin or lips:
        bs.inputs['Subsurface Weight'].default_value=.124 if skin else .197
        bs.inputs['Subsurface Scale'].default_value=.00127
        bs.inputs['Subsurface Radius'].default_value=(1.,.431,.239)
        bs.inputs['Roughness'].default_value=.531 if skin else .417
        bs.inputs['Specular IOR Level'].default_value=.264
    elif hair:
        bs.inputs['Roughness'].default_value=.554
        bs.inputs['Specular IOR Level'].default_value=.196
        bs.inputs['Sheen Weight'].default_value=.012
    else:
        bs.inputs['Sheen Weight'].default_value=.183
        bs.inputs['Sheen Roughness'].default_value=.663
        bs.inputs['Roughness'].default_value=.858
    # Local metric coordinates keep the grain attached to the moving mesh.
    uv=node(nd,'TexCoord',-980,-120)
    grain=node(nd,'TexNoise',-746,-160)
    grain.inputs['Scale'].default_value=624. if skin or lips else 356. if hair else 462.
    grain.inputs['Detail'].default_value=2.48
    link(uv.outputs['Object'],grain.inputs['Vector'])
    ramp=node(nd,'ValToRGB',-355,245)
    c=m.diffuse_color
    power=.096 if skin else .248 if hair else .159
    for j,el in enumerate(ramp.color_ramp.elements):
        el.position=.21+.56*j
        el.color=tuple(a*(1+power*(2*j-1))for a in c[:3])+(1.,)
    link(grain.outputs['Fac'],ramp.inputs['Fac'])
    link(ramp.outputs['Color'],bs.inputs['Base Color'])
    bump=node(nd,'Bump',55,-218)
    bump.inputs['Distance'].default_value=.00023 if skin else .00046
    bump.inputs['Strength'].default_value=.17 if skin or hair else .39
    link(grain.outputs['Fac'],bump.inputs['Height'])
    link(bump.outputs['Normal'],bs.inputs['Normal'])

def detailing(key,m):
    if not HI:return
    nt=m.node_tree; nd=nt.nodes;link=nt.links.new
    bs=nd.get('Principled BSDF');bs.location=(470,40)
    if key.startswith(('hum','hm')):
        soft_material(key,m,nd,link,bs)
        return
    if key in ('xcbody','xcglass','xcchrome','xclens','xcseal','xcplate','xcstone','xcglasswall'):
        metal,rough={'xcbody':(.513,.241),'xcglass':(.487,.043),'xcchrome':(.869,.097),'xclens':(.571,.174),'xcseal':(.08,.471),'xcplate':(.279,.238),'xcstone':(.192,.248),'xcglasswall':(.461,.214)}[key]
        bs.inputs['Roughness'].default_value=rough
        bs.inputs['Metallic'].default_value=metal
        bs.inputs['Coat Weight'].default_value=.441 if key!='xcglass' else .812
        bs.inputs['Coat Roughness'].default_value=.163 if key!='xcglass' else .051
        if key=='xcglass':
            tg=node(nd,'BsdfTransparent',247,-186)
            tg.inputs[0].default_value=(.578,.664,.741,1.)
            mix=node(nd,'MixShader',791,77)
            mix.inputs[0].default_value=.359
            link(bs.outputs[0],mix.inputs[1]);link(tg.outputs[0],mix.inputs[2])
            link(mix.outputs[0],nd.get('Material Output').inputs[0])
        return
    if key in ('mgsatin','mgbody','mgfrost','mgdeep','mgblue','mgstripe','mgwhite','mgseal','mginset','mgtint'):
        bs.inputs['Metallic'].default_value=.58 if key in ('mgsatin','mgbody','mgfrost','mgdeep') else .265
        bs.inputs['Roughness'].default_value=.145 if key=='mgtint' else .314 if key not in ('mgseal','mginset') else .573
        bs.inputs['Coat Weight'].default_value=.356 if key not in ('mgseal','mginset') else .0
    nd.get('Material Output').location=(810,40)
    if key in maps:
        f,metres,amount,depth=maps[key]
        uv=node(nd,'TexCoord',-1640,-300)
        sc=vmath(nd,'SCALE',-1440,-300)
        sc.inputs['Scale'].default_value=1./metres
        link(uv.outputs['UV'],sc.inputs[0])
        d=node(nd,'TexImage',-1200,-257,f);d.image=texture(f,'diff')
        h=node(nd,'TexImage',-1200,-556);h.image=texture(f,'disp')
        r=node(nd,'TexImage',-1200,-860);r.image=texture(f,'rough')
        for tx in [d,h,r]:link(sc.outputs[0],tx.inputs[0])
        if key=='plkarst':
            # Blend all three projections so the folds follow the limestone,
            # including down-facing ledges and the bend through the apertures.
            link(uv.outputs['Object'],sc.inputs[0])
            for tx in [d,h,r]:
                tx.projection='BOX';tx.projection_blend=.427
        # Modulate our surveyed colour family, neutralising casts from the source.
        adj=vmath(nd,'DIVIDE',-855,-305,tuple(AVG[f]));link(d.outputs[0],adj.inputs[0])
        limit=vmath(nd,'MINIMUM',-632,-306,(2.3,2.3,2.3))
        link(adj.outputs[0],limit.inputs[0])
        blend=node(nd,'MixRGB',166,230,'尺度与纹理');blend.blend_type='MULTIPLY'
        blend.inputs[0].default_value=amount
        if bs.inputs['Base Color'].is_linked:
            link(bs.inputs['Base Color'].links[0].from_socket,blend.inputs[1])
        else:blend.inputs[1].default_value=bs.inputs['Base Color'].default_value
        link(limit.outputs[0],blend.inputs[2]);link(blend.outputs[0],bs.inputs['Base Color'])
        b=node(nd,'Bump',160,-85)
        b.inputs['Strength'].default_value=.61
        b.inputs['Distance'].default_value=depth
        link(h.outputs[0],b.inputs['Height']);link(b.outputs[0],bs.inputs['Normal'])
        rng=node(nd,'MapRange',-229,-541)
        rng.inputs[3].default_value=.22 if key in ['paving','rockcut','tile'] else .39
        rng.inputs[4].default_value=.87
        if key in ('gdsoil','gddark','gdclod','gdsand','gdmulch'):
            rng.inputs[3].default_value=.778;rng.inputs[4].default_value=.969
            bs.inputs['Specular IOR Level'].default_value=.198
            b.inputs['Strength'].default_value=.731
        if key=='plkarst':
            b.inputs['Strength'].default_value=.811
            k=vmath(nd,'MULTIPLY',-1390,669,(1.09,1.198,1.79))
            link(uv.outputs['Object'],k.inputs[0])
            grain=node(nd,'TexNoise',-1107,733)
            link(k.outputs[0],grain.inputs['Vector'])
            for q,n in [('Scale',3.485),('Detail',7.445),('Roughness',.697),('Distortion',.386)]:grain.inputs[q].default_value=n
            shades=node(nd,'ValToRGB',-812,724)
            link(grain.outputs['Fac'],shades.inputs[0])
            start,end=shades.color_ramp.elements
            start.position=.277;start.color=linear('514941')
            end.position=.685;end.color=linear('c9c6b8')
            for k,txt in [(.371,'767574'),(.469,'898885'),(.474,'68635c'),(.499,'a3a3a0'),(.586,'979089'),(.601,'b6ae9e')]:
                shades.color_ramp.elements.new(k).color=linear(txt)
            link(shades.outputs[0],blend.inputs[1])
            granular=node(nd,'Bump',-254,729)
            granular.inputs['Strength'].default_value=.717;granular.inputs['Distance'].default_value=.023
            link(grain.outputs[0],granular.inputs['Height']);link(granular.outputs[0],b.inputs['Normal'])
        if key=='cafetile':
            rng.inputs[3].default_value=.091;rng.inputs[4].default_value=.28
            b.inputs['Strength'].default_value=.398
            bs.inputs['Coat Weight'].default_value=.486
            bs.inputs['Coat Roughness'].default_value=.17
        link(r.outputs[0],rng.inputs[0]);link(rng.outputs[0],bs.inputs['Roughness'])
        if key in ('rockskin','scholar_stone'):
            vein=vmath(nd,'MULTIPLY',-1160,570,(.792,.531,1.))
            link(uv.outputs['UV'],vein.inputs[0])
            noise=node(nd,'TexNoise',-921,588)
            link(vein.outputs[0],noise.inputs['Vector'])
            for port,value in [('Scale',1.86),('Detail',5.9),('Roughness',.638),('Distortion',.434)]:
                noise.inputs[port].default_value=value
            color=node(nd,'ValToRGB',-621,604)
            link(noise.outputs['Fac'],color.inputs['Fac'])
            a,d=color.color_ramp.elements
            a.position=.266;a.color=linear('946b55')
            d.position=.627;d.color=linear('dfc39d')
            for x0,c0 in [(.337,'ad805f'),(.381,'c8996d'),(.447,'d0a66e'),(.499,'d9ad76')]:
                color.color_ramp.elements.new(x0).color=linear(c0)
            # Warm grit, charcoal inclusions and the darker mottling at the crown.
            coord=node(nd,'SeparateXYZ',-1430,915);link(uv.outputs['Generated'],coord.inputs[0])
            stain=node(nd,'TexNoise',-1120,974)
            stain.inputs['Scale'].default_value=3.43;stain.inputs['Detail'].default_value=7.8
            stain.inputs['Roughness'].default_value=.682
            link(uv.outputs['Generated'],stain.inputs[0])
            v=node(nd,'Math',-885,865);v.operation='MULTIPLY_ADD';v.inputs[1].default_value=.182
            link(coord.outputs['Z'],v.inputs[0]);link(stain.outputs['Fac'],v.inputs[2])
            msk=node(nd,'ValToRGB',-655,965);link(v.outputs[0],msk.inputs[0])
            a1,b1=msk.color_ramp.elements
            a1.position=.46;a1.color=(1.35,1.24,1.12,1)
            b1.position=.73;b1.color=(.266,.206,.202,1)
            msk.color_ramp.elements.new(.614).color=(1.194,1.141,1.106,1.)
            mod=node(nd,'MixRGB',-284,799);mod.blend_type='MULTIPLY';mod.inputs[0].default_value=.9
            if key=='scholar_stone':
                mod.inputs[1].default_value=linear('b5a079')
                b1.position=.67
                b1.color=(.187,.155,.103,1)
            else:link(color.outputs[0],mod.inputs[1])
            link(msk.outputs[0],mod.inputs[2])
            if key=='rockskin':
                attr=node(nd,'Attribute',-314,575,'铁沁');attr.attribute_name='iron_stains'
                ramp=node(nd,'ValToRGB',-8,965);link(attr.outputs['Fac'],ramp.inputs[0])
                a2,b2=ramp.color_ramp.elements
                a2.position=.218;a2.color=(.153,.111,.213,1)
                b2.position=.911;b2.color=(1.126,1.085,1.12,1)
                ramp.color_ramp.elements.new(.524).color=(.394,.336,.453,1.)
                part=node(nd,'MixRGB',-5,571,'锈纹');part.blend_type='MULTIPLY';part.inputs[0].default_value=1.
                link(mod.outputs[0],part.inputs[1]);link(ramp.outputs[0],part.inputs[2])
                link(part.outputs[0],blend.inputs[1])
                blend.inputs[0].default_value=.767
                b.inputs['Distance'].default_value=.108
                b1.color=(.434,.454,.439,1)
                b1.position=.766
                msk.color_ramp.elements[1].color=(1.072,1.062,1.068,1.)
            else:link(mod.outputs[0],blend.inputs[1])
    if key=='tjcampusgranite':
        g=node(nd,'TexNoise',-733,605)
        link(uv.outputs['UV'],g.inputs[0])
        g.inputs['Scale'].default_value=115.21
        g.inputs['Detail'].default_value=2.372
        r=node(nd,'ValToRGB',-512,627);link(g.outputs[0],r.inputs[0])
        for v,k in zip(r.color_ramp.elements,['686151','dfd3b8']):v.color=linear(k)
        r.color_ramp.elements[0].position=.237
        r.color_ramp.elements[1].position=.567
        link(r.outputs[0],blend.inputs[1])
    if key=='tjfloor':
        bs.inputs['Metallic'].default_value=.23
        bs.inputs['Roughness'].default_value=.193
        bs.inputs['Coat Weight'].default_value=.641
        bs.inputs['Coat Roughness'].default_value=.11
    if key=='steellift':
        bs.inputs['Metallic'].default_value=.702
        bs.inputs['Roughness'].default_value=.257
    if key=='tjdown':
        bs.inputs['Emission Color'].default_value=linear('ffe8bc')
        bs.inputs['Emission Strength'].default_value=1.947
    if key in ('shoregrey','shorecap'):
        g=node(nd,'NewGeometry',-1680,210)
        channels=node(nd,'SeparateXYZ',-1410,190);link(g.outputs['Position'],channels.inputs[0])
        noise=node(nd,'TexNoise',-1190,77);link(g.outputs['Position'],noise.inputs[0])
        noise.inputs['Scale'].default_value=3.2;noise.inputs['Detail'].default_value=5.2
        mul=node(nd,'Math',-985,42);mul.operation='MULTIPLY';mul.inputs[1].default_value=.582
        link(noise.outputs['Fac'],mul.inputs[0])
        add=node(nd,'Math',-778,211);add.operation='ADD';link(mul.outputs[0],add.inputs[1]);link(channels.outputs[2],add.inputs[0])
        limits=node(nd,'MapRange',-565,140);limits.clamp=True
        limits.inputs[1].default_value=-.38;limits.inputs[2].default_value=.35
        link(add.outputs[0],limits.inputs[0])
        ramp=node(nd,'ValToRGB',-312,222)
        for j,v in enumerate(['3a3a32','a69f8d']):ramp.color_ramp.elements[j].color=linear(v)
        ramp.color_ramp.elements.new(.27).color=linear('565641')
        link(limits.outputs[0],ramp.inputs[0]);link(ramp.outputs[0],bs.inputs['Base Color'])
        bump=node(nd,'Bump',13,-141);bump.inputs['Strength'].default_value=.525;bump.inputs['Distance'].default_value=.049
        link(noise.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
    if key in ('lake','water','pool'):
        geo=node(nd,'NewGeometry',-1560,-630)
        sc=vmath(nd,'MULTIPLY',-1230,-621,(2.9,8.2,.7));link(geo.outputs['Position'],sc.inputs[0])
        rip=node(nd,'TexNoise',-1006,-602)
        rip.noise_dimensions='4D';rip.name='风生细浪'
        rip.inputs['W'].default_value=.296
        rip.inputs['Scale'].default_value=1.41;rip.inputs['Roughness'].default_value=.57
        rip.inputs['Detail'].default_value=3.8;rip.inputs['Distortion'].default_value=.62
        link(sc.outputs[0],rip.inputs['Vector'])
        b=node(nd,'Bump',-282,-622,'细波')
        b.inputs['Strength'].default_value=.845;b.inputs['Distance'].default_value=.069
        link(rip.outputs['Fac'],b.inputs['Height'])
        link(b.outputs['Normal'],bs.inputs['Normal'])
        link(b.outputs['Normal'],bs.inputs['Coat Normal'])
        bs.inputs['Roughness'].default_value=.074
        bs.inputs['Metallic'].default_value=.071
        bs.inputs['Specular IOR Level'].default_value=.731
        bs.inputs['IOR'].default_value=1.333
        bs.inputs['Coat Weight'].default_value=.35;bs.inputs['Coat Roughness'].default_value=.039
    if key in ['road','apolish','apolish2','apolish3','ateak','ateak2','ateak3','ariser','aoak','apine','apine2','apine3','acast']:
        road=key=='road';wood=key.startswith(('atea','apine')) or key in ('ariser','aoak')
        geo=node(nd,'NewGeometry',-1148,-636)
        grit=node(nd,'TexNoise',-894,-624)
        grit.inputs['Scale'].default_value=279. if road else 5. if wood else 36.
        grit.inputs['Detail'].default_value=2.7
        if wood:
            axis=node(nd,'VectorMath',-1107,-421)
            axis.operation='MULTIPLY';axis.inputs[1].default_value=(3.28,2.072,19.087)
            link(geo.outputs['Position'],axis.inputs[0])
            link(axis.outputs[0],grit.inputs['Vector'])
        else:link(geo.outputs['Position'],grit.inputs['Vector'])
        ramp=node(nd,'ValToRGB',-660,-661)
        ramp.color_ramp.elements[0].position=.282
        ramp.color_ramp.elements[0].color=(.28,.277,.267,1.)
        ramp.color_ramp.elements[1].position=.692
        ramp.color_ramp.elements[1].color=(1.922,1.842,1.702,1.)
        link(grit.outputs[0],ramp.inputs[0])
        c=bs.inputs['Base Color']
        orig=c.links[0].from_socket if c.is_linked else None
        mx=node(nd,'MixRGB',-188,-675)
        mx.blend_type='MULTIPLY'
        mx.inputs[0].default_value=.793 if road else .436 if key=='apolish' else .219 if wood else .115
        if orig is not None:link(orig,mx.inputs[1])
        else:mx.inputs[1].default_value=m.diffuse_color
        link(ramp.outputs[0],mx.inputs[2]);link(mx.outputs[0],c)
        if not road:
            bs.inputs['Roughness'].default_value=.357 if wood else .219
            bs.inputs['Coat Weight'].default_value=.286 if wood else .344
            bs.inputs['Coat Roughness'].default_value=.19 if wood else .124
    if key in ('aqtile','aqivory','aqslip','aqfloor','aqmaple','aqmaple2','aqmaple3','aqmaple4','aqsport','aqno'):
        bs.inputs['Roughness'].default_value=.241 if key!='aqsport' else .503
        bs.inputs['Coat Weight'].default_value=.412
        bs.inputs['Coat Roughness'].default_value=.118
    if key=='aqled':
        bs.inputs['Emission Color'].default_value=linear('fff9f4')
        bs.inputs['Emission Strength'].default_value=7.413
    if key=='aquatic':
        pos=node(nd,'NewGeometry',-1292,-239)
        ripple=node(nd,'TexNoise',-923,-235);ripple.noise_dimensions='4D';ripple.name='泳池水纹'
        ripple.inputs['Scale'].default_value=3.521
        ripple.inputs['Detail'].default_value=3.622
        ripple.inputs['Roughness'].default_value=.501
        link(pos.outputs['Position'],ripple.inputs['Vector'])
        normal=node(nd,'Bump',-414,-301)
        normal.inputs['Strength'].default_value=.218
        normal.inputs['Distance'].default_value=.0286
        link(ripple.outputs['Fac'],normal.inputs['Height'])
        link(normal.outputs['Normal'],bs.inputs['Normal'])
        bs.inputs['Base Color'].default_value=(.156,.687,.756,1.)
        bs.inputs['IOR'].default_value=1.333
        bs.inputs['Transmission Weight'].default_value=.992
        bs.inputs['Roughness'].default_value=.033
        mix=node(nd,'MixShader',721,-303)
        path=node(nd,'LightPath',211,-644)
        tr=node(nd,'BsdfTransparent',457,-547)
        tr.inputs[0].default_value=(.161,.657,.801,1.)
        link(path.outputs['Is Shadow Ray'],mix.inputs[0]);link(bs.outputs[0],mix.inputs[1])
        link(tr.outputs[0],mix.inputs[2]);link(mix.outputs[0],nd['Material Output'].inputs[0])
    if key in ('astrip','awindowlamp'):
        bs.inputs['Emission Color'].default_value=linear('fff4de')
        bs.inputs['Emission Strength'].default_value=4.729
    if key in ('ametal','agrid','astair','aelev','atrim'):
        bs.inputs['Roughness'].default_value=.344
        bs.inputs['Metallic'].default_value=.39
    if key in ('libfacadeglass','libinnerglass'):
        trans=node(nd,'BsdfTransparent',334,-235)
        trans.inputs[0].default_value=(.751,.863,.899,1.) if key=='libfacadeglass' else (.933,.951,.979,1.)
        mix=node(nd,'MixShader',731,-183)
        mix.inputs[0].default_value=.88
        if key=='libfacadeglass':
            bs.inputs['Roughness'].default_value=.116
            bs.inputs['Metallic'].default_value=.724
            geo=node(nd,'NewGeometry',-774,-415)
            path=node(nd,'LightPath',-791,-861)
            back=node(nd,'Math',-235,-463);back.operation='MAXIMUM'
            link(geo.outputs['Backfacing'],back.inputs[0])
            link(path.outputs['Is Shadow Ray'],back.inputs[1])
            remap=node(nd,'MapRange',92,-491)
            remap.inputs['To Min'].default_value=.339;remap.inputs['To Max'].default_value=.912
            link(back.outputs[0],remap.inputs['Value']);link(remap.outputs[0],mix.inputs[0])
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        out=nd.get('Material Output');out.location=(999.,67);link(mix.outputs[0],out.inputs[0])
    if key in ('facscreen','facbeam','facled','dcled'):
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value={'facscreen':1.292,'facbeam':1.539,'facled':2.717,'dcled':2.817}[key]
    if key in ('dcpearl','dcgem'):
        bs.inputs['Roughness'].default_value=.215
        bs.inputs['Coat Weight'].default_value=.426
        bs.inputs['Coat Roughness'].default_value=.159
    if key in ('dcplush','dcblue','zxteal','zxplush'):
        bs.inputs['Sheen Weight'].default_value=.237
        bs.inputs['Roughness'].default_value=.693
        geo=node(nd,'NewGeometry',-984,-174)
        noise=node(nd,'TexNoise',-745,-236)
        noise.inputs['Scale'].default_value=382.
        noise.inputs['Detail'].default_value=2.763
        bump=node(nd,'Bump',-414,-211)
        bump.inputs['Strength'].default_value=.314
        bump.inputs['Distance'].default_value=.0021
        link(geo.outputs['Position'],noise.inputs['Vector'])
        link(noise.outputs['Fac'],bump.inputs['Height'])
        link(bump.outputs[0],bs.inputs['Normal'])
    if key in ('facfloor','facfloor2'):
        bs.inputs['Roughness'].default_value=.276
        bs.inputs['Coat Weight'].default_value=.253
    if key in ('facwire','facthin','facsteel','facbronze','faclid','dcmetal','dcbrass','dcrail','dcsign','dcpanel'):
        bs.inputs['Metallic'].default_value=.562
        bs.inputs['Roughness'].default_value=.365
    if key in ('wxred','wxred2'):
        bs.inputs['Roughness'].default_value=.251
        bs.inputs['Coat Weight'].default_value=.48
        bs.inputs['Coat Roughness'].default_value=.113
    if key in ('wxglow','wxvideo','wxmoon'):
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value={'wxglow':3.02,'wxvideo':.976,'wxmoon':1.821}[key]
    if key in ('libglow','libwarm','libcove','libscreen'):
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value={'libglow':2.794,'libwarm':2.106,'libcove':1.445,'libscreen':.847}[key]
    if key in ('libfloor','libfloor2','libmarble','libgreytile','libgrain','libveneer','libsteel','libdesk','libsienna','libplank','libparquet1','libparquet2','libparquet3','libparquet4','libparquet5','libbrass') or key.startswith('libstone'):
        bs.inputs['Coat Weight'].default_value=.267
        bs.inputs['Coat Roughness'].default_value=.174
        bs.inputs['Roughness'].default_value=.3 if key.startswith('libfloor') else .447
        if key in ('libsteel','libbrass'):bs.inputs['Metallic'].default_value=.712
    if key.startswith('libstone') and key[-1].isnumeric() or key in ['libfloor','libfloor2','libparquet1','libparquet2','libparquet3','libparquet4','libparquet5','libgreytile','libwhitewood','libgrain','libplank','libmarble','libcol','libtabletop','libveneer']:
        stone=key.startswith('libstone')
        wood=key.startswith('libparquet') or key in ['libwhitewood','libgrain','libplank','libtabletop','libveneer']
        g=node(nd,'NewGeometry',-1239,28)
        coord=node(nd,'VectorMath',-1019,83)
        coord.operation='MULTIPLY';coord.inputs[1].default_value=(.86,1.25,1.17) if not wood else (8.42,1.57,14.09)
        link(g.outputs['Position'],coord.inputs[0])
        n=node(nd,'TexNoise',-785,66)
        n.inputs['Scale'].default_value=6.51 if stone else 3.57 if wood else 1.73
        n.inputs['Detail'].default_value=7.;n.inputs['Roughness'].default_value=.748
        n.inputs['Distortion'].default_value=2.68 if stone else .579
        link(coord.outputs[0],n.inputs['Vector'])
        ramp=node(nd,'ValToRGB',-526,181)
        ramp.color_ramp.elements[0].position=.285
        ramp.color_ramp.elements[1].position=.795
        ramp.color_ramp.elements[0].color=(.124,.121,.119,1.)
        ramp.color_ramp.elements[1].color=(1.871,1.772,1.681,1.)
        ink=node(nd,'MixRGB',-183,246)
        ink.blend_type='MULTIPLY'
        ink.inputs[0].default_value=.976 if stone else .246 if wood else .173
        ink.inputs[1].default_value=m.diffuse_color
        if stone:
            for j,c in [(.389,'443426'),(.436,'bc9b85'),(.514,'60412e'),(.559,'987663'),(.631,'fdf4dd')]:
                e=ramp.color_ramp.elements.new(j)
                e.color=tuple(1.74*v for v in linear(c))
        link(n.outputs[0],ramp.inputs[0]);link(ramp.outputs[0],ink.inputs[2]);link(ink.outputs[0],bs.inputs['Base Color'])
        bump=node(nd,'Bump',-196,-182)
        bump.inputs['Strength'].default_value=.197
        bump.inputs['Distance'].default_value=.006 if stone else .002
        link(n.outputs[0],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
        if key.startswith('libstone') or key.startswith('libfloor') or key=='libgreytile':
            bs.inputs['Coat Weight'].default_value=.353
            bs.inputs['Coat Roughness'].default_value=.112
            bs.inputs['Roughness'].default_value=.232
    if key.startswith('cast'):
        bs.inputs['Roughness'].default_value=.393 if key!='castback' else .532
        bs.inputs['Metallic'].default_value=.438
        u=node(nd,'NewGeometry',-820,120)
        v=node(nd,'TexNoise',-588,100)
        v.inputs['Scale'].default_value=304
        v.inputs['Detail'].default_value=4.
        link(u.outputs['Position'],v.inputs['Vector'])
        bump=node(nd,'Bump',-182,-185)
        bump.inputs['Distance'].default_value=.0012
        bump.inputs['Strength'].default_value=.416
        link(v.outputs['Fac'],bump.inputs['Height'])
        link(bump.outputs['Normal'],bs.inputs['Normal'])
        # Low-frequency patina and brushed highlights above the fine grain.
        patina=node(nd,'TexNoise',-601,-379)
        patina.inputs['Scale'].default_value=6.08
        patina.inputs['Detail'].default_value=9.
        patina.inputs['Roughness'].default_value=.731
        link(u.outputs['Position'],patina.inputs['Vector'])
        ramp=node(nd,'ValToRGB',-327,-429)
        a,b=ramp.color_ramp.elements
        a.position=.293
        a.color=tuple(x*.448 for x in m.diffuse_color[:3])+(1.,)
        b.position=.667
        b.color=tuple(x*1.513 for x in m.diffuse_color[:3])+(1.,)
        link(patina.outputs['Fac'],ramp.inputs[0])
        link(ramp.outputs[0],bs.inputs['Base Color'])
        link(v.outputs['Fac'],bs.inputs['Roughness'])
    if key in ('wheelcast','brushedrim','grillechrome'):
        bs.inputs['Metallic'].default_value=.812
        bs.inputs['Roughness'].default_value=.241
    if key in ('lensruby','ledstrip'):
        bs.inputs['Coat Weight'].default_value=.75
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value=.362 if key=='ledstrip' else .193
    if key in ('carwhite','carblue','carred','cargrey','carblack','fleetblue','fleetwork','yellowbike','bluebike','greenbike'):
        bs.inputs['Coat Weight'].default_value=.68
        bs.inputs['Roughness'].default_value=.224
        bs.inputs['Metallic'].default_value=.34
    if key.startswith(('birdcover','birdflight','birdneck','birdwhite','birdchick','feather','down')) or key in ('quill','winggray','wingcream'):
        # Millimetre-scale shaft and barb texture in local coordinates.
        soft=key.startswith(('birdchick','down'))
        wing=key.startswith(('birdflight','birdcover','birdwhite'))
        geom=node(nd,'TexCoord',-1467,-105)
        direction=vmath(nd,'MULTIPLY',-1234,-98,(.46,2.515,2.331) if wing else (1.93,1.77,.928))
        link(geom.outputs['Object'],direction.inputs[0])
        f=node(nd,'TexNoise',-996,-134)
        f.inputs['Scale'].default_value=353.4 if soft else 213.7 if wing else 286.7
        f.inputs['Detail'].default_value=3.17;f.inputs['Roughness'].default_value=.572
        link(direction.outputs[0],f.inputs[0])
        paint=node(nd,'MixRGB',-255,231,'绒羽色阶')
        for n,amp in [(1,.58 if soft else .331),(2,1.34 if soft else 1.918)]:
            paint.inputs[n].default_value=tuple(amp*v for v in m.diffuse_color[:3])+(1.,)
        link(f.outputs[0],paint.inputs[0]);link(paint.outputs[0],bs.inputs['Base Color'])
        bump=node(nd,'Bump',-321,-246,'羽枝')
        bump.inputs['Strength'].default_value=.381 if wing else .339
        bump.inputs['Distance'].default_value=.0008 if soft else .00106
        link(f.outputs[0],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
        bs.inputs['Roughness'].default_value=.892 if soft else .518 if wing else .667
        bs.inputs['Specular IOR Level'].default_value=.166 if soft else .317
        bs.inputs['Sheen Weight'].default_value=.286 if soft else .106
        bs.inputs['Sheen Tint'].default_value=(.67,.478,.311,1.) if soft else (.24,.23,.242,1.)
    if key in ('rediris','pupil','eyehigh','birdglaze'):
        bs.inputs['Roughness'].default_value=.084
        bs.inputs['Coat Weight'].default_value=.635;bs.inputs['Coat Roughness'].default_value=.039
    if key.startswith('bill')or key in ('redbeak','beakgrey','mbill','eyeorange'):
        bs.inputs['Roughness'].default_value=.31
        bs.inputs['Coat Weight'].default_value=.215;bs.inputs['Coat Roughness'].default_value=.122
    if key=='hfchrome':
        bs.inputs['Roughness'].default_value=.156;bs.inputs['Metallic'].default_value=.84
    if key in ('hfcloth','hfrim','hfblue'):
        bs.inputs['Roughness'].default_value=.762;bs.inputs['Sheen Weight'].default_value=.229
    if key in ('tutop','acrim','txalum','tualu','txgrey','tufin','tutrim','acgrille','acgrey','tusilver'):
        bs.inputs['Roughness'].default_value=.35;bs.inputs['Metallic'].default_value=.46
    if key in ('txglow','txpanel'):
        bs.inputs['Roughness'].default_value=.346;bs.inputs['Coat Weight'].default_value=.38;bs.inputs['Metallic'].default_value=.24
    if 'glass' in key or key in ['gdeep','greenpane','carwindow','pv','txvitre']:
        bs.inputs['Coat Weight'].default_value=.51
        bs.inputs['Roughness'].default_value=.135
        bs.inputs['Metallic'].default_value=.46
        geo=node(nd,'NewGeometry',-825,-90)
        rip=node(nd,'TexNoise',-575,-87);rip.inputs['Scale'].default_value=.393
        rip.inputs['Detail'].default_value=1.69
        b=node(nd,'Bump',-60,-58,'轻微反射变化')
        b.inputs['Strength'].default_value=.19;b.inputs['Distance'].default_value=.046
        link(geo.outputs['Position'],rip.inputs['Vector'])
        link(rip.outputs['Fac'],b.inputs['Height']);link(b.outputs['Normal'],bs.inputs['Normal'])
    if key in ('litname','litletters','postlamp','postrear','postceiling','postgreen','postwood','poststripe','postwindow'):
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value=dict(litname=1.95,litletters=1.16,postlamp=3.1,postrear=.701,postceiling=1.27).get(key,.326)
    if key in ('inox','greenbronze','agedcopper','oilbronze','artblack','blackmetal','ironpipe','rubygloss','bluecoat'):
        bs.inputs['Metallic'].default_value=.974 if key=='inox' else .724 if 'bronze' in key or key=='agedcopper' else .37
        bs.inputs['Roughness'].default_value=.066 if key=='inox' else .155 if key in ('rubygloss','bluecoat') else .427
        bs.inputs['Coat Weight'].default_value=.466 if key!='inox' else .27
        if key=='inox':
            out=nd.get('Material Output')
            m.diffuse_color=linear('8d9b9f')
    if key=='shoplinen':
        bs.inputs['Emission Color'].default_value=linear('ffca81')
        bs.inputs['Emission Strength'].default_value=.591
    if key in ('nightlight','tilelight'):
        bs.inputs['Emission Color'].default_value=linear('ffdaae' if key=='nightlight' else 'ebe5dd')
        bs.inputs['Emission Strength'].default_value=.458 if key=='nightlight' else .079
    if key in ('yijceiling','yijlight','mdlight'):
        bs.inputs['Emission Color'].default_value=linear('ffe9c7' if key=='yijceiling' else 'fff1dd')
        bs.inputs['Emission Strength'].default_value=.78 if key=='yijceiling' else 3.301
    if key in ('cafeblonde','cafefibre','cafearrow','cafefawn','cafeteria','cafedark'):
        tc=node(nd,'TexCoord',-1320,-300)
        v=vmath(nd,'MULTIPLY',-1090,-310,(8.42,1.537,14.11));link(tc.outputs['Object'],v.inputs[0])
        n=node(nd,'TexNoise',-867,-295)
        link(v.outputs[0],n.inputs[0]);n.inputs['Scale'].default_value=4.741;n.inputs['Detail'].default_value=3.788
        tint=node(nd,'MixRGB',-224,145,'白蜡木细纹')
        tint.inputs[1].default_value=tuple(c*.695 for c in bs.inputs['Base Color'].default_value[:3])+(1.,)
        tint.inputs[2].default_value=tuple(c*1.152 for c in bs.inputs['Base Color'].default_value[:3])+(1.,)
        link(n.outputs[0],tint.inputs[0]);link(tint.outputs[0],bs.inputs['Base Color'])
        bs.inputs['Roughness'].default_value=.343
    if key in ('boatlamp','clubletters'):
        bs.inputs['Emission Color'].default_value=linear('fffbf3')
        bs.inputs['Emission Strength'].default_value=4.23 if key=='boatlamp' else .586
    if key in ('scullblue','scullred','scullgold','sculldove','scullwhite','scullink'):
        bs.inputs['Roughness'].default_value=.271
        bs.inputs['Coat Weight'].default_value=.736;bs.inputs['Coat Roughness'].default_value=.114
    if key in ('aclit','acrearlight'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value=5.67 if key=='aclit' else 3.71
    if key in ('kstriplight','klight','kslide','kscreenlit'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'kstriplight':4.2,'klight':2.6,'kslide':.872,'kscreenlit':.914}[key]
    if key=='drmirror':
        bs.inputs['Base Color'].default_value=linear('f6f9f9')
        bs.inputs['Metallic'].default_value=1.
        bs.inputs['Roughness'].default_value=.039
        bs.inputs['Coat Weight'].default_value=.79
    if key in ('drstrip','drlit','drlamp'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'drlit':3.8,'drstrip':4.8,'drlamp':2.133}[key]
    if key.startswith(('nylid','nybeech','nyhoney','zxoak','zxash','zxmaple','zxback','drplank','drgrain','drbeech','drash','drslat','drtan','kwoak','kwbirch','kwwicker','kwteak','kwcoffee3','kwcoffee2','kwbrown','kwbench','kwcedar','kwwalnut','kwsoffit')):
        tc=node(nd,'TexCoord',-1452,0)
        ns=vmath(nd,'MULTIPLY',-1232,0,(1.73,29.,1.94) if key.startswith(('zxash','zxmaple','drplank','kwoak','kwcedar','kwbench','kwwalnut','kwsoffit')) else (34.,26.,3.6))
        link(tc.outputs['Object'],ns.inputs[0])
        noise=node(nd,'TexNoise',-1012,0)
        noise.inputs['Scale'].default_value=1.9;noise.inputs['Detail'].default_value=4.71
        link(ns.outputs[0],noise.inputs['Vector'])
        ramp=node(nd,'ValToRGB',-714,0)
        ramp.color_ramp.elements[0].position=.267
        ramp.color_ramp.elements[0].color=(.596,.563,.451,1.)
        ramp.color_ramp.elements[1].position=.691
        ramp.color_ramp.elements[1].color=(1.071,1.098,1.148,1.)
        link(noise.outputs['Fac'],ramp.inputs[0])
        mixer=node(nd,'MixRGB',-341,-30)
        mixer.blend_type='MULTIPLY';mixer.inputs[0].default_value=.479
        mixer.inputs[1].default_value=bs.inputs['Base Color'].default_value
        link(ramp.outputs[0],mixer.inputs[2])
        link(mixer.outputs[0],bs.inputs['Base Color'])
        bs.inputs['Roughness'].default_value=.426
        bs.inputs['Coat Weight'].default_value=.137
    if key in ('nwlit','nwmenu','nwled'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'nwlit':4.68,'nwmenu':3.248,'nwled':5.442}[key]
    if key in ('pgstrip','foodlit','caflit','cafecream'):
        bs.inputs['Emission Color'].default_value=linear('fff8eb' if key in ('pgstrip','foodlit') else 'ffcf9c')
        bs.inputs['Emission Strength'].default_value=3.934 if key=='caflit' else 5.18 if key!='cafecream' else .45
    if key in ('vclite','vcflare','vcbulb','zzlight','vccode','vcchart'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'vcbulb':4.451,'vcflare':.651,'zzlight':1.934}.get(key,.579)
    if key.startswith(('zzpane','vcglass')) or key in ('zzdoor','zzblue'):
        bs.inputs['Metallic'].default_value=.31
        bs.inputs['Roughness'].default_value=.113
        bs.inputs['Coat Weight'].default_value=.541
    if key in ('vcchrome','vcsilver','vcbolt','vciron','vcaloy','zzchrome','zzsteel','vcmotor','vchinge'):
        bs.inputs['Metallic'].default_value=.72
        bs.inputs['Roughness'].default_value=.278
    if key in ('vcorange','vcarm','vcyellow','vcfloor','vctile','vcblue','vcrib','vcblack','vccoat','vcdiag'):
        bs.inputs['Coat Weight'].default_value=.517
        bs.inputs['Roughness'].default_value=.28 if key in ('vcfloor','vctile','vcblue','vcrib') else .193
    if key in ('nyglow','nystrip','nywarm','nyscreen','nyorange','nyember'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'nyglow':8.431,'nystrip':4.71,'nywarm':1.56}.get(key,.871)
    if key in ('nynickel','nygrid','nybrass','nybronze','nyrivet','nytool','nyface','nycorner'):
        bs.inputs['Metallic'].default_value=.681
        bs.inputs['Roughness'].default_value=.293
    if key.startswith(('nyglass','nyjade')) or key in ('nytear','nyred','nyacrylic','nybody','nystripes','nycar','nycanopy'):
        bs.inputs['Metallic'].default_value=.386 if key.startswith('nyglass') else .169
        bs.inputs['Roughness'].default_value=.159 if key.startswith('nyglass') else .235
        bs.inputs['Coat Weight'].default_value=.533
    if key in ('nypiano','nylacquer','nysharp','nykey','nyink','nytyre','nyleather'):
        bs.inputs['Roughness'].default_value={'nylacquer':.071,'nypiano':.132,'nykey':.214,'nysharp':.156}.get(key,.452)
        if key in ('nylacquer','nypiano','nysharp'):
            bs.inputs['Coat Weight'].default_value=.941
            bs.inputs['Coat Roughness'].default_value=.086
    if key in ('nyrock','nyrock2','nyrock3'):
        bs.inputs['Roughness'].default_value=.228
        bs.inputs['Coat Weight'].default_value=.296
    if key in ('zxvelum','zxled','zxsnow','zxwhite','zxnavy','zxblue','zxindigo','zxflare','zxcyan','zxsky','zxaqua'):
        bs.inputs['Emission Color'].default_value=m.diffuse_color
        bs.inputs['Emission Strength'].default_value={'zxvelum':.552,'zxled':8.14,'zxsnow':1.63,'zxwhite':1.183}.get(key,.942)
    if key.startswith('zxg') and key[3:].isdigit():
        bs.inputs['Metallic'].default_value=.35
        bs.inputs['Roughness'].default_value=.182
        bs.inputs['Coat Weight'].default_value=.486
    if key in ('zxchrome','zxmesh','zxbrass','zxbronze','zxalum','zxwire','zxmill'):
        bs.inputs['Metallic'].default_value=.697
        bs.inputs['Roughness'].default_value=.314
    if key in ('kwvelum','kwatrium','kwLED'):
        bs.inputs['Emission Color'].default_value=linear(PALETTE[key])
        bs.inputs['Emission Strength'].default_value={'kwvelum':.971,'kwatrium':1.658,'kwLED':.192}[key]
    if key in ('kwtile','kwtile2','kwtile3','kwstripe','kwbrown','kwcoffee2','kwcoffee3'):
        bs.inputs['Roughness'].default_value=.284
        bs.inputs['Coat Weight'].default_value=.287
        bs.inputs['Coat Roughness'].default_value=.163
    if key in ('kwsteel','kwstain','kwmetal','kwmetal2','kwmetal3','kwletter','kwrim','kwgold'):
        bs.inputs['Metallic'].default_value=.59
        bs.inputs['Roughness'].default_value=.304
    if key in ('kwmetal','kwmetal2','kwmetal3'):
        # Horizontal mill lines on the two faces and the thin metal return.
        geo=node(nd,'NewGeometry',-945,105)
        scale=vmath(nd,'MULTIPLY',-723,105,(1.35,1.35,391.))
        link(geo.outputs['Position'],scale.inputs[0])
        brush=node(nd,'TexNoise',-506,132)
        brush.inputs['Scale'].default_value=1.
        brush.inputs['Detail'].default_value=2.
        link(scale.outputs[0],brush.inputs['Vector'])
        sheen=node(nd,'ValToRGB',-268,172)
        a,b=sheen.color_ramp.elements
        a.position=.267
        a.color=(.216,.216,.216,1.)
        b.position=.746
        b.color=(.497,.497,.497,1.)
        link(brush.outputs['Fac'],sheen.inputs[0])
        link(sheen.outputs[0],bs.inputs['Roughness'])
        bump=node(nd,'Bump',-110,-159)
        bump.inputs['Strength'].default_value=.194
        bump.inputs['Distance'].default_value=.00031
        link(brush.outputs['Fac'],bump.inputs['Height'])
        link(bump.outputs[0],bs.inputs['Normal'])
        bs.inputs['Metallic'].default_value=.735
    if key in ('pgglyph','pgsteel','pgfin','pgalloy','pgrailcap','pgbrushed','pgrail'):
        bs.inputs['Metallic'].default_value=.54 if key=='pgglyph' else .39
        bs.inputs['Roughness'].default_value=.329
    if key in ('rxsilver','rxskin','rxrail','rxfin','rxwhite','rxframe','rxflute','rxbronze','rxpost','rxcrown','rxband','rxmesh'):
        bs.inputs['Metallic'].default_value=.38
        bs.inputs['Roughness'].default_value=.331
    if key in ('rxsoffit','rxchannel','rxpost','rxflute','rxcable'):
        bs.inputs['Roughness'].default_value=.42
        bs.inputs['Metallic'].default_value=.352
    if key in ('rxglass','rxskyglass'):
        trans=node(nd,'BsdfTransparent',384,-242)
        trans.inputs[0].default_value=(.85,.915,.976,1.)
        mix=node(nd,'MixShader',798,-184)
        mix.inputs[0].default_value=.436
        bs.inputs['Metallic'].default_value=.852
        bs.inputs['Roughness'].default_value=.075
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        link(mix.outputs[0],nd.get('Material Output').inputs[0])
    if key in ('dcskyglass','tjroundglass') or key in ('postglass','clearvehicle','yijglass','yijglassrail','arailglass','atriumtopglass','pgclear','dishglass','cafeview','clubview','orchardglass','orchardmilk','ventureclear','sharedpane','yucourtglass','drglass'):
        trans=node(nd,'BsdfTransparent',384,-242)
        trans.inputs[0].default_value=(.934,.965,.98,1.) if key.startswith('yij') else (.963,.947,.902,1.)
        mix=node(nd,'MixShader',798,-184)
        mix.inputs[0].default_value=.623 if key=='orchardmilk' else .88 if key=='orchardglass' else .928 if key=='atriumtopglass' else .793 if key=='arailglass' else .605 if key=='yijglass' else .738 if key=='dcskyglass' else .854 if key=='tjroundglass' else .817
        if key=='tjroundglass':
            trans.inputs[0].default_value=(.78,.878,.942,1.)
            bs.inputs['Metallic'].default_value=.936
            bs.inputs['Roughness'].default_value=.069
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        out=nd.get('Material Output');out.location=(999.,67);link(mix.outputs[0],out.inputs[0])
    if key in ('gdleaf','gdshade','gdvege','gdfern','gdleafshade','gdwaxy','gdbroad','gdvein'):
        bs.inputs['Specular IOR Level'].default_value=.37
        bs.inputs['Roughness'].default_value=.376
        trans=node(nd,'BsdfTranslucent',42,-186)
        trans.inputs[0].default_value=m.diffuse_color
        mix=node(nd,'MixShader',701,-136)
        mix.inputs[0].default_value=.277
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        link(mix.outputs[0],nd.get('Material Output').inputs[0])
    if key in ('gdred','gdlight','gdbow','gdcrease'):
        bs.inputs['Roughness'].default_value=.345
        bs.inputs['Sheen Weight'].default_value=.255
        bs.inputs['Sheen Tint'].default_value=(.923,.127,.162,1.)
    if key in ('gdmetal','gdsteel'):
        bs.inputs['Metallic'].default_value=.821
        bs.inputs['Roughness'].default_value=.353
    if key=='insecteye':
        bs.inputs['Roughness'].default_value=.216
        bs.inputs['Coat Weight'].default_value=.433
        bs.inputs['Coat Roughness'].default_value=.11
    if key=='insectwing':
        bs.inputs['Roughness'].default_value=.196
        trans=node(nd,'BsdfTransparent',117,-283)
        trans.inputs[0].default_value=(.987,.955,.943,1.)
        mix=node(nd,'MixShader',703,-161)
        mix.inputs[0].default_value=.771
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        link(mix.outputs[0],nd.get('Material Output').inputs[0])
    if key.startswith(('crown_','blade_','bloom_','sakura_')):
        obj=node(nd,'ObjectInfo',-1102,280);info=node(nd,'ValToRGB',-860,295)
        c=m.diffuse_color
        for j,el in enumerate(info.color_ramp.elements):
            adj=[(.69,.76,.9),(1.27,1.11,.96)][j]
            el.color=tuple(min(1,f*v) for f,v in zip(c[:3],adj))+(1.,)
        link(obj.outputs['Random'],info.inputs[0]);link(info.outputs[0],bs.inputs[0])
        bs.inputs['Roughness'].default_value=.58
        bs.inputs['Specular IOR Level'].default_value=.21
        trans=node(nd,'BsdfTranslucent',90,-346)
        link(info.outputs[0],trans.inputs[0])
        mix=node(nd,'MixShader',774,-135)
        mix.inputs[0].default_value=.371 if key.startswith(('sakura_','crown_somei')) else .24 if key.startswith('crown_') else .17
        link(bs.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
        out=nd.get('Material Output');out.location=(1010,22);link(mix.outputs[0],out.inputs[0])
def sky(sc):
    if LITE:return
    w=sc.world;w.name='嘉园 · 日照与云影'
    nt=w.node_tree;nd=nt.nodes;link=nt.links.new
    bg=nd.get('Background')
    uv=node(nd,'TexCoord',-1410,10)
    mapping=node(nd,'Mapping',-1185,60)
    mapping.name='天光方向'
    link(uv.outputs['Generated'],mapping.inputs['Vector'])
    env=node(nd,'TexEnvironment',-955,70);env.image=texture('kloofendal_38d_partly_cloudy_puresky')
    env.name='白昼'
    link(mapping.outputs[0],env.inputs['Vector'])
    am=node(nd,'TexEnvironment',-955,-265);am.image=texture('wasteland_clouds_puresky');am.name='傍晚'
    link(mapping.outputs[0],am.inputs['Vector'])
    mode=node(nd,'MixRGB',-630,24);mode.name='时段'
    link(env.outputs[0],mode.inputs[1]);link(am.outputs[0],mode.inputs[2])
    lim=vmath(nd,'MINIMUM',-424,52,(5.2,5.2,5.2));link(mode.outputs[0],lim.inputs[0])
    color=vmath(nd,'MULTIPLY',-203,64,(1.26,1.085,.84))
    color.name='天空平衡';link(lim.outputs[0],color.inputs[0]);link(color.outputs[0],bg.inputs['Color'])
    bg.inputs['Strength'].default_value=1.17
    daylight(sc)
def direct_sun(sun,az,height):
    from mathutils import Vector
    el=radians(height)
    d=Vector((-cos(radians(az))*cos(el),-sin(radians(az))*cos(el),-sin(el)))
    sun.rotation_euler=d.to_track_quat('-Z','Y').to_euler()

def daylight(sc,az=-103,late=False):
    if '时段' not in sc.world.node_tree.nodes:return
    nd=sc.world.node_tree.nodes
    sun=bpy.data.objects.get('午后阳光')
    nd['时段'].inputs[0].default_value=float(late)
    nd['天光方向'].inputs['Rotation'].default_value[2]=radians(-36.-az)
    nd['天空平衡'].inputs[1].default_value=(1.32,1.08,1.05) if late else (.795,.994,1.31)
    nd['Background'].inputs['Strength'].default_value=.293 if late else .794
    sun.data.color=(1.,.711,.445) if late else (1.,.878,.744)
    sun.data.energy=7.15 if late else 4.28
    sun.data.angle=radians(1.1 if late else 1.35)
    direct_sun(sun,az,7.65 if late else 37.79)
    sc.view_settings.exposure=.66 if late else .39
