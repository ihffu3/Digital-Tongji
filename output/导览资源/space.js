(()=>{var dc=0,Uo=1,fc=2;var Ws=1,pc=2,cs=3,gi=0,nn=1,$t=2,Ri=0,hs=1,Xs=2,Fo=3,Oo=4,mc=5;var Pi=100,gc=101,xc=102,vc=103,_c=104,yc=200,Mc=201,Sc=202,bc=203,Bo=204,zo=205,wc=206,Tc=207,Ac=208,Ec=209,Cc=210,Rc=211,Pc=212,Ic=213,Lc=214,Nr=0,Ur=1,Fr=2,ts=3,Or=4,Br=5,zr=6,kr=7,ko=0,Dc=1,Nc=2,On=0,Vo=1,Go=2,Ho=3,Wo=4,Xo=5,qo=6,Yo=7;var $o=300,Ii=301,us=302,ca=303,ha=304,ci=1e3,xn=1001,Vr=1002,Tt=1003,Uc=1004;var qs=1005;var yt=1006,ua=1007;var sn=1008;var pn=1009,Zo=1010,Jo=1011,ds=1012,da=1013,Zt=1014,yn=1015,En=1016,fa=1017,pa=1018,Li=1020,Ko=35902,jo=35899,Qo=1021,el=1022,rn=1023,$n=1026,jn=1027,Qn=1028,ma=1029,xi=1030,ga=1031;var xa=1033,Ys=33776,$s=33777,Zs=33778,Js=33779,va=35840,_a=35841,ya=35842,Ma=35843,Sa=36196,ba=37492,wa=37496,Ta=37488,Aa=37489,Ks=37490,Ea=37491,Ca=37808,Ra=37809,Pa=37810,Ia=37811,La=37812,Da=37813,Na=37814,Ua=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Va=37821,Ga=36492,Ha=36494,Wa=36495,Xa=36283,qa=36284,js=36285,Ya=36286;var Rs=2300,Gr=2301,Lr=2302,Eo=2303,Co=2400,Ro=2401,Po=2402;var Fc=3200;var tl=0,Oc=1,ei="",en="srgb",Ps="srgb-linear",Is="linear",mt="srgb";var Dr=7680;var Bc=519,zc=512,kc=513,Vc=514,nl=515,Gc=516,Hc=517,il=518,sl=519,Wc=35044,rl=35048;var al="300 es",vn=2e3,Ls=2001;function fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xc(){let i=Ds("canvas");return i.style.display="block",i}var Bl={},ns=null;function ol(...i){let e="THREE."+i.shift();ns?ns("log",e,...i):console.log(e,...i)}function qc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=qc(i);let e="THREE."+i.shift();if(ns)ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=qc(i);let e="THREE."+i.shift();if(ns)ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function As(...i){let e=i.join(" ");e in Bl||(Bl[e]=!0,ze(...i))}function Yc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $c={[Nr]:Nr,[Fr]:zr,[Or]:Or,[ts]:Br,[Ur]:Ur,[zr]:Fr,[kr]:kr,[Br]:ts},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=1234567,Es=Math.PI/180,is=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function mu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gu(i,e,t){return i!==e?(t-i)/(e-i):0}function Cs(i,e,t){return(1-t)*i+t*e}function xu(i,e,t,n){return Cs(i,e,1-Math.exp(-t*n))}function vu(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function _u(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Su(i,e){return i+Math.random()*(e-i)}function bu(i){return i*(.5-Math.random())}function wu(i){i!==void 0&&(zl=i);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tu(i){return i*Es}function Au(i){return i*is}function Eu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ru(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),g=r((e-n)/2),u=a((e-n)/2),h=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*g,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*g,o*l);break;case"ZXZ":i.set(c*g,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*m,c*h,o*l);break;case"YXY":i.set(c*h,o*d,c*m,o*l);break;case"ZYZ":i.set(c*m,c*h,o*d,o*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zc(i,e){if(e.constructor===Float32Array)return i;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jc(i,e){if(e.constructor===Float32Array)return i;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ps={DEG2RAD:Es,RAD2DEG:is,generateUUID:fs,clamp:nt,euclideanModulo:ll,mapLinear:mu,inverseLerp:gu,lerp:Cs,damp:xu,pingpong:vu,smoothstep:_u,smootherstep:yu,randInt:Mu,randFloat:Su,randFloatSpread:bu,seededRandom:wu,degToRad:Tu,radToDeg:Au,isPowerOfTwo:Eu,ceilPowerOfTwo:Cu,floorPowerOfTwo:cl,setQuaternionFromProperEuler:Ru,normalize:Jc,denormalize:Zc},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],g=n[s+3],u=r[a+0],h=r[a+1],m=r[a+2],v=r[a+3];if(g!==v||c!==u||l!==h||d!==m){let f=c*u+l*h+d*m+g*v;f<0&&(u=-u,h=-h,m=-m,v=-v,f=-f);let p=1-o;if(f<.9995){let M=Math.acos(f),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,c=c*p+u*o,l=l*p+h*o,d=d*p+m*o,g=g*p+v*o}else{c=c*p+u*o,l=l*p+h*o,d=d*p+m*o,g=g*p+v*o;let M=1/Math.sqrt(c*c+l*l+d*d+g*g);c*=M,l*=M,d*=M,g*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],g=r[a],u=r[a+1],h=r[a+2],m=r[a+3];return e[t]=o*m+d*g+c*h-l*u,e[t+1]=c*m+d*u+l*g-o*h,e[t+2]=l*m+d*h+o*u-c*g,e[t+3]=d*m-o*g-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),g=o(r/2),u=c(n/2),h=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*d*g+l*h*m,this._y=l*h*g-u*d*m,this._z=l*d*m+u*h*g,this._w=l*d*g-u*h*m;break;case"YXZ":this._x=u*d*g+l*h*m,this._y=l*h*g-u*d*m,this._z=l*d*m-u*h*g,this._w=l*d*g+u*h*m;break;case"ZXY":this._x=u*d*g-l*h*m,this._y=l*h*g+u*d*m,this._z=l*d*m+u*h*g,this._w=l*d*g-u*h*m;break;case"ZYX":this._x=u*d*g-l*h*m,this._y=l*h*g+u*d*m,this._z=l*d*m-u*h*g,this._w=l*d*g+u*h*m;break;case"YZX":this._x=u*d*g+l*h*m,this._y=l*h*g+u*d*m,this._z=l*d*m-u*h*g,this._w=l*d*g-u*h*m;break;case"XZY":this._x=u*d*g-l*h*m,this._y=l*h*g-u*d*m,this._z=l*d*m+u*h*g,this._w=l*d*g+u*h*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],g=t[10],u=n+o+g;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(n>o&&n>g){let h=2*Math.sqrt(1+n-o-g);this._w=(d-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>g){let h=2*Math.sqrt(1+o-n-g);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+d)/h}else{let h=2*Math.sqrt(1+g-n-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+c*l+a*g-o*d,this.y=n+c*d+o*l-r*g,this.z=s+c*g+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new K,kl=new Un,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],g=n[7],u=n[2],h=n[5],m=n[8],v=s[0],f=s[3],p=s[6],M=s[1],E=s[4],y=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*v+o*M+c*A,r[3]=a*f+o*E+c*T,r[6]=a*p+o*y+c*x,r[1]=l*v+d*M+g*A,r[4]=l*f+d*E+g*T,r[7]=l*p+d*y+g*x,r[2]=u*v+h*M+m*A,r[5]=u*f+h*E+m*T,r[8]=u*p+h*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],g=d*a-o*l,u=o*c-d*r,h=l*r-a*c,m=t*g+n*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=g*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=h*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new Ve,Vl=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var tt=Pu();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Hr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=Ds("canvas")),ki.width=e.width,ki.height=e.height;let s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iu=0,ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(co(s[a].image)):r.push(co(s[a]))}else r=co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Lu=0,ho=new K,on=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xn,s=xn,r=yt,a=sn,o=rn,c=pn,l=i.DEFAULT_ANISOTROPY,d=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=fs(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ho).x}get height(){return this.source.getSize(ho).y}get depth(){return this.source.getSize(ho).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=$o;on.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],g=c[8],u=c[1],h=c[5],m=c[9],v=c[2],f=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(g-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(g+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(h+1)/2,A=(p+1)/2,T=(d+u)/4,x=(g+v)/4,_=(m+f)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-m)*(f-m)+(g-v)*(g-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(f-m)/M,this.y=(g-v)/M,this.z=(u-d)/M,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Wr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fn=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,d,g,u,h,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,g,u,h,m,v,f)}set(e,t,n,s,r,a,o,c,l,d,g,u,h,m,v,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=g,p[14]=u,p[3]=h,p[7]=m,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*d,h=a*g,m=o*d,v=o*g;t[0]=c*d,t[4]=-c*g,t[8]=l,t[1]=h+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+h*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,h=c*g,m=l*d,v=l*g;t[0]=u+v*o,t[4]=m*o-h,t[8]=a*l,t[1]=a*g,t[5]=a*d,t[9]=-o,t[2]=h*o-m,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,h=c*g,m=l*d,v=l*g;t[0]=u-v*o,t[4]=-a*g,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*d,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,h=a*g,m=o*d,v=o*g;t[0]=c*d,t[4]=m*l-h,t[8]=u*l+v,t[1]=c*g,t[5]=v*l+u,t[9]=h*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,h=a*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-u*g,t[8]=m*g+h,t[1]=g,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=h*g+m,t[10]=u-v*g}else if(e.order==="XZY"){let u=a*c,h=a*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-g,t[8]=l*d,t[1]=u*g+v,t[5]=a*d,t[9]=h*g-m,t[2]=m*g-h,t[6]=o*d,t[10]=v*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Du,e,Nu)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),si.crossVectors(n,cn),si.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),si.crossVectors(n,cn)),si.normalize(),cr.crossVectors(cn,si),s[0]=si.x,s[4]=cr.x,s[8]=cn.x,s[1]=si.y,s[5]=cr.y,s[9]=cn.y,s[2]=si.z,s[6]=cr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],g=n[5],u=n[9],h=n[13],m=n[2],v=n[6],f=n[10],p=n[14],M=n[3],E=n[7],y=n[11],A=n[15],T=s[0],x=s[4],_=s[8],U=s[12],S=s[1],C=s[5],P=s[9],N=s[13],R=s[2],H=s[6],q=s[10],z=s[14],$=s[3],D=s[7],Q=s[11],B=s[15];return r[0]=a*T+o*S+c*R+l*$,r[4]=a*x+o*C+c*H+l*D,r[8]=a*_+o*P+c*q+l*Q,r[12]=a*U+o*N+c*z+l*B,r[1]=d*T+g*S+u*R+h*$,r[5]=d*x+g*C+u*H+h*D,r[9]=d*_+g*P+u*q+h*Q,r[13]=d*U+g*N+u*z+h*B,r[2]=m*T+v*S+f*R+p*$,r[6]=m*x+v*C+f*H+p*D,r[10]=m*_+v*P+f*q+p*Q,r[14]=m*U+v*N+f*z+p*B,r[3]=M*T+E*S+y*R+A*$,r[7]=M*x+E*C+y*H+A*D,r[11]=M*_+E*P+y*q+A*Q,r[15]=M*U+E*N+y*z+A*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],g=e[6],u=e[10],h=e[14],m=e[3],v=e[7],f=e[11],p=e[15],M=c*h-l*u,E=o*h-l*g,y=o*u-c*g,A=a*h-l*d,T=a*u-c*d,x=a*g-o*d;return t*(v*M-f*E+p*y)-n*(m*M-f*A+p*T)+s*(m*E-v*A+p*x)-r*(m*y-v*T+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],g=e[9],u=e[10],h=e[11],m=e[12],v=e[13],f=e[14],p=e[15],M=t*o-n*a,E=t*c-s*a,y=t*l-r*a,A=n*c-s*o,T=n*l-r*o,x=s*l-r*c,_=d*v-g*m,U=d*f-u*m,S=d*p-h*m,C=g*f-u*v,P=g*p-h*v,N=u*p-h*f,R=M*N-E*P+y*C+A*S-T*U+x*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*N-c*P+l*C)*H,e[1]=(s*P-n*N-r*C)*H,e[2]=(v*x-f*T+p*A)*H,e[3]=(u*T-g*x-h*A)*H,e[4]=(c*S-a*N-l*U)*H,e[5]=(t*N-s*S+r*U)*H,e[6]=(f*y-m*x-p*E)*H,e[7]=(d*x-u*y+h*E)*H,e[8]=(a*P-o*S+l*_)*H,e[9]=(n*S-t*P-r*_)*H,e[10]=(m*T-v*y+p*M)*H,e[11]=(g*y-d*T-h*M)*H,e[12]=(o*U-a*C-c*_)*H,e[13]=(t*C-n*U+s*_)*H,e[14]=(v*E-m*A-f*M)*H,e[15]=(d*A-g*E+u*M)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,g=o+o,u=r*l,h=r*d,m=r*g,v=a*d,f=a*g,p=o*g,M=c*l,E=c*d,y=c*g,A=n.x,T=n.y,x=n.z;return s[0]=(1-(v+p))*A,s[1]=(h+y)*A,s[2]=(m-E)*A,s[3]=0,s[4]=(h-y)*T,s[5]=(1-(u+p))*T,s[6]=(f+M)*T,s[7]=0,s[8]=(m+E)*x,s[9]=(f-M)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,d=1/o,g=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=g,bn.elements[9]*=g,bn.elements[10]*=g,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=vn,c=!1){let l=this.elements,d=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=g,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,c=!1){let l=this.elements,d=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===vn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=g,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new K,bn=new Xe,Du=new K(0,0,0),Nu=new K(1,1,1),si=new K,cr=new K,cn=new K,Hl=new Xe,Wl=new Un,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],g=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uu=0,Xl=new K,Gi=new Un,Gn=new Xe,hr=new K,ys=new K,Fu=new K,Ou=new Un,ql=new K(1,0,0),Yl=new K(0,1,0),$l=new K(0,0,1),Zl={type:"added"},Bu={type:"removed"},Hi={type:"childadded",child:null},uo={type:"childremoved",child:null},dn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new hi,n=new Un,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ve}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ys,hr,this.up):Gn.lookAt(hr,ys,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Fu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let g=c[l];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),g=a(e.shapes),u=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new K(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),p=this._getHandJoint(l,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let d=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],u=d.position.distanceTo(g.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ur={h:0,s:0,l:0};function fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=ll(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fo(a,r,e+1/3),this.g=fo(a,r,e),this.b=fo(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return tt.workingToColorSpace(Yt.copy(this),e),Math.round(nt(Yt.r*255,0,255))*65536+Math.round(nt(Yt.g*255,0,255))*256+Math.round(nt(Yt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let g=a-o;switch(l=d<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=en){tt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(ur);let n=Cs(ri.h,ur.h,t),s=Cs(ri.s,ur.s,t),r=Cs(ri.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=Kc;var Zn=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new K,Hn=new K,po=new K,Wn=new K,Wi=new K,Xi=new K,Jl=new K,mo=new K,go=new K,xo=new K,vo=new ut,_o=new ut,yo=new ut,Dn=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Hn.subVectors(n,t),po.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Hn),c=wn.dot(po),l=Hn.dot(Hn),d=Hn.dot(po),g=a*l-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,h=(l*c-o*d)*u,m=(a*d-o*c)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vo.setScalar(0),_o.setScalar(0),yo.setScalar(0),vo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(_o,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Hn.subVectors(e,t),wn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),wn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),mo.subVectors(e,n);let c=Wi.dot(mo),l=Xi.dot(mo);if(c<=0&&l<=0)return t.copy(n);go.subVectors(e,s);let d=Wi.dot(go),g=Xi.dot(go);if(d>=0&&g<=d)return t.copy(s);let u=c*g-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Wi,a);xo.subVectors(e,r);let h=Wi.dot(xo),m=Xi.dot(xo);if(m>=0&&h<=m)return t.copy(r);let v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Xi,o);let f=d*m-h*g;if(f<=0&&g-d>=0&&h-m>=0)return Jl.subVectors(r,s),o=(g-d)/(g-d+(h-m)),t.copy(s).addScaledVector(Jl,o);let p=1/(f+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gt=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),fr.subVectors(this.max,Ms),qi.subVectors(e.a,Ms),Yi.subVectors(e.b,Ms),$i.subVectors(e.c,Ms),ai.subVectors(Yi,qi),oi.subVectors($i,Yi),Si.subVectors(qi,$i);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!Mo(t,qi,Yi,$i,fr)||(t=[1,0,0,0,1,0,0,0,1],!Mo(t,qi,Yi,$i,fr))?!1:(pr.crossVectors(ai,oi),t=[pr.x,pr.y,pr.z],Mo(t,qi,Yi,$i,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new K,new K,new K,new K,new K,new K,new K,new K],Tn=new K,dr=new Gt,qi=new K,Yi=new K,$i=new K,ai=new K,oi=new K,Si=new K,Ms=new K,fr=new K,pr=new K,bi=new K;function Mo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),d=n.dot(bi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Rt=new K,mr=new We,ku=0,Ft=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ku++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.array)}};var Ns=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vu=new Gt,Ss=new K,So=new K,_n=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(So)),this.expandByPoint(Ss.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gu=0,gn=new Xe,bo=new dn,Zi=new K,hn=new Gt,bs=new Gt,Ut=new K,tn=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Us:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(hn.min,bs.min),hn.expandByPoint(Ut),Ut.addVectors(hn.max,bs.max),hn.expandByPoint(Ut)):(hn.expandByPoint(bs.min),hn.expandByPoint(bs.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Ut.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),Ut.add(Zi)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new K,c[U]=new K;let d=new K,g=new K,u=new K,h=new We,m=new We,v=new We,f=new K,p=new K;function M(U,S,C){l[U]=l[S]=l[C]=1,d.fromBufferAttribute(n,U),g.fromBufferAttribute(n,S),u.fromBufferAttribute(n,C),h.fromBufferAttribute(r,U),m.fromBufferAttribute(r,S),v.fromBufferAttribute(r,C),g.sub(d),u.sub(d),m.sub(h),v.sub(h);let P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(f.copy(g).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(g,-v.x).multiplyScalar(P),o[U].add(f),o[S].add(f),o[C].add(f),c[U].add(p),c[S].add(p),c[C].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,S=E.length;U<S;++U){let C=E[U],P=C.start,N=C.count;for(let R=P,H=P+N;R<H;R+=3)M(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new K,A=new K,T=new K,x=new K;function _(U){T.fromBufferAttribute(s,U),x.copy(T);let S=o[U];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),A.crossVectors(x,S);let P=A.dot(c[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,P)}for(let U=0,S=n.count;U<S;++U)l[U]&&_(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,c=new K,l=new K,d=new K,g=new K;if(e)for(let u=0,h=e.count;u<h;u+=3){let m=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,g=o.normalized,u=new l.constructor(c.length*d),h=0,m=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?h=c[v]*o.data.stride+o.offset:h=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[h++]}return new Ft(u,d,g)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,g=l.length;d<g;d++){let u=l[d],h=e(u,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let g=0,u=l.length;g<u;g++){let h=l[g];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],g=r[l];for(let u=0,h=g.length;u<h;u++)d.push(g[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wo=new K,Hu=new K,Wu=new Ve,un=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wo.subVectors(n,t).cross(Hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wu.getNormalMatrix(e),s=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xu=0,ui=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=hs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qn=new K,To=new K,gr=new K,xr=new K,di=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){To.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(To);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=xr.dot(this.direction),c=-xr.dot(gr),l=xr.lengthSq(),d=Math.abs(1-a*a),g,u,h,m;if(d>0)if(g=a*c-o,u=a*o-c,m=r*d,g>=0)if(u>=-m)if(u<=m){let v=1/d;g*=v,u*=v,h=g*(g+a*u+2*o)+u*(a*g+u+2*c)+l}else u=r,g=Math.max(0,-(a*u+o)),h=-g*g+u*(u+2*c)+l;else u=-r,g=Math.max(0,-(a*u+o)),h=-g*g+u*(u+2*c)+l;else u<=-m?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-c),r),h=-g*g+u*(u+2*c)+l):u<=m?(g=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-c),r),h=-g*g+u*(u+2*c)+l);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),h=-g*g+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(To).addScaledVector(gr,u),h}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-u.z)*g,c=(e.max.z-u.z)*g):(o=(e.max.z-u.z)*g,c=(e.min.z-u.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,g=e.x-a.x,u=e.y-a.y,h=e.z-a.z,m=t.x-a.x,v=t.y-a.y,f=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,y=Math.abs(c),A=Math.abs(l),T=Math.abs(d),x,_,U,S,C,P,N,R,H,q,z,$;if(y>=A&&y>=T?(U=c,P=g,H=m,$=p,c>=0?(x=l,_=d,S=u,C=h,N=v,R=f,q=M,z=E):(x=d,_=l,S=h,C=u,N=f,R=v,q=E,z=M)):A>=T?(U=l,P=u,H=v,$=M,l>=0?(x=d,_=c,S=h,C=g,N=f,R=m,q=E,z=p):(x=c,_=d,S=g,C=h,N=m,R=f,q=p,z=E)):(U=d,P=h,H=f,$=E,d>=0?(x=c,_=l,S=g,C=u,N=m,R=v,q=p,z=M):(x=l,_=c,S=u,C=g,N=v,R=m,q=M,z=p)),U===0)return null;let D=x/U,Q=_/U,B=1/U,ne=S-D*P,se=C-Q*P,Y=N-D*H,oe=R-Q*H,de=q-D*$,pe=z-Q*$,fe=de*oe-pe*Y,Oe=ne*pe-se*de,it=Y*se-oe*ne;if(s){if(fe<0||Oe<0||it<0)return null}else if((fe<0||Oe<0||it<0)&&(fe>0||Oe>0||it>0))return null;let Ce=fe+Oe+it;if(Ce===0)return null;let Ge=B*(fe*P+Oe*H+it*$);return(Ce>0?Ge<0:Ge>0)?null:this.at(Ge/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kl=new Xe,wi=new di,vr=new _n,jl=new K,_r=new K,yr=new K,Mr=new K,Ao=new K,Sr=new K,Ql=new K,br=new K,Ot=class extends dn{constructor(e=new tn,t=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],g=r[c];d!==0&&(Ao.fromBufferAttribute(g,e),a?Sr.addScaledVector(Ao,d):Sr.addScaledVector(Ao.sub(t),d))}t.add(Sr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(vr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(vr,jl)===null||wi.origin.distanceToSquared(jl)>(e.far-e.near)**2))&&(Kl.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,u=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],p=a[f.materialIndex],M=Math.max(f.start,h.start),E=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let y=M,A=E;y<A;y+=3){let T=o.getX(y),x=o.getX(y+1),_=o.getX(y+2);s=wr(this,p,e,n,l,d,g,T,x,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let f=m,p=v;f<p;f+=3){let M=o.getX(f),E=o.getX(f+1),y=o.getX(f+2);s=wr(this,a,e,n,l,d,g,M,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],p=a[f.materialIndex],M=Math.max(f.start,h.start),E=Math.min(c.count,Math.min(f.start+f.count,h.start+h.count));for(let y=M,A=E;y<A;y+=3){let T=y,x=y+1,_=y+2;s=wr(this,p,e,n,l,d,g,T,x,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let f=m,p=v;f<p;f+=3){let M=f,E=f+1,y=f+2;s=wr(this,a,e,n,l,d,g,M,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function qu(i,e,t,n,s,r,a,o){let c;if(e.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===gi,o),c===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(br);return l<t.near||l>t.far?null:{distance:l,point:br.clone(),object:i}}function wr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,_r),i.getVertexPosition(c,yr),i.getVertexPosition(l,Mr);let d=qu(i,e,t,n,_r,yr,Mr,Ql);if(d){let g=new K;Dn.getBarycoord(Ql,_r,yr,Mr,g),s&&(d.uv=Dn.getInterpolatedAttribute(s,o,c,l,g,new We)),r&&(d.uv1=Dn.getInterpolatedAttribute(r,o,c,l,g,new We)),a&&(d.normal=Dn.getInterpolatedAttribute(a,o,c,l,g,new K),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new K,materialIndex:0};Dn.getNormal(_r,yr,Mr,u.normal),d.face=u,d.barycoord=g}return d}var Ei=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Tt,d=Tt,g,u){super(null,a,o,c,l,d,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ji=new Xe,ec=new Xe,Tr=[],tc=new Gt,Yu=new Xe,ws=new Ot,Ts=new _n,Ci=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),tc.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Ts.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),ec.multiplyMatrices(n,Ji),ws.matrixWorld=ec,ws.raycast(e,Tr);for(let a=0,o=Tr.length;a<o;a++){let c=Tr[a];c.instanceId=r,c.object=this,t.push(c)}Tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(s*this.count),s,this.count,Qn,yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new _n,$u=new We(.5,.5),Ar=new K,Jn=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],g=r[5],u=r[6],h=r[7],m=r[8],v=r[9],f=r[10],p=r[11],M=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,h-d,p-m,A-M).normalize(),s[1].setComponents(l+a,h+d,p+m,A+M).normalize(),s[2].setComponents(l+o,h+g,p+v,A+E).normalize(),s[3].setComponents(l-o,h-g,p-v,A-E).normalize(),n)s[4].setComponents(c,u,f,y).normalize(),s[5].setComponents(l-c,h-u,p-f,A-y).normalize();else if(s[4].setComponents(l-c,h-u,p-f,A-y).normalize(),t===vn)s[5].setComponents(l+c,h+u,p+f,A+y).normalize();else if(t===Ls)s[5].setComponents(c,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=$u.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new Xe,Yr=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $r=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic=new Xe,Io=new di,Er=new _n,Cr=new K,Os=class extends dn{constructor(e=new tn,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,e.ray.intersectsSphere(Er)===!1)return;ic.copy(s).invert(),Io.copy(e.ray).applyMatrix4(ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,g=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let m=u,v=h;m<v;m++){let f=l.getX(m);Cr.fromBufferAttribute(g,f),sc(Cr,f,c,s,e,t,this)}}else{let u=Math.max(0,a.start),h=Math.min(g.count,a.start+a.count);for(let m=u,v=h;m<v;m++)Cr.fromBufferAttribute(g,m),sc(Cr,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sc(i,e,t,n,s,r,a){let o=Io.distanceSqToPoint(i);if(o<t){let c=new K;Io.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bs=class extends on{constructor(e=[],t=Ii,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ln=class extends on{constructor(e,t,n=Zt,s,r,a,o=Tt,c=Tt,l,d=$n,g=1){if(d!==$n&&d!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zs=class extends ln{constructor(e,t=Zt,n=Ii,s,r,a=Tt,o=Tt,c,l=$n){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ks=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},os=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],g=[],u=0,h=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(g,2));function m(v,f,p,M,E,y,A,T,x,_,U){let S=y/x,C=A/_,P=y/2,N=A/2,R=T/2,H=x+1,q=_+1,z=0,$=0,D=new K;for(let Q=0;Q<q;Q++){let B=Q*C-N;for(let ne=0;ne<H;ne++){let se=ne*S-P;D[v]=se*M,D[f]=B*E,D[p]=R,l.push(D.x,D.y,D.z),D[v]=0,D[f]=0,D[p]=T>0?1:-1,d.push(D.x,D.y,D.z),g.push(ne/x),g.push(1-Q/_),z+=1}}for(let Q=0;Q<_;Q++)for(let B=0;B<x;B++){let ne=u+B+H*Q,se=u+B+H*(Q+1),Y=u+(B+1)+H*(Q+1),oe=u+(B+1)+H*Q;c.push(ne,se,oe),c.push(se,Y,oe),$+=6}o.addGroup(h,$,U),h+=$,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Kn=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,g=e/o,u=t/c,h=[],m=[],v=[],f=[];for(let p=0;p<d;p++){let M=p*u-a;for(let E=0;E<l;E++){let y=E*g-r;m.push(y,-M,0),v.push(0,0,1),f.push(E/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let E=M+l*p,y=M+l*(p+1),A=M+1+l*(p+1),T=M+1+l*p;h.push(E,y,T),h.push(y,A,T)}this.setIndex(h),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rc(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ul(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var jc={clone:Di,merge:Jt},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zr=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jr=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kr=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jr=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Co,endingEnd:Co}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ro:r=e,o=2*t-n;break;case Po:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ro:a=e,c=2*n-t;break;case Po:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,h=this._weightNext,m=(n-t)/(s-t),v=m*m,f=v*m,p=-u*f+2*u*v-u*m,M=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-h)*f+(1.5+h)*v+.5*m,y=h*f-h*v;for(let A=0;A!==o;++A)r[A]=p*a[d+A]+M*a[l+A]+E*a[c+A]+y*a[g+A];return r}},Qr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),g=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*g+a[c+u]*d;return r}},ea=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ta=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,g=this.outTangents;if(!d||!g){let m=(n-t)/(s-t),v=1-m;for(let f=0;f!==o;++f)r[f]=a[l+f]*v+a[c+f]*m;return r}let u=o*2,h=e-1;for(let m=0;m!==o;++m){let v=a[l+m],f=a[c+m],p=h*u+m*2,M=g[p],E=g[p+1],y=e*u+m*2,A=d[y],T=d[y+1],x=Qu(n,t,M,A,s);r[m]=Qc(x,v,E,T,f)}return r}};function Qc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ju(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Qc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ju(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Rr(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Lr:t=this.InterpolantFactoryMethodSmooth;break;case Eo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Lr;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Rr(this.settings)&&(ac(this.settings.inTangents,e),ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Rr(this.settings)&&(oc(this.settings.inTangents,e),oc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&pu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let g=o*n,u=g-n,h=g+n;for(let m=0;m!==n;++m){let v=t[g+m];if(v!==t[u+m]||v!==t[h+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let g=o*n,u=a*n;for(let h=0;h!==n;++h)t[u+h]=t[g+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ac(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function oc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Gr;var pi=class extends fn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Rs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vs=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends fn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Rs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="vector";var aa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,g){return l.push(d,g),this},this.removeHandler=function(d){let g=l.indexOf(d);return g!==-1&&l.splice(g,2),this},this.getHandler=function(d){for(let g=0,u=l.length;g<u;g+=2){let h=l[g],m=l[g+1];if(h.global&&(h.lastIndex=0),h.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eh=new aa,oa=class{constructor(e){this.manager=e!==void 0?e:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=new K,Ir=new Un,Ln=new K,Gs=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Ir,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pr,Ir,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new K,lc=new We,cc=new We,Vt=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,lc,cc),t.subVectors(cc,lc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var An=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ji=-90,Qi=1,ls=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ji,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ji,Qi,e,t);r.layers=this.layers,this.add(r);let a=new Vt(ji,Qi,e,t);a.layers=this.layers,this.add(a);let o=new Vt(ji,Qi,e,t);o.layers=this.layers,this.add(o);let c=new Vt(ji,Qi,e,t);c.layers=this.layers,this.add(c);let l=new Vt(ji,Qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,u,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},la=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl="\\[\\]\\.:\\/",ed=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",td="[^"+dl.replace("\\.","")+"]",nd=/((?:WC+[\/:])*)/.source.replace("WC",fl),id=/(WCOD+)?/.source.replace("WCOD",td),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),ad=new RegExp("^"+nd+id+sd+rd+"$"),od=["material","materials","bones","map"],Lo=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(e){let t=ad.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Lo;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g0=new Float32Array(1);var hc=new Xe,Hs=class{constructor(e,t,n=0,s=1/0){this.ray=new di(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(e,t=!0,n=[]){return Do(e,this,n,t),n.sort(uc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Do(e[s],this,n,t);return n.sort(uc),n}};function uc(i,e){return i.distance-e.distance}function Do(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Do(r[a],e,t,!0)}}var No=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function pl(i,e,t,n){let s=ld(n);switch(t){case Qo:return i*e;case Qn:return i*e/s.components*s.byteLength;case ma:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case ga:return i*e*2/s.components*s.byteLength;case el:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case xa:return i*e*4/s.components*s.byteLength;case Ys:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:case Ma:return Math.max(i,16)*Math.max(e,8)/4;case va:case ya:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case ba:case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ks:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case js:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ld(i){switch(i){case pn:case Zo:return{byteLength:1,components:1};case ds:case Jo:case En:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case Zt:case da:case yn:return{byteLength:4,components:1};case Ko:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hd(i){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,g=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,c,l){let d=c.array,g=c.updateRanges;if(i.bindBuffer(l,o),g.length===0)i.bufferSubData(l,0,d);else{g.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<g.length;h++){let m=g[u],v=g[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,g[u]=v)}g.length=u+1;for(let h=0,m=g.length;h<m;h++){let v=g[h];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lf=`PhysicalMaterial material;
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
#endif`,cf=`uniform sampler2D dfgLUT;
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
}`,hf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform float backgroundBlurriness;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:xd,aomap_pars_fragment:vd,batching_pars_vertex:_d,batching_vertex:yd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Rd,color_fragment:Pd,color_pars_fragment:Id,color_pars_vertex:Ld,color_vertex:Dd,common:Nd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:Bd,emissivemap_pars_fragment:zd,colorspace_fragment:kd,colorspace_pars_fragment:Vd,envmap_fragment:Gd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:nf,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:$d,fog_fragment:Zd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:ef,lights_pars_begin:tf,lights_toon_fragment:sf,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:of,lights_physical_fragment:lf,lights_physical_pars_fragment:cf,lights_fragment_begin:hf,lights_fragment_maps:uf,lights_fragment_end:df,lightprobes_pars_fragment:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:_f,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:wf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Ef,morphtarget_vertex:Cf,normal_fragment_begin:Rf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Bf,opaque_fragment:zf,packing:kf,premultiplied_alpha_fragment:Vf,project_vertex:Gf,dithering_fragment:Hf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:$f,shadowmap_vertex:Zf,shadowmask_pars_fragment:Jf,skinbase_vertex:Kf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:vp,distance_vert:_p,distance_frag:yp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:wp,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Ep,meshlambert_frag:Cp,meshmatcap_vert:Rp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Np,meshphysical_vert:Up,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:zp,points_frag:kp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Hp,sprite_frag:Wp},Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},zn={basic:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Jt([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Jt([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Jt([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Jt([Te.common,Te.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Jt([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};zn.physical={uniforms:Jt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var $a={r:0,b:0,g:0},Xp=new Xe,bh=new Ve;bh.set(-1,0,0,0,1,0,0,0,1);function qp(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,d=null,g=0,u=null;function h(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let y=M.backgroundBlurriness>0;E=e.get(E,y)}return E}function m(M){let E=!1,y=h(M);y===null?f(a,o):y&&y.isColor&&(f(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,E){let y=h(E);y&&y.isCubeTexture?(l===void 0&&(l=new Ot(new os(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Di(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bh),l.material.toneMapped=tt.getTransfer(y.colorSpace)!==mt,(d!==y||g!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,g=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ot(new Kn(2,2),new Et({name:"BackgroundMaterial",uniforms:Di(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||g!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,g=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,E){M.getRGB($a,ul(i)),t.buffers.color.setClear($a.r,$a.g,$a.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:m,addToRenderList:v,dispose:p}}function Yp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,P,N,R,H){let q=!1,z=g(C,R,N,P);r!==z&&(r=z,l(r.object)),q=h(C,R,N,H),q&&m(C,R,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(C,P,N,R),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function d(C){return i.deleteVertexArray(C)}function g(C,P,N,R){let H=R.wireframe===!0,q=n[P.id];q===void 0&&(q={},n[P.id]=q);let z=C.isInstancedMesh===!0?C.id:0,$=q[z];$===void 0&&($={},q[z]=$);let D=$[N.id];D===void 0&&(D={},$[N.id]=D);let Q=D[H];return Q===void 0&&(Q=u(c()),D[H]=Q),Q}function u(C){let P=[],N=[],R=[];for(let H=0;H<t;H++)P[H]=0,N[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:R,object:C,attributes:{},index:null}}function h(C,P,N,R){let H=r.attributes,q=P.attributes,z=0,$=N.getAttributes();for(let D in $)if($[D].location>=0){let B=H[D],ne=q[D];if(ne===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),B===void 0||B.attribute!==ne||ne&&B.data!==ne.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function m(C,P,N,R){let H={},q=P.attributes,z=0,$=N.getAttributes();for(let D in $)if($[D].location>=0){let B=q[D];B===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));let ne={};ne.attribute=B,B&&B.data&&(ne.data=B.data),H[D]=ne,z++}r.attributes=H,r.attributesNum=z,r.index=R}function v(){let C=r.newAttributes;for(let P=0,N=C.length;P<N;P++)C[P]=0}function f(C){p(C,0)}function p(C,P){let N=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;N[C]=1,R[C]===0&&(i.enableVertexAttribArray(C),R[C]=1),H[C]!==P&&(i.vertexAttribDivisor(C,P),H[C]=P)}function M(){let C=r.newAttributes,P=r.enabledAttributes;for(let N=0,R=P.length;N<R;N++)P[N]!==C[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function E(C,P,N,R,H,q,z){z===!0?i.vertexAttribIPointer(C,P,N,H,q):i.vertexAttribPointer(C,P,N,R,H,q)}function y(C,P,N,R){v();let H=R.attributes,q=N.getAttributes(),z=P.defaultAttributeValues;for(let $ in q){let D=q[$];if(D.location>=0){let Q=H[$];if(Q===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let B=Q.normalized,ne=Q.itemSize,se=e.get(Q);if(se===void 0)continue;let Y=se.buffer,oe=se.type,de=se.bytesPerElement,pe=oe===i.INT||oe===i.UNSIGNED_INT||Q.gpuType===da;if(Q.isInterleavedBufferAttribute){let fe=Q.data,Oe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,it=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ce=0;Ce<D.locationSize;Ce++)p(D.location+Ce,fe.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<D.locationSize;Ce++)f(D.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ce=0;Ce<D.locationSize;Ce++)E(D.location+Ce,ne/D.locationSize,oe,B,Oe*de,(it+ne/D.locationSize*Ce)*de,pe)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<D.locationSize;fe++)p(D.location+fe,Q.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<D.locationSize;fe++)f(D.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<D.locationSize;fe++)E(D.location+fe,ne/D.locationSize,oe,B,ne*de,ne/D.locationSize*fe*de,pe)}}else if(z!==void 0){let B=z[$];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(D.location,B);break;case 3:i.vertexAttrib3fv(D.location,B);break;case 4:i.vertexAttrib4fv(D.location,B);break;default:i.vertexAttrib1fv(D.location,B)}}}}M()}function A(){U();for(let C in n){let P=n[C];for(let N in P){let R=P[N];for(let H in R){let q=R[H];for(let z in q)d(q[z].object),delete q[z];delete R[H]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let N in P){let R=P[N];for(let H in R){let q=R[H];for(let z in q)d(q[z].object),delete q[z];delete R[H]}}delete n[C.id]}function x(C){for(let P in n){let N=n[P];for(let R in N){let H=N[R];if(H[C.id]===void 0)continue;let q=H[C.id];for(let z in q)d(q[z].object),delete q[z];delete H[C.id]}}}function _(C){for(let P in n){let N=n[P],R=C.isInstancedMesh===!0?C.id:0,H=N[R];if(H!==void 0){for(let q in H){let z=H[q];for(let $ in z)d(z[$].object),delete z[$];delete H[q]}delete N[R],Object.keys(N).length===0&&delete n[P]}}}function U(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function $p(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let h=0;h<d;h++)u+=l[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==yn&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(ze("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:T}}function Jp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let h=g.length!==0||u||n!==0||s;return s=u,n=g.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=d(g,u,0)},this.setState=function(g,u,h){let m=g.clippingPlanes,v=g.clipIntersection,f=g.clipShadows,p=i.get(g);if(!s||m===null||m.length===0||r&&!f)r?d(null):l();else{let M=r?0:n,E=M*4,y=p.clippingState||null;c.value=y,y=d(m,u,E,h);for(let A=0;A!==E;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,u,h,m){let v=g!==null?g.length:0,f=null;if(v!==0){if(f=c.value,m!==!0||f===null){let p=h+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,y=h;E!==v;++E,y+=4)a.copy(g[E]).applyMatrix4(M,o),a.normal.toArray(f,y),f[y+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var tr=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ri});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=yt),new ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},th=256,Kp=3,jp=20,wh=256,Th=16,Qp=3,em=new K,tm=new Ze,Ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new Ot(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=em}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,u=c.autoClearColor,h=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(tm));let f=new ls(n,s,d);return f.position.copy(o),f.update(c,e),c.autoClear=g,c.autoClearColor=u,c.autoClearDepth=h,c.autoClearStencil=m,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(th,cl(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===us?this._setSize(e.image.length===0?th:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nh(e,!1,!1),n=Math.log2(e)-Kp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ii||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nm(),this._integrationMaterial=im());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Th);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nh(i,e,t){return new tr(i,{minFilter:sn,generateMipmaps:e,type:En,colorSpace:Ps,depthBuffer:t})}function nr(i,e,t){return new Et({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:nn,blending:Ri,depthTest:!1,depthWrite:!1})}function nm(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wh}u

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
	`)}function im(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Th}},`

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
	`)}function sm(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jp}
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
	`)}function ih(){return nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sh(){return nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?a(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===ca||h===ha)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new tr(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let h=u.mapping,m=h===ca||h===ha,v=h===Ii||h===us;if(m||v){let f=t.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ja(i)),f=m?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return m&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new Ja(i)),f=m?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",d),f.texture):null}}}return u}function o(u,h){return h===ca?u.mapping=Ii:h===ha&&(u.mapping=us),u}function c(u){let h=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&h++;return h===m}function l(u){let h=u.target;h.removeEventListener("dispose",l);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(u){let h=u.target;h.removeEventListener("dispose",d);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function am(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(m){let v=m.attributes;for(let f in v)e.update(v[f],i.ARRAY_BUFFER)}function g(m){let v=m.index,f=m.attributes.position,p=0;if(f===void 0)return;let M=v!==null?v.array.length:f.array.length/3-1,E=f.count>=65535?Us:Ns,y=new E(Math.ceil(M/3)*6,1),A=y.array;if(v!==null){let x=v.array;p=v.version;for(let _=0,U=0;_<M;_+=3){let S=x[_+0],C=x[_+1],P=x[_+2];A[U++]=S,A[U++]=C,A[U++]=C,A[U++]=P,A[U++]=P,A[U++]=S}}else{p=f.version;for(let x=0,_=0;x<M;x+=3){let U=x+0,S=x+1,C=x+2;A[_++]=U,A[_++]=S,A[_++]=S,A[_++]=C,A[_++]=C,A[_++]=U}}y.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,y)}function u(m){let v=r.get(m);if(v){let f=m.index;f!==null&&v.version<f.version&&g(m)}else g(m);return r.get(m)}function h(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:h}}function lm(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function c(g,u){i.drawElements(n,u,r,g*a),t.update(u,n,1)}function l(g,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,g*a,h),t.update(u,n,h))}function d(g,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,h);let v=0;for(let f=0;f<h;f++)v+=u[f];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hm(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==g){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;h===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*A*4*g),x=new Fn(T,y,A,g);x.type=yn,x.needsUpdate=!0;let _=E*4;for(let S=0;S<g;S++){let C=f[S],P=p[S],N=M[S],R=y*A*4*S;for(let H=0;H<C.count;H++){let q=H*_;h===!0&&(s.fromBufferAttribute(C,H),T[R+q+0]=s.x,T[R+q+1]=s.y,T[R+q+2]=s.z,T[R+q+3]=0),m===!0&&(s.fromBufferAttribute(P,H),T[R+q+4]=s.x,T[R+q+5]=s.y,T[R+q+6]=s.z,T[R+q+7]=0),v===!0&&(s.fromBufferAttribute(N,H),T[R+q+8]=s.x,T[R+q+9]=s.y,T[R+q+10]=s.z,T[R+q+11]=N.itemSize===4?s.w:1)}}u={count:g,texture:x,size:new We(y,A)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let m=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function um(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,g=l.geometry,u=e.get(l,g);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var dm={[Vo]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function fm(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new tn;d.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let g=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(d,g),h=new An(-1,1,1,-1,0,1),m=null,v=null,f=!1,p,M=null,E=[],y=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<E.length;x++){let _=E[x];_.setSize&&_.setSize(A,T)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let T=a.width,x=a.height;E.length>0&&o===null&&(o=new At(T,x,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new At(T,x,{type:En,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&E.some(U=>U.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new ln(T,x),r===!0&&(l.format=jn,l.type=Li)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let U=0;U<E.length;U++){let S=E[U];S.setSize&&S.setSize(T,x),_&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(A,T){if(f||A.toneMapping===On&&E.length===0)return!1;if(M=T,T!==null){let x=T.width,_=T.height;(a.width!==x||a.height!==_)&&this.setSize(x,_)}return y===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=On,!0},this.hasRenderPass=function(){return y},this.end=function(A,T){A.toneMapping=p,f=!0;let x=a,_=o;for(let U=0;U<E.length;U++){let S=E[U];S.enabled!==!1&&(S.render(A,_,x,T),S.needsSwap!==!1&&(x=_,_=_===o?c:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,g.defines={},tt.getTransfer(m)===mt&&(g.defines.SRGB_TRANSFER="");let U=dm[v];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(M),A.render(u,h),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),g.dispose()}}var Ah=new on,Eh=new ln(1,1),Ch=new zs(1),Rh=new Fn,Ph=new Xr,Ih=new Bs,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ja(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Dt(t,n)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),Dt(t,n)}}function ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),Dt(t,n)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Qa(i){return i.version===0&&(i.compareFunction=sl,i.needsUpdate=!0),i}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qa(Eh):r=Ah,t.setTexture2D(e||r,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ph,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qa(Ch):r=Ih,t.setTextureCube(e||r,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rh,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return vm;case 35675:return _m;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Em;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}function Nm(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Fm(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Om(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Bm(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zm(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function km(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vm(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Hm(i,e){i.uniform3iv(this.addr,e)}function Wm(i,e){i.uniform4iv(this.addr,e)}function Xm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Ym(i,e){i.uniform3uiv(this.addr,e)}function $m(i,e){i.uniform4uiv(this.addr,e)}function Zm(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qa(Eh):a=Ah;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jm(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ph,r[a])}function Km(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qa(Ch):a=Ih;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jm(i,e,t){let n=this.cache,s=e.length,r=ja(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rh,r[a])}function Qm(i){switch(i){case 5126:return Nm;case 35664:return Um;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}var xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dm(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qm(t.type)}},_l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function hh(i,e){i.seq.push(e),i.map[e.id]=e}function eg(i,e,t){let n=i.name,s=n.length;for(ml.lastIndex=0;;){let r=ml.exec(n),a=ml.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hh(t,l===void 0?new xl(o,i,e):new vl(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new _l(o),hh(t,g)),t=g}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);eg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tg=37297,ng=0;function ig(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var dh=new Ve;function sg(i){tt._getMatrix(dh,tt.workingColorSpace,i);let e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Is:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ig(i.getShaderSource(e),o)}else return r}function rg(i,e){let t=sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ag={[Vo]:"Linear",[Go]:"Reinhard",[Ho]:"Cineon",[Wo]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function og(i,e){let t=ag[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new K;function lg(){tt.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function er(i){return i!==""}function ph(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(dg,fg)}function fg(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yl(t)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(pg,mg)}function mg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var gg={[Ws]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function xg(i){return gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vg={[us]:"ENVMAP_MODE_REFRACTION"};function _g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yg={[ko]:"ENVMAP_BLENDING_MULTIPLY",[Dc]:"ENVMAP_BLENDING_MIX",[Nc]:"ENVMAP_BLENDING_ADD"};function Mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=xg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=_g(t),g=Mg(t),u=cg(t),h=hg(r),m=s.createProgram(),v,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(er).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(er).join(`
`),f.length>0&&(f+=`
`)):(v=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),f=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Je.tonemapping_pars_fragment:"",t.toneMapping!==On?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),a=yl(a),a=ph(a,t),a=mh(a,t),o=yl(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=p+v+a,E=p+f+o,y=uh(s,s.VERTEX_SHADER,M),A=uh(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",R=C.trim(),H=P.trim(),q=N.trim(),z=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,A);else{let D=fh(s,y,"vertex"),Q=fh(s,A,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+R+`
`+D+`
`+Q)}else R!==""?ze("WebGLProgram: Program Info Log:",R):(H===""||q==="")&&($=!1);$&&(S.diagnostics={runnable:z,programLog:R,vertexShader:{log:H,prefix:v},fragmentShader:{log:q,prefix:f}})}s.deleteShader(y),s.deleteShader(A),x=new ms(s,m),_=ug(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,tg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var bg=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function wg(i){return i===xi||i===Ks||i===js}function Tg(i,e,t,n,s,r){let a=new rs,o=new Ml,c=new Set,l=[],d=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,U,S,C,P){let N=S.fog,R=C.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||H,q),$=u[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,B=Q!==void 0?Q.length:0,ne=0;R.morphAttributes.position!==void 0&&(ne=1),R.morphAttributes.normal!==void 0&&(ne=2),R.morphAttributes.color!==void 0&&(ne=3);let se,Y,oe,de;if($){let _e=zn[$];se=_e.vertexShader,Y=_e.fragmentShader}else{se=x.vertexShader,Y=x.fragmentShader;let _e=o.getVertexShaderStage(x),Ke=o.getFragmentShaderStage(x);o.update(x,_e,Ke),oe=_e.id,de=Ke.id}let pe=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,it=C.isBatchedMesh===!0,Ce=!!x.map,Ge=!!x.matcap,lt=!!z,Le=lt&&z.isPMREMTexture===!0,ct=!!x.aoMap,gt=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,$e=!!x.normalMap,rt=!!x.displacementMap,ft=!!x.emissiveMap,Ht=!!x.metalnessMap,bt=!!x.roughnessMap,je=x.anisotropy>0,Z=x.clearcoat>0,It=x.diffuseRoughness>0,pt=x.dispersion>0,Qe=x.retroreflectivity>0,Se=x.iridescence>0,xt=x.sheen>0,Ne=x.transmission>0,Be=je&&!!x.anisotropyMap,L=Z&&!!x.clearcoatMap,b=Z&&!!x.clearcoatNormalMap,j=Z&&!!x.clearcoatRoughnessMap,me=It&&!!x.diffuseRoughnessMap,le=Se&&!!x.iridescenceMap,ve=Se&&!!x.iridescenceThicknessMap,k=xt&&!!x.sheenColorMap,F=xt&&!!x.sheenRoughnessMap,G=!!x.specularMap,O=!!x.specularColorMap,I=!!x.specularIntensityMap,X=Ne&&!!x.transmissionMap,J=Ne&&!!x.thicknessMap,ce=!!x.gradientMap,ae=!!x.alphaMap,he=x.alphaTest>0,xe=!!x.alphaHash,we=!!x.extensions,ue=On;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ee=Le?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Fe={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:Y,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:it,batchingColor:it&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Ge,envMap:lt,envMapMode:lt&&z.mapping,envMapPMREM:Le,envMapMaxLod:Le?Ee.length-1:null,envMapSize:Le?Ee[0].width:null,aoMap:ct,lightMap:gt,bumpMap:zt,normalMap:$e,displacementMap:rt,emissiveMap:ft,normalMapObjectSpace:$e&&x.normalMapType===Oc,normalMapTangentSpace:$e&&x.normalMapType===tl,packedNormalMap:$e&&x.normalMapType===tl&&wg(x.normalMap.format),metalnessMap:Ht,roughnessMap:bt,anisotropy:je,anisotropyMap:Be,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:j,diffuseRoughness:It,diffuseRoughnessMap:me,dispersion:pt,retroreflection:Qe,iridescence:Se,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:xt,sheenColorMap:k,sheenRoughnessMap:F,specularMap:G,specularColorMap:O,specularIntensityMap:I,transmission:Ne,transmissionMap:X,thicknessMap:J,gradientMap:ce,opaque:x.transparent===!1&&x.blending===hs&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:xe,combine:x.combine,mapUv:Ce&&h(x.map.channel),aoMapUv:ct&&h(x.aoMap.channel),lightMapUv:gt&&h(x.lightMap.channel),bumpMapUv:zt&&h(x.bumpMap.channel),normalMapUv:$e&&h(x.normalMap.channel),displacementMapUv:rt&&h(x.displacementMap.channel),emissiveMapUv:ft&&h(x.emissiveMap.channel),metalnessMapUv:Ht&&h(x.metalnessMap.channel),roughnessMapUv:bt&&h(x.roughnessMap.channel),anisotropyMapUv:Be&&h(x.anisotropyMap.channel),clearcoatMapUv:L&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:k&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&h(x.sheenRoughnessMap.channel),specularMapUv:G&&h(x.specularMap.channel),specularColorMapUv:O&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:X&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:ae&&h(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&($e||je),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(Ce||ae),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&$e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ne,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)_.push(U),_.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(f(_,x),p(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function f(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function p(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let _=u[x.type],U;if(_){let S=zn[_];U=jc.clone(S.uniforms)}else U=x.uniforms;return U}function E(x,_){let U=d.get(_);return U!==void 0?++U.usedTimes:(U=new Sg(i,_,x,s),l.push(U),d.set(_,U)),U}function y(x){if(--x.usedTimes===0){let _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:T}}function Ag(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,m,v,f,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:h,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=h,M.material=m,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=f,M.group=p),e++,M}function c(u,h,m,v,f,p,M){M.reversedDepth===!0&&(f=-f);let E=o(u,h,m,v,f,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function l(u,h,m,v,f,p){let M=o(u,h,m,v,f,p);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function d(u,h){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(h||vh),s.length>1&&s.sort(h||vh)}function g(){for(let u=e,h=i.length;u<h;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:g,sort:d}}function Cg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ze};break;case"SpotLight":t={position:new K,direction:new K,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ig=0;function Lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dg(i){let e=new Rg,t=Pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new Xe,a=new Xe;function o(l){let d=0,g=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let h=0,m=0,v=0,f=0,p=0,M=0,E=0,y=0,A=0,T=0,x=0,_=0,U=0,S=0;l.sort(Lg);for(let P=0,N=l.length;P<N;P++){let R=l[P],H=R.color,q=R.intensity,z=R.distance,$=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===xi?$=R.shadow.map.texture:$=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=H.r*q,g+=H.g*q,u+=H.b*q;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],q);S++}else if(R.isSunLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=$;let ne=Q.getViewportCount();for(let se=0;se<ne;se++)n.sunShadowMatrix[v+se]=Q.getMatrix(se),n.sunShadowCascade[v+se]=Q._cascadeData[se];v+=ne,m++}n.sun[h]=D,h++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=R.shadow.matrix,A++}n.directional[f]=D,f++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(H).multiplyScalar(q),D.distance=z,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[M]=D;let Q=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,Q.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[M]=Q.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[M]=B,n.spotShadowMap[M]=$,x++}M++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(H).multiplyScalar(q),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=D,E++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let Q=R.shadow,B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=D,p++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(q),D.groundColor.copy(R.groundColor).multiplyScalar(q),n.hemi[y]=D,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=u;let C=n.hash;(C.sunLength!==h||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==S)&&(n.sun.length=h,n.directional.length=f,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-U,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=S,C.sunLength=h,C.directionalLength=f,C.pointLength=p,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=S,n.version=Ig++)}function c(l,d){let g=0,u=0,h=0,m=0,v=0,f=0,p=d.matrixWorldInverse;for(let M=0,E=l.length;M<E;M++){let y=l[M];if(y.isSunLight){let A=n.sun[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let A=n.hemi[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),f++}}}return{setup:o,setupView:c,state:n}}function yh(i){let e=new Dg(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function c(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function l(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ng(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yh(i),e.set(s,[o])):r>=a.length?(o=new yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`,Og=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Bg=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Mh=new Xe,Qs=new K,gl=new K;function zg(i,e,t){let n=new Jn,s=new We,r=new We,a=new ut,o=new Jr,c=new Kr,l={},d=t.maxTextureSize,g={[gi]:nn,[nn]:gi,[$t]:$t},u=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Ug,fragmentShader:Fg}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(T,x,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===pc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let U=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ri),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let q=T[R],z=q.shadow;if(z===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=D,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===cs){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new At(s.x,s.y,{format:xi,type:En,minFilter:yt,magFilter:yt,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new ln(s.x,s.y,yn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=$n,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else q.isPointLight?(z.map=new tr(s.x),z.map.depthTexture=new zs(s.x,Zt)):(z.map=new At(s.x,s.y),z.map.depthTexture=new ln(s.x,s.y,Zt)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=$n,this.type===Ws?(z.map.depthTexture.compareFunction=D?il:nl,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,_);let B=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let ne=0;ne<Q;ne++){let se=z.getCamera(ne);if(q.isPointLight){let Y=z.camera,oe=z.matrix,de=q.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),Qs.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Qs),gl.copy(Y.position),gl.add(Og[ne]),Y.up.copy(Bg[ne]),Y.lookAt(gl),Y.updateMatrixWorld(),oe.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Mh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Mh,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(ne);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}n=z.getFrustum(ne),y(x,_,se,q,B,this.type)}z.isPointLightShadow!==!0&&this.type===cs&&M(z,_),z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(U,S,C)};function M(T,x){let _=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new At(s.x,s.y,{format:xi,type:En}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,_,u,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,_,h,v,null)}function E(T,x,_,U){let S=null,C=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=_.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=S.uuid,N=x.uuid,R=l[P];R===void 0&&(R={},l[P]=R);let H=R[N];H===void 0&&(H=S.clone(),R[N]=H,x.addEventListener("dispose",A)),S=H}if(S.visible=x.visible,S.wireframe=x.wireframe,U===cs?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:g[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=_}return S}function y(T,x,_,U,S,C){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===cs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let R=e.update(T),H=T.material;if(Array.isArray(H)){let q=R.groups;for(let z=0,$=q.length;z<$;z++){let D=q[z],Q=H[D.materialIndex];if(Q&&Q.visible){let B=E(T,Q,U,C);T.onBeforeShadow(i,T,x,_,R,B,D),i.renderBufferDirect(_,null,R,B,T,D),T.onAfterShadow(i,T,x,_,R,B,D)}}}else if(H.visible){let q=E(T,H,U,C);T.onBeforeShadow(i,T,x,_,R,q,null),i.renderBufferDirect(_,null,R,q,T,null),T.onAfterShadow(i,T,x,_,R,q,null)}}let N=T.children;for(let R=0,H=N.length;R<H;R++)y(N[R],x,_,U,S,C)}function A(T){T.target.removeEventListener("dispose",A);for(let _ in l){let U=l[_],S=T.target.uuid;S in U&&(U[S].dispose(),delete U[S])}}}function kg(i,e){function t(){let I=!1,X=new ut,J=null,ce=new ut(0,0,0,0);return{setMask:function(ae){J!==ae&&!I&&(i.colorMask(ae,ae,ae,ae),J=ae)},setLocked:function(ae){I=ae},setClear:function(ae,he,xe,we,ue){ue===!0&&(ae*=we,he*=we,xe*=we),X.set(ae,he,xe,we),ce.equals(X)===!1&&(i.clearColor(ae,he,xe,we),ce.copy(X))},reset:function(){I=!1,J=null,ce.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,J=null,ce=null,ae=null;return{setReversed:function(he){if(X!==he){let xe=e.get("EXT_clip_control");he?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),X=he;let we=ae;ae=null,this.setClear(we)}},getReversed:function(){return X},setTest:function(he){he?fe(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(he){J!==he&&!I&&(i.depthMask(he),J=he)},setFunc:function(he){if(X&&(he=$c[he]),ce!==he){switch(he){case Nr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Br:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=he}},setLocked:function(he){I=he},setClear:function(he){ae!==he&&(ae=he,X&&(he=1-he),i.clearDepth(he))},reset:function(){I=!1,J=null,ce=null,ae=null,X=!1}}}function s(){let I=!1,X=null,J=null,ce=null,ae=null,he=null,xe=null,we=null,ue=null;return{setTest:function(Ee){I||(Ee?fe(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ee){X!==Ee&&!I&&(i.stencilMask(Ee),X=Ee)},setFunc:function(Ee,Fe,_e){(J!==Ee||ce!==Fe||ae!==_e)&&(i.stencilFunc(Ee,Fe,_e),J=Ee,ce=Fe,ae=_e)},setOp:function(Ee,Fe,_e){(he!==Ee||xe!==Fe||we!==_e)&&(i.stencilOp(Ee,Fe,_e),he=Ee,xe=Fe,we=_e)},setLocked:function(Ee){I=Ee},setClear:function(Ee){ue!==Ee&&(i.clearStencil(Ee),ue=Ee)},reset:function(){I=!1,X=null,J=null,ce=null,ae=null,he=null,xe=null,we=null,ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},g={},u={},h=new WeakMap,m=[],v=null,f=!1,p=null,M=null,E=null,y=null,A=null,T=null,x=null,_=new Ze(0,0,0),U=0,S=!1,C=null,P=null,N=null,R=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=$>=2);let Q=null,B={},ne=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Y=new ut().fromArray(ne),oe=new ut().fromArray(se);function de(I,X,J,ce){let ae=new Uint8Array(4),he=i.createTexture();i.bindTexture(I,he),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<J;xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(X+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return he}let pe={};pe[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ts),zt(!1),$e(Uo),fe(i.CULL_FACE),ct(Ri);function fe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Oe(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function it(I,X){return u[I]!==X?(i.bindFramebuffer(I,X),u[I]=X,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=X),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Ce(I,X){let J=m,ce=!1;if(I){J=h.get(X),J===void 0&&(J=[],h.set(X,J));let ae=I.textures;if(J.length!==ae.length||J[0]!==i.COLOR_ATTACHMENT0){for(let he=0,xe=ae.length;he<xe;he++)J[he]=i.COLOR_ATTACHMENT0+he;J.length=ae.length,ce=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ce=!0);ce&&i.drawBuffers(J)}function Ge(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let lt={[Pi]:i.FUNC_ADD,[gc]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};lt[vc]=i.MIN,lt[_c]=i.MAX;let Le={[yc]:i.ZERO,[Mc]:i.ONE,[Sc]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ac]:i.DST_COLOR,[wc]:i.DST_ALPHA,[bc]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Ec]:i.ONE_MINUS_DST_COLOR,[Tc]:i.ONE_MINUS_DST_ALPHA,[Rc]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Ic]:i.CONSTANT_ALPHA,[Lc]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(I,X,J,ce,ae,he,xe,we,ue,Ee){if(I===Ri){f===!0&&(Oe(i.BLEND),f=!1);return}if(f===!1&&(fe(i.BLEND),f=!0),I!==mc){if(I!==p||Ee!==S){if((M!==Pi||A!==Pi)&&(i.blendEquation(i.FUNC_ADD),M=Pi,A=Pi),Ee)switch(I){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I);break}else switch(I){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fo:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I);break}E=null,y=null,T=null,x=null,_.set(0,0,0),U=0,p=I,S=Ee}return}ae=ae||X,he=he||J,xe=xe||ce,(X!==M||ae!==A)&&(i.blendEquationSeparate(lt[X],lt[ae]),M=X,A=ae),(J!==E||ce!==y||he!==T||xe!==x)&&(i.blendFuncSeparate(Le[J],Le[ce],Le[he],Le[xe]),E=J,y=ce,T=he,x=xe),(we.equals(_)===!1||ue!==U)&&(i.blendColor(we.r,we.g,we.b,ue),_.copy(we),U=ue),p=I,S=!1}function gt(I,X){I.side===$t?Oe(i.CULL_FACE):fe(i.CULL_FACE);let J=I.side===nn;X&&(J=!J),zt(J),I.blending===hs&&I.transparent===!1?ct(Ri):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ce=I.stencilWrite;o.setTest(ce),ce&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function $e(I){I!==dc?(fe(i.CULL_FACE),I!==P&&(I===Uo?i.cullFace(i.BACK):I===fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),P=I}function rt(I){I!==N&&(z&&i.lineWidth(I),N=I)}function ft(I,X,J){I?(fe(i.POLYGON_OFFSET_FILL),(R!==X||H!==J)&&(R=X,H=J,a.getReversed()&&(X=-X,J=-J),i.polygonOffset(X,J))):Oe(i.POLYGON_OFFSET_FILL)}function Ht(I){I?fe(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function bt(I){I===void 0&&(I=i.TEXTURE0+q-1),Q!==I&&(i.activeTexture(I),Q=I)}function je(I,X,J){J===void 0&&(Q===null?J=i.TEXTURE0+q-1:J=Q);let ce=B[J];ce===void 0&&(ce={type:void 0,texture:void 0},B[J]=ce),(ce.type!==I||ce.texture!==X)&&(Q!==J&&(i.activeTexture(J),Q=J),i.bindTexture(I,X||pe[I]),ce.type=I,ce.texture=X)}function Z(){let I=B[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Qe(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Se(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Be(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function L(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function j(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function me(I){return g[I]!==void 0?g[I]:i.getParameter(I)}function le(I,X){g[I]!==X&&(i.pixelStorei(I,X),g[I]=X)}function ve(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function k(I){oe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),oe.copy(I))}function F(I,X){let J=l.get(X);J===void 0&&(J=new WeakMap,l.set(X,J));let ce=J.get(I);ce===void 0&&(ce=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,ce,ce),J.set(I,ce))}function G(I,X,J){let ae=l.get(X).get(I);c[ae]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,J),c[ae]=J)}function O(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},Q=null,B={},u={},c={},h=new WeakMap,m=[],v=null,f=!1,p=null,M=null,E=null,y=null,A=null,T=null,x=null,_=new Ze(0,0,0),U=0,S=!1,C=null,P=null,N=null,R=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Oe,bindFramebuffer:it,drawBuffers:Ce,useProgram:Ge,setBlending:ct,setMaterial:gt,setFlipSided:zt,setCullFace:$e,setLineWidth:rt,setPolygonOffset:ft,setScissorTest:Ht,activeTexture:bt,bindTexture:je,unbindTexture:Z,compressedTexImage2D:It,compressedTexImage3D:pt,texImage2D:b,texImage3D:j,pixelStorei:le,getParameter:me,updateUBOMapping:F,uniformBlockBinding:G,texStorage2D:Be,texStorage3D:L,texSubImage2D:Qe,texSubImage3D:Se,compressedTexSubImage2D:xt,compressedTexSubImage3D:Ne,scissor:ve,viewport:k,reset:O}}function Vg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,d=new WeakMap,g=new Set,u,h=new WeakMap,m=new Set,v=new FinalizationRegistry(L=>m.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,b){return f?new OffscreenCanvas(L,b):Ds("canvas")}function M(L,b,j){let me=1,le=Be(L);if((le.width>j||le.height>j)&&(me=j/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ve=Math.floor(me*le.width),k=Math.floor(me*le.height);u===void 0&&(u=p(ve,k));let F=b?p(ve,k):u;return F.width=ve,F.height=k,F.getContext("2d").drawImage(L,0,0,ve,k),ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+k+")."),F}else return"data"in L&&ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function E(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,b,j,me,le,ve=!1){if(L!==null){if(i[L]!==void 0)return i[L];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let k;me&&(k=e.get("EXT_texture_norm16"),k||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(j===i.FLOAT&&(F=i.R32F),j===i.HALF_FLOAT&&(F=i.R16F),j===i.UNSIGNED_BYTE&&(F=i.R8),j===i.UNSIGNED_SHORT&&k&&(F=k.R16_EXT),j===i.SHORT&&k&&(F=k.R16_SNORM_EXT)),b===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.R8UI),j===i.UNSIGNED_SHORT&&(F=i.R16UI),j===i.UNSIGNED_INT&&(F=i.R32UI),j===i.BYTE&&(F=i.R8I),j===i.SHORT&&(F=i.R16I),j===i.INT&&(F=i.R32I)),b===i.RG&&(j===i.FLOAT&&(F=i.RG32F),j===i.HALF_FLOAT&&(F=i.RG16F),j===i.UNSIGNED_BYTE&&(F=i.RG8),j===i.UNSIGNED_SHORT&&k&&(F=k.RG16_EXT),j===i.SHORT&&k&&(F=k.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RG8UI),j===i.UNSIGNED_SHORT&&(F=i.RG16UI),j===i.UNSIGNED_INT&&(F=i.RG32UI),j===i.BYTE&&(F=i.RG8I),j===i.SHORT&&(F=i.RG16I),j===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RGB8UI),j===i.UNSIGNED_SHORT&&(F=i.RGB16UI),j===i.UNSIGNED_INT&&(F=i.RGB32UI),j===i.BYTE&&(F=i.RGB8I),j===i.SHORT&&(F=i.RGB16I),j===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),j===i.UNSIGNED_INT&&(F=i.RGBA32UI),j===i.BYTE&&(F=i.RGBA8I),j===i.SHORT&&(F=i.RGBA16I),j===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(j===i.UNSIGNED_SHORT&&k&&(F=k.RGB16_EXT),j===i.SHORT&&k&&(F=k.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let G=ve?Is:tt.getTransfer(le);j===i.FLOAT&&(F=i.RGBA32F),j===i.HALF_FLOAT&&(F=i.RGBA16F),j===i.UNSIGNED_BYTE&&(F=G===mt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&k&&(F=k.RGBA16_EXT),j===i.SHORT&&k&&(F=k.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function x(L,b){let j;return L?b===null||b===Zt||b===Li?j=i.DEPTH24_STENCIL8:b===yn?j=i.DEPTH32F_STENCIL8:b===ds&&(j=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zt||b===Li?j=i.DEPTH_COMPONENT24:b===yn?j=i.DEPTH_COMPONENT32F:b===ds&&(j=i.DEPTH_COMPONENT16),j}function _(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tt&&L.minFilter!==yt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function U(L){let b=new WeakRef(L);n.get(L).__ref=b,m.add(b),v.register(L,b,b)}function S(L){let b=n.get(L).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function C(L){N(L.target)}function P(L){R(L.target)}function N(L){L.removeEventListener("dispose",C),S(L),q(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&g.delete(L)}function R(L){L.removeEventListener("dispose",P),S(L),$(L)}function H(){for(let L of m){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):N(b))}m.clear(),g.clear()}function q(L){let b=n.get(L);if(b.__webglInit===void 0)return;let j=L.source,me=h.get(j);if(me){let le=me[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&z(L),Object.keys(me).length===0&&h.delete(j)}n.remove(L)}function z(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let j=L.source,me=h.get(j);delete me[b.__cacheKey],a.memory.textures--}function $(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&N(j),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ve=0;ve<b.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)i.deleteFramebuffer(b.__webglFramebuffer[le]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let me=L.textures;for(let le=0,ve=me.length;le<ve;le++){let k=n.get(me[le]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(me[le])}n.remove(L)}let D=0;function Q(){D=0}function B(){return D}function ne(L){D=L}function se(){let L=D;return L>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function Y(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function oe(L,b){let j=n.get(L);if(L.isVideoTexture&&xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let me=L.image;if(me===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(j,L,b);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+b)}function de(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){gt(j,L,b);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+b)}function pe(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){gt(j,L,b);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+b)}function fe(L,b){let j=n.get(L);if(L.version>0&&j.__version!==L.version){zt(j,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+b)}let Oe={[ci]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},it={[Tt]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},Ce={[zc]:i.NEVER,[sl]:i.ALWAYS,[kc]:i.LESS,[nl]:i.LEQUAL,[Vc]:i.EQUAL,[il]:i.GEQUAL,[Gc]:i.GREATER,[Hc]:i.NOTEQUAL};function Ge(L,b){if(b.type===yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===yt||b.magFilter===ua||b.magFilter===qs||b.magFilter===sn||b.minFilter===yt||b.minFilter===ua||b.minFilter===qs||b.minFilter===sn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Oe[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Oe[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Oe[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==qs&&b.minFilter!==sn||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(L,b){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C),U(b));let me=b.source,le=h.get(me);le===void 0&&(le={},h.set(me,le));let ve=Y(b);if(ve!==L.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),le[ve].usedTimes++;let k=le[L.__cacheKey];k!==void 0&&(le[L.__cacheKey].usedTimes--,k.usedTimes===0&&z(b)),L.__cacheKey=ve,L.__webglTexture=le[ve].texture}return j}function Le(L,b,j){return Math.floor(Math.floor(L/j)/b)}function ct(L,b,j,me){let ve=L.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,j,me,b.data);else{ve.sort((I,X)=>I.start-X.start);let k=0;for(let I=1;I<ve.length;I++){let X=ve[k],J=ve[I],ce=X.start+X.count,ae=Le(J.start,b.width,4),he=Le(X.start,b.width,4);J.start<=ce+1&&ae===he&&Le(J.start+J.count-1,b.width,4)===ae?X.count=Math.max(X.count,J.start+J.count-X.start):(++k,ve[k]=J)}ve.length=k+1;let F=t.getParameter(i.UNPACK_ROW_LENGTH),G=t.getParameter(i.UNPACK_SKIP_PIXELS),O=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,X=ve.length;I<X;I++){let J=ve[I],ce=Math.floor(J.start/4),ae=Math.ceil(J.count/4),he=ce%b.width,xe=Math.floor(ce/b.width),we=ae,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,he,xe,we,ue,j,me,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,F),t.pixelStorei(i.UNPACK_SKIP_PIXELS,G),t.pixelStorei(i.UNPACK_SKIP_ROWS,O)}}function gt(L,b,j){let me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(me=i.TEXTURE_3D);let le=lt(L,b),ve=b.source;t.bindTexture(me,L.__webglTexture,i.TEXTURE0+j);let k=n.get(ve);if(ve.version!==k.__version||le===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=tt.getPrimaries(tt.workingColorSpace),Ee=b.colorSpace===ei?null:tt.getPrimaries(b.colorSpace),Fe=b.colorSpace===ei||ue===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let G=M(b.image,!1,s.maxTextureSize);G=Ne(b,G);let O=r.convert(b.format,b.colorSpace),I=r.convert(b.type),X=T(b.internalFormat,O,I,b.normalized,b.colorSpace,b.isVideoTexture);Ge(me,b);let J,ce=b.mipmaps,ae=b.isVideoTexture!==!0,he=k.__version===void 0||le===!0,xe=ve.dataReady,we=_(b,G);if(b.isDepthTexture)X=x(b.format===jn,b.type),he&&(ae?t.texStorage2D(i.TEXTURE_2D,1,X,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,X,G.width,G.height,0,O,I,null));else if(b.isDataTexture)if(ce.length>0){ae&&he&&t.texStorage2D(i.TEXTURE_2D,we,X,ce[0].width,ce[0].height);for(let ue=0,Ee=ce.length;ue<Ee;ue++)J=ce[ue],ae?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,O,I,J.data):t.texImage2D(i.TEXTURE_2D,ue,X,J.width,J.height,0,O,I,J.data);b.generateMipmaps=!1}else ae?(he&&t.texStorage2D(i.TEXTURE_2D,we,X,G.width,G.height),xe&&ct(b,G,O,I)):t.texImage2D(i.TEXTURE_2D,0,X,G.width,G.height,0,O,I,G.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,X,ce[0].width,ce[0].height,G.depth);for(let ue=0,Ee=ce.length;ue<Ee;ue++)if(J=ce[ue],b.format!==rn)if(O!==null)if(ae){if(xe)if(b.layerUpdates.size>0){let Fe=pl(J.width,J.height,b.format,b.type);for(let _e of b.layerUpdates){let Ke=J.data.subarray(_e*Fe/J.data.BYTES_PER_ELEMENT,(_e+1)*Fe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,_e,J.width,J.height,1,O,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,G.depth,O,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,X,J.width,J.height,G.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,G.depth,O,I,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,X,J.width,J.height,G.depth,0,O,I,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(i.TEXTURE_2D,we,X,ce[0].width,ce[0].height);for(let ue=0,Ee=ce.length;ue<Ee;ue++)J=ce[ue],b.format!==rn?O!==null?ae?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,O,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,X,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,O,I,J.data):t.texImage2D(i.TEXTURE_2D,ue,X,J.width,J.height,0,O,I,J.data)}else if(b.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,X,G.width,G.height,G.depth),xe)if(b.layerUpdates.size>0){let ue=pl(G.width,G.height,b.format,b.type);for(let Ee of b.layerUpdates){let Fe=G.data.subarray(Ee*ue/G.data.BYTES_PER_ELEMENT,(Ee+1)*ue/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,G.width,G.height,1,O,I,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,O,I,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,G.width,G.height,G.depth,0,O,I,G.data);else if(b.isData3DTexture)ae?(he&&t.texStorage3D(i.TEXTURE_3D,we,X,G.width,G.height,G.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,O,I,G.data)):t.texImage3D(i.TEXTURE_3D,0,X,G.width,G.height,G.depth,0,O,I,G.data);else if(b.isFramebufferTexture){if(he)if(ae)t.texStorage2D(i.TEXTURE_2D,we,X,G.width,G.height);else{let ue=G.width,Ee=G.height;for(let Fe=0;Fe<we;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,X,ue,Ee,0,O,I,null),ue>>=1,Ee>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),G.parentNode!==ue){ue.appendChild(G),g.add(b),ue.onpaint=Ee=>{let Fe=Ee.changedElements;for(let _e of g)Fe.includes(_e.image)&&(_e.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,G);else{let Fe=i.RGBA,_e=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,_e,Ke,G)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ae&&he){let ue=Be(ce[0]);t.texStorage2D(i.TEXTURE_2D,we,X,ue.width,ue.height)}for(let ue=0,Ee=ce.length;ue<Ee;ue++)J=ce[ue],ae?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,O,I,J):t.texImage2D(i.TEXTURE_2D,ue,X,O,I,J);b.generateMipmaps=!1}else if(ae){if(he){let ue=Be(G);t.texStorage2D(i.TEXTURE_2D,we,X,ue.width,ue.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,O,I,G)}else t.texImage2D(i.TEXTURE_2D,0,X,O,I,G);E(b)&&b.mipmapsAutoUpdate===!0&&y(me),k.__version=ve.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function zt(L,b,j){if(b.image.length!==6)return;let me=lt(L,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let ve=n.get(le);if(le.version!==ve.__version||me===!0){t.activeTexture(i.TEXTURE0+j);let k=tt.getPrimaries(tt.workingColorSpace),F=b.colorSpace===ei?null:tt.getPrimaries(b.colorSpace),G=b.colorSpace===ei||k===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let O=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,X=[];for(let _e=0;_e<6;_e++)!O&&!I?X[_e]=M(b.image[_e],!0,s.maxCubemapSize):X[_e]=I?b.image[_e].image:b.image[_e],X[_e]=Ne(b,X[_e]);let J=X[0],ce=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),he=T(b.internalFormat,ce,ae,b.normalized,b.colorSpace),xe=b.isVideoTexture!==!0,we=ve.__version===void 0||me===!0,ue=le.dataReady,Ee=_(b,J);Ge(i.TEXTURE_CUBE_MAP,b);let Fe;if(b.isDepthTexture){if(he=x(b.format===jn,b.type),we)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,J.width,J.height,0,ce,ae,null)}else if(O){xe&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,he,J.width,J.height);for(let _e=0;_e<6;_e++){Fe=X[_e].mipmaps;for(let Ke=0;Ke<Fe.length;Ke++){let He=Fe[Ke];b.format!==rn?ce!==null?xe?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,He.width,He.height,ce,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,he,He.width,He.height,0,He.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,He.width,He.height,ce,ae,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,he,He.width,He.height,0,ce,ae,He.data)}}}else{if(Fe=b.mipmaps,xe&&we){Fe.length>0&&Ee++;let _e=Be(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(I){xe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,X[_e].width,X[_e].height,ce,ae,X[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,X[_e].width,X[_e].height,0,ce,ae,X[_e].data);for(let Ke=0;Ke<Fe.length;Ke++){let st=Fe[Ke].image[_e].image;xe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,st.width,st.height,ce,ae,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,he,st.width,st.height,0,ce,ae,st.data)}}else{xe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ce,ae,X[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,ce,ae,X[_e]);for(let Ke=0;Ke<Fe.length;Ke++){let He=Fe[Ke];xe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,ce,ae,He.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,he,ce,ae,He.image[_e])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ve.__version=le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function $e(L,b,j,me,le,ve){let k=r.convert(j.format,j.colorSpace),F=r.convert(j.type),G=T(j.internalFormat,k,F,j.normalized,j.colorSpace),O=n.get(b),I=n.get(j);if(I.__renderTarget=b,!O.__hasExternalTextures){let X=Math.max(1,b.width>>ve),J=Math.max(1,b.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,G,X,J,b.depth,0,k,F,null):t.texImage2D(le,ve,G,X,J,0,k,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,le,I.__webglTexture,0,Qe(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,le,I.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,b,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let me=b.depthTexture,le=me&&me.isDepthTexture?me.type:null,ve=x(b.stencilBuffer,le),k=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(b),ve,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,L)}else{let me=b.textures;for(let le=0;le<me.length;le++){let ve=me[le],k=r.convert(ve.format,ve.colorSpace),F=r.convert(ve.type),G=T(ve.internalFormat,k,F,ve.normalized,ve.colorSpace);Se(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(b),G,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(b),G,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,G,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(L,b,j){let me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(b.depthTexture);le.__renderTarget=b;let ve=me?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),me?fe(b.depthTexture,0):oe(b.depthTexture,0);let k=le.__webglTexture,F=Qe(b),G=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,O=b.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===$n)Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,G,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,O,G,k,0);else if(b.depthTexture.format===jn)Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,G,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,O,G,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){let b=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let me=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),me){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=me}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(j)for(let me=0;me<6;me++)ft(b.__webglFramebuffer[me],L,me);else L.texture.mipmaps.length>0?ft(b.__webglFramebuffer[0],L,0):ft(b.__webglFramebuffer,L,0);else if(j){b.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[me]),b.__webglDepthbuffer[me]===void 0)b.__webglDepthbuffer[me]=i.createRenderbuffer(),rt(b.__webglDepthbuffer[me],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),rt(b.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(L,b,j){let me=n.get(L);b!==void 0&&$e(me.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ht(L)}function je(L){let b=L.texture,j=n.get(L),me=n.get(b);L.addEventListener("dispose",P),U(L);let le=L.textures,ve=L.isWebGLCubeRenderTarget===!0,k=le.length>1;if(k||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=b.version,a.memory.textures++),ve){j.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){j.__webglFramebuffer[F]=[];for(let G=0;G<b.mipmaps.length;G++)j.__webglFramebuffer[F][G]=i.createFramebuffer()}else j.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){j.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)j.__webglFramebuffer[F]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(k)for(let F=0,G=le.length;F<G;F++){let O=n.get(le[F]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Se(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let F=0;F<le.length;F++){let G=le[F];j.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[F]);let O=r.convert(G.format,G.colorSpace),I=r.convert(G.type),X=T(G.internalFormat,O,I,G.normalized,G.colorSpace,L.isXRRenderTarget===!0),J=Qe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,X,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,j.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let G=0;G<b.mipmaps.length;G++)$e(j.__webglFramebuffer[F][G],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,G);else $e(j.__webglFramebuffer[F],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(k){for(let F=0,G=le.length;F<G;F++){let O=le[F],I=n.get(O),X=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(X=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,I.__webglTexture),Ge(X,O),$e(j.__webglFramebuffer,L,O,i.COLOR_ATTACHMENT0+F,X,0),E(O)&&y(X)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,me.__webglTexture),Ge(F,b),b.mipmaps.length>0)for(let G=0;G<b.mipmaps.length;G++)$e(j.__webglFramebuffer[G],L,b,i.COLOR_ATTACHMENT0,F,G);else $e(j.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,F,0);E(b)?y(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ht(L)}function Z(L){let b=L.textures;for(let j=0,me=b.length;j<me;j++){let le=b[j];if(E(le)&&le.mipmapsAutoUpdate===!0){let ve=A(L),k=n.get(le).__webglTexture;t.bindTexture(ve,k),y(ve),t.unbindTexture()}}}let It=[];function pt(L){if(L.samples>0){if(Se(L)===!1){let b=L.textures,j=L.width,me=L.height,le=i.COLOR_BUFFER_BIT,ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(L),F=b.length>1;if(F)for(let O=0;O<b.length;O++)t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let O=0;O<b.length;O++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[O]);let I=n.get(b[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,j,me,0,0,j,me,le,i.NEAREST),c===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+O),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&It.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let O=0;O<b.length;O++){t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,k.__webglColorRenderbuffer[O]);let I=n.get(b[O]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Qe(L){return Math.min(s.maxSamples,L.samples)}function Se(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(L){let b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function Ne(L,b){let j=L.colorSpace,me=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Ps&&j!==ei&&(tt.getTransfer(j)===mt?(me!==rn||le!==pn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",j)),b}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=Q,this.getTextureUnits=B,this.setTextureUnits=ne,this.setTexture2D=oe,this.setTexture2DArray=de,this.setTexture3D=pe,this.setTextureCube=fe,this.rebindTextures=bt,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=Se,this.dispose=H}function Gg(i,e){function t(n,s=ei){let r,a=tt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zo)return i.BYTE;if(n===Jo)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===Zt)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Qo)return i.ALPHA;if(n===el)return i.RGB;if(n===rn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Qn)return i.RED;if(n===ma)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===ga)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===Ys||n===$s||n===Zs||n===Js)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===_a||n===ya||n===Ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===ba||n===wa||n===Ta||n===Aa||n===Ks||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===ba)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ta)return r.COMPRESSED_R11_EAC;if(n===Aa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ks)return r.COMPRESSED_RG11_EAC;if(n===Ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Ha||n===Wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xa||n===qa||n===js||n===Ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:Hg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,g=null,u=null,h=null,m=null,v=typeof XRWebGLBinding<"u",f=new bl,p={},M=t.getContextAttributes(),E=null,y=null,A=[],T=[],x=new We,_=null,U=null,S=new Vt;S.viewport=new ut;let C=new Vt;C.viewport=new ut;let P=[S,C],N=new la,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=A[Y];return oe===void 0&&(oe=new as,A[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=A[Y];return oe===void 0&&(oe=new as,A[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=A[Y];return oe===void 0&&(oe=new as,A[Y]=oe),oe.getHandSpace()};function q(Y){let oe=T.indexOf(Y.inputSource);if(oe===-1)return;let de=A[oe];de!==void 0&&(de.update(Y.inputSource,Y.frame,l||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<A.length;Y++){let oe=T[Y];oe!==null&&(T[Y]=null,A[Y].disconnect(oe))}R=null,H=null,f.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(E),h=null,u=null,g=null,s=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return g===null&&v&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,pe=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?jn:$n,pe=M.stencil?Li:Zt);let Oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new At(u.textureWidth,u.textureHeight,{format:rn,type:pn,depthTexture:new ln(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new At(h.framebufferWidth,h.framebufferHeight,{format:rn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function $(Y){for(let oe=0;oe<Y.removed.length;oe++){let de=Y.removed[oe],pe=T.indexOf(de);pe>=0&&(T[pe]=null,A[pe].disconnect(de))}for(let oe=0;oe<Y.added.length;oe++){let de=Y.added[oe],pe=T.indexOf(de);if(pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=T.length){T.push(de),pe=Oe;break}else if(T[Oe]===null){T[Oe]=de,pe=Oe;break}if(pe===-1)break}let fe=A[pe];fe&&fe.connect(de)}}function D(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,de=Y.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(de=f.depthFar)),N.near=C.near=S.near=oe,N.far=C.far=S.far=de,(R!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let pe=Y.parent,fe=N.cameras;D(N,pe);for(let Oe=0;Oe<fe.length;Oe++)D(fe[Oe],pe);N.projectionMatrix.copy(S.projectionMatrix),N.projectionMatrixInverse.copy(S.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,N,pe)};function Q(Y,oe,de){de===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let B=null;function ne(Y,oe){if(d=oe.getViewerPose(l||a),m=oe,d!==null){let de=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let pe=!1;de.length!==N.cameras.length&&(N.cameras.length=0,pe=!0);for(let Ce=0;Ce<de.length;Ce++){let Ge=de[Ce],lt=null;if(h!==null)lt=h.getViewport(Ge);else{let ct=g.getViewSubImage(u,Ge);lt=ct.viewport,Ce===0&&(e.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(y))}let Le=P[Ce];Le===void 0&&(Le=new Vt,Le.layers.enable(Ce),Le.viewport=new ut,P[Ce]=Le),Le.matrix.fromArray(Ge.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ge.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(lt.x,lt.y,lt.width,lt.height),Ce===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),pe===!0&&N.cameras.push(Le)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){g=n.getBinding();let Ce=g.getDepthInformation(de[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),g=n.getBinding();for(let Ce=0;Ce<de.length;Ce++){let Ge=de[Ce].camera;if(Ge){let lt=p[Ge];lt||(lt=new ks,p[Ge]=lt);let Le=g.getCameraImage(Ge);lt.sourceTexture=Le}}}}for(let de=0;de<A.length;de++){let pe=T[de],fe=A[de];pe!==null&&fe!==void 0&&fe.update(pe,oe,l||a)}B&&B(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let se=new Sh;se.setAnimationLoop(ne),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},Xg=new Xe,Lh=new Ve;Lh.set(-1,0,0,0,1,0,0,0,1);function qg(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,ul(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),g(f,p)):p.isMeshPhongMaterial?(r(f,p),d(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&h(f,p,y)):p.isMeshMatcapMaterial?(r(f,p),m(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),v(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,M,E):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===nn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===nn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,y=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Lh),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,M,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=E*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function d(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function g(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function h(f,p,M){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let M=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,e,t,n){let s={},r={};function a(M,E){let y=E.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,E){let y=s[M.id];y===void 0&&(m(M),y=c(M),s[M.id]=y,M.addEventListener("dispose",f));let A=E.program;n.updateUBOMapping(M,A);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let E=i.createBuffer(),y=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(M){let E=s[M.id],y=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=y.length;T<x;T++){let _=y[T];if(Array.isArray(_))for(let U=0,S=_.length;U<S;U++)d(_[U],T,U,A);else d(_,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,y,A){if(u(M,E,y,A)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let _=0;for(let U=0;U<x.length;U++){let S=x[U],C=v(S,!0);g(S,M.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function g(M,E,y){typeof M=="number"||typeof M=="boolean"?E[y]=M:M.isMatrix3?(E[y]=M.elements[0],E[y+1]=M.elements[1],E[y+2]=M.elements[2],E[y+3]=0,E[y+4]=M.elements[3],E[y+5]=M.elements[4],E[y+6]=M.elements[5],E[y+7]=0,E[y+8]=M.elements[6],E[y+9]=M.elements[7],E[y+10]=M.elements[8],E[y+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-y),y):M.toArray(E,y)}function u(M,E,y,A){let T=M.value,x=E+"_"+y;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let _=A[x],U=!1;for(let S=0;S<T.length;S++)h(T[S],_,S)===!0&&(U=!0);return U}return h(T,A,x)}function h(M,E,y){if(E[y]===void 0)return typeof M=="number"||typeof M=="boolean"?E[y]=M:ArrayBuffer.isView(M)?E[y]=M.slice():E[y]=M.clone(),!0;{let A=E[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let E=M.uniforms,y=0,A=16;for(let x=0,_=E.length;x<_;x++){let U=Array.isArray(E[x])?E[x]:[E[x]];for(let S=0,C=U.length;S<C;S++){let P=U[S],N=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(E[x])||Array.isArray(P.value),H=y;for(let z=0,$=N.length;z<$;z++){let D=N[z],Q=v(D,R),B=y%A,ne=B%Q.boundary,se=B+ne;y+=ne,se!==0&&A-se<Q.storage&&(y+=A-se),z===0&&(H=y),y+=Q.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((y-H)/Float32Array.BYTES_PER_ELEMENT),P.__offset=H}}let T=y%A;return T>0&&(y+=A-T),M.__size=y,M.__cache={},this}function v(M,E){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(M){let E=M.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function Zg(){return Bn===null&&(Bn=new Ei($g,16,16,xi,En),Bn.name="DFG_LUT",Bn.minFilter=yt,Bn.magFilter=yt,Bn.wrapS=xn,Bn.wrapT=xn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Ka=class{constructor(e={}){let{canvas:t=Xc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:h=pn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=h,f=new Set([xa,ga,ma]),p=new Set([pn,Zt,ds,Li,fa,pa]),M=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],_=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,P=null,N=null,R=null,H=null;this._outputColorSpace=en;let q=0,z=0,$=null,D=-1,Q=null,B=new ut,ne=new ut,se=null,Y=new Ze(0),oe=0,de=t.width,pe=t.height,fe=1,Oe=null,it=null,Ce=new ut(0,0,de,pe),Ge=new ut(0,0,de,pe),lt=!1,Le=new Jn,ct=new Yr,gt=!1,zt=!1,$e=new Xe,rt=new K,ft=new ut,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function je(){return $===null?fe:1}let Z=n;function It(w,V){return t.getContext(w,V)}let pt,Qe,Se,xt,Ne,Be,L,b,j,me,le,ve,k,F,G,O,I,X,J,ce,ae,he,xe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Z===null){let V="webgl2";if(Z=It(V,w),Z===null)throw It(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(w){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke("WebGLRenderer: "+w.message),w}function we(){pt=new am(Z),pt.init(),ae=new Gg(Z,pt),Qe=new Zp(Z,pt,e,ae),Se=new kg(Z,pt),Qe.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),R=Z.createFramebuffer(),H=Z.createFramebuffer(),xt=new cm(Z),Ne=new Ag,Be=new Vg(Z,pt,Se,Ne,Qe,ae,xt),L=new rm(S),b=new hd(Z),he=new Yp(Z,b),j=new om(Z,b,xt,he),me=new um(Z,j,b,he,xt),X=new hm(Z,Qe,Be),G=new Jp(Ne),le=new Tg(S,L,pt,Qe,he,G),ve=new qg(S,Ne),k=new Cg,F=new Ng(pt),I=new qp(S,L,Se,me,m,c),O=new zg(S,me,Qe),xe=new Yg(Z,xt,Qe,Se),J=new $p(Z,pt,xt),ce=new lm(Z,pt,xt),xt.programs=le.programs,S.capabilities=Qe,S.extensions=pt,S.properties=Ne,S.renderLists=k,S.shadowMap=O,S.state=Se,S.info=xt}v!==pn&&(U=new fm(v,t.width,t.height,o,s,r));let ue=new wl(S,Z);this.xr=ue,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w!==void 0&&(fe=w,this.setSize(de,pe,!1))},this.getSize=function(w){return w.set(de,pe)},this.setSize=function(w,V,ie=!0){if(ue.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}de=w,pe=V,t.width=Math.floor(w*fe),t.height=Math.floor(V*fe),ie===!0&&(t.style.width=w+"px",t.style.height=V+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(de*fe,pe*fe).floor()},this.setDrawingBufferSize=function(w,V,ie){de=w,pe=V,fe=ie,t.width=Math.floor(w*ie),t.height=Math.floor(V*ie),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(v===pn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(B)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,V,ie,ee){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,V,ie,ee),Se.viewport(B.copy(Ce).multiplyScalar(je()).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,V,ie,ee){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,V,ie,ee),Se.scissor(ne.copy(Ge).multiplyScalar(je()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){Se.setScissorTest(lt=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,ie=!0){let ee=0;if(w){let te=!1;if($!==null){let Me=$.texture.format;te=f.has(Me)}if(te){let Me=$.texture.type,Ae=p.has(Me),ye=I.getClearColor(),be=I.getClearAlpha(),Re=ye.r,Ue=ye.g,Ye=ye.b;Ae?(M[0]=Re,M[1]=Ue,M[2]=Ye,M[3]=be,Z.clearBufferuiv(Z.COLOR,0,M)):(E[0]=Re,E[1]=Ue,E[2]=Ye,E[3]=be,Z.clearBufferiv(Z.COLOR,0,E))}else ee|=Z.COLOR_BUFFER_BIT}V&&(ee|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),I.dispose(),k.dispose(),F.dispose(),Be.dispose(),Ne.dispose(),L.dispose(),me.dispose(),j.dispose(),he.dispose(),xe.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",re),ue.removeEventListener("sessionend",ge),De.stop()};function Ee(w){w.preventDefault(),ol("WebGLRenderer: Context Lost."),C=!0}function Fe(){ol("WebGLRenderer: Context Restored."),C=!1;let w=xt.autoReset,V=O.enabled,ie=O.autoUpdate,ee=O.needsUpdate,te=O.type;we(),xt.autoReset=w,O.enabled=V,O.autoUpdate=ie,O.needsUpdate=ee,O.type=te}function _e(w){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let V=w.target;V.removeEventListener("dispose",Ke),He(V)}function He(w){st(w),Ne.remove(w)}function st(w){let V=Ne.get(w).programs;V!==void 0&&(V.forEach(function(ie){le.releaseProgram(ie)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,ie,ee,te,Me){V===null&&(V=Ht);let Ae=te.isMesh&&te.matrixWorld.determinantAffine()<0,ye=ao(w,V,ie,ee,te);Se.setMaterial(ee,Ae);let be=ie.index,Re=1;if(ee.wireframe===!0){if(be=j.getWireframeAttribute(ie),be===void 0)return;Re=2}let Ue=ie.drawRange,Ye=ie.attributes.position,Pe=Ue.start*Re,et=(Ue.start+Ue.count)*Re;Me!==null&&(Pe=Math.max(Pe,Me.start*Re),et=Math.min(et,(Me.start+Me.count)*Re)),be!==null?(Pe=Math.max(Pe,0),et=Math.min(et,be.count)):Ye!=null&&(Pe=Math.max(Pe,0),et=Math.min(et,Ye.count));let Ct=et-Pe;if(Ct<0||Ct===1/0)return;he.setup(te,ee,ye,ie,be);let Mt,_t=J;if(be!==null&&(Mt=b.get(be),_t=ce,_t.setIndex(Mt)),te.isMesh)ee.wireframe===!0?(Se.setLineWidth(ee.wireframeLinewidth*je()),_t.setMode(Z.LINES)):_t.setMode(Z.TRIANGLES);else if(te.isLine){let Wt=ee.linewidth;Wt===void 0&&(Wt=1),Se.setLineWidth(Wt*je()),te.isLineSegments?_t.setMode(Z.LINES):te.isLineLoop?_t.setMode(Z.LINE_LOOP):_t.setMode(Z.LINE_STRIP)}else te.isPoints?_t.setMode(Z.POINTS):te.isSprite&&_t.setMode(Z.TRIANGLES);if(te.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Wt=te._multiDrawStarts,Ie=te._multiDrawCounts,Qt=te._multiDrawCount,dt=be?b.get(be).bytesPerElement:1,yi=Ne.get(ee).currentProgram.getUniforms();for(let Xt=0;Xt<Qt;Xt++)yi.setValue(Z,"_gl_DrawID",Xt),_t.render(Wt[Xt]/dt,Ie[Xt])}else if(te.isInstancedMesh)_t.renderInstances(Pe,Ct,te.count);else if(ie.isInstancedBufferGeometry){let Wt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ie=Math.min(ie.instanceCount,Wt);_t.renderInstances(Pe,Ct,Ie)}else _t.render(Pe,Ct)};function Kt(w,V,ie,ee){P!==null&&w.isNodeMaterial&&P.setObject(ee,w),gt===!0&&G.setState(w,ie,!1),w.transparent===!0&&w.side===$t&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Pn(w,V,ee),w.side=gi,w.needsUpdate=!0,Pn(w,V,ee),w.side=$t):Pn(w,V,ee)}this.compile=function(w,V,ie=null){ie===null&&(ie=w),P!==null&&P.renderStart(w,V,ie),T=F.get(ie),T.init(V),_.push(T),ie.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),w!==ie&&w.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),zt=this.localClippingEnabled,gt=G.init(this.clippingPlanes,zt),gt===!0&&G.setGlobalState(this.clippingPlanes,V),P!==null&&O.render(T.state.shadowsArray,ie,V);let ee=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Me=te.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){let ye=Me[Ae];Kt(ye,ie,V,te),ee.add(ye)}else Kt(Me,ie,V,te),ee.add(Me)}),T=_.pop(),P!==null&&P.renderEnd(),ee},this.compileAsync=function(w,V,ie=null){let ee=this.compile(w,V,ie);return new Promise(te=>{function Me(){if(ee.forEach(function(Ae){let be=Ne.get(Ae).currentProgram;(be===void 0||be.isReady())&&ee.delete(Ae)}),ee.size===0){te(w);return}setTimeout(Me,10)}pt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Rn=null;function W(w){Rn&&Rn(w)}function re(){De.stop()}function ge(){De.start()}let De=new Sh;De.setAnimationLoop(W),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(w){Rn=w,ue.setAnimationLoop(w),w===null?De.stop():De.start()},ue.addEventListener("sessionstart",re),ue.addEventListener("sessionend",ge),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(w,V);let ie=ue.enabled===!0&&ue.isPresenting===!0,ee=U!==null&&($===null||ie)&&U.begin(S,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,V,$),T=F.get(w,_.length),T.init(V),T.state.textureUnits=Be.getTextureUnits(),_.push(T),$e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ct.setFromArrayCamera(V):Le.setFromProjectionMatrix($e,vn,V.reversedDepth),zt=this.localClippingEnabled,gt=G.init(this.clippingPlanes,zt),A=k.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ae=S.xr.getDepthSensingMesh();Ae!==null&&qe(Ae,V,-1/0,S.sortObjects)}qe(w,V,0,S.sortObjects),A.finish(),P!==null&&P.updateLights(T.state.lightsArray),S.sortObjects===!0&&A.sort(Oe,it),bt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,bt&&I.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),gt===!0&&G.beginShadows();let te=T.state.shadowsArray;if(O.render(te,w,V),gt===!0&&G.endShadows(),(ee&&U.hasRenderPass())===!1){let Ae=A.opaque,ye=A.transmissive;if(T.setupLights(),V.isArrayCamera){let be=V.cameras;if(ye.length>0)for(let Re=0,Ue=be.length;Re<Ue;Re++){let Ye=be[Re];vt(Ae,ye,w,Ye)}bt&&I.render(w);for(let Re=0,Ue=be.length;Re<Ue;Re++){let Ye=be[Re];ht(A,w,Ye,Ye.viewport)}}else ye.length>0&&vt(Ae,ye,w,V),bt&&I.render(w),ht(A,w,V)}$!==null&&z===0&&(Be.updateMultisampleRenderTarget($),Be.updateRenderTargetMipmap($)),ee&&U.end(S),w.isScene===!0&&w.onAfterRender(S,w,V),he.resetDefaultState(),D=-1,Q=null,_.pop(),_.length>0?(T=_[_.length-1],Be.setTextureUnits(T.state.textureUnits),gt===!0&&G.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,P!==null&&P.renderEnd()};function qe(w,V,ie,ee){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ae=V.isArrayCamera?ct:Le;if(!w.frustumCulled||w.intersectsFrustum(Ae)){ee&&ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4($e);let ye=me.update(w),be=w.material;be.visible&&A.push(w,ye,be,ie,ft.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=V.isArrayCamera?ct:Le;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let ye=me.update(w),be=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ft.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ft.copy(ye.boundingSphere.center)),ft.applyMatrix4(w.matrixWorld).applyMatrix4($e)),Array.isArray(be)){let Re=ye.groups;for(let Ue=0,Ye=Re.length;Ue<Ye;Ue++){let Pe=Re[Ue],et=be[Pe.materialIndex];et&&et.visible&&A.push(w,ye,et,ie,ft.z,Pe,V)}}else be.visible&&A.push(w,ye,be,ie,ft.z,null,V)}}}let Me=w.children;for(let Ae=0,ye=Me.length;Ae<ye;Ae++)qe(Me[Ae],V,ie,ee)}function ht(w,V,ie,ee){let{opaque:te,transmissive:Me,transparent:Ae}=w;T.setupLightsView(ie),gt===!0&&G.setGlobalState(S.clippingPlanes,ie),ee&&Se.viewport(B.copy(ee)),te.length>0&&an(te,V,ie),Me.length>0&&an(Me,V,ie),Ae.length>0&&an(Ae,V,ie),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function vt(w,V,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){let Pe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new At(1,1,{generateMipmaps:!0,type:Pe?En:pn,minFilter:sn,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Me=T.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||B;Me.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);let ye=S.getRenderTarget(),be=S.getActiveCubeFace(),Re=S.getActiveMipmapLevel();S.setRenderTarget(Me),S.getClearColor(Y),oe=S.getClearAlpha(),oe<1&&S.setClearColor(16777215,.5),S.clear(),bt&&I.render(ie);let Ue=S.toneMapping;S.toneMapping=On;let Ye=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),gt===!0&&G.setGlobalState(S.clippingPlanes,ee),an(w,ie,ee),Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let et=0,Ct=V.length;et<Ct;et++){let Mt=V[et],{object:_t,geometry:Wt,material:Ie,group:Qt}=Mt;if(Ie.side===$t&&_t.layers.test(ee.layers)){let dt=Ie.side;Ie.side=nn,Ie.needsUpdate=!0,jt(_t,ie,ee,Wt,Ie,Qt),Ie.side=dt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me))}S.setRenderTarget(ye,be,Re),S.setClearColor(Y,oe),Ye!==void 0&&(ee.viewport=Ye),S.toneMapping=Ue}function an(w,V,ie){let ee=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Me=w.length;te<Me;te++){let Ae=w[te],{object:ye,geometry:be,group:Re}=Ae,Ue=Ae.material;Ue.allowOverride===!0&&ee!==null&&(Ue=ee),ye.layers.test(ie.layers)&&jt(ye,V,ie,be,Ue,Re)}}function jt(w,V,ie,ee,te,Me){P!==null&&te.isNodeMaterial&&P.setObject(w,te),w.onBeforeRender(S,V,ie,ee,te,Me),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(S,V,ie,ee,w,Me),te.transparent===!0&&te.side===$t&&te.forceSinglePass===!1?(te.side=nn,te.needsUpdate=!0,S.renderBufferDirect(ie,V,ee,te,w,Me),te.side=gi,te.needsUpdate=!0,S.renderBufferDirect(ie,V,ee,te,w,Me),te.side=$t):S.renderBufferDirect(ie,V,ee,te,w,Me),w.onAfterRender(S,V,ie,ee,te,Me)}function _i(w){let V=0;for(let ie of w)ie.texture!==null&&V++;return V}function Pn(w,V,ie){V.isScene!==!0&&(V=Ht);let ee=Ne.get(w),te=T.state.lights,Me=T.state.shadowsArray,Ae=te.state.version,ye=le.getParameters(w,te.state,Me,V,ie,T.state.lightProbeGridArray),be=le.getProgramCacheKey(ye),Re=ee.programs;ee.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let Ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ee.envMap=L.get(w.envMap||ee.environment,Ue),ee.envMapRotation=ee.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",Ke),Re=new Map,ee.programs=Re,ee.programVariants=new Map);let Ye=Re.get(be);if(Ye!==void 0){if(ee.currentProgram===Ye&&ee.lightsStateVersion===Ae)return zi(w,ye),Ye}else ye.uniforms=le.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,ie,ye),w.onBeforeCompile(ye,S),Ye=le.acquireProgram(ye,be),Re.set(be,Ye),ee.uniforms=ye.uniforms;let Pe=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=G.uniform),zi(w,ye),ee.needsLights=or(w),ee.lightsStateVersion=Ae,ee.needsLights&&(Pe.ambientLightColor.value=te.state.ambient,Pe.lightProbe.value=te.state.probe,Pe.sunLights.value=te.state.sun,Pe.sunLightShadows.value=te.state.sunShadow,Pe.directionalLights.value=te.state.directional,Pe.directionalLightShadows.value=te.state.directionalShadow,Pe.spotLights.value=te.state.spot,Pe.spotLightShadows.value=te.state.spotShadow,Pe.rectAreaLights.value=te.state.rectArea,Pe.ltc_1.value=te.state.rectAreaLTC1,Pe.ltc_2.value=te.state.rectAreaLTC2,Pe.pointLights.value=te.state.point,Pe.pointLightShadows.value=te.state.pointShadow,Pe.hemisphereLights.value=te.state.hemi,Pe.sunShadowMatrix.value=te.state.sunShadowMatrix,Pe.sunShadowCascade.value=te.state.sunShadowCascade,Pe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Pe.spotLightMatrix.value=te.state.spotLightMatrix,Pe.spotLightMap.value=te.state.spotLightMap,Pe.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=_i(T.state.lightProbeGridArray),ee.currentProgram=Ye,ee.uniformsList=null,Ye}function kn(w,V,ie,ee,te){let Me=Ne.get(w),Ae=Me.currentProgram.id+","+ee+","+te,ye=Me.programVariants.get(Ae);return ye===void 0?(ye=Pn(w,V,ie),Me.programVariants.set(Ae,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=ee,Me.toneMapping=te),ye}function mn(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function zi(w,V){let ie=Ne.get(w);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function ao(w,V,ie,ee,te){V.isScene!==!0&&(V=Ht),Be.resetTextureUnits();let Me=V.fog,Ae=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,ye=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tt.workingColorSpace,be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Re=L.get(ee.envMap||Ae,be),Ue=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ye=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Pe=!!ie.morphAttributes.position,et=!!ie.morphAttributes.normal,Ct=!!ie.morphAttributes.color,Mt=On;ee.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Mt=S.toneMapping);let _t=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Wt=_t!==void 0?_t.length:0,Ie=Ne.get(ee),Qt=T.state.lights;if(gt===!0&&(zt===!0||w!==Q)){let wt=w===Q&&ee.id===D;G.setState(ee,w,wt)}let dt=!1,yi=!1;ee.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Qt.state.version||te.isBatchedMesh&&Ie.batching===!1||!te.isBatchedMesh&&Ie.batching===!0||te.isBatchedMesh&&Ie.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ie.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ie.instancing===!1||!te.isInstancedMesh&&Ie.instancing===!0||te.isSkinnedMesh&&Ie.skinning===!1||!te.isSkinnedMesh&&Ie.skinning===!0||te.isInstancedMesh&&Ie.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ie.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ie.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ie.instancingMorph===!1&&te.morphTexture!==null||Ie.envMap!==Re||ee.fog===!0&&Ie.fog!==Me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==G.numPlanes||Ie.numIntersection!==G.numIntersection)||Ie.vertexAlphas!==Ue||Ie.vertexTangents!==Ye||Ie.morphTargets!==Pe||Ie.morphNormals!==et||Ie.morphColors!==Ct||Ie.morphTargetsCount!==Wt||Ie.numLightProbeGrids!==_i(T.state.lightProbeGridArray)?dt=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==Mt)&&(yi=!0):(dt=!0,Ie.__version=ee.version);let Xt=Ie.currentProgram;(dt===!0||yi===!0)&&(Xt=yi===!0?kn(ee,V,te,ye,Mt):Pn(ee,V,te),P&&ee.isNodeMaterial&&P.onUpdateProgram(ee,Xt,Ie));let lr=!1,ii=!1,Mi=!1,at=Xt.getUniforms(),kt=Ie.uniforms;if(Se.useProgram(Xt.program)&&(lr=!0,ii=!0,Mi=!0),ee.id!==D&&(D=ee.id,ii=!0),lr||Q!==w){Se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(Z,"projectionMatrix",w.projectionMatrix),at.setValue(Z,"viewMatrix",w.matrixWorldInverse);let Nt=at.map.cameraPosition;Nt!==void 0&&Nt.setValue(Z,rt.setFromMatrixPosition(w.matrixWorld)),Qe.logarithmicDepthBuffer&&at.setValue(Z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&at.setValue(Z,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,ii=!0,Mi=!0)}if(Ie.needsLights&&(Qt.state.sunShadowMap.length>0&&at.setValue(Z,"sunShadowMap",Qt.state.sunShadowMap,Be),Qt.state.directionalShadowMap.length>0&&at.setValue(Z,"directionalShadowMap",Qt.state.directionalShadowMap,Be),Qt.state.spotShadowMap.length>0&&at.setValue(Z,"spotShadowMap",Qt.state.spotShadowMap,Be),Qt.state.pointShadowMap.length>0&&at.setValue(Z,"pointShadowMap",Qt.state.pointShadowMap,Be)),te.isSkinnedMesh){at.setOptional(Z,te,"bindMatrix"),at.setOptional(Z,te,"bindMatrixInverse");let wt=te.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),at.setValue(Z,"boneTexture",wt.boneTexture,Be))}te.isBatchedMesh&&(at.setOptional(Z,te,"batchingTexture"),at.setValue(Z,"batchingTexture",te._matricesTexture,Be),at.setOptional(Z,te,"batchingIdTexture"),at.setValue(Z,"batchingIdTexture",te._indirectTexture,Be),at.setOptional(Z,te,"batchingColorTexture"),te._colorsTexture!==null&&at.setValue(Z,"batchingColorTexture",te._colorsTexture,Be));let Sn=ie.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&X.update(te,ie,Xt),(ii||Ie.receiveShadow!==te.receiveShadow)&&(Ie.receiveShadow=te.receiveShadow,at.setValue(Z,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(kt.envMapIntensity.value=V.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Zg()),ii){if(at.setValue(Z,"toneMappingExposure",S.toneMappingExposure),Ie.needsLights&&ar(kt,Mi),Me&&ee.fog===!0&&ve.refreshFogUniforms(kt,Me),ve.refreshMaterialUniforms(kt,ee,fe,pe,T.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let wt=y,Nt=0;for(let Vn of T.state.lightProbeGridArray)Vn.texture!==null&&(wt.textures[Nt]=Vn.texture,wt.min[Nt]=Vn.boundingBox.min,wt.max[Nt]=Vn.boundingBox.max,wt.resolution[Nt]=Vn.resolution,Nt++);for(let Vn in wt)wt[Vn].length=Nt;kt.probesSH.value=wt.textures,kt.probesMin.value=wt.min,kt.probesMax.value=wt.max,kt.probesResolution.value=wt.resolution}ms.upload(Z,mn(Ie),kt,Be)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ms.upload(Z,mn(Ie),kt,Be),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&at.setValue(Z,"center",te.center),at.setValue(Z,"modelViewMatrix",te.modelViewMatrix),at.setValue(Z,"normalMatrix",te.normalMatrix),at.setValue(Z,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let wt=ee.uniformsGroups;for(let Nt=0,Vn=wt.length;Nt<Vn;Nt++){let Ol=wt[Nt];xe.update(Ol,Xt),xe.bind(Ol,Xt)}}return Xt}function ar(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function or(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,V,ie){let ee=Ne.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ne.get(w.texture).__webglTexture=V,Ne.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let ie=Ne.get(w);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,ie=0){$=w,q=V,z=ie;let ee=null,te=!1,Me=!1;if(w){let ye=Ne.get(w);if(ye.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(Z.FRAMEBUFFER,ye.__webglFramebuffer),B.copy(w.viewport),ne.copy(w.scissor),se=w.scissorTest,Se.viewport(B),Se.scissor(ne),Se.setScissorTest(se),D=-1;return}else if(ye.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(ye.__hasExternalTextures)Be.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(ye.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Me=!0);let Re=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[V])?ee=Re[V][ie]:ee=Re[V],te=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?ee=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?ee=Re[ie]:ee=Re,B.copy(w.viewport),ne.copy(w.scissor),se=w.scissorTest}else B.copy(Ce).multiplyScalar(fe).floor(),ne.copy(Ge).multiplyScalar(fe).floor(),se=lt;if(ie!==0&&(ee=N),Se.bindFramebuffer(Z.FRAMEBUFFER,ee)&&Se.drawBuffers(w,ee),Se.viewport(B),Se.scissor(ne),Se.setScissorTest(se),te){let ye=Ne.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,ie)}else if(Me){let ye=V;for(let be=0;be<w.textures.length;be++){let Re=Ne.get(w.textures[be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+be,Re.__webglTexture,ie,ye)}}else if(w!==null&&ie!==0){let ye=Ne.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ye.__webglTexture,ie)}D=-1};function In(w){let V=Ne.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Qe.textureFormatReadable(w.format),V.__typeReadable=Qe.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,ie,ee,te,Me,Ae,ye=0){if(!(w&&w.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be){Se.bindFramebuffer(Z.FRAMEBUFFER,be);try{let Re=w.textures[ye],Ue=Re.format,Ye=Re.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);let Pe=In(Re);if(Pe.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-ee&&ie>=0&&ie<=w.height-te&&Z.readPixels(V,ie,ee,te,ae.convert(Ue),ae.convert(Ye),Me)}finally{let Re=$!==null?Ne.get($).__webglFramebuffer:null;Se.bindFramebuffer(Z.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,V,ie,ee,te,Me,Ae,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be)if(V>=0&&V<=w.width-ee&&ie>=0&&ie<=w.height-te){Se.bindFramebuffer(Z.FRAMEBUFFER,be);let Re=w.textures[ye],Ue=Re.format,Ye=Re.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);let Pe=In(Re);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,et),Z.bufferData(Z.PIXEL_PACK_BUFFER,Me.byteLength,Z.STREAM_READ),Z.readPixels(V,ie,ee,te,ae.convert(Ue),ae.convert(Ye),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Ct=$!==null?Ne.get($).__webglFramebuffer:null;Se.bindFramebuffer(Z.FRAMEBUFFER,Ct);let Mt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Yc(Z,Mt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,et),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Me),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(et),Z.deleteSync(Mt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,ie=0){let ee=Math.pow(2,-ie),te=Math.floor(w.image.width*ee),Me=Math.floor(w.image.height*ee),Ae=V!==null?V.x:0,ye=V!==null?V.y:0;Be.setTexture2D(w,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,Ae,ye,te,Me),Se.unbindTexture()},this.copyTextureToTexture=function(w,V,ie=null,ee=null,te=0,Me=0){let Ae,ye,be,Re,Ue,Ye,Pe,et,Ct,Mt=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(ie!==null)Ae=ie.max.x-ie.min.x,ye=ie.max.y-ie.min.y,be=ie.isBox3?ie.max.z-ie.min.z:1,Re=ie.min.x,Ue=ie.min.y,Ye=ie.isBox3?ie.min.z:0;else{let at=Math.pow(2,-te);Ae=Math.floor(Mt.width*at),ye=Math.floor(Mt.height*at),w.isDataArrayTexture?be=Mt.depth:w.isData3DTexture?be=Math.floor(Mt.depth*at):be=1,Re=0,Ue=0,Ye=0}ee!==null?(Pe=ee.x,et=ee.y,Ct=ee.z):(Pe=0,et=0,Ct=0);let _t=ae.convert(V.format),Wt=ae.convert(V.type),Ie;V.isData3DTexture?(Be.setTexture3D(V,0),Ie=Z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Be.setTexture2DArray(V,0),Ie=Z.TEXTURE_2D_ARRAY):(Be.setTexture2D(V,0),Ie=Z.TEXTURE_2D),Se.activeTexture(Z.TEXTURE0),Se.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,V.flipY),Se.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Se.pixelStorei(Z.UNPACK_ALIGNMENT,V.unpackAlignment);let Qt=Se.getParameter(Z.UNPACK_ROW_LENGTH),dt=Se.getParameter(Z.UNPACK_IMAGE_HEIGHT),yi=Se.getParameter(Z.UNPACK_SKIP_PIXELS),Xt=Se.getParameter(Z.UNPACK_SKIP_ROWS),lr=Se.getParameter(Z.UNPACK_SKIP_IMAGES);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,Mt.width),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Mt.height),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,Re),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,Ue),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ye);let ii=w.isDataArrayTexture||w.isData3DTexture,Mi=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let at=Ne.get(w),kt=Ne.get(V),Sn=Ne.get(at.__renderTarget),wt=Ne.get(kt.__renderTarget);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Nt=0;Nt<be;Nt++)ii&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,te,Ye+Nt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ne.get(V).__webglTexture,Me,Ct+Nt)),Z.blitFramebuffer(Re,Ue,Re+Ae,Ue+ye,Pe,et,Pe+Ae,et+ye,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||Ne.has(w)){let at=Ne.get(w),kt=Ne.get(V);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,R),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,H);for(let Sn=0;Sn<be;Sn++)ii?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.__webglTexture,te,Ye+Sn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,at.__webglTexture,te),Mi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,kt.__webglTexture,Me,Ct+Sn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,kt.__webglTexture,Me),te!==0?Z.blitFramebuffer(Re,Ue,Re+Ae,Ue+ye,Pe,et,Pe+Ae,et+ye,Z.COLOR_BUFFER_BIT,Z.NEAREST):Mi?Z.copyTexSubImage3D(Ie,Me,Pe,et,Ct+Sn,Re,Ue,Ae,ye):Z.copyTexSubImage2D(Ie,Me,Pe,et,Re,Ue,Ae,ye);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Mi?w.isDataTexture||w.isData3DTexture?Z.texSubImage3D(Ie,Me,Pe,et,Ct,Ae,ye,be,_t,Wt,Mt.data):V.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ie,Me,Pe,et,Ct,Ae,ye,be,_t,Mt.data):Z.texSubImage3D(Ie,Me,Pe,et,Ct,Ae,ye,be,_t,Wt,Mt):w.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Me,Pe,et,Ae,ye,_t,Wt,Mt.data):w.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Me,Pe,et,Mt.width,Mt.height,_t,Mt.data):Z.texSubImage2D(Z.TEXTURE_2D,Me,Pe,et,Ae,ye,_t,Wt,Mt);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,Qt),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,dt),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,yi),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,Xt),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,lr),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ie),Se.unbindTexture()},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),Se.unbindTexture()},this.resetState=function(){q=0,z=0,$=null,Se.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Jg="\u5BFC\u89C8\u8D44\u6E90/model/",Ni=new Map;function ir(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))},n.src=Jg+i+".js",document.head.append(n)})}function eo(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Dh(i){function e(r){let{pos:a,col:o,idx:c,surf:l}=r,d=new Int32Array(o.length);function g(v){let f=v;for(;d[f]>0;)f=d[f]-1;for(;v!==f;){let p=d[v]-1;d[v]=f+1,v=p}return f}for(let v=0;v<c.length;v+=3){if(o[c[v]]>>>24!==2)continue;let f=g(c[v]);for(let p=1;p<=2;p++){let M=g(c[v+p]);f!==M&&(d[Math.max(f,M)]=Math.min(f,M)+1,f=Math.min(f,M))}}let u=new Float32Array(a.length),h=new Float32Array(a.length),m=new Uint8Array(o.length);for(let v=0;v<o.length;v++){if(o[v]>>>24!==2)continue;let f=g(v),p=3*v,M=3*f;for(let E=0;E<3;E++){let y=a[p+E];v===f?u[M+E]=h[M+E]=y:(y<u[M+E]&&(u[M+E]=y),y>h[M+E]&&(h[M+E]=y))}}for(let v=0;v<o.length;v++){if(o[v]>>>24!==2)continue;let f=d[v]?d[v]-1:v;if(v===f){let p=3*f,M=h[p]-u[p],E=h[p+1]-u[p+1],y=h[p+2]-u[p+2];if(y<5.21&&M*M+E*E<42){let A=Math.round((h[p]+u[p])/11),T=Math.round((h[p+1]+u[p+1])/11),x=Math.floor((h[p+2]+u[p+2])*.125+.021),_=Math.imul(A,73856093)^Math.imul(T,19349663)^Math.imul(x,83492791);_=Math.imul(_^_>>>16,1597334677);let U=(_>>>16)%211;m[f]=1+U+(v*3631>>>6)%32,y<.44&&(m[f]=1)}}l[v]=l[v]&16777215|m[f]<<24}}let t,n;async function s(r,a,o){let c=i(a),l=new DecompressionStream("gzip"),d=await new Response(new Blob([c]).stream().pipeThrough(l)).arrayBuffer(),g=new DataView(d),u=new Uint8Array(d),h=g.getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(u.subarray(4,h+4)));if(r!==m.key||m.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(m.palette){let E=(y,A,T,x)=>y|A<<8|T<<16|x<<24;t=m.palette.map(y=>E(y[0],y[1],y[2],y[3])),n=m.palette.map(y=>E(y[4],y[5],y[6],y[7])),delete m.palette,m.colors=[t,n]}else!t&&o&&([t,n]=o);if(!t)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let v=[],f=h+4,p=1/m.scale;function M(E,y,A,T,x){if(f+4*T>u.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let _=0;for(let U=f;U<f+T;++U)_+=u[U]|u[U+T]<<8|u[U+2*T]<<16|u[U+3*T]<<24,E[A]=_*x,A+=y;f+=4*T}for(let E of m.meshes)if(E.points)E.transforms=new Float32Array(d.slice(f,f+28*E.points)),f+=28*E.points,v.push(E.transforms.buffer);else{let y=E.n,A=E.pos=new Float32Array(y*3);for(let S=0;S<3;++S)M(A,3,S,y,E.micro||E.relief?p/64:p);let T=!1,x=E.col=new Uint32Array(y),_=E.surf=new Uint32Array(y);for(let S=0;S<y;++S){let C=g.getUint16(f,!0);f+=2,x[S]=t[C],_[S]=n[C],x[S]>>>24===2&&(T=!0)}let U=E.idx=y<65535?new Uint16Array(E.t*3):new Uint32Array(E.t*3);M(U,1,0,E.t*3,1),T&&!E.proto&&e(E),v.push(A.buffer,x.buffer,_.buffer,U.buffer)}if(f!==u.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:m,list:v}}return s}function Kg(i,e){let t=i(e);self.onmessage=async n=>{let{id:s,packed:r,colors:a}=n.data;try{let{meta:o,list:c}=await t(s,r,a);self.postMessage({id:s,meta:o},c)}catch(o){self.postMessage({id:s,error:String(o)})}}}var to=class{constructor(){if(this.cache=new Map,this.decode=Dh(eo),this.pool=[],window.Worker){let e=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia("(pointer:coarse)").matches,t=new Blob(["(",Kg.toString(),")(",Dh.toString(),",",eo.toString(),")"],{type:"text/javascript"}),n=URL.createObjectURL(t);try{for(let s=0;s<(e?2:1);s++){let r=new Worker(n);this.pool.push(r),r.onmessage=({data:a})=>this.done(a),r.onerror=()=>{this.pool=this.pool.filter(a=>a!==r),r.terminate();for(let[a,o]of Ni)o.worker===r&&this.fallback(a,o.packed)}}}catch{}finally{URL.revokeObjectURL(n)}}window.JD_BUFFER=(e,t)=>{let n=Ni.get(e);if(!n)return;n.packed=t;let s=Array.from(Ni.values(),a=>a.worker),r=this.pool.find(a=>!s.includes(a))||this.pool[0];r?(n.worker=r,r.postMessage({id:e,packed:t,colors:this.colors})):this.fallback(e,t)}}async start(){return await ir("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t,this.colors);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Ni.get(e);s&&(Ni.delete(e),n?(this.cache.delete(e),s.reject(new Error(n))):(t.colors&&(this.colors=t.colors,delete t.colors),s.resolve(t)))}prepare(e){e&&this.pool.length>1&&Ni.size<2&&!this.cache.has(e)&&this.load(e).catch(()=>{})}load(e){if(this.cache.has(e))return this.cache.get(e);let t=new Promise((n,s)=>{if(!this.manifest?.[e])return s(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));Ni.set(e,{resolve:n,reject:s}),ir(e).catch(r=>this.done({id:e,error:r.message}))});return this.cache.set(e,t),t}};function Nh(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},ir("surface").catch(e)})}var no=()=>new K,Fh=i=>new Gt(no().fromArray(i.b),no().fromArray(i.b,3)),jg=(i,e)=>i.getCenter(e||no()),Al=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),Tl=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),Qg=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),e0=new Set(["inside","reading","books","furniture","seats"]);var Uh={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function t0(i){let e=new tn;e.setAttribute("position",new Ft(i.pos,3)),e.setAttribute("dye",new Ft(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Ft(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Ft(i.idx,1));let t=i.k==="25"&&i.l==="inside"&&i.col.some(n=>n>>>24===17);if(t||i.l==="people"||i.micro||i.k==="birds"&&i.l==="fine"||i.k==="peak"&&i.a?.includes("\u5B54\u6D1E")){if(e.computeVertexNormals(),t){let n=e.getAttribute("normal");for(let s=0;s<n.count;s++)i.col[s]>>>24!==17&&n.setXYZ(s,0,0,0)}e.setAttribute("curveNormal",e.getAttribute("normal")),e.deleteAttribute("normal")}return e.boundingBox=Fh(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new _n),e}var El=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=Fh(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:c,quality:l}=t,d=this.r,g=d.l,u=Uh[g]||Uh.furniture,h=l<.34?.68:l>.9?1.11:.933,m=l<.34,v=u[0]*(g==="trees"?2:h)*(m&&g==="hedges"?.203:m&&a.inside&&["cars","street","city"].includes(g)?.55:1),f=Math.min(this.radius,40),p=a.isolate&&a.key;if(!e||!n.intersectsBox(this.cull)||Al(d.b,r)>v+f||p&&!e0.has(g)&&g!=="air"&&g!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(g)){this.slots.forEach(P=>{P&&(P.visible=!1)});return}let M=this.entries,E=this.phase,y=this.canopy?t.shadow?0:l>.55?7100:961:u[1]*h*(t.shadow?.51:1),A=u[2]*h,T=this.slots[1]&&(g==="people"||this.canopy||l>.24),x=this.slots[2]&&(!t.shadow||t.nearShadow)&&l>.57,_=!1,U=l<.22,S=t.dot.center,C=n.planes;for(let P=0,N=0;P<d.points;P++,N+=7){let R=M[N],H=M[N+1],q=M[N+2],z=0;if(q<=a.cut+.35){let $=R-r.x,D=H-r.y,Q=q-r.z,B=$*$+D*D+Q*Q;if(B<=v*v&&(g!=="people"||B>.182))if(p&&d.k!==p&&!t.regionBox?.containsPoint(S.set(R,H,q)))z=0;else{let ne=!0;for(let se=0;se<6;se++){let Y=C[se],oe=Y.normal;if(oe.x*R+oe.y*H+oe.z*q+Y.constant<-f){ne=!1;break}}ne&&(z=1,T&&B<=y*y&&(z=2),x&&(g==="trees"?this.fullTrees[P]:B<=A*A)&&(z=3),t.nearShadow&&g==="trees"&&z===1&&B<210&&t.nearShadow<2&&(z=0),(g==="grass"||g==="hedges")&&z>1&&(t.blades++>t.grassLimit||t.shadow)&&B>11&&(z=1),g==="veg"&&z>1&&(t.shadow||B>(l>.9?101:30))&&(z=1),g==="people"&&B>81&&t.people++>=t.peopleLimit&&(z=0),U&&g==="trees"&&P%2&&B>19e5&&(z=0))}}E[P]=z,E[P]!==this.previous[P]&&(_=!0)}if(_){let P=[0,0,0,0];for(let N=0,R=0;N<E.length;N++,R+=7){let H=E[N]-1;if(H<0)continue;let z=this.slots[H].instanceMatrix.array,$=P[H]++*16,D=M[R+3],Q=Math.cos(D),B=Math.sin(D);z[$]=Q*M[R+4],z[$+1]=B*M[R+4],z[$+4]=-B*M[R+5],z[$+5]=Q*M[R+5],z[$+10]=M[R+6],z[$+12]=M[R],z[$+13]=M[R+1],z[$+14]=M[R+2]}this.slots.forEach((N,R)=>{N&&(N.count=P[R],N.count&&(N.boundingSphere=null,N.instanceMatrix.clearUpdateRanges(),N.instanceMatrix.addUpdateRange(0,N.count*16),N.instanceMatrix.needsUpdate=!0))}),this.previous.set(E)}this.slots.forEach((P,N)=>{P&&(P.visible=P.count>0,P.visible&&(P.material=this.canopy&&N===(this.woods?0:1)?this.canopy.mat:s.base))})}},io=class{constructor(e,t,n,s,r){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new _n,this.frustum=new Jn,this.combine=new Xe,this.cells=Object.entries(t.manifest).filter(([a])=>a.startsWith("q"))}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Ci(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(rl),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=t0(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);continue}let a=new Ot(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let c=0;c<s.n;c+=4)this.fit.push(no().fromArray(s.pos,c*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new El(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();this.packs.set(t,n)}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[],c=[],l=[],d=e.d<1830||a;d&&o.push("skin"),(e.d<343||n.walk)&&o.push("lives");let g=this.sites.get(n.key),u=n.walk||e.d<181;for(let[m,v]of this.cells){let f=v.b;if(!f.length)continue;let p=Tl(f,r),M=Tl(f,e),E=p<129||M<(u?132:86)&&e.d<358,y=g&&Tl(f,jg(g))<25&&e.d<610;n.inside&&v.rooms?.includes(n.key)?c.push(m):(n.inside||y)&&v.sites?.includes(n.key)?l.push(m):(E||y)&&o.push(m)}this.manager.manifest.fittings&&(d||n.walk)&&(n.inside?c.push("fittings"):o.push("fittings")),o.unshift(...c,...l),s&&o.push("city"),n.trees&&(e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let h=o.join(",");h!==this.last&&(this.last=h,this.queue=o.filter(m=>!this.loaded.has(m)&&!this.failures.has(m)&&this.busy!==m),this.fetchNext())}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=this.manager.load(t);this.manager.prepare(this.queue[0]);let s=await n;this.take(s),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,c=a.radius;if(!this.frustum.intersectsBox(a.cull)||Al(a.r.b,e)>30+c)continue;let l=t>.9?24:18.9;for(let d=0,g=0;d<o.length;d+=7,g++){let u=o[d],h=u-e.x;if(Math.abs(h)>l)continue;let m=o[d+1],v=m-e.y,f=o[d+2],p=f-e.z,M=h*h+v*v+p*p;if(M>l*l)continue;let E=!0;for(let y=0;y<6;y++){let A=s[y],T=A.normal;if(T.x*u+T.y*m+T.z*f+A.constant<-c){E=!1;break}}E&&n.push({b:a,i:g,d2:M})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:c}=n[a],l=o.slots[2].geometry.index.count/3;if(r<l*.49&&a>2)break;o.fullTrees[c]=1,r-=l}}refresh(e,t,n,s,r=!1,a=0){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let o=this.frustum,c=n.isolate&&n.key;this.regionBox=c&&this.sites.has(c)?this.sites.get(c).clone().expandByScalar(1.6):null;let l=n.key,d=s<.34,g=s>.9?1.34:d?.471:1,u=d&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!c&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=0;for(let h of this.meshes){let m=h.userData,v=m.l,f=!!m.k&&m.k===l,p=v==="city";if(v==="slide"&&(h.position.fromArray(m.move).multiplyScalar(n.roof),h.updateMatrixWorld(!0)),h.visible=!1,m.b[2]>n.cut||!o.intersectsObject(h)||v==="demo"&&!n.train||m.foliage&&!n.trees||m.era&&(m.era>0?m.era!==n.era:-m.era===n.era)||p&&(!n.land||r)||r&&m.glass||c&&!f&&v!=="ground"&&v!=="roads")continue;let M=Al(m.b,t);if(m.micro&&M>(d?7.5:19)||u&&!f&&(v==="inside"||v==="fine"||v==="trim")&&M>58||u&&v==="city"&&M>455)continue;let E=M/(u&&!f&&M>83?.255:g);if(m.z===1&&E>1720&&v!=="building"||m.z===2&&E>340&&!f||v==="fine"&&E>305||v==="inside"&&E>320&&!f||r&&v==="inside"&&E>129&&n.cut>80)continue;let y=m.t;if(m.c?.length&&!((m.micro||m.relief)&&M<3.8)){let A=E;(v==="roads"||v==="bridge"||v==="sports"||v==="feature")&&(A*=.62),v==="ground"&&(A*=.38),(v==="inside"||f)&&(A*=.63),d&&m.k==="birds"&&M>3.5&&(A=Math.max(A,24)),v==="slide"&&!d&&(A*=.37),r&&!a&&(A=Math.max(A,28));let T=A>3520?0:A>1821?1:A>824?2:A>429?3:A>221?4:A>105?5:A>48?6:A>23?7:8;y=T<8?m.c[T]:m.t}y&&(h.geometry.setDrawRange(0,y*3),h.material=m.glass?this.mat.glass:n.hover&&m.k===n.hover?this.mat.hot:f&&n.tint?this.mat.chosen:this.mat.base,h.visible=!0,this.seen+=y)}for(let h of this.batches){let m=h.r.l,v=!0,f=h.r.era;f&&(f>0?f!==n.era:-f===n.era)&&(v=!1),(Qg.has(m)||h.woods)&&!n.trees&&(v=!1),(m==="city"||m==="fringe")&&!n.land&&(v=!1),m==="people"&&!n.people&&(v=!1),d&&["grass","reeds","flowers","veg","bikes"].includes(m)&&(v=!1),h.setVisible(v,this)}}};var Ui=32,Oh=new WeakMap,Cl=Uint16Array.from({length:32},(i,e)=>e&1|(e&2)<<2|(e&4)<<4|(e&8)<<6|(e&16)<<8),xs=new Uint32Array(32768);function zh(i){let e=Oh.get(i);if(e)return e;let t=i.idx,n=i.pos,s=i.b,r=t.length/3,a=r<=65535?new Uint16Array(r):new Uint32Array(r);if(r<768)for(let l=0;l<r;l++)a[l]=l;else{let l=new Uint16Array(r);xs.fill(0);let d=31.99/(3*Math.max(.001,s[3]-s[0])),g=31.99/(3*Math.max(.001,s[4]-s[1])),u=31.99/(3*Math.max(.001,s[5]-s[2]));for(let m=0,v=0;m<r;m++,v+=3){let f=3*t[v],p=3*t[v+1],M=3*t[v+2],E=(n[f]+n[p]+n[M]-3*s[0])*d|0,y=(n[f+1]+n[p+1]+n[M+1]-3*s[1])*g|0,A=(n[f+2]+n[p+2]+n[M+2]-3*s[2])*u|0,T=Cl[E]|Cl[y]<<1|Cl[A]<<2;l[m]=T,xs[T]++}let h=0;for(let m=0;m<xs.length;m++){let v=xs[m];xs[m]=h,h+=v}for(let m=0;m<r;m++)a[xs[l[m]]++]=m}let o=new Float32Array(Math.ceil(r/Ui)*6);for(let l=0,d=0;l<r;l+=Ui,d+=6){let g=Math.min(l+Ui,r),u=1/0,h=u,m=u,v=-u,f=-u,p=-u;for(let M=l;M<g;M++){let E=3*a[M];for(let y=E;y<E+3;y++){let A=3*t[y];u=Math.min(u,n[A]),h=Math.min(h,n[A+1]),m=Math.min(m,n[A+2]),v=Math.max(v,n[A]),f=Math.max(f,n[A+1]),p=Math.max(p,n[A+2])}}o[d]=u,o[d+1]=h,o[d+2]=m,o[d+3]=v,o[d+4]=f,o[d+5]=p}let c={bounds:o,order:a,ix:t,p:n};return Oh.set(i,c),c}var Bh=new WeakMap,n0=new Set(["reading","books","seats","furniture"]);function i0(i,e,t){let n=Bh.get(i);if(n||(n=new Map,Bh.set(i,n)),n.has(t))return n.get(t);let s=i.entries,r=Math.cos(s[t+3]),a=Math.sin(s[t+3]),o=e.getAttribute("position").array,c=new Float32Array(o.length);for(let g=0;g<o.length;g+=3){let u=o[g]*s[t+4],h=o[g+1]*s[t+5];c[g]=s[t]+u*r-h*a,c[g+1]=s[t+1]+u*a+h*r,c[g+2]=s[t+2]+o[g+2]*s[t+6]}let l=new Gt().setFromArray(c),d=zh({idx:e.index.array,pos:c,b:[...l.min,...l.max]});return n.set(t,d),d}function kh(i){let e=new Gt,t=new Gt,n=new Gt,s=new Dn,r=new K,a=new K,o=new K,c=new K,l=new K,d=[],{a:g,b:u,c:h}=s,m=new Map,v=0;function f(S){let C=S.bounds;for(let P=0;P<C.length;P+=6)e.min.fromArray(C,P),e.max.fromArray(C,P+3),t.intersectsBox(e)&&d.push(S,P)}function p(S){for(;v<i.meshes.length;){let C=i.meshes[v++],P=C.userData.k;P&&(m.has(P)||m.set(P,[]),m.get(P).push(C))}d.length=0;for(let C of m.get(S.key)||[]){let P=C.userData;P.move||P.glass||P.relief||P.micro||P.foliage||P.b[2]>S.cut||P.era&&(P.era>0?P.era!==S.era:-P.era===S.era)||t.intersectsBox(C.geometry.boundingBox)&&f(zh(P))}for(let C of i.batches){if(C.r.k!==S.key||!n0.has(C.r.l)||!t.intersectsBox(C.cull))continue;let P=C.slots[0]?.geometry;if(!P)continue;let N=C.entries,{min:R,max:H}=t,{radius:q,center:z}=P.boundingSphere,$=q+z.length();for(let D=0;D<N.length;D+=7){let Q=$*Math.max(Math.abs(N[D+4]),Math.abs(N[D+5]),Math.abs(N[D+6]));N[D]<R.x-Q||N[D]>H.x+Q||N[D+1]<R.y-Q||N[D+1]>H.y+Q||N[D+2]<R.z-Q||N[D+2]>H.z+Q||f(i0(C,P,D))}}}function M(S,C){n.min.copy(o).addScalar(-S),n.max.copy(o).addScalar(S);let P=0;for(let N=0;N<d.length;N+=2){let{bounds:R,order:H,ix:q,p:z}=d[N],$=d[N+1];if(e.min.fromArray(R,$),e.max.fromArray(R,$+3),!n.intersectsBox(e))continue;let D=$/6*Ui,Q=Math.min(D+Ui,H.length);for(let B=D;B<Q;B++){let ne=3*H[B];if(g.fromArray(z,3*q[ne]),u.fromArray(z,3*q[ne+1]),h.fromArray(z,3*q[ne+2]),s.closestPointToPoint(o,r),r.z>C)continue;c.subVectors(o,r);let se=c.lengthSq();se>1e-13&&se<S*S&&(o.addScaledVector(c,S/Math.sqrt(se)-1),P++)}}return P}let E=new di,y=new K,A=new K;function T(S,C,P=0){E.origin.copy(S),E.direction.subVectors(y,S);let N=E.direction.length();if(N<.86)return!1;if(E.direction.multiplyScalar(1/N),P){let q=E.direction,z=P*.161;q.set(q.x+q.y*z,q.y-q.x*z,q.z-.103).normalize()}let R=Math.min(P?1.64:8,N*.685),H=n.makeEmpty().expandByPoint(S).expandByPoint(E.at(R,r));for(let q=0;q<d.length;q+=2){let{bounds:z,order:$,ix:D,p:Q}=d[q],B=d[q+1];if(e.min.fromArray(z,B),e.max.fromArray(z,B+3),!H.intersectsBox(e)||!E.intersectsBox(e))continue;let ne=B/6*Ui,se=Math.min(ne+Ui,$.length);for(let Y=ne;Y<se;Y++){let oe=3*$[Y];if(g.fromArray(Q,3*D[oe]),u.fromArray(Q,3*D[oe+1]),h.fromArray(Q,3*D[oe+2]),E.intersectTriangle(g,u,h,!1,r)&&r.z<=C&&r.distanceToSquared(S)<R*R)return!0}}return!1}function x(S,C){return T(S,C)?2:+(T(S,C,1)||T(S,C,-1))}function _(S,C,P){if(S.d<.86)return;y.set(S.x,S.y,S.z),t.expandByPoint(y),p(C);let N=x(o,C.cut);if(!(!N||x(P,C.cut)>=N)){if(A.copy(o),A.z=P.z,x(A,C.cut)<N){o.copy(A);return}if(A.copy(P),A.z=o.z,x(A,C.cut)<N){o.copy(A);return}for(let R of[.67,.333])if(A.lerpVectors(P,o,R),x(A,C.cut)<N){o.copy(A);return}o.copy(P)}}function U(S,C,P,N){if(!(S.d<2.7)&&(l.set(S.x,S.y,S.z).sub(N),!(a.dot(l)<=0)&&(y.copy(o).add(l),t.expandByPoint(y).expandByPoint(A.copy(P).add(l)),p(C),!!T(o,C.cut)&&(y.copy(P).add(l),!T(P,C.cut))))){for(let R of[.75,.5,.25])if(A.lerpVectors(P,o,R),y.copy(A).add(l),!T(A,C.cut)){o.copy(A);return}o.copy(P)}}return function(C,P,N,R,H,q=!1){if(!P.inside||P.walk||!P.key||C.ortho||C.d<.24||C.d>92)return;a.subVectors(R,N);let z=a.length();if(z<1e-7)return;let $=Math.min(.291,Math.max(.036,C.d*.061)),D=Math.min(96,Math.ceil(z/($*.55)));if(a.multiplyScalar(1/D),t.makeEmpty().expandByPoint(N).expandByPoint(R).expandByScalar(2*$),p(P),!d.length&&!H&&!q)return;o.copy(N);let Q=!1;for(let B=0;B<D;B++)o.add(a),M($,P.cut)&&(Q=!0,t.containsPoint(o)||(t.expandByPoint(o).expandByScalar(2*$),p(P)),M($,P.cut));if(H){if(_(C,P,N),!Q&&o.distanceToSquared(R)<1e-12)return;l.set(C.x,C.y,C.z).sub(o);let B=l.length();if(B>.12){C.d=B,C.az=Math.atan2(-l.x,l.y),C.tilt=Math.atan2(-l.z,Math.hypot(l.x,l.y));return}}q&&(U(C,P,N,R),o.distanceToSquared(R)>1e-12&&(Q=!0)),Q&&(C.x+=o.x-R.x,C.y+=o.y-R.y,C.z+=o.z-R.z)}}var ti=18,s0=`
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
    const float cells=${ti}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`,r0=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,a0=`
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
  }`,o0=`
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
  }`;function l0(i,e){let t=new tn,n=[],s=[],r=[],a=[],o=[],c=new K;for(let l=0;l<15;l++){let d=e+l,g=d%ti,u=Math.floor(d/ti),h=Math.floor(l/5),m=(l%5+.5)*.2,v=n.length/3;for(let[f,p]of[[0,0],[1,0],[1,1],[0,1]]){let M=h===0?[m,f,p]:h===1?[f,m,p]:[f,p,m];a.push(...M),c.set(...M).multiply(i.getSize(new K)).add(i.min),n.push(...c.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((g+f)/ti,(u+p)/ti)}o.push(v,v+1,v+2,v,v+2,v+3)}return t.setAttribute("position",new Pt(n,3)),t.setAttribute("volume",new Pt(a,3)),t.setAttribute("normal",new Pt(s,3)),t.setAttribute("uv",new Pt(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function Vh(i,e,t,n=!1){let s=ti*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/ti),r=new At(s,s,{generateMipmaps:!0,magFilter:yt,minFilter:sn,depthBuffer:!0,stencilBuffer:!1}),a=new Et({side:$t,vertexShader:a0,fragmentShader:o0,uniforms:{...t,atlas:{value:r.texture}}}),o=new Zn,c=new An(-1,1,1,-1,.1,2),l=new Map;e.canopyByTree=new Map;let d=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let m=h.slots[2].geometry;if(!l.has(m)){if((d+1)*15>ti*ti)break;let v=15*d++,f=m.boundingBox.clone(),p=f.getSize(new K);f.expandByVector(p.clone().multiplyScalar(.032));let M=f.getSize(new K),E=new Et({side:$t,vertexShader:s0,fragmentShader:r0,uniforms:{base:{value:v},origin:{value:f.min},scale0:{value:M}}}),y=new Ci(m,E,15);y.frustumCulled=!1,o.add(y),l.set(m,l0(f,v))}h.canopy={mat:a,geo:l.get(m)},e.canopyByTree.set(m.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let g=i.getClearColor(new Ze),u=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,c),i.setRenderTarget(null),i.setClearColor(g,u);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:l}}function Gh(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[l,d,g,u,h,m,v,f,p]of i){let M=u>350?14.3:u>85?6.63:5.9,E=u>350?.86:u>85?.684:.461,y=f+2048/2,A=p+2048/2,T=1/(M*M);for(let x=Math.floor(A-M);x<A+M;x++)for(let _=Math.floor(y-M);_<y+M;_++){let U=((_+.5-y)**2+(x+.5-A)**2)*T;if(U>1)continue;let S=_+x*2048;t[S]=Math.min(255,t[S]+Math.round(255*E*(1-U)**2.75))}n.push(l,d,g),s.push(h,m,v,u>350?1:u>85?.81:.62)}let r=new Ei(t,2048,2048,Qn);r.minFilter=yt,r.magFilter=yt,r.needsUpdate=!0;let a=new tn;a.setAttribute("position",new Pt(n,3)),a.setAttribute("lamp",new Pt(s,4));let o=new Et({blending:Xs,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3},clip:{value:new ut(0,0,0,1)}},vertexShader:`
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
    `}),c=new Os(a,o);return c.renderOrder=111,c.visible=!1,{lights:c,tex:r,scale:o.uniforms.scale,clip:o.uniforms.clip}}function Hh(i,e){let n=()=>Array.from({length:14},()=>new ut),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(u=>{let[h,m,v,f,p,M,E,y,A,T=0,x=0,_=-1,U=0,S=f]=u,C=Math.sqrt(y*A);return{p:new K(h,m,v),flux:f,r:p,g:M,b:E,size:C,area:.37*y*A+.14,special:S,dx:T,dy:x,dz:_,angle:U,spot:U?Math.cos(U*.57):0,limit:Math.min(69,Math.max(14,2.8*C+8))**2}}),c=new K,l=new K,d="";function g(u,h,m){let v=m.recital&&m.night,f=[v,m.inside,m.walk,m.clay,h.d<85].join("."),p=u.distanceToSquared(l);if(d===f&&p<.003||(d=f,l.copy(u),e.solo.value=+v,e.lightCount.value=0,e.inside.value=m.inside?1:0,m.clay||u.z>104||h.d>85&&!m.inside))return;let M=[];c.set(h.x,h.y,h.z).lerp(u,.417);let E=1e6;for(let A of o){let T=v?A.special:A.flux;if(T<=0)continue;let x=A.p.distanceToSquared(u);if(x>A.limit*2.82)continue;let _=A.p.distanceToSquared(c),U=T/(A.area+.53*x+.47*_+.71);M.push({l:A,power:T,weight:U}),A.p.z>u.z-.25&&(E=Math.min(E,Math.sqrt(x)/(1.72+.53*A.size)))}if(!m.inside&&E>2.41||(m.inside||(e.inside.value=.757*(1-ps.smoothstep(E,.62,2.41))),!M.length))return;M.sort((A,T)=>T.weight-A.weight);let y=Math.min(M.length,14);for(let A=0;A<y;A++){let{power:T,l:x}=M[A];s[A].set(x.p.x,x.p.y,x.p.z,x.area),r[A].set(x.r,x.g,x.b,T*(x.spot?.042:.023)),a[A].set(x.dx,x.dy,x.dz,x.spot)}e.lightCount.value=y}return{update:g}}var Wh=`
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
`;function Xh(i,e,t){let n=new Fn(i,e,t,2);return n.format=rn,n.magFilter=yt,n.minFilter=sn,n.generateMipmaps=!0,n.wrapS=ci,n.wrapT=xn,n.needsUpdate=!0,n}function qh(){return Xh(new Uint8Array(8),1,1)}async function Yh(i){let[e,t]=await new Promise((l,d)=>{window.JD_SKIES=(g,u)=>{delete window.JD_SKIES,l([g,u])},ir("sky").catch(g=>{delete window.JD_SKIES,d(g)})});if(![1024,2048,4096].includes(e)||t.length!==2)throw Error("\u5929\u5149\u8D34\u56FE\u5C3A\u5BF8\u9519\u8BEF");let n=e>>2,s=e*n,r=e<=i?1:e/i,a=e/r,o=n/r,c=new Uint8Array(a*o*8);for(let l=0;l<2;l++){let d=eo(t[l]);t[l]="";let g=new Blob([d]).stream().pipeThrough(new DecompressionStream("gzip")),u=new Uint8Array(await new Response(g).arrayBuffer());if(u.length!==s*3)throw Error("\u5929\u5149\u8D34\u56FE\u6570\u636E\u4E0D\u5B8C\u6574");for(let h=0;h<n;h+=r){let m=0,v=0,f=0,p=(l*a*o+a*(h/r))*4;for(let M=0,E=h*e;M<e;M++,E++)m+=u[E],v+=u[E+s],f+=u[E+2*s],!(M%r)&&(c[p++]=m,c[p++]=v,c[p++]=f,c[p++]=255)}}return Xh(c,a,o)}var Rl=`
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
`;var Fi=48,so=28,Pl=Fi*so,Zh=new Set(["building","inside","trim","fine","feature","bridge","sports","slide"]),Il=new Set(["ground","inside","feature","roads"]),$h=new WeakMap;function c0(i){let e=$h.get(i);if(e)return e;let t=[],n=i.idx,s=i.col,r=i.pos,a=Zh.has(i.l),o=Il.has(i.l),c=i.l==="ground"?60:i.l==="inside"?.088:.285;for(let l=0;l<n.length;l+=3){let d=s[n[l]]>>>24;if(d===2||d===8){a&&t.push(l*4+1);continue}if(d===1||d===13){o&&t.push(l*4+(d===1?2:3));continue}if(i.glass||d===3||d===11||d===19)continue;let g=3*n[l],u=3*n[l+1],h=3*n[l+2],m=r[u]-r[g],v=r[u+1]-r[g+1],f=r[u+2]-r[g+2],p=r[h]-r[g],M=r[h+1]-r[g+1],E=r[h+2]-r[g+2],y=v*E-f*M,A=f*p-m*E,T=m*M-v*p;y*y+A*A+T*T>c&&t.push(l*4)}return e=new Uint32Array(t),$h.set(i,e),e}function Jh(){let i=new Xe,e=new Xe,t=new Float32Array(Pl),n=new Int32Array(Pl),s=[],r=[],a=new K,o=new K,c=new K,l=new K,d=new Float64Array(3),g=d.slice(),u=d.slice(),h=new Float64Array(5),m=h.slice(),v=h.slice(),f=[];function p(T,x,_,U){let S=v[T]=1/U;h[T]=(1+x*S)*Fi*.5-.5,m[T]=(1+_*S)*so*.5-.5}function M(T){let x=0;for(let _=2,U=0;U<3;_=U++){let S=u[_]>T,C=u[U]>T;if(S!==C){let P=(T-u[_])/(u[U]-u[_]);p(x++,d[_]+P*(d[U]-d[_]),g[_]+P*(g[U]-g[_]),T)}C&&p(x++,d[U],g[U],u[U])}return x}function E(T,x,_,U,S){let C=Math.max(0,Math.ceil(Math.min(h[0],h[U],h[S]))),P=Math.min(Fi-1,Math.floor(Math.max(h[0],h[U],h[S])));if(P<C)return;let N=Math.max(0,Math.ceil(Math.min(m[0],m[U],m[S]))),R=Math.min(so-1,Math.floor(Math.max(m[0],m[U],m[S])));if(R<N)return;let H=h[U]-h[0],q=m[U]-m[0],z=h[S]-h[0],$=m[S]-m[0],D=H*$-q*z;if(Math.abs(D)<.003)return;let Q=1/D,B=-1-_;for(let ne=N;ne<=R;ne++)for(let se=C;se<=P;se++){let Y=se-h[0],oe=ne-m[0],de=(Y*$-oe*z)*Q,pe=(H*oe-q*Y)*Q;if(de<0||pe<0||de+pe>1)continue;let fe=ne*Fi+se,Oe=v[0]*(1-de-pe)+v[U]*de+v[S]*pe;Oe<=t[fe]||(B===-2&&(B=s.length,s.push(x),r.push(T)),n[fe]=B,t[fe]=Oe)}}function y(T,x,_,U,S){let C=T.userData,P=C.idx,N=C.pos,R=c0(C),H=T.geometry.drawRange.count;for(let q=0;q<R.length;q++){let z=R[q],$=z>>>2,D=z&3;if($>=H)break;if(S&&D<2)continue;let Q=31;for(let B=0;B<3;B++){let ne=3*P[$+B],se=N[ne],Y=N[ne+1],oe=N[ne+2],de=u[B]=x[3]*se+x[7]*Y+x[11]*oe+x[15],pe=d[B]=x[0]*se+x[4]*Y+x[8]*oe+x[12],fe=g[B]=x[1]*se+x[5]*Y+x[9]*oe+x[13];Q&=(de<=_?1:0)|(pe<-de?2:0)|(pe>de?4:0)|(fe<-de?8:0)|(fe>de?16:0)}if(!(Q||D<2&&Math.min(u[0],u[1],u[2])>U*1.814)){if(Math.min(u[0],u[1],u[2])<=_){let B=M(_);if(B<3)continue;B===4&&E(T,$,D,2,3)}else for(let B=0;B<3;B++)p(B,d[B],g[B],u[B]);E(T,$,D,1,2)}}}function A(T,x,_){let U=T.position;i.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),t.fill(0),n.fill(-1),s.length=0,r.length=0;for(let R of x){if(!R.visible)continue;let H=R.userData,q=R.geometry;if(!(Zh.has(H.l)||Il.has(H.l))||H.micro||H.relief)continue;q.boundingBox.clampPoint(U,l);let z=!H.move&&l.distanceToSquared(U)>_*_;if(z&&!Il.has(H.l))continue;let $=H.move?e.multiplyMatrices(i,R.matrixWorld):i;y(R,$.elements,T.near,_,z)}f.length=0;let S=0,C=0;for(let R=0;R<Pl;R++){let H=n[R];if(H<0){H===-3&&S++,H===-4&&C++;continue}let q=r[H],z=q.userData,$=z.pos,D=z.idx,Q=s[H];if(a.fromArray($,3*D[Q]),o.fromArray($,3*D[Q+1]).sub(a),c.fromArray($,3*D[Q+2]).sub(a).cross(o),c.lengthSq()<1e-7)continue;c.normalize(),z.move&&a.add(q.position);let B=c.dot(l.subVectors(U,a));if(B<0&&(c.negate(),B=-B),B<.125||B>_||Math.abs(c.z)>.8)continue;let ne=(R%Fi+.5)/Fi-.5,se=(Math.floor(R/Fi)+.5)/so-.5,Y=ne*ne+se*se,oe=1/(1+10*Y)+3.2*Math.exp(-65*Y),de=null;for(let pe of f)if(c.dot(pe.axis)>.99996&&Math.abs(pe.axis.dot(a)+pe.w)<.19){de=pe;break}de||(de={axis:c.clone(),w:-c.dot(a),score:0,d:B,key:z.k},f.push(de)),de.score+=oe}let P=null,N=0;for(let R of f){let H=R.score*(1-Math.min(.74,Math.max(0,R.d-33)/(_-28)));H>N&&(N=H,P=R)}return N>7&&(P.strength=Math.min(1,(N-7)/20)),{pane:N>7?P:null,water:S,pool:C}}return A}function Kh(i,e,t,n,s){let r=()=>new At(2,2,{minFilter:yt,magFilter:yt,depthBuffer:!0,stencilBuffer:!1}),a=r(),o=r(),c=new Vt,l=new K,d=new K,g=new K,u=new K,h=new ut,m=new Ze,v=n.map(C=>({center:new K(...C.slice(0,3)),normal:new K(...C.slice(3,6)).normalize(),thick:C[6],height:C[7],width:C[8]})),f=Jh(),p={focus:"",area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0},M=new Xe,E=new Xe,y="",A=null;function T(C){let P=null,N=1/0;for(let R of v){if(Math.abs(C.z-R.center.z)>R.height+.01)continue;g.subVectors(C,R.center);let H=g.dot(R.normal),q=g.x*R.normal.y-g.y*R.normal.x;Math.abs(H)>8.8||Math.abs(H)<R.thick||Math.abs(q)>R.width+.147||l.dot(R.normal)*Math.sign(H)>.77||g.lengthSq()<N&&(P=R,N=g.lengthSq())}return P}function x(C,P,N,R,H,q,z,$,D,Q,B,ne){let se=Math.min(.97,Math.sqrt(z/(R*H)));q.setSize(Math.max(4,Math.round(R*se)),Math.max(4,Math.round(H*se)));let Y=C.position;u.set($.x,$.y,$.z),c.copy(C),c.position.addScaledVector(u,-2*(u.dot(Y)+$.w)),C.getWorldDirection(l).reflect(u),c.up.setFromMatrixColumn(C.matrixWorld,1).reflect(u),c.lookAt(d.copy(l).add(c.position)),c.updateMatrixWorld(!0),c.projectionMatrix.elements[8]*=-1,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),D.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let oe=t.refPlane.value,de=t.quality.value,pe=i.getClearAlpha();i.getClearColor(m),t.refPlane.value=h.copy($),h.w-=ne,t.reflection.value=-1,t.quality.value=Q,N.night&&N.cut>81&&(s.clip.value.copy(h),s.scale.value=q.height*1.22,s.lights.visible=!0);try{P.refresh(c,Y,N,B),i.setClearColor(0,0),i.setRenderTarget(q),i.clear(),i.render(e,c)}finally{i.setRenderTarget(null),i.setClearColor(m,pe),s.lights.visible=!1,s.clip.value.set(0,0,0,1),t.refPlane.value=oe,t.quality.value=de,t.reflection.value=0}}function _(C,P){t.reflection.value=C?1:0,t.wallReflection.value=C==="wall"?1:0,t.refWater.value=C?a.texture:null,t.paneWeight.value=P?P.strength:0,t.paneMap.value=P?o.texture:null,p.focus=P?P.key:"",p.area=P?P.score:0}function U(){y="",A=null}function S(C,P,N,R,H,q){if(_("",null),p.water=p.pool=p.elapsed=p.total=0,C.isOrthographicCamera||N.clay||N.isolate||N.cut<.7)return;let z=C.position;if(z.z>192)return;C.getWorldDirection(l);let $=T(z);if(!$&&(!q||P.running))return;let D=performance.now(),Q=N.performance==="fine",B=[R,H,q,P.loaded.size,t.textures.value,t.inside.value,t.nearShading.value,N.performance,N.key,N.trees,N.people,N.roof,N.era,N.land,N.inside,N.recital,N.train,N.cut,N.night,N.gold,N.sunAz,N.sunEl,N.lowEl].join("|");if(B===y&&A&&M.equals(C.matrixWorld)&&E.equals(C.projectionMatrix)){_(A.mask,A.pane),p.water=A.water,p.pool=A.pool,p.hits++;return}U();let ne="",se=null,Y=t.refPlane.value;if($){let oe=Math.sign(g.subVectors(z,$.center).dot($.normal));u.copy($.normal).multiplyScalar(oe),Y.set(u.x,u.y,u.z,-u.dot($.center)-$.thick),ne="wall"}else{let oe=f(C,P.meshes,Q?123:87);p.elapsed=performance.now()-D,p.water=oe.water,p.pool=oe.pool,z.x>96&&z.y>553&&z.y<666&&z.x<174&&z.z<38&&oe.pool?ne="pool":oe.water&&!N.inside&&(ne="water"),ne&&(t.refLevel.value=ne==="pool"?.434:-.72,Y.set(0,0,1,-t.refLevel.value)),z.z<148&&N.cut>1.5&&(se=oe.pane)}if(ne&&(x(C,P,N,R,H,a,q?Q?189e4:$?14e5:882e3:218e3,Y,t.refProjection.value,$?.576:.27,q?$?.785:.468:.21,0),p.liquid++),se){let oe=se.axis,de=t.panePlane.value.set(oe.x,oe.y,oe.z,se.w);x(C,P,N,R,H,o,Q?138e4:583200,de,t.paneProjection.value,Q?.46:.263,Q?.613:.392,.051),p.passes++}return _(ne,se),M.copy(C.matrixWorld),E.copy(C.projectionMatrix),y=B,A={mask:ne,pane:se,water:p.water,pool:p.pool},p.total=performance.now()-D,!!(se||ne)}return{update:S,invalidate:U}}var Qh=`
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
`,eu=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,tu=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,nu=`
  precision highp sampler2DArray;
  ${Wh}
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
  ${Rl}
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
        evening+=inside*(min(glow*.28,vec3(.53))*base*vec3(1.,.892,.805)+shine*(.068+.147*fres));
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
    if(selected>.0)col=mix(col,night>.5?vec3(.972,.782,.434):vec3(.087,.711,.597),selected*(.13+.15*fres));
    if(cut<90.&&cut-xyz.z<clamp(dst*.0019,.027,.123))col=mix(col,vec3(1.,.424,.209),.91);
    // Keep aerial terrain legible, even when off-campus context is on.
    float horizon=outside*(1.-smoothstep(46.,156.,cameraPosition.z));
    float fog=mix(.214*smoothstep(280.,4370.,dst),1.-exp(-pow(max(0.,dst-142.)/1740.,1.25)),horizon);
    col=mix(col,paper,fog);
    gl_FragColor=vec4(col,opacity);
  }
`;function iu(){let i=new Fn(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function su(i){let e=await Nh(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let c=new Image;c.src=e[o],await c.decode(),s.drawImage(c,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new Fn(r,t,t,e.length);return a.format=rn,a.generateMipmaps=!0,a.magFilter=yt,a.minFilter=sn,a.wrapS=a.wrapT=ci,a.anisotropy=4,a.needsUpdate=!0,a}var jh=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,h0=`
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
  ${Rl}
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
    if(quality>.44&&z<nf.y*.98)c*=mix(ambient(aligned,z),1.,smoothstep(.56,8.,blur));
    c=(c-.427)*1.043+.430;
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.06);
    c+=.0018*(noise0(gl_FragCoord.xy)-.5);
    if(layer.a<.999)c=mix(overhead(),clamp(c,0.,1.),layer.a);
    gl_FragColor=vec4(c,weight);
  }
`,Ll=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function ru(i,e){let t=new Zn,n=new An(-1,1,1,-1,.1,2),s=new At(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new ln(2,2,Zt);let r=new At(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a={daylight:e.daylight,daylightReady:e.daylightReady,image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new We},nf:{value:new We},lens:{value:new We},offset0:{value:new We},skyTurn:{value:new Ve},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},o=new Et({uniforms:a,vertexShader:jh,fragmentShader:h0,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new Et({uniforms:{pic:{value:r.texture}},vertexShader:jh,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),l=new Ot(new Kn(2,2),o);l.frustumCulled=!1,t.add(l);let d=new Xe,g=new Ze,u=0,h=0,m=0,v=0,f=0;function p(){f++,u&&(clearTimeout(u),u=0),h&&(cancelAnimationFrame(h),h=0)}function M(E,y,A,T,x,_=1){p();let U=f;s.samples!==x&&(s.dispose(),s.samples=x),s.setSize(A,T),a.nf.value.set(y.near,y.far);let S=y.isOrthographicCamera;a.ortho.value=S?1:0,a.lens.value.set(1/y.projectionMatrix.elements[0],1/y.projectionMatrix.elements[5]),a.pixel.value.set(1/A,1/T),a.skyTurn.value.setFromMatrix4(y.matrixWorld),d.copy(y.projectionMatrix),v=Math.min(_,Ll.length),m=0;let C={};function P(){if(h=0,U!==f||m&&(document.hidden||i.getContext().isContextLost()))return;let N=m,R=y.projectionMatrix.elements,H=S?12:8;R[H]+=(S?-2:2)*Ll[N][0]/A,R[H+1]+=(S?-2:2)*Ll[N][1]/T,y.projectionMatrixInverse.copy(y.projectionMatrix).invert();let q=N*2.39996323;e.kernel.value.set(Math.cos(q),Math.sin(q)),a.offset0.value.set(R[8],R[9]);let z=i.getClearAlpha(),$=i.autoClear;i.getClearColor(g);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(E,y),N||(C.tris=i.info.render.triangles,C.calls=i.info.render.calls,C.tris>43e5&&v<=5&&(v=Math.min(v,3)),v>1&&r.setSize(i.domElement.width,i.domElement.height)),l.material=o,a.weight.value=1/(N+1),i.autoClear=!N,i.setRenderTarget(v>1?r:null),i.render(t,n),v>1&&(i.autoClear=!0,i.setRenderTarget(null),l.material=c,i.render(t,n)),m++}finally{i.autoClear=$,i.setRenderTarget(null),i.setClearColor(g,z),e.kernel.value.set(1,0),y.projectionMatrix.copy(d),y.projectionMatrixInverse.copy(d).invert()}m<v&&U===f&&(N===0?u=setTimeout(()=>{u=0,U===f&&(h=requestAnimationFrame(P))},207):h=requestAnimationFrame(P))}return P(),C}return{apply:M,stop:p,stats:()=>[s.width,s.height,s.samples],status:()=>({max:v,passes:m,active:!!(u||h)})}}var vi=i=>Math.PI*i/180,Dl=i=>i*180/Math.PI,Bt=(i=0,e=0,t=0)=>new K(i,e,t),ot=(i,e,t)=>Math.max(e,Math.min(t,i)),ro=42.7,sr={roll:0,sx:0,sy:0,clip:0},ni=Math.PI*.5-1e-6,Mn=.075,Oi=11200;function u0(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new Ka({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=en,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function d0(i){let e=(t,n=0)=>{let s=t===1,r=new Et({vertexShader:Qh,fragmentShader:nu,uniforms:{...i,pass:{value:t},selected:{value:n}},side:$t,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function f0(i,e,t){let n=new An(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new At(e,e,{minFilter:Tt,magFilter:Tt,depthBuffer:!0,stencilBuffer:!1,format:Qn});s.depthTexture=new ln(e,e,Zt),t.depth0.value=s.depthTexture;let r=new Et({colorWrite:!1,side:$t,uniforms:{cut:t.cut},vertexShader:eu,fragmentShader:tu}),a=Bt(0,0,0),o=Bt(),c=Bt(),l=Bt(),d,g=0,u=0,h=!0;function m(M,E,y,A,T,x){if(T.performance==="fast"||T.night||y.d>85||e<2048){t.nearShading.value=0,u=0;return}let _=y.d>51?48:y.d>27?31:y.d>14?22:y.d>8?13:y.d>4?8:y.d>2.4?5:y.d>1.3?3:y.d>.44?1.42:y.d>.183?.286:.116;if(l.set(y.x,y.y,y.z),y.d>2.4&&l.lerp(A,.227),!h&&u===_&&c.distanceTo(l)<.157*_){t.nearShading.value=1;return}if(!x){u&&c.distanceTo(l)>_*.63&&(t.nearShading.value=0);return}d||(g=e>=4096?2048:1024,d=new At(g,g,{depthBuffer:!0,minFilter:Tt,magFilter:Tt,stencilBuffer:!1,format:Qn}),t.depthLocal.value=d.depthTexture=new ln(g,g,Zt)),c.copy(l),u=_,h=!1;let U=_<.5?35:_<4?181:246+3.5*_;n.left=n.bottom=-_,n.top=n.right=_,n.near=.1,n.far=U,n.position.copy(t.sun.value).multiplyScalar((U+.1)*.5).add(l),n.lookAt(l),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let S=_*2/g;t.biasLocal.value.set(1/g,S/(U-.1),.0116*(U-.1)/S),t.nearShading.value=1,E.refresh(n,A,T,T.performance==="fine"?.95:.82,!0,_),M.overrideMaterial=r,i.setRenderTarget(d),i.clear(),i.render(M,n),i.setRenderTarget(null),M.overrideMaterial=null}let v=0,f=!0;function p(M,E,y,A,T,x){m(M,E,y,A,T,x);let _=y.d>915?1208:y.d>432?631:y.d>208?306:y.d>98?182:y.d>46?104:y.d>16?58:34;return _>1150?o.set(3,0,5):(o.set(y.x,y.y,Math.max(0,y.z*.73)),y.d<85&&o.lerp(A,.37)),!f&&v===_&&a.distanceTo(o)<_*.223||!x&&v>0?!1:(f=!1,v=_,a.copy(o),n.left=n.bottom=-_,n.top=n.right=_,n.near=1,n.far=_*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,_*2/(e*(n.far-n.near))),E.refresh(n,A,T,_>916?.63:.88,!0),M.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(M,n),i.setRenderTarget(null),M.overrideMaterial=null,!0)}return{update:p,redo(){f=h=!0}}}var Bi=i=>Bt(i.x,i.y,i.z);function au(i,e,t,n){let{renderer:s,soft:r,light:a}=u0(i),o=matchMedia("(pointer:coarse)").matches,c=new Vt(ro,1,1,11270);c.up.set(0,0,1);let l=new An(-1,1,1,-1,1,12500);l.up.set(0,0,1);let d=c,g=new Zn,u=Gh(t.lamps);g.add(u.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},m={optics:{value:new We},daylight:{value:qh()},daylightReady:{value:0},paneWeight:{value:0},panePlane:{value:new ut},paneMap:{value:null},paneProjection:{value:new Xe},refPlane:{value:new ut(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new Xe},sun:{value:Bt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:Bt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:iu()},depth0:{value:null},shadow0:{value:new Xe},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new Xe},biasLocal:{value:Bt()},kernel:{value:new We(1,0)},bias0:{value:new We},irradiance:{value:u.tex}},v=Hh(t.extras||[],m),f=d0(m),p=Kh(s,g,m,t.mirrors||[],u),M=s.capabilities.maxTextureSize,E=f0(s,Math.min(M,r||o?2048:4096),m),y=ru(s,m),A=new Ot(new Kn(28e3,28e3),f.paper);for(let k of["dye","recipe"])A.geometry.setAttribute(k,new Ft(new Uint8Array(16),4));A.position.z=-9.74,A.renderOrder=100,g.add(A);let T=new io(g,e,f,k=>{k!=="city"&&E.redo(),Le(!1)},n.packet);T.take(t);let x=kh(T),_={...sr,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:ro,ortho:!1},U=1,S=1,C=!1,P=0,N=null,R=!0,H=0,q=0,z=0,$=0,D=[],Q,B,ne=!1,se=r?.54:a?.88:1,Y=0,oe=0,de,pe=new Hs,fe=new We,Oe=new un,it=(k=_)=>{let F=Math.cos(k.tilt);return Bt(-Math.sin(k.az)*F,Math.cos(k.az)*F,-Math.sin(k.tilt))},Ce=(k=_)=>Bi(k).addScaledVector(it(k),-k.d);function Ge(k){let F=k.ortho?ot(k.fov,2,178):ot(k.fov,3.2,137);d=k.ortho?l:c;let G=Bi(k),O=k.d;if(d.position.copy(Ce(k)),d.lookAt(G),k.roll&&d.rotateZ(k.roll),k.ortho){let I=O*Math.tan(vi(F)*.5);d.left=-I*U/S,d.right=-d.left,d.top=I,d.bottom=-I,d.near=.01}else{d.fov=F,d.aspect=U/S;let I=Math.max(0,(d.position.z-88)*.213);d.near=ot(Math.max(I,62e-5*O),Math.min(.083,O*.065),O*.23),d.near=Math.max(.012,Math.min(395,d.near))}if(d.near=Math.max(d.near,Math.min(O*.39,k.clip||0)),d.far=Math.max(k.ortho?11500:7950,O+4100),d.updateProjectionMatrix(),!k.ortho&&(k.sy||k.sx)){let I=d.projectionMatrix.elements;I[8]=k.sx*S/U,I[9]=k.sy,d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}d.updateMatrixWorld(!0)}function lt(){let k=U/S<.97,F={...sr,x:24,y:7,z:8,az:.565,tilt:k?1.038:.875,d:2180,fov:ro,ortho:!1};for(let G=0;G<6;++G){Ge(F);let O=2,I=-2,X=2,J=-2,ce=Bt();for(let we of T.fit)ce.copy(we).project(d),O=Math.min(O,ce.x),I=Math.max(I,ce.x),X=Math.min(X,ce.y),J=Math.max(J,ce.y);let ae=Math.tan(vi(d.fov)/2)*F.d,he=(I+O)*.5*ae*d.aspect,xe=((J+X)*.5+(k?.034:.002))*ae/Math.sin(F.tilt);F.x+=Math.cos(F.az)*he-Math.sin(F.az)*xe,F.y+=Math.sin(F.az)*he+Math.cos(F.az)*xe,F.d*=Math.max((I-O)/(k?1.817:1.67),(J-X)/(k?1.39:1.814))}return F}function Le(k=!1){y.stop(),k&&(R=!1,oe++,ne=!0,q=performance.now()+126,n.changing?.()),!P&&C&&(P=requestAnimationFrame(ct))}function ct(k){if(P=0,!C)return;if(N){let re=ot((k-N.start)/N.ms,0,1),ge=re*re*(3-2*re);for(let De of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])_[De]=ps.lerp(N.a[De],N.b[De],ge);_.d=Math.exp(ps.lerp(Math.log(N.a.d),Math.log(N.b.d),ge)),re>=1?(Object.assign(_,N.b),N=null):Le()}let F=n.before?.()||!1;F&&Le(!0);let G=!!(N||F||ne||q>k);ne=!1,G&&!N&&(clearTimeout(H),H=setTimeout(()=>Le(!1),148));let O=h.performance==="fine",I=h.performance==="fast";if(G&&$&&k-z>0){let re=k-z;Y=ot(Y+(re>50?-4:re>39?-1:re<25?1:0),-9,22),Y<=-9&&(se=r?.39:se>.91?.85:se>.747?.711:.599,Y=0),Y>=22&&(se=r?.54:se<.703?.711:se<.827?.85:1,Y=0)}$=G?k:0,z=k,Ge(_);let X=d.position,J=X.z<103&&_.tilt<.567;h.land=!h.isolate&&(h.city||J);let ce=G?se<.67||I?.19:r||a||h.inside?.239:.311:I?.55:O?1:.948,ae=m.paper.value;h.night?ae.set(.08,.129,.184):h.clay?ae.set(.908,.926,.922):ae.set(.891,.919,.917),h.land&&ae.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),m.quality.value=ce,m.night.value=+h.night,m.clay.value=+h.clay,m.cut.value=h.cut,j();let he=h.gold&&!h.clay&&!h.night;m.gold.value=+he;let xe=vi(h.sunAz),we=vi(he?h.lowEl:h.sunEl);m.sun.value.set(Math.cos(we)*Math.cos(xe),Math.cos(we)*Math.sin(xe),Math.sin(we)),he&&ae.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),v.update(X,_,h),m.outside.value=h.land?1:0,A.visible=!1,u.lights.visible=!1,(!G||T.loaded.size===1)&&T.request(_,d,h,h.land),!B&&(h.land||_.d<380)&&!G&&!I&&(B=Yh(Math.min(M,r||o?1024:4096)).then(re=>{m.daylight.value.dispose(),m.daylight.value=re,m.daylightReady.value=1,p.invalidate(),Le()}).catch(re=>console.warn("\u5929\u5149\u8D34\u56FE\u4E0D\u53EF\u7528",String(re)))),!Q&&(_.d<630||O)&&!G&&!I&&(Q=su(o||r?512:1024).then(re=>{m.tiles.value.dispose(),m.tiles.value=re,m.textures.value=1,Le()}).catch(re=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String(re)))),!G&&!de&&T.loaded.has("leaves")&&T.loaded.has("plants")&&(de=Vh(s,T,m,o||r)),E.update(g,T,_,X,h,!G)&&p.invalidate(),T.refresh(d,X,h,ce),p.update(d,T,h,U,S,!G&&!I&&(!r||O))&&T.refresh(d,X,h,ce),A.visible=!h.land,u.lights.visible=h.night&&!h.isolate&&h.cut>81;let ue=G?Math.min(1.05,devicePixelRatio||1)*se:Math.min(O?2:1.66,Math.max(r||I?1:1.177,devicePixelRatio||1)),Fe=Math.min(ue,Math.sqrt((G?r?546e3:a?124e4:185e4:r?186e4:O?574e4:I?202e4:336e4)/(U*S))),_e=Math.max(2,Math.round(U*Fe)),Ke=Math.max(2,Math.round(S*Fe)),He=Math.round(U*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(U*S)))),st=Math.round(S*He/U);(i.width!==He||i.height!==st)&&s.setSize(He,st,!1),u.scale.value=Ke*1.2;let Kt=!G&&!r&&!I?Math.min(s.capabilities.maxSamples,4):0,Rn=G||T.running||I||r||o&&!O?1:O?o?5:9:5,W=y.apply(g,d,_e,Ke,Kt,Rn);if(n.display(_,d,h,U,S,{...W,id:oe,busy:G,soft:r,light:a,detail:T.loaded.size,eye:X}),!G&&!T.running){let re=D;D=[];for(let ge of re)ge();n.settled?.()}}function gt(){let k=i.clientWidth,F=i.clientHeight;!k||!F||!C||k===U&&F===S||(U=k,S=F,R&&!N&&Object.assign(_,lt()),Ge(_),Le())}function zt(k){C=k,k?(gt(),Le()):(y.stop(),N=null,clearTimeout(H),cancelAnimationFrame(P),P=0)}i.addEventListener("webglcontextrestored",()=>{p.invalidate(),E.redo(),Le()}),new ResizeObserver(gt).observe(i);function $e(k){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(F=>F in k&&h[F]!==k[F])&&E.redo(),Object.keys(k).some(F=>F!=="hover"&&F!=="names"&&F!=="tint")&&(oe++,n.changing?.()),Object.assign(h,k),Le()}let rt=()=>{N=null,R=!1};function ft(k,F=!1,G=567){rt(),Qe=null;let O={..._,...k};O.az=_.az+Math.atan2(Math.sin(O.az-_.az),Math.cos(O.az-_.az)),O.d=ot(O.d,Mn,Oi),O.tilt=ot(O.tilt,-ni,ni),oe++,n.changing?.(),q=0,ne=!1,F||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(_,O),Ge(_),Le()):(O.ortho!==_.ortho&&(_.ortho=O.ortho),N={start:performance.now(),a:{..._},b:O,ms:G},Le())}function Ht(k,F,G=!1){if($e({key:k||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!k||k==="overview"){ft(lt(),G),R=!0;return}let[O,I,X]=F.xy,J=T.sites.get(k),ce=J?J.getSize(Bt()).length()*.5:45,ae=J?Math.max(.52,X*.392):Math.min(6,Math.max(1,X*.593)),he=ot(ce*3.35/Math.max(.367,Math.min(1,U/S)),44,845),xe={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[k]??.603;ft({...sr,x:O,y:I,z:ae,d:he,az:xe,tilt:J?.49:.477,fov:ro,ortho:!1},G)}function bt(k,F=!1,G=!0){let O=k,I=Bt(...O.eye),X=Bt(...O.direction||O.dir).normalize(),ce=Math.hypot(X.x,X.y)<1e-5&&O.up?Math.atan2(O.up[0]*X.z,-O.up[1]*X.z):Math.atan2(-X.x,X.y),ae=ot(Math.asin(ot(-X.z,-1,1)),-ni,ni),he=Math.min(U/S,O.ratio||1.5625),xe=O.target?Bt(...O.target):Bi(_),we=ot(I.distanceTo(xe),Mn,Oi),ue=O.ortho>0?Dl(2*Math.atan(O.ortho/(2*he*we))):ot(Dl(2*Math.atan(18/Math.max(6,O.focal||O.lens)/Math.max(Math.min(.94,12.08/Math.max(6,O.focal||O.lens)),he))),13,136),Ee=I.clone().addScaledVector(X,we),[Fe,_e]=O.shift||[0,0],He={roll:O.up?Math.asin(ot(-Math.cos(ce)*O.up[0]-Math.sin(ce)*O.up[1],-1,1)):0,sx:2*he*Fe,sy:2*he*_e,clip:O.near||0},st=+O.id;$e({hover:"",key:O.site,inside:F,sunAz:O.sun?.[0]??-103,sunEl:O.sun?.[2]??37.79,lowEl:O.sun?.[3]??12.3,gold:!!O.sun?.[1],recital:st>=291&&st<=293,walk:!O.ortho&&we>1.51&&(F||I.z<5.7),isolate:!1,cut:165,era:[323,324].includes(st)?323:[38,100].includes(st)?st:0,train:[223,224,225].includes(st),roof:[201,205,207].includes(st)?1:0,tint:!1,focal:!1}),ft({...Ee,...He,d:we,az:ce,tilt:ae,fov:ue,ortho:O.ortho>0},G,617)}function je(k=U/2,F=S/2,G="any"){Ge(_),fe.set(k*2/U-1,1-F*2/S),pe.setFromCamera(fe,d);let O=d.isOrthographicCamera?1:Math.max(.001,pe.ray.direction.dot(it()));pe.near=d.near/O,pe.far=d.far/O;let I,X=1/0,J=[],ce=Bt(),ae=pe.ray.origin;for(let xe of T.meshes){let we=xe.userData;if(!xe.visible||we.l==="city"||we.glass&&G!=="site")continue;let ue=xe.geometry.boundingBox;we.move?J.push([0,xe]):pe.ray.intersectsBox(ue)&&(ue.clampPoint(ae,ce),J.push([ce.distanceTo(ae),xe]))}if(G!=="site"&&_.d<=149)for(let xe of T.batches){if(!xe.pickable||!pe.ray.intersectsBox(xe.cull))continue;xe.cull.clampPoint(ae,ce);let we=ce.distanceTo(ae);for(let ue of xe.slots)ue?.visible&&J.push([we,ue])}J.sort((xe,we)=>xe[0]-we[0]);let he=[];for(let[xe,we]of J){if(xe>=X)break;pe.far=X,he.length=0,we.raycast(pe,he);for(let ue of he)ue.distance>=X||ue.point.z>h.cut+.001||(I=ue,X=ue.distance)}if(I)return{p:I.point,key:I.object.userData.k||"",object:I.object.name};if(G==="plane"){let xe=Oe.setFromNormalAndCoplanarPoint(it(),Bi(_));return{p:pe.ray.intersectPlane(xe,Bt())||Bi(_),key:""}}return null}function Z(k,F){return je(k,F,"site")?.key||""}function It(k){k.d=ot(k.d,Mn,Oi),k.tilt=ot(k.tilt,-ni,ni),k.az=Math.atan2(Math.sin(k.az),Math.cos(k.az));let F=Ce(k),G=.104;for(let I of["20","21","88"]){let X=T.sites.get(I);X&&F.x>X.min.x-2&&F.x<X.max.x+2&&F.y>X.min.y-2&&F.y<X.max.y+2&&(G=Math.min(G,X.min.z+.106))}F.x>210&&F.x<311&&F.y<-331&&F.y>-401&&(G=-.646),F.z<G&&(k.z+=G-F.z),h.walk||(k.z=ot(k.z,-8,Math.max(166,.135*k.d))),Ce(k).z<G&&(k.tilt=Math.asin(ot((G-k.z)/k.d,-.999995,.999995)));let O=Math.max(1350,k.d*.74);return h.walk||(k.x=ot(k.x,-O,O),k.y=ot(k.y,-O,O)),k}let pt,Qe;function Se(k,F=U/2,G=S/2){rt();let O=_,I=performance.now(),X=it(),J=Ce(),ce=!h.walk&&!O.ortho&&O.d<Mn+1e-5;if(h.walk&&(k<=1||O.fov<91)||ce&&(k<1||O.fov<12.9999)){let He=ot(O.fov*k,ce?3.2:Math.min(O.fov,13),ce&&k>1?13:136);if(Math.abs(He-O.fov)<1e-5)return;Ge(O),fe.set(2*F/U-1,1-2*G/S),pe.setFromCamera(fe,d);let st=pe.ray.direction,Kt=Math.tan(vi(He)*.5),Rn=(fe.x*U/S+O.sx)*Kt,W=(fe.y+O.sy)*Kt,re=Math.cos(O.roll),ge=Math.sin(O.roll),De=Rn*re-W*ge,qe=Rn*ge+W*re,ht=st.z*Math.sqrt((1+De*De+qe*qe)/(1+qe*qe)),vt=Math.atan(qe)-Math.asin(ot(ht,-1,1)),an=Math.atan2(-st.x,st.y)+Math.atan2(De,Math.cos(vt)+qe*Math.sin(vt));Math.abs(O.tilt)<1.519&&Math.abs(vt)<=ni&&(O.az=an,O.tilt=vt),O.fov=He,Object.assign(O,J.addScaledVector(it(),O.d)),Le(!0);return}h.walk&&$e({walk:!1,inside:!1});let ae=h.inside?J.clone():null;if(!Qe||!pt||I-pt>487||Math.hypot(Qe.x-F,Qe.y-G)>6){let He=je(F,G,"plane").p;if(!O.ortho&&O.d<2.7){let st=He.clone().sub(J);st.dot(X)>O.d*2.62&&He.copy(J).addScaledVector(st,O.d/st.dot(X))}Qe={x:F,y:G,p:He,sign:Math.sign(k-1)}}pt=I;let xe=Qe.p,we=xe.clone().sub(J).dot(X),ue=h.inside?Math.max(O.d*1.24,.6):Math.max(O.d*2.6,38),Ee=O.ortho?O.d:we>.025?ot(we,Mn,ue):O.d,Fe=ot(Ee*k,Mn,Oi),_e=Fe/Ee,Ke=xe.clone().sub(J).addScaledVector(X,-we);if(O.ortho)Object.assign(O,Bi(O).addScaledVector(Ke,1-_e),{d:Fe});else{let He=J.addScaledVector(X,Ee).addScaledVector(Ke,we>.025?(Ee-Fe)/we:1-_e),st=Fe;if(He.z<-6&&X.z<-.05){let Kt=Math.min(Fe-Mn,(He.z+6)/X.z);He.addScaledVector(X,-Kt),st-=Kt}if(He.z>151&&X.z>.05){let Kt=Math.min(Fe-Mn,(He.z-151)/X.z);He.addScaledVector(X,-Kt),st-=Kt}Object.assign(O,He,{d:st})}O.d>128&&!h.walk&&(h.inside=!1),ae&&x(O,h,ae,Ce(),!1,!0),It(O),Le(!0)}function xt(k=U/2,F=S/2){let G=je(k,F);if(!G)return null;let O=G.p,I=Ce(),X=O.clone().sub(I),J=Math.max(.001,X.length());X.divideScalar(J);let ce=Math.asin(ot(-X.z,-1,1)),ae=Math.atan2(-X.x,X.y),he=ot((_.ortho?_.d:J)*.48,Mn,Oi),xe=It({..._,...sr,x:O.x,y:O.y,z:O.z,az:ae,tilt:ce,d:he,ortho:!1});!h.walk&&xe.d<3.2&&(xe.fov=Math.min(58,xe.fov)),!_.ortho&&J*.48<Mn&&(xe.fov=Math.max(3.2,Dl(2*Math.atan(Math.tan(vi(_.fov)*.5)*J*.48/Mn))));let we=h.focal?{fx:O.x,fy:O.y,fz:O.z}:{};return $e({walk:!1,hover:"",...we}),ft(xe,!1,407),G}function Ne(k,F,G=!1){rt(),Qe=null;let O=_,I=h.inside&&!h.walk?Ce():null;if(G){let X=Math.cos(O.roll)*k+Math.sin(O.roll)*F;F=-Math.sin(O.roll)*k+Math.cos(O.roll)*F,k=X;let J=2*Math.tan(vi(O.fov)*.5)*Math.min(O.d,h.walk?6:Oi)/S,ce=Math.cos(O.az),ae=Math.sin(O.az),he=Math.sin(O.tilt);O.x+=(-k*ce-F*he*ae)*J,O.y+=(-k*ae+F*he*ce)*J,O.z+=Math.cos(O.tilt)*F*J}else{let X=Ce(),J=h.walk?vi(O.fov)*.98/S:Math.PI*1.39/Math.max(620,U);O.az+=k*J,O.tilt=ot(O.tilt-F*J,-ni,ni),h.walk&&Object.assign(O,X.addScaledVector(it(),O.d))}I&&x(O,h,I,Ce(),!G),It(O),Le(!0)}function Be(k,F,G,O=1){rt(),Qe=null;let I=_,X=Math.cos(I.az),J=Math.sin(I.az),ce=(I.d<1.51?ot(I.d*.91,.072,1.46):ot(I.d*.556,2.21,773))*O;if(I.x+=ce*(X*k-J*F),I.y+=ce*(J*k+X*F),I.z+=ce*G,It(I),h.walk){let ae=Ce(I);if(G&&I.tilt>.15&&(I.z<-7.99||I.z>Math.max(166,.135*I.d))){let xe=ot(I.z,-7.99,Math.max(166,.135*I.d));I.d=ot((ae.z-xe)/Math.sin(I.tilt),Mn,Oi),Object.assign(I,ae.clone().addScaledVector(it(I),I.d))}let he=Math.max(1700,1.36*I.d,Math.abs(ae.z)*1.8);I.x+=ot(ae.x,-he,he)-ae.x,I.y+=ot(ae.y,-he,he)-ae.y}Le(!0)}function L(k){rt(),Qe=null,k&&(_.ortho=!1),$e({walk:k,hover:""}),Le()}function b(k=U/2,F=S/2){let G=je(k,F);if(!G)return;let O=G.p.clone();O.z+=1.64;let I=_,X={...I,...sr,d:6,tilt:.026,fov:65,ortho:!1},J=O.addScaledVector(it(X),X.d);return $e({walk:!0,hover:"",focal:!1}),ft({...X,...J},!1,410),G}function j(){let k=m.optics.value;if(k.set(0,0),!h.focal||h.clay||h.cut<90)return k;let F=Bt(h.fx,h.fy,h.fz).applyMatrix4(d.matrixWorldInverse),G=-F.z;return!Number.isFinite(G)||G<Math.max(d.near,.024)||G>d.far||(F.applyMatrix4(d.projectionMatrix),Math.max(Math.abs(F.x),Math.abs(F.y))>1.26)||k.set(G,Math.min(1,U/S)*ot(h.strength,1,100)*198e-6),k}function me(k,F){if(h.clay||h.cut<90)return null;let G=je(k,F,"optical");return G?($e({focal:!0,fx:G.p.x,fy:G.p.y,fz:G.p.z}),j().x):null}function le(){return Ge(_),{eye:d.position.toArray(),target:Bi(_).toArray(),up:Bt().setFromMatrixColumn(d.matrixWorld,1).toArray(),optics:j().toArray(),fov:_.fov,shift:[_.sx*S/U*.5,_.sy*S/U*.5],ortho:_.ortho?2*d.right:0,near:d.near,width:U,height:S,mode:{...h},cursor:{..._,az:Math.atan2(Math.sin(_.az),Math.cos(_.az))}}}function ve(){return new Promise(k=>{D.push(k),Le()})}return{samples:y.status,enable:zt,style:$e,request:Le,fly:ft,locate:Ht,shoot:bt,cursor:_,mode:h,pick:Z,hit:je,focus:xt,move:Be,walk:L,ground:b,zoom:Se,drag:Ne,frame:le,idle:ve,resize:gt,cancel:rt,aperture:me,valid:k=>T.sites.has(k),isBusy:()=>!!N||T.running||ne||q>performance.now()}}function ou(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,c=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),l,d="",g=!1,u,h,m,v=i.parentElement.querySelector("#spNames");function f(S,C,P){i.addEventListener(S,C,P),v.addEventListener(S,C,P)}function p(){let S=e.engine();clearTimeout(u),s.hidden=!0,i.classList.remove("sp-point"),S?.mode.hover&&S.style({hover:""})}function M(){clearTimeout(h),m=null,a.clear(),o.clear(),p(),i.classList.remove("sp-drag")}let E=0;function y(S){let C=performance.now();return S.timeStamp>0&&S.timeStamp<=C+1?S.timeStamp:C}function A(){return T(performance.now())}function T(S){if(!o.size||document.hidden)return!1;let C=Math.max(0,S-E)*.001;E=Math.max(S,E);let P=+o.has("KeyD")-o.has("KeyA"),N=+o.has("KeyW")-o.has("KeyS"),R=+o.has("KeyE")-o.has("KeyQ");if(!P&&!N&&!R)return!1;let q=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(P,N,R,C*q/Math.max(1,Math.hypot(P,N,R))),!0}function x(){let[S,C]=a.values();return C?[(S[0]+C[0])/2,(S[1]+C[1])/2,Math.hypot(S[0]-C[0],S[1]-C[1])]:[...S,0]}function _(S){let C=e.engine();if(!C||!e.isActive()||a.size||!e.hover()||C.isBusy()){p();return}let P=C.pick(...S);if(!r[P]||C.mode.walk||C.cursor.d<35){p();return}s.textContent=r[P].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(S[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,S[1]-40)+"px",i.classList.add("sp-point"),C.mode.hover!==P&&C.style({hover:P})}f("contextmenu",S=>S.preventDefault()),f("pointerdown",S=>{e.engine()&&(i.focus({preventScroll:!0}),p(),e.contact(),(S.button===0||S.button===1||S.button===2)&&i.setPointerCapture(S.pointerId),a.size?(g=!0,clearTimeout(h),m=null):(l=t(i,S),g=S.button!==0,d=S.target.closest(".sp-label")?.dataset.place||""),a.set(S.pointerId,t(i,S)))}),i.addEventListener("pointermove",S=>{let C=e.engine();if(!C)return;if(!a.has(S.pointerId)){if(S.pointerType==="touch"||a.size)return;let R=t(i,S);clearTimeout(u),u=setTimeout(()=>_(R),126);return}let P=x();a.set(S.pointerId,t(i,S));let N=x();!g&&Math.hypot(N[0]-l[0],N[1]-l[1])<4||(clearTimeout(h),m=null,g=!0,i.classList.add("sp-drag"),C.drag(N[0]-P[0],N[1]-P[1],a.size>1||S.shiftKey||!!(S.buttons&6)),P[2]>0&&N[2]>0&&C.zoom(n(P[2]/N[2],.47,2.12),P[0],P[1]))});function U(S){if(!(!a.delete(S.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!g&&S.type==="pointerup")){let[C,P]=l,N=performance.now();if(d){let R=d;d="",e.place(R);return}if(e.special(C,P))return;if(m&&N-m.then<=318&&Math.hypot(C-m.x,P-m.y)<17){clearTimeout(h),m=null,e.focus(C,P);return}clearTimeout(h),m={x:C,y:P,then:N},h=setTimeout(()=>{if(e.isActive()){if(!a.size){let R=e.engine().pick(C,P);R&&e.choose(R)}m=null}},291)}}for(let S of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(S,U);return i.addEventListener("pointerleave",p),f("wheel",S=>{let C=e.engine();if(!C||S.metaKey)return;S.preventDefault(),p(),clearTimeout(h),m=null;let P=S.deltaMode===1?.045:S.deltaMode===2?.319:S.ctrlKey?.0091:.00199;C.zoom(Math.exp(n(S.deltaY*P,-.392,.392)),...t(i,S))},{passive:!1}),i.addEventListener("keydown",S=>{let C=e.engine();if(!C||S.ctrlKey||S.altKey||S.metaKey||S.isComposing)return;let P={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(c.has(S.code)){o.has(S.code)||(o.size?T(y(S)):E=y(S),o.add(S.code),C.request()),S.key!=="Shift"&&S.preventDefault();return}if(P[S.key])C.drag(...P[S.key],S.shiftKey);else if(S.key==="Home")e.home();else if(["+","="].includes(S.key))C.zoom(.776);else if(S.key==="-")C.zoom(1.289);else if(S.key==="Enter"){let N=i.clientWidth/2,R=i.clientHeight/2;e.special(N,R)||e.focus(N,R)}else return;S.preventDefault()}),window.addEventListener("keyup",S=>{o.has(S.code)&&(T(y(S)),o.delete(S.code))}),window.addEventListener("blur",M),window.addEventListener("pagehide",M),document.addEventListener("visibilitychange",()=>{document.hidden&&M()}),i.addEventListener("blur",()=>o.clear()),{step:A,reset:M,resetHover:p}}var vs=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),Nl=i=>String(i).padStart(3,"0"),Ul=i=>"\u5BFC\u89C8\u8D44\u6E90/thumb/"+Nl(i)+".jpg";function lu(i,e,t,n,s,r){let a=e.places,o=e.views,c=new Set(e.routes.find(B=>B.id==="inside").views),l=new Set(e.routes.find(B=>B.id==="blue").views),d=[26,144,414,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],g=[...new Set([...d,...e.routes[0].views])].filter(B=>o[B]),u=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(B=>e.routes.find(ne=>ne.id===B)).filter(Boolean),h=Object.values(o),m=h.map(B=>B.id),v=[{name:"\u63A8\u8350",id:"top",views:g},...u,{name:"\u5168\u90E8",id:"all",views:m}],p=Object.values(a).filter(B=>B.id!=="overview").map(B=>({p:B,t:vs([B.name,B.tag,B.alias,B.reg].join(" ")),n:vs(B.name)})),M=h.map(B=>({v:B,t:vs(B.title),n:vs(a[B.site]?.name),k:vs(a[B.site]?.alias)})),E=document.createElement("dialog");E.id="spViews",E.setAttribute("aria-labelledby","spViewTitle"),E.innerHTML=`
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
    </div>`,i.append(E);let y=B=>E.querySelector(B),A=y("input"),T=y("#spCategories"),x=y("#spSpots"),_=y("#spThumbs"),U=y("#spMoreWrap"),S=y("#spScroll"),C=[],P,N=[],R=0,H=0;function q(){let B=C.slice(R,R+24),ne=B.map(se=>{let Y=o[se],oe=se===38?"\u4FEE\u7F2E\u524D":se===100?"\u4E34\u65F6\u5C55\u9648":l.has(se)?"\u66AE\u8272":c.has(se)?"\u5BA4\u5185":Y.sun?.[1]?"\u659C\u9633":Y.ortho?"\u9E1F\u77B0":"";return`<button type="button" class="sp-thumb" data-view="${se}"${se===H?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${Ul(se)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${Nl(se)}</span>${oe?'<!----><span class="sp-vtype">'+oe+"</span>":""}</span>
       <span class="sp-vtitle">${t(Y.title)}</span>
      </button>`}).join("");_.insertAdjacentHTML("beforeend",ne),R+=B.length,U.hidden=R>=C.length}function z(){let B=A.value.trim(),ne=vs(B)||B,se=/^\d+$/.test(ne),Y=[];for(let de of T.children)de.setAttribute("aria-pressed",String(!ne&&de.dataset.id===P.id));if(ne){let de=({v:pe,t:fe,n:Oe,k:it})=>se&&+ne===pe.id?80:fe.includes(ne)?25:Oe.includes(ne)?14:it.includes(ne)?4:se&&Nl(pe.id).includes(ne)?2:0;Y=p.filter(pe=>pe.t.includes(ne)).sort((pe,fe)=>+fe.n.includes(ne)-+pe.n.includes(ne)).slice(0,10).map(pe=>pe.p),C=M.map(pe=>[de(pe),pe.v.id]).filter(([pe])=>pe).sort((pe,fe)=>fe[0]-pe[0]).map(pe=>pe[1])}else C=P.views;let oe=`${ne?"\u641C\u7D22\u7ED3\u679C":P.name} \xB7 ${C.length} \u4E2A\u89C6\u89D2`;y("#spTotal").textContent=oe,x.innerHTML=Y.map(de=>`<button type="button" data-go="${de.id}">${n("pin")}${t(de.name)}</button>`).join(""),x.hidden=!Y.length,!C.length&&!Y.length&&(x.hidden=!1,x.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),_.replaceChildren(),R=0,q(),S.scrollTop=0}function $(B="",ne="",se=0){if(H=se,N=v.slice(),ne&&a[ne]){let Y=a[ne],oe=Y.views.length?Y.views:Y.near;oe.length&&N.unshift({name:(Y.tag||Y.name)+(Y.views.length?"":"\u5468\u8FB9"),id:"site",views:oe})}P=N.find(Y=>Y.id===B)||N[0],T.innerHTML=N.map(Y=>`<button type="button" data-id="${t(Y.id)}">${t(Y.name)}</button>`).join(""),A.value="",z(),E.open||E.showModal(),T.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||B==="search"?A.focus():y("[data-popup=cancel]").focus()}function D(){E.open&&E.close()}let Q=B=>{D(),s(B)};return E.addEventListener("click",B=>{if(B.target===E){let Y=E.getBoundingClientRect();(B.clientX<Y.left||B.clientX>Y.right||B.clientY<Y.top||B.clientY>Y.bottom)&&D();return}let ne=B.target.closest("button");if(!ne)return;let se=ne.dataset;if(se.popup==="cancel"){D();return}if(se.popup==="more"){let Y=R;q(),_.children[Y]?.focus({preventScroll:!0}),_.children[Y]?.scrollIntoView({block:"nearest"});return}if(se.view){Q(+se.view);return}if(se.go){D(),r(se.go);return}se.id&&(P=N.find(Y=>Y.id===se.id)),A.value="",z(),se.id||A.focus()}),A.addEventListener("input",z),A.addEventListener("keydown",B=>{if(!B.isComposing){if(B.key==="Escape"){B.preventDefault(),B.stopPropagation(),D();return}B.key==="Enter"&&(C.length?Q(C[0]):x.querySelector("button")?.click()),B.key==="ArrowDown"&&(B.preventDefault(),(x.querySelector("button")||_.querySelector("button"))?.focus())}}),{open:$,close:D,inside:c,blue:l,el:E}}function cu(i,{D:e,H:t,ic:n}){let s=new Map;for(let c of Object.values(e.places)){let l=c.reg?c.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(l)||s.set(l,[]),s.get(l).push(c)}let r=[...s].map(([c,l])=>`<optgroup label="${t(c)}">${l.filter(d=>d.id!=="overview").map(d=>`<option value="${t(d.id)}">${t(d.name)}</option>`).join("")}</optgroup>`).join(""),a=(c,l,d,g="")=>`<button type="button" data-cmd="${c}" title="${d}" aria-label="${d}" ${g}>${n(l)}</button>`,o=(c,l,d=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${c}"${d?" checked":""}><span>${l}</span></label>`;return i.innerHTML=`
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
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function hu(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:c,focusCanvas:l,view:d}=e,g=location.hostname==="127.0.0.1"&&location.protocol==="http:",u=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),m=i.querySelector('[data-cmd="refine"]'),v=0,f=!1,p=!1,M="",E="",y=0,A=!1,T=()=>p||!h.hidden,x={"Content-Type":"application/json","X-Jiading-Viewer":"1"},_=async($,D={})=>{let Q=await fetch("frame/"+$,{method:"POST",cache:"no-store",headers:x,body:JSON.stringify(D)}),B=await Q.json();if(!Q.ok)throw Error(B.message||"\u8FDE\u63A5\u5931\u8D25");return B};async function U(){if(g){try{f=(await _("alive")).ready===!0}catch{f=!1}S()}}function S(){m.setAttribute("aria-pressed",String(!u.hidden)),i.classList.toggle("sp-detail",!u.hidden),i.classList.toggle("sp-rendering",p)}function C(){!g||A||(A=!0,U(),setInterval(U,13e3),_("recall").then(({camera:$})=>{$&&e.remember($)}).catch(()=>{}),window.addEventListener("pagehide",()=>{f&&fetch("frame/bye",{method:"POST",headers:x,body:"{}",keepalive:!0}).catch(()=>{})}))}function P(){!p&&h.hidden||(++v,M&&p&&f&&_("cancel",{id:M}).catch(()=>{}),M="",p=!1,E="",u.style.opacity="1",u.hidden=!0,u.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),S())}function N($){p&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=$,h.hidden=!1)}function R(){g?c("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):c("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let H=$=>new Promise(D=>setTimeout(D,$));async function q(){if(T()){P();return}if(g&&!f&&await U(),!f){R();return}let $=r().mode;if($.cut<90||$.isolate||$.clay){c("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let D=++v;p=!0,y=performance.now(),S();try{if(await r().idle(),D!==v||!a())return;let Q=r().frame();Q.view=d(),N("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let B=await _("make",Q);if(D!==v){_("cancel",{id:B.id}).catch(()=>{});return}M=B.id;for(let ne=0;ne<1200&&D===v;ne++){if(await H(ne<20?370:760),D!==v)return;let se=await _("state",{id:M});if(D!==v)return;if(se.phase==="failed")throw Error(se.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(se.phase==="canceled"){P();return}if(se.phase==="done"){if(E="frame/result/"+M+".jpg",u.src=E,await u.decode(),D!==v)return;p=!1,u.hidden=!1,S();let oe=((performance.now()-y)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${oe} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${E}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let Y=Math.floor((performance.now()-y)/1e3);N(`${se.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${Y} \u79D2`)}if(D===v)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(Q){if(D!==v)return;P(),c("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(Q.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function z($){!E||p||(u.style.opacity=$?"0":"1")}i.addEventListener("click",$=>{let D=$.target.closest("button")?.dataset.r;D==="cancel"&&(P(),l()),D==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),q())}),h.addEventListener("pointerdown",$=>{let D=$.target.closest('[data-r="compare"]');D&&(D.setPointerCapture($.pointerId),z(!0))});for(let $ of["lostpointercapture","pointerup","pointercancel"])h.addEventListener($,()=>z(!1),!0);window.addEventListener("blur",()=>z(!1));for(let $ of["keydown","keyup"])h.addEventListener($,D=>{!D.target.closest('[data-r="compare"]')||![" ","Enter"].includes(D.key)||(D.preventDefault(),z($==="keydown"))});return{connect:C,open:q,showing:T,sync:S,discard:P,idle(){},host:g,async remember($){if(g)return await _("bookmark",$)}}}var p0=i=>i*Math.PI/180,m0=(i=0,e=0,t=0)=>new K(i,e,t),uu="Jiading.inspection.angle.2";var _s=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),du=i=>String(i).padStart(3,"0"),rr=i=>i.toFixed(1).replace(/\.0$/,""),Fl=i=>i<.01?rr(i*1e3)+" \u6BEB\u7C73":i<1?rr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:c,local:l,mobile:d,short:g}=i,u=document.querySelector("#spacePage"),h=e.places,m=e.views,v=Object.values(h),f=W=>u.querySelector(W),p=W=>f('[data-cmd="'+W+'"]'),M=cu(u,i),E=p("dof").querySelector(".ic"),y=f("#spScene"),A=f("#spPlace"),T=f("#spInfo"),x=f("#spStatus"),_=f("#spNames"),U=f("#spHint"),S=f("#spHelp"),C=f("#spSettings"),P=f("#spNote"),N=f("#spProgress"),R=f("#spPlane"),H=f("#spRoof"),q=f("#spTape"),z=f("#spNorth .ic"),$=lu(u,e,t,n,me,j),D,Q,B=0,ne="",se=0,Y=!1,oe=!1,de="",pe=null,fe=[],Oe,it,Ce="",Ge=null,lt=()=>!!document.querySelector("dialog[open]"),Le=()=>Y&&D&&!lt(),ct=()=>y.focus({preventScroll:!0}),gt=$.inside,$e=ou(y,{local:l,limit:c,tip:U,P:h,isActive:Le,engine:()=>D,choose:W=>h[W]&&(D.mode.walk||D.mode.inside||D.cursor.d<43?Be(W):j(W)),place:j,home:le,focus:ve,special:J,hover:()=>!de&&!rt.showing()&&!u.classList.contains("sp-clean"),contact(){C.hidden||G(!1),$e.resetHover(),bt()}}),rt=hu(u,{ic:n,H:t,note:P,engine:()=>D,active:()=>Y,notify:je,info:Z,focusCanvas:ct,view:()=>se,onChange:F,remember(W){Ge||(Ge=W),F()}}),ft=new Map;_.innerHTML=v.filter(W=>W.id!=="overview"&&W.tag).map(W=>`<button type="button" class="sp-label" data-place="${t(W.id)}" aria-label="${t(W.tag)}\uFF0C\u5B9A\u4F4D${t(W.name)}" tabindex="-1">${t(W.tag||g(W))}</button>`).join("");for(let W of _.children)ft.set(W.dataset.place,W);let Ht=[...ft].sort(([W],[re])=>h[W].level-h[re].level);function bt(){clearTimeout(Oe),f("#spToast").hidden=!0}function je(W,re=2580){bt();let ge=f("#spToast");ge.textContent=W,ge.hidden=!1,Oe=setTimeout(bt,re)}function Z(W,re){f("#spNoteTitle").textContent=W,f("#spMessage").innerHTML=re,P.open||P.showModal()}function It(W,re,ge,De){clearTimeout(it),W>0?it=setTimeout(()=>{Y&&(N.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",N.hidden=!1)},255):(N.hidden=!0,De&&je("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function pt(W,re,ge,De,qe,ht){let vt=2*Math.tan(p0(W.fov)*.5)*W.d/qe,an=Math.atan2(Math.sin(W.az),Math.cos(W.az)*Math.sin(W.tilt))*180/Math.PI;_s(p("top"),W.tilt>1.43),_s(p("orbit"),!ge.walk),_s(p("walk"),ge.walk),z.style.transform=`rotate(${an}deg)`;let jt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(In=>In/vt<Math.min(116,De*.23)).at(-1)||5e-5,_i=f("#spBar");_i.textContent=jt<1?Fl(jt):jt+" \u7C73",_i.style.width=jt/vt+"px";let Pn=[ge.walk,ge.inside,W.d<66,De<1060].join("/");if(Ce!==Pn&&(Ce=Pn,f(".sp-desk").textContent=ge.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":De<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",u.classList.toggle("sp-closeup",ge.walk||ge.inside||W.d<66)),de&&ce(re,De,qe),_.hidden=!ge.names||ge.inside||W.d<46||ge.walk||ge.isolate||ge.cut<90||W.tilt<.233,_.hidden)return;let kn=[],mn=De<753,zi=mn?110:70;T.hidden||kn.push([0,qe-T.offsetHeight-(mn?110:72),T.offsetWidth+42,qe]),C.hidden||kn.push([De-C.offsetWidth-42,0,De,qe]);let ao=Math.max(mn?7:11,Math.min(24,Math.round(De*qe/46700))),ar=0,or=(In,w)=>{let V=h[In],ie=ge.key===In;if(!ie&&(ar>=ao||!V.tag||V.level>Math.min(3.5,Math.max(mn?1.13:.73,2300/W.d*(mn?.96:1.165))))){w.hidden=!0;return}let[ee,te,Me]=V.xy,Ae=m0(ee,te,Math.max(2.4,Me+2.5)).project(re);if(Math.abs(Ae.z)>1||Math.abs(Ae.x)>1||Math.abs(Ae.y)>1){w.hidden=!0;return}let ye=.5*De*(Ae.x+1),be=.5*qe*(1-Ae.y)-17,Re=Math.max(28,w.textContent.length*(mn?6.1:7.1)+13),Ue=[ye-Re,be-18,ye+Re,be+21];if(Ue[0]<6||Ue[2]>De-9||Ue[1]<zi||Ue[3]>qe-(mn?92:68)||Ue[2]>De-69&&Ue[3]>qe/2-163&&Ue[1]<qe/2+164||kn.some(Ye=>!(Ye[0]>Ue[2]+7||Ye[2]+7<Ue[0]||Ye[1]>Ue[3]+5||Ye[3]+5<Ue[1]))){w.hidden=!0;return}ar++,kn.push(Ue),w.style.left=ye+"px",w.style.top=be+"px",w.classList.toggle("selected",ie),w.hidden=!1};ft.has(ge.key)&&or(ge.key,ft.get(ge.key));for(let[In,w]of Ht)In!==ge.key&&or(In,w)}let Qe={323:394,394:323,324:391,391:324};function Se(){let W=Qe[se];if(!W)return;let re=W===323||W===324;rt.discard(),X(),se=W,D.style({era:re?323:0,hover:""}),b(),xt(),F();let ge=p("year");ge&&ge.focus({preventScroll:!0}),je(re?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function xt(){let W=h[ne],re=m[se];if(A.value=W?ne:"overview",T.hidden=!re&&(!W||ne==="overview"),u.classList.toggle("sp-active",!T.hidden),u.classList.toggle("sp-angle",!!re),T.hidden){T.replaceChildren();return}let ge=W?.views?.length?W.views:W?.near||[],De=ge.find(zi=>gt.has(zi)),qe=re?.id||ge[0],ht={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},vt=re?du(re.id)+"  \xB7  "+(ht[se]||(gt.has(se)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):W.reg?`${t(W.group)}${W.floor?"\u3000"+W.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",an=qe?`<button class="sp-pic" data-sp-photo="${qe}" aria-label="\u67E5\u770B${t(m[qe].title)}\u7684\u6E32\u67D3\u56FE"><img src="${Ul(qe)}" alt="">${n("expand")}</button>`:"",_i=`<button data-cmd="angles">${(W?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,Pn=re?`<button data-cmd="outside">${ne==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:De?`<button data-go-view="${De}">\u8FDB\u5165\u5BA4\u5185</button>`:"",kn=Qe[se]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${se<390?"2026":"2025"}</button>`:ne==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':Pn,mn='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';T.innerHTML=`${an}<div class="sp-info-body"><span>${vt}</span><h2>${t(re?.title||W.name)}</h2><div class="sp-jumps">${kn}${qe?_i:""}${!re||!kn?mn:""}</div></div>${M("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function Ne(){$e.reset(),G(!1),X(),bt(),u.classList.contains("sp-clean")&&we(!1),rt.discard()}function Be(W){ne=W,se=0,D.style({key:W,hover:""}),xt(),F(),b(),o("\u5DF2\u9009\u4E2D "+h[W].name)}let L=()=>se?"v"+se:ne&&ne!=="overview"?ne:"";function b(){let W=L(),re="#space"+(W?"/"+W:"");location.hash!==re&&history.replaceState(null,"",re)}function j(W,re=!1,ge=!0){D&&(h[W]||(W="overview"),Ne(),ne=W,se=0,D.locate(W==="overview"?"":W,h[W],re),b(),xt(),F(),ge&&ct(),o(W==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[W].name))}function me(W,re=!0){let ge=m[W];if(!ge||!D)return;Ne(),se=+W,ne=ge.site;let De=gt.has(se),qe=$.blue.has(se);D.shoot(ge,De,!0),D.style({night:qe,clay:!1}),b(),xt(),F(),re&&ct(),o(du(W)+" "+ge.title+(De?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function le(){D.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),j("overview")}function ve(W,re){let ge=D.focus(W,re);if(!ge){je("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}h[ge.key]&&ne!==ge.key&&Be(ge.key),F()}function k(W="top"){D&&(bt(),G(!1),$e.reset(),$.open(W,ne==="overview"?"":ne,se))}function F(){let W=D.mode;u.dataset.look=W.night?"night":W.clay?"clay":W.gold?"gold":"sun",f("#spLighting").hidden=W.night||W.clay,f("#spSun").value=Math.round((450-W.sunAz)%360)%360,f("#spAltitude").value=Math.round(W.gold?W.lowEl:W.sunEl),He(),u.querySelectorAll("[data-tone]").forEach(re=>_s(re,re.dataset.tone===u.dataset.look)),_s(p("names"),W.names);for(let re of C.querySelectorAll("[data-opt]")){let ge=re.dataset.opt;re.checked=ge==="slice"?W.cut<90:W[ge],(ge==="isolate"||ge==="tint")&&(re.disabled=!D.valid(W.key),re.closest("label").title=re.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}R.disabled=W.cut>=90,R.disabled||(R.value=W.cut),f("#spCutLevel").textContent=R.disabled?"\u672A\u5F00\u542F":rr(W.cut)+" \u7C73",H.value=Math.round(W.roof*100),f("#spRoofLevel").textContent=H.value+"%",f("#spArch").hidden=W.key!=="34",f("#spQuality").value=W.performance,f("#spLens").hidden=!W.focal,f("#spIris").value=W.strength,f("#spBlur").textContent=W.strength+"%",p("deep").disabled=!W.focal,p("dof").textContent=W.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",p("dof").prepend(E),p("open").disabled=!ae(),rt.sync()}function G(W){C.hidden=!W,p("settings").setAttribute("aria-expanded",String(!!W)),u.classList.toggle("sp-drawer",!!W),W&&(X(),F(),p("unsets").focus({preventScroll:!0})),D?.request()}function O(W){if(W==="dof"&&(D.mode.clay||D.mode.cut<90)){G(!1),je("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}G(!1),de=W,fe=[],q.hidden=!1,q.querySelector("span").textContent=W==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":W==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",u.classList.add("sp-picking"),rt.discard(),ct(),D.request()}function I(){pe&&(pe=null,bt())}function X(){I(),de="",fe=[],q.hidden=!0,u.classList.remove("sp-picking")}function J(W,re){if(!de)return!1;if(I(),D.isBusy()){let ge={w:y.clientWidth,h:y.clientHeight};return pe=ge,je("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),D.idle().then(()=>{pe===ge&&(I(),Le()&&ge.w===y.clientWidth&&ge.h===y.clientHeight&&J(W,re))}),!0}if(de==="dof"){let ge=D.aperture(W,re);return ge?(X(),F(),je("\u7126\u5E73\u9762\u7EA6 "+(ge<10?Fl(ge):rr(ge)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(je("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(de==="ground"){if(!D.ground(W,re))return je("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;X(),F(),je("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let ge=D.hit(W,re);if(!ge)return je("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;fe.length>=2&&(fe=[]),fe.push(ge.p.clone());let De=q.querySelector("span");De.textContent=fe.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${Fl(fe[0].distanceTo(fe[1]))}`,D.request()}return!0}function ce(W,re,ge){let De=fe.map(vt=>vt.clone().project(W)).map(vt=>Math.abs(vt.z)<1?[(vt.x+1)*.5*re,(1-vt.y)*.5*ge]:null),qe=q.querySelector("line"),ht=q.querySelectorAll("circle");qe.style.display=De.length===2&&De.every(Boolean)?"":"none",ht.forEach((vt,an)=>{let jt=De[an];vt.style.display=jt?"":"none",jt&&(vt.setAttribute("cx",jt[0]),vt.setAttribute("cy",jt[1]),qe.setAttribute("x"+(an+1),jt[0]),qe.setAttribute("y"+(an+1),jt[1]))})}function ae(){if(rt.host)return Ge;try{return Ge||JSON.parse(localStorage.getItem(uu)||"null")}catch{return Ge}}async function he(){let{cursor:W,mode:re}=D.frame();Ge={cursor:W,mode:re,chosen:ne,current:se},G(!1),ct();try{rt.host?(await rt.remember(Ge),je("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(uu,JSON.stringify(Ge)),je("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{je("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}F()}function xe(){let W=ae();if(!W)return;let{cursor:re,mode:ge}=W;if(!re||!ge||["x","y","z","d","fov","az","tilt"].some(ht=>!Number.isFinite(re[ht]))||re.d<.073||re.d>13e3||Math.abs(re.x)>12e3||Math.abs(re.y)>12e3){je("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}Ne(),ne=h[W.chosen]?W.chosen:"overview",se=m[+W.current]?+W.current:0;let De={};for(let ht of Object.keys(D.mode))typeof ge[ht]==typeof D.mode[ht]&&(De[ht]=ge[ht]);for(let[ht,vt]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite(De[ht])||De[ht]<3||De[ht]>87)&&(De[ht]=m[se]?.sun?.[ht==="sunEl"?2:3]??vt);let qe={};for(let ht of["x","y","z","az","tilt","d","fov"])qe[ht]=re[ht];for(let ht of["roll","sx","sy","clip"])qe[ht]=Number.isFinite(re[ht])?re[ht]:0;qe.ortho=re.ortho===!0,D.style({...De,hover:""}),D.fly(qe,!0),b(),xt(),F(),ct()}function we(W){G(!1),X(),bt(),u.classList.toggle("sp-clean",W),document.body.classList.toggle("canvas-only",W),f("#spUnhide").hidden=!W,W&&$e.resetHover(),D?.request(),ct()}function ue(W){u.classList.toggle("sp-wide",W);let re=p("full");re.innerHTML=n(W?"exit":"expand"),re.title=W?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",re.setAttribute("aria-label",re.title),_s(re,W),D?.resize()}document.addEventListener("fullscreenchange",()=>ue(document.fullscreenElement===u));async function Ee(){if(document.fullscreenElement===u||u.classList.contains("sp-wide")){if(document.fullscreenElement===u)try{await document.exitFullscreen()}catch{}ue(!1)}else try{await u.requestFullscreen({navigationUI:"hide"})}catch{ue(!0)}ct()}function Fe(){T.hidden=!0,u.classList.remove("sp-active"),A.value=h[ne]?ne:"overview",D.style({hover:"",tint:!1}),ct()}function _e(W){D.walk(W),F(),ct(),je(W?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}A.addEventListener("change",()=>j(A.value)),C.addEventListener("change",W=>{let re=W.target,ge=re.dataset.opt;if(ge==="slice"){let De=h[ne]?.xy?.[2]||32;D.style({cut:re.checked?c(+(De*.61).toFixed(1),1,78):165}),F()}else ge&&(D.style({[ge]:re.checked}),F());re===f("#spQuality")&&D.style({performance:re.value})});function Ke(){X(),D.style({focal:!1}),F(),G(!1),ct(),je("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}f("#spIris").addEventListener("input",W=>{let re=+W.target.value;D.style({strength:re}),f("#spBlur").textContent=re+"%",D.request(!0)});function He(){let W=+f("#spSun").value,re=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(W/45)%8]+" "+W+"\xB0";f("#spBearing").textContent=re,f("#spSun").setAttribute("aria-valuetext",re);let ge=f("#spAltitude"),De=ge.value+"\xB0";f("#spElevation").textContent=De,ge.setAttribute("aria-valuetext",De)}f("#spAltitude").addEventListener("input",W=>{D.style({[D.mode.gold?"lowEl":"sunEl"]:+W.target.value}),He()}),f("#spSun").addEventListener("input",W=>{let re=90-+W.target.value;D.style({sunAz:re<-180?re+360:re}),He()}),R.addEventListener("input",()=>{D.style({cut:+R.value}),f("#spCutLevel").textContent=rr(+R.value)+" \u7C73",D.request(!0)}),H.addEventListener("input",()=>{D.style({roof:+H.value/100}),f("#spRoofLevel").textContent=H.value+"%",D.request(!0)}),u.addEventListener("click",W=>{let re=W.target.closest("button");if(!re||re.closest("#spViews"))return;let{cmd:ge,tone:De,place:qe,spPhoto:ht,goView:vt}=re.dataset;if(ge==="help"){$e.reset(),S.showModal();return}if(ge==="close"){S.close();return}if(ge==="dismiss"){P.close();return}if(D){if(qe){j(qe);return}if(vt){me(+vt);return}if(ht){a(+ht,h[ne]?.views.length?"views":"near",ne);return}if(De){D.style({night:De==="night",clay:De==="clay",gold:De==="gold"}),F();return}switch(ge){case"map":r(ne,!0);break;case"deselect":Fe();break;case"north":D.fly({az:0});break;case"top":D.mode.walk&&D.walk(!1),D.fly({tilt:D.cursor.tilt>1.43?.847:1.568});break;case"plus":D.zoom(.737);break;case"minus":D.zoom(1.357);break;case"reset":le();break;case"names":D.style({names:!D.mode.names}),F();break;case"angles":k("site");break;case"outside":j(ne);break;case"year":Se();break;case"walk":_e(!0);break;case"orbit":D.mode.walk?_e(!1):ct();break;case"settings":G(C.hidden);break;case"unsets":G(!1),p("settings").focus();break;case"ground":case"tape":case"dof":O(ge);break;case"deep":Ke();break;case"undo":X();break;case"save":he();break;case"open":xe();break;case"browse":k("search");break;case"hide":case"show":we(ge==="hide");break;case"full":Ee();break;case"refine":rt.open();break}}}),document.addEventListener("keydown",W=>{if(!Le()||W.isComposing||W.ctrlKey||W.metaKey||W.altKey||W.defaultPrevented)return;let re=W.key.toLowerCase();if(re==="escape")if(!C.hidden)G(!1),p("settings").focus();else if(de)X();else if(u.classList.contains("sp-clean"))we(!1);else if(rt.showing())rt.discard();else if(u.classList.contains("sp-wide"))Ee();else if(!T.hidden)Fe();else if(D.mode.walk)_e(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(W.target.tagName))return;if(re==="/")k("search");else if(re==="?")S.showModal();else if(re==="f"&&!W.repeat)_e(!D.mode.walk);else if(re==="b"&&!W.repeat)de==="dof"?X():D.mode.focal?Ke():(u.classList.contains("sp-clean")&&we(!1),O("dof"));else if(re==="h"&&!W.repeat)Ee();else if(re==="home")le();else if(re===" "&&!W.repeat&&!W.target.closest("a,button"))we(!u.classList.contains("sp-clean"));else return}W.preventDefault()});for(let W of[S,P])W.addEventListener("click",re=>{if(re.target!==W)return;let ge=W.getBoundingClientRect();(re.clientX<ge.left||re.clientX>ge.right||re.clientY<ge.top||re.clientY>ge.bottom)&&W.close()});function st(W){x.hidden=!1,x.innerHTML=`<p>${t(W)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,u.classList.add("sp-fail")}y.addEventListener("webglcontextlost",W=>{W.preventDefault(),x.hidden=!1,x.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),y.addEventListener("webglcontextrestored",()=>{x.hidden=!0});async function Kt(){if(!window.WebGL2RenderingContext){st("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let W=new to,re=await W.start();D=au(y,W,re,{display(...ge){pt(...ge),oe||(oe=!0,x.hidden=!0,u.dataset.loaded="yes")},packet:It,before:$e.step,changing(){I(),rt.discard()},settled:rt.idle}),F(),rt.connect()}catch(W){console.warn("\u4E09\u7EF4\u6C99\u76D8",W),st(/webgl/i.test(W.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(W){let re=++B,ge=Y;if(Y=!0,Q||(Q=Kt()),await Q,!(!Y||re!==B||!D)){if(D.enable(!0),W==="browse"){!ge&&se===0&&!ne&&j("overview",!0,!1),b(),k();return}$.el.open&&$.close(),/^v\d+$/.test(W)&&m[W.slice(1)]?me(+W.slice(1),ge):j(W,!0,ge)}},leave(){Y=!1,$e.reset(),Rn(),rt.discard(),S.close(),P.close(),$.close(),X(),G(!1),document.fullscreenElement===u&&document.exitFullscreen().catch(()=>{}),ue(!1),D?.enable(!1)}};function Rn(){u.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),f("#spUnhide").hidden=!0,clearTimeout(it),N.hidden=!0,bt()}};})();
