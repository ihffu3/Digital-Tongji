import * as T from 'three';
export function streetLights(rows){
  const mapSize=2048;
  const buffer=new Uint8Array(mapSize*mapSize);
  const pos=[],tint=[];
  for(const [x,y,z,lux,r,g,b,dx,dy]of rows){
    const spread=lux>350?14.3:lux>85?6.63:5.9;
    const strength=lux>350?.86:lux>85?.684:.461;
    const u=dx+mapSize/2,v=dy+mapSize/2;
    const span=1/(spread*spread);
    for(let j=Math.floor(v-spread);j<v+spread;j++){
      for(let i=Math.floor(u-spread);i<u+spread;i++){
        const dd=((i+.5-u)**2+(j+.5-v)**2)*span;
        if(dd>1.)continue;
        const k=i+j*mapSize;
        buffer[k]=Math.min(255,buffer[k]+Math.round(255*strength*(1.-dd)**2.75));
      }
    }
    pos.push(x,y,z);
    tint.push(r,g,b,lux>350?1.:lux>85?.81:.62);
  }
  const tex=new T.DataTexture(buffer,mapSize,mapSize,T.RedFormat);
  tex.minFilter=T.LinearFilter;
  tex.magFilter=T.LinearFilter;
  tex.needsUpdate=true;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('lamp',new T.Float32BufferAttribute(tint,4));
  const mat=new T.ShaderMaterial({blending:T.AdditiveBlending,transparent:true,depthTest:true,depthWrite:false,
    uniforms:{scale:{value:1000},clip:{value:new T.Vector4(0,0,0,1)}},
    vertexShader:`
      uniform float scale;
      uniform vec4 clip;
      attribute vec4 lamp;
      varying vec4 strength;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.xyz+=normalize(-p.xyz)*.377;
        float size=scale*lamp.w/max(-p.z, .01);
        strength=lamp*vec4(1.,1.,1.,smoothstep(.1,2.2,size));
        gl_PointSize=clamp(size*5.1,4.,75.);
        gl_Position=projectionMatrix*p;
        if(dot(clip,vec4(position,1.))<0.)gl_Position=vec4(2.,2.,2.,1.);
      }
    `,
    fragmentShader:`
      varying vec4 strength;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float v=clamp(1.-d,0.,1.);
        float fade=(pow(v,2.7)*.38+(1.-smoothstep(.018,.232,d))*1.23)*strength.w;
        gl_FragColor=vec4(strength.rgb,fade);
      }
    `
  });
  const lights=new T.Points(geo,mat);
  lights.renderOrder=111;lights.visible=false;
  return {lights,tex,scale:mat.uniforms.scale,clip:mat.uniforms.clip};
}
