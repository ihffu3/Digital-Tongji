(()=>{var Hc=0,jo=1,Wc=2;var ir=1,Xc=2,vs=3,Si=0,on=1,$t=2,ai=0,ys=1,sr=2,Qo=3,el=4,qc=5;var Oi=100,$c=101,Yc=102,Zc=103,Jc=104,Kc=200,jc=201,Qc=202,eh=203,tl=204,nl=205,th=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,qr=0,$r=1,Yr=2,hs=3,Zr=4,Jr=5,Kr=6,jr=7,il=0,hh=1,uh=2,Xn=0,sl=1,rl=2,al=3,ol=4,ll=5,cl=6,hl=7;var ul=300,zi=301,_s=302,Ma=303,ba=304,gi=1e3,bn=1001,Qr=1002,bt=1003,dh=1004;var rr=1005;var At=1006,Sa=1007;var ln=1008;var vn=1009,dl=1010,fl=1011,Ms=1012,wa=1013,Yt=1014,Tn=1015,Fn=1016,Ta=1017,Aa=1018,Bi=1020,pl=35902,ml=35899,gl=1021,xl=1022,cn=1023,ni=1026,oi=1027,On=1028,Ea=1029,wi=1030,Ra=1031;var Ca=1033,ar=33776,or=33777,lr=33778,cr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Na=36196,Ua=37492,Fa=37496,Oa=37488,za=37489,hr=37490,Ba=37491,ka=37808,Va=37809,Ga=37810,Ha=37811,Wa=37812,Xa=37813,qa=37814,$a=37815,Ya=37816,Za=37817,Ja=37818,Ka=37819,ja=37820,Qa=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,ur=36285,ro=36286;var Gs=2300,ea=2301,Wr=2302,Wo=2303,Xo=2400,qo=2401,$o=2402;var fh=3200;var vl=0,ph=1,li="",rn="srgb",Hs="srgb-linear",Ws="linear",Mt="srgb";var Xr=7680;var mh=519,gh=512,xh=513,vh=514,yl=515,yh=516,_h=517,_l=518,Ml=519,Mh=35044,bl=35048;var Sl="300 es",Sn=2e3,Xs=2001;function dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=qs("canvas");return i.style.display="block",i}var mc={},us=null;function wl(...i){let e="THREE."+i.shift();us?us("log",e,...i):console.log(e,...i)}function Sh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Sh(i);let e="THREE."+i.shift();if(us)us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Sh(i);let e="THREE."+i.shift();if(us)us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bs(...i){let e=i.join(" ");e in mc||(mc[e]=!0,Ye(...i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Th={[qr]:qr,[Yr]:Kr,[Zr]:Zr,[hs]:Jr,[$r]:$r,[Kr]:Yr,[jr]:jr,[Jr]:hs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,ks=Math.PI/180,ds=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function pd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function md(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function gd(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function xd(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _d(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Md(i,e){return i+Math.random()*(e-i)}function bd(i){return i*(.5-Math.random())}function Sd(i){i!==void 0&&(gc=i);let e=gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wd(i){return i*ks}function Td(i){return i*ds}function Ad(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Al(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),p=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*h,o*c);break;case"YXY":i.set(l*h,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*h,o*u,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function El(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(i,e){if(e.constructor===Float32Array)return i;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eh(i,e){if(e.constructor===Float32Array)return i;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ss={DEG2RAD:ks,RAD2DEG:ds,generateUUID:bs,clamp:ut,euclideanModulo:Tl,mapLinear:pd,inverseLerp:md,lerp:Vs,damp:gd,pingpong:xd,smoothstep:vd,smootherstep:yd,randInt:_d,randFloat:Md,randFloatSpread:bd,seededRandom:Sd,degToRad:wd,radToDeg:Td,isPowerOfTwo:Ad,ceilPowerOfTwo:Ed,floorPowerOfTwo:Al,setQuaternionFromProperEuler:Rd,normalize:Eh,denormalize:Ah},nt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],h=r[a+1],g=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==h||u!==g){let f=l*d+c*h+u*g+p*_;f<0&&(d=-d,h=-h,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,p=p*m+_*o}else{l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,p=p*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=v,c*=v,u*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+u*p+l*h-c*d,e[t+1]=l*g+u*d+c*p-o*h,e[t+2]=c*g+u*h+o*d-l*p,e[t+3]=u*g-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p-d*h*g;break;case"YXZ":this._x=d*u*p+c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p+d*h*g;break;case"ZXY":this._x=d*u*p-c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p-d*h*g;break;case"ZYX":this._x=d*u*p-c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p+d*h*g;break;case"YZX":this._x=d*u*p+c*h*g,this._y=c*h*p+d*u*g,this._z=c*u*g-d*h*p,this._w=c*u*p-d*h*g;break;case"XZY":this._x=d*u*p-c*h*g,this._y=c*h*p-d*u*g,this._z=c*u*g+d*h*p,this._w=c*u*p+d*h*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new j,xc=new Hn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],h=n[5],g=n[8],_=s[0],f=s[3],m=s[6],v=s[1],T=s[4],y=s[7],b=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*f+o*T+l*M,r[6]=a*m+o*y+l*x,r[1]=c*_+u*v+p*b,r[4]=c*f+u*T+p*M,r[7]=c*m+u*y+p*x,r[2]=d*_+h*v+g*b,r[5]=d*f+h*T+g*M,r[8]=d*m+h*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,h=c*r-a*l,g=t*p+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=p*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new je,vc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:vc,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ht=Cd();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=qs("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eo(s[a].image)):r.push(Eo(s[a]))}else r=Eo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Id=0,Ro=new j,un=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=At,a=ln,o=cn,l=vn,c=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=bs(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ul;un.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],h=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(h+1)/2,b=(m+1)/2,M=(u+d)/4,x=(p+_)/4,S=(g+f)/4;return T>y&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(p-_)*(p-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(p-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wn=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f)}set(e,t,n,s,r,a,o,l,c,u,p,d,h,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=d,m[3]=h,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),a=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*p,g=o*u,_=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=h+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*p,g=c*u,_=c*p;t[0]=d+_*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*p,g=c*u,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*p,g=o*u,_=o*p;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*p,t[8]=g*p+h,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*p+g,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+_,t[5]=a*u,t[9]=h*p-g,t[2]=g*p-h,t[6]=o*u,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ld,e,Dd)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ui.crossVectors(n,fn),ui.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ui.crossVectors(n,fn)),ui.normalize(),Mr.crossVectors(fn,ui),s[0]=ui.x,s[4]=Mr.x,s[8]=fn.x,s[1]=ui.y,s[5]=Mr.y,s[9]=fn.y,s[2]=ui.z,s[6]=Mr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],h=n[13],g=n[2],_=n[6],f=n[10],m=n[14],v=n[3],T=n[7],y=n[11],b=n[15],M=s[0],x=s[4],S=s[8],N=s[12],P=s[1],w=s[5],R=s[9],D=s[13],E=s[2],z=s[6],B=s[10],O=s[14],I=s[3],A=s[7],H=s[11],W=s[15];return r[0]=a*M+o*P+l*E+c*I,r[4]=a*x+o*w+l*z+c*A,r[8]=a*S+o*R+l*B+c*H,r[12]=a*N+o*D+l*O+c*W,r[1]=u*M+p*P+d*E+h*I,r[5]=u*x+p*w+d*z+h*A,r[9]=u*S+p*R+d*B+h*H,r[13]=u*N+p*D+d*O+h*W,r[2]=g*M+_*P+f*E+m*I,r[6]=g*x+_*w+f*z+m*A,r[10]=g*S+_*R+f*B+m*H,r[14]=g*N+_*D+f*O+m*W,r[3]=v*M+T*P+y*E+b*I,r[7]=v*x+T*w+y*z+b*A,r[11]=v*S+T*R+y*B+b*H,r[15]=v*N+T*D+y*O+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],h=e[14],g=e[3],_=e[7],f=e[11],m=e[15],v=l*h-c*d,T=o*h-c*p,y=o*d-l*p,b=a*h-c*u,M=a*d-l*u,x=a*p-o*u;return t*(_*v-f*T+m*y)-n*(g*v-f*b+m*M)+s*(g*T-_*b+m*x)-r*(g*y-_*M+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],h=e[11],g=e[12],_=e[13],f=e[14],m=e[15],v=t*o-n*a,T=t*l-s*a,y=t*c-r*a,b=n*l-s*o,M=n*c-r*o,x=s*c-r*l,S=u*_-p*g,N=u*f-d*g,P=u*m-h*g,w=p*f-d*_,R=p*m-h*_,D=d*m-h*f,E=v*D-T*R+y*w+b*P-M*N+x*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/E;return e[0]=(o*D-l*R+c*w)*z,e[1]=(s*R-n*D-r*w)*z,e[2]=(_*x-f*M+m*b)*z,e[3]=(d*M-p*x-h*b)*z,e[4]=(l*P-a*D-c*N)*z,e[5]=(t*D-s*P+r*N)*z,e[6]=(f*y-g*x-m*T)*z,e[7]=(u*x-d*y+h*T)*z,e[8]=(a*R-o*P+c*S)*z,e[9]=(n*P-t*R-r*S)*z,e[10]=(g*M-_*y+m*v)*z,e[11]=(p*y-u*M-h*v)*z,e[12]=(o*N-a*w-l*S)*z,e[13]=(t*w-n*N+s*S)*z,e[14]=(_*T-g*b-f*v)*z,e[15]=(u*b-p*T+d*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,h=r*u,g=r*p,_=a*u,f=a*p,m=o*p,v=l*c,T=l*u,y=l*p,b=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*b,s[1]=(h+y)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(h-y)*M,s[5]=(1-(d+m))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(g+T)*x,s[9]=(f-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),l=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,u=1/o,p=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=p,Ln.elements[9]*=p,Ln.elements[10]*=p,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Sn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Sn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new j,Ln=new et,Ld=new j(0,0,0),Dd=new j(1,1,1),ui=new j,Mr=new j,fn=new j,_c=new et,Mc=new Hn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,bc=new j,Ki=new Hn,Jn=new et,br=new j,Ds=new j,Ud=new j,Fd=new Hn,Sc=new j(1,0,0),wc=new j(0,1,0),Tc=new j(0,0,1),Ac={type:"added"},Od={type:"removed"},ji={type:"childadded",child:null},Co={type:"childremoved",child:null},gn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new xi,n=new Hn,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Tc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ds,br,this.up):Jn.lookAt(br,Ds,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Jn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),ji.child=e,this.dispatchEvent(ji),ji.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new j(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Tl(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Po(a,r,e+1/3),this.g=Po(a,r,e),this.b=Po(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ht.workingToColorSpace(en.copy(this),e),Math.round(ut(en.r*255,0,255))*65536+Math.round(ut(en.g*255,0,255))*256+Math.round(ut(en.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=rn){ht.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Sr);let n=Vs(di.h,Sr.h,t),s=Vs(di.s,Sr.s,t),r=Vs(di.l,Sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new at;at.NAMES=Rh;var ii=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new j,Kn=new j,Io=new j,jn=new j,Qi=new j,es=new j,Ec=new j,Lo=new j,Do=new j,No=new j,Uo=new gt,Fo=new gt,Oo=new gt,Vn=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),Kn.subVectors(n,t),Io.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(Kn),l=Dn.dot(Io),c=Kn.dot(Kn),u=Kn.dot(Io),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uo.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),Kn.subVectors(e,t),Dn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Dn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),es.subVectors(r,n),Lo.subVectors(e,n);let l=Qi.dot(Lo),c=es.dot(Lo);if(l<=0&&c<=0)return t.copy(n);Do.subVectors(e,s);let u=Qi.dot(Do),p=es.dot(Do);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Qi,a);No.subVectors(e,r);let h=Qi.dot(No),g=es.dot(No);if(g>=0&&h<=g)return t.copy(r);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(es,o);let f=u*g-h*p;if(f<=0&&p-u>=0&&h-g>=0)return Ec.subVectors(r,s),o=(p-u)/(p-u+(h-g)),t.copy(s).addScaledVector(Ec,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xt=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Tr.subVectors(this.max,Ns),ts.subVectors(e.a,Ns),ns.subVectors(e.b,Ns),is.subVectors(e.c,Ns),fi.subVectors(ns,ts),pi.subVectors(is,ns),Pi.subVectors(ts,is);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return!zo(t,ts,ns,is,Tr)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,ts,ns,is,Tr))?!1:(Ar.crossVectors(fi,pi),t=[Ar.x,Ar.y,Ar.z],zo(t,ts,ns,is,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new j,new j,new j,new j,new j,new j,new j,new j],Nn=new j,wr=new Xt,ts=new j,ns=new j,is=new j,fi=new j,pi=new j,Pi=new j,Ns=new j,Tr=new j,Ar=new j,Ii=new j;function zo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ut=new j,Er=new nt,Bd=0,Bt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?El(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eh(e,this.array)}};var $s=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new Xt,Us=new j,Bo=new j,wn=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Bo)),this.expandByPoint(Us.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vd=0,Mn=new et,ko=new gn,ss=new j,pn=new Xt,Fs=new Xt,Wt=new j,an=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?Ys:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(pn.min,Fs.min),pn.expandByPoint(Wt),Wt.addVectors(pn.max,Fs.max),pn.expandByPoint(Wt)):(pn.expandByPoint(Fs.min),pn.expandByPoint(Fs.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wt.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(e,c),Wt.add(ss)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new j,l[N]=new j;let u=new j,p=new j,d=new j,h=new nt,g=new nt,_=new nt,f=new j,m=new j;function v(N,P,w){c[N]=c[P]=c[w]=1,u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),h.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,w),p.sub(u),d.sub(u),g.sub(h),_.sub(h);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(R),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(R),o[N].add(f),o[P].add(f),o[w].add(f),l[N].add(m),l[P].add(m),l[w].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,P=T.length;N<P;++N){let w=T[N],R=w.start,D=w.count;for(let E=R,z=R+D;E<z;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let y=new j,b=new j,M=new j,x=new j;function S(N){M.fromBufferAttribute(s,N),x.copy(M);let P=o[N];y.copy(P),y.sub(M.multiplyScalar(M.dot(P))).normalize(),b.crossVectors(x,P);let R=b.dot(l[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,R)}for(let N=0,P=n.count;N<P;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,u=new j,p=new j;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[h++]}return new Bt(d,u,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,h=p.length;d<h;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vo=new j,Gd=new j,Hd=new je,mn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vo.subVectors(n,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(Vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wd=0,vi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ys,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new j,Go=new j,Rr=new j,Cr=new j,yi=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Go.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(Go);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),u=Math.abs(1-a*a),p,d,h,g;if(u>0)if(p=a*l-o,d=a*o-l,g=r*u,p>=0)if(d>=-g)if(d<=g){let _=1/u;p*=_,d*=_,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Go).addScaledVector(Rr,d),h}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,y=Math.abs(l),b=Math.abs(c),M=Math.abs(u),x,S,N,P,w,R,D,E,z,B,O,I;if(y>=b&&y>=M?(N=l,R=p,z=g,I=m,l>=0?(x=c,S=u,P=d,w=h,D=_,E=f,B=v,O=T):(x=u,S=c,P=h,w=d,D=f,E=_,B=T,O=v)):b>=M?(N=c,R=d,z=_,I=v,c>=0?(x=u,S=l,P=h,w=p,D=f,E=g,B=T,O=m):(x=l,S=u,P=p,w=h,D=g,E=f,B=m,O=T)):(N=u,R=h,z=f,I=T,u>=0?(x=l,S=c,P=p,w=d,D=g,E=_,B=m,O=v):(x=c,S=l,P=d,w=p,D=_,E=g,B=v,O=m)),N===0)return null;let A=x/N,H=S/N,W=1/N,Q=P-A*R,ae=w-H*R,K=D-A*z,$=E-H*z,X=B-A*I,re=O-H*I,q=X*$-re*K,te=Q*re-ae*X,Pe=K*ae-$*Q;if(s){if(q<0||te<0||Pe<0)return null}else if((q<0||te<0||Pe<0)&&(q>0||te>0||Pe>0))return null;let ye=q+te+Pe;if(ye===0)return null;let Ae=W*(q*R+te*z+Pe*I);return(ye>0?Ae<0:Ae>0)?null:this.at(Ae/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rc=new et,Li=new yi,Pr=new wn,Cc=new j,Ir=new j,Lr=new j,Dr=new j,Ho=new j,Nr=new j,Pc=new j,Ur=new j,qt=class extends gn{constructor(e=new an,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Ho.fromBufferAttribute(p,e),a?Nr.addScaledVector(Ho,u):Nr.addScaledVector(Ho.sub(t),u))}t.add(Nr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(Pr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Pr,Cc)===null||Li.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=a[f.materialIndex],v=Math.max(f.start,h.start),T=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,b=T;y<b;y+=3){let M=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Fr(this,m,e,n,c,u,p,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let v=o.getX(f),T=o.getX(f+1),y=o.getX(f+2);s=Fr(this,a,e,n,c,u,p,v,T,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=a[f.materialIndex],v=Math.max(f.start,h.start),T=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,b=T;y<b;y+=3){let M=y,x=y+1,S=y+2;s=Fr(this,m,e,n,c,u,p,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let v=f,T=f+1,y=f+2;s=Fr(this,a,e,n,c,u,p,v,T,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Xd(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Dr);let u=Xd(i,e,t,n,Ir,Lr,Dr,Pc);if(u){let p=new j;Vn.getBarycoord(Pc,Ir,Lr,Dr,p),s&&(u.uv=Vn.getInterpolatedAttribute(s,o,l,c,p,new nt)),r&&(u.uv1=Vn.getInterpolatedAttribute(r,o,l,c,p,new nt)),a&&(u.normal=Vn.getInterpolatedAttribute(a,o,l,c,p,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};Vn.getNormal(Ir,Lr,Dr,d.normal),u.face=d,u.barycoord=p}return u}var Ui=class extends un{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,u=bt,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new et,Ic=new et,Or=[],Lc=new Xt,qd=new et,Os=new qt,zs=new wn,Fi=class extends qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Lc.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(Lc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),zs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Ic.multiplyMatrices(n,rs),Os.matrixWorld=Ic,Os.raycast(e,Or);for(let a=0,o=Or.length;a<o;a++){let l=Or[a];l.instanceId=r,l.object=this,t.push(l)}Or.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,On,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Di=new wn,$d=new nt(.5,.5),zr=new j,si=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],h=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],T=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,h-u,m-g,b-v).normalize(),s[1].setComponents(c+a,h+u,m+g,b+v).normalize(),s[2].setComponents(c+o,h+p,m+_,b+T).normalize(),s[3].setComponents(c-o,h-p,m-_,b-T).normalize(),n)s[4].setComponents(l,d,f,y).normalize(),s[5].setComponents(c-l,h-d,m-f,b-y).normalize();else if(s[4].setComponents(c-l,h-d,m-f,b-y).normalize(),t===Sn)s[5].setComponents(c+l,h+d,m+f,b+y).normalize();else if(t===Xs)s[5].setComponents(l,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=$d.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dc=new et,ra=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(Dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nc=new et,Yo=new yi,Br=new wn,kr=new j,Js=class extends gn{constructor(e=new an,t=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,e.ray.intersectsSphere(Br)===!1)return;Nc.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(Nc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=d,_=h;g<_;g++){let f=c.getX(g);kr.fromBufferAttribute(p,f),Uc(kr,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let g=d,_=h;g<_;g++)kr.fromBufferAttribute(p,g),Uc(kr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uc(i,e,t,n,s,r,a){let o=Yo.distanceSqToPoint(i);if(o<t){let l=new j;Yo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ks=class extends un{constructor(e=[],t=zi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var tn=class extends un{constructor(e,t,n=Yt,s,r,a,o=bt,l=bt,c,u=ni,p=1){if(u!==ni&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},js=class extends tn{constructor(e,t=Yt,n=zi,s,r,a=bt,o=bt,l,c=ni){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qs=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(p,2));function g(_,f,m,v,T,y,b,M,x,S,N){let P=y/x,w=b/S,R=y/2,D=b/2,E=M/2,z=x+1,B=S+1,O=0,I=0,A=new j;for(let H=0;H<B;H++){let W=H*w-D;for(let Q=0;Q<z;Q++){let ae=Q*P-R;A[_]=ae*v,A[f]=W*T,A[m]=E,c.push(A.x,A.y,A.z),A[_]=0,A[f]=0,A[m]=M>0?1:-1,u.push(A.x,A.y,A.z),p.push(Q/x),p.push(1-H/S),O+=1}}for(let H=0;H<S;H++)for(let W=0;W<x;W++){let Q=d+W+z*H,ae=d+W+z*(H+1),K=d+(W+1)+z*(H+1),$=d+(W+1)+z*H;l.push(Q,ae,$),l.push(ae,K,$),I+=6}o.addGroup(h,I,N),h+=I,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ri=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,h=[],g=[],_=[],f=[];for(let m=0;m<u;m++){let v=m*d-a;for(let T=0;T<c;T++){let y=T*p-r;g.push(y,-v,0),_.push(0,0,1),f.push(T/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),M=v+1+c*m;h.push(T,y,M),h.push(y,b,M)}this.setIndex(h),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fc(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Ch={clone:ki,merge:nn},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var la=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xo,endingEnd:Xo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=e,o=2*t-n;break;case $o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qo:a=e,l=2*n-t;break;case $o:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-h)*f+(1.5+h)*_+.5*g,y=h*f-h*_;for(let b=0;b!==o;++b)r[b]=m*a[u+b]+v*a[c+b]+T*a[l+b]+y*a[p+b];return r}},ua=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},da=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fa=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let g=(n-t)/(s-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let d=o*2,h=e-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],m=h*d+g*2,v=p[m],T=p[m+1],y=e*d+g*2,b=u[y],M=u[y+1],x=jd(n,t,v,b,s);r[g]=Ph(x,_,T,M,f)}return r}};function Ph(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ph(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Vr(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Wr:t=this.InterpolantFactoryMethodSmooth;break;case Wo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Wr;case this.InterpolantFactoryMethodBezier:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Vr(this.settings)&&(Oc(this.settings.inTangents,e),Oc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Vr(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let g=0;g!==n;++g){let _=t[p+g];if(_!==t[d+g]||_!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ea;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Gs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},er=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends xn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Gs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],g=c[p+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ih=new va,ya=class{constructor(e){this.manager=e!==void 0?e:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=new j,Hr=new Hn,kn=new j,tr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gr,Hr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gr,Hr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new j,Bc=new nt,kc=new nt,zt=class extends tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,kc),t.subVectors(kc,Bc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Un=class extends tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var os=-90,ls=1,xs=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(os,ls,e,t);s.layers=this.layers,this.add(s);let r=new zt(os,ls,e,t);r.layers=this.layers,this.add(r);let a=new zt(os,ls,e,t);a.layers=this.layers,this.add(a);let o=new zt(os,ls,e,t);o.layers=this.layers,this.add(o);let l=new zt(os,ls,e,t);l.layers=this.layers,this.add(l);let c=new zt(os,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cl="\\[\\]\\.:\\/",Qd=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",ef="[^"+Cl.replace("\\.","")+"]",tf=/((?:WC+[\/:])*)/.source.replace("WC",Pl),nf=/(WCOD+)?/.source.replace("WCOD",ef),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),af=new RegExp("^"+tf+nf+sf+rf+"$"),of=["material","materials","bones","map"],Zo=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(e){let t=af.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Zo;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var Vc=new et,nr=class{constructor(e,t,n=0,s=1/0){this.ray=new yi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return Jo(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jo(e[s],this,n,t);return n.sort(Gc),n}};function Gc(i,e){return i.distance-e.distance}function Jo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Jo(r[a],e,t,!0)}}var Ko=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Il(i,e,t,n){let s=lf(n);switch(t){case gl:return i*e;case On:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Ca:return i*e*4/s.components*s.byteLength;case ar:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Ua:case Oa:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case hr:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ur:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(i){switch(i){case vn:case dl:return{byteLength:1,components:1};case Ms:case fl:case Fn:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case Yt:case wa:case Tn:return{byteLength:4,components:1};case pl:case ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<p.length;h++){let g=p[d],_=p[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,p[d]=_)}p.length=d+1;for(let h=0,g=p.length;h<g;h++){let _=p[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:_f,begin_vertex:Mf,beginnormal_vertex:bf,bsdfs:Sf,iridescence_fragment:wf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:Pf,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Df,common:Nf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:zf,emissivemap_pars_fragment:Bf,colorspace_fragment:kf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:$f,fog_pars_vertex:Yf,fog_fragment:Zf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:jf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:vp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Sp,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Ep,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Pp,normal_pars_vertex:Ip,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:zp,packing:Bp,premultiplied_alpha_fragment:kp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:$p,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:Kp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:xm,distance_vert:vm,distance_frag:ym,equirect_vert:_m,equirect_frag:Mm,linedashed_vert:bm,linedashed_frag:Sm,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Em,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:zm,points_frag:Bm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},Ne={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},$n={basic:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:nn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:nn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new at(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:nn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:nn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:nn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:nn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:nn([Ne.common,Ne.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:nn([Ne.lights,Ne.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ao={r:0,b:0,g:0},Wm=new et,eu=new je;eu.set(-1,0,0,0,1,0,0,0,1);function Xm(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function h(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=e.get(T,y)}return T}function g(v){let T=!1,y=h(v);y===null?f(a,o):y&&y.isColor&&(f(y,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,T){let y=h(T);y&&y.isCubeTexture?(c===void 0&&(c=new qt(new gs(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:ki($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eu),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,(u!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qt(new ri(2,2),new Lt({name:"BackgroundMaterial",uniforms:ki($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,T){v.getRGB(ao,Rl(i)),t.buffers.color.setClear(ao.r,ao.g,ao.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:_,dispose:m}}function qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,R,D,E,z){let B=!1,O=p(w,E,D,R);r!==O&&(r=O,c(r.object)),B=h(w,E,D,z),B&&g(w,E,D,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(w,R,D,E),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function p(w,R,D,E){let z=E.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let O=w.isInstancedMesh===!0?w.id:0,I=B[O];I===void 0&&(I={},B[O]=I);let A=I[D.id];A===void 0&&(A={},I[D.id]=A);let H=A[z];return H===void 0&&(H=d(l()),A[z]=H),H}function d(w){let R=[],D=[],E=[];for(let z=0;z<t;z++)R[z]=0,D[z]=0,E[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:E,object:w,attributes:{},index:null}}function h(w,R,D,E){let z=r.attributes,B=R.attributes,O=0,I=D.getAttributes();for(let A in I)if(I[A].location>=0){let W=z[A],Q=B[A];if(Q===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==E}function g(w,R,D,E){let z={},B=R.attributes,O=0,I=D.getAttributes();for(let A in I)if(I[A].location>=0){let W=B[A];W===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(W=w.instanceColor));let Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),z[A]=Q,O++}r.attributes=z,r.attributesNum=O,r.index=E}function _(){let w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function f(w){m(w,0)}function m(w,R){let D=r.newAttributes,E=r.enabledAttributes,z=r.attributeDivisors;D[w]=1,E[w]===0&&(i.enableVertexAttribArray(w),E[w]=1),z[w]!==R&&(i.vertexAttribDivisor(w,R),z[w]=R)}function v(){let w=r.newAttributes,R=r.enabledAttributes;for(let D=0,E=R.length;D<E;D++)R[D]!==w[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function T(w,R,D,E,z,B,O){O===!0?i.vertexAttribIPointer(w,R,D,z,B):i.vertexAttribPointer(w,R,D,E,z,B)}function y(w,R,D,E){_();let z=E.attributes,B=D.getAttributes(),O=R.defaultAttributeValues;for(let I in B){let A=B[I];if(A.location>=0){let H=z[I];if(H===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){let W=H.normalized,Q=H.itemSize,ae=e.get(H);if(ae===void 0)continue;let K=ae.buffer,$=ae.type,X=ae.bytesPerElement,re=$===i.INT||$===i.UNSIGNED_INT||H.gpuType===wa;if(H.isInterleavedBufferAttribute){let q=H.data,te=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Pe=H.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ye=0;ye<A.locationSize;ye++)m(A.location+ye,q.meshPerAttribute);w.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ye=0;ye<A.locationSize;ye++)f(A.location+ye);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ye=0;ye<A.locationSize;ye++)T(A.location+ye,Q/A.locationSize,$,W,te*X,(Pe+Q/A.locationSize*ye)*X,re)}else{if(H.isInstancedBufferAttribute){for(let q=0;q<A.locationSize;q++)m(A.location+q,H.meshPerAttribute);w.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let q=0;q<A.locationSize;q++)f(A.location+q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let q=0;q<A.locationSize;q++)T(A.location+q,Q/A.locationSize,$,W,Q*X,Q/A.locationSize*q*X,re)}}else if(O!==void 0){let W=O[I];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(A.location,W);break;case 3:i.vertexAttrib3fv(A.location,W);break;case 4:i.vertexAttrib4fv(A.location,W);break;default:i.vertexAttrib1fv(A.location,W)}}}}v()}function b(){N();for(let w in n){let R=n[w];for(let D in R){let E=R[D];for(let z in E){let B=E[z];for(let O in B)u(B[O].object),delete B[O];delete E[z]}}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let D in R){let E=R[D];for(let z in E){let B=E[z];for(let O in B)u(B[O].object),delete B[O];delete E[z]}}delete n[w.id]}function x(w){for(let R in n){let D=n[R];for(let E in D){let z=D[E];if(z[w.id]===void 0)continue;let B=z[w.id];for(let O in B)u(B[O].object),delete B[O];delete z[w.id]}}}function S(w){for(let R in n){let D=n[R],E=w.isInstancedMesh===!0?w.id:0,z=D[E];if(z!==void 0){for(let B in z){let O=z[B];for(let I in O)u(O[I].object),delete O[I];delete z[B]}delete D[E],Object.keys(D).length===0&&delete n[R]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function $m(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vn&&x!==Tn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:b,samples:M}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,h){let g=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let v=r?0:n,T=v*4,y=m.clippingState||null;l.value=y,y=u(g,d,T,h);for(let b=0;b!==T;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,h,g){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=h+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,y=h;T!==_;++T,y+=4)a.copy(p[T]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var pr=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ks(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ai});r.uniforms.tEquirect.value=t;let a=new qt(s,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=At),new xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lh=256,Jm=3,Km=20,tu=256,nu=16,jm=3,Qm=new j,eg=new at,lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xs(1,10,null),this._boxMesh=new qt(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(eg));let f=new xs(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lh,Al(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===_s?this._setSize(e.image.length===0?Lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dh(e,!1,!1),n=Math.log2(e)-Jm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Dh(i,e,t){return new pr(i,{minFilter:ln,generateMipmaps:e,type:Fn,colorSpace:Hs,depthBuffer:t})}function mr(i,e,t){return new Lt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:on,blending:ai,depthTest:!1,depthWrite:!1})}function tg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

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
	`)}function ng(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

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
	`)}function ig(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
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
	`)}function Nh(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Ma||h===ba)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new pr(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,g=h===Ma||h===ba,_=h===zi||h===_s;if(g||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new lo(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new lo(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,h){return h===Ma?d.mapping=zi:h===ba&&(d.mapping=_s),d}function l(d){let h=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function p(g){let _=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,T=f.count>=65535?Ys:$s,y=new T(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,N=0;S<v;S+=3){let P=x[S+0],w=x[S+1],R=x[S+2];b[N++]=P,b[N++]=w,b[N++]=w,b[N++]=R,b[N++]=R,b[N++]=P}}else{m=f.version;for(let x=0,S=0;x<v;x+=3){let N=x+0,P=x+1,w=x+2;b[S++]=N,b[S++]=P,b[S++]=P,b[S++]=w,b[S++]=w,b[S++]=N}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function d(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&p(g)}else p(g);return r.get(g)}function h(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function og(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,p*a,h),t.update(d,n,h))}function u(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,h);let _=0;for(let f=0;f<h;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;h===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=o.attributes.position.count*T,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*p),x=new Wn(M,y,b,p);x.type=Tn,x.needsUpdate=!0;let S=T*4;for(let P=0;P<p;P++){let w=f[P],R=m[P],D=v[P],E=y*b*4*P;for(let z=0;z<w.count;z++){let B=z*S;h===!0&&(s.fromBufferAttribute(w,z),M[E+B+0]=s.x,M[E+B+1]=s.y,M[E+B+2]=s.z,M[E+B+3]=0),g===!0&&(s.fromBufferAttribute(R,z),M[E+B+4]=s.x,M[E+B+5]=s.y,M[E+B+6]=s.z,M[E+B+7]=0),_===!0&&(s.fromBufferAttribute(D,z),M[E+B+8]=s.x,M[E+B+9]=s.y,M[E+B+10]=s.z,M[E+B+11]=D.itemSize===4?s.w:1)}}d={count:p,texture:x,size:new nt(y,b)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ug={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[cl]:"AGX_TONE_MAPPING",[hl]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){let a=new Ct(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new an;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(u,p),h=new Un(-1,1,1,-1,0,1),g=null,_=null,f=!1,m,v=null,T=[],y=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(b,M)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;let M=a.width,x=a.height;T.length>0&&o===null&&(o=new Ct(M,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Ct(M,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(N=>N.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new tn(M,x),r===!0&&(c.format=oi,c.type=Bi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let N=0;N<T.length;N++){let P=T[N];P.setSize&&P.setSize(M,x),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,M){if(f||b.toneMapping===Xn&&T.length===0)return!1;if(v=M,M!==null){let x=M.width,S=M.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(b,M){b.toneMapping=m,f=!0;let x=a,S=o;for(let N=0;N<T.length;N++){let P=T[N];P.enabled!==!1&&(P.render(b,S,x,M),P.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,p.defines={},ht.getTransfer(g)===Mt&&(p.defines.SRGB_TRANSFER="");let N=ug[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(d,h),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var iu=new un,su=new tn(1,1),ru=new js(1),au=new Wn,ou=new ia,lu=new Ks,Fh=[],Oh=[],zh=new Float32Array(16),Bh=new Float32Array(9),kh=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Vt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Vt(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),Vt(t,n)}}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function uo(i){return i.version===0&&(i.compareFunction=Ml,i.needsUpdate=!0),i}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uo(su):r=iu,t.setTexture2D(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ou,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uo(ru):r=lu,t.setTextureCube(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uo(su):a=iu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ou,r[a])}function Jg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uo(ru):a=lu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||au,r[a])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Vh(i,e){i.seq.push(e),i.map[e.id]=e}function Qg(i,e,t){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vh(t,c===void 0?new Nl(o,i,e):new Ul(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Fl(o),Vh(t,p)),t=p}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e0=37297,t0=0;function n0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hh=new je;function i0(i){ht._getMatrix(Hh,ht.workingColorSpace,i);let e=`mat3( ${Hh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ws:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(e),o)}else return r}function s0(i,e){let t=i0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r0={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[ol]:"ACESFilmic",[cl]:"AgX",[hl]:"Neutral",[ll]:"Custom"};function a0(i,e){let t=r0[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oo=new j;function o0(){ht.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function c0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fr(i){return i!==""}function Xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(u0,d0)}function d0(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ol(t)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(f0,p0)}function p0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var m0={[ir]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function g0(i){return m0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x0={[_s]:"ENVMAP_MODE_REFRACTION"};function v0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y0={[il]:"ENVMAP_BLENDING_MULTIPLY",[hh]:"ENVMAP_BLENDING_MIX",[uh]:"ENVMAP_BLENDING_ADD"};function _0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y0[i.combine]||"ENVMAP_BLENDING_NONE"}function M0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v0(t),p=_0(t),d=l0(t),h=c0(r),g=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(fr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(fr).join(`
`),f.length>0&&(f+=`
`)):(_=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),f=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Xn?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),a=Ol(a),a=Xh(a,t),a=qh(a,t),o=Ol(o),o=Xh(o,t),o=qh(o,t),a=$h(a),o=$h(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+_+a,T=m+f+o,y=Gh(s,s.VERTEX_SHADER,v),b=Gh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",E=w.trim(),z=R.trim(),B=D.trim(),O=!0,I=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,b);else{let A=Wh(s,y,"vertex"),H=Wh(s,b,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+A+`
`+H)}else E!==""?Ye("WebGLProgram: Program Info Log:",E):(z===""||B==="")&&(I=!1);I&&(P.diagnostics={runnable:O,programLog:E,vertexShader:{log:z,prefix:_},fragmentShader:{log:B,prefix:f}})}s.deleteShader(y),s.deleteShader(b),x=new ws(s,g),S=h0(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,e0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var b0=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bl(e),t.set(e,n)),n}},Bl=class{constructor(e){this.id=b0++,this.code=e,this.usedTimes=0}};function S0(i){return i===wi||i===hr||i===ur}function w0(i,e,t,n,s,r){let a=new ps,o=new zl,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,N,P,w,R){let D=P.fog,E=w.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||z,B),I=d[x.type],A=n.precision;x.precision!==null&&(A=n.getMaxPrecision(x.precision),A!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",A,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,W=H!==void 0?H.length:0,Q=0;E.morphAttributes.position!==void 0&&(Q=1),E.morphAttributes.normal!==void 0&&(Q=2),E.morphAttributes.color!==void 0&&(Q=3);let ae,K,$,X;if(I){let ge=$n[I];ae=ge.vertexShader,K=ge.fragmentShader}else{ae=x.vertexShader,K=x.fragmentShader;let ge=o.getVertexShaderStage(x),Le=o.getFragmentShaderStage(x);o.update(x,ge,Le),$=ge.id,X=Le.id}let re=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),te=w.isInstancedMesh===!0,Pe=w.isBatchedMesh===!0,ye=!!x.map,Ae=!!x.matcap,Be=!!O,Ie=Be&&O.isPMREMTexture===!0,Ce=!!x.aoMap,Qe=!!x.lightMap,We=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,ct=!!x.displacementMap,$e=!!x.emissiveMap,St=!!x.metalnessMap,xt=!!x.roughnessMap,wt=x.anisotropy>0,Z=x.clearcoat>0,tt=x.diffuseRoughness>0,it=x.dispersion>0,mt=x.retroreflectivity>0,be=x.iridescence>0,_t=x.sheen>0,Ue=x.transmission>0,He=wt&&!!x.anisotropyMap,F=Z&&!!x.clearcoatMap,C=Z&&!!x.clearcoatNormalMap,ie=Z&&!!x.clearcoatRoughnessMap,ve=tt&&!!x.diffuseRoughnessMap,ue=be&&!!x.iridescenceMap,Se=be&&!!x.iridescenceThicknessMap,we=_t&&!!x.sheenColorMap,fe=_t&&!!x.sheenRoughnessMap,he=!!x.specularMap,_e=!!x.specularColorMap,V=!!x.specularIntensityMap,pe=Ue&&!!x.transmissionMap,U=Ue&&!!x.thicknessMap,J=!!x.gradientMap,ne=!!x.alphaMap,G=x.alphaTest>0,ce=!!x.alphaHash,me=!!x.extensions,le=Xn;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(le=i.toneMapping);let Me=Ie?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Te={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:ae,fragmentShader:K,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:A,batching:Pe,batchingColor:Pe&&w._colorsTexture!==null,instancing:te,instancingColor:te&&w.instanceColor!==null,instancingMorph:te&&w.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:Ae,envMap:Be,envMapMode:Be&&O.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Me.length-1:null,envMapSize:Ie?Me[0].width:null,aoMap:Ce,lightMap:Qe,bumpMap:We,normalMap:Xe,displacementMap:ct,emissiveMap:$e,normalMapObjectSpace:Xe&&x.normalMapType===ph,normalMapTangentSpace:Xe&&x.normalMapType===vl,packedNormalMap:Xe&&x.normalMapType===vl&&S0(x.normalMap.format),metalnessMap:St,roughnessMap:xt,anisotropy:wt,anisotropyMap:He,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:ie,diffuseRoughness:tt,diffuseRoughnessMap:ve,dispersion:it,retroreflection:mt,iridescence:be,iridescenceMap:ue,iridescenceThicknessMap:Se,sheen:_t,sheenColorMap:we,sheenRoughnessMap:fe,specularMap:he,specularColorMap:_e,specularIntensityMap:V,transmission:Ue,transmissionMap:pe,thicknessMap:U,gradientMap:J,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:G,alphaHash:ce,combine:x.combine,mapUv:ye&&h(x.map.channel),aoMapUv:Ce&&h(x.aoMap.channel),lightMapUv:Qe&&h(x.lightMap.channel),bumpMapUv:We&&h(x.bumpMap.channel),normalMapUv:Xe&&h(x.normalMap.channel),displacementMapUv:ct&&h(x.displacementMap.channel),emissiveMapUv:$e&&h(x.emissiveMap.channel),metalnessMapUv:St&&h(x.metalnessMap.channel),roughnessMapUv:xt&&h(x.roughnessMap.channel),anisotropyMapUv:He&&h(x.anisotropyMap.channel),clearcoatMapUv:F&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&h(x.sheenRoughnessMap.channel),specularMapUv:he&&h(x.specularMap.channel),specularColorMapUv:_e&&h(x.specularColorMap.channel),specularIntensityMapUv:V&&h(x.specularIntensityMap.channel),transmissionMapUv:pe&&h(x.transmissionMap.channel),thicknessMapUv:U&&h(x.thicknessMap.channel),alphaMapUv:ne&&h(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Xe||wt),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!E.attributes.uv&&(ye||ne),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:$e&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(f(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=d[x.type],N;if(S){let P=$n[S];N=Ch.clone(P.uniforms)}else N=x.uniforms;return N}function T(x,S){let N=u.get(S);return N!==void 0?++N.usedTimes:(N=new M0(i,S,x,s),c.push(N),u.set(S,N)),N}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:M}}function T0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,_,f,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,h,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);let T=o(d,h,g,_,f,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,h,g,_,f,m){let v=o(d,h,g,_,f,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||A0),n.length>1&&n.sort(h||Zh),s.length>1&&s.sort(h||Zh)}function p(){for(let d=e,h=i.length;d<h;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function E0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Jh,i.set(n,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new at};break;case"SpotLight":t={position:new j,direction:new j,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P0=0;function I0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new R0,t=C0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new et,a=new et;function o(c){let u=0,p=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,g=0,_=0,f=0,m=0,v=0,T=0,y=0,b=0,M=0,x=0,S=0,N=0,P=0;c.sort(I0);for(let R=0,D=c.length;R<D;R++){let E=c[R],z=E.color,B=E.intensity,O=E.distance,I=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===wi?I=E.shadow.map.texture:I=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=z.r*B,p+=z.g*B,d+=z.b*B;else if(E.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(E.sh.coefficients[A],B);P++}else if(E.isSunLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,W=t.get(E);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=I;let Q=H.getViewportCount();for(let ae=0;ae<Q;ae++)n.sunShadowMatrix[_+ae]=H.getMatrix(ae),n.sunShadowCascade[_+ae]=H._cascadeData[ae];_+=Q,g++}n.sun[h]=A,h++}else if(E.isDirectionalLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,W=t.get(E);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=A,f++}else if(E.isSpotLight){let A=e.get(E);A.position.setFromMatrixPosition(E.matrixWorld),A.color.copy(z).multiplyScalar(B),A.distance=O,A.coneCos=Math.cos(E.angle),A.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),A.decay=E.decay,n.spot[v]=A;let H=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,H.updateMatrices(E),E.castShadow&&N++),n.spotLightMatrix[v]=H.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=I,x++}v++}else if(E.isRectAreaLight){let A=e.get(E);A.color.copy(z).multiplyScalar(B),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=A,T++}else if(E.isPointLight){let A=e.get(E);if(A.color.copy(E.color).multiplyScalar(E.intensity),A.distance=E.distance,A.decay=E.decay,E.castShadow){let H=E.shadow,W=t.get(E);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=A,m++}else if(E.isHemisphereLight){let A=e.get(E);A.skyColor.copy(E.color).multiplyScalar(B),A.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[y]=A,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let w=n.hash;(w.sunLength!==h||w.directionalLength!==f||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==T||w.hemiLength!==y||w.numSunShadows!==g||w.numDirectionalShadows!==b||w.numPointShadows!==M||w.numSpotShadows!==x||w.numSpotMaps!==S||w.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=f,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,w.sunLength=h,w.directionalLength=f,w.pointLength=m,w.spotLength=v,w.rectAreaLength=T,w.hemiLength=y,w.numSunShadows=g,w.numDirectionalShadows=b,w.numPointShadows=M,w.numSpotShadows=x,w.numSpotMaps=S,w.numLightProbes=P,n.version=P0++)}function l(c,u){let p=0,d=0,h=0,g=0,_=0,f=0,m=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Kh(i){let e=new L0(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kh(i),e.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`,F0=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],O0=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],jh=new et,dr=new j,Dl=new j;function z0(i,e,t){let n=new si,s=new nt,r=new nt,a=new gt,o=new la,l=new ca,c={},u=t.maxTextureSize,p={[Si]:on,[on]:Si,[$t]:$t},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:N0,fragmentShader:U0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(M,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Xc&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ai),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(z=>z.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,z=M.length;E<z;E++){let B=M[E],O=B.shadow;if(O===void 0){Ye("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let I=O.getFrameExtents();s.multiply(I),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/I.x),s.x=r.x*I.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/I.y),s.y=r.y*I.y,O.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=A,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===vs){if(B.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ct(s.x,s.y,{format:wi,type:Fn,minFilter:At,magFilter:At,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new tn(s.x,s.y,Tn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt}else B.isPointLight?(O.map=new pr(s.x),O.map.depthTexture=new js(s.x,Yt)):(O.map=new Ct(s.x,s.y),O.map.depthTexture=new tn(s.x,s.y,Yt)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=ni,this.type===ir?(O.map.depthTexture.compareFunction=A?_l:yl,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let H=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,S);let W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Q=0;Q<H;Q++){let ae=O.getCamera(Q);if(B.isPointLight){let K=O.camera,$=O.matrix,X=B.distance||K.far;X!==K.far&&(K.far=X,K.updateProjectionMatrix()),dr.setFromMatrixPosition(B.matrixWorld),K.position.copy(dr),Dl.copy(K.position),Dl.add(F0[Q]),K.up.copy(O0[Q]),K.lookAt(Dl),K.updateMatrixWorld(),$.makeTranslation(-dr.x,-dr.y,-dr.z),jh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(jh,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(Q);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}n=O.getFrustum(Q),y(x,S,ae,B,W,this.type)}O.isPointLightShadow!==!0&&this.type===vs&&v(O,S),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(N,P,w)};function v(M,x){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ct(s.x,s.y,{format:wi,type:Fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,h,_,null)}function T(M,x,S,N){let P=null,w=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)P=w;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=P.uuid,D=x.uuid,E=c[R];E===void 0&&(E={},c[R]=E);let z=E[D];z===void 0&&(z=P.clone(),E[D]=z,x.addEventListener("dispose",b)),P=z}if(P.visible=x.visible,P.wireframe=x.wireframe,N===vs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=S}return P}function y(M,x,S,N,P,w){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===vs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let E=e.update(M),z=M.material;if(Array.isArray(z)){let B=E.groups;for(let O=0,I=B.length;O<I;O++){let A=B[O],H=z[A.materialIndex];if(H&&H.visible){let W=T(M,H,N,w);M.onBeforeShadow(i,M,x,S,E,W,A),i.renderBufferDirect(S,null,E,W,M,A),M.onAfterShadow(i,M,x,S,E,W,A)}}}else if(z.visible){let B=T(M,z,N,w);M.onBeforeShadow(i,M,x,S,E,B,null),i.renderBufferDirect(S,null,E,B,M,null),M.onAfterShadow(i,M,x,S,E,B,null)}}let D=M.children;for(let E=0,z=D.length;E<z;E++)y(D[E],x,S,N,P,w)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let N=c[S],P=M.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function B0(i,e){function t(){let V=!1,pe=new gt,U=null,J=new gt(0,0,0,0);return{setMask:function(ne){U!==ne&&!V&&(i.colorMask(ne,ne,ne,ne),U=ne)},setLocked:function(ne){V=ne},setClear:function(ne,G,ce,me,le){le===!0&&(ne*=me,G*=me,ce*=me),pe.set(ne,G,ce,me),J.equals(pe)===!1&&(i.clearColor(ne,G,ce,me),J.copy(pe))},reset:function(){V=!1,U=null,J.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,U=null,J=null,ne=null;return{setReversed:function(G){if(pe!==G){let ce=e.get("EXT_clip_control");G?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),pe=G;let me=ne;ne=null,this.setClear(me)}},getReversed:function(){return pe},setTest:function(G){G?q(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(G){U!==G&&!V&&(i.depthMask(G),U=G)},setFunc:function(G){if(pe&&(G=Th[G]),J!==G){switch(G){case qr:i.depthFunc(i.NEVER);break;case $r:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case Kr:i.depthFunc(i.GREATER);break;case jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=G}},setLocked:function(G){V=G},setClear:function(G){ne!==G&&(ne=G,pe&&(G=1-G),i.clearDepth(G))},reset:function(){V=!1,U=null,J=null,ne=null,pe=!1}}}function s(){let V=!1,pe=null,U=null,J=null,ne=null,G=null,ce=null,me=null,le=null;return{setTest:function(Me){V||(Me?q(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Me){pe!==Me&&!V&&(i.stencilMask(Me),pe=Me)},setFunc:function(Me,Te,ge){(U!==Me||J!==Te||ne!==ge)&&(i.stencilFunc(Me,Te,ge),U=Me,J=Te,ne=ge)},setOp:function(Me,Te,ge){(G!==Me||ce!==Te||me!==ge)&&(i.stencilOp(Me,Te,ge),G=Me,ce=Te,me=ge)},setLocked:function(Me){V=Me},setClear:function(Me){le!==Me&&(i.clearStencil(Me),le=Me)},reset:function(){V=!1,pe=null,U=null,J=null,ne=null,G=null,ce=null,me=null,le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},h=new WeakMap,g=[],_=null,f=!1,m=null,v=null,T=null,y=null,b=null,M=null,x=null,S=new at(0,0,0),N=0,P=!1,w=null,R=null,D=null,E=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,I=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(A)[1]),O=I>=1):A.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),O=I>=2);let H=null,W={},Q=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),K=new gt().fromArray(Q),$=new gt().fromArray(ae);function X(V,pe,U,J){let ne=new Uint8Array(4),G=i.createTexture();i.bindTexture(V,G),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<U;ce++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(pe+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return G}let re={};re[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(hs),We(!1),Xe(jo),q(i.CULL_FACE),Ce(ai);function q(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function te(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Pe(V,pe){return d[V]!==pe?(i.bindFramebuffer(V,pe),d[V]=pe,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ye(V,pe){let U=g,J=!1;if(V){U=h.get(pe),U===void 0&&(U=[],h.set(pe,U));let ne=V.textures;if(U.length!==ne.length||U[0]!==i.COLOR_ATTACHMENT0){for(let G=0,ce=ne.length;G<ce;G++)U[G]=i.COLOR_ATTACHMENT0+G;U.length=ne.length,J=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,J=!0);J&&i.drawBuffers(U)}function Ae(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let Be={[Oi]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};Be[Zc]=i.MIN,Be[Jc]=i.MAX;let Ie={[Kc]:i.ZERO,[jc]:i.ONE,[Qc]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(V,pe,U,J,ne,G,ce,me,le,Me){if(V===ai){f===!0&&(te(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),V!==qc){if(V!==m||Me!==P){if((v!==Oi||b!==Oi)&&(i.blendEquation(i.FUNC_ADD),v=Oi,b=Oi),Me)switch(V){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",V);break}else switch(V){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qo:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",V);break}T=null,y=null,M=null,x=null,S.set(0,0,0),N=0,m=V,P=Me}return}ne=ne||pe,G=G||U,ce=ce||J,(pe!==v||ne!==b)&&(i.blendEquationSeparate(Be[pe],Be[ne]),v=pe,b=ne),(U!==T||J!==y||G!==M||ce!==x)&&(i.blendFuncSeparate(Ie[U],Ie[J],Ie[G],Ie[ce]),T=U,y=J,M=G,x=ce),(me.equals(S)===!1||le!==N)&&(i.blendColor(me.r,me.g,me.b,le),S.copy(me),N=le),m=V,P=!1}function Qe(V,pe){V.side===$t?te(i.CULL_FACE):q(i.CULL_FACE);let U=V.side===on;pe&&(U=!U),We(U),V.blending===ys&&V.transparent===!1?Ce(ai):Ce(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let J=V.stencilWrite;o.setTest(J),J&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function Xe(V){V!==Hc?(q(i.CULL_FACE),V!==R&&(V===jo?i.cullFace(i.BACK):V===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),R=V}function ct(V){V!==D&&(O&&i.lineWidth(V),D=V)}function $e(V,pe,U){V?(q(i.POLYGON_OFFSET_FILL),(E!==pe||z!==U)&&(E=pe,z=U,a.getReversed()&&(pe=-pe,U=-U),i.polygonOffset(pe,U))):te(i.POLYGON_OFFSET_FILL)}function St(V){V?q(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function xt(V){V===void 0&&(V=i.TEXTURE0+B-1),H!==V&&(i.activeTexture(V),H=V)}function wt(V,pe,U){U===void 0&&(H===null?U=i.TEXTURE0+B-1:U=H);let J=W[U];J===void 0&&(J={type:void 0,texture:void 0},W[U]=J),(J.type!==V||J.texture!==pe)&&(H!==U&&(i.activeTexture(U),H=U),i.bindTexture(V,pe||re[V]),J.type=V,J.texture=pe)}function Z(){let V=W[H];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(V){Ke("WebGLState:",V)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(V){Ke("WebGLState:",V)}}function mt(){try{i.texSubImage2D(...arguments)}catch(V){Ke("WebGLState:",V)}}function be(){try{i.texSubImage3D(...arguments)}catch(V){Ke("WebGLState:",V)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ke("WebGLState:",V)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ke("WebGLState:",V)}}function He(){try{i.texStorage2D(...arguments)}catch(V){Ke("WebGLState:",V)}}function F(){try{i.texStorage3D(...arguments)}catch(V){Ke("WebGLState:",V)}}function C(){try{i.texImage2D(...arguments)}catch(V){Ke("WebGLState:",V)}}function ie(){try{i.texImage3D(...arguments)}catch(V){Ke("WebGLState:",V)}}function ve(V){return p[V]!==void 0?p[V]:i.getParameter(V)}function ue(V,pe){p[V]!==pe&&(i.pixelStorei(V,pe),p[V]=pe)}function Se(V){K.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),K.copy(V))}function we(V){$.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),$.copy(V))}function fe(V,pe){let U=c.get(pe);U===void 0&&(U=new WeakMap,c.set(pe,U));let J=U.get(V);J===void 0&&(J=i.getUniformBlockIndex(pe,V.name),i.uniformBlockBinding(pe,J,J),U.set(V,J))}function he(V,pe,U){let ne=c.get(pe).get(V);l[ne]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,U),l[ne]=U)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},H=null,W={},d={},l={},h=new WeakMap,g=[],_=null,f=!1,m=null,v=null,T=null,y=null,b=null,M=null,x=null,S=new at(0,0,0),N=0,P=!1,w=null,R=null,D=null,E=null,z=null,K.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:te,bindFramebuffer:Pe,drawBuffers:ye,useProgram:Ae,setBlending:Ce,setMaterial:Qe,setFlipSided:We,setCullFace:Xe,setLineWidth:ct,setPolygonOffset:$e,setScissorTest:St,activeTexture:xt,bindTexture:wt,unbindTexture:Z,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:C,texImage3D:ie,pixelStorei:ue,getParameter:ve,updateUBOMapping:fe,uniformBlockBinding:he,texStorage2D:He,texStorage3D:F,texSubImage2D:mt,texSubImage3D:be,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ue,scissor:Se,viewport:we,reset:_e}}function k0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,p=new Set,d,h=new WeakMap,g=new Set,_=new FinalizationRegistry(F=>g.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,C){return f?new OffscreenCanvas(F,C):qs("canvas")}function v(F,C,ie){let ve=1,ue=He(F);if((ue.width>ie||ue.height>ie)&&(ve=ie/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Se=Math.floor(ve*ue.width),we=Math.floor(ve*ue.height);d===void 0&&(d=m(Se,we));let fe=C?m(Se,we):d;return fe.width=Se,fe.height=we,fe.getContext("2d").drawImage(F,0,0,Se,we),Ye("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Se+"x"+we+")."),fe}else return"data"in F&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),F;return F}function T(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,C,ie,ve,ue,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let we;ve&&(we=e.get("EXT_texture_norm16"),we||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=C;if(C===i.RED&&(ie===i.FLOAT&&(fe=i.R32F),ie===i.HALF_FLOAT&&(fe=i.R16F),ie===i.UNSIGNED_BYTE&&(fe=i.R8),ie===i.UNSIGNED_SHORT&&we&&(fe=we.R16_EXT),ie===i.SHORT&&we&&(fe=we.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(fe=i.R8UI),ie===i.UNSIGNED_SHORT&&(fe=i.R16UI),ie===i.UNSIGNED_INT&&(fe=i.R32UI),ie===i.BYTE&&(fe=i.R8I),ie===i.SHORT&&(fe=i.R16I),ie===i.INT&&(fe=i.R32I)),C===i.RG&&(ie===i.FLOAT&&(fe=i.RG32F),ie===i.HALF_FLOAT&&(fe=i.RG16F),ie===i.UNSIGNED_BYTE&&(fe=i.RG8),ie===i.UNSIGNED_SHORT&&we&&(fe=we.RG16_EXT),ie===i.SHORT&&we&&(fe=we.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(fe=i.RG8UI),ie===i.UNSIGNED_SHORT&&(fe=i.RG16UI),ie===i.UNSIGNED_INT&&(fe=i.RG32UI),ie===i.BYTE&&(fe=i.RG8I),ie===i.SHORT&&(fe=i.RG16I),ie===i.INT&&(fe=i.RG32I)),C===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),ie===i.UNSIGNED_INT&&(fe=i.RGB32UI),ie===i.BYTE&&(fe=i.RGB8I),ie===i.SHORT&&(fe=i.RGB16I),ie===i.INT&&(fe=i.RGB32I)),C===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),ie===i.UNSIGNED_INT&&(fe=i.RGBA32UI),ie===i.BYTE&&(fe=i.RGBA8I),ie===i.SHORT&&(fe=i.RGBA16I),ie===i.INT&&(fe=i.RGBA32I)),C===i.RGB&&(ie===i.UNSIGNED_SHORT&&we&&(fe=we.RGB16_EXT),ie===i.SHORT&&we&&(fe=we.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),C===i.RGBA){let he=Se?Ws:ht.getTransfer(ue);ie===i.FLOAT&&(fe=i.RGBA32F),ie===i.HALF_FLOAT&&(fe=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(fe=he===Mt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&we&&(fe=we.RGBA16_EXT),ie===i.SHORT&&we&&(fe=we.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function x(F,C){let ie;return F?C===null||C===Yt||C===Bi?ie=i.DEPTH24_STENCIL8:C===Tn?ie=i.DEPTH32F_STENCIL8:C===Ms&&(ie=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yt||C===Bi?ie=i.DEPTH_COMPONENT24:C===Tn?ie=i.DEPTH_COMPONENT32F:C===Ms&&(ie=i.DEPTH_COMPONENT16),ie}function S(F,C){return T(F)===!0||F.isFramebufferTexture&&F.minFilter!==bt&&F.minFilter!==At?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function N(F){let C=new WeakRef(F);n.get(F).__ref=C,g.add(C),_.register(F,C,C)}function P(F){let C=n.get(F).__ref;C!==void 0&&(g.delete(C),_.unregister(C))}function w(F){D(F.target)}function R(F){E(F.target)}function D(F){F.removeEventListener("dispose",w),P(F),B(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&p.delete(F)}function E(F){F.removeEventListener("dispose",R),P(F),I(F)}function z(){for(let F of g){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?E(C):D(C))}g.clear(),p.clear()}function B(F){let C=n.get(F);if(C.__webglInit===void 0)return;let ie=F.source,ve=h.get(ie);if(ve){let ue=ve[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&O(F),Object.keys(ve).length===0&&h.delete(ie)}n.remove(F)}function O(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let ie=F.source,ve=h.get(ie);delete ve[C.__cacheKey],a.memory.textures--}function I(F){let C=n.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ie=F.depthTexture;if(ie&&ie.renderTarget===F&&D(ie),F.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(C.__webglFramebuffer[ue]))for(let Se=0;Se<C.__webglFramebuffer[ue].length;Se++)i.deleteFramebuffer(C.__webglFramebuffer[ue][Se]);else i.deleteFramebuffer(C.__webglFramebuffer[ue]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ue])}else{if(Array.isArray(C.__webglFramebuffer))for(let ue=0;ue<C.__webglFramebuffer.length;ue++)i.deleteFramebuffer(C.__webglFramebuffer[ue]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ue=0;ue<C.__webglColorRenderbuffer.length;ue++)C.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ue]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ve=F.textures;for(let ue=0,Se=ve.length;ue<Se;ue++){let we=n.get(ve[ue]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(ve[ue])}n.remove(F)}let A=0;function H(){A=0}function W(){return A}function Q(F){A=F}function ae(){let F=A;return F>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function K(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function $(F,C){let ie=n.get(F);if(F.isVideoTexture&&_t(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ie.__version!==F.version){let ve=F.image;if(ve===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(ie,F,C);return}}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+C)}function X(F,C){let ie=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){Qe(ie,F,C);return}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+C)}function re(F,C){let ie=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){Qe(ie,F,C);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+C)}function q(F,C){let ie=n.get(F);if(F.version>0&&ie.__version!==F.version){We(ie,F,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+C)}let te={[gi]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},Pe={[bt]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},ye={[gh]:i.NEVER,[Ml]:i.ALWAYS,[xh]:i.LESS,[yl]:i.LEQUAL,[vh]:i.EQUAL,[_l]:i.GEQUAL,[yh]:i.GREATER,[_h]:i.NOTEQUAL};function Ae(F,C){if(C.type===Tn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===At||C.magFilter===Sa||C.magFilter===rr||C.magFilter===ln||C.minFilter===At||C.minFilter===Sa||C.minFilter===rr||C.minFilter===ln)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,te[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,te[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,te[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Pe[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Pe[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ye[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bt||C.minFilter!==rr&&C.minFilter!==ln||C.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Be(F,C){let ie=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",w),N(C));let ve=C.source,ue=h.get(ve);ue===void 0&&(ue={},h.set(ve,ue));let Se=K(C);if(Se!==F.__cacheKey){ue[Se]===void 0&&(ue[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),ue[Se].usedTimes++;let we=ue[F.__cacheKey];we!==void 0&&(ue[F.__cacheKey].usedTimes--,we.usedTimes===0&&O(C)),F.__cacheKey=Se,F.__webglTexture=ue[Se].texture}return ie}function Ie(F,C,ie){return Math.floor(Math.floor(F/ie)/C)}function Ce(F,C,ie,ve){let Se=F.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ie,ve,C.data);else{Se.sort((V,pe)=>V.start-pe.start);let we=0;for(let V=1;V<Se.length;V++){let pe=Se[we],U=Se[V],J=pe.start+pe.count,ne=Ie(U.start,C.width,4),G=Ie(pe.start,C.width,4);U.start<=J+1&&ne===G&&Ie(U.start+U.count-1,C.width,4)===ne?pe.count=Math.max(pe.count,U.start+U.count-pe.start):(++we,Se[we]=U)}Se.length=we+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let V=0,pe=Se.length;V<pe;V++){let U=Se[V],J=Math.floor(U.start/4),ne=Math.ceil(U.count/4),G=J%C.width,ce=Math.floor(J/C.width),me=ne,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,G),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,G,ce,me,le,ie,ve,C.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Qe(F,C,ie){let ve=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ve=i.TEXTURE_3D);let ue=Be(F,C),Se=C.source;t.bindTexture(ve,F.__webglTexture,i.TEXTURE0+ie);let we=n.get(Se);if(Se.version!==we.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let le=ht.getPrimaries(ht.workingColorSpace),Me=C.colorSpace===li?null:ht.getPrimaries(C.colorSpace),Te=C.colorSpace===li||le===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let he=v(C.image,!1,s.maxTextureSize);he=Ue(C,he);let _e=r.convert(C.format,C.colorSpace),V=r.convert(C.type),pe=M(C.internalFormat,_e,V,C.normalized,C.colorSpace,C.isVideoTexture);Ae(ve,C);let U,J=C.mipmaps,ne=C.isVideoTexture!==!0,G=we.__version===void 0||ue===!0,ce=Se.dataReady,me=S(C,he);if(C.isDepthTexture)pe=x(C.format===oi,C.type),G&&(ne?t.texStorage2D(i.TEXTURE_2D,1,pe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,pe,he.width,he.height,0,_e,V,null));else if(C.isDataTexture)if(J.length>0){ne&&G&&t.texStorage2D(i.TEXTURE_2D,me,pe,J[0].width,J[0].height);for(let le=0,Me=J.length;le<Me;le++)U=J[le],ne?ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,U.width,U.height,_e,V,U.data):t.texImage2D(i.TEXTURE_2D,le,pe,U.width,U.height,0,_e,V,U.data);C.generateMipmaps=!1}else ne?(G&&t.texStorage2D(i.TEXTURE_2D,me,pe,he.width,he.height),ce&&Ce(C,he,_e,V)):t.texImage2D(i.TEXTURE_2D,0,pe,he.width,he.height,0,_e,V,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ne&&G&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,pe,J[0].width,J[0].height,he.depth);for(let le=0,Me=J.length;le<Me;le++)if(U=J[le],C.format!==cn)if(_e!==null)if(ne){if(ce)if(C.layerUpdates.size>0){let Te=Il(U.width,U.height,C.format,C.type);for(let ge of C.layerUpdates){let Le=U.data.subarray(ge*Te/U.data.BYTES_PER_ELEMENT,(ge+1)*Te/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ge,U.width,U.height,1,_e,Le)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,U.width,U.height,he.depth,_e,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,pe,U.width,U.height,he.depth,0,U.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,U.width,U.height,he.depth,_e,V,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,pe,U.width,U.height,he.depth,0,_e,V,U.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ne&&G&&t.texStorage2D(i.TEXTURE_2D,me,pe,J[0].width,J[0].height);for(let le=0,Me=J.length;le<Me;le++)U=J[le],C.format!==cn?_e!==null?ne?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,U.width,U.height,_e,U.data):t.compressedTexImage2D(i.TEXTURE_2D,le,pe,U.width,U.height,0,U.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,U.width,U.height,_e,V,U.data):t.texImage2D(i.TEXTURE_2D,le,pe,U.width,U.height,0,_e,V,U.data)}else if(C.isDataArrayTexture)if(ne){if(G&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,pe,he.width,he.height,he.depth),ce)if(C.layerUpdates.size>0){let le=Il(he.width,he.height,C.format,C.type);for(let Me of C.layerUpdates){let Te=he.data.subarray(Me*le/he.data.BYTES_PER_ELEMENT,(Me+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,he.width,he.height,1,_e,V,Te)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,_e,V,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,he.width,he.height,he.depth,0,_e,V,he.data);else if(C.isData3DTexture)ne?(G&&t.texStorage3D(i.TEXTURE_3D,me,pe,he.width,he.height,he.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,_e,V,he.data)):t.texImage3D(i.TEXTURE_3D,0,pe,he.width,he.height,he.depth,0,_e,V,he.data);else if(C.isFramebufferTexture){if(G)if(ne)t.texStorage2D(i.TEXTURE_2D,me,pe,he.width,he.height);else{let le=he.width,Me=he.height;for(let Te=0;Te<me;Te++)t.texImage2D(i.TEXTURE_2D,Te,pe,le,Me,0,_e,V,null),le>>=1,Me>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),he.parentNode!==le){le.appendChild(he),p.add(C),le.onpaint=Me=>{let Te=Me.changedElements;for(let ge of p)Te.includes(ge.image)&&(ge.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Te=i.RGBA,ge=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,ge,Le,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(ne&&G){let le=He(J[0]);t.texStorage2D(i.TEXTURE_2D,me,pe,le.width,le.height)}for(let le=0,Me=J.length;le<Me;le++)U=J[le],ne?ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e,V,U):t.texImage2D(i.TEXTURE_2D,le,pe,_e,V,U);C.generateMipmaps=!1}else if(ne){if(G){let le=He(he);t.texStorage2D(i.TEXTURE_2D,me,pe,le.width,le.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,V,he)}else t.texImage2D(i.TEXTURE_2D,0,pe,_e,V,he);T(C)&&C.mipmapsAutoUpdate===!0&&y(ve),we.__version=Se.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function We(F,C,ie){if(C.image.length!==6)return;let ve=Be(F,C),ue=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ie);let Se=n.get(ue);if(ue.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+ie);let we=ht.getPrimaries(ht.workingColorSpace),fe=C.colorSpace===li?null:ht.getPrimaries(C.colorSpace),he=C.colorSpace===li||we===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let _e=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let ge=0;ge<6;ge++)!_e&&!V?pe[ge]=v(C.image[ge],!0,s.maxCubemapSize):pe[ge]=V?C.image[ge].image:C.image[ge],pe[ge]=Ue(C,pe[ge]);let U=pe[0],J=r.convert(C.format,C.colorSpace),ne=r.convert(C.type),G=M(C.internalFormat,J,ne,C.normalized,C.colorSpace),ce=C.isVideoTexture!==!0,me=Se.__version===void 0||ve===!0,le=ue.dataReady,Me=S(C,U);Ae(i.TEXTURE_CUBE_MAP,C);let Te;if(C.isDepthTexture){if(G=x(C.format===oi,C.type),me)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,U.width,U.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,G,U.width,U.height,0,J,ne,null)}else if(_e){ce&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,G,U.width,U.height);for(let ge=0;ge<6;ge++){Te=pe[ge].mipmaps;for(let Le=0;Le<Te.length;Le++){let qe=Te[Le];C.format!==cn?J!==null?ce?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le,0,0,qe.width,qe.height,J,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le,G,qe.width,qe.height,0,qe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le,0,0,qe.width,qe.height,J,ne,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le,G,qe.width,qe.height,0,J,ne,qe.data)}}}else{if(Te=C.mipmaps,ce&&me){Te.length>0&&Me++;let ge=He(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,G,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(V){ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,pe[ge].width,pe[ge].height,J,ne,pe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,G,pe[ge].width,pe[ge].height,0,J,ne,pe[ge].data);for(let Le=0;Le<Te.length;Le++){let vt=Te[Le].image[ge].image;ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le+1,0,0,vt.width,vt.height,J,ne,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le+1,G,vt.width,vt.height,0,J,ne,vt.data)}}else{ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,J,ne,pe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,G,J,ne,pe[ge]);for(let Le=0;Le<Te.length;Le++){let qe=Te[Le];ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le+1,0,0,J,ne,qe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le+1,G,J,ne,qe.image[ge])}}}T(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Se.__version=ue.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Xe(F,C,ie,ve,ue,Se){let we=r.convert(ie.format,ie.colorSpace),fe=r.convert(ie.type),he=M(ie.internalFormat,we,fe,ie.normalized,ie.colorSpace),_e=n.get(C),V=n.get(ie);if(V.__renderTarget=C,!_e.__hasExternalTextures){let pe=Math.max(1,C.width>>Se),U=Math.max(1,C.height>>Se);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Se,he,pe,U,C.depth,0,we,fe,null):t.texImage2D(ue,Se,he,pe,U,0,we,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ue,V.__webglTexture,0,mt(C)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ue,V.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(F,C,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let ve=C.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Se=x(C.stencilBuffer,ue),we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(C),Se,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(C),Se,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,F)}else{let ve=C.textures;for(let ue=0;ue<ve.length;ue++){let Se=ve[ue],we=r.convert(Se.format,Se.colorSpace),fe=r.convert(Se.type),he=M(Se.internalFormat,we,fe,Se.normalized,Se.colorSpace);be(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(C),he,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(C),he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(F,C,ie){let ve=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(C.depthTexture);ue.__renderTarget=C;let Se=ve?C.depthTexture.image[0]:C.depthTexture.image;(!ue.__webglTexture||Se.width!==C.width||Se.height!==C.height)&&(Se.width=C.width,Se.height=C.height,C.depthTexture.needsUpdate=!0),ve?q(C.depthTexture,0):$(C.depthTexture,0);let we=ue.__webglTexture,fe=mt(C),he=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,_e=C.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===ni)be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,he,we,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,he,we,0);else if(C.depthTexture.format===oi)be(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,he,we,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,he,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(F){let C=n.get(F),ie=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let ve=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ve){let ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=ve}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(ie)for(let ve=0;ve<6;ve++)$e(C.__webglFramebuffer[ve],F,ve);else F.texture.mipmaps.length>0?$e(C.__webglFramebuffer[0],F,0):$e(C.__webglFramebuffer,F,0);else if(ie){C.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ve]),C.__webglDepthbuffer[ve]===void 0)C.__webglDepthbuffer[ve]=i.createRenderbuffer(),ct(C.__webglDepthbuffer[ve],F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=C.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ct(C.__webglDepthbuffer,F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(F,C,ie){let ve=n.get(F);C!==void 0&&Xe(ve.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&St(F)}function wt(F){let C=F.texture,ie=n.get(F),ve=n.get(C);F.addEventListener("dispose",R),N(F);let ue=F.textures,Se=F.isWebGLCubeRenderTarget===!0,we=ue.length>1;if(we||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=C.version,a.memory.textures++),Se){ie.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0){ie.__webglFramebuffer[fe]=[];for(let he=0;he<C.mipmaps.length;he++)ie.__webglFramebuffer[fe][he]=i.createFramebuffer()}else ie.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ie.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)ie.__webglFramebuffer[fe]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(we)for(let fe=0,he=ue.length;fe<he;fe++){let _e=n.get(ue[fe]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let he=ue[fe];ie.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);let _e=r.convert(he.format,he.colorSpace),V=r.convert(he.type),pe=M(he.internalFormat,_e,V,he.normalized,he.colorSpace,F.isXRRenderTarget===!0),U=mt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,pe,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(ie.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)Xe(ie.__webglFramebuffer[fe][he],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Xe(ie.__webglFramebuffer[fe],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);T(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(we){for(let fe=0,he=ue.length;fe<he;fe++){let _e=ue[fe],V=n.get(_e),pe=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,V.__webglTexture),Ae(pe,_e),Xe(ie.__webglFramebuffer,F,_e,i.COLOR_ATTACHMENT0+fe,pe,0),T(_e)&&y(pe)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ve.__webglTexture),Ae(fe,C),C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)Xe(ie.__webglFramebuffer[he],F,C,i.COLOR_ATTACHMENT0,fe,he);else Xe(ie.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,fe,0);T(C)?y(fe):C.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&St(F)}function Z(F){let C=F.textures;for(let ie=0,ve=C.length;ie<ve;ie++){let ue=C[ie];if(T(ue)&&ue.mipmapsAutoUpdate===!0){let Se=b(F),we=n.get(ue).__webglTexture;t.bindTexture(Se,we),y(Se),t.unbindTexture()}}}let tt=[];function it(F){if(F.samples>0){if(be(F)===!1){let C=F.textures,ie=F.width,ve=F.height,ue=i.COLOR_BUFFER_BIT,Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(F),fe=C.length>1;if(fe)for(let _e=0;_e<C.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<C.length;_e++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let V=n.get(C[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,ie,ve,0,0,ie,ve,ue,i.NEAREST),l===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+_e),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&tt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let _e=0;_e<C.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let V=n.get(C[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function mt(F){return Math.min(s.maxSamples,F.samples)}function be(F){let C=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(F){let C=a.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Ue(F,C){let ie=F.colorSpace,ve=F.format,ue=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ie!==Hs&&ie!==li&&(ht.getTransfer(ie)===Mt?(ve!==cn||ue!==vn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",ie)),C}function He(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=H,this.getTextureUnits=W,this.setTextureUnits=Q,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=xt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=be,this.dispose=z}function V0(i,e){function t(n,s=li){let r,a=ht.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dl)return i.BYTE;if(n===fl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===Yt)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===gl)return i.ALPHA;if(n===xl)return i.RGB;if(n===cn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===On)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===ar||n===or||n===lr||n===cr)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ua||n===Fa||n===Oa||n===za||n===hr||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ua)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hr)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Za||n===Ja||n===Ka||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===ur||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:G0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",f=new kl,m={},v=t.getContextAttributes(),T=null,y=null,b=[],M=[],x=new nt,S=null,N=null,P=new zt;P.viewport=new gt;let w=new zt;w.viewport=new gt;let R=[P,w],D=new _a,E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=b[K];return $===void 0&&($=new ms,b[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=b[K];return $===void 0&&($=new ms,b[K]=$),$.getGripSpace()},this.getHand=function(K){let $=b[K];return $===void 0&&($=new ms,b[K]=$),$.getHandSpace()};function B(K){let $=M.indexOf(K.inputSource);if($===-1)return;let X=b[$];X!==void 0&&(X.update(K.inputSource,K.frame,c||a),X.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",I);for(let K=0;K<b.length;K++){let $=M[K];$!==null&&(M[K]=null,b[K].disconnect($))}E=null,z=null,f.reset();for(let K in m)delete m[K];if(e.setRenderTarget(T),h=null,d=null,p=null,s=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,re=null,q=null;v.depth&&(q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=v.stencil?oi:ni,re=v.stencil?Bi:Yt);let te={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ct(d.textureWidth,d.textureHeight,{format:cn,type:vn,depthTexture:new tn(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ct(h.framebufferWidth,h.framebufferHeight,{format:cn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(K){for(let $=0;$<K.removed.length;$++){let X=K.removed[$],re=M.indexOf(X);re>=0&&(M[re]=null,b[re].disconnect(X))}for(let $=0;$<K.added.length;$++){let X=K.added[$],re=M.indexOf(X);if(re===-1){for(let te=0;te<b.length;te++)if(te>=M.length){M.push(X),re=te;break}else if(M[te]===null){M[te]=X,re=te;break}if(re===-1)break}let q=b[re];q&&q.connect(X)}}function A(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let $=K.near,X=K.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(X=f.depthFar)),D.near=w.near=P.near=$,D.far=w.far=P.far=X,(E!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,z=D.far),D.layers.mask=K.layers.mask|6,P.layers.mask=D.layers.mask&-5,w.layers.mask=D.layers.mask&-3;let re=K.parent,q=D.cameras;A(D,re);for(let te=0;te<q.length;te++)A(q[te],re);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),H(K,D,re)};function H(K,$,X){X===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(X.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ds*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let W=null;function Q(K,$){if(u=$.getViewerPose(c||a),g=$,u!==null){let X=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let re=!1;X.length!==D.cameras.length&&(D.cameras.length=0,re=!0);for(let ye=0;ye<X.length;ye++){let Ae=X[ye],Be=null;if(h!==null)Be=h.getViewport(Ae);else{let Ce=p.getViewSubImage(d,Ae);Be=Ce.viewport,ye===0&&(e.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(y))}let Ie=R[ye];Ie===void 0&&(Ie=new zt,Ie.layers.enable(ye),Ie.viewport=new gt,R[ye]=Ie),Ie.matrix.fromArray(Ae.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ae.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Be.x,Be.y,Be.width,Be.height),ye===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),re===!0&&D.cameras.push(Ie)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let ye=p.getDepthInformation(X[0]);ye&&ye.isValid&&ye.texture&&f.init(ye,s.renderState)}if(q&&q.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let ye=0;ye<X.length;ye++){let Ae=X[ye].camera;if(Ae){let Be=m[Ae];Be||(Be=new Qs,m[Ae]=Be);let Ie=p.getCameraImage(Ae);Be.sourceTexture=Ie}}}}for(let X=0;X<b.length;X++){let re=M[X],q=b[X];re!==null&&q!==void 0&&q.update(re,$,c||a)}W&&W(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ae=new Qh;ae.setAnimationLoop(Q),this.setAnimationLoop=function(K){W=K},this.dispose=function(){}}},W0=new et,cu=new je;cu.set(-1,0,0,0,1,0,0,0,1);function X0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Rl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&h(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,T):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===on&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===on&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,y=v.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(cu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=T*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={};function a(v,T){let y=T.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,T){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",f));let b=T.program;n.updateUBOMapping(v,b);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let N=0,P=S.length;N<P;N++)u(S[N],M,N,b);else u(S,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,y,b){if(d(v,T,y,b)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let N=0;N<x.length;N++){let P=x[N],w=_(P,!0);p(P,v.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function p(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function d(v,T,y,b){let M=v.value,x=T+"_"+y;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let S=b[x],N=!1;for(let P=0;P<M.length;P++)h(M[P],S,P)===!0&&(N=!0);return N}return h(M,b,x)}function h(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let b=T[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let T=v.uniforms,y=0,b=16;for(let x=0,S=T.length;x<S;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,w=N.length;P<w;P++){let R=N[P],D=Array.isArray(R.value)?R.value:[R.value],E=Array.isArray(T[x])||Array.isArray(R.value),z=y;for(let O=0,I=D.length;O<I;O++){let A=D[O],H=_(A,E),W=y%b,Q=W%H.boundary,ae=W+Q;y+=Q,ae!==0&&b-ae<H.storage&&(y+=b-ae),O===0&&(z=y),y+=H.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((y-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function _(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let T=v.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var $0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Y0(){return qn===null&&(qn=new Ui($0,16,16,wi,Fn),qn.name="DFG_LUT",qn.minFilter=At,qn.magFilter=At,qn.wrapS=bn,qn.wrapT=bn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var co=class{constructor(e={}){let{canvas:t=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=h,f=new Set([Ca,Ra,Ea]),m=new Set([vn,Yt,Ms,Bi,Ta,Aa]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,M=null,x=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,w=!1,R=null,D=null,E=null,z=null;this._outputColorSpace=rn;let B=0,O=0,I=null,A=-1,H=null,W=new gt,Q=new gt,ae=null,K=new at(0),$=0,X=t.width,re=t.height,q=1,te=null,Pe=null,ye=new gt(0,0,X,re),Ae=new gt(0,0,X,re),Be=!1,Ie=new si,Ce=new ra,Qe=!1,We=!1,Xe=new et,ct=new j,$e=new gt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function wt(){return I===null?q:1}let Z=n;function tt(L,Y){return t.getContext(L,Y)}let it,mt,be,_t,Ue,He,F,C,ie,ve,ue,Se,we,fe,he,_e,V,pe,U,J,ne,G,ce;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),Z===null){let Y="webgl2";if(Z=tt(Y,L),Z===null)throw tt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(L){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ke("WebGLRenderer: "+L.message),L}function me(){it=new rg(Z),it.init(),ne=new V0(Z,it),mt=new Ym(Z,it,e,ne),be=new B0(Z,it),mt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=Z.createFramebuffer(),E=Z.createFramebuffer(),z=Z.createFramebuffer(),_t=new lg(Z),Ue=new T0,He=new k0(Z,it,be,Ue,mt,ne,_t),F=new sg(P),C=new hf(Z),G=new qm(Z,C),ie=new ag(Z,C,_t,G),ve=new hg(Z,ie,C,G,_t),pe=new cg(Z,mt,He),he=new Zm(Ue),ue=new w0(P,F,it,mt,G,he),Se=new X0(P,Ue),we=new E0,fe=new D0(it),V=new Xm(P,F,be,ve,g,l),_e=new z0(P,ve,mt),ce=new q0(Z,_t,mt,be),U=new $m(Z,it,_t),J=new og(Z,it,_t),_t.programs=ue.programs,P.capabilities=mt,P.extensions=it,P.properties=Ue,P.renderLists=we,P.shadowMap=_e,P.state=be,P.info=_t}_!==vn&&(N=new dg(_,t.width,t.height,o,s,r));let le=new Vl(P,Z);this.xr=le,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=it.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=it.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(X,re,!1))},this.getSize=function(L){return L.set(X,re)},this.setSize=function(L,Y,oe=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,re=Y,t.width=Math.floor(L*q),t.height=Math.floor(Y*q),oe===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(X*q,re*q).floor()},this.setDrawingBufferSize=function(L,Y,oe){X=L,re=Y,q=oe,t.width=Math.floor(L*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,L,Y)},this.setEffects=function(L){if(_===vn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Y=0;Y<L.length;Y++)if(L[Y].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(ye)},this.setViewport=function(L,Y,oe,ee){L.isVector4?ye.set(L.x,L.y,L.z,L.w):ye.set(L,Y,oe,ee),be.viewport(W.copy(ye).multiplyScalar(wt()).round())},this.getScissor=function(L){return L.copy(Ae)},this.setScissor=function(L,Y,oe,ee){L.isVector4?Ae.set(L.x,L.y,L.z,L.w):Ae.set(L,Y,oe,ee),be.scissor(Q.copy(Ae).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(L){be.setScissorTest(Be=L)},this.setOpaqueSort=function(L){te=L},this.setTransparentSort=function(L){Pe=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,oe=!0){let ee=0;if(L){let se=!1;if(I!==null){let Ee=I.texture.format;se=f.has(Ee)}if(se){let Ee=I.texture.type,Fe=m.has(Ee),Re=V.getClearColor(),De=V.getClearAlpha(),Oe=Re.r,Je=Re.g,rt=Re.b;Fe?(v[0]=Oe,v[1]=Je,v[2]=rt,v[3]=De,Z.clearBufferuiv(Z.COLOR,0,v)):(T[0]=Oe,T[1]=Je,T[2]=rt,T[3]=De,Z.clearBufferiv(Z.COLOR,0,T))}else ee|=Z.COLOR_BUFFER_BIT}Y&&(ee|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),V.dispose(),we.dispose(),fe.dispose(),He.dispose(),Ue.dispose(),F.dispose(),ve.dispose(),ie.dispose(),G.dispose(),ce.dispose(),ue.dispose(),le.dispose(),le.removeEventListener("sessionstart",Pn),le.removeEventListener("sessionend",Et),k.stop()};function Me(L){L.preventDefault(),wl("WebGLRenderer: Context Lost."),w=!0}function Te(){wl("WebGLRenderer: Context Restored."),w=!1;let L=_t.autoReset,Y=_e.enabled,oe=_e.autoUpdate,ee=_e.needsUpdate,se=_e.type;me(),_t.autoReset=L,_e.enabled=Y,_e.autoUpdate=oe,_e.needsUpdate=ee,_e.type=se}function ge(L){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Le(L){let Y=L.target;Y.removeEventListener("dispose",Le),qe(Y)}function qe(L){vt(L),Ue.remove(L)}function vt(L){let Y=Ue.get(L).programs;Y!==void 0&&(Y.forEach(function(oe){ue.releaseProgram(oe)}),L.isShaderMaterial&&ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,oe,ee,se,Ee){Y===null&&(Y=St);let Fe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Re=Ei(L,Y,oe,ee,se);be.setMaterial(ee,Fe);let De=oe.index,Oe=1;if(ee.wireframe===!0){if(De=ie.getWireframeAttribute(oe),De===void 0)return;Oe=2}let Je=oe.drawRange,rt=oe.attributes.position,ze=Je.start*Oe,Ze=(Je.start+Je.count)*Oe;Ee!==null&&(ze=Math.max(ze,Ee.start*Oe),Ze=Math.min(Ze,(Ee.start+Ee.count)*Oe)),De!==null?(ze=Math.max(ze,0),Ze=Math.min(Ze,De.count)):rt!=null&&(ze=Math.max(ze,0),Ze=Math.min(Ze,rt.count));let Pt=Ze-ze;if(Pt<0||Pt===1/0)return;G.setup(se,ee,Re,oe,De);let Rt,Tt=U;if(De!==null&&(Rt=C.get(De),Tt=J,Tt.setIndex(Rt)),se.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*wt()),Tt.setMode(Z.LINES)):Tt.setMode(Z.TRIANGLES);else if(se.isLine){let Kt=ee.linewidth;Kt===void 0&&(Kt=1),be.setLineWidth(Kt*wt()),se.isLineSegments?Tt.setMode(Z.LINES):se.isLineLoop?Tt.setMode(Z.LINE_LOOP):Tt.setMode(Z.LINE_STRIP)}else se.isPoints?Tt.setMode(Z.POINTS):se.isSprite&&Tt.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Tt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Kt=se._multiDrawStarts,ke=se._multiDrawCounts,sn=se._multiDrawCount,yt=De?C.get(De).bytesPerElement:1,Ri=Ue.get(ee).currentProgram.getUniforms();for(let jt=0;jt<sn;jt++)Ri.setValue(Z,"_gl_DrawID",jt),Tt.render(Kt[jt]/yt,ke[jt])}else if(se.isInstancedMesh)Tt.renderInstances(ze,Pt,se.count);else if(oe.isInstancedBufferGeometry){let Kt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ke=Math.min(oe.instanceCount,Kt);Tt.renderInstances(ze,Pt,ke)}else Tt.render(ze,Pt)};function dn(L,Y,oe,ee){R!==null&&L.isNodeMaterial&&R.setObject(ee,L),Qe===!0&&he.setState(L,oe,!1),L.transparent===!0&&L.side===$t&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,st(L,Y,ee),L.side=Si,L.needsUpdate=!0,st(L,Y,ee),L.side=$t):st(L,Y,ee)}this.compile=function(L,Y,oe=null){oe===null&&(oe=L),R!==null&&R.renderStart(L,Y,oe),M=fe.get(oe),M.init(Y),S.push(M),oe.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(M.pushLight(se),se.castShadow&&M.pushShadow(se))}),L!==oe&&L.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(M.pushLight(se),se.castShadow&&M.pushShadow(se))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),We=this.localClippingEnabled,Qe=he.init(this.clippingPlanes,We),Qe===!0&&he.setGlobalState(this.clippingPlanes,Y),R!==null&&_e.render(M.state.shadowsArray,oe,Y);let ee=new Set;return L.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ee=se.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let Re=Ee[Fe];dn(Re,oe,Y,se),ee.add(Re)}else dn(Ee,oe,Y,se),ee.add(Ee)}),M=S.pop(),R!==null&&R.renderEnd(),ee},this.compileAsync=function(L,Y,oe=null){let ee=this.compile(L,Y,oe);return new Promise(se=>{function Ee(){if(ee.forEach(function(Fe){let De=Ue.get(Fe).currentProgram;(De===void 0||De.isReady())&&ee.delete(Fe)}),ee.size===0){se(L);return}setTimeout(Ee,10)}it.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ot=null;function Cn(L){Ot&&Ot(L)}function Pn(){k.stop()}function Et(){k.start()}let k=new Qh;k.setAnimationLoop(Cn),typeof self<"u"&&k.setContext(self),this.setAnimationLoop=function(L){Ot=L,le.setAnimationLoop(L),L===null?k.stop():k.start()},le.addEventListener("sessionstart",Pn),le.addEventListener("sessionend",Et),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(L,Y);let oe=le.enabled===!0&&le.isPresenting===!0,ee=N!==null&&(I===null||oe)&&N.begin(P,I);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(Y),Y=le.getCamera()),L.isScene===!0&&L.onBeforeRender(P,L,Y,I),M=fe.get(L,S.length),M.init(Y),M.state.textureUnits=He.getTextureUnits(),S.push(M),Xe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Ce.setFromArrayCamera(Y):Ie.setFromProjectionMatrix(Xe,Sn,Y.reversedDepth),We=this.localClippingEnabled,Qe=he.init(this.clippingPlanes,We),b=we.get(L,x.length),b.init(),x.push(b),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&de(Fe,Y,-1/0,P.sortObjects)}de(L,Y,0,P.sortObjects),b.finish(),R!==null&&R.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(te,Pe),xt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,xt&&V.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&he.beginShadows();let se=M.state.shadowsArray;if(_e.render(se,L,Y),Qe===!0&&he.endShadows(),(ee&&N.hasRenderPass())===!1){let Fe=b.opaque,Re=b.transmissive;if(M.setupLights(),Y.isArrayCamera){let De=Y.cameras;if(Re.length>0)for(let Oe=0,Je=De.length;Oe<Je;Oe++){let rt=De[Oe];Ve(Fe,Re,L,rt)}xt&&V.render(L);for(let Oe=0,Je=De.length;Oe<Je;Oe++){let rt=De[Oe];xe(b,L,rt,rt.viewport)}}else Re.length>0&&Ve(Fe,Re,L,Y),xt&&V.render(L),xe(b,L,Y)}I!==null&&O===0&&(He.updateMultisampleRenderTarget(I),He.updateRenderTargetMipmap(I)),ee&&N.end(P),L.isScene===!0&&L.onAfterRender(P,L,Y),G.resetDefaultState(),A=-1,H=null,S.pop(),S.length>0?(M=S[S.length-1],He.setTextureUnits(M.state.textureUnits),Qe===!0&&he.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,R!==null&&R.renderEnd()};function de(L,Y,oe,ee){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)oe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Fe=Y.isArrayCamera?Ce:Ie;if(!L.frustumCulled||L.intersectsFrustum(Fe)){ee&&$e.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Xe);let Re=ve.update(L),De=L.material;De.visible&&b.push(L,Re,De,oe,$e.z,null,Y)}}else if(L.isMesh||L.isLine||L.isPoints){let Fe=Y.isArrayCamera?Ce:Ie;if(!L.frustumCulled||L.intersectsFrustum(Fe)){let Re=ve.update(L),De=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),$e.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),$e.copy(Re.boundingSphere.center)),$e.applyMatrix4(L.matrixWorld).applyMatrix4(Xe)),Array.isArray(De)){let Oe=Re.groups;for(let Je=0,rt=Oe.length;Je<rt;Je++){let ze=Oe[Je],Ze=De[ze.materialIndex];Ze&&Ze.visible&&b.push(L,Re,Ze,oe,$e.z,ze,Y)}}else De.visible&&b.push(L,Re,De,oe,$e.z,null,Y)}}}let Ee=L.children;for(let Fe=0,Re=Ee.length;Fe<Re;Fe++)de(Ee[Fe],Y,oe,ee)}function xe(L,Y,oe,ee){let{opaque:se,transmissive:Ee,transparent:Fe}=L;M.setupLightsView(oe),Qe===!0&&he.setGlobalState(P.clippingPlanes,oe),ee&&be.viewport(W.copy(ee)),se.length>0&&Ge(se,Y,oe),Ee.length>0&&Ge(Ee,Y,oe),Fe.length>0&&Ge(Fe,Y,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Ve(L,Y,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let ze=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new Ct(1,1,{generateMipmaps:!0,type:ze?Fn:vn,minFilter:ln,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||W;Ee.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),De=P.getActiveCubeFace(),Oe=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(K),$=P.getClearAlpha(),$<1&&P.setClearColor(16777215,.5),P.clear(),xt&&V.render(oe);let Je=P.toneMapping;P.toneMapping=Xn;let rt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),Qe===!0&&he.setGlobalState(P.clippingPlanes,ee),Ge(L,oe,ee),He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ze=0,Pt=Y.length;Ze<Pt;Ze++){let Rt=Y[Ze],{object:Tt,geometry:Kt,material:ke,group:sn}=Rt;if(ke.side===$t&&Tt.layers.test(ee.layers)){let yt=ke.side;ke.side=on,ke.needsUpdate=!0,dt(Tt,oe,ee,Kt,ke,sn),ke.side=yt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Re,De,Oe),P.setClearColor(K,$),rt!==void 0&&(ee.viewport=rt),P.toneMapping=Je}function Ge(L,Y,oe){let ee=Y.isScene===!0?Y.overrideMaterial:null;for(let se=0,Ee=L.length;se<Ee;se++){let Fe=L[se],{object:Re,geometry:De,group:Oe}=Fe,Je=Fe.material;Je.allowOverride===!0&&ee!==null&&(Je=ee),Re.layers.test(oe.layers)&&dt(Re,Y,oe,De,Je,Oe)}}function dt(L,Y,oe,ee,se,Ee){R!==null&&se.isNodeMaterial&&R.setObject(L,se),L.onBeforeRender(P,Y,oe,ee,se,Ee),L.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),se.onBeforeRender(P,Y,oe,ee,L,Ee),se.transparent===!0&&se.side===$t&&se.forceSinglePass===!1?(se.side=on,se.needsUpdate=!0,P.renderBufferDirect(oe,Y,ee,se,L,Ee),se.side=Si,se.needsUpdate=!0,P.renderBufferDirect(oe,Y,ee,se,L,Ee),se.side=$t):P.renderBufferDirect(oe,Y,ee,se,L,Ee),L.onAfterRender(P,Y,oe,ee,se,Ee)}function lt(L){let Y=0;for(let oe of L)oe.texture!==null&&Y++;return Y}function st(L,Y,oe){Y.isScene!==!0&&(Y=St);let ee=Ue.get(L),se=M.state.lights,Ee=M.state.shadowsArray,Fe=se.state.version,Re=ue.getParameters(L,se.state,Ee,Y,oe,M.state.lightProbeGridArray),De=ue.getProgramCacheKey(Re),Oe=ee.programs;ee.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Y.environment:null,ee.fog=Y.fog;let Je=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ee.envMap=F.get(L.envMap||ee.environment,Je),ee.envMapRotation=ee.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Oe===void 0&&(L.addEventListener("dispose",Le),Oe=new Map,ee.programs=Oe,ee.programVariants=new Map);let rt=Oe.get(De);if(rt!==void 0){if(ee.currentProgram===rt&&ee.lightsStateVersion===Fe)return Yn(L,Re),rt}else Re.uniforms=ue.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,oe,Re),L.onBeforeCompile(Re,P),rt=ue.acquireProgram(Re,De),Oe.set(De,rt),ee.uniforms=Re.uniforms;let ze=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ze.clippingPlanes=he.uniform),Yn(L,Re),ee.needsLights=Ls(L),ee.lightsStateVersion=Fe,ee.needsLights&&(ze.ambientLightColor.value=se.state.ambient,ze.lightProbe.value=se.state.probe,ze.sunLights.value=se.state.sun,ze.sunLightShadows.value=se.state.sunShadow,ze.directionalLights.value=se.state.directional,ze.directionalLightShadows.value=se.state.directionalShadow,ze.spotLights.value=se.state.spot,ze.spotLightShadows.value=se.state.spotShadow,ze.rectAreaLights.value=se.state.rectArea,ze.ltc_1.value=se.state.rectAreaLTC1,ze.ltc_2.value=se.state.rectAreaLTC2,ze.pointLights.value=se.state.point,ze.pointLightShadows.value=se.state.pointShadow,ze.hemisphereLights.value=se.state.hemi,ze.sunShadowMatrix.value=se.state.sunShadowMatrix,ze.sunShadowCascade.value=se.state.sunShadowCascade,ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,ze.spotLightMatrix.value=se.state.spotLightMatrix,ze.spotLightMap.value=se.state.spotLightMap,ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ee.numLightProbeGrids=lt(M.state.lightProbeGridArray),ee.currentProgram=rt,ee.uniformsList=null,rt}function Gt(L,Y,oe,ee,se){let Ee=Ue.get(L),Fe=Ee.currentProgram.id+","+ee+","+se,Re=Ee.programVariants.get(Fe);return Re===void 0?(Re=st(L,Y,oe),Ee.programVariants.set(Fe,Re)):(Ee.currentProgram=Re,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=se),Re}function yn(L){if(L.uniformsList===null){let Y=L.currentProgram.getUniforms();L.uniformsList=ws.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Yn(L,Y){let oe=Ue.get(L);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Ei(L,Y,oe,ee,se){Y.isScene!==!0&&(Y=St),He.resetTextureUnits();let Ee=Y.fog,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?Y.environment:null,Re=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ht.workingColorSpace,De=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Oe=F.get(ee.envMap||Fe,De),Je=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,rt=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!oe.morphAttributes.position,Ze=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color,Rt=Xn;ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Tt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Kt=Tt!==void 0?Tt.length:0,ke=Ue.get(ee),sn=M.state.lights;if(Qe===!0&&(We===!0||L!==H)){let Dt=L===H&&ee.id===A;he.setState(ee,L,Dt)}let yt=!1,Ri=!1;ee.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==sn.state.version||se.isBatchedMesh&&ke.batching===!1||!se.isBatchedMesh&&ke.batching===!0||se.isBatchedMesh&&ke.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ke.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ke.instancing===!1||!se.isInstancedMesh&&ke.instancing===!0||se.isSkinnedMesh&&ke.skinning===!1||!se.isSkinnedMesh&&ke.skinning===!0||se.isInstancedMesh&&ke.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ke.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ke.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ke.instancingMorph===!1&&se.morphTexture!==null||ke.envMap!==Oe||ee.fog===!0&&ke.fog!==Ee||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==rt||ke.morphTargets!==ze||ke.morphNormals!==Ze||ke.morphColors!==Pt||ke.morphTargetsCount!==Kt||ke.numLightProbeGrids!==lt(M.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==Re||ke.toneMapping!==Rt)&&(Ri=!0):(yt=!0,ke.__version=ee.version);let jt=ke.currentProgram;(yt===!0||Ri===!0)&&(jt=Ri===!0?Gt(ee,Y,se,Re,Rt):st(ee,Y,se),R&&ee.isNodeMaterial&&R.onUpdateProgram(ee,jt,ke));let _r=!1,hi=!1,Ci=!1,pt=jt.getUniforms(),Zt=ke.uniforms;if(be.useProgram(jt.program)&&(_r=!0,hi=!0,Ci=!0),ee.id!==A&&(A=ee.id,hi=!0),_r||H!==L){be.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),pt.setValue(Z,"projectionMatrix",L.projectionMatrix),pt.setValue(Z,"viewMatrix",L.matrixWorldInverse);let Ht=pt.map.cameraPosition;Ht!==void 0&&Ht.setValue(Z,ct.setFromMatrixPosition(L.matrixWorld)),mt.logarithmicDepthBuffer&&pt.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&pt.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,hi=!0,Ci=!0)}if(ke.needsLights&&(sn.state.sunShadowMap.length>0&&pt.setValue(Z,"sunShadowMap",sn.state.sunShadowMap,He),sn.state.directionalShadowMap.length>0&&pt.setValue(Z,"directionalShadowMap",sn.state.directionalShadowMap,He),sn.state.spotShadowMap.length>0&&pt.setValue(Z,"spotShadowMap",sn.state.spotShadowMap,He),sn.state.pointShadowMap.length>0&&pt.setValue(Z,"pointShadowMap",sn.state.pointShadowMap,He)),se.isSkinnedMesh){pt.setOptional(Z,se,"bindMatrix"),pt.setOptional(Z,se,"bindMatrixInverse");let Dt=se.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(Z,"boneTexture",Dt.boneTexture,He))}se.isBatchedMesh&&(pt.setOptional(Z,se,"batchingTexture"),pt.setValue(Z,"batchingTexture",se._matricesTexture,He),pt.setOptional(Z,se,"batchingIdTexture"),pt.setValue(Z,"batchingIdTexture",se._indirectTexture,He),pt.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&pt.setValue(Z,"batchingColorTexture",se._colorsTexture,He));let In=oe.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&pe.update(se,oe,jt),(hi||ke.receiveShadow!==se.receiveShadow)&&(ke.receiveShadow=se.receiveShadow,pt.setValue(Z,"receiveShadow",se.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&Y.environment!==null&&(Zt.envMapIntensity.value=Y.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Y0()),hi){if(pt.setValue(Z,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&_n(Zt,Ci),Ee&&ee.fog===!0&&Se.refreshFogUniforms(Zt,Ee),Se.refreshMaterialUniforms(Zt,ee,q,re,M.state.transmissionRenderTarget[L.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Dt=y,Ht=0;for(let Zn of M.state.lightProbeGridArray)Zn.texture!==null&&(Dt.textures[Ht]=Zn.texture,Dt.min[Ht]=Zn.boundingBox.min,Dt.max[Ht]=Zn.boundingBox.max,Dt.resolution[Ht]=Zn.resolution,Ht++);for(let Zn in Dt)Dt[Zn].length=Ht;Zt.probesSH.value=Dt.textures,Zt.probesMin.value=Dt.min,Zt.probesMax.value=Dt.max,Zt.probesResolution.value=Dt.resolution}ws.upload(Z,yn(ke),Zt,He)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ws.upload(Z,yn(ke),Zt,He),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&pt.setValue(Z,"center",se.center),pt.setValue(Z,"modelViewMatrix",se.modelViewMatrix),pt.setValue(Z,"normalMatrix",se.normalMatrix),pt.setValue(Z,"modelMatrix",se.matrixWorld),ee.uniformsGroups!==void 0){let Dt=ee.uniformsGroups;for(let Ht=0,Zn=Dt.length;Ht<Zn;Ht++){let pc=Dt[Ht];ce.update(pc,jt),ce.bind(pc,jt)}}return jt}function _n(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.sunLights.needsUpdate=Y,L.sunLightShadows.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Ls(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,Y,oe){let ee=Ue.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ue.get(L.texture).__webglTexture=Y,Ue.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){let oe=Ue.get(L);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(L,Y=0,oe=0){I=L,B=Y,O=oe;let ee=null,se=!1,Ee=!1;if(L){let Re=Ue.get(L);if(Re.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(Z.FRAMEBUFFER,Re.__webglFramebuffer),W.copy(L.viewport),Q.copy(L.scissor),ae=L.scissorTest,be.viewport(W),be.scissor(Q),be.setScissorTest(ae),A=-1;return}else if(Re.__webglFramebuffer===void 0)He.setupRenderTarget(L);else if(Re.__hasExternalTextures)He.rebindTextures(L,Ue.get(L.texture).__webglTexture,Ue.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Je=L.depthTexture;if(Re.__boundDepthTexture!==Je){if(Je!==null&&Ue.has(Je)&&(L.width!==Je.image.width||L.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(L)}}let De=L.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);let Oe=Ue.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Oe[Y])?ee=Oe[Y][oe]:ee=Oe[Y],se=!0):L.samples>0&&He.useMultisampledRTT(L)===!1?ee=Ue.get(L).__webglMultisampledFramebuffer:Array.isArray(Oe)?ee=Oe[oe]:ee=Oe,W.copy(L.viewport),Q.copy(L.scissor),ae=L.scissorTest}else W.copy(ye).multiplyScalar(q).floor(),Q.copy(Ae).multiplyScalar(q).floor(),ae=Be;if(oe!==0&&(ee=D),be.bindFramebuffer(Z.FRAMEBUFFER,ee)&&be.drawBuffers(L,ee),be.viewport(W),be.scissor(Q),be.setScissorTest(ae),se){let Re=Ue.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,oe)}else if(Ee){let Re=Y;for(let De=0;De<L.textures.length;De++){let Oe=Ue.get(L.textures[De]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+De,Oe.__webglTexture,oe,Re)}}else if(L!==null&&oe!==0){let Re=Ue.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Re.__webglTexture,oe)}A=-1};function Yi(L){let Y=Ue.get(L);return(Y.__readFormat!==L.format||Y.__readType!==L.type)&&(Y.__readFormat=L.format,Y.__readType=L.type,Y.__formatReadable=mt.textureFormatReadable(L.format),Y.__typeReadable=mt.textureTypeReadable(L.type)),Y}this.readRenderTargetPixels=function(L,Y,oe,ee,se,Ee,Fe,Re=0){if(!(L&&L.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De){be.bindFramebuffer(Z.FRAMEBUFFER,De);try{let Oe=L.textures[Re],Je=Oe.format,rt=Oe.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let ze=Yi(Oe);if(ze.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-ee&&oe>=0&&oe<=L.height-se&&Z.readPixels(Y,oe,ee,se,ne.convert(Je),ne.convert(rt),Ee)}finally{let Oe=I!==null?Ue.get(I).__webglFramebuffer:null;be.bindFramebuffer(Z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(L,Y,oe,ee,se,Ee,Fe,Re=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De)if(Y>=0&&Y<=L.width-ee&&oe>=0&&oe<=L.height-se){be.bindFramebuffer(Z.FRAMEBUFFER,De);let Oe=L.textures[Re],Je=Oe.format,rt=Oe.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let ze=Yi(Oe);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ze),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ee.byteLength,Z.STREAM_READ),Z.readPixels(Y,oe,ee,se,ne.convert(Je),ne.convert(rt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Pt=I!==null?Ue.get(I).__webglFramebuffer:null;be.bindFramebuffer(Z.FRAMEBUFFER,Pt);let Rt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await wh(Z,Rt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ze),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ee),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ze),Z.deleteSync(Rt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,oe=0){let ee=Math.pow(2,-oe),se=Math.floor(L.image.width*ee),Ee=Math.floor(L.image.height*ee),Fe=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;He.setTexture2D(L,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,oe,0,0,Fe,Re,se,Ee),be.unbindTexture()},this.copyTextureToTexture=function(L,Y,oe=null,ee=null,se=0,Ee=0){let Fe,Re,De,Oe,Je,rt,ze,Ze,Pt,Rt=L.isCompressedTexture?L.mipmaps[Ee]:L.image;if(oe!==null)Fe=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,De=oe.isBox3?oe.max.z-oe.min.z:1,Oe=oe.min.x,Je=oe.min.y,rt=oe.isBox3?oe.min.z:0;else{let pt=Math.pow(2,-se);Fe=Math.floor(Rt.width*pt),Re=Math.floor(Rt.height*pt),L.isDataArrayTexture?De=Rt.depth:L.isData3DTexture?De=Math.floor(Rt.depth*pt):De=1,Oe=0,Je=0,rt=0}ee!==null?(ze=ee.x,Ze=ee.y,Pt=ee.z):(ze=0,Ze=0,Pt=0);let Tt=ne.convert(Y.format),Kt=ne.convert(Y.type),ke;Y.isData3DTexture?(He.setTexture3D(Y,0),ke=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(He.setTexture2DArray(Y,0),ke=Z.TEXTURE_2D_ARRAY):(He.setTexture2D(Y,0),ke=Z.TEXTURE_2D),be.activeTexture(Z.TEXTURE0),be.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),be.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),be.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let sn=be.getParameter(Z.UNPACK_ROW_LENGTH),yt=be.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ri=be.getParameter(Z.UNPACK_SKIP_PIXELS),jt=be.getParameter(Z.UNPACK_SKIP_ROWS),_r=be.getParameter(Z.UNPACK_SKIP_IMAGES);be.pixelStorei(Z.UNPACK_ROW_LENGTH,Rt.width),be.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rt.height),be.pixelStorei(Z.UNPACK_SKIP_PIXELS,Oe),be.pixelStorei(Z.UNPACK_SKIP_ROWS,Je),be.pixelStorei(Z.UNPACK_SKIP_IMAGES,rt);let hi=L.isDataArrayTexture||L.isData3DTexture,Ci=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){let pt=Ue.get(L),Zt=Ue.get(Y),In=Ue.get(pt.__renderTarget),Dt=Ue.get(Zt.__renderTarget);be.bindFramebuffer(Z.READ_FRAMEBUFFER,In.__webglFramebuffer),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ht=0;Ht<De;Ht++)hi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,se,rt+Ht),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ue.get(Y).__webglTexture,Ee,Pt+Ht)),Z.blitFramebuffer(Oe,Je,Oe+Fe,Je+Re,ze,Ze,ze+Fe,Ze+Re,Z.DEPTH_BUFFER_BIT,Z.NEAREST);be.bindFramebuffer(Z.READ_FRAMEBUFFER,null),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||L.isRenderTargetTexture||Ue.has(L)){let pt=Ue.get(L),Zt=Ue.get(Y);be.bindFramebuffer(Z.READ_FRAMEBUFFER,E),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,z);for(let In=0;In<De;In++)hi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,pt.__webglTexture,se,rt+In):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pt.__webglTexture,se),Ci?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Zt.__webglTexture,Ee,Pt+In):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Zt.__webglTexture,Ee),se!==0?Z.blitFramebuffer(Oe,Je,Oe+Fe,Je+Re,ze,Ze,ze+Fe,Ze+Re,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ci?Z.copyTexSubImage3D(ke,Ee,ze,Ze,Pt+In,Oe,Je,Fe,Re):Z.copyTexSubImage2D(ke,Ee,ze,Ze,Oe,Je,Fe,Re);be.bindFramebuffer(Z.READ_FRAMEBUFFER,null),be.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ci?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(ke,Ee,ze,Ze,Pt,Fe,Re,De,Tt,Kt,Rt.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(ke,Ee,ze,Ze,Pt,Fe,Re,De,Tt,Rt.data):Z.texSubImage3D(ke,Ee,ze,Ze,Pt,Fe,Re,De,Tt,Kt,Rt):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ee,ze,Ze,Fe,Re,Tt,Kt,Rt.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ee,ze,Ze,Rt.width,Rt.height,Tt,Rt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ee,ze,Ze,Fe,Re,Tt,Kt,Rt);be.pixelStorei(Z.UNPACK_ROW_LENGTH,sn),be.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,yt),be.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ri),be.pixelStorei(Z.UNPACK_SKIP_ROWS,jt),be.pixelStorei(Z.UNPACK_SKIP_IMAGES,_r),Ee===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(ke),be.unbindTexture()},this.initRenderTarget=function(L){Ue.get(L).__webglFramebuffer===void 0&&He.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?He.setTextureCube(L,0):L.isData3DTexture?He.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?He.setTexture2DArray(L,0):He.setTexture2D(L,0),be.unbindTexture()},this.resetState=function(){B=0,O=0,I=null,be.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var uu="\u5BFC\u89C8\u8D44\u6E90/model/",Ti=new Map;function As(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))};let s=globalThis.CAMPUS?.files;n.src=s?s["model/"+i+".js"]:uu+i+".js",document.head.append(n)})}function fo(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function hu(i){function e(a){let{pos:o,col:l,idx:c,surf:u}=a,p=new Int32Array(l.length);function d(f){let m=f;for(;p[m]>0;)m=p[m]-1;for(;f!==m;){let v=p[f]-1;p[f]=m+1,f=v}return m}for(let f=0;f<c.length;f+=3){if(l[c[f]]>>>24!==2)continue;let m=d(c[f]);for(let v=1;v<=2;v++){let T=d(c[f+v]);m!==T&&(p[Math.max(m,T)]=Math.min(m,T)+1,m=Math.min(m,T))}}let h=new Float32Array(o.length),g=new Float32Array(o.length),_=new Uint8Array(l.length);for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=d(f),v=3*f,T=3*m;for(let y=0;y<3;y++){let b=o[v+y];f===m?h[T+y]=g[T+y]=b:(b<h[T+y]&&(h[T+y]=b),b>g[T+y]&&(g[T+y]=b))}}for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=p[f]?p[f]-1:f;if(f===m){let v=3*m,T=g[v]-h[v],y=g[v+1]-h[v+1],b=g[v+2]-h[v+2];if(b<5.21&&T*T+y*y<42){let M=Math.round((g[v]+h[v])/11),x=Math.round((g[v+1]+h[v+1])/11),S=Math.floor((g[v+2]+h[v+2])*.125+.021),N=Math.imul(M,73856093)^Math.imul(x,19349663)^Math.imul(S,83492791);N=Math.imul(N^N>>>16,1597334677);let P=(N>>>16)%211;_[m]=1+P+(f*3631>>>6)%32,b<.44&&(_[m]=1)}}u[f]=u[f]&16777215|_[m]<<24}}function t(a,o){let l=a.k==="25"&&a.l==="inside"&&a.col.some(d=>d>>>24===17);if(!(l||a.l==="people"||a.micro||a.k==="birds"&&a.l==="fine"||a.k==="peak"&&a.a?.includes("\u5B54\u6D1E")))return;let c=a.pos,u=a.idx,p=a.curveNormal=new Float32Array(c.length);for(let d=0;d<u.length;d+=3){let h=u[d]*3,g=u[d+1]*3,_=u[d+2]*3,f=c[_]-c[g],m=c[_+1]-c[g+1],v=c[_+2]-c[g+2],T=c[h]-c[g],y=c[h+1]-c[g+1],b=c[h+2]-c[g+2],M=m*b-v*y,x=v*T-f*b,S=f*y-m*T;p[h]+=M,p[h+1]+=x,p[h+2]+=S,p[g]+=M,p[g+1]+=x,p[g+2]+=S,p[_]+=M,p[_+1]+=x,p[_+2]+=S}for(let d=0;d<p.length;d+=3){if(l&&a.col[d/3]>>>24!==17){p[d]=p[d+1]=p[d+2]=0;continue}let h=p[d],g=p[d+1],_=p[d+2],f=1/(Math.sqrt(h*h+g*g+_*_)||1);p[d]=h*f,p[d+1]=g*f,p[d+2]=_*f}o.push(p.buffer)}let n,s;async function r(a,o,l){let c,u=!0;if(typeof o=="string")c=new Response(i(o)).body;else{let b=await fetch(o.url,{mode:"same-origin",redirect:"error"});if(!b.ok||!b.body)throw Error("\u5206\u533A\u8BF7\u6C42\u5931\u8D25 "+b.status);c=b.body,u=!/\bgzip\b/i.test(b.headers.get("content-encoding")||"")}u&&(c=c.pipeThrough(new DecompressionStream("gzip")));let p=await new Response(c).arrayBuffer();if(o.raw&&o.raw!==p.byteLength)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");let d=new DataView(p),h=new Uint8Array(p),g=d.getUint32(0,!0),_=JSON.parse(new TextDecoder().decode(h.subarray(4,g+4)));if(a!==_.key||_.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(_.palette){let b=(M,x,S,N)=>M|x<<8|S<<16|N<<24;n=_.palette.map(M=>b(M[0],M[1],M[2],M[3])),s=_.palette.map(M=>b(M[4],M[5],M[6],M[7])),delete _.palette,_.colors=[n,s]}else!n&&l&&([n,s]=l);if(!n)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let f=[],m=g+4,v=1/_.scale;function T(b,M,x,S,N){if(m+4*S>h.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let P=0;for(let w=m;w<m+S;++w)P+=h[w]|h[w+S]<<8|h[w+2*S]<<16|h[w+3*S]<<24,b[x]=P*N,x+=M;m+=4*S}function y(b){let M=_.meshes[b.ref],x=b.linear,S=b.n;if(!M?.pos||M.n!==S||m+S+2*b.t>h.length)throw Error("\u65E0\u6548\u7684\u5171\u4EAB\u7F51\u683C");let N=M.pos,P=b.pos=new Float32Array(3*S);for(let D=0;D<3*S;D+=3){let E=(N[D]-N[0])*_.scale,z=(N[D+1]-N[1])*_.scale,B=(N[D+2]-N[2])*_.scale,O=h[m++];for(let I=0;I<3;I++){let A=I*3,H=Math.floor((E*x[A]+z*x[A+1]+B*x[A+2])/65536);P[D+I]=(b.origin[I]+H+O%5-2)*v,O=Math.floor(O/5)}}let w=b.idx=new M.idx.constructor(b.t*3),R=0;for(let D=0;D<b.t;D++){if(R=R+h[m+D]+(h[m+b.t+D]<<8)&65535,R>=M.t)throw Error("\u5171\u4EAB\u7F51\u683C\u9762\u53F7\u8D8A\u754C");for(let E=0;E<3;E++)w[3*D+E]=M.idx[3*R+E]}m+=2*b.t,b.col=M.col.slice(),b.surf=M.surf.slice(),b.col.some(D=>D>>>24===2)&&e(b),t(b,f),f.push(P.buffer,b.col.buffer,b.surf.buffer,w.buffer)}for(let b of _.meshes)if(b.points)b.transforms=new Float32Array(p.slice(m,m+28*b.points)),m+=28*b.points,f.push(b.transforms.buffer);else if(b.ref!==void 0)y(b);else{let M=b.n,x=b.pos=new Float32Array(M*3);for(let D=0;D<3;++D)T(x,3,D,M,b.micro||b.relief?v/64:v);let S=!1,N=b.treads?b.support=new Uint8Array(M):null;N&&f.push(N.buffer);let P=b.col=new Uint32Array(M),w=b.surf=new Uint32Array(M);for(let D=0;D<M;++D){let E=d.getUint16(m,!0);m+=2,P[D]=n[E],w[D]=s[E],N&&(N[D]=+b.treads.includes(E)),P[D]>>>24===2&&(S=!0)}let R=b.idx=M<65535?new Uint16Array(b.t*3):new Uint32Array(b.t*3);T(R,1,0,b.t*3,1),S&&!b.proto&&e(b),t(b,f),f.push(x.buffer,P.buffer,w.buffer,R.buffer)}if(m!==h.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:_,list:f}}return r}function Z0(i,e){let t=i(e);self.onmessage=async n=>{let{id:s,packed:r,colors:a}=n.data;try{let{meta:o,list:l}=await t(s,r,a);self.postMessage({id:s,meta:o},l)}catch(o){self.postMessage({id:s,error:String(o)})}}}var po=class{constructor(){if(this.cache=new Map,this.speculative=new Set,this.decode=hu(fo),this.pool=[],window.Worker){let e=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia("(pointer:coarse)").matches,t=new Blob(["(",Z0.toString(),")(",hu.toString(),",",fo.toString(),")"],{type:"text/javascript"}),n=URL.createObjectURL(t);try{for(let s=0;s<(e?2:1);s++){let r=new Worker(n);this.pool.push(r),r.onmessage=({data:a})=>this.done(a),r.onerror=()=>{this.pool=this.pool.filter(a=>a!==r),r.terminate();for(let[a,o]of Ti)o.worker===r&&this.fallback(a,o.packed)}}}catch{}finally{URL.revokeObjectURL(n)}}window.JD_BUFFER=(e,t)=>{let n=Ti.get(e);if(!n)return;n.packed=t;let s=Array.from(Ti.values(),a=>a.worker),r=this.pool.find(a=>!s.includes(a))||this.pool[0];r?(n.worker=r,r.postMessage({id:e,packed:t,colors:this.colors})):this.fallback(e,t)}}async start(){return await As("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t,this.colors);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Ti.get(e);if(s){if(n&&s.packed?.url){s.worker=null,s.packed=null,As(e).catch(r=>this.done({id:e,error:r.message}));return}Ti.delete(e),n?(this.cache.delete(e),this.speculative.delete(e),s.reject(new Error(n))):(t.colors&&(this.colors=t.colors,delete t.colors),s.resolve(t),this.wanted&&this.retain(this.wanted))}}prepare(e){e&&this.pool.length>1&&Ti.size<2&&!this.cache.has(e)&&(this.speculative.add(e),this.load(e,!0).catch(()=>{}))}retain(e){this.wanted=e;for(let t of this.speculative)!e.has(t)&&!Ti.has(t)&&(this.cache.delete(t),this.speculative.delete(t))}load(e,t=!1){if(t||this.speculative.delete(e),this.cache.has(e))return this.cache.get(e);let n=new Promise((s,r)=>{if(!this.manifest?.[e])return r(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));if(Ti.set(e,{resolve:s,reject:r}),!globalThis.CAMPUS?.files&&/^https?:$/.test(location.protocol)&&typeof fetch=="function"){let{sha:a,raw:o}=this.manifest[e],l=new URL(uu+e+".bin.gz",document.baseURI);a&&l.searchParams.set("v",a),window.JD_BUFFER(e,{url:l.href,raw:o})}else As(e).catch(a=>this.done({id:e,error:a.message}))});return this.cache.set(e,n),n}};function du(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},As("surface").catch(e)})}var mo=()=>new j,pu=i=>new Xt(mo().fromArray(i.b),mo().fromArray(i.b,3)),J0=(i,e)=>i.getCenter(e||mo()),Vi=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),Es=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),K0=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),j0=new Set(["inside","reading","books","furniture","seats"]);var fu={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function Q0(i){let e=new an;return e.setAttribute("position",new Bt(i.pos,3)),e.setAttribute("dye",new Bt(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Bt(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Bt(i.idx,1)),i.curveNormal&&e.setAttribute("curveNormal",new Bt(i.curveNormal,3)),e.boundingBox=pu(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new wn),e}var Gl=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=pu(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:l,quality:c}=t,u=this.r,p=u.l,d=fu[p]||fu.furniture,h=c<.34?.68:c>.9?1.11:.933,g=c<.34,_=d[0]*(p==="trees"?2:h)*(g&&p==="hedges"?.203:g&&a.inside&&["cars","street","city"].includes(p)?.55:1),f=Math.min(this.radius,40),m=a.isolate&&a.key;if(!e||!this.slots[0]||!n.intersectsBox(this.cull)||Vi(u.b,r)>_+f||m&&!j0.has(p)&&p!=="air"&&p!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(p)){this.slots.forEach(R=>{R&&(R.visible=!1)});return}let v=this.entries,T=this.phase,y=this.canopy?t.shadow?0:c>.55?7100:961:d[1]*h*(t.shadow?.51:1),b=d[2]*h,M=this.slots[1]&&(p==="people"||this.canopy||c>.24),x=this.slots[2]&&(!t.shadow||t.nearShadow)&&c>.57,S=!1,N=c<.22,P=t.dot.center,w=n.planes;for(let R=0,D=0;R<u.points;R++,D+=7){let E=v[D],z=v[D+1],B=v[D+2],O=0;if(B<=a.cut+.35){let I=E-r.x,A=z-r.y,H=B-r.z,W=I*I+A*A+H*H;if(W<=_*_&&(p!=="people"||W>.182))if(m&&u.k!==m&&!t.regionBox?.containsPoint(P.set(E,z,B)))O=0;else{let Q=!0;for(let ae=0;ae<6;ae++){let K=w[ae],$=K.normal;if($.x*E+$.y*z+$.z*B+K.constant<-f){Q=!1;break}}if(Q){if(O=1,M&&W<=y*y&&(O=2),x&&(p==="trees"?this.fullTrees[R]:W<=b*b)&&(O=3),O===3&&p==="trees"){let ae=this.slots[2].geometry.boundingSphere,K=v[D+4],$=v[D+5],X=v[D+6],re=ae.center;P.set(E,z,B+re.z*X),t.dot.radius=ae.radius*Math.max(Math.abs(K),Math.abs($),Math.abs(X))+Math.abs(re.x*K)+Math.abs(re.y*$)+.85,n.intersectsSphere(t.dot)||(t.skippedTrees+=this.slots[2].geometry.index.count/3,O=0)}t.nearShadow&&p==="trees"&&O===1&&W<210&&t.nearShadow<2&&(O=0),(p==="grass"||p==="hedges")&&O>1&&(t.blades++>t.grassLimit||t.shadow)&&W>11&&(O=1),p==="veg"&&O>1&&(t.shadow||W>(c>.9?101:30))&&(O=1),p==="people"&&W>81&&t.people++>=t.peopleLimit&&(O=0),N&&p==="trees"&&R%2&&W>19e5&&(O=0)}}}T[R]=O,T[R]!==this.previous[R]&&(S=!0)}if(S){let R=[0,0,0,0];for(let D=0,E=0;D<T.length;D++,E+=7){let z=T[D]-1;if(z<0)continue;let O=this.slots[z].instanceMatrix.array,I=R[z]++*16,A=v[E+3],H=Math.cos(A),W=Math.sin(A);O[I]=H*v[E+4],O[I+1]=W*v[E+4],O[I+4]=-W*v[E+5],O[I+5]=H*v[E+5],O[I+10]=v[E+6],O[I+12]=v[E],O[I+13]=v[E+1],O[I+14]=v[E+2]}this.slots.forEach((D,E)=>{D&&(D.count=R[E],D.count&&(D.boundingSphere=null,D.instanceMatrix.clearUpdateRanges(),D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0))}),this.previous.set(T)}this.slots.forEach((R,D)=>{R&&(R.visible=R.count>0,R.visible&&(R.material=this.canopy&&D===(this.woods?0:1)?this.canopy.mat:s.base))})}},go=class{constructor(e,t,n,s,r,a=160*1024*1024){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new wn,this.padded=new Xt,this.frustum=new si,this.combine=new et;let o=Object.entries(t.manifest);this.cells=o.filter(([l])=>/^q\d\d$/.test(l)),this.macros=o.filter(([,l])=>l.micro),this.tileBudget=a,this.tileBytes=0,this.revision=0,this.recent=new Map,this.visited=new Set,this.landing=new Set,this.routeTiles=new Set,this.evictions=0}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Fi(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(bl),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.revision++,this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=Q0(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);for(let l of s.aliases||[])this.prefabs.set(l,r);continue}let a=new qt(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let l=0;l<s.n;l+=4)this.fit.push(mo().fromArray(s.pos,l*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new Gl(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();if(this.packs.set(t,n),/^q\d\d$/.test(t)){let s=0;for(let{geometry:r}of n){s+=r.index.array.byteLength;for(let a of Object.values(r.attributes))s+=a.array.byteLength}this.recent.set(t,s),this.tileBytes+=s}}pinRoute(e){if(this.routeTiles.clear(),!!e)for(let[t,{b:n,rooms:s}]of this.cells){e.inside&&s?.includes(e.key)&&this.routeTiles.add(t);for(let r=1;r<e.pts.length;r++){let[a,o]=e.pts[r-1],[l,c]=e.pts[r];if(!(Math.max(a,l)<n[0]-5||Math.min(a,l)>n[3]+5||Math.max(o,c)<n[1]-5||Math.min(o,c)>n[4]+5)){this.routeTiles.add(t);break}}}}trim(e,t,n){for(let a of e){if(!this.recent.has(a))continue;let o=this.manager.manifest[a];if(n.key&&o.rooms?.includes(n.key)||!n.inside&&Es(o.b,t)<25)this.visited.add(a);else if(this.visited.has(a))continue;let l=this.recent.get(a);this.recent.delete(a),this.recent.set(a,l)}if(this.tileBytes<=this.tileBudget)return;let s=new Set,r=[...this.recent].sort(([a],[o])=>this.visited.has(a)-this.visited.has(o));for(let[a,o]of r){if(this.tileBytes<=this.tileBudget)break;if(e.has(a)||this.routeTiles.has(a)||[...this.landing].some(u=>u.has(a)))continue;let l=this.manager.manifest[a];if(Es(l.b,t)<168||n.key&&(l.rooms?.includes(n.key)||l.sites?.includes(n.key)))continue;let c=this.packs.get(a);if(!c.some(u=>n.key&&u.userData.k===n.key||u.visible&&Vi(u.userData.b,t)<460)){for(let u of c)this.scene.remove(u),u.geometry.dispose(),s.add(u);this.visited.delete(a),this.recent.delete(a),this.tileBytes-=o,this.packs.delete(a),this.loaded.delete(a),this.manager.cache?.delete(a),this.revision++,this.evictions++}}s.size&&(this.meshes=this.meshes.filter(a=>!s.has(a)),this.onUnload?.(),this.onReady?.("unload"))}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[],l=[],c=[],u=!1;for(let[f,m]of this.macros){let v=Vi(m.b,r);v<35||n.key===m.micro&&Vi(m.b,e)<14&&e.d<115?l.push(f):!this.loaded.has(f)&&v<245&&(u=!0)}this.manager.manifest.shared&&o.push("shared");let p=e.d<1830||a;p&&o.push("skin"),(e.d<343||n.walk)&&o.push("lives");let d=this.sites.get(n.key),h=n.walk||e.d<181;for(let[f,m]of this.cells){let v=m.b;if(!v.length)continue;let T=Es(v,r),y=Es(v,e),b=T<129||y<(h?132:86)&&e.d<358,M=d&&Es(v,J0(d))<25&&e.d<610;n.inside&&m.rooms?.includes(n.key)?l.push(f):(n.inside||M)&&m.sites?.includes(n.key)?c.push(f):(b||M)&&o.push(f)}this.manager.manifest.fittings&&(p||n.walk)&&(n.inside?l.push("fittings"):o.push("fittings")),o.unshift(...l,...c),u&&this.manager.manifest.vista&&o.push("vista"),s&&o.push("city"),n.trees&&(s||e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let g=new Set(o);this.trim(g,r,n),this.manager.retain?.(g);let _=o.join(",");_!==this.last&&(this.last=_,this.queue=o.filter(f=>!this.loaded.has(f)&&!this.failures.has(f)&&this.busy!==f),this.fetchNext())}async prepareGround(e,t,n){let s=new Set(["skin"]);this.manager.manifest.shared&&s.add("shared");for(let[r,a]of this.macros)a.micro==="peak"&&Vi(a.b,e)<35&&s.add(r);for(let[r,a]of this.cells)(t.inside&&a.rooms?.includes(t.key)||a.b.length&&Es(a.b,e)<10)&&s.add(r);this.manager.manifest.fittings&&s.add("fittings"),this.landing.add(s);try{for(let r of s){if(!n())return;if(this.loaded.has(r))continue;let a=await this.manager.load(r);this.loaded.has(r)||(this.take(a),this.onReady(r))}}finally{this.landing.delete(s)}}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=this.manager.load(t);this.manager.prepare(this.queue[0]);let s=await n;this.take(s),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,l=a.radius;if(!this.frustum.intersectsBox(a.cull)||Vi(a.r.b,e)>30+l)continue;let c=t>.9?24:18.9;for(let u=0,p=0;u<o.length;u+=7,p++){let d=o[u],h=d-e.x;if(Math.abs(h)>c)continue;let g=o[u+1],_=g-e.y,f=o[u+2],m=f-e.z,v=h*h+_*_+m*m;if(v>c*c)continue;let T=!0;for(let y=0;y<6;y++){let b=s[y],M=b.normal;if(M.x*d+M.y*g+M.z*f+b.constant<-l){T=!1;break}}T&&n.push({b:a,i:p,d2:v})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:l}=n[a],c=o.slots[2].geometry.index.count/3;if(r<c*.49&&a>2)break;o.fullTrees[l]=1,r-=c}}refresh(e,t,n,s,r=!1,a=0,o=null){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=this.frustum,c=n.isolate&&n.key;this.regionBox=c&&this.sites.has(c)?this.sites.get(c).clone().expandByScalar(1.6):null;let u=n.key,p=s<.34,d=s>.9?1.34:p?.471:1,h=p&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!c&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=this.skippedTrees=0;for(let g of this.meshes){let _=g.userData,f=_.l,m=!!_.k&&_.k===u,v=f==="city";if(f==="slide"&&(g.position.fromArray(_.move).multiplyScalar(n.roof),g.updateMatrixWorld(!0)),g.visible=!1,_.proxy&&this.loaded.has(_.proxy)||_.b[2]>n.cut||!l.intersectsObject(g)||!_.move&&(p||r||o)&&!l.intersectsBox(this.padded.copy(g.geometry.boundingBox).expandByScalar(.012)))continue;if(o&&!_.move){let M=_.b;if(o.x*M[o.x<0?0:3]+o.y*M[o.y<0?1:4]+o.z*M[o.z<0?2:5]+o.w<-.012)continue}if(f==="demo"&&!n.train||_.foliage&&!n.trees||_.era&&(_.era>0?_.era!==n.era:-_.era===n.era)||v&&(!n.land||r)||r&&_.glass||c&&!m&&f!=="ground"&&f!=="roads")continue;let T=Vi(_.b,t);if(_.micro&&T>(p?7.5:19)||h&&!m&&(f==="inside"||f==="fine"||f==="trim")&&T>58||h&&f==="city"&&T>455)continue;let y=T/(h&&!m&&T>83?.255:d);if(_.z===1&&y>1720&&f!=="building"||_.z===2&&y>340&&!m||f==="fine"&&y>305||f==="inside"&&y>320&&!m||r&&f==="inside"&&y>129&&n.cut>80)continue;let b=_.t;if(_.c?.length&&!((_.micro||_.relief)&&T<3.8)){let M=y;(f==="roads"||f==="bridge"||f==="sports"||f==="feature")&&(M*=.62),f==="ground"&&(M*=.38),(f==="inside"||m)&&(M*=.63),p&&_.k==="birds"&&T>3.5&&(M=Math.max(M,24)),f==="slide"&&!p&&(M*=.37),r&&!a&&(M=Math.max(M,28));let x=M>3520?0:M>1821?1:M>824?2:M>429?3:M>221?4:M>105?5:M>48?6:M>23?7:8;b=x<8?_.c[x]:_.t}b&&(g.geometry.setDrawRange(0,b*3),g.material=_.glass?this.mat.glass:n.hover&&_.k===n.hover?this.mat.hot:m&&n.tint?this.mat.chosen:this.mat.base,g.visible=!0,this.seen+=b)}for(let g of this.batches){let _=g.r.l,f=!0,m=g.r.era;m&&(m>0?m!==n.era:-m===n.era)&&(f=!1),(K0.has(_)||g.woods)&&!n.trees&&(f=!1),(_==="city"||_==="fringe")&&!n.land&&(f=!1),_==="people"&&!n.people&&(f=!1),p&&["grass","reeds","flowers","veg","bikes"].includes(_)&&(f=!1),g.setVisible(f,this)}}};var ex=new Set([11,14,15,16]),tx=new Set(["street","cars","bikes","trees","hedges","reading","books","seats","furniture"]),nx=[[1,0],[0,1],[-1,0],[0,-1]],xo=(i,e,t)=>Math.min(t,Math.max(e,i));function Hl(i,e){return i.era&&(i.era>0?i.era!==e.era:-i.era===e.era)||e.isolate&&e.key&&i.k!==e.key&&i.l!=="ground"&&i.l!=="roads"||e.trees===!1&&(i.foliage||i.l==="trees"||i.l==="hedges")?!1:!i.proxy&&!i.micro&&!i.relief&&!i.move&&i.l!=="city"&&i.l!=="people"&&i.l!=="slide"&&(i.l!=="demo"||e.train)&&!(i.k==="crew"&&i.l==="feature")&&!(i.k==="birds"&&i.l==="fine")&&(!e.cut||i.b[2]<=e.cut)}function ix(i){let t=new Float64Array(8704),n=0,s,r,a,o,l,c,u,p,d=[],h=[];function g(v,T,y,b,M,x,S,N,P,w,R,D,E,z,B,O){if(n===t.length){let q=new Float64Array(n*2);q.set(t),t=q}let I=n;t[I]=v,t[I+1]=T,t[I+2]=y,t[I+3]=b,t[I+4]=M,t[I+5]=x,t[I+6]=S,t[I+7]=N,t[I+8]=P,t[I+9]=w,t[I+10]=R,t[I+11]=D,t[I+12]=E,t[I+13]=z,t[I+14]=B;let A=b-v,H=M-T,W=S-v,Q=N-T,ae=A*Q-H*W;if(ae>1e-8&&!(O&65)){let q=(x-y)*Q-(P-y)*H,te=A*(P-y)-W*(x-y);q*q+te*te<=.48*ae*ae&&(O|=2)}t[I+15]=ae,t[I+16]=O,n+=17;let K=Math.max(0,Math.floor((w-.204-s)/.43)),$=Math.min(c-1,Math.floor((E+.204-s)/.43)),X=Math.max(0,Math.floor((R-.204-r)/.43)),re=Math.min(c-1,Math.floor((z+.204-r)/.43));for(let q=X;q<=re;q++)for(let te=K;te<=$;te++)d[q*c+te].push(I)}function _(v){let T=v.pos,y=v.idx,b=s-.204,M=s+l+.204,x=r-.204,S=r+l+.204,N=v.l,P=N==="ground"||N==="roads"?4:N==="bridge"?16:N==="building"?8:N==="inside"?32:0,w=v.c?.[6]===void 0?y.length:v.c[6]*3;for(let R=0;R<w;R+=3){let D=y[R]*3,E=y[R+1]*3,z=y[R+2]*3,B=T[D],O=T[E],I=T[z],A=Math.min(B,O,I),H=Math.max(B,O,I);if(A>M||H<b)continue;let W=T[D+1],Q=T[E+1],ae=T[z+1],K=Math.min(W,Q,ae),$=Math.max(W,Q,ae);if(K>S||$<x)continue;let X=T[D+2],re=T[E+2],q=T[z+2],te=Math.min(X,re,q),Pe=Math.max(X,re,q);if(Pe<a||te>o)continue;let ye=v.col?.[y[R]]>>>24;if(ex.has(ye))continue;let Ae=ye===1||ye===13?1:v.obstacle||v.support?.[y[R]]===0?64:P;g(B,W,X,O,Q,re,I,ae,q,A,K,te,H,$,Pe,Ae)}}function f(v){let T=v.entries,y=v.slots[0]?.geometry;if(!y?.boundingBox)return;let{min:b,max:M}=y.boundingBox,x=v.r.l==="trees",S=v.r.l==="street"&&M.z>2.7,N=(M.x-b.x)/2,P=(M.y-b.y)/2,w=x||S?1:Math.max(Math.abs(M.x),Math.abs(b.x))+Math.max(Math.abs(M.y),Math.abs(b.y));for(let R=0;R<T.length;R+=7){let D=T[R+2],E=T[R+6],z=D+b.z*E,B=D+M.z*E;if(B<a+.22||z>o)continue;let O=T[R],I=T[R+1],A=T[R+4],H=T[R+5],W=Math.max(Math.abs(A),Math.abs(H)),Q=w*W+.204;if(!(O<s-Q||O>s+l+Q||I<r-Q||I>r+l+Q))if(x||S){let ae=x?xo(.115*W,.055,.318):.097*W;h.push({x:O,y:I,bottom:z,top:B,radius:ae})}else{let ae=Math.cos(T[R+3]),K=Math.sin(T[R+3]),$=(b.x+N)*A,X=(b.y+P)*H;h.push({x:O+$*ae-X*K,y:I+$*K+X*ae,bottom:z,top:B,c:ae,s:K,rx:N*Math.abs(A),ry:P*Math.abs(H),radius:0})}}}function m(v,T,y,b,M,x){let S=i.revision??i.meshes.length+1e6*(i.batches?.length||0),N=[x.era,x.trees,x.cut,x.isolate&&x.key,x.train].join("/");if(!(S===u&&p===N&&v-y>=s&&v+y<s+l&&T-y>=r&&T+y<r+l&&a<=b&&o>=M)){u=S,p=N,c=Math.max(10,Math.ceil(2*(y+.23)/.43)),l=c*.43,s=v-l/2,r=T-l/2,a=b-.52,o=M+.52,t.length>8192*17&&n*8<t.length&&(t=new Float64Array(2048*17)),d.length=c*c,n=0,h.length=0;for(let P=0;P<c*c;P++)d[P]?d[P].length=0:d[P]=[];for(let P of i.meshes){let w=P.userData,R=w.b;R[0]>s+l+.204||R[3]<s-.204||R[1]>r+l+.204||R[4]<r-.204||R[2]>o||R[5]<a||!Hl(w,x)||_(w)}for(let P of i.batches||[]){let w=P.r;tx.has(w.l)&&Hl(w,x)&&f(P)}}}return{prepare:m,objects:h,get rows(){return t},at(v,T){return d[Math.floor((v-s)/.43)+c*Math.floor((T-r)/.43)]}}}function mu(i,e,t,n,s){let r=0,a=e-3;for(let o=0;o<e;a=o,o+=3){let l=s?i[a+2]>=n:i[a+2]<=n,c=s?i[o+2]>=n:i[o+2]<=n;if(l!==c){let u=(n-i[a+2])/(i[o+2]-i[a+2]);t[r++]=i[a]+u*(i[o]-i[a]),t[r++]=i[a+1]+u*(i[o+1]-i[a+1]),t[r++]=n}c&&(t[r++]=i[o],t[r++]=i[o+1],t[r++]=i[o+2])}return r}function sx(i){let e=new Float64Array(18),t=new Float64Array(18),n={x:0,y:0,depth:0};function s(a,o,l){let c=a*a+o*o;if(c>=l*l)return;let u=Math.sqrt(c);if(l-u<=n.depth)return;n.depth=l-u;let p=u>1e-10?(l-u+5e-5)/u:0;n.x=a*p,n.y=o*p}function r(a,o,l,c){n.depth=n.x=n.y=0;for(let p of i.objects){if(p.bottom>c||p.top<l)continue;let d=a-p.x,h=o-p.y;if(p.radius){s(d,h,.204+p.radius);continue}let g=d*p.c+h*p.s,_=h*p.c-d*p.s,f=g-xo(g,-p.rx,p.rx),m=_-xo(_,-p.ry,p.ry);s(p.c*f-p.s*m,p.s*f+p.c*m,.204)}let u=i.rows;for(let p of i.at(a,o)){if(u[p+14]<=l||u[p+11]>=c||u[p+9]>a+.204||u[p+12]<a-.204||u[p+10]>o+.204||u[p+13]<o-.204||u[p+16]===1)continue;for(let T=0;T<9;T++)e[T]=u[p+T];let d=9,h=e;if(u[p+11]<l&&(d=mu(e,d,t,l,!0),h=t),u[p+14]>c){let T=h===e?t:e;d=mu(h,d,T,c,!1),h=T}let g=0,_=0,f=1/0,m=!1,v=!1;for(let T=d-3,y=0;y<d;T=y,y+=3){let b=h[y]-h[T],M=h[y+1]-h[T+1],x=a-h[T],S=o-h[T+1],N=x*M-S*b;N<-1e-10&&(m=!0),N>1e-10&&(v=!0);let P=b*b+M*M,w=P>0?xo((b*x+M*S)/P,0,1):0,R=x-w*b,D=S-w*M,E=R*R+D*D;E<f&&(f=E,g=R,_=D)}m!==v&&Math.abs(u[p+15])>1e-10?s(0,0,.204):f<.204*.204&&s(g,_,.204)}return n.depth>0?n:null}return r}function rx(i){function e(t,n,s,r,a){let o=i.rows,l=-1/0,c=-1/0,u=-1/0,p=-1/0,d=-1/0;for(let h of i.at(t,n)){let g=o[h+16];if(!(g&11)||o[h+9]>t||o[h+12]<t||o[h+10]>n||o[h+13]<n||o[h+14]<s&&!(g&8)||o[h+11]>r&&g!==1)continue;let _=o[h+15];if(Math.abs(_)<1e-10)continue;let f=t-o[h],m=n-o[h+1],v=(f*(o[h+7]-o[h+1])-m*(o[h+6]-o[h]))/_;if(v<-1e-6||v>1.000001)continue;let T=(m*(o[h+3]-o[h])-f*(o[h+4]-o[h+1]))/_;if(T<-1e-6||v+T>1.000001)continue;let y=o[h+2]+v*(o[h+5]-o[h+2])+T*(o[h+8]-o[h+2]);if(g===1){c=Math.max(c,y);continue}g&8&&y<=r&&(_<0?u=Math.max(u,y):p=Math.max(p,y)),!(!(g&2)||y<s||y>r)&&(g&32&&(d=Math.max(d,y)),!(y<l)&&(y<-.1&&(g&4||a&&g&32)||a&&y>.72&&!(g&20)&&(!(g&8)||y>1.33)||(l=y)))}return u>p+.002&&u<l+.27+.002&&d<u?-1/0:l>c+.025?l:-1/0}return function(n,s,r,a,o=!1){let l=e(n,s,r,a,o);if(l!==-1/0)return l;for(let c=0;c<2;c++){let u=c===0?.038:0,p=c===1?.038:0,d=e(n+u,s+p,r,a,o);if(d===-1/0)continue;let h=e(n-u,s-p,r,a,o);if(Math.abs(d-h)<.06)return(d+h)/2}return-1/0}}var Wl=i=>i?5:4;function gu(i){let e=ix(i),t=rx(e),n=sx(e);function s(l,c,u){for(let[p,d]of nx)if(t(l+.132*p,c+.132*d,u-.34,u+.27)===-1/0)return!1;return!0}function r(l,c,u){if(u<=.32)return!0;let p=0;for(let d=0;d<8;d++){let h=d*Math.PI/4;if(t(l+.84*Math.cos(h),c+.84*Math.sin(h),u-.51,u+.51)!==-1/0&&p++,p===4)return!0}return!1}function a(l,c={}){if(!l||![l.x,l.y,l.z].every(Number.isFinite))return null;let{height:u=1.64,inside:p=!1,radius:d=Wl(p)}=c;if(!Number.isFinite(u)||u<=0)return null;let h=l.z-u,g=p?h-5.2:-4.3,_=p?Math.max(h+.48,Math.min(.69,l.z-.08)):2.65,f=(z,B,O)=>e.prepare(z,B,O+.91,g-.51,_+u+.115,c),m=(z,B)=>{let O=t(z,B,g,_,!p);if(O===-1/0)return null;let I=O+u+.115;return n(z,B,O+.27+.002,p?Math.max(I,l.z):I)||!s(z,B,O)||!r(z,B,O)?null:{x:z,y:B,z:O}};f(l.x,l.y,0);let v=m(l.x,l.y);if(v||!(d>0)||!Number.isFinite(d))return v;let T=Math.min(d,4);f(l.x,l.y,T);for(let z=1;z<=Math.ceil(T/.25);z++){let B=Math.min(T,z*.25),O=Math.max(8,Math.ceil(2*Math.PI*B/.25));for(let I=0;I<O;I++){let A=2*Math.PI*I/O;if(v=m(l.x+B*Math.cos(A),l.y+B*Math.sin(A)),v)return v}}if(d<=4)return null;let y=1/0,b=1/0,M=-1/0,x=-1/0;for(let z of i.meshes){let B=z.userData,O=B.b;O[2]>_||O[5]<g||!Hl(B,c)||(y=Math.min(y,O[0]),M=Math.max(M,O[3]),b=Math.min(b,O[1]),x=Math.max(x,O[4]))}if(y>M||b>x)return null;let S=Math.ceil((y-l.x-4)/8),N=Math.floor((M-l.x+4)/8),P=Math.ceil((b-l.y-4)/8),w=Math.floor((x-l.y+4)/8),R=Math.max(-S,N,-P,w);if(!Number.isSafeInteger(R))return null;let D=d;function E(z,B){if(z<S||z>N||B<P||B>w)return;let O=z*8,I=B*8;if(!(Math.hypot(Math.max(0,Math.abs(O)-4),Math.max(0,Math.abs(I)-4))>D)){f(l.x+O,l.y+I,4);for(let A=I-4;A<=I+4;A+=.25)if(!(Math.abs(A)>D))for(let H=O-4;H<=O+4;H+=.25){let W=H*H+A*A;if(W<=16||W>D*D)continue;let Q=m(l.x+H,l.y+A);Q&&(v=Q,D=Math.sqrt(W))}}}E(0,0);for(let z=Math.max(1,S,-N,P,-w);z<=R&&z*8-4<=D;z++){for(let B=Math.max(S,-z);B<=Math.min(N,z);B++)E(B,-z),E(B,z);for(let B=Math.max(P,1-z);B<=Math.min(w,z-1);B++)E(-z,B),E(z,B)}return v}function o(l,c,u,p={}){if(!l||![l.x,l.y,l.z,c,u].every(Number.isFinite))return l;let{height:d=1.64}=p;if(!Number.isFinite(d)||d<=0)return l;let{x:h,y:g,z:_}=l,f=Math.hypot(c,u);if(!f)return{x:h,y:g,z:_};let m=Math.ceil(f/.083),v=c/m,T=u/m,y=f/m+5e-4,b=!1;function M(x,S){let N=h+x,P=g+S;for(let w=0;w<5;w++){let R=t(N,P,_-.34,_+.27);if(R===-1/0)return b=!0,!1;let D=n(N,P,R+.27+.002,R+d+.115);if(!D)return s(N,P,R)?(N-h)*v+(P-g)*T<1e-10?!1:(h=N,g=P,_=R,!0):(b=!0,!1);if(N+=D.x,P+=D.y,(N-h)**2+(P-g)**2>y*y)return!1}return!1}for(let x=0;x<m&&(e.prepare(h,g,.17+y,_-2*.34,_+.27+d+.115,p),b=!1,!(!M(v,T)&&!(b&&v&&T&&(Math.abs(v)>Math.abs(T)?M(v,0)||M(0,T):M(0,T)||M(v,0)))&&!M(.5*v,.5*T)));x++);return{x:h,y:g,z:_}}return{locate:a,move:o}}var hn=1.64,vo=1.67,xu=i=>({x:i.x,y:i.y,z:i.z+hn});function vu(i,e){let t,n,s,r=0,a=0,o=matchMedia("(prefers-reduced-motion: reduce)"),l=()=>t||(t=gu(i)),c=(g={})=>({...e,height:hn,...g});async function u(g,_,f){let m=c(_);if(await i.prepareGround(g,m,f),!f())return;let v=l().locate(g,m);return v&&xu(v)}function p(g){n={x:g.x,y:g.y,z:g.z-hn},s=n.z,a=0}function d(g,_,f,m){n||p(g);let v=vo*Math.min(1.8,m),T=n;n=l().move(T,v*_,v*f,c());let y=Math.hypot(n.x-T.x,n.y-T.y);return r+=y,y>1e-5&&!a&&(a=performance.now()),xu({x:n.x,y:n.y,z:s})}function h(g){if(!e.grounded||!n)return 0;if(s===n.z)return a=0,0;let _=Math.max(0,Math.min(.2,(g-a)*.001)),f=s;return a=g,s=o.matches?n.z:n.z+(s-n.z)*Math.exp(-_*18),Math.abs(n.z-s)<.001&&(s=n.z,a=0),s-f}return{land:u,move:d,reset:p,smooth:h,clear(){n=null,r=0,a=0},get meters(){return r},get easing(){return n&&n.z!==s}}}var Gi=32,yu=new WeakMap,Xl=Uint16Array.from({length:32},(i,e)=>e&1|(e&2)<<2|(e&4)<<4|(e&8)<<6|(e&16)<<8),Rs=new Uint32Array(32768);function Mu(i){let e=yu.get(i);if(e)return e;let t=i.idx,n=i.pos,s=i.b,r=t.length/3,a=r<=65535?new Uint16Array(r):new Uint32Array(r);if(r<768)for(let c=0;c<r;c++)a[c]=c;else{let c=new Uint16Array(r);Rs.fill(0);let u=31.99/(3*Math.max(.001,s[3]-s[0])),p=31.99/(3*Math.max(.001,s[4]-s[1])),d=31.99/(3*Math.max(.001,s[5]-s[2]));for(let g=0,_=0;g<r;g++,_+=3){let f=3*t[_],m=3*t[_+1],v=3*t[_+2],T=(n[f]+n[m]+n[v]-3*s[0])*u|0,y=(n[f+1]+n[m+1]+n[v+1]-3*s[1])*p|0,b=(n[f+2]+n[m+2]+n[v+2]-3*s[2])*d|0,M=Xl[T]|Xl[y]<<1|Xl[b]<<2;c[g]=M,Rs[M]++}let h=0;for(let g=0;g<Rs.length;g++){let _=Rs[g];Rs[g]=h,h+=_}for(let g=0;g<r;g++)a[Rs[c[g]]++]=g}let o=new Float32Array(Math.ceil(r/Gi)*6);for(let c=0,u=0;c<r;c+=Gi,u+=6){let p=Math.min(c+Gi,r),d=1/0,h=d,g=d,_=-d,f=-d,m=-d;for(let v=c;v<p;v++){let T=3*a[v];for(let y=T;y<T+3;y++){let b=3*t[y];d=Math.min(d,n[b]),h=Math.min(h,n[b+1]),g=Math.min(g,n[b+2]),_=Math.max(_,n[b]),f=Math.max(f,n[b+1]),m=Math.max(m,n[b+2])}}o[u]=d,o[u+1]=h,o[u+2]=g,o[u+3]=_,o[u+4]=f,o[u+5]=m}let l={bounds:o,order:a,ix:t,p:n};return yu.set(i,l),l}var _u=new WeakMap,ax=new Set(["reading","books","seats","furniture"]);function ox(i,e,t){let n=_u.get(i);if(n||(n=new Map,_u.set(i,n)),n.has(t))return n.get(t);let s=i.entries,r=Math.cos(s[t+3]),a=Math.sin(s[t+3]),o=e.getAttribute("position").array,l=new Float32Array(o.length);for(let p=0;p<o.length;p+=3){let d=o[p]*s[t+4],h=o[p+1]*s[t+5];l[p]=s[t]+d*r-h*a,l[p+1]=s[t+1]+d*a+h*r,l[p+2]=s[t+2]+o[p+2]*s[t+6]}let c=new Xt().setFromArray(l),u=Mu({idx:e.index.array,pos:l,b:[...c.min,...c.max]});return n.set(t,u),u}function bu(i){let e=new Xt,t=new Xt,n=new Xt,s=new Vn,r=new j,a=new j,o=new j,l=new j,c=new j,u=[],{a:p,b:d,c:h}=s,g=new Map,_=0;i.onUnload=()=>{g.clear(),u.length=0,_=0};function f(P){let w=P.bounds;for(let R=0;R<w.length;R+=6)e.min.fromArray(w,R),e.max.fromArray(w,R+3),t.intersectsBox(e)&&u.push(P,R)}function m(P){for(;_<i.meshes.length;){let w=i.meshes[_++],R=w.userData.k;R&&(g.has(R)||g.set(R,[]),g.get(R).push(w))}u.length=0;for(let w of g.get(P.key)||[]){let R=w.userData;R.proxy||R.move||R.glass||R.relief||R.micro||R.foliage||R.b[2]>P.cut||R.era&&(R.era>0?R.era!==P.era:-R.era===P.era)||t.intersectsBox(w.geometry.boundingBox)&&f(Mu(R))}for(let w of i.batches){if(w.r.k!==P.key||!ax.has(w.r.l)||!t.intersectsBox(w.cull))continue;let R=w.slots[0]?.geometry;if(!R)continue;let D=w.entries,{min:E,max:z}=t,{radius:B,center:O}=R.boundingSphere,I=B+O.length();for(let A=0;A<D.length;A+=7){let H=I*Math.max(Math.abs(D[A+4]),Math.abs(D[A+5]),Math.abs(D[A+6]));D[A]<E.x-H||D[A]>z.x+H||D[A+1]<E.y-H||D[A+1]>z.y+H||D[A+2]<E.z-H||D[A+2]>z.z+H||f(ox(w,R,A))}}}function v(P,w){n.min.copy(o).addScalar(-P),n.max.copy(o).addScalar(P);let R=0;for(let D=0;D<u.length;D+=2){let{bounds:E,order:z,ix:B,p:O}=u[D],I=u[D+1];if(e.min.fromArray(E,I),e.max.fromArray(E,I+3),!n.intersectsBox(e))continue;let A=I/6*Gi,H=Math.min(A+Gi,z.length);for(let W=A;W<H;W++){let Q=3*z[W];if(p.fromArray(O,3*B[Q]),d.fromArray(O,3*B[Q+1]),h.fromArray(O,3*B[Q+2]),s.closestPointToPoint(o,r),r.z>w)continue;l.subVectors(o,r);let ae=l.lengthSq();ae>1e-13&&ae<P*P&&(o.addScaledVector(l,P/Math.sqrt(ae)-1),R++)}}return R}let T=new yi,y=new j,b=new j;function M(P,w,R=0){T.origin.copy(P),T.direction.subVectors(y,P);let D=T.direction.length();if(D<.86)return!1;if(T.direction.multiplyScalar(1/D),R){let B=T.direction,O=R*.161;B.set(B.x+B.y*O,B.y-B.x*O,B.z-.103).normalize()}let E=Math.min(R?1.64:8,D*.685),z=n.makeEmpty().expandByPoint(P).expandByPoint(T.at(E,r));for(let B=0;B<u.length;B+=2){let{bounds:O,order:I,ix:A,p:H}=u[B],W=u[B+1];if(e.min.fromArray(O,W),e.max.fromArray(O,W+3),!z.intersectsBox(e)||!T.intersectsBox(e))continue;let Q=W/6*Gi,ae=Math.min(Q+Gi,I.length);for(let K=Q;K<ae;K++){let $=3*I[K];if(p.fromArray(H,3*A[$]),d.fromArray(H,3*A[$+1]),h.fromArray(H,3*A[$+2]),T.intersectTriangle(p,d,h,!1,r)&&r.z<=w&&r.distanceToSquared(P)<E*E)return!0}}return!1}function x(P,w){return M(P,w)?2:+(M(P,w,1)||M(P,w,-1))}function S(P,w,R){if(P.d<.86)return;y.set(P.x,P.y,P.z),t.expandByPoint(y),m(w);let D=x(o,w.cut);if(!(!D||x(R,w.cut)>=D)){if(b.copy(o),b.z=R.z,x(b,w.cut)<D){o.copy(b);return}if(b.copy(R),b.z=o.z,x(b,w.cut)<D){o.copy(b);return}for(let E of[.67,.333])if(b.lerpVectors(R,o,E),x(b,w.cut)<D){o.copy(b);return}o.copy(R)}}function N(P,w,R,D){if(!(P.d<2.7)&&(c.set(P.x,P.y,P.z).sub(D),!(a.dot(c)<=0)&&(y.copy(o).add(c),t.expandByPoint(y).expandByPoint(b.copy(R).add(c)),m(w),!!M(o,w.cut)&&(y.copy(R).add(c),!M(R,w.cut))))){for(let E of[.75,.5,.25])if(b.lerpVectors(R,o,E),y.copy(b).add(c),!M(b,w.cut)){o.copy(b);return}o.copy(R)}}return function(w,R,D,E,z,B=!1){if(!R.inside||R.walk||!R.key||w.ortho||w.d<.24||w.d>92)return;a.subVectors(E,D);let O=a.length();if(O<1e-7)return;let I=Math.min(.291,Math.max(.036,w.d*.061)),A=Math.min(96,Math.ceil(O/(I*.55)));if(a.multiplyScalar(1/A),t.makeEmpty().expandByPoint(D).expandByPoint(E).expandByScalar(2*I),m(R),!u.length&&!z&&!B)return;o.copy(D);let H=!1;for(let W=0;W<A;W++)o.add(a),v(I,R.cut)&&(H=!0,t.containsPoint(o)||(t.expandByPoint(o).expandByScalar(2*I),m(R)),v(I,R.cut));if(z){if(S(w,R,D),!H&&o.distanceToSquared(E)<1e-12)return;c.set(w.x,w.y,w.z).sub(o);let W=c.length();if(W>.12){w.d=W,w.az=Math.atan2(-c.x,c.y),w.tilt=Math.atan2(-c.z,Math.hypot(c.x,c.y));return}}B&&(N(w,R,D,E),o.distanceToSquared(E)>1e-12&&(H=!0)),H&&(w.x+=o.x-E.x,w.y+=o.y-E.y,w.z+=o.z-E.z)}}var ci=18,lx=`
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
    const float cells=${ci}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`,cx=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,hx=`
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
  }`,ux=`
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
  }`;function dx(i,e){let t=new an,n=[],s=[],r=[],a=[],o=[],l=new j;for(let c=0;c<15;c++){let u=e+c,p=u%ci,d=Math.floor(u/ci),h=Math.floor(c/5),g=(c%5+.5)*.2,_=n.length/3;for(let[f,m]of[[0,0],[1,0],[1,1],[0,1]]){let v=h===0?[g,f,m]:h===1?[f,g,m]:[f,m,g];a.push(...v),l.set(...v).multiply(i.getSize(new j)).add(i.min),n.push(...l.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((p+f)/ci,(d+m)/ci)}o.push(_,_+1,_+2,_,_+2,_+3)}return t.setAttribute("position",new Ft(n,3)),t.setAttribute("volume",new Ft(a,3)),t.setAttribute("normal",new Ft(s,3)),t.setAttribute("uv",new Ft(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function Su(i,e,t,n=!1){let s=ci*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/ci),r=new Ct(s,s,{generateMipmaps:!0,magFilter:At,minFilter:ln,depthBuffer:!0,stencilBuffer:!1}),a=new Lt({side:$t,vertexShader:hx,fragmentShader:ux,uniforms:{...t,atlas:{value:r.texture}}}),o=new ii,l=new Un(-1,1,1,-1,.1,2),c=new Map;e.canopyByTree=new Map;let u=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let g=h.slots[2].geometry;if(!c.has(g)){if((u+1)*15>ci*ci)break;let _=15*u++,f=g.boundingBox.clone(),m=f.getSize(new j);f.expandByVector(m.clone().multiplyScalar(.032));let v=f.getSize(new j),T=new Lt({side:$t,vertexShader:lx,fragmentShader:cx,uniforms:{base:{value:_},origin:{value:f.min},scale0:{value:v}}}),y=new Fi(g,T,15);y.frustumCulled=!1,o.add(y),c.set(g,dx(f,_))}h.canopy={mat:a,geo:c.get(g)},e.canopyByTree.set(g.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let p=i.getClearColor(new at),d=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,l),i.setRenderTarget(null),i.setClearColor(p,d);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:c}}function wu(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[c,u,p,d,h,g,_,f,m]of i){let v=d>350?14.3:d>85?6.63:5.9,T=d>350?.86:d>85?.684:.461,y=f+2048/2,b=m+2048/2,M=1/(v*v);for(let x=Math.floor(b-v);x<b+v;x++)for(let S=Math.floor(y-v);S<y+v;S++){let N=((S+.5-y)**2+(x+.5-b)**2)*M;if(N>1)continue;let P=S+x*2048;t[P]=Math.min(255,t[P]+Math.round(255*T*(1-N)**2.75))}n.push(c,u,p),s.push(h,g,_,d>350?1:d>85?.81:.62)}let r=new Ui(t,2048,2048,On);r.minFilter=At,r.magFilter=At,r.needsUpdate=!0;let a=new an;a.setAttribute("position",new Ft(n,3)),a.setAttribute("lamp",new Ft(s,4));let o=new Lt({blending:sr,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3},clip:{value:new gt(0,0,0,1)}},vertexShader:`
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
    `}),l=new Js(a,o);return l.renderOrder=111,l.visible=!1,{lights:l,tex:r,scale:o.uniforms.scale,clip:o.uniforms.clip}}function Tu(i,e,t,n,s=!1){let r=s?384:576,a=2*r,o=new zt(137,1,.156,37),l=new Lt({colorWrite:!1,side:$t,uniforms:{cut:e.cut},vertexShader:t,fragmentShader:n}),c=Array.from({length:4},()=>new et);Object.assign(e,{roomAtlas:{value:null},roomShadowN:{value:0},roomShadowMatrix:{value:c},roomKernel:{value:e.kernel.value},roomNearFar:{value:new j(o.near,o.far,1/o.projectionMatrix.elements[5])}});let u=new j,p,d="",h=0,g={frames:0,casters:0,tiles:0,edge:0};function _(){h++,d="",e.roomShadowN.value=0}function f(m,v,T,y,b){g.tiles=e.roomShadowN.value=0;let M=Math.min(e.lightCount.value,s||y.performance!=="fine"?2:4);if(!b||!M||y.performance==="fast"||y.clay||!y.inside||e.inside.value<.5)return;let x=[h,M,y.people,y.isolate&&y.key,y.cut,y.roof,y.era,y.trees,y.train];for(let R=0;R<M;R++){let D=e.lightEye.value[R],E=e.lightAxis.value[R];x.push(D.x,D.y,D.z,E.x,E.y,E.z)}let S=x.join("/");if(S===d){g.tiles=e.roomShadowN.value=M;return}if(v.running)return;p||(p=new Ct(a,a,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,format:On,minFilter:bt,magFilter:bt}),e.roomAtlas.value=p.depthTexture=new tn(a,a,Yt),g.edge=r);let N=i.getRenderTarget(),P=i.autoClear,w=m.overrideMaterial;g.casters=0;try{m.overrideMaterial=l,i.autoClear=!1,p.viewport.set(0,0,a,a),i.setRenderTarget(p),i.clear(!1,!0,!1);for(let R=0;R<M;R++){let D=e.lightEye.value[R],E=e.lightAxis.value[R];o.position.set(D.x,D.y,D.z),u.set(D.x+E.x,D.y+E.y,D.z+E.z),o.up.set(0,Math.abs(E.y)>.94?0:1,Math.abs(E.y)>.94?1:0),o.lookAt(u),o.updateMatrixWorld(!0),c[R].multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),v.refresh(o,T,y,.815,!0,11),p.viewport.set((R&1)*r,(R>>1)*r,r,r),i.setRenderTarget(p),i.render(m,o),g.casters+=i.info.render.triangles}}finally{i.autoClear=P,m.overrideMaterial=w,i.setRenderTarget(N)}g.tiles=e.roomShadowN.value=M,g.frames++,d=S}return{update:f,invalidate:_,stats:g}}function Au(i,e){let n=()=>Array.from({length:14},()=>new gt),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(d=>{let[h,g,_,f,m,v,T,y,b,M=0,x=0,S=-1,N=0,P=f]=d,w=Math.sqrt(y*b);return{p:new j(h,g,_),flux:f,r:m,g:v,b:T,size:w,area:.37*y*b+.14,special:P,dx:M,dy:x,dz:S,angle:N,spot:N?Math.cos(N*.57):0,limit:Math.min(69,Math.max(14,2.8*w+8))**2}}),l=new j,c=new j,u="";function p(d,h,g){let _=g.recital&&g.night,f=[_,g.inside,g.walk,g.clay,h.d<85].join("."),m=d.distanceToSquared(c);if(u===f&&m<.003||(u=f,c.copy(d),e.solo.value=+_,e.lightCount.value=0,e.inside.value=g.inside?1:0,g.clay||d.z>104||h.d>85&&!g.inside))return;let v=[];l.set(h.x,h.y,h.z).lerp(d,.417);let T=1e6;for(let b of o){let M=_?b.special:b.flux;if(M<=0)continue;let x=b.p.distanceToSquared(d);if(x>b.limit*2.82)continue;let S=b.p.distanceToSquared(l),N=M/(b.area+.53*x+.47*S+.71);v.push({l:b,power:M,weight:N}),b.p.z>d.z-.25&&(T=Math.min(T,Math.sqrt(x)/(1.72+.53*b.size)))}if(!g.inside&&T>2.41||(g.inside||(e.inside.value=.757*(1-Ss.smoothstep(T,.62,2.41))),!v.length))return;v.sort((b,M)=>M.weight-b.weight);let y=Math.min(v.length,14);for(let b=0;b<y;b++){let{power:M,l:x}=v[b];s[b].set(x.p.x,x.p.y,x.p.z,x.area),r[b].set(x.r,x.g,x.b,M*(x.spot?.042:.023)),a[b].set(x.dx,x.dy,x.dz,x.spot)}e.lightCount.value=y}return{update:p}}var Eu=`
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
`;function Ru(i,e,t){let n=new Wn(i,e,t,2);return n.format=cn,n.magFilter=At,n.minFilter=ln,n.generateMipmaps=!0,n.wrapS=gi,n.wrapT=bn,n.needsUpdate=!0,n}function Cu(){return Ru(new Uint8Array(8),1,1)}async function Pu(i){let[e,t]=await new Promise((c,u)=>{window.JD_SKIES=(p,d)=>{delete window.JD_SKIES,c([p,d])},As("sky").catch(p=>{delete window.JD_SKIES,u(p)})});if(![1024,2048,4096].includes(e)||t.length!==2)throw Error("\u5929\u5149\u8D34\u56FE\u5C3A\u5BF8\u9519\u8BEF");let n=e>>2,s=e*n,r=e<=i?1:e/i,a=e/r,o=n/r,l=new Uint8Array(a*o*8);for(let c=0;c<2;c++){let u=fo(t[c]);t[c]="";let p=new Response(u).body.pipeThrough(new DecompressionStream("gzip")),d=new Uint8Array(await new Response(p).arrayBuffer());if(d.length!==s*3)throw Error("\u5929\u5149\u8D34\u56FE\u6570\u636E\u4E0D\u5B8C\u6574");for(let h=0;h<n;h+=r){let g=0,_=0,f=0,m=(c*a*o+a*(h/r))*4;for(let v=0,T=h*e;v<e;v++,T++)g+=d[T],_+=d[T+s],f+=d[T+2*s],!(v%r)&&(l[m++]=g,l[m++]=_,l[m++]=f,l[m++]=255)}}return Ru(l,a,o)}var ql=`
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
`;var Hi=48,yo=28,$l=Hi*yo,Lu=new Set(["building","inside","trim","fine","feature","bridge","sports","slide"]),Yl=new Set(["ground","inside","feature","roads"]),Iu=new WeakMap;function fx(i){let e=Iu.get(i);if(e)return e;let t=[],n=i.idx,s=i.col,r=i.pos,a=Lu.has(i.l),o=Yl.has(i.l),l=i.l==="ground"?60:i.l==="inside"?.088:.285;for(let c=0;c<n.length;c+=3){let u=s[n[c]]>>>24;if(u===2||u===8){a&&t.push(c*4+1);continue}if(u===1||u===13){o&&t.push(c*4+(u===1?2:3));continue}if(i.glass||u===3||u===11||u===19)continue;let p=3*n[c],d=3*n[c+1],h=3*n[c+2],g=r[d]-r[p],_=r[d+1]-r[p+1],f=r[d+2]-r[p+2],m=r[h]-r[p],v=r[h+1]-r[p+1],T=r[h+2]-r[p+2],y=_*T-f*v,b=f*m-g*T,M=g*v-_*m;y*y+b*b+M*M>l&&t.push(c*4)}return e=new Uint32Array(t),Iu.set(i,e),e}function Du(){let i=new et,e=new et,t=new Float32Array($l),n=new Int32Array($l),s=[],r=[],a=new j,o=new j,l=new j,c=new j,u=new Float64Array(3),p=u.slice(),d=u.slice(),h=new Float64Array(5),g=h.slice(),_=h.slice(),f=[];function m(M,x,S,N){let P=_[M]=1/N;h[M]=(1+x*P)*Hi*.5-.5,g[M]=(1+S*P)*yo*.5-.5}function v(M){let x=0;for(let S=2,N=0;N<3;S=N++){let P=d[S]>M,w=d[N]>M;if(P!==w){let R=(M-d[S])/(d[N]-d[S]);m(x++,u[S]+R*(u[N]-u[S]),p[S]+R*(p[N]-p[S]),M)}w&&m(x++,u[N],p[N],d[N])}return x}function T(M,x,S,N,P){let w=Math.max(0,Math.ceil(Math.min(h[0],h[N],h[P]))),R=Math.min(Hi-1,Math.floor(Math.max(h[0],h[N],h[P])));if(R<w)return;let D=Math.max(0,Math.ceil(Math.min(g[0],g[N],g[P]))),E=Math.min(yo-1,Math.floor(Math.max(g[0],g[N],g[P])));if(E<D)return;let z=h[N]-h[0],B=g[N]-g[0],O=h[P]-h[0],I=g[P]-g[0],A=z*I-B*O;if(Math.abs(A)<.003)return;let H=1/A,W=-1-S;for(let Q=D;Q<=E;Q++)for(let ae=w;ae<=R;ae++){let K=ae-h[0],$=Q-g[0],X=(K*I-$*O)*H,re=(z*$-B*K)*H;if(X<0||re<0||X+re>1)continue;let q=Q*Hi+ae,te=_[0]*(1-X-re)+_[N]*X+_[P]*re;te<=t[q]||(W===-2&&(W=s.length,s.push(x),r.push(M)),n[q]=W,t[q]=te)}}function y(M,x,S,N,P){let w=M.userData,R=w.idx,D=w.pos,E=fx(w),z=M.geometry.drawRange.count;for(let B=0;B<E.length;B++){let O=E[B],I=O>>>2,A=O&3;if(I>=z)break;if(P&&A<2)continue;let H=31;for(let W=0;W<3;W++){let Q=3*R[I+W],ae=D[Q],K=D[Q+1],$=D[Q+2],X=d[W]=x[3]*ae+x[7]*K+x[11]*$+x[15],re=u[W]=x[0]*ae+x[4]*K+x[8]*$+x[12],q=p[W]=x[1]*ae+x[5]*K+x[9]*$+x[13];H&=(X<=S?1:0)|(re<-X?2:0)|(re>X?4:0)|(q<-X?8:0)|(q>X?16:0)}if(!(H||A<2&&Math.min(d[0],d[1],d[2])>N*1.814)){if(Math.min(d[0],d[1],d[2])<=S){let W=v(S);if(W<3)continue;W===4&&T(M,I,A,2,3)}else for(let W=0;W<3;W++)m(W,u[W],p[W],d[W]);T(M,I,A,1,2)}}}function b(M,x,S){let N=M.position;i.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),t.fill(0),n.fill(-1),s.length=0,r.length=0;for(let E of x){if(!E.visible)continue;let z=E.userData,B=E.geometry;if(!(Lu.has(z.l)||Yl.has(z.l))||z.micro||z.relief)continue;B.boundingBox.clampPoint(N,c);let O=!z.move&&c.distanceToSquared(N)>S*S;if(O&&!Yl.has(z.l))continue;let I=z.move?e.multiplyMatrices(i,E.matrixWorld):i;y(E,I.elements,M.near,S,O)}f.length=0;let P=0,w=0;for(let E=0;E<$l;E++){let z=n[E];if(z<0){z===-3&&P++,z===-4&&w++;continue}let B=r[z],O=B.userData,I=O.pos,A=O.idx,H=s[z];if(a.fromArray(I,3*A[H]),o.fromArray(I,3*A[H+1]).sub(a),l.fromArray(I,3*A[H+2]).sub(a).cross(o),l.lengthSq()<1e-7)continue;l.normalize(),O.move&&a.add(B.position);let W=l.dot(c.subVectors(N,a));if(W<0&&(l.negate(),W=-W),W<.125||W>S||Math.abs(l.z)>.8)continue;let Q=(E%Hi+.5)/Hi-.5,ae=(Math.floor(E/Hi)+.5)/yo-.5,K=Q*Q+ae*ae,$=1/(1+10*K)+3.2*Math.exp(-65*K),X=null;for(let re of f)if(l.dot(re.axis)>.99996&&Math.abs(re.axis.dot(a)+re.w)<.19){X=re;break}X||(X={axis:l.clone(),w:-l.dot(a),score:0,d:W,key:O.k},f.push(X)),X.score+=$}let R=null,D=0;for(let E of f){let z=E.score*(1-Math.min(.74,Math.max(0,E.d-33)/(S-28)));z>D&&(D=z,R=E)}return D>7&&(R.strength=Math.min(1,(D-7)/20)),r.length=s.length=0,{pane:D>7?R:null,water:P,pool:w}}return b}function Nu(i,e,t,n,s){let r=()=>new Ct(2,2,{minFilter:At,magFilter:At,depthBuffer:!0,stencilBuffer:!1}),a=r(),o=r(),l=new zt,c=new j,u=new j,p=new j,d=new j,h=new gt,g=new at,_=n.map(w=>({center:new j(...w.slice(0,3)),normal:new j(...w.slice(3,6)).normalize(),thick:w[6],height:w[7],width:w[8]})),f=Du(),m={focus:"",area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0},v=new et,T=new et,y="",b=null;function M(w){let R=null,D=1/0;for(let E of _){if(Math.abs(w.z-E.center.z)>E.height+.01)continue;p.subVectors(w,E.center);let z=p.dot(E.normal),B=p.x*E.normal.y-p.y*E.normal.x;Math.abs(z)>8.8||Math.abs(z)<E.thick||Math.abs(B)>E.width+.147||c.dot(E.normal)*Math.sign(z)>.77||p.lengthSq()<D&&(R=E,D=p.lengthSq())}return R}function x(w,R,D,E,z,B,O,I,A,H,W,Q){let ae=Math.min(.97,Math.sqrt(O/(E*z)));B.setSize(Math.max(4,Math.round(E*ae)),Math.max(4,Math.round(z*ae)));let K=w.position;d.set(I.x,I.y,I.z),l.copy(w),l.position.addScaledVector(d,-2*(d.dot(K)+I.w)),w.getWorldDirection(c).reflect(d),l.up.setFromMatrixColumn(w.matrixWorld,1).reflect(d),l.lookAt(u.copy(c).add(l.position)),l.updateMatrixWorld(!0),l.projectionMatrix.elements[8]*=-1,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),A.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let $=t.refPlane.value,X=t.quality.value,re=i.getClearAlpha();i.getClearColor(g),t.refPlane.value=h.copy(I),h.w-=Q,t.reflection.value=-1,t.quality.value=H,D.night&&D.cut>81&&(s.clip.value.copy(h),s.scale.value=B.height*1.22,s.lights.visible=!0);try{R.refresh(l,K,D,W,!1,0,h),i.setClearColor(0,0),i.setRenderTarget(B),i.clear(),i.render(e,l)}finally{i.setRenderTarget(null),i.setClearColor(g,re),s.lights.visible=!1,s.clip.value.set(0,0,0,1),t.refPlane.value=$,t.quality.value=X,t.reflection.value=0}}function S(w,R){t.reflection.value=w?1:0,t.wallReflection.value=w==="wall"?1:0,t.refWater.value=w?a.texture:null,t.paneWeight.value=R?R.strength:0,t.paneMap.value=R?o.texture:null,m.focus=R?R.key:"",m.area=R?R.score:0}function N(){y="",b=null}function P(w,R,D,E,z,B){if(S("",null),m.water=m.pool=m.elapsed=m.total=0,w.isOrthographicCamera||D.clay||D.isolate||D.cut<.7)return;let O=w.position;if(O.z>192)return;w.getWorldDirection(c);let I=M(O);if(!I&&(!B||R.running))return;let A=performance.now(),H=D.performance==="fine",W=[E,z,B,R.revision,t.textures.value,t.inside.value,t.nearShading.value,D.performance,D.key,D.trees,D.people,D.roof,D.era,D.land,D.inside,D.recital,D.train,D.cut,D.night,D.gold,D.sunAz,D.sunEl,D.lowEl].join("|");if(W===y&&b&&v.equals(w.matrixWorld)&&T.equals(w.projectionMatrix)){S(b.mask,b.pane),m.water=b.water,m.pool=b.pool,m.hits++;return}N();let Q="",ae=null,K=t.refPlane.value;if(I){let $=Math.sign(p.subVectors(O,I.center).dot(I.normal));d.copy(I.normal).multiplyScalar($),K.set(d.x,d.y,d.z,-d.dot(I.center)-I.thick),Q="wall"}else{let $=f(w,R.meshes,H?123:87);m.elapsed=performance.now()-A,m.water=$.water,m.pool=$.pool,O.x>96&&O.y>553&&O.y<666&&O.x<174&&O.z<38&&$.pool?Q="pool":$.water&&!D.inside&&(Q="water"),Q&&(t.refLevel.value=Q==="pool"?.434:-.72,K.set(0,0,1,-t.refLevel.value)),O.z<148&&D.cut>1.5&&(ae=$.pane)}if(Q&&(x(w,R,D,E,z,a,B?H?189e4:I?14e5:882e3:218e3,K,t.refProjection.value,I?.576:.27,B?I?.785:.468:.21,0),m.liquid++),ae){let $=ae.axis,X=t.panePlane.value.set($.x,$.y,$.z,ae.w);x(w,R,D,E,z,o,H?138e4:583200,X,t.paneProjection.value,H?.46:.263,H?.613:.392,.051),m.passes++}return S(Q,ae),v.copy(w.matrixWorld),T.copy(w.projectionMatrix),y=W,b={mask:Q,pane:ae,water:m.water,pool:m.pool},m.total=performance.now()-A,!!(ae||Q)}return{update:P,invalidate:N}}var Uu=`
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
`,Kl=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,jl=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,Fu=`
  precision highp sampler2DArray;
  ${Eu}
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
  ${ql}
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
`;function Ou(){let i=new Wn(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function zu(i){let e=await du(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let l=new Image;l.src=e[o],await l.decode(),s.drawImage(l,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new Wn(r,t,t,e.length);return a.format=cn,a.generateMipmaps=!0,a.magFilter=At,a.minFilter=ln,a.wrapS=a.wrapT=gi,a.anisotropy=4,a.needsUpdate=!0,a}var Zl=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,px=`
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
`,mx=`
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
  ${ql}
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
`,Jl=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function Bu(i,e){let t=new ii,n=new Un(-1,1,1,-1,.1,2),s=new Ct(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new tn(2,2,Yt);let r=new Ct(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a=new Ct(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:bt,magFilter:bt}),o={aoEnabled:{value:0},indirectLight:{value:a.texture},daylight:e.daylight,daylightReady:e.daylightReady,image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new nt},nf:{value:new nt},lens:{value:new nt},offset0:{value:new nt},skyTurn:{value:new je},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},l=new Lt({uniforms:o,vertexShader:Zl,fragmentShader:mx,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new Lt({uniforms:o,vertexShader:Zl,fragmentShader:px,depthTest:!1,depthWrite:!1,blending:ai}),u=new Lt({uniforms:{pic:{value:r.texture}},vertexShader:Zl,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),p=new qt(new ri(2,2),l);p.frustumCulled=!1,t.add(p);let d=new et,h=new at,g=0,_=0,f=0,m=0,v=0;function T(){v++,g&&(clearTimeout(g),g=0),_&&(cancelAnimationFrame(_),_=0)}function y(b,M,x,S,N,P=1,w=!0,R=0){T();let D=v;s.samples!==N&&(s.dispose(),s.samples=N),s.setSize(x,S),o.nf.value.set(M.near,M.far);let E=M.isOrthographicCamera;o.ortho.value=E?1:0,o.lens.value.set(1/M.projectionMatrix.elements[0],1/M.projectionMatrix.elements[5]),o.pixel.value.set(1/x,1/S),o.skyTurn.value.setFromMatrix4(M.matrixWorld),d.copy(M.projectionMatrix),m=Math.min(P,Jl.length),f=0;let z=w&&P>1&&!E&&e.quality.value>.84&&M.position.z<104;o.aoEnabled.value=+z,z&&a.setSize(Math.ceil(x/2),Math.ceil(S/2));let B={};function O(){if(_=0,D!==v||f&&(document.hidden||i.getContext().isContextLost()))return;let I=f,A=M.projectionMatrix.elements,H=E?12:8;A[H]+=(E?-2:2)*Jl[I][0]/x,A[H+1]+=(E?-2:2)*Jl[I][1]/S,M.projectionMatrixInverse.copy(M.projectionMatrix).invert();let W=I*2.39996323;e.kernel.value.set(Math.cos(W),Math.sin(W)),o.offset0.value.set(A[8],A[9]);let Q=i.getClearAlpha(),ae=i.autoClear;i.getClearColor(h);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(b,M),I||(B.tris=i.info.render.triangles,B.calls=i.info.render.calls,B.tris+R>43e5&&m<=5&&(m=Math.min(m,3)),m>1&&r.setSize(i.domElement.width,i.domElement.height)),z&&(p.material=c,i.setRenderTarget(a),i.render(t,n)),p.material=l,o.weight.value=1/(I+1),i.autoClear=!I,i.setRenderTarget(m>1?r:null),i.render(t,n),m>1&&(i.autoClear=!0,i.setRenderTarget(null),p.material=u,i.render(t,n)),f++}finally{i.autoClear=ae,i.setRenderTarget(null),i.setClearColor(h,Q),e.kernel.value.set(1,0),M.projectionMatrix.copy(d),M.projectionMatrixInverse.copy(d).invert()}f<m&&D===v&&(I===0?g=setTimeout(()=>{g=0,D===v&&(_=requestAnimationFrame(O))},207):_=requestAnimationFrame(O))}return O(),B}return{apply:y,stop:T,stats:()=>[s.width,s.height,s.samples],status:()=>({max:m,passes:f,active:!!(g||_),indirect:!!o.aoEnabled.value})}}var Ai=i=>Math.PI*i/180,Ql=i=>i*180/Math.PI,Nt=(i=0,e=0,t=0)=>new j(i,e,t),ft=(i,e,t)=>Math.max(e,Math.min(t,i)),_o=42.7,Cs={roll:0,sx:0,sy:0,clip:0},zn=Math.PI*.5-1e-6,En=.075,Wi=11200;function gx(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new co({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=rn,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function xx(i){let e=(t,n=0)=>{let s=t===1,r=new Lt({vertexShader:Uu,fragmentShader:Fu,uniforms:{...i,pass:{value:t},selected:{value:n}},side:$t,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function vx(i,e,t){let n=new Un(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new Ct(e,e,{minFilter:bt,magFilter:bt,depthBuffer:!0,stencilBuffer:!1,format:On});s.depthTexture=new tn(e,e,Yt),t.depth0.value=s.depthTexture;let r=new Lt({colorWrite:!1,side:$t,uniforms:{cut:t.cut},vertexShader:Kl,fragmentShader:jl}),a=Nt(0,0,0),o=Nt(),l=Nt(),c=Nt(),u,p=0,d=0,h=!0;function g(v,T,y,b,M,x){if(M.performance==="fast"||M.night||y.d>85||e<2048){t.nearShading.value=0,d=0;return}let S=y.d>51?48:y.d>27?31:y.d>14?22:y.d>8?13:y.d>4?8:y.d>2.4?5:y.d>1.3?3:y.d>.44?1.42:y.d>.183?.286:.116;if(c.set(y.x,y.y,y.z),y.d>2.4&&c.lerp(b,.227),!h&&d===S&&l.distanceTo(c)<.157*S){t.nearShading.value=1;return}if(!x){d&&l.distanceTo(c)>S*.63&&(t.nearShading.value=0);return}u||(p=e>=4096?2048:1024,u=new Ct(p,p,{depthBuffer:!0,minFilter:bt,magFilter:bt,stencilBuffer:!1,format:On}),t.depthLocal.value=u.depthTexture=new tn(p,p,Yt)),l.copy(c),d=S,h=!1;let N=S<.5?35:S<4?181:246+3.5*S;n.left=n.bottom=-S,n.top=n.right=S,n.near=.1,n.far=N,n.position.copy(t.sun.value).multiplyScalar((N+.1)*.5).add(c),n.lookAt(c),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let P=S*2/p;t.biasLocal.value.set(1/p,P/(N-.1),.0116*(N-.1)/P),t.nearShading.value=1,T.refresh(n,b,M,M.performance==="fine"?.95:.82,!0,S),v.overrideMaterial=r,i.setRenderTarget(u),i.clear(),i.render(v,n),i.setRenderTarget(null),v.overrideMaterial=null}let _=0,f=!0;function m(v,T,y,b,M,x){g(v,T,y,b,M,x);let S=y.d>915?1208:y.d>432?631:y.d>208?306:y.d>98?182:y.d>46?104:y.d>16?58:34;return S>1150?o.set(3,0,5):(o.set(y.x,y.y,Math.max(0,y.z*.73)),y.d<85&&o.lerp(b,.37)),!f&&_===S&&a.distanceTo(o)<S*.223||!x&&_>0?!1:(f=!1,_=S,a.copy(o),n.left=n.bottom=-S,n.top=n.right=S,n.near=1,n.far=S*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,S*2/(e*(n.far-n.near))),T.refresh(n,b,M,S>916?.63:.88,!0),v.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(v,n),i.setRenderTarget(null),v.overrideMaterial=null,!0)}return{update:m,redo(){f=h=!0}}}var Xi=i=>Nt(i.x,i.y,i.z);function ku(i,e,t,n){let{renderer:s,soft:r,light:a}=gx(i),o=matchMedia("(pointer:coarse)").matches,l=new zt(_o,1,1,11270);l.up.set(0,0,1);let c=new Un(-1,1,1,-1,1,12500);c.up.set(0,0,1);let u=l,p=new ii,d=wu(t.lamps);p.add(d.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,grounded:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},g={optics:{value:new nt},daylight:{value:Cu()},daylightReady:{value:0},paneWeight:{value:0},panePlane:{value:new gt},paneMap:{value:null},paneProjection:{value:new et},refPlane:{value:new gt(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new et},sun:{value:Nt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:Nt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:Ou()},depth0:{value:null},shadow0:{value:new et},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new et},biasLocal:{value:Nt()},kernel:{value:new nt(1,0)},bias0:{value:new nt},irradiance:{value:d.tex}},_=Au(t.extras||[],g),f=Tu(s,g,Kl,jl,o||r||a),m=xx(g),v=Nu(s,p,g,t.mirrors||[],d),T=s.capabilities.maxTextureSize,y=vx(s,Math.min(T,r||o?2048:4096),g),b=Bu(s,g),M=new qt(new ri(28e3,28e3),m.paper);for(let U of["dye","recipe"])M.geometry.setAttribute(U,new Bt(new Uint8Array(16),4));M.position.z=-9.74,M.renderOrder=100,p.add(M);let x=new go(p,e,m,U=>{U!=="city"&&y.redo(),f.invalidate(),We(!1)},n.packet,o||r||a?56*1024*1024:void 0);x.take(t);let S=bu(x),N=vu(x,h),P=Nt(1e6,1e6,0),w={...Cs,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:_o,ortho:!1},R=1,D=1,E=!1,z=0,B=null,O=!0,I=0,A=0,H=0,W=0,Q=[],ae,K,$=!1,X=r?.54:a?.88:1,re=0,q=0,te,Pe=new nr,ye=new nt,Ae=new mn,Be=(U=w)=>{let J=Math.cos(U.tilt);return Nt(-Math.sin(U.az)*J,Math.cos(U.az)*J,-Math.sin(U.tilt))},Ie=(U=w)=>Xi(U).addScaledVector(Be(U),-U.d);function Ce(U){let J=U.ortho?ft(U.fov,2,178):ft(U.fov,3.2,137);u=U.ortho?c:l;let ne=Xi(U),G=U.d;if(u.position.copy(Ie(U)),u.lookAt(ne),U.roll&&u.rotateZ(U.roll),U.ortho){let ce=G*Math.tan(Ai(J)*.5);u.left=-ce*R/D,u.right=-u.left,u.top=ce,u.bottom=-ce,u.near=.01}else{u.fov=J,u.aspect=R/D;let ce=Math.max(0,(u.position.z-88)*.213);u.near=ft(Math.max(ce,62e-5*G),Math.min(.083,G*.065),G*.23),u.near=Math.max(.012,Math.min(395,u.near))}if(u.near=Math.max(u.near,Math.min(G*.39,U.clip||0)),u.far=Math.max(U.ortho?11500:7950,G+4100),u.updateProjectionMatrix(),!U.ortho&&(U.sy||U.sx)){let ce=u.projectionMatrix.elements;ce[8]=U.sx*D/R,ce[9]=U.sy,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}u.updateMatrixWorld(!0)}function Qe(){let U=R/D<.97,J={...Cs,x:24,y:7,z:8,az:.565,tilt:U?1.038:.875,d:2180,fov:_o,ortho:!1};for(let ne=0;ne<6;++ne){Ce(J);let G=2,ce=-2,me=2,le=-2,Me=Nt();for(let qe of x.fit)Me.copy(qe).project(u),G=Math.min(G,Me.x),ce=Math.max(ce,Me.x),me=Math.min(me,Me.y),le=Math.max(le,Me.y);let Te=Math.tan(Ai(u.fov)/2)*J.d,ge=(ce+G)*.5*Te*u.aspect,Le=((le+me)*.5+(U?.034:.002))*Te/Math.sin(J.tilt);J.x+=Math.cos(J.az)*ge-Math.sin(J.az)*Le,J.y+=Math.sin(J.az)*ge+Math.cos(J.az)*Le,J.d*=Math.max((ce-G)/(U?1.817:1.67),(le-me)/(U?1.39:1.814))}return J}function We(U=!1){b.stop(),U&&(O=!1,q++,$=!0,A=performance.now()+126,n.changing?.()),!z&&E&&(z=requestAnimationFrame(Xe))}function Xe(U){if(z=0,!E)return;if(B){let Ge=ft((U-B.start)/B.ms,0,1),dt=Ge*Ge*(3-2*Ge);for(let lt of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])w[lt]=Ss.lerp(B.a[lt],B.b[lt],dt);w.d=Math.exp(Ss.lerp(Math.log(B.a.d),Math.log(B.b.d),dt)),Ge>=1?(Object.assign(w,B.b),B=null):We()}let J=n.before?.()||!1;h.grounded&&(w.z+=N.smooth(U),N.easing&&We()),J&&We(!0);let ne=!!(B||J||h.grounded&&N.easing||$||A>U);$=!1,ne&&!B&&(clearTimeout(I),I=setTimeout(()=>We(!1),148));let G=h.performance==="fine",ce=h.performance==="fast";if(ne&&W&&U-H>0){let Ge=U-H;re=ft(re+(Ge>50?-4:Ge>39?-1:Ge<25?1:0),-9,22),re<=-9&&(X=r?.39:X>.91?.85:X>.747?.711:.599,re=0),re>=22&&(X=r?.54:X<.703?.711:X<.827?.85:1,re=0)}W=ne?U:0,H=U,Ce(w);let me=u.position,le=h.grounded||me.z<103&&w.tilt<.567;h.land=!h.isolate&&(h.city||le);let Me=ne?X<.67||ce?.19:r||a||h.inside?.239:.311:ce?.55:G?1:.948,Te=g.paper.value;h.night?Te.set(.08,.129,.184):h.clay?Te.set(.908,.926,.922):Te.set(.891,.919,.917),h.land&&Te.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),g.quality.value=Me,g.night.value=+h.night,g.clay.value=+h.clay,g.cut.value=h.cut,he();let ge=h.gold&&!h.clay&&!h.night;g.gold.value=+ge;let Le=Ai(h.sunAz),qe=Ai(ge?h.lowEl:h.sunEl);g.sun.value.set(Math.cos(qe)*Math.cos(Le),Math.cos(qe)*Math.sin(Le),Math.sin(qe)),ge&&Te.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),_.update(me,w,h),g.outside.value=h.land?1:0,M.visible=!1,d.lights.visible=!1,(!ne||x.loaded.size===1||h.grounded&&P.distanceToSquared(me)>225)&&(h.grounded&&P.copy(me),x.request(w,u,h,h.land)),!K&&(h.land||w.d<380)&&!ne&&!ce&&(K=Pu(Math.min(T,r||o?1024:4096)).then(Ge=>{g.daylight.value.dispose(),g.daylight.value=Ge,g.daylightReady.value=1,v.invalidate(),We()}).catch(Ge=>console.warn("\u5929\u5149\u8D34\u56FE\u4E0D\u53EF\u7528",String(Ge)))),!ae&&(w.d<630||G)&&!ne&&!ce&&(ae=zu(o||r?512:1024).then(Ge=>{g.tiles.value.dispose(),g.tiles.value=Ge,g.textures.value=1,We()}).catch(Ge=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String(Ge)))),!ne&&!te&&x.loaded.has("leaves")&&x.loaded.has("plants")&&(te=Su(s,x,g,o||r)),y.update(p,x,w,me,h,!ne)&&v.invalidate(),f.update(p,x,me,h,!ne&&!r&&(!o||G)&&(!a||G)),x.refresh(u,me,h,Me),v.update(u,x,h,R,D,!ne&&!ce&&(!r||G))&&x.refresh(u,me,h,Me),M.visible=!h.land,d.lights.visible=h.night&&!h.isolate&&h.cut>81;let vt=ne?Math.min(1.05,devicePixelRatio||1)*X:Math.min(G?2:1.66,Math.max(r||ce?1:1.177,devicePixelRatio||1)),Ot=Math.min(vt,Math.sqrt((ne?r?546e3:a?124e4:185e4:r?186e4:G?574e4:ce?202e4:336e4)/(R*D))),Cn=Math.max(2,Math.round(R*Ot)),Pn=Math.max(2,Math.round(D*Ot)),Et=Math.round(R*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(R*D)))),k=Math.round(D*Et/R);(i.width!==Et||i.height!==k)&&s.setSize(Et,k,!1),d.scale.value=Pn*1.2;let de=!ne&&!r&&!ce?Math.min(s.capabilities.maxSamples,4):0,xe=ne||x.running||ce||r||o&&!G?1:G?o?5:9:5,Ve=b.apply(p,u,Cn,Pn,de,xe,w.d<148||h.inside||me.z<41,x.skippedTrees);if(n.display(w,u,h,R,D,{...Ve,id:q,busy:ne,soft:r,light:a,detail:x.loaded.size,eye:me}),!ne&&!x.running){let Ge=Q;Q=[];for(let dt of Ge)dt();n.settled?.()}}function ct(){let U=i.clientWidth,J=i.clientHeight;!U||!J||!E||U===R&&J===D||(R=U,D=J,O&&!B&&Object.assign(w,Qe()),Ce(w),We())}function $e(U){E=U,U?(ct(),We()):(b.stop(),B=null,clearTimeout(I),cancelAnimationFrame(z),z=0)}i.addEventListener("webglcontextrestored",()=>{v.invalidate(),y.redo(),f.invalidate(),We()}),new ResizeObserver(ct).observe(i);function St(U){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(J=>J in U&&h[J]!==U[J])&&y.redo(),Object.keys(U).some(J=>J!=="hover"&&J!=="names"&&J!=="tint")&&(q++,n.changing?.()),"walk"in U&&(!U.walk||!("grounded"in U))&&(h.grounded=!1),Object.assign(h,U),We()}let xt=()=>{B=null,O=!1};function wt(U,J=!1,ne=567){xt(),Ue=null;let G={...w,...U};h.grounded&&(G.ortho=!1,J=!0,N.clear(),N.reset(Ie(G))),G.az=w.az+Math.atan2(Math.sin(G.az-w.az),Math.cos(G.az-w.az)),G.d=ft(G.d,En,Wi),G.tilt=ft(G.tilt,-zn,zn),q++,n.changing?.(),A=0,$=!1,J||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(w,G),Ce(w),We()):(G.ortho!==w.ortho&&(w.ortho=G.ortho),B={start:performance.now(),a:{...w},b:G,ms:ne},We())}function Z(U,J,ne=!1){if(St({key:U||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!U||U==="overview"){wt(Qe(),ne),O=!0;return}let[G,ce,me]=J.xy,le=x.sites.get(U),Me=le?le.getSize(Nt()).length()*.5:45,Te=le?Math.max(.52,me*.392):Math.min(6,Math.max(1,me*.593)),ge=ft(Me*3.35/Math.max(.367,Math.min(1,R/D)),44,845),Le={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[U]??.603;wt({...Cs,x:G,y:ce,z:Te,d:ge,az:Le,tilt:le?.49:.477,fov:_o,ortho:!1},ne)}function tt(U,J=!1,ne=!0){let G=U,ce=Nt(...G.eye),me=Nt(...G.direction||G.dir).normalize(),Me=Math.hypot(me.x,me.y)<1e-5&&G.up?Math.atan2(G.up[0]*me.z,-G.up[1]*me.z):Math.atan2(-me.x,me.y),Te=ft(Math.asin(ft(-me.z,-1,1)),-zn,zn),ge=Math.min(R/D,G.ratio||1.5625),Le=G.target?Nt(...G.target):Xi(w),qe=ft(ce.distanceTo(Le),En,Wi),vt=G.ortho>0?Ql(2*Math.atan(G.ortho/(2*ge*qe))):ft(Ql(2*Math.atan(18/Math.max(6,G.focal||G.lens)/Math.max(Math.min(.94,12.08/Math.max(6,G.focal||G.lens)),ge))),13,136),dn=ce.clone().addScaledVector(me,qe),[Ot,Cn]=G.shift||[0,0],Et={roll:G.up?Math.asin(ft(-Math.cos(Me)*G.up[0]-Math.sin(Me)*G.up[1],-1,1)):0,sx:2*ge*Ot,sy:2*ge*Cn,clip:G.near||0},k=+G.id;St({hover:"",key:G.site,inside:J,sunAz:G.sun?.[0]??-103,sunEl:G.sun?.[2]??37.79,lowEl:G.sun?.[3]??12.3,gold:!!G.sun?.[1],recital:k>=291&&k<=293,walk:!G.ortho&&qe>1.51&&(J||ce.z<5.7),isolate:!1,cut:165,era:[185,479,480,500].includes(k)?185:[323,324].includes(k)?323:[38,100].includes(k)?k:0,train:[223,224,225].includes(k),roof:[201,205,207].includes(k)?1:0,tint:!1,focal:!1}),wt({...dn,...Et,d:qe,az:Me,tilt:Te,fov:vt,ortho:G.ortho>0},ne,617)}function it(U=R/2,J=D/2,ne="any"){Ce(w),ye.set(U*2/R-1,1-J*2/D),Pe.setFromCamera(ye,u);let G=u.isOrthographicCamera?1:Math.max(.001,Pe.ray.direction.dot(Be()));Pe.near=u.near/G,Pe.far=u.far/G;let ce,me=1/0,le=[],Me=Nt(),Te=Pe.ray.origin;for(let Le of x.meshes){let qe=Le.userData;if(!Le.visible||qe.l==="city"||qe.glass&&ne!=="site")continue;let vt=Le.geometry.boundingBox;qe.move?le.push([0,Le]):Pe.ray.intersectsBox(vt)&&(vt.clampPoint(Te,Me),le.push([Me.distanceTo(Te),Le]))}if(ne!=="site"&&w.d<=149)for(let Le of x.batches){if(!Le.pickable||!Pe.ray.intersectsBox(Le.cull))continue;Le.cull.clampPoint(Te,Me);let qe=Me.distanceTo(Te);for(let vt of Le.slots)vt?.visible&&le.push([qe,vt])}le.sort((Le,qe)=>Le[0]-qe[0]);let ge=[];for(let[Le,qe]of le){if(Le>=me)break;Pe.far=me,ge.length=0,qe.raycast(Pe,ge);for(let vt of ge)vt.distance>=me||vt.point.z>h.cut+.001||(ce=vt,me=vt.distance)}if(ce)return{p:ce.point,key:ce.object.userData.k||"",object:ce.object.name};if(ne==="plane"){let Le=Ae.setFromNormalAndCoplanarPoint(Be(),Xi(w));return{p:Pe.ray.intersectPlane(Le,Nt())||Xi(w),key:""}}return null}function mt(U,J){return it(U,J,"site")?.key||""}function be(U){U.d=ft(U.d,En,Wi),U.tilt=ft(U.tilt,-zn,zn),U.az=Math.atan2(Math.sin(U.az),Math.cos(U.az));let J=Ie(U),ne=.104;for(let ce of["20","21","88"]){let me=x.sites.get(ce);me&&J.x>me.min.x-2&&J.x<me.max.x+2&&J.y>me.min.y-2&&J.y<me.max.y+2&&(ne=Math.min(ne,me.min.z+.106))}J.x>210&&J.x<311&&J.y<-331&&J.y>-401&&(ne=-.646),J.z<ne&&(U.z+=ne-J.z),h.walk||(U.z=ft(U.z,-8,Math.max(166,.135*U.d))),Ie(U).z<ne&&(U.tilt=Math.asin(ft((ne-U.z)/U.d,-.999995,.999995)));let G=Math.max(1350,U.d*.74);return h.walk||(U.x=ft(U.x,-G,G),U.y=ft(U.y,-G,G)),U}let _t,Ue;function He(U,J=R/2,ne=D/2){xt();let G=w,ce=performance.now(),me=Be(),le=Ie(),Me=!h.walk&&!G.ortho&&G.d<En+1e-5;if(h.grounded||h.walk&&(U<=1||G.fov<91)||Me&&(U<1||G.fov<12.9999)){let Et=ft(G.fov*U,Me?3.2:Math.min(G.fov,13),Me&&U>1?13:h.grounded?98:136);if(Math.abs(Et-G.fov)<1e-5)return;Ce(G),ye.set(2*J/R-1,1-2*ne/D),Pe.setFromCamera(ye,u);let k=Pe.ray.direction,de=Math.tan(Ai(Et)*.5),xe=(ye.x*R/D+G.sx)*de,Ve=(ye.y+G.sy)*de,Ge=Math.cos(G.roll),dt=Math.sin(G.roll),lt=xe*Ge-Ve*dt,st=xe*dt+Ve*Ge,Gt=k.z*Math.sqrt((1+lt*lt+st*st)/(1+st*st)),yn=Math.atan(st)-Math.asin(ft(Gt,-1,1)),Yn=Math.atan2(-k.x,k.y)+Math.atan2(lt,Math.cos(yn)+st*Math.sin(yn));Math.abs(G.tilt)<1.519&&Math.abs(yn)<=zn&&(G.az=Yn,G.tilt=yn),G.fov=Et,Object.assign(G,le.addScaledVector(Be(),G.d)),We(!0);return}h.walk&&St({walk:!1,inside:!1});let Te=h.inside?le.clone():null;if(!Ue||!_t||ce-_t>487||Math.hypot(Ue.x-J,Ue.y-ne)>6){let Et=it(J,ne,"plane").p;if(!G.ortho&&G.d<2.7){let k=Et.clone().sub(le);k.dot(me)>G.d*2.62&&Et.copy(le).addScaledVector(k,G.d/k.dot(me))}Ue={x:J,y:ne,p:Et,sign:Math.sign(U-1)}}_t=ce;let Le=Ue.p,qe=Le.clone().sub(le).dot(me),vt=h.inside?Math.max(G.d*1.24,.6):Math.max(G.d*2.6,38),dn=G.ortho?G.d:qe>.025?ft(qe,En,vt):G.d,Ot=ft(dn*U,En,Wi),Cn=Ot/dn,Pn=Le.clone().sub(le).addScaledVector(me,-qe);if(G.ortho)Object.assign(G,Xi(G).addScaledVector(Pn,1-Cn),{d:Ot});else{let Et=le.addScaledVector(me,dn).addScaledVector(Pn,qe>.025?(dn-Ot)/qe:1-Cn),k=Ot;if(Et.z<-6&&me.z<-.05){let de=Math.min(Ot-En,(Et.z+6)/me.z);Et.addScaledVector(me,-de),k-=de}if(Et.z>151&&me.z>.05){let de=Math.min(Ot-En,(Et.z-151)/me.z);Et.addScaledVector(me,-de),k-=de}Object.assign(G,Et,{d:k})}G.d>128&&!h.walk&&(h.inside=!1),Te&&S(G,h,Te,Ie(),!1,!0),be(G),We(!0)}function F(U=R/2,J=D/2){let ne=it(U,J);if(!ne)return null;if(h.grounded)return He(.61,U,J),ne;let G=ne.p,ce=Ie(),me=G.clone().sub(ce),le=Math.max(.001,me.length());me.divideScalar(le);let Me=Math.asin(ft(-me.z,-1,1)),Te=Math.atan2(-me.x,me.y),ge=ft((w.ortho?w.d:le)*.48,En,Wi),Le=be({...w,...Cs,x:G.x,y:G.y,z:G.z,az:Te,tilt:Me,d:ge,ortho:!1});!h.walk&&Le.d<3.2&&(Le.fov=Math.min(58,Le.fov)),!w.ortho&&le*.48<En&&(Le.fov=Math.max(3.2,Ql(2*Math.atan(Math.tan(Ai(w.fov)*.5)*le*.48/En))));let qe=h.focal?{fx:G.x,fy:G.y,fz:G.z}:{};return St({walk:!1,hover:"",...qe}),wt(Le,!1,407),ne}function C(U,J,ne=!1){xt(),Ue=null;let G=w,ce=h.inside&&!h.walk?Ie():null;if(h.grounded&&ne){let me=Math.hypot(U,J);me>0&&ie(-U/me,J/me,0,Math.min(.9,3.8*me/D));return}if(ne){let me=Math.cos(G.roll)*U+Math.sin(G.roll)*J;J=-Math.sin(G.roll)*U+Math.cos(G.roll)*J,U=me;let le=2*Math.tan(Ai(G.fov)*.5)*Math.min(G.d,h.walk?6:Wi)/D,Me=Math.cos(G.az),Te=Math.sin(G.az),ge=Math.sin(G.tilt);G.x+=(-U*Me-J*ge*Te)*le,G.y+=(-U*Te+J*ge*Me)*le,G.z+=Math.cos(G.tilt)*J*le}else{let me=Ie(),le=h.walk?Ai(G.fov)*.98/D:Math.PI*1.39/Math.max(620,R);G.az+=U*le,G.tilt=ft(G.tilt-J*le,-zn,zn),h.walk&&Object.assign(G,me.addScaledVector(Be(),G.d))}ce&&S(G,h,ce,Ie(),!ne),h.grounded||be(G),We(!0)}function ie(U,J,ne,G=1){xt(),Ue=null;let ce=w,me=Math.cos(ce.az),le=Math.sin(ce.az);if(h.grounded){if(!U&&!J)return;let Te=N.move(Ie(ce),me*U-le*J,le*U+me*J,G);Object.assign(ce,Nt(Te.x,Te.y,Te.z).addScaledVector(Be(),ce.d)),We(!0);return}let Me=(ce.d<1.51?ft(ce.d*.91,.072,1.46):ft(ce.d*.556,2.21,773))*G;if(ce.x+=Me*(me*U-le*J),ce.y+=Me*(le*U+me*J),ce.z+=Me*ne,be(ce),h.walk){let Te=Ie(ce);if(ne&&ce.tilt>.15&&(ce.z<-7.99||ce.z>Math.max(166,.135*ce.d))){let Le=ft(ce.z,-7.99,Math.max(166,.135*ce.d));ce.d=ft((Te.z-Le)/Math.sin(ce.tilt),En,Wi),Object.assign(ce,Te.clone().addScaledVector(Be(ce),ce.d))}let ge=Math.max(1700,1.36*ce.d,Math.abs(Te.z)*1.8);ce.x+=ft(Te.x,-ge,ge)-Te.x,ce.y+=ft(Te.y,-ge,ge)-Te.y}We(!0)}function ve(U,J=w.tilt){xt(),Ue=null;let ne=Ie();w.az=U,w.tilt=ft(J,-zn,zn),Object.assign(w,ne.addScaledVector(Be(),w.d)),We(!0)}async function ue(U,J){xt();let ne=q,G=()=>E&&ne===q&&J(),{eye:ce,az:me,tilt:le,inside:Me,key:Te}=U,ge=await N.land(ce,{...U.options,inside:Me||U.raised||U.surface&&ce.z>hn+2.65,key:Te,isolate:!1,cut:165,train:!1,era:U.era||0,radius:U.radius??Wl(Me)},G);if(!G())return"cancel";if(!ge||U.surface&&Math.abs(ge.z-ce.z)>.58)return"blocked";let Le={...Cs,d:6,az:me,tilt:le,fov:U.fov||65,ortho:!1},qe=Nt(ge.x,ge.y,ge.z).addScaledVector(Be(Le),Le.d);return St({...U.options,key:Te,hover:"",walk:!0,grounded:!0,inside:Me,isolate:!1,tint:!1,cut:165,roof:0,train:!1,era:U.era||0,recital:!1,focal:!1}),wt({...Le,...qe},!0),"ok"}function Se(U,J){let ne=it(U,J);if(!ne)return null;let G=ne.p.clone();return G.z+=hn,{eye:G,key:ne.key||h.key}}function we(U){xt(),Ue=null,U&&(w.ortho=!1),St({walk:U,hover:""}),We()}function fe(U=R/2,J=D/2){let ne=it(U,J);if(!ne)return;let G=ne.p.clone();G.z+=1.64;let ce=w,me={...ce,...Cs,d:6,tilt:.026,fov:65,ortho:!1},le=G.addScaledVector(Be(me),me.d);return St({walk:!0,hover:"",focal:!1}),wt({...me,...le},!1,410),ne}function he(){let U=g.optics.value;if(U.set(0,0),!h.focal||h.clay||h.cut<90)return U;let J=Nt(h.fx,h.fy,h.fz).applyMatrix4(u.matrixWorldInverse),ne=-J.z;return!Number.isFinite(ne)||ne<Math.max(u.near,.024)||ne>u.far||(J.applyMatrix4(u.projectionMatrix),Math.max(Math.abs(J.x),Math.abs(J.y))>1.26)||U.set(ne,Math.min(1,R/D)*ft(h.strength,1,100)*198e-6),U}function _e(U,J){if(h.clay||h.cut<90)return null;let ne=it(U,J,"optical");return ne?(St({focal:!0,fx:ne.p.x,fy:ne.p.y,fz:ne.p.z}),he().x):null}function V(){return Ce(w),{meters:h.grounded?N.meters:0,eye:u.position.toArray(),target:Xi(w).toArray(),up:Nt().setFromMatrixColumn(u.matrixWorld,1).toArray(),optics:he().toArray(),fov:w.fov,shift:[w.sx*D/R*.5,w.sy*D/R*.5],ortho:w.ortho?2*u.right:0,near:u.near,width:R,height:D,mode:{...h},cursor:{...w,az:Math.atan2(Math.sin(w.az),Math.cos(w.az))}}}function pe(){return new Promise(U=>{Q.push(U),We()})}return{samples:b.status,enable:$e,style:St,request:We,fly:wt,locate:Z,shoot:tt,cursor:w,mode:h,pick:mt,hit:it,focus:F,move:ie,walk:we,ground:fe,zoom:He,drag:C,frame:V,idle:pe,resize:ct,cancel:xt,pedestrian:ue,groundHit:Se,aimAt:ve,eyeOf:Ie,trail:N,aperture:_e,pinRoute:U=>x.pinRoute(U),valid:U=>x.sites.has(U),isBusy:()=>!!B||x.running||$||A>performance.now()}}function Vu(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,l=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),c,u="",p=!1,d,h,g,_=i.parentElement.querySelector("#spNames");function f(I,A,H){i.addEventListener(I,A,H),_.addEventListener(I,A,H)}function m(){let I=e.engine();clearTimeout(d),s.hidden=!0,i.classList.remove("sp-point"),I?.mode.hover&&I.style({hover:""})}function v(){clearTimeout(h),g=null,a.clear(),o.clear(),D(),m(),i.classList.remove("sp-drag")}let T=0;function y(I){let A=performance.now();return I.timeStamp>0&&I.timeStamp<=A+1?I.timeStamp:A}function b(){return M(performance.now())}function M(I){if(!o.size&&!w&&!R||document.hidden||!e.isActive())return!1;let A=Math.max(0,I-T)*.001;T=Math.max(I,T);let H=e.engine().mode.grounded,W=+o.has("KeyD")-o.has("KeyA")+(H?w:0),Q=+o.has("KeyW")-o.has("KeyS")+(H?R:0),ae=H?0:+o.has("KeyE")-o.has("KeyQ");if(!W&&!Q&&!ae)return!1;let $=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(W,Q,ae,A*$/Math.max(1,Math.hypot(W,Q,ae))),!0}let x=i.parentElement.querySelector("#spPad"),S=x.querySelector(".sp-thumbstick"),N=null,P,w=0,R=0;function D(){N=null,w=R=0,P=null,x.classList.remove("sp-held"),S.style.transform=""}function E(I){let A=y(I);o.size||w||R?M(A):T=A;let H=(I.clientX-P.x)/P.r,W=(I.clientY-P.y)/P.r,Q=Math.hypot(H,W),K=Math.max(0,Math.min(1,(Q-.115)/.885))/(Q||1);w=H*K,R=-W*K,S.style.transform="translate("+w*P.r*.77+"px,"+-R*P.r*.77+"px)",e.engine().request()}x.addEventListener("pointerdown",I=>{if(N!==null||I.button!==0||!e.isActive()||!e.engine().mode.grounded)return;I.preventDefault();let A=x.getBoundingClientRect();P={x:A.left+A.width/2,y:A.top+A.height/2,r:A.width*.347},N=I.pointerId,x.setPointerCapture(N),i.focus({preventScroll:!0}),e.contact(),x.classList.add("sp-held"),E(I)}),x.addEventListener("pointermove",I=>{I.pointerId===N&&E(I)});for(let I of["lostpointercapture","pointerup","pointercancel"])x.addEventListener(I,A=>{A.pointerId===N&&(I==="pointerup"&&M(y(A)),D())});x.addEventListener("click",I=>{let A=I.target.closest("[data-heading]");if(!A||I.detail!==0||!e.engine()?.mode.grounded)return;let[H,W]=A.dataset.heading.split(",").map(Number);e.engine().move(H,W,0,.27)});function z(){let[I,A]=a.values();return A?[(I[0]+A[0])/2,(I[1]+A[1])/2,Math.hypot(I[0]-A[0],I[1]-A[1])]:[...I,0]}function B(I){let A=e.engine();if(!A||!e.isActive()||a.size||!e.hover()||A.isBusy()){m();return}if(A.mode.walk||A.cursor.d<35){m();return}let H=A.pick(...I);if(!r[H]){m();return}s.textContent=r[H].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(I[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,I[1]-40)+"px",i.classList.add("sp-point"),A.mode.hover!==H&&A.style({hover:H})}f("contextmenu",I=>I.preventDefault()),f("pointerdown",I=>{e.engine()&&(i.focus({preventScroll:!0}),m(),e.contact(),(I.button===0||I.button===1||I.button===2)&&i.setPointerCapture(I.pointerId),a.size?(p=!0,clearTimeout(h),g=null):(c=t(i,I),p=I.button!==0,u=I.target.closest(".sp-label")?.dataset.place||""),a.set(I.pointerId,t(i,I)))}),i.addEventListener("pointermove",I=>{let A=e.engine();if(!A)return;if(!a.has(I.pointerId)){if(I.pointerType==="touch"||a.size)return;let Q=t(i,I);clearTimeout(d),d=setTimeout(()=>B(Q),126);return}let H=z();a.set(I.pointerId,t(i,I));let W=z();!p&&Math.hypot(W[0]-c[0],W[1]-c[1])<4||(clearTimeout(h),g=null,p=!0,i.classList.add("sp-drag"),(!A.mode.grounded||a.size===1)&&A.drag(W[0]-H[0],W[1]-H[1],a.size>1||I.shiftKey||!!(I.buttons&6)),H[2]>0&&W[2]>0&&A.zoom(n(H[2]/W[2],.47,2.12),H[0],H[1]))});function O(I){if(!(!a.delete(I.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!p&&I.type==="pointerup")){let[A,H]=c,W=performance.now();if(u){let Q=u;u="",e.place(Q);return}if(e.special(A,H))return;if(g&&W-g.then<=318&&Math.hypot(A-g.x,H-g.y)<17){clearTimeout(h),g=null,e.focus(A,H);return}clearTimeout(h),g={x:A,y:H,then:W},h=setTimeout(()=>{if(e.isActive()){if(!a.size&&!e.engine().mode.grounded){let Q=e.engine().pick(A,H);Q&&e.choose(Q)}g=null}},291)}}for(let I of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(I,O);return i.addEventListener("pointerleave",m),f("wheel",I=>{let A=e.engine();if(!A||I.metaKey)return;I.preventDefault(),m(),clearTimeout(h),g=null;let H=I.deltaMode===1?.045:I.deltaMode===2?.319:I.ctrlKey?.0091:.00199;A.zoom(Math.exp(n(I.deltaY*H,-.392,.392)),...t(i,I))},{passive:!1}),i.addEventListener("keydown",I=>{let A=e.engine();if(!A||I.ctrlKey||I.altKey||I.metaKey||I.isComposing)return;let H={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(l.has(I.code)){o.has(I.code)||(o.size||w||R?M(y(I)):T=y(I),o.add(I.code),A.request()),I.key!=="Shift"&&I.preventDefault();return}if(H[I.key])A.drag(...H[I.key],I.shiftKey);else if(I.key==="Home")e.home();else if(["+","="].includes(I.key))A.zoom(.776);else if(I.key==="-")A.zoom(1.289);else if(I.key==="Enter"){let W=i.clientWidth/2,Q=i.clientHeight/2;!e.special(W,Q)&&!e.door()&&e.focus(W,Q)}else return;I.preventDefault()}),window.addEventListener("keyup",I=>{o.has(I.code)&&(M(y(I)),o.delete(I.code))}),window.addEventListener("blur",v),window.addEventListener("pagehide",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()}),i.addEventListener("blur",()=>{o.clear(),D()}),{step:b,reset:v,resetHover:m}}var Ps=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),Mo=i=>String(i).padStart(3,"0"),qi=i=>globalThis.CAMPUS?.files?.["thumb/"+Mo(i)+".jpg"]||"\u5BFC\u89C8\u8D44\u6E90/thumb/"+Mo(i)+".jpg",Gu=[["\u5B81\u8FDC\u9986","\u540C\u4E00\u673A\u4F4D\u4E0B\u7684\u4E24\u4EE3\u9662\u540D\u5B57\u724C",[[500,"AUTO \u65E7\u724C"],[499,"CAEE \u65B0\u724C"]]],["\u53CB\u56ED","9\u201310 \u53F7\u697C\u95F4\u7684\u4E24\u7EC4\u540C\u4F4D\u5BF9\u7167",[[323,"2025 \u82B1\u56ED"],[394,"2026 \u5C0F\u56ED"],[324,"2025 \u4FEF\u77B0"],[391,"2026 \u4FEF\u77B0"]]],["\u79CB\u8C37\u82D1","\u4ECE\u4FEE\u7F2E\u524D\u7684\u5357\u7ACB\u9762\u8D70\u5230\u4ECA\u5929\u7684\u62F1\u5ECA",[[38,"\u4FEE\u7F2E\u524D"],[336,"\u4FEE\u7F2E\u540E"],[337,"\u56DE\u671B"],[338,"\u65B0\u697C\u68AF"],[339,"\u53F0\u9636"],[340,"\u62F1\u5238"],[341,"\u65B0\u65E7\u98DF\u5802"]]],["\u78C1\u6D6E\u8BD5\u9A8C\u7EBF","2020 \u5E74\u6837\u8F66\u8BD5\u8DD1\u7684\u5386\u53F2\u793A\u610F",[[223,"\u8BD5\u8DD1\u8BB0\u5FC6"],[224,"\u8BD5\u9A8C\u7EBF"],[225,"\u6837\u8F66\u7AEF\u90E8"]]]];function Hu(i,e,t,n,s,r,{findPlaces:a,foundName:o}){let l=e.places,c=e.views,u=new Set(e.routes.find(X=>X.id==="inside").views),p=new Set(e.routes.find(X=>X.id==="blue").views),d=[26,523,144,519,414,529,520,517,433,527,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],h=[...new Set([...d,...e.routes[0].views])].filter(X=>c[X]),g=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(X=>e.routes.find(re=>re.id===X)).filter(Boolean),_=Object.values(c),f=_.map(X=>X.id),m={name:"\u65F6\u5149\u5BF9\u6BD4",id:"history",views:Gu.flatMap(X=>X[2].map(([re])=>re)).filter(X=>c[X])},v=[{name:"\u63A8\u8350",id:"top",views:h},m,...g,{name:"\u5168\u90E8",id:"all",views:f}],y=Object.values(l).map(X=>({p:X,t:Ps([X.name,X.tag,X.alias,X.reg].join(" ")),n:Ps(X.name)})),b=_.map(X=>({v:X,t:Ps(X.title),n:Ps(l[X.site]?.name),k:Ps(l[X.site]?.alias)})),M=document.createElement("dialog");M.id="spViews",M.setAttribute("aria-labelledby","spViewTitle"),M.innerHTML=`
    <div class="sp-view-head">
      <div><p class="sp-eyebrow">\u4E09\u7EF4\u6C99\u76D8</p><h2 id="spViewTitle">\u9009\u62E9\u89C6\u89D2</h2></div>
      <label class="sp-find">${n("search")}<input type="search" placeholder="\u5730\u70B9\u3001\u62FC\u97F3\u3001\u7528\u9014\u6216\u7F16\u53F7" aria-label="\u641C\u7D22\u5730\u70B9\u3001\u573A\u666F\u6216\u673A\u4F4D\u7F16\u53F7" autocomplete="off" spellcheck="false" maxlength="54"></label>
      <button type="button" class="icon" data-popup="cancel" title="\u5173\u95ED" aria-label="\u5173\u95ED\u89C6\u89D2\u5217\u8868">${n("x")}</button>
    </div>
    <div id="spCategories" role="group" aria-label="\u89C6\u89D2\u5206\u7C7B"></div>
    <div class="sp-sums"><span id="spTotal" role="status"></span><span>\u9009\u4E2D\u540E\u53EF\u81EA\u7531\u8F6C\u52A8\u3001\u7F29\u653E</span></div>
    <div id="spScroll" tabindex="0" role="region" aria-label="\u53EF\u8FDB\u5165\u7684\u573A\u666F">
      <div id="spSpots"></div><div id="spThumbs"></div>
      <div id="spMoreWrap"><button type="button" class="action secondary" data-popup="more">\u66F4\u591A\u89C6\u89D2 ${n("down")}</button></div>
    </div>`,i.append(M);let x=X=>M.querySelector(X),S=x("input"),N=x("#spCategories"),P=x("#spSpots"),w=x("#spThumbs"),R=x("#spMoreWrap"),D=x("#spScroll"),E=[],z,B=[],O=0,I=0;function A(X,re){let q=c[X],te=re||(X>=529&&X<=536?"\u7B79\u5EFA\u65B9\u6848":X===38?"\u4FEE\u7F2E\u524D":X===100?"\u4E34\u65F6\u5C55\u9648":p.has(X)?"\u66AE\u8272":u.has(X)?"\u5BA4\u5185":q.sun?.[1]?"\u659C\u9633":q.ortho?"\u9E1F\u77B0":"");return`<button type="button" class="sp-thumb" data-view="${X}"${X===I?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${qi(X)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${Mo(X)}</span>${te?'<span class="sp-vtype">'+te+"</span>":""}</span>
       <span class="sp-vtitle">${t(q.title)}</span>
      </button>`}function H(){w.innerHTML=Gu.map(([X,re,q])=>`<section class="sp-period">
      <div><h3>${t(X)}</h3><p>${t(re)}</p></div>
      ${q.filter(([te])=>c[te]).map(([te,Pe])=>A(te,Pe)).join("")}</section>`).join(""),R.hidden=!0}function W(){let X=E.slice(O,O+24),re=X.map(q=>A(q)).join("");w.insertAdjacentHTML("beforeend",re),O+=X.length,R.hidden=O>=E.length}function Q(){let X=S.value.trim(),re=Ps(X)||X,q=/^\d+$/.test(re),te=[];for(let Ae of N.children)Ae.setAttribute("aria-pressed",String(!re&&Ae.dataset.id===z.id));if(re){let Ae=a(X),Be=({v:Ce,t:Qe,n:We,k:Xe})=>q&&+re===Ce.id?100:Ae.pictures.get(Ce.id)||Math.max(Ae.places.get(Ce.site)||0,Qe.includes(re)?25:We.includes(re)?14:Xe.includes(re)?4:q&&Mo(Ce.id).includes(re)?2:0),Ie=Ce=>Ae.places.get(Ce.p.id)||(Ce.n.includes(re)?25:Ce.t.includes(re)?5:0);te=y.filter(Ie).sort((Ce,Qe)=>Ie(Qe)-Ie(Ce)).slice(0,10).map(Ce=>Ce.p),E=b.map(Ce=>[Be(Ce),Ce.v.id]).filter(([Ce])=>Ce).sort((Ce,Qe)=>Qe[0]-Ce[0]).map(Ce=>Ce[1])}else E=z.views;let Pe=`${re?"\u641C\u7D22\u7ED3\u679C":z.name} \xB7 ${E.length} \u4E2A\u89C6\u89D2`;x("#spTotal").textContent=Pe,P.innerHTML=te.map(Ae=>`<button type="button" data-go="${Ae.id}">${n("pin")}${t(o(Ae))}</button>`).join(""),P.hidden=!te.length,!E.length&&!te.length&&(P.hidden=!1,P.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),w.replaceChildren(),O=0;let ye=!re&&z===m;w.classList.toggle("sp-history",ye),ye?H():W(),D.scrollTop=0}function ae(X="",re="",q=0){if(I=q,B=v.slice(),re&&l[re]){let te=l[re],Pe=te.views.length?te.views:te.near;Pe.length&&B.unshift({name:(te.tag||te.name)+(te.views.length?"":"\u5468\u8FB9"),id:"site",views:Pe})}z=B.find(te=>te.id===X)||B[0],N.innerHTML=B.map(te=>`<button type="button" data-id="${t(te.id)}">${t(te.name)}</button>`).join(""),S.value="",Q(),M.open||M.showModal(),N.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||X==="search"?S.focus():x("[data-popup=cancel]").focus()}function K(){M.open&&M.close()}let $=X=>{K(),s(X)};return M.addEventListener("click",X=>{if(X.target===M){let te=M.getBoundingClientRect();(X.clientX<te.left||X.clientX>te.right||X.clientY<te.top||X.clientY>te.bottom)&&K();return}let re=X.target.closest("button");if(!re)return;let q=re.dataset;if(q.popup==="cancel"){K();return}if(q.popup==="more"){let te=O;W(),w.children[te]?.focus({preventScroll:!0}),w.children[te]?.scrollIntoView({block:"nearest"});return}if(q.view){$(+q.view);return}if(q.go){K(),r(q.go);return}q.id&&(z=B.find(te=>te.id===q.id)),S.value="",Q(),q.id||S.focus()}),S.addEventListener("input",Q),S.addEventListener("keydown",X=>{if(!X.isComposing){if(X.key==="Escape"){X.preventDefault(),X.stopPropagation(),K();return}X.key==="Enter"&&(E.length?$(E[0]):P.querySelector("button")?.click()),X.key==="ArrowDown"&&(X.preventDefault(),(P.querySelector("button")||w.querySelector("button"))?.focus())}}),{open:ae,close:K,inside:u,blue:p,el:M}}var Wu=(i,e,t)=>Math.max(e,Math.min(t,i)),Xu=2*Math.PI,bo=i=>i-Math.round(i/Xu)*Xu;function ec(i,e=!1){let t=e?[...i.points].reverse():i.points,n=[],s=[0];for(let u=1;u<t.length;u++){let[p,d,h]=t[u-1],g=t[u][0]-p,_=t[u][1]-d,f=t[u][2]-h,m=Math.hypot(g,_);if(m<1e-4)throw Error("\u91CD\u590D\u8DEF\u5F84\u70B9 "+i.id);n.push({x:p,y:d,z:h,dx:g,dy:_,dz:f,len:m,off:s[u-1],az:Math.atan2(-g,_)}),s.push(s[u-1]+m)}let r=i.stops.map(u=>({...u,i:e?t.length-1-u.i:u.i})).sort((u,p)=>u.i-p.i);for(let u of r)u.at=s[u.i];let a=i.turns.map(u=>e?{i:t.length-1-u.i,degrees:-u.degrees}:u).filter(u=>Math.abs(u.degrees)>=25).map(u=>({...u,at:s[u.i]})).sort((u,p)=>u.at-p.at),o=s.at(-1);function l(u){u=Wu(u,0,o);let p=n.findIndex(g=>g.off+g.len>u);p<0&&(p=n.length-1);let d=n[p],h=(u-d.off)/d.len;return{x:d.x+h*d.dx,y:d.y+h*d.dy,z:d.z+h*d.dz,az:d.az,i:p,s:u}}function c(u,p,d,h=null){let g=1/0,_=0,f=0;for(let m of n){let v=u-m.x,T=p-m.y,y=d-m.z,b=Wu((v*m.dx+T*m.dy)/(m.len*m.len),0,1),M=v-b*m.dx,x=T-b*m.dy,S=y-b*m.dz,N=m.off+b*m.len,P=M*M+x*x+2.6*S*S,w=h===null?0:Math.min(1.5,Math.abs(N-h)*.053),R=P+w*w;R<g&&(g=R,_=N,f=Math.hypot(M,x))}return{...l(_),away:f}}return{id:i.id,name:i.name,key:i.key,inside:i.inside,backward:e,pts:t,stops:r,at:s,segments:n,turns:a,length:o,sample:l,nearest:c}}var qu=(i,e,t)=>Math.min(t,Math.max(e,i));function So(i,e){let t=i.sample(e-.26),n=i.sample(e+.83),s=n.x-t.x,r=n.y-t.y,a=Math.hypot(s,r)<.2?i.sample(e).az:Math.atan2(-s,r),o=qu(.063-Math.atan2(n.z-t.z,Math.hypot(s,r))*.55,-.3,.38);return{az:a,tilt:o}}function tc(i,e){if(!e.lookAt)return So(i,e.at);let[t,n,s]=i.pts[e.i],[r,a,o]=e.lookAt;return{az:Math.atan2(t-r,a-n),tilt:Math.atan2(s+hn-o,Math.hypot(r-t,a-n))}}function $u(i,e,t){let n=e.z-hn,s=i.nearest(e.x,e.y,n,t),r=s.away>.56||Math.abs(n-s.z)>.62,a=i.stops.findIndex(l=>l.at>s.s+.31);a<0&&(a=i.stops.length);let o=Math.max(0,a-1);return{...s,off:r,next:a,last:o}}function Yu(i,e,t,n){let s=t,r=Math.min(n,i.length),a=i.stops.find(l=>l.lookAt&&Math.abs(l.at-r)<1e-6),o=a&&tc(i,a);return{get position(){return s},step(l){let c=Math.min(l,.16)*vo,u=s>r-1e-6,p=u&&o?o:So(i,s),d=e.cursor,h=bo(p.az-d.az);if(e.aimAt(d.az+qu(h*(1-Math.exp(-8*l)),-l*2.85,l*2.85),d.tilt+(p.tilt-d.tilt)*(1-Math.exp(-5*l))),o&&u)return Math.abs(h)>.002||Math.abs(o.tilt-d.tilt)>.002?"moving":(e.aimAt(o.az,o.tilt),"arrived");if(Math.abs(h)>1.08)return"moving";for(;c>2e-5&&r-s>1e-7;){let g=i.sample(s),_=Math.min(s+Math.min(c,.058),i.at[g.i+1],r),f=i.sample(_),m=e.eyeOf(),v=f.x-m.x,T=f.y-m.y,y=Math.hypot(v,T);if(y>1)return"blocked";if(y>2e-5){let b=Math.min(c,y,.062),M=Math.cos(d.az),x=Math.sin(d.az);e.move((M*v+x*T)/y,(M*T-x*v)/y,0,b/vo);let S=e.eyeOf();if(Math.hypot(S.x-m.x,S.y-m.y)<b*.35)return"blocked";if(c-=b,Math.hypot(S.x-f.x,S.y-f.y)<1e-5)s=_;else if(y>b+1e-6)s+=(_-s)*b/y;else return"blocked"}else s=_}return!o&&s>r-1e-6?"arrived":"moving"}}}var Zu={library:[[20.007,1.242],[20.396,1.383],[20.784,1.525],[21.173,1.667],[21.561,1.808],[21.95,1.95],[22.338,2.092],[22.727,2.233],[23.115,2.375],[23.504,2.517],[23.892,2.658],[24.281,2.8],[24.669,2.942],[25.058,3.084],[25.447,3.225],[25.835,3.367],[26.224,3.509],[26.612,3.65],[27.001,3.792],[27.389,3.934],[27.778,4.075],[28.166,4.217],[28.555,4.359],[28.943,4.5],[29.332,4.642],[29.72,4.784],[30.109,4.926],[30.497,5.067],[30.886,5.209],[31.274,5.351],[31.663,5.492],[32.051,5.634],[37.539,5.776],[37.928,5.917],[38.317,6.059],[38.707,6.201],[39.096,6.343],[39.485,6.484],[39.875,6.626],[40.264,6.768],[40.653,6.909],[41.042,7.051],[41.432,7.193],[41.821,7.329],[42.21,7.471],[42.6,7.613],[42.989,7.754],[43.378,7.896],[43.768,8.038],[44.101,8.179],[44.49,8.321],[44.88,8.463],[45.269,8.604],[45.658,8.746],[46.048,8.893],[46.437,9.034],[46.826,9.176],[47.216,9.318],[47.605,9.459],[47.994,9.601],[48.383,9.743],[48.773,9.885],[49.162,10.026],[49.551,10.168],[53.818,10.31],[54.208,10.451],[54.597,10.593],[54.986,10.735],[55.375,10.871],[55.765,11.013],[56.154,11.155],[56.543,11.296],[56.933,11.438],[57.322,11.58],[57.655,11.722],[58.045,11.863],[58.434,12.005],[58.823,12.147],[59.213,12.288],[59.602,12.435],[59.991,12.577],[60.38,12.718],[60.77,12.86],[61.159,13.002],[61.548,13.144],[61.938,13.285],[62.327,13.427],[62.716,13.569],[63.105,13.71],[63.495,13.852],[63.884,13.994],[64.273,14.135],[64.663,14.277],[65.052,14.419],[65.441,14.56],[65.83,14.702]],spiral:[[14.19,.367],[14.514,.537],[14.837,.715],[15.159,.899],[15.48,1.076],[15.856,1.246],[16.177,1.423],[16.498,1.607],[16.82,1.784],[17.195,1.955],[17.516,2.132],[17.838,2.316],[18.159,2.493],[18.534,2.663],[18.856,2.841],[19.177,3.025],[19.499,3.202],[19.874,3.372],[20.195,3.549],[20.517,3.733],[20.838,3.91],[21.159,4.088],[21.535,4.258],[21.856,4.435],[22.177,4.619],[22.499,4.796],[22.874,4.967],[23.195,5.144],[23.517,5.328],[23.838,5.505],[24.213,5.675],[24.535,5.852],[24.856,6.037],[25.178,6.214],[25.553,6.384],[25.874,6.561],[26.196,6.745],[26.517,6.922],[26.892,7.093],[27.214,7.27],[27.535,7.454],[27.856,7.631],[28.231,7.801],[28.553,7.978],[28.874,8.156],[29.196,8.34],[29.517,8.517],[29.892,8.687],[30.214,8.864],[30.535,9.048],[30.857,9.226],[31.232,9.396],[31.553,9.573],[31.875,9.757],[32.196,9.934],[32.571,10.104],[32.893,10.281],[33.214,10.466],[33.535,10.643],[33.91,10.813],[34.232,10.99],[34.553,11.174],[34.875,11.352],[35.25,11.522],[35.571,11.699],[35.893,11.876],[36.214,12.06],[36.536,12.237],[36.911,12.407],[37.232,12.585],[37.554,12.769],[37.875,12.946]],theatre:[[17.447,.388],[17.886,.578],[18.271,.768],[18.71,.958],[19.149,1.148],[19.533,1.338],[19.972,1.528],[20.41,1.718],[20.794,1.908],[21.232,2.098],[22.771,2.273],[23.048,2.448],[23.325,2.623],[23.601,2.798],[23.933,2.973],[24.21,3.148],[24.487,3.323],[24.763,3.498],[25.04,3.673],[25.317,3.848],[25.649,4.023],[25.925,4.198]]};var Is=360,Bn=234,Rn=i=>+i.toFixed(2),nc=i=>i.toFixed(1).replace(/\.0$/,""),sc=i=>i.map(Rn).join(","),ic=(i,e,t="")=>`<circle cx="${Rn(i[0])}" cy="${Rn(i[1])}" r="${e}" ${t}/>`;function yx(i){let e=Zu[i.id],t=i.pts[0][2],n=i.pts.at(-1)[2],s=Math.abs(n-t),r=f=>42+f/i.length*(Is-67),a=f=>Bn-36-(f-Math.min(t,n))*(Bn-74)/s,o=(f,m)=>[r(f),a(m)],l=i.stops.map(f=>o(f.at,i.pts[f.i][2])),c="M"+sc(l[0]),u=i.backward?i.pts.at(-1)[2]:t;for(let f=0;f<e.length;f++){let m=i.backward?e.length-f-1:f,[v,T]=e[m];c+="H"+Rn(r(i.backward?i.length-v:v))+"V"+Rn(a(i.backward?m?e[m-1][1]:u:T))}c+="H"+r(i.length);let p=c+`V${Bn-36}H42Z`,d=[0,.5,1].map(f=>{let m=Math.min(t,n)+s*f;return`<path d="M42 ${Rn(a(m))}H${Is-20}" stroke="#c6d9d9" stroke-dasharray="3 3"/>
      <text x="36" y="${Rn(a(m))+4}" text-anchor="end">${nc(m-t)}</text>`}).join(""),h=(n>t?"\u5347\u9AD8":"\u4E0B\u964D")+nc(s)+" \u7C73",g=e.length+" \u7EA7\u53F0\u9636 \xB7 "+h,_=`<rect width="100%" height="100%" fill="#eef5f4"/>
    <g fill="#344e5a" font-size="12">
      ${d}<text x="12" y="19">\u76F8\u5BF9\u8D77\u70B9\u9AD8\u5EA6\uFF08\u7C73\uFF09</text>
      <text x="42" y="${Bn-10}">0</text>
      <text x="${Is-19}" y="${Bn-10}" text-anchor="end">\u6C34\u5E73\u8DDD\u79BB ${nc(i.length)} \u7C73</text>
    </g>
    <path d="${p}" fill="#b9dfd6" fill-opacity=".83"/>`;return{dots:l,d:c,background:_,label:g}}function _x(i,e,t){let n=i.pts.map(M=>M[0]),s=i.pts.map(M=>M[1]),r=Math.min(...n),a=Math.max(...n),o=Math.min(...s),l=Math.max(...s),c=Math.min((Is-68)/(a-r),(Bn-48)/(l-o)),u=([M,x])=>[Is*.5+(M-(r+a)*.5)*c,Bn*.5-(x-(o+l)*.5)*c],[p,d]=u(e.eye),h=c*e.ortho,g=h/e.ratio,[_,f]=[p-h*.5,d-g*.5],m=c>1.3?20:c>.54?50:100,v=i.stops.map(M=>u(i.pts[M.i])),T="M"+i.pts.map(M=>sc(u(M))).join("L"),y=Rn(m*c),b=`<image x="${Rn(_)}" y="${Rn(f)}" width="${Rn(h)}" height="${Rn(g)}" preserveAspectRatio="none" href="${t}"/>
    <rect width="100%" height="100%" fill="#06263c" opacity=".17"/>
    <g fill="#fff" font-size="12" font-weight="700" style="paint-order:stroke" stroke-width="2.2" stroke="#173645">
      <path d="M333 35l7-22 7 22-7-4Z"/><text x="340" y="50" text-anchor="middle">\u5317</text>
      <text x="14" y="${Bn-21}">${m} \u7C73</text>
    </g>
    <path d="M14 ${Bn-18}v5h${y}v-5" stroke="#173645" stroke-width="5" fill="none"/>
    <path d="M14 ${Bn-18}v5h${y}v-5" stroke="#fff" stroke-width="2.3" fill="none"/>`;return{dots:v,d:T,background:b,label:"\u6B63\u5317\u603B\u5E73\u9762 \xB7 \u6A21\u578B\u5185\u8DEF\u7EBF"}}function Ju(i,e,{V:t,photoURL:n,openImage:s},r){let{dots:a,d:o,background:l,label:c}=e.inside?yx(e):_x(e,t[2],n(2)),u=e.stops.length,p=i.querySelector(".sp-course-figure");p.innerHTML=`<figcaption>${c}</figcaption>
    <svg class="sp-course-plot" viewBox="0 0 ${Is} ${Bn}" role="img" aria-label="${c}">
      ${l}
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="${o}" stroke="white" stroke-width="${e.inside?5:7}"/>
        <path d="${o}" stroke="#005f53" stroke-width="${e.inside?2:3.7}"/>
      </g>
      <g stroke="#005448" stroke-width="2" fill="white">${a.map((v,T)=>ic(v,T&&T<u-1?3.5:6)).join("")}</g>
      <g class="sp-at-stop">${ic([0,0],9,'fill="#d95a20" stroke="#fff" stroke-width="2.4"')}${ic([0,0],2.8,'fill="#fff"')}</g>
    </svg>
    <button type="button" class="sp-route-photo">
      <img alt="" decoding="async"><span><small></small><strong></strong></span>
    </button>`;let d=p.querySelector(".sp-at-stop"),h=p.querySelector("button"),g;function _(v){if(v===g||!e.stops[v])return;g=v;let T=e.stops[v],y=T.view;d.setAttribute("transform","translate("+sc(a[v])+")"),h.querySelector("img").src=qi(y),h.querySelector("small").textContent="\u7B2C "+(v+1)+" \u7AD9 \xB7 \u76F8\u5173\u673A\u4F4D "+String(y).padStart(3,"0"),h.querySelector("strong").textContent=T.name,h.title="\u67E5\u770B\u673A\u4F4D "+y+" \xB7 "+t[y].title}h.addEventListener("click",()=>{let v=e.stops[g].view;s(v,"views",t[v].site)});let f=v=>_(+v.target.closest("[data-station]")?.dataset.station),m=i.querySelector(".sp-legs");m.addEventListener("focusin",f),m.addEventListener("pointerover",f),_(r??0)}var Ku=[{id:"avenue",name:"\u5357\u95E8\u7ECF\u5609\u56ED\u5E7F\u573A\u5230\u4EF0\u671B\u661F\u7A7A",key:"entry",inside:!1,length:577.942,points:[[-160.754,-241.308,.14893],[-155.49,-232.172,.14893],[-154.416,-226.216,.14893],[-150.152,-221.968,.14893],[-144.672,-220.097,.14893],[-134.95,-211.818,.14893],[-134.956,-210.625,.14893],[-133.5,-202,.09912],[-132.5,-199.75,.09912],[-129.5,-197.5,.09912],[-120.75,-197.75,.09912],[-114.25,-202.5,.09912],[-113,-204.25,.09912],[-106.75,-219.25,.09912],[-104.5,-219,.09912],[-97,-216.5,.09912],[-91.25,-212.75,.09912],[-87.18,-208.75,.09912],[-81.25,-199.25,.09912],[-78,-192.5,.09912],[-75.75,-184,.09912],[-75.5,-181.75,.09912],[-75.75,-170.25,.09912],[-79.35,-158.35,.09912],[-78.2,-153.1,.09912],[-76,-150.75,.09912],[-76,-150,.09204],[-53.5,-123.25,.09912],[-41.586,-107.414,.09912],[-13.25,-69.75,.09912],[1.03,-35.59,.16406],[12.37,-8.8,.12012],[6,4,.12012],[4.86,4.96,.12012],[6,10.5,.12012],[-1.25,15.25,.12012],[-2.38,15.88,.12012],[33.25,70.25,.09204],[63,114.25,.09204],[62,118,.07202],[63,123,.07202],[66,129,.07202],[72,135,.07202],[81,139,.07202],[93,142,.07202],[110.572,158.134,.07202],[115.92,165.96,.07202],[117.15,167.99,.07202]],stops:[{i:0,name:"\u5357\u95E8\u6821\u540D\u77F3",view:17},{i:5,name:"\u5E7F\u573A\u7EFF\u7BF1\u53E3",view:99},{i:9,name:"\u5609\u56ED\u5E7F\u573A\u5357\u4FA7\u6B65\u9053",view:20},{i:20,name:"\u6D4E\u4EBA\u697C\u4E00\u4FA7\u7684\u5F27\u5F62\u6B65\u9053",view:112},{i:26,name:"\u4E09\u91CD\u95E8\u4E1C\u4FA7",view:111},{i:27,name:"\u4E2D\u592E\u5927\u9053\u5357\u6BB5",view:548},{i:28,name:"\u300A\u5C71\u5F71\u300B\u4FA7\u671B",view:46,lookAt:[-50.27356,-81.61576,1.84]},{i:30,name:"\u4E2D\u592E\u5927\u9053\u53CC\u6865\u4E1C\u6865",view:385},{i:33,name:"\u87E0\u9F99\u5E7F\u573A",view:27},{i:37,name:"\u4E2D\u592E\u5927\u9053\u6797\u836B\u6BB5",view:388},{i:38,name:"\u661F\u5F62\u82B1\u575B\u897F\u4FA7",view:415},{i:45,name:"\u6559\u5B66\u8FDE\u5ECA\u5357\u4FA7",view:414},{i:47,name:"\u4EF0\u671B\u661F\u7A7A\u73AF\u5ECA\u4E0B",view:21}],turns:[{i:2,degrees:-35},{i:5,degrees:50},{i:9,degrees:-39},{i:13,degrees:74},{i:23,degrees:-29},{i:26,degrees:-40},{i:31,degrees:49},{i:33,degrees:-62},{i:34,degrees:68},{i:36,degrees:-94},{i:38,degrees:49},{i:44,degrees:29}]},{id:"library-road",name:"\u4EF0\u671B\u661F\u7A7A\u5230\u5609\u56FE\u4E1C\u95E8",key:"main",inside:!1,length:361.961,points:[[117.15,167.99,.07202],[98.3,147.2,.07202],[89,144.2,.07202],[74.25,148,.09204],[60.25,140.75,.09204],[2,177.75,.12109],[-65.75,224.25,.12109],[-93,237,.16406],[-97,230.75,.16406],[-120.13,244.57,.09204],[-131.5,229.5,.08203],[-142.47,198.57,.08203],[-151.9,204.97,.78003],[-163.812,213.072,1.08496]],stops:[{i:0,name:"\u4EF0\u671B\u661F\u7A7A\u73AF\u5ECA\u4E0B",view:21},{i:2,name:"\u73AF\u5C9B\u5317\u4FA7",view:50},{i:4,name:"\u4E2D\u592E\u5927\u9053\u897F\u53E3",view:415},{i:5,name:"\u5B89\u697C\u897F\u4FA7",view:375},{i:7,name:"\u5609\u4E8C\u8DEF\u6865\u9762",view:49},{i:10,name:"\u5609\u56FE\u4E1C\u4FA7\u5E7F\u573A",view:137},{i:13,name:"\u5609\u56FE\u4E1C\u95E8",view:137}],turns:[{i:1,degrees:-30},{i:3,degrees:42},{i:4,degrees:-60},{i:7,degrees:82},{i:8,degrees:-88},{i:9,degrees:84},{i:11,degrees:-105}]},{id:"butterfly",name:"\u5C0F\u5434\u5858\u6728\u6808\u9053\u4E0E\u8774\u8776\u6865",key:"bridge",inside:!1,length:139.901,points:[[-351.3,-47.5,.18188],[-329.1,-25.85,.18188],[-313.2,-9.4,.20605],[-303,3,.20605],[-282.78,27.82,.20605],[-282.25,30.75,.12109],[-279.25,33.41,.07202],[-266.947,24.02095,1.05542],[-254.64,14.63,.07202]],stops:[{i:0,name:"\u4E34\u6C34\u6728\u6808\u9053\u5357\u7AEF",view:19},{i:2,name:"\u5C0F\u5434\u5858\u4E34\u6C34\u6B65\u9053",view:26},{i:6,name:"\u8774\u8776\u6865\u897F\u580D",view:231},{i:7,name:"\u53CC\u62F1\u4E4B\u95F4",view:403},{i:8,name:"\u8774\u8776\u6865\u4E1C\u580D",view:238}],turns:[{i:5,degrees:-38},{i:6,degrees:-79}]},{id:"library",name:"\u5609\u56FE\u5171\u4EAB\u5927\u5385\u5230\u56DB\u5C42\u5E73\u53F0",key:"0",inside:!0,length:67.582,points:[[-167.658,215.685,1.09912],[-176.9639,232.1004,1.09497],[-189.312,240.492,5.62988],[-187.945,242.504,5.62988],[-175.986,234.376,10.16406],[-177.353,232.365,10.16406],[-189.312,240.492,14.698]],stops:[{i:0,name:"\u5609\u56FE\u4E1C\u95E8\u5185",view:138},{i:1,name:"\u4E00\u5C42\u697C\u68AF\u53E3",view:138},{i:2,name:"\u4E8C\u5C42\u5E73\u53F0",view:139},{i:4,name:"\u4E09\u5C42\u5E73\u53F0",view:139},{i:6,name:"\u56DB\u5C42\u5E73\u53F0",view:139}],turns:[{i:1,degrees:26},{i:2,degrees:-90},{i:3,degrees:-90},{i:4,degrees:-90},{i:5,degrees:-90}]},{id:"spiral",name:"\u590D\u697C\u897F\u95E8\u4E0E\u87BA\u65CB\u697C\u68AF",key:"13",inside:!0,length:38.063,points:[[135.1708,119.4705,.19995],[134.4474,117.0366,.19995],[138.5369,114.108,.18311],[141.25284,116.1808,.18311],[138.9737,117.8073,.19995],[138.05204,118.46501,.7146],[137.73079,118.4765,.8916],[137.41681,118.4076,1.06885],[137.1299,118.26264,1.24609],[136.88815,118.05077,1.4231],[136.70681,117.78535,1.60742],[136.59732,117.48312,1.78442],[136.56658,117.16314,1.77759],[136.61653,116.84559,1.95459],[136.74403,116.5505,2.13184],[136.94102,116.29648,2.30908],[137.19509,116.09956,2.48608],[137.49022,115.97214,2.66333],[137.80778,115.92227,2.84058],[138.12775,115.95309,3.01758],[138.42995,116.06267,3.19482],[138.69533,116.24408,3.37207],[138.90713,116.48588,3.54907],[139.05202,116.77283,3.72632],[139.12084,117.08683,3.90356],[139.10925,117.40808,4.08057],[139.018,117.71631,4.25781],[138.85283,117.99208,4.43506],[138.62416,118.218,4.61206],[138.34641,118.37983,4.78931],[138.0371,118.46735,4.96655],[137.71574,118.47505,5.14355],[137.40259,118.40245,5.3208],[137.11741,118.25411,5.49805],[136.87818,118.03939,5.67505],[136.69999,117.77185,5.85229],[136.59408,117.46834,6.03662],[136.56713,117.14802,6.21362],[136.62083,116.83109,6.20679],[136.7518,116.53752,6.38379],[136.95178,116.28585,6.56104],[137.20816,116.09194,6.73828],[137.50477,115.96802,6.91528],[137.8229,115.92191,7.09253],[138.14249,115.95651,7.26978],[138.44337,116.06965,7.44678],[138.70658,116.25418,7.62402],[138.91552,116.49847,7.80127],[139.057,116.78711,7.97827],[139.1221,117.10191,8.15552],[139.10673,117.42299,8.33276],[139.01184,117.73012,8.50977],[138.84342,118.00392,8.68701],[138.61209,118.22713,8.86426],[138.33245,118.38566,9.04126],[138.02213,118.46952,9.21851],[137.7007,118.47343,9.39575],[137.38843,118.39712,9.57275],[137.10503,118.24542,9.75],[136.86835,118.0279,9.92725],[136.69334,117.75827,10.10425],[136.59102,117.45353,10.28149],[136.56785,117.13291,10.46558],[136.62529,116.81663,10.64282],[136.75973,116.52464,10.63574],[136.96267,116.27535,10.81299],[137.22132,116.08448,10.99023],[137.51937,115.96408,11.16724],[137.83803,115.92172,11.34448],[138.15718,115.9601,11.52173],[138.45671,116.07678,11.69873],[138.71772,116.26441,11.87598],[138.92375,116.51116,12.05322],[139.06181,116.80145,12.23022],[139.12319,117.11699,12.40747],[139.10402,117.43787,12.58472],[139.00551,117.74386,12.76172],[138.83387,118.01565,12.93896]],stops:[{i:0,name:"\u590D\u697C\u897F\u95E8\u5185",view:132},{i:2,name:"\u82B1\u575B\u5916\u4FA7",view:132},{i:3,name:"\u697C\u68AF\u524D\u5385",view:129},{i:4,name:"\u87BA\u65CB\u68AF\u8D77\u6B65\u5904",view:129},{i:77,name:"\u87BA\u65CB\u68AF\u4E0A\u7AEF\u5E73\u53F0",view:129}],turns:[{i:1,degrees:71},{i:2,degrees:73},{i:3,degrees:107},{i:5,degrees:33}]},{id:"theatre",name:"\u60DF\u65B0\u9986 X \u5A92\u4F53\u5B9E\u9A8C\u5BA4 \xB7 \u821E\u53F0\u81F3\u63A7\u5236\u5BA4\uFF08\u7B79\u5EFA\u63A8\u6F14\uFF09",key:"21",inside:!0,length:31.021,points:[[-375.58661,84.25876,.198],[-372.50952,89.32574,.198],[-371.68002,90.24366,.198],[-372.11044,96.35576,.198],[-371.25187,97.54688,.198],[-371.26608,99.54683,.198],[-371.28596,102.34676,1.33789],[-371.30542,105.08669,2.0979],[-375.45532,105.05722,4.21094],[-379.70521,105.02704,4.21094],[-379.70294,104.70703,4.21094]],stops:[{i:0,name:"\u821E\u53F0\u8FB9",view:529},{i:1,name:"\u94A2\u7434\u4E0E\u7434\u51F3",view:533},{i:3,name:"\u770B\u53F0\u4FA7\u5ECA",view:535},{i:5,name:"\u770B\u53F0\u697C\u68AF\u8D77\u70B9",view:535},{i:7,name:"\u770B\u53F0\u540E\u6392\u5E73\u53F0",view:531},{i:10,name:"\u63A7\u5236\u5BA4\u957F\u7A97",view:534}],turns:[{i:3,degrees:-40},{i:4,degrees:36},{i:7,degrees:90},{i:9,degrees:90}]},{id:"youyuan",name:"\u4ECE\u53CB\u56ED\u7ECF\u6EE1\u5929\u661F\u5E7F\u573A\u5230\u540C\u6D4E\u90AE\u5C40",key:"55",inside:!1,length:276.672,points:[[395.1548,145.2593,.17993],[392.82138,150.24451,.14697],[385.88333,151.70348,.09204],[386,154.75,.12109],[360.75,173.5,.09912],[360.75,178,.09912],[329.7907,197.1996,.14549],[327,198.5,.12756],[326.25,199.75,.16406],[334.75,215.5,.14795],[334.5,216.25,.07202],[329,221.75,.07202],[328.75,224,.12109],[320.75,229.75,.09912],[324.25,239.5,.09912],[336.25,259,.09912],[336.75,260.5,.09912],[336.75,261.25,.09912],[329.95,267.25,.09912],[335.6,272.13,.08203],[340,284,.09204],[339.25,285.75,.12109],[339.1,288.15,.12109],[343.45871,301.66071,.13403],[313,293.54999,.09912],[291.39999,293.10001,.09912],[286.14541,295.38343,.09912],[285.74578,292.0159,.09912]],stops:[{i:0,name:"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",view:317},{i:2,name:"\u516B\u683C\u7A97\u4E0E\u659C\u6A90",view:523},{i:6,name:"\u68A6\u60F3\u5609\u56ED\u5165\u53E3",view:348},{i:9,name:"\u516D\u53F7\u697C\u7A7F\u5802\u5317\u53E3",view:348},{i:13,name:"\u53CB\u56ED\u4E8C\u53F7\u697C\u8DEF\u53E3",view:315},{i:18,name:"\u5609\u5B9E\u751F\u6D3B\u8857\u5357\u6392",view:36},{i:23,name:"\u6EE1\u5929\u661F\u5E7F\u573A",view:405},{i:25,name:"\u5609\u5B9E\u65B0\u5929\u5730",view:36},{i:26,name:"\u540C\u6D4E\u90AE\u5C40\u6B63\u9762",view:39,lookAt:[286.7071,288.02484,2.11765]},{i:27,name:"\u90AE\u5C40\u5ECA\u4E0B\u5165\u53E3",view:554,lookAt:[286.1524,287.96123,1.92]}],turns:[{i:2,degrees:-80},{i:5,degrees:58},{i:8,degrees:-59},{i:9,degrees:47},{i:13,degrees:-74},{i:17,degrees:49},{i:18,degrees:-98},{i:23,degrees:123},{i:25,degrees:-25},{i:26,degrees:107}]},{id:"jishi",name:"\u4E2D\u592E\u5927\u9053\u3001\u6D4E\u4E8B\u697C\u4E0E\u542F\u540E\u95E8",key:"6",inside:!1,length:282.856,points:[[-41.586,-107.414,.09912],[-53.5,-123.25,.09912],[-64,-137.75,.09912],[-65.85,-141.05,.09912],[-63.75,-146.75,.12109],[-68.25,-155.75,.12109],[-64.5,-162.5,.09204],[-54.84,-177,.09204],[-46.84,-192,.09204],[-42.25,-207.25,.09204],[-40.25,-226,.09912],[-39.5,-241.45,.09204],[-38.25,-242.75,.125],[-38.5,-245,.12109],[-38.8,-245.55,.125],[-40.5,-254.75,.12109],[-42.5,-263.25,.12109],[-44.2,-266,.125],[-32.5,-266,.09204],[-35.83,-278.4,.09912],[-26.75,-276.5,.15503],[-24,-274.75,.15503],[-20.2,-269.95,.15503],[-16.5,-263,.09912],[-16,-251,.08203],[-7.75,-248,.09912],[-4.25,-242.25,.09912],[-4,-241,.09912],[-4,-229,.09912],[10.9,-227.91,.09912]],stops:[{i:0,name:"\u4E2D\u592E\u5927\u9053\u5357\u6BB5\u770B\u300A\u5C71\u5F71\u300B",view:46,lookAt:[-50.27356,-81.61576,1.84]},{i:5,name:"\u56DE\u671B\u6C34\u4E2D\u4E09\u91CD\u95E8",view:519,lookAt:[-91.04875,-147.6248,2.51]},{i:7,name:"\u6D4E\u4EBA\u697C\u95E8\u5385",view:112,lookAt:[-29.12,-154.941,9.61]},{i:10,name:"\u5609\u56ED\u8DEF\u8FDC\u671B\u542F\u540E\u95E8",view:107,lookAt:[3.12,-228.61,11.137]},{i:17,name:"\u6D4E\u4E8B\u697C\u897F\u7ACB\u9762",view:537,lookAt:[-13.02897,-268.60916,8.64547]},{i:18,name:"\u8F6F\u4EF6\u5B66\u9662\u9662\u540D\u77F3",view:538,lookAt:[-26.61824,-263.21449,.93762]},{i:21,name:"\u73BB\u7483\u96E8\u68DA",view:539,lookAt:[-13.16552,-277.71014,3.716]},{i:22,name:"\u7070\u7816\u5899\u4E0A\u7684\u697C\u540D",view:540,lookAt:[-13.45692,-268.28388,12.516]},{i:24,name:"\u6D4E\u4E8B\u697C\u95E8\u5ECA\u8FDE\u6865",view:543,lookAt:[-2.34169,-254.05847,8.03]},{i:25,name:"\u6D4E\u4E8B\u697C\u4E00\u4FA7\u4EF0\u671B\u542F\u540E\u95E8",view:544,lookAt:[3.2,-227.6,24.73]},{i:29,name:"\u542F\u540E\u95E8\u4E1C\u4FA7\u7684 I \u2665 TJ",view:40,lookAt:[24.82,-227.825,1.53]}],turns:[{i:3,degrees:50},{i:4,degrees:-47},{i:5,degrees:56},{i:11,degrees:41},{i:12,degrees:-50},{i:17,degrees:122},{i:18,degrees:-105},{i:19,degrees:117},{i:23,degrees:26},{i:24,degrees:-68},{i:25,degrees:39},{i:28,degrees:-86}]},{id:"west-courts",name:"\u4ECE\u81F4\u81FB\u697C\u5230\u5B81\u8FDC\u9986\u9662\u95E8",key:"27",inside:!1,length:288.049,points:[[-343.21,388.883,.26709],[-333.291,388.483,.12793],[-328.75,387.25,.12793],[-324,393,.12793],[-317,416,.08203],[-315,425,.08203],[-353.157,448.411,.09497],[-343,462.5,.08691],[-341.5,462,.08203],[-339.5,461.3,.08203],[-326.5,456,.08203],[-316.145,445.22,.09204],[-290.39,429.72,.09204],[-288.5,428.9,.09204],[-287.25,429.5,.09204],[-280,440.25,.12109],[-270.75,440,.12109],[-266.89,446,.09204],[-260.74,457,.09204],[-258.5,460.5,.09204],[-266,466,.09204],[-264.766,479.42,.11792],[-267.281,485.223,.11792],[-263.0433,487.7516,.11792],[-261.9171,489.617,.12793],[-271.4538,495.3746,.5874],[-276.791,485.868,.5874]],stops:[{i:0,name:"\u81F4\u81FB\u697C\u95E8\u5385\u5916",view:502,lookAt:[-344.6,389.75,2.47]},{i:1,name:"\u81F4\u81FB\u697C\u95E8\u724C",view:505,lookAt:[-335.22559,397.38559,3.18]},{i:3,name:"\u56DE\u770B\u81F4\u81FB\u697C\u5165\u53E3",view:516,lookAt:[-342.09389,390.07407,4.297]},{i:5,name:"\u5B81\u8FDC\u9986\u6311\u6A90",view:187,lookAt:[-310.50604,459.51929,9.636]},{i:6,name:"\u4E09\u5EA7\u6559\u5B66\u5355\u5143",view:481,lookAt:[-340.93192,468.41715,3.5743]},{i:9,name:"\u5B81\u8FDC\u9986\u5357\u7FFC\u7A84\u7A97",view:487,lookAt:[-338.01583,466.97697,7.564]},{i:15,name:"\u5B81\u8FDC\u9986\u5357\u4FA7\u8FDC\u671B",view:498,lookAt:[-276.2765,487.14477,6.981]},{i:18,name:"\u9662\u524D\u7684 I \u2665 CAEE",view:484,lookAt:[-270.1796,460.3573,.886]},{i:20,name:"\u6C7D\u8F66\u4E0E\u80FD\u6E90\u5B66\u9662\u9662\u540D",view:499,lookAt:[-275.3767,487.1774,6.91]},{i:21,name:"\u96E8\u68DA\u4E0B\u7684\u5165\u53E3",view:483,lookAt:[-276.266,485.807,5.814]},{i:22,name:"\u5B81\u8FDC\u9986\u95E8\u724C\u4E0E\u5761\u9053",view:486,lookAt:[-271.58126,494.55797,3.148]},{i:26,name:"\u5B81\u8FDC\u9986\u95E8\u5385\u5916",view:499,lookAt:[-278.215,486.496,3.545]}],turns:[{i:2,degrees:66},{i:5,degrees:71},{i:6,degrees:-94},{i:7,degrees:-73},{i:13,degrees:49},{i:14,degrees:30},{i:15,degrees:-58},{i:16,degrees:59},{i:19,degrees:86},{i:20,degrees:-59},{i:21,degrees:29},{i:22,degrees:-83},{i:23,degrees:28},{i:24,degrees:90},{i:25,degrees:92}]}];var gr=Ku.flatMap(i=>[ec(i),ec(i,!0)]),xr=(i,e)=>"r-"+i.id+"-"+(i.backward?"b":"f")+(e+1);function ac(i){let e=/^r-([a-z-]+)-([bf])([1-9]\d?)$/.exec(i);if(!e)return null;let t=gr.find(s=>s.id===e[1]&&s.backward===(e[2]==="b")),n=Number(e[3])-1;return t?.stops[n]?{route:t,i:n}:null}var oc=i=>gr.find(e=>i.id===e.id&&i.backward!==e.backward),Mx={avenue:521,"library-road":414,butterfly:26,library:139,spiral:129,theatre:529,youyuan:523,jishi:538,"west-courts":499},rc=i=>i>=100?Math.round(i)+" \u7C73":i.toFixed(1)+" \u7C73";function ju(i,{H:e,ic:t,go:n,V:s,photoURL:r,openImage:a}){let o=i.querySelector("#spTrailBody"),l=i.querySelector("#spRoutes"),c=i.querySelector("#spTrailsHint"),u=c.textContent,p=o.querySelector('[data-cmd="step"]'),d=i.querySelector("#spTrails"),h=i.querySelector("#spTrailsTitle"),g=h.textContent,_=o.querySelector("#spStops"),f;function m(y){f=null,c.textContent="\u5148\u9009\u4E00\u6761\u8DEF\u7EBF\uFF0C\u518D\u9009\u51FA\u53D1\u70B9\u3002\u53EF\u4EE5\u81EA\u5DF1\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u6CBF\u8DEF\u7EBF\u8D70\u5230\u4E0B\u4E00\u7AD9\u3002\u8DDD\u79BB\u6309\u6A21\u578B\u5185\u7684\u6C34\u5E73\u8DEF\u7A0B\u8BA1\u7B97\u3002",l.innerHTML=`<div class="sp-routes-list">${gr.filter(b=>!b.backward).map(b=>`
      <button type="button" data-route="${b.id}">
        <img src="${qi(Mx[b.id])}" loading="lazy" decoding="async" alt="">
        <span><strong>${e(b.name)}</strong><small>${b.inside?"\u5BA4\u5185\u63A8\u7ED8":"\u6237\u5916"}\u3000${b.stops.length} \u7AD9\u3000${rc(b.length)}</small></span>
        ${t("right")}
      </button>`).join("")}</div>`,y&&l.querySelector('[data-route="'+y+'"]')?.focus({preventScroll:!0}),y?l.querySelector('[data-route="'+y+'"]')?.scrollIntoView({block:"nearest"}):o.scrollTop=0}function v(y,b){let M=[],[x,S,N]=y.pts[b.i];for(let P of gr)P.id!==y.id&&P.stops.slice(0,-1).forEach((w,R)=>{let[D,E,z]=P.pts[w.i],B=Math.hypot(x-D,S-E,N-z),O=B<4.66&&(y.id==="library-road"&&P.id==="library"&&b.view===137&&w.view===138||y.id==="library"&&P.id==="library-road"&&b.view===138&&w.view===137);if(!O&&(B>.02||y.inside!==P.inside))return;let I=P.stops.at(-1).name,A=O?y.inside?"\u51FA\u5609\u56FE\uFF0C\u5F80":"\u8FDB\u5609\u56FE\uFF0C\u5F80":"\u4ECE\u8FD9\u91CC\u8F6C\u5F80";M.push(`<button type="button" data-transfer="${xr(P,R)}">${t("way")}${A}${e(I)}</button>`)});return M.length?`<div class="sp-connections">${M.join("")}</div>`:""}function T(y,b="",M){f=y,c.textContent="\u9009\u62E9\u4EFB\u4E00\u7AD9\u51FA\u53D1\u3002\u7AD9\u540D\u65C1\u7684\u8DDD\u79BB\u4ECE\u8FD9\u6761\u8DEF\u7EBF\u7684\u8D77\u70B9\u7B97\u8D77\u3002";let x=y.stops[0].name+" \u2192 "+y.stops.at(-1).name;l.innerHTML=`<div class="sp-leg-head">
        <button type="button" data-legs="list">${t("left")}\u5168\u90E8\u8DEF\u7EBF</button>
        <button type="button" data-legs="reverse">${t("switchWay")}\u53CD\u5411</button>
      </div>
      <div class="sp-leg-title"><strong>${e(x)}</strong>
        <small>${y.id==="theatre"?"\u60DF\u65B0\u9986\u5267\u573A\u7B79\u5EFA\u65B9\u6848 \xB7 ":y.inside?"\u5BA4\u5185\u63A8\u7ED8 \xB7 ":""}${y.stops.length} \u7AD9 \xB7 ${rc(y.length)}</small></div>
      <div class="sp-leg-content"><figure class="sp-course-figure"></figure>
      <ol class="sp-legs">${y.stops.map((S,N)=>`<li>
        <button type="button" data-station="${N}"${N===M?' aria-current="location"':""}>
          <b>${String(N+1).padStart(2,"0")}</b><span>${e(S.name)}</span><small>${N?rc(S.at):"\u8D77\u70B9"}</small>${t("right")}
        </button>${v(y,S)}</li>`).join("")}</ol></div>`,Ju(l,y,{V:s,photoURL:r,openImage:a},M),o.scrollTop=0,b&&l.querySelector('[data-legs="'+b+'"]').focus({preventScroll:!0}),M!=null&&l.querySelector("[aria-current]")?.closest("li")?.scrollIntoView({block:"nearest"})}return l.addEventListener("click",y=>{let b=y.target.closest("button");if(!b)return;let{route:M,legs:x,station:S,transfer:N}=b.dataset;if(N){let P=ac(N);P&&(d.close(),n(P.route,P.i));return}if(M)T(gr.find(P=>P.id===M&&!P.backward),"list");else if(x==="reverse")T(oc(f),"reverse");else if(x==="list")m(f.id);else if(S!=null){let P=f;d.close(),n(P,+S)}}),{select(y,b,M){l.hidden=!y,h.textContent=y?"\u6B65\u884C\u8DEF\u7EBF":g,p.hidden=_.hidden=y,y&&b?T(b,"",M):y?m():c.textContent=u}}}var wo=i=>i>=10?Math.round(i)+" \u7C73":i.toFixed(1)+" \u7C73";function Qu({panel:i,H:e,ic:t,V:n,mark:s,photoURL:r,openImage:a,engine:o,active:l,land:c,choose:u,announce:p,notify:d,focusCanvas:h,setHash:g}){let _=i.querySelector("#spRoute"),f=_.querySelector('[data-travel="face"] .ic'),m=_.querySelector('[data-travel="photo"]'),v=_.querySelector(".sp-where"),T=_.querySelector(".sp-distance"),y=_.querySelector(".sp-fraction"),b=_.querySelector('[data-travel="follow"]'),M=_.querySelector('[data-travel="prev"]'),x=_.querySelector('[data-travel="next"]'),S=_.querySelector('[data-travel="list"]'),N,P,w,R=0,D,E,z="",B,O=ju(i,{H:e,ic:t,go:W,V:n,photoURL:r,openImage:a});function I(){w&&(w=null,R=0,ae())}function A(){N&&o()?.pinRoute(null),w=N=E=null,P=0,z="",_.hidden=!0,delete _.dataset.stationKey}let H=0;async function W(q,te){I();let Pe=q.stops[te];if(!Pe)return;let[ye,Ae,Be]=q.pts[Pe.i],Ie=tc(q,Pe),Ce=++H;_.inert=!0;try{await c({id:0,route:q,station:te,key:q.inside?q.key:n[Pe.view]?.site||q.key,inside:q.inside,eye:{x:ye,y:Ae,z:Be+hn},az:Ie.az,tilt:Ie.tilt,radius:0,surface:!0})}finally{Ce===H&&(_.inert=!1)}}function Q(q){A(),q.route&&(N=q.route,P=q.station,o().pinRoute(N),_.dataset.stationKey=xr(N,P),_.setAttribute("aria-label","\u6B65\u884C\u8DEF\u7EBF \xB7 "+N.name),_.hidden=!1,ae(),h())}function ae(){if(!N)return;let q=o();if(!q?.mode.grounded){A();return}K(q.eyeOf())}function K(q){if(!N)return;let te=N,Pe=E=$u(te,q,w?.position??E?.s??te.stops[P].at),{s:ye,off:Ae}=Pe,Be=Pe.last,Ie=Be===te.stops.length-1,Ce=te.stops[Ie?Be:Pe.next],Qe=Math.max(0,Ce.at-ye),We=Ie&&!Ae,Xe=te.sample(Ae?ye:Math.min(Ce.at,ye+(te.inside?1.2:3.5))),ct=We?o().cursor.az:Math.atan2(q.x-Xe.x,Xe.y-q.y),$e=Math.round(-bo(ct-o().cursor.az)*180/Math.PI);B!==$e&&(B=$e,f.style.transform="rotate("+$e+"deg)");let St=Math.abs(te.stops[Be].at-ye)<.32,xt=St?Be-1:Be,wt=te.turns.find(F=>F.at>ye+.42&&F.at<Ce.at-.05&&F.at-ye<(te.inside?5:23)),Z=wt?Math.abs(wt.degrees)>148?"\u6298\u8FD4":wt.degrees>0?"\u5DE6\u8F6C":"\u53F3\u8F6C":"",tt=Ae?"\u504F\u79BB\u8DEF\u7EBF \xB7 \u8DDD\u8DEF\u7EBF "+wo(Pe.away):We?"\u5230\u8FBE\u7EC8\u70B9 \xB7 "+wo(te.length):(wt?wo(wt.at-ye)+" \u540E"+Z+" \xB7 ":"")+"\u8DDD\u4E0B\u7AD9 "+wo(Qe),it=Ae?"\u8FD4\u56DE\u9644\u8FD1\u7AD9\u70B9":We?"\u53CD\u5411\u51FA\u53D1":w?"\u6682\u505C":"\u8D70\u5230\u4E0B\u7AD9",mt=Math.min(te.stops.length,Be+1)+" / "+te.stops.length,be=Ae?te.stops[$()]:St?te.stops[Be]:Ce,_t=be.name,Ue=[_t,be.view,tt,it,mt,xt,Ie].join("|");z!==Ue&&(z=Ue,v.textContent=_t,T.textContent=tt,m.dataset.view=be.view,m.title="\u67E5\u770B\u76F8\u5173\u673A\u4F4D "+String(be.view).padStart(3,"0"),b.textContent=it,b.setAttribute("aria-label",it+(w?"":"\uFF0C"+(We?te.stops[0].name:Ae?_t:Ce.name))),b.title=it+"\uFF08P\uFF09",M.disabled=xt<0,x.disabled=Ie,M.title=xt<0?"\u5DF2\u5728\u8D77\u70B9":"\u8DF3\u5230\u4E0A\u4E00\u7AD9 \xB7 "+te.stops[xt].name,x.title=Ie?"\u5DF2\u5728\u7EC8\u70B9":"\u8DF3\u5230\u4E0B\u4E00\u7AD9 \xB7 "+Ce.name,M.setAttribute("aria-label",M.title),x.setAttribute("aria-label",x.title),S.textContent=mt,S.setAttribute("aria-label","\u9009\u62E9\u8DEF\u7EBF\u548C\u7AD9\u70B9\uFF0C\u5F53\u524D\u7B2C "+mt+" \u7AD9"),_.classList.toggle("sp-walking",!!w));let He=Math.round(ye/te.length*1e3);y.dataset.f!==String(He)&&(y.dataset.f=He,y.style.transform="scaleX("+He/1e3+")")}function $(){let q=N.stops[E.last],te=N.stops[E.next];return te&&te.at-E.s<E.s-q.at?E.next:E.last}function X(){if(!(!N||!l())){if(w){I(),h();return}if(ae(),E.off)return W(N,$());if(E.next>=N.stops.length)return W(oc(N),0);D=E.next,w=Yu(N,o(),E.s,N.stops[D].at),R=performance.now(),h(),ae(),o().request(),p("\u524D\u5F80"+N.stops[D].name+"\uFF0C\u6309 P \u6216\u8F6C\u52A8\u89C6\u89D2\u53EF\u6682\u505C\u3002")}}function re(){if(!w)return!1;if(!l()||document.hidden||!o().mode.grounded)return I(),!1;let q=performance.now(),te=Math.max(0,(q-R)/1e3);R=q;let Pe=w.step(te);if(Pe==="moving")return!0;if(I(),Pe==="arrived"){P=D,_.dataset.stationKey=xr(N,P),!N.inside&&n[N.stops[D].view]?.site?s(n[N.stops[D].view].site):g();let ye="\u5DF2\u5230\u8FBE"+N.stops[P].name;d(ye,2250),p(ye)}else d("\u524D\u65B9\u53D7\u963B\u3002\u53EF\u4EE5\u81EA\u884C\u7ED5\u884C\uFF0C\u6216\u70B9\u7BAD\u5934\u5207\u6362\u7AD9\u70B9\u3002",3700);return!1}return _.addEventListener("click",q=>{let te=q.target.closest("[data-travel]")?.dataset.travel;if(!N||!te)return;if(te==="follow"){X();return}I(),ae();let Pe=N,ye=E;if(te==="photo"){let Ae=+m.dataset.view;a(Ae,"views",n[Ae].site)}if(te==="list"&&u("routes",Pe,ye.last),te==="prev"&&W(Pe,Math.abs(Pe.stops[ye.last].at-ye.s)<.32?ye.last-1:ye.last),te==="next"&&W(Pe,ye.next),te==="off"&&(A(),g(),h(),p("\u5DF2\u6536\u8D77\u8DEF\u7EBF\uFF0C\u53EF\u7EE7\u7EED\u6B65\u884C\u3002")),te==="face"){let Ae=So(Pe,ye.s);o().aimAt(Ae.az,Ae.tilt),h()}}),i.addEventListener("pointerdown",q=>{!b.contains(q.target)&&!q.target.closest("#spMini")&&I()},!0),i.addEventListener("wheel",I,{capture:!0,passive:!0}),window.addEventListener("blur",I),document.addEventListener("visibilitychange",()=>{document.hidden&&I()}),document.addEventListener("keydown",q=>{!N||!l()||q.ctrlKey||q.metaKey||q.altKey||q.isComposing||q.target.closest("input,select,textarea,[contenteditable]")||(q.code==="KeyP"?(q.repeat||X(),q.preventDefault()):q.code!=="Tab"&&!((q.key==="Enter"||q.key===" ")&&q.target===b)&&I())},!0),{menu:O,pause:I,clear:A,accept:Q,update:K,step:re,get current(){return N},get link(){return N?xr(N,P):""},from:ac,start:({route:q,i:te})=>W(q,te)}}function ed(i,e,t,n,s,r){let a=i.querySelector("#spMini"),l=a.querySelector("canvas").getContext("2d"),c=new Image,u=200,p=154,d=!0,h=!1,g="",_,f;c.onload=()=>{h=!0,s()?.request()},a.addEventListener("click",()=>{d=!d,a.setAttribute("aria-expanded",String(d)),a.setAttribute("aria-label",d?"\u6536\u8D77\u6B65\u884C\u5C0F\u5730\u56FE":"\u5C55\u5F00\u6B65\u884C\u5C0F\u5730\u56FE"),a.title=d?"\u6B63\u5317\u5411\u4E0A\uFF0C\u70B9\u51FB\u6536\u8D77\u5C0F\u5730\u56FE":"\u5C55\u5F00\u6B65\u884C\u5C0F\u5730\u56FE",r(),s().request()});function m(y,b,M,x,S="#fff",N=2){l.beginPath(),l.arc(y,b,M,0,2*Math.PI),l.fillStyle=x,l.fill(),N&&(l.strokeStyle=S,l.lineWidth=N,l.stroke())}function v(y,b){l.lineWidth=b,l.strokeStyle=y,l.stroke()}function T(y,b){if(!y)return[b.x,b.y,.96];if(y!==_){_=y;let w=y.pts.map(D=>D[0]),R=y.pts.map(D=>D[1]);f=[Math.min(...w),Math.min(...R),Math.max(...w),Math.max(...R)]}let M=Math.min(b.x,f[0]),x=Math.max(b.x,f[2]),S=Math.min(b.y,f[1]),N=Math.max(b.y,f[3]),P=Math.min((u-58)/Math.max(.1,x-M),(p-62)/Math.max(.1,N-S),y.inside?4:1.24);return[(M+x)/2,(S+N)/2,P]}return function(b,M,x){if(!d||i.classList.contains("sp-clean")||(c.src||(c.src=t(2)),!h))return;let{az:S,fov:N}=s().cursor,P=[b.x,b.y,S,N,x,M?.id,M?.backward].join("/");if(g===P)return;g=P;let[w,R,D]=T(M,b),E=$=>u/2+($-w)*D,z=$=>p/2-($-R)*D,B=D*e.ortho,O=B/e.ratio;if(l.setTransform(2,0,0,2,0,0),l.fillStyle="#e0e9e6",l.fillRect(0,0,u,p),l.drawImage(c,E(e.eye[0])-B/2,z(e.eye[1])-O/2,B,O),l.fillStyle="rgba(9,42,52,.17)",l.fillRect(0,0,u,p),l.lineCap=l.lineJoin="round",M){l.beginPath();for(let[$,X]of M.pts)l.lineTo(E($),z(X));v("rgba(255,255,255,.95)",6),v("#006759",3);for(let $ of M.stops){let[X,re]=M.pts[$.i];m(E(X),z(re),3.45,"white","#00564d",1.85)}}let I=E(b.x),A=z(b.y),H=-Math.PI/2-S,W=0;for(let $ of n){let[X,re]=$[x?3:2],q=E(X),te=z(re);q<8||te<8||q>u-8||te>p-8||Math.hypot(X-b.x,re-b.y)>135||(W++,Math.hypot(q-I,te-A)<15&&(l.beginPath(),l.moveTo(q,te),q=I+(I>u/2?-22:22),te=A+(Math.sin(H)<0?18:-18),l.lineTo(q,te),v("#fff",3.8),v("#8b4306",1.8)),l.fillStyle="#8b4306",l.fillRect(q-6,te-6,12,12),l.strokeStyle="#fff",l.lineWidth=1.5,l.strokeRect(q-6,te-6,12,12),l.beginPath(),l.moveTo(q-2.4,te+3),l.lineTo(q-2.4,te-3),l.lineTo(q+2.4,te-3),l.lineTo(q+2.4,te+3),v("#fff",1.45))}let Q=Math.max(.27,Math.min(1.16,N*Math.PI/360));l.beginPath(),l.moveTo(I,A),l.arc(I,A,28,H-Q,H+Q),l.closePath(),l.fillStyle="rgba(15,95,191,.60)",l.fill(),v("#fff",1.35),m(I,A,6.1,"#075cbd","#fff",2.45),m(16,16,11,"#f8fcfb","#153945",.7),l.fillStyle="#113f50",l.textAlign="center",l.font="bold 12px system-ui",l.fillText("N",16,20);let ae=[1,2,5,10,20,50,100,200,500].filter($=>$*D<45).at(-1)||1,K=10+ae*D;l.beginPath(),l.moveTo(10,p-13),l.lineTo(10,p-9),l.lineTo(K,p-9),l.lineTo(K,p-13),v("#123743",4.3),v("#fff",1.8),l.textAlign="left",l.font="600 12px system-ui",l.lineWidth=3.1,l.strokeStyle="#123743",l.fillStyle="#fff",l.strokeText(ae+" \u7C73",9,p-17),l.fillText(ae+" \u7C73",9,p-17)}}var vr=[[137,"\u5609\u56FE",[-163.812,213.072,1.085],[-167.658,215.685,1.099],[-.8271,.5621]],[421,"\u5FB7\u624D\u9986",[-235.247,343.123,.199],[-238.151,344.692,.217],[-.8797,.4754]],[449,"\u5F00\u7269\u9986",[-135.256,462.832,.81],[-138.556,462.798,.81],[-.99995,-.0104]],[465,"\u667A\u4FE1\u9986",[-145.076,332.326,.267],[-142.372,330.435,.266],[.8196,-.573]],[499,"\u5B81\u8FDC\u9986",[-276.791,485.868,.587],[-279.616,487.573,.595],[-.8561,.5168]],[502,"\u81F4\u81FB\u697C",[-343.21,388.883,.267],[-346.022,390.609,.273],[-.8523,.523]],[330,"\u83DC\u9E1F\u9A7F\u7AD9",[491.6836,311.159,.1399],[491.9763,307.872,.1599],[.088683,-.99606]],[39,"\u540C\u6D4E\u90AE\u5C40",[285.88049,290.67263,.09912],[286.30747,286.41499,.13696],[.09979,-.99501]],[317,"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",[396.9944,144.6644,.1799],[399.7639,142.8701,.1799],[.83925,-.543746]],[322,"\u53CB\u56ED9\u201310\u53F7\u697C",[426.7289,223.2807,.1799],[429.9659,222.639,.1799],[.980913,-.194448]],[344,"\u897F\u5317\u98CE\u5473\u9910\u5385",[275.4837,312.2963,.301],[275.1292,315.5772,.564],[-.10742,.994214]],[261,"\u590F\u83FD\u82D1\u5317\u95E8",[660.6792,-153.806,.082],[658.8568,-156.5572,.196],[-.552228,-.833693]],[348,"\u68A6\u60F3\u5609\u56ED",[329.7907,197.1996,.1455],[331.5011,200.0217,.165],[.518309,.855194]],[253,"\u670B\u56ED7\u53F7\u697C",[606.4652,-167.076,.1621],[608.2876,-164.3248,.2109],[.552228,.833693]],[170,"\u901A\u8FBE\u9986\u897F\u95E8",[-50.7229,433.7575,.3081],[-48.0382,431.8386,.2981],[.813549,-.581496]],[85,"\u827A\u5609\u697C\u5357\u95E8",[245.6134,-126.6451,.186],[247.4778,-123.9222,.208],[.564967,.825113]],[82,"\u827A\u5609\u697C\u5317\u95E8",[322.9419,-85.4484,.1851],[321.0775,-88.1712,.208],[-.564967,-.825113]],[123,"\u590D\u697C\u897F\u95E8",[132.4878,121.3919,.082],[135.1708,119.4705,.2],[.813018,-.582239]],[135,"\u534E\u697C\u95E8\u5385",[252.0784,90.3506,.082],[253.9754,93.051,.1831],[.574824,.818277]],[69,"\u4F53\u80B2\u4E2D\u5FC3\u4E8C\u5C42",[163.0274,587.7388,6.2229],[163.1455,591.0367,6.2839],[.035771,.99936]],[273,"\u8D5B\u8247\u8247\u5E93",[-545.886,245.827,.228],[-542.586,245.827,.2329],[1,0]]],sd=[["\u6821\u56ED\u6F2B\u6B65",[[517,"\u5927\u5B66\u6865\u6B65\u884C\u53E3"],[17,"\u5357\u95E8\u6821\u540D\u77F3"],[20,"\u5609\u56ED\u5E7F\u573A"],[519,"\u6C34\u4E2D\u4E09\u91CD\u95E8"],[29,"\u6797\u95F4\u7816\u5ECA"],[521,"\u4E2D\u592E\u5927\u9053\u6811\u836B"],[26,"\u8774\u8776\u6865"],[22,"\u680B\u6881\u8DEF"],[27,"\u87E0\u9F99\u5E7F\u573A"],[414,"\u4EF0\u671B\u661F\u7A7A"],[412,"\u901A\u8FBE\u82B1\u56ED"],[235,"\u827A\u5609\u4E1C\u5ECA"],[394,"\u540C\u8015\u5C0F\u56ED"]]],["\u697C\u5B87\u5165\u53E3",vr.map(([i,e])=>[i,e])],["\u8D70\u697C\u68AF",[[901,"\u5609\u56FE\u6298\u8FD4\u697C\u68AF"],[902,"\u590D\u697C\u87BA\u65CB\u697C\u68AF"],[903,"\u5FB7\u624D\u9986\u76F4\u68AF"],[904,"\u4F53\u80B2\u4E2D\u5FC3\u5916\u9636"],[905,"\u5B9E\u9A8C\u5267\u573A\u4FA7\u68AF"]]],["\u5BA4\u5185\u63A8\u7ED8",[[138,"\u5609\u56FE\u5171\u4EAB\u5927\u5385"],[144,"\u9AD8\u5C42\u9605\u89C8\u533A"],[202,"\u6CF3\u9986\u6807\u51C6\u6C60"],[347,"\u897F\u5317\u98CE\u5473\u9910\u5385"],[426,"\u5FB7\u624D\u9986\u95E8\u5385"],[451,"\u5F00\u7269\u9986\u4E2D\u5EAD"],[466,"\u667A\u4FE1\u9986\u95E8\u5385"],[482,"\u5B81\u8FDC\u9986\u8F66\u5C55"],[493,"\u7A97\u524D\u7684\u94A2\u7434"],[556,"\u90AE\u5C40\u5496\u5561\u53F0"],[527,"\u53CB\u56ED\u9636\u68AF\u5EA7"],[529,"X \u5A92\u4F53\u5B9E\u9A8C\u5BA4 \xB7 \u65B9\u6848"],[506,"\u81F4\u81FB\u697C\u95E8\u5385"],[510,"\u5B9E\u8BAD\u5927\u5385"],[515,"\u6FC0\u5149\u5207\u5272\u673A\u623F"]]]],td=new Map([[901,["0",[-176.9639,232.1004,1.095],[-.827081,.562083],!0,"\u6CBF\u697C\u68AF\u76F4\u884C\uFF0C\u5230\u5E73\u53F0\u540E\u5411\u53F3\u6298\u8FD4\u3002"]],[902,["13",[141.252844,116.1808,.1831],[-.81398,.580893],!0,"\u5411\u524D\u7EA6\u56DB\u7C73\uFF0C\u6CBF\u5185\u5708\u6301\u7EED\u5411\u5DE6\u8F6C\u3002"]],[903,["25",[-238.626,344.136,.217],[-.879748,.47544],!0,"\u6CBF\u76F4\u68AF\u5411\u524D\u8D70\uFF0C25 \u7EA7\u540E\u5230\u8FBE\u4E0A\u5C42\u5E73\u53F0\u3002"]],[904,["34",[178.478,552.078,.138],[-.213,.977],!1,"\u6CBF\u5F69\u7ED8\u53F0\u9636\u76F4\u884C\uFF0C\u5230\u4E0A\u5C42\u5E73\u53F0\u540E\u5411\u5DE6\u8F6C\u3002"]],[905,["21",[-385.09152,97.44859,.198],[-.007102,.999975],!0,"\u76F4\u4E0A 10 \u7EA7\uFF0C\u5230\u5E73\u53F0\u4E2D\u592E\u53F3\u8F6C\uFF0C\u518D\u4E0A 12 \u7EA7\u5230\u63A7\u5236\u5BA4\u3002"]]]),lc=new Map(sd.flatMap(([,i])=>i));function bx(i){let e="walk/"+String(i).padStart(3,"0")+".jpg";return globalThis.CAMPUS?.files?.[e]||"\u5BFC\u89C8\u8D44\u6E90/"+e}var nd=([i,e,t])=>({x:i,y:e,z:t}),id=i=>Math.max(-.46,Math.min(.45,i));function rd({panel:i,V:e,P:t,insideSet:n,H:s,ic:r,engine:a,active:o,snapshot:l,prepare:c,accept:u,restore:p,focusCanvas:d,notify:h,announce:g,setHash:_,mark:f,photoURL:m,openImage:v}){let T=i.querySelector("#spTrails"),y=i.querySelector("#spStops"),b=i.querySelector("#spPace"),M=i.querySelector("#spDoor"),x,S=0,N=-1,P=null,w=!1,R=0,D=T.querySelector("#spTrailTabs"),E=Qu({panel:i,H:s,ic:r,V:e,mark:f,photoURL:m,openImage:v,engine:a,active:o,land:W,choose:O,announce:g,notify:h,focusCanvas:d,setHash:_}),z=ed(i,e[2],m,vr,a,d);function B($,X,re){for(let q of D.children)q.setAttribute("aria-pressed",String(q.dataset.sectionId===$));for(let q of y.children)q.hidden=$!=="all"&&$!==q.dataset.section;i.querySelector("#spTrailBody").scrollTop=0,E.menu.select($==="routes",X,re)}D.addEventListener("click",$=>{let X=$.target.closest("[data-section-id]");X&&B(X.dataset.sectionId)});function O($="all",X,re){y.children.length||(y.innerHTML=sd.map(([q,te],Pe)=>`<section data-section="${Pe}"><h3>${q}</h3><div class="sp-start-grid">${te.map(([ye,Ae])=>`<button type="button" data-start="${ye}"><img src="${bx(ye)}" alt="" loading="lazy" decoding="async"><span>${s(Ae)}</span></button>`).join("")}</div></section>`).join(""));for(let q of y.querySelectorAll("[data-start]"))+q.dataset.start===R&&a().mode.grounded?q.setAttribute("aria-current","location"):q.removeAttribute("aria-current");E.pause(),T.showModal(),B($,X,re)}function I($,X,re=!1){let[q,,te,Pe,[ye,Ae]]=$,[Be,Ie,Ce]=X?Pe:te,Qe=re?1.32:0,We=X||re?1:-1,Xe=X&&q===123?"\u6CBF\u82B1\u575B\u53F3\u4FA7\u7ED5\u884C\uFF0C\u53EF\u4EE5\u8D70\u5230\u87BA\u65CB\u697C\u68AF\u3002":null;return{id:re?q:0,key:e[q].site,inside:X,hint:Xe,raised:Ce>2.65,radius:.72,eye:{x:Be-ye*Qe,y:Ie-Ae*Qe,z:Ce+hn},az:Math.atan2(-ye*We,Ae*We),tilt:re?-.109:-.018}}function A($){if(td.has($)){let[Ae,[Be,Ie,Ce],[Qe,We],Xe,ct]=td.get($);return{id:0,stop:$,key:Ae,inside:Xe,eye:{x:Be,y:Ie,z:Ce+hn},hint:ct,az:Math.atan2(-Qe,We),tilt:$===902?.035:-.151,radius:0}}let X=vr.find(Ae=>Ae[0]===$);if(X)return I(X,!1,!0);let re=e[$];if(!re)return null;let[q,te,Pe]=re.direction||re.dir,ye=$===17?{x:-160.754,y:-241.308,z:1.786}:nd(re.eye);return{id:$,key:re.site,eye:ye,inside:n.has($),az:$===17?Math.atan2(-13.704,11.808):Math.atan2(-q,te),tilt:$===17?-.02:id(Math.asin(-Math.min(1,Math.max(-1,Pe))))}}function H($){let{eye:X,mode:re,cursor:q,chosen:te,current:Pe}=$,ye=re.inside;if(ye||!q.ortho&&X[2]>-3.7&&(X[2]<7||re.walk&&X[2]<116))return{id:Pe,eye:nd(X),key:re.key,az:q.az,tilt:id(q.tilt),inside:ye,era:re.era,radius:X[2]<7?void 0:10};if(!te||te==="overview")return A(17);let Ae=vr.find(([Xe])=>e[Xe].site===te)?.[0]||[...lc.keys()].find(Xe=>e[Xe]?.site===te&&!n.has(Xe)),Be=t[te]?.views?.find(Xe=>!n.has(+Xe)&&e[Xe].eye[2]<4.2&&e[Xe].eye[2]>1);if(Ae||Be)return A(Ae||+Be);let[Ie,Ce,Qe]=t[te].xy,We=Math.min(55,Math.max(12,Qe*1.5));return{id:0,key:te,eye:{x:Ie+We*Math.sin(q.az),y:Ce-We*Math.cos(q.az),z:1.75},inside:!1,az:q.az,tilt:-.11}}async function W($,X=!1){if(!$||!o())return;E.pause();let re=l();c();let q=++S,te=()=>S===q&&o(),Pe=setTimeout(()=>{te()&&h("\u6B63\u5728\u68C0\u67E5\u5730\u9762\u548C\u901A\u884C\u7A7A\u95F4\u2026",5e3)},430),ye;try{ye=await a().pedestrian($,te)}catch(Ae){console.warn("\u6B65\u884C\u8D77\u70B9",Ae),ye="error"}finally{clearTimeout(Pe)}if(!(ye==="cancel"||!te())){if(ye!=="ok"){h(ye==="blocked"?"\u8FD9\u91CC\u6CA1\u6709\u5408\u9002\u7684\u843D\u811A\u70B9\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u6216\u5728\u56FE\u5C42\u4E2D\u9009\u62E9\u300C\u9009\u70B9\u6B65\u884C\u300D\u3002":"\u6B65\u884C\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u5BFC\u89C8\u8D44\u6E90\u3002",4800),d();return}if(re.mode.grounded||(x=re),$.restore){let{cursor:Ae,options:Be}=$,Ce=a().eyeOf().z-$.eye.z;a().style({...Be,hover:"",key:$.key,walk:!0,grounded:!0}),a().fly({...Ae,z:Ae.z+Ce},!0)}return R=X?$.stop||$.id:0,E.accept($),u($),$.hint&&h($.hint,4100),g("\u5F00\u59CB\u6B65\u884C\uFF0C"+($.route?.stops[$.station]?.name||lc.get($.stop||$.id)||t[$.key]?.name||"\u5F53\u524D\u4F4D\u7F6E")+"\u3002\u6309 G \u8FD4\u56DE\uFF0C\u6309 R \u6362\u8D77\u70B9\u3002"),!0}}function Q(){++S;let $=x;x=null,R=0,E.clear(),p($)}function ae($,X){if(!$.grounded){E.link&&E.clear();return}E.update(X),z(X,E.current,$.inside);let re=Math.floor(a().trail.meters);N!==re&&(N=re,b.textContent=re<1e3?re+" \u7C73":(re/1e3).toFixed(2)+" \u516C\u91CC");let q=null;for(let te of vr){let[,,Pe,ye,[Ae,Be]]=te,[Ie,Ce,Qe]=$.inside?ye:Pe,We=X.x-Ie,Xe=X.y-Ce,ct=te[0]===317?1.95:1.8;if(!(Math.abs(X.z-hn-Qe)>.55||Math.abs(We*Ae+Xe*Be)>ct||Math.abs(We*Be-Xe*Ae)>1.5)){q=te;break}}if(!(q===P&&$.inside===w)&&(w=$.inside,P=q,M.hidden=!P,P)){let te=$.inside?"\u56DE\u5230\u5BA4\u5916":"\u8FDB\u5165"+P[1];M.innerHTML=s(te)+r("right"),M.title=te+"\uFF08\u56DE\u8F66\u5207\u6362\u4F4D\u7F6E\uFF09",M.setAttribute("aria-label",te)}}function K($){return W(A($),!0)}return{choose:O,start:K,land:W,exit:Q,update:ae,dialog:T,course:E,has:$=>lc.has($)||!!e[$],toggle(){if(a().mode.grounded)return Q();let $=l(),X=H($);return W(X,!!X.id&&!$.mode.inside&&($.cursor.ortho||$.eye[2]>=7))},door(){return!P||!a().mode.grounded?!1:(W(I(P,!a().mode.inside)),!0)},get anchor(){return a()?.mode.grounded?R:0},forget(){++S,x=null,R=0,E.clear()},cancel(){++S,E.pause()}}}function ad(i,{D:e,H:t,ic:n}){let s=new Map;for(let l of Object.values(e.places)){let c=l.reg?l.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(c)||s.set(c,[]),s.get(c).push(l)}let r=[...s].map(([l,c])=>`<optgroup label="${t(l)}">${c.filter(u=>u.id!=="overview").map(u=>`<option value="${t(u.id)}">${t(u.name)}</option>`).join("")}</optgroup>`).join(""),a=(l,c,u,p="")=>`<button type="button" data-cmd="${l}" title="${u}" aria-label="${u}" ${p}>${n(c)}</button>`,o=(l,c,u=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${l}"${u?" checked":""}><span>${c}</span></label>`;return i.innerHTML=`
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
      <button id="spMini" type="button" aria-expanded="true" aria-label="\u6536\u8D77\u6B65\u884C\u5C0F\u5730\u56FE" title="\u6B63\u5317\u5411\u4E0A\uFF0C\u70B9\u51FB\u6536\u8D77\u5C0F\u5730\u56FE">
        <canvas width="400" height="308" aria-hidden="true"></canvas>
        <span class="sp-mini-fold">${n("down")}</span>
        <span class="sp-mini-open">${n("map")}\u5C0F\u5730\u56FE</span>
      </button>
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
          <button type="button" data-cmd="share">${n("link")}\u590D\u5236\u89C6\u89D2\u94FE\u63A5</button>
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
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function od(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:l,focusCanvas:c,view:u}=e,p=location.hostname==="127.0.0.1"&&location.protocol==="http:",d=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),g=i.querySelector('[data-cmd="refine"]'),_=0,f=!1,m=!1,v="",T="",y=0,b=!1,M=()=>m||!h.hidden,x={"Content-Type":"application/json","X-Jiading-Viewer":"1"},S=async(I,A={})=>{let H=await fetch("frame/"+I,{method:"POST",cache:"no-store",headers:x,body:JSON.stringify(A)}),W=await H.json();if(!H.ok)throw Error(W.message||"\u8FDE\u63A5\u5931\u8D25");return W};async function N(){if(p){try{f=(await S("alive")).ready===!0}catch{f=!1}P()}}function P(){g.setAttribute("aria-pressed",String(!d.hidden)),i.classList.toggle("sp-detail",!d.hidden),i.classList.toggle("sp-rendering",m)}function w(){!p||b||(b=!0,N(),setInterval(N,13e3),S("recall").then(({camera:I})=>{I&&e.remember(I)}).catch(()=>{}),window.addEventListener("pagehide",()=>{f&&fetch("frame/bye",{method:"POST",headers:x,body:"{}",keepalive:!0}).catch(()=>{})}))}function R(){!m&&h.hidden||(++_,v&&m&&f&&S("cancel",{id:v}).catch(()=>{}),v="",m=!1,T="",d.style.opacity="1",d.hidden=!0,d.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),P())}function D(I){m&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=I,h.hidden=!1)}function E(){!p&&globalThis.CAMPUS?.files?l("\u5355\u6587\u4EF6\u6C99\u76D8","<p>\u4F60\u53EF\u4EE5\u81EA\u7531\u7F29\u653E\u3001\u6B65\u884C\u548C\u67E5\u770B\u5185\u5D4C\u56FE\u96C6\u3002\u82E5\u8981\u4ECE\u5F53\u524D\u89D2\u5EA6\u91CD\u65B0\u6E32\u67D3\u5149\u5F71\uFF0C\u8BF7\u5728\u914D\u6709 Blender \u7684\u5B8C\u6574\u9879\u76EE\u4E2D\u8FD0\u884C <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002</p>"):p?l("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):l("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let z=I=>new Promise(A=>setTimeout(A,I));async function B(){if(M()){R();return}if(p&&!f&&await N(),!f){E();return}let I=r().mode;if(I.cut<90||I.isolate||I.clay){l("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let A=++_;m=!0,y=performance.now(),P();try{if(await r().idle(),A!==_||!a())return;let H=r().frame();H.view=u(),D("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let W=await S("make",H);if(A!==_){S("cancel",{id:W.id}).catch(()=>{});return}v=W.id;for(let Q=0;Q<1200&&A===_;Q++){if(await z(Q<20?370:760),A!==_)return;let ae=await S("state",{id:v});if(A!==_)return;if(ae.phase==="failed")throw Error(ae.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(ae.phase==="canceled"){R();return}if(ae.phase==="done"){if(T="frame/result/"+v+".jpg",d.src=T,await d.decode(),A!==_)return;m=!1,d.hidden=!1,P();let $=((performance.now()-y)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${$} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${T}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let K=Math.floor((performance.now()-y)/1e3);D(`${ae.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${K} \u79D2`)}if(A===_)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(H){if(A!==_)return;R(),l("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(H.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function O(I){!T||m||(d.style.opacity=I?"0":"1")}i.addEventListener("click",I=>{let A=I.target.closest("button")?.dataset.r;A==="cancel"&&(R(),c()),A==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),B())}),h.addEventListener("pointerdown",I=>{let A=I.target.closest('[data-r="compare"]');A&&(A.setPointerCapture(I.pointerId),O(!0))});for(let I of["lostpointercapture","pointerup","pointercancel"])h.addEventListener(I,()=>O(!1),!0);window.addEventListener("blur",()=>O(!1));for(let I of["keydown","keyup"])h.addEventListener(I,A=>{!A.target.closest('[data-r="compare"]')||![" ","Enter"].includes(A.key)||(A.preventDefault(),O(I==="keydown"))});return{connect:w,open:B,showing:M,sync:P,discard:R,idle(){},host:p,async remember(I){if(p)return await S("bookmark",I)}}}var ld=["walk","grounded","inside","gold","night","clay","city","train","recital","trees","people","names","tint","isolate","focal"],hc=[0,38,100,185,323],cc=["roll","sx","sy","clip"],uc=["fx","fy","fz"],Jt=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Sx=/^[a-zA-Z0-9_-]{1,48}$/,wx=i=>btoa(String.fromCharCode(...i)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");function Tx(i,e){return["x","y","z"].every(t=>Jt(i[t],-15e3,15e3))&&Jt(i.d,.075,11200)&&Jt(i.az,-Math.PI-1e-9,Math.PI+1e-9)&&Jt(i.tilt,-Math.PI/2,Math.PI/2)&&Jt(i.fov,3.2,136)&&(!e.grounded||e.walk)&&!(i.ortho&&e.walk)&&Jt(i.roll,-3.15,3.15)&&Jt(i.sx,-4,4)&&Jt(i.sy,-4,4)&&Jt(i.clip,0,200)&&Jt(e.sunAz,-180,194)&&Jt(e.sunEl,3,87)&&Jt(e.lowEl,3,87)&&hc.includes(e.era)&&!(e.clay&&(e.night||e.gold))&&Jt(e.roof,0,1)&&(e.cut===165||Jt(e.cut,-5.4,78))&&(!e.focal||Jt(e.strength,1,100)&&uc.every(t=>Jt(e[t],-18e3,18e3)))}function dc({cursor:i,mode:e,chosen:t,current:n=0}){let s=t&&t!=="overview"?t:e.key==="overview"?"overview":"";if(!Tx(i,e)||s&&!Sx.test(s)||!Number.isInteger(n)||!Jt(n,0,65535))return null;let r=new Uint8Array(160),a=new DataView(r.buffer),o=0,l=h=>a.setUint8(o++,h),c=h=>{a.setInt16(o,h),o+=2},u=(h,g)=>{a.setInt32(o,Math.round(h*g)),o+=4},p=h=>{a.setFloat64(o,h),o+=8},d=cc.some(h=>i[h]!==0);c(ld.reduce((h,g,_)=>h|+!!e[g]<<_,i.ortho?32768:0)),l(hc.indexOf(e.era)|(d?8:0)),c(n);for(let h of["sunAz","sunEl","lowEl"])c(Math.round(e[h]*100));c(Math.round(e.cut*10)),l(Math.round(e.roof*100));for(let h of["x","y","z","d"])p(i[h]);if(u(i.az,5e8),u(i.tilt,1e9),u(i.fov,1e6),d)for(let h of cc)u(i[h],1e7);if(e.focal){l(e.strength);for(let h of uc)p(e[h])}for(let h of s)l(h.charCodeAt(0));return"c1-"+wx(r.subarray(0,o))}function cd(i,e,t){if(!/^c1-[\w-]{78,196}$/.test(i))return null;try{let n=atob(i.slice(3).replace(/-/g,"+").replace(/_/g,"/")),s=Uint8Array.from(n,v=>v.charCodeAt(0)),r=new DataView(s.buffer),a=0,o=()=>r.getUint8(a++),l=()=>{let v=r.getInt16(a);return a+=2,v},c=v=>{let T=r.getInt32(a);return a+=4,T/v},u=()=>{let v=r.getFloat64(a);return a+=8,v},p=l(),d=o(),h=l()&65535,g={era:hc[d&7]},_={ortho:!!(p&32768)};ld.forEach((v,T)=>g[v]=!!(p&1<<T));for(let v of["sunAz","sunEl","lowEl"])g[v]=l()/100;g.cut=l()/10,g.roof=o()/100;for(let v of["x","y","z","d"])_[v]=u();_.az=c(5e8),_.tilt=c(1e9),_.fov=c(1e6);for(let v of cc)_[v]=d&8?c(1e7):0;if(g.focal){g.strength=o();for(let v of uc)g[v]=u()}let f=n.slice(a)||"overview";if(!Object.hasOwn(e,f)||h&&!Object.hasOwn(t,h))return null;g.key=n.slice(a);let m={cursor:_,mode:g,chosen:f,current:h};return dc(m)===i?m:null}catch{return null}}var Ax=i=>i*Math.PI/180,Ex=(i=0,e=0,t=0)=>new j(i,e,t),hd="Jiading.inspection.angle.2";var $i=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),ud=i=>String(i).padStart(3,"0"),yr=i=>i.toFixed(1).replace(/\.0$/,""),fc=i=>i<.01?yr(i*1e3)+" \u6BEB\u7C73":i<1?yr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:l,local:c,mobile:u,short:p}=i,d=document.querySelector("#spacePage"),h=e.places,g=e.views,_=Object.values(h),f=k=>d.querySelector(k),m=k=>f('[data-cmd="'+k+'"]'),v=ad(d,i),T=m("dof").querySelector(".ic"),y=f("#spScene"),b=f("#spPlace"),M=f("#spInfo"),x=f("#spStatus"),S=f("#spNames"),N=f("#spHint"),P=f("#spHelp"),w=f("#spSettings"),R=f("#spNote"),D=f("#spProgress"),E=f("#spPlane"),z=f("#spRoof"),B=f("#spTape"),O=f("#spNorth .ic"),I=Hu(d,e,t,n,Se,ue,i),A,H,W=0,Q="",ae=0,K=!1,$=!1,X="",re=null,q=[],te,Pe,ye="",Ae=null,Be=()=>!!document.querySelector("dialog[open]"),Ie=()=>K&&A&&!Be(),Ce=()=>y.focus({preventScroll:!0}),Qe=I.inside,Xe=Vu(y,{local:c,limit:l,tip:N,P:h,isActive:Ie,engine:()=>A,choose:k=>h[k]&&(A.mode.walk||A.mode.inside||A.cursor.d<43?C(k):ue(k)),place:ue,home:we,focus:fe,special:ne,door:()=>$e.door(),hover:()=>!X&&!ct.showing()&&!d.classList.contains("sp-clean"),contact(){w.hidden||V(!1),Xe.resetHover(),Z()}}),ct=od(d,{ic:n,H:t,note:R,engine:()=>A,active:()=>K,notify:tt,info:it,focusCanvas:Ce,view:()=>ae,onChange:_e,remember(k){Ae||(Ae=k),_e()}}),$e=rd({panel:d,V:g,P:h,insideSet:Qe,H:t,ic:n,engine:()=>A,active:Ie,focusCanvas:Ce,notify:tt,announce:o,setHash:ve,mark:C,photoURL:s,openImage:a,snapshot:()=>({...A.frame(),chosen:Q,current:ae,cardHidden:M.hidden}),prepare:F,accept(k){Q=h[k.key]?k.key:"overview",ae=+k.id||0,Z(),qe(),ve(),_e()},restore(k){if(!k){we();return}F(),Q=k.chosen,ae=k.current,A.style({...k.mode,hover:""}),A.fly(k.cursor,!0),ve(),He(),k.cardHidden&&qe(),_e(),Ce(),o("\u5DF2\u8FD4\u56DE\u6B65\u884C\u524D\u89C6\u89D2")}});function St(){Xe.reset(),V(!1),J(),Z(),ct.discard(),$e.cancel(),$e.choose()}let xt=new Map;S.innerHTML=_.filter(k=>k.id!=="overview"&&k.tag).map(k=>`<button type="button" class="sp-label" data-place="${t(k.id)}" aria-label="${t(k.tag)}\uFF0C\u5B9A\u4F4D${t(k.name)}" tabindex="-1">${t(k.tag||p(k))}</button>`).join("");for(let k of S.children)xt.set(k.dataset.place,k);let wt=[...xt].sort(([k],[de])=>h[k].level-h[de].level);function Z(){clearTimeout(te),f("#spToast").hidden=!0}function tt(k,de=2580){Z();let xe=f("#spToast");xe.textContent=k,xe.hidden=!1,te=setTimeout(Z,de)}function it(k,de){f("#spNoteTitle").textContent=k,f("#spMessage").innerHTML=de,R.open||R.showModal()}function mt(k,de,xe,Ve){clearTimeout(Pe),k>0?Pe=setTimeout(()=>{K&&(D.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",D.hidden=!1)},255):(D.hidden=!0,Ve&&tt("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function be(k,de,xe,Ve,Ge,dt){let lt=2*Math.tan(Ax(k.fov)*.5)*k.d/Ge,st=Math.atan2(Math.sin(k.az),Math.cos(k.az)*Math.sin(k.tilt))*180/Math.PI;$i(m("top"),k.tilt>1.43),$i(m("orbit"),!xe.walk),$i(m("walk"),xe.walk&&!xe.grounded),$i(m("foot"),xe.grounded),$e.update(xe,dt.eye),O.style.transform=`rotate(${st}deg)`;let Gt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(oe=>oe/lt<Math.min(116,Ve*.23)).at(-1)||5e-5,yn=f("#spBar");yn.textContent=Gt<1?fc(Gt):Gt+" \u7C73",yn.style.width=Gt/lt+"px";let Yn=[xe.walk,xe.grounded,xe.inside,k.d<66,Ve<1060].join("/");if(ye!==Yn&&(ye=Yn,d.classList.toggle("sp-onfoot",xe.grounded),f(".sp-touch").textContent=xe.grounded?"\u5DE6\u624B\u79FB\u52A8\u3000\u53F3\u624B\u8F6C\u5934":"\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",f(".sp-desk").textContent=xe.grounded?"WASD \u6B65\u884C\u3000Shift \u52A0\u901F\u3000G \u8FD4\u56DE":xe.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":Ve<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",d.classList.toggle("sp-closeup",xe.walk||xe.inside||k.d<66)),X&&G(de,Ve,Ge),S.hidden=!xe.names||xe.inside||k.d<46||xe.walk||xe.isolate||xe.cut<90||k.tilt<.233,S.hidden)return;let Ei=[],_n=Ve<753,Ls=_n?110:70;M.hidden||Ei.push([0,Ge-M.offsetHeight-(_n?110:72),M.offsetWidth+42,Ge]),w.hidden||Ei.push([Ve-w.offsetWidth-42,0,Ve,Ge]);let Yi=Math.max(_n?7:11,Math.min(24,Math.round(Ve*Ge/46700))),L=0,Y=(oe,ee)=>{let se=h[oe],Ee=xe.key===oe;if(!Ee&&(L>=Yi||!se.tag||se.level>Math.min(3.5,Math.max(_n?1.13:.73,2300/k.d*(_n?.96:1.165))))){ee.hidden=!0;return}let[Fe,Re,De]=se.xy,Oe=Ex(Fe,Re,Math.max(2.4,De+2.5)).project(de);if(Math.abs(Oe.z)>1||Math.abs(Oe.x)>1||Math.abs(Oe.y)>1){ee.hidden=!0;return}let Je=.5*Ve*(Oe.x+1),rt=.5*Ge*(1-Oe.y)-17,ze=Math.max(28,ee.textContent.length*(_n?6.1:7.1)+13),Ze=[Je-ze,rt-18,Je+ze,rt+21];if(Ze[0]<6||Ze[2]>Ve-9||Ze[1]<Ls||Ze[3]>Ge-(_n?92:68)||Ze[2]>Ve-69&&Ze[3]>Ge/2-163&&Ze[1]<Ge/2+164||Ei.some(Pt=>!(Pt[0]>Ze[2]+7||Pt[2]+7<Ze[0]||Pt[1]>Ze[3]+5||Pt[3]+5<Ze[1]))){ee.hidden=!0;return}L++,Ei.push(Ze),ee.style.left=Je+"px",ee.style.top=rt+"px",ee.classList.toggle("selected",Ee),ee.hidden=!1};xt.has(xe.key)&&Y(xe.key,xt.get(xe.key));for(let[oe,ee]of wt)oe!==xe.key&&Y(oe,ee)}let _t={323:394,394:323,324:391,391:324,499:500,500:499};function Ue(){let k=_t[ae];if(!k)return;let de=k===499||k===500,xe=k===323||k===324||k===500;ct.discard(),J(),ae=k,A.style({era:xe?de?185:323:0,hover:""}),ve(),He(),_e();let Ve=m("year");if(Ve&&Ve.focus({preventScroll:!0}),de)return tt(xe?"\u5DF2\u5207\u6362\u5230 I \u2665 AUTO \u65E7\u5B57\u724C":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684 I \u2665 CAEE \u5B57\u724C");tt(xe?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function He(){let k=h[Q],de=g[ae];if(b.value=k?Q:"overview",M.hidden=A.mode.grounded||!de&&(!k||Q==="overview"),d.classList.toggle("sp-active",!M.hidden),d.classList.toggle("sp-angle",!!de),M.hidden){M.replaceChildren();return}let xe=k?.views?.length?k.views:k?.near||[],Ve=xe.find(Yi=>Qe.has(Yi)),Ge=de?.id||xe[0],dt={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",501:"\u6309\u7AE3\u5DE5\u7167\u7247\u53D6\u666F",502:"\u6309\u53C2\u89C2\u7167\u7247\u53D6\u666F",510:"\u5B9E\u8BAD\u5927\u5385\u63A8\u7ED8",514:"\u8BFE\u7A0B\u573A\u666F\u793A\u610F",515:"\u8BBE\u5907\u4F4D\u7F6E\u793A\u610F",185:"\u65E7\u5B57\u724C",479:"2021 \u5E74\u7167\u7247",480:"2017 \u5E74\u7167\u7247",482:"2023 \u5E74\u8F66\u5C55\u793A\u610F",499:"2026 \u5E74 5 \u6708",500:"\u65E7\u5B57\u724C\u540C\u4F4D\u63A8\u7ED8",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},lt=de?ud(de.id)+"  \xB7  "+(de.note||dt[ae]||(Qe.has(ae)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):k.reg?`${t(k.group)}${k.floor?"\u3000"+k.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",st=Ge?`<button class="sp-pic" data-sp-photo="${Ge}" aria-label="\u67E5\u770B${t(g[Ge].title)}\u7684\u6E32\u67D3\u56FE"><img src="${qi(Ge)}" alt="">${n("expand")}</button>`:"",yn=`<button data-cmd="angles">${(k?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,Yn=de?`<button data-cmd="outside">${Q==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:Ve?`<button data-go-view="${Ve}">\u8FDB\u5165\u5BA4\u5185</button>`:"",_n=ae===499||ae===500?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u9662\u540D\u4E0E\u8349\u576A\u5B57\u724C">\u5207\u6362\u81F3 ${ae===499?"AUTO":"CAEE"}</button>`:_t[ae]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${ae<390?"2026":"2025"}</button>`:Q==="26"&&[185,479,480,484].includes(ae)?'<button data-go-view="499">\u5B57\u724C\u5BF9\u7167</button>':Q==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':Yn,Ls='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';M.innerHTML=`${st}<div class="sp-info-body"><span>${lt}</span><h2>${t(de?.title||k.name)}</h2><div class="sp-jumps">${_n}${Ge?yn:""}${!de||!_n?Ls:""}</div></div>${v("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function F(){Xe.reset(),V(!1),J(),Z(),d.classList.contains("sp-clean")&&Te(!1),ct.discard()}function C(k){Q=k,ae=0,A.style({key:k,hover:""}),He(),_e(),ve(),o("\u5DF2\u9009\u4E2D "+h[k].name)}let ie=()=>A.mode.grounded&&$e.course.link?$e.course.link:$e.anchor?"w"+$e.anchor:ae?"v"+ae:Q&&Q!=="overview"?Q:"";function ve(){let k=ie(),de="#space"+(k?"/"+k:"");location.hash!==de&&history.replaceState(null,"",de)}function ue(k,de=!1,xe=!0){A&&(Object.hasOwn(h,k)||(k="overview"),F(),Q=k,ae=0,A.locate(k==="overview"?"":k,h[k],de),ve(),He(),_e(),xe&&Ce(),o(k==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[k].name))}function Se(k,de=!0){let xe=g[k];if(!xe||!A)return;F(),ae=+k,Q=xe.site;let Ve=Qe.has(ae),Ge=I.blue.has(ae);A.shoot(xe,Ve,!0),A.style({night:Ge,clay:!1}),ve(),He(),_e(),de&&Ce(),o(ud(k)+" "+xe.title+(Ve?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function we(){A.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),ue("overview")}function fe(k,de){let xe=A.focus(k,de);if(!xe){tt("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}!A.mode.grounded&&h[xe.key]&&Q!==xe.key&&C(xe.key),_e()}function he(k="top"){A&&(Z(),V(!1),Xe.reset(),I.open(k,Q==="overview"?"":Q,ae))}function _e(){let k=A.mode;d.dataset.look=k.night?"night":k.clay?"clay":k.gold?"gold":"sun",f("#spLighting").hidden=k.night||k.clay,f("#spSun").value=Math.round((450-k.sunAz)%360)%360,f("#spAltitude").value=Math.round(k.gold?k.lowEl:k.sunEl),Ot(),d.querySelectorAll("[data-tone]").forEach(de=>$i(de,de.dataset.tone===d.dataset.look)),$i(m("names"),k.names);for(let de of w.querySelectorAll("[data-opt]")){let xe=de.dataset.opt;de.checked=xe==="slice"?k.cut<90:k[xe],(xe==="isolate"||xe==="tint")&&(de.disabled=!A.valid(k.key),de.closest("label").title=de.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}E.disabled=k.cut>=90,E.disabled||(E.value=k.cut),f("#spCutLevel").textContent=E.disabled?"\u672A\u5F00\u542F":yr(k.cut)+" \u7C73",z.value=Math.round(k.roof*100),f("#spRoofLevel").textContent=z.value+"%",f("#spArch").hidden=k.key!=="34",f("#spQuality").value=k.performance,f("#spLens").hidden=!k.focal,f("#spIris").value=k.strength,f("#spBlur").textContent=k.strength+"%",m("deep").disabled=!k.focal,m("dof").textContent=k.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",m("dof").prepend(T),m("open").disabled=!ce(),ct.sync()}function V(k){w.hidden=!k,m("settings").setAttribute("aria-expanded",String(!!k)),d.classList.toggle("sp-drawer",!!k),k&&(J(),_e(),m("unsets").focus({preventScroll:!0})),A?.request()}function pe(k){if(k==="dof"&&(A.mode.clay||A.mode.cut<90)){V(!1),tt("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}V(!1),X=k,q=[],B.hidden=!1,B.querySelector("span").textContent=k==="step"?"\u9009\u62E9\u8DEF\u9762\u6216\u5BA4\u5185\u5730\u677F\u4F5C\u4E3A\u6B65\u884C\u8D77\u70B9":k==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":k==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",d.classList.add("sp-picking"),ct.discard(),Ce(),A.request()}function U(){re&&(re=null,Z())}function J(){U(),X="",q=[],B.hidden=!0,d.classList.remove("sp-picking")}function ne(k,de){if(!X)return!1;if(U(),A.isBusy()){let xe={w:y.clientWidth,h:y.clientHeight};return re=xe,tt("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),A.idle().then(()=>{re===xe&&(U(),Ie()&&xe.w===y.clientWidth&&xe.h===y.clientHeight&&ne(k,de))}),!0}if(X==="dof"){let xe=A.aperture(k,de);return xe?(J(),_e(),tt("\u7126\u5E73\u9762\u7EA6 "+(xe<10?fc(xe):yr(xe)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(tt("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(X==="step"){let xe=A.groundHit(k,de);if(!xe)return tt("\u8BF7\u70B9\u9009\u5730\u9762"),!0;let{inside:Ve,era:Ge}=A.mode;return J(),$e.land({...xe,id:0,az:A.cursor.az,tilt:0,inside:Ve,era:Ge,surface:!0,radius:1.6}),!0}if(X==="ground"){if(!A.ground(k,de))return tt("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;J(),_e(),tt("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let xe=A.hit(k,de);if(!xe)return tt("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;q.length>=2&&(q=[]),q.push(xe.p.clone());let Ve=B.querySelector("span");Ve.textContent=q.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${fc(q[0].distanceTo(q[1]))}`,A.request()}return!0}function G(k,de,xe){let Ve=q.map(lt=>lt.clone().project(k)).map(lt=>Math.abs(lt.z)<1?[(lt.x+1)*.5*de,(1-lt.y)*.5*xe]:null),Ge=B.querySelector("line"),dt=B.querySelectorAll("circle");Ge.style.display=Ve.length===2&&Ve.every(Boolean)?"":"none",dt.forEach((lt,st)=>{let Gt=Ve[st];lt.style.display=Gt?"":"none",Gt&&(lt.setAttribute("cx",Gt[0]),lt.setAttribute("cy",Gt[1]),Ge.setAttribute("x"+(st+1),Gt[0]),Ge.setAttribute("y"+(st+1),Gt[1]))})}function ce(){if(ct.host)return Ae;try{return Ae||JSON.parse(localStorage.getItem(hd)||"null")}catch{return Ae}}async function me(){let{cursor:k,mode:de}=A.frame();Ae={cursor:k,mode:de,chosen:Q,current:ae},V(!1),Ce();try{ct.host?(await ct.remember(Ae),tt("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(hd,JSON.stringify(Ae)),tt("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{tt("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}_e()}async function le(){let k=dc({...A.frame(),chosen:Q,current:ae});if(V(!1),Ce(),!k){tt("\u5F53\u524D\u6784\u56FE\u65E0\u6CD5\u751F\u6210\u94FE\u63A5\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u89C6\u89D2\u3002");return}let de=new URL(location.href);de.hash="space/"+k;let xe=de.protocol==="file:"||["localhost","127.0.0.1","[::1]"].includes(de.hostname);try{await navigator.clipboard.writeText(de.href);let Ve=xe?"\u5DF2\u590D\u5236\u672C\u673A\u94FE\u63A5\u3002\u8DE8\u8BBE\u5907\u8BF7\u5C06 #space/ \u5F00\u59CB\u7684\u90E8\u5206\u63A5\u5230\u540C\u7248\u6C99\u76D8\u5730\u5740\u540E\u3002":"\u5DF2\u590D\u5236\u89C6\u89D2\u94FE\u63A5";tt(Ve,xe?4800:2400),o(Ve)}catch{it("\u590D\u5236\u89C6\u89D2\u94FE\u63A5","<p>\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u81EA\u52A8\u590D\u5236\u3002\u8BF7\u590D\u5236\u4E0B\u65B9\u5DF2\u9009\u4E2D\u7684\u94FE\u63A5\u3002"+(xe?"\u5728\u5176\u4ED6\u8BBE\u5907\u4E0A\uFF0C\u8BF7\u5C06\u4ECE #space/ \u5F00\u59CB\u7684\u90E8\u5206\u63A5\u5230\u540C\u7248\u6C99\u76D8\u7684\u5730\u5740\u540E\u3002":"")+'</p><textarea class="sp-copy" readonly spellcheck="false" aria-label="\u89C6\u89D2\u94FE\u63A5"></textarea>');let Ve=R.querySelector("textarea");Ve.value=de.href,Ve.focus(),Ve.select()}}function Me(k=ce()){if(!k)return;let{cursor:de,mode:xe}=k;if(!de||!xe||["x","y","z","d","fov","az","tilt"].some(st=>!Number.isFinite(de[st]))||de.d<.073||de.d>13e3||Math.abs(de.x)>12e3||Math.abs(de.y)>12e3){tt("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}let Ve=Object.hasOwn(h,k.chosen)?k.chosen:"overview",Ge=g[+k.current]?+k.current:0,dt={grounded:!1};for(let st of Object.keys(A.mode))typeof xe[st]==typeof A.mode[st]&&(dt[st]=xe[st]);for(let[st,Gt]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite(dt[st])||dt[st]<3||dt[st]>87)&&(dt[st]=g[Ge]?.sun?.[st==="sunEl"?2:3]??Gt);let lt={};for(let st of["x","y","z","az","tilt","d","fov"])lt[st]=de[st];for(let st of["roll","sx","sy","clip"])lt[st]=Number.isFinite(de[st])?de[st]:0;return lt.ortho=de.ortho===!0,dt.grounded&&dt.walk&&!lt.ortho?$e.land({id:Ge,key:Ve==="overview"?"":Ve,inside:!!dt.inside,era:dt.era,eye:A.eyeOf(lt),az:lt.az,tilt:lt.tilt,fov:lt.fov,radius:0,options:dt,surface:!0,restore:!0,cursor:lt}):(F(),Q=Ve,ae=Ge,$e.forget(),dt.grounded=!1,A.style({...dt,hover:""}),A.fly(lt,!0),ve(),He(),_e(),Ce(),!0)}function Te(k){V(!1),J(),Z(),d.classList.toggle("sp-clean",k),document.body.classList.toggle("canvas-only",k),f("#spUnhide").hidden=!k,k&&Xe.resetHover(),A?.request(),Ce()}function ge(k){d.classList.toggle("sp-wide",k);let de=m("full");de.innerHTML=n(k?"exit":"expand"),de.title=k?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",de.setAttribute("aria-label",de.title),$i(de,k),A?.resize()}document.addEventListener("fullscreenchange",()=>ge(document.fullscreenElement===d));async function Le(){if(document.fullscreenElement===d||d.classList.contains("sp-wide")){if(document.fullscreenElement===d)try{await document.exitFullscreen()}catch{}ge(!1)}else try{await d.requestFullscreen({navigationUI:"hide"})}catch{ge(!0)}Ce()}function qe(){M.hidden=!0,d.classList.remove("sp-active"),b.value=h[Q]?Q:"overview",A.style({hover:"",tint:!1}),Ce()}function vt(k){Xe.reset(),$e.forget(),A.walk(k),ve(),_e(),Ce(),tt(k?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}b.addEventListener("change",()=>ue(b.value)),w.addEventListener("change",k=>{let de=k.target,xe=de.dataset.opt;if(xe==="slice"){let Ve=h[Q]?.xy?.[2]||32;A.style({cut:de.checked?l(+(Ve*.61).toFixed(1),1,78):165}),_e()}else xe&&(A.style({[xe]:de.checked}),_e());de===f("#spQuality")&&A.style({performance:de.value})});function dn(){J(),A.style({focal:!1}),_e(),V(!1),Ce(),tt("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}f("#spIris").addEventListener("input",k=>{let de=+k.target.value;A.style({strength:de}),f("#spBlur").textContent=de+"%",A.request(!0)});function Ot(){let k=+f("#spSun").value,de=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(k/45)%8]+" "+k+"\xB0";f("#spBearing").textContent=de,f("#spSun").setAttribute("aria-valuetext",de);let xe=f("#spAltitude"),Ve=xe.value+"\xB0";f("#spElevation").textContent=Ve,xe.setAttribute("aria-valuetext",Ve)}f("#spAltitude").addEventListener("input",k=>{A.style({[A.mode.gold?"lowEl":"sunEl"]:+k.target.value}),Ot()}),f("#spSun").addEventListener("input",k=>{let de=90-+k.target.value;A.style({sunAz:de<-180?de+360:de}),Ot()}),E.addEventListener("input",()=>{A.style({cut:+E.value}),f("#spCutLevel").textContent=yr(+E.value)+" \u7C73",A.request(!0)}),z.addEventListener("input",()=>{A.style({roof:+z.value/100}),f("#spRoofLevel").textContent=z.value+"%",A.request(!0)}),d.addEventListener("click",k=>{let de=k.target.closest("button");if(!de||de.closest("#spViews"))return;let{cmd:xe,tone:Ve,place:Ge,spPhoto:dt,goView:lt}=de.dataset;if(xe==="cancelStarts"){$e.dialog.close();return}if(de.dataset.start){$e.dialog.close(),$e.start(+de.dataset.start);return}if(xe==="help"){Xe.reset(),P.showModal();return}if(xe==="close"){P.close();return}if(xe==="dismiss"){R.close();return}if(A){if(Ge){ue(Ge);return}if(lt){Se(+lt);return}if(dt){a(+dt,h[Q]?.views.length?"views":"near",Q);return}if(Ve){A.style({night:Ve==="night",clay:Ve==="clay",gold:Ve==="gold"}),_e();return}switch(xe){case"map":r(Q,!0);break;case"deselect":qe();break;case"north":A.mode.grounded?A.aimAt(0):A.fly({az:0});break;case"top":A.mode.walk&&vt(!1),A.fly({tilt:A.cursor.tilt>1.43?.847:1.568});break;case"plus":A.zoom(.737);break;case"minus":A.zoom(1.357);break;case"reset":we();break;case"names":A.style({names:!A.mode.names}),_e();break;case"angles":he("site");break;case"outside":ue(Q);break;case"year":Ue();break;case"foot":$e.toggle();break;case"starts":St();break;case"door":$e.door();break;case"step":$e.dialog.close(),pe(xe);break;case"walk":vt(!0);break;case"orbit":A.mode.walk?vt(!1):Ce();break;case"settings":V(w.hidden);break;case"unsets":V(!1),m("settings").focus();break;case"ground":case"tape":case"dof":pe(xe);break;case"deep":dn();break;case"undo":J();break;case"save":me();break;case"share":le();break;case"open":Me();break;case"browse":he("search");break;case"hide":case"show":Te(xe==="hide");break;case"full":Le();break;case"refine":ct.open();break}}}),document.addEventListener("keydown",k=>{if(!Ie()||k.isComposing||k.ctrlKey||k.metaKey||k.altKey||k.defaultPrevented)return;let de=k.key.toLowerCase();if(de==="escape")if(!w.hidden)V(!1),m("settings").focus();else if(X)J();else if(d.classList.contains("sp-clean"))Te(!1);else if(ct.showing())ct.discard();else if(A.mode.grounded)$e.exit();else if(d.classList.contains("sp-wide"))Le();else if(!M.hidden)qe();else if(A.mode.walk)vt(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(k.target.tagName))return;if(de==="/")he("search");else if(de==="?")P.showModal();else if(de==="f"&&!k.repeat)vt(A.mode.grounded||!A.mode.walk);else if(de==="g"&&!k.repeat)$e.toggle();else if(de==="r"&&!k.repeat)St();else if(de==="b"&&!k.repeat)X==="dof"?J():A.mode.focal?dn():(d.classList.contains("sp-clean")&&Te(!1),pe("dof"));else if(de==="h"&&!k.repeat)Le();else if(de==="home")we();else if(de===" "&&!k.repeat&&!k.target.closest("a,button"))Te(!d.classList.contains("sp-clean"));else return}k.preventDefault()});for(let k of[P,R,$e.dialog])k.addEventListener("click",de=>{if(de.target!==k)return;let xe=k.getBoundingClientRect();(de.clientX<xe.left||de.clientX>xe.right||de.clientY<xe.top||de.clientY>xe.bottom)&&k.close()});function Cn(k){x.hidden=!1,x.innerHTML=`<p>${t(k)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,d.classList.add("sp-fail")}y.addEventListener("webglcontextlost",k=>{k.preventDefault(),x.hidden=!1,x.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),y.addEventListener("webglcontextrestored",()=>{x.hidden=!0});async function Pn(){if(!window.WebGL2RenderingContext){Cn("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let k=new po,de=await k.start();A=ku(y,k,de,{display(...xe){be(...xe),$||($=!0,x.hidden=!0,d.dataset.loaded="yes")},packet:mt,before:()=>Xe.step()||$e.course.step(),changing(){U(),ct.discard()},settled:ct.idle}),_e(),ct.connect()}catch(k){console.warn("\u4E09\u7EF4\u6C99\u76D8",k),Cn(/webgl/i.test(k.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":window.CAMPUS?.files?"\u4E09\u7EF4\u6570\u636E\u672A\u80FD\u8F7D\u5165\u3002\u8BF7\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u91CD\u65B0\u6253\u5F00\u8FD9\u4E2A\u6587\u4EF6\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(k){let de=++W,xe=K;if(K=!0,H||(H=Pn()),await H,!K||de!==W||!A)return;if(A.enable(!0),k==="browse"){!xe&&ae===0&&!Q&&ue("overview",!0,!1),ve(),he();return}I.el.open&&I.close(),$e.dialog.close();let Ve=$e.course.from(k);if(k?.startsWith("c1-")){let Ge=cd(k,h,g),dt=Ge&&await Me(Ge);if(!K||de!==W)return;dt?(history.replaceState(null,"","#space/"+k),o("\u5DF2\u6062\u590D\u5206\u4EAB\u89C6\u89D2")):(ue("overview",!0,!1),tt("\u89C6\u89D2\u94FE\u63A5\u65E0\u6548\u6216\u65E0\u6CD5\u843D\u811A\uFF0C\u5DF2\u8FD4\u56DE\u5168\u6821\u9E1F\u77B0\u3002"))}else Ve?(xe||ue("overview",!0,!1),await $e.course.start(Ve)):/^w\d+$/.test(k)&&$e.has(+k.slice(1))?(xe||ue("overview",!0,!1),await $e.start(+k.slice(1))):/^v\d+$/.test(k)&&g[k.slice(1)]?Se(+k.slice(1),xe):ue(k,!0,xe)},leave(){K=!1,Xe.reset(),Et(),ct.discard(),$e.cancel(),$e.dialog.close(),P.close(),R.close(),I.close(),J(),V(!1),document.fullscreenElement===d&&document.exitFullscreen().catch(()=>{}),ge(!1),A?.enable(!1)}};function Et(){d.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),f("#spUnhide").hidden=!0,clearTimeout(Pe),D.hidden=!0,Z()}};})();
