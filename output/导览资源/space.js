(()=>{var Bc=0,Jo=1,zc=2;var Qs=1,kc=2,ps=3,bi=0,rn=1,qt=2,si=0,ms=1,er=2,Ko=3,jo=4,Vc=5;var Ni=100,Gc=101,Hc=102,Wc=103,Xc=104,qc=200,$c=201,Yc=202,Zc=203,Qo=204,el=205,Jc=206,Kc=207,jc=208,Qc=209,eh=210,th=211,nh=212,ih=213,sh=214,Gr=0,Hr=1,Wr=2,as=3,Xr=4,qr=5,$r=6,Yr=7,tl=0,rh=1,ah=2,Wn=0,nl=1,il=2,sl=3,rl=4,al=5,ol=6,ll=7;var cl=300,Ui=301,gs=302,xa=303,va=304,mi=1e3,_n=1001,Zr=1002,Mt=1003,oh=1004;var tr=1005;var Et=1006,ya=1007;var an=1008;var gn=1009,hl=1010,ul=1011,xs=1012,_a=1013,$t=1014,Sn=1015,Dn=1016,Ma=1017,ba=1018,Fi=1020,dl=35902,fl=35899,pl=1021,ml=1022,on=1023,ei=1026,ri=1027,Nn=1028,Sa=1029,Si=1030,wa=1031;var Ta=1033,nr=33776,ir=33777,sr=33778,rr=33779,Aa=35840,Ea=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Na=37489,ar=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,$a=37819,Ya=37820,Za=37821,Ja=36492,Ka=36494,ja=36495,Qa=36283,eo=36284,or=36285,to=36286;var Bs=2300,Jr=2301,kr=2302,Go=2303,Ho=2400,Wo=2401,Xo=2402;var lh=3200;var gl=0,ch=1,ai="",nn="srgb",zs="srgb-linear",ks="linear",_t="srgb";var Vr=7680;var hh=519,uh=512,dh=513,fh=514,xl=515,ph=516,mh=517,vl=518,yl=519,gh=35044,_l=35048;var Ml="300 es",Mn=2e3,Vs=2001;function nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xh(){let i=Gs("canvas");return i.style.display="block",i}var hc={},os=null;function bl(...i){let e="THREE."+i.shift();os?os("log",e,...i):console.log(e,...i)}function vh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=vh(i);let e="THREE."+i.shift();if(os)os("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=vh(i);let e="THREE."+i.shift();if(os)os("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Us(...i){let e=i.join(" ");e in hc||(hc[e]=!0,qe(...i))}function yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _h={[Gr]:Gr,[Wr]:$r,[Xr]:Xr,[as]:qr,[Hr]:Hr,[$r]:Wr,[Yr]:Yr,[qr]:as},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uc=1234567,Fs=Math.PI/180,ls=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Sl(i,e){return(i%e+e)%e}function sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rd(i,e,t){return i!==e?(t-i)/(e-i):0}function Os(i,e,t){return(1-t)*i+t*e}function ad(i,e,t,n){return Os(i,e,1-Math.exp(-t*n))}function od(i,e=1){return e-Math.abs(Sl(i,e*2)-e)}function ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ud(i,e){return i+Math.random()*(e-i)}function dd(i){return i*(.5-Math.random())}function fd(i){i!==void 0&&(uc=i);let e=uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pd(i){return i*Fs}function md(i){return i*ls}function gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),p=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*h,o*c);break;case"YXY":i.set(l*h,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*h,o*u,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(i,e){if(e.constructor===Float32Array)return i;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bh(i,e){if(e.constructor===Float32Array)return i;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ys={DEG2RAD:Fs,RAD2DEG:ls,generateUUID:vs,clamp:ut,euclideanModulo:Sl,mapLinear:sd,inverseLerp:rd,lerp:Os,damp:ad,pingpong:od,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:wl,setQuaternionFromProperEuler:vd,normalize:bh,denormalize:Mh},Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],h=r[a+1],g=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==h||u!==g){let f=l*d+c*h+u*g+p*_;f<0&&(d=-d,h=-h,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,p=p*m+_*o}else{l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,p=p*m+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+u*p+l*h-c*d,e[t+1]=l*g+u*d+c*p-o*h,e[t+2]=c*g+u*h+o*d-l*p,e[t+3]=u*g-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p-d*h*g;break;case"YXZ":this._x=d*u*p+c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p+d*h*g;break;case"ZXY":this._x=d*u*p-c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p-d*h*g;break;case"ZYX":this._x=d*u*p-c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p+d*h*g;break;case"YZX":this._x=d*u*p+c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p-d*h*g;break;case"XZY":this._x=d*u*p-c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p+d*h*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new K,dc=new Gn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],h=n[5],g=n[8],_=s[0],f=s[3],m=s[6],y=s[1],w=s[4],v=s[7],b=s[2],M=s[5],x=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*f+o*w+l*M,r[6]=a*m+o*v+l*x,r[1]=c*_+u*y+p*b,r[4]=c*f+u*w+p*M,r[7]=c*m+u*v+p*x,r[2]=d*_+h*y+g*b,r[5]=d*f+h*w+g*M,r[8]=d*m+h*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,h=c*r-a*l,g=t*p+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=p*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Je,fc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ht=yd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=Gs("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Md=0,Ao=new K,hn=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,r=Et,a=an,o=on,l=gn,c=i.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=vs(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=cl;hn.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],h=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(h+1)/2,b=(m+1)/2,M=(u+d)/4,x=(p+_)/4,S=(g+f)/4;return w>v&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(p-_)*(p-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(p-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jr=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hn=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f)}set(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=d,m[3]=h,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*p,g=o*u,_=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=h+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*p,g=c*u,_=c*p;t[0]=d+_*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*p,g=c*u,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*p,g=o*u,_=o*p;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*p,t[8]=g*p+h,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*p+g,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+_,t[5]=a*u,t[9]=h*p-g,t[2]=g*p-h,t[6]=o*u,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Sd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),hi.crossVectors(n,un),hi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),hi.crossVectors(n,un)),hi.normalize(),xr.crossVectors(un,hi),s[0]=hi.x,s[4]=xr.x,s[8]=un.x,s[1]=hi.y,s[5]=xr.y,s[9]=un.y,s[2]=hi.z,s[6]=xr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],h=n[13],g=n[2],_=n[6],f=n[10],m=n[14],y=n[3],w=n[7],v=n[11],b=n[15],M=s[0],x=s[4],S=s[8],N=s[12],P=s[1],T=s[5],R=s[9],D=s[13],C=s[2],k=s[6],V=s[10],B=s[14],L=s[3],A=s[7],X=s[11],O=s[15];return r[0]=a*M+o*P+l*C+c*L,r[4]=a*x+o*T+l*k+c*A,r[8]=a*S+o*R+l*V+c*X,r[12]=a*N+o*D+l*B+c*O,r[1]=u*M+p*P+d*C+h*L,r[5]=u*x+p*T+d*k+h*A,r[9]=u*S+p*R+d*V+h*X,r[13]=u*N+p*D+d*B+h*O,r[2]=g*M+_*P+f*C+m*L,r[6]=g*x+_*T+f*k+m*A,r[10]=g*S+_*R+f*V+m*X,r[14]=g*N+_*D+f*B+m*O,r[3]=y*M+w*P+v*C+b*L,r[7]=y*x+w*T+v*k+b*A,r[11]=y*S+w*R+v*V+b*X,r[15]=y*N+w*D+v*B+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],h=e[14],g=e[3],_=e[7],f=e[11],m=e[15],y=l*h-c*d,w=o*h-c*p,v=o*d-l*p,b=a*h-c*u,M=a*d-l*u,x=a*p-o*u;return t*(_*y-f*w+m*v)-n*(g*y-f*b+m*M)+s*(g*w-_*b+m*x)-r*(g*v-_*M+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],h=e[11],g=e[12],_=e[13],f=e[14],m=e[15],y=t*o-n*a,w=t*l-s*a,v=t*c-r*a,b=n*l-s*o,M=n*c-r*o,x=s*c-r*l,S=u*_-p*g,N=u*f-d*g,P=u*m-h*g,T=p*f-d*_,R=p*m-h*_,D=d*m-h*f,C=y*D-w*R+v*T+b*P-M*N+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return e[0]=(o*D-l*R+c*T)*k,e[1]=(s*R-n*D-r*T)*k,e[2]=(_*x-f*M+m*b)*k,e[3]=(d*M-p*x-h*b)*k,e[4]=(l*P-a*D-c*N)*k,e[5]=(t*D-s*P+r*N)*k,e[6]=(f*v-g*x-m*w)*k,e[7]=(u*x-d*v+h*w)*k,e[8]=(a*R-o*P+c*S)*k,e[9]=(n*P-t*R-r*S)*k,e[10]=(g*M-_*v+m*y)*k,e[11]=(p*v-u*M-h*y)*k,e[12]=(o*N-a*T-l*S)*k,e[13]=(t*T-n*N+s*S)*k,e[14]=(_*w-g*b-f*y)*k,e[15]=(u*b-p*w+d*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,h=r*u,g=r*p,_=a*u,f=a*p,m=o*p,y=l*c,w=l*u,v=l*p,b=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*b,s[1]=(h+v)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(h-v)*M,s[5]=(1-(d+m))*M,s[6]=(f+y)*M,s[7]=0,s[8]=(g+w)*x,s[9]=(f-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,u=1/o,p=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Vs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Mn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Vs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new K,Cn=new Ke,bd=new K(0,0,0),Sd=new K(1,1,1),hi=new K,xr=new K,un=new K,mc=new Ke,gc=new Gn,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,xc=new K,$i=new Gn,Yn=new Ke,vr=new K,Cs=new K,Td=new K,Ad=new Gn,vc=new K(1,0,0),yc=new K(0,1,0),_c=new K(0,0,1),Mc={type:"added"},Ed={type:"removed"},Yi={type:"childadded",child:null},Eo={type:"childremoved",child:null},pn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new gi,n=new Gn,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(_c,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(_c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Cs,vr,this.up):Yn.lookAt(vr,Cs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Yn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new K(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rd={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Sl(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ht.workingToColorSpace(jt.copy(this),e),Math.round(ut(jt.r*255,0,255))*65536+Math.round(ut(jt.g*255,0,255))*256+Math.round(ut(jt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=nn){ht.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(yr);let n=Os(ui.h,yr.h,t),s=Os(ui.s,yr.s,t),r=Os(ui.l,yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new nt;nt.NAMES=Sh;var ti=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new K,Zn=new K,Co=new K,Jn=new K,Zi=new K,Ji=new K,bc=new K,Po=new K,Io=new K,Lo=new K,Do=new gt,No=new gt,Uo=new gt,kn=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),Zn.subVectors(n,t),Co.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Zn),l=Pn.dot(Co),c=Zn.dot(Zn),u=Zn.dot(Co),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Do.setScalar(0),No.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Uo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),Zn.subVectors(e,t),Pn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Pn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),Ji.subVectors(r,n),Po.subVectors(e,n);let l=Zi.dot(Po),c=Ji.dot(Po);if(l<=0&&c<=0)return t.copy(n);Io.subVectors(e,s);let u=Zi.dot(Io),p=Ji.dot(Io);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Zi,a);Lo.subVectors(e,r);let h=Zi.dot(Lo),g=Ji.dot(Lo);if(g>=0&&h<=g)return t.copy(r);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ji,o);let f=u*g-h*p;if(f<=0&&p-u>=0&&h-g>=0)return bc.subVectors(r,s),o=(p-u)/(p-u+(h-g)),t.copy(s).addScaledVector(bc,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wt=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Mr.subVectors(this.max,Ps),Ki.subVectors(e.a,Ps),ji.subVectors(e.b,Ps),Qi.subVectors(e.c,Ps),di.subVectors(ji,Ki),fi.subVectors(Qi,ji),Ei.subVectors(Ki,Qi);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ei.z,Ei.y,di.z,0,-di.x,fi.z,0,-fi.x,Ei.z,0,-Ei.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ei.y,Ei.x,0];return!Fo(t,Ki,ji,Qi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,Ki,ji,Qi,Mr))?!1:(br.crossVectors(di,fi),t=[br.x,br.y,br.z],Fo(t,Ki,ji,Qi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new K,new K,new K,new K,new K,new K,new K,new K],In=new K,_r=new Wt,Ki=new K,ji=new K,Qi=new K,di=new K,fi=new K,Ei=new K,Ps=new K,Mr=new K,br=new K,Ri=new K;function Fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ut=new K,Sr=new Qe,Cd=0,Bt=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?Tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bh(e,this.array)}};var Hs=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pd=new Wt,Is=new K,Oo=new K,bn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Oo)),this.expandByPoint(Is.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Id=0,yn=new Ke,Bo=new pn,es=new K,dn=new Wt,Ls=new Wt,Ht=new K,sn=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?Ws:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(dn.min,Ls.min),dn.expandByPoint(Ht),Ht.addVectors(dn.max,Ls.max),dn.expandByPoint(Ht)):(dn.expandByPoint(Ls.min),dn.expandByPoint(Ls.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Ht.add(es)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new K,l[N]=new K;let u=new K,p=new K,d=new K,h=new Qe,g=new Qe,_=new Qe,f=new K,m=new K;function y(N,P,T){c[N]=c[P]=c[T]=1,u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,T),h.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,T),p.sub(u),d.sub(u),g.sub(h),_.sub(h);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(R),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(R),o[N].add(f),o[P].add(f),o[T].add(f),l[N].add(m),l[P].add(m),l[T].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,P=w.length;N<P;++N){let T=w[N],R=T.start,D=T.count;for(let C=R,k=R+D;C<k;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new K,b=new K,M=new K,x=new K;function S(N){M.fromBufferAttribute(s,N),x.copy(M);let P=o[N];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),b.crossVectors(x,P);let R=b.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,R)}for(let N=0,P=n.count;N<P;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,p=new K;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[h++]}return new Bt(d,u,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,h=p.length;d<h;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zo=new K,Ld=new K,Dd=new Je,fn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zo.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dd.getNormalMatrix(e),s=this.coplanarPoint(zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nd=0,xi=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new K,ko=new K,wr=new K,Tr=new K,vi=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Tr.dot(this.direction),l=-Tr.dot(wr),c=Tr.lengthSq(),u=Math.abs(1-a*a),p,d,h,g;if(u>0)if(p=a*l-o,d=a*o-l,g=r*u,p>=0)if(d>=-g)if(d<=g){let _=1/u;p*=_,d*=_,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ko).addScaledVector(wr,d),h}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,v=Math.abs(l),b=Math.abs(c),M=Math.abs(u),x,S,N,P,T,R,D,C,k,V,B,L;if(v>=b&&v>=M?(N=l,R=p,k=g,L=m,l>=0?(x=c,S=u,P=d,T=h,D=_,C=f,V=y,B=w):(x=u,S=c,P=h,T=d,D=f,C=_,V=w,B=y)):b>=M?(N=c,R=d,k=_,L=y,c>=0?(x=u,S=l,P=h,T=p,D=f,C=g,V=w,B=m):(x=l,S=u,P=p,T=h,D=g,C=f,V=m,B=w)):(N=u,R=h,k=f,L=w,u>=0?(x=l,S=c,P=p,T=d,D=g,C=_,V=m,B=y):(x=c,S=l,P=d,T=p,D=_,C=g,V=y,B=m)),N===0)return null;let A=x/N,X=S/N,O=1/N,Y=P-A*R,j=T-X*R,z=D-A*k,Q=C-X*k,se=V-A*L,ce=B-X*L,J=se*Q-ce*z,xe=Y*ce-j*se,Re=z*j-Q*Y;if(s){if(J<0||xe<0||Re<0)return null}else if((J<0||xe<0||Re<0)&&(J>0||xe>0||Re>0))return null;let _e=J+xe+Re;if(_e===0)return null;let Ne=O*(J*R+xe*k+Re*L);return(_e>0?Ne<0:Ne>0)?null:this.at(Ne/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sc=new Ke,Ci=new vi,Ar=new bn,wc=new K,Er=new K,Rr=new K,Cr=new K,Vo=new K,Pr=new K,Tc=new K,Ir=new K,Xt=class extends pn{constructor(e=new sn,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Vo.fromBufferAttribute(p,e),a?Pr.addScaledVector(Vo,u):Pr.addScaledVector(Vo.sub(t),u))}t.add(Pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Ar.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Ar,wc)===null||Ci.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,h.start),w=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let v=y,b=w;v<b;v+=3){let M=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Lr(this,m,e,n,c,u,p,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let y=o.getX(f),w=o.getX(f+1),v=o.getX(f+2);s=Lr(this,a,e,n,c,u,p,y,w,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,h.start),w=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let v=y,b=w;v<b;v+=3){let M=v,x=v+1,S=v+2;s=Lr(this,m,e,n,c,u,p,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let y=f,w=f+1,v=f+2;s=Lr(this,a,e,n,c,u,p,y,w,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ir);return c<t.near||c>t.far?null:{distance:c,point:Ir.clone(),object:i}}function Lr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Er),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);let u=Ud(i,e,t,n,Er,Rr,Cr,Tc);if(u){let p=new K;kn.getBarycoord(Tc,Er,Rr,Cr,p),s&&(u.uv=kn.getInterpolatedAttribute(s,o,l,c,p,new Qe)),r&&(u.uv1=kn.getInterpolatedAttribute(r,o,l,c,p,new Qe)),a&&(u.normal=kn.getInterpolatedAttribute(a,o,l,c,p,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};kn.getNormal(Er,Rr,Cr,d.normal),u.face=d,u.barycoord=p}return u}var Li=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mt,u=Mt,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new Ke,Ac=new Ke,Dr=[],Ec=new Wt,Fd=new Ke,Ds=new Xt,Ns=new bn,Di=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ec.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ns.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Ac.multiplyMatrices(n,ts),Ds.matrixWorld=Ac,Ds.raycast(e,Dr);for(let a=0,o=Dr.length;a<o;a++){let l=Dr[a];l.instanceId=r,l.object=this,t.push(l)}Dr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Nn,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pi=new bn,Od=new Qe(.5,.5),Nr=new K,ni=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],h=r[7],g=r[8],_=r[9],f=r[10],m=r[11],y=r[12],w=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,h-u,m-g,b-y).normalize(),s[1].setComponents(c+a,h+u,m+g,b+y).normalize(),s[2].setComponents(c+o,h+p,m+_,b+w).normalize(),s[3].setComponents(c-o,h-p,m-_,b-w).normalize(),n)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,h-d,m-f,b-v).normalize();else if(s[4].setComponents(c-l,h-d,m-f,b-v).normalize(),t===Mn)s[5].setComponents(c+l,h+d,m+f,b+v).normalize();else if(t===Vs)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=Od.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new Ke,ta=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var na=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc=new Ke,qo=new vi,Ur=new bn,Fr=new K,qs=class extends pn{constructor(e=new sn,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;Cc.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Cc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=d,_=h;g<_;g++){let f=c.getX(g);Fr.fromBufferAttribute(p,f),Pc(Fr,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let g=d,_=h;g<_;g++)Fr.fromBufferAttribute(p,g),Pc(Fr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pc(i,e,t,n,s,r,a){let o=qo.distanceSqToPoint(i);if(o<t){let l=new K;qo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $s=class extends hn{constructor(e=[],t=Ui,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qt=class extends hn{constructor(e,t,n=$t,s,r,a,o=Mt,l=Mt,c,u=ei,p=1){if(u!==ei&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ys=class extends Qt{constructor(e,t=$t,n=Ui,s,r,a=Mt,o=Mt,l,c=ei){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zs=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ds=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(p,2));function g(_,f,m,y,w,v,b,M,x,S,N){let P=v/x,T=b/S,R=v/2,D=b/2,C=M/2,k=x+1,V=S+1,B=0,L=0,A=new K;for(let X=0;X<V;X++){let O=X*T-D;for(let Y=0;Y<k;Y++){let j=Y*P-R;A[_]=j*y,A[f]=O*w,A[m]=C,c.push(A.x,A.y,A.z),A[_]=0,A[f]=0,A[m]=M>0?1:-1,u.push(A.x,A.y,A.z),p.push(Y/x),p.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let O=0;O<x;O++){let Y=d+O+k*X,j=d+O+k*(X+1),z=d+(O+1)+k*(X+1),Q=d+(O+1)+k*X;l.push(Y,j,Q),l.push(j,z,Q),L+=6}o.addGroup(h,L,N),h+=L,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ii=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,h=[],g=[],_=[],f=[];for(let m=0;m<u;m++){let y=m*d-a;for(let w=0;w<c;w++){let v=w*p-r;g.push(v,-y,0),_.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,v=y+c*(m+1),b=y+1+c*(m+1),M=y+1+c*m;h.push(w,v,M),h.push(v,b,M)}this.setIndex(h),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ic(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ic(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Oi(i[t]);for(let s in n)e[s]=n[s]}return e}function Ic(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Al(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var wh={clone:Oi,merge:en},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sa=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=e,o=2*t-n;break;case Xo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wo:a=e,l=2*n-t;break;case Xo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,y=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-h)*f+(1.5+h)*_+.5*g,v=h*f-h*_;for(let b=0;b!==o;++b)r[b]=m*a[u+b]+y*a[c+b]+w*a[l+b]+v*a[p+b];return r}},oa=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},la=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let g=(n-t)/(s-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let d=o*2,h=e-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],m=h*d+g*2,y=p[m],w=p[m+1],v=e*d+g*2,b=u[v],M=u[v+1],x=Gd(n,t,y,b,s);r[g]=Th(x,_,w,M,f)}return r}};function Th(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Th(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Or(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break;case Go:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return kr;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Or(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Or(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&id(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let g=0;g!==n;++g){let _=t[p+g];if(_!==t[d+g]||_!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Jr;var _i=class extends mn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Bs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Js=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Bs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="vector";var pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],g=c[p+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new pa,ma=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=new K,zr=new Gn,zn=new K,Ks=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Br,zr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new K,Nc=new Qe,Uc=new Qe,Ot=class extends Ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Uc),t.subVectors(Uc,Nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ln=class extends Ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var is=-90,ss=1,fs=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Ot(is,ss,e,t);r.layers=this.layers,this.add(r);let a=new Ot(is,ss,e,t);a.layers=this.layers,this.add(a);let o=new Ot(is,ss,e,t);o.layers=this.layers,this.add(o);let l=new Ot(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Ot(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var El="\\[\\]\\.:\\/",Hd=new RegExp("["+El+"]","g"),Rl="[^"+El+"]",Wd="[^"+El.replace("\\.","")+"]",Xd=/((?:WC+[\/:])*)/.source.replace("WC",Rl),qd=/(WCOD+)?/.source.replace("WCOD",Wd),$d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),Zd=new RegExp("^"+Xd+qd+$d+Yd+"$"),Jd=["material","materials","bones","map"],$o=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=$o;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var Fc=new Ke,js=class{constructor(e,t,n=0,s=1/0){this.ray=new vi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fc),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(Oc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yo(e[s],this,n,t);return n.sort(Oc),n}};function Oc(i,e){return i.distance-e.distance}function Yo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],e,t,!0)}}var Zo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Cl(i,e,t,n){let s=Kd(n);switch(t){case pl:return i*e;case Nn:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case Si:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case ml:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Ia:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case ar:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case or:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kd(i){switch(i){case gn:case hl:return{byteLength:1,components:1};case xs:case ul:case Dn:return{byteLength:2,components:1};case Ma:case ba:return{byteLength:2,components:4};case $t:case _a:case Sn:return{byteLength:4,components:1};case dl:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qd(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<p.length;h++){let g=p[d],_=p[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,p[d]=_)}p.length=d+1;for(let h=0,g=p.length;h<g;h++){let _=p[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ym=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:ef,alphahash_pars_fragment:tf,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:yf,color_fragment:_f,color_pars_fragment:Mf,color_pars_vertex:bf,color_vertex:Sf,common:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Ef,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:If,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:$f,lights_toon_pars_fragment:Yf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:jf,lights_fragment_begin:Qf,lights_fragment_maps:ep,lights_fragment_end:tp,lightprobes_pars_fragment:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:vp,normal_fragment_maps:yp,normal_pars_fragment:_p,normal_pars_vertex:Mp,normal_vertex:bp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Ep,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Ip,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Vp,skinning_vertex:Gp,skinnormal_vertex:Hp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:$p,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Kp,uv_vertex:jp,worldpos_vertex:Qp,background_vert:em,background_frag:tm,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distance_vert:lm,distance_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:xm,meshmatcap_vert:vm,meshmatcap_frag:ym,meshnormal_vert:_m,meshnormal_frag:Mm,meshphong_vert:bm,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Em,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Im,sprite_vert:Lm,sprite_frag:Dm},De={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},qn={basic:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:en([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:en([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:en([De.points,De.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:en([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:en([De.common,De.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:en([De.sprite,De.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:en([De.common,De.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:en([De.lights,De.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};qn.physical={uniforms:en([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var no={r:0,b:0,g:0},Nm=new Ke,Zh=new Je;Zh.set(-1,0,0,0,1,0,0,0,1);function Um(i,e,t,n,s,r){let a=new nt(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function h(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function g(y){let w=!1,v=h(y);v===null?f(a,o):v&&v.isColor&&(f(v,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,w){let v=h(w);v&&v.isCubeTexture?(c===void 0&&(c=new Xt(new ds(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Oi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zh),c.material.toneMapped=ht.getTransfer(v.colorSpace)!==_t,(u!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xt(new ii(2,2),new It({name:"BackgroundMaterial",uniforms:Oi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,w){y.getRGB(no,Al(i)),t.buffers.color.setClear(no.r,no.g,no.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:g,addToRenderList:_,dispose:m}}function Fm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,R,D,C,k){let V=!1,B=p(T,C,D,R);r!==B&&(r=B,c(r.object)),V=h(T,C,D,k),V&&g(T,C,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(T,R,D,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function p(T,R,D,C){let k=C.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let B=T.isInstancedMesh===!0?T.id:0,L=V[B];L===void 0&&(L={},V[B]=L);let A=L[D.id];A===void 0&&(A={},L[D.id]=A);let X=A[k];return X===void 0&&(X=d(l()),A[k]=X),X}function d(T){let R=[],D=[],C=[];for(let k=0;k<t;k++)R[k]=0,D[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:C,object:T,attributes:{},index:null}}function h(T,R,D,C){let k=r.attributes,V=R.attributes,B=0,L=D.getAttributes();for(let A in L)if(L[A].location>=0){let O=k[A],Y=V[A];if(Y===void 0&&(A==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),A==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),O===void 0||O.attribute!==Y||Y&&O.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function g(T,R,D,C){let k={},V=R.attributes,B=0,L=D.getAttributes();for(let A in L)if(L[A].location>=0){let O=V[A];O===void 0&&(A==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),A==="instanceColor"&&T.instanceColor&&(O=T.instanceColor));let Y={};Y.attribute=O,O&&O.data&&(Y.data=O.data),k[A]=Y,B++}r.attributes=k,r.attributesNum=B,r.index=C}function _(){let T=r.newAttributes;for(let R=0,D=T.length;R<D;R++)T[R]=0}function f(T){m(T,0)}function m(T,R){let D=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;D[T]=1,C[T]===0&&(i.enableVertexAttribArray(T),C[T]=1),k[T]!==R&&(i.vertexAttribDivisor(T,R),k[T]=R)}function y(){let T=r.newAttributes,R=r.enabledAttributes;for(let D=0,C=R.length;D<C;D++)R[D]!==T[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function w(T,R,D,C,k,V,B){B===!0?i.vertexAttribIPointer(T,R,D,k,V):i.vertexAttribPointer(T,R,D,C,k,V)}function v(T,R,D,C){_();let k=C.attributes,V=D.getAttributes(),B=R.defaultAttributeValues;for(let L in V){let A=V[L];if(A.location>=0){let X=k[L];if(X===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){let O=X.normalized,Y=X.itemSize,j=e.get(X);if(j===void 0)continue;let z=j.buffer,Q=j.type,se=j.bytesPerElement,ce=Q===i.INT||Q===i.UNSIGNED_INT||X.gpuType===_a;if(X.isInterleavedBufferAttribute){let J=X.data,xe=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Re=X.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let _e=0;_e<A.locationSize;_e++)m(A.location+_e,J.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<A.locationSize;_e++)f(A.location+_e);i.bindBuffer(i.ARRAY_BUFFER,z);for(let _e=0;_e<A.locationSize;_e++)w(A.location+_e,Y/A.locationSize,Q,O,xe*se,(Re+Y/A.locationSize*_e)*se,ce)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<A.locationSize;J++)m(A.location+J,X.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<A.locationSize;J++)f(A.location+J);i.bindBuffer(i.ARRAY_BUFFER,z);for(let J=0;J<A.locationSize;J++)w(A.location+J,Y/A.locationSize,Q,O,Y*se,Y/A.locationSize*J*se,ce)}}else if(B!==void 0){let O=B[L];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(A.location,O);break;case 3:i.vertexAttrib3fv(A.location,O);break;case 4:i.vertexAttrib4fv(A.location,O);break;default:i.vertexAttrib1fv(A.location,O)}}}}y()}function b(){N();for(let T in n){let R=n[T];for(let D in R){let C=R[D];for(let k in C){let V=C[k];for(let B in V)u(V[B].object),delete V[B];delete C[k]}}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let D in R){let C=R[D];for(let k in C){let V=C[k];for(let B in V)u(V[B].object),delete V[B];delete C[k]}}delete n[T.id]}function x(T){for(let R in n){let D=n[R];for(let C in D){let k=D[C];if(k[T.id]===void 0)continue;let V=k[T.id];for(let B in V)u(V[B].object),delete V[B];delete k[T.id]}}}function S(T){for(let R in n){let D=n[R],C=T.isInstancedMesh===!0?T.id:0,k=D[C];if(k!==void 0){for(let V in k){let B=k[V];for(let L in B)u(B[L].object),delete B[L];delete k[V]}delete D[C],Object.keys(D).length===0&&delete n[R]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function Om(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==on&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Sn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:b,samples:M}}function zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,h){let g=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let y=r?0:n,w=y*4,v=m.clippingState||null;l.value=v,v=u(g,d,w,h);for(let b=0;b!==w;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,h,g){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=h+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,v=h;w!==_;++w,v+=4)a.copy(p[w]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var hr=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ds(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:si});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=Et),new fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Eh=256,km=3,Vm=20,Jh=256,Kh=16,Gm=3,Hm=new K,Wm=new nt,so=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fs(1,10,null),this._boxMesh=new Xt(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Wm));let f=new fs(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eh,wl(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===gs?this._setSize(e.image.length===0?Eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rh(e,!1,!1),n=Math.log2(e)-km;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ui||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ch()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xm(),this._integrationMaterial=qm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Rh(i,e,t){return new hr(i,{minFilter:an,generateMipmaps:e,type:Dn,colorSpace:zs,depthBuffer:t})}function ur(i,e,t){return new It({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:rn,blending:si,depthTest:!1,depthWrite:!1})}function Xm(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qm(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $m(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ch(){return ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ph(){return ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ym(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===xa||h===va)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new hr(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,g=h===xa||h===va,_=h===Ui||h===gs;if(g||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new so(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new so(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,h){return h===xa?d.mapping=Ui:h===va&&(d.mapping=gs),d}function l(d){let h=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Us("WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function p(g){let _=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let y=_!==null?_.array.length:f.array.length/3-1,w=f.count>=65535?Ws:Hs,v=new w(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,N=0;S<y;S+=3){let P=x[S+0],T=x[S+1],R=x[S+2];b[N++]=P,b[N++]=T,b[N++]=T,b[N++]=R,b[N++]=R,b[N++]=P}}else{m=f.version;for(let x=0,S=0;x<y;x+=3){let N=x+0,P=x+1,T=x+2;b[S++]=N,b[S++]=P,b[S++]=P,b[S++]=T,b[S++]=T,b[S++]=N}}v.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,v)}function d(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&p(g)}else p(g);return r.get(g)}function h(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Km(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,p*a,h),t.update(d,n,h))}function u(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,h);let _=0;for(let f=0;f<h;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*p),x=new Hn(M,v,b,p);x.type=Sn,x.needsUpdate=!0;let S=w*4;for(let P=0;P<p;P++){let T=f[P],R=m[P],D=y[P],C=v*b*4*P;for(let k=0;k<T.count;k++){let V=k*S;h===!0&&(s.fromBufferAttribute(T,k),M[C+V+0]=s.x,M[C+V+1]=s.y,M[C+V+2]=s.z,M[C+V+3]=0),g===!0&&(s.fromBufferAttribute(R,k),M[C+V+4]=s.x,M[C+V+5]=s.y,M[C+V+6]=s.z,M[C+V+7]=0),_===!0&&(s.fromBufferAttribute(D,k),M[C+V+8]=s.x,M[C+V+9]=s.y,M[C+V+10]=s.z,M[C+V+11]=D.itemSize===4?s.w:1)}}d={count:p,texture:x,size:new Qe(v,b)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function eg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var tg={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[ll]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function ng(i,e,t,n,s,r){let a=new Ct(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(u,p),h=new Ln(-1,1,1,-1,0,1),g=null,_=null,f=!1,m,y=null,w=[],v=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(b,M)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let M=a.width,x=a.height;w.length>0&&o===null&&(o=new Ct(M,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ct(M,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(N=>N.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qt(M,x),r===!0&&(c.format=ri,c.type=Fi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let N=0;N<w.length;N++){let P=w[N];P.setSize&&P.setSize(M,x),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,M){if(f||b.toneMapping===Wn&&w.length===0)return!1;if(y=M,M!==null){let x=M.width,S=M.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Wn,!0},this.hasRenderPass=function(){return v},this.end=function(b,M){b.toneMapping=m,f=!0;let x=a,S=o;for(let N=0;N<w.length;N++){let P=w[N];P.enabled!==!1&&(P.render(b,S,x,M),P.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,p.defines={},ht.getTransfer(g)===_t&&(p.defines.SRGB_TRANSFER="");let N=tg[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,h),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var jh=new hn,Qh=new Qt(1,1),eu=new Ys(1),tu=new Hn,nu=new Qr,iu=new $s,Ih=[],Lh=[],Dh=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),kt(t,n)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),kt(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),kt(t,n)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=yl,i.needsUpdate=!0),i}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(Qh):r=jh,t.setTexture2D(e||r,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nu,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(eu):r=iu,t.setTextureCube(e||r,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tu,s)}function bg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}function Sg(i,e){i.uniform1fv(this.addr,e)}function wg(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Tg(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rg(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cg(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Lg(i,e){i.uniform3iv(this.addr,e)}function Dg(i,e){i.uniform4iv(this.addr,e)}function Ng(i,e){i.uniform1uiv(this.addr,e)}function Ug(i,e){i.uniform2uiv(this.addr,e)}function Fg(i,e){i.uniform3uiv(this.addr,e)}function Og(i,e){i.uniform4uiv(this.addr,e)}function Bg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(Qh):a=jh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nu,r[a])}function kg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(eu):a=iu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Vg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tu,r[a])}function Gg(i){switch(i){case 5126:return Sg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Eg;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gg(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Fh(i,e){i.seq.push(e),i.map[e.id]=e}function Hg(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),a=Pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fh(t,c===void 0?new Ll(o,i,e):new Dl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Nl(o),Fh(t,p)),t=p}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Oh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bh=new Je;function $g(i){ht._getMatrix(Bh,ht.workingColorSpace,i);let e=`mat3( ${Bh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(e),o)}else return r}function Yg(i,e){let t=$g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zg={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[ol]:"AgX",[ll]:"Neutral",[al]:"Custom"};function Jg(i,e){let t=Zg[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var io=new K;function Kg(){ht.getLuminanceCoefficients(io);let i=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(t0,n0)}function n0(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ul(t)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(i0,s0)}function s0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r0={[Qs]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function a0(i){return r0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o0={[gs]:"ENVMAP_MODE_REFRACTION"};function l0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c0={[tl]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function h0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c0[i.combine]||"ENVMAP_BLENDING_NONE"}function u0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l0(t),p=h0(t),d=jg(t),h=Qg(r),g=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(cr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(cr).join(`
`),f.length>0&&(f+=`
`)):(_=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),f=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?it.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Ul(a),a=kh(a,t),a=Vh(a,t),o=Ul(o),o=kh(o,t),o=Vh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+_+a,w=m+f+o,v=Oh(s,s.VERTEX_SHADER,y),b=Oh(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(b)||"",C=T.trim(),k=R.trim(),V=D.trim(),B=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let A=zh(s,v,"vertex"),X=zh(s,b,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+A+`
`+X)}else C!==""?qe("WebGLProgram: Program Info Log:",C):(k===""||V==="")&&(L=!1);L&&(P.diagnostics={runnable:B,programLog:C,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:f}})}s.deleteShader(v),s.deleteShader(b),x=new _s(s,g),S=e0(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Wg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var d0=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function f0(i){return i===Si||i===ar||i===or}function p0(i,e,t,n,s,r){let a=new hs,o=new Fl,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,N,P,T,R){let D=P.fog,C=T.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,V),L=d[x.type],A=n.precision;x.precision!==null&&(A=n.getMaxPrecision(x.precision),A!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",A,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,O=X!==void 0?X.length:0,Y=0;C.morphAttributes.position!==void 0&&(Y=1),C.morphAttributes.normal!==void 0&&(Y=2),C.morphAttributes.color!==void 0&&(Y=3);let j,z,Q,se;if(L){let ge=qn[L];j=ge.vertexShader,z=ge.fragmentShader}else{j=x.vertexShader,z=x.fragmentShader;let ge=o.getVertexShaderStage(x),Ie=o.getFragmentShaderStage(x);o.update(x,ge,Ie),Q=ge.id,se=Ie.id}let ce=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),xe=T.isInstancedMesh===!0,Re=T.isBatchedMesh===!0,_e=!!x.map,Ne=!!x.matcap,ze=!!B,Pe=ze&&B.isPMREMTexture===!0,Ge=!!x.aoMap,tt=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,je=!!x.normalMap,ft=!!x.displacementMap,Xe=!!x.emissiveMap,bt=!!x.metalnessMap,xt=!!x.roughnessMap,St=x.anisotropy>0,$=x.clearcoat>0,st=x.diffuseRoughness>0,rt=x.dispersion>0,mt=x.retroreflectivity>0,be=x.iridescence>0,yt=x.sheen>0,Ue=x.transmission>0,Ve=St&&!!x.anisotropyMap,F=$&&!!x.clearcoatMap,E=$&&!!x.clearcoatNormalMap,ne=$&&!!x.clearcoatRoughnessMap,ve=st&&!!x.diffuseRoughnessMap,ue=be&&!!x.iridescenceMap,Se=be&&!!x.iridescenceThicknessMap,we=yt&&!!x.sheenColorMap,de=yt&&!!x.sheenRoughnessMap,he=!!x.specularMap,ye=!!x.specularColorMap,G=!!x.specularIntensityMap,fe=Ue&&!!x.transmissionMap,U=Ue&&!!x.thicknessMap,Z=!!x.gradientMap,ee=!!x.alphaMap,W=x.alphaTest>0,le=!!x.alphaHash,pe=!!x.extensions,ae=Wn;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Me=Pe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Te={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:z,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:A,batching:Re,batchingColor:Re&&T._colorsTexture!==null,instancing:xe,instancingColor:xe&&T.instanceColor!==null,instancingMorph:xe&&T.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:Ne,envMap:ze,envMapMode:ze&&B.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?Me.length-1:null,envMapSize:Pe?Me[0].width:null,aoMap:Ge,lightMap:tt,bumpMap:ke,normalMap:je,displacementMap:ft,emissiveMap:Xe,normalMapObjectSpace:je&&x.normalMapType===ch,normalMapTangentSpace:je&&x.normalMapType===gl,packedNormalMap:je&&x.normalMapType===gl&&f0(x.normalMap.format),metalnessMap:bt,roughnessMap:xt,anisotropy:St,anisotropyMap:Ve,clearcoat:$,clearcoatMap:F,clearcoatNormalMap:E,clearcoatRoughnessMap:ne,diffuseRoughness:st,diffuseRoughnessMap:ve,dispersion:rt,retroreflection:mt,iridescence:be,iridescenceMap:ue,iridescenceThicknessMap:Se,sheen:yt,sheenColorMap:we,sheenRoughnessMap:de,specularMap:he,specularColorMap:ye,specularIntensityMap:G,transmission:Ue,transmissionMap:fe,thicknessMap:U,gradientMap:Z,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:ee,alphaTest:W,alphaHash:le,combine:x.combine,mapUv:_e&&h(x.map.channel),aoMapUv:Ge&&h(x.aoMap.channel),lightMapUv:tt&&h(x.lightMap.channel),bumpMapUv:ke&&h(x.bumpMap.channel),normalMapUv:je&&h(x.normalMap.channel),displacementMapUv:ft&&h(x.displacementMap.channel),emissiveMapUv:Xe&&h(x.emissiveMap.channel),metalnessMapUv:bt&&h(x.metalnessMap.channel),roughnessMapUv:xt&&h(x.roughnessMap.channel),anisotropyMapUv:Ve&&h(x.anisotropyMap.channel),clearcoatMapUv:F&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:de&&h(x.sheenRoughnessMap.channel),specularMapUv:he&&h(x.specularMap.channel),specularColorMapUv:ye&&h(x.specularColorMap.channel),specularIntensityMapUv:G&&h(x.specularIntensityMap.channel),transmissionMapUv:fe&&h(x.transmissionMap.channel),thicknessMapUv:U&&h(x.thicknessMap.channel),alphaMapUv:ee&&h(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(je||St),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(_e||ee),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&je===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:J,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(f(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],N;if(S){let P=qn[S];N=wh.clone(P.uniforms)}else N=x.uniforms;return N}function w(x,S){let N=u.get(S);return N!==void 0?++N.usedTimes:(N=new u0(i,S,x,s),c.push(N),u.set(S,N)),N}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:M}}function m0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,_,f,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=g,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=f,y.group=m),e++,y}function l(d,h,g,_,f,m,y){y.reversedDepth===!0&&(f=-f);let w=o(d,h,g,_,f,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,h,g,_,f,m){let y=o(d,h,g,_,f,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,h){t.length>1&&t.sort(d||g0),n.length>1&&n.sort(h||Wh),s.length>1&&s.sort(h||Wh)}function p(){for(let d=e,h=i.length;d<h;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function x0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xh,i.set(n,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new nt};break;case"SpotLight":t={position:new K,direction:new K,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _0=0;function M0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b0(i){let e=new v0,t=y0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Ke,a=new Ke;function o(c){let u=0,p=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,g=0,_=0,f=0,m=0,y=0,w=0,v=0,b=0,M=0,x=0,S=0,N=0,P=0;c.sort(M0);for(let R=0,D=c.length;R<D;R++){let C=c[R],k=C.color,V=C.intensity,B=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Si?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*V,p+=k.g*V,d+=k.b*V;else if(C.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(C.sh.coefficients[A],V);P++}else if(C.isSunLight){let A=e.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,O=t.get(C);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=O,n.sunShadowMap[g]=L;let Y=X.getViewportCount();for(let j=0;j<Y;j++)n.sunShadowMatrix[_+j]=X.getMatrix(j),n.sunShadowCascade[_+j]=X._cascadeData[j];_+=Y,g++}n.sun[h]=A,h++}else if(C.isDirectionalLight){let A=e.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,O=t.get(C);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=A,f++}else if(C.isSpotLight){let A=e.get(C);A.position.setFromMatrixPosition(C.matrixWorld),A.color.copy(k).multiplyScalar(V),A.distance=B,A.coneCos=Math.cos(C.angle),A.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),A.decay=C.decay,n.spot[y]=A;let X=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,X.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[y]=X.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=L,x++}y++}else if(C.isRectAreaLight){let A=e.get(C);A.color.copy(k).multiplyScalar(V),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=A,w++}else if(C.isPointLight){let A=e.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),A.distance=C.distance,A.decay=C.decay,C.castShadow){let X=C.shadow,O=t.get(C);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=A,m++}else if(C.isHemisphereLight){let A=e.get(C);A.skyColor.copy(C.color).multiplyScalar(V),A.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[v]=A,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let T=n.hash;(T.sunLength!==h||T.directionalLength!==f||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==v||T.numSunShadows!==g||T.numDirectionalShadows!==b||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==S||T.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=f,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,T.sunLength=h,T.directionalLength=f,T.pointLength=m,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=v,T.numSunShadows=g,T.numDirectionalShadows=b,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=S,T.numLightProbes=P,n.version=_0++)}function l(c,u){let p=0,d=0,h=0,g=0,_=0,f=0,m=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),p++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function qh(i){let e=new b0(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qh(i),e.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,A0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],E0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],$h=new Ke,lr=new K,Il=new K;function R0(i,e,t){let n=new ni,s=new Qe,r=new Qe,a=new gt,o=new sa,l=new ra,c={},u=t.maxTextureSize,p={[bi]:rn,[rn]:bi,[qt]:qt},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(M,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===kc&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(si),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=M.length;C<k;C++){let V=M[C],B=V.shadow;if(B===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let L=B.getFrameExtents();s.multiply(L),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/L.x),s.x=r.x*L.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/L.y),s.y=r.y*L.y,B.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=A,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ps){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ct(s.x,s.y,{format:Si,type:Dn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Qt(s.x,s.y,Sn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt}else V.isPointLight?(B.map=new hr(s.x),B.map.depthTexture=new Ys(s.x,$t)):(B.map=new Ct(s.x,s.y),B.map.depthTexture=new Qt(s.x,s.y,$t)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=ei,this.type===Qs?(B.map.depthTexture.compareFunction=A?vl:xl,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);let O=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Y=0;Y<X;Y++){let j=B.getCamera(Y);if(V.isPointLight){let z=B.camera,Q=B.matrix,se=V.distance||z.far;se!==z.far&&(z.far=se,z.updateProjectionMatrix()),lr.setFromMatrixPosition(V.matrixWorld),z.position.copy(lr),Il.copy(z.position),Il.add(A0[Y]),z.up.copy(E0[Y]),z.lookAt(Il),z.updateMatrixWorld(),Q.makeTranslation(-lr.x,-lr.y,-lr.z),$h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix($h,z.coordinateSystem,z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(B.map),i.clear());let z=B.getViewport(Y);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),R.viewport(a)}n=B.getFrustum(Y),v(x,S,j,V,O,this.type)}B.isPointLightShadow!==!0&&this.type===ps&&y(B,S),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(N,P,T)};function y(M,x){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ct(s.x,s.y,{format:Si,type:Dn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,h,_,null)}function w(M,x,S,N){let P=null,T=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)P=T;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=P.uuid,D=x.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let k=C[D];k===void 0&&(k=P.clone(),C[D]=k,x.addEventListener("dispose",b)),P=k}if(P.visible=x.visible,P.wireframe=x.wireframe,N===ps?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=S}return P}function v(M,x,S,N,P,T){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===ps)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),k=M.material;if(Array.isArray(k)){let V=C.groups;for(let B=0,L=V.length;B<L;B++){let A=V[B],X=k[A.materialIndex];if(X&&X.visible){let O=w(M,X,N,T);M.onBeforeShadow(i,M,x,S,C,O,A),i.renderBufferDirect(S,null,C,O,M,A),M.onAfterShadow(i,M,x,S,C,O,A)}}}else if(k.visible){let V=w(M,k,N,T);M.onBeforeShadow(i,M,x,S,C,V,null),i.renderBufferDirect(S,null,C,V,M,null),M.onAfterShadow(i,M,x,S,C,V,null)}}let D=M.children;for(let C=0,k=D.length;C<k;C++)v(D[C],x,S,N,P,T)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let N=c[S],P=M.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function C0(i,e){function t(){let G=!1,fe=new gt,U=null,Z=new gt(0,0,0,0);return{setMask:function(ee){U!==ee&&!G&&(i.colorMask(ee,ee,ee,ee),U=ee)},setLocked:function(ee){G=ee},setClear:function(ee,W,le,pe,ae){ae===!0&&(ee*=pe,W*=pe,le*=pe),fe.set(ee,W,le,pe),Z.equals(fe)===!1&&(i.clearColor(ee,W,le,pe),Z.copy(fe))},reset:function(){G=!1,U=null,Z.set(-1,0,0,0)}}}function n(){let G=!1,fe=!1,U=null,Z=null,ee=null;return{setReversed:function(W){if(fe!==W){let le=e.get("EXT_clip_control");W?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),fe=W;let pe=ee;ee=null,this.setClear(pe)}},getReversed:function(){return fe},setTest:function(W){W?J(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(W){U!==W&&!G&&(i.depthMask(W),U=W)},setFunc:function(W){if(fe&&(W=_h[W]),Z!==W){switch(W){case Gr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case Xr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=W}},setLocked:function(W){G=W},setClear:function(W){ee!==W&&(ee=W,fe&&(W=1-W),i.clearDepth(W))},reset:function(){G=!1,U=null,Z=null,ee=null,fe=!1}}}function s(){let G=!1,fe=null,U=null,Z=null,ee=null,W=null,le=null,pe=null,ae=null;return{setTest:function(Me){G||(Me?J(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Me){fe!==Me&&!G&&(i.stencilMask(Me),fe=Me)},setFunc:function(Me,Te,ge){(U!==Me||Z!==Te||ee!==ge)&&(i.stencilFunc(Me,Te,ge),U=Me,Z=Te,ee=ge)},setOp:function(Me,Te,ge){(W!==Me||le!==Te||pe!==ge)&&(i.stencilOp(Me,Te,ge),W=Me,le=Te,pe=ge)},setLocked:function(Me){G=Me},setClear:function(Me){ae!==Me&&(i.clearStencil(Me),ae=Me)},reset:function(){G=!1,fe=null,U=null,Z=null,ee=null,W=null,le=null,pe=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},h=new WeakMap,g=[],_=null,f=!1,m=null,y=null,w=null,v=null,b=null,M=null,x=null,S=new nt(0,0,0),N=0,P=!1,T=null,R=null,D=null,C=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,L=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(A)[1]),B=L>=1):A.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),B=L>=2);let X=null,O={},Y=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),z=new gt().fromArray(Y),Q=new gt().fromArray(j);function se(G,fe,U,Z){let ee=new Uint8Array(4),W=i.createTexture();i.bindTexture(G,W),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<U;le++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(fe+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return W}let ce={};ce[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(as),ke(!1),je(Jo),J(i.CULL_FACE),Ge(si);function J(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function xe(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Re(G,fe){return d[G]!==fe?(i.bindFramebuffer(G,fe),d[G]=fe,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function _e(G,fe){let U=g,Z=!1;if(G){U=h.get(fe),U===void 0&&(U=[],h.set(fe,U));let ee=G.textures;if(U.length!==ee.length||U[0]!==i.COLOR_ATTACHMENT0){for(let W=0,le=ee.length;W<le;W++)U[W]=i.COLOR_ATTACHMENT0+W;U.length=ee.length,Z=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,Z=!0);Z&&i.drawBuffers(U)}function Ne(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let ze={[Ni]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};ze[Wc]=i.MIN,ze[Xc]=i.MAX;let Pe={[qc]:i.ZERO,[$c]:i.ONE,[Yc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(G,fe,U,Z,ee,W,le,pe,ae,Me){if(G===si){f===!0&&(xe(i.BLEND),f=!1);return}if(f===!1&&(J(i.BLEND),f=!0),G!==Vc){if(G!==m||Me!==P){if((y!==Ni||b!==Ni)&&(i.blendEquation(i.FUNC_ADD),y=Ni,b=Ni),Me)switch(G){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",G);break}else switch(G){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jo:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",G);break}w=null,v=null,M=null,x=null,S.set(0,0,0),N=0,m=G,P=Me}return}ee=ee||fe,W=W||U,le=le||Z,(fe!==y||ee!==b)&&(i.blendEquationSeparate(ze[fe],ze[ee]),y=fe,b=ee),(U!==w||Z!==v||W!==M||le!==x)&&(i.blendFuncSeparate(Pe[U],Pe[Z],Pe[W],Pe[le]),w=U,v=Z,M=W,x=le),(pe.equals(S)===!1||ae!==N)&&(i.blendColor(pe.r,pe.g,pe.b,ae),S.copy(pe),N=ae),m=G,P=!1}function tt(G,fe){G.side===qt?xe(i.CULL_FACE):J(i.CULL_FACE);let U=G.side===rn;fe&&(U=!U),ke(U),G.blending===ms&&G.transparent===!1?Ge(si):Ge(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Z=G.stencilWrite;o.setTest(Z),Z&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(G){T!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),T=G)}function je(G){G!==Bc?(J(i.CULL_FACE),G!==R&&(G===Jo?i.cullFace(i.BACK):G===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),R=G}function ft(G){G!==D&&(B&&i.lineWidth(G),D=G)}function Xe(G,fe,U){G?(J(i.POLYGON_OFFSET_FILL),(C!==fe||k!==U)&&(C=fe,k=U,a.getReversed()&&(fe=-fe,U=-U),i.polygonOffset(fe,U))):xe(i.POLYGON_OFFSET_FILL)}function bt(G){G?J(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function xt(G){G===void 0&&(G=i.TEXTURE0+V-1),X!==G&&(i.activeTexture(G),X=G)}function St(G,fe,U){U===void 0&&(X===null?U=i.TEXTURE0+V-1:U=X);let Z=O[U];Z===void 0&&(Z={type:void 0,texture:void 0},O[U]=Z),(Z.type!==G||Z.texture!==fe)&&(X!==U&&(i.activeTexture(U),X=U),i.bindTexture(G,fe||ce[G]),Z.type=G,Z.texture=fe)}function $(){let G=O[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function mt(){try{i.texSubImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function be(){try{i.texSubImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function Ve(){try{i.texStorage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function E(){try{i.texImage2D(...arguments)}catch(G){Ze("WebGLState:",G)}}function ne(){try{i.texImage3D(...arguments)}catch(G){Ze("WebGLState:",G)}}function ve(G){return p[G]!==void 0?p[G]:i.getParameter(G)}function ue(G,fe){p[G]!==fe&&(i.pixelStorei(G,fe),p[G]=fe)}function Se(G){z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function we(G){Q.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function de(G,fe){let U=c.get(fe);U===void 0&&(U=new WeakMap,c.set(fe,U));let Z=U.get(G);Z===void 0&&(Z=i.getUniformBlockIndex(fe,G.name),i.uniformBlockBinding(fe,Z,Z),U.set(G,Z))}function he(G,fe,U){let ee=c.get(fe).get(G);l[ee]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,ee,U),l[ee]=U)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},X=null,O={},d={},l={},h=new WeakMap,g=[],_=null,f=!1,m=null,y=null,w=null,v=null,b=null,M=null,x=null,S=new nt(0,0,0),N=0,P=!1,T=null,R=null,D=null,C=null,k=null,z.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:xe,bindFramebuffer:Re,drawBuffers:_e,useProgram:Ne,setBlending:Ge,setMaterial:tt,setFlipSided:ke,setCullFace:je,setLineWidth:ft,setPolygonOffset:Xe,setScissorTest:bt,activeTexture:xt,bindTexture:St,unbindTexture:$,compressedTexImage2D:st,compressedTexImage3D:rt,texImage2D:E,texImage3D:ne,pixelStorei:ue,getParameter:ve,updateUBOMapping:de,uniformBlockBinding:he,texStorage2D:Ve,texStorage3D:F,texSubImage2D:mt,texSubImage3D:be,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ue,scissor:Se,viewport:we,reset:ye}}function P0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,p=new Set,d,h=new WeakMap,g=new Set,_=new FinalizationRegistry(F=>g.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,E){return f?new OffscreenCanvas(F,E):Gs("canvas")}function y(F,E,ne){let ve=1,ue=Ve(F);if((ue.width>ne||ue.height>ne)&&(ve=ne/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Se=Math.floor(ve*ue.width),we=Math.floor(ve*ue.height);d===void 0&&(d=m(Se,we));let de=E?m(Se,we):d;return de.width=Se,de.height=we,de.getContext("2d").drawImage(F,0,0,Se,we),qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Se+"x"+we+")."),de}else return"data"in F&&qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),F;return F}function w(F){return F.generateMipmaps}function v(F){i.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,E,ne,ve,ue,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let we;ve&&(we=e.get("EXT_texture_norm16"),we||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=E;if(E===i.RED&&(ne===i.FLOAT&&(de=i.R32F),ne===i.HALF_FLOAT&&(de=i.R16F),ne===i.UNSIGNED_BYTE&&(de=i.R8),ne===i.UNSIGNED_SHORT&&we&&(de=we.R16_EXT),ne===i.SHORT&&we&&(de=we.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.R8UI),ne===i.UNSIGNED_SHORT&&(de=i.R16UI),ne===i.UNSIGNED_INT&&(de=i.R32UI),ne===i.BYTE&&(de=i.R8I),ne===i.SHORT&&(de=i.R16I),ne===i.INT&&(de=i.R32I)),E===i.RG&&(ne===i.FLOAT&&(de=i.RG32F),ne===i.HALF_FLOAT&&(de=i.RG16F),ne===i.UNSIGNED_BYTE&&(de=i.RG8),ne===i.UNSIGNED_SHORT&&we&&(de=we.RG16_EXT),ne===i.SHORT&&we&&(de=we.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RG8UI),ne===i.UNSIGNED_SHORT&&(de=i.RG16UI),ne===i.UNSIGNED_INT&&(de=i.RG32UI),ne===i.BYTE&&(de=i.RG8I),ne===i.SHORT&&(de=i.RG16I),ne===i.INT&&(de=i.RG32I)),E===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ne===i.UNSIGNED_INT&&(de=i.RGB32UI),ne===i.BYTE&&(de=i.RGB8I),ne===i.SHORT&&(de=i.RGB16I),ne===i.INT&&(de=i.RGB32I)),E===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ne===i.UNSIGNED_INT&&(de=i.RGBA32UI),ne===i.BYTE&&(de=i.RGBA8I),ne===i.SHORT&&(de=i.RGBA16I),ne===i.INT&&(de=i.RGBA32I)),E===i.RGB&&(ne===i.UNSIGNED_SHORT&&we&&(de=we.RGB16_EXT),ne===i.SHORT&&we&&(de=we.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),E===i.RGBA){let he=Se?ks:ht.getTransfer(ue);ne===i.FLOAT&&(de=i.RGBA32F),ne===i.HALF_FLOAT&&(de=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(de=he===_t?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&we&&(de=we.RGBA16_EXT),ne===i.SHORT&&we&&(de=we.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(F,E){let ne;return F?E===null||E===$t||E===Fi?ne=i.DEPTH24_STENCIL8:E===Sn?ne=i.DEPTH32F_STENCIL8:E===xs&&(ne=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$t||E===Fi?ne=i.DEPTH_COMPONENT24:E===Sn?ne=i.DEPTH_COMPONENT32F:E===xs&&(ne=i.DEPTH_COMPONENT16),ne}function S(F,E){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mt&&F.minFilter!==Et?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function N(F){let E=new WeakRef(F);n.get(F).__ref=E,g.add(E),_.register(F,E,E)}function P(F){let E=n.get(F).__ref;E!==void 0&&(g.delete(E),_.unregister(E))}function T(F){D(F.target)}function R(F){C(F.target)}function D(F){F.removeEventListener("dispose",T),P(F),V(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&p.delete(F)}function C(F){F.removeEventListener("dispose",R),P(F),L(F)}function k(){for(let F of g){let E=F.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):D(E))}g.clear(),p.clear()}function V(F){let E=n.get(F);if(E.__webglInit===void 0)return;let ne=F.source,ve=h.get(ne);if(ve){let ue=ve[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&B(F),Object.keys(ve).length===0&&h.delete(ne)}n.remove(F)}function B(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let ne=F.source,ve=h.get(ne);delete ve[E.__cacheKey],a.memory.textures--}function L(F){let E=n.get(F);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ne=F.depthTexture;if(ne&&ne.renderTarget===F&&D(ne),F.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let Se=0;Se<E.__webglFramebuffer[ue].length;Se++)i.deleteFramebuffer(E.__webglFramebuffer[ue][Se]);else i.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ue]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=F.textures;for(let ue=0,Se=ve.length;ue<Se;ue++){let we=n.get(ve[ue]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(ve[ue])}n.remove(F)}let A=0;function X(){A=0}function O(){return A}function Y(F){A=F}function j(){let F=A;return F>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function z(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.mipmapsAutoUpdate),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function Q(F,E){let ne=n.get(F);if(F.isVideoTexture&&yt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){let ve=F.image;if(ve===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(ne,F,E);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+E)}function se(F,E){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){tt(ne,F,E);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+E)}function ce(F,E){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){tt(ne,F,E);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+E)}function J(F,E){let ne=n.get(F);if(F.version>0&&ne.__version!==F.version){ke(ne,F,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+E)}let xe={[mi]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},Re={[Mt]:i.NEAREST,[oh]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},_e={[uh]:i.NEVER,[yl]:i.ALWAYS,[dh]:i.LESS,[xl]:i.LEQUAL,[fh]:i.EQUAL,[vl]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function Ne(F,E){if(E.type===Sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Et||E.magFilter===ya||E.magFilter===tr||E.magFilter===an||E.minFilter===Et||E.minFilter===ya||E.minFilter===tr||E.minFilter===an)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,xe[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,xe[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,xe[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Re[E.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Re[E.minFilter]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mt||E.minFilter!==tr&&E.minFilter!==an||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ze(F,E){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",T),N(E));let ve=E.source,ue=h.get(ve);ue===void 0&&(ue={},h.set(ve,ue));let Se=z(E);if(Se!==F.__cacheKey){ue[Se]===void 0&&(ue[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),ue[Se].usedTimes++;let we=ue[F.__cacheKey];we!==void 0&&(ue[F.__cacheKey].usedTimes--,we.usedTimes===0&&B(E)),F.__cacheKey=Se,F.__webglTexture=ue[Se].texture}return ne}function Pe(F,E,ne){return Math.floor(Math.floor(F/ne)/E)}function Ge(F,E,ne,ve){let Se=F.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ne,ve,E.data);else{Se.sort((G,fe)=>G.start-fe.start);let we=0;for(let G=1;G<Se.length;G++){let fe=Se[we],U=Se[G],Z=fe.start+fe.count,ee=Pe(U.start,E.width,4),W=Pe(fe.start,E.width,4);U.start<=Z+1&&ee===W&&Pe(U.start+U.count-1,E.width,4)===ee?fe.count=Math.max(fe.count,U.start+U.count-fe.start):(++we,Se[we]=U)}Se.length=we+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,fe=Se.length;G<fe;G++){let U=Se[G],Z=Math.floor(U.start/4),ee=Math.ceil(U.count/4),W=Z%E.width,le=Math.floor(Z/E.width),pe=ee,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,le),t.texSubImage2D(i.TEXTURE_2D,0,W,le,pe,ae,ne,ve,E.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function tt(F,E,ne){let ve=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=i.TEXTURE_3D);let ue=ze(F,E),Se=E.source;t.bindTexture(ve,F.__webglTexture,i.TEXTURE0+ne);let we=n.get(Se);if(Se.version!==we.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=ht.getPrimaries(ht.workingColorSpace),Me=E.colorSpace===ai?null:ht.getPrimaries(E.colorSpace),Te=E.colorSpace===ai||ae===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let he=y(E.image,!1,s.maxTextureSize);he=Ue(E,he);let ye=r.convert(E.format,E.colorSpace),G=r.convert(E.type),fe=M(E.internalFormat,ye,G,E.normalized,E.colorSpace,E.isVideoTexture);Ne(ve,E);let U,Z=E.mipmaps,ee=E.isVideoTexture!==!0,W=we.__version===void 0||ue===!0,le=Se.dataReady,pe=S(E,he);if(E.isDepthTexture)fe=x(E.format===ri,E.type),W&&(ee?t.texStorage2D(i.TEXTURE_2D,1,fe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,ye,G,null));else if(E.isDataTexture)if(Z.length>0){ee&&W&&t.texStorage2D(i.TEXTURE_2D,pe,fe,Z[0].width,Z[0].height);for(let ae=0,Me=Z.length;ae<Me;ae++)U=Z[ae],ee?le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,ye,G,U.data):t.texImage2D(i.TEXTURE_2D,ae,fe,U.width,U.height,0,ye,G,U.data);E.generateMipmaps=!1}else ee?(W&&t.texStorage2D(i.TEXTURE_2D,pe,fe,he.width,he.height),le&&Ge(E,he,ye,G)):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,ye,G,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ee&&W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,fe,Z[0].width,Z[0].height,he.depth);for(let ae=0,Me=Z.length;ae<Me;ae++)if(U=Z[ae],E.format!==on)if(ye!==null)if(ee){if(le)if(E.layerUpdates.size>0){let Te=Cl(U.width,U.height,E.format,E.type);for(let ge of E.layerUpdates){let Ie=U.data.subarray(ge*Te/U.data.BYTES_PER_ELEMENT,(ge+1)*Te/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,ge,U.width,U.height,1,ye,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,he.depth,ye,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,fe,U.width,U.height,he.depth,0,U.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,he.depth,ye,G,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,fe,U.width,U.height,he.depth,0,ye,G,U.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ee&&W&&t.texStorage2D(i.TEXTURE_2D,pe,fe,Z[0].width,Z[0].height);for(let ae=0,Me=Z.length;ae<Me;ae++)U=Z[ae],E.format!==on?ye!==null?ee?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,ye,U.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,fe,U.width,U.height,0,U.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,U.width,U.height,ye,G,U.data):t.texImage2D(i.TEXTURE_2D,ae,fe,U.width,U.height,0,ye,G,U.data)}else if(E.isDataArrayTexture)if(ee){if(W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,fe,he.width,he.height,he.depth),le)if(E.layerUpdates.size>0){let ae=Cl(he.width,he.height,E.format,E.type);for(let Me of E.layerUpdates){let Te=he.data.subarray(Me*ae/he.data.BYTES_PER_ELEMENT,(Me+1)*ae/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,he.width,he.height,1,ye,G,Te)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,G,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,he.width,he.height,he.depth,0,ye,G,he.data);else if(E.isData3DTexture)ee?(W&&t.texStorage3D(i.TEXTURE_3D,pe,fe,he.width,he.height,he.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,G,he.data)):t.texImage3D(i.TEXTURE_3D,0,fe,he.width,he.height,he.depth,0,ye,G,he.data);else if(E.isFramebufferTexture){if(W)if(ee)t.texStorage2D(i.TEXTURE_2D,pe,fe,he.width,he.height);else{let ae=he.width,Me=he.height;for(let Te=0;Te<pe;Te++)t.texImage2D(i.TEXTURE_2D,Te,fe,ae,Me,0,ye,G,null),ae>>=1,Me>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),he.parentNode!==ae){ae.appendChild(he),p.add(E),ae.onpaint=Me=>{let Te=Me.changedElements;for(let ge of p)Te.includes(ge.image)&&(ge.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Te=i.RGBA,ge=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,ge,Ie,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&W){let ae=Ve(Z[0]);t.texStorage2D(i.TEXTURE_2D,pe,fe,ae.width,ae.height)}for(let ae=0,Me=Z.length;ae<Me;ae++)U=Z[ae],ee?le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ye,G,U):t.texImage2D(i.TEXTURE_2D,ae,fe,ye,G,U);E.generateMipmaps=!1}else if(ee){if(W){let ae=Ve(he);t.texStorage2D(i.TEXTURE_2D,pe,fe,ae.width,ae.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,G,he)}else t.texImage2D(i.TEXTURE_2D,0,fe,ye,G,he);w(E)&&E.mipmapsAutoUpdate===!0&&v(ve),we.__version=Se.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ke(F,E,ne){if(E.image.length!==6)return;let ve=ze(F,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ne);let Se=n.get(ue);if(ue.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+ne);let we=ht.getPrimaries(ht.workingColorSpace),de=E.colorSpace===ai?null:ht.getPrimaries(E.colorSpace),he=E.colorSpace===ai||we===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,fe=[];for(let ge=0;ge<6;ge++)!ye&&!G?fe[ge]=y(E.image[ge],!0,s.maxCubemapSize):fe[ge]=G?E.image[ge].image:E.image[ge],fe[ge]=Ue(E,fe[ge]);let U=fe[0],Z=r.convert(E.format,E.colorSpace),ee=r.convert(E.type),W=M(E.internalFormat,Z,ee,E.normalized,E.colorSpace),le=E.isVideoTexture!==!0,pe=Se.__version===void 0||ve===!0,ae=ue.dataReady,Me=S(E,U);Ne(i.TEXTURE_CUBE_MAP,E);let Te;if(E.isDepthTexture){if(W=x(E.format===ri,E.type),pe)if(le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,U.width,U.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,U.width,U.height,0,Z,ee,null)}else if(ye){le&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,W,U.width,U.height);for(let ge=0;ge<6;ge++){Te=fe[ge].mipmaps;for(let Ie=0;Ie<Te.length;Ie++){let He=Te[Ie];E.format!==on?Z!==null?le?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,He.width,He.height,Z,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,W,He.width,He.height,0,He.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,He.width,He.height,Z,ee,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,W,He.width,He.height,0,Z,ee,He.data)}}}else{if(Te=E.mipmaps,le&&pe){Te.length>0&&Me++;let ge=Ve(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,W,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(G){le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe[ge].width,fe[ge].height,Z,ee,fe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,fe[ge].width,fe[ge].height,0,Z,ee,fe[ge].data);for(let Ie=0;Ie<Te.length;Ie++){let wt=Te[Ie].image[ge].image;le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,wt.width,wt.height,Z,ee,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,W,wt.width,wt.height,0,Z,ee,wt.data)}}else{le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z,ee,fe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,Z,ee,fe[ge]);for(let Ie=0;Ie<Te.length;Ie++){let He=Te[Ie];le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,Z,ee,He.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,W,Z,ee,He.image[ge])}}}w(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Se.__version=ue.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function je(F,E,ne,ve,ue,Se){let we=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),he=M(ne.internalFormat,we,de,ne.normalized,ne.colorSpace),ye=n.get(E),G=n.get(ne);if(G.__renderTarget=E,!ye.__hasExternalTextures){let fe=Math.max(1,E.width>>Se),U=Math.max(1,E.height>>Se);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Se,he,fe,U,E.depth,0,we,de,null):t.texImage2D(ue,Se,he,fe,U,0,we,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ue,G.__webglTexture,0,mt(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ue,G.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(F,E,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let ve=E.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Se=x(E.stencilBuffer,ue),we=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(E),Se,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(E),Se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,F)}else{let ve=E.textures;for(let ue=0;ue<ve.length;ue++){let Se=ve[ue],we=r.convert(Se.format,Se.colorSpace),de=r.convert(Se.type),he=M(Se.internalFormat,we,de,Se.normalized,Se.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(E),he,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(F,E,ne){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(E.depthTexture);ue.__renderTarget=E;let Se=ve?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||Se.width!==E.width||Se.height!==E.height)&&(Se.width=E.width,Se.height=E.height,E.depthTexture.needsUpdate=!0),ve?J(E.depthTexture,0):Q(E.depthTexture,0);let we=ue.__webglTexture,de=mt(E),he=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,ye=E.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ei)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,he,we,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ye,he,we,0);else if(E.depthTexture.format===ri)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,he,we,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ye,he,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(F){let E=n.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let ve=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ve}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(ne)for(let ve=0;ve<6;ve++)Xe(E.__webglFramebuffer[ve],F,ve);else F.texture.mipmaps.length>0?Xe(E.__webglFramebuffer[0],F,0):Xe(E.__webglFramebuffer,F,0);else if(ne){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=i.createRenderbuffer(),ft(E.__webglDepthbuffer[ve],F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=E.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ft(E.__webglDepthbuffer,F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(F,E,ne){let ve=n.get(F);E!==void 0&&je(ve.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&bt(F)}function St(F){let E=F.texture,ne=n.get(F),ve=n.get(E);F.addEventListener("dispose",R),N(F);let ue=F.textures,Se=F.isWebGLCubeRenderTarget===!0,we=ue.length>1;if(we||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=E.version,a.memory.textures++),Se){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let he=0;he<E.mipmaps.length;he++)ne.__webglFramebuffer[de][he]=i.createFramebuffer()}else ne.__webglFramebuffer[de]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)ne.__webglFramebuffer[de]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(we)for(let de=0,he=ue.length;de<he;de++){let ye=n.get(ue[de]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let he=ue[de];ne.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);let ye=r.convert(he.format,he.colorSpace),G=r.convert(he.type),fe=M(he.internalFormat,ye,G,he.normalized,he.colorSpace,F.isXRRenderTarget===!0),U=mt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,fe,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)je(ne.__webglFramebuffer[de][he],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,he);else je(ne.__webglFramebuffer[de],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);w(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(we){for(let de=0,he=ue.length;de<he;de++){let ye=ue[de],G=n.get(ye),fe=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,G.__webglTexture),Ne(fe,ye),je(ne.__webglFramebuffer,F,ye,i.COLOR_ATTACHMENT0+de,fe,0),w(ye)&&v(fe)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ve.__webglTexture),Ne(de,E),E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)je(ne.__webglFramebuffer[he],F,E,i.COLOR_ATTACHMENT0,de,he);else je(ne.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,de,0);w(E)?v(de):E.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&bt(F)}function $(F){let E=F.textures;for(let ne=0,ve=E.length;ne<ve;ne++){let ue=E[ne];if(w(ue)&&ue.mipmapsAutoUpdate===!0){let Se=b(F),we=n.get(ue).__webglTexture;t.bindTexture(Se,we),v(Se),t.unbindTexture()}}}let st=[];function rt(F){if(F.samples>0){if(be(F)===!1){let E=F.textures,ne=F.width,ve=F.height,ue=i.COLOR_BUFFER_BIT,Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(F),de=E.length>1;if(de)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let G=n.get(E[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,ne,ve,0,0,ne,ve,ue,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+ye),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&st.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let G=n.get(E[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function mt(F){return Math.min(s.maxSamples,F.samples)}function be(F){let E=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(F){let E=a.render.frame;u.get(F)!==E&&(u.set(F,E),F.update())}function Ue(F,E){let ne=F.colorSpace,ve=F.format,ue=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==zs&&ne!==ai&&(ht.getTransfer(ne)===_t?(ve!==on||ue!==gn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ne)),E}function Ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=X,this.getTextureUnits=O,this.setTextureUnits=Y,this.setTexture2D=Q,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=J,this.rebindTextures=xt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=be,this.dispose=k}function I0(i,e){function t(n,s=ai){let r,a=ht.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===$t)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===on)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Nn)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===ar||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ia)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===Ka||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===eo||n===or||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",f=new Bl,m={},y=t.getContextAttributes(),w=null,v=null,b=[],M=[],x=new Qe,S=null,N=null,P=new Ot;P.viewport=new gt;let T=new Ot;T.viewport=new gt;let R=[P,T],D=new ga,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Q=b[z];return Q===void 0&&(Q=new us,b[z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(z){let Q=b[z];return Q===void 0&&(Q=new us,b[z]=Q),Q.getGripSpace()},this.getHand=function(z){let Q=b[z];return Q===void 0&&(Q=new us,b[z]=Q),Q.getHandSpace()};function V(z){let Q=M.indexOf(z.inputSource);if(Q===-1)return;let se=b[Q];se!==void 0&&(se.update(z.inputSource,z.frame,c||a),se.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",L);for(let z=0;z<b.length;z++){let Q=M[z];Q!==null&&(M[z]=null,b[z].disconnect(Q))}C=null,k=null,f.reset();for(let z in m)delete m[z];if(e.setRenderTarget(w),h=null,d=null,p=null,s=null,v=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),N!==null){let z=N.camera;z.fov=N.fov,z.zoom=N.zoom,z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ce=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?ri:ei,ce=y.stencil?Fi:$t);let xe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ct(d.textureWidth,d.textureHeight,{format:on,type:gn,depthTexture:new Qt(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ct(h.framebufferWidth,h.framebufferHeight,{format:on,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(z){for(let Q=0;Q<z.removed.length;Q++){let se=z.removed[Q],ce=M.indexOf(se);ce>=0&&(M[ce]=null,b[ce].disconnect(se))}for(let Q=0;Q<z.added.length;Q++){let se=z.added[Q],ce=M.indexOf(se);if(ce===-1){for(let xe=0;xe<b.length;xe++)if(xe>=M.length){M.push(se),ce=xe;break}else if(M[xe]===null){M[xe]=se,ce=xe;break}if(ce===-1)break}let J=b[ce];J&&J.connect(se)}}function A(z,Q){Q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Q=z.near,se=z.far;f.texture!==null&&(f.depthNear>0&&(Q=f.depthNear),f.depthFar>0&&(se=f.depthFar)),D.near=T.near=P.near=Q,D.far=T.far=P.far=se,(C!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,k=D.far),D.layers.mask=z.layers.mask|6,P.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let ce=z.parent,J=D.cameras;A(D,ce);for(let xe=0;xe<J.length;xe++)A(J[xe],ce);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&z.isPerspectiveCamera&&(N={camera:z,fov:z.fov,zoom:z.zoom}),X(z,D,ce)};function X(z,Q,se){se===null?z.matrix.copy(Q.matrixWorld):(z.matrix.copy(se.matrixWorld),z.matrix.invert(),z.matrix.multiply(Q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Q.projectionMatrix),z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ls*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(z){return m[z]};let O=null;function Y(z,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){let se=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let ce=!1;se.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let _e=0;_e<se.length;_e++){let Ne=se[_e],ze=null;if(h!==null)ze=h.getViewport(Ne);else{let Ge=p.getViewSubImage(d,Ne);ze=Ge.viewport,_e===0&&(e.setRenderTargetTextures(v,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(v))}let Pe=R[_e];Pe===void 0&&(Pe=new Ot,Pe.layers.enable(_e),Pe.viewport=new gt,R[_e]=Pe),Pe.matrix.fromArray(Ne.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ne.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ze.x,ze.y,ze.width,ze.height),_e===0&&(D.matrix.copy(Pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(Pe)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let _e=p.getDepthInformation(se[0]);_e&&_e.isValid&&_e.texture&&f.init(_e,s.renderState)}if(J&&J.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let _e=0;_e<se.length;_e++){let Ne=se[_e].camera;if(Ne){let ze=m[Ne];ze||(ze=new Zs,m[Ne]=ze);let Pe=p.getCameraImage(Ne);ze.sourceTexture=Pe}}}}for(let se=0;se<b.length;se++){let ce=M[se],J=b[se];ce!==null&&J!==void 0&&J.update(ce,Q,c||a)}O&&O(z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let j=new Yh;j.setAnimationLoop(Y),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}},N0=new Ke,su=new Je;su.set(-1,0,0,0,1,0,0,0,1);function U0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Al(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&h(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,w):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===rn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===rn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,v=y.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(N0.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(su),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=w*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,e,t,n){let s={},r={};function a(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,w){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",f));let b=w.program;n.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=v.length;M<x;M++){let S=v[M];if(Array.isArray(S))for(let N=0,P=S.length;N<P;N++)u(S[N],M,N,b);else u(S,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,v,b){if(d(y,w,v,b)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let N=0;N<x.length;N++){let P=x[N],T=_(P,!0);p(P,y.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function p(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function d(y,w,v,b){let M=y.value,x=w+"_"+v;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let S=b[x],N=!1;for(let P=0;P<M.length;P++)h(M[P],S,P)===!0&&(N=!0);return N}return h(M,b,x)}function h(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let b=w[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let w=y.uniforms,v=0,b=16;for(let x=0,S=w.length;x<S;x++){let N=Array.isArray(w[x])?w[x]:[w[x]];for(let P=0,T=N.length;P<T;P++){let R=N[P],D=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(w[x])||Array.isArray(R.value),k=v;for(let B=0,L=D.length;B<L;B++){let A=D[B],X=_(A,C),O=v%b,Y=O%X.boundary,j=O+Y;v+=Y,j!==0&&b-j<X.storage&&(v+=b-j),B===0&&(k=v),v+=X.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((v-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let M=v%b;return M>0&&(v+=b-M),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let w=y.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var O0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function B0(){return Xn===null&&(Xn=new Li(O0,16,16,Si,Dn),Xn.name="DFG_LUT",Xn.minFilter=Et,Xn.magFilter=Et,Xn.wrapS=_n,Xn.wrapT=_n,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var ro=class{constructor(e={}){let{canvas:t=xh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=h,f=new Set([Ta,wa,Sa]),m=new Set([gn,$t,xs,Fi,Ma,ba]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,M=null,x=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,T=!1,R=null,D=null,C=null,k=null;this._outputColorSpace=nn;let V=0,B=0,L=null,A=-1,X=null,O=new gt,Y=new gt,j=null,z=new nt(0),Q=0,se=t.width,ce=t.height,J=1,xe=null,Re=null,_e=new gt(0,0,se,ce),Ne=new gt(0,0,se,ce),ze=!1,Pe=new ni,Ge=new ta,tt=!1,ke=!1,je=new Ke,ft=new K,Xe=new gt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function St(){return L===null?J:1}let $=n;function st(I,q){return t.getContext(I,q)}let rt,mt,be,yt,Ue,Ve,F,E,ne,ve,ue,Se,we,de,he,ye,G,fe,U,Z,ee,W,le;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),$===null){let q="webgl2";if($=st(q,I),$===null)throw st(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(I){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ze("WebGLRenderer: "+I.message),I}function pe(){rt=new Zm($),rt.init(),ee=new I0($,rt),mt=new Bm($,rt,e,ee),be=new C0($,rt),mt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=$.createFramebuffer(),C=$.createFramebuffer(),k=$.createFramebuffer(),yt=new jm($),Ue=new m0,Ve=new P0($,rt,be,Ue,mt,ee,yt),F=new Ym(P),E=new Qd($),W=new Fm($,E),ne=new Jm($,E,yt,W),ve=new eg($,ne,E,W,yt),fe=new Qm($,mt,Ve),he=new zm(Ue),ue=new p0(P,F,rt,mt,W,he),Se=new U0(P,Ue),we=new x0,de=new S0(rt),G=new Um(P,F,be,ve,g,l),ye=new R0(P,ve,mt),le=new F0($,yt,mt,be),U=new Om($,rt,yt),Z=new Km($,rt,yt),yt.programs=ue.programs,P.capabilities=mt,P.extensions=rt,P.properties=Ue,P.renderLists=we,P.shadowMap=ye,P.state=be,P.info=yt}_!==gn&&(N=new ng(_,t.width,t.height,o,s,r));let ae=new zl(P,$);this.xr=ae,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let I=rt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=rt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(se,ce,!1))},this.getSize=function(I){return I.set(se,ce)},this.setSize=function(I,q,re=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}se=I,ce=q,t.width=Math.floor(I*J),t.height=Math.floor(q*J),re===!0&&(t.style.width=I+"px",t.style.height=q+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(se*J,ce*J).floor()},this.setDrawingBufferSize=function(I,q,re){se=I,ce=q,J=re,t.width=Math.floor(I*re),t.height=Math.floor(q*re),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(_===gn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(O)},this.getViewport=function(I){return I.copy(_e)},this.setViewport=function(I,q,re,te){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,q,re,te),be.viewport(O.copy(_e).multiplyScalar(St()).round())},this.getScissor=function(I){return I.copy(Ne)},this.setScissor=function(I,q,re,te){I.isVector4?Ne.set(I.x,I.y,I.z,I.w):Ne.set(I,q,re,te),be.scissor(Y.copy(Ne).multiplyScalar(St()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(I){be.setScissorTest(ze=I)},this.setOpaqueSort=function(I){xe=I},this.setTransparentSort=function(I){Re=I},this.getClearColor=function(I){return I.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,re=!0){let te=0;if(I){let ie=!1;if(L!==null){let Ee=L.texture.format;ie=f.has(Ee)}if(ie){let Ee=L.texture.type,Fe=m.has(Ee),Ae=G.getClearColor(),Ce=G.getClearAlpha(),Oe=Ae.r,Ye=Ae.g,lt=Ae.b;Fe?(y[0]=Oe,y[1]=Ye,y[2]=lt,y[3]=Ce,$.clearBufferuiv($.COLOR,0,y)):(w[0]=Oe,w[1]=Ye,w[2]=lt,w[3]=Ce,$.clearBufferiv($.COLOR,0,w))}else te|=$.COLOR_BUFFER_BIT}q&&(te|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&$.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),G.dispose(),we.dispose(),de.dispose(),Ve.dispose(),Ue.dispose(),F.dispose(),ve.dispose(),ne.dispose(),W.dispose(),le.dispose(),ue.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",En),ae.removeEventListener("sessionend",H),oe.stop()};function Me(I){I.preventDefault(),bl("WebGLRenderer: Context Lost."),T=!0}function Te(){bl("WebGLRenderer: Context Restored."),T=!1;let I=yt.autoReset,q=ye.enabled,re=ye.autoUpdate,te=ye.needsUpdate,ie=ye.type;pe(),yt.autoReset=I,ye.enabled=q,ye.autoUpdate=re,ye.needsUpdate=te,ye.type=ie}function ge(I){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ie(I){let q=I.target;q.removeEventListener("dispose",Ie),He(q)}function He(I){wt(I),Ue.remove(I)}function wt(I){let q=Ue.get(I).programs;q!==void 0&&(q.forEach(function(re){ue.releaseProgram(re)}),I.isShaderMaterial&&ue.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,re,te,ie,Ee){q===null&&(q=bt);let Fe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ae=vn(I,q,re,te,ie);be.setMaterial(te,Fe);let Ce=re.index,Oe=1;if(te.wireframe===!0){if(Ce=ne.getWireframeAttribute(re),Ce===void 0)return;Oe=2}let Ye=re.drawRange,lt=re.attributes.position,Le=Ye.start*Oe,et=(Ye.start+Ye.count)*Oe;Ee!==null&&(Le=Math.max(Le,Ee.start*Oe),et=Math.min(et,(Ee.start+Ee.count)*Oe)),Ce!==null?(Le=Math.max(Le,0),et=Math.min(et,Ce.count)):lt!=null&&(Le=Math.max(Le,0),et=Math.min(et,lt.count));let Nt=et-Le;if(Nt<0||Nt===1/0)return;W.setup(ie,te,Ae,re,Ce);let Rt,At=U;if(Ce!==null&&(Rt=E.get(Ce),At=Z,At.setIndex(Rt)),ie.isMesh)te.wireframe===!0?(be.setLineWidth(te.wireframeLinewidth*St()),At.setMode($.LINES)):At.setMode($.TRIANGLES);else if(ie.isLine){let Zt=te.linewidth;Zt===void 0&&(Zt=1),be.setLineWidth(Zt*St()),ie.isLineSegments?At.setMode($.LINES):ie.isLineLoop?At.setMode($.LINE_LOOP):At.setMode($.LINE_STRIP)}else ie.isPoints?At.setMode($.POINTS):ie.isSprite&&At.setMode($.TRIANGLES);if(ie.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))At.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Zt=ie._multiDrawStarts,Be=ie._multiDrawCounts,tn=ie._multiDrawCount,vt=Ce?E.get(Ce).bytesPerElement:1,Ti=Ue.get(te).currentProgram.getUniforms();for(let Jt=0;Jt<tn;Jt++)Ti.setValue($,"_gl_DrawID",Jt),At.render(Zt[Jt]/vt,Be[Jt])}else if(ie.isInstancedMesh)At.renderInstances(Le,Nt,ie.count);else if(re.isInstancedBufferGeometry){let Zt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Be=Math.min(re.instanceCount,Zt);At.renderInstances(Le,Nt,Be)}else At.render(Le,Nt)};function cn(I,q,re,te){R!==null&&I.isNodeMaterial&&R.setObject(te,I),tt===!0&&he.setState(I,re,!1),I.transparent===!0&&I.side===qt&&I.forceSinglePass===!1?(I.side=rn,I.needsUpdate=!0,Tt(I,q,te),I.side=bi,I.needsUpdate=!0,Tt(I,q,te),I.side=qt):Tt(I,q,te)}this.compile=function(I,q,re=null){re===null&&(re=I),R!==null&&R.renderStart(I,q,re),M=de.get(re),M.init(q),S.push(M),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),I!==re&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),ke=this.localClippingEnabled,tt=he.init(this.clippingPlanes,ke),tt===!0&&he.setGlobalState(this.clippingPlanes,q),R!==null&&ye.render(M.state.shadowsArray,re,q);let te=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ee=ie.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let Ae=Ee[Fe];cn(Ae,re,q,ie),te.add(Ae)}else cn(Ee,re,q,ie),te.add(Ee)}),M=S.pop(),R!==null&&R.renderEnd(),te},this.compileAsync=function(I,q,re=null){let te=this.compile(I,q,re);return new Promise(ie=>{function Ee(){if(te.forEach(function(Fe){let Ce=Ue.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&te.delete(Fe)}),te.size===0){ie(I);return}setTimeout(Ee,10)}rt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Vt=null;function On(I){Vt&&Vt(I)}function En(){oe.stop()}function H(){oe.start()}let oe=new Yh;oe.setAnimationLoop(On),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(I){Vt=I,ae.setAnimationLoop(I),I===null?oe.stop():oe.start()},ae.addEventListener("sessionstart",En),ae.addEventListener("sessionend",H),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(I,q);let re=ae.enabled===!0&&ae.isPresenting===!0,te=N!==null&&(L===null||re)&&N.begin(P,L);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(q),q=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,q,L),M=de.get(I,S.length),M.init(q),M.state.textureUnits=Ve.getTextureUnits(),S.push(M),je.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ge.setFromArrayCamera(q):Pe.setFromProjectionMatrix(je,Mn,q.reversedDepth),ke=this.localClippingEnabled,tt=he.init(this.clippingPlanes,ke),b=we.get(I,x.length),b.init(),x.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&me(Fe,q,-1/0,P.sortObjects)}me(I,q,0,P.sortObjects),b.finish(),R!==null&&R.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(xe,Re),xt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,xt&&G.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),tt===!0&&he.beginShadows();let ie=M.state.shadowsArray;if(ye.render(ie,I,q),tt===!0&&he.endShadows(),(te&&N.hasRenderPass())===!1){let Fe=b.opaque,Ae=b.transmissive;if(M.setupLights(),q.isArrayCamera){let Ce=q.cameras;if(Ae.length>0)for(let Oe=0,Ye=Ce.length;Oe<Ye;Oe++){let lt=Ce[Oe];at(Fe,Ae,I,lt)}xt&&G.render(I);for(let Oe=0,Ye=Ce.length;Oe<Ye;Oe++){let lt=Ce[Oe];We(b,I,lt,lt.viewport)}}else Ae.length>0&&at(Fe,Ae,I,q),xt&&G.render(I),We(b,I,q)}L!==null&&B===0&&(Ve.updateMultisampleRenderTarget(L),Ve.updateRenderTargetMipmap(L)),te&&N.end(P),I.isScene===!0&&I.onAfterRender(P,I,q),W.resetDefaultState(),A=-1,X=null,S.pop(),S.length>0?(M=S[S.length-1],Ve.setTextureUnits(M.state.textureUnits),tt===!0&&he.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,R!==null&&R.renderEnd()};function me(I,q,re,te){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Fe=q.isArrayCamera?Ge:Pe;if(!I.frustumCulled||I.intersectsFrustum(Fe)){te&&Xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(je);let Ae=ve.update(I),Ce=I.material;Ce.visible&&b.push(I,Ae,Ce,re,Xe.z,null,q)}}else if(I.isMesh||I.isLine||I.isPoints){let Fe=q.isArrayCamera?Ge:Pe;if(!I.frustumCulled||I.intersectsFrustum(Fe)){let Ae=ve.update(I),Ce=I.material;if(te&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xe.copy(I.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Xe.copy(Ae.boundingSphere.center)),Xe.applyMatrix4(I.matrixWorld).applyMatrix4(je)),Array.isArray(Ce)){let Oe=Ae.groups;for(let Ye=0,lt=Oe.length;Ye<lt;Ye++){let Le=Oe[Ye],et=Ce[Le.materialIndex];et&&et.visible&&b.push(I,Ae,et,re,Xe.z,Le,q)}}else Ce.visible&&b.push(I,Ae,Ce,re,Xe.z,null,q)}}}let Ee=I.children;for(let Fe=0,Ae=Ee.length;Fe<Ae;Fe++)me(Ee[Fe],q,re,te)}function We(I,q,re,te){let{opaque:ie,transmissive:Ee,transparent:Fe}=I;M.setupLightsView(re),tt===!0&&he.setGlobalState(P.clippingPlanes,re),te&&be.viewport(O.copy(te)),ie.length>0&&$e(ie,q,re),Ee.length>0&&$e(Ee,q,re),Fe.length>0&&$e(Fe,q,re),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function at(I,q,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[te.id]===void 0){let Le=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[te.id]=new Ct(1,1,{generateMipmaps:!0,type:Le?Dn:gn,minFilter:an,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[te.id],Fe=te.viewport||O;Ee.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Ce=P.getActiveCubeFace(),Oe=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(z),Q=P.getClearAlpha(),Q<1&&P.setClearColor(16777215,.5),P.clear(),xt&&G.render(re);let Ye=P.toneMapping;P.toneMapping=Wn;let lt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),M.setupLightsView(te),tt===!0&&he.setGlobalState(P.clippingPlanes,te),$e(I,re,te),Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,Nt=q.length;et<Nt;et++){let Rt=q[et],{object:At,geometry:Zt,material:Be,group:tn}=Rt;if(Be.side===qt&&At.layers.test(te.layers)){let vt=Be.side;Be.side=rn,Be.needsUpdate=!0,ot(At,re,te,Zt,Be,tn),Be.side=vt,Be.needsUpdate=!0,Le=!0}}Le===!0&&(Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Ae,Ce,Oe),P.setClearColor(z,Q),lt!==void 0&&(te.viewport=lt),P.toneMapping=Ye}function $e(I,q,re){let te=q.isScene===!0?q.overrideMaterial:null;for(let ie=0,Ee=I.length;ie<Ee;ie++){let Fe=I[ie],{object:Ae,geometry:Ce,group:Oe}=Fe,Ye=Fe.material;Ye.allowOverride===!0&&te!==null&&(Ye=te),Ae.layers.test(re.layers)&&ot(Ae,q,re,Ce,Ye,Oe)}}function ot(I,q,re,te,ie,Ee){R!==null&&ie.isNodeMaterial&&R.setObject(I,ie),I.onBeforeRender(P,q,re,te,ie,Ee),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(P,q,re,te,I,Ee),ie.transparent===!0&&ie.side===qt&&ie.forceSinglePass===!1?(ie.side=rn,ie.needsUpdate=!0,P.renderBufferDirect(re,q,te,ie,I,Ee),ie.side=bi,ie.needsUpdate=!0,P.renderBufferDirect(re,q,te,ie,I,Ee),ie.side=qt):P.renderBufferDirect(re,q,te,ie,I,Ee),I.onAfterRender(P,q,re,te,ie,Ee)}function ct(I){let q=0;for(let re of I)re.texture!==null&&q++;return q}function Tt(I,q,re){q.isScene!==!0&&(q=bt);let te=Ue.get(I),ie=M.state.lights,Ee=M.state.shadowsArray,Fe=ie.state.version,Ae=ue.getParameters(I,ie.state,Ee,q,re,M.state.lightProbeGridArray),Ce=ue.getProgramCacheKey(Ae),Oe=te.programs;te.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let Ye=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;te.envMap=F.get(I.envMap||te.environment,Ye),te.envMapRotation=te.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Oe===void 0&&(I.addEventListener("dispose",Ie),Oe=new Map,te.programs=Oe,te.programVariants=new Map);let lt=Oe.get(Ce);if(lt!==void 0){if(te.currentProgram===lt&&te.lightsStateVersion===Fe)return Bn(I,Ae),lt}else Ae.uniforms=ue.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,re,Ae),I.onBeforeCompile(Ae,P),lt=ue.acquireProgram(Ae,Ce),Oe.set(Ce,lt),te.uniforms=Ae.uniforms;let Le=te.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Le.clippingPlanes=he.uniform),Bn(I,Ae),te.needsLights=Es(I),te.lightsStateVersion=Fe,te.needsLights&&(Le.ambientLightColor.value=ie.state.ambient,Le.lightProbe.value=ie.state.probe,Le.sunLights.value=ie.state.sun,Le.sunLightShadows.value=ie.state.sunShadow,Le.directionalLights.value=ie.state.directional,Le.directionalLightShadows.value=ie.state.directionalShadow,Le.spotLights.value=ie.state.spot,Le.spotLightShadows.value=ie.state.spotShadow,Le.rectAreaLights.value=ie.state.rectArea,Le.ltc_1.value=ie.state.rectAreaLTC1,Le.ltc_2.value=ie.state.rectAreaLTC2,Le.pointLights.value=ie.state.point,Le.pointLightShadows.value=ie.state.pointShadow,Le.hemisphereLights.value=ie.state.hemi,Le.sunShadowMatrix.value=ie.state.sunShadowMatrix,Le.sunShadowCascade.value=ie.state.sunShadowCascade,Le.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Le.spotLightMatrix.value=ie.state.spotLightMatrix,Le.spotLightMap.value=ie.state.spotLightMap,Le.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=ct(M.state.lightProbeGridArray),te.currentProgram=lt,te.uniformsList=null,lt}function li(I,q,re,te,ie){let Ee=Ue.get(I),Fe=Ee.currentProgram.id+","+te+","+ie,Ae=Ee.programVariants.get(Fe);return Ae===void 0?(Ae=Tt(I,q,re),Ee.programVariants.set(Fe,Ae)):(Ee.currentProgram=Ae,Ee.uniformsList=null,Ee.outputColorSpace=te,Ee.toneMapping=ie),Ae}function xn(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=_s.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Bn(I,q){let re=Ue.get(I);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function vn(I,q,re,te,ie){q.isScene!==!0&&(q=bt),Ve.resetTextureUnits();let Ee=q.fog,Fe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Ae=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ht.workingColorSpace,Ce=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Oe=F.get(te.envMap||Fe,Ce),Ye=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Le=!!re.morphAttributes.position,et=!!re.morphAttributes.normal,Nt=!!re.morphAttributes.color,Rt=Wn;te.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let At=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Zt=At!==void 0?At.length:0,Be=Ue.get(te),tn=M.state.lights;if(tt===!0&&(ke===!0||I!==X)){let Lt=I===X&&te.id===A;he.setState(te,I,Lt)}let vt=!1,Ti=!1;te.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==tn.state.version||ie.isBatchedMesh&&Be.batching===!1||!ie.isBatchedMesh&&Be.batching===!0||ie.isBatchedMesh&&Be.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Be.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Be.instancing===!1||!ie.isInstancedMesh&&Be.instancing===!0||ie.isSkinnedMesh&&Be.skinning===!1||!ie.isSkinnedMesh&&Be.skinning===!0||ie.isInstancedMesh&&Be.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Be.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Be.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Be.instancingMorph===!1&&ie.morphTexture!==null||Be.envMap!==Oe||te.fog===!0&&Be.fog!==Ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==Ye||Be.vertexTangents!==lt||Be.morphTargets!==Le||Be.morphNormals!==et||Be.morphColors!==Nt||Be.morphTargetsCount!==Zt||Be.numLightProbeGrids!==ct(M.state.lightProbeGridArray)?vt=!0:(Be.outputColorSpace!==Ae||Be.toneMapping!==Rt)&&(Ti=!0):(vt=!0,Be.__version=te.version);let Jt=Be.currentProgram;(vt===!0||Ti===!0)&&(Jt=Ti===!0?li(te,q,ie,Ae,Rt):Tt(te,q,ie),R&&te.isNodeMaterial&&R.onUpdateProgram(te,Jt,Be));let gr=!1,ci=!1,Ai=!1,pt=Jt.getUniforms(),Yt=Be.uniforms;if(be.useProgram(Jt.program)&&(gr=!0,ci=!0,Ai=!0),te.id!==A&&(A=te.id,ci=!0),gr||X!==I){be.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),pt.setValue($,"projectionMatrix",I.projectionMatrix),pt.setValue($,"viewMatrix",I.matrixWorldInverse);let Gt=pt.map.cameraPosition;Gt!==void 0&&Gt.setValue($,ft.setFromMatrixPosition(I.matrixWorld)),mt.logarithmicDepthBuffer&&pt.setValue($,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&pt.setValue($,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,ci=!0,Ai=!0)}if(Be.needsLights&&(tn.state.sunShadowMap.length>0&&pt.setValue($,"sunShadowMap",tn.state.sunShadowMap,Ve),tn.state.directionalShadowMap.length>0&&pt.setValue($,"directionalShadowMap",tn.state.directionalShadowMap,Ve),tn.state.spotShadowMap.length>0&&pt.setValue($,"spotShadowMap",tn.state.spotShadowMap,Ve),tn.state.pointShadowMap.length>0&&pt.setValue($,"pointShadowMap",tn.state.pointShadowMap,Ve)),ie.isSkinnedMesh){pt.setOptional($,ie,"bindMatrix"),pt.setOptional($,ie,"bindMatrixInverse");let Lt=ie.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),pt.setValue($,"boneTexture",Lt.boneTexture,Ve))}ie.isBatchedMesh&&(pt.setOptional($,ie,"batchingTexture"),pt.setValue($,"batchingTexture",ie._matricesTexture,Ve),pt.setOptional($,ie,"batchingIdTexture"),pt.setValue($,"batchingIdTexture",ie._indirectTexture,Ve),pt.setOptional($,ie,"batchingColorTexture"),ie._colorsTexture!==null&&pt.setValue($,"batchingColorTexture",ie._colorsTexture,Ve));let Rn=re.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&fe.update(ie,re,Jt),(ci||Be.receiveShadow!==ie.receiveShadow)&&(Be.receiveShadow=ie.receiveShadow,pt.setValue($,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(Yt.envMapIntensity.value=q.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=B0()),ci){if(pt.setValue($,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&As(Yt,Ai),Ee&&te.fog===!0&&Se.refreshFogUniforms(Yt,Ee),Se.refreshMaterialUniforms(Yt,te,J,ce,M.state.transmissionRenderTarget[I.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Lt=v,Gt=0;for(let $n of M.state.lightProbeGridArray)$n.texture!==null&&(Lt.textures[Gt]=$n.texture,Lt.min[Gt]=$n.boundingBox.min,Lt.max[Gt]=$n.boundingBox.max,Lt.resolution[Gt]=$n.resolution,Gt++);for(let $n in Lt)Lt[$n].length=Gt;Yt.probesSH.value=Lt.textures,Yt.probesMin.value=Lt.min,Yt.probesMax.value=Lt.max,Yt.probesResolution.value=Lt.resolution}_s.upload($,xn(Be),Yt,Ve)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(_s.upload($,xn(Be),Yt,Ve),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&pt.setValue($,"center",ie.center),pt.setValue($,"modelViewMatrix",ie.modelViewMatrix),pt.setValue($,"normalMatrix",ie.normalMatrix),pt.setValue($,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Lt=te.uniformsGroups;for(let Gt=0,$n=Lt.length;Gt<$n;Gt++){let cc=Lt[Gt];le.update(cc,Jt),le.bind(cc,Jt)}}return Jt}function As(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Es(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,q,re){let te=Ue.get(I);te.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ue.get(I.texture).__webglTexture=q,Ue.get(I.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let re=Ue.get(I);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,re=0){L=I,V=q,B=re;let te=null,ie=!1,Ee=!1;if(I){let Ae=Ue.get(I);if(Ae.__useDefaultFramebuffer!==void 0){be.bindFramebuffer($.FRAMEBUFFER,Ae.__webglFramebuffer),O.copy(I.viewport),Y.copy(I.scissor),j=I.scissorTest,be.viewport(O),be.scissor(Y),be.setScissorTest(j),A=-1;return}else if(Ae.__webglFramebuffer===void 0)Ve.setupRenderTarget(I);else if(Ae.__hasExternalTextures)Ve.rebindTextures(I,Ue.get(I.texture).__webglTexture,Ue.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Ae.__boundDepthTexture!==Ye){if(Ye!==null&&Ue.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(I)}}let Ce=I.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);let Oe=Ue.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Oe[q])?te=Oe[q][re]:te=Oe[q],ie=!0):I.samples>0&&Ve.useMultisampledRTT(I)===!1?te=Ue.get(I).__webglMultisampledFramebuffer:Array.isArray(Oe)?te=Oe[re]:te=Oe,O.copy(I.viewport),Y.copy(I.scissor),j=I.scissorTest}else O.copy(_e).multiplyScalar(J).floor(),Y.copy(Ne).multiplyScalar(J).floor(),j=ze;if(re!==0&&(te=D),be.bindFramebuffer($.FRAMEBUFFER,te)&&be.drawBuffers(I,te),be.viewport(O),be.scissor(Y),be.setScissorTest(j),ie){let Ae=Ue.get(I.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ae.__webglTexture,re)}else if(Ee){let Ae=q;for(let Ce=0;Ce<I.textures.length;Ce++){let Oe=Ue.get(I.textures[Ce]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ce,Oe.__webglTexture,re,Ae)}}else if(I!==null&&re!==0){let Ae=Ue.get(I.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ae.__webglTexture,re)}A=-1};function Rs(I){let q=Ue.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=mt.textureFormatReadable(I.format),q.__typeReadable=mt.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,re,te,ie,Ee,Fe,Ae=0){if(!(I&&I.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ue.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){be.bindFramebuffer($.FRAMEBUFFER,Ce);try{let Oe=I.textures[Ae],Ye=Oe.format,lt=Oe.type;I.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ae);let Le=Rs(Oe);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-te&&re>=0&&re<=I.height-ie&&$.readPixels(q,re,te,ie,ee.convert(Ye),ee.convert(lt),Ee)}finally{let Oe=L!==null?Ue.get(L).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(I,q,re,te,ie,Ee,Fe,Ae=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ue.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(q>=0&&q<=I.width-te&&re>=0&&re<=I.height-ie){be.bindFramebuffer($.FRAMEBUFFER,Ce);let Oe=I.textures[Ae],Ye=Oe.format,lt=Oe.type;I.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ae);let Le=Rs(Oe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,et),$.bufferData($.PIXEL_PACK_BUFFER,Ee.byteLength,$.STREAM_READ),$.readPixels(q,re,te,ie,ee.convert(Ye),ee.convert(lt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Nt=L!==null?Ue.get(L).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Nt);let Rt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await yh($,Rt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,et),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ee),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(et),$.deleteSync(Rt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,re=0){let te=Math.pow(2,-re),ie=Math.floor(I.image.width*te),Ee=Math.floor(I.image.height*te),Fe=q!==null?q.x:0,Ae=q!==null?q.y:0;Ve.setTexture2D(I,0),$.copyTexSubImage2D($.TEXTURE_2D,re,0,0,Fe,Ae,ie,Ee),be.unbindTexture()},this.copyTextureToTexture=function(I,q,re=null,te=null,ie=0,Ee=0){let Fe,Ae,Ce,Oe,Ye,lt,Le,et,Nt,Rt=I.isCompressedTexture?I.mipmaps[Ee]:I.image;if(re!==null)Fe=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Ce=re.isBox3?re.max.z-re.min.z:1,Oe=re.min.x,Ye=re.min.y,lt=re.isBox3?re.min.z:0;else{let pt=Math.pow(2,-ie);Fe=Math.floor(Rt.width*pt),Ae=Math.floor(Rt.height*pt),I.isDataArrayTexture?Ce=Rt.depth:I.isData3DTexture?Ce=Math.floor(Rt.depth*pt):Ce=1,Oe=0,Ye=0,lt=0}te!==null?(Le=te.x,et=te.y,Nt=te.z):(Le=0,et=0,Nt=0);let At=ee.convert(q.format),Zt=ee.convert(q.type),Be;q.isData3DTexture?(Ve.setTexture3D(q,0),Be=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ve.setTexture2DArray(q,0),Be=$.TEXTURE_2D_ARRAY):(Ve.setTexture2D(q,0),Be=$.TEXTURE_2D),be.activeTexture($.TEXTURE0),be.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),be.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),be.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);let tn=be.getParameter($.UNPACK_ROW_LENGTH),vt=be.getParameter($.UNPACK_IMAGE_HEIGHT),Ti=be.getParameter($.UNPACK_SKIP_PIXELS),Jt=be.getParameter($.UNPACK_SKIP_ROWS),gr=be.getParameter($.UNPACK_SKIP_IMAGES);be.pixelStorei($.UNPACK_ROW_LENGTH,Rt.width),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,Rt.height),be.pixelStorei($.UNPACK_SKIP_PIXELS,Oe),be.pixelStorei($.UNPACK_SKIP_ROWS,Ye),be.pixelStorei($.UNPACK_SKIP_IMAGES,lt);let ci=I.isDataArrayTexture||I.isData3DTexture,Ai=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let pt=Ue.get(I),Yt=Ue.get(q),Rn=Ue.get(pt.__renderTarget),Lt=Ue.get(Yt.__renderTarget);be.bindFramebuffer($.READ_FRAMEBUFFER,Rn.__webglFramebuffer),be.bindFramebuffer($.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Gt=0;Gt<Ce;Gt++)ci&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.get(I).__webglTexture,ie,lt+Gt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.get(q).__webglTexture,Ee,Nt+Gt)),$.blitFramebuffer(Oe,Ye,Oe+Fe,Ye+Ae,Le,et,Le+Fe,et+Ae,$.DEPTH_BUFFER_BIT,$.NEAREST);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||Ue.has(I)){let pt=Ue.get(I),Yt=Ue.get(q);be.bindFramebuffer($.READ_FRAMEBUFFER,C),be.bindFramebuffer($.DRAW_FRAMEBUFFER,k);for(let Rn=0;Rn<Ce;Rn++)ci?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pt.__webglTexture,ie,lt+Rn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pt.__webglTexture,ie),Ai?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Yt.__webglTexture,Ee,Nt+Rn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Yt.__webglTexture,Ee),ie!==0?$.blitFramebuffer(Oe,Ye,Oe+Fe,Ye+Ae,Le,et,Le+Fe,et+Ae,$.COLOR_BUFFER_BIT,$.NEAREST):Ai?$.copyTexSubImage3D(Be,Ee,Le,et,Nt+Rn,Oe,Ye,Fe,Ae):$.copyTexSubImage2D(Be,Ee,Le,et,Oe,Ye,Fe,Ae);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ai?I.isDataTexture||I.isData3DTexture?$.texSubImage3D(Be,Ee,Le,et,Nt,Fe,Ae,Ce,At,Zt,Rt.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D(Be,Ee,Le,et,Nt,Fe,Ae,Ce,At,Rt.data):$.texSubImage3D(Be,Ee,Le,et,Nt,Fe,Ae,Ce,At,Zt,Rt):I.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ee,Le,et,Fe,Ae,At,Zt,Rt.data):I.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ee,Le,et,Rt.width,Rt.height,At,Rt.data):$.texSubImage2D($.TEXTURE_2D,Ee,Le,et,Fe,Ae,At,Zt,Rt);be.pixelStorei($.UNPACK_ROW_LENGTH,tn),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,vt),be.pixelStorei($.UNPACK_SKIP_PIXELS,Ti),be.pixelStorei($.UNPACK_SKIP_ROWS,Jt),be.pixelStorei($.UNPACK_SKIP_IMAGES,gr),Ee===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&$.generateMipmap(Be),be.unbindTexture()},this.initRenderTarget=function(I){Ue.get(I).__webglFramebuffer===void 0&&Ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ve.setTextureCube(I,0):I.isData3DTexture?Ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ve.setTexture2DArray(I,0):Ve.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){V=0,B=0,L=null,be.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var z0="\u5BFC\u89C8\u8D44\u6E90/model/",Bi=new Map;function dr(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))};let s=globalThis.CAMPUS?.files;n.src=s?s["model/"+i+".js"]:z0+i+".js",document.head.append(n)})}function lo(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function ru(i){function e(a){let{pos:o,col:l,idx:c,surf:u}=a,p=new Int32Array(l.length);function d(f){let m=f;for(;p[m]>0;)m=p[m]-1;for(;f!==m;){let y=p[f]-1;p[f]=m+1,f=y}return m}for(let f=0;f<c.length;f+=3){if(l[c[f]]>>>24!==2)continue;let m=d(c[f]);for(let y=1;y<=2;y++){let w=d(c[f+y]);m!==w&&(p[Math.max(m,w)]=Math.min(m,w)+1,m=Math.min(m,w))}}let h=new Float32Array(o.length),g=new Float32Array(o.length),_=new Uint8Array(l.length);for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=d(f),y=3*f,w=3*m;for(let v=0;v<3;v++){let b=o[y+v];f===m?h[w+v]=g[w+v]=b:(b<h[w+v]&&(h[w+v]=b),b>g[w+v]&&(g[w+v]=b))}}for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=p[f]?p[f]-1:f;if(f===m){let y=3*m,w=g[y]-h[y],v=g[y+1]-h[y+1],b=g[y+2]-h[y+2];if(b<5.21&&w*w+v*v<42){let M=Math.round((g[y]+h[y])/11),x=Math.round((g[y+1]+h[y+1])/11),S=Math.floor((g[y+2]+h[y+2])*.125+.021),N=Math.imul(M,73856093)^Math.imul(x,19349663)^Math.imul(S,83492791);N=Math.imul(N^N>>>16,1597334677);let P=(N>>>16)%211;_[m]=1+P+(f*3631>>>6)%32,b<.44&&(_[m]=1)}}u[f]=u[f]&16777215|_[m]<<24}}function t(a,o){let l=a.k==="25"&&a.l==="inside"&&a.col.some(d=>d>>>24===17);if(!(l||a.l==="people"||a.micro||a.k==="birds"&&a.l==="fine"||a.k==="peak"&&a.a?.includes("\u5B54\u6D1E")))return;let c=a.pos,u=a.idx,p=a.curveNormal=new Float32Array(c.length);for(let d=0;d<u.length;d+=3){let h=u[d]*3,g=u[d+1]*3,_=u[d+2]*3,f=c[_]-c[g],m=c[_+1]-c[g+1],y=c[_+2]-c[g+2],w=c[h]-c[g],v=c[h+1]-c[g+1],b=c[h+2]-c[g+2],M=m*b-y*v,x=y*w-f*b,S=f*v-m*w;p[h]+=M,p[h+1]+=x,p[h+2]+=S,p[g]+=M,p[g+1]+=x,p[g+2]+=S,p[_]+=M,p[_+1]+=x,p[_+2]+=S}for(let d=0;d<p.length;d+=3){if(l&&a.col[d/3]>>>24!==17){p[d]=p[d+1]=p[d+2]=0;continue}let h=p[d],g=p[d+1],_=p[d+2],f=1/(Math.sqrt(h*h+g*g+_*_)||1);p[d]=h*f,p[d+1]=g*f,p[d+2]=_*f}o.push(p.buffer)}let n,s;async function r(a,o,l){let c=i(o),u=new DecompressionStream("gzip"),p=new Response(c).body.pipeThrough(u),d=await new Response(p).arrayBuffer(),h=new DataView(d),g=new Uint8Array(d),_=h.getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(g.subarray(4,_+4)));if(a!==f.key||f.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(f.palette){let b=(M,x,S,N)=>M|x<<8|S<<16|N<<24;n=f.palette.map(M=>b(M[0],M[1],M[2],M[3])),s=f.palette.map(M=>b(M[4],M[5],M[6],M[7])),delete f.palette,f.colors=[n,s]}else!n&&l&&([n,s]=l);if(!n)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let m=[],y=_+4,w=1/f.scale;function v(b,M,x,S,N){if(y+4*S>g.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let P=0;for(let T=y;T<y+S;++T)P+=g[T]|g[T+S]<<8|g[T+2*S]<<16|g[T+3*S]<<24,b[x]=P*N,x+=M;y+=4*S}for(let b of f.meshes)if(b.points)b.transforms=new Float32Array(d.slice(y,y+28*b.points)),y+=28*b.points,m.push(b.transforms.buffer);else{let M=b.n,x=b.pos=new Float32Array(M*3);for(let D=0;D<3;++D)v(x,3,D,M,b.micro||b.relief?w/64:w);let S=!1,N=b.treads?b.support=new Uint8Array(M):null;N&&m.push(N.buffer);let P=b.col=new Uint32Array(M),T=b.surf=new Uint32Array(M);for(let D=0;D<M;++D){let C=h.getUint16(y,!0);y+=2,P[D]=n[C],T[D]=s[C],N&&(N[D]=+b.treads.includes(C)),P[D]>>>24===2&&(S=!0)}let R=b.idx=M<65535?new Uint16Array(b.t*3):new Uint32Array(b.t*3);v(R,1,0,b.t*3,1),S&&!b.proto&&e(b),t(b,m),m.push(x.buffer,P.buffer,T.buffer,R.buffer)}if(y!==g.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:f,list:m}}return r}function k0(i,e){let t=i(e);self.onmessage=async n=>{let{id:s,packed:r,colors:a}=n.data;try{let{meta:o,list:l}=await t(s,r,a);self.postMessage({id:s,meta:o},l)}catch(o){self.postMessage({id:s,error:String(o)})}}}var co=class{constructor(){if(this.cache=new Map,this.decode=ru(lo),this.pool=[],window.Worker){let e=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia("(pointer:coarse)").matches,t=new Blob(["(",k0.toString(),")(",ru.toString(),",",lo.toString(),")"],{type:"text/javascript"}),n=URL.createObjectURL(t);try{for(let s=0;s<(e?2:1);s++){let r=new Worker(n);this.pool.push(r),r.onmessage=({data:a})=>this.done(a),r.onerror=()=>{this.pool=this.pool.filter(a=>a!==r),r.terminate();for(let[a,o]of Bi)o.worker===r&&this.fallback(a,o.packed)}}}catch{}finally{URL.revokeObjectURL(n)}}window.JD_BUFFER=(e,t)=>{let n=Bi.get(e);if(!n)return;n.packed=t;let s=Array.from(Bi.values(),a=>a.worker),r=this.pool.find(a=>!s.includes(a))||this.pool[0];r?(n.worker=r,r.postMessage({id:e,packed:t,colors:this.colors})):this.fallback(e,t)}}async start(){return await dr("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t,this.colors);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Bi.get(e);s&&(Bi.delete(e),n?(this.cache.delete(e),s.reject(new Error(n))):(t.colors&&(this.colors=t.colors,delete t.colors),s.resolve(t)))}prepare(e){e&&this.pool.length>1&&Bi.size<2&&!this.cache.has(e)&&this.load(e).catch(()=>{})}load(e){if(this.cache.has(e))return this.cache.get(e);let t=new Promise((n,s)=>{if(!this.manifest?.[e])return s(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));Bi.set(e,{resolve:n,reject:s}),dr(e).catch(r=>this.done({id:e,error:r.message}))});return this.cache.set(e,t),t}};function au(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},dr("surface").catch(e)})}var uo=()=>new K,lu=i=>new Wt(uo().fromArray(i.b),uo().fromArray(i.b,3)),V0=(i,e)=>i.getCenter(e||uo()),kl=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),ho=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),G0=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),H0=new Set(["inside","reading","books","furniture","seats"]);var ou={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function W0(i){let e=new sn;return e.setAttribute("position",new Bt(i.pos,3)),e.setAttribute("dye",new Bt(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Bt(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Bt(i.idx,1)),i.curveNormal&&e.setAttribute("curveNormal",new Bt(i.curveNormal,3)),e.boundingBox=lu(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new bn),e}var Vl=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=lu(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:l,quality:c}=t,u=this.r,p=u.l,d=ou[p]||ou.furniture,h=c<.34?.68:c>.9?1.11:.933,g=c<.34,_=d[0]*(p==="trees"?2:h)*(g&&p==="hedges"?.203:g&&a.inside&&["cars","street","city"].includes(p)?.55:1),f=Math.min(this.radius,40),m=a.isolate&&a.key;if(!e||!n.intersectsBox(this.cull)||kl(u.b,r)>_+f||m&&!H0.has(p)&&p!=="air"&&p!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(p)){this.slots.forEach(R=>{R&&(R.visible=!1)});return}let y=this.entries,w=this.phase,v=this.canopy?t.shadow?0:c>.55?7100:961:d[1]*h*(t.shadow?.51:1),b=d[2]*h,M=this.slots[1]&&(p==="people"||this.canopy||c>.24),x=this.slots[2]&&(!t.shadow||t.nearShadow)&&c>.57,S=!1,N=c<.22,P=t.dot.center,T=n.planes;for(let R=0,D=0;R<u.points;R++,D+=7){let C=y[D],k=y[D+1],V=y[D+2],B=0;if(V<=a.cut+.35){let L=C-r.x,A=k-r.y,X=V-r.z,O=L*L+A*A+X*X;if(O<=_*_&&(p!=="people"||O>.182))if(m&&u.k!==m&&!t.regionBox?.containsPoint(P.set(C,k,V)))B=0;else{let Y=!0;for(let j=0;j<6;j++){let z=T[j],Q=z.normal;if(Q.x*C+Q.y*k+Q.z*V+z.constant<-f){Y=!1;break}}if(Y){if(B=1,M&&O<=v*v&&(B=2),x&&(p==="trees"?this.fullTrees[R]:O<=b*b)&&(B=3),B===3&&p==="trees"){let j=this.slots[2].geometry.boundingSphere,z=y[D+4],Q=y[D+5],se=y[D+6],ce=j.center;P.set(C,k,V+ce.z*se),t.dot.radius=j.radius*Math.max(Math.abs(z),Math.abs(Q),Math.abs(se))+Math.abs(ce.x*z)+Math.abs(ce.y*Q)+.85,n.intersectsSphere(t.dot)||(t.skippedTrees+=this.slots[2].geometry.index.count/3,B=0)}t.nearShadow&&p==="trees"&&B===1&&O<210&&t.nearShadow<2&&(B=0),(p==="grass"||p==="hedges")&&B>1&&(t.blades++>t.grassLimit||t.shadow)&&O>11&&(B=1),p==="veg"&&B>1&&(t.shadow||O>(c>.9?101:30))&&(B=1),p==="people"&&O>81&&t.people++>=t.peopleLimit&&(B=0),N&&p==="trees"&&R%2&&O>19e5&&(B=0)}}}w[R]=B,w[R]!==this.previous[R]&&(S=!0)}if(S){let R=[0,0,0,0];for(let D=0,C=0;D<w.length;D++,C+=7){let k=w[D]-1;if(k<0)continue;let B=this.slots[k].instanceMatrix.array,L=R[k]++*16,A=y[C+3],X=Math.cos(A),O=Math.sin(A);B[L]=X*y[C+4],B[L+1]=O*y[C+4],B[L+4]=-O*y[C+5],B[L+5]=X*y[C+5],B[L+10]=y[C+6],B[L+12]=y[C],B[L+13]=y[C+1],B[L+14]=y[C+2]}this.slots.forEach((D,C)=>{D&&(D.count=R[C],D.count&&(D.boundingSphere=null,D.instanceMatrix.clearUpdateRanges(),D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0))}),this.previous.set(w)}this.slots.forEach((R,D)=>{R&&(R.visible=R.count>0,R.visible&&(R.material=this.canopy&&D===(this.woods?0:1)?this.canopy.mat:s.base))})}},fo=class{constructor(e,t,n,s,r){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new bn,this.padded=new Wt,this.frustum=new ni,this.combine=new Ke,this.cells=Object.entries(t.manifest).filter(([a])=>a.startsWith("q"))}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Di(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(_l),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=W0(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);continue}let a=new Xt(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let l=0;l<s.n;l+=4)this.fit.push(uo().fromArray(s.pos,l*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new Vl(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();this.packs.set(t,n)}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[],l=[],c=[],u=e.d<1830||a;u&&o.push("skin"),(e.d<343||n.walk)&&o.push("lives");let p=this.sites.get(n.key),d=n.walk||e.d<181;for(let[g,_]of this.cells){let f=_.b;if(!f.length)continue;let m=ho(f,r),y=ho(f,e),w=m<129||y<(d?132:86)&&e.d<358,v=p&&ho(f,V0(p))<25&&e.d<610;n.inside&&_.rooms?.includes(n.key)?l.push(g):(n.inside||v)&&_.sites?.includes(n.key)?c.push(g):(w||v)&&o.push(g)}this.manager.manifest.fittings&&(u||n.walk)&&(n.inside?l.push("fittings"):o.push("fittings")),o.unshift(...l,...c),s&&o.push("city"),n.trees&&(e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let h=o.join(",");h!==this.last&&(this.last=h,this.queue=o.filter(g=>!this.loaded.has(g)&&!this.failures.has(g)&&this.busy!==g),this.fetchNext())}async prepareGround(e,t,n){let s=new Set(["skin"]);for(let[r,a]of this.cells)(t.inside&&a.rooms?.includes(t.key)||a.b.length&&ho(a.b,e)<10)&&s.add(r);this.manager.manifest.fittings&&s.add("fittings");for(let r of s){if(!n())return;if(this.loaded.has(r))continue;let a=await this.manager.load(r);this.loaded.has(r)||(this.take(a),this.onReady(r))}}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=this.manager.load(t);this.manager.prepare(this.queue[0]);let s=await n;this.take(s),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,l=a.radius;if(!this.frustum.intersectsBox(a.cull)||kl(a.r.b,e)>30+l)continue;let c=t>.9?24:18.9;for(let u=0,p=0;u<o.length;u+=7,p++){let d=o[u],h=d-e.x;if(Math.abs(h)>c)continue;let g=o[u+1],_=g-e.y,f=o[u+2],m=f-e.z,y=h*h+_*_+m*m;if(y>c*c)continue;let w=!0;for(let v=0;v<6;v++){let b=s[v],M=b.normal;if(M.x*d+M.y*g+M.z*f+b.constant<-l){w=!1;break}}w&&n.push({b:a,i:p,d2:y})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:l}=n[a],c=o.slots[2].geometry.index.count/3;if(r<c*.49&&a>2)break;o.fullTrees[l]=1,r-=c}}refresh(e,t,n,s,r=!1,a=0,o=null){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=this.frustum,c=n.isolate&&n.key;this.regionBox=c&&this.sites.has(c)?this.sites.get(c).clone().expandByScalar(1.6):null;let u=n.key,p=s<.34,d=s>.9?1.34:p?.471:1,h=p&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!c&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=this.skippedTrees=0;for(let g of this.meshes){let _=g.userData,f=_.l,m=!!_.k&&_.k===u,y=f==="city";if(f==="slide"&&(g.position.fromArray(_.move).multiplyScalar(n.roof),g.updateMatrixWorld(!0)),g.visible=!1,_.b[2]>n.cut||!l.intersectsObject(g)||!_.move&&(p||r||o)&&!l.intersectsBox(this.padded.copy(g.geometry.boundingBox).expandByScalar(.012)))continue;if(o&&!_.move){let M=_.b;if(o.x*M[o.x<0?0:3]+o.y*M[o.y<0?1:4]+o.z*M[o.z<0?2:5]+o.w<-.012)continue}if(f==="demo"&&!n.train||_.foliage&&!n.trees||_.era&&(_.era>0?_.era!==n.era:-_.era===n.era)||y&&(!n.land||r)||r&&_.glass||c&&!m&&f!=="ground"&&f!=="roads")continue;let w=kl(_.b,t);if(_.micro&&w>(p?7.5:19)||h&&!m&&(f==="inside"||f==="fine"||f==="trim")&&w>58||h&&f==="city"&&w>455)continue;let v=w/(h&&!m&&w>83?.255:d);if(_.z===1&&v>1720&&f!=="building"||_.z===2&&v>340&&!m||f==="fine"&&v>305||f==="inside"&&v>320&&!m||r&&f==="inside"&&v>129&&n.cut>80)continue;let b=_.t;if(_.c?.length&&!((_.micro||_.relief)&&w<3.8)){let M=v;(f==="roads"||f==="bridge"||f==="sports"||f==="feature")&&(M*=.62),f==="ground"&&(M*=.38),(f==="inside"||m)&&(M*=.63),p&&_.k==="birds"&&w>3.5&&(M=Math.max(M,24)),f==="slide"&&!p&&(M*=.37),r&&!a&&(M=Math.max(M,28));let x=M>3520?0:M>1821?1:M>824?2:M>429?3:M>221?4:M>105?5:M>48?6:M>23?7:8;b=x<8?_.c[x]:_.t}b&&(g.geometry.setDrawRange(0,b*3),g.material=_.glass?this.mat.glass:n.hover&&_.k===n.hover?this.mat.hot:m&&n.tint?this.mat.chosen:this.mat.base,g.visible=!0,this.seen+=b)}for(let g of this.batches){let _=g.r.l,f=!0,m=g.r.era;m&&(m>0?m!==n.era:-m===n.era)&&(f=!1),(G0.has(_)||g.woods)&&!n.trees&&(f=!1),(_==="city"||_==="fringe")&&!n.land&&(f=!1),_==="people"&&!n.people&&(f=!1),p&&["grass","reeds","flowers","veg","bikes"].includes(_)&&(f=!1),g.setVisible(f,this)}}};var X0=new Set([11,14,15,16]),q0=new Set(["street","cars","bikes","trees","hedges","reading","books","seats","furniture"]),$0=[[1,0],[0,1],[-1,0],[0,-1]],po=(i,e,t)=>Math.min(t,Math.max(e,i));function Gl(i,e){return i.era&&(i.era>0?i.era!==e.era:-i.era===e.era)||e.isolate&&e.key&&i.k!==e.key&&i.l!=="ground"&&i.l!=="roads"||e.trees===!1&&(i.foliage||i.l==="trees"||i.l==="hedges")?!1:!i.micro&&!i.relief&&!i.move&&i.l!=="city"&&i.l!=="people"&&i.l!=="slide"&&(i.l!=="demo"||e.train)&&!(i.k==="crew"&&i.l==="feature")&&!(i.k==="birds"&&i.l==="fine")&&(!e.cut||i.b[2]<=e.cut)}function Y0(i){let t=new Float64Array(8704),n=0,s,r,a,o,l,c,u,p,d=[],h=[];function g(y,w,v,b,M,x,S,N,P,T,R,D,C,k,V,B){if(n===t.length){let J=new Float64Array(n*2);J.set(t),t=J}let L=n;t[L]=y,t[L+1]=w,t[L+2]=v,t[L+3]=b,t[L+4]=M,t[L+5]=x,t[L+6]=S,t[L+7]=N,t[L+8]=P,t[L+9]=T,t[L+10]=R,t[L+11]=D,t[L+12]=C,t[L+13]=k,t[L+14]=V;let A=b-y,X=M-w,O=S-y,Y=N-w,j=A*Y-X*O;if(j>1e-8&&!(B&65)){let J=(x-v)*Y-(P-v)*X,xe=A*(P-v)-O*(x-v);J*J+xe*xe<=.48*j*j&&(B|=2)}t[L+15]=j,t[L+16]=B,n+=17;let z=Math.max(0,Math.floor((T-.204-s)/.43)),Q=Math.min(c-1,Math.floor((C+.204-s)/.43)),se=Math.max(0,Math.floor((R-.204-r)/.43)),ce=Math.min(c-1,Math.floor((k+.204-r)/.43));for(let J=se;J<=ce;J++)for(let xe=z;xe<=Q;xe++)d[J*c+xe].push(L)}function _(y){let w=y.pos,v=y.idx,b=s-.204,M=s+l+.204,x=r-.204,S=r+l+.204,N=y.l,P=N==="ground"||N==="roads"?4:N==="bridge"?16:N==="building"?8:N==="inside"?32:0,T=y.c?.[6]===void 0?v.length:y.c[6]*3;for(let R=0;R<T;R+=3){let D=v[R]*3,C=v[R+1]*3,k=v[R+2]*3,V=w[D],B=w[C],L=w[k],A=Math.min(V,B,L),X=Math.max(V,B,L);if(A>M||X<b)continue;let O=w[D+1],Y=w[C+1],j=w[k+1],z=Math.min(O,Y,j),Q=Math.max(O,Y,j);if(z>S||Q<x)continue;let se=w[D+2],ce=w[C+2],J=w[k+2],xe=Math.min(se,ce,J),Re=Math.max(se,ce,J);if(Re<a||xe>o)continue;let _e=y.col?.[v[R]]>>>24;if(X0.has(_e))continue;let Ne=_e===1||_e===13?1:y.obstacle||y.support?.[v[R]]===0?64:P;g(V,O,se,B,Y,ce,L,j,J,A,z,xe,X,Q,Re,Ne)}}function f(y){let w=y.entries,v=y.slots[0]?.geometry;if(!v?.boundingBox)return;let{min:b,max:M}=v.boundingBox,x=y.r.l==="trees",S=y.r.l==="street"&&M.z>2.7,N=(M.x-b.x)/2,P=(M.y-b.y)/2,T=x||S?1:Math.max(Math.abs(M.x),Math.abs(b.x))+Math.max(Math.abs(M.y),Math.abs(b.y));for(let R=0;R<w.length;R+=7){let D=w[R+2],C=w[R+6],k=D+b.z*C,V=D+M.z*C;if(V<a+.22||k>o)continue;let B=w[R],L=w[R+1],A=w[R+4],X=w[R+5],O=Math.max(Math.abs(A),Math.abs(X)),Y=T*O+.204;if(!(B<s-Y||B>s+l+Y||L<r-Y||L>r+l+Y))if(x||S){let j=x?po(.115*O,.055,.318):.097*O;h.push({x:B,y:L,bottom:k,top:V,radius:j})}else{let j=Math.cos(w[R+3]),z=Math.sin(w[R+3]),Q=(b.x+N)*A,se=(b.y+P)*X;h.push({x:B+Q*j-se*z,y:L+Q*z+se*j,bottom:k,top:V,c:j,s:z,rx:N*Math.abs(A),ry:P*Math.abs(X),radius:0})}}}function m(y,w,v,b,M,x){let S=i.meshes.length+1e6*(i.batches?.length||0),N=[x.era,x.trees,x.cut,x.isolate&&x.key,x.train].join("/");if(!(S===u&&p===N&&y-v>=s&&y+v<s+l&&w-v>=r&&w+v<r+l&&a<=b&&o>=M)){u=S,p=N,c=Math.max(10,Math.ceil(2*(v+.23)/.43)),l=c*.43,s=y-l/2,r=w-l/2,a=b-.52,o=M+.52,t.length>8192*17&&n*8<t.length&&(t=new Float64Array(2048*17)),d.length=c*c,n=0,h.length=0;for(let P=0;P<c*c;P++)d[P]?d[P].length=0:d[P]=[];for(let P of i.meshes){let T=P.userData,R=T.b;R[0]>s+l+.204||R[3]<s-.204||R[1]>r+l+.204||R[4]<r-.204||R[2]>o||R[5]<a||!Gl(T,x)||_(T)}for(let P of i.batches||[]){let T=P.r;q0.has(T.l)&&Gl(T,x)&&f(P)}}}return{prepare:m,objects:h,get rows(){return t},at(y,w){return d[Math.floor((y-s)/.43)+c*Math.floor((w-r)/.43)]}}}function cu(i,e,t,n,s){let r=0,a=e-3;for(let o=0;o<e;a=o,o+=3){let l=s?i[a+2]>=n:i[a+2]<=n,c=s?i[o+2]>=n:i[o+2]<=n;if(l!==c){let u=(n-i[a+2])/(i[o+2]-i[a+2]);t[r++]=i[a]+u*(i[o]-i[a]),t[r++]=i[a+1]+u*(i[o+1]-i[a+1]),t[r++]=n}c&&(t[r++]=i[o],t[r++]=i[o+1],t[r++]=i[o+2])}return r}function Z0(i){let e=new Float64Array(18),t=new Float64Array(18),n={x:0,y:0,depth:0};function s(a,o,l){let c=a*a+o*o;if(c>=l*l)return;let u=Math.sqrt(c);if(l-u<=n.depth)return;n.depth=l-u;let p=u>1e-10?(l-u+5e-5)/u:0;n.x=a*p,n.y=o*p}function r(a,o,l,c){n.depth=n.x=n.y=0;for(let p of i.objects){if(p.bottom>c||p.top<l)continue;let d=a-p.x,h=o-p.y;if(p.radius){s(d,h,.204+p.radius);continue}let g=d*p.c+h*p.s,_=h*p.c-d*p.s,f=g-po(g,-p.rx,p.rx),m=_-po(_,-p.ry,p.ry);s(p.c*f-p.s*m,p.s*f+p.c*m,.204)}let u=i.rows;for(let p of i.at(a,o)){if(u[p+14]<=l||u[p+11]>=c||u[p+9]>a+.204||u[p+12]<a-.204||u[p+10]>o+.204||u[p+13]<o-.204||u[p+16]===1)continue;for(let w=0;w<9;w++)e[w]=u[p+w];let d=9,h=e;if(u[p+11]<l&&(d=cu(e,d,t,l,!0),h=t),u[p+14]>c){let w=h===e?t:e;d=cu(h,d,w,c,!1),h=w}let g=0,_=0,f=1/0,m=!1,y=!1;for(let w=d-3,v=0;v<d;w=v,v+=3){let b=h[v]-h[w],M=h[v+1]-h[w+1],x=a-h[w],S=o-h[w+1],N=x*M-S*b;N<-1e-10&&(m=!0),N>1e-10&&(y=!0);let P=b*b+M*M,T=P>0?po((b*x+M*S)/P,0,1):0,R=x-T*b,D=S-T*M,C=R*R+D*D;C<f&&(f=C,g=R,_=D)}m!==y&&Math.abs(u[p+15])>1e-10?s(0,0,.204):f<.204*.204&&s(g,_,.204)}return n.depth>0?n:null}return r}function J0(i){function e(t,n,s,r,a){let o=i.rows,l=-1/0,c=-1/0,u=-1/0,p=-1/0,d=-1/0;for(let h of i.at(t,n)){let g=o[h+16];if(!(g&11)||o[h+9]>t||o[h+12]<t||o[h+10]>n||o[h+13]<n||o[h+14]<s&&!(g&8)||o[h+11]>r&&g!==1)continue;let _=o[h+15];if(Math.abs(_)<1e-10)continue;let f=t-o[h],m=n-o[h+1],y=(f*(o[h+7]-o[h+1])-m*(o[h+6]-o[h]))/_;if(y<-1e-6||y>1.000001)continue;let w=(m*(o[h+3]-o[h])-f*(o[h+4]-o[h+1]))/_;if(w<-1e-6||y+w>1.000001)continue;let v=o[h+2]+y*(o[h+5]-o[h+2])+w*(o[h+8]-o[h+2]);if(g===1){c=Math.max(c,v);continue}g&8&&v<=r&&(_<0?u=Math.max(u,v):p=Math.max(p,v)),!(!(g&2)||v<s||v>r)&&(g&32&&(d=Math.max(d,v)),!(v<l)&&(v<-.1&&(g&4||a&&g&32)||a&&v>.72&&!(g&20)&&(!(g&8)||v>1.33)||(l=v)))}return u>p+.002&&u<l+.27+.002&&d<u?-1/0:l>c+.025?l:-1/0}return function(n,s,r,a,o=!1){let l=e(n,s,r,a,o);if(l!==-1/0)return l;for(let c=0;c<2;c++){let u=c===0?.038:0,p=c===1?.038:0,d=e(n+u,s+p,r,a,o);if(d===-1/0)continue;let h=e(n-u,s-p,r,a,o);if(Math.abs(d-h)<.06)return(d+h)/2}return-1/0}}var Hl=i=>i?5:4;function hu(i){let e=Y0(i),t=J0(e),n=Z0(e);function s(l,c,u){for(let[p,d]of $0)if(t(l+.132*p,c+.132*d,u-.34,u+.27)===-1/0)return!1;return!0}function r(l,c,u){if(u<=.32)return!0;let p=0;for(let d=0;d<8;d++){let h=d*Math.PI/4;if(t(l+.84*Math.cos(h),c+.84*Math.sin(h),u-.51,u+.51)!==-1/0&&p++,p===4)return!0}return!1}function a(l,c={}){if(!l||![l.x,l.y,l.z].every(Number.isFinite))return null;let{height:u=1.64,inside:p=!1,radius:d=Hl(p)}=c;if(!Number.isFinite(u)||u<=0)return null;let h=l.z-u,g=p?h-5.2:-4.3,_=p?Math.max(h+.48,Math.min(.69,l.z-.08)):2.65,f=(k,V,B)=>e.prepare(k,V,B+.91,g-.51,_+u+.115,c),m=(k,V)=>{let B=t(k,V,g,_,!p);if(B===-1/0)return null;let L=B+u+.115;return n(k,V,B+.27+.002,p?Math.max(L,l.z):L)||!s(k,V,B)||!r(k,V,B)?null:{x:k,y:V,z:B}};f(l.x,l.y,0);let y=m(l.x,l.y);if(y||!(d>0)||!Number.isFinite(d))return y;let w=Math.min(d,4);f(l.x,l.y,w);for(let k=1;k<=Math.ceil(w/.25);k++){let V=Math.min(w,k*.25),B=Math.max(8,Math.ceil(2*Math.PI*V/.25));for(let L=0;L<B;L++){let A=2*Math.PI*L/B;if(y=m(l.x+V*Math.cos(A),l.y+V*Math.sin(A)),y)return y}}if(d<=4)return null;let v=1/0,b=1/0,M=-1/0,x=-1/0;for(let k of i.meshes){let V=k.userData,B=V.b;B[2]>_||B[5]<g||!Gl(V,c)||(v=Math.min(v,B[0]),M=Math.max(M,B[3]),b=Math.min(b,B[1]),x=Math.max(x,B[4]))}if(v>M||b>x)return null;let S=Math.ceil((v-l.x-4)/8),N=Math.floor((M-l.x+4)/8),P=Math.ceil((b-l.y-4)/8),T=Math.floor((x-l.y+4)/8),R=Math.max(-S,N,-P,T);if(!Number.isSafeInteger(R))return null;let D=d;function C(k,V){if(k<S||k>N||V<P||V>T)return;let B=k*8,L=V*8;if(!(Math.hypot(Math.max(0,Math.abs(B)-4),Math.max(0,Math.abs(L)-4))>D)){f(l.x+B,l.y+L,4);for(let A=L-4;A<=L+4;A+=.25)if(!(Math.abs(A)>D))for(let X=B-4;X<=B+4;X+=.25){let O=X*X+A*A;if(O<=16||O>D*D)continue;let Y=m(l.x+X,l.y+A);Y&&(y=Y,D=Math.sqrt(O))}}}C(0,0);for(let k=Math.max(1,S,-N,P,-T);k<=R&&k*8-4<=D;k++){for(let V=Math.max(S,-k);V<=Math.min(N,k);V++)C(V,-k),C(V,k);for(let V=Math.max(P,1-k);V<=Math.min(T,k-1);V++)C(-k,V),C(k,V)}return y}function o(l,c,u,p={}){if(!l||![l.x,l.y,l.z,c,u].every(Number.isFinite))return l;let{height:d=1.64}=p;if(!Number.isFinite(d)||d<=0)return l;let{x:h,y:g,z:_}=l,f=Math.hypot(c,u);if(!f)return{x:h,y:g,z:_};let m=Math.ceil(f/.083),y=c/m,w=u/m,v=f/m+5e-4,b=!1;function M(x,S){let N=h+x,P=g+S;for(let T=0;T<5;T++){let R=t(N,P,_-.34,_+.27);if(R===-1/0)return b=!0,!1;let D=n(N,P,R+.27+.002,R+d+.115);if(!D)return s(N,P,R)?(N-h)*y+(P-g)*w<1e-10?!1:(h=N,g=P,_=R,!0):(b=!0,!1);if(N+=D.x,P+=D.y,(N-h)**2+(P-g)**2>v*v)return!1}return!1}for(let x=0;x<m&&(e.prepare(h,g,.17+v,_-2*.34,_+.27+d+.115,p),b=!1,!(!M(y,w)&&!(b&&y&&w&&(Math.abs(y)>Math.abs(w)?M(y,0)||M(0,w):M(0,w)||M(y,0)))&&!M(.5*y,.5*w)));x++);return{x:h,y:g,z:_}}return{locate:a,move:o}}var ln=1.64,mo=1.67,uu=i=>({x:i.x,y:i.y,z:i.z+ln});function du(i,e){let t,n,s,r=0,a=0,o=matchMedia("(prefers-reduced-motion: reduce)"),l=()=>t||(t=hu(i)),c=(g={})=>({...e,height:ln,...g});async function u(g,_,f){let m=c(_);if(await i.prepareGround(g,m,f),!f())return;let y=l().locate(g,m);return y&&uu(y)}function p(g){n={x:g.x,y:g.y,z:g.z-ln},s=n.z,a=0}function d(g,_,f,m){n||p(g);let y=mo*Math.min(1.8,m),w=n;n=l().move(w,y*_,y*f,c());let v=Math.hypot(n.x-w.x,n.y-w.y);return r+=v,v>1e-5&&!a&&(a=performance.now()),uu({x:n.x,y:n.y,z:s})}function h(g){if(!e.grounded||!n)return 0;if(s===n.z)return a=0,0;let _=Math.max(0,Math.min(.2,(g-a)*.001)),f=s;return a=g,s=o.matches?n.z:n.z+(s-n.z)*Math.exp(-_*18),Math.abs(n.z-s)<.001&&(s=n.z,a=0),s-f}return{land:u,move:d,reset:p,smooth:h,clear(){n=null,r=0,a=0},get meters(){return r},get easing(){return n&&n.z!==s}}}var zi=32,fu=new WeakMap,Wl=Uint16Array.from({length:32},(i,e)=>e&1|(e&2)<<2|(e&4)<<4|(e&8)<<6|(e&16)<<8),bs=new Uint32Array(32768);function mu(i){let e=fu.get(i);if(e)return e;let t=i.idx,n=i.pos,s=i.b,r=t.length/3,a=r<=65535?new Uint16Array(r):new Uint32Array(r);if(r<768)for(let c=0;c<r;c++)a[c]=c;else{let c=new Uint16Array(r);bs.fill(0);let u=31.99/(3*Math.max(.001,s[3]-s[0])),p=31.99/(3*Math.max(.001,s[4]-s[1])),d=31.99/(3*Math.max(.001,s[5]-s[2]));for(let g=0,_=0;g<r;g++,_+=3){let f=3*t[_],m=3*t[_+1],y=3*t[_+2],w=(n[f]+n[m]+n[y]-3*s[0])*u|0,v=(n[f+1]+n[m+1]+n[y+1]-3*s[1])*p|0,b=(n[f+2]+n[m+2]+n[y+2]-3*s[2])*d|0,M=Wl[w]|Wl[v]<<1|Wl[b]<<2;c[g]=M,bs[M]++}let h=0;for(let g=0;g<bs.length;g++){let _=bs[g];bs[g]=h,h+=_}for(let g=0;g<r;g++)a[bs[c[g]]++]=g}let o=new Float32Array(Math.ceil(r/zi)*6);for(let c=0,u=0;c<r;c+=zi,u+=6){let p=Math.min(c+zi,r),d=1/0,h=d,g=d,_=-d,f=-d,m=-d;for(let y=c;y<p;y++){let w=3*a[y];for(let v=w;v<w+3;v++){let b=3*t[v];d=Math.min(d,n[b]),h=Math.min(h,n[b+1]),g=Math.min(g,n[b+2]),_=Math.max(_,n[b]),f=Math.max(f,n[b+1]),m=Math.max(m,n[b+2])}}o[u]=d,o[u+1]=h,o[u+2]=g,o[u+3]=_,o[u+4]=f,o[u+5]=m}let l={bounds:o,order:a,ix:t,p:n};return fu.set(i,l),l}var pu=new WeakMap,K0=new Set(["reading","books","seats","furniture"]);function j0(i,e,t){let n=pu.get(i);if(n||(n=new Map,pu.set(i,n)),n.has(t))return n.get(t);let s=i.entries,r=Math.cos(s[t+3]),a=Math.sin(s[t+3]),o=e.getAttribute("position").array,l=new Float32Array(o.length);for(let p=0;p<o.length;p+=3){let d=o[p]*s[t+4],h=o[p+1]*s[t+5];l[p]=s[t]+d*r-h*a,l[p+1]=s[t+1]+d*a+h*r,l[p+2]=s[t+2]+o[p+2]*s[t+6]}let c=new Wt().setFromArray(l),u=mu({idx:e.index.array,pos:l,b:[...c.min,...c.max]});return n.set(t,u),u}function gu(i){let e=new Wt,t=new Wt,n=new Wt,s=new kn,r=new K,a=new K,o=new K,l=new K,c=new K,u=[],{a:p,b:d,c:h}=s,g=new Map,_=0;function f(P){let T=P.bounds;for(let R=0;R<T.length;R+=6)e.min.fromArray(T,R),e.max.fromArray(T,R+3),t.intersectsBox(e)&&u.push(P,R)}function m(P){for(;_<i.meshes.length;){let T=i.meshes[_++],R=T.userData.k;R&&(g.has(R)||g.set(R,[]),g.get(R).push(T))}u.length=0;for(let T of g.get(P.key)||[]){let R=T.userData;R.move||R.glass||R.relief||R.micro||R.foliage||R.b[2]>P.cut||R.era&&(R.era>0?R.era!==P.era:-R.era===P.era)||t.intersectsBox(T.geometry.boundingBox)&&f(mu(R))}for(let T of i.batches){if(T.r.k!==P.key||!K0.has(T.r.l)||!t.intersectsBox(T.cull))continue;let R=T.slots[0]?.geometry;if(!R)continue;let D=T.entries,{min:C,max:k}=t,{radius:V,center:B}=R.boundingSphere,L=V+B.length();for(let A=0;A<D.length;A+=7){let X=L*Math.max(Math.abs(D[A+4]),Math.abs(D[A+5]),Math.abs(D[A+6]));D[A]<C.x-X||D[A]>k.x+X||D[A+1]<C.y-X||D[A+1]>k.y+X||D[A+2]<C.z-X||D[A+2]>k.z+X||f(j0(T,R,A))}}}function y(P,T){n.min.copy(o).addScalar(-P),n.max.copy(o).addScalar(P);let R=0;for(let D=0;D<u.length;D+=2){let{bounds:C,order:k,ix:V,p:B}=u[D],L=u[D+1];if(e.min.fromArray(C,L),e.max.fromArray(C,L+3),!n.intersectsBox(e))continue;let A=L/6*zi,X=Math.min(A+zi,k.length);for(let O=A;O<X;O++){let Y=3*k[O];if(p.fromArray(B,3*V[Y]),d.fromArray(B,3*V[Y+1]),h.fromArray(B,3*V[Y+2]),s.closestPointToPoint(o,r),r.z>T)continue;l.subVectors(o,r);let j=l.lengthSq();j>1e-13&&j<P*P&&(o.addScaledVector(l,P/Math.sqrt(j)-1),R++)}}return R}let w=new vi,v=new K,b=new K;function M(P,T,R=0){w.origin.copy(P),w.direction.subVectors(v,P);let D=w.direction.length();if(D<.86)return!1;if(w.direction.multiplyScalar(1/D),R){let V=w.direction,B=R*.161;V.set(V.x+V.y*B,V.y-V.x*B,V.z-.103).normalize()}let C=Math.min(R?1.64:8,D*.685),k=n.makeEmpty().expandByPoint(P).expandByPoint(w.at(C,r));for(let V=0;V<u.length;V+=2){let{bounds:B,order:L,ix:A,p:X}=u[V],O=u[V+1];if(e.min.fromArray(B,O),e.max.fromArray(B,O+3),!k.intersectsBox(e)||!w.intersectsBox(e))continue;let Y=O/6*zi,j=Math.min(Y+zi,L.length);for(let z=Y;z<j;z++){let Q=3*L[z];if(p.fromArray(X,3*A[Q]),d.fromArray(X,3*A[Q+1]),h.fromArray(X,3*A[Q+2]),w.intersectTriangle(p,d,h,!1,r)&&r.z<=T&&r.distanceToSquared(P)<C*C)return!0}}return!1}function x(P,T){return M(P,T)?2:+(M(P,T,1)||M(P,T,-1))}function S(P,T,R){if(P.d<.86)return;v.set(P.x,P.y,P.z),t.expandByPoint(v),m(T);let D=x(o,T.cut);if(!(!D||x(R,T.cut)>=D)){if(b.copy(o),b.z=R.z,x(b,T.cut)<D){o.copy(b);return}if(b.copy(R),b.z=o.z,x(b,T.cut)<D){o.copy(b);return}for(let C of[.67,.333])if(b.lerpVectors(R,o,C),x(b,T.cut)<D){o.copy(b);return}o.copy(R)}}function N(P,T,R,D){if(!(P.d<2.7)&&(c.set(P.x,P.y,P.z).sub(D),!(a.dot(c)<=0)&&(v.copy(o).add(c),t.expandByPoint(v).expandByPoint(b.copy(R).add(c)),m(T),!!M(o,T.cut)&&(v.copy(R).add(c),!M(R,T.cut))))){for(let C of[.75,.5,.25])if(b.lerpVectors(R,o,C),v.copy(b).add(c),!M(b,T.cut)){o.copy(b);return}o.copy(R)}}return function(T,R,D,C,k,V=!1){if(!R.inside||R.walk||!R.key||T.ortho||T.d<.24||T.d>92)return;a.subVectors(C,D);let B=a.length();if(B<1e-7)return;let L=Math.min(.291,Math.max(.036,T.d*.061)),A=Math.min(96,Math.ceil(B/(L*.55)));if(a.multiplyScalar(1/A),t.makeEmpty().expandByPoint(D).expandByPoint(C).expandByScalar(2*L),m(R),!u.length&&!k&&!V)return;o.copy(D);let X=!1;for(let O=0;O<A;O++)o.add(a),y(L,R.cut)&&(X=!0,t.containsPoint(o)||(t.expandByPoint(o).expandByScalar(2*L),m(R)),y(L,R.cut));if(k){if(S(T,R,D),!X&&o.distanceToSquared(C)<1e-12)return;c.set(T.x,T.y,T.z).sub(o);let O=c.length();if(O>.12){T.d=O,T.az=Math.atan2(-c.x,c.y),T.tilt=Math.atan2(-c.z,Math.hypot(c.x,c.y));return}}V&&(N(T,R,D,C),o.distanceToSquared(C)>1e-12&&(X=!0)),X&&(T.x+=o.x-C.x,T.y+=o.y-C.y,T.z+=o.z-C.z)}}var oi=18,Q0=`
  uniform float base;
  uniform vec3 origin;
  uniform vec3 scale0;
  attribute vec4 dye;
  varying vec3 a;
  varying vec3 b;
  void main(){
    vec3 pos=(position-origin)/scale0;
    a=dye.rgb/255.;
    b=pos;
    int n=gl_InstanceID;
    vec3 p=n<5?pos.yzx:(n<10?pos.xzy:pos.xyz);
    float z=1.-(p.z*5.-float(n%5))*2.;
    float j=base+float(n);
    const float cells=${oi}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`,ex=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,tx=`
  varying vec3 xyz;
  varying vec2 tc;
  varying vec3 central;
  varying vec3 plane;
  varying float altitude;
  attribute vec3 volume;
  void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    xyz=p.xyz;
    vec3 v=volume;
    altitude=v.z;
    v.z=(v.z-.43)*.83;
    v.xy-=.5;
    central=normalize(mat3(instanceMatrix)*v);
    plane=normalize(mat3(instanceMatrix)*normal);
    tc=uv;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,nx=`
  uniform sampler2D atlas;
  uniform sampler2D depth0;
  uniform mat4 shadow0;
  uniform vec2 bias0;
  uniform vec3 sun;
  uniform vec3 paper;
  uniform float cut;
  uniform float night;
  uniform float gold;
  uniform float clay;
  uniform float outside;
  uniform float quality;
  varying vec3 xyz;
  varying vec2 tc;
  varying vec3 central;
  varying vec3 plane;
  varying float altitude;
  void main(){
    if(xyz.z>cut)discard;
    vec3 ray=cameraPosition-xyz;
    float dst=length(ray);
    ray/=dst;
    float align=abs(dot(plane,ray));
    vec4 t=texture2D(atlas,tc,-.37);
    float alpha=t.w;
    float farTree=smoothstep(130.,760.,dst);
    if(align<.125||alpha<mix(.451,.117,farTree)+.137*(1.-align))discard;
    vec3 base=clamp(t.rgb/max(t.w,.01),0.,1.);
    vec3 nor=normalize(central+vec3(0.,0.,.23));
    vec3 st=(shadow0*vec4(xyz,1.)).xyz*.5+.5;
    float illum=0.;
    vec3 border=abs(st-.5);
    if(max(max(border.x,border.y),border.z)<.499)illum=step(textureLod(depth0,st.xy,0.).r,st.z-bias0.y*1.81);
    float sunlit=smoothstep(-.48,.93,dot(nor,sun))*(1.-illum*.746);
    float lum=.603+sunlit*.387+.096*smoothstep(.05,.845,altitude);
    vec3 adjusted=mix(base,vec3(.123,.344,.213),.159)*vec3(.874,.888,.956);
    if(clay>.5)adjusted=vec3(.439,.581,.511);
    vec3 col=adjusted*lum;
    col*=vec3(.953,.986,1.)+.068*sunlit*vec3(1.,.88,.351);
    col*=.912+.088*smoothstep(.02,3.3,xyz.z);
    if(gold>.5){
      float rim=pow(max(dot(-ray,sun),0.),5.);
      col*=mix(vec3(.661,.782,.918),vec3(1.461,1.14,.791),sunlit);
      col+=vec3(.257,.128,.041)*rim*(.61+.39*sunlit);
    }
    if(night>.5)col=col*vec3(.269,.391,.51)+vec3(.019,.025,.036);
    float fog=mix(.214*smoothstep(280.,4370.,dst),1.-exp(-pow(max(0.,dst-142.)/1740.,1.25)),outside);
    gl_FragColor=vec4(mix(col,paper,fog),1.);
  }`;function ix(i,e){let t=new sn,n=[],s=[],r=[],a=[],o=[],l=new K;for(let c=0;c<15;c++){let u=e+c,p=u%oi,d=Math.floor(u/oi),h=Math.floor(c/5),g=(c%5+.5)*.2,_=n.length/3;for(let[f,m]of[[0,0],[1,0],[1,1],[0,1]]){let y=h===0?[g,f,m]:h===1?[f,g,m]:[f,m,g];a.push(...y),l.set(...y).multiply(i.getSize(new K)).add(i.min),n.push(...l.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((p+f)/oi,(d+m)/oi)}o.push(_,_+1,_+2,_,_+2,_+3)}return t.setAttribute("position",new Ft(n,3)),t.setAttribute("volume",new Ft(a,3)),t.setAttribute("normal",new Ft(s,3)),t.setAttribute("uv",new Ft(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function xu(i,e,t,n=!1){let s=oi*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/oi),r=new Ct(s,s,{generateMipmaps:!0,magFilter:Et,minFilter:an,depthBuffer:!0,stencilBuffer:!1}),a=new It({side:qt,vertexShader:tx,fragmentShader:nx,uniforms:{...t,atlas:{value:r.texture}}}),o=new ti,l=new Ln(-1,1,1,-1,.1,2),c=new Map;e.canopyByTree=new Map;let u=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let g=h.slots[2].geometry;if(!c.has(g)){if((u+1)*15>oi*oi)break;let _=15*u++,f=g.boundingBox.clone(),m=f.getSize(new K);f.expandByVector(m.clone().multiplyScalar(.032));let y=f.getSize(new K),w=new It({side:qt,vertexShader:Q0,fragmentShader:ex,uniforms:{base:{value:_},origin:{value:f.min},scale0:{value:y}}}),v=new Di(g,w,15);v.frustumCulled=!1,o.add(v),c.set(g,ix(f,_))}h.canopy={mat:a,geo:c.get(g)},e.canopyByTree.set(g.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let p=i.getClearColor(new nt),d=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,l),i.setRenderTarget(null),i.setClearColor(p,d);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:c}}function vu(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[c,u,p,d,h,g,_,f,m]of i){let y=d>350?14.3:d>85?6.63:5.9,w=d>350?.86:d>85?.684:.461,v=f+2048/2,b=m+2048/2,M=1/(y*y);for(let x=Math.floor(b-y);x<b+y;x++)for(let S=Math.floor(v-y);S<v+y;S++){let N=((S+.5-v)**2+(x+.5-b)**2)*M;if(N>1)continue;let P=S+x*2048;t[P]=Math.min(255,t[P]+Math.round(255*w*(1-N)**2.75))}n.push(c,u,p),s.push(h,g,_,d>350?1:d>85?.81:.62)}let r=new Li(t,2048,2048,Nn);r.minFilter=Et,r.magFilter=Et,r.needsUpdate=!0;let a=new sn;a.setAttribute("position",new Ft(n,3)),a.setAttribute("lamp",new Ft(s,4));let o=new It({blending:er,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3},clip:{value:new gt(0,0,0,1)}},vertexShader:`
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
    `,fragmentShader:`
      varying vec4 strength;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float v=clamp(1.-d,0.,1.);
        float fade=(pow(v,2.7)*.38+(1.-smoothstep(.018,.232,d))*1.23)*strength.w;
        gl_FragColor=vec4(strength.rgb,fade);
      }
    `}),l=new qs(a,o);return l.renderOrder=111,l.visible=!1,{lights:l,tex:r,scale:o.uniforms.scale,clip:o.uniforms.clip}}function yu(i,e,t,n,s=!1){let r=s?384:576,a=2*r,o=new Ot(137,1,.156,37),l=new It({colorWrite:!1,side:qt,uniforms:{cut:e.cut},vertexShader:t,fragmentShader:n}),c=Array.from({length:4},()=>new Ke);Object.assign(e,{roomAtlas:{value:null},roomShadowN:{value:0},roomShadowMatrix:{value:c},roomKernel:{value:e.kernel.value},roomNearFar:{value:new K(o.near,o.far,1/o.projectionMatrix.elements[5])}});let u=new K,p,d="",h=0,g={frames:0,casters:0,tiles:0,edge:0};function _(){h++,d="",e.roomShadowN.value=0}function f(m,y,w,v,b){g.tiles=e.roomShadowN.value=0;let M=Math.min(e.lightCount.value,s||v.performance!=="fine"?2:4);if(!b||!M||v.performance==="fast"||v.clay||!v.inside||e.inside.value<.5)return;let x=[h,M,v.people,v.isolate&&v.key,v.cut,v.roof,v.era,v.trees,v.train];for(let R=0;R<M;R++){let D=e.lightEye.value[R],C=e.lightAxis.value[R];x.push(D.x,D.y,D.z,C.x,C.y,C.z)}let S=x.join("/");if(S===d){g.tiles=e.roomShadowN.value=M;return}if(y.running)return;p||(p=new Ct(a,a,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,format:Nn,minFilter:Mt,magFilter:Mt}),e.roomAtlas.value=p.depthTexture=new Qt(a,a,$t),g.edge=r);let N=i.getRenderTarget(),P=i.autoClear,T=m.overrideMaterial;g.casters=0;try{m.overrideMaterial=l,i.autoClear=!1,p.viewport.set(0,0,a,a),i.setRenderTarget(p),i.clear(!1,!0,!1);for(let R=0;R<M;R++){let D=e.lightEye.value[R],C=e.lightAxis.value[R];o.position.set(D.x,D.y,D.z),u.set(D.x+C.x,D.y+C.y,D.z+C.z),o.up.set(0,Math.abs(C.y)>.94?0:1,Math.abs(C.y)>.94?1:0),o.lookAt(u),o.updateMatrixWorld(!0),c[R].multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),y.refresh(o,w,v,.815,!0,11),p.viewport.set((R&1)*r,(R>>1)*r,r,r),i.setRenderTarget(p),i.render(m,o),g.casters+=i.info.render.triangles}}finally{i.autoClear=P,m.overrideMaterial=T,i.setRenderTarget(N)}g.tiles=e.roomShadowN.value=M,g.frames++,d=S}return{update:f,invalidate:_,stats:g}}function _u(i,e){let n=()=>Array.from({length:14},()=>new gt),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(d=>{let[h,g,_,f,m,y,w,v,b,M=0,x=0,S=-1,N=0,P=f]=d,T=Math.sqrt(v*b);return{p:new K(h,g,_),flux:f,r:m,g:y,b:w,size:T,area:.37*v*b+.14,special:P,dx:M,dy:x,dz:S,angle:N,spot:N?Math.cos(N*.57):0,limit:Math.min(69,Math.max(14,2.8*T+8))**2}}),l=new K,c=new K,u="";function p(d,h,g){let _=g.recital&&g.night,f=[_,g.inside,g.walk,g.clay,h.d<85].join("."),m=d.distanceToSquared(c);if(u===f&&m<.003||(u=f,c.copy(d),e.solo.value=+_,e.lightCount.value=0,e.inside.value=g.inside?1:0,g.clay||d.z>104||h.d>85&&!g.inside))return;let y=[];l.set(h.x,h.y,h.z).lerp(d,.417);let w=1e6;for(let b of o){let M=_?b.special:b.flux;if(M<=0)continue;let x=b.p.distanceToSquared(d);if(x>b.limit*2.82)continue;let S=b.p.distanceToSquared(l),N=M/(b.area+.53*x+.47*S+.71);y.push({l:b,power:M,weight:N}),b.p.z>d.z-.25&&(w=Math.min(w,Math.sqrt(x)/(1.72+.53*b.size)))}if(!g.inside&&w>2.41||(g.inside||(e.inside.value=.757*(1-ys.smoothstep(w,.62,2.41))),!y.length))return;y.sort((b,M)=>M.weight-b.weight);let v=Math.min(y.length,14);for(let b=0;b<v;b++){let{power:M,l:x}=y[b];s[b].set(x.p.x,x.p.y,x.p.z,x.area),r[b].set(x.r,x.g,x.b,M*(x.spot?.042:.023)),a[b].set(x.dx,x.dy,x.dz,x.spot)}e.lightCount.value=v}return{update:p}}var Mu=`
  uniform highp int lightCount;
  uniform vec4 lightEye[14];
  uniform vec4 lightHue[14];
  uniform vec4 lightAxis[14];
  uniform float solo;
  uniform highp sampler2D roomAtlas;
  uniform highp int roomShadowN;
  uniform mat4 roomShadowMatrix[4];
  uniform vec2 roomKernel;
  uniform vec3 roomNearFar;

  // Compare depth against the plane of the receiving surface. Moving the
  // tap also moves the receiver along an oblique floor, wall or tabletop.
  float gapAt(vec2 pixelAt,vec2 tile,vec2 shift,float side,float z,vec2 gradient){
    vec2 center=clamp(floor(pixelAt+shift)+.5,vec2(.5),vec2(side-.5));
    float depth=texelFetch(roomAtlas,ivec2(center+tile),0).r;
    float hit=roomNearFar.x*roomNearFar.y/mix(roomNearFar.y,roomNearFar.x,depth);
    float receiver=z/max(.01,1.-dot(gradient,center-pixelAt));
    return receiver-hit-max(.002,z*.0013);
  }
  float roomVisibility(int i,vec3 p,vec3 normal,vec3 delta,float area){
    mat4 clip=roomShadowMatrix[i];
    vec4 q=clip*vec4(p,1.);
    float cosine=dot(normal,delta);
    if(q.w<=roomNearFar.x||q.w>=roomNearFar.y||cosine<.001)return 1.;
    vec2 screen=q.xy/q.w;
    float weight=1.-smoothstep(.81,1.,max(abs(screen.x),abs(screen.y)));
    if(weight<=.0001)return 1.;
    float side=.5*float(textureSize(roomAtlas,0).x);
    vec2 tile=vec2(float(i&1),float(i>>1))*side;
    vec2 center=(screen*.5+.5)*side;
    // Use the projection's tangent directly. The physical size of one
    // depth texel changes with both receiver distance and atlas quality.
    float tangent=roomNearFar.z;
    float pitch=2.*tangent*q.w/side;
    vec2 slope=(clip*vec4(normal,0.)).xy*(tangent*pitch/cosine);
    float spread=clamp(sqrt(area)*.73,.09,3.26);
    float search=clamp(.304*spread/pitch,1.75,30.);
    vec2 axis=roomKernel;
    float hits=0.,gap=0.;
    for(int j=0;j<4;j++){
      float g=gapAt(center,tile,axis*(j%2==0?1.36:search),side,q.w,slope);
      hits+=step(.0001,g);
      gap+=clamp(g,0.,q.w*.857);
      axis=mat2(-.737368,.67549,-.67549,-.737368)*axis;
    }
    float avg=gap/max(1.,hits);
    float r=clamp(spread*avg/(max(.1,q.w-avg)*pitch),1.48,48.);
    if(hits<.5)r=search;
    float covered=0.;
    for(int j=0;j<6;j++){
      axis=mat2(-.737368,.67549,-.67549,-.737368)*axis;
      float g=gapAt(center,tile,axis*r*sqrt((float(j)+.24)/6.),side,q.w,slope);
      covered+=smoothstep(.0001,.012,g);
    }
    return 1.-weight*mix(covered/6.,hits*.25,.094);
  }
  vec3 localLight(vec3 world,vec3 n,vec3 ray,float gloss,out vec3 sheen,int count){
    vec3 sum=vec3(0.);
    sheen=vec3(0.);
    for(int i=0;i<14;i++){
      if(i>=count)break;
      vec3 d=lightEye[i].xyz-world;
      float dd=dot(d,d)+.000001;
      vec3 L=d*inversesqrt(dd);
      vec4 a=lightAxis[i];
      float ca=dot(-L,a.xyz);
      float facing=smoothstep(-.155,.93,ca);
      float spot=1.;
      if(a.w>.01)spot=smoothstep(a.w,mix(a.w,1.,.764),ca);
      float area=lightEye[i].w;
      float gain=lightHue[i].w*spot*facing/(dd+area);
      if(i<roomShadowN&&gain>.004&&dot(d,n)>.004){
        float visibility=roomVisibility(i,world,n,d,area);
        gain*=mix(.288,1.,visibility);
      }
      gain*=1.-smoothstep(121.+area*3.2,282.+area*9.,dd);
      vec3 intensity=lightHue[i].rgb*gain;
      float diffuse=max(.0,dot(L,n));
      sum+=intensity*(.21+diffuse*.79);
      float spec=clamp(dot(ray,L),0.,1.);
      float b=spec*spec;
      b*=b;b*=b;b*=b;
      sheen+=intensity*mix(b,b*b,gloss);
    }
    sheen=min(sheen,vec3(2.7));
    return sum;
  }
`;function bu(i,e,t){let n=new Hn(i,e,t,2);return n.format=on,n.magFilter=Et,n.minFilter=an,n.generateMipmaps=!0,n.wrapS=mi,n.wrapT=_n,n.needsUpdate=!0,n}function Su(){return bu(new Uint8Array(8),1,1)}async function wu(i){let[e,t]=await new Promise((c,u)=>{window.JD_SKIES=(p,d)=>{delete window.JD_SKIES,c([p,d])},dr("sky").catch(p=>{delete window.JD_SKIES,u(p)})});if(![1024,2048,4096].includes(e)||t.length!==2)throw Error("\u5929\u5149\u8D34\u56FE\u5C3A\u5BF8\u9519\u8BEF");let n=e>>2,s=e*n,r=e<=i?1:e/i,a=e/r,o=n/r,l=new Uint8Array(a*o*8);for(let c=0;c<2;c++){let u=lo(t[c]);t[c]="";let p=new Response(u).body.pipeThrough(new DecompressionStream("gzip")),d=new Uint8Array(await new Response(p).arrayBuffer());if(d.length!==s*3)throw Error("\u5929\u5149\u8D34\u56FE\u6570\u636E\u4E0D\u5B8C\u6574");for(let h=0;h<n;h+=r){let g=0,_=0,f=0,m=(c*a*o+a*(h/r))*4;for(let y=0,w=h*e;y<e;y++,w++)g+=d[w],_+=d[w+s],f+=d[w+2*s],!(y%r)&&(l[m++]=g,l[m++]=_,l[m++]=f,l[m++]=255)}}return bu(l,a,o)}var Xl=`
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
`;var ki=48,go=28,ql=ki*go,Au=new Set(["building","inside","trim","fine","feature","bridge","sports","slide"]),$l=new Set(["ground","inside","feature","roads"]),Tu=new WeakMap;function sx(i){let e=Tu.get(i);if(e)return e;let t=[],n=i.idx,s=i.col,r=i.pos,a=Au.has(i.l),o=$l.has(i.l),l=i.l==="ground"?60:i.l==="inside"?.088:.285;for(let c=0;c<n.length;c+=3){let u=s[n[c]]>>>24;if(u===2||u===8){a&&t.push(c*4+1);continue}if(u===1||u===13){o&&t.push(c*4+(u===1?2:3));continue}if(i.glass||u===3||u===11||u===19)continue;let p=3*n[c],d=3*n[c+1],h=3*n[c+2],g=r[d]-r[p],_=r[d+1]-r[p+1],f=r[d+2]-r[p+2],m=r[h]-r[p],y=r[h+1]-r[p+1],w=r[h+2]-r[p+2],v=_*w-f*y,b=f*m-g*w,M=g*y-_*m;v*v+b*b+M*M>l&&t.push(c*4)}return e=new Uint32Array(t),Tu.set(i,e),e}function Eu(){let i=new Ke,e=new Ke,t=new Float32Array(ql),n=new Int32Array(ql),s=[],r=[],a=new K,o=new K,l=new K,c=new K,u=new Float64Array(3),p=u.slice(),d=u.slice(),h=new Float64Array(5),g=h.slice(),_=h.slice(),f=[];function m(M,x,S,N){let P=_[M]=1/N;h[M]=(1+x*P)*ki*.5-.5,g[M]=(1+S*P)*go*.5-.5}function y(M){let x=0;for(let S=2,N=0;N<3;S=N++){let P=d[S]>M,T=d[N]>M;if(P!==T){let R=(M-d[S])/(d[N]-d[S]);m(x++,u[S]+R*(u[N]-u[S]),p[S]+R*(p[N]-p[S]),M)}T&&m(x++,u[N],p[N],d[N])}return x}function w(M,x,S,N,P){let T=Math.max(0,Math.ceil(Math.min(h[0],h[N],h[P]))),R=Math.min(ki-1,Math.floor(Math.max(h[0],h[N],h[P])));if(R<T)return;let D=Math.max(0,Math.ceil(Math.min(g[0],g[N],g[P]))),C=Math.min(go-1,Math.floor(Math.max(g[0],g[N],g[P])));if(C<D)return;let k=h[N]-h[0],V=g[N]-g[0],B=h[P]-h[0],L=g[P]-g[0],A=k*L-V*B;if(Math.abs(A)<.003)return;let X=1/A,O=-1-S;for(let Y=D;Y<=C;Y++)for(let j=T;j<=R;j++){let z=j-h[0],Q=Y-g[0],se=(z*L-Q*B)*X,ce=(k*Q-V*z)*X;if(se<0||ce<0||se+ce>1)continue;let J=Y*ki+j,xe=_[0]*(1-se-ce)+_[N]*se+_[P]*ce;xe<=t[J]||(O===-2&&(O=s.length,s.push(x),r.push(M)),n[J]=O,t[J]=xe)}}function v(M,x,S,N,P){let T=M.userData,R=T.idx,D=T.pos,C=sx(T),k=M.geometry.drawRange.count;for(let V=0;V<C.length;V++){let B=C[V],L=B>>>2,A=B&3;if(L>=k)break;if(P&&A<2)continue;let X=31;for(let O=0;O<3;O++){let Y=3*R[L+O],j=D[Y],z=D[Y+1],Q=D[Y+2],se=d[O]=x[3]*j+x[7]*z+x[11]*Q+x[15],ce=u[O]=x[0]*j+x[4]*z+x[8]*Q+x[12],J=p[O]=x[1]*j+x[5]*z+x[9]*Q+x[13];X&=(se<=S?1:0)|(ce<-se?2:0)|(ce>se?4:0)|(J<-se?8:0)|(J>se?16:0)}if(!(X||A<2&&Math.min(d[0],d[1],d[2])>N*1.814)){if(Math.min(d[0],d[1],d[2])<=S){let O=y(S);if(O<3)continue;O===4&&w(M,L,A,2,3)}else for(let O=0;O<3;O++)m(O,u[O],p[O],d[O]);w(M,L,A,1,2)}}}function b(M,x,S){let N=M.position;i.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),t.fill(0),n.fill(-1),s.length=0,r.length=0;for(let C of x){if(!C.visible)continue;let k=C.userData,V=C.geometry;if(!(Au.has(k.l)||$l.has(k.l))||k.micro||k.relief)continue;V.boundingBox.clampPoint(N,c);let B=!k.move&&c.distanceToSquared(N)>S*S;if(B&&!$l.has(k.l))continue;let L=k.move?e.multiplyMatrices(i,C.matrixWorld):i;v(C,L.elements,M.near,S,B)}f.length=0;let P=0,T=0;for(let C=0;C<ql;C++){let k=n[C];if(k<0){k===-3&&P++,k===-4&&T++;continue}let V=r[k],B=V.userData,L=B.pos,A=B.idx,X=s[k];if(a.fromArray(L,3*A[X]),o.fromArray(L,3*A[X+1]).sub(a),l.fromArray(L,3*A[X+2]).sub(a).cross(o),l.lengthSq()<1e-7)continue;l.normalize(),B.move&&a.add(V.position);let O=l.dot(c.subVectors(N,a));if(O<0&&(l.negate(),O=-O),O<.125||O>S||Math.abs(l.z)>.8)continue;let Y=(C%ki+.5)/ki-.5,j=(Math.floor(C/ki)+.5)/go-.5,z=Y*Y+j*j,Q=1/(1+10*z)+3.2*Math.exp(-65*z),se=null;for(let ce of f)if(l.dot(ce.axis)>.99996&&Math.abs(ce.axis.dot(a)+ce.w)<.19){se=ce;break}se||(se={axis:l.clone(),w:-l.dot(a),score:0,d:O,key:B.k},f.push(se)),se.score+=Q}let R=null,D=0;for(let C of f){let k=C.score*(1-Math.min(.74,Math.max(0,C.d-33)/(S-28)));k>D&&(D=k,R=C)}return D>7&&(R.strength=Math.min(1,(D-7)/20)),{pane:D>7?R:null,water:P,pool:T}}return b}function Ru(i,e,t,n,s){let r=()=>new Ct(2,2,{minFilter:Et,magFilter:Et,depthBuffer:!0,stencilBuffer:!1}),a=r(),o=r(),l=new Ot,c=new K,u=new K,p=new K,d=new K,h=new gt,g=new nt,_=n.map(T=>({center:new K(...T.slice(0,3)),normal:new K(...T.slice(3,6)).normalize(),thick:T[6],height:T[7],width:T[8]})),f=Eu(),m={focus:"",area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0},y=new Ke,w=new Ke,v="",b=null;function M(T){let R=null,D=1/0;for(let C of _){if(Math.abs(T.z-C.center.z)>C.height+.01)continue;p.subVectors(T,C.center);let k=p.dot(C.normal),V=p.x*C.normal.y-p.y*C.normal.x;Math.abs(k)>8.8||Math.abs(k)<C.thick||Math.abs(V)>C.width+.147||c.dot(C.normal)*Math.sign(k)>.77||p.lengthSq()<D&&(R=C,D=p.lengthSq())}return R}function x(T,R,D,C,k,V,B,L,A,X,O,Y){let j=Math.min(.97,Math.sqrt(B/(C*k)));V.setSize(Math.max(4,Math.round(C*j)),Math.max(4,Math.round(k*j)));let z=T.position;d.set(L.x,L.y,L.z),l.copy(T),l.position.addScaledVector(d,-2*(d.dot(z)+L.w)),T.getWorldDirection(c).reflect(d),l.up.setFromMatrixColumn(T.matrixWorld,1).reflect(d),l.lookAt(u.copy(c).add(l.position)),l.updateMatrixWorld(!0),l.projectionMatrix.elements[8]*=-1,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),A.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let Q=t.refPlane.value,se=t.quality.value,ce=i.getClearAlpha();i.getClearColor(g),t.refPlane.value=h.copy(L),h.w-=Y,t.reflection.value=-1,t.quality.value=X,D.night&&D.cut>81&&(s.clip.value.copy(h),s.scale.value=V.height*1.22,s.lights.visible=!0);try{R.refresh(l,z,D,O,!1,0,h),i.setClearColor(0,0),i.setRenderTarget(V),i.clear(),i.render(e,l)}finally{i.setRenderTarget(null),i.setClearColor(g,ce),s.lights.visible=!1,s.clip.value.set(0,0,0,1),t.refPlane.value=Q,t.quality.value=se,t.reflection.value=0}}function S(T,R){t.reflection.value=T?1:0,t.wallReflection.value=T==="wall"?1:0,t.refWater.value=T?a.texture:null,t.paneWeight.value=R?R.strength:0,t.paneMap.value=R?o.texture:null,m.focus=R?R.key:"",m.area=R?R.score:0}function N(){v="",b=null}function P(T,R,D,C,k,V){if(S("",null),m.water=m.pool=m.elapsed=m.total=0,T.isOrthographicCamera||D.clay||D.isolate||D.cut<.7)return;let B=T.position;if(B.z>192)return;T.getWorldDirection(c);let L=M(B);if(!L&&(!V||R.running))return;let A=performance.now(),X=D.performance==="fine",O=[C,k,V,R.loaded.size,t.textures.value,t.inside.value,t.nearShading.value,D.performance,D.key,D.trees,D.people,D.roof,D.era,D.land,D.inside,D.recital,D.train,D.cut,D.night,D.gold,D.sunAz,D.sunEl,D.lowEl].join("|");if(O===v&&b&&y.equals(T.matrixWorld)&&w.equals(T.projectionMatrix)){S(b.mask,b.pane),m.water=b.water,m.pool=b.pool,m.hits++;return}N();let Y="",j=null,z=t.refPlane.value;if(L){let Q=Math.sign(p.subVectors(B,L.center).dot(L.normal));d.copy(L.normal).multiplyScalar(Q),z.set(d.x,d.y,d.z,-d.dot(L.center)-L.thick),Y="wall"}else{let Q=f(T,R.meshes,X?123:87);m.elapsed=performance.now()-A,m.water=Q.water,m.pool=Q.pool,B.x>96&&B.y>553&&B.y<666&&B.x<174&&B.z<38&&Q.pool?Y="pool":Q.water&&!D.inside&&(Y="water"),Y&&(t.refLevel.value=Y==="pool"?.434:-.72,z.set(0,0,1,-t.refLevel.value)),B.z<148&&D.cut>1.5&&(j=Q.pane)}if(Y&&(x(T,R,D,C,k,a,V?X?189e4:L?14e5:882e3:218e3,z,t.refProjection.value,L?.576:.27,V?L?.785:.468:.21,0),m.liquid++),j){let Q=j.axis,se=t.panePlane.value.set(Q.x,Q.y,Q.z,j.w);x(T,R,D,C,k,o,X?138e4:583200,se,t.paneProjection.value,X?.46:.263,X?.613:.392,.051),m.passes++}return S(Y,j),y.copy(T.matrixWorld),w.copy(T.projectionMatrix),v=O,b={mask:Y,pane:j,water:m.water,pool:m.pool},m.total=performance.now()-A,!!(j||Y)}return{update:P,invalidate:N}}var Cu=`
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
`,Jl=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Kl=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,Pu=`
  precision highp sampler2DArray;
  ${Mu}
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
  ${Xl}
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
`;function Iu(){let i=new Hn(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function Lu(i){let e=await au(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let l=new Image;l.src=e[o],await l.decode(),s.drawImage(l,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new Hn(r,t,t,e.length);return a.format=on,a.generateMipmaps=!0,a.magFilter=Et,a.minFilter=an,a.wrapS=a.wrapT=mi,a.anisotropy=4,a.needsUpdate=!0,a}var Yl=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,rx=`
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
`,ax=`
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
  ${Xl}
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
`,Zl=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function Du(i,e){let t=new ti,n=new Ln(-1,1,1,-1,.1,2),s=new Ct(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new Qt(2,2,$t);let r=new Ct(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a=new Ct(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Mt,magFilter:Mt}),o={aoEnabled:{value:0},indirectLight:{value:a.texture},daylight:e.daylight,daylightReady:e.daylightReady,image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new Qe},nf:{value:new Qe},lens:{value:new Qe},offset0:{value:new Qe},skyTurn:{value:new Je},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},l=new It({uniforms:o,vertexShader:Yl,fragmentShader:ax,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new It({uniforms:o,vertexShader:Yl,fragmentShader:rx,depthTest:!1,depthWrite:!1,blending:si}),u=new It({uniforms:{pic:{value:r.texture}},vertexShader:Yl,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),p=new Xt(new ii(2,2),l);p.frustumCulled=!1,t.add(p);let d=new Ke,h=new nt,g=0,_=0,f=0,m=0,y=0;function w(){y++,g&&(clearTimeout(g),g=0),_&&(cancelAnimationFrame(_),_=0)}function v(b,M,x,S,N,P=1,T=!0,R=0){w();let D=y;s.samples!==N&&(s.dispose(),s.samples=N),s.setSize(x,S),o.nf.value.set(M.near,M.far);let C=M.isOrthographicCamera;o.ortho.value=C?1:0,o.lens.value.set(1/M.projectionMatrix.elements[0],1/M.projectionMatrix.elements[5]),o.pixel.value.set(1/x,1/S),o.skyTurn.value.setFromMatrix4(M.matrixWorld),d.copy(M.projectionMatrix),m=Math.min(P,Zl.length),f=0;let k=T&&P>1&&!C&&e.quality.value>.84&&M.position.z<104;o.aoEnabled.value=+k,k&&a.setSize(Math.ceil(x/2),Math.ceil(S/2));let V={};function B(){if(_=0,D!==y||f&&(document.hidden||i.getContext().isContextLost()))return;let L=f,A=M.projectionMatrix.elements,X=C?12:8;A[X]+=(C?-2:2)*Zl[L][0]/x,A[X+1]+=(C?-2:2)*Zl[L][1]/S,M.projectionMatrixInverse.copy(M.projectionMatrix).invert();let O=L*2.39996323;e.kernel.value.set(Math.cos(O),Math.sin(O)),o.offset0.value.set(A[8],A[9]);let Y=i.getClearAlpha(),j=i.autoClear;i.getClearColor(h);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(b,M),L||(V.tris=i.info.render.triangles,V.calls=i.info.render.calls,V.tris+R>43e5&&m<=5&&(m=Math.min(m,3)),m>1&&r.setSize(i.domElement.width,i.domElement.height)),k&&(p.material=c,i.setRenderTarget(a),i.render(t,n)),p.material=l,o.weight.value=1/(L+1),i.autoClear=!L,i.setRenderTarget(m>1?r:null),i.render(t,n),m>1&&(i.autoClear=!0,i.setRenderTarget(null),p.material=u,i.render(t,n)),f++}finally{i.autoClear=j,i.setRenderTarget(null),i.setClearColor(h,Y),e.kernel.value.set(1,0),M.projectionMatrix.copy(d),M.projectionMatrixInverse.copy(d).invert()}f<m&&D===y&&(L===0?g=setTimeout(()=>{g=0,D===y&&(_=requestAnimationFrame(B))},207):_=requestAnimationFrame(B))}return B(),V}return{apply:v,stop:w,stats:()=>[s.width,s.height,s.samples],status:()=>({max:m,passes:f,active:!!(g||_),indirect:!!o.aoEnabled.value})}}var wi=i=>Math.PI*i/180,jl=i=>i*180/Math.PI,Dt=(i=0,e=0,t=0)=>new K(i,e,t),dt=(i,e,t)=>Math.max(e,Math.min(t,i)),xo=42.7,Ss={roll:0,sx:0,sy:0,clip:0},Un=Math.PI*.5-1e-6,Tn=.075,Vi=11200;function ox(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new ro({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=nn,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function lx(i){let e=(t,n=0)=>{let s=t===1,r=new It({vertexShader:Cu,fragmentShader:Pu,uniforms:{...i,pass:{value:t},selected:{value:n}},side:qt,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function cx(i,e,t){let n=new Ln(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new Ct(e,e,{minFilter:Mt,magFilter:Mt,depthBuffer:!0,stencilBuffer:!1,format:Nn});s.depthTexture=new Qt(e,e,$t),t.depth0.value=s.depthTexture;let r=new It({colorWrite:!1,side:qt,uniforms:{cut:t.cut},vertexShader:Jl,fragmentShader:Kl}),a=Dt(0,0,0),o=Dt(),l=Dt(),c=Dt(),u,p=0,d=0,h=!0;function g(y,w,v,b,M,x){if(M.performance==="fast"||M.night||v.d>85||e<2048){t.nearShading.value=0,d=0;return}let S=v.d>51?48:v.d>27?31:v.d>14?22:v.d>8?13:v.d>4?8:v.d>2.4?5:v.d>1.3?3:v.d>.44?1.42:v.d>.183?.286:.116;if(c.set(v.x,v.y,v.z),v.d>2.4&&c.lerp(b,.227),!h&&d===S&&l.distanceTo(c)<.157*S){t.nearShading.value=1;return}if(!x){d&&l.distanceTo(c)>S*.63&&(t.nearShading.value=0);return}u||(p=e>=4096?2048:1024,u=new Ct(p,p,{depthBuffer:!0,minFilter:Mt,magFilter:Mt,stencilBuffer:!1,format:Nn}),t.depthLocal.value=u.depthTexture=new Qt(p,p,$t)),l.copy(c),d=S,h=!1;let N=S<.5?35:S<4?181:246+3.5*S;n.left=n.bottom=-S,n.top=n.right=S,n.near=.1,n.far=N,n.position.copy(t.sun.value).multiplyScalar((N+.1)*.5).add(c),n.lookAt(c),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let P=S*2/p;t.biasLocal.value.set(1/p,P/(N-.1),.0116*(N-.1)/P),t.nearShading.value=1,w.refresh(n,b,M,M.performance==="fine"?.95:.82,!0,S),y.overrideMaterial=r,i.setRenderTarget(u),i.clear(),i.render(y,n),i.setRenderTarget(null),y.overrideMaterial=null}let _=0,f=!0;function m(y,w,v,b,M,x){g(y,w,v,b,M,x);let S=v.d>915?1208:v.d>432?631:v.d>208?306:v.d>98?182:v.d>46?104:v.d>16?58:34;return S>1150?o.set(3,0,5):(o.set(v.x,v.y,Math.max(0,v.z*.73)),v.d<85&&o.lerp(b,.37)),!f&&_===S&&a.distanceTo(o)<S*.223||!x&&_>0?!1:(f=!1,_=S,a.copy(o),n.left=n.bottom=-S,n.top=n.right=S,n.near=1,n.far=S*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,S*2/(e*(n.far-n.near))),w.refresh(n,b,M,S>916?.63:.88,!0),y.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(y,n),i.setRenderTarget(null),y.overrideMaterial=null,!0)}return{update:m,redo(){f=h=!0}}}var Gi=i=>Dt(i.x,i.y,i.z);function Nu(i,e,t,n){let{renderer:s,soft:r,light:a}=ox(i),o=matchMedia("(pointer:coarse)").matches,l=new Ot(xo,1,1,11270);l.up.set(0,0,1);let c=new Ln(-1,1,1,-1,1,12500);c.up.set(0,0,1);let u=l,p=new ti,d=vu(t.lamps);p.add(d.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,grounded:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},g={optics:{value:new Qe},daylight:{value:Su()},daylightReady:{value:0},paneWeight:{value:0},panePlane:{value:new gt},paneMap:{value:null},paneProjection:{value:new Ke},refPlane:{value:new gt(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new Ke},sun:{value:Dt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:Dt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:Iu()},depth0:{value:null},shadow0:{value:new Ke},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new Ke},biasLocal:{value:Dt()},kernel:{value:new Qe(1,0)},bias0:{value:new Qe},irradiance:{value:d.tex}},_=_u(t.extras||[],g),f=yu(s,g,Jl,Kl,o||r||a),m=lx(g),y=Ru(s,p,g,t.mirrors||[],d),w=s.capabilities.maxTextureSize,v=cx(s,Math.min(w,r||o?2048:4096),g),b=Du(s,g),M=new Xt(new ii(28e3,28e3),m.paper);for(let U of["dye","recipe"])M.geometry.setAttribute(U,new Bt(new Uint8Array(16),4));M.position.z=-9.74,M.renderOrder=100,p.add(M);let x=new fo(p,e,m,U=>{U!=="city"&&v.redo(),f.invalidate(),ke(!1)},n.packet);x.take(t);let S=gu(x),N=du(x,h),P=Dt(1e6,1e6,0),T={...Ss,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:xo,ortho:!1},R=1,D=1,C=!1,k=0,V=null,B=!0,L=0,A=0,X=0,O=0,Y=[],j,z,Q=!1,se=r?.54:a?.88:1,ce=0,J=0,xe,Re=new js,_e=new Qe,Ne=new fn,ze=(U=T)=>{let Z=Math.cos(U.tilt);return Dt(-Math.sin(U.az)*Z,Math.cos(U.az)*Z,-Math.sin(U.tilt))},Pe=(U=T)=>Gi(U).addScaledVector(ze(U),-U.d);function Ge(U){let Z=U.ortho?dt(U.fov,2,178):dt(U.fov,3.2,137);u=U.ortho?c:l;let ee=Gi(U),W=U.d;if(u.position.copy(Pe(U)),u.lookAt(ee),U.roll&&u.rotateZ(U.roll),U.ortho){let le=W*Math.tan(wi(Z)*.5);u.left=-le*R/D,u.right=-u.left,u.top=le,u.bottom=-le,u.near=.01}else{u.fov=Z,u.aspect=R/D;let le=Math.max(0,(u.position.z-88)*.213);u.near=dt(Math.max(le,62e-5*W),Math.min(.083,W*.065),W*.23),u.near=Math.max(.012,Math.min(395,u.near))}if(u.near=Math.max(u.near,Math.min(W*.39,U.clip||0)),u.far=Math.max(U.ortho?11500:7950,W+4100),u.updateProjectionMatrix(),!U.ortho&&(U.sy||U.sx)){let le=u.projectionMatrix.elements;le[8]=U.sx*D/R,le[9]=U.sy,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}u.updateMatrixWorld(!0)}function tt(){let U=R/D<.97,Z={...Ss,x:24,y:7,z:8,az:.565,tilt:U?1.038:.875,d:2180,fov:xo,ortho:!1};for(let ee=0;ee<6;++ee){Ge(Z);let W=2,le=-2,pe=2,ae=-2,Me=Dt();for(let He of x.fit)Me.copy(He).project(u),W=Math.min(W,Me.x),le=Math.max(le,Me.x),pe=Math.min(pe,Me.y),ae=Math.max(ae,Me.y);let Te=Math.tan(wi(u.fov)/2)*Z.d,ge=(le+W)*.5*Te*u.aspect,Ie=((ae+pe)*.5+(U?.034:.002))*Te/Math.sin(Z.tilt);Z.x+=Math.cos(Z.az)*ge-Math.sin(Z.az)*Ie,Z.y+=Math.sin(Z.az)*ge+Math.cos(Z.az)*Ie,Z.d*=Math.max((le-W)/(U?1.817:1.67),(ae-pe)/(U?1.39:1.814))}return Z}function ke(U=!1){b.stop(),U&&(B=!1,J++,Q=!0,A=performance.now()+126,n.changing?.()),!k&&C&&(k=requestAnimationFrame(je))}function je(U){if(k=0,!C)return;if(V){let $e=dt((U-V.start)/V.ms,0,1),ot=$e*$e*(3-2*$e);for(let ct of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])T[ct]=ys.lerp(V.a[ct],V.b[ct],ot);T.d=Math.exp(ys.lerp(Math.log(V.a.d),Math.log(V.b.d),ot)),$e>=1?(Object.assign(T,V.b),V=null):ke()}let Z=n.before?.()||!1;h.grounded&&(T.z+=N.smooth(U),N.easing&&ke()),Z&&ke(!0);let ee=!!(V||Z||h.grounded&&N.easing||Q||A>U);Q=!1,ee&&!V&&(clearTimeout(L),L=setTimeout(()=>ke(!1),148));let W=h.performance==="fine",le=h.performance==="fast";if(ee&&O&&U-X>0){let $e=U-X;ce=dt(ce+($e>50?-4:$e>39?-1:$e<25?1:0),-9,22),ce<=-9&&(se=r?.39:se>.91?.85:se>.747?.711:.599,ce=0),ce>=22&&(se=r?.54:se<.703?.711:se<.827?.85:1,ce=0)}O=ee?U:0,X=U,Ge(T);let pe=u.position,ae=h.grounded||pe.z<103&&T.tilt<.567;h.land=!h.isolate&&(h.city||ae);let Me=ee?se<.67||le?.19:r||a||h.inside?.239:.311:le?.55:W?1:.948,Te=g.paper.value;h.night?Te.set(.08,.129,.184):h.clay?Te.set(.908,.926,.922):Te.set(.891,.919,.917),h.land&&Te.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),g.quality.value=Me,g.night.value=+h.night,g.clay.value=+h.clay,g.cut.value=h.cut,he();let ge=h.gold&&!h.clay&&!h.night;g.gold.value=+ge;let Ie=wi(h.sunAz),He=wi(ge?h.lowEl:h.sunEl);g.sun.value.set(Math.cos(He)*Math.cos(Ie),Math.cos(He)*Math.sin(Ie),Math.sin(He)),ge&&Te.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),_.update(pe,T,h),g.outside.value=h.land?1:0,M.visible=!1,d.lights.visible=!1,(!ee||x.loaded.size===1||h.grounded&&P.distanceToSquared(pe)>225)&&(h.grounded&&P.copy(pe),x.request(T,u,h,h.land)),!z&&(h.land||T.d<380)&&!ee&&!le&&(z=wu(Math.min(w,r||o?1024:4096)).then($e=>{g.daylight.value.dispose(),g.daylight.value=$e,g.daylightReady.value=1,y.invalidate(),ke()}).catch($e=>console.warn("\u5929\u5149\u8D34\u56FE\u4E0D\u53EF\u7528",String($e)))),!j&&(T.d<630||W)&&!ee&&!le&&(j=Lu(o||r?512:1024).then($e=>{g.tiles.value.dispose(),g.tiles.value=$e,g.textures.value=1,ke()}).catch($e=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String($e)))),!ee&&!xe&&x.loaded.has("leaves")&&x.loaded.has("plants")&&(xe=xu(s,x,g,o||r)),v.update(p,x,T,pe,h,!ee)&&y.invalidate(),f.update(p,x,pe,h,!ee&&!r&&(!o||W)&&(!a||W)),x.refresh(u,pe,h,Me),y.update(u,x,h,R,D,!ee&&!le&&(!r||W))&&x.refresh(u,pe,h,Me),M.visible=!h.land,d.lights.visible=h.night&&!h.isolate&&h.cut>81;let wt=ee?Math.min(1.05,devicePixelRatio||1)*se:Math.min(W?2:1.66,Math.max(r||le?1:1.177,devicePixelRatio||1)),Vt=Math.min(wt,Math.sqrt((ee?r?546e3:a?124e4:185e4:r?186e4:W?574e4:le?202e4:336e4)/(R*D))),On=Math.max(2,Math.round(R*Vt)),En=Math.max(2,Math.round(D*Vt)),H=Math.round(R*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(R*D)))),oe=Math.round(D*H/R);(i.width!==H||i.height!==oe)&&s.setSize(H,oe,!1),d.scale.value=En*1.2;let me=!ee&&!r&&!le?Math.min(s.capabilities.maxSamples,4):0,We=ee||x.running||le||r||o&&!W?1:W?o?5:9:5,at=b.apply(p,u,On,En,me,We,T.d<148||h.inside||pe.z<41,x.skippedTrees);if(n.display(T,u,h,R,D,{...at,id:J,busy:ee,soft:r,light:a,detail:x.loaded.size,eye:pe}),!ee&&!x.running){let $e=Y;Y=[];for(let ot of $e)ot();n.settled?.()}}function ft(){let U=i.clientWidth,Z=i.clientHeight;!U||!Z||!C||U===R&&Z===D||(R=U,D=Z,B&&!V&&Object.assign(T,tt()),Ge(T),ke())}function Xe(U){C=U,U?(ft(),ke()):(b.stop(),V=null,clearTimeout(L),cancelAnimationFrame(k),k=0)}i.addEventListener("webglcontextrestored",()=>{y.invalidate(),v.redo(),f.invalidate(),ke()}),new ResizeObserver(ft).observe(i);function bt(U){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(Z=>Z in U&&h[Z]!==U[Z])&&v.redo(),Object.keys(U).some(Z=>Z!=="hover"&&Z!=="names"&&Z!=="tint")&&(J++,n.changing?.()),"walk"in U&&(!U.walk||!("grounded"in U))&&(h.grounded=!1),Object.assign(h,U),ke()}let xt=()=>{V=null,B=!1};function St(U,Z=!1,ee=567){xt(),Ue=null;let W={...T,...U};h.grounded&&(W.ortho=!1,Z=!0,N.clear(),N.reset(Pe(W))),W.az=T.az+Math.atan2(Math.sin(W.az-T.az),Math.cos(W.az-T.az)),W.d=dt(W.d,Tn,Vi),W.tilt=dt(W.tilt,-Un,Un),J++,n.changing?.(),A=0,Q=!1,Z||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(T,W),Ge(T),ke()):(W.ortho!==T.ortho&&(T.ortho=W.ortho),V={start:performance.now(),a:{...T},b:W,ms:ee},ke())}function $(U,Z,ee=!1){if(bt({key:U||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!U||U==="overview"){St(tt(),ee),B=!0;return}let[W,le,pe]=Z.xy,ae=x.sites.get(U),Me=ae?ae.getSize(Dt()).length()*.5:45,Te=ae?Math.max(.52,pe*.392):Math.min(6,Math.max(1,pe*.593)),ge=dt(Me*3.35/Math.max(.367,Math.min(1,R/D)),44,845),Ie={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[U]??.603;St({...Ss,x:W,y:le,z:Te,d:ge,az:Ie,tilt:ae?.49:.477,fov:xo,ortho:!1},ee)}function st(U,Z=!1,ee=!0){let W=U,le=Dt(...W.eye),pe=Dt(...W.direction||W.dir).normalize(),Me=Math.hypot(pe.x,pe.y)<1e-5&&W.up?Math.atan2(W.up[0]*pe.z,-W.up[1]*pe.z):Math.atan2(-pe.x,pe.y),Te=dt(Math.asin(dt(-pe.z,-1,1)),-Un,Un),ge=Math.min(R/D,W.ratio||1.5625),Ie=W.target?Dt(...W.target):Gi(T),He=dt(le.distanceTo(Ie),Tn,Vi),wt=W.ortho>0?jl(2*Math.atan(W.ortho/(2*ge*He))):dt(jl(2*Math.atan(18/Math.max(6,W.focal||W.lens)/Math.max(Math.min(.94,12.08/Math.max(6,W.focal||W.lens)),ge))),13,136),cn=le.clone().addScaledVector(pe,He),[Vt,On]=W.shift||[0,0],H={roll:W.up?Math.asin(dt(-Math.cos(Me)*W.up[0]-Math.sin(Me)*W.up[1],-1,1)):0,sx:2*ge*Vt,sy:2*ge*On,clip:W.near||0},oe=+W.id;bt({hover:"",key:W.site,inside:Z,sunAz:W.sun?.[0]??-103,sunEl:W.sun?.[2]??37.79,lowEl:W.sun?.[3]??12.3,gold:!!W.sun?.[1],recital:oe>=291&&oe<=293,walk:!W.ortho&&He>1.51&&(Z||le.z<5.7),isolate:!1,cut:165,era:[185,479,480,500].includes(oe)?185:[323,324].includes(oe)?323:[38,100].includes(oe)?oe:0,train:[223,224,225].includes(oe),roof:[201,205,207].includes(oe)?1:0,tint:!1,focal:!1}),St({...cn,...H,d:He,az:Me,tilt:Te,fov:wt,ortho:W.ortho>0},ee,617)}function rt(U=R/2,Z=D/2,ee="any"){Ge(T),_e.set(U*2/R-1,1-Z*2/D),Re.setFromCamera(_e,u);let W=u.isOrthographicCamera?1:Math.max(.001,Re.ray.direction.dot(ze()));Re.near=u.near/W,Re.far=u.far/W;let le,pe=1/0,ae=[],Me=Dt(),Te=Re.ray.origin;for(let Ie of x.meshes){let He=Ie.userData;if(!Ie.visible||He.l==="city"||He.glass&&ee!=="site")continue;let wt=Ie.geometry.boundingBox;He.move?ae.push([0,Ie]):Re.ray.intersectsBox(wt)&&(wt.clampPoint(Te,Me),ae.push([Me.distanceTo(Te),Ie]))}if(ee!=="site"&&T.d<=149)for(let Ie of x.batches){if(!Ie.pickable||!Re.ray.intersectsBox(Ie.cull))continue;Ie.cull.clampPoint(Te,Me);let He=Me.distanceTo(Te);for(let wt of Ie.slots)wt?.visible&&ae.push([He,wt])}ae.sort((Ie,He)=>Ie[0]-He[0]);let ge=[];for(let[Ie,He]of ae){if(Ie>=pe)break;Re.far=pe,ge.length=0,He.raycast(Re,ge);for(let wt of ge)wt.distance>=pe||wt.point.z>h.cut+.001||(le=wt,pe=wt.distance)}if(le)return{p:le.point,key:le.object.userData.k||"",object:le.object.name};if(ee==="plane"){let Ie=Ne.setFromNormalAndCoplanarPoint(ze(),Gi(T));return{p:Re.ray.intersectPlane(Ie,Dt())||Gi(T),key:""}}return null}function mt(U,Z){return rt(U,Z,"site")?.key||""}function be(U){U.d=dt(U.d,Tn,Vi),U.tilt=dt(U.tilt,-Un,Un),U.az=Math.atan2(Math.sin(U.az),Math.cos(U.az));let Z=Pe(U),ee=.104;for(let le of["20","21","88"]){let pe=x.sites.get(le);pe&&Z.x>pe.min.x-2&&Z.x<pe.max.x+2&&Z.y>pe.min.y-2&&Z.y<pe.max.y+2&&(ee=Math.min(ee,pe.min.z+.106))}Z.x>210&&Z.x<311&&Z.y<-331&&Z.y>-401&&(ee=-.646),Z.z<ee&&(U.z+=ee-Z.z),h.walk||(U.z=dt(U.z,-8,Math.max(166,.135*U.d))),Pe(U).z<ee&&(U.tilt=Math.asin(dt((ee-U.z)/U.d,-.999995,.999995)));let W=Math.max(1350,U.d*.74);return h.walk||(U.x=dt(U.x,-W,W),U.y=dt(U.y,-W,W)),U}let yt,Ue;function Ve(U,Z=R/2,ee=D/2){xt();let W=T,le=performance.now(),pe=ze(),ae=Pe(),Me=!h.walk&&!W.ortho&&W.d<Tn+1e-5;if(h.grounded||h.walk&&(U<=1||W.fov<91)||Me&&(U<1||W.fov<12.9999)){let H=dt(W.fov*U,Me?3.2:Math.min(W.fov,13),Me&&U>1?13:h.grounded?98:136);if(Math.abs(H-W.fov)<1e-5)return;Ge(W),_e.set(2*Z/R-1,1-2*ee/D),Re.setFromCamera(_e,u);let oe=Re.ray.direction,me=Math.tan(wi(H)*.5),We=(_e.x*R/D+W.sx)*me,at=(_e.y+W.sy)*me,$e=Math.cos(W.roll),ot=Math.sin(W.roll),ct=We*$e-at*ot,Tt=We*ot+at*$e,li=oe.z*Math.sqrt((1+ct*ct+Tt*Tt)/(1+Tt*Tt)),xn=Math.atan(Tt)-Math.asin(dt(li,-1,1)),Bn=Math.atan2(-oe.x,oe.y)+Math.atan2(ct,Math.cos(xn)+Tt*Math.sin(xn));Math.abs(W.tilt)<1.519&&Math.abs(xn)<=Un&&(W.az=Bn,W.tilt=xn),W.fov=H,Object.assign(W,ae.addScaledVector(ze(),W.d)),ke(!0);return}h.walk&&bt({walk:!1,inside:!1});let Te=h.inside?ae.clone():null;if(!Ue||!yt||le-yt>487||Math.hypot(Ue.x-Z,Ue.y-ee)>6){let H=rt(Z,ee,"plane").p;if(!W.ortho&&W.d<2.7){let oe=H.clone().sub(ae);oe.dot(pe)>W.d*2.62&&H.copy(ae).addScaledVector(oe,W.d/oe.dot(pe))}Ue={x:Z,y:ee,p:H,sign:Math.sign(U-1)}}yt=le;let Ie=Ue.p,He=Ie.clone().sub(ae).dot(pe),wt=h.inside?Math.max(W.d*1.24,.6):Math.max(W.d*2.6,38),cn=W.ortho?W.d:He>.025?dt(He,Tn,wt):W.d,Vt=dt(cn*U,Tn,Vi),On=Vt/cn,En=Ie.clone().sub(ae).addScaledVector(pe,-He);if(W.ortho)Object.assign(W,Gi(W).addScaledVector(En,1-On),{d:Vt});else{let H=ae.addScaledVector(pe,cn).addScaledVector(En,He>.025?(cn-Vt)/He:1-On),oe=Vt;if(H.z<-6&&pe.z<-.05){let me=Math.min(Vt-Tn,(H.z+6)/pe.z);H.addScaledVector(pe,-me),oe-=me}if(H.z>151&&pe.z>.05){let me=Math.min(Vt-Tn,(H.z-151)/pe.z);H.addScaledVector(pe,-me),oe-=me}Object.assign(W,H,{d:oe})}W.d>128&&!h.walk&&(h.inside=!1),Te&&S(W,h,Te,Pe(),!1,!0),be(W),ke(!0)}function F(U=R/2,Z=D/2){let ee=rt(U,Z);if(!ee)return null;if(h.grounded)return Ve(.61,U,Z),ee;let W=ee.p,le=Pe(),pe=W.clone().sub(le),ae=Math.max(.001,pe.length());pe.divideScalar(ae);let Me=Math.asin(dt(-pe.z,-1,1)),Te=Math.atan2(-pe.x,pe.y),ge=dt((T.ortho?T.d:ae)*.48,Tn,Vi),Ie=be({...T,...Ss,x:W.x,y:W.y,z:W.z,az:Te,tilt:Me,d:ge,ortho:!1});!h.walk&&Ie.d<3.2&&(Ie.fov=Math.min(58,Ie.fov)),!T.ortho&&ae*.48<Tn&&(Ie.fov=Math.max(3.2,jl(2*Math.atan(Math.tan(wi(T.fov)*.5)*ae*.48/Tn))));let He=h.focal?{fx:W.x,fy:W.y,fz:W.z}:{};return bt({walk:!1,hover:"",...He}),St(Ie,!1,407),ee}function E(U,Z,ee=!1){xt(),Ue=null;let W=T,le=h.inside&&!h.walk?Pe():null;if(h.grounded&&ee){let pe=Math.hypot(U,Z);pe>0&&ne(-U/pe,Z/pe,0,Math.min(.9,3.8*pe/D));return}if(ee){let pe=Math.cos(W.roll)*U+Math.sin(W.roll)*Z;Z=-Math.sin(W.roll)*U+Math.cos(W.roll)*Z,U=pe;let ae=2*Math.tan(wi(W.fov)*.5)*Math.min(W.d,h.walk?6:Vi)/D,Me=Math.cos(W.az),Te=Math.sin(W.az),ge=Math.sin(W.tilt);W.x+=(-U*Me-Z*ge*Te)*ae,W.y+=(-U*Te+Z*ge*Me)*ae,W.z+=Math.cos(W.tilt)*Z*ae}else{let pe=Pe(),ae=h.walk?wi(W.fov)*.98/D:Math.PI*1.39/Math.max(620,R);W.az+=U*ae,W.tilt=dt(W.tilt-Z*ae,-Un,Un),h.walk&&Object.assign(W,pe.addScaledVector(ze(),W.d))}le&&S(W,h,le,Pe(),!ee),h.grounded||be(W),ke(!0)}function ne(U,Z,ee,W=1){xt(),Ue=null;let le=T,pe=Math.cos(le.az),ae=Math.sin(le.az);if(h.grounded){if(!U&&!Z)return;let Te=N.move(Pe(le),pe*U-ae*Z,ae*U+pe*Z,W);Object.assign(le,Dt(Te.x,Te.y,Te.z).addScaledVector(ze(),le.d)),ke(!0);return}let Me=(le.d<1.51?dt(le.d*.91,.072,1.46):dt(le.d*.556,2.21,773))*W;if(le.x+=Me*(pe*U-ae*Z),le.y+=Me*(ae*U+pe*Z),le.z+=Me*ee,be(le),h.walk){let Te=Pe(le);if(ee&&le.tilt>.15&&(le.z<-7.99||le.z>Math.max(166,.135*le.d))){let Ie=dt(le.z,-7.99,Math.max(166,.135*le.d));le.d=dt((Te.z-Ie)/Math.sin(le.tilt),Tn,Vi),Object.assign(le,Te.clone().addScaledVector(ze(le),le.d))}let ge=Math.max(1700,1.36*le.d,Math.abs(Te.z)*1.8);le.x+=dt(Te.x,-ge,ge)-Te.x,le.y+=dt(Te.y,-ge,ge)-Te.y}ke(!0)}function ve(U,Z=T.tilt){xt(),Ue=null;let ee=Pe();T.az=U,T.tilt=dt(Z,-Un,Un),Object.assign(T,ee.addScaledVector(ze(),T.d)),ke(!0)}async function ue(U,Z){xt();let ee=J,W=()=>C&&ee===J&&Z(),{eye:le,az:pe,tilt:ae,inside:Me,key:Te}=U,ge=await N.land(le,{...U.options,inside:Me||U.raised||U.surface&&le.z>ln+2.65,key:Te,isolate:!1,cut:165,train:!1,era:U.era||0,radius:U.radius??Hl(Me)},W);if(!W())return"cancel";if(!ge||U.surface&&Math.abs(ge.z-le.z)>.58)return"blocked";let Ie={...Ss,d:6,az:pe,tilt:ae,fov:U.fov||65,ortho:!1},He=Dt(ge.x,ge.y,ge.z).addScaledVector(ze(Ie),Ie.d);return bt({...U.options,key:Te,hover:"",walk:!0,grounded:!0,inside:Me,isolate:!1,tint:!1,cut:165,roof:0,train:!1,era:U.era||0,recital:!1,focal:!1}),St({...Ie,...He},!0),"ok"}function Se(U,Z){let ee=rt(U,Z);if(!ee)return null;let W=ee.p.clone();return W.z+=ln,{eye:W,key:ee.key||h.key}}function we(U){xt(),Ue=null,U&&(T.ortho=!1),bt({walk:U,hover:""}),ke()}function de(U=R/2,Z=D/2){let ee=rt(U,Z);if(!ee)return;let W=ee.p.clone();W.z+=1.64;let le=T,pe={...le,...Ss,d:6,tilt:.026,fov:65,ortho:!1},ae=W.addScaledVector(ze(pe),pe.d);return bt({walk:!0,hover:"",focal:!1}),St({...pe,...ae},!1,410),ee}function he(){let U=g.optics.value;if(U.set(0,0),!h.focal||h.clay||h.cut<90)return U;let Z=Dt(h.fx,h.fy,h.fz).applyMatrix4(u.matrixWorldInverse),ee=-Z.z;return!Number.isFinite(ee)||ee<Math.max(u.near,.024)||ee>u.far||(Z.applyMatrix4(u.projectionMatrix),Math.max(Math.abs(Z.x),Math.abs(Z.y))>1.26)||U.set(ee,Math.min(1,R/D)*dt(h.strength,1,100)*198e-6),U}function ye(U,Z){if(h.clay||h.cut<90)return null;let ee=rt(U,Z,"optical");return ee?(bt({focal:!0,fx:ee.p.x,fy:ee.p.y,fz:ee.p.z}),he().x):null}function G(){return Ge(T),{meters:h.grounded?N.meters:0,eye:u.position.toArray(),target:Gi(T).toArray(),up:Dt().setFromMatrixColumn(u.matrixWorld,1).toArray(),optics:he().toArray(),fov:T.fov,shift:[T.sx*D/R*.5,T.sy*D/R*.5],ortho:T.ortho?2*u.right:0,near:u.near,width:R,height:D,mode:{...h},cursor:{...T,az:Math.atan2(Math.sin(T.az),Math.cos(T.az))}}}function fe(){return new Promise(U=>{Y.push(U),ke()})}return{samples:b.status,enable:Xe,style:bt,request:ke,fly:St,locate:$,shoot:st,cursor:T,mode:h,pick:mt,hit:rt,focus:F,move:ne,walk:we,ground:de,zoom:Ve,drag:E,frame:G,idle:fe,resize:ft,cancel:xt,pedestrian:ue,groundHit:Se,aimAt:ve,eyeOf:Pe,trail:N,aperture:ye,valid:U=>x.sites.has(U),isBusy:()=>!!V||x.running||Q||A>performance.now()}}function Uu(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,l=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),c,u="",p=!1,d,h,g,_=i.parentElement.querySelector("#spNames");function f(L,A,X){i.addEventListener(L,A,X),_.addEventListener(L,A,X)}function m(){let L=e.engine();clearTimeout(d),s.hidden=!0,i.classList.remove("sp-point"),L?.mode.hover&&L.style({hover:""})}function y(){clearTimeout(h),g=null,a.clear(),o.clear(),D(),m(),i.classList.remove("sp-drag")}let w=0;function v(L){let A=performance.now();return L.timeStamp>0&&L.timeStamp<=A+1?L.timeStamp:A}function b(){return M(performance.now())}function M(L){if(!o.size&&!T&&!R||document.hidden||!e.isActive())return!1;let A=Math.max(0,L-w)*.001;w=Math.max(L,w);let X=e.engine().mode.grounded,O=+o.has("KeyD")-o.has("KeyA")+(X?T:0),Y=+o.has("KeyW")-o.has("KeyS")+(X?R:0),j=X?0:+o.has("KeyE")-o.has("KeyQ");if(!O&&!Y&&!j)return!1;let Q=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(O,Y,j,A*Q/Math.max(1,Math.hypot(O,Y,j))),!0}let x=i.parentElement.querySelector("#spPad"),S=x.querySelector(".sp-thumbstick"),N=null,P,T=0,R=0;function D(){N=null,T=R=0,P=null,x.classList.remove("sp-held"),S.style.transform=""}function C(L){let A=v(L);o.size||T||R?M(A):w=A;let X=(L.clientX-P.x)/P.r,O=(L.clientY-P.y)/P.r,Y=Math.hypot(X,O),z=Math.max(0,Math.min(1,(Y-.115)/.885))/(Y||1);T=X*z,R=-O*z,S.style.transform="translate("+T*P.r*.77+"px,"+-R*P.r*.77+"px)",e.engine().request()}x.addEventListener("pointerdown",L=>{if(N!==null||L.button!==0||!e.isActive()||!e.engine().mode.grounded)return;L.preventDefault();let A=x.getBoundingClientRect();P={x:A.left+A.width/2,y:A.top+A.height/2,r:A.width*.347},N=L.pointerId,x.setPointerCapture(N),i.focus({preventScroll:!0}),e.contact(),x.classList.add("sp-held"),C(L)}),x.addEventListener("pointermove",L=>{L.pointerId===N&&C(L)});for(let L of["lostpointercapture","pointerup","pointercancel"])x.addEventListener(L,A=>{A.pointerId===N&&(L==="pointerup"&&M(v(A)),D())});x.addEventListener("click",L=>{let A=L.target.closest("[data-heading]");if(!A||L.detail!==0||!e.engine()?.mode.grounded)return;let[X,O]=A.dataset.heading.split(",").map(Number);e.engine().move(X,O,0,.27)});function k(){let[L,A]=a.values();return A?[(L[0]+A[0])/2,(L[1]+A[1])/2,Math.hypot(L[0]-A[0],L[1]-A[1])]:[...L,0]}function V(L){let A=e.engine();if(!A||!e.isActive()||a.size||!e.hover()||A.isBusy()){m();return}if(A.mode.walk||A.cursor.d<35){m();return}let X=A.pick(...L);if(!r[X]){m();return}s.textContent=r[X].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(L[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,L[1]-40)+"px",i.classList.add("sp-point"),A.mode.hover!==X&&A.style({hover:X})}f("contextmenu",L=>L.preventDefault()),f("pointerdown",L=>{e.engine()&&(i.focus({preventScroll:!0}),m(),e.contact(),(L.button===0||L.button===1||L.button===2)&&i.setPointerCapture(L.pointerId),a.size?(p=!0,clearTimeout(h),g=null):(c=t(i,L),p=L.button!==0,u=L.target.closest(".sp-label")?.dataset.place||""),a.set(L.pointerId,t(i,L)))}),i.addEventListener("pointermove",L=>{let A=e.engine();if(!A)return;if(!a.has(L.pointerId)){if(L.pointerType==="touch"||a.size)return;let Y=t(i,L);clearTimeout(d),d=setTimeout(()=>V(Y),126);return}let X=k();a.set(L.pointerId,t(i,L));let O=k();!p&&Math.hypot(O[0]-c[0],O[1]-c[1])<4||(clearTimeout(h),g=null,p=!0,i.classList.add("sp-drag"),(!A.mode.grounded||a.size===1)&&A.drag(O[0]-X[0],O[1]-X[1],a.size>1||L.shiftKey||!!(L.buttons&6)),X[2]>0&&O[2]>0&&A.zoom(n(X[2]/O[2],.47,2.12),X[0],X[1]))});function B(L){if(!(!a.delete(L.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!p&&L.type==="pointerup")){let[A,X]=c,O=performance.now();if(u){let Y=u;u="",e.place(Y);return}if(e.special(A,X))return;if(g&&O-g.then<=318&&Math.hypot(A-g.x,X-g.y)<17){clearTimeout(h),g=null,e.focus(A,X);return}clearTimeout(h),g={x:A,y:X,then:O},h=setTimeout(()=>{if(e.isActive()){if(!a.size&&!e.engine().mode.grounded){let Y=e.engine().pick(A,X);Y&&e.choose(Y)}g=null}},291)}}for(let L of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(L,B);return i.addEventListener("pointerleave",m),f("wheel",L=>{let A=e.engine();if(!A||L.metaKey)return;L.preventDefault(),m(),clearTimeout(h),g=null;let X=L.deltaMode===1?.045:L.deltaMode===2?.319:L.ctrlKey?.0091:.00199;A.zoom(Math.exp(n(L.deltaY*X,-.392,.392)),...t(i,L))},{passive:!1}),i.addEventListener("keydown",L=>{let A=e.engine();if(!A||L.ctrlKey||L.altKey||L.metaKey||L.isComposing)return;let X={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(l.has(L.code)){o.has(L.code)||(o.size||T||R?M(v(L)):w=v(L),o.add(L.code),A.request()),L.key!=="Shift"&&L.preventDefault();return}if(X[L.key])A.drag(...X[L.key],L.shiftKey);else if(L.key==="Home")e.home();else if(["+","="].includes(L.key))A.zoom(.776);else if(L.key==="-")A.zoom(1.289);else if(L.key==="Enter"){let O=i.clientWidth/2,Y=i.clientHeight/2;!e.special(O,Y)&&!e.door()&&e.focus(O,Y)}else return;L.preventDefault()}),window.addEventListener("keyup",L=>{o.has(L.code)&&(M(v(L)),o.delete(L.code))}),window.addEventListener("blur",y),window.addEventListener("pagehide",y),document.addEventListener("visibilitychange",()=>{document.hidden&&y()}),i.addEventListener("blur",()=>{o.clear(),D()}),{step:b,reset:y,resetHover:m}}var ws=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),vo=i=>String(i).padStart(3,"0"),Hi=i=>globalThis.CAMPUS?.files?.["thumb/"+vo(i)+".jpg"]||"\u5BFC\u89C8\u8D44\u6E90/thumb/"+vo(i)+".jpg";function Fu(i,e,t,n,s,r){let a=e.places,o=e.views,l=new Set(e.routes.find(O=>O.id==="inside").views),c=new Set(e.routes.find(O=>O.id==="blue").views),u=[26,523,144,519,414,529,520,517,433,527,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],p=[...new Set([...u,...e.routes[0].views])].filter(O=>o[O]),d=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(O=>e.routes.find(Y=>Y.id===O)).filter(Boolean),h=Object.values(o),g=h.map(O=>O.id),_=[{name:"\u63A8\u8350",id:"top",views:p},...d,{name:"\u5168\u90E8",id:"all",views:g}],m=Object.values(a).filter(O=>O.id!=="overview").map(O=>({p:O,t:ws([O.name,O.tag,O.alias,O.reg].join(" ")),n:ws(O.name)})),y=h.map(O=>({v:O,t:ws(O.title),n:ws(a[O.site]?.name),k:ws(a[O.site]?.alias)})),w=document.createElement("dialog");w.id="spViews",w.setAttribute("aria-labelledby","spViewTitle"),w.innerHTML=`
    <div class="sp-view-head">
      <div><p class="sp-eyebrow">\u4E09\u7EF4\u6C99\u76D8</p><h2 id="spViewTitle">\u9009\u62E9\u89C6\u89D2</h2></div>
      <label class="sp-find">${n("search")}<input type="search" placeholder="\u641C\u7D22\u5730\u70B9\u3001\u573A\u666F\u6216\u7F16\u53F7" aria-label="\u641C\u7D22\u5730\u70B9\u3001\u573A\u666F\u6216\u673A\u4F4D\u7F16\u53F7" autocomplete="off" spellcheck="false" maxlength="54"></label>
      <button type="button" class="icon" data-popup="cancel" title="\u5173\u95ED" aria-label="\u5173\u95ED\u89C6\u89D2\u5217\u8868">${n("x")}</button>
    </div>
    <div id="spCategories" role="group" aria-label="\u89C6\u89D2\u5206\u7C7B"></div>
    <div class="sp-sums"><span id="spTotal" role="status"></span><span>\u9009\u4E2D\u540E\u53EF\u81EA\u7531\u8F6C\u52A8\u3001\u7F29\u653E</span></div>
    <div id="spScroll" tabindex="0" role="region" aria-label="\u53EF\u8FDB\u5165\u7684\u573A\u666F">
      <div id="spSpots"></div><div id="spThumbs"></div>
      <div id="spMoreWrap"><button type="button" class="action secondary" data-popup="more">\u66F4\u591A\u89C6\u89D2 ${n("down")}</button></div>
    </div>`,i.append(w);let v=O=>w.querySelector(O),b=v("input"),M=v("#spCategories"),x=v("#spSpots"),S=v("#spThumbs"),N=v("#spMoreWrap"),P=v("#spScroll"),T=[],R,D=[],C=0,k=0;function V(){let O=T.slice(C,C+24),Y=O.map(j=>{let z=o[j],Q=j>=529&&j<=536?"\u7B79\u5EFA\u65B9\u6848":j===38?"\u4FEE\u7F2E\u524D":j===100?"\u4E34\u65F6\u5C55\u9648":c.has(j)?"\u66AE\u8272":l.has(j)?"\u5BA4\u5185":z.sun?.[1]?"\u659C\u9633":z.ortho?"\u9E1F\u77B0":"";return`<button type="button" class="sp-thumb" data-view="${j}"${j===k?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${Hi(j)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${vo(j)}</span>${Q?'<span class="sp-vtype">'+Q+"</span>":""}</span>
       <span class="sp-vtitle">${t(z.title)}</span>
      </button>`}).join("");S.insertAdjacentHTML("beforeend",Y),C+=O.length,N.hidden=C>=T.length}function B(){let O=b.value.trim(),Y=ws(O)||O,j=/^\d+$/.test(Y),z=[];for(let se of M.children)se.setAttribute("aria-pressed",String(!Y&&se.dataset.id===R.id));if(Y){let se=({v:ce,t:J,n:xe,k:Re})=>j&&+Y===ce.id?80:J.includes(Y)?25:xe.includes(Y)?14:Re.includes(Y)?4:j&&vo(ce.id).includes(Y)?2:0;z=m.filter(ce=>ce.t.includes(Y)).sort((ce,J)=>+J.n.includes(Y)-+ce.n.includes(Y)).slice(0,10).map(ce=>ce.p),T=y.map(ce=>[se(ce),ce.v.id]).filter(([ce])=>ce).sort((ce,J)=>J[0]-ce[0]).map(ce=>ce[1])}else T=R.views;let Q=`${Y?"\u641C\u7D22\u7ED3\u679C":R.name} \xB7 ${T.length} \u4E2A\u89C6\u89D2`;v("#spTotal").textContent=Q,x.innerHTML=z.map(se=>`<button type="button" data-go="${se.id}">${n("pin")}${t(se.name)}</button>`).join(""),x.hidden=!z.length,!T.length&&!z.length&&(x.hidden=!1,x.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),S.replaceChildren(),C=0,V(),P.scrollTop=0}function L(O="",Y="",j=0){if(k=j,D=_.slice(),Y&&a[Y]){let z=a[Y],Q=z.views.length?z.views:z.near;Q.length&&D.unshift({name:(z.tag||z.name)+(z.views.length?"":"\u5468\u8FB9"),id:"site",views:Q})}R=D.find(z=>z.id===O)||D[0],M.innerHTML=D.map(z=>`<button type="button" data-id="${t(z.id)}">${t(z.name)}</button>`).join(""),b.value="",B(),w.open||w.showModal(),M.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||O==="search"?b.focus():v("[data-popup=cancel]").focus()}function A(){w.open&&w.close()}let X=O=>{A(),s(O)};return w.addEventListener("click",O=>{if(O.target===w){let z=w.getBoundingClientRect();(O.clientX<z.left||O.clientX>z.right||O.clientY<z.top||O.clientY>z.bottom)&&A();return}let Y=O.target.closest("button");if(!Y)return;let j=Y.dataset;if(j.popup==="cancel"){A();return}if(j.popup==="more"){let z=C;V(),S.children[z]?.focus({preventScroll:!0}),S.children[z]?.scrollIntoView({block:"nearest"});return}if(j.view){X(+j.view);return}if(j.go){A(),r(j.go);return}j.id&&(R=D.find(z=>z.id===j.id)),b.value="",B(),j.id||b.focus()}),b.addEventListener("input",B),b.addEventListener("keydown",O=>{if(!O.isComposing){if(O.key==="Escape"){O.preventDefault(),O.stopPropagation(),A();return}O.key==="Enter"&&(T.length?X(T[0]):x.querySelector("button")?.click()),O.key==="ArrowDown"&&(O.preventDefault(),(x.querySelector("button")||S.querySelector("button"))?.focus())}}),{open:L,close:A,inside:l,blue:c,el:w}}var Ou=(i,e,t)=>Math.max(e,Math.min(t,i)),Bu=2*Math.PI,yo=i=>i-Math.round(i/Bu)*Bu;function Ql(i,e=!1){let t=e?[...i.points].reverse():i.points,n=[],s=[0];for(let u=1;u<t.length;u++){let[p,d,h]=t[u-1],g=t[u][0]-p,_=t[u][1]-d,f=t[u][2]-h,m=Math.hypot(g,_);if(m<1e-4)throw Error("\u91CD\u590D\u8DEF\u5F84\u70B9 "+i.id);n.push({x:p,y:d,z:h,dx:g,dy:_,dz:f,len:m,off:s[u-1],az:Math.atan2(-g,_)}),s.push(s[u-1]+m)}let r=i.stops.map(u=>({...u,i:e?t.length-1-u.i:u.i})).sort((u,p)=>u.i-p.i);for(let u of r)u.at=s[u.i];let a=i.turns.map(u=>e?{i:t.length-1-u.i,degrees:-u.degrees}:u).filter(u=>Math.abs(u.degrees)>=25).map(u=>({...u,at:s[u.i]})).sort((u,p)=>u.at-p.at),o=s.at(-1);function l(u){u=Ou(u,0,o);let p=n.findIndex(g=>g.off+g.len>u);p<0&&(p=n.length-1);let d=n[p],h=(u-d.off)/d.len;return{x:d.x+h*d.dx,y:d.y+h*d.dy,z:d.z+h*d.dz,az:d.az,i:p,s:u}}function c(u,p,d,h=null){let g=1/0,_=0,f=0;for(let m of n){let y=u-m.x,w=p-m.y,v=d-m.z,b=Ou((y*m.dx+w*m.dy)/(m.len*m.len),0,1),M=y-b*m.dx,x=w-b*m.dy,S=v-b*m.dz,N=m.off+b*m.len,P=M*M+x*x+2.6*S*S,T=h===null?0:Math.min(1.5,Math.abs(N-h)*.053),R=P+T*T;R<g&&(g=R,_=N,f=Math.hypot(M,x))}return{...l(_),away:f}}return{id:i.id,name:i.name,key:i.key,inside:i.inside,backward:e,pts:t,stops:r,at:s,segments:n,turns:a,length:o,sample:l,nearest:c}}var zu=(i,e,t)=>Math.min(t,Math.max(e,i));function _o(i,e){let t=i.sample(e-.26),n=i.sample(e+.83),s=n.x-t.x,r=n.y-t.y,a=Math.hypot(s,r)<.2?i.sample(e).az:Math.atan2(-s,r),o=zu(.063-Math.atan2(n.z-t.z,Math.hypot(s,r))*.55,-.3,.38);return{az:a,tilt:o}}function ec(i,e){if(!e.lookAt)return _o(i,e.at);let[t,n,s]=i.pts[e.i],[r,a,o]=e.lookAt;return{az:Math.atan2(t-r,a-n),tilt:Math.atan2(s+ln-o,Math.hypot(r-t,a-n))}}function ku(i,e,t){let n=e.z-ln,s=i.nearest(e.x,e.y,n,t),r=s.away>.56||Math.abs(n-s.z)>.62,a=i.stops.findIndex(l=>l.at>s.s+.31);a<0&&(a=i.stops.length);let o=Math.max(0,a-1);return{...s,off:r,next:a,last:o}}function Vu(i,e,t,n){let s=t,r=Math.min(n,i.length),a=i.stops.find(l=>l.lookAt&&Math.abs(l.at-r)<1e-6),o=a&&ec(i,a);return{get position(){return s},step(l){let c=Math.min(l,.16)*mo,u=s>r-1e-6,p=u&&o?o:_o(i,s),d=e.cursor,h=yo(p.az-d.az);if(e.aimAt(d.az+zu(h*(1-Math.exp(-8*l)),-l*2.85,l*2.85),d.tilt+(p.tilt-d.tilt)*(1-Math.exp(-5*l))),o&&u)return Math.abs(h)>.002||Math.abs(o.tilt-d.tilt)>.002?"moving":(e.aimAt(o.az,o.tilt),"arrived");if(Math.abs(h)>1.08)return"moving";for(;c>2e-5&&r-s>1e-7;){let g=i.sample(s),_=Math.min(s+Math.min(c,.058),i.at[g.i+1],r),f=i.sample(_),m=e.eyeOf(),y=f.x-m.x,w=f.y-m.y,v=Math.hypot(y,w);if(v>1)return"blocked";if(v>2e-5){let b=Math.min(c,v,.062),M=Math.cos(d.az),x=Math.sin(d.az);e.move((M*y+x*w)/v,(M*w-x*y)/v,0,b/mo);let S=e.eyeOf();if(Math.hypot(S.x-m.x,S.y-m.y)<b*.35)return"blocked";if(c-=b,Math.hypot(S.x-f.x,S.y-f.y)<1e-5)s=_;else if(v>b+1e-6)s+=(_-s)*b/v;else return"blocked"}else s=_}return!o&&s>r-1e-6?"arrived":"moving"}}}var Gu={library:[[20.007,1.242],[20.396,1.383],[20.784,1.525],[21.173,1.667],[21.561,1.808],[21.95,1.95],[22.338,2.092],[22.727,2.233],[23.115,2.375],[23.504,2.517],[23.892,2.658],[24.281,2.8],[24.669,2.942],[25.058,3.084],[25.447,3.225],[25.835,3.367],[26.224,3.509],[26.612,3.65],[27.001,3.792],[27.389,3.934],[27.778,4.075],[28.166,4.217],[28.555,4.359],[28.943,4.5],[29.332,4.642],[29.72,4.784],[30.109,4.926],[30.497,5.067],[30.886,5.209],[31.274,5.351],[31.663,5.492],[32.051,5.634],[37.539,5.776],[37.928,5.917],[38.317,6.059],[38.707,6.201],[39.096,6.343],[39.485,6.484],[39.875,6.626],[40.264,6.768],[40.653,6.909],[41.042,7.051],[41.432,7.193],[41.821,7.329],[42.21,7.471],[42.6,7.613],[42.989,7.754],[43.378,7.896],[43.768,8.038],[44.101,8.179],[44.49,8.321],[44.88,8.463],[45.269,8.604],[45.658,8.746],[46.048,8.893],[46.437,9.034],[46.826,9.176],[47.216,9.318],[47.605,9.459],[47.994,9.601],[48.383,9.743],[48.773,9.885],[49.162,10.026],[49.551,10.168],[53.818,10.31],[54.208,10.451],[54.597,10.593],[54.986,10.735],[55.375,10.871],[55.765,11.013],[56.154,11.155],[56.543,11.296],[56.933,11.438],[57.322,11.58],[57.655,11.722],[58.045,11.863],[58.434,12.005],[58.823,12.147],[59.213,12.288],[59.602,12.435],[59.991,12.577],[60.38,12.718],[60.77,12.86],[61.159,13.002],[61.548,13.144],[61.938,13.285],[62.327,13.427],[62.716,13.569],[63.105,13.71],[63.495,13.852],[63.884,13.994],[64.273,14.135],[64.663,14.277],[65.052,14.419],[65.441,14.56],[65.83,14.702]],spiral:[[14.19,.367],[14.514,.537],[14.837,.715],[15.159,.899],[15.48,1.076],[15.856,1.246],[16.177,1.423],[16.498,1.607],[16.82,1.784],[17.195,1.955],[17.516,2.132],[17.838,2.316],[18.159,2.493],[18.534,2.663],[18.856,2.841],[19.177,3.025],[19.499,3.202],[19.874,3.372],[20.195,3.549],[20.517,3.733],[20.838,3.91],[21.159,4.088],[21.535,4.258],[21.856,4.435],[22.177,4.619],[22.499,4.796],[22.874,4.967],[23.195,5.144],[23.517,5.328],[23.838,5.505],[24.213,5.675],[24.535,5.852],[24.856,6.037],[25.178,6.214],[25.553,6.384],[25.874,6.561],[26.196,6.745],[26.517,6.922],[26.892,7.093],[27.214,7.27],[27.535,7.454],[27.856,7.631],[28.231,7.801],[28.553,7.978],[28.874,8.156],[29.196,8.34],[29.517,8.517],[29.892,8.687],[30.214,8.864],[30.535,9.048],[30.857,9.226],[31.232,9.396],[31.553,9.573],[31.875,9.757],[32.196,9.934],[32.571,10.104],[32.893,10.281],[33.214,10.466],[33.535,10.643],[33.91,10.813],[34.232,10.99],[34.553,11.174],[34.875,11.352],[35.25,11.522],[35.571,11.699],[35.893,11.876],[36.214,12.06],[36.536,12.237],[36.911,12.407],[37.232,12.585],[37.554,12.769],[37.875,12.946]],theatre:[[17.447,.388],[17.886,.578],[18.271,.768],[18.71,.958],[19.149,1.148],[19.533,1.338],[19.972,1.528],[20.41,1.718],[20.794,1.908],[21.232,2.098],[22.771,2.273],[23.048,2.448],[23.325,2.623],[23.601,2.798],[23.933,2.973],[24.21,3.148],[24.487,3.323],[24.763,3.498],[25.04,3.673],[25.317,3.848],[25.649,4.023],[25.925,4.198]]};var Ts=360,Fn=234,An=i=>+i.toFixed(2),tc=i=>i.toFixed(1).replace(/\.0$/,""),ic=i=>i.map(An).join(","),nc=(i,e,t="")=>`<circle cx="${An(i[0])}" cy="${An(i[1])}" r="${e}" ${t}/>`;function hx(i){let e=Gu[i.id],t=i.pts[0][2],n=i.pts.at(-1)[2],s=Math.abs(n-t),r=f=>42+f/i.length*(Ts-67),a=f=>Fn-36-(f-Math.min(t,n))*(Fn-74)/s,o=(f,m)=>[r(f),a(m)],l=i.stops.map(f=>o(f.at,i.pts[f.i][2])),c="M"+ic(l[0]),u=i.backward?i.pts.at(-1)[2]:t;for(let f=0;f<e.length;f++){let m=i.backward?e.length-f-1:f,[y,w]=e[m];c+="H"+An(r(i.backward?i.length-y:y))+"V"+An(a(i.backward?m?e[m-1][1]:u:w))}c+="H"+r(i.length);let p=c+`V${Fn-36}H42Z`,d=[0,.5,1].map(f=>{let m=Math.min(t,n)+s*f;return`<path d="M42 ${An(a(m))}H${Ts-20}" stroke="#c6d9d9" stroke-dasharray="3 3"/>
      <text x="36" y="${An(a(m))+4}" text-anchor="end">${tc(m-t)}</text>`}).join(""),h=(n>t?"\u5347\u9AD8":"\u4E0B\u964D")+tc(s)+" \u7C73",g=e.length+" \u7EA7\u53F0\u9636 \xB7 "+h,_=`<rect width="100%" height="100%" fill="#eef5f4"/>
    <g fill="#344e5a" font-size="12">
      ${d}<text x="12" y="19">\u76F8\u5BF9\u8D77\u70B9\u9AD8\u5EA6\uFF08\u7C73\uFF09</text>
      <text x="42" y="${Fn-10}">0</text>
      <text x="${Ts-19}" y="${Fn-10}" text-anchor="end">\u6C34\u5E73\u8DDD\u79BB ${tc(i.length)} \u7C73</text>
    </g>
    <path d="${p}" fill="#b9dfd6" fill-opacity=".83"/>`;return{dots:l,d:c,background:_,label:g}}function ux(i,e,t){let n=i.pts.map(M=>M[0]),s=i.pts.map(M=>M[1]),r=Math.min(...n),a=Math.max(...n),o=Math.min(...s),l=Math.max(...s),c=Math.min((Ts-68)/(a-r),(Fn-48)/(l-o)),u=([M,x])=>[Ts*.5+(M-(r+a)*.5)*c,Fn*.5-(x-(o+l)*.5)*c],[p,d]=u(e.eye),h=c*e.ortho,g=h/e.ratio,[_,f]=[p-h*.5,d-g*.5],m=c>1.3?20:c>.54?50:100,y=i.stops.map(M=>u(i.pts[M.i])),w="M"+i.pts.map(M=>ic(u(M))).join("L"),v=An(m*c),b=`<image x="${An(_)}" y="${An(f)}" width="${An(h)}" height="${An(g)}" preserveAspectRatio="none" href="${t}"/>
    <rect width="100%" height="100%" fill="#06263c" opacity=".17"/>
    <g fill="#fff" font-size="12" font-weight="700" style="paint-order:stroke" stroke-width="2.2" stroke="#173645">
      <path d="M333 35l7-22 7 22-7-4Z"/><text x="340" y="50" text-anchor="middle">\u5317</text>
      <text x="14" y="${Fn-21}">${m} \u7C73</text>
    </g>
    <path d="M14 ${Fn-18}v5h${v}v-5" stroke="#173645" stroke-width="5" fill="none"/>
    <path d="M14 ${Fn-18}v5h${v}v-5" stroke="#fff" stroke-width="2.3" fill="none"/>`;return{dots:y,d:w,background:b,label:"\u6B63\u5317\u603B\u5E73\u9762 \xB7 \u6A21\u578B\u5185\u8DEF\u7EBF"}}function Hu(i,e,{V:t,photoURL:n,openImage:s},r){let{dots:a,d:o,background:l,label:c}=e.inside?hx(e):ux(e,t[2],n(2)),u=e.stops.length,p=i.querySelector(".sp-course-figure");p.innerHTML=`<figcaption>${c}</figcaption>
    <svg class="sp-course-plot" viewBox="0 0 ${Ts} ${Fn}" role="img" aria-label="${c}">
      ${l}
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="${o}" stroke="white" stroke-width="${e.inside?5:7}"/>
        <path d="${o}" stroke="#005f53" stroke-width="${e.inside?2:3.7}"/>
      </g>
      <g stroke="#005448" stroke-width="2" fill="white">${a.map((y,w)=>nc(y,w&&w<u-1?3.5:6)).join("")}</g>
      <g class="sp-at-stop">${nc([0,0],9,'fill="#d95a20" stroke="#fff" stroke-width="2.4"')}${nc([0,0],2.8,'fill="#fff"')}</g>
    </svg>
    <button type="button" class="sp-route-photo">
      <img alt="" decoding="async"><span><small></small><strong></strong></span>
    </button>`;let d=p.querySelector(".sp-at-stop"),h=p.querySelector("button"),g;function _(y){if(y===g||!e.stops[y])return;g=y;let w=e.stops[y],v=w.view;d.setAttribute("transform","translate("+ic(a[y])+")"),h.querySelector("img").src=Hi(v),h.querySelector("small").textContent="\u7B2C "+(y+1)+" \u7AD9 \xB7 \u76F8\u5173\u673A\u4F4D "+String(v).padStart(3,"0"),h.querySelector("strong").textContent=w.name,h.title="\u67E5\u770B\u673A\u4F4D "+v+" \xB7 "+t[v].title}h.addEventListener("click",()=>{let y=e.stops[g].view;s(y,"views",t[y].site)});let f=y=>_(+y.target.closest("[data-station]")?.dataset.station),m=i.querySelector(".sp-legs");m.addEventListener("focusin",f),m.addEventListener("pointerover",f),_(r??0)}var Wu=[{id:"avenue",name:"\u5357\u95E8\u7ECF\u5609\u56ED\u5E7F\u573A\u5230\u4EF0\u671B\u661F\u7A7A",key:"entry",inside:!1,length:577.942,points:[[-160.754,-241.308,.14893],[-155.49,-232.172,.14893],[-154.416,-226.216,.14893],[-150.152,-221.968,.14893],[-144.672,-220.097,.14893],[-134.95,-211.818,.14893],[-134.956,-210.625,.14893],[-133.5,-202,.09912],[-132.5,-199.75,.09912],[-129.5,-197.5,.09912],[-120.75,-197.75,.09912],[-114.25,-202.5,.09912],[-113,-204.25,.09912],[-106.75,-219.25,.09912],[-104.5,-219,.09912],[-97,-216.5,.09912],[-91.25,-212.75,.09912],[-87.18,-208.75,.09912],[-81.25,-199.25,.09912],[-78,-192.5,.09912],[-75.75,-184,.09912],[-75.5,-181.75,.09912],[-75.75,-170.25,.09912],[-79.35,-158.35,.09912],[-78.2,-153.1,.09912],[-76,-150.75,.09912],[-76,-150,.09204],[-53.5,-123.25,.09912],[-41.586,-107.414,.09912],[-13.25,-69.75,.09912],[1.03,-35.59,.16406],[12.37,-8.8,.12012],[6,4,.12012],[4.86,4.96,.12012],[6,10.5,.12012],[-1.25,15.25,.12012],[-2.38,15.88,.12012],[33.25,70.25,.09204],[63,114.25,.09204],[62,118,.07202],[63,123,.07202],[66,129,.07202],[72,135,.07202],[81,139,.07202],[93,142,.07202],[110.572,158.134,.07202],[115.92,165.96,.07202],[117.15,167.99,.07202]],stops:[{i:0,name:"\u5357\u95E8\u6821\u540D\u77F3",view:17},{i:5,name:"\u5E7F\u573A\u7EFF\u7BF1\u53E3",view:99},{i:9,name:"\u5609\u56ED\u5E7F\u573A\u5357\u4FA7\u6B65\u9053",view:20},{i:20,name:"\u6D4E\u4EBA\u697C\u4E00\u4FA7\u7684\u5F27\u5F62\u6B65\u9053",view:112},{i:26,name:"\u4E09\u91CD\u95E8\u4E1C\u4FA7",view:111},{i:27,name:"\u4E2D\u592E\u5927\u9053\u5357\u6BB5",view:548},{i:28,name:"\u300A\u5C71\u5F71\u300B\u4FA7\u671B",view:46,lookAt:[-50.27356,-81.61576,1.84]},{i:30,name:"\u4E2D\u592E\u5927\u9053\u53CC\u6865\u4E1C\u6865",view:385},{i:33,name:"\u87E0\u9F99\u5E7F\u573A",view:27},{i:37,name:"\u4E2D\u592E\u5927\u9053\u6797\u836B\u6BB5",view:388},{i:38,name:"\u661F\u5F62\u82B1\u575B\u897F\u4FA7",view:415},{i:45,name:"\u6559\u5B66\u8FDE\u5ECA\u5357\u4FA7",view:414},{i:47,name:"\u4EF0\u671B\u661F\u7A7A\u73AF\u5ECA\u4E0B",view:21}],turns:[{i:2,degrees:-35},{i:5,degrees:50},{i:9,degrees:-39},{i:13,degrees:74},{i:23,degrees:-29},{i:26,degrees:-40},{i:31,degrees:49},{i:33,degrees:-62},{i:34,degrees:68},{i:36,degrees:-94},{i:38,degrees:49},{i:44,degrees:29}]},{id:"library-road",name:"\u4EF0\u671B\u661F\u7A7A\u5230\u5609\u56FE\u4E1C\u95E8",key:"main",inside:!1,length:361.961,points:[[117.15,167.99,.07202],[98.3,147.2,.07202],[89,144.2,.07202],[74.25,148,.09204],[60.25,140.75,.09204],[2,177.75,.12109],[-65.75,224.25,.12109],[-93,237,.16406],[-97,230.75,.16406],[-120.13,244.57,.09204],[-131.5,229.5,.08203],[-142.47,198.57,.08203],[-151.9,204.97,.78003],[-163.812,213.072,1.08496]],stops:[{i:0,name:"\u4EF0\u671B\u661F\u7A7A\u73AF\u5ECA\u4E0B",view:21},{i:2,name:"\u73AF\u5C9B\u5317\u4FA7",view:50},{i:4,name:"\u4E2D\u592E\u5927\u9053\u897F\u53E3",view:415},{i:5,name:"\u5B89\u697C\u897F\u4FA7",view:375},{i:7,name:"\u5609\u4E8C\u8DEF\u6865\u9762",view:49},{i:10,name:"\u5609\u56FE\u4E1C\u4FA7\u5E7F\u573A",view:137},{i:13,name:"\u5609\u56FE\u4E1C\u95E8",view:137}],turns:[{i:1,degrees:-30},{i:3,degrees:42},{i:4,degrees:-60},{i:7,degrees:82},{i:8,degrees:-88},{i:9,degrees:84},{i:11,degrees:-105}]},{id:"butterfly",name:"\u5C0F\u5434\u5858\u6728\u6808\u9053\u4E0E\u8774\u8776\u6865",key:"bridge",inside:!1,length:139.901,points:[[-351.3,-47.5,.18188],[-329.1,-25.85,.18188],[-313.2,-9.4,.20605],[-303,3,.20605],[-282.78,27.82,.20605],[-282.25,30.75,.12109],[-279.25,33.41,.07202],[-266.947,24.02095,1.05542],[-254.64,14.63,.07202]],stops:[{i:0,name:"\u4E34\u6C34\u6728\u6808\u9053\u5357\u7AEF",view:19},{i:2,name:"\u5C0F\u5434\u5858\u4E34\u6C34\u6B65\u9053",view:26},{i:6,name:"\u8774\u8776\u6865\u897F\u580D",view:231},{i:7,name:"\u53CC\u62F1\u4E4B\u95F4",view:403},{i:8,name:"\u8774\u8776\u6865\u4E1C\u580D",view:238}],turns:[{i:5,degrees:-38},{i:6,degrees:-79}]},{id:"library",name:"\u5609\u56FE\u5171\u4EAB\u5927\u5385\u5230\u56DB\u5C42\u5E73\u53F0",key:"0",inside:!0,length:67.582,points:[[-167.658,215.685,1.09912],[-176.9639,232.1004,1.09497],[-189.312,240.492,5.62988],[-187.945,242.504,5.62988],[-175.986,234.376,10.16406],[-177.353,232.365,10.16406],[-189.312,240.492,14.698]],stops:[{i:0,name:"\u5609\u56FE\u4E1C\u95E8\u5185",view:138},{i:1,name:"\u4E00\u5C42\u697C\u68AF\u53E3",view:138},{i:2,name:"\u4E8C\u5C42\u5E73\u53F0",view:139},{i:4,name:"\u4E09\u5C42\u5E73\u53F0",view:139},{i:6,name:"\u56DB\u5C42\u5E73\u53F0",view:139}],turns:[{i:1,degrees:26},{i:2,degrees:-90},{i:3,degrees:-90},{i:4,degrees:-90},{i:5,degrees:-90}]},{id:"spiral",name:"\u590D\u697C\u897F\u95E8\u4E0E\u87BA\u65CB\u697C\u68AF",key:"13",inside:!0,length:38.063,points:[[135.1708,119.4705,.19995],[134.4474,117.0366,.19995],[138.5369,114.108,.18311],[141.25284,116.1808,.18311],[138.9737,117.8073,.19995],[138.05204,118.46501,.7146],[137.73079,118.4765,.8916],[137.41681,118.4076,1.06885],[137.1299,118.26264,1.24609],[136.88815,118.05077,1.4231],[136.70681,117.78535,1.60742],[136.59732,117.48312,1.78442],[136.56658,117.16314,1.77759],[136.61653,116.84559,1.95459],[136.74403,116.5505,2.13184],[136.94102,116.29648,2.30908],[137.19509,116.09956,2.48608],[137.49022,115.97214,2.66333],[137.80778,115.92227,2.84058],[138.12775,115.95309,3.01758],[138.42995,116.06267,3.19482],[138.69533,116.24408,3.37207],[138.90713,116.48588,3.54907],[139.05202,116.77283,3.72632],[139.12084,117.08683,3.90356],[139.10925,117.40808,4.08057],[139.018,117.71631,4.25781],[138.85283,117.99208,4.43506],[138.62416,118.218,4.61206],[138.34641,118.37983,4.78931],[138.0371,118.46735,4.96655],[137.71574,118.47505,5.14355],[137.40259,118.40245,5.3208],[137.11741,118.25411,5.49805],[136.87818,118.03939,5.67505],[136.69999,117.77185,5.85229],[136.59408,117.46834,6.03662],[136.56713,117.14802,6.21362],[136.62083,116.83109,6.20679],[136.7518,116.53752,6.38379],[136.95178,116.28585,6.56104],[137.20816,116.09194,6.73828],[137.50477,115.96802,6.91528],[137.8229,115.92191,7.09253],[138.14249,115.95651,7.26978],[138.44337,116.06965,7.44678],[138.70658,116.25418,7.62402],[138.91552,116.49847,7.80127],[139.057,116.78711,7.97827],[139.1221,117.10191,8.15552],[139.10673,117.42299,8.33276],[139.01184,117.73012,8.50977],[138.84342,118.00392,8.68701],[138.61209,118.22713,8.86426],[138.33245,118.38566,9.04126],[138.02213,118.46952,9.21851],[137.7007,118.47343,9.39575],[137.38843,118.39712,9.57275],[137.10503,118.24542,9.75],[136.86835,118.0279,9.92725],[136.69334,117.75827,10.10425],[136.59102,117.45353,10.28149],[136.56785,117.13291,10.46558],[136.62529,116.81663,10.64282],[136.75973,116.52464,10.63574],[136.96267,116.27535,10.81299],[137.22132,116.08448,10.99023],[137.51937,115.96408,11.16724],[137.83803,115.92172,11.34448],[138.15718,115.9601,11.52173],[138.45671,116.07678,11.69873],[138.71772,116.26441,11.87598],[138.92375,116.51116,12.05322],[139.06181,116.80145,12.23022],[139.12319,117.11699,12.40747],[139.10402,117.43787,12.58472],[139.00551,117.74386,12.76172],[138.83387,118.01565,12.93896]],stops:[{i:0,name:"\u590D\u697C\u897F\u95E8\u5185",view:132},{i:2,name:"\u82B1\u575B\u5916\u4FA7",view:132},{i:3,name:"\u697C\u68AF\u524D\u5385",view:129},{i:4,name:"\u87BA\u65CB\u68AF\u8D77\u6B65\u5904",view:129},{i:77,name:"\u87BA\u65CB\u68AF\u4E0A\u7AEF\u5E73\u53F0",view:129}],turns:[{i:1,degrees:71},{i:2,degrees:73},{i:3,degrees:107},{i:5,degrees:33}]},{id:"theatre",name:"\u60DF\u65B0\u9986 X \u5A92\u4F53\u5B9E\u9A8C\u5BA4 \xB7 \u821E\u53F0\u81F3\u63A7\u5236\u5BA4\uFF08\u7B79\u5EFA\u63A8\u6F14\uFF09",key:"21",inside:!0,length:31.021,points:[[-375.58661,84.25876,.198],[-372.50952,89.32574,.198],[-371.68002,90.24366,.198],[-372.11044,96.35576,.198],[-371.25187,97.54688,.198],[-371.26608,99.54683,.198],[-371.28596,102.34676,1.33789],[-371.30542,105.08669,2.0979],[-375.45532,105.05722,4.21094],[-379.70521,105.02704,4.21094],[-379.70294,104.70703,4.21094]],stops:[{i:0,name:"\u821E\u53F0\u8FB9",view:529},{i:1,name:"\u94A2\u7434\u4E0E\u7434\u51F3",view:533},{i:3,name:"\u770B\u53F0\u4FA7\u5ECA",view:535},{i:5,name:"\u770B\u53F0\u697C\u68AF\u8D77\u70B9",view:535},{i:7,name:"\u770B\u53F0\u540E\u6392\u5E73\u53F0",view:531},{i:10,name:"\u63A7\u5236\u5BA4\u957F\u7A97",view:534}],turns:[{i:3,degrees:-40},{i:4,degrees:36},{i:7,degrees:90},{i:9,degrees:90}]},{id:"youyuan",name:"\u4ECE\u53CB\u56ED\u7ECF\u6EE1\u5929\u661F\u5E7F\u573A\u5230\u540C\u6D4E\u90AE\u5C40",key:"55",inside:!1,length:276.672,points:[[395.1548,145.2593,.17993],[392.82138,150.24451,.14697],[385.88333,151.70348,.09204],[386,154.75,.12109],[360.75,173.5,.09912],[360.75,178,.09912],[329.7907,197.1996,.14549],[327,198.5,.12756],[326.25,199.75,.16406],[334.75,215.5,.14795],[334.5,216.25,.07202],[329,221.75,.07202],[328.75,224,.12109],[320.75,229.75,.09912],[324.25,239.5,.09912],[336.25,259,.09912],[336.75,260.5,.09912],[336.75,261.25,.09912],[329.95,267.25,.09912],[335.6,272.13,.08203],[340,284,.09204],[339.25,285.75,.12109],[339.1,288.15,.12109],[343.45871,301.66071,.13403],[313,293.54999,.09912],[291.39999,293.10001,.09912],[286.14541,295.38343,.09912],[285.74578,292.0159,.09912]],stops:[{i:0,name:"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",view:317},{i:2,name:"\u516B\u683C\u7A97\u4E0E\u659C\u6A90",view:523},{i:6,name:"\u68A6\u60F3\u5609\u56ED\u5165\u53E3",view:348},{i:9,name:"\u516D\u53F7\u697C\u7A7F\u5802\u5317\u53E3",view:348},{i:13,name:"\u53CB\u56ED\u4E8C\u53F7\u697C\u8DEF\u53E3",view:315},{i:18,name:"\u5609\u5B9E\u751F\u6D3B\u8857\u5357\u6392",view:36},{i:23,name:"\u6EE1\u5929\u661F\u5E7F\u573A",view:405},{i:25,name:"\u5609\u5B9E\u65B0\u5929\u5730",view:36},{i:26,name:"\u540C\u6D4E\u90AE\u5C40\u6B63\u9762",view:39,lookAt:[286.7071,288.02484,2.11765]},{i:27,name:"\u90AE\u5C40\u5ECA\u4E0B\u5165\u53E3",view:554,lookAt:[286.1524,287.96123,1.92]}],turns:[{i:2,degrees:-80},{i:5,degrees:58},{i:8,degrees:-59},{i:9,degrees:47},{i:13,degrees:-74},{i:17,degrees:49},{i:18,degrees:-98},{i:23,degrees:123},{i:25,degrees:-25},{i:26,degrees:107}]},{id:"jishi",name:"\u4E2D\u592E\u5927\u9053\u3001\u6D4E\u4E8B\u697C\u4E0E\u542F\u540E\u95E8",key:"6",inside:!1,length:282.856,points:[[-41.586,-107.414,.09912],[-53.5,-123.25,.09912],[-64,-137.75,.09912],[-65.85,-141.05,.09912],[-63.75,-146.75,.12109],[-68.25,-155.75,.12109],[-64.5,-162.5,.09204],[-54.84,-177,.09204],[-46.84,-192,.09204],[-42.25,-207.25,.09204],[-40.25,-226,.09912],[-39.5,-241.45,.09204],[-38.25,-242.75,.125],[-38.5,-245,.12109],[-38.8,-245.55,.125],[-40.5,-254.75,.12109],[-42.5,-263.25,.12109],[-44.2,-266,.125],[-32.5,-266,.09204],[-35.83,-278.4,.09912],[-26.75,-276.5,.15503],[-24,-274.75,.15503],[-20.2,-269.95,.15503],[-16.5,-263,.09912],[-16,-251,.08203],[-7.75,-248,.09912],[-4.25,-242.25,.09912],[-4,-241,.09912],[-4,-229,.09912],[10.9,-227.91,.09912]],stops:[{i:0,name:"\u4E2D\u592E\u5927\u9053\u5357\u6BB5\u770B\u300A\u5C71\u5F71\u300B",view:46,lookAt:[-50.27356,-81.61576,1.84]},{i:5,name:"\u56DE\u671B\u6C34\u4E2D\u4E09\u91CD\u95E8",view:519,lookAt:[-91.04875,-147.6248,2.51]},{i:7,name:"\u6D4E\u4EBA\u697C\u95E8\u5385",view:112,lookAt:[-29.12,-154.941,9.61]},{i:10,name:"\u5609\u56ED\u8DEF\u8FDC\u671B\u542F\u540E\u95E8",view:107,lookAt:[3.12,-228.61,11.137]},{i:17,name:"\u6D4E\u4E8B\u697C\u897F\u7ACB\u9762",view:537,lookAt:[-13.02897,-268.60916,8.64547]},{i:18,name:"\u8F6F\u4EF6\u5B66\u9662\u9662\u540D\u77F3",view:538,lookAt:[-26.61824,-263.21449,.93762]},{i:21,name:"\u73BB\u7483\u96E8\u68DA",view:539,lookAt:[-13.16552,-277.71014,3.716]},{i:22,name:"\u7070\u7816\u5899\u4E0A\u7684\u697C\u540D",view:540,lookAt:[-13.45692,-268.28388,12.516]},{i:24,name:"\u6D4E\u4E8B\u697C\u95E8\u5ECA\u8FDE\u6865",view:543,lookAt:[-2.34169,-254.05847,8.03]},{i:25,name:"\u6D4E\u4E8B\u697C\u4E00\u4FA7\u4EF0\u671B\u542F\u540E\u95E8",view:544,lookAt:[3.2,-227.6,24.73]},{i:29,name:"\u542F\u540E\u95E8\u4E1C\u4FA7\u7684 I \u2665 TJ",view:40,lookAt:[24.82,-227.825,1.53]}],turns:[{i:3,degrees:50},{i:4,degrees:-47},{i:5,degrees:56},{i:11,degrees:41},{i:12,degrees:-50},{i:17,degrees:122},{i:18,degrees:-105},{i:19,degrees:117},{i:23,degrees:26},{i:24,degrees:-68},{i:25,degrees:39},{i:28,degrees:-86}]},{id:"west-courts",name:"\u4ECE\u81F4\u81FB\u697C\u5230\u5B81\u8FDC\u9986\u9662\u95E8",key:"27",inside:!1,length:288.049,points:[[-343.21,388.883,.26709],[-333.291,388.483,.12793],[-328.75,387.25,.12793],[-324,393,.12793],[-317,416,.08203],[-315,425,.08203],[-353.157,448.411,.09497],[-343,462.5,.08691],[-341.5,462,.08203],[-339.5,461.3,.08203],[-326.5,456,.08203],[-316.145,445.22,.09204],[-290.39,429.72,.09204],[-288.5,428.9,.09204],[-287.25,429.5,.09204],[-280,440.25,.12109],[-270.75,440,.12109],[-266.89,446,.09204],[-260.74,457,.09204],[-258.5,460.5,.09204],[-266,466,.09204],[-264.766,479.42,.11792],[-267.281,485.223,.11792],[-263.0433,487.7516,.11792],[-261.9171,489.617,.12793],[-271.4538,495.3746,.5874],[-276.791,485.868,.5874]],stops:[{i:0,name:"\u81F4\u81FB\u697C\u95E8\u5385\u5916",view:502,lookAt:[-344.6,389.75,2.47]},{i:1,name:"\u81F4\u81FB\u697C\u95E8\u724C",view:505,lookAt:[-335.22559,397.38559,3.18]},{i:3,name:"\u56DE\u770B\u81F4\u81FB\u697C\u5165\u53E3",view:516,lookAt:[-342.09389,390.07407,4.297]},{i:5,name:"\u5B81\u8FDC\u9986\u6311\u6A90",view:187,lookAt:[-310.50604,459.51929,9.636]},{i:6,name:"\u4E09\u5EA7\u6559\u5B66\u5355\u5143",view:481,lookAt:[-340.93192,468.41715,3.5743]},{i:9,name:"\u5B81\u8FDC\u9986\u5357\u7FFC\u7A84\u7A97",view:487,lookAt:[-338.01583,466.97697,7.564]},{i:15,name:"\u5B81\u8FDC\u9986\u5357\u4FA7\u8FDC\u671B",view:498,lookAt:[-276.2765,487.14477,6.981]},{i:18,name:"\u9662\u524D\u7684 I \u2665 CAEE",view:484,lookAt:[-270.1796,460.3573,.886]},{i:20,name:"\u6C7D\u8F66\u4E0E\u80FD\u6E90\u5B66\u9662\u9662\u540D",view:499,lookAt:[-275.3767,487.1774,6.91]},{i:21,name:"\u96E8\u68DA\u4E0B\u7684\u5165\u53E3",view:483,lookAt:[-276.266,485.807,5.814]},{i:22,name:"\u5B81\u8FDC\u9986\u95E8\u724C\u4E0E\u5761\u9053",view:486,lookAt:[-271.58126,494.55797,3.148]},{i:26,name:"\u5B81\u8FDC\u9986\u95E8\u5385\u5916",view:499,lookAt:[-278.215,486.496,3.545]}],turns:[{i:2,degrees:66},{i:5,degrees:71},{i:6,degrees:-94},{i:7,degrees:-73},{i:13,degrees:49},{i:14,degrees:30},{i:15,degrees:-58},{i:16,degrees:59},{i:19,degrees:86},{i:20,degrees:-59},{i:21,degrees:29},{i:22,degrees:-83},{i:23,degrees:28},{i:24,degrees:90},{i:25,degrees:92}]}];var fr=Wu.flatMap(i=>[Ql(i),Ql(i,!0)]),pr=(i,e)=>"r-"+i.id+"-"+(i.backward?"b":"f")+(e+1);function rc(i){let e=/^r-([a-z-]+)-([bf])([1-9]\d?)$/.exec(i);if(!e)return null;let t=fr.find(s=>s.id===e[1]&&s.backward===(e[2]==="b")),n=Number(e[3])-1;return t?.stops[n]?{route:t,i:n}:null}var ac=i=>fr.find(e=>i.id===e.id&&i.backward!==e.backward),dx={avenue:521,"library-road":414,butterfly:26,library:139,spiral:129,theatre:529,youyuan:523,jishi:538,"west-courts":499},sc=i=>i>=100?Math.round(i)+" \u7C73":i.toFixed(1)+" \u7C73";function Xu(i,{H:e,ic:t,go:n,V:s,photoURL:r,openImage:a}){let o=i.querySelector("#spTrailBody"),l=i.querySelector("#spRoutes"),c=i.querySelector("#spTrailsHint"),u=c.textContent,p=o.querySelector('[data-cmd="step"]'),d=i.querySelector("#spTrails"),h=i.querySelector("#spTrailsTitle"),g=h.textContent,_=o.querySelector("#spStops"),f;function m(v){f=null,c.textContent="\u5148\u9009\u4E00\u6761\u8DEF\u7EBF\uFF0C\u518D\u9009\u51FA\u53D1\u70B9\u3002\u53EF\u4EE5\u81EA\u5DF1\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u6CBF\u8DEF\u7EBF\u8D70\u5230\u4E0B\u4E00\u7AD9\u3002\u8DDD\u79BB\u6309\u6A21\u578B\u5185\u7684\u6C34\u5E73\u8DEF\u7A0B\u8BA1\u7B97\u3002",l.innerHTML=`<div class="sp-routes-list">${fr.filter(b=>!b.backward).map(b=>`
      <button type="button" data-route="${b.id}">
        <img src="${Hi(dx[b.id])}" loading="lazy" decoding="async" alt="">
        <span><strong>${e(b.name)}</strong><small>${b.inside?"\u5BA4\u5185\u63A8\u7ED8":"\u6237\u5916"}\u3000${b.stops.length} \u7AD9\u3000${sc(b.length)}</small></span>
        ${t("right")}
      </button>`).join("")}</div>`,v&&l.querySelector('[data-route="'+v+'"]')?.focus({preventScroll:!0}),v?l.querySelector('[data-route="'+v+'"]')?.scrollIntoView({block:"nearest"}):o.scrollTop=0}function y(v,b){let M=[],[x,S,N]=v.pts[b.i];for(let P of fr)P.id!==v.id&&P.stops.slice(0,-1).forEach((T,R)=>{let[D,C,k]=P.pts[T.i],V=Math.hypot(x-D,S-C,N-k),B=V<4.66&&(v.id==="library-road"&&P.id==="library"&&b.view===137&&T.view===138||v.id==="library"&&P.id==="library-road"&&b.view===138&&T.view===137);if(!B&&(V>.02||v.inside!==P.inside))return;let L=P.stops.at(-1).name,A=B?v.inside?"\u51FA\u5609\u56FE\uFF0C\u5F80":"\u8FDB\u5609\u56FE\uFF0C\u5F80":"\u4ECE\u8FD9\u91CC\u8F6C\u5F80";M.push(`<button type="button" data-transfer="${pr(P,R)}">${t("way")}${A}${e(L)}</button>`)});return M.length?`<div class="sp-connections">${M.join("")}</div>`:""}function w(v,b="",M){f=v,c.textContent="\u9009\u62E9\u4EFB\u4E00\u7AD9\u51FA\u53D1\u3002\u7AD9\u540D\u65C1\u7684\u8DDD\u79BB\u4ECE\u8FD9\u6761\u8DEF\u7EBF\u7684\u8D77\u70B9\u7B97\u8D77\u3002";let x=v.stops[0].name+" \u2192 "+v.stops.at(-1).name;l.innerHTML=`<div class="sp-leg-head">
        <button type="button" data-legs="list">${t("left")}\u5168\u90E8\u8DEF\u7EBF</button>
        <button type="button" data-legs="reverse">${t("switchWay")}\u53CD\u5411</button>
      </div>
      <div class="sp-leg-title"><strong>${e(x)}</strong>
        <small>${v.id==="theatre"?"\u60DF\u65B0\u9986\u5267\u573A\u7B79\u5EFA\u65B9\u6848 \xB7 ":v.inside?"\u5BA4\u5185\u63A8\u7ED8 \xB7 ":""}${v.stops.length} \u7AD9 \xB7 ${sc(v.length)}</small></div>
      <div class="sp-leg-content"><figure class="sp-course-figure"></figure>
      <ol class="sp-legs">${v.stops.map((S,N)=>`<li>
        <button type="button" data-station="${N}"${N===M?' aria-current="location"':""}>
          <b>${String(N+1).padStart(2,"0")}</b><span>${e(S.name)}</span><small>${N?sc(S.at):"\u8D77\u70B9"}</small>${t("right")}
        </button>${y(v,S)}</li>`).join("")}</ol></div>`,Hu(l,v,{V:s,photoURL:r,openImage:a},M),o.scrollTop=0,b&&l.querySelector('[data-legs="'+b+'"]').focus({preventScroll:!0}),M!=null&&l.querySelector("[aria-current]")?.closest("li")?.scrollIntoView({block:"nearest"})}return l.addEventListener("click",v=>{let b=v.target.closest("button");if(!b)return;let{route:M,legs:x,station:S,transfer:N}=b.dataset;if(N){let P=rc(N);P&&(d.close(),n(P.route,P.i));return}if(M)w(fr.find(P=>P.id===M&&!P.backward),"list");else if(x==="reverse")w(ac(f),"reverse");else if(x==="list")m(f.id);else if(S!=null){let P=f;d.close(),n(P,+S)}}),{select(v,b,M){l.hidden=!v,h.textContent=v?"\u6B65\u884C\u8DEF\u7EBF":g,p.hidden=_.hidden=v,v&&b?w(b,"",M):v?m():c.textContent=u}}}var Mo=i=>i>=10?Math.round(i)+" \u7C73":i.toFixed(1)+" \u7C73";function qu({panel:i,H:e,ic:t,V:n,mark:s,photoURL:r,openImage:a,engine:o,active:l,land:c,choose:u,announce:p,notify:d,focusCanvas:h,setHash:g}){let _=i.querySelector("#spRoute"),f=_.querySelector('[data-travel="face"] .ic'),m=_.querySelector('[data-travel="photo"]'),y=_.querySelector(".sp-where"),w=_.querySelector(".sp-distance"),v=_.querySelector(".sp-fraction"),b=_.querySelector('[data-travel="follow"]'),M=_.querySelector('[data-travel="prev"]'),x=_.querySelector('[data-travel="next"]'),S=_.querySelector('[data-travel="list"]'),N,P,T,R=0,D,C,k="",V,B=Xu(i,{H:e,ic:t,go:O,V:n,photoURL:r,openImage:a});function L(){T&&(T=null,R=0,j())}function A(){T=N=C=null,P=0,k="",_.hidden=!0,delete _.dataset.stationKey}let X=0;async function O(J,xe){L();let Re=J.stops[xe];if(!Re)return;let[_e,Ne,ze]=J.pts[Re.i],Pe=ec(J,Re),Ge=++X;_.inert=!0;try{await c({id:0,route:J,station:xe,key:J.inside?J.key:n[Re.view]?.site||J.key,inside:J.inside,eye:{x:_e,y:Ne,z:ze+ln},az:Pe.az,tilt:Pe.tilt,radius:0,surface:!0})}finally{Ge===X&&(_.inert=!1)}}function Y(J){A(),J.route&&(N=J.route,P=J.station,_.dataset.stationKey=pr(N,P),_.setAttribute("aria-label","\u6B65\u884C\u8DEF\u7EBF \xB7 "+N.name),_.hidden=!1,j(),h())}function j(){if(!N)return;let J=o();if(!J?.mode.grounded){A();return}z(J.eyeOf())}function z(J){if(!N)return;let xe=N,Re=C=ku(xe,J,T?.position??C?.s??xe.stops[P].at),{s:_e,off:Ne}=Re,ze=Re.last,Pe=ze===xe.stops.length-1,Ge=xe.stops[Pe?ze:Re.next],tt=Math.max(0,Ge.at-_e),ke=Pe&&!Ne,je=xe.sample(Ne?_e:Math.min(Ge.at,_e+(xe.inside?1.2:3.5))),ft=ke?o().cursor.az:Math.atan2(J.x-je.x,je.y-J.y),Xe=Math.round(-yo(ft-o().cursor.az)*180/Math.PI);V!==Xe&&(V=Xe,f.style.transform="rotate("+Xe+"deg)");let bt=Math.abs(xe.stops[ze].at-_e)<.32,xt=bt?ze-1:ze,St=xe.turns.find(F=>F.at>_e+.42&&F.at<Ge.at-.05&&F.at-_e<(xe.inside?5:23)),$=St?Math.abs(St.degrees)>148?"\u6298\u8FD4":St.degrees>0?"\u5DE6\u8F6C":"\u53F3\u8F6C":"",st=Ne?"\u504F\u79BB\u8DEF\u7EBF \xB7 \u8DDD\u8DEF\u7EBF "+Mo(Re.away):ke?"\u5230\u8FBE\u7EC8\u70B9 \xB7 "+Mo(xe.length):(St?Mo(St.at-_e)+" \u540E"+$+" \xB7 ":"")+"\u8DDD\u4E0B\u7AD9 "+Mo(tt),rt=Ne?"\u8FD4\u56DE\u9644\u8FD1\u7AD9\u70B9":ke?"\u53CD\u5411\u51FA\u53D1":T?"\u6682\u505C":"\u8D70\u5230\u4E0B\u7AD9",mt=Math.min(xe.stops.length,ze+1)+" / "+xe.stops.length,be=Ne?xe.stops[Q()]:bt?xe.stops[ze]:Ge,yt=be.name,Ue=[yt,be.view,st,rt,mt,xt,Pe].join("|");k!==Ue&&(k=Ue,y.textContent=yt,w.textContent=st,m.dataset.view=be.view,m.title="\u67E5\u770B\u76F8\u5173\u673A\u4F4D "+String(be.view).padStart(3,"0"),b.textContent=rt,b.setAttribute("aria-label",rt+(T?"":"\uFF0C"+(ke?xe.stops[0].name:Ne?yt:Ge.name))),b.title=rt+"\uFF08P\uFF09",M.disabled=xt<0,x.disabled=Pe,M.title=xt<0?"\u5DF2\u5728\u8D77\u70B9":"\u8DF3\u5230\u4E0A\u4E00\u7AD9 \xB7 "+xe.stops[xt].name,x.title=Pe?"\u5DF2\u5728\u7EC8\u70B9":"\u8DF3\u5230\u4E0B\u4E00\u7AD9 \xB7 "+Ge.name,M.setAttribute("aria-label",M.title),x.setAttribute("aria-label",x.title),S.textContent=mt,S.setAttribute("aria-label","\u9009\u62E9\u8DEF\u7EBF\u548C\u7AD9\u70B9\uFF0C\u5F53\u524D\u7B2C "+mt+" \u7AD9"),_.classList.toggle("sp-walking",!!T));let Ve=Math.round(_e/xe.length*1e3);v.dataset.f!==String(Ve)&&(v.dataset.f=Ve,v.style.transform="scaleX("+Ve/1e3+")")}function Q(){let J=N.stops[C.last],xe=N.stops[C.next];return xe&&xe.at-C.s<C.s-J.at?C.next:C.last}function se(){if(!(!N||!l())){if(T){L(),h();return}if(j(),C.off)return O(N,Q());if(C.next>=N.stops.length)return O(ac(N),0);D=C.next,T=Vu(N,o(),C.s,N.stops[D].at),R=performance.now(),h(),j(),o().request(),p("\u524D\u5F80"+N.stops[D].name+"\uFF0C\u6309 P \u6216\u8F6C\u52A8\u89C6\u89D2\u53EF\u6682\u505C\u3002")}}function ce(){if(!T)return!1;if(!l()||document.hidden||!o().mode.grounded)return L(),!1;let J=performance.now(),xe=Math.max(0,(J-R)/1e3);R=J;let Re=T.step(xe);if(Re==="moving")return!0;if(L(),Re==="arrived"){P=D,_.dataset.stationKey=pr(N,P),!N.inside&&n[N.stops[D].view]?.site?s(n[N.stops[D].view].site):g();let _e="\u5DF2\u5230\u8FBE"+N.stops[P].name;d(_e,2250),p(_e)}else d("\u524D\u65B9\u53D7\u963B\u3002\u53EF\u4EE5\u81EA\u884C\u7ED5\u884C\uFF0C\u6216\u70B9\u7BAD\u5934\u5207\u6362\u7AD9\u70B9\u3002",3700);return!1}return _.addEventListener("click",J=>{let xe=J.target.closest("[data-travel]")?.dataset.travel;if(!N||!xe)return;if(xe==="follow"){se();return}L(),j();let Re=N,_e=C;if(xe==="photo"){let Ne=+m.dataset.view;a(Ne,"views",n[Ne].site)}if(xe==="list"&&u("routes",Re,_e.last),xe==="prev"&&O(Re,Math.abs(Re.stops[_e.last].at-_e.s)<.32?_e.last-1:_e.last),xe==="next"&&O(Re,_e.next),xe==="off"&&(A(),g(),h(),p("\u5DF2\u6536\u8D77\u8DEF\u7EBF\uFF0C\u53EF\u7EE7\u7EED\u6B65\u884C\u3002")),xe==="face"){let Ne=_o(Re,_e.s);o().aimAt(Ne.az,Ne.tilt),h()}}),i.addEventListener("pointerdown",J=>{b.contains(J.target)||L()},!0),i.addEventListener("wheel",L,{capture:!0,passive:!0}),window.addEventListener("blur",L),document.addEventListener("visibilitychange",()=>{document.hidden&&L()}),document.addEventListener("keydown",J=>{!N||!l()||J.ctrlKey||J.metaKey||J.altKey||J.isComposing||J.target.closest("input,select,textarea,[contenteditable]")||(J.code==="KeyP"?(J.repeat||se(),J.preventDefault()):J.code!=="Tab"&&!((J.key==="Enter"||J.key===" ")&&J.target===b)&&L())},!0),{menu:B,pause:L,clear:A,accept:Y,update:z,step:ce,get link(){return N?pr(N,P):""},from:rc,start:({route:J,i:xe})=>O(J,xe)}}var bo=[[137,"\u5609\u56FE",[-163.812,213.072,1.085],[-167.658,215.685,1.099],[-.8271,.5621]],[421,"\u5FB7\u624D\u9986",[-235.247,343.123,.199],[-238.151,344.692,.217],[-.8797,.4754]],[449,"\u5F00\u7269\u9986",[-135.256,462.832,.81],[-138.556,462.798,.81],[-.99995,-.0104]],[465,"\u667A\u4FE1\u9986",[-145.076,332.326,.267],[-142.372,330.435,.266],[.8196,-.573]],[499,"\u5B81\u8FDC\u9986",[-276.791,485.868,.587],[-279.616,487.573,.595],[-.8561,.5168]],[502,"\u81F4\u81FB\u697C",[-343.21,388.883,.267],[-346.022,390.609,.273],[-.8523,.523]],[330,"\u83DC\u9E1F\u9A7F\u7AD9",[491.6836,311.159,.1399],[491.9763,307.872,.1599],[.088683,-.99606]],[39,"\u540C\u6D4E\u90AE\u5C40",[285.88049,290.67263,.09912],[286.30747,286.41499,.13696],[.09979,-.99501]],[317,"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",[396.9944,144.6644,.1799],[399.7639,142.8701,.1799],[.83925,-.543746]],[322,"\u53CB\u56ED9\u201310\u53F7\u697C",[426.7289,223.2807,.1799],[429.9659,222.639,.1799],[.980913,-.194448]],[344,"\u897F\u5317\u98CE\u5473\u9910\u5385",[275.4837,312.2963,.301],[275.1292,315.5772,.564],[-.10742,.994214]],[261,"\u590F\u83FD\u82D1\u5317\u95E8",[660.6792,-153.806,.082],[658.8568,-156.5572,.196],[-.552228,-.833693]],[348,"\u68A6\u60F3\u5609\u56ED",[329.7907,197.1996,.1455],[331.5011,200.0217,.165],[.518309,.855194]],[253,"\u670B\u56ED7\u53F7\u697C",[606.4652,-167.076,.1621],[608.2876,-164.3248,.2109],[.552228,.833693]],[170,"\u901A\u8FBE\u9986\u897F\u95E8",[-50.7229,433.7575,.3081],[-48.0382,431.8386,.2981],[.813549,-.581496]],[85,"\u827A\u5609\u697C\u5357\u95E8",[245.6134,-126.6451,.186],[247.4778,-123.9222,.208],[.564967,.825113]],[82,"\u827A\u5609\u697C\u5317\u95E8",[322.9419,-85.4484,.1851],[321.0775,-88.1712,.208],[-.564967,-.825113]],[123,"\u590D\u697C\u897F\u95E8",[132.4878,121.3919,.082],[135.1708,119.4705,.2],[.813018,-.582239]],[135,"\u534E\u697C\u95E8\u5385",[252.0784,90.3506,.082],[253.9754,93.051,.1831],[.574824,.818277]],[69,"\u4F53\u80B2\u4E2D\u5FC3\u4E8C\u5C42",[163.0274,587.7388,6.2229],[163.1455,591.0367,6.2839],[.035771,.99936]],[273,"\u8D5B\u8247\u8247\u5E93",[-545.886,245.827,.228],[-542.586,245.827,.2329],[1,0]]],Ju=[["\u6821\u56ED\u6F2B\u6B65",[[517,"\u5927\u5B66\u6865\u6B65\u884C\u53E3"],[17,"\u5357\u95E8\u6821\u540D\u77F3"],[20,"\u5609\u56ED\u5E7F\u573A"],[519,"\u6C34\u4E2D\u4E09\u91CD\u95E8"],[29,"\u6797\u95F4\u7816\u5ECA"],[521,"\u4E2D\u592E\u5927\u9053\u6811\u836B"],[26,"\u8774\u8776\u6865"],[22,"\u680B\u6881\u8DEF"],[27,"\u87E0\u9F99\u5E7F\u573A"],[414,"\u4EF0\u671B\u661F\u7A7A"],[412,"\u901A\u8FBE\u82B1\u56ED"],[235,"\u827A\u5609\u4E1C\u5ECA"],[394,"\u540C\u8015\u5C0F\u56ED"]]],["\u697C\u5B87\u5165\u53E3",bo.map(([i,e])=>[i,e])],["\u8D70\u697C\u68AF",[[901,"\u5609\u56FE\u6298\u8FD4\u697C\u68AF"],[902,"\u590D\u697C\u87BA\u65CB\u697C\u68AF"],[903,"\u5FB7\u624D\u9986\u76F4\u68AF"],[904,"\u4F53\u80B2\u4E2D\u5FC3\u5916\u9636"],[905,"\u5B9E\u9A8C\u5267\u573A\u4FA7\u68AF"]]],["\u5BA4\u5185\u63A8\u7ED8",[[138,"\u5609\u56FE\u5171\u4EAB\u5927\u5385"],[144,"\u9AD8\u5C42\u9605\u89C8\u533A"],[202,"\u6CF3\u9986\u6807\u51C6\u6C60"],[347,"\u897F\u5317\u98CE\u5473\u9910\u5385"],[426,"\u5FB7\u624D\u9986\u95E8\u5385"],[451,"\u5F00\u7269\u9986\u4E2D\u5EAD"],[466,"\u667A\u4FE1\u9986\u95E8\u5385"],[482,"\u5B81\u8FDC\u9986\u8F66\u5C55"],[493,"\u7A97\u524D\u7684\u94A2\u7434"],[556,"\u90AE\u5C40\u5496\u5561\u53F0"],[527,"\u53CB\u56ED\u9636\u68AF\u5EA7"],[529,"X \u5A92\u4F53\u5B9E\u9A8C\u5BA4 \xB7 \u65B9\u6848"],[506,"\u81F4\u81FB\u697C\u95E8\u5385"],[510,"\u5B9E\u8BAD\u5927\u5385"],[515,"\u6FC0\u5149\u5207\u5272\u673A\u623F"]]]],$u=new Map([[901,["0",[-176.9639,232.1004,1.095],[-.827081,.562083],!0,"\u6CBF\u697C\u68AF\u76F4\u884C\uFF0C\u5230\u5E73\u53F0\u540E\u5411\u53F3\u6298\u8FD4\u3002"]],[902,["13",[141.252844,116.1808,.1831],[-.81398,.580893],!0,"\u5411\u524D\u7EA6\u56DB\u7C73\uFF0C\u6CBF\u5185\u5708\u6301\u7EED\u5411\u5DE6\u8F6C\u3002"]],[903,["25",[-238.626,344.136,.217],[-.879748,.47544],!0,"\u6CBF\u76F4\u68AF\u5411\u524D\u8D70\uFF0C25 \u7EA7\u540E\u5230\u8FBE\u4E0A\u5C42\u5E73\u53F0\u3002"]],[904,["34",[178.478,552.078,.138],[-.213,.977],!1,"\u6CBF\u5F69\u7ED8\u53F0\u9636\u76F4\u884C\uFF0C\u5230\u4E0A\u5C42\u5E73\u53F0\u540E\u5411\u5DE6\u8F6C\u3002"]],[905,["21",[-385.09152,97.44859,.198],[-.007102,.999975],!0,"\u76F4\u4E0A 10 \u7EA7\uFF0C\u5230\u5E73\u53F0\u4E2D\u592E\u53F3\u8F6C\uFF0C\u518D\u4E0A 12 \u7EA7\u5230\u63A7\u5236\u5BA4\u3002"]]]),oc=new Map(Ju.flatMap(([,i])=>i));function fx(i){let e="walk/"+String(i).padStart(3,"0")+".jpg";return globalThis.CAMPUS?.files?.[e]||"\u5BFC\u89C8\u8D44\u6E90/"+e}var Yu=([i,e,t])=>({x:i,y:e,z:t}),Zu=i=>Math.max(-.46,Math.min(.45,i));function Ku({panel:i,V:e,P:t,insideSet:n,H:s,ic:r,engine:a,active:o,snapshot:l,prepare:c,accept:u,restore:p,focusCanvas:d,notify:h,announce:g,setHash:_,mark:f,photoURL:m,openImage:y}){let w=i.querySelector("#spTrails"),v=i.querySelector("#spStops"),b=i.querySelector("#spPace"),M=i.querySelector("#spDoor"),x,S=0,N=-1,P=null,T=!1,R=0,D=w.querySelector("#spTrailTabs"),C=qu({panel:i,H:s,ic:r,V:e,mark:f,photoURL:m,openImage:y,engine:a,active:o,land:X,choose:V,announce:g,notify:h,focusCanvas:d,setHash:_});function k(z,Q,se){for(let ce of D.children)ce.setAttribute("aria-pressed",String(ce.dataset.sectionId===z));for(let ce of v.children)ce.hidden=z!=="all"&&z!==ce.dataset.section;i.querySelector("#spTrailBody").scrollTop=0,C.menu.select(z==="routes",Q,se)}D.addEventListener("click",z=>{let Q=z.target.closest("[data-section-id]");Q&&k(Q.dataset.sectionId)});function V(z="all",Q,se){v.children.length||(v.innerHTML=Ju.map(([ce,J],xe)=>`<section data-section="${xe}"><h3>${ce}</h3><div class="sp-start-grid">${J.map(([Re,_e])=>`<button type="button" data-start="${Re}"><img src="${fx(Re)}" alt="" loading="lazy" decoding="async"><span>${s(_e)}</span></button>`).join("")}</div></section>`).join(""));for(let ce of v.querySelectorAll("[data-start]"))+ce.dataset.start===R&&a().mode.grounded?ce.setAttribute("aria-current","location"):ce.removeAttribute("aria-current");C.pause(),w.showModal(),k(z,Q,se)}function B(z,Q,se=!1){let[ce,,J,xe,[Re,_e]]=z,[Ne,ze,Pe]=Q?xe:J,Ge=se?1.32:0,tt=Q||se?1:-1,ke=Q&&ce===123?"\u6CBF\u82B1\u575B\u53F3\u4FA7\u7ED5\u884C\uFF0C\u53EF\u4EE5\u8D70\u5230\u87BA\u65CB\u697C\u68AF\u3002":null;return{id:se?ce:0,key:e[ce].site,inside:Q,hint:ke,raised:Pe>2.65,radius:.72,eye:{x:Ne-Re*Ge,y:ze-_e*Ge,z:Pe+ln},az:Math.atan2(-Re*tt,_e*tt),tilt:se?-.109:-.018}}function L(z){if($u.has(z)){let[_e,[Ne,ze,Pe],[Ge,tt],ke,je]=$u.get(z);return{id:0,stop:z,key:_e,inside:ke,eye:{x:Ne,y:ze,z:Pe+ln},hint:je,az:Math.atan2(-Ge,tt),tilt:z===902?.035:-.151,radius:0}}let Q=bo.find(_e=>_e[0]===z);if(Q)return B(Q,!1,!0);let se=e[z];if(!se)return null;let[ce,J,xe]=se.direction||se.dir,Re=z===17?{x:-160.754,y:-241.308,z:1.786}:Yu(se.eye);return{id:z,key:se.site,eye:Re,inside:n.has(z),az:z===17?Math.atan2(-13.704,11.808):Math.atan2(-ce,J),tilt:z===17?-.02:Zu(Math.asin(-Math.min(1,Math.max(-1,xe))))}}function A(z){let{eye:Q,mode:se,cursor:ce,chosen:J,current:xe}=z,Re=se.inside;if(Re||!ce.ortho&&Q[2]>-3.7&&(Q[2]<7||se.walk&&Q[2]<116))return{id:xe,eye:Yu(Q),key:se.key,az:ce.az,tilt:Zu(ce.tilt),inside:Re,era:se.era,radius:Q[2]<7?void 0:10};if(!J||J==="overview")return L(17);let _e=bo.find(([ke])=>e[ke].site===J)?.[0]||[...oc.keys()].find(ke=>e[ke]?.site===J&&!n.has(ke)),Ne=t[J]?.views?.find(ke=>!n.has(+ke)&&e[ke].eye[2]<4.2&&e[ke].eye[2]>1);if(_e||Ne)return L(_e||+Ne);let[ze,Pe,Ge]=t[J].xy,tt=Math.min(55,Math.max(12,Ge*1.5));return{id:0,key:J,eye:{x:ze+tt*Math.sin(ce.az),y:Pe-tt*Math.cos(ce.az),z:1.75},inside:!1,az:ce.az,tilt:-.11}}async function X(z,Q=!1){if(!z||!o())return;C.pause();let se=l();c();let ce=++S,J=()=>S===ce&&o(),xe=setTimeout(()=>{J()&&h("\u6B63\u5728\u68C0\u67E5\u5730\u9762\u548C\u901A\u884C\u7A7A\u95F4\u2026",5e3)},430),Re;try{Re=await a().pedestrian(z,J)}catch(_e){console.warn("\u6B65\u884C\u8D77\u70B9",_e),Re="error"}finally{clearTimeout(xe)}if(!(Re==="cancel"||!J())){if(Re!=="ok"){h(Re==="blocked"?"\u8FD9\u91CC\u6CA1\u6709\u5408\u9002\u7684\u843D\u811A\u70B9\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u6216\u5728\u56FE\u5C42\u4E2D\u9009\u62E9\u300C\u9009\u70B9\u6B65\u884C\u300D\u3002":"\u6B65\u884C\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u5BFC\u89C8\u8D44\u6E90\u3002",4800),d();return}if(se.mode.grounded||(x=se),z.restore){let{cursor:_e,options:Ne}=z,Pe=a().eyeOf().z-z.eye.z;a().style({...Ne,hover:"",key:z.key,walk:!0,grounded:!0}),a().fly({..._e,z:_e.z+Pe},!0)}R=Q?z.stop||z.id:0,C.accept(z),u(z),z.hint&&h(z.hint,4100),g("\u5F00\u59CB\u6B65\u884C\uFF0C"+(z.route?.stops[z.station]?.name||oc.get(z.stop||z.id)||t[z.key]?.name||"\u5F53\u524D\u4F4D\u7F6E")+"\u3002\u6309 G \u8FD4\u56DE\uFF0C\u6309 R \u6362\u8D77\u70B9\u3002")}}function O(){++S;let z=x;x=null,R=0,C.clear(),p(z)}function Y(z,Q){if(!z.grounded){C.link&&C.clear();return}C.update(Q);let se=Math.floor(a().trail.meters);N!==se&&(N=se,b.textContent=se<1e3?se+" \u7C73":(se/1e3).toFixed(2)+" \u516C\u91CC");let ce=null;for(let J of bo){let[,,xe,Re,[_e,Ne]]=J,[ze,Pe,Ge]=z.inside?Re:xe,tt=Q.x-ze,ke=Q.y-Pe,je=J[0]===317?1.95:1.8;if(!(Math.abs(Q.z-ln-Ge)>.55||Math.abs(tt*_e+ke*Ne)>je||Math.abs(tt*Ne-ke*_e)>1.5)){ce=J;break}}if(!(ce===P&&z.inside===T)&&(T=z.inside,P=ce,M.hidden=!P,P)){let J=z.inside?"\u56DE\u5230\u5BA4\u5916":"\u8FDB\u5165"+P[1];M.innerHTML=s(J)+r("right"),M.title=J+"\uFF08\u56DE\u8F66\u5207\u6362\u4F4D\u7F6E\uFF09",M.setAttribute("aria-label",J)}}function j(z){return X(L(z),!0)}return{choose:V,start:j,land:X,exit:O,update:Y,dialog:w,course:C,has:z=>oc.has(z)||!!e[z],toggle(){if(a().mode.grounded)return O();let z=l(),Q=A(z);return X(Q,!!Q.id&&!z.mode.inside&&(z.cursor.ortho||z.eye[2]>=7))},door(){return!P||!a().mode.grounded?!1:(X(B(P,!a().mode.inside)),!0)},get anchor(){return a()?.mode.grounded?R:0},forget(){++S,x=null,R=0,C.clear()},cancel(){++S,C.pause()}}}function ju(i,{D:e,H:t,ic:n}){let s=new Map;for(let l of Object.values(e.places)){let c=l.reg?l.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(c)||s.set(c,[]),s.get(c).push(l)}let r=[...s].map(([l,c])=>`<optgroup label="${t(l)}">${c.filter(u=>u.id!=="overview").map(u=>`<option value="${t(u.id)}">${t(u.name)}</option>`).join("")}</optgroup>`).join(""),a=(l,c,u,p="")=>`<button type="button" data-cmd="${l}" title="${u}" aria-label="${u}" ${p}>${n(c)}</button>`,o=(l,c,u=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${l}"${u?" checked":""}><span>${c}</span></label>`;return i.innerHTML=`
    <div class="sp-window">
      <canvas id="spScene" tabindex="0" aria-label="\u5609\u5B9A\u6821\u533A\u4E09\u7EF4\u6C99\u76D8" aria-describedby="spTip"></canvas>
      <img id="spPolish" alt="Blender \u6309\u5F53\u524D\u89C6\u89D2\u6E32\u67D3\u7684\u9759\u5E27" draggable="false" hidden>
      <div id="spNames"></div>
      <div id="spHint" hidden></div>
      <div id="spTop">
        <div class="sp-search">
          <label class="sp-place">${n("pin")}<span class="screen">\u5B9A\u4F4D\u697C\u5B87\u6216\u666F\u89C2</span>
            <select id="spPlace"><option value="overview">\u5168\u6821\u9E1F\u77B0</option>${r}</select>${n("down")}
          </label>
          ${a("browse","search","\u641C\u7D22\u5730\u70B9\u4E0E\u89C6\u89D2\uFF08/\uFF09")}
        </div>
        <div class="sp-options">
          <div class="sp-look" role="group" aria-label="\u5149\u7167\u4E0E\u6750\u8D28">
            <button data-tone="sun" aria-pressed="true">\u65E5\u666F</button><button data-tone="gold" aria-pressed="false">\u659C\u9633</button><button data-tone="night" aria-pressed="false">\u66AE\u8272</button><button data-tone="clay" aria-pressed="false">\u767D\u6A21</button>
          </div>
          <div class="sp-look sp-layers" role="group" aria-label="\u663E\u793A\u8BBE\u7F6E">
            ${a("names","label","\u663E\u793A\u5730\u540D",'aria-pressed="true"')}
            ${a("settings","layers","\u56FE\u5C42\u4E0E\u5256\u5207",'aria-expanded="false" aria-controls="spSettings"')}
            ${a("full","expand","\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",'aria-pressed="false"')}
          </div>
        </div>
      </div>
      <div class="sp-palette">
        <button id="spNorth" data-cmd="north" title="\u6B63\u5317\u5411\u4E0A" aria-label="\u6B63\u5317\u5411\u4E0A"><span>N</span>${n("north")}</button>
        <div class="sp-vertical" role="group" aria-label="\u8C03\u6574\u89C6\u89D2">
          ${a("plus","plus","\u653E\u5927")+a("minus","minus","\u7F29\u5C0F")}
          ${a("top","box","\u5207\u6362\u4FEF\u89C6\u6216\u659C\u89C6")+a("reset","fit","\u56DE\u5230\u5168\u6821\uFF08Home\uFF09")}
        </div>
        ${a("help","book","\u64CD\u4F5C\u4E0E\u7CBE\u5EA6\u8BF4\u660E\uFF08?\uFF09")}
      </div>
      <div id="spInfo" hidden></div>
      <div id="spTrail" role="group" aria-label="\u6B65\u884C\u63A2\u7D22">
        <div><button type="button" data-cmd="starts" aria-haspopup="dialog" title="\u9009\u62E9\u6B65\u884C\u8D77\u70B9\uFF08R\uFF09">${n("pin")}\u6362\u8D77\u70B9${n("down")}</button><span id="spPace" title="\u672C\u6BB5\u7D2F\u8BA1\u6B65\u884C\u8DDD\u79BB"></span></div>
        <button type="button" id="spDoor" data-cmd="door" hidden></button>
        <section id="spRoute" aria-label="\u6B65\u884C\u8DEF\u7EBF" hidden>
          <div class="sp-leg-distance">
            <button type="button" data-travel="face" title="\u9762\u671D\u524D\u8FDB\u65B9\u5411" aria-label="\u9762\u671D\u524D\u8FDB\u65B9\u5411">${n("way")}</button>
            <button type="button" data-travel="photo" aria-haspopup="dialog">
              <span><strong class="sp-where"></strong>${n("photo")}</span>
              <small class="sp-distance"></small>
            </button>
            <button type="button" data-travel="off" title="\u6536\u8D77\u8DEF\u7EBF\uFF0C\u7EE7\u7EED\u624B\u52A8\u6B65\u884C" aria-label="\u6536\u8D77\u8DEF\u7EBF\uFF0C\u7EE7\u7EED\u624B\u52A8\u6B65\u884C">${n("x")}</button>
          </div>
          <div class="sp-leg-actions">
            <button type="button" data-travel="list" aria-haspopup="dialog" title="\u9009\u62E9\u8DEF\u7EBF\u548C\u7AD9\u70B9">\u8DEF\u7EBF</button>
            <button type="button" data-travel="prev">${n("left")}</button>
            <button type="button" data-travel="follow">\u8D70\u5230\u4E0B\u7AD9</button>
            <button type="button" data-travel="next">${n("right")}</button>
          </div>
          <span class="sp-fraction" aria-hidden="true"></span>
        </section>
      </div>
      <div id="spPad" role="group" aria-label="\u6B65\u884C\u65B9\u5411\uFF0C\u62D6\u52A8\u6447\u6746\u79FB\u52A8">
        ${[["up",0,1,"\u524D\u8FDB"],["left",-1,0,"\u5DE6\u79FB"],["right",1,0,"\u53F3\u79FB"],["down",0,-1,"\u540E\u9000"]].map(([l,c,u,p])=>`<button type="button" data-heading="${c},${u}" aria-label="${p}">${n(l)}</button>`).join("")}
        <span class="sp-thumbstick" aria-hidden="true"></span>
      </div>
      <div id="spMetrics"><span id="spBar"></span><span class="sp-mark">\xA9 OpenStreetMap contributors</span></div>
      <div id="spTip"><span class="sp-desk">\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1</span><span class="sp-touch">\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1</span><span class="screen">\u6309 G \u6B65\u884C\uFF0C\u518D\u6309 G \u8FD4\u56DE\u3002\u6309 R \u9009\u62E9\u6B65\u884C\u8D77\u70B9\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0CShift \u52A0\u65B9\u5411\u952E\u5E73\u79FB\uFF0C\u52A0\u51CF\u53F7\u7F29\u653E\uFF0CHome \u56DE\u5168\u6821\u3002\u6309\u95EE\u53F7\u67E5\u770B\u5E2E\u52A9\u3002</span></div>
      <div id="spDock" role="group" aria-label="\u89C2\u5BDF\u65B9\u5F0F">
        <button type="button" data-cmd="orbit" aria-pressed="true" title="\u56F4\u7ED5\u76EE\u6807\u65CB\u8F6C">${n("orbit")}\u73AF\u7ED5</button>
        <button type="button" data-cmd="walk" aria-pressed="false" title="\u81EA\u7531\u89C2\u5BDF\uFF08F\uFF09\uFF0C\u53EF\u7528 WASD \u79FB\u52A8">${n("walk")}\u81EA\u7531</button>
        <button type="button" data-cmd="foot" aria-pressed="false" title="\u6B65\u884C\u6216\u8FD4\u56DE\u539F\u89C6\u89D2\uFF08G\uFF09">${n("foot")}\u6B65\u884C</button>
        <span class="sp-divider"></span>
        <button type="button" data-cmd="refine" title="\u4F7F\u7528\u672C\u673A Blender \u67E5\u770B\u5F53\u524D\u89D2\u5EA6\u7684\u5149\u5F71">${n("sparkle")}\u7CBE\u7EC6\u67E5\u770B</button>
        ${a("hide","hide","\u9690\u85CF\u754C\u9762\uFF08\u7A7A\u683C\uFF09")}
      </div>
      <div id="spProgress" role="status" hidden></div>
      <div id="spToast" role="status" hidden></div>
      <div id="spRender" hidden></div>
      <div id="spTape" hidden>
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><line/><circle r="4"/><circle r="4"/></svg>
        <div><span></span>${a("undo","x","\u7ED3\u675F\u6D4B\u8DDD\u6216\u9009\u70B9")}</div>
      </div>
      <aside id="spSettings" aria-labelledby="spSettingsTitle" hidden>
        <div class="sp-help-title"><h2 id="spSettingsTitle">\u56FE\u5C42\u4E0E\u5256\u5207</h2>${a("unsets","x","\u5173\u95ED\u89C6\u56FE\u8BBE\u7F6E")}</div>
        <div class="sp-grid">
          ${o("trees","\u6811\u6728\u4E0E\u8349\u5730",!0)}${o("people","\u4EBA\u7269",!0)}
          ${o("city","\u6821\u5916\u8857\u533A")}${o("tint","\u7A81\u51FA\u9009\u4E2D\u697C\u5B87")}
          ${o("isolate","\u5355\u72EC\u663E\u793A\u9009\u4E2D\u697C\u5B87")}${o("train","\u78C1\u6D6E\u6837\u8F66")}
        </div>
        <div class="sp-adjust" id="spLighting">
          <div><label for="spSun">\u592A\u9633\u65B9\u4F4D</label><output id="spBearing" for="spSun">\u897F\u5357</output></div>
          <input type="range" id="spSun" aria-label="\u592A\u9633\u65B9\u4F4D\uFF0C\u6B63\u5317\u4E3A\u96F6\u5EA6\uFF0C\u987A\u65F6\u9488" min="0" max="359" value="193" step="1">
          <div><label for="spAltitude">\u592A\u9633\u9AD8\u5EA6\u89D2</label><output id="spElevation" for="spAltitude">38\xB0</output></div>
          <input type="range" id="spAltitude" aria-label="\u592A\u9633\u9AD8\u5EA6\u89D2\uFF0C\u8DDD\u5730\u5E73\u7EBF\u7684\u89D2\u5EA6" min="3" max="87" value="38" step="1">
        </div>
        <div class="sp-adjust" id="spCut">
          <div>${o("slice","\u6C34\u5E73\u5256\u5207")}<output id="spCutLevel" for="spPlane">\u672A\u5F00\u542F</output></div>
          <input type="range" id="spPlane" aria-label="\u5256\u5207\u9762\u9AD8\u5EA6\uFF0C\u7C73" min="-5.4" max="78" value="20" step="0.1" disabled>
        </div>
        <div class="sp-adjust" id="spArch" hidden>
          <div><label for="spRoof">\u6CF3\u9986\u5C4B\u76D6\u5F00\u5EA6</label><output id="spRoofLevel" for="spRoof">0%</output></div>
          <input type="range" id="spRoof" aria-label="\u6CF3\u9986\u5C4B\u76D6\u5F00\u5EA6\uFF0C\u767E\u5206\u6BD4" min="0" max="100" value="0" step="1">
        </div>
        <label class="sp-tier"><span>\u753B\u8D28</span><select id="spQuality"><option value="auto">\u81EA\u52A8</option><option value="fine">\u9AD8\u6E05</option><option value="fast">\u6D41\u7545</option></select></label>
        <div class="sp-adjust" id="spLens" hidden>
          <div><label for="spIris">\u80CC\u666F\u865A\u5316</label><output id="spBlur" for="spIris">48%</output></div>
          <input type="range" id="spIris" aria-label="\u666F\u6DF1\u865A\u5316\u5F3A\u5EA6\uFF0C\u767E\u5206\u6BD4" min="1" max="100" value="48" step="1">
        </div>
        <div class="sp-ops">
          <button type="button" data-cmd="dof" title="\u70B9\u9009\u6A21\u578B\u8868\u9762\uFF0C\u4FDD\u7559\u7126\u5E73\u9762\u7EC6\u8282\uFF08B\uFF09">${n("view")}\u70B9\u9009\u5BF9\u7126</button>
          <button type="button" data-cmd="deep" title="\u5173\u95ED\u666F\u6DF1\u865A\u5316">${n("fit")}\u5168\u666F\u6E05\u6670</button>
          <button type="button" data-cmd="step">${n("foot")}\u9009\u70B9\u6B65\u884C</button>
          <button type="button" data-cmd="starts" aria-haspopup="dialog">${n("pin")}\u6B65\u884C\u8D77\u70B9</button>
          <button type="button" data-cmd="ground">${n("pin")}\u5230\u6B64\u5904\u5E73\u89C6</button>
          <button type="button" data-cmd="tape">${n("move")}\u6D4B\u91CF\u6A21\u578B</button>
          <button type="button" data-cmd="save">${n("bookm")}\u8BB0\u4F4F\u89C6\u89D2</button>
          <button type="button" data-cmd="open">${n("view")}\u4E0A\u6B21\u4FDD\u5B58</button>
        </div>
        <p>\u81EA\u52A8\u753B\u8D28\u4F1A\u5728\u505C\u6B62\u64CD\u4F5C\u540E\u8865\u5168\u8FD1\u666F\u3002\u5C3A\u5BF8\u4F9D\u636E\u6A21\u578B\u4F30\u7B97\u3002</p>
      </aside>
      ${a("show","view","\u663E\u793A\u754C\u9762\uFF08\u7A7A\u683C\uFF09",'id="spUnhide" hidden')}
      <div class="sp-loading" id="spStatus" role="status"><span class="sp-signal"></span><p>\u6B63\u5728\u8F7D\u5165\u4E09\u7EF4\u6821\u56ED</p></div>
    </div>
    <dialog id="spTrails" aria-labelledby="spTrailsTitle" aria-describedby="spTrailsHint">
      <div class="sp-help-title"><h2 id="spTrailsTitle">\u9009\u62E9\u6B65\u884C\u8D77\u70B9</h2>${a("cancelStarts","x","\u5173\u95ED\u6B65\u884C\u8D77\u70B9","autofocus")}</div>
      <div id="spTrailTabs" role="group" aria-label="\u6309\u7C7B\u578B\u7B5B\u9009\u8D77\u70B9">
        ${["\u5168\u90E8","\u5BA4\u5916","\u5165\u53E3","\u697C\u68AF","\u5BA4\u5185"].map((l,c)=>`<button type="button" data-section-id="${c?c-1:"all"}" aria-pressed="${!c}">${l}</button>`).join("")}
        <button type="button" data-section-id="routes" aria-pressed="false">\u8DEF\u7EBF</button>
      </div>
      <div id="spTrailBody">
        <p id="spTrailsHint">\u9009\u62E9\u4E00\u5904\u51FA\u53D1\uFF0C\u6216\u5728\u6C99\u76D8\u4E0A\u70B9\u9009\u5730\u9762\u3002\u5BA4\u5185\u6309\u516C\u5F00\u56FE\u50CF\u63A8\u7ED8\uFF0C\u95E8\u53E3\u6309\u94AE\u53EF\u5207\u6362\u5185\u5916\u89C6\u89D2\u3002</p>
        <button type="button" data-cmd="step">${n("foot")}\u5728\u6C99\u76D8\u4E0A\u9009\u70B9</button>
        <div id="spStops"></div>
        <div id="spRoutes" hidden></div>
      </div>
    </dialog>
    <dialog id="spHelp" aria-labelledby="spHelpTitle">
      <div class="sp-help-title"><h2 id="spHelpTitle">\u5982\u4F55\u770B\u7EC6\u8282</h2>${a("close","x","\u5173\u95ED\u5E2E\u52A9")}</div>
      <p>\u5728\u300C\u9009\u62E9\u89C6\u89D2\u300D\u91CC\u6253\u5F00\u4E00\u5904\u5B9E\u666F\u5BF9\u5E94\u7684\u6A21\u578B\u3002\u53EF\u8BD5\u8BD5\u8774\u8776\u6865 026\u3001\u56FE\u4E66\u9986\u7535\u5B50\u9605\u89C8 144\u3001\u6E38\u6CF3\u9986 202 \u548C\u68A6\u60F3\u5609\u56ED 351\u3002</p>
      <dl>
        <dt>\u73AF\u7ED5</dt><dd>\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\u3002\u628A\u6307\u9488\u79FB\u5230\u60F3\u770B\u7684\u5730\u65B9\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u53CC\u51FB\u62C9\u8FD1\u3002\u89E6\u5C4F\u53EF\u7528\u53CC\u6307\u7F29\u653E\u3001\u5E73\u79FB\u3002</dd>
        <dt>\u6B65\u884C</dt><dd>\u6309 G \u843D\u5230\u9644\u8FD1\u5730\u9762\u3002\u5168\u6821\u9E1F\u77B0\u4ECE\u5357\u95E8\u51FA\u53D1\uFF0C\u518D\u6309 G \u8FD4\u56DE\u3002WASD \u884C\u8D70\uFF0C\u62D6\u52A8\u8F6C\u5934\uFF0C\u6EDA\u8F6E\u53D8\u7126\u3002\u89E6\u5C4F\u53EF\u540C\u65F6\u62D6\u52A8\u5DE6\u4FA7\u6447\u6746\u548C\u53F3\u4FA7\u753B\u9762\u3002\u6309\u4F4F Shift \u52A0\u901F\uFF0CC \u6162\u884C\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u51FA\u73B0\u8FDB\u51FA\u63D0\u793A\u65F6\u6309\u56DE\u8F66\u5207\u6362\u3002\u8DDD\u79BB\u6309\u6A21\u578B\u6C34\u5E73\u4F4D\u79FB\u7D2F\u8BA1\uFF0C\u6362\u8D77\u70B9\u540E\u91CD\u65B0\u8BA1\u6570\u3002</dd>
        <dt>\u8DEF\u7EBF</dt><dd>\u6309 R \u9009\u62E9\u300C\u8DEF\u7EBF\u300D\uFF0C\u9009\u4E2D\u4E00\u7AD9\u540E\u53EF\u81EA\u884C\u63A2\u7D22\u3002\u6309 P \u6216\u70B9\u300C\u8D70\u5230\u4E0B\u7AD9\u300D\u6CBF\u8DEF\u524D\u884C\uFF0C\u518D\u6309\u4E00\u6B21\u6682\u505C\u3002\u62D6\u52A8\u753B\u9762\u4E5F\u80FD\u505C\u4E0B\u3002\u5DE6\u53F3\u7BAD\u5934\u53EF\u76F4\u63A5\u5207\u6362\u7AD9\u70B9\uFF0C\u70B9\u7AD9\u53F7\u6362\u8DEF\u7EBF\u6216\u53CD\u5411\u51FA\u53D1\u3002\u8DDD\u79BB\u548C\u8DEF\u7EBF\u53EA\u5728\u6A21\u578B\u5185\u6709\u6548\u3002</dd>
        <dt>\u81EA\u7531</dt><dd>\u6309 F \u5207\u6362\u3002\u62D6\u52A8\u8F6C\u5934\uFF0C\u6EDA\u8F6E\u6539\u53D8\u89C6\u91CE\u3002W\u3001A\u3001S\u3001D \u79FB\u52A8\uFF0CQ \u964D\u4F4E\uFF0CE \u5347\u9AD8\u3002\u79FB\u52A8\u901F\u5EA6\u968F\u89C2\u5BDF\u8DDD\u79BB\u53D8\u5316\uFF0C\u4E0E\u73AF\u7ED5\u76F8\u540C\u3002\u6309\u4F4F C \u964D\u4E3A\u5341\u5206\u4E4B\u4E00\u901F\u5EA6\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u3002\u53EF\u7A7F\u8FC7\u5899\u4F53\u3002</dd>
        <dt>\u952E\u76D8</dt><dd>\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0CShift \u52A0\u65B9\u5411\u952E\u5E73\u79FB\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CEnter \u5BF9\u7126\u5230\u4E2D\u5FC3\u3002</dd>
        <dt>\u666F\u6DF1</dt><dd>\u6309 B \u518D\u70B9\u9009\u6A21\u578B\u8868\u9762\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3\u3002\u56FE\u5C42\u4E2D\u53EF\u8C03\u865A\u5316\u5F3A\u5EA6\uFF0C\u6309 B \u6062\u590D\u6E05\u6670\u3002\u79BB\u5F00\u6784\u56FE\u540E\u6682\u65F6\u505C\u7528\uFF0C\u5207\u6362\u89C6\u89D2\u65F6\u91CD\u7F6E\u3002</dd>
        <dt>\u5E38\u7528</dt><dd>\u6309 / \u67E5\u627E\u5730\u70B9\u548C\u673A\u4F4D\uFF0C\u7A7A\u683C\u9690\u85CF\u754C\u9762\uFF0CH \u5168\u5C4F\uFF0CHome \u56DE\u5230\u5168\u6821\u3002\u6309 Esc \u9000\u51FA\u5F53\u524D\u5DE5\u5177\u3002</dd>
        <dt>\u56FE\u5C42</dt><dd>\u70B9\u51FB\u53F3\u4E0A\u53E0\u5C42\u56FE\u6807\uFF0C\u53EF\u8C03\u9633\u5149\u65B9\u5411\u3001\u9690\u85CF\u6811\u6728\u3001\u6C34\u5E73\u5256\u5207\u6216\u6D4B\u91CF\u6A21\u578B\u3002\u9009\u4E2D\u4F53\u80B2\u4E2D\u5FC3\u8FD8\u80FD\u63A8\u5F00\u6CF3\u9986\u5C4B\u76D6\u3002</dd>
        <dt>\u7CBE\u7EC6\u67E5\u770B</dt><dd>\u4ECE\u9879\u76EE\u6587\u4EF6\u5939\u53CC\u51FB\u300C\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd\u300D\u3002\u9009\u597D\u89C6\u89D2\u540E\u70B9\u51FB\u300C\u7CBE\u7EC6\u67E5\u770B\u300D\uFF0C\u672C\u673A\u4F1A\u6309\u5F53\u524D\u6784\u56FE\u8BA1\u7B97\u6750\u8D28\u548C\u5149\u5F71\u3002\u518D\u6B21\u62D6\u52A8\u5373\u53EF\u7EE7\u7EED\u8F6C\u52A8\u3002</dd>
      </dl>
      <p>\u4E09\u7EF4\u6A21\u578B\u4F9D\u636E\u536B\u661F\u5F71\u50CF\u3001\u6821\u65B9\u8D44\u6599\u548C\u516C\u5F00\u7167\u7247\u91CD\u5EFA\uFF0C\u90E8\u5206\u9AD8\u5EA6\u3001\u7ACB\u9762\u4E0E\u5BA4\u5185\u5E03\u5C40\u542B\u63A8\u6D4B\u3002\u6BD4\u4F8B\u5C3A\u53D6\u81EA\u89C2\u5BDF\u4E2D\u5FC3\uFF0C\u5256\u5207\u9762\u672A\u5C01\u53E3\uFF0C\u6D4B\u91CF\u503C\u4EC5\u4F9B\u6D4F\u89C8\u3002</p>
    </dialog>
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function Qu(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:l,focusCanvas:c,view:u}=e,p=location.hostname==="127.0.0.1"&&location.protocol==="http:",d=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),g=i.querySelector('[data-cmd="refine"]'),_=0,f=!1,m=!1,y="",w="",v=0,b=!1,M=()=>m||!h.hidden,x={"Content-Type":"application/json","X-Jiading-Viewer":"1"},S=async(L,A={})=>{let X=await fetch("frame/"+L,{method:"POST",cache:"no-store",headers:x,body:JSON.stringify(A)}),O=await X.json();if(!X.ok)throw Error(O.message||"\u8FDE\u63A5\u5931\u8D25");return O};async function N(){if(p){try{f=(await S("alive")).ready===!0}catch{f=!1}P()}}function P(){g.setAttribute("aria-pressed",String(!d.hidden)),i.classList.toggle("sp-detail",!d.hidden),i.classList.toggle("sp-rendering",m)}function T(){!p||b||(b=!0,N(),setInterval(N,13e3),S("recall").then(({camera:L})=>{L&&e.remember(L)}).catch(()=>{}),window.addEventListener("pagehide",()=>{f&&fetch("frame/bye",{method:"POST",headers:x,body:"{}",keepalive:!0}).catch(()=>{})}))}function R(){!m&&h.hidden||(++_,y&&m&&f&&S("cancel",{id:y}).catch(()=>{}),y="",m=!1,w="",d.style.opacity="1",d.hidden=!0,d.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),P())}function D(L){m&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=L,h.hidden=!1)}function C(){!p&&globalThis.CAMPUS?.files?l("\u5355\u6587\u4EF6\u6C99\u76D8","<p>\u4F60\u53EF\u4EE5\u81EA\u7531\u7F29\u653E\u3001\u6B65\u884C\u548C\u67E5\u770B\u5185\u5D4C\u56FE\u96C6\u3002\u82E5\u8981\u4ECE\u5F53\u524D\u89D2\u5EA6\u91CD\u65B0\u6E32\u67D3\u5149\u5F71\uFF0C\u8BF7\u5728\u914D\u6709 Blender \u7684\u5B8C\u6574\u9879\u76EE\u4E2D\u8FD0\u884C <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002</p>"):p?l("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):l("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let k=L=>new Promise(A=>setTimeout(A,L));async function V(){if(M()){R();return}if(p&&!f&&await N(),!f){C();return}let L=r().mode;if(L.cut<90||L.isolate||L.clay){l("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let A=++_;m=!0,v=performance.now(),P();try{if(await r().idle(),A!==_||!a())return;let X=r().frame();X.view=u(),D("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let O=await S("make",X);if(A!==_){S("cancel",{id:O.id}).catch(()=>{});return}y=O.id;for(let Y=0;Y<1200&&A===_;Y++){if(await k(Y<20?370:760),A!==_)return;let j=await S("state",{id:y});if(A!==_)return;if(j.phase==="failed")throw Error(j.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(j.phase==="canceled"){R();return}if(j.phase==="done"){if(w="frame/result/"+y+".jpg",d.src=w,await d.decode(),A!==_)return;m=!1,d.hidden=!1,P();let Q=((performance.now()-v)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${Q} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${w}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let z=Math.floor((performance.now()-v)/1e3);D(`${j.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${z} \u79D2`)}if(A===_)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(X){if(A!==_)return;R(),l("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(X.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function B(L){!w||m||(d.style.opacity=L?"0":"1")}i.addEventListener("click",L=>{let A=L.target.closest("button")?.dataset.r;A==="cancel"&&(R(),c()),A==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),V())}),h.addEventListener("pointerdown",L=>{let A=L.target.closest('[data-r="compare"]');A&&(A.setPointerCapture(L.pointerId),B(!0))});for(let L of["lostpointercapture","pointerup","pointercancel"])h.addEventListener(L,()=>B(!1),!0);window.addEventListener("blur",()=>B(!1));for(let L of["keydown","keyup"])h.addEventListener(L,A=>{!A.target.closest('[data-r="compare"]')||![" ","Enter"].includes(A.key)||(A.preventDefault(),B(L==="keydown"))});return{connect:T,open:V,showing:M,sync:P,discard:R,idle(){},host:p,async remember(L){if(p)return await S("bookmark",L)}}}var px=i=>i*Math.PI/180,mx=(i=0,e=0,t=0)=>new K(i,e,t),ed="Jiading.inspection.angle.2";var Wi=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),td=i=>String(i).padStart(3,"0"),mr=i=>i.toFixed(1).replace(/\.0$/,""),lc=i=>i<.01?mr(i*1e3)+" \u6BEB\u7C73":i<1?mr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:l,local:c,mobile:u,short:p}=i,d=document.querySelector("#spacePage"),h=e.places,g=e.views,_=Object.values(h),f=H=>d.querySelector(H),m=H=>f('[data-cmd="'+H+'"]'),y=ju(d,i),w=m("dof").querySelector(".ic"),v=f("#spScene"),b=f("#spPlace"),M=f("#spInfo"),x=f("#spStatus"),S=f("#spNames"),N=f("#spHint"),P=f("#spHelp"),T=f("#spSettings"),R=f("#spNote"),D=f("#spProgress"),C=f("#spPlane"),k=f("#spRoof"),V=f("#spTape"),B=f("#spNorth .ic"),L=Fu(d,e,t,n,Se,ue),A,X,O=0,Y="",j=0,z=!1,Q=!1,se="",ce=null,J=[],xe,Re,_e="",Ne=null,ze=()=>!!document.querySelector("dialog[open]"),Pe=()=>z&&A&&!ze(),Ge=()=>v.focus({preventScroll:!0}),tt=L.inside,je=Uu(v,{local:c,limit:l,tip:N,P:h,isActive:Pe,engine:()=>A,choose:H=>h[H]&&(A.mode.walk||A.mode.inside||A.cursor.d<43?E(H):ue(H)),place:ue,home:we,focus:de,special:ee,door:()=>Xe.door(),hover:()=>!se&&!ft.showing()&&!d.classList.contains("sp-clean"),contact(){T.hidden||G(!1),je.resetHover(),$()}}),ft=Qu(d,{ic:n,H:t,note:R,engine:()=>A,active:()=>z,notify:st,info:rt,focusCanvas:Ge,view:()=>j,onChange:ye,remember(H){Ne||(Ne=H),ye()}}),Xe=Ku({panel:d,V:g,P:h,insideSet:tt,H:t,ic:n,engine:()=>A,active:Pe,focusCanvas:Ge,notify:st,announce:o,setHash:ve,mark:E,photoURL:s,openImage:a,snapshot:()=>({...A.frame(),chosen:Y,current:j,cardHidden:M.hidden}),prepare:F,accept(H){Y=h[H.key]?H.key:"overview",j=+H.id||0,$(),Ie(),ve(),ye()},restore(H){if(!H){we();return}F(),Y=H.chosen,j=H.current,A.style({...H.mode,hover:""}),A.fly(H.cursor,!0),ve(),Ve(),H.cardHidden&&Ie(),ye(),Ge(),o("\u5DF2\u8FD4\u56DE\u6B65\u884C\u524D\u89C6\u89D2")}});function bt(){je.reset(),G(!1),Z(),$(),ft.discard(),Xe.cancel(),Xe.choose()}let xt=new Map;S.innerHTML=_.filter(H=>H.id!=="overview"&&H.tag).map(H=>`<button type="button" class="sp-label" data-place="${t(H.id)}" aria-label="${t(H.tag)}\uFF0C\u5B9A\u4F4D${t(H.name)}" tabindex="-1">${t(H.tag||p(H))}</button>`).join("");for(let H of S.children)xt.set(H.dataset.place,H);let St=[...xt].sort(([H],[oe])=>h[H].level-h[oe].level);function $(){clearTimeout(xe),f("#spToast").hidden=!0}function st(H,oe=2580){$();let me=f("#spToast");me.textContent=H,me.hidden=!1,xe=setTimeout($,oe)}function rt(H,oe){f("#spNoteTitle").textContent=H,f("#spMessage").innerHTML=oe,R.open||R.showModal()}function mt(H,oe,me,We){clearTimeout(Re),H>0?Re=setTimeout(()=>{z&&(D.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",D.hidden=!1)},255):(D.hidden=!0,We&&st("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function be(H,oe,me,We,at,$e){let ot=2*Math.tan(px(H.fov)*.5)*H.d/at,ct=Math.atan2(Math.sin(H.az),Math.cos(H.az)*Math.sin(H.tilt))*180/Math.PI;Wi(m("top"),H.tilt>1.43),Wi(m("orbit"),!me.walk),Wi(m("walk"),me.walk&&!me.grounded),Wi(m("foot"),me.grounded),Xe.update(me,$e.eye),B.style.transform=`rotate(${ct}deg)`;let Tt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(q=>q/ot<Math.min(116,We*.23)).at(-1)||5e-5,li=f("#spBar");li.textContent=Tt<1?lc(Tt):Tt+" \u7C73",li.style.width=Tt/ot+"px";let xn=[me.walk,me.grounded,me.inside,H.d<66,We<1060].join("/");if(_e!==xn&&(_e=xn,d.classList.toggle("sp-onfoot",me.grounded),f(".sp-touch").textContent=me.grounded?"\u5DE6\u624B\u79FB\u52A8\u3000\u53F3\u624B\u8F6C\u5934":"\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",f(".sp-desk").textContent=me.grounded?"WASD \u6B65\u884C\u3000Shift \u52A0\u901F\u3000G \u8FD4\u56DE":me.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":We<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",d.classList.toggle("sp-closeup",me.walk||me.inside||H.d<66)),se&&W(oe,We,at),S.hidden=!me.names||me.inside||H.d<46||me.walk||me.isolate||me.cut<90||H.tilt<.233,S.hidden)return;let Bn=[],vn=We<753,As=vn?110:70;M.hidden||Bn.push([0,at-M.offsetHeight-(vn?110:72),M.offsetWidth+42,at]),T.hidden||Bn.push([We-T.offsetWidth-42,0,We,at]);let Es=Math.max(vn?7:11,Math.min(24,Math.round(We*at/46700))),Rs=0,I=(q,re)=>{let te=h[q],ie=me.key===q;if(!ie&&(Rs>=Es||!te.tag||te.level>Math.min(3.5,Math.max(vn?1.13:.73,2300/H.d*(vn?.96:1.165))))){re.hidden=!0;return}let[Ee,Fe,Ae]=te.xy,Ce=mx(Ee,Fe,Math.max(2.4,Ae+2.5)).project(oe);if(Math.abs(Ce.z)>1||Math.abs(Ce.x)>1||Math.abs(Ce.y)>1){re.hidden=!0;return}let Oe=.5*We*(Ce.x+1),Ye=.5*at*(1-Ce.y)-17,lt=Math.max(28,re.textContent.length*(vn?6.1:7.1)+13),Le=[Oe-lt,Ye-18,Oe+lt,Ye+21];if(Le[0]<6||Le[2]>We-9||Le[1]<As||Le[3]>at-(vn?92:68)||Le[2]>We-69&&Le[3]>at/2-163&&Le[1]<at/2+164||Bn.some(et=>!(et[0]>Le[2]+7||et[2]+7<Le[0]||et[1]>Le[3]+5||et[3]+5<Le[1]))){re.hidden=!0;return}Rs++,Bn.push(Le),re.style.left=Oe+"px",re.style.top=Ye+"px",re.classList.toggle("selected",ie),re.hidden=!1};xt.has(me.key)&&I(me.key,xt.get(me.key));for(let[q,re]of St)q!==me.key&&I(q,re)}let yt={323:394,394:323,324:391,391:324,499:500,500:499};function Ue(){let H=yt[j];if(!H)return;let oe=H===499||H===500,me=H===323||H===324||H===500;ft.discard(),Z(),j=H,A.style({era:me?oe?185:323:0,hover:""}),ve(),Ve(),ye();let We=m("year");if(We&&We.focus({preventScroll:!0}),oe)return st(me?"\u5DF2\u5207\u6362\u5230 I \u2665 AUTO \u65E7\u5B57\u724C":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684 I \u2665 CAEE \u5B57\u724C");st(me?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function Ve(){let H=h[Y],oe=g[j];if(b.value=H?Y:"overview",M.hidden=A.mode.grounded||!oe&&(!H||Y==="overview"),d.classList.toggle("sp-active",!M.hidden),d.classList.toggle("sp-angle",!!oe),M.hidden){M.replaceChildren();return}let me=H?.views?.length?H.views:H?.near||[],We=me.find(Es=>tt.has(Es)),at=oe?.id||me[0],$e={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",501:"\u6309\u7AE3\u5DE5\u7167\u7247\u53D6\u666F",502:"\u6309\u53C2\u89C2\u7167\u7247\u53D6\u666F",510:"\u5B9E\u8BAD\u5927\u5385\u63A8\u7ED8",514:"\u8BFE\u7A0B\u573A\u666F\u793A\u610F",515:"\u8BBE\u5907\u4F4D\u7F6E\u793A\u610F",185:"\u65E7\u5B57\u724C",479:"2021 \u5E74\u7167\u7247",480:"2017 \u5E74\u7167\u7247",482:"2023 \u5E74\u8F66\u5C55\u793A\u610F",499:"2026 \u5E74 5 \u6708",500:"\u65E7\u5B57\u724C\u540C\u4F4D\u63A8\u7ED8",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},ot=oe?td(oe.id)+"  \xB7  "+(oe.note||$e[j]||(tt.has(j)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):H.reg?`${t(H.group)}${H.floor?"\u3000"+H.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",ct=at?`<button class="sp-pic" data-sp-photo="${at}" aria-label="\u67E5\u770B${t(g[at].title)}\u7684\u6E32\u67D3\u56FE"><img src="${Hi(at)}" alt="">${n("expand")}</button>`:"",li=`<button data-cmd="angles">${(H?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,xn=oe?`<button data-cmd="outside">${Y==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:We?`<button data-go-view="${We}">\u8FDB\u5165\u5BA4\u5185</button>`:"",vn=j===499||j===500?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u9662\u540D\u4E0E\u8349\u576A\u5B57\u724C">\u5207\u6362\u81F3 ${j===499?"AUTO":"CAEE"}</button>`:yt[j]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${j<390?"2026":"2025"}</button>`:Y==="26"&&[185,479,480,484].includes(j)?'<button data-go-view="499">\u5B57\u724C\u5BF9\u7167</button>':Y==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':xn,As='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';M.innerHTML=`${ct}<div class="sp-info-body"><span>${ot}</span><h2>${t(oe?.title||H.name)}</h2><div class="sp-jumps">${vn}${at?li:""}${!oe||!vn?As:""}</div></div>${y("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function F(){je.reset(),G(!1),Z(),$(),d.classList.contains("sp-clean")&&Me(!1),ft.discard()}function E(H){Y=H,j=0,A.style({key:H,hover:""}),Ve(),ye(),ve(),o("\u5DF2\u9009\u4E2D "+h[H].name)}let ne=()=>A.mode.grounded&&Xe.course.link?Xe.course.link:Xe.anchor?"w"+Xe.anchor:j?"v"+j:Y&&Y!=="overview"?Y:"";function ve(){let H=ne(),oe="#space"+(H?"/"+H:"");location.hash!==oe&&history.replaceState(null,"",oe)}function ue(H,oe=!1,me=!0){A&&(h[H]||(H="overview"),F(),Y=H,j=0,A.locate(H==="overview"?"":H,h[H],oe),ve(),Ve(),ye(),me&&Ge(),o(H==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[H].name))}function Se(H,oe=!0){let me=g[H];if(!me||!A)return;F(),j=+H,Y=me.site;let We=tt.has(j),at=L.blue.has(j);A.shoot(me,We,!0),A.style({night:at,clay:!1}),ve(),Ve(),ye(),oe&&Ge(),o(td(H)+" "+me.title+(We?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function we(){A.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),ue("overview")}function de(H,oe){let me=A.focus(H,oe);if(!me){st("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}!A.mode.grounded&&h[me.key]&&Y!==me.key&&E(me.key),ye()}function he(H="top"){A&&($(),G(!1),je.reset(),L.open(H,Y==="overview"?"":Y,j))}function ye(){let H=A.mode;d.dataset.look=H.night?"night":H.clay?"clay":H.gold?"gold":"sun",f("#spLighting").hidden=H.night||H.clay,f("#spSun").value=Math.round((450-H.sunAz)%360)%360,f("#spAltitude").value=Math.round(H.gold?H.lowEl:H.sunEl),cn(),d.querySelectorAll("[data-tone]").forEach(oe=>Wi(oe,oe.dataset.tone===d.dataset.look)),Wi(m("names"),H.names);for(let oe of T.querySelectorAll("[data-opt]")){let me=oe.dataset.opt;oe.checked=me==="slice"?H.cut<90:H[me],(me==="isolate"||me==="tint")&&(oe.disabled=!A.valid(H.key),oe.closest("label").title=oe.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}C.disabled=H.cut>=90,C.disabled||(C.value=H.cut),f("#spCutLevel").textContent=C.disabled?"\u672A\u5F00\u542F":mr(H.cut)+" \u7C73",k.value=Math.round(H.roof*100),f("#spRoofLevel").textContent=k.value+"%",f("#spArch").hidden=H.key!=="34",f("#spQuality").value=H.performance,f("#spLens").hidden=!H.focal,f("#spIris").value=H.strength,f("#spBlur").textContent=H.strength+"%",m("deep").disabled=!H.focal,m("dof").textContent=H.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",m("dof").prepend(w),m("open").disabled=!le(),ft.sync()}function G(H){T.hidden=!H,m("settings").setAttribute("aria-expanded",String(!!H)),d.classList.toggle("sp-drawer",!!H),H&&(Z(),ye(),m("unsets").focus({preventScroll:!0})),A?.request()}function fe(H){if(H==="dof"&&(A.mode.clay||A.mode.cut<90)){G(!1),st("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}G(!1),se=H,J=[],V.hidden=!1,V.querySelector("span").textContent=H==="step"?"\u9009\u62E9\u8DEF\u9762\u6216\u5BA4\u5185\u5730\u677F\u4F5C\u4E3A\u6B65\u884C\u8D77\u70B9":H==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":H==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",d.classList.add("sp-picking"),ft.discard(),Ge(),A.request()}function U(){ce&&(ce=null,$())}function Z(){U(),se="",J=[],V.hidden=!0,d.classList.remove("sp-picking")}function ee(H,oe){if(!se)return!1;if(U(),A.isBusy()){let me={w:v.clientWidth,h:v.clientHeight};return ce=me,st("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),A.idle().then(()=>{ce===me&&(U(),Pe()&&me.w===v.clientWidth&&me.h===v.clientHeight&&ee(H,oe))}),!0}if(se==="dof"){let me=A.aperture(H,oe);return me?(Z(),ye(),st("\u7126\u5E73\u9762\u7EA6 "+(me<10?lc(me):mr(me)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(st("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(se==="step"){let me=A.groundHit(H,oe);if(!me)return st("\u8BF7\u70B9\u9009\u5730\u9762"),!0;let{inside:We,era:at}=A.mode;return Z(),Xe.land({...me,id:0,az:A.cursor.az,tilt:0,inside:We,era:at,surface:!0,radius:1.6}),!0}if(se==="ground"){if(!A.ground(H,oe))return st("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;Z(),ye(),st("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let me=A.hit(H,oe);if(!me)return st("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;J.length>=2&&(J=[]),J.push(me.p.clone());let We=V.querySelector("span");We.textContent=J.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${lc(J[0].distanceTo(J[1]))}`,A.request()}return!0}function W(H,oe,me){let We=J.map(ot=>ot.clone().project(H)).map(ot=>Math.abs(ot.z)<1?[(ot.x+1)*.5*oe,(1-ot.y)*.5*me]:null),at=V.querySelector("line"),$e=V.querySelectorAll("circle");at.style.display=We.length===2&&We.every(Boolean)?"":"none",$e.forEach((ot,ct)=>{let Tt=We[ct];ot.style.display=Tt?"":"none",Tt&&(ot.setAttribute("cx",Tt[0]),ot.setAttribute("cy",Tt[1]),at.setAttribute("x"+(ct+1),Tt[0]),at.setAttribute("y"+(ct+1),Tt[1]))})}function le(){if(ft.host)return Ne;try{return Ne||JSON.parse(localStorage.getItem(ed)||"null")}catch{return Ne}}async function pe(){let{cursor:H,mode:oe}=A.frame();Ne={cursor:H,mode:oe,chosen:Y,current:j},G(!1),Ge();try{ft.host?(await ft.remember(Ne),st("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(ed,JSON.stringify(Ne)),st("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{st("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}ye()}function ae(){let H=le();if(!H)return;let{cursor:oe,mode:me}=H;if(!oe||!me||["x","y","z","d","fov","az","tilt"].some(ct=>!Number.isFinite(oe[ct]))||oe.d<.073||oe.d>13e3||Math.abs(oe.x)>12e3||Math.abs(oe.y)>12e3){st("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}let We=h[H.chosen]?H.chosen:"overview",at=g[+H.current]?+H.current:0,$e={grounded:!1};for(let ct of Object.keys(A.mode))typeof me[ct]==typeof A.mode[ct]&&($e[ct]=me[ct]);for(let[ct,Tt]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite($e[ct])||$e[ct]<3||$e[ct]>87)&&($e[ct]=g[at]?.sun?.[ct==="sunEl"?2:3]??Tt);let ot={};for(let ct of["x","y","z","az","tilt","d","fov"])ot[ct]=oe[ct];for(let ct of["roll","sx","sy","clip"])ot[ct]=Number.isFinite(oe[ct])?oe[ct]:0;if(ot.ortho=oe.ortho===!0,$e.grounded&&$e.walk&&!ot.ortho){Xe.land({id:at,key:We==="overview"?"":We,inside:!!$e.inside,era:$e.era,eye:A.eyeOf(ot),az:ot.az,tilt:ot.tilt,fov:ot.fov,radius:0,options:$e,surface:!0,restore:!0,cursor:ot});return}F(),Y=We,j=at,Xe.forget(),$e.grounded=!1,A.style({...$e,hover:""}),A.fly(ot,!0),ve(),Ve(),ye(),Ge()}function Me(H){G(!1),Z(),$(),d.classList.toggle("sp-clean",H),document.body.classList.toggle("canvas-only",H),f("#spUnhide").hidden=!H,H&&je.resetHover(),A?.request(),Ge()}function Te(H){d.classList.toggle("sp-wide",H);let oe=m("full");oe.innerHTML=n(H?"exit":"expand"),oe.title=H?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",oe.setAttribute("aria-label",oe.title),Wi(oe,H),A?.resize()}document.addEventListener("fullscreenchange",()=>Te(document.fullscreenElement===d));async function ge(){if(document.fullscreenElement===d||d.classList.contains("sp-wide")){if(document.fullscreenElement===d)try{await document.exitFullscreen()}catch{}Te(!1)}else try{await d.requestFullscreen({navigationUI:"hide"})}catch{Te(!0)}Ge()}function Ie(){M.hidden=!0,d.classList.remove("sp-active"),b.value=h[Y]?Y:"overview",A.style({hover:"",tint:!1}),Ge()}function He(H){je.reset(),Xe.forget(),A.walk(H),ve(),ye(),Ge(),st(H?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}b.addEventListener("change",()=>ue(b.value)),T.addEventListener("change",H=>{let oe=H.target,me=oe.dataset.opt;if(me==="slice"){let We=h[Y]?.xy?.[2]||32;A.style({cut:oe.checked?l(+(We*.61).toFixed(1),1,78):165}),ye()}else me&&(A.style({[me]:oe.checked}),ye());oe===f("#spQuality")&&A.style({performance:oe.value})});function wt(){Z(),A.style({focal:!1}),ye(),G(!1),Ge(),st("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}f("#spIris").addEventListener("input",H=>{let oe=+H.target.value;A.style({strength:oe}),f("#spBlur").textContent=oe+"%",A.request(!0)});function cn(){let H=+f("#spSun").value,oe=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(H/45)%8]+" "+H+"\xB0";f("#spBearing").textContent=oe,f("#spSun").setAttribute("aria-valuetext",oe);let me=f("#spAltitude"),We=me.value+"\xB0";f("#spElevation").textContent=We,me.setAttribute("aria-valuetext",We)}f("#spAltitude").addEventListener("input",H=>{A.style({[A.mode.gold?"lowEl":"sunEl"]:+H.target.value}),cn()}),f("#spSun").addEventListener("input",H=>{let oe=90-+H.target.value;A.style({sunAz:oe<-180?oe+360:oe}),cn()}),C.addEventListener("input",()=>{A.style({cut:+C.value}),f("#spCutLevel").textContent=mr(+C.value)+" \u7C73",A.request(!0)}),k.addEventListener("input",()=>{A.style({roof:+k.value/100}),f("#spRoofLevel").textContent=k.value+"%",A.request(!0)}),d.addEventListener("click",H=>{let oe=H.target.closest("button");if(!oe||oe.closest("#spViews"))return;let{cmd:me,tone:We,place:at,spPhoto:$e,goView:ot}=oe.dataset;if(me==="cancelStarts"){Xe.dialog.close();return}if(oe.dataset.start){Xe.dialog.close(),Xe.start(+oe.dataset.start);return}if(me==="help"){je.reset(),P.showModal();return}if(me==="close"){P.close();return}if(me==="dismiss"){R.close();return}if(A){if(at){ue(at);return}if(ot){Se(+ot);return}if($e){a(+$e,h[Y]?.views.length?"views":"near",Y);return}if(We){A.style({night:We==="night",clay:We==="clay",gold:We==="gold"}),ye();return}switch(me){case"map":r(Y,!0);break;case"deselect":Ie();break;case"north":A.mode.grounded?A.aimAt(0):A.fly({az:0});break;case"top":A.mode.walk&&He(!1),A.fly({tilt:A.cursor.tilt>1.43?.847:1.568});break;case"plus":A.zoom(.737);break;case"minus":A.zoom(1.357);break;case"reset":we();break;case"names":A.style({names:!A.mode.names}),ye();break;case"angles":he("site");break;case"outside":ue(Y);break;case"year":Ue();break;case"foot":Xe.toggle();break;case"starts":bt();break;case"door":Xe.door();break;case"step":Xe.dialog.close(),fe(me);break;case"walk":He(!0);break;case"orbit":A.mode.walk?He(!1):Ge();break;case"settings":G(T.hidden);break;case"unsets":G(!1),m("settings").focus();break;case"ground":case"tape":case"dof":fe(me);break;case"deep":wt();break;case"undo":Z();break;case"save":pe();break;case"open":ae();break;case"browse":he("search");break;case"hide":case"show":Me(me==="hide");break;case"full":ge();break;case"refine":ft.open();break}}}),document.addEventListener("keydown",H=>{if(!Pe()||H.isComposing||H.ctrlKey||H.metaKey||H.altKey||H.defaultPrevented)return;let oe=H.key.toLowerCase();if(oe==="escape")if(!T.hidden)G(!1),m("settings").focus();else if(se)Z();else if(d.classList.contains("sp-clean"))Me(!1);else if(ft.showing())ft.discard();else if(A.mode.grounded)Xe.exit();else if(d.classList.contains("sp-wide"))ge();else if(!M.hidden)Ie();else if(A.mode.walk)He(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(H.target.tagName))return;if(oe==="/")he("search");else if(oe==="?")P.showModal();else if(oe==="f"&&!H.repeat)He(A.mode.grounded||!A.mode.walk);else if(oe==="g"&&!H.repeat)Xe.toggle();else if(oe==="r"&&!H.repeat)bt();else if(oe==="b"&&!H.repeat)se==="dof"?Z():A.mode.focal?wt():(d.classList.contains("sp-clean")&&Me(!1),fe("dof"));else if(oe==="h"&&!H.repeat)ge();else if(oe==="home")we();else if(oe===" "&&!H.repeat&&!H.target.closest("a,button"))Me(!d.classList.contains("sp-clean"));else return}H.preventDefault()});for(let H of[P,R,Xe.dialog])H.addEventListener("click",oe=>{if(oe.target!==H)return;let me=H.getBoundingClientRect();(oe.clientX<me.left||oe.clientX>me.right||oe.clientY<me.top||oe.clientY>me.bottom)&&H.close()});function Vt(H){x.hidden=!1,x.innerHTML=`<p>${t(H)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,d.classList.add("sp-fail")}v.addEventListener("webglcontextlost",H=>{H.preventDefault(),x.hidden=!1,x.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),v.addEventListener("webglcontextrestored",()=>{x.hidden=!0});async function On(){if(!window.WebGL2RenderingContext){Vt("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let H=new co,oe=await H.start();A=Nu(v,H,oe,{display(...me){be(...me),Q||(Q=!0,x.hidden=!0,d.dataset.loaded="yes")},packet:mt,before:()=>je.step()||Xe.course.step(),changing(){U(),ft.discard()},settled:ft.idle}),ye(),ft.connect()}catch(H){console.warn("\u4E09\u7EF4\u6C99\u76D8",H),Vt(/webgl/i.test(H.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":window.CAMPUS?.files?"\u4E09\u7EF4\u6570\u636E\u672A\u80FD\u8F7D\u5165\u3002\u8BF7\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u91CD\u65B0\u6253\u5F00\u8FD9\u4E2A\u6587\u4EF6\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(H){let oe=++O,me=z;if(z=!0,X||(X=On()),await X,!z||oe!==O||!A)return;if(A.enable(!0),H==="browse"){!me&&j===0&&!Y&&ue("overview",!0,!1),ve(),he();return}L.el.open&&L.close(),Xe.dialog.close();let We=Xe.course.from(H);We?(me||ue("overview",!0,!1),await Xe.course.start(We)):/^w\d+$/.test(H)&&Xe.has(+H.slice(1))?(me||ue("overview",!0,!1),await Xe.start(+H.slice(1))):/^v\d+$/.test(H)&&g[H.slice(1)]?Se(+H.slice(1),me):ue(H,!0,me)},leave(){z=!1,je.reset(),En(),ft.discard(),Xe.cancel(),Xe.dialog.close(),P.close(),R.close(),L.close(),Z(),G(!1),document.fullscreenElement===d&&document.exitFullscreen().catch(()=>{}),Te(!1),A?.enable(!1)}};function En(){d.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),f("#spUnhide").hidden=!0,clearTimeout(Re),D.hidden=!0,$()}};})();
