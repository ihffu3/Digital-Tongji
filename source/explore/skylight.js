import * as T from 'three';
import {script,from64} from './loader.js';

function makeLUT(pixels,w,h){
  const tex=new T.DataArrayTexture(pixels,w,h,2);
  tex.format=T.RGBAFormat;
  tex.magFilter=T.LinearFilter;
  tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;
  tex.wrapS=T.RepeatWrapping;
  tex.wrapT=T.ClampToEdgeWrapping;
  tex.needsUpdate=true;
  return tex;
}
export function neutralProbe(){
  return makeLUT(new Uint8Array(8),1,1);
}

export async function loadProbe(limit){
  const [w,streams]=await new Promise((resolve,reject)=>{
    window.JD_SKIES=(size,items)=>{delete window.JD_SKIES;resolve([size,items])};
    script('sky').catch(e=>{delete window.JD_SKIES;reject(e)});
  });
  if(![1024,2048,4096].includes(w)||streams.length!==2)throw Error('天光贴图尺寸错误');
  const h=w>>2,area=w*h;
  const step=w<=limit?1:w/limit,dw=w/step,dh=h/step;
  const pixels=new Uint8Array(dw*dh*8);
  for(let i=0;i<2;i++){
    const bytes=from64(streams[i]);
    streams[i]='';
    const src=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const data=new Uint8Array(await new Response(src).arrayBuffer());
    if(data.length!==area*3)throw Error('天光贴图数据不完整');
    for(let y=0;y<h;y+=step){
      let r=0,g=0,b=0;
      let k=(i*dw*dh+dw*(y/step))*4;
      for(let x=0,j=y*w;x<w;x++,j++){
        r+=data[j];g+=data[j+area];b+=data[j+2*area];
        if(x%step)continue;
        pixels[k++]=r;pixels[k++]=g;pixels[k++]=b;pixels[k++]=255;
      }
    }
  }
  return makeLUT(pixels,dw,dh);
}

// Background, glazing, polished surfaces and lake share one orientation.
// Each panorama covers 360 by 90 degrees. Calibrated solar peaks in
// the two Radiance sources lie at (−35.86°, 37.79°) and (−35.86°, 7.65°).
export const skyLight=`
  uniform highp sampler2DArray daylight;
  uniform float daylightReady;
  vec3 daylightColor(vec3 ray,float mip){
    float alt=asin(clamp(ray.z,0.,1.))*.63661977;
    float height=asin(clamp(sun.z,.003,.9999))*.63661977;
    vec2 radial=ray.xy/max(.000001,length(ray.xy));
    vec2 horizontal=normalize(sun.xy);
    float x=dot(radial,horizontal);
    float y=dot(radial,vec2(-horizontal.y,horizontal.x));
    float s=.59961-atan(y,x)*.15915494;
    if(alt>.99999)s=.5;
    float source=mix(.41992,.08496,gold);
    // Pin both the horizon and the zenith. Keep the cloud bank near
    // the disk aligned with the live sun, leaving the far sky undistorted.
    float k=alt<height?alt/height:(1.-alt)/(1.-height);
    float t=alt+(source-height)*k*smoothstep(.34,.993,x);
    vec3 q=textureLod(daylight,vec3(s,t,gold),mip).rgb;
    vec3 radiance=(exp2(q*6.)-1.)*.125;
    float low=1.-smoothstep(.024,.512,ray.z);
    vec3 sunset=mix(vec3(.294,.193,.242),vec3(.478,.239,.177),low);
    vec3 light=radiance*mix(vec3(.861,1.217,1.838),sunset,gold);
    vec3 bright=light*(light*2.51+.03)/(light*(light*2.43+.59)+.14);
    vec3 sky=pow(clamp(bright,0.,1.),vec3(.45455));
    vec3 hazy=mix(vec3(.856,.902,.937),vec3(1.,.77,.614),gold);
    sky=mix(sky,hazy,.498*(1.-smoothstep(.0,.137,ray.z)));
    if(gold>.5){
      float cloud=smoothstep(.68,2.41,radiance.g);
      sky+=vec3(.131,.027,-.028)*cloud*low;
      sky=mix(sky,vec3(.985,.616,.407),.208*low*(1.-cloud));
    }
    float a=max(0.,min(1.,dot(sun,ray)));
    sky+=mix(vec3(.045,.044,.04),vec3(.185,.071,.028),gold)*pow(a,41.);
    sky+=mix(vec3(.064),vec3(.24,.151,.082),gold)*pow(a,1191.);
    sky+=vec3(1.21)*smoothstep(.999963,.999993,a);
    if(night>.5){
      vec3 dusk=mix(vec3(.309,.398,.548),vec3(.039,.082,.161),pow(alt,.556));
      sky=dusk+.156*(sky-vec3(.615));
    }
    return clamp(sky,0.,1.);
  }
`;
