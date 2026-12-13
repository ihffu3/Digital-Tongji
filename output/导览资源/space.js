(()=>{var ic=0,Ro=1,sc=2;var ks=1,rc=2,as=3,fi=0,tn=1,$t=2,Ei=0,os=1,Vs=2,Io=3,Po=4,ac=5;var Ci=100,oc=101,lc=102,cc=103,hc=104,uc=200,dc=201,fc=202,pc=203,Lo=204,Do=205,mc=206,gc=207,xc=208,vc=209,_c=210,yc=211,Mc=212,Sc=213,bc=214,Ir=0,Pr=1,Lr=2,Ji=3,Dr=4,Nr=5,Ur=6,Fr=7,No=0,wc=1,Tc=2,Dn=0,Uo=1,Fo=2,Oo=3,Bo=4,zo=5,ko=6,Vo=7;var Go=300,Ri=301,ls=302,ra=303,aa=304,Ki=1e3,In=1001,Or=1002,Tt=1003,Ac=1004;var Gs=1005;var yt=1006,oa=1007;var hn=1008;var un=1009,Ho=1010,Wo=1011,cs=1012,la=1013,Zt=1014,_n=1015,An=1016,ca=1017,ha=1018,Ii=1020,Xo=35902,qo=35899,Yo=1021,$o=1022,dn=1023,Xn=1026,Zn=1027,Jn=1028,ua=1029,pi=1030,da=1031;var fa=1033,Hs=33776,Ws=33777,Xs=33778,qs=33779,pa=35840,ma=35841,ga=35842,xa=35843,va=36196,_a=37492,ya=37496,Ma=37488,Sa=37489,Ys=37490,ba=37491,wa=37808,Ta=37809,Aa=37810,Ea=37811,Ca=37812,Ra=37813,Ia=37814,Pa=37815,La=37816,Da=37817,Na=37818,Ua=37819,Fa=37820,Oa=37821,Ba=36492,za=36494,ka=36495,Va=36283,Ga=36284,$s=36285,Ha=36286;var Ts=2300,Br=2301,Cr=2302,Mo=2303,So=2400,bo=2401,wo=2402;var Ec=3200;var Zo=0,Cc=1,Kn="",Qt="srgb",As="srgb-linear",Es="linear",ct="srgb";var Rr=7680;var Rc=519,Ic=512,Pc=513,Lc=514,Jo=515,Dc=516,Nc=517,Ko=518,jo=519,Uc=35044,Qo=35048;var el="300 es",gn=2e3,Cs=2001;function $h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fc(){let i=Rs("canvas");return i.style.display="block",i}var Rl={},ji=null;function tl(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function Oc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Oc(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Oc(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ss(...i){let e=i.join(" ");e in Rl||(Rl[e]=!0,ze(...i))}function Bc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zc={[Ir]:Ir,[Lr]:Ur,[Dr]:Dr,[Ji]:Nr,[Pr]:Pr,[Ur]:Lr,[Fr]:Fr,[Nr]:Ji},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Il=1234567,bs=Math.PI/180,Qi=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function nl(i,e){return(i%e+e)%e}function Jh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kh(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function jh(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function Qh(i,e=1){return e-Math.abs(nl(i,e*2)-e)}function eu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function iu(i,e){return i+Math.random()*(e-i)}function su(i){return i*(.5-Math.random())}function ru(i){i!==void 0&&(Il=i);let e=Il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function au(i){return i*bs}function ou(i){return i*Qi}function lu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function il(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),g=r((e-n)/2),f=a((e-n)/2),h=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*g,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*g,o*l);break;case"ZXZ":i.set(c*g,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*x,c*h,o*l);break;case"YXY":i.set(c*h,o*u,c*x,o*l);break;case"ZYZ":i.set(c*x,c*h,o*u,o*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kc(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vc(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var us={DEG2RAD:bs,RAD2DEG:Qi,generateUUID:hs,clamp:je,euclideanModulo:nl,mapLinear:Jh,inverseLerp:Kh,lerp:ws,damp:jh,pingpong:Qh,smoothstep:eu,smootherstep:tu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:au,radToDeg:ou,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:il,setQuaternionFromProperEuler:hu,normalize:Vc,denormalize:kc},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],g=n[s+3],f=r[a+0],h=r[a+1],x=r[a+2],_=r[a+3];if(g!==_||c!==f||l!==h||u!==x){let d=c*f+l*h+u*x+g*_;d<0&&(f=-f,h=-h,x=-x,_=-_,d=-d);let p=1-o;if(d<.9995){let b=Math.acos(d),E=Math.sin(b);p=Math.sin(p*b)/E,o=Math.sin(o*b)/E,c=c*p+f*o,l=l*p+h*o,u=u*p+x*o,g=g*p+_*o}else{c=c*p+f*o,l=l*p+h*o,u=u*p+x*o,g=g*p+_*o;let b=1/Math.sqrt(c*c+l*l+u*u+g*g);c*=b,l*=b,u*=b,g*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],g=r[a],f=r[a+1],h=r[a+2],x=r[a+3];return e[t]=o*x+u*g+c*h-l*f,e[t+1]=c*x+u*f+l*g-o*h,e[t+2]=l*x+u*h+o*f-c*g,e[t+3]=u*x-o*g-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),g=o(r/2),f=c(n/2),h=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*g+l*h*x,this._y=l*h*g-f*u*x,this._z=l*u*x+f*h*g,this._w=l*u*g-f*h*x;break;case"YXZ":this._x=f*u*g+l*h*x,this._y=l*h*g-f*u*x,this._z=l*u*x-f*h*g,this._w=l*u*g+f*h*x;break;case"ZXY":this._x=f*u*g-l*h*x,this._y=l*h*g+f*u*x,this._z=l*u*x+f*h*g,this._w=l*u*g-f*h*x;break;case"ZYX":this._x=f*u*g-l*h*x,this._y=l*h*g+f*u*x,this._z=l*u*x-f*h*g,this._w=l*u*g+f*h*x;break;case"YZX":this._x=f*u*g+l*h*x,this._y=l*h*g+f*u*x,this._z=l*u*x-f*h*g,this._w=l*u*g-f*h*x;break;case"XZY":this._x=f*u*g-l*h*x,this._y=l*h*g-f*u*x,this._z=l*u*x+f*h*g,this._w=l*u*g+f*h*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],g=t[10],f=n+o+g;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>g){let h=2*Math.sqrt(1+n-o-g);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>g){let h=2*Math.sqrt(1+o-n-g);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+g-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+c*l+a*g-o*u,this.y=n+c*u+o*l-r*g,this.z=s+c*g+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new J,Pl=new Ln,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],g=n[7],f=n[2],h=n[5],x=n[8],_=s[0],d=s[3],p=s[6],b=s[1],E=s[4],S=s[7],T=s[2],w=s[5],m=s[8];return r[0]=a*_+o*b+c*T,r[3]=a*d+o*E+c*w,r[6]=a*p+o*S+c*m,r[1]=l*_+u*b+g*T,r[4]=l*d+u*E+g*w,r[7]=l*p+u*S+g*m,r[2]=f*_+h*b+x*T,r[5]=f*d+h*E+x*w,r[8]=f*p+h*S+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],g=u*a-o*l,f=o*c-u*r,h=l*r-a*c,x=t*g+n*f+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=g*_,e[1]=(s*l-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},no=new Ve,Ll=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var Ke=uu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Rs("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},du=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var fu=0,so=new J,nn=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=yt,a=hn,o=dn,c=un,l=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=hs(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Go)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Go;nn.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],g=c[8],f=c[1],h=c[5],x=c[9],_=c[2],d=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(g-_)<.01&&Math.abs(x-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(g+_)<.1&&Math.abs(x+d)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(h+1)/2,T=(p+1)/2,w=(u+f)/4,m=(g+_)/4,y=(x+d)/4;return E>S&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=m/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-x)*(d-x)+(g-_)*(g-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(d-x)/b,this.y=(g-_)/b,this.z=(f-u)/b,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kr=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oi=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,g,f,h,x,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,g,f,h,x,_,d)}set(e,t,n,s,r,a,o,c,l,u,g,f,h,x,_,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=g,p[14]=f,p[3]=h,p[7]=x,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let f=a*u,h=a*g,x=o*u,_=o*g;t[0]=c*u,t[4]=-c*g,t[8]=l,t[1]=h+x*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=x+h*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,h=c*g,x=l*u,_=l*g;t[0]=f+_*o,t[4]=x*o-h,t[8]=a*l,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=h*o-x,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,h=c*g,x=l*u,_=l*g;t[0]=f-_*o,t[4]=-a*g,t[8]=x+h*o,t[1]=h+x*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,h=a*g,x=o*u,_=o*g;t[0]=c*u,t[4]=x*l-h,t[8]=f*l+_,t[1]=c*g,t[5]=_*l+f,t[9]=h*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,h=a*l,x=o*c,_=o*l;t[0]=c*u,t[4]=_-f*g,t[8]=x*g+h,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*g+x,t[10]=f-_*g}else if(e.order==="XZY"){let f=a*c,h=a*l,x=o*c,_=o*l;t[0]=c*u,t[4]=-g,t[8]=l*u,t[1]=f*g+_,t[5]=a*u,t[9]=h*g-x,t[2]=x*g-h,t[6]=o*u,t[10]=_*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pu,e,mu)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ti.crossVectors(n,rn),ti.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ti.crossVectors(n,rn)),ti.normalize(),rr.crossVectors(rn,ti),s[0]=ti.x,s[4]=rr.x,s[8]=rn.x,s[1]=ti.y,s[5]=rr.y,s[9]=rn.y,s[2]=ti.z,s[6]=rr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],g=n[5],f=n[9],h=n[13],x=n[2],_=n[6],d=n[10],p=n[14],b=n[3],E=n[7],S=n[11],T=n[15],w=s[0],m=s[4],y=s[8],F=s[12],A=s[1],D=s[5],U=s[9],V=s[13],P=s[2],K=s[6],Q=s[10],G=s[14],ne=s[3],N=s[7],se=s[11],H=s[15];return r[0]=a*w+o*A+c*P+l*ne,r[4]=a*m+o*D+c*K+l*N,r[8]=a*y+o*U+c*Q+l*se,r[12]=a*F+o*V+c*G+l*H,r[1]=u*w+g*A+f*P+h*ne,r[5]=u*m+g*D+f*K+h*N,r[9]=u*y+g*U+f*Q+h*se,r[13]=u*F+g*V+f*G+h*H,r[2]=x*w+_*A+d*P+p*ne,r[6]=x*m+_*D+d*K+p*N,r[10]=x*y+_*U+d*Q+p*se,r[14]=x*F+_*V+d*G+p*H,r[3]=b*w+E*A+S*P+T*ne,r[7]=b*m+E*D+S*K+T*N,r[11]=b*y+E*U+S*Q+T*se,r[15]=b*F+E*V+S*G+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],g=e[6],f=e[10],h=e[14],x=e[3],_=e[7],d=e[11],p=e[15],b=c*h-l*f,E=o*h-l*g,S=o*f-c*g,T=a*h-l*u,w=a*f-c*u,m=a*g-o*u;return t*(_*b-d*E+p*S)-n*(x*b-d*T+p*w)+s*(x*E-_*T+p*m)-r*(x*S-_*w+d*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],g=e[9],f=e[10],h=e[11],x=e[12],_=e[13],d=e[14],p=e[15],b=t*o-n*a,E=t*c-s*a,S=t*l-r*a,T=n*c-s*o,w=n*l-r*o,m=s*l-r*c,y=u*_-g*x,F=u*d-f*x,A=u*p-h*x,D=g*d-f*_,U=g*p-h*_,V=f*p-h*d,P=b*V-E*U+S*D+T*A-w*F+m*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/P;return e[0]=(o*V-c*U+l*D)*K,e[1]=(s*U-n*V-r*D)*K,e[2]=(_*m-d*w+p*T)*K,e[3]=(f*w-g*m-h*T)*K,e[4]=(c*A-a*V-l*F)*K,e[5]=(t*V-s*A+r*F)*K,e[6]=(d*S-x*m-p*E)*K,e[7]=(u*m-f*S+h*E)*K,e[8]=(a*U-o*A+l*y)*K,e[9]=(n*A-t*U-r*y)*K,e[10]=(x*w-_*S+p*b)*K,e[11]=(g*S-u*w-h*b)*K,e[12]=(o*F-a*D-c*y)*K,e[13]=(t*D-n*F+s*y)*K,e[14]=(_*E-x*T-d*b)*K,e[15]=(u*T-g*E+f*b)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,g=o+o,f=r*l,h=r*u,x=r*g,_=a*u,d=a*g,p=o*g,b=c*l,E=c*u,S=c*g,T=n.x,w=n.y,m=n.z;return s[0]=(1-(_+p))*T,s[1]=(h+S)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(h-S)*w,s[5]=(1-(f+p))*w,s[6]=(d+b)*w,s[7]=0,s[8]=(x+E)*m,s[9]=(d-b)*m,s[10]=(1-(f+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),c=Fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,u=1/o,g=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=g,Sn.elements[9]*=g,Sn.elements[10]*=g,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2*r/(t-e),g=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s),x,_;if(c)x=r/(a-r),_=a*r/(a-r);else if(o===gn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Cs)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=g,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),h=-(n+s)/(n-s),x,_;if(c)x=1/(a-r),_=a/(a-r);else if(o===gn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Cs)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=g,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fi=new J,Sn=new Qe,pu=new J(0,0,0),mu=new J(1,1,1),ti=new J,rr=new J,rn=new J,Nl=new Qe,Ul=new Ln,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],g=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gu=0,Fl=new J,Oi=new Ln,zn=new Qe,ar=new J,gs=new J,xu=new J,vu=new Ln,Ol=new J(1,0,0),Bl=new J(0,1,0),zl=new J(0,0,1),kl={type:"added"},_u={type:"removed"},Bi={type:"childadded",child:null},ro={type:"childremoved",child:null},ln=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new li,n=new Ln,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ve}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(zl,e)}translateOnAxis(e,t){return Fl.copy(e).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(gs,ar,this.up):zn.lookAt(ar,gs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(zn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_u),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let g=c[l];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),g=a(e.shapes),f=a(e.skeletons),h=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new J(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},yu={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),p=this._getHandJoint(l,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],f=u.position.distanceTo(g.position),h=.02,x=.005;l.inputState.pinching&&f>h+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},or={h:0,s:0,l:0};function ao(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=nl(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ao(a,r,e+1/3),this.g=ao(a,r,e),this.b=ao(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ke.workingToColorSpace(Yt.copy(this),e),Math.round(je(Yt.r*255,0,255))*65536+Math.round(je(Yt.g*255,0,255))*256+Math.round(je(Yt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let g=a-o;switch(l=u<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Qt){Ke.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(or);let n=ws(ni.h,or.h,t),s=ws(ni.s,or.s,t),r=ws(ni.l,or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new qe;qe.NAMES=Gc;var qn=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new J,kn=new J,oo=new J,Vn=new J,zi=new J,ki=new J,Vl=new J,lo=new J,co=new J,ho=new J,uo=new gt,fo=new gt,po=new gt,ai=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),kn.subVectors(n,t),oo.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(kn),c=bn.dot(oo),l=kn.dot(kn),u=kn.dot(oo),g=a*l-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,h=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-h-x,x,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,n),po.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uo,r.x),a.addScaledVector(fo,r.y),a.addScaledVector(po,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),kn.subVectors(e,t),bn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),bn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),ki.subVectors(r,n),lo.subVectors(e,n);let c=zi.dot(lo),l=ki.dot(lo);if(c<=0&&l<=0)return t.copy(n);co.subVectors(e,s);let u=zi.dot(co),g=ki.dot(co);if(u>=0&&g<=u)return t.copy(s);let f=c*g-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(zi,a);ho.subVectors(e,r);let h=zi.dot(ho),x=ki.dot(ho);if(x>=0&&h<=x)return t.copy(r);let _=h*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(ki,o);let d=u*x-h*g;if(d<=0&&g-u>=0&&h-x>=0)return Vl.subVectors(r,s),o=(g-u)/(g-u+(h-x)),t.copy(s).addScaledVector(Vl,o);let p=1/(d+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(zi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),cr.subVectors(this.max,xs),Vi.subVectors(e.a,xs),Gi.subVectors(e.b,xs),Hi.subVectors(e.c,xs),ii.subVectors(Gi,Vi),si.subVectors(Hi,Gi),yi.subVectors(Vi,Hi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-yi.z,yi.y,ii.z,0,-ii.x,si.z,0,-si.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-si.y,si.x,0,-yi.y,yi.x,0];return!mo(t,Vi,Gi,Hi,cr)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,Vi,Gi,Hi,cr))?!1:(hr.crossVectors(ii,si),t=[hr.x,hr.y,hr.z],mo(t,Vi,Gi,Hi,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new J,new J,new J,new J,new J,new J,new J,new J],wn=new J,lr=new xn,Vi=new J,Gi=new J,Hi=new J,ii=new J,si=new J,yi=new J,xs=new J,cr=new J,hr=new J,Mi=new J;function mo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Lt=new J,ur=new We,Mu=0,Bt=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vc(e,this.array)}};var Is=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Su=new xn,vs=new J,go=new J,vn=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Su.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(go)),this.expandByPoint(vs.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bu=0,mn=new Qe,xo=new ln,Wi=new J,an=new xn,_s=new xn,Ot=new J,en=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?Ps:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(an.min,_s.min),an.expandByPoint(Ot),Ot.addVectors(an.max,_s.max),an.expandByPoint(Ot)):(an.expandByPoint(_s.min),an.expandByPoint(_s.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ot.fromBufferAttribute(o,l),c&&(Wi.fromBufferAttribute(e,l),Ot.add(Wi)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new J,c[F]=new J;let u=new J,g=new J,f=new J,h=new We,x=new We,_=new We,d=new J,p=new J;function b(F,A,D){l[F]=l[A]=l[D]=1,u.fromBufferAttribute(n,F),g.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),h.fromBufferAttribute(r,F),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),g.sub(u),f.sub(u),x.sub(h),_.sub(h);let U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(d.copy(g).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(U),p.copy(f).multiplyScalar(x.x).addScaledVector(g,-_.x).multiplyScalar(U),o[F].add(d),o[A].add(d),o[D].add(d),c[F].add(p),c[A].add(p),c[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,A=E.length;F<A;++F){let D=E[F],U=D.start,V=D.count;for(let P=U,K=U+V;P<K;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new J,T=new J,w=new J,m=new J;function y(F){w.fromBufferAttribute(s,F),m.copy(w);let A=o[F];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),T.crossVectors(m,A);let U=T.dot(c[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,U)}for(let F=0,A=n.count;F<A;++F)l[F]&&y(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,a=new J,o=new J,c=new J,l=new J,u=new J,g=new J;if(e)for(let f=0,h=e.count;f<h;f+=3){let x=e.getX(f+0),_=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,g=o.normalized,f=new l.constructor(c.length*u),h=0,x=0;for(let _=0,d=c.length;_<d;_++){o.isInterleavedBufferAttribute?h=c[_]*o.data.stride+o.offset:h=c[_]*u;for(let p=0;p<u;p++)f[x++]=l[h++]}return new Bt(f,u,g)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,g=l.length;u<g;u++){let f=l[u],h=e(f,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let g=0,f=l.length;g<f;g++){let h=l[g];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],g=r[l];for(let f=0,h=g.length;f<h;f++)u.push(g[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vo=new J,wu=new J,Tu=new Ve,on=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vo.subVectors(n,t).cross(wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tu.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Au=0,ci=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=os,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new on().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hn=new J,_o=new J,dr=new J,fr=new J,is=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_o.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(_o);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=fr.dot(this.direction),c=-fr.dot(dr),l=fr.lengthSq(),u=Math.abs(1-a*a),g,f,h,x;if(u>0)if(g=a*c-o,f=a*o-c,x=r*u,g>=0)if(f>=-x)if(f<=x){let _=1/u;g*=_,f*=_,h=g*(g+a*f+2*o)+f*(a*g+f+2*c)+l}else f=r,g=Math.max(0,-(a*f+o)),h=-g*g+f*(f+2*c)+l;else f=-r,g=Math.max(0,-(a*f+o)),h=-g*g+f*(f+2*c)+l;else f<=-x?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-c),r),h=-g*g+f*(f+2*c)+l):f<=x?(g=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-c),r),h=-g*g+f*(f+2*c)+l);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),h=-g*g+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(_o).addScaledVector(dr,f),h}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-f.z)*g,c=(e.max.z-f.z)*g):(o=(e.max.z-f.z)*g,c=(e.min.z-f.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,g=e.x-a.x,f=e.y-a.y,h=e.z-a.z,x=t.x-a.x,_=t.y-a.y,d=t.z-a.z,p=n.x-a.x,b=n.y-a.y,E=n.z-a.z,S=Math.abs(c),T=Math.abs(l),w=Math.abs(u),m,y,F,A,D,U,V,P,K,Q,G,ne;if(S>=T&&S>=w?(F=c,U=g,K=x,ne=p,c>=0?(m=l,y=u,A=f,D=h,V=_,P=d,Q=b,G=E):(m=u,y=l,A=h,D=f,V=d,P=_,Q=E,G=b)):T>=w?(F=l,U=f,K=_,ne=b,l>=0?(m=u,y=c,A=h,D=g,V=d,P=x,Q=E,G=p):(m=c,y=u,A=g,D=h,V=x,P=d,Q=p,G=E)):(F=u,U=h,K=d,ne=E,u>=0?(m=c,y=l,A=g,D=f,V=x,P=_,Q=p,G=b):(m=l,y=c,A=f,D=g,V=_,P=x,Q=b,G=p)),F===0)return null;let N=m/F,se=y/F,H=1/F,ae=A-N*U,he=D-se*U,X=V-N*K,de=P-se*K,xe=Q-N*ne,we=G-se*ne,pe=xe*de-we*X,Ne=ae*we-he*xe,et=X*he-de*ae;if(s){if(pe<0||Ne<0||et<0)return null}else if((pe<0||Ne<0||et<0)&&(pe>0||Ne>0||et>0))return null;let Ue=pe+Ne+et;if(Ue===0)return null;let Pe=H*(pe*U+Ne*K+et*ne);return(Ue>0?Pe<0:Pe>0)?null:this.at(Pe/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gr=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gl=new Qe,Si=new is,pr=new vn,Hl=new J,mr=new J,gr=new J,xr=new J,yo=new J,vr=new J,Wl=new J,_r=new J,zt=class extends ln{constructor(e=new en,t=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],g=r[c];u!==0&&(yo.fromBufferAttribute(g,e),a?vr.addScaledVector(yo,u):vr.addScaledVector(yo.sub(t),u))}t.add(vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(pr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(pr,Hl)===null||Si.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(Gl.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let d=f[x],p=a[d.materialIndex],b=Math.max(d.start,h.start),E=Math.min(o.count,Math.min(d.start+d.count,h.start+h.count));for(let S=b,T=E;S<T;S+=3){let w=o.getX(S),m=o.getX(S+1),y=o.getX(S+2);s=yr(this,p,e,n,l,u,g,w,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let d=x,p=_;d<p;d+=3){let b=o.getX(d),E=o.getX(d+1),S=o.getX(d+2);s=yr(this,a,e,n,l,u,g,b,E,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let d=f[x],p=a[d.materialIndex],b=Math.max(d.start,h.start),E=Math.min(c.count,Math.min(d.start+d.count,h.start+h.count));for(let S=b,T=E;S<T;S+=3){let w=S,m=S+1,y=S+2;s=yr(this,p,e,n,l,u,g,w,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let d=x,p=_;d<p;d+=3){let b=d,E=d+1,S=d+2;s=yr(this,a,e,n,l,u,g,b,E,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Eu(i,e,t,n,s,r,a,o){let c;if(e.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===fi,o),c===null)return null;_r.copy(o),_r.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_r);return l<t.near||l>t.far?null:{distance:l,point:_r.clone(),object:i}}function yr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,mr),i.getVertexPosition(c,gr),i.getVertexPosition(l,xr);let u=Eu(i,e,t,n,mr,gr,xr,Wl);if(u){let g=new J;ai.getBarycoord(Wl,mr,gr,xr,g),s&&(u.uv=ai.getInterpolatedAttribute(s,o,c,l,g,new We)),r&&(u.uv1=ai.getInterpolatedAttribute(r,o,c,l,g,new We)),a&&(u.normal=ai.getInterpolatedAttribute(a,o,c,l,g,new J),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new J,materialIndex:0};ai.getNormal(mr,gr,xr,f.normal),u.face=f,u.barycoord=g}return u}var Ti=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Tt,u=Tt,g,f){super(null,a,o,c,l,u,s,r,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new Qe,Xl=new Qe,Mr=[],ql=new xn,Cu=new Qe,ys=new zt,Ms=new vn,Ai=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),ql.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(ql)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Ms.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Xl.multiplyMatrices(n,Xi),ys.matrixWorld=Xl,ys.raycast(e,Mr);for(let a=0,o=Mr.length;a<o;a++){let c=Mr[a];c.instanceId=r,c.object=this,t.push(c)}Mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,Jn,_n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bi=new vn,Ru=new We(.5,.5),Sr=new J,Yn=class{constructor(e=new on,t=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],g=r[5],f=r[6],h=r[7],x=r[8],_=r[9],d=r[10],p=r[11],b=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(l-a,h-u,p-x,T-b).normalize(),s[1].setComponents(l+a,h+u,p+x,T+b).normalize(),s[2].setComponents(l+o,h+g,p+_,T+E).normalize(),s[3].setComponents(l-o,h-g,p-_,T-E).normalize(),n)s[4].setComponents(c,f,d,S).normalize(),s[5].setComponents(l-c,h-f,p-d,T-S).normalize();else if(s[4].setComponents(l-c,h-f,p-d,T-S).normalize(),t===gn)s[5].setComponents(l+c,h+f,p+d,T+S).normalize();else if(t===Cs)s[5].setComponents(c,f,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Ru.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yl=new Qe,Hr=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yn),n[s].setFromProjectionMatrix(Yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$l=new Qe,To=new is,br=new vn,wr=new J,Ds=class extends ln{constructor(e=new en,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;$l.copy(s).invert(),To.copy(e.ray).applyMatrix4($l);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,g=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let x=f,_=h;x<_;x++){let d=l.getX(x);wr.fromBufferAttribute(g,d),Zl(wr,d,c,s,e,t,this)}}else{let f=Math.max(0,a.start),h=Math.min(g.count,a.start+a.count);for(let x=f,_=h;x<_;x++)wr.fromBufferAttribute(g,x),Zl(wr,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zl(i,e,t,n,s,r,a){let o=To.distanceSqToPoint(i);if(o<t){let c=new J;To.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ns=class extends nn{constructor(e=[],t=Ri,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var sn=class extends nn{constructor(e,t,n=Zt,s,r,a,o=Tt,c=Tt,l,u=Xn,g=1){if(u!==Xn&&u!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:g};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Us=class extends sn{constructor(e,t=Zt,n=Ri,s,r,a=Tt,o=Tt,c,l=Xn){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fs=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],g=[],f=0,h=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(g,2));function x(_,d,p,b,E,S,T,w,m,y,F){let A=S/m,D=T/y,U=S/2,V=T/2,P=w/2,K=m+1,Q=y+1,G=0,ne=0,N=new J;for(let se=0;se<Q;se++){let H=se*D-V;for(let ae=0;ae<K;ae++){let he=ae*A-U;N[_]=he*b,N[d]=H*E,N[p]=P,l.push(N.x,N.y,N.z),N[_]=0,N[d]=0,N[p]=w>0?1:-1,u.push(N.x,N.y,N.z),g.push(ae/m),g.push(1-se/y),G+=1}}for(let se=0;se<y;se++)for(let H=0;H<m;H++){let ae=f+H+K*se,he=f+H+K*(se+1),X=f+(H+1)+K*(se+1),de=f+(H+1)+K*se;c.push(ae,he,de),c.push(he,X,de),ne+=6}o.addGroup(h,ne,F),h+=ne,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $n=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,g=e/o,f=t/c,h=[],x=[],_=[],d=[];for(let p=0;p<u;p++){let b=p*f-a;for(let E=0;E<l;E++){let S=E*g-r;x.push(S,-b,0),_.push(0,0,1),d.push(E/o),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let E=b+l*p,S=b+l*(p+1),T=b+1+l*(p+1),w=b+1+l*p;h.push(E,S,w),h.push(S,T,w)}this.setIndex(h),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jl(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function Jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Iu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Hc={clone:Pi,merge:Jt},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=Iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qr=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yr=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$r=class extends hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:So,endingEnd:So}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bo:r=e,o=2*t-n;break;case wo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bo:a=e,c=2*n-t;break;case wo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,h=this._weightNext,x=(n-t)/(s-t),_=x*x,d=_*x,p=-f*d+2*f*_-f*x,b=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*x+1,E=(-1-h)*d+(1.5+h)*_+.5*x,S=h*d-h*_;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+b*a[l+T]+E*a[c+T]+S*a[g+T];return r}},Zr=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),g=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*g+a[c+f]*u;return r}},Jr=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kr=class extends hi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let x=(n-t)/(s-t),_=1-x;for(let d=0;d!==o;++d)r[d]=a[l+d]*_+a[c+d]*x;return r}let f=o*2,h=e-1;for(let x=0;x!==o;++x){let _=a[l+x],d=a[c+x],p=h*f+x*2,b=g[p],E=g[p+1],S=e*f+x*2,T=u[S],w=u[S+1],m=Nu(n,t,b,T,s);r[x]=Wc(m,_,E,w,d)}return r}};function Wc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Du(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Du(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Tr(e.settings)&&(n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break;case Mo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Tr(this.settings)&&(Kl(this.settings.inTangents,e),Kl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Tr(this.settings)&&(jl(this.settings.inTangents,e),jl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Zh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let g=o*n,f=g-n,h=g+n;for(let x=0;x!==n;++x){let _=t[g+x];if(_!==t[f+x]||_!==t[h+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let g=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[g+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Tr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Br;var ui=class extends cn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Ts;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};jr.prototype.ValueTypeName="color";var Qr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="number";var ea=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},Os=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends cn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Ts;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="vector";var na=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,g){return l.push(u,g),this},this.removeHandler=function(u){let g=l.indexOf(u);return g!==-1&&l.splice(g,2),this},this.getHandler=function(u){for(let g=0,f=l.length;g<f;g+=2){let h=l[g],x=l[g+1];if(h.global&&(h.lastIndex=0),h.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xc=new na,ia=class{constructor(e){this.manager=e!==void 0?e:Xc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new J,Er=new Ln,Rn=new J,Bs=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,Er,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Er,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ar,Er,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Er,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ri=new J,Ql=new We,ec=new We,Gt=class extends Bs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Ql,ec),t.subVectors(ec,Ql)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tn=class extends Bs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yi=-90,$i=1,rs=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Yi,$i,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Yi,$i,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Yi,$i,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Yi,$i,e,t);o.layers=this.layers,this.add(o);let c=new Gt(Yi,$i,e,t);c.layers=this.layers,this.add(c);let l=new Gt(Yi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,f,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sa=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var al="\\[\\]\\.:\\/",Uu=new RegExp("["+al+"]","g"),ol="[^"+al+"]",Fu="[^"+al.replace("\\.","")+"]",Ou=/((?:WC+[\/:])*)/.source.replace("WC",ol),Bu=/(WCOD+)?/.source.replace("WCOD",Fu),zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),ku=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Vu=new RegExp("^"+Ou+Bu+zu+ku+"$"),Gu=["material","materials","bones","map"],Ao=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uu,"")}static parseTrackName(e){let t=Vu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Ao;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);var tc=new Qe,zs=class{constructor(e,t,n=0,s=1/0){this.ray=new is(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tc),this}intersectObject(e,t=!0,n=[]){return Eo(e,this,n,t),n.sort(nc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eo(e[s],this,n,t);return n.sort(nc),n}};function nc(i,e){return i.distance-e.distance}function Eo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Eo(r[a],e,t,!0)}}var Co=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ll(i,e,t,n){let s=Hu(n);switch(t){case Yo:return i*e;case Jn:return i*e/s.components*s.byteLength;case ua:return i*e/s.components*s.byteLength;case pi:return i*e*2/s.components*s.byteLength;case da:return i*e*2/s.components*s.byteLength;case $o:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case fa:return i*e*4/s.components*s.byteLength;case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:case xa:return Math.max(i,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(e,8)/2;case va:case _a:case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ys:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case za:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $s:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hu(i){switch(i){case un:case Ho:return{byteLength:1,components:1};case cs:case Wo:case An:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case Zt:case la:case _n:return{byteLength:4,components:1};case Xo:case qo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xu(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,g=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,c,l){let u=c.array,g=c.updateRanges;if(i.bindBuffer(l,o),g.length===0)i.bufferSubData(l,0,u);else{g.sort((h,x)=>h.start-x.start);let f=0;for(let h=1;h<g.length;h++){let x=g[f],_=g[h];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,g[f]=_)}g.length=f+1;for(let h=0,x=g.length;h<x;h++){let _=g[h];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ju=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,md=`#define PI 3.141592653589793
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
} // validated`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Hd=`uniform sampler2D dfgLUT;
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tf=`#if defined( USE_POINTS_UV )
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
#endif`,nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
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
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`#ifdef USE_MORPHTARGETS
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
#endif`,cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mf=`#ifdef USE_NORMALMAP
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
#endif`,gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,If=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pf=`float getShadowMask() {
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
}`,Lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`uniform float backgroundBlurriness;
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`#include <common>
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
}`,Qf=`#if DEPTH_PACKING == 3200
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
}`,ep=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,hp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,dp=`#define NORMAL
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
}`,fp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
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
}`,gp=`#define STANDARD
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
}`,xp=`#define STANDARD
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
}`,vp=`#define TOON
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
}`,_p=`#define TOON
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
}`,yp=`uniform float size;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,bp=`uniform vec3 color;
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
}`,wp=`uniform float rotation;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:qu,alphahash_pars_fragment:Yu,alphamap_fragment:$u,alphamap_pars_fragment:Zu,alphatest_fragment:Ju,alphatest_pars_fragment:Ku,aomap_fragment:ju,aomap_pars_fragment:Qu,batching_pars_vertex:ed,batching_vertex:td,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:od,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:cd,clipping_planes_vertex:hd,color_fragment:ud,color_pars_fragment:dd,color_pars_vertex:fd,color_vertex:pd,common:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:xd,displacementmap_vertex:vd,emissivemap_fragment:_d,emissivemap_pars_fragment:yd,colorspace_fragment:Md,colorspace_pars_fragment:Sd,envmap_fragment:bd,envmap_common_pars_fragment:wd,envmap_pars_fragment:Td,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:Od,envmap_vertex:Ed,fog_vertex:Cd,fog_pars_vertex:Rd,fog_fragment:Id,fog_pars_fragment:Pd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Dd,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:kd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,lightprobes_pars_fragment:Yd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:Kd,map_fragment:jd,map_pars_fragment:Qd,map_particle_fragment:ef,map_particle_pars_fragment:tf,metalnessmap_fragment:nf,metalnessmap_pars_fragment:sf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:of,morphtarget_pars_vertex:lf,morphtarget_vertex:cf,normal_fragment_begin:hf,normal_fragment_maps:uf,normal_pars_fragment:df,normal_pars_vertex:ff,normal_vertex:pf,normalmap_pars_fragment:mf,clearcoat_normal_fragment_begin:gf,clearcoat_normal_fragment_maps:xf,clearcoat_pars_fragment:vf,iridescence_pars_fragment:_f,opaque_fragment:yf,packing:Mf,premultiplied_alpha_fragment:Sf,project_vertex:bf,dithering_fragment:wf,dithering_pars_fragment:Tf,roughnessmap_fragment:Af,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:Cf,shadowmap_pars_vertex:Rf,shadowmap_vertex:If,shadowmask_pars_fragment:Pf,skinbase_vertex:Lf,skinning_pars_vertex:Df,skinning_vertex:Nf,skinnormal_vertex:Uf,specularmap_fragment:Ff,specularmap_pars_fragment:Of,tonemapping_fragment:Bf,tonemapping_pars_fragment:zf,transmission_fragment:kf,transmission_pars_fragment:Vf,uv_pars_fragment:Gf,uv_pars_vertex:Hf,uv_vertex:Wf,worldpos_vertex:Xf,background_vert:qf,background_frag:Yf,backgroundCube_vert:$f,backgroundCube_frag:Zf,cube_vert:Jf,cube_frag:Kf,depth_vert:jf,depth_frag:Qf,distance_vert:ep,distance_frag:tp,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:ap,meshbasic_frag:op,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:hp,meshmatcap_frag:up,meshnormal_vert:dp,meshnormal_frag:fp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:xp,meshtoon_vert:vp,meshtoon_frag:_p,points_vert:yp,points_frag:Mp,shadow_vert:Sp,shadow_frag:bp,sprite_vert:wp,sprite_frag:Tp},Te={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Un={basic:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Jt([Te.common,Te.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Jt([Te.lights,Te.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Un.physical={uniforms:Jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Wa={r:0,b:0,g:0},Ap=new Qe,ph=new Ve;ph.set(-1,0,0,0,1,0,0,0,1);function Ep(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,c,l,u=null,g=0,f=null;function h(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let S=b.backgroundBlurriness>0;E=e.get(E,S)}return E}function x(b){let E=!1,S=h(b);S===null?d(a,o):S&&S.isColor&&(d(S,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,E){let S=h(E);S&&S.isCubeTexture?(l===void 0&&(l=new zt(new ss(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Pi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ph),l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==ct,(u!==S||g!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,g=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new zt(new $n(2,2),new It({name:"BackgroundMaterial",uniforms:Pi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||g!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,g=S.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,E){b.getRGB(Wa,rl(i)),t.buffers.color.setClear(Wa.r,Wa.g,Wa.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,d(a,o)},render:x,addToRenderList:_,dispose:p}}function Cp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,U,V,P,K){let Q=!1,G=g(D,P,V,U);r!==G&&(r=G,l(r.object)),Q=h(D,P,V,K),Q&&x(D,P,V,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,S(D,U,V,P),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function g(D,U,V,P){let K=P.wireframe===!0,Q=n[U.id];Q===void 0&&(Q={},n[U.id]=Q);let G=D.isInstancedMesh===!0?D.id:0,ne=Q[G];ne===void 0&&(ne={},Q[G]=ne);let N=ne[V.id];N===void 0&&(N={},ne[V.id]=N);let se=N[K];return se===void 0&&(se=f(c()),N[K]=se),se}function f(D){let U=[],V=[],P=[];for(let K=0;K<t;K++)U[K]=0,V[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:P,object:D,attributes:{},index:null}}function h(D,U,V,P){let K=r.attributes,Q=U.attributes,G=0,ne=V.getAttributes();for(let N in ne)if(ne[N].location>=0){let H=K[N],ae=Q[N];if(ae===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),H===void 0||H.attribute!==ae||ae&&H.data!==ae.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function x(D,U,V,P){let K={},Q=U.attributes,G=0,ne=V.getAttributes();for(let N in ne)if(ne[N].location>=0){let H=Q[N];H===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(H=D.instanceColor));let ae={};ae.attribute=H,H&&H.data&&(ae.data=H.data),K[N]=ae,G++}r.attributes=K,r.attributesNum=G,r.index=P}function _(){let D=r.newAttributes;for(let U=0,V=D.length;U<V;U++)D[U]=0}function d(D){p(D,0)}function p(D,U){let V=r.newAttributes,P=r.enabledAttributes,K=r.attributeDivisors;V[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),K[D]!==U&&(i.vertexAttribDivisor(D,U),K[D]=U)}function b(){let D=r.newAttributes,U=r.enabledAttributes;for(let V=0,P=U.length;V<P;V++)U[V]!==D[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function E(D,U,V,P,K,Q,G){G===!0?i.vertexAttribIPointer(D,U,V,K,Q):i.vertexAttribPointer(D,U,V,P,K,Q)}function S(D,U,V,P){_();let K=P.attributes,Q=V.getAttributes(),G=U.defaultAttributeValues;for(let ne in Q){let N=Q[ne];if(N.location>=0){let se=K[ne];if(se===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),se!==void 0){let H=se.normalized,ae=se.itemSize,he=e.get(se);if(he===void 0)continue;let X=he.buffer,de=he.type,xe=he.bytesPerElement,we=de===i.INT||de===i.UNSIGNED_INT||se.gpuType===la;if(se.isInterleavedBufferAttribute){let pe=se.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,et=se.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue,pe.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)d(N.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ue=0;Ue<N.locationSize;Ue++)E(N.location+Ue,ae/N.locationSize,de,H,Ne*xe,(et+ae/N.locationSize*Ue)*xe,we)}else{if(se.isInstancedBufferAttribute){for(let pe=0;pe<N.locationSize;pe++)p(N.location+pe,se.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<N.locationSize;pe++)d(N.location+pe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pe=0;pe<N.locationSize;pe++)E(N.location+pe,ae/N.locationSize,de,H,ae*xe,ae/N.locationSize*pe*xe,we)}}else if(G!==void 0){let H=G[ne];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(N.location,H);break;case 3:i.vertexAttrib3fv(N.location,H);break;case 4:i.vertexAttrib4fv(N.location,H);break;default:i.vertexAttrib1fv(N.location,H)}}}}b()}function T(){F();for(let D in n){let U=n[D];for(let V in U){let P=U[V];for(let K in P){let Q=P[K];for(let G in Q)u(Q[G].object),delete Q[G];delete P[K]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let V in U){let P=U[V];for(let K in P){let Q=P[K];for(let G in Q)u(Q[G].object),delete Q[G];delete P[K]}}delete n[D.id]}function m(D){for(let U in n){let V=n[U];for(let P in V){let K=V[P];if(K[D.id]===void 0)continue;let Q=K[D.id];for(let G in Q)u(Q[G].object),delete Q[G];delete K[D.id]}}}function y(D){for(let U in n){let V=n[U],P=D.isInstancedMesh===!0?D.id:0,K=V[P];if(K!==void 0){for(let Q in K){let G=K[Q];for(let ne in G)u(G[ne].object),delete G[ne];delete K[Q]}delete V[P],Object.keys(V).length===0&&delete n[U]}}}function F(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:d,disableUnusedAttributes:b}}function Rp(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ip(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==dn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==un&&m!==_n&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:h,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:w}}function Pp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new on,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let h=g.length!==0||f||n!==0||s;return s=f,n=g.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=u(g,f,0)},this.setState=function(g,f,h){let x=g.clippingPlanes,_=g.clipIntersection,d=g.clipShadows,p=i.get(g);if(!s||x===null||x.length===0||r&&!d)r?u(null):l();else{let b=r?0:n,E=b*4,S=p.clippingState||null;c.value=S,S=u(x,f,E,h);for(let T=0;T!==E;++T)S[T]=t[T];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,f,h,x){let _=g!==null?g.length:0,d=null;if(_!==0){if(d=c.value,x!==!0||d===null){let p=h+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<p)&&(d=new Float32Array(p));for(let E=0,S=h;E!==_;++E,S+=4)a.copy(g[E]).applyMatrix4(b,o),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var Ks=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ei});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===hn&&(t.minFilter=yt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qc=256,Lp=3,Dp=20,mh=256,gh=16,Np=3,Up=new J,Fp=new qe,qa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rs(1,10,null),this._boxMesh=new zt(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Up}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,x=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Fp));let d=new rs(n,s,u);return d.position.copy(o),d.update(c,e),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qc,il(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===ls?this._setSize(e.image.length===0?qc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yc(e,!1,!1),n=Math.log2(e)-Lp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ri||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Op(),this._integrationMaterial=Bp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Np)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Yc(i,e,t){return new Ks(i,{minFilter:hn,generateMipmaps:e,type:An,colorSpace:As,depthBuffer:t})}function js(i,e,t){return new It({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:tn,blending:Ei,depthTest:!1,depthWrite:!1})}function Op(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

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
	`)}function Bp(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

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
	`)}function zp(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dp}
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
	`)}function $c(){return js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zc(){return js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===ra||h===aa)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let _=new Ks(x.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,x=h===ra||h===aa,_=h===Ri||h===ls;if(x||_){let d=t.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new qa(i)),d=x?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let b=f.image;return x&&b&&b.height>0||_&&b&&c(b)?(n===null&&(n=new qa(i)),d=x?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,h){return h===ra?f.mapping=Ri:h===aa&&(f.mapping=ls),f}function c(f){let h=0,x=6;for(let _=0;_<x;_++)f[_]!==void 0&&h++;return h===x}function l(f){let h=f.target;h.removeEventListener("dispose",l);let x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Vp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function Gp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function g(x){let _=x.index,d=x.attributes.position,p=0;if(d===void 0)return;let b=_!==null?_.array.length:d.array.length/3-1,E=d.count>=65535?Ps:Is,S=new E(Math.ceil(b/3)*6,1),T=S.array;if(_!==null){let m=_.array;p=_.version;for(let y=0,F=0;y<b;y+=3){let A=m[y+0],D=m[y+1],U=m[y+2];T[F++]=A,T[F++]=D,T[F++]=D,T[F++]=U,T[F++]=U,T[F++]=A}}else{p=d.version;for(let m=0,y=0;m<b;m+=3){let F=m+0,A=m+1,D=m+2;T[y++]=F,T[y++]=A,T[y++]=A,T[y++]=D,T[y++]=D,T[y++]=F}}S.version=p;let w=r.get(x);w&&e.remove(w),r.set(x,S)}function f(x){let _=r.get(x);if(_){let d=x.index;d!==null&&_.version<d.version&&g(x)}else g(x);return r.get(x)}function h(){for(let x in s){let _=s[x].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function Hp(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function c(g,f){i.drawElements(n,f,r,g*a),t.update(f,n,1)}function l(g,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,g*a,h),t.update(f,n,h))}function u(g,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,h);let _=0;for(let d=0;d<h;d++)_+=f[d];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==g){let F=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;h===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*T*4*g),m=new oi(w,S,T,g);m.type=_n,m.needsUpdate=!0;let y=E*4;for(let A=0;A<g;A++){let D=d[A],U=p[A],V=b[A],P=S*T*4*A;for(let K=0;K<D.count;K++){let Q=K*y;h===!0&&(s.fromBufferAttribute(D,K),w[P+Q+0]=s.x,w[P+Q+1]=s.y,w[P+Q+2]=s.z,w[P+Q+3]=0),x===!0&&(s.fromBufferAttribute(U,K),w[P+Q+4]=s.x,w[P+Q+5]=s.y,w[P+Q+6]=s.z,w[P+Q+7]=0),_===!0&&(s.fromBufferAttribute(V,K),w[P+Q+8]=s.x,w[P+Q+9]=s.y,w[P+Q+10]=s.z,w[P+Q+11]=V.itemSize===4?s.w:1)}}f={count:g,texture:m,size:new We(S,T)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let x=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function qp(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,g=l.geometry,f=e.get(l,g);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Yp={[Uo]:"LINEAR_TONE_MAPPING",[Fo]:"REINHARD_TONE_MAPPING",[Oo]:"CINEON_TONE_MAPPING",[Bo]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};function $p(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new en;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let g=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(u,g),h=new Tn(-1,1,1,-1,0,1),x=null,_=null,d=!1,p,b=null,E=[],S=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),c!==null&&c.setSize(T,w);for(let m=0;m<E.length;m++){let y=E[m];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){E=T,S=E.length>0&&E[0].isRenderPass===!0;let w=a.width,m=a.height;E.length>0&&o===null&&(o=new At(w,m,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new At(w,m,{type:An,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(F=>F.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new sn(w,m),r===!0&&(l.format=Zn,l.type=Ii)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let F=0;F<E.length;F++){let A=E[F];A.setSize&&A.setSize(w,m),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,w){if(d||T.toneMapping===Dn&&E.length===0)return!1;if(b=w,w!==null){let m=w.width,y=w.height;(a.width!==m||a.height!==y)&&this.setSize(m,y)}return S===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Dn,!0},this.hasRenderPass=function(){return S},this.end=function(T,w){T.toneMapping=p,d=!0;let m=a,y=o;for(let F=0;F<E.length;F++){let A=E[F];A.enabled!==!1&&(A.render(T,y,m,w),A.needsSwap!==!1&&(m=y,y=y===o?c:o))}if(x!==T.outputColorSpace||_!==T.toneMapping){x=T.outputColorSpace,_=T.toneMapping,g.defines={},Ke.getTransfer(x)===ct&&(g.defines.SRGB_TRANSFER="");let F=Yp[_];F&&(g.defines[F]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=m.texture,T.setRenderTarget(b),T.render(f,h),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var xh=new nn,vh=new sn(1,1),_h=new Us(1),yh=new oi,Mh=new Vr,Sh=new Ns,Jc=[],Kc=[],jc=new Float32Array(16),Qc=new Float32Array(9),eh=new Float32Array(4);function fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jc[s];if(r===void 0&&(r=new Float32Array(s),Jc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=Kc[e];t===void 0&&(t=new Int32Array(e),Kc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Ut(t,n)}}function em(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Qc.set(n),i.uniformMatrix3fv(this.addr,!1,Qc),Ut(t,n)}}function tm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),Ut(t,n)}}function nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Za(i){return i.version===0&&(i.compareFunction=jo,i.needsUpdate=!0),i}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Za(vh):r=xh,t.setTexture2D(e||r,s)}function um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Za(_h):r=Sh,t.setTextureCube(e||r,s)}function fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yh,s)}function pm(i){switch(i){case 5126:return Zp;case 35664:return Jp;case 35665:return Kp;case 35666:return jp;case 35674:return Qp;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(i,e){i.uniform1fv(this.addr,e)}function gm(i,e){let t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function xm(i,e){let t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function vm(i,e){let t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function _m(i,e){let t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ym(i,e){let t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mm(i,e){let t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sm(i,e){i.uniform1iv(this.addr,e)}function bm(i,e){i.uniform2iv(this.addr,e)}function wm(i,e){i.uniform3iv(this.addr,e)}function Tm(i,e){i.uniform4iv(this.addr,e)}function Am(i,e){i.uniform1uiv(this.addr,e)}function Em(i,e){i.uniform2uiv(this.addr,e)}function Cm(i,e){i.uniform3uiv(this.addr,e)}function Rm(i,e){i.uniform4uiv(this.addr,e)}function Im(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Za(vh):a=xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Pm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function Lm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Za(_h):a=Sh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yh,r[a])}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return vm;case 35674:return _m;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Em;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}var ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pm(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nm(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function Um(i,e,t){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),a=cl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){th(t,l===void 0?new ul(o,i,e):new dl(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new fl(o),th(t,g)),t=g}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Um(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fm=37297,Om=0;function Bm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ih=new Ve;function zm(i){Ke._getMatrix(ih,Ke.workingColorSpace,i);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bm(i.getShaderSource(e),o)}else return r}function km(i,e){let t=zm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vm={[Uo]:"Linear",[Fo]:"Reinhard",[Oo]:"Cineon",[Bo]:"ACESFilmic",[ko]:"AgX",[Vo]:"Neutral",[zo]:"Custom"};function Gm(i,e){let t=Vm[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xa=new J;function Hm(){Ke.getLuminanceCoefficients(Xa);let i=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Xm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Js(i){return i!==""}function rh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(Ym,$m)}function $m(i,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pl(t)}var Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(Zm,Jm)}function Jm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Km={[ks]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function jm(i){return Km[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qm={[ls]:"ENVMAP_MODE_REFRACTION"};function eg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tg={[No]:"ENVMAP_BLENDING_MULTIPLY",[wc]:"ENVMAP_BLENDING_MIX",[Tc]:"ENVMAP_BLENDING_ADD"};function ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tg[i.combine]||"ENVMAP_BLENDING_NONE"}function ig(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=jm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=eg(t),g=ng(t),f=Wm(t),h=Xm(r),x=s.createProgram(),_,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Js).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Js).join(`
`),d.length>0&&(d+=`
`)):(_=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),d=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Gm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,km("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=pl(a),a=rh(a,t),a=ah(a,t),o=pl(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=p+_+a,E=p+d+o,S=nh(s,s.VERTEX_SHADER,b),T=nh(s,s.FRAGMENT_SHADER,E);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(T)||"",P=D.trim(),K=U.trim(),Q=V.trim(),G=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let N=sh(s,S,"vertex"),se=sh(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+N+`
`+se)}else P!==""?ze("WebGLProgram: Program Info Log:",P):(K===""||Q==="")&&(ne=!1);ne&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:K,prefix:_},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(S),s.deleteShader(T),m=new ds(s,x),y=qm(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,Fm)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Om++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var sg=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gl(e),t.set(e,n)),n}},gl=class{constructor(e){this.id=sg++,this.code=e,this.usedTimes=0}};function rg(i){return i===pi||i===Ys||i===$s}function ag(i,e,t,n,s,r){let a=new ts,o=new ml,c=new Set,l=[],u=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,y,F,A,D,U){let V=A.fog,P=D.geometry,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||K,Q),ne=f[m.type],N=n.precision;m.precision!==null&&(N=n.getMaxPrecision(m.precision),N!==m.precision&&ze("WebGLProgram.getParameters:",m.precision,"not supported, using",N,"instead."));let se=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=se!==void 0?se.length:0,ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let he,X,de,xe;if(ne){let ge=Un[ne];he=ge.vertexShader,X=ge.fragmentShader}else{he=m.vertexShader,X=m.fragmentShader;let ge=o.getVertexShaderStage(m),Ge=o.getFragmentShaderStage(m);o.update(m,ge,Ge),de=ge.id,xe=Ge.id}let we=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,et=D.isBatchedMesh===!0,Ue=!!m.map,Pe=!!m.matcap,at=!!G,He=at&&G.isPMREMTexture===!0,st=!!m.aoMap,rt=!!m.lightMap,Et=!!m.bumpMap&&m.wireframe===!1,$e=!!m.normalMap,ut=!!m.displacementMap,vt=!!m.emissiveMap,Rt=!!m.metalnessMap,bt=!!m.roughnessMap,Ze=m.anisotropy>0,k=m.clearcoat>0,Mt=m.diffuseRoughness>0,dt=m.dispersion>0,ht=m.retroreflectivity>0,ye=m.iridescence>0,ft=m.sheen>0,Le=m.transmission>0,Be=Ze&&!!m.anisotropyMap,C=k&&!!m.clearcoatMap,v=k&&!!m.clearcoatNormalMap,W=k&&!!m.clearcoatRoughnessMap,fe=Mt&&!!m.diffuseRoughnessMap,L=ye&&!!m.iridescenceMap,q=ye&&!!m.iridescenceThicknessMap,ee=ft&&!!m.sheenColorMap,R=ft&&!!m.sheenRoughnessMap,B=!!m.specularMap,te=!!m.specularColorMap,I=!!m.specularIntensityMap,Y=Le&&!!m.transmissionMap,$=Le&&!!m.thicknessMap,le=!!m.gradientMap,re=!!m.alphaMap,oe=m.alphaTest>0,Me=!!m.alphaHash,Fe=!!m.extensions,ue=Dn;m.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Se=He?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ie={shaderID:ne,shaderType:m.type,shaderName:m.name,vertexShader:he,fragmentShader:X,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:N,batching:et,batchingColor:et&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ue,matcap:Pe,envMap:at,envMapMode:at&&G.mapping,envMapPMREM:He,envMapMaxLod:He?Se.length-1:null,envMapSize:He?Se[0].width:null,aoMap:st,lightMap:rt,bumpMap:Et,normalMap:$e,displacementMap:ut,emissiveMap:vt,normalMapObjectSpace:$e&&m.normalMapType===Cc,normalMapTangentSpace:$e&&m.normalMapType===Zo,packedNormalMap:$e&&m.normalMapType===Zo&&rg(m.normalMap.format),metalnessMap:Rt,roughnessMap:bt,anisotropy:Ze,anisotropyMap:Be,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:Mt,diffuseRoughnessMap:fe,dispersion:dt,retroreflection:ht,iridescence:ye,iridescenceMap:L,iridescenceThicknessMap:q,sheen:ft,sheenColorMap:ee,sheenRoughnessMap:R,specularMap:B,specularColorMap:te,specularIntensityMap:I,transmission:Le,transmissionMap:Y,thicknessMap:$,gradientMap:le,opaque:m.transparent===!1&&m.blending===os&&m.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Me,combine:m.combine,mapUv:Ue&&h(m.map.channel),aoMapUv:st&&h(m.aoMap.channel),lightMapUv:rt&&h(m.lightMap.channel),bumpMapUv:Et&&h(m.bumpMap.channel),normalMapUv:$e&&h(m.normalMap.channel),displacementMapUv:ut&&h(m.displacementMap.channel),emissiveMapUv:vt&&h(m.emissiveMap.channel),metalnessMapUv:Rt&&h(m.metalnessMap.channel),roughnessMapUv:bt&&h(m.roughnessMap.channel),anisotropyMapUv:Be&&h(m.anisotropyMap.channel),clearcoatMapUv:C&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:L&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:q&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:R&&h(m.sheenRoughnessMap.channel),specularMapUv:B&&h(m.specularMap.channel),specularColorMapUv:te&&h(m.specularColorMap.channel),specularIntensityMapUv:I&&h(m.specularIntensityMap.channel),transmissionMapUv:Y&&h(m.transmissionMap.channel),thicknessMapUv:$&&h(m.thicknessMap.channel),alphaMapUv:re&&h(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&($e||Ze),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ue||re),fog:!!V,useFog:m.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&$e===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ue&&m.map.isVideoTexture===!0&&Ke.getTransfer(m.map.colorSpace)===ct,decodeVideoTextureEmissive:vt&&m.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(m.emissiveMap.colorSpace)===ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===$t,flipSided:m.side===tn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&m.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let F in m.defines)y.push(F),y.push(m.defines[F]);return m.isRawShaderMaterial===!1&&(d(y,m),p(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function d(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let y=f[m.type],F;if(y){let A=Un[y];F=Hc.clone(A.uniforms)}else F=m.uniforms;return F}function E(m,y){let F=u.get(y);return F!==void 0?++F.usedTimes:(F=new ig(i,y,m,s),l.push(F),u.set(y,F)),F}function S(m){if(--m.usedTimes===0){let y=l.indexOf(m);l[y]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:w}}function og(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,x,_,d,p){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:h,material:x,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:p},i[e]=b):(b.id=f.id,b.object=f,b.geometry=h,b.material=x,b.materialVariant=a(f),b.groupOrder=_,b.renderOrder=f.renderOrder,b.z=d,b.group=p),e++,b}function c(f,h,x,_,d,p,b){b.reversedDepth===!0&&(d=-d);let E=o(f,h,x,_,d,p);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function l(f,h,x,_,d,p){let b=o(f,h,x,_,d,p);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,h){t.length>1&&t.sort(f||lg),n.length>1&&n.sort(h||ch),s.length>1&&s.sort(h||ch)}function g(){for(let f=e,h=i.length;f<h;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:g,sort:u}}function cg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new qe};break;case"SpotLight":t={position:new J,direction:new J,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dg=0;function fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pg(i){let e=new hg,t=ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new J);let s=new J,r=new Qe,a=new Qe;function o(l){let u=0,g=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,x=0,_=0,d=0,p=0,b=0,E=0,S=0,T=0,w=0,m=0,y=0,F=0,A=0;l.sort(fg);for(let U=0,V=l.length;U<V;U++){let P=l[U],K=P.color,Q=P.intensity,G=P.distance,ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===pi?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=K.r*Q,g+=K.g*Q,f+=K.b*Q;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],Q);A++}else if(P.isSunLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=ne;let ae=se.getViewportCount();for(let he=0;he<ae;he++)n.sunShadowMatrix[_+he]=se.getMatrix(he),n.sunShadowCascade[_+he]=se._cascadeData[he];_+=ae,x++}n.sun[h]=N,h++}else if(P.isDirectionalLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=ne,n.directionalShadowMatrix[d]=P.shadow.matrix,T++}n.directional[d]=N,d++}else if(P.isSpotLight){let N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(K).multiplyScalar(Q),N.distance=G,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[b]=N;let se=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,se.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[b]=se.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=ne,m++}b++}else if(P.isRectAreaLight){let N=e.get(P);N.color.copy(K).multiplyScalar(Q),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=N,E++}else if(P.isPointLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,H.shadowCameraNear=se.camera.near,H.shadowCameraFar=se.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=P.shadow.matrix,w++}n.point[p]=N,p++}else if(P.isHemisphereLight){let N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(Q),N.groundColor.copy(P.groundColor).multiplyScalar(Q),n.hemi[S]=N,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=f;let D=n.hash;(D.sunLength!==h||D.directionalLength!==d||D.pointLength!==p||D.spotLength!==b||D.rectAreaLength!==E||D.hemiLength!==S||D.numSunShadows!==x||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==m||D.numSpotMaps!==y||D.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=d,n.spot.length=b,n.rectArea.length=E,n.point.length=p,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-F,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=A,D.sunLength=h,D.directionalLength=d,D.pointLength=p,D.spotLength=b,D.rectAreaLength=E,D.hemiLength=S,D.numSunShadows=x,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=m,D.numSpotMaps=y,D.numLightProbes=A,n.version=dg++)}function c(l,u){let g=0,f=0,h=0,x=0,_=0,d=0,p=u.matrixWorldInverse;for(let b=0,E=l.length;b<E;b++){let S=l[b];if(S.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),g++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(S.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(S.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),h++}else if(S.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),d++}}}return{setup:o,setupView:c,state:n}}function uh(i){let e=new pg(i),t=[],n=[],s=[];function r(g){u.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function c(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function l(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function mg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uh(i),e.set(s,[o])):r>=a.length?(o=new uh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`,vg=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],_g=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],dh=new Qe,Zs=new J,hl=new J;function yg(i,e,t){let n=new Yn,s=new We,r=new We,a=new gt,o=new qr,c=new Yr,l={},u=t.maxTextureSize,g={[fi]:tn,[tn]:fi,[$t]:$t},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:gg,fragmentShader:xg}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let x=new en;x.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(x,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(w,m,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===rc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let F=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==this.type;V&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=w.length;P<K;P++){let Q=w[P],G=Q.shadow;if(G===void 0){ze("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ne=G.getFrameExtents();s.multiply(ne),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,G.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=N,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===as){if(Q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new At(s.x,s.y,{format:pi,type:An,minFilter:yt,magFilter:yt,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new sn(s.x,s.y,_n),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=Xn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Tt,G.map.depthTexture.magFilter=Tt}else Q.isPointLight?(G.map=new Ks(s.x),G.map.depthTexture=new Us(s.x,Zt)):(G.map=new At(s.x,s.y),G.map.depthTexture=new sn(s.x,s.y,Zt)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=Xn,this.type===ks?(G.map.depthTexture.compareFunction=N?Ko:Jo,G.map.depthTexture.minFilter=yt,G.map.depthTexture.magFilter=yt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Tt,G.map.depthTexture.magFilter=Tt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let se=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,y);let H=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let ae=0;ae<se;ae++){let he=G.getCamera(ae);if(Q.isPointLight){let X=G.camera,de=G.matrix,xe=Q.distance||X.far;xe!==X.far&&(X.far=xe,X.updateProjectionMatrix()),Zs.setFromMatrixPosition(Q.matrixWorld),X.position.copy(Zs),hl.copy(X.position),hl.add(vg[ae]),X.up.copy(_g[ae]),X.lookAt(hl),X.updateMatrixWorld(),de.makeTranslation(-Zs.x,-Zs.y,-Zs.z),dh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(dh,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(a)}n=G.getFrustum(ae),S(m,y,he,Q,H,this.type)}G.isPointLightShadow!==!0&&this.type===as&&b(G,y),G.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(F,A,D)};function b(w,m){let y=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(s.x,s.y,{format:pi,type:An}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,y,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,y,h,_,null)}function E(w,m,y,F){let A=null,D=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=A.uuid,V=m.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let K=P[V];K===void 0&&(K=A.clone(),P[V]=K,m.addEventListener("dispose",T)),A=K}if(A.visible=m.visible,A.wireframe=m.wireframe,F===as?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:g[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=y}return A}function S(w,m,y,F,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===as)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let P=e.update(w),K=w.material;if(Array.isArray(K)){let Q=P.groups;for(let G=0,ne=Q.length;G<ne;G++){let N=Q[G],se=K[N.materialIndex];if(se&&se.visible){let H=E(w,se,F,D);w.onBeforeShadow(i,w,m,y,P,H,N),i.renderBufferDirect(y,null,P,H,w,N),w.onAfterShadow(i,w,m,y,P,H,N)}}}else if(K.visible){let Q=E(w,K,F,D);w.onBeforeShadow(i,w,m,y,P,Q,null),i.renderBufferDirect(y,null,P,Q,w,null),w.onAfterShadow(i,w,m,y,P,Q,null)}}let V=w.children;for(let P=0,K=V.length;P<K;P++)S(V[P],m,y,F,A,D)}function T(w){w.target.removeEventListener("dispose",T);for(let y in l){let F=l[y],A=w.target.uuid;A in F&&(F[A].dispose(),delete F[A])}}}function Mg(i,e){function t(){let I=!1,Y=new gt,$=null,le=new gt(0,0,0,0);return{setMask:function(re){$!==re&&!I&&(i.colorMask(re,re,re,re),$=re)},setLocked:function(re){I=re},setClear:function(re,oe,Me,Fe,ue){ue===!0&&(re*=Fe,oe*=Fe,Me*=Fe),Y.set(re,oe,Me,Fe),le.equals(Y)===!1&&(i.clearColor(re,oe,Me,Fe),le.copy(Y))},reset:function(){I=!1,$=null,le.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,$=null,le=null,re=null;return{setReversed:function(oe){if(Y!==oe){let Me=e.get("EXT_clip_control");oe?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),Y=oe;let Fe=re;re=null,this.setClear(Fe)}},getReversed:function(){return Y},setTest:function(oe){oe?pe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(oe){$!==oe&&!I&&(i.depthMask(oe),$=oe)},setFunc:function(oe){if(Y&&(oe=zc[oe]),le!==oe){switch(oe){case Ir:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Lr:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Dr:i.depthFunc(i.EQUAL);break;case Nr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=oe}},setLocked:function(oe){I=oe},setClear:function(oe){re!==oe&&(re=oe,Y&&(oe=1-oe),i.clearDepth(oe))},reset:function(){I=!1,$=null,le=null,re=null,Y=!1}}}function s(){let I=!1,Y=null,$=null,le=null,re=null,oe=null,Me=null,Fe=null,ue=null;return{setTest:function(Se){I||(Se?pe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Se){Y!==Se&&!I&&(i.stencilMask(Se),Y=Se)},setFunc:function(Se,Ie,ge){($!==Se||le!==Ie||re!==ge)&&(i.stencilFunc(Se,Ie,ge),$=Se,le=Ie,re=ge)},setOp:function(Se,Ie,ge){(oe!==Se||Me!==Ie||Fe!==ge)&&(i.stencilOp(Se,Ie,ge),oe=Se,Me=Ie,Fe=ge)},setLocked:function(Se){I=Se},setClear:function(Se){ue!==Se&&(i.clearStencil(Se),ue=Se)},reset:function(){I=!1,Y=null,$=null,le=null,re=null,oe=null,Me=null,Fe=null,ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},g={},f={},h=new WeakMap,x=[],_=null,d=!1,p=null,b=null,E=null,S=null,T=null,w=null,m=null,y=new qe(0,0,0),F=0,A=!1,D=null,U=null,V=null,P=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=ne>=1):N.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=ne>=2);let se=null,H={},ae=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),X=new gt().fromArray(ae),de=new gt().fromArray(he);function xe(I,Y,$,le){let re=new Uint8Array(4),oe=i.createTexture();i.bindTexture(I,oe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<$;Me++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(Y+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return oe}let we={};we[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ji),Et(!1),$e(Ro),pe(i.CULL_FACE),st(Ei);function pe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ne(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function et(I,Y){return f[I]!==Y?(i.bindFramebuffer(I,Y),f[I]=Y,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Y),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Y),!0):!1}function Ue(I,Y){let $=x,le=!1;if(I){$=h.get(Y),$===void 0&&($=[],h.set(Y,$));let re=I.textures;if($.length!==re.length||$[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Me=re.length;oe<Me;oe++)$[oe]=i.COLOR_ATTACHMENT0+oe;$.length=re.length,le=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,le=!0);le&&i.drawBuffers($)}function Pe(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let at={[Ci]:i.FUNC_ADD,[oc]:i.FUNC_SUBTRACT,[lc]:i.FUNC_REVERSE_SUBTRACT};at[cc]=i.MIN,at[hc]=i.MAX;let He={[uc]:i.ZERO,[dc]:i.ONE,[fc]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[_c]:i.SRC_ALPHA_SATURATE,[xc]:i.DST_COLOR,[mc]:i.DST_ALPHA,[pc]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[vc]:i.ONE_MINUS_DST_COLOR,[gc]:i.ONE_MINUS_DST_ALPHA,[yc]:i.CONSTANT_COLOR,[Mc]:i.ONE_MINUS_CONSTANT_COLOR,[Sc]:i.CONSTANT_ALPHA,[bc]:i.ONE_MINUS_CONSTANT_ALPHA};function st(I,Y,$,le,re,oe,Me,Fe,ue,Se){if(I===Ei){d===!0&&(Ne(i.BLEND),d=!1);return}if(d===!1&&(pe(i.BLEND),d=!0),I!==ac){if(I!==p||Se!==A){if((b!==Ci||T!==Ci)&&(i.blendEquation(i.FUNC_ADD),b=Ci,T=Ci),Se)switch(I){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I);break}else switch(I){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Io:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I);break}E=null,S=null,w=null,m=null,y.set(0,0,0),F=0,p=I,A=Se}return}re=re||Y,oe=oe||$,Me=Me||le,(Y!==b||re!==T)&&(i.blendEquationSeparate(at[Y],at[re]),b=Y,T=re),($!==E||le!==S||oe!==w||Me!==m)&&(i.blendFuncSeparate(He[$],He[le],He[oe],He[Me]),E=$,S=le,w=oe,m=Me),(Fe.equals(y)===!1||ue!==F)&&(i.blendColor(Fe.r,Fe.g,Fe.b,ue),y.copy(Fe),F=ue),p=I,A=!1}function rt(I,Y){I.side===$t?Ne(i.CULL_FACE):pe(i.CULL_FACE);let $=I.side===tn;Y&&($=!$),Et($),I.blending===os&&I.transparent===!1?st(Ei):st(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function $e(I){I!==ic?(pe(i.CULL_FACE),I!==U&&(I===Ro?i.cullFace(i.BACK):I===sc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),U=I}function ut(I){I!==V&&(G&&i.lineWidth(I),V=I)}function vt(I,Y,$){I?(pe(i.POLYGON_OFFSET_FILL),(P!==Y||K!==$)&&(P=Y,K=$,a.getReversed()&&(Y=-Y,$=-$),i.polygonOffset(Y,$))):Ne(i.POLYGON_OFFSET_FILL)}function Rt(I){I?pe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function bt(I){I===void 0&&(I=i.TEXTURE0+Q-1),se!==I&&(i.activeTexture(I),se=I)}function Ze(I,Y,$){$===void 0&&(se===null?$=i.TEXTURE0+Q-1:$=se);let le=H[$];le===void 0&&(le={type:void 0,texture:void 0},H[$]=le),(le.type!==I||le.texture!==Y)&&(se!==$&&(i.activeTexture($),se=$),i.bindTexture(I,Y||we[I]),le.type=I,le.texture=Y)}function k(){let I=H[se];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function ht(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function ye(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Be(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function C(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function fe(I){return g[I]!==void 0?g[I]:i.getParameter(I)}function L(I,Y){g[I]!==Y&&(i.pixelStorei(I,Y),g[I]=Y)}function q(I){X.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function ee(I){de.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),de.copy(I))}function R(I,Y){let $=l.get(Y);$===void 0&&($=new WeakMap,l.set(Y,$));let le=$.get(I);le===void 0&&(le=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,le,le),$.set(I,le))}function B(I,Y,$){let re=l.get(Y).get(I);c[re]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,$),c[re]=$)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},se=null,H={},f={},c={},h=new WeakMap,x=[],_=null,d=!1,p=null,b=null,E=null,S=null,T=null,w=null,m=null,y=new qe(0,0,0),F=0,A=!1,D=null,U=null,V=null,P=null,K=null,X.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:et,drawBuffers:Ue,useProgram:Pe,setBlending:st,setMaterial:rt,setFlipSided:Et,setCullFace:$e,setLineWidth:ut,setPolygonOffset:vt,setScissorTest:Rt,activeTexture:bt,bindTexture:Ze,unbindTexture:k,compressedTexImage2D:Mt,compressedTexImage3D:dt,texImage2D:v,texImage3D:W,pixelStorei:L,getParameter:fe,updateUBOMapping:R,uniformBlockBinding:B,texStorage2D:Be,texStorage3D:C,texSubImage2D:ht,texSubImage3D:ye,compressedTexSubImage2D:ft,compressedTexSubImage3D:Le,scissor:q,viewport:ee,reset:te}}function Sg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,g=new Set,f,h=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,v){return d?new OffscreenCanvas(C,v):Rs("canvas")}function b(C,v,W){let fe=1,L=Be(C);if((L.width>W||L.height>W)&&(fe=W/Math.max(L.width,L.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(fe*L.width),ee=Math.floor(fe*L.height);f===void 0&&(f=p(q,ee));let R=v?p(q,ee):f;return R.width=q,R.height=ee,R.getContext("2d").drawImage(C,0,0,q,ee),ze("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+q+"x"+ee+")."),R}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),C;return C}function E(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,v,W,fe,L,q=!1){if(C!==null){if(i[C]!==void 0)return i[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee;fe&&(ee=e.get("EXT_texture_norm16"),ee||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let R=v;if(v===i.RED&&(W===i.FLOAT&&(R=i.R32F),W===i.HALF_FLOAT&&(R=i.R16F),W===i.UNSIGNED_BYTE&&(R=i.R8),W===i.UNSIGNED_SHORT&&ee&&(R=ee.R16_EXT),W===i.SHORT&&ee&&(R=ee.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(R=i.R8UI),W===i.UNSIGNED_SHORT&&(R=i.R16UI),W===i.UNSIGNED_INT&&(R=i.R32UI),W===i.BYTE&&(R=i.R8I),W===i.SHORT&&(R=i.R16I),W===i.INT&&(R=i.R32I)),v===i.RG&&(W===i.FLOAT&&(R=i.RG32F),W===i.HALF_FLOAT&&(R=i.RG16F),W===i.UNSIGNED_BYTE&&(R=i.RG8),W===i.UNSIGNED_SHORT&&ee&&(R=ee.RG16_EXT),W===i.SHORT&&ee&&(R=ee.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(R=i.RG8UI),W===i.UNSIGNED_SHORT&&(R=i.RG16UI),W===i.UNSIGNED_INT&&(R=i.RG32UI),W===i.BYTE&&(R=i.RG8I),W===i.SHORT&&(R=i.RG16I),W===i.INT&&(R=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(R=i.RGB8UI),W===i.UNSIGNED_SHORT&&(R=i.RGB16UI),W===i.UNSIGNED_INT&&(R=i.RGB32UI),W===i.BYTE&&(R=i.RGB8I),W===i.SHORT&&(R=i.RGB16I),W===i.INT&&(R=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),W===i.UNSIGNED_INT&&(R=i.RGBA32UI),W===i.BYTE&&(R=i.RGBA8I),W===i.SHORT&&(R=i.RGBA16I),W===i.INT&&(R=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&ee&&(R=ee.RGB16_EXT),W===i.SHORT&&ee&&(R=ee.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),v===i.RGBA){let B=q?Es:Ke.getTransfer(L);W===i.FLOAT&&(R=i.RGBA32F),W===i.HALF_FLOAT&&(R=i.RGBA16F),W===i.UNSIGNED_BYTE&&(R=B===ct?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ee&&(R=ee.RGBA16_EXT),W===i.SHORT&&ee&&(R=ee.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return(R===i.R16F||R===i.R32F||R===i.RG16F||R===i.RG32F||R===i.RGBA16F||R===i.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function m(C,v){let W;return C?v===null||v===Zt||v===Ii?W=i.DEPTH24_STENCIL8:v===_n?W=i.DEPTH32F_STENCIL8:v===cs&&(W=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zt||v===Ii?W=i.DEPTH_COMPONENT24:v===_n?W=i.DEPTH_COMPONENT32F:v===cs&&(W=i.DEPTH_COMPONENT16),W}function y(C,v){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tt&&C.minFilter!==yt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function F(C){let v=new WeakRef(C);n.get(C).__ref=v,x.add(v),_.register(C,v,v)}function A(C){let v=n.get(C).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function D(C){V(C.target)}function U(C){P(C.target)}function V(C){C.removeEventListener("dispose",D),A(C),Q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&g.delete(C)}function P(C){C.removeEventListener("dispose",U),A(C),ne(C)}function K(){for(let C of x){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):V(v))}x.clear(),g.clear()}function Q(C){let v=n.get(C);if(v.__webglInit===void 0)return;let W=C.source,fe=h.get(W);if(fe){let L=fe[v.__cacheKey];L.usedTimes--,L.usedTimes===0&&G(C),Object.keys(fe).length===0&&h.delete(W)}n.remove(C)}function G(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let W=C.source,fe=h.get(W);delete fe[v.__cacheKey],a.memory.textures--}function ne(C){let v=n.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&V(W),C.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(v.__webglFramebuffer[L]))for(let q=0;q<v.__webglFramebuffer[L].length;q++)i.deleteFramebuffer(v.__webglFramebuffer[L][q]);else i.deleteFramebuffer(v.__webglFramebuffer[L]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[L])}else{if(Array.isArray(v.__webglFramebuffer))for(let L=0;L<v.__webglFramebuffer.length;L++)i.deleteFramebuffer(v.__webglFramebuffer[L]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let L=0;L<v.__webglColorRenderbuffer.length;L++)v.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[L]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let fe=C.textures;for(let L=0,q=fe.length;L<q;L++){let ee=n.get(fe[L]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(fe[L])}n.remove(C)}let N=0;function se(){N=0}function H(){return N}function ae(C){N=C}function he(){let C=N;return C>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function X(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function de(C,v){let W=n.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let fe=C.image;if(fe===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,C,v);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function xe(C,v){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){rt(W,C,v);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function we(C,v){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){rt(W,C,v);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function pe(C,v){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Et(W,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let Ne={[Ki]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},et={[Tt]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},Ue={[Ic]:i.NEVER,[jo]:i.ALWAYS,[Pc]:i.LESS,[Jo]:i.LEQUAL,[Lc]:i.EQUAL,[Ko]:i.GEQUAL,[Dc]:i.GREATER,[Nc]:i.NOTEQUAL};function Pe(C,v){if(v.type===_n&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===yt||v.magFilter===oa||v.magFilter===Gs||v.magFilter===hn||v.minFilter===yt||v.minFilter===oa||v.minFilter===Gs||v.minFilter===hn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ne[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ne[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ne[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,et[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,et[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==Gs&&v.minFilter!==hn||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function at(C,v){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",D),F(v));let fe=v.source,L=h.get(fe);L===void 0&&(L={},h.set(fe,L));let q=X(v);if(q!==C.__cacheKey){L[q]===void 0&&(L[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),L[q].usedTimes++;let ee=L[C.__cacheKey];ee!==void 0&&(L[C.__cacheKey].usedTimes--,ee.usedTimes===0&&G(v)),C.__cacheKey=q,C.__webglTexture=L[q].texture}return W}function He(C,v,W){return Math.floor(Math.floor(C/W)/v)}function st(C,v,W,fe){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,fe,v.data);else{q.sort((I,Y)=>I.start-Y.start);let ee=0;for(let I=1;I<q.length;I++){let Y=q[ee],$=q[I],le=Y.start+Y.count,re=He($.start,v.width,4),oe=He(Y.start,v.width,4);$.start<=le+1&&re===oe&&He($.start+$.count-1,v.width,4)===re?Y.count=Math.max(Y.count,$.start+$.count-Y.start):(++ee,q[ee]=$)}q.length=ee+1;let R=t.getParameter(i.UNPACK_ROW_LENGTH),B=t.getParameter(i.UNPACK_SKIP_PIXELS),te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,Y=q.length;I<Y;I++){let $=q[I],le=Math.floor($.start/4),re=Math.ceil($.count/4),oe=le%v.width,Me=Math.floor(le/v.width),Fe=re,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,oe,Me,Fe,ue,W,fe,v.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,R),t.pixelStorei(i.UNPACK_SKIP_PIXELS,B),t.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function rt(C,v,W){let fe=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(fe=i.TEXTURE_3D);let L=at(C,v),q=v.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+W);let ee=n.get(q);if(q.version!==ee.__version||L===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=Ke.getPrimaries(Ke.workingColorSpace),Se=v.colorSpace===Kn?null:Ke.getPrimaries(v.colorSpace),Ie=v.colorSpace===Kn||ue===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let B=b(v.image,!1,s.maxTextureSize);B=Le(v,B);let te=r.convert(v.format,v.colorSpace),I=r.convert(v.type),Y=w(v.internalFormat,te,I,v.normalized,v.colorSpace,v.isVideoTexture);Pe(fe,v);let $,le=v.mipmaps,re=v.isVideoTexture!==!0,oe=ee.__version===void 0||L===!0,Me=q.dataReady,Fe=y(v,B);if(v.isDepthTexture)Y=m(v.format===Zn,v.type),oe&&(re?t.texStorage2D(i.TEXTURE_2D,1,Y,B.width,B.height):t.texImage2D(i.TEXTURE_2D,0,Y,B.width,B.height,0,te,I,null));else if(v.isDataTexture)if(le.length>0){re&&oe&&t.texStorage2D(i.TEXTURE_2D,Fe,Y,le[0].width,le[0].height);for(let ue=0,Se=le.length;ue<Se;ue++)$=le[ue],re?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,te,I,$.data):t.texImage2D(i.TEXTURE_2D,ue,Y,$.width,$.height,0,te,I,$.data);v.generateMipmaps=!1}else re?(oe&&t.texStorage2D(i.TEXTURE_2D,Fe,Y,B.width,B.height),Me&&st(v,B,te,I)):t.texImage2D(i.TEXTURE_2D,0,Y,B.width,B.height,0,te,I,B.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Y,le[0].width,le[0].height,B.depth);for(let ue=0,Se=le.length;ue<Se;ue++)if($=le[ue],v.format!==dn)if(te!==null)if(re){if(Me)if(v.layerUpdates.size>0){let Ie=ll($.width,$.height,v.format,v.type);for(let ge of v.layerUpdates){let Ge=$.data.subarray(ge*Ie/$.data.BYTES_PER_ELEMENT,(ge+1)*Ie/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,ge,$.width,$.height,1,te,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,B.depth,te,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Y,$.width,$.height,B.depth,0,$.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,B.depth,te,I,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Y,$.width,$.height,B.depth,0,te,I,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(i.TEXTURE_2D,Fe,Y,le[0].width,le[0].height);for(let ue=0,Se=le.length;ue<Se;ue++)$=le[ue],v.format!==dn?te!==null?re?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,te,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Y,$.width,$.height,0,$.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,te,I,$.data):t.texImage2D(i.TEXTURE_2D,ue,Y,$.width,$.height,0,te,I,$.data)}else if(v.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Y,B.width,B.height,B.depth),Me)if(v.layerUpdates.size>0){let ue=ll(B.width,B.height,v.format,v.type);for(let Se of v.layerUpdates){let Ie=B.data.subarray(Se*ue/B.data.BYTES_PER_ELEMENT,(Se+1)*ue/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,B.width,B.height,1,te,I,Ie)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,te,I,B.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,B.width,B.height,B.depth,0,te,I,B.data);else if(v.isData3DTexture)re?(oe&&t.texStorage3D(i.TEXTURE_3D,Fe,Y,B.width,B.height,B.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,te,I,B.data)):t.texImage3D(i.TEXTURE_3D,0,Y,B.width,B.height,B.depth,0,te,I,B.data);else if(v.isFramebufferTexture){if(oe)if(re)t.texStorage2D(i.TEXTURE_2D,Fe,Y,B.width,B.height);else{let ue=B.width,Se=B.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Y,ue,Se,0,te,I,null),ue>>=1,Se>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),B.parentNode!==ue){ue.appendChild(B),g.add(v),ue.onpaint=Se=>{let Ie=Se.changedElements;for(let ge of g)Ie.includes(ge.image)&&(ge.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,B);else{let Ie=i.RGBA,ge=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,ge,Ge,B)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&oe){let ue=Be(le[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Y,ue.width,ue.height)}for(let ue=0,Se=le.length;ue<Se;ue++)$=le[ue],re?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,te,I,$):t.texImage2D(i.TEXTURE_2D,ue,Y,te,I,$);v.generateMipmaps=!1}else if(re){if(oe){let ue=Be(B);t.texStorage2D(i.TEXTURE_2D,Fe,Y,ue.width,ue.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,I,B)}else t.texImage2D(i.TEXTURE_2D,0,Y,te,I,B);E(v)&&v.mipmapsAutoUpdate===!0&&S(fe),ee.__version=q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Et(C,v,W){if(v.image.length!==6)return;let fe=at(C,v),L=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let q=n.get(L);if(L.version!==q.__version||fe===!0){t.activeTexture(i.TEXTURE0+W);let ee=Ke.getPrimaries(Ke.workingColorSpace),R=v.colorSpace===Kn?null:Ke.getPrimaries(v.colorSpace),B=v.colorSpace===Kn||ee===R?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let te=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,Y=[];for(let ge=0;ge<6;ge++)!te&&!I?Y[ge]=b(v.image[ge],!0,s.maxCubemapSize):Y[ge]=I?v.image[ge].image:v.image[ge],Y[ge]=Le(v,Y[ge]);let $=Y[0],le=r.convert(v.format,v.colorSpace),re=r.convert(v.type),oe=w(v.internalFormat,le,re,v.normalized,v.colorSpace),Me=v.isVideoTexture!==!0,Fe=q.__version===void 0||fe===!0,ue=L.dataReady,Se=y(v,$);Pe(i.TEXTURE_CUBE_MAP,v);let Ie;if(v.isDepthTexture){if(oe=m(v.format===Zn,v.type),Fe)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,$.width,$.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,$.width,$.height,0,le,re,null)}else if(te){Me&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,oe,$.width,$.height);for(let ge=0;ge<6;ge++){Ie=Y[ge].mipmaps;for(let Ge=0;Ge<Ie.length;Ge++){let pt=Ie[Ge];v.format!==dn?le!==null?Me?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,pt.width,pt.height,le,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,oe,pt.width,pt.height,0,pt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,pt.width,pt.height,le,re,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,oe,pt.width,pt.height,0,le,re,pt.data)}}}else{if(Ie=v.mipmaps,Me&&Fe){Ie.length>0&&Se++;let ge=Be(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Y[ge].width,Y[ge].height,le,re,Y[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,Y[ge].width,Y[ge].height,0,le,re,Y[ge].data);for(let Ge=0;Ge<Ie.length;Ge++){let Ht=Ie[Ge].image[ge].image;Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,Ht.width,Ht.height,le,re,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,oe,Ht.width,Ht.height,0,le,re,Ht.data)}}else{Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le,re,Y[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,le,re,Y[ge]);for(let Ge=0;Ge<Ie.length;Ge++){let pt=Ie[Ge];Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,le,re,pt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,oe,le,re,pt.image[ge])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),q.__version=L.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function $e(C,v,W,fe,L,q){let ee=r.convert(W.format,W.colorSpace),R=r.convert(W.type),B=w(W.internalFormat,ee,R,W.normalized,W.colorSpace),te=n.get(v),I=n.get(W);if(I.__renderTarget=v,!te.__hasExternalTextures){let Y=Math.max(1,v.width>>q),$=Math.max(1,v.height>>q);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,q,B,Y,$,v.depth,0,ee,R,null):t.texImage2D(L,q,B,Y,$,0,ee,R,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,L,I.__webglTexture,0,ht(v)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,L,I.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let fe=v.depthTexture,L=fe&&fe.isDepthTexture?fe.type:null,q=m(v.stencilBuffer,L),ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),q,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,C)}else{let fe=v.textures;for(let L=0;L<fe.length;L++){let q=fe[L],ee=r.convert(q.format,q.colorSpace),R=r.convert(q.type),B=w(q.internalFormat,ee,R,q.normalized,q.colorSpace);ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),B,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),B,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,B,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(C,v,W){let fe=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L=n.get(v.depthTexture);L.__renderTarget=v;let q=fe?v.depthTexture.image[0]:v.depthTexture.image;(!L.__webglTexture||q.width!==v.width||q.height!==v.height)&&(q.width=v.width,q.height=v.height,v.depthTexture.needsUpdate=!0),fe?pe(v.depthTexture,0):de(v.depthTexture,0);let ee=L.__webglTexture,R=ht(v),B=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,te=v.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,B,ee,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,te,B,ee,0);else if(v.depthTexture.format===Zn)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,B,ee,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,te,B,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(C){let v=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),fe){let L=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,fe.removeEventListener("dispose",L)};fe.addEventListener("dispose",L),v.__depthDisposeCallback=L}v.__boundDepthTexture=fe}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let fe=0;fe<6;fe++)vt(v.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?vt(v.__webglFramebuffer[0],C,0):vt(v.__webglFramebuffer,C,0);else if(W){v.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[fe]),v.__webglDepthbuffer[fe]===void 0)v.__webglDepthbuffer[fe]=i.createRenderbuffer(),ut(v.__webglDepthbuffer[fe],C,!1);else{let L=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,q)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ut(v.__webglDepthbuffer,C,!1);else{let L=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(C,v,W){let fe=n.get(C);v!==void 0&&$e(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Rt(C)}function Ze(C){let v=C.texture,W=n.get(C),fe=n.get(v);C.addEventListener("dispose",U),F(C);let L=C.textures,q=C.isWebGLCubeRenderTarget===!0,ee=L.length>1;if(ee||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=v.version,a.memory.textures++),q){W.__webglFramebuffer=[];for(let R=0;R<6;R++)if(v.mipmaps.length>0){W.__webglFramebuffer[R]=[];for(let B=0;B<v.mipmaps.length;B++)W.__webglFramebuffer[R][B]=i.createFramebuffer()}else W.__webglFramebuffer[R]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let R=0;R<v.mipmaps.length;R++)W.__webglFramebuffer[R]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ee)for(let R=0,B=L.length;R<B;R++){let te=n.get(L[R]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let R=0;R<L.length;R++){let B=L[R];W.__webglColorRenderbuffer[R]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[R]);let te=r.convert(B.format,B.colorSpace),I=r.convert(B.type),Y=w(B.internalFormat,te,I,B.normalized,B.colorSpace,C.isXRRenderTarget===!0),$=ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Y,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,W.__webglColorRenderbuffer[R])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,v);for(let R=0;R<6;R++)if(v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)$e(W.__webglFramebuffer[R][B],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,B);else $e(W.__webglFramebuffer[R],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);E(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let R=0,B=L.length;R<B;R++){let te=L[R],I=n.get(te),Y=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,I.__webglTexture),Pe(Y,te),$e(W.__webglFramebuffer,C,te,i.COLOR_ATTACHMENT0+R,Y,0),E(te)&&S(Y)}t.unbindTexture()}else{let R=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,fe.__webglTexture),Pe(R,v),v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)$e(W.__webglFramebuffer[B],C,v,i.COLOR_ATTACHMENT0,R,B);else $e(W.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,R,0);E(v)?S(R):v.mipmaps.length>0&&i.texParameteri(R,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Rt(C)}function k(C){let v=C.textures;for(let W=0,fe=v.length;W<fe;W++){let L=v[W];if(E(L)&&L.mipmapsAutoUpdate===!0){let q=T(C),ee=n.get(L).__webglTexture;t.bindTexture(q,ee),S(q),t.unbindTexture()}}}let Mt=[];function dt(C){if(C.samples>0){if(ye(C)===!1){let v=C.textures,W=C.width,fe=C.height,L=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(C),R=v.length>1;if(R)for(let te=0;te<v.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let te=0;te<v.length;te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),R){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[te]);let I=n.get(v[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,fe,0,0,W,fe,L,i.NEAREST),c===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mt.push(q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),R)for(let te=0;te<v.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ee.__webglColorRenderbuffer[te]);let I=n.get(v[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function ye(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ft(C){let v=a.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function Le(C,v){let W=C.colorSpace,fe=C.format,L=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==As&&W!==Kn&&(Ke.getTransfer(W)===ct?(fe!==dn||L!==un)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",W)),v}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=he,this.resetTextureUnits=se,this.getTextureUnits=H,this.setTextureUnits=ae,this.setTexture2D=de,this.setTexture2DArray=xe,this.setTexture3D=we,this.setTextureCube=pe,this.rebindTextures=bt,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ye,this.dispose=K}function bg(i,e){function t(n,s=Kn){let r,a=Ke.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ho)return i.BYTE;if(n===Wo)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===la)return i.INT;if(n===Zt)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Yo)return i.ALPHA;if(n===$o)return i.RGB;if(n===dn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Jn)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===da)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===Hs||n===Ws||n===Xs||n===qs)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===_a||n===ya||n===Ma||n===Sa||n===Ys||n===ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===_a)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ma)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ys)return r.COMPRESSED_RG11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wa||n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===za||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ga||n===$s||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$s)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:wg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,g=null,f=null,h=null,x=null,_=typeof XRWebGLBinding<"u",d=new xl,p={},b=t.getContextAttributes(),E=null,S=null,T=[],w=[],m=new We,y=null,F=null,A=new Gt;A.viewport=new gt;let D=new Gt;D.viewport=new gt;let U=[A,D],V=new sa,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=T[X];return de===void 0&&(de=new ns,T[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=T[X];return de===void 0&&(de=new ns,T[X]=de),de.getGripSpace()},this.getHand=function(X){let de=T[X];return de===void 0&&(de=new ns,T[X]=de),de.getHandSpace()};function Q(X){let de=w.indexOf(X.inputSource);if(de===-1)return;let xe=T[de];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ne);for(let X=0;X<T.length;X++){let de=w[X];de!==null&&(w[X]=null,T[X].disconnect(de))}P=null,K=null,d.reset();for(let X in p)delete p[X];if(e.setRenderTarget(E),h=null,f=null,g=null,s=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),F!==null){let X=F.camera;X.fov=F.fov,X.zoom=F.zoom,X.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,we=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Zn:Xn,we=b.stencil?Ii:Zt);let Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:dn,type:un,depthTexture:new sn(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new At(h.framebufferWidth,h.framebufferHeight,{format:dn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ne(X){for(let de=0;de<X.removed.length;de++){let xe=X.removed[de],we=w.indexOf(xe);we>=0&&(w[we]=null,T[we].disconnect(xe))}for(let de=0;de<X.added.length;de++){let xe=X.added[de],we=w.indexOf(xe);if(we===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=w.length){w.push(xe),we=Ne;break}else if(w[Ne]===null){w[Ne]=xe,we=Ne;break}if(we===-1)break}let pe=T[we];pe&&pe.connect(xe)}}function N(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let de=X.near,xe=X.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(xe=d.depthFar)),V.near=D.near=A.near=de,V.far=D.far=A.far=xe,(P!==V.near||K!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,K=V.far),V.layers.mask=X.layers.mask|6,A.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let we=X.parent,pe=V.cameras;N(V,we);for(let Ne=0;Ne<pe.length;Ne++)N(pe[Ne],we);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),F===null&&X.isPerspectiveCamera&&(F={camera:X,fov:X.fov,zoom:X.zoom}),se(X,V,we)};function se(X,de,xe){xe===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Qi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(V)},this.getCameraTexture=function(X){return p[X]};let H=null;function ae(X,de){if(u=de.getViewerPose(l||a),x=de,u!==null){let xe=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let we=!1;xe.length!==V.cameras.length&&(V.cameras.length=0,we=!0);for(let Ue=0;Ue<xe.length;Ue++){let Pe=xe[Ue],at=null;if(h!==null)at=h.getViewport(Pe);else{let st=g.getViewSubImage(f,Pe);at=st.viewport,Ue===0&&(e.setRenderTargetTextures(S,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(S))}let He=U[Ue];He===void 0&&(He=new Gt,He.layers.enable(Ue),He.viewport=new gt,U[Ue]=He),He.matrix.fromArray(Pe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Pe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(at.x,at.y,at.width,at.height),Ue===0&&(V.matrix.copy(He.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),we===!0&&V.cameras.push(He)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let Ue=g.getDepthInformation(xe[0]);Ue&&Ue.isValid&&Ue.texture&&d.init(Ue,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let Ue=0;Ue<xe.length;Ue++){let Pe=xe[Ue].camera;if(Pe){let at=p[Pe];at||(at=new Fs,p[Pe]=at);let He=g.getCameraImage(Pe);at.sourceTexture=He}}}}for(let xe=0;xe<T.length;xe++){let we=w[xe],pe=T[xe];we!==null&&pe!==void 0&&pe.update(we,de,l||a)}H&&H(X,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),x=null}let he=new fh;he.setAnimationLoop(ae),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}},Ag=new Qe,bh=new Ve;bh.set(-1,0,0,0,1,0,0,0,1);function Eg(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,rl(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,b,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),g(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&h(d,p,S)):p.isMeshMatcapMaterial?(r(d,p),x(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?c(d,p,b,E):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===tn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===tn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let b=e.get(p),E=b.envMap,S=b.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(bh),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,b,E){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*b,d.scale.value=E*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function g(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function h(d,p,b){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let b=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(i,e,t,n){let s={},r={};function a(b,E){let S=E.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,E){let S=s[b.id];S===void 0&&(x(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",d));let T=E.program;n.updateUBOMapping(b,T);let w=e.render.frame;r[b.id]!==w&&(l(b),r[b.id]=w)}function c(b){let E=i.createBuffer(),S=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(b){let E=s[b.id],S=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,m=S.length;w<m;w++){let y=S[w];if(Array.isArray(y))for(let F=0,A=y.length;F<A;F++)u(y[F],w,F,T);else u(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,E,S,T){if(f(b,E,S,T)===!0){let w=b.__offset,m=b.value;if(Array.isArray(m)){let y=0;for(let F=0;F<m.length;F++){let A=m[F],D=_(A,!0);g(A,b.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function g(b,E,S){typeof b=="number"||typeof b=="boolean"?E[S]=b:b.isMatrix3?(E[S]=b.elements[0],E[S+1]=b.elements[1],E[S+2]=b.elements[2],E[S+3]=0,E[S+4]=b.elements[3],E[S+5]=b.elements[4],E[S+6]=b.elements[5],E[S+7]=0,E[S+8]=b.elements[6],E[S+9]=b.elements[7],E[S+10]=b.elements[8],E[S+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-S),S):b.toArray(E,S)}function f(b,E,S,T){let w=b.value,m=E+"_"+S;if(Array.isArray(w)){T[m]===void 0&&(T[m]=[]);let y=T[m],F=!1;for(let A=0;A<w.length;A++)h(w[A],y,A)===!0&&(F=!0);return F}return h(w,T,m)}function h(b,E,S){if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:ArrayBuffer.isView(b)?E[S]=b.slice():E[S]=b.clone(),!0;{let T=E[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function x(b){let E=b.uniforms,S=0,T=16;for(let m=0,y=E.length;m<y;m++){let F=Array.isArray(E[m])?E[m]:[E[m]];for(let A=0,D=F.length;A<D;A++){let U=F[A],V=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(E[m])||Array.isArray(U.value),K=S;for(let G=0,ne=V.length;G<ne;G++){let N=V[G],se=_(N,P),H=S%T,ae=H%se.boundary,he=H+ae;S+=ae,he!==0&&T-he<se.storage&&(S+=T-he),G===0&&(K=S),S+=se.storage}let Q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Q((S-K)/Float32Array.BYTES_PER_ELEMENT),U.__offset=K}}let w=S%T;return w>0&&(S+=T-w),b.__size=S,b.__cache={},this}function _(b,E){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(b){let E=b.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var Rg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Ig(){return Nn===null&&(Nn=new Ti(Rg,16,16,pi,An),Nn.name="DFG_LUT",Nn.minFilter=yt,Nn.magFilter=yt,Nn.wrapS=In,Nn.wrapT=In,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var Ya=class{constructor(e={}){let{canvas:t=Fc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:h=un}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=h,d=new Set([fa,da,ua]),p=new Set([un,Zt,cs,Ii,ca,ha]),b=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,w=null,m=[],y=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,V=null,P=null,K=null;this._outputColorSpace=Qt;let Q=0,G=0,ne=null,N=-1,se=null,H=new gt,ae=new gt,he=null,X=new qe(0),de=0,xe=t.width,we=t.height,pe=1,Ne=null,et=null,Ue=new gt(0,0,xe,we),Pe=new gt(0,0,xe,we),at=!1,He=new Yn,st=new Hr,rt=!1,Et=!1,$e=new Qe,ut=new J,vt=new gt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Ze(){return ne===null?pe:1}let k=n;function Mt(M,O){return t.getContext(M,O)}let dt,ht,ye,ft,Le,Be,C,v,W,fe,L,q,ee,R,B,te,I,Y,$,le,re,oe,Me;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){let O="webgl2";if(k=Mt(O,M),k===null)throw Mt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(M){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ke("WebGLRenderer: "+M.message),M}function Fe(){dt=new Vp(k),dt.init(),re=new bg(k,dt),ht=new Ip(k,dt,e,re),ye=new Mg(k,dt),ht.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),V=k.createFramebuffer(),P=k.createFramebuffer(),K=k.createFramebuffer(),ft=new Wp(k),Le=new og,Be=new Sg(k,dt,ye,Le,ht,re,ft),C=new kp(A),v=new Xu(k),oe=new Cp(k,v),W=new Gp(k,v,ft,oe),fe=new qp(k,W,v,oe,ft),Y=new Xp(k,ht,Be),B=new Pp(Le),L=new ag(A,C,dt,ht,oe,B),q=new Eg(A,Le),ee=new cg,R=new mg(dt),I=new Ep(A,C,ye,fe,x,c),te=new yg(A,fe,ht),Me=new Cg(k,ft,ht,ye),$=new Rp(k,dt,ft),le=new Hp(k,dt,ft),ft.programs=L.programs,A.capabilities=ht,A.extensions=dt,A.properties=Le,A.renderLists=ee,A.shadowMap=te,A.state=ye,A.info=ft}_!==un&&(F=new $p(_,t.width,t.height,o,s,r));let ue=new vl(A,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(xe,we,!1))},this.getSize=function(M){return M.set(xe,we)},this.setSize=function(M,O,ie=!0){if(ue.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,we=O,t.width=Math.floor(M*pe),t.height=Math.floor(O*pe),ie===!0&&(t.style.width=M+"px",t.style.height=O+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(xe*pe,we*pe).floor()},this.setDrawingBufferSize=function(M,O,ie){xe=M,we=O,pe=ie,t.width=Math.floor(M*ie),t.height=Math.floor(O*ie),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(_===un){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(H)},this.getViewport=function(M){return M.copy(Ue)},this.setViewport=function(M,O,ie,Z){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,O,ie,Z),ye.viewport(H.copy(Ue).multiplyScalar(Ze()).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,O,ie,Z){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,O,ie,Z),ye.scissor(ae.copy(Pe).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){ye.setScissorTest(at=M)},this.setOpaqueSort=function(M){Ne=M},this.setTransparentSort=function(M){et=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,ie=!0){let Z=0;if(M){let j=!1;if(ne!==null){let _e=ne.texture.format;j=d.has(_e)}if(j){let _e=ne.texture.type,Ae=p.has(_e),ve=I.getClearColor(),be=I.getClearAlpha(),Ee=ve.r,De=ve.g,Xe=ve.b;Ae?(b[0]=Ee,b[1]=De,b[2]=Xe,b[3]=be,k.clearBufferuiv(k.COLOR,0,b)):(E[0]=Ee,E[1]=De,E[2]=Xe,E[3]=be,k.clearBufferiv(k.COLOR,0,E))}else Z|=k.COLOR_BUFFER_BIT}O&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),ee.dispose(),R.dispose(),Be.dispose(),Le.dispose(),C.dispose(),fe.dispose(),W.dispose(),oe.dispose(),Me.dispose(),L.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ce),ue.removeEventListener("sessionend",me),Oe.stop()};function Se(M){M.preventDefault(),tl("WebGLRenderer: Context Lost."),D=!0}function Ie(){tl("WebGLRenderer: Context Restored."),D=!1;let M=ft.autoReset,O=te.enabled,ie=te.autoUpdate,Z=te.needsUpdate,j=te.type;Fe(),ft.autoReset=M,te.enabled=O,te.autoUpdate=ie,te.needsUpdate=Z,te.type=j}function ge(M){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ge(M){let O=M.target;O.removeEventListener("dispose",Ge),pt(O)}function pt(M){Ht(M),Le.remove(M)}function Ht(M){let O=Le.get(M).programs;O!==void 0&&(O.forEach(function(ie){L.releaseProgram(ie)}),M.isShaderMaterial&&L.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,ie,Z,j,_e){O===null&&(O=Rt);let Ae=j.isMesh&&j.matrixWorld.determinantAffine()<0,ve=eo(M,O,ie,Z,j);ye.setMaterial(Z,Ae);let be=ie.index,Ee=1;if(Z.wireframe===!0){if(be=W.getWireframeAttribute(ie),be===void 0)return;Ee=2}let De=ie.drawRange,Xe=ie.attributes.position,Ce=De.start*Ee,Je=(De.start+De.count)*Ee;_e!==null&&(Ce=Math.max(Ce,_e.start*Ee),Je=Math.min(Je,(_e.start+_e.count)*Ee)),be!==null?(Ce=Math.max(Ce,0),Je=Math.min(Je,be.count)):Xe!=null&&(Ce=Math.max(Ce,0),Je=Math.min(Je,Xe.count));let Pt=Je-Ce;if(Pt<0||Pt===1/0)return;oe.setup(j,Z,ve,ie,be);let xt,mt=$;if(be!==null&&(xt=v.get(be),mt=le,mt.setIndex(xt)),j.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*Ze()),mt.setMode(k.LINES)):mt.setMode(k.TRIANGLES);else if(j.isLine){let Wt=Z.linewidth;Wt===void 0&&(Wt=1),ye.setLineWidth(Wt*Ze()),j.isLineSegments?mt.setMode(k.LINES):j.isLineLoop?mt.setMode(k.LINE_LOOP):mt.setMode(k.LINE_STRIP)}else j.isPoints?mt.setMode(k.POINTS):j.isSprite&&mt.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Wt=j._multiDrawStarts,Re=j._multiDrawCounts,jt=j._multiDrawCount,ot=be?v.get(be).bytesPerElement:1,vi=Le.get(Z).currentProgram.getUniforms();for(let Xt=0;Xt<jt;Xt++)vi.setValue(k,"_gl_DrawID",Xt),mt.render(Wt[Xt]/ot,Re[Xt])}else if(j.isInstancedMesh)mt.renderInstances(Ce,Pt,j.count);else if(ie.isInstancedBufferGeometry){let Wt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Re=Math.min(ie.instanceCount,Wt);mt.renderInstances(Ce,Pt,Re)}else mt.render(Ce,Pt)};function Fn(M,O,ie,Z){U!==null&&M.isNodeMaterial&&U.setObject(Z,M),rt===!0&&B.setState(M,ie,!1),M.transparent===!0&&M.side===$t&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,En(M,O,Z),M.side=fi,M.needsUpdate=!0,En(M,O,Z),M.side=$t):En(M,O,Z)}this.compile=function(M,O,ie=null){ie===null&&(ie=M),U!==null&&U.renderStart(M,O,ie),w=R.get(ie),w.init(O),y.push(w),ie.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),M!==ie&&M.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,rt=B.init(this.clippingPlanes,Et),rt===!0&&B.setGlobalState(this.clippingPlanes,O),U!==null&&te.render(w.state.shadowsArray,ie,O);let Z=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){let ve=_e[Ae];Fn(ve,ie,O,j),Z.add(ve)}else Fn(_e,ie,O,j),Z.add(_e)}),w=y.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(M,O,ie=null){let Z=this.compile(M,O,ie);return new Promise(j=>{function _e(){if(Z.forEach(function(Ae){let be=Le.get(Ae).currentProgram;(be===void 0||be.isReady())&&Z.delete(Ae)}),Z.size===0){j(M);return}setTimeout(_e,10)}dt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let St=null;function z(M){St&&St(M)}function ce(){Oe.stop()}function me(){Oe.start()}let Oe=new fh;Oe.setAnimationLoop(z),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(M){St=M,ue.setAnimationLoop(M),M===null?Oe.stop():Oe.start()},ue.addEventListener("sessionstart",ce),ue.addEventListener("sessionend",me),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,O);let ie=ue.enabled===!0&&ue.isPresenting===!0,Z=F!==null&&(ne===null||ie)&&F.begin(A,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,O,ne),w=R.get(M,y.length),w.init(O),w.state.textureUnits=Be.getTextureUnits(),y.push(w),$e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?st.setFromArrayCamera(O):He.setFromProjectionMatrix($e,gn,O.reversedDepth),Et=this.localClippingEnabled,rt=B.init(this.clippingPlanes,Et),T=ee.get(M,m.length),T.init(),m.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();Ae!==null&&tt(Ae,O,-1/0,A.sortObjects)}tt(M,O,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Ne,et),bt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,bt&&I.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&B.beginShadows();let j=w.state.shadowsArray;if(te.render(j,M,O),rt===!0&&B.endShadows(),(Z&&F.hasRenderPass())===!1){let Ae=T.opaque,ve=T.transmissive;if(w.setupLights(),O.isArrayCamera){let be=O.cameras;if(ve.length>0)for(let Ee=0,De=be.length;Ee<De;Ee++){let Xe=be[Ee];Ct(Ae,ve,M,Xe)}bt&&I.render(M);for(let Ee=0,De=be.length;Ee<De;Ee++){let Xe=be[Ee];lt(T,M,Xe,Xe.viewport)}}else ve.length>0&&Ct(Ae,ve,M,O),bt&&I.render(M),lt(T,M,O)}ne!==null&&G===0&&(Be.updateMultisampleRenderTarget(ne),Be.updateRenderTargetMipmap(ne)),Z&&F.end(A),M.isScene===!0&&M.onAfterRender(A,M,O),oe.resetDefaultState(),N=-1,se=null,y.pop(),y.length>0?(w=y[y.length-1],Be.setTextureUnits(w.state.textureUnits),rt===!0&&B.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,U!==null&&U.renderEnd()};function tt(M,O,ie,Z){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)ie=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ae=O.isArrayCamera?st:He;if(!M.frustumCulled||M.intersectsFrustum(Ae)){Z&&vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4($e);let ve=fe.update(M),be=M.material;be.visible&&T.push(M,ve,be,ie,vt.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=O.isArrayCamera?st:He;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let ve=fe.update(M),be=M.material;if(Z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),vt.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),vt.copy(ve.boundingSphere.center)),vt.applyMatrix4(M.matrixWorld).applyMatrix4($e)),Array.isArray(be)){let Ee=ve.groups;for(let De=0,Xe=Ee.length;De<Xe;De++){let Ce=Ee[De],Je=be[Ce.materialIndex];Je&&Je.visible&&T.push(M,ve,Je,ie,vt.z,Ce,O)}}else be.visible&&T.push(M,ve,be,ie,vt.z,null,O)}}}let _e=M.children;for(let Ae=0,ve=_e.length;Ae<ve;Ae++)tt(_e[Ae],O,ie,Z)}function lt(M,O,ie,Z){let{opaque:j,transmissive:_e,transparent:Ae}=M;w.setupLightsView(ie),rt===!0&&B.setGlobalState(A.clippingPlanes,ie),Z&&ye.viewport(H.copy(Z)),j.length>0&&fn(j,O,ie),_e.length>0&&fn(_e,O,ie),Ae.length>0&&fn(Ae,O,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ct(M,O,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Ce=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new At(1,1,{generateMipmaps:!0,type:Ce?An:un,minFilter:hn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let _e=w.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||H;_e.setSize(Ae.z*A.transmissionResolutionScale,Ae.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),be=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(X),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),bt&&I.render(ie);let De=A.toneMapping;A.toneMapping=Dn;let Xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),rt===!0&&B.setGlobalState(A.clippingPlanes,Z),fn(M,ie,Z),Be.updateMultisampleRenderTarget(_e),Be.updateRenderTargetMipmap(_e),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Je=0,Pt=O.length;Je<Pt;Je++){let xt=O[Je],{object:mt,geometry:Wt,material:Re,group:jt}=xt;if(Re.side===$t&&mt.layers.test(Z.layers)){let ot=Re.side;Re.side=tn,Re.needsUpdate=!0,Kt(mt,ie,Z,Wt,Re,jt),Re.side=ot,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(Be.updateMultisampleRenderTarget(_e),Be.updateRenderTargetMipmap(_e))}A.setRenderTarget(ve,be,Ee),A.setClearColor(X,de),Xe!==void 0&&(Z.viewport=Xe),A.toneMapping=De}function fn(M,O,ie){let Z=O.isScene===!0?O.overrideMaterial:null;for(let j=0,_e=M.length;j<_e;j++){let Ae=M[j],{object:ve,geometry:be,group:Ee}=Ae,De=Ae.material;De.allowOverride===!0&&Z!==null&&(De=Z),ve.layers.test(ie.layers)&&Kt(ve,O,ie,be,De,Ee)}}function Kt(M,O,ie,Z,j,_e){U!==null&&j.isNodeMaterial&&U.setObject(M,j),M.onBeforeRender(A,O,ie,Z,j,_e),M.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(A,O,ie,Z,M,_e),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,A.renderBufferDirect(ie,O,Z,j,M,_e),j.side=fi,j.needsUpdate=!0,A.renderBufferDirect(ie,O,Z,j,M,_e),j.side=$t):A.renderBufferDirect(ie,O,Z,j,M,_e),M.onAfterRender(A,O,ie,Z,j,_e)}function xi(M){let O=0;for(let ie of M)ie.texture!==null&&O++;return O}function En(M,O,ie){O.isScene!==!0&&(O=Rt);let Z=Le.get(M),j=w.state.lights,_e=w.state.shadowsArray,Ae=j.state.version,ve=L.getParameters(M,j.state,_e,O,ie,w.state.lightProbeGridArray),be=L.getProgramCacheKey(ve),Ee=Z.programs;Z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let De=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Z.envMap=C.get(M.envMap||Z.environment,De),Z.envMapRotation=Z.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Ee===void 0&&(M.addEventListener("dispose",Ge),Ee=new Map,Z.programs=Ee,Z.programVariants=new Map);let Xe=Ee.get(be);if(Xe!==void 0){if(Z.currentProgram===Xe&&Z.lightsStateVersion===Ae)return Ni(M,ve),Xe}else ve.uniforms=L.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,ie,ve),M.onBeforeCompile(ve,A),Xe=L.acquireProgram(ve,be),Ee.set(be,Xe),Z.uniforms=ve.uniforms;let Ce=Z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ce.clippingPlanes=B.uniform),Ni(M,ve),Z.needsLights=ir(M),Z.lightsStateVersion=Ae,Z.needsLights&&(Ce.ambientLightColor.value=j.state.ambient,Ce.lightProbe.value=j.state.probe,Ce.sunLights.value=j.state.sun,Ce.sunLightShadows.value=j.state.sunShadow,Ce.directionalLights.value=j.state.directional,Ce.directionalLightShadows.value=j.state.directionalShadow,Ce.spotLights.value=j.state.spot,Ce.spotLightShadows.value=j.state.spotShadow,Ce.rectAreaLights.value=j.state.rectArea,Ce.ltc_1.value=j.state.rectAreaLTC1,Ce.ltc_2.value=j.state.rectAreaLTC2,Ce.pointLights.value=j.state.point,Ce.pointLightShadows.value=j.state.pointShadow,Ce.hemisphereLights.value=j.state.hemi,Ce.sunShadowMatrix.value=j.state.sunShadowMatrix,Ce.sunShadowCascade.value=j.state.sunShadowCascade,Ce.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ce.spotLightMatrix.value=j.state.spotLightMatrix,Ce.spotLightMap.value=j.state.spotLightMap,Ce.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=xi(w.state.lightProbeGridArray),Z.currentProgram=Xe,Z.uniformsList=null,Xe}function On(M,O,ie,Z,j){let _e=Le.get(M),Ae=_e.currentProgram.id+","+Z+","+j,ve=_e.programVariants.get(Ae);return ve===void 0?(ve=En(M,O,ie),_e.programVariants.set(Ae,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=Z,_e.toneMapping=j),ve}function pn(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=ds.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Ni(M,O){let ie=Le.get(M);ie.outputColorSpace=O.outputColorSpace,ie.batching=O.batching,ie.batchingColor=O.batchingColor,ie.instancing=O.instancing,ie.instancingColor=O.instancingColor,ie.instancingMorph=O.instancingMorph,ie.skinning=O.skinning,ie.morphTargets=O.morphTargets,ie.morphNormals=O.morphNormals,ie.morphColors=O.morphColors,ie.morphTargetsCount=O.morphTargetsCount,ie.numClippingPlanes=O.numClippingPlanes,ie.numIntersection=O.numClipIntersection,ie.vertexAlphas=O.vertexAlphas,ie.vertexTangents=O.vertexTangents,ie.toneMapping=O.toneMapping}function eo(M,O,ie,Z,j){O.isScene!==!0&&(O=Rt),Be.resetTextureUnits();let _e=O.fog,Ae=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,ve=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ke.workingColorSpace,be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ee=C.get(Z.envMap||Ae,be),De=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Xe=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ce=!!ie.morphAttributes.position,Je=!!ie.morphAttributes.normal,Pt=!!ie.morphAttributes.color,xt=Dn;Z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(xt=A.toneMapping);let mt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Wt=mt!==void 0?mt.length:0,Re=Le.get(Z),jt=w.state.lights;if(rt===!0&&(Et===!0||M!==se)){let wt=M===se&&Z.id===N;B.setState(Z,M,wt)}let ot=!1,vi=!1;Z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==jt.state.version||j.isBatchedMesh&&Re.batching===!1||!j.isBatchedMesh&&Re.batching===!0||j.isBatchedMesh&&Re.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Re.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Re.instancing===!1||!j.isInstancedMesh&&Re.instancing===!0||j.isSkinnedMesh&&Re.skinning===!1||!j.isSkinnedMesh&&Re.skinning===!0||j.isInstancedMesh&&Re.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Re.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Re.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Re.instancingMorph===!1&&j.morphTexture!==null||Re.envMap!==Ee||Z.fog===!0&&Re.fog!==_e||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==B.numPlanes||Re.numIntersection!==B.numIntersection)||Re.vertexAlphas!==De||Re.vertexTangents!==Xe||Re.morphTargets!==Ce||Re.morphNormals!==Je||Re.morphColors!==Pt||Re.morphTargetsCount!==Wt||Re.numLightProbeGrids!==xi(w.state.lightProbeGridArray)?ot=!0:(Re.outputColorSpace!==ve||Re.toneMapping!==xt)&&(vi=!0):(ot=!0,Re.__version=Z.version);let Xt=Re.currentProgram;(ot===!0||vi===!0)&&(Xt=vi===!0?On(Z,O,j,ve,xt):En(Z,O,j),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,Xt,Re));let sr=!1,ei=!1,_i=!1,nt=Xt.getUniforms(),Vt=Re.uniforms;if(ye.useProgram(Xt.program)&&(sr=!0,ei=!0,_i=!0),Z.id!==N&&(N=Z.id,ei=!0),sr||se!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),nt.setValue(k,"projectionMatrix",M.projectionMatrix),nt.setValue(k,"viewMatrix",M.matrixWorldInverse);let Ft=nt.map.cameraPosition;Ft!==void 0&&Ft.setValue(k,ut.setFromMatrixPosition(M.matrixWorld)),ht.logarithmicDepthBuffer&&nt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&nt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,ei=!0,_i=!0)}if(Re.needsLights&&(jt.state.sunShadowMap.length>0&&nt.setValue(k,"sunShadowMap",jt.state.sunShadowMap,Be),jt.state.directionalShadowMap.length>0&&nt.setValue(k,"directionalShadowMap",jt.state.directionalShadowMap,Be),jt.state.spotShadowMap.length>0&&nt.setValue(k,"spotShadowMap",jt.state.spotShadowMap,Be),jt.state.pointShadowMap.length>0&&nt.setValue(k,"pointShadowMap",jt.state.pointShadowMap,Be)),j.isSkinnedMesh){nt.setOptional(k,j,"bindMatrix"),nt.setOptional(k,j,"bindMatrixInverse");let wt=j.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),nt.setValue(k,"boneTexture",wt.boneTexture,Be))}j.isBatchedMesh&&(nt.setOptional(k,j,"batchingTexture"),nt.setValue(k,"batchingTexture",j._matricesTexture,Be),nt.setOptional(k,j,"batchingIdTexture"),nt.setValue(k,"batchingIdTexture",j._indirectTexture,Be),nt.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&nt.setValue(k,"batchingColorTexture",j._colorsTexture,Be));let Mn=ie.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Y.update(j,ie,Xt),(ei||Re.receiveShadow!==j.receiveShadow)&&(Re.receiveShadow=j.receiveShadow,nt.setValue(k,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=Ig()),ei){if(nt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&nr(Vt,_i),_e&&Z.fog===!0&&q.refreshFogUniforms(Vt,_e),q.refreshMaterialUniforms(Vt,Z,pe,we,w.state.transmissionRenderTarget[M.id]),Re.needsLights&&Re.numLightProbeGrids>0){let wt=S,Ft=0;for(let Bn of w.state.lightProbeGridArray)Bn.texture!==null&&(wt.textures[Ft]=Bn.texture,wt.min[Ft]=Bn.boundingBox.min,wt.max[Ft]=Bn.boundingBox.max,wt.resolution[Ft]=Bn.resolution,Ft++);for(let Bn in wt)wt[Bn].length=Ft;Vt.probesSH.value=wt.textures,Vt.probesMin.value=wt.min,Vt.probesMax.value=wt.max,Vt.probesResolution.value=wt.resolution}ds.upload(k,pn(Re),Vt,Be)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ds.upload(k,pn(Re),Vt,Be),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&nt.setValue(k,"center",j.center),nt.setValue(k,"modelViewMatrix",j.modelViewMatrix),nt.setValue(k,"normalMatrix",j.normalMatrix),nt.setValue(k,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let wt=Z.uniformsGroups;for(let Ft=0,Bn=wt.length;Ft<Bn;Ft++){let Cl=wt[Ft];Me.update(Cl,Xt),Me.bind(Cl,Xt)}}return Xt}function nr(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function ir(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,O,ie){let Z=Le.get(M);Z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=O,Le.get(M.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let ie=Le.get(M);ie.__webglFramebuffer=O,ie.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,ie=0){ne=M,Q=O,G=ie;let Z=null,j=!1,_e=!1;if(M){let ve=Le.get(M);if(ve.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,ve.__webglFramebuffer),H.copy(M.viewport),ae.copy(M.scissor),he=M.scissorTest,ye.viewport(H),ye.scissor(ae),ye.setScissorTest(he),N=-1;return}else if(ve.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(ve.__hasExternalTextures)Be.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let De=M.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&Le.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(_e=!0);let Ee=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ee[O])?Z=Ee[O][ie]:Z=Ee[O],j=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?Z=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Ee)?Z=Ee[ie]:Z=Ee,H.copy(M.viewport),ae.copy(M.scissor),he=M.scissorTest}else H.copy(Ue).multiplyScalar(pe).floor(),ae.copy(Pe).multiplyScalar(pe).floor(),he=at;if(ie!==0&&(Z=V),ye.bindFramebuffer(k.FRAMEBUFFER,Z)&&ye.drawBuffers(M,Z),ye.viewport(H),ye.scissor(ae),ye.setScissorTest(he),j){let ve=Le.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,ie)}else if(_e){let ve=O;for(let be=0;be<M.textures.length;be++){let Ee=Le.get(M.textures[be]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+be,Ee.__webglTexture,ie,ve)}}else if(M!==null&&ie!==0){let ve=Le.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,ie)}N=-1};function Cn(M){let O=Le.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=ht.textureFormatReadable(M.format),O.__typeReadable=ht.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,ie,Z,j,_e,Ae,ve=0){if(!(M&&M.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be){ye.bindFramebuffer(k.FRAMEBUFFER,be);try{let Ee=M.textures[ve],De=Ee.format,Xe=Ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ve);let Ce=Cn(Ee);if(Ce.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-Z&&ie>=0&&ie<=M.height-j&&k.readPixels(O,ie,Z,j,re.convert(De),re.convert(Xe),_e)}finally{let Ee=ne!==null?Le.get(ne).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(M,O,ie,Z,j,_e,Ae,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be)if(O>=0&&O<=M.width-Z&&ie>=0&&ie<=M.height-j){ye.bindFramebuffer(k.FRAMEBUFFER,be);let Ee=M.textures[ve],De=Ee.format,Xe=Ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ve);let Ce=Cn(Ee);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(O,ie,Z,j,re.convert(De),re.convert(Xe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Pt=ne!==null?Le.get(ne).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Pt);let xt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bc(k,xt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Je),k.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,ie=0){let Z=Math.pow(2,-ie),j=Math.floor(M.image.width*Z),_e=Math.floor(M.image.height*Z),Ae=O!==null?O.x:0,ve=O!==null?O.y:0;Be.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Ae,ve,j,_e),ye.unbindTexture()},this.copyTextureToTexture=function(M,O,ie=null,Z=null,j=0,_e=0){let Ae,ve,be,Ee,De,Xe,Ce,Je,Pt,xt=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(ie!==null)Ae=ie.max.x-ie.min.x,ve=ie.max.y-ie.min.y,be=ie.isBox3?ie.max.z-ie.min.z:1,Ee=ie.min.x,De=ie.min.y,Xe=ie.isBox3?ie.min.z:0;else{let nt=Math.pow(2,-j);Ae=Math.floor(xt.width*nt),ve=Math.floor(xt.height*nt),M.isDataArrayTexture?be=xt.depth:M.isData3DTexture?be=Math.floor(xt.depth*nt):be=1,Ee=0,De=0,Xe=0}Z!==null?(Ce=Z.x,Je=Z.y,Pt=Z.z):(Ce=0,Je=0,Pt=0);let mt=re.convert(O.format),Wt=re.convert(O.type),Re;O.isData3DTexture?(Be.setTexture3D(O,0),Re=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Be.setTexture2DArray(O,0),Re=k.TEXTURE_2D_ARRAY):(Be.setTexture2D(O,0),Re=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=ye.getParameter(k.UNPACK_ROW_LENGTH),ot=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),vi=ye.getParameter(k.UNPACK_SKIP_PIXELS),Xt=ye.getParameter(k.UNPACK_SKIP_ROWS),sr=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Ee),ye.pixelStorei(k.UNPACK_SKIP_ROWS,De),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);let ei=M.isDataArrayTexture||M.isData3DTexture,_i=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let nt=Le.get(M),Vt=Le.get(O),Mn=Le.get(nt.__renderTarget),wt=Le.get(Vt.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ft=0;Ft<be;Ft++)ei&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,j,Xe+Ft),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,_e,Pt+Ft)),k.blitFramebuffer(Ee,De,Ee+Ae,De+ve,Ce,Je,Ce+Ae,Je+ve,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||M.isRenderTargetTexture||Le.has(M)){let nt=Le.get(M),Vt=Le.get(O);ye.bindFramebuffer(k.READ_FRAMEBUFFER,P),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let Mn=0;Mn<be;Mn++)ei?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.__webglTexture,j,Xe+Mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nt.__webglTexture,j),_i?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.__webglTexture,_e,Pt+Mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vt.__webglTexture,_e),j!==0?k.blitFramebuffer(Ee,De,Ee+Ae,De+ve,Ce,Je,Ce+Ae,Je+ve,k.COLOR_BUFFER_BIT,k.NEAREST):_i?k.copyTexSubImage3D(Re,_e,Ce,Je,Pt+Mn,Ee,De,Ae,ve):k.copyTexSubImage2D(Re,_e,Ce,Je,Ee,De,Ae,ve);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _i?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Re,_e,Ce,Je,Pt,Ae,ve,be,mt,Wt,xt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Re,_e,Ce,Je,Pt,Ae,ve,be,mt,xt.data):k.texSubImage3D(Re,_e,Ce,Je,Pt,Ae,ve,be,mt,Wt,xt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Ce,Je,Ae,ve,mt,Wt,xt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Ce,Je,xt.width,xt.height,mt,xt.data):k.texSubImage2D(k.TEXTURE_2D,_e,Ce,Je,Ae,ve,mt,Wt,xt);ye.pixelStorei(k.UNPACK_ROW_LENGTH,jt),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,vi),ye.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,sr),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Re),ye.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){Q=0,G=0,ne=null,ye.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Pg="\u5BFC\u89C8\u8D44\u6E90/model/",Qs=new Map;function _l(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))},n.src=Pg+i+".js",document.head.append(n)})}function wh(){let i,e;async function t(n,s){let r=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),d=>d.charCodeAt(0)),a=new DecompressionStream("gzip"),o=await new Response(new Blob([r]).stream().pipeThrough(a)).arrayBuffer(),c=new DataView(o),l=new Uint8Array(o),u=c.getUint32(0,!0),g=JSON.parse(new TextDecoder().decode(l.subarray(4,u+4)));if(n!==g.key||g.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(g.palette){let d=(p,b,E,S)=>p|b<<8|E<<16|S<<24;i=g.palette.map(p=>d(p[0],p[1],p[2],p[3])),e=g.palette.map(p=>d(p[4],p[5],p[6],p[7])),delete g.palette}if(!i)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let f=[],h=u+4,x=1/g.scale;function _(d,p,b,E,S){if(h+4*E>l.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let T=0;for(let w=h;w<h+E;++w)T+=l[w]|l[w+E]<<8|l[w+2*E]<<16|l[w+3*E]<<24,d[b]=T*S,b+=p;h+=4*E}for(let d of g.meshes)if(d.points)d.transforms=new Float32Array(o.slice(h,h+28*d.points)),h+=28*d.points,f.push(d.transforms.buffer);else{let p=d.n,b=d.pos=new Float32Array(p*3);for(let w=0;w<3;++w)_(b,3,w,p,d.micro||d.relief?x/64:x);let E=d.col=new Uint32Array(p),S=d.surf=new Uint32Array(p);for(let w=0;w<p;++w){let m=c.getUint16(h,!0);h+=2,E[w]=i[m],S[w]=e[m]}let T=d.idx=p<65535?new Uint16Array(d.t*3):new Uint32Array(d.t*3);_(T,1,0,d.t*3,1),f.push(b.buffer,E.buffer,S.buffer,T.buffer)}if(h!==l.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:g,list:f}}return t}function Lg(i){let e=i();self.onmessage=async t=>{let{id:n,packed:s}=t.data;try{let{meta:r,list:a}=await e(n,s);self.postMessage({id:n,meta:r},a)}catch(r){self.postMessage({id:n,error:String(r)})}}}var Ja=class{constructor(){if(this.cache=new Map,this.decode=wh(),window.Worker)try{let e=URL.createObjectURL(new Blob(["(",Lg.toString(),")(",wh.toString(),")"],{type:"text/javascript"}));this.worker=new Worker(e),URL.revokeObjectURL(e),this.worker.onmessage=({data:t})=>this.done(t),this.worker.onerror=()=>{this.worker?.terminate(),this.worker=null;for(let[t,n]of Qs)this.fallback(t,n.packed)}}catch{this.worker=null}window.JD_BUFFER=(e,t)=>{let n=Qs.get(e);n&&(n.packed=t,this.worker?this.worker.postMessage({id:e,packed:t}):this.fallback(e,t))}}async start(){return await _l("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Qs.get(e);s&&(Qs.delete(e),n?(this.cache.delete(e),s.reject(new Error(n))):s.resolve(t))}load(e){if(this.cache.has(e))return this.cache.get(e);let t=new Promise((n,s)=>{if(!this.manifest?.[e])return s(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));Qs.set(e,{resolve:n,reject:s}),_l(e).catch(r=>this.done({id:e,error:r.message}))});return this.cache.set(e,t),t}};function Th(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},_l("surface").catch(e)})}var Ka=()=>new J,Eh=i=>new xn(Ka().fromArray(i.b),Ka().fromArray(i.b,3)),Dg=(i,e)=>i.getCenter(e||Ka()),Ml=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),yl=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),Ng=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),Ug=new Set(["inside","reading","books","furniture","seats"]);var Ah={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function Fg(i){let e=new en;e.setAttribute("position",new Bt(i.pos,3)),e.setAttribute("dye",new Bt(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Bt(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Bt(i.idx,1));let t=i.k==="25"&&i.l==="inside"&&i.col.some(n=>n>>>24===17);if(t||i.l==="people"||i.micro||i.k==="birds"&&i.l==="fine"||i.k==="peak"&&i.a?.includes("\u5B54\u6D1E")){if(e.computeVertexNormals(),t){let n=e.getAttribute("normal");for(let s=0;s<n.count;s++)i.col[s]>>>24!==17&&n.setXYZ(s,0,0,0)}e.setAttribute("curveNormal",e.getAttribute("normal")),e.deleteAttribute("normal")}return e.boundingBox=Eh(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new vn),e}var Sl=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=Eh(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:c,quality:l}=t,u=this.r,g=u.l,f=Ah[g]||Ah.furniture,h=l<.34?.68:l>.9?1.11:.933,x=l<.34,_=f[0]*(g==="trees"?2:h)*(x&&g==="hedges"?.203:x&&a.inside&&["cars","street","city"].includes(g)?.55:1),d=Math.min(this.radius,40),p=a.isolate&&a.key;if(!e||!n.intersectsBox(this.cull)||Ml(u.b,r)>_+d||p&&!Ug.has(g)&&g!=="air"&&g!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(g)){this.slots.forEach(U=>{U&&(U.visible=!1)});return}let b=this.entries,E=this.phase,S=this.canopy?t.shadow?0:l>.55?7100:961:f[1]*h*(t.shadow?.51:1),T=f[2]*h,w=this.slots[1]&&(g==="people"||this.canopy||l>.24),m=this.slots[2]&&(!t.shadow||t.nearShadow)&&l>.57,y=!1,F=l<.22,A=t.dot.center,D=n.planes;for(let U=0,V=0;U<u.points;U++,V+=7){let P=b[V],K=b[V+1],Q=b[V+2],G=0;if(Q<=a.cut+.35){let ne=P-r.x,N=K-r.y,se=Q-r.z,H=ne*ne+N*N+se*se;if(H<=_*_&&(g!=="people"||H>.182))if(p&&u.k!==p&&!t.regionBox?.containsPoint(A.set(P,K,Q)))G=0;else{let ae=!0;for(let he=0;he<6;he++){let X=D[he],de=X.normal;if(de.x*P+de.y*K+de.z*Q+X.constant<-d){ae=!1;break}}ae&&(G=1,w&&H<=S*S&&(G=2),m&&(g==="trees"?this.fullTrees[U]:H<=T*T)&&(G=3),t.nearShadow&&g==="trees"&&G===1&&H<210&&t.nearShadow<2&&(G=0),(g==="grass"||g==="hedges")&&G>1&&(t.blades++>t.grassLimit||t.shadow)&&H>11&&(G=1),g==="veg"&&G>1&&(t.shadow||H>(l>.9?101:30))&&(G=1),g==="people"&&H>81&&t.people++>=t.peopleLimit&&(G=0),F&&g==="trees"&&U%2&&H>19e5&&(G=0))}}E[U]=G,E[U]!==this.previous[U]&&(y=!0)}if(y){let U=[0,0,0,0];for(let V=0,P=0;V<E.length;V++,P+=7){let K=E[V]-1;if(K<0)continue;let G=this.slots[K].instanceMatrix.array,ne=U[K]++*16,N=b[P+3],se=Math.cos(N),H=Math.sin(N);G[ne]=se*b[P+4],G[ne+1]=H*b[P+4],G[ne+4]=-H*b[P+5],G[ne+5]=se*b[P+5],G[ne+10]=b[P+6],G[ne+12]=b[P],G[ne+13]=b[P+1],G[ne+14]=b[P+2]}this.slots.forEach((V,P)=>{V&&(V.count=U[P],V.count&&(V.boundingSphere=null,V.instanceMatrix.clearUpdateRanges(),V.instanceMatrix.addUpdateRange(0,V.count*16),V.instanceMatrix.needsUpdate=!0))}),this.previous.set(E)}this.slots.forEach((U,V)=>{U&&(U.visible=U.count>0,U.visible&&(U.material=this.canopy&&V===(this.woods?0:1)?this.canopy.mat:s.base))})}},ja=class{constructor(e,t,n,s,r){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new vn,this.frustum=new Yn,this.combine=new Qe,this.cells=Object.entries(t.manifest).filter(([a])=>a.startsWith("q"))}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Ai(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(Qo),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=Fg(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);continue}let a=new zt(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let c=0;c<s.n;c+=4)this.fit.push(Ka().fromArray(s.pos,c*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new Sl(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();this.packs.set(t,n)}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[];(e.d<1830||a)&&o.push("skin");let c=this.sites.get(n.key),l=n.walk||e.d<181;for(let[g,f]of this.cells){let h=f.b;if(!h.length)continue;let x=yl(h,r),_=yl(h,e),d=x<129||_<(l?132:86)&&e.d<358,p=c&&yl(h,Dg(c))<25&&e.d<610;(d||p)&&o.push(g)}(e.d<343||n.walk)&&o.push("lives"),s&&o.push("city"),n.trees&&(e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let u=o.join(",");u!==this.last&&(this.last=u,this.queue=o.filter(g=>!this.loaded.has(g)&&!this.failures.has(g)&&this.busy!==g),this.fetchNext())}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=await this.manager.load(t);this.take(n),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,c=a.radius;if(!this.frustum.intersectsBox(a.cull)||Ml(a.r.b,e)>30+c)continue;let l=t>.9?24:18.9;for(let u=0,g=0;u<o.length;u+=7,g++){let f=o[u],h=f-e.x;if(Math.abs(h)>l)continue;let x=o[u+1],_=x-e.y,d=o[u+2],p=d-e.z,b=h*h+_*_+p*p;if(b>l*l)continue;let E=!0;for(let S=0;S<6;S++){let T=s[S],w=T.normal;if(w.x*f+w.y*x+w.z*d+T.constant<-c){E=!1;break}}E&&n.push({b:a,i:g,d2:b})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:c}=n[a],l=o.slots[2].geometry.index.count/3;if(r<l*.49&&a>2)break;o.fullTrees[c]=1,r-=l}}refresh(e,t,n,s,r=!1,a=0){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let o=this.frustum,c=n.isolate&&n.key;this.regionBox=c&&this.sites.has(c)?this.sites.get(c).clone().expandByScalar(1.6):null;let l=n.key,u=s<.34,g=s>.9?1.34:u?.471:1,f=u&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!c&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=0;for(let h of this.meshes){let x=h.userData,_=x.l,d=!!x.k&&x.k===l,p=_==="city";if(_==="slide"&&(h.position.fromArray(x.move).multiplyScalar(n.roof),h.updateMatrixWorld(!0)),h.visible=!1,x.b[2]>n.cut||!o.intersectsObject(h)||_==="demo"&&!n.train||x.foliage&&!n.trees||x.era&&(x.era>0?x.era!==n.era:-x.era===n.era)||p&&(!n.land||r)||r&&x.glass||c&&!d&&_!=="ground"&&_!=="roads")continue;let b=Ml(x.b,t);if(x.micro&&b>(u?7.5:19)||f&&!d&&(_==="inside"||_==="fine"||_==="trim")&&b>58||f&&_==="city"&&b>455)continue;let E=b/(f&&!d&&b>83?.255:g);if(x.z===1&&E>1720&&_!=="building"||x.z===2&&E>340&&!d||_==="fine"&&E>305||_==="inside"&&E>320&&!d||r&&_==="inside"&&E>129&&n.cut>80)continue;let S=x.t;if(x.c?.length&&!((x.micro||x.relief)&&b<3.8)){let T=E;(_==="roads"||_==="bridge"||_==="sports"||_==="feature")&&(T*=.62),_==="ground"&&(T*=.38),(_==="inside"||d)&&(T*=.63),u&&x.k==="birds"&&b>3.5&&(T=Math.max(T,24)),_==="slide"&&!u&&(T*=.37),r&&!a&&(T=Math.max(T,28));let w=T>3520?0:T>1821?1:T>824?2:T>429?3:T>221?4:T>105?5:T>48?6:T>23?7:8;S=w<8?x.c[w]:x.t}S&&(h.geometry.setDrawRange(0,S*3),h.material=x.glass?this.mat.glass:n.hover&&x.k===n.hover?this.mat.hot:d&&n.tint?this.mat.chosen:this.mat.base,h.visible=!0,this.seen+=S)}for(let h of this.batches){let x=h.r.l,_=!0,d=h.r.era;d&&(d>0?d!==n.era:-d===n.era)&&(_=!1),(Ng.has(x)||h.woods)&&!n.trees&&(_=!1),(x==="city"||x==="fringe")&&!n.land&&(_=!1),x==="people"&&!n.people&&(_=!1),u&&["grass","reeds","flowers","veg","bikes"].includes(x)&&(_=!1),h.setVisible(_,this)}}};var jn=18,Og=`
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
    const float cells=${jn}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`,Bg=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,zg=`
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
  }`,kg=`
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
  }`;function Vg(i,e){let t=new en,n=[],s=[],r=[],a=[],o=[],c=new J;for(let l=0;l<15;l++){let u=e+l,g=u%jn,f=Math.floor(u/jn),h=Math.floor(l/5),x=(l%5+.5)*.2,_=n.length/3;for(let[d,p]of[[0,0],[1,0],[1,1],[0,1]]){let b=h===0?[x,d,p]:h===1?[d,x,p]:[d,p,x];a.push(...b),c.set(...b).multiply(i.getSize(new J)).add(i.min),n.push(...c.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((g+d)/jn,(f+p)/jn)}o.push(_,_+1,_+2,_,_+2,_+3)}return t.setAttribute("position",new Dt(n,3)),t.setAttribute("volume",new Dt(a,3)),t.setAttribute("normal",new Dt(s,3)),t.setAttribute("uv",new Dt(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function Ch(i,e,t,n=!1){let s=jn*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/jn),r=new At(s,s,{generateMipmaps:!0,magFilter:yt,minFilter:hn,depthBuffer:!0,stencilBuffer:!1}),a=new It({side:$t,vertexShader:zg,fragmentShader:kg,uniforms:{...t,atlas:{value:r.texture}}}),o=new qn,c=new Tn(-1,1,1,-1,.1,2),l=new Map;e.canopyByTree=new Map;let u=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let x=h.slots[2].geometry;if(!l.has(x)){if((u+1)*15>jn*jn)break;let _=15*u++,d=x.boundingBox.clone(),p=d.getSize(new J);d.expandByVector(p.clone().multiplyScalar(.032));let b=d.getSize(new J),E=new It({side:$t,vertexShader:Og,fragmentShader:Bg,uniforms:{base:{value:_},origin:{value:d.min},scale0:{value:b}}}),S=new Ai(x,E,15);S.frustumCulled=!1,o.add(S),l.set(x,Vg(d,_))}h.canopy={mat:a,geo:l.get(x)},e.canopyByTree.set(x.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let g=i.getClearColor(new qe),f=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,c),i.setRenderTarget(null),i.setClearColor(g,f);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:l}}function Rh(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[l,u,g,f,h,x,_,d,p]of i){let b=f>350?14.3:f>85?6.63:5.9,E=f>350?.86:f>85?.684:.461,S=d+2048/2,T=p+2048/2,w=1/(b*b);for(let m=Math.floor(T-b);m<T+b;m++)for(let y=Math.floor(S-b);y<S+b;y++){let F=((y+.5-S)**2+(m+.5-T)**2)*w;if(F>1)continue;let A=y+m*2048;t[A]=Math.min(255,t[A]+Math.round(255*E*(1-F)**2.75))}n.push(l,u,g),s.push(h,x,_,f>350?1:f>85?.81:.62)}let r=new Ti(t,2048,2048,Jn);r.minFilter=yt,r.magFilter=yt,r.needsUpdate=!0;let a=new en;a.setAttribute("position",new Dt(n,3)),a.setAttribute("lamp",new Dt(s,4));let o=new It({blending:Vs,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3}},vertexShader:`
      uniform float scale;
      attribute vec4 lamp;
      varying vec4 strength;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.xyz+=normalize(-p.xyz)*.377;
        float size=scale*lamp.w/max(-p.z, .01);
        strength=lamp*vec4(1.,1.,1.,smoothstep(.1,2.2,size));
        gl_PointSize=clamp(size*5.1,4.,75.);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying vec4 strength;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float v=clamp(1.-d,0.,1.);
        float fade=(pow(v,2.7)*.38+(1.-smoothstep(.018,.232,d))*1.23)*strength.w;
        gl_FragColor=vec4(strength.rgb,fade);
      }
    `}),c=new Ds(a,o);return c.renderOrder=111,c.visible=!1,{lights:c,tex:r,scale:o.uniforms.scale}}function Ih(i,e){let n=()=>Array.from({length:14},()=>new gt),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(f=>{let[h,x,_,d,p,b,E,S,T,w=0,m=0,y=-1,F=0,A=d]=f,D=Math.sqrt(S*T);return{p:new J(h,x,_),flux:d,r:p,g:b,b:E,size:D,area:.37*S*T+.14,special:A,dx:w,dy:m,dz:y,angle:F,spot:F?Math.cos(F*.57):0,limit:Math.min(69,Math.max(14,2.8*D+8))**2}}),c=new J,l=new J,u="";function g(f,h,x){let _=x.recital&&x.night,d=[_,x.inside,x.walk,x.clay,h.d<85].join("."),p=f.distanceToSquared(l);if(u===d&&p<.003||(u=d,l.copy(f),e.solo.value=+_,e.lightCount.value=0,e.inside.value=x.inside?1:0,x.clay||f.z>104||h.d>85&&!x.inside))return;let b=[];c.set(h.x,h.y,h.z).lerp(f,.417);let E=1e6;for(let T of o){let w=_?T.special:T.flux;if(w<=0)continue;let m=T.p.distanceToSquared(f);if(m>T.limit*2.82)continue;let y=T.p.distanceToSquared(c),F=w/(T.area+.53*m+.47*y+.71);b.push({l:T,power:w,weight:F}),T.p.z>f.z-.25&&(E=Math.min(E,Math.sqrt(m)/(1.72+.53*T.size)))}if(!x.inside&&E>2.41||(x.inside||(e.inside.value=.757*(1-us.smoothstep(E,.62,2.41))),!b.length))return;b.sort((T,w)=>w.weight-T.weight);let S=Math.min(b.length,14);for(let T=0;T<S;T++){let{power:w,l:m}=b[T];s[T].set(m.p.x,m.p.y,m.p.z,m.area),r[T].set(m.r,m.g,m.b,w*(m.spot?.042:.023)),a[T].set(m.dx,m.dy,m.dz,m.spot)}e.lightCount.value=S}return{update:g}}var Ph=`
  uniform highp int lightCount;
  uniform vec4 lightEye[14];
  uniform vec4 lightHue[14];
  uniform vec4 lightAxis[14];
  uniform float solo;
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
`;function Lh(i,e,t,n){let s=new At(2,2,{minFilter:yt,magFilter:yt,depthBuffer:!0,stencilBuffer:!1}),r=new Gt,a=new J,o=new qe,c=t.reflection,l=new J,u=new J,g=new J,f=n.map(_=>({center:new J(..._.slice(0,3)),normal:new J(..._.slice(3,6)).normalize(),thick:_[6],height:_[7],width:_[8]})),h=t.refPlane.value;function x(_,d,p,b,E,S,T){if(c.value=0,_.isOrthographicCamera||p.clay||p.isolate||p.cut<.7)return;let w=_.position,m=w.x>96&&w.y>553&&w.y<666&&w.x<174&&w.z<38;_.getWorldDirection(a);let y=null,F=1/0;for(let Q of f){if(Math.abs(w.z-Q.center.z)>Q.height+.01)continue;u.subVectors(w,Q.center);let G=u.dot(Q.normal),ne=u.x*Q.normal.y-u.y*Q.normal.x;Math.abs(G)>8.8||Math.abs(G)<Q.thick||Math.abs(ne)>Q.width+.147||a.dot(Q.normal)*Math.sign(G)>.77||u.lengthSq()<F&&(y=Q,F=u.lengthSq())}if(!T&&!y||!y&&!m&&(p.inside||w.z>192))return;let A=m?.434:-.72;y?(u.subVectors(w,y.center),l.copy(y.normal).multiplyScalar(Math.sign(u.dot(y.normal))),h.set(l.x,l.y,l.z,-l.dot(y.center)-y.thick)):(l.set(0,0,1),h.set(0,0,1,-A)),t.wallReflection.value=y?1:0;let D=T?p.performance==="fine"?189e4:y?14e5:882e3:218e3,U=Math.min(.97,Math.sqrt(D/(b*E)));s.setSize(Math.max(4,Math.round(b*U)),Math.max(4,Math.round(E*U))),r.copy(_),r.position.addScaledVector(l,-2*(l.dot(w)+h.w)),a.reflect(l),r.up.setFromMatrixColumn(_.matrixWorld,1).reflect(l),r.lookAt(g.copy(a).add(r.position)),r.updateMatrixWorld(!0),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),t.refWater.value=null,c.value=-1,t.refLevel.value=A,t.refProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),d.refresh(r,w,p,T?y?.785:.468:.21);let V=t.quality.value;t.quality.value=y?.576:.27;let P=i.getClearColor(o),K=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(s),i.clear(),i.render(e,r),i.setRenderTarget(null),i.setClearColor(P,K),t.refWater.value=s.texture,t.quality.value=V,c.value=1}return{update:x}}var Nh=`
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
    info=recipe;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Uh=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Fh=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,Oh=`
  precision highp sampler2DArray;
  ${Ph}
  uniform sampler2DArray tiles;
  uniform highp sampler2D depth0;
  uniform mat4 shadow0;
  uniform vec2 bias0;
  uniform mat4 shadowLocal;
  uniform highp sampler2D depthLocal;
  uniform float nearShading;
  uniform vec3 biasLocal;
  uniform sampler2D irradiance;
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
    return mix(vec3(.125,.213,.228)*line,sky+cloud*.117,k);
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
    int kind=int(RGB.a+.4);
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
      vec2 point=an.z>.65?xyz.xy:vec2(xyz.x+xyz.y,xyz.z);
      float stripe=.78*valueNoise(point*vec2(29.8,1.17))+.22*valueNoise(point*vec2(396.,.474));
      base*=.894+.178*stripe;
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
    vec3 glow=vec3(0.),shine=vec3(0.);
    float gloss=kind==7?.71:kind==9?.18:kind==8?.62:kind==17?.91:.047;
    if(inside>.0&&clay<.5){
      if(lightCount>0&&dst<68.&&quality>.15){
        glow=localLight(xyz,normal,ref,gloss,shine,quality<.34?min(6,lightCount):lightCount);
        glow*=1.-smoothstep(43.,68.,dst);
      }
      vec3 bounce=vec3(.657,.634,.609)+up*vec3(.154,.139,.119);
      vec3 beam=day*(gold>.5?vec3(.447,.277,.113):vec3(.297,.246,.188));
      vec3 diffuse=vec3(.61)*(1.-exp(-glow*1.26));
      vec3 interior=bounce+beam+vec3(.103,.093,.089)+diffuse-sh*.049;
      if(lightCount==0)interior+=vec3(.088,.092,.092);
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
      if(night>.5)reflected=vec3(.107,.196,.276);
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
      if(windowPane){
        vec2 cell=vec2(floor((xyz.x+xyz.y)*.295),floor((xyz.z+.95)*.253));
        float glow=smoothstep(.331,.803,hash(cell));
        float gate=smoothstep(0.,.16,fract((xyz.z+.74)/3.762))*smoothstep(.0,.121,1.-fract((xyz.z+.74)/3.762));
        evening=mix(evening,vec3(1.,.872,.654),(.83-.397*inside)*gate*glow);
      }
      if(kind==6)evening=vec3(1.,.911,.662);
      if(xyz.z<8.){
        float strength=texture2D(irradiance,clamp(xyz.xy/2048.+.5,0.,1.)).r*(1.-smoothstep(1.,8.,xyz.z));
        evening+=strength*vec3(.547,.391,.175)*(base*.646+.684);
      }
      if(inside>.0){
        evening+=inside*(min(glow*.28,vec3(.53))*base*vec3(1.,.892,.805)+shine*(.068+.147*fres));
        if(solo>.5){
          vec3 stage=vec3(.302,.327,.39)*base+base*min(glow*.409,vec3(1.53));
          evening=mix(evening,stage+shine*(.078+.214*fres)+min(glow*.033,vec3(.092)),.942);
        }
      }
      col=evening;
    }
    if(water&&clay<.5)col=mix(col,reflected*vec3(.849,.913,.926),factor);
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
    if(selected>.0)col=mix(col,night>.5?vec3(.972,.782,.434):vec3(.087,.711,.597),selected*(.13+.15*fres));
    if(cut<90.&&cut-xyz.z<clamp(dst*.0019,.027,.123))col=mix(col,vec3(1.,.424,.209),.91);
    // Keep aerial terrain legible, even when off-campus context is on.
    float horizon=outside*(1.-smoothstep(46.,156.,cameraPosition.z));
    float fog=mix(.214*smoothstep(280.,4370.,dst),1.-exp(-pow(max(0.,dst-142.)/1740.,1.25)),horizon);
    col=mix(col,paper,fog);
    gl_FragColor=vec4(col,opacity);
  }
`;function Bh(){let i=new oi(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function zh(i){let e=await Th(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let c=new Image;c.src=e[o],await c.decode(),s.drawImage(c,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new oi(r,t,t,e.length);return a.format=dn,a.generateMipmaps=!0,a.magFilter=yt,a.minFilter=hn,a.wrapS=a.wrapT=Ki,a.anisotropy=4,a.needsUpdate=!0,a}var Dh=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Gg=`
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
  float depth(vec2 p){
    float v=textureLod(sceneZ,p,0.).r;
    if(ortho>.5)return mix(nf.x,nf.y,v);
    return nf.x*nf.y/(nf.y+v*(nf.x-nf.y));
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
    if(quality>.44&&z<nf.y*.98)c*=mix(ambient(aligned,z),1.,smoothstep(.56,8.,blur));
    c=(c-.427)*1.043+.430;
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.06);
    c+=.0018*(noise0(gl_FragCoord.xy)-.5);
    if(layer.a<.999)c=mix(overhead(),clamp(c,0.,1.),layer.a);
    gl_FragColor=vec4(c,weight);
  }
`,bl=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function kh(i,e){let t=new qn,n=new Tn(-1,1,1,-1,.1,2),s=new At(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new sn(2,2,Zt);let r=new At(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a={image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new We},nf:{value:new We},lens:{value:new We},offset0:{value:new We},skyTurn:{value:new Ve},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},o=new It({uniforms:a,vertexShader:Dh,fragmentShader:Gg,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new It({uniforms:{pic:{value:r.texture}},vertexShader:Dh,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),l=new zt(new $n(2,2),o);l.frustumCulled=!1,t.add(l);let u=new Qe,g=new qe,f=0,h=0,x=0,_=0,d=0;function p(){d++,f&&(clearTimeout(f),f=0),h&&(cancelAnimationFrame(h),h=0)}function b(E,S,T,w,m,y=1){p();let F=d;s.samples!==m&&(s.dispose(),s.samples=m),s.setSize(T,w),a.nf.value.set(S.near,S.far);let A=S.isOrthographicCamera;a.ortho.value=A?1:0,a.lens.value.set(1/S.projectionMatrix.elements[0],1/S.projectionMatrix.elements[5]),a.pixel.value.set(1/T,1/w),a.skyTurn.value.setFromMatrix4(S.matrixWorld),u.copy(S.projectionMatrix),_=Math.min(y,bl.length),x=0;let D={};function U(){if(h=0,F!==d||x&&(document.hidden||i.getContext().isContextLost()))return;let V=x,P=S.projectionMatrix.elements,K=A?12:8;P[K]+=(A?-2:2)*bl[V][0]/T,P[K+1]+=(A?-2:2)*bl[V][1]/w,S.projectionMatrixInverse.copy(S.projectionMatrix).invert();let Q=V*2.39996323;e.kernel.value.set(Math.cos(Q),Math.sin(Q)),a.offset0.value.set(P[8],P[9]);let G=i.getClearAlpha(),ne=i.autoClear;i.getClearColor(g);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(E,S),V||(D.tris=i.info.render.triangles,D.calls=i.info.render.calls,D.tris>43e5&&_<=5&&(_=Math.min(_,3)),_>1&&r.setSize(i.domElement.width,i.domElement.height)),l.material=o,a.weight.value=1/(V+1),i.autoClear=!V,i.setRenderTarget(_>1?r:null),i.render(t,n),_>1&&(i.autoClear=!0,i.setRenderTarget(null),l.material=c,i.render(t,n)),x++}finally{i.autoClear=ne,i.setRenderTarget(null),i.setClearColor(g,G),e.kernel.value.set(1,0),S.projectionMatrix.copy(u),S.projectionMatrixInverse.copy(u).invert()}x<_&&F===d&&(V===0?f=setTimeout(()=>{f=0,F===d&&(h=requestAnimationFrame(U))},207):h=requestAnimationFrame(U))}return U(),D}return{apply:b,stop:p,stats:()=>[s.width,s.height,s.samples],status:()=>({max:_,passes:x,active:!!(f||h)})}}var gi=i=>Math.PI*i/180,wl=i=>i*180/Math.PI,kt=(i=0,e=0,t=0)=>new J(i,e,t),it=(i,e,t)=>Math.max(e,Math.min(t,i)),Qa=42.7,er={roll:0,sx:0,sy:0,clip:0},Qn=Math.PI*.5-1e-6,yn=.075,Li=11200;function Hg(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new Ya({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=Qt,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function Wg(i){let e=(t,n=0)=>{let s=t===1,r=new It({vertexShader:Nh,fragmentShader:Oh,uniforms:{...i,pass:{value:t},selected:{value:n}},side:$t,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function Xg(i,e,t){let n=new Tn(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new At(e,e,{minFilter:Tt,magFilter:Tt,depthBuffer:!0,stencilBuffer:!1,format:Jn});s.depthTexture=new sn(e,e,Zt),t.depth0.value=s.depthTexture;let r=new It({colorWrite:!1,side:$t,uniforms:{cut:t.cut},vertexShader:Uh,fragmentShader:Fh}),a=kt(0,0,0),o=kt(),c=kt(),l=kt(),u,g=0,f=0,h=!0;function x(b,E,S,T,w,m){if(w.performance==="fast"||w.night||S.d>85||e<2048){t.nearShading.value=0,f=0;return}let y=S.d>51?48:S.d>27?31:S.d>14?22:S.d>8?13:S.d>4?8:S.d>2.4?5:S.d>1.3?3:S.d>.44?1.42:S.d>.183?.286:.116;if(l.set(S.x,S.y,S.z),S.d>2.4&&l.lerp(T,.227),!h&&f===y&&c.distanceTo(l)<.157*y){t.nearShading.value=1;return}if(!m){f&&c.distanceTo(l)>y*.63&&(t.nearShading.value=0);return}u||(g=e>=4096?2048:1024,u=new At(g,g,{depthBuffer:!0,minFilter:Tt,magFilter:Tt,stencilBuffer:!1,format:Jn}),t.depthLocal.value=u.depthTexture=new sn(g,g,Zt)),c.copy(l),f=y,h=!1;let F=y<.5?35:y<4?181:246+3.5*y;n.left=n.bottom=-y,n.top=n.right=y,n.near=.1,n.far=F,n.position.copy(t.sun.value).multiplyScalar((F+.1)*.5).add(l),n.lookAt(l),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let A=y*2/g;t.biasLocal.value.set(1/g,A/(F-.1),.0116*(F-.1)/A),t.nearShading.value=1,E.refresh(n,T,w,w.performance==="fine"?.95:.82,!0,y),b.overrideMaterial=r,i.setRenderTarget(u),i.clear(),i.render(b,n),i.setRenderTarget(null),b.overrideMaterial=null}let _=0,d=!0;function p(b,E,S,T,w,m){x(b,E,S,T,w,m);let y=S.d>915?1208:S.d>432?631:S.d>208?306:S.d>98?182:S.d>46?104:S.d>16?58:34;return y>1150?o.set(3,0,5):(o.set(S.x,S.y,Math.max(0,S.z*.73)),S.d<85&&o.lerp(T,.37)),!d&&_===y&&a.distanceTo(o)<y*.223||!m&&_>0?!1:(d=!1,_=y,a.copy(o),n.left=n.bottom=-y,n.top=n.right=y,n.near=1,n.far=y*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,y*2/(e*(n.far-n.near))),E.refresh(n,T,w,y>916?.63:.88,!0),b.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(b,n),i.setRenderTarget(null),b.overrideMaterial=null,!0)}return{update:p,redo(){d=h=!0}}}var Di=i=>kt(i.x,i.y,i.z);function Vh(i,e,t,n){let{renderer:s,soft:r,light:a}=Hg(i),o=matchMedia("(pointer:coarse)").matches,c=new Gt(Qa,1,1,11270);c.up.set(0,0,1);let l=new Tn(-1,1,1,-1,1,12500);l.up.set(0,0,1);let u=c,g=new qn,f=Rh(t.lamps);g.add(f.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},x={optics:{value:new We},refPlane:{value:new gt(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new Qe},sun:{value:kt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:kt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:Bh()},depth0:{value:null},shadow0:{value:new Qe},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new Qe},biasLocal:{value:kt()},kernel:{value:new We(1,0)},bias0:{value:new We},irradiance:{value:f.tex}},_=Ih(t.extras||[],x),d=Wg(x),p=Lh(s,g,x,t.mirrors||[]),b=s.capabilities.maxTextureSize,E=Xg(s,Math.min(b,r||o?2048:4096),x),S=kh(s,x),T=new zt(new $n(28e3,28e3),d.paper);for(let L of["dye","recipe"])T.geometry.setAttribute(L,new Bt(new Uint8Array(16),4));T.position.z=-9.74,T.renderOrder=100,g.add(T);let w=new ja(g,e,d,L=>{L!=="city"&&E.redo(),Pe(!1)},n.packet);w.take(t);let m={...er,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:Qa,ortho:!1},y=1,F=1,A=!1,D=0,U=null,V=!0,P=0,K=0,Q=0,G=0,ne=[],N,se=!1,H=r?.54:a?.88:1,ae=0,he=0,X,de=new zs,xe=new We,we=new on,pe=(L=m)=>{let q=Math.cos(L.tilt);return kt(-Math.sin(L.az)*q,Math.cos(L.az)*q,-Math.sin(L.tilt))},Ne=(L=m)=>Di(L).addScaledVector(pe(L),-L.d);function et(L){let q=L.ortho?it(L.fov,2,178):it(L.fov,3.2,137);u=L.ortho?l:c;let ee=Di(L),R=L.d;if(u.position.copy(Ne(L)),u.lookAt(ee),L.roll&&u.rotateZ(L.roll),L.ortho){let B=R*Math.tan(gi(q)*.5);u.left=-B*y/F,u.right=-u.left,u.top=B,u.bottom=-B,u.near=.01}else{u.fov=q,u.aspect=y/F;let B=Math.max(0,(u.position.z-88)*.213);u.near=it(Math.max(B,62e-5*R),Math.min(.083,R*.065),R*.23),u.near=Math.max(.012,Math.min(395,u.near))}if(u.near=Math.max(u.near,Math.min(R*.39,L.clip||0)),u.far=Math.max(L.ortho?11500:7950,R+4100),u.updateProjectionMatrix(),!L.ortho&&(L.sy||L.sx)){let B=u.projectionMatrix.elements;B[8]=L.sx*F/y,B[9]=L.sy,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}u.updateMatrixWorld(!0)}function Ue(){let L=y/F<.97,q={...er,x:24,y:7,z:8,az:.565,tilt:L?1.038:.875,d:2180,fov:Qa,ortho:!1};for(let ee=0;ee<6;++ee){et(q);let R=2,B=-2,te=2,I=-2,Y=kt();for(let oe of w.fit)Y.copy(oe).project(u),R=Math.min(R,Y.x),B=Math.max(B,Y.x),te=Math.min(te,Y.y),I=Math.max(I,Y.y);let $=Math.tan(gi(u.fov)/2)*q.d,le=(B+R)*.5*$*u.aspect,re=((I+te)*.5+(L?.034:.002))*$/Math.sin(q.tilt);q.x+=Math.cos(q.az)*le-Math.sin(q.az)*re,q.y+=Math.sin(q.az)*le+Math.cos(q.az)*re,q.d*=Math.max((B-R)/(L?1.817:1.67),(I-te)/(L?1.39:1.814))}return q}function Pe(L=!1){S.stop(),L&&(V=!1,he++,se=!0,K=performance.now()+126,n.changing?.()),!D&&A&&(D=requestAnimationFrame(at))}function at(L){if(D=0,!A)return;if(U){let St=it((L-U.start)/U.ms,0,1),z=St*St*(3-2*St);for(let ce of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])m[ce]=us.lerp(U.a[ce],U.b[ce],z);m.d=Math.exp(us.lerp(Math.log(U.a.d),Math.log(U.b.d),z)),St>=1?(Object.assign(m,U.b),U=null):Pe()}let q=n.before?.()||!1;q&&Pe(!0);let ee=!!(U||q||se||K>L);se=!1,ee&&!U&&(clearTimeout(P),P=setTimeout(()=>Pe(!1),148));let R=h.performance==="fine",B=h.performance==="fast";if(ee&&G&&L-Q>0){let St=L-Q;ae=it(ae+(St>50?-4:St>39?-1:St<25?1:0),-9,22),ae<=-9&&(H=r?.39:H>.91?.85:H>.747?.711:.599,ae=0),ae>=22&&(H=r?.54:H<.703?.711:H<.827?.85:1,ae=0)}G=ee?L:0,Q=L,et(m);let te=u.position,I=te.z<103&&m.tilt<.567;h.land=!h.isolate&&(h.city||I);let Y=ee?H<.67||B?.19:r||a||h.inside?.239:.311:B?.55:R?1:.948,$=x.paper.value;h.night?$.set(.08,.129,.184):h.clay?$.set(.908,.926,.922):$.set(.891,.919,.917),h.land&&$.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),x.quality.value=Y,x.night.value=+h.night,x.clay.value=+h.clay,x.cut.value=h.cut,C();let le=h.gold&&!h.clay&&!h.night;x.gold.value=+le;let re=gi(h.sunAz),oe=gi(le?h.lowEl:h.sunEl);x.sun.value.set(Math.cos(oe)*Math.cos(re),Math.cos(oe)*Math.sin(re),Math.sin(oe)),le&&$.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),_.update(te,m,h),x.outside.value=h.land?1:0,T.visible=!1,f.lights.visible=!1,(!ee||w.loaded.size===1)&&w.request(m,u,h,h.land),!N&&(m.d<630||R)&&!ee&&!B&&(N=zh(o||r?512:1024).then(St=>{x.tiles.value.dispose(),x.tiles.value=St,x.textures.value=1,Pe()}).catch(St=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String(St)))),!ee&&!X&&w.loaded.has("leaves")&&w.loaded.has("plants")&&(X=Ch(s,w,x,o||r)),E.update(g,w,m,te,h,!ee),p.update(u,w,h,y,F,Y,!ee&&!B&&(!r||R)),w.refresh(u,te,h,Y),T.visible=!h.land,f.lights.visible=h.night&&!h.isolate&&h.cut>81;let Me=ee?Math.min(1.05,devicePixelRatio||1)*H:Math.min(R?2:1.66,Math.max(r||B?1:1.177,devicePixelRatio||1)),ue=Math.min(Me,Math.sqrt((ee?r?546e3:a?124e4:185e4:r?186e4:R?574e4:B?202e4:336e4)/(y*F))),Se=Math.max(2,Math.round(y*ue)),Ie=Math.max(2,Math.round(F*ue)),ge=Math.round(y*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(y*F)))),Ge=Math.round(F*ge/y);(i.width!==ge||i.height!==Ge)&&s.setSize(ge,Ge,!1),f.scale.value=Ie*1.2;let pt=!ee&&!r&&!B?Math.min(s.capabilities.maxSamples,4):0,Ht=ee||w.running||B||r||o&&!R?1:R?o?5:9:5,Fn=S.apply(g,u,Se,Ie,pt,Ht);if(n.display(m,u,h,y,F,{...Fn,id:he,busy:ee,soft:r,light:a,detail:w.loaded.size,eye:te}),!ee&&!w.running){let St=ne;ne=[];for(let z of St)z();n.settled?.()}}function He(){let L=i.clientWidth,q=i.clientHeight;!L||!q||!A||L===y&&q===F||(y=L,F=q,V&&!U&&Object.assign(m,Ue()),et(m),Pe())}function st(L){A=L,L?(He(),Pe()):(S.stop(),U=null,clearTimeout(P),cancelAnimationFrame(D),D=0)}i.addEventListener("webglcontextrestored",()=>{E.redo(),Pe()}),new ResizeObserver(He).observe(i);function rt(L){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(q=>q in L&&h[q]!==L[q])&&E.redo(),Object.keys(L).some(q=>q!=="hover"&&q!=="names"&&q!=="tint")&&(he++,n.changing?.()),Object.assign(h,L),Pe()}let Et=()=>{U=null,V=!1};function $e(L,q=!1,ee=567){Et(),Mt=null;let R={...m,...L};R.az=m.az+Math.atan2(Math.sin(R.az-m.az),Math.cos(R.az-m.az)),R.d=it(R.d,yn,Li),R.tilt=it(R.tilt,-Qn,Qn),he++,n.changing?.(),K=0,se=!1,q||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(m,R),et(m),Pe()):(R.ortho!==m.ortho&&(m.ortho=R.ortho),U={start:performance.now(),a:{...m},b:R,ms:ee},Pe())}function ut(L,q,ee=!1){if(rt({key:L||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!L||L==="overview"){$e(Ue(),ee),V=!0;return}let[R,B,te]=q.xy,I=w.sites.get(L),Y=I?I.getSize(kt()).length()*.5:45,$=I?Math.max(.52,te*.392):Math.min(6,Math.max(1,te*.593)),le=it(Y*3.35/Math.max(.367,Math.min(1,y/F)),44,845),re={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[L]??.603;$e({...er,x:R,y:B,z:$,d:le,az:re,tilt:I?.49:.477,fov:Qa,ortho:!1},ee)}function vt(L,q=!1,ee=!0){let R=L,B=kt(...R.eye),te=kt(...R.direction||R.dir).normalize(),Y=Math.hypot(te.x,te.y)<1e-5&&R.up?Math.atan2(R.up[0]*te.z,-R.up[1]*te.z):Math.atan2(-te.x,te.y),$=it(Math.asin(it(-te.z,-1,1)),-Qn,Qn),le=Math.min(y/F,R.ratio||1.5625),re=R.target?kt(...R.target):Di(m),oe=it(B.distanceTo(re),yn,Li),Me=R.ortho>0?wl(2*Math.atan(R.ortho/(2*le*oe))):it(wl(2*Math.atan(18/Math.max(6,R.focal||R.lens)/Math.max(Math.min(.94,12.08/Math.max(6,R.focal||R.lens)),le))),13,136),Fe=B.clone().addScaledVector(te,oe),[ue,Se]=R.shift||[0,0],ge={roll:R.up?Math.asin(it(-Math.cos(Y)*R.up[0]-Math.sin(Y)*R.up[1],-1,1)):0,sx:2*le*ue,sy:2*le*Se,clip:R.near||0},Ge=+R.id;rt({hover:"",key:R.site,inside:q,sunAz:R.sun?.[0]??-103,sunEl:R.sun?.[2]??37.79,lowEl:R.sun?.[3]??12.3,gold:!!R.sun?.[1],recital:Ge>=291&&Ge<=293,walk:!R.ortho&&oe>1.51&&(q||B.z<5.7),isolate:!1,cut:165,era:[323,324].includes(Ge)?323:[38,100].includes(Ge)?Ge:0,train:[223,224,225].includes(Ge),roof:[201,205,207].includes(Ge)?1:0,tint:!1,focal:!1}),$e({...Fe,...ge,d:oe,az:Y,tilt:$,fov:Me,ortho:R.ortho>0},ee,617)}function Rt(L=y/2,q=F/2,ee="any"){et(m),xe.set(L*2/y-1,1-q*2/F),de.setFromCamera(xe,u);let R=u.isOrthographicCamera?1:Math.max(.001,de.ray.direction.dot(pe()));de.near=u.near/R,de.far=u.far/R;let B,te=1/0,I=[],Y=kt(),$=de.ray.origin;for(let re of w.meshes){let oe=re.userData;if(!re.visible||oe.l==="city"||oe.glass&&ee!=="site")continue;let Me=re.geometry.boundingBox;oe.move?I.push([0,re]):de.ray.intersectsBox(Me)&&(Me.clampPoint($,Y),I.push([Y.distanceTo($),re]))}if(ee!=="site"&&m.d<=149)for(let re of w.batches){if(!re.pickable||!de.ray.intersectsBox(re.cull))continue;re.cull.clampPoint($,Y);let oe=Y.distanceTo($);for(let Me of re.slots)Me?.visible&&I.push([oe,Me])}I.sort((re,oe)=>re[0]-oe[0]);let le=[];for(let[re,oe]of I){if(re>=te)break;de.far=te,le.length=0,oe.raycast(de,le);for(let Me of le)Me.distance>=te||Me.point.z>h.cut+.001||(B=Me,te=Me.distance)}if(B)return{p:B.point,key:B.object.userData.k||"",object:B.object.name};if(ee==="plane"){let re=we.setFromNormalAndCoplanarPoint(pe(),Di(m));return{p:de.ray.intersectPlane(re,kt())||Di(m),key:""}}return null}function bt(L,q){return Rt(L,q,"site")?.key||""}function Ze(L){L.d=it(L.d,yn,Li),L.tilt=it(L.tilt,-Qn,Qn),L.az=Math.atan2(Math.sin(L.az),Math.cos(L.az));let q=Ne(L),ee=.104;for(let B of["20","21","88"]){let te=w.sites.get(B);te&&q.x>te.min.x-2&&q.x<te.max.x+2&&q.y>te.min.y-2&&q.y<te.max.y+2&&(ee=Math.min(ee,te.min.z+.106))}q.x>210&&q.x<311&&q.y<-331&&q.y>-401&&(ee=-.646),q.z<ee&&(L.z+=ee-q.z),h.walk||(L.z=it(L.z,-8,Math.max(166,.135*L.d))),Ne(L).z<ee&&(L.tilt=Math.asin(it((ee-L.z)/L.d,-.999995,.999995)));let R=Math.max(1350,L.d*.74);return h.walk||(L.x=it(L.x,-R,R),L.y=it(L.y,-R,R)),L}let k,Mt;function dt(L,q=y/2,ee=F/2){Et();let R=m,B=performance.now(),te=pe(),I=Ne(),Y=!h.walk&&!R.ortho&&R.d<yn+1e-5;if(h.walk&&(L<=1||R.fov<91)||Y&&(L<1||R.fov<12.9999)){let Se=it(R.fov*L,Y?3.2:Math.min(R.fov,13),Y&&L>1?13:136);if(Math.abs(Se-R.fov)<1e-5)return;et(R),xe.set(2*q/y-1,1-2*ee/F),de.setFromCamera(xe,u);let Ie=de.ray.direction,ge=Math.tan(gi(Se)*.5),Ge=(xe.x*y/F+R.sx)*ge,pt=(xe.y+R.sy)*ge,Ht=Math.cos(R.roll),Fn=Math.sin(R.roll),St=Ge*Ht-pt*Fn,z=Ge*Fn+pt*Ht,ce=Ie.z*Math.sqrt((1+St*St+z*z)/(1+z*z)),me=Math.atan(z)-Math.asin(it(ce,-1,1)),Oe=Math.atan2(-Ie.x,Ie.y)+Math.atan2(St,Math.cos(me)+z*Math.sin(me));Math.abs(R.tilt)<1.519&&Math.abs(me)<=Qn&&(R.az=Oe,R.tilt=me),R.fov=Se,Object.assign(R,I.addScaledVector(pe(),R.d)),Pe(!0);return}if(h.walk&&rt({walk:!1,inside:!1}),!Mt||!k||B-k>487||Math.hypot(Mt.x-q,Mt.y-ee)>6){let Se=Rt(q,ee,"plane").p;if(!R.ortho&&R.d<2.7){let Ie=Se.clone().sub(I);Ie.dot(te)>R.d*2.62&&Se.copy(I).addScaledVector(Ie,R.d/Ie.dot(te))}Mt={x:q,y:ee,p:Se,sign:Math.sign(L-1)}}k=B;let le=Mt.p,re=le.clone().sub(I).dot(te),oe=R.ortho?R.d:re>.025?it(re,yn,Math.max(R.d*2.6,38)):R.d,Me=it(oe*L,yn,Li),Fe=Me/oe,ue=le.clone().sub(I).addScaledVector(te,-re);if(R.ortho)Object.assign(R,Di(R).addScaledVector(ue,1-Fe),{d:Me});else{let Se=I.addScaledVector(te,oe).addScaledVector(ue,re>.025?(oe-Me)/re:1-Fe),Ie=Me;if(Se.z<-6&&te.z<-.05){let ge=Math.min(Me-yn,(Se.z+6)/te.z);Se.addScaledVector(te,-ge),Ie-=ge}if(Se.z>151&&te.z>.05){let ge=Math.min(Me-yn,(Se.z-151)/te.z);Se.addScaledVector(te,-ge),Ie-=ge}Object.assign(R,Se,{d:Ie})}R.d>128&&!h.walk&&(h.inside=!1),Ze(R),Pe(!0)}function ht(L=y/2,q=F/2){let ee=Rt(L,q);if(!ee)return null;let R=ee.p,B=Ne(),te=R.clone().sub(B),I=Math.max(.001,te.length());te.divideScalar(I);let Y=Math.asin(it(-te.z,-1,1)),$=Math.atan2(-te.x,te.y),le=it((m.ortho?m.d:I)*.48,yn,Li),re=Ze({...m,...er,x:R.x,y:R.y,z:R.z,az:$,tilt:Y,d:le,ortho:!1});!h.walk&&re.d<3.2&&(re.fov=Math.min(58,re.fov)),!m.ortho&&I*.48<yn&&(re.fov=Math.max(3.2,wl(2*Math.atan(Math.tan(gi(m.fov)*.5)*I*.48/yn))));let oe=h.focal?{fx:R.x,fy:R.y,fz:R.z}:{};return rt({walk:!1,hover:"",...oe}),$e(re,!1,407),ee}function ye(L,q,ee=!1){Et(),Mt=null;let R=m;if(ee){let B=Math.cos(R.roll)*L+Math.sin(R.roll)*q;q=-Math.sin(R.roll)*L+Math.cos(R.roll)*q,L=B;let te=2*Math.tan(gi(R.fov)*.5)*Math.min(R.d,h.walk?6:Li)/F,I=Math.cos(R.az),Y=Math.sin(R.az),$=Math.sin(R.tilt);R.x+=(-L*I-q*$*Y)*te,R.y+=(-L*Y+q*$*I)*te,R.z+=Math.cos(R.tilt)*q*te}else{let B=Ne(),te=h.walk?gi(R.fov)*.98/F:Math.PI*1.39/Math.max(620,y);R.az+=L*te,R.tilt=it(R.tilt-q*te,-Qn,Qn),h.walk&&Object.assign(R,B.addScaledVector(pe(),R.d))}Ze(R),Pe(!0)}function ft(L,q,ee,R=1){Et(),Mt=null;let B=m,te=Math.cos(B.az),I=Math.sin(B.az),Y=(B.d<1.51?it(B.d*.91,.072,1.46):it(B.d*.556,2.21,773))*R;if(B.x+=Y*(te*L-I*q),B.y+=Y*(I*L+te*q),B.z+=Y*ee,Ze(B),h.walk){let $=Ne(B);if(ee&&B.tilt>.15&&(B.z<-7.99||B.z>Math.max(166,.135*B.d))){let re=it(B.z,-7.99,Math.max(166,.135*B.d));B.d=it(($.z-re)/Math.sin(B.tilt),yn,Li),Object.assign(B,$.clone().addScaledVector(pe(B),B.d))}let le=Math.max(1700,1.36*B.d,Math.abs($.z)*1.8);B.x+=it($.x,-le,le)-$.x,B.y+=it($.y,-le,le)-$.y}Pe(!0)}function Le(L){Et(),Mt=null,L&&(m.ortho=!1),rt({walk:L,hover:""}),Pe()}function Be(L=y/2,q=F/2){let ee=Rt(L,q);if(!ee)return;let R=ee.p.clone();R.z+=1.64;let B=m,te={...B,...er,d:6,tilt:.026,fov:65,ortho:!1},I=R.addScaledVector(pe(te),te.d);return rt({walk:!0,hover:"",focal:!1}),$e({...te,...I},!1,410),ee}function C(){let L=x.optics.value;if(L.set(0,0),!h.focal||h.clay||h.cut<90)return L;let q=kt(h.fx,h.fy,h.fz).applyMatrix4(u.matrixWorldInverse),ee=-q.z;return!Number.isFinite(ee)||ee<Math.max(u.near,.024)||ee>u.far||(q.applyMatrix4(u.projectionMatrix),Math.max(Math.abs(q.x),Math.abs(q.y))>1.26)||L.set(ee,Math.min(1,y/F)*it(h.strength,1,100)*198e-6),L}function v(L,q){if(h.clay||h.cut<90)return null;let ee=Rt(L,q,"optical");return ee?(rt({focal:!0,fx:ee.p.x,fy:ee.p.y,fz:ee.p.z}),C().x):null}function W(){return et(m),{eye:u.position.toArray(),target:Di(m).toArray(),up:kt().setFromMatrixColumn(u.matrixWorld,1).toArray(),optics:C().toArray(),fov:m.fov,shift:[m.sx*F/y*.5,m.sy*F/y*.5],ortho:m.ortho?2*u.right:0,near:u.near,width:y,height:F,mode:{...h},cursor:{...m,az:Math.atan2(Math.sin(m.az),Math.cos(m.az))}}}function fe(){return new Promise(L=>{ne.push(L),Pe()})}return{samples:S.status,enable:st,style:rt,request:Pe,fly:$e,locate:ut,shoot:vt,cursor:m,mode:h,pick:bt,hit:Rt,focus:ht,move:ft,walk:Le,ground:Be,zoom:dt,drag:ye,frame:W,idle:fe,resize:He,cancel:Et,aperture:v,valid:L=>w.sites.has(L),isBusy:()=>!!U||w.running||se||K>performance.now()}}function Gh(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,c=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),l,u="",g=!1,f,h,x,_=i.parentElement.querySelector("#spNames");function d(A,D,U){i.addEventListener(A,D,U),_.addEventListener(A,D,U)}function p(){let A=e.engine();clearTimeout(f),s.hidden=!0,i.classList.remove("sp-point"),A?.mode.hover&&A.style({hover:""})}function b(){clearTimeout(h),x=null,a.clear(),o.clear(),p(),i.classList.remove("sp-drag")}let E=0;function S(A){let D=performance.now();return A.timeStamp>0&&A.timeStamp<=D+1?A.timeStamp:D}function T(){return w(performance.now())}function w(A){if(!o.size||document.hidden)return!1;let D=Math.max(0,A-E)*.001;E=Math.max(A,E);let U=+o.has("KeyD")-o.has("KeyA"),V=+o.has("KeyW")-o.has("KeyS"),P=+o.has("KeyE")-o.has("KeyQ");if(!U&&!V&&!P)return!1;let Q=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(U,V,P,D*Q/Math.max(1,Math.hypot(U,V,P))),!0}function m(){let[A,D]=a.values();return D?[(A[0]+D[0])/2,(A[1]+D[1])/2,Math.hypot(A[0]-D[0],A[1]-D[1])]:[...A,0]}function y(A){let D=e.engine();if(!D||!e.isActive()||a.size||!e.hover()||D.isBusy()){p();return}let U=D.pick(...A);if(!r[U]||D.mode.walk||D.cursor.d<35){p();return}s.textContent=r[U].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(A[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,A[1]-40)+"px",i.classList.add("sp-point"),D.mode.hover!==U&&D.style({hover:U})}d("contextmenu",A=>A.preventDefault()),d("pointerdown",A=>{e.engine()&&(i.focus({preventScroll:!0}),p(),e.contact(),(A.button===0||A.button===1||A.button===2)&&i.setPointerCapture(A.pointerId),a.size?(g=!0,clearTimeout(h),x=null):(l=t(i,A),g=A.button!==0,u=A.target.closest(".sp-label")?.dataset.place||""),a.set(A.pointerId,t(i,A)))}),i.addEventListener("pointermove",A=>{let D=e.engine();if(!D)return;if(!a.has(A.pointerId)){if(A.pointerType==="touch"||a.size)return;let P=t(i,A);clearTimeout(f),f=setTimeout(()=>y(P),126);return}let U=m();a.set(A.pointerId,t(i,A));let V=m();!g&&Math.hypot(V[0]-l[0],V[1]-l[1])<4||(clearTimeout(h),x=null,g=!0,i.classList.add("sp-drag"),D.drag(V[0]-U[0],V[1]-U[1],a.size>1||A.shiftKey||!!(A.buttons&6)),U[2]>0&&V[2]>0&&D.zoom(n(U[2]/V[2],.47,2.12),U[0],U[1]))});function F(A){if(!(!a.delete(A.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!g&&A.type==="pointerup")){let[D,U]=l,V=performance.now();if(u){let P=u;u="",e.place(P);return}if(e.special(D,U))return;if(x&&V-x.then<=318&&Math.hypot(D-x.x,U-x.y)<17){clearTimeout(h),x=null,e.focus(D,U);return}clearTimeout(h),x={x:D,y:U,then:V},h=setTimeout(()=>{if(e.isActive()){if(!a.size){let P=e.engine().pick(D,U);P&&e.choose(P)}x=null}},291)}}for(let A of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(A,F);return i.addEventListener("pointerleave",p),d("wheel",A=>{let D=e.engine();if(!D||A.metaKey)return;A.preventDefault(),p(),clearTimeout(h),x=null;let U=A.deltaMode===1?.045:A.deltaMode===2?.319:A.ctrlKey?.0091:.00199;D.zoom(Math.exp(n(A.deltaY*U,-.392,.392)),...t(i,A))},{passive:!1}),i.addEventListener("keydown",A=>{let D=e.engine();if(!D||A.ctrlKey||A.altKey||A.metaKey||A.isComposing)return;let U={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(c.has(A.code)){o.has(A.code)||(o.size?w(S(A)):E=S(A),o.add(A.code),D.request()),A.key!=="Shift"&&A.preventDefault();return}if(U[A.key])D.drag(...U[A.key],A.shiftKey);else if(A.key==="Home")e.home();else if(["+","="].includes(A.key))D.zoom(.776);else if(A.key==="-")D.zoom(1.289);else if(A.key==="Enter"){let V=i.clientWidth/2,P=i.clientHeight/2;e.special(V,P)||e.focus(V,P)}else return;A.preventDefault()}),window.addEventListener("keyup",A=>{o.has(A.code)&&(w(S(A)),o.delete(A.code))}),window.addEventListener("blur",b),window.addEventListener("pagehide",b),document.addEventListener("visibilitychange",()=>{document.hidden&&b()}),i.addEventListener("blur",()=>o.clear()),{step:T,reset:b,resetHover:p}}var ps=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),Tl=i=>String(i).padStart(3,"0"),Al=i=>"\u5BFC\u89C8\u8D44\u6E90/thumb/"+Tl(i)+".jpg";function Hh(i,e,t,n,s,r){let a=e.places,o=e.views,c=new Set(e.routes.find(H=>H.id==="inside").views),l=new Set(e.routes.find(H=>H.id==="blue").views),u=[26,144,414,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],g=[...new Set([...u,...e.routes[0].views])].filter(H=>o[H]),f=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(H=>e.routes.find(ae=>ae.id===H)).filter(Boolean),h=Object.values(o),x=h.map(H=>H.id),_=[{name:"\u63A8\u8350",id:"top",views:g},...f,{name:"\u5168\u90E8",id:"all",views:x}],p=Object.values(a).filter(H=>H.id!=="overview").map(H=>({p:H,t:ps([H.name,H.tag,H.alias,H.reg].join(" ")),n:ps(H.name)})),b=h.map(H=>({v:H,t:ps(H.title),n:ps(a[H.site]?.name),k:ps(a[H.site]?.alias)})),E=document.createElement("dialog");E.id="spViews",E.setAttribute("aria-labelledby","spViewTitle"),E.innerHTML=`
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
    </div>`,i.append(E);let S=H=>E.querySelector(H),T=S("input"),w=S("#spCategories"),m=S("#spSpots"),y=S("#spThumbs"),F=S("#spMoreWrap"),A=S("#spScroll"),D=[],U,V=[],P=0,K=0;function Q(){let H=D.slice(P,P+24),ae=H.map(he=>{let X=o[he],de=he===38?"\u4FEE\u7F2E\u524D":he===100?"\u4E34\u65F6\u5C55\u9648":l.has(he)?"\u66AE\u8272":c.has(he)?"\u5BA4\u5185":X.sun?.[1]?"\u659C\u9633":X.ortho?"\u9E1F\u77B0":"";return`<button type="button" class="sp-thumb" data-view="${he}"${he===K?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${Al(he)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${Tl(he)}</span>${de?'<!----><span class="sp-vtype">'+de+"</span>":""}</span>
       <span class="sp-vtitle">${t(X.title)}</span>
      </button>`}).join("");y.insertAdjacentHTML("beforeend",ae),P+=H.length,F.hidden=P>=D.length}function G(){let H=T.value.trim(),ae=ps(H)||H,he=/^\d+$/.test(ae),X=[];for(let xe of w.children)xe.setAttribute("aria-pressed",String(!ae&&xe.dataset.id===U.id));if(ae){let xe=({v:we,t:pe,n:Ne,k:et})=>he&&+ae===we.id?80:pe.includes(ae)?25:Ne.includes(ae)?14:et.includes(ae)?4:he&&Tl(we.id).includes(ae)?2:0;X=p.filter(we=>we.t.includes(ae)).sort((we,pe)=>+pe.n.includes(ae)-+we.n.includes(ae)).slice(0,10).map(we=>we.p),D=b.map(we=>[xe(we),we.v.id]).filter(([we])=>we).sort((we,pe)=>pe[0]-we[0]).map(we=>we[1])}else D=U.views;let de=`${ae?"\u641C\u7D22\u7ED3\u679C":U.name} \xB7 ${D.length} \u4E2A\u89C6\u89D2`;S("#spTotal").textContent=de,m.innerHTML=X.map(xe=>`<button type="button" data-go="${xe.id}">${n("pin")}${t(xe.name)}</button>`).join(""),m.hidden=!X.length,!D.length&&!X.length&&(m.hidden=!1,m.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),y.replaceChildren(),P=0,Q(),A.scrollTop=0}function ne(H="",ae="",he=0){if(K=he,V=_.slice(),ae&&a[ae]){let X=a[ae],de=X.views.length?X.views:X.near;de.length&&V.unshift({name:(X.tag||X.name)+(X.views.length?"":"\u5468\u8FB9"),id:"site",views:de})}U=V.find(X=>X.id===H)||V[0],w.innerHTML=V.map(X=>`<button type="button" data-id="${t(X.id)}">${t(X.name)}</button>`).join(""),T.value="",G(),E.open||E.showModal(),w.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||H==="search"?T.focus():S("[data-popup=cancel]").focus()}function N(){E.open&&E.close()}let se=H=>{N(),s(H)};return E.addEventListener("click",H=>{if(H.target===E){let X=E.getBoundingClientRect();(H.clientX<X.left||H.clientX>X.right||H.clientY<X.top||H.clientY>X.bottom)&&N();return}let ae=H.target.closest("button");if(!ae)return;let he=ae.dataset;if(he.popup==="cancel"){N();return}if(he.popup==="more"){let X=P;Q(),y.children[X]?.focus({preventScroll:!0}),y.children[X]?.scrollIntoView({block:"nearest"});return}if(he.view){se(+he.view);return}if(he.go){N(),r(he.go);return}he.id&&(U=V.find(X=>X.id===he.id)),T.value="",G(),he.id||T.focus()}),T.addEventListener("input",G),T.addEventListener("keydown",H=>{if(!H.isComposing){if(H.key==="Escape"){H.preventDefault(),H.stopPropagation(),N();return}H.key==="Enter"&&(D.length?se(D[0]):m.querySelector("button")?.click()),H.key==="ArrowDown"&&(H.preventDefault(),(m.querySelector("button")||y.querySelector("button"))?.focus())}}),{open:ne,close:N,inside:c,blue:l,el:E}}function Wh(i,{D:e,H:t,ic:n}){let s=new Map;for(let c of Object.values(e.places)){let l=c.reg?c.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(l)||s.set(l,[]),s.get(l).push(c)}let r=[...s].map(([c,l])=>`<optgroup label="${t(c)}">${l.filter(u=>u.id!=="overview").map(u=>`<option value="${t(u.id)}">${t(u.name)}</option>`).join("")}</optgroup>`).join(""),a=(c,l,u,g="")=>`<button type="button" data-cmd="${c}" title="${u}" aria-label="${u}" ${g}>${n(l)}</button>`,o=(c,l,u=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${c}"${u?" checked":""}><span>${l}</span></label>`;return i.innerHTML=`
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
      <div id="spMetrics"><span id="spBar"></span><span class="sp-mark">\xA9 OpenStreetMap contributors</span></div>
      <div id="spTip"><span class="sp-desk">\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1</span><span class="sp-touch">\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1</span><span class="screen">\u65B9\u5411\u952E\u65CB\u8F6C\uFF0CShift \u52A0\u65B9\u5411\u952E\u5E73\u79FB\uFF0C\u52A0\u51CF\u53F7\u7F29\u653E\uFF0CHome \u56DE\u5168\u6821\u3002\u6309\u95EE\u53F7\u67E5\u770B\u5E2E\u52A9\u3002</span></div>
      <div id="spDock" role="group" aria-label="\u89C2\u5BDF\u65B9\u5F0F">
        <button type="button" data-cmd="orbit" aria-pressed="true" title="\u56F4\u7ED5\u76EE\u6807\u65CB\u8F6C">${n("orbit")}\u73AF\u7ED5</button>
        <button type="button" data-cmd="walk" aria-pressed="false" title="\u81EA\u7531\u89C2\u5BDF\uFF08F\uFF09\uFF0C\u53EF\u7528 WASD \u79FB\u52A8">${n("walk")}\u81EA\u7531</button>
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
    <dialog id="spHelp" aria-labelledby="spHelpTitle">
      <div class="sp-help-title"><h2 id="spHelpTitle">\u5982\u4F55\u770B\u7EC6\u8282</h2>${a("close","x","\u5173\u95ED\u5E2E\u52A9")}</div>
      <p>\u5728\u300C\u9009\u62E9\u89C6\u89D2\u300D\u91CC\u6253\u5F00\u4E00\u5904\u5B9E\u666F\u5BF9\u5E94\u7684\u6A21\u578B\u3002\u53EF\u8BD5\u8BD5\u8774\u8776\u6865 026\u3001\u56FE\u4E66\u9986\u7535\u5B50\u9605\u89C8 144\u3001\u6E38\u6CF3\u9986 202 \u548C\u68A6\u60F3\u5609\u56ED 351\u3002</p>
      <dl>
        <dt>\u73AF\u7ED5</dt><dd>\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\u3002\u628A\u6307\u9488\u79FB\u5230\u60F3\u770B\u7684\u5730\u65B9\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u53CC\u51FB\u62C9\u8FD1\u3002\u89E6\u5C4F\u53EF\u7528\u53CC\u6307\u7F29\u653E\u3001\u5E73\u79FB\u3002</dd>
        <dt>\u81EA\u7531</dt><dd>\u6309 F \u5207\u6362\u3002\u62D6\u52A8\u8F6C\u5934\uFF0C\u6EDA\u8F6E\u6539\u53D8\u89C6\u91CE\u3002W\u3001A\u3001S\u3001D \u79FB\u52A8\uFF0CQ \u964D\u4F4E\uFF0CE \u5347\u9AD8\u3002\u79FB\u52A8\u901F\u5EA6\u968F\u89C2\u5BDF\u8DDD\u79BB\u53D8\u5316\uFF0C\u4E0E\u73AF\u7ED5\u76F8\u540C\u3002\u6309\u4F4F C \u964D\u4E3A\u5341\u5206\u4E4B\u4E00\u901F\u5EA6\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u3002\u53EF\u7A7F\u8FC7\u5899\u4F53\u3002</dd>
        <dt>\u952E\u76D8</dt><dd>\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0CShift \u52A0\u65B9\u5411\u952E\u5E73\u79FB\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CEnter \u5BF9\u7126\u5230\u4E2D\u5FC3\u3002</dd>
        <dt>\u666F\u6DF1</dt><dd>\u6309 B \u518D\u70B9\u9009\u6A21\u578B\u8868\u9762\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3\u3002\u56FE\u5C42\u4E2D\u53EF\u8C03\u865A\u5316\u5F3A\u5EA6\uFF0C\u6309 B \u6062\u590D\u6E05\u6670\u3002\u79BB\u5F00\u6784\u56FE\u540E\u6682\u65F6\u505C\u7528\uFF0C\u5207\u6362\u89C6\u89D2\u65F6\u91CD\u7F6E\u3002</dd>
        <dt>\u5E38\u7528</dt><dd>\u6309 / \u67E5\u627E\u5730\u70B9\u548C\u673A\u4F4D\uFF0C\u7A7A\u683C\u9690\u85CF\u754C\u9762\uFF0CH \u5168\u5C4F\uFF0CHome \u56DE\u5230\u5168\u6821\u3002\u6309 Esc \u9000\u51FA\u5F53\u524D\u5DE5\u5177\u3002</dd>
        <dt>\u56FE\u5C42</dt><dd>\u70B9\u51FB\u53F3\u4E0A\u53E0\u5C42\u56FE\u6807\uFF0C\u53EF\u8C03\u9633\u5149\u65B9\u5411\u3001\u9690\u85CF\u6811\u6728\u3001\u6C34\u5E73\u5256\u5207\u6216\u6D4B\u91CF\u6A21\u578B\u3002\u9009\u4E2D\u4F53\u80B2\u4E2D\u5FC3\u8FD8\u80FD\u63A8\u5F00\u6CF3\u9986\u5C4B\u76D6\u3002</dd>
        <dt>\u7CBE\u7EC6\u67E5\u770B</dt><dd>\u4ECE\u9879\u76EE\u6587\u4EF6\u5939\u53CC\u51FB\u300C\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd\u300D\u3002\u9009\u597D\u89C6\u89D2\u540E\u70B9\u51FB\u300C\u7CBE\u7EC6\u67E5\u770B\u300D\uFF0C\u672C\u673A\u4F1A\u6309\u5F53\u524D\u6784\u56FE\u8BA1\u7B97\u6750\u8D28\u548C\u5149\u5F71\u3002\u518D\u6B21\u62D6\u52A8\u5373\u53EF\u7EE7\u7EED\u8F6C\u52A8\u3002</dd>
      </dl>
      <p>\u4E09\u7EF4\u6A21\u578B\u4F9D\u636E\u536B\u661F\u5F71\u50CF\u3001\u6821\u65B9\u8D44\u6599\u548C\u516C\u5F00\u7167\u7247\u91CD\u5EFA\uFF0C\u90E8\u5206\u9AD8\u5EA6\u3001\u7ACB\u9762\u4E0E\u5BA4\u5185\u5E03\u5C40\u542B\u63A8\u6D4B\u3002\u6BD4\u4F8B\u5C3A\u53D6\u81EA\u89C2\u5BDF\u4E2D\u5FC3\uFF0C\u5256\u5207\u9762\u672A\u5C01\u53E3\uFF0C\u6D4B\u91CF\u503C\u4EC5\u4F9B\u6D4F\u89C8\u3002</p>
    </dialog>
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function Xh(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:c,focusCanvas:l,view:u}=e,g=location.hostname==="127.0.0.1"&&location.protocol==="http:",f=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),x=i.querySelector('[data-cmd="refine"]'),_=0,d=!1,p=!1,b="",E="",S=0,T=!1,w=()=>p||!h.hidden,m={"Content-Type":"application/json","X-Jiading-Viewer":"1"},y=async(ne,N={})=>{let se=await fetch("frame/"+ne,{method:"POST",cache:"no-store",headers:m,body:JSON.stringify(N)}),H=await se.json();if(!se.ok)throw Error(H.message||"\u8FDE\u63A5\u5931\u8D25");return H};async function F(){if(g){try{d=(await y("alive")).ready===!0}catch{d=!1}A()}}function A(){x.setAttribute("aria-pressed",String(!f.hidden)),i.classList.toggle("sp-detail",!f.hidden),i.classList.toggle("sp-rendering",p)}function D(){!g||T||(T=!0,F(),setInterval(F,13e3),y("recall").then(({camera:ne})=>{ne&&e.remember(ne)}).catch(()=>{}),window.addEventListener("pagehide",()=>{d&&fetch("frame/bye",{method:"POST",headers:m,body:"{}",keepalive:!0}).catch(()=>{})}))}function U(){!p&&h.hidden||(++_,b&&p&&d&&y("cancel",{id:b}).catch(()=>{}),b="",p=!1,E="",f.style.opacity="1",f.hidden=!0,f.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),A())}function V(ne){p&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=ne,h.hidden=!1)}function P(){g?c("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):c("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let K=ne=>new Promise(N=>setTimeout(N,ne));async function Q(){if(w()){U();return}if(g&&!d&&await F(),!d){P();return}let ne=r().mode;if(ne.cut<90||ne.isolate||ne.clay){c("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let N=++_;p=!0,S=performance.now(),A();try{if(await r().idle(),N!==_||!a())return;let se=r().frame();se.view=u(),V("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let H=await y("make",se);if(N!==_){y("cancel",{id:H.id}).catch(()=>{});return}b=H.id;for(let ae=0;ae<1200&&N===_;ae++){if(await K(ae<20?370:760),N!==_)return;let he=await y("state",{id:b});if(N!==_)return;if(he.phase==="failed")throw Error(he.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(he.phase==="canceled"){U();return}if(he.phase==="done"){if(E="frame/result/"+b+".jpg",f.src=E,await f.decode(),N!==_)return;p=!1,f.hidden=!1,A();let de=((performance.now()-S)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${de} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${E}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let X=Math.floor((performance.now()-S)/1e3);V(`${he.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${X} \u79D2`)}if(N===_)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(se){if(N!==_)return;U(),c("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(se.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function G(ne){!E||p||(f.style.opacity=ne?"0":"1")}i.addEventListener("click",ne=>{let N=ne.target.closest("button")?.dataset.r;N==="cancel"&&(U(),l()),N==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),Q())}),h.addEventListener("pointerdown",ne=>{let N=ne.target.closest('[data-r="compare"]');N&&(N.setPointerCapture(ne.pointerId),G(!0))});for(let ne of["lostpointercapture","pointerup","pointercancel"])h.addEventListener(ne,()=>G(!1),!0);window.addEventListener("blur",()=>G(!1));for(let ne of["keydown","keyup"])h.addEventListener(ne,N=>{!N.target.closest('[data-r="compare"]')||![" ","Enter"].includes(N.key)||(N.preventDefault(),G(ne==="keydown"))});return{connect:D,open:Q,showing:w,sync:A,discard:U,idle(){},host:g,async remember(ne){if(g)return await y("bookmark",ne)}}}var qg=i=>i*Math.PI/180,Yg=(i=0,e=0,t=0)=>new J(i,e,t),qh="Jiading.inspection.angle.2";var ms=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),Yh=i=>String(i).padStart(3,"0"),tr=i=>i.toFixed(1).replace(/\.0$/,""),El=i=>i<.01?tr(i*1e3)+" \u6BEB\u7C73":i<1?tr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:c,local:l,mobile:u,short:g}=i,f=document.querySelector("#spacePage"),h=e.places,x=e.views,_=Object.values(h),d=z=>f.querySelector(z),p=z=>d('[data-cmd="'+z+'"]'),b=Wh(f,i),E=p("dof").querySelector(".ic"),S=d("#spScene"),T=d("#spPlace"),w=d("#spInfo"),m=d("#spStatus"),y=d("#spNames"),F=d("#spHint"),A=d("#spHelp"),D=d("#spSettings"),U=d("#spNote"),V=d("#spProgress"),P=d("#spPlane"),K=d("#spRoof"),Q=d("#spTape"),G=d("#spNorth .ic"),ne=Hh(f,e,t,n,fe,W),N,se,H=0,ae="",he=0,X=!1,de=!1,xe="",we=null,pe=[],Ne,et,Ue="",Pe=null,at=()=>!!document.querySelector("dialog[open]"),He=()=>X&&N&&!at(),st=()=>S.focus({preventScroll:!0}),rt=ne.inside,$e=Gh(S,{local:l,limit:c,tip:F,P:h,isActive:He,engine:()=>N,choose:z=>h[z]&&(N.mode.walk||N.mode.inside||N.cursor.d<43?Be(z):W(z)),place:W,home:L,focus:q,special:$,hover:()=>!xe&&!ut.showing()&&!f.classList.contains("sp-clean"),contact(){D.hidden||B(!1),$e.resetHover(),bt()}}),ut=Xh(f,{ic:n,H:t,note:U,engine:()=>N,active:()=>X,notify:Ze,info:k,focusCanvas:st,view:()=>he,onChange:R,remember(z){Pe||(Pe=z),R()}}),vt=new Map;y.innerHTML=_.filter(z=>z.id!=="overview"&&z.tag).map(z=>`<button type="button" class="sp-label" data-place="${t(z.id)}" aria-label="${t(z.tag)}\uFF0C\u5B9A\u4F4D${t(z.name)}" tabindex="-1">${t(z.tag||g(z))}</button>`).join("");for(let z of y.children)vt.set(z.dataset.place,z);let Rt=[...vt].sort(([z],[ce])=>h[z].level-h[ce].level);function bt(){clearTimeout(Ne),d("#spToast").hidden=!0}function Ze(z,ce=2580){bt();let me=d("#spToast");me.textContent=z,me.hidden=!1,Ne=setTimeout(bt,ce)}function k(z,ce){d("#spNoteTitle").textContent=z,d("#spMessage").innerHTML=ce,U.open||U.showModal()}function Mt(z,ce,me,Oe){clearTimeout(et),z>0?et=setTimeout(()=>{X&&(V.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",V.hidden=!1)},255):(V.hidden=!0,Oe&&Ze("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function dt(z,ce,me,Oe,tt,lt){let Ct=2*Math.tan(qg(z.fov)*.5)*z.d/tt,fn=Math.atan2(Math.sin(z.az),Math.cos(z.az)*Math.sin(z.tilt))*180/Math.PI;ms(p("top"),z.tilt>1.43),ms(p("orbit"),!me.walk),ms(p("walk"),me.walk),G.style.transform=`rotate(${fn}deg)`;let Kt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(Cn=>Cn/Ct<Math.min(116,Oe*.23)).at(-1)||5e-5,xi=d("#spBar");xi.textContent=Kt<1?El(Kt):Kt+" \u7C73",xi.style.width=Kt/Ct+"px";let En=[me.walk,me.inside,z.d<66,Oe<1060].join("/");if(Ue!==En&&(Ue=En,d(".sp-desk").textContent=me.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":Oe<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",f.classList.toggle("sp-closeup",me.walk||me.inside||z.d<66)),xe&&le(ce,Oe,tt),y.hidden=!me.names||me.inside||z.d<46||me.walk||me.isolate||me.cut<90||z.tilt<.233,y.hidden)return;let On=[],pn=Oe<753,Ni=pn?110:70;w.hidden||On.push([0,tt-w.offsetHeight-(pn?110:72),w.offsetWidth+42,tt]),D.hidden||On.push([Oe-D.offsetWidth-42,0,Oe,tt]);let eo=Math.max(pn?7:11,Math.min(24,Math.round(Oe*tt/46700))),nr=0,ir=(Cn,M)=>{let O=h[Cn],ie=me.key===Cn;if(!ie&&(nr>=eo||!O.tag||O.level>Math.min(3.5,Math.max(pn?1.13:.73,2300/z.d*(pn?.96:1.165))))){M.hidden=!0;return}let[Z,j,_e]=O.xy,Ae=Yg(Z,j,Math.max(2.4,_e+2.5)).project(ce);if(Math.abs(Ae.z)>1||Math.abs(Ae.x)>1||Math.abs(Ae.y)>1){M.hidden=!0;return}let ve=.5*Oe*(Ae.x+1),be=.5*tt*(1-Ae.y)-17,Ee=Math.max(28,M.textContent.length*(pn?6.1:7.1)+13),De=[ve-Ee,be-18,ve+Ee,be+21];if(De[0]<6||De[2]>Oe-9||De[1]<Ni||De[3]>tt-(pn?92:68)||De[2]>Oe-69&&De[3]>tt/2-163&&De[1]<tt/2+164||On.some(Xe=>!(Xe[0]>De[2]+7||Xe[2]+7<De[0]||Xe[1]>De[3]+5||Xe[3]+5<De[1]))){M.hidden=!0;return}nr++,On.push(De),M.style.left=ve+"px",M.style.top=be+"px",M.classList.toggle("selected",ie),M.hidden=!1};vt.has(me.key)&&ir(me.key,vt.get(me.key));for(let[Cn,M]of Rt)Cn!==me.key&&ir(Cn,M)}let ht={323:394,394:323,324:391,391:324};function ye(){let z=ht[he];if(!z)return;let ce=z===323||z===324;ut.discard(),Y(),he=z,N.style({era:ce?323:0,hover:""}),v(),ft(),R();let me=p("year");me&&me.focus({preventScroll:!0}),Ze(ce?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function ft(){let z=h[ae],ce=x[he];if(T.value=z?ae:"overview",w.hidden=!ce&&(!z||ae==="overview"),f.classList.toggle("sp-active",!w.hidden),f.classList.toggle("sp-angle",!!ce),w.hidden){w.replaceChildren();return}let me=z?.views?.length?z.views:z?.near||[],Oe=me.find(Ni=>rt.has(Ni)),tt=ce?.id||me[0],lt={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},Ct=ce?Yh(ce.id)+"  \xB7  "+(lt[he]||(rt.has(he)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):z.reg?`${t(z.group)}${z.floor?"\u3000"+z.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",fn=tt?`<button class="sp-pic" data-sp-photo="${tt}" aria-label="\u67E5\u770B${t(x[tt].title)}\u7684\u6E32\u67D3\u56FE"><img src="${Al(tt)}" alt="">${n("expand")}</button>`:"",xi=`<button data-cmd="angles">${(z?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,En=ce?`<button data-cmd="outside">${ae==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:Oe?`<button data-go-view="${Oe}">\u8FDB\u5165\u5BA4\u5185</button>`:"",On=ht[he]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${he<390?"2026":"2025"}</button>`:ae==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':En,pn='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';w.innerHTML=`${fn}<div class="sp-info-body"><span>${Ct}</span><h2>${t(ce?.title||z.name)}</h2><div class="sp-jumps">${On}${tt?xi:""}${!ce||!On?pn:""}</div></div>${b("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function Le(){$e.reset(),B(!1),Y(),bt(),f.classList.contains("sp-clean")&&Fe(!1),ut.discard()}function Be(z){ae=z,he=0,N.style({key:z,hover:""}),ft(),R(),v(),o("\u5DF2\u9009\u4E2D "+h[z].name)}let C=()=>he?"v"+he:ae&&ae!=="overview"?ae:"";function v(){let z=C(),ce="#space"+(z?"/"+z:"");location.hash!==ce&&history.replaceState(null,"",ce)}function W(z,ce=!1,me=!0){N&&(h[z]||(z="overview"),Le(),ae=z,he=0,N.locate(z==="overview"?"":z,h[z],ce),v(),ft(),R(),me&&st(),o(z==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[z].name))}function fe(z,ce=!0){let me=x[z];if(!me||!N)return;Le(),he=+z,ae=me.site;let Oe=rt.has(he),tt=ne.blue.has(he);N.shoot(me,Oe,!0),N.style({night:tt,clay:!1}),v(),ft(),R(),ce&&st(),o(Yh(z)+" "+me.title+(Oe?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function L(){N.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),W("overview")}function q(z,ce){let me=N.focus(z,ce);if(!me){Ze("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}h[me.key]&&ae!==me.key&&Be(me.key),R()}function ee(z="top"){N&&(bt(),B(!1),$e.reset(),ne.open(z,ae==="overview"?"":ae,he))}function R(){let z=N.mode;f.dataset.look=z.night?"night":z.clay?"clay":z.gold?"gold":"sun",d("#spLighting").hidden=z.night||z.clay,d("#spSun").value=Math.round((450-z.sunAz)%360)%360,d("#spAltitude").value=Math.round(z.gold?z.lowEl:z.sunEl),pt(),f.querySelectorAll("[data-tone]").forEach(ce=>ms(ce,ce.dataset.tone===f.dataset.look)),ms(p("names"),z.names);for(let ce of D.querySelectorAll("[data-opt]")){let me=ce.dataset.opt;ce.checked=me==="slice"?z.cut<90:z[me],(me==="isolate"||me==="tint")&&(ce.disabled=!N.valid(z.key),ce.closest("label").title=ce.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}P.disabled=z.cut>=90,P.disabled||(P.value=z.cut),d("#spCutLevel").textContent=P.disabled?"\u672A\u5F00\u542F":tr(z.cut)+" \u7C73",K.value=Math.round(z.roof*100),d("#spRoofLevel").textContent=K.value+"%",d("#spArch").hidden=z.key!=="34",d("#spQuality").value=z.performance,d("#spLens").hidden=!z.focal,d("#spIris").value=z.strength,d("#spBlur").textContent=z.strength+"%",p("deep").disabled=!z.focal,p("dof").textContent=z.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",p("dof").prepend(E),p("open").disabled=!re(),ut.sync()}function B(z){D.hidden=!z,p("settings").setAttribute("aria-expanded",String(!!z)),f.classList.toggle("sp-drawer",!!z),z&&(Y(),R(),p("unsets").focus({preventScroll:!0})),N?.request()}function te(z){if(z==="dof"&&(N.mode.clay||N.mode.cut<90)){B(!1),Ze("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}B(!1),xe=z,pe=[],Q.hidden=!1,Q.querySelector("span").textContent=z==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":z==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",f.classList.add("sp-picking"),ut.discard(),st(),N.request()}function I(){we&&(we=null,bt())}function Y(){I(),xe="",pe=[],Q.hidden=!0,f.classList.remove("sp-picking")}function $(z,ce){if(!xe)return!1;if(I(),N.isBusy()){let me={w:S.clientWidth,h:S.clientHeight};return we=me,Ze("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),N.idle().then(()=>{we===me&&(I(),He()&&me.w===S.clientWidth&&me.h===S.clientHeight&&$(z,ce))}),!0}if(xe==="dof"){let me=N.aperture(z,ce);return me?(Y(),R(),Ze("\u7126\u5E73\u9762\u7EA6 "+(me<10?El(me):tr(me)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(Ze("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(xe==="ground"){if(!N.ground(z,ce))return Ze("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;Y(),R(),Ze("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let me=N.hit(z,ce);if(!me)return Ze("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;pe.length>=2&&(pe=[]),pe.push(me.p.clone());let Oe=Q.querySelector("span");Oe.textContent=pe.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${El(pe[0].distanceTo(pe[1]))}`,N.request()}return!0}function le(z,ce,me){let Oe=pe.map(Ct=>Ct.clone().project(z)).map(Ct=>Math.abs(Ct.z)<1?[(Ct.x+1)*.5*ce,(1-Ct.y)*.5*me]:null),tt=Q.querySelector("line"),lt=Q.querySelectorAll("circle");tt.style.display=Oe.length===2&&Oe.every(Boolean)?"":"none",lt.forEach((Ct,fn)=>{let Kt=Oe[fn];Ct.style.display=Kt?"":"none",Kt&&(Ct.setAttribute("cx",Kt[0]),Ct.setAttribute("cy",Kt[1]),tt.setAttribute("x"+(fn+1),Kt[0]),tt.setAttribute("y"+(fn+1),Kt[1]))})}function re(){if(ut.host)return Pe;try{return Pe||JSON.parse(localStorage.getItem(qh)||"null")}catch{return Pe}}async function oe(){let{cursor:z,mode:ce}=N.frame();Pe={cursor:z,mode:ce,chosen:ae,current:he},B(!1),st();try{ut.host?(await ut.remember(Pe),Ze("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(qh,JSON.stringify(Pe)),Ze("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{Ze("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}R()}function Me(){let z=re();if(!z)return;let{cursor:ce,mode:me}=z;if(!ce||!me||["x","y","z","d","fov","az","tilt"].some(lt=>!Number.isFinite(ce[lt]))||ce.d<.073||ce.d>13e3||Math.abs(ce.x)>12e3||Math.abs(ce.y)>12e3){Ze("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}Le(),ae=h[z.chosen]?z.chosen:"overview",he=x[+z.current]?+z.current:0;let Oe={};for(let lt of Object.keys(N.mode))typeof me[lt]==typeof N.mode[lt]&&(Oe[lt]=me[lt]);for(let[lt,Ct]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite(Oe[lt])||Oe[lt]<3||Oe[lt]>87)&&(Oe[lt]=x[he]?.sun?.[lt==="sunEl"?2:3]??Ct);let tt={};for(let lt of["x","y","z","az","tilt","d","fov"])tt[lt]=ce[lt];for(let lt of["roll","sx","sy","clip"])tt[lt]=Number.isFinite(ce[lt])?ce[lt]:0;tt.ortho=ce.ortho===!0,N.style({...Oe,hover:""}),N.fly(tt,!0),v(),ft(),R(),st()}function Fe(z){B(!1),Y(),bt(),f.classList.toggle("sp-clean",z),document.body.classList.toggle("canvas-only",z),d("#spUnhide").hidden=!z,z&&$e.resetHover(),N?.request(),st()}function ue(z){f.classList.toggle("sp-wide",z);let ce=p("full");ce.innerHTML=n(z?"exit":"expand"),ce.title=z?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",ce.setAttribute("aria-label",ce.title),ms(ce,z),N?.resize()}document.addEventListener("fullscreenchange",()=>ue(document.fullscreenElement===f));async function Se(){if(document.fullscreenElement===f||f.classList.contains("sp-wide")){if(document.fullscreenElement===f)try{await document.exitFullscreen()}catch{}ue(!1)}else try{await f.requestFullscreen({navigationUI:"hide"})}catch{ue(!0)}st()}function Ie(){w.hidden=!0,f.classList.remove("sp-active"),T.value=h[ae]?ae:"overview",N.style({hover:"",tint:!1}),st()}function ge(z){N.walk(z),R(),st(),Ze(z?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}T.addEventListener("change",()=>W(T.value)),D.addEventListener("change",z=>{let ce=z.target,me=ce.dataset.opt;if(me==="slice"){let Oe=h[ae]?.xy?.[2]||32;N.style({cut:ce.checked?c(+(Oe*.61).toFixed(1),1,78):165}),R()}else me&&(N.style({[me]:ce.checked}),R());ce===d("#spQuality")&&N.style({performance:ce.value})});function Ge(){Y(),N.style({focal:!1}),R(),B(!1),st(),Ze("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}d("#spIris").addEventListener("input",z=>{let ce=+z.target.value;N.style({strength:ce}),d("#spBlur").textContent=ce+"%",N.request(!0)});function pt(){let z=+d("#spSun").value,ce=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(z/45)%8]+" "+z+"\xB0";d("#spBearing").textContent=ce,d("#spSun").setAttribute("aria-valuetext",ce);let me=d("#spAltitude"),Oe=me.value+"\xB0";d("#spElevation").textContent=Oe,me.setAttribute("aria-valuetext",Oe)}d("#spAltitude").addEventListener("input",z=>{N.style({[N.mode.gold?"lowEl":"sunEl"]:+z.target.value}),pt()}),d("#spSun").addEventListener("input",z=>{let ce=90-+z.target.value;N.style({sunAz:ce<-180?ce+360:ce}),pt()}),P.addEventListener("input",()=>{N.style({cut:+P.value}),d("#spCutLevel").textContent=tr(+P.value)+" \u7C73",N.request(!0)}),K.addEventListener("input",()=>{N.style({roof:+K.value/100}),d("#spRoofLevel").textContent=K.value+"%",N.request(!0)}),f.addEventListener("click",z=>{let ce=z.target.closest("button");if(!ce||ce.closest("#spViews"))return;let{cmd:me,tone:Oe,place:tt,spPhoto:lt,goView:Ct}=ce.dataset;if(me==="help"){$e.reset(),A.showModal();return}if(me==="close"){A.close();return}if(me==="dismiss"){U.close();return}if(N){if(tt){W(tt);return}if(Ct){fe(+Ct);return}if(lt){a(+lt,h[ae]?.views.length?"views":"near",ae);return}if(Oe){N.style({night:Oe==="night",clay:Oe==="clay",gold:Oe==="gold"}),R();return}switch(me){case"map":r(ae,!0);break;case"deselect":Ie();break;case"north":N.fly({az:0});break;case"top":N.mode.walk&&N.walk(!1),N.fly({tilt:N.cursor.tilt>1.43?.847:1.568});break;case"plus":N.zoom(.737);break;case"minus":N.zoom(1.357);break;case"reset":L();break;case"names":N.style({names:!N.mode.names}),R();break;case"angles":ee("site");break;case"outside":W(ae);break;case"year":ye();break;case"walk":ge(!0);break;case"orbit":N.mode.walk?ge(!1):st();break;case"settings":B(D.hidden);break;case"unsets":B(!1),p("settings").focus();break;case"ground":case"tape":case"dof":te(me);break;case"deep":Ge();break;case"undo":Y();break;case"save":oe();break;case"open":Me();break;case"browse":ee("search");break;case"hide":case"show":Fe(me==="hide");break;case"full":Se();break;case"refine":ut.open();break}}}),document.addEventListener("keydown",z=>{if(!He()||z.isComposing||z.ctrlKey||z.metaKey||z.altKey||z.defaultPrevented)return;let ce=z.key.toLowerCase();if(ce==="escape")if(!D.hidden)B(!1),p("settings").focus();else if(xe)Y();else if(f.classList.contains("sp-clean"))Fe(!1);else if(ut.showing())ut.discard();else if(f.classList.contains("sp-wide"))Se();else if(!w.hidden)Ie();else if(N.mode.walk)ge(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(z.target.tagName))return;if(ce==="/")ee("search");else if(ce==="?")A.showModal();else if(ce==="f"&&!z.repeat)ge(!N.mode.walk);else if(ce==="b"&&!z.repeat)xe==="dof"?Y():N.mode.focal?Ge():(f.classList.contains("sp-clean")&&Fe(!1),te("dof"));else if(ce==="h"&&!z.repeat)Se();else if(ce==="home")L();else if(ce===" "&&!z.repeat&&!z.target.closest("a,button"))Fe(!f.classList.contains("sp-clean"));else return}z.preventDefault()});for(let z of[A,U])z.addEventListener("click",ce=>{if(ce.target!==z)return;let me=z.getBoundingClientRect();(ce.clientX<me.left||ce.clientX>me.right||ce.clientY<me.top||ce.clientY>me.bottom)&&z.close()});function Ht(z){m.hidden=!1,m.innerHTML=`<p>${t(z)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,f.classList.add("sp-fail")}S.addEventListener("webglcontextlost",z=>{z.preventDefault(),m.hidden=!1,m.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),S.addEventListener("webglcontextrestored",()=>{m.hidden=!0});async function Fn(){if(!window.WebGL2RenderingContext){Ht("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let z=new Ja,ce=await z.start();N=Vh(S,z,ce,{display(...me){dt(...me),de||(de=!0,m.hidden=!0,f.dataset.loaded="yes")},packet:Mt,before:$e.step,changing(){I(),ut.discard()},settled:ut.idle}),R(),ut.connect()}catch(z){console.warn("\u4E09\u7EF4\u6C99\u76D8",z),Ht(/webgl/i.test(z.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(z){let ce=++H,me=X;if(X=!0,se||(se=Fn()),await se,!(!X||ce!==H||!N)){if(N.enable(!0),z==="browse"){!me&&he===0&&!ae&&W("overview",!0,!1),v(),ee();return}ne.el.open&&ne.close(),/^v\d+$/.test(z)&&x[z.slice(1)]?fe(+z.slice(1),me):W(z,!0,me)}},leave(){X=!1,$e.reset(),St(),ut.discard(),A.close(),U.close(),ne.close(),Y(),B(!1),document.fullscreenElement===f&&document.exitFullscreen().catch(()=>{}),ue(!1),N?.enable(!1)}};function St(){f.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),d("#spUnhide").hidden=!0,clearTimeout(et),V.hidden=!0,bt()}};})();
