import * as T from 'three';
import {skyLight} from './skylight.js';
import {getSurfaces} from './loader.js';
import {roomLighting} from './lighting.js';

export const vertex=`
  attribute vec4 dye;
  attribute vec4 recipe;
  attribute vec3 curveNormal;
  varying vec4 RGB;
  varying vec4 info;
  varying vec3 relative;
  varying vec3 smoothN;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;
    relative=p.xyz-cameraPosition;
    smoothN=curveNormal;
    #ifdef USE_INSTANCING
      smoothN=mat3(instanceMatrix)*smoothN;
    #endif
    RGB=vec4(dye.rgb*(1./255.),dye.a);
    #ifdef USE_INSTANCING
      RGB.a+=256.;
    #endif
    info=recipe;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`;
export const depthVertex=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`;
export const depthFragment=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`;
export const surface=`
  precision highp sampler2DArray;
  ${roomLighting}
  uniform sampler2DArray tiles;
  uniform highp sampler2D depth0;
  uniform mat4 shadow0;
  uniform vec2 bias0;
  uniform mat4 shadowLocal;
  uniform highp sampler2D depthLocal;
  uniform float nearShading;
  uniform vec3 biasLocal;
  uniform sampler2D irradiance;
  uniform sampler2D paneMap;
  uniform mat4 paneProjection;
  uniform vec4 panePlane;
  uniform float paneWeight;
  uniform sampler2D refWater;
  uniform mat4 refProjection;
  uniform float reflection;
  uniform float refLevel;
  uniform vec4 refPlane;
  uniform float wallReflection;
  uniform vec3 sun;
  uniform vec3 paper;
  uniform float cut;
  uniform float night;
  uniform float gold;
  uniform float clay;
  uniform float inside;
  uniform float quality;
  uniform float outside;
  uniform float textures;
  uniform vec2 kernel;
  uniform float pass;
  uniform float selected;
  ${skyLight}
  varying vec4 RGB;
  varying vec4 info;
  varying vec3 relative;
  varying vec3 smoothN;
  float hash(vec2 uv){
    vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
  }
  float valueNoise(vec2 p){
    vec2 k=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(k),hash(k+vec2(1.,0.)),u.x),
               mix(hash(k+vec2(0.,1.)),hash(k+1.),u.x),u.y);
  }
  // Project each tap back onto the receiver plane, including nearest-texel
  // rounding. A constant depth offset leaves moire on sloping paving at low
  // sun angles, and increasing it detaches the shadow from small objects.
  float occluder(highp sampler2D tex,vec3 uv,vec2 move,vec2 scale,vec2 slope){
    vec2 f=uv.xy/scale.x;
    vec2 v=clamp(floor(f+move)+.5,vec2(.5),vec2(1./scale.x-.5));
    float depth=texelFetch(tex,ivec2(v),0).r;
    float ref=uv.z+dot(slope,v-f)*scale.y;
    float bias=scale.y*(.148+.042*length(slope))+.0000006;
    return ref-depth-bias;
  }
  vec4 ringGap(highp sampler2D tex,vec3 uv,vec2 a,vec2 scale,vec2 slope){
    vec2 b=vec2(-a.y,a.x);
    return vec4(occluder(tex,uv,a,scale,slope),occluder(tex,uv,-a,scale,slope),
                occluder(tex,uv,b,scale,slope),occluder(tex,uv,-b,scale,slope));
  }
  float campusShade(vec3 w,vec2 slope){
    vec3 p=(shadow0*vec4(w,1.)).xyz*.5+.5;
    vec3 q=abs(p-.5);
    if(max(q.x,max(q.y,q.z))>=.499)return 0.;
    float v=step(0.,occluder(depth0,p,vec2(0.),bias0,slope));
    if(quality<.3)return v;
    vec2 a=mat2(kernel,vec2(-kernel.y,kernel.x))*vec2(.648,1.119);
    float z=dot(step(0.,ringGap(depth0,p,a,bias0,slope)),vec4(1.));
    float avg=(z+v*1.55)/5.55;
    if(quality>.89&&bias0.y<.00026){
      vec4 outer=ringGap(depth0,p,a*1.931,bias0,slope);
      avg=mix(avg,dot(step(0.,outer),vec4(.25)),.244);
    }
    return avg;
  }
  float detailShade(vec3 p,vec2 slope){
    float dz=occluder(depthLocal,p,vec2(0.),biasLocal.xy,slope);
    float v=step(0.,dz);
    if(quality<.3)return v;
    // Estimate the penumbra in world units from all four blockers.
    vec2 e=mat2(kernel,vec2(-kernel.y,kernel.x))*vec2(.73,.691);
    vec4 nearby=ringGap(depthLocal,p,e,biasLocal.xy,slope);
    float sum=v+dot(step(0.,nearby),vec4(1.));
    float gap=(max(0.,dz)+dot(max(nearby,vec4(0.)),vec4(1.)))/max(1.,sum);
    float radius=clamp(.824+biasLocal.z*gap,1.412,7.54);
    vec4 outer=ringGap(depthLocal,p,e*radius,biasLocal.xy,slope);
    float other=dot(step(0.,outer),vec4(.25));
    return mix(sum*.2,other,mix(.28,.586,smoothstep(1.5,6.,radius)));
  }
  float shade(vec3 w,vec3 N){
    vec3 right=normalize(vec3(-sun.y,sun.x,0.));
    float tilt=dot(N,sun);
    vec2 slope=vec2(dot(N,right),dot(N,cross(sun,right)))*sign(tilt)/max(.045,abs(tilt));
    vec3 p=(shadowLocal*vec4(w,1.)).xyz*.5+.5;
    vec3 q=abs(p-.5);
    float edge=max(q.x,max(q.y,q.z));
    float localWeight=nearShading*(1.-smoothstep(.419,.49,edge));
    float light=0.;
    if(localWeight>.001)light=detailShade(p,slope);
    if(localWeight<.999)light=mix(campusShade(w,slope),light,localWeight);
    return light;
  }
  vec3 skyRef(vec3 ray){
    float k=smoothstep(-.115,.246,ray.z);
    vec3 sky=mix(vec3(.76,.845,.86),vec3(.26,.514,.716),smoothstep(.03,.77,ray.z));
    float cloud=smoothstep(.428,.721,valueNoise(ray.xy*vec2(18.,12.)/(.55+abs(ray.z))*1.3));
    if(gold>.5){
      float beam=max(dot(ray,sun),0.);
      sky=mix(vec3(1.,.764,.554),vec3(.325,.557,.735),smoothstep(.0,.61,ray.z));
      sky+=vec3(.321,.195,.074)*pow(beam,7.)+vec3(1.,.762,.443)*pow(beam,760.);
    }
    float line=.93+.122*hash(floor(ray.xy*5.));
    vec3 env=sky+cloud*.117;
    if(daylightReady>.5)env=daylightColor(ray,1.39);
    return mix(vec3(.125,.213,.228)*line,env,k);
  }
  void main(){
    vec3 xyz=relative+cameraPosition;
    if(xyz.z>cut||(reflection<-.5&&dot(refPlane,vec4(xyz,1.))<=.002))discard;
    vec3 look=-relative;
    float dst=length(look);
    vec3 eye=look/max(.0001,dst);
    vec3 nf=cross(dFdx(relative),dFdy(relative));
    vec3 normal=nf*inversesqrt(max(dot(nf,nf),1e-30));
    float sh=shade(xyz,normal);
    float nq=dot(smoothN,smoothN);
    if(nq>.063){
      vec3 n=smoothN*inversesqrt(nq);
      if(dot(n,eye)<0.)n=-n;
      normal=normalize(mix(normal,n,.942));
    }
    float lum=max(0.,dot(normal,sun));
    float day=lum*(1.-sh);
    float up=normal.z*.5+.5;
    float fres=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
    vec3 ref=reflect(-eye,normal);
    float spec=pow(clamp(dot(ref,sun),0.,1.),33.);
    int kind=int(RGB.a+.4)&255;
    bool leaf=(kind==3||kind==11||kind==19);
    bool windowPane=(kind==2||kind==8);
    vec3 base=RGB.rgb;
    float opacity=1.;
    if(pass>1.5){
      gl_FragColor=vec4(paper*(1.-sh*.143),1.);
      return;
    }
    if(info.x>.5 && dst<294. && textures>.5 && clay<.5 && quality>.15){
      vec3 a=abs(normal);
      vec2 uv=a.z>=max(a.x,a.y)?xyz.xy:a.x>a.y?xyz.yz:xyz.xz;
      uv*=25./max(1.,info.y);
      vec3 sampleC=texture(tiles,vec3(uv,info.x-1.)).rgb;
      vec3 meanC=textureLod(tiles,vec3(uv,info.x-1.),10.).rgb;
      vec3 ratio=clamp((sampleC+.065)/(meanC+.065),.16,1.88);
      float amount=clamp(info.z*.0044,0.,.96)*(1.-smoothstep(58.,294.,dst));
      base*=mix(vec3(1.),ratio,amount);
      base+=.07*(sampleC-meanC);
    }
    if(kind==4){
      float patches=.934+.073*sin(xyz.x*.139+.9)*sin(xyz.y*.071)+.044*hash(floor(xyz.xy*1.31));
      base*=patches*vec3(.913,.984,.934);
    }
    if(kind==19&&quality>.24){
      // Stable mottling on the clipped hedge proxy, filtered as each clump
      // falls below one screen pixel. Nearby foliage has its own geometry.
      vec2 p=xyz.xy+vec2(.49,-.69)*xyz.z;
      vec2 dx=dFdx(p),dy=dFdy(p);
      float pix=max(length(dx),length(dy));
      float coarse=valueNoise(p*2.9);
      float fine=valueNoise(p*17.7);
      float speck=hash(floor(p*34.));
      float mask=1.-smoothstep(.045,.31,pix);
      base*=(1.085+.39*(coarse-.5)+.59*mask*(fine-.5)+.42*(speck-.5)*(1.-smoothstep(.017,.085,pix)));
      base+=vec3(.084,.072,.037)*smoothstep(.53,.87,fine)*mask;
    }
    if(kind==9&&dst<60.&&quality>.24){
      vec3 an=abs(normal);
      vec2 point=an.z>.65?xyz.yx:vec2(xyz.x+xyz.y,xyz.z);
      float bend=.0037*valueNoise(point*vec2(7.7,1.19))+.0085*valueNoise(point*vec2(1.71,.593));
      point.x+=bend;
      float pitch=max(length(dFdx(point)),length(dFdy(point)));
      float grain=valueNoise(point*vec2(26.1,1.24))-.5;
      float pore=valueNoise(point*vec2(364.,7.171))-.5;
      float fine=sin((point.x+.028*grain)*417.);
      float fibres=.107*pore+.039*fine;
      base*=.992+.142*grain+fibres*(1.-smoothstep(.002,.016,pitch));
    }
    if(leaf){
      float t=sin(xyz.x*.42+sin(xyz.y*.58))*.5+.5;
      float wash=1.-smoothstep(.53,.737,base.r);
      base=mix(base,vec3(.22,.401,.26),.113*wash)*mix(1.,.891+t*.146,wash);
    }
    vec3 fill=vec3(.478,.531,.588)+up*vec3(.236,.234,.241);
    vec3 energy=fill+day*vec3(.509,.455,.374);
    energy*=1.-sh*.061;
    if(leaf){
      energy=mix(energy,vec3(.587,.652,.622)+day*.56,.26);
      float pale=smoothstep(.56,.872,base.r);
      float back=max(0.,dot(-normal,sun))*(1.-sh);
      energy=mix(energy,vec3(.801,.758,.754)+day*vec3(.344,.308,.256)+back*vec3(.266,.221,.156),.817*pale);
    }
    if(gold>.5){
      energy=vec3(.357,.418,.538)+vec3(.211,.209,.193)*up+day*vec3(.792,.461,.195);
      if(leaf){
        energy+=day*vec3(.224,.115,.019);
        energy+=vec3(.346,.162,.025)*pow(max(0.,dot(-eye,sun)),5.)*(1.-.62*sh);
      }
    }
    // Moving views omit the short-range horizon mask on outdoor surfaces.
    if(quality<.4)energy*=1.-.031*(1.-smoothstep(44.,118.,dst));
    vec3 glow=vec3(0.),shine=vec3(0.);
    float gloss=kind==7?.71:kind==9?.18:kind==8?.62:kind==17?.91:kind==24?.27:.047;
    if(inside>.0&&clay<.5){
      if(lightCount>0&&dst<68.&&quality>.15){
        glow=localLight(xyz,normal,ref,gloss,shine,quality<.34?min(6,lightCount):lightCount);
        glow*=1.-smoothstep(43.,68.,dst);
      }
      vec3 bounce=vec3(.608,.582,.558)+up*vec3(.209,.192,.17);
      vec3 beam=day*(gold>.5?vec3(.447,.277,.113):vec3(.297,.246,.188));
      vec3 diffuse=vec3(.714)*(1.-exp(-glow*1.682));
      vec3 interior=bounce+beam+vec3(.103,.093,.089)+diffuse-sh*.049;
      if(lightCount==0)interior+=vec3(.088,.092,.092);
      // Estimate the light lost at nearby contacts when the moving/fast
      // passes omit detailed occlusion. Only affect the incident room light.
      float missing=quality<.4?.082:quality<.84?.044:0.;
      interior*=1.-missing*(1.-smoothstep(36.,77.,dst));
      energy=mix(energy,interior,inside*(1.-smoothstep(27.,121.,dst)));
    }
    if(windowPane){
      vec3 sky=skyRef(ref);
      float f=mix(.156,.52,fres);
      base=mix(base,sky,f)+spec*.344;
      energy=mix(energy,vec3(.932),.42);
      if(kind==8&&pass>.5){
        float a=info.w/255.;
        opacity=clamp(mix(a,.117,inside)+fres*.118,.135,.87);
        if(clay>.5)opacity=.44;
      }
    }
    if(kind==7)base+=spec*.26+fres*.09;
    if(kind==24&&clay<.5&&quality>.15){
      // Keep the seamless rehearsal floor continuous. The light clouding
      // follows the Blender finish at 1.86 cycles per metre. Filter the
      // fine rubber grain before the pitch falls below one screen pixel.
      vec2 p=xyz.xy;
      float pitch=max(length(dFdx(p)),length(dFdy(p)));
      float wide=valueNoise(p*1.86)-.5;
      float medium=valueNoise(p*4.16)-.5;
      float grain=valueNoise(p*178.)-.5;
      base*=1.+.104*wide+.054*medium+.068*grain*(1.-smoothstep(.0014,.008,pitch));
      base+=vec3(.024,.026,.028)*fres;
    }
    if(kind==23&&clay<.5){
      // Cloth: broad grazing reflectance and a filtered warp/weft pattern.
      // Keep the fibres in object space so they do not swim while orbiting.
      vec3 a=abs(normal);
      vec2 uv=a.z>max(a.x,a.y)?xyz.xy:a.x>a.y?xyz.yz:xyz.xz;
      float pitch=max(length(dFdx(uv)),length(dFdy(uv)));
      float close=1.-smoothstep(.001,.0048,pitch);
      vec2 rib=sin(uv*vec2(1128.,1374.));
      float weave=.059*close*dot(rib,vec2(.59,.41));
      float pile=valueNoise(uv*107.)-.5;
      float nap=1.-smoothstep(.012,.043,pitch);
      base*=1.+weave+.088*pile*nap;
      float sheen=pow(1.-clamp(dot(normal,eye),0.,1.),2.45);
      float light=clamp(dot(energy,vec3(.26,.63,.11)),.32,1.31);
      vec3 thread=mix(vec3(.92,.938,1.),base,.257);
      base=mix(base,thread,.039+sheen*(.199+.178*up));
      base+=thread*(.036+.181*max(0.,normal.z))*(.177+smoothstep(.72,1.36,light))*(.36+.64*inside);
    }
    if(kind==21){
      // Brushed steel on the Kaiwu plaque. Filter the horizontal grain
      // once its pitch is smaller than a pixel, keeping the broad lobe.
      float x=dot(xyz.xy,vec2(-normal.y,normal.x));
      vec2 uv=vec2(x,xyz.z);
      float pitch=fwidth(xyz.z);
      float lines=(valueNoise(uv*vec2(2.46,346.))-.5)*(1.-smoothstep(.0011,.0059,pitch));
      float ripple=.48*valueNoise(uv*vec2(.88,4.41))+.52*valueNoise(uv*vec2(1.44,1.76));
      float glint=pow(max(0.,dot(ref,sun)),9.5)*(1.-sh);
      vec3 tint=mix(vec3(.385,.363,.303),vec3(.904,.943,.987),smoothstep(-.47,.44,ref.z+.13*(ripple-.5)));
      base=mix(base,tint,.282)+.116*lines+.06*(ripple-.5)+.263*glint+.146*fres;
    }
    if(kind==20){
      // Cast metal, in metres. The raised stars and lettering are meshes.
      vec2 p=xyz.xy;
      float patina=.63*valueNoise(p*8.79)+.37*valueNoise(p*47.24);
      float grain=hash(floor(p*379.))- .5;
      base*=.688+patina*.689+grain*.131*(1.-smoothstep(.82,3.76,dst));
      base+=vec3(.941,.926,.817)*(spec*.219+fres*.1+.041*up);
      energy=mix(energy,vec3(.953,.931,.892),.441);
    }
    if(kind==14||kind==15){
      // Dark, overlapping coverts give a grazing blue sheen. Down has
      // broader half-shadow and softer transmission at the edge.
      float velvet=pow(fres,.514);
      float behind=pow(max(0.,dot(-eye,sun)),3.);
      if(kind==14){
        vec3 hue=gold>.5?vec3(1.,.742,.51):vec3(.846,.904,1.);
        float satin=pow(clamp(dot(ref,sun),0.,1.),18.)*(1.-sh);
        float dark=1.-.64*smoothstep(.25,.76,base.g);
        base+=hue*dark*(.073*satin+.031*day+.087*velvet*(.735+behind*.57)+.031*up);
      }else{
        energy=mix(energy,vec3(.881,.844,.796)+.26*day,.461);
        base+=vec3(.99,.922,.861)*velvet*(.048+.133*behind);
      }
    }
    if(kind==16||kind==17){
      float e=kind==16?.066:.038;
      float point=pow(clamp(dot(ref,sun),0.,1.),kind==16?124.:94.);
      vec3 env=skyRef(ref)*mix(1.,.35,inside);
      base=mix(base,env,clamp(e+.423*fres,0.,.71));
      base+=vec3(1.,.955,.938)*point*(1.-sh)*(kind==16?.672:.327);
      if(kind==17&&inside>.3)base+=vec3(.014,.016,.023)*up;
    }
    if(kind==10){base=mix(vec3(.66,.745,.766),skyRef(ref),.25);energy=vec3(1.1);}
    if(kind==6)energy=vec3(1.096,1.058,1.018);
    vec3 reflected=vec3(0.);
    float factor=0.;
    bool water=(kind==1||kind==13);
    if(water){
      if(reflection<-.5)discard;
      bool indoor=kind==13;
      vec2 loc=xyz.xy;
      float fade=1.-smoothstep(65.,315.,dst);
      float n=valueNoise(loc*vec2(.773,3.175)+7.14);
      float d=valueNoise(loc*vec2(2.19,9.13)+1.281);
      float j=valueNoise(loc*vec2(6.771,19.1)+.49);
      float z=((n-.5)*.64+(d-.5)*.34+(j-.5)*.27)*fade;
      float e=(valueNoise(loc*vec2(8.4,4.6))-.5)*fade;
      // Vary ripple scale in world units. A raised wave ring displaces
      // the image of the opposite shore as well as its specular normal.
      float closeUp=1.-smoothstep(4.,35.,dst);
      float fine0=0.;
      if(closeUp>.001&&quality>.34){
        vec2 pos=vec2(loc.x*.845+loc.y*.535,loc.x*-.535+loc.y*.845);
        fine0=closeUp*((valueNoise(pos*vec2(17.9,51.84))-.5)*.113+
                  (valueNoise(pos*vec2(49.1,101.4))-.5)*.051);
        z+=fine0;
      }
      vec2 slope=vec2(.019*e+.025*fine0,.081*z)*(indoor?.57:1.);
      if(nq>.06){
        vec2 right=vec2(viewMatrix[0].x,viewMatrix[1].x);
        vec2 away=vec2(-right.y,right.x);
        slope+=vec2(dot(normal.xy,right),dot(normal.xy,away))*.24;
      }
      vec3 wave=normalize(ref+vec3(slope.x,slope.x*.7,slope.y));
      base=mix(vec3(.123,.279,.284),vec3(.196,.386,.423),.52+.28*sin(loc.x*.022));
      if(indoor)base=vec3(.156,.533,.672);
      float f=clamp(.091+.852*fres+.136*z,.054,.912);
      if(indoor)f*=.725;
      reflected=skyRef(wave);
      if(night>.5)reflected=mix(vec3(.107,.196,.276),reflected,.41);
      if(reflection>.5&&wallReflection<.5&&abs(refLevel-xyz.z)<.11){
        vec4 world=refProjection*vec4(xyz,1.);
        vec2 coord=world.xy/world.w*.5+.5;
        float fac=smoothstep(.0,.013,min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y)));
        vec2 uv=clamp(coord+slope*vec2(.41,.56)*fac,.001,.999);
        vec4 o=texture2D(refWater,uv);
        vec2 duv=vec2(.00041,.0008+.0017*abs(e));
        o=.53*o+.235*(texture2D(refWater,uv+duv)+texture2D(refWater,uv-duv));
        reflected=mix(reflected,o.rgb/max(.568,o.w),o.w);
      }else if(!indoor)f*=.741;
      if(indoor)opacity=clamp(.342+f*.91,.35,.94);
      factor=clamp(f+(indoor?.037:.048)*fade,0.,.83);
      base+=.096*z+.021*(j-.5)+.435*pow(clamp(dot(wave,sun),0.,1.),121.)*fade;
      energy=vec3(.931-sh*.237);
    }
    if(clay>.5){
      base=leaf?vec3(.478,.603,.528):water?vec3(.486,.677,.73):
           windowPane?vec3(.629,.719,.767):kind==5?vec3(.61,.636,.648):
           kind==4?vec3(.756,.786,.713):vec3(.901,.892,.863);
      energy=mix(energy,energy*energy,.244);
    }
    vec3 col=base*energy;
    col+=shine*(.042+.16*gloss+.127*fres);
    col*=.945+.055*smoothstep(.08,3.3,xyz.z);
    if(night>.5){
      vec3 evening=col*mix(vec3(.304,.407,.585),vec3(.532,.573,.624),inside)+vec3(.025,.032,.054);
      if(windowPane&&RGB.a<255.5){
        // Room lights belong to the building, never to parked vehicles
        // or to the transparent cases and doors in front of a lit space.
        vec2 cells=vec2(floor((xyz.x+xyz.y)*.295),floor((xyz.z+.95)*.253));
        bool discrete=kind==2&&info.w>.5;
        float state=discrete?info.w/255.:hash(cells);
        float glow=smoothstep(.435,.782,state);
        float gate=discrete?1.:smoothstep(.006,.156,fract((xyz.z+.74)/3.762));
        gate*=discrete?1.:1.-smoothstep(.881,.994,fract((xyz.z+.74)/3.762));
        vec3 lamp=mix(vec3(1.,.818,.593),vec3(.836,.917,1.),smoothstep(.769,.953,state));
        if(kind==8){
          if(abs(info.w-164.)<.5){
            // Warm continuous inner light along the gallery of the ring.
            float shade=.88+.12*max(0.,dot(eye,normal));
            evening=mix(evening,vec3(1.,.802,.563)*shade,(.648-.193*fres)*(1.-inside));
          }else evening+=vec3(.18,.142,.085)*(1.-inside);
        }else{
          float u=dot(xyz.xy,vec2(normal.y,-normal.x));
          float frame=1.-.152*abs(2.*fract(u*.714)-1.);
          float v=1.-.161*fract(xyz.z/3.9-.118);
          float amount=(.823-.498*inside)*gate*glow*(1.-smoothstep(.47,.922,abs(normal.z)));
          evening=mix(evening,lamp*frame*v,amount);
        }
      }
      if(kind==6)evening=vec3(1.,.911,.662);
      if(kind==22)evening+=base*(.758*info.w/255.);
      if(xyz.z<8.){
        float strength=texture2D(irradiance,clamp(xyz.xy/2048.+.5,0.,1.)).r*(1.-smoothstep(1.,8.,xyz.z));
        evening+=strength*vec3(.547,.391,.175)*(base*.646+.684);
      }
      if(inside>.0){
        evening+=inside*(min(glow*.417,vec3(.617))*base*vec3(1.,.897,.805)+shine*(.068+.147*fres));
        if(solo<.5&&kind!=6)evening+=inside*base*vec3(.074,.043,.014);
        if(solo>.5){
          vec3 stage=vec3(.302,.327,.39)*base+base*min(glow*.409,vec3(1.53));
          evening=mix(evening,stage+shine*(.078+.214*fres)+min(glow*.033,vec3(.092)),.942);
        }
      }
      col=evening;
    }
    if(water&&clay<.5)col=mix(col,reflected*vec3(.849,.913,.926),factor);
    // Project the scene on the dominant plane. A pane recessed by e
    // shifts the reflected eye by 2e along the plane normal.
    if(windowPane&&clay<.5&&paneWeight>0.&&reflection>-.5){
      float e=dot(panePlane,vec4(xyz,1.));
      float front=smoothstep(.9994,.99996,dot(normal,panePlane.xyz));
      float align=front*(1.-smoothstep(.098,.263,abs(e)));
      if(align>.002){
        vec4 rv=paneProjection*vec4(xyz-2.*e*panePlane.xyz,1.);
        vec2 uv=rv.xy/max(rv.w,.0001)*.5+.5;
        float edge=smoothstep(.0,.021,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
        vec2 blur=.84/vec2(textureSize(paneMap,0));
        vec4 seen=texture2D(paneMap,uv)*.52;
        seen+=.12*(texture2D(paneMap,uv+blur)+texture2D(paneMap,uv-blur)+texture2D(paneMap,uv+vec2(blur.x,-blur.y))+texture2D(paneMap,uv+vec2(-blur.x,blur.y)));
        vec3 coat=seen.rgb/max(.638,seen.a)*vec3(.828,.917,.958);
        float amount=(kind==8?.438:.506)+fres*.279;
        amount*=paneWeight*align*edge*seen.a*(1.-.58*inside)*(1.-.44*night);
        col=mix(col,coat,amount);
      }
    }
    if(kind==10&&clay<.5&&wallReflection>.5&&reflection>.5&&abs(dot(refPlane,vec4(xyz,1.)))<.0045){
      vec4 m=refProjection*vec4(xyz,1.);
      vec2 uv=clamp(m.xy/m.w*.5+.5,.001,.999);
      vec4 r=texture2D(refWater,uv);
      col=mix(col,r.rgb/max(.38,r.w)*vec3(.916,.949,.944),clamp(r.w,0.,.979));
    }
    if(gold>.5){
      float da=clamp(dot(-eye,sun),0.,1.);
      float veil=pow(da,9.)*smoothstep(.5,132.,dst)*(.3-.23*inside);
      col=mix(col,vec3(1.,.74,.436),veil);
      if(water)col+=vec3(1.,.717,.362)*pow(clamp(dot(ref,sun),0.,1.),137.)*(.32+.46*valueNoise(xyz.xy*vec2(12.,35.)));
    }
    if(inside>.01&&clay<.5&&kind!=6){
      // Roll off bright patches without flattening the hues on lettering.
      vec3 excess=max(vec3(0.),col-.78);
      vec3 tone=col-excess+excess/(1.+excess*3.373);
      float y=dot(tone,vec3(.2126,.7152,.0722));
      col=mix(col,mix(tone,vec3(y),.055),inside);
    }
    if(selected>.0)col=mix(col,night>.5?vec3(.972,.782,.434):vec3(.087,.711,.597),selected*(.13+.15*fres));
    if(cut<90.&&cut-xyz.z<clamp(dst*.0019,.027,.123))col=mix(col,vec3(1.,.424,.209),.91);
    // Keep aerial terrain legible, even when off-campus context is on.
    float horizon=outside*(1.-smoothstep(46.,156.,cameraPosition.z));
    float fog=mix(.214*smoothstep(280.,4370.,dst),1.-exp(-pow(max(0.,dst-142.)/1740.,1.25)),horizon);
    col=mix(col,paper,fog);
    gl_FragColor=vec4(col,opacity);
  }
`;
export function surfaceTiles(){
  const empty=new T.DataArrayTexture(new Uint8Array([255,255,255,255]),1,1,1);
  empty.needsUpdate=true;
  return empty;
}
export async function loadTiles(maxSize){
  const items=await getSurfaces();
  const w=Math.min(maxSize,1024);
  const c=document.createElement('canvas');
  c.width=w;c.height=w;
  const g=c.getContext('2d',{willReadFrequently:true});
  const bytes=new Uint8Array(w*w*4*items.length);
  for(let i=0;i<items.length;i++){
    const img=new Image();
    img.src=items[i];await img.decode();
    g.drawImage(img,0,0,w,w);
    bytes.set(g.getImageData(0,0,w,w).data,i*4*w*w);
    items[i]='';
  }
  const t=new T.DataArrayTexture(bytes,w,w,items.length);
  t.format=T.RGBAFormat;t.generateMipmaps=true;t.magFilter=T.LinearFilter;
  t.minFilter=T.LinearMipmapLinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;
  t.anisotropy=4;t.needsUpdate=true;
  return t;
}

// A single full-screen pass adds contact shading using scene depth. It also
// fills uncovered pixels with a sky at street level (paper in tabletop mode).
export const quadV=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const ambientPass=`
  // A half-resolution horizon pass at rest. Output is RGB bounce multiplied
  // by occlusion, plus the occlusion in alpha. No display history here.
  varying vec2 at;
  uniform sampler2D image0;
  uniform highp sampler2D sceneZ;
  uniform vec2 pixel;
  uniform vec2 kernel;
  uniform vec2 lens;
  uniform vec2 nf;
  uniform vec2 offset0;
  float depth(vec2 p){
    float v=textureLod(sceneZ,p,0.).r;
    return nf.x*nf.y/(nf.y+v*(nf.x-nf.y));
  }
  // Reconstruct a view-space offset directly, so the subtraction remains
  // accurate even at centimetre scale. z is the positive camera distance.
  vec3 surfaceDelta(vec2 offset,vec2 ray,float z,float depthThere){
    return vec3(ray*(depthThere-z)+2.*lens*offset*depthThere,z-depthThere);
  }
  vec3 tangentAt(vec2 uv,vec2 dir,vec2 ray,float z){
    float lo=depth(uv-dir);
    float hi=depth(uv+dir);
    return abs(lo-z)<abs(hi-z)?-surfaceDelta(-dir,ray,z,lo):surfaceDelta(dir,ray,z,hi);
  }
  // Integrate the horizon in each direction from near to far. A distant
  // surface can only cover angles left open by earlier samples. Very thin
  // rails and grass keep a local contact shadow without dark screen halos.
  vec4 contact(vec2 uv,float z){
    vec2 ray=(uv*2.-1.+offset0)*lens;
    float mpp=max(1.e-7,2.*lens.y*pixel.y*z);
    float reach=min(1.32,z*.377+.006);
    float radius=clamp(reach/mpp,3.2,139.);
    reach=radius*mpp;
    vec3 tx=tangentAt(uv,vec2(pixel.x,0.),ray,z);
    vec3 ty=tangentAt(uv,vec2(0.,pixel.y),ray,z);
    vec3 normal=cross(tx,ty);
    normal*=inversesqrt(max(dot(normal,normal),1.e-33));
    if(dot(normal,vec3(-ray,1.))<0.)normal=-normal;
    float weight=1.-smoothstep(6.,27.,min(length(tx),length(ty))/mpp);
    float depthError=z*(z/nf.x)*1.76e-7;
    float phi=fract(52.982*fract(dot(floor(uv/pixel),vec2(.06711056,.00583715))));
    float theta=(phi-.5)*.51;
    vec2 dir=mat2(kernel,vec2(-kernel.y,kernel.x))*vec2(cos(theta),sin(theta));
    float sum=0.;
    vec3 bounce=vec3(0.);
    for(int i=0;i<8;i++){
      float horizon=0.;
      float jitter=fract(float(i)*.38196+kernel.y*.511)*.66+.34*phi;
      for(int k=0;k<5;k++){
        float f=(float(k)+.44+.69*jitter)*.2;
        float distancePx=1.26+(radius-1.26)*f*f*f;
        vec2 v=round(dir*distancePx)*pixel;
        vec2 pos=uv+v;
        if(any(greaterThan(abs(pos-.5),vec2(.5))))break;
        float nextZ=depth(pos);
        vec3 off=surfaceDelta(v,ray,z,nextZ);
        float r2=dot(off,off);
        float cosN=(dot(normal,off)-depthError)*inversesqrt(max(1.e-17,r2));
        float fade=1.-smoothstep(.012,1.02,r2/(reach*reach));
        float gate=1.-smoothstep(3.6,13.7,abs(off.z)/(mpp*distancePx));
        float cover=max(0.,cosN-.076)*fade*gate;
        float gain=max(0.,cover-horizon);
        if(gain>.012){
          vec4 c=textureLod(image0,pos,0.);
          bounce+=gain*c.rgb*c.a;
        }
        horizon=max(horizon,cover);
      }
      sum+=horizon;
      dir=mat2(.70710678,.70710678,-.70710678,.70710678)*dir;
    }
    vec3 indirect=bounce/max(.00001,sum);
    float dark=clamp(sum*(1.086/8.),0.,.424)*weight;
    return vec4(indirect*dark,dark);
  }
  void main(){
    vec2 uv=(floor(at/pixel)+.5)*pixel;
    float z=depth(uv);
    if(z>84.||z>=nf.y*.985){gl_FragColor=vec4(0.);return;}
    gl_FragColor=contact(uv,z);
  }
`;
export const quadF=`
  uniform sampler2D image0;
  uniform vec2 kernel;
  uniform float weight;
  uniform highp sampler2D sceneZ;
  uniform vec2 pixel;
  uniform vec2 lens;
  uniform vec2 optics;
  uniform vec3 paper;
  uniform float exterior;
  uniform float night;
  uniform float gold;
  uniform float quality;
  uniform float ortho;
  uniform vec2 nf;
  uniform mat3 skyTurn;
  uniform vec2 offset0;
  uniform vec3 sun;
  varying vec2 at;
  ${skyLight}
  float depth(vec2 p){
    float v=textureLod(sceneZ,p,0.).r;
    if(ortho>.5)return mix(nf.x,nf.y,v);
    return nf.x*nf.y/(nf.y+v*(nf.x-nf.y));
  }
  uniform float aoEnabled;
  uniform sampler2D indirectLight;
  // A joint bilateral reconstruction. Re-evaluate the depth of each tap
  // at its source pixel. Thin handles do not darken the wall behind them.
  vec4 contactAt(vec2 uv,float z){
    vec2 dims=vec2(textureSize(indirectLight,0));
    vec2 center=uv*dims-.5;
    vec4 total=vec4(0.);
    float norm=.0003;
    float scale=max(1.e-7,2.*lens.y*pixel.y*z);
    for(int y=-1;y<=1;y++){
      for(int x=-1;x<=1;x++){
        vec2 cell=floor(center+.5)+vec2(x,y);
        vec2 c=(cell+.5)/dims;
        vec2 s=(floor(c/pixel)+.5)*pixel;
        vec2 d=(s-uv)/pixel;
        float delta=(depth(s)-z)/scale;
        float w=exp2(-.214*dot(d,d)-.0216*delta*delta);
        total+=textureLod(indirectLight,c,0.)*w;
        norm+=w;
      }
    }
    return total/norm;
  }
  float noise0(vec2 p){
    vec3 p3=fract(p.xyx*.1031);
    p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
  }
  float noise1(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(noise0(i),noise0(i+vec2(1.,0.)),f.x),
               mix(noise0(i+vec2(0.,1.)),noise0(i+1.),f.x),f.y);
  }
  vec3 overhead(){
    if(exterior<.01)return paper*(1.018-.038*dot(at-.5,at-.5));
    vec3 d=normalize(skyTurn*vec3((at*2.-1.+offset0)*lens,-1.));
    if(daylightReady>.5)return mix(paper,daylightColor(d,0.),exterior);
    float h=max(0.,d.z),k=smoothstep(-.03,.83,h);
    vec3 sky=mix(vec3(.849,.901,.929),vec3(.227,.522,.818),pow(k,.49));
    vec2 uv=d.xy/(.258+h)*4.37;
    float norm=noise1(uv)*.54+noise1(uv*1.955-.312)*.26+noise1(uv*4.157)*.136+noise1(uv*10.73)*.064;
    float cloud=smoothstep(.414,.698,norm);
    sky=mix(sky,vec3(.948,.968,.976),cloud*smoothstep(.0,.29,h)*.747);
    float da=clamp(dot(d,sun),0.,1.);
    sky+=.126*pow(da,9.)+.76*pow(da,800.);
    if(gold>.5){
      vec3 horizon=mix(vec3(1.,.838,.662),vec3(.337,.573,.767),pow(smoothstep(.006,.711,h),.536));
      vec3 cloudColor=mix(vec3(.681,.642,.625),vec3(1.,.844,.668),cloud);
      sky=mix(horizon,cloudColor,.635*cloud*smoothstep(.0,.125,h));
      sky+=vec3(.23,.138,.031)*pow(da,9.)+vec3(.64,.435,.176)*pow(da,151.)+vec3(1.)*pow(da,6275.);
    }
    sky=mix(sky,mix(vec3(.272,.365,.514),vec3(.056,.124,.213),pow(k,.41))+cloud*.029,night);
    return mix(paper,sky,exterior);
  }
  float ambient(vec2 uv,float z){
    // Opposite samples cancel slopes of flat floors and slanting roofs.
    float ppm=1./max(.000001,2.*lens.y*pixel.y*(ortho>.5?1.:z));
    float radius=clamp(.746*ppm,2.25,15.5);
    float sum=0.;
    float m=1./ppm;
    vec2 dir=mat2(kernel,vec2(-kernel.y,kernel.x))*vec2(.662,.748);
    for(int i=0;i<6;i++){
      float s=radius*(.162+float(i)*.157);
      vec2 v=round(dir*s)*pixel;
      vec2 dz=vec2(z-depth(uv+v),z-depth(uv-v));
      float rad=max(length(v/pixel),.43)*m;
      float fadeIn=smoothstep(.0,.5,z);
      vec2 rel=dz/(rad+.0001);
      vec2 w=vec2(1.)-smoothstep(vec2(1.6),vec2(7.35),abs(rel));
      vec2 line=clamp(rel-.068,-1.,1.)*w;
      sum+=max(0.,line.x+line.y)*fadeIn;
      dir=mat2(.339,.941,-.941,.339)*dir;
    }
    return 1.-clamp(sum*.048,0.,.36);
  }
  // Compact circle-of-confusion gather. Never mix a sharp foreground
  // sample into a distant background. Rotated taps converge at rest.
  float defocus(float z){
    return ortho>.5?1.-z/optics.x:1.-optics.x/max(.001,z);
  }
  vec4 softened(vec4 center,float z,float radius){
    vec2 direction=kernel;
    vec4 sum=center;
    float total=1.;
    float inv=max(1.,optics.x/max(z,.0001));
    int N=quality<.34?8:24;
    for(int i=0;i<24;i++){
      if(i>=N)break;
      float q=sqrt((float(i)+.5)/float(N));
      vec2 at1=at+direction*(q*radius)*pixel;
      float sampleZ=depth(at1);
      float rel=defocus(sampleZ);
      float atten=1.-smoothstep(.017,.146,(z-sampleZ)/max(.001,z));
      if(z<optics.x)atten=1.-smoothstep(.052,.363,abs(sampleZ/z-1.));
      float weight=atten*smoothstep(.0,.098*inv,abs(rel));
      sum+=texture2D(image0,at1)*weight;
      total+=weight;
      direction=mat2(-.737368,.67549,-.67549,-.737368)*direction;
    }
    return sum/total;
  }
  void main(){
    vec2 aligned=(floor(at/pixel)+.5)*pixel;
    float z=depth(aligned);
    // Sky is composited through coverage, not just a single depth tap.
    // This preserves thin foliage and glass against a pale or twilight sky.
    vec4 layer=texture2D(image0,at);
    float blur=0.;
    if(optics.x>.0){
      float coc=abs(defocus(z))*optics.y/pixel.y;
      blur=clamp(coc-.47,0.,34.);
      if(blur>.33)layer=mix(layer,softened(layer,z,blur),smoothstep(.33,1.277,blur));
    }
    if(layer.a<.001){gl_FragColor=vec4(overhead(),weight);return;}
    vec3 c=layer.rgb/max(.001,layer.a);
    if(quality>.44&&z<nf.y*.98){
      float weight0=1.-smoothstep(.56,8.,blur);
      float transfer=aoEnabled*(1.-smoothstep(45.,78.,z))*(.455+.545*smoothstep(.06,.62,z));
      float fine=ambient(aligned,z);
      vec3 light=c*fine;
      if(transfer>.001&&weight0>.001){
        vec4 bounce=contactAt(aligned,z);
        vec3 shaded=c*(1.-bounce.a)+bounce.rgb*(.302*c+.073);
        light=mix(light,shaded*mix(1.,fine,.334),transfer);
      }
      c=mix(c,light,weight0);
    }
    c=(c-.427)*1.043+.430;
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.06);
    c+=.0018*(noise0(gl_FragCoord.xy)-.5);
    if(layer.a<.999)c=mix(overhead(),clamp(c,0.,1.),layer.a);
    gl_FragColor=vec4(c,weight);
  }
`;
// Stationary views only. Every sample re-projects the actual scene, including
// foliage, fine detail and alpha-tested silhouettes. The AO and shadow kernels
// rotate independently of the projection. No previous camera pose is reused.
const offsets=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],
  [-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];
export function postPass(renderer,shared){
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,2);
  const rtt=new T.WebGLRenderTarget(2,2,{depthBuffer:true,stencilBuffer:false});
  rtt.depthTexture=new T.DepthTexture(2,2,T.UnsignedIntType);
  const history=new T.WebGLRenderTarget(2,2,{depthBuffer:false,stencilBuffer:false,generateMipmaps:false});
  const bounce=new T.WebGLRenderTarget(2,2,{depthBuffer:false,stencilBuffer:false,generateMipmaps:false,
    minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  const uniforms={
    aoEnabled:{value:0},indirectLight:{value:bounce.texture},
    daylight:shared.daylight,daylightReady:shared.daylightReady,
    image0:{value:rtt.texture},sceneZ:{value:rtt.depthTexture},pixel:{value:new T.Vector2()},
    nf:{value:new T.Vector2()},lens:{value:new T.Vector2()},offset0:{value:new T.Vector2()},skyTurn:{value:new T.Matrix3()},
    paper:shared.paper,night:shared.night,gold:shared.gold,exterior:shared.outside,quality:shared.quality,sun:shared.sun,ortho:{value:0},
    kernel:shared.kernel,weight:{value:1},optics:shared.optics
  };
  const mat=new T.ShaderMaterial({uniforms,vertexShader:quadV,fragmentShader:quadF,depthTest:false,depthWrite:false,
    transparent:true,forceSinglePass:true});
  const horizon=new T.ShaderMaterial({uniforms,vertexShader:quadV,fragmentShader:ambientPass,
    depthTest:false,depthWrite:false,blending:T.NoBlending});
  const present=new T.ShaderMaterial({uniforms:{pic:{value:history.texture}},vertexShader:quadV,
    fragmentShader:'uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}',
    depthTest:false,depthWrite:false});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);
  quad.frustumCulled=false;scene.add(quad);
  const original=new T.Matrix4(),clear=new T.Color();
  let timer=0,pending=0,passes=0,max=0,rev=0;
  function stop(){
    rev++;
    if(timer){clearTimeout(timer);timer=0}
    if(pending){cancelAnimationFrame(pending);pending=0}
  }
  function apply(source,camera,w,h,samples,count=1,nearFocus=true,skippedTrees=0){
    stop();
    const id=rev;
    if(rtt.samples!==samples){rtt.dispose();rtt.samples=samples}
    rtt.setSize(w,h);
    uniforms.nf.value.set(camera.near,camera.far);
    const ortho=camera.isOrthographicCamera;
    uniforms.ortho.value=ortho?1:0;
    uniforms.lens.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
    uniforms.pixel.value.set(1/w,1/h);
    uniforms.skyTurn.value.setFromMatrix4(camera.matrixWorld);
    original.copy(camera.projectionMatrix);
    max=Math.min(count,offsets.length);passes=0;
    const contact=nearFocus&&count>1&&!ortho&&shared.quality.value>.84&&camera.position.z<104;
    uniforms.aoEnabled.value=+contact;
    if(contact)bounce.setSize(Math.ceil(w/2),Math.ceil(h/2));
    const stats={};
    function sample(){
      pending=0;
      if(id!==rev||passes&&(document.hidden||renderer.getContext().isContextLost()))return;
      const i=passes;
      const el=camera.projectionMatrix.elements,j=ortho?12:8;
      el[j]+=(ortho?-2:2)*offsets[i][0]/w;
      el[j+1]+=(ortho?-2:2)*offsets[i][1]/h;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      const r=i*2.39996323;
      shared.kernel.value.set(Math.cos(r),Math.sin(r));
      uniforms.offset0.value.set(el[8],el[9]);
      const a=renderer.getClearAlpha(),auto=renderer.autoClear;
      renderer.getClearColor(clear);
      try{
        renderer.setClearColor(0,0);
        renderer.setRenderTarget(rtt);
        renderer.render(source,camera);
        if(!i){
          stats.tris=renderer.info.render.triangles;stats.calls=renderer.info.render.calls;
          // Preserve the same still sampling schedule after culling full trees.
          if(stats.tris+skippedTrees>4300000&&max<=5)max=Math.min(max,3);
          if(max>1)history.setSize(renderer.domElement.width,renderer.domElement.height);
        }
        if(contact){
          quad.material=horizon;
          renderer.setRenderTarget(bounce);
          renderer.render(scene,cam);
        }
        quad.material=mat;
        uniforms.weight.value=1./(i+1.);
        renderer.autoClear=!i;
        renderer.setRenderTarget(max>1?history:null);
        renderer.render(scene,cam);
        if(max>1){
          renderer.autoClear=true;renderer.setRenderTarget(null);
          quad.material=present;renderer.render(scene,cam);
        }
        passes++;
      }finally{
        renderer.autoClear=auto;renderer.setRenderTarget(null);
        renderer.setClearColor(clear,a);
        shared.kernel.value.set(1,0);
        camera.projectionMatrix.copy(original);
        camera.projectionMatrixInverse.copy(original).invert();
      }
      if(passes<max&&id===rev){
        if(i===0)timer=setTimeout(()=>{timer=0;if(id===rev)pending=requestAnimationFrame(sample)},207);
        else pending=requestAnimationFrame(sample);
      }
    }
    sample();
    return stats;
  }
  return {apply,stop,stats:()=>[rtt.width,rtt.height,rtt.samples],status:()=>({max,passes,active:Boolean(timer||pending),indirect:!!uniforms.aoEnabled.value})};
}
