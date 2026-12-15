(()=>{var Mc=0,ko=1,Sc=2;var Zs=1,bc=2,us=3,_i=0,rn=1,qt=2,ni=0,ds=1,Js=2,Vo=3,Go=4,wc=5;var Li=100,Tc=101,Ac=102,Ec=103,Rc=104,Cc=200,Pc=201,Ic=202,Lc=203,Ho=204,Wo=205,Dc=206,Nc=207,Uc=208,Fc=209,Oc=210,Bc=211,zc=212,kc=213,Vc=214,Fr=0,Or=1,Br=2,is=3,zr=4,kr=5,Vr=6,Gr=7,Xo=0,Gc=1,Hc=2,Vn=0,qo=1,Yo=2,$o=3,Zo=4,Jo=5,Ko=6,jo=7;var Qo=300,Di=301,fs=302,ua=303,da=304,fi=1e3,yn=1001,Hr=1002,xt=1003,Wc=1004;var Ks=1005;var bt=1006,fa=1007;var an=1008;var mn=1009,el=1010,tl=1011,ps=1012,pa=1013,Yt=1014,Sn=1015,In=1016,ma=1017,ga=1018,Ni=1020,nl=35902,il=35899,sl=1021,rl=1022,on=1023,jn=1026,ii=1027,Ln=1028,xa=1029,Mi=1030,va=1031;var ya=1033,js=33776,Qs=33777,er=33778,tr=33779,_a=35840,Ma=35841,Sa=35842,ba=35843,wa=36196,Ta=37492,Aa=37496,Ea=37488,Ra=37489,nr=37490,Ca=37491,Pa=37808,Ia=37809,La=37810,Da=37811,Na=37812,Ua=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,ka=37818,Va=37819,Ga=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,Ya=36283,$a=36284,ir=36285,Za=36286;var Ns=2300,Wr=2301,Nr=2302,Lo=2303,Do=2400,No=2401,Uo=2402;var Xc=3200;var al=0,qc=1,si="",nn="srgb",Us="srgb-linear",Fs="linear",gt="srgb";var Ur=7680;var Yc=519,$c=512,Zc=513,Jc=514,ol=515,Kc=516,jc=517,ll=518,cl=519,Qc=35044,hl=35048;var ul="300 es",_n=2e3,Os=2001;function Cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eh(){let i=Bs("canvas");return i.style.display="block",i}var Yl={},ss=null;function dl(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function th(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=th(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=th(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in Yl||(Yl[e]=!0,Ge(...i))}function nh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ih={[Fr]:Fr,[Br]:Vr,[zr]:zr,[is]:kr,[Or]:Or,[Vr]:Br,[Gr]:Gr,[kr]:is},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$l=1234567,Ls=Math.PI/180,rs=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function Iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function Du(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function Nu(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ou(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bu(i,e){return i+Math.random()*(e-i)}function zu(i){return i*(.5-Math.random())}function ku(i){i!==void 0&&($l=i);let e=$l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vu(i){return i*Ls}function Gu(i){return i*rs}function Hu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),p=r((e-n)/2),u=a((e-n)/2),h=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*h,o*c);break;case"YXY":i.set(l*h,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*h,o*d,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,e){if(e.constructor===Float32Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rh(i,e){if(e.constructor===Float32Array)return i;let t=ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gs={DEG2RAD:Ls,RAD2DEG:rs,generateUUID:ms,clamp:lt,euclideanModulo:fl,mapLinear:Iu,inverseLerp:Lu,lerp:Ds,damp:Du,pingpong:Nu,smoothstep:Uu,smootherstep:Fu,randInt:Ou,randFloat:Bu,randFloatSpread:zu,seededRandom:ku,degToRad:Vu,radToDeg:Gu,isPowerOfTwo:Hu,ceilPowerOfTwo:Wu,floorPowerOfTwo:pl,setQuaternionFromProperEuler:Xu,normalize:rh,denormalize:sh},Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],u=r[a+0],h=r[a+1],g=r[a+2],_=r[a+3];if(p!==_||l!==u||c!==h||d!==g){let f=l*u+c*h+d*g+p*_;f<0&&(u=-u,h=-h,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+u*o,c=c*m+h*o,d=d*m+g*o,p=p*m+_*o}else{l=l*m+u*o,c=c*m+h*o,d=d*m+g*o,p=p*m+_*o;let v=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=v,c*=v,d*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[a],u=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+d*p+l*h-c*u,e[t+1]=l*g+d*u+c*p-o*h,e[t+2]=c*g+d*h+o*u-l*p,e[t+3]=d*g-o*p-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),p=o(r/2),u=l(n/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*p+c*h*g,this._y=c*h*p-u*d*g,this._z=c*d*g+u*h*p,this._w=c*d*p-u*h*g;break;case"YXZ":this._x=u*d*p+c*h*g,this._y=c*h*p-u*d*g,this._z=c*d*g-u*h*p,this._w=c*d*p+u*h*g;break;case"ZXY":this._x=u*d*p-c*h*g,this._y=c*h*p+u*d*g,this._z=c*d*g+u*h*p,this._w=c*d*p-u*h*g;break;case"ZYX":this._x=u*d*p-c*h*g,this._y=c*h*p+u*d*g,this._z=c*d*g-u*h*p,this._w=c*d*p+u*h*g;break;case"YZX":this._x=u*d*p+c*h*g,this._y=c*h*p+u*d*g,this._z=c*d*g-u*h*p,this._w=c*d*p-u*h*g;break;case"XZY":this._x=u*d*p-c*h*g,this._y=c*h*p-u*d*g,this._z=c*d*g+u*h*p,this._w=c*d*p+u*h*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],p=t[10],u=n+o+p;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*d,this.y=n+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fo=new K,Zl=new zn,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],u=n[2],h=n[5],g=n[8],_=s[0],f=s[3],m=s[6],v=s[1],w=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*f+o*w+l*M,r[6]=a*m+o*y+l*x,r[1]=c*_+d*v+p*T,r[4]=c*f+d*w+p*M,r[7]=c*m+d*y+p*x,r[2]=u*_+h*v+g*T,r[5]=u*f+h*w+g*M,r[8]=u*m+h*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*a-o*c,u=o*l-d*r,h=c*r-a*l,g=t*p+n*u+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=p*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},po=new qe,Jl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Jl,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Jl,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ot=qu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,Xr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Bs("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yu=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mo(s[a].image)):r.push(mo(s[a]))}else r=mo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var $u=0,go=new K,cn=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=bt,a=an,o=on,l=mn,c=i.DEFAULT_ANISOTROPY,d=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ms(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Qo;cn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],u=l[1],h=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(p-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(h+1)/2,T=(m+1)/2,M=(d+u)/4,x=(p+_)/4,b=(g+f)/4;return w>y&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(p-_)*(p-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(p-_)/v,this.z=(u-d)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new as(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kn=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,p,u,h,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,p,u,h,g,_,f)}set(e,t,n,s,r,a,o,l,c,d,p,u,h,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=p,m[14]=u,m[3]=h,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*d,h=a*p,g=o*d,_=o*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=h+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,h=l*p,g=c*d,_=c*p;t[0]=u+_*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=h*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,h=l*p,g=c*d,_=c*p;t[0]=u-_*o,t[4]=-a*p,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,h=a*p,g=o*d,_=o*p;t[0]=l*d,t[4]=g*c-h,t[8]=u*c+_,t[1]=l*p,t[5]=_*c+u,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-u*p,t[8]=g*p+h,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*p+g,t[10]=u-_*p}else if(e.order==="XZY"){let u=a*l,h=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=u*p+_,t[5]=a*d,t[9]=h*p-g,t[2]=g*p-h,t[6]=o*d,t[10]=_*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,Ju)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),ur.crossVectors(hn,li),s[0]=li.x,s[4]=ur.x,s[8]=hn.x,s[1]=li.y,s[5]=ur.y,s[9]=hn.y,s[2]=li.z,s[6]=ur.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],u=n[9],h=n[13],g=n[2],_=n[6],f=n[10],m=n[14],v=n[3],w=n[7],y=n[11],T=n[15],M=s[0],x=s[4],b=s[8],O=s[12],L=s[1],A=s[5],R=s[9],D=s[13],P=s[2],k=s[6],V=s[10],B=s[14],I=s[3],S=s[7],z=s[11],U=s[15];return r[0]=a*M+o*L+l*P+c*I,r[4]=a*x+o*A+l*k+c*S,r[8]=a*b+o*R+l*V+c*z,r[12]=a*O+o*D+l*B+c*U,r[1]=d*M+p*L+u*P+h*I,r[5]=d*x+p*A+u*k+h*S,r[9]=d*b+p*R+u*V+h*z,r[13]=d*O+p*D+u*B+h*U,r[2]=g*M+_*L+f*P+m*I,r[6]=g*x+_*A+f*k+m*S,r[10]=g*b+_*R+f*V+m*z,r[14]=g*O+_*D+f*B+m*U,r[3]=v*M+w*L+y*P+T*I,r[7]=v*x+w*A+y*k+T*S,r[11]=v*b+w*R+y*V+T*z,r[15]=v*O+w*D+y*B+T*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],u=e[10],h=e[14],g=e[3],_=e[7],f=e[11],m=e[15],v=l*h-c*u,w=o*h-c*p,y=o*u-l*p,T=a*h-c*d,M=a*u-l*d,x=a*p-o*d;return t*(_*v-f*w+m*y)-n*(g*v-f*T+m*M)+s*(g*w-_*T+m*x)-r*(g*y-_*M+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],u=e[10],h=e[11],g=e[12],_=e[13],f=e[14],m=e[15],v=t*o-n*a,w=t*l-s*a,y=t*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=d*_-p*g,O=d*f-u*g,L=d*m-h*g,A=p*f-u*_,R=p*m-h*_,D=u*m-h*f,P=v*D-w*R+y*A+T*L-M*O+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*D-l*R+c*A)*k,e[1]=(s*R-n*D-r*A)*k,e[2]=(_*x-f*M+m*T)*k,e[3]=(u*M-p*x-h*T)*k,e[4]=(l*L-a*D-c*O)*k,e[5]=(t*D-s*L+r*O)*k,e[6]=(f*y-g*x-m*w)*k,e[7]=(d*x-u*y+h*w)*k,e[8]=(a*R-o*L+c*b)*k,e[9]=(n*L-t*R-r*b)*k,e[10]=(g*M-_*y+m*v)*k,e[11]=(p*y-d*M-h*v)*k,e[12]=(o*O-a*A-l*b)*k,e[13]=(t*A-n*O+s*b)*k,e[14]=(_*w-g*T-f*v)*k,e[15]=(d*T-p*w+u*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,p=o+o,u=r*c,h=r*d,g=r*p,_=a*d,f=a*p,m=o*p,v=l*c,w=l*d,y=l*p,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(h+y)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(h-y)*M,s[5]=(1-(u+m))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(g+w)*x,s[9]=(f-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),l=Hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,d=1/o,p=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=p,En.elements[9]*=p,En.elements[10]*=p,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,d=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===_n)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Os)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,d=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===_n)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Os)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new K,En=new $e,Zu=new K(0,0,0),Ju=new K(1,1,1),li=new K,ur=new K,hn=new K,jl=new $e,Ql=new zn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ku=0,ec=new K,Wi=new zn,qn=new $e,dr=new K,Ts=new K,ju=new K,Qu=new zn,tc=new K(1,0,0),nc=new K(0,1,0),ic=new K(0,0,1),sc={type:"added"},ed={type:"removed"},Xi={type:"childadded",child:null},xo={type:"childremoved",child:null},fn=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new pi,n=new zn,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(tc,e)}rotateY(e){return this.rotateOnAxis(nc,e)}rotateZ(e){return this.rotateOnAxis(ic,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tc,e)}translateY(e){return this.translateOnAxis(nc,e)}translateZ(e){return this.translateOnAxis(ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ts,dr,this.up):qn.lookAt(dr,Ts,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(qn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),u=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new K(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),h=.02,g=.005;c.inputState.pinching&&u>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},fr={h:0,s:0,l:0};function vo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=fl(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vo(a,r,e+1/3),this.g=vo(a,r,e),this.b=vo(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ot.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=nn){ot.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(fr);let n=Ds(ci.h,fr.h,t),s=Ds(ci.s,fr.s,t),r=Ds(ci.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Qe;Qe.NAMES=ah;var Qn=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new K,Yn=new K,yo=new K,$n=new K,qi=new K,Yi=new K,rc=new K,_o=new K,Mo=new K,So=new K,bo=new ft,wo=new ft,To=new ft,On=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Yn.subVectors(n,t),yo.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Yn),l=Rn.dot(yo),c=Yn.dot(Yn),d=Yn.dot(yo),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,h=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bo.setScalar(0),wo.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Yn.subVectors(e,t),Rn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),_o.subVectors(e,n);let l=qi.dot(_o),c=Yi.dot(_o);if(l<=0&&c<=0)return t.copy(n);Mo.subVectors(e,s);let d=qi.dot(Mo),p=Yi.dot(Mo);if(d>=0&&p<=d)return t.copy(s);let u=l*p-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(qi,a);So.subVectors(e,r);let h=qi.dot(So),g=Yi.dot(So);if(g>=0&&h<=g)return t.copy(r);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Yi,o);let f=d*g-h*p;if(f<=0&&p-d>=0&&h-g>=0)return rc.subVectors(r,s),o=(p-d)/(p-d+(h-g)),t.copy(s).addScaledVector(rc,o);let m=1/(f+_+u);return a=_*m,o=u*m,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wt=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),mr.subVectors(this.max,As),$i.subVectors(e.a,As),Zi.subVectors(e.b,As),Ji.subVectors(e.c,As),hi.subVectors(Zi,$i),ui.subVectors(Ji,Zi),Ti.subVectors($i,Ji);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ti.z,Ti.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ti.z,0,-Ti.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ti.y,Ti.x,0];return!Ao(t,$i,Zi,Ji,mr)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,$i,Zi,Ji,mr))?!1:(gr.crossVectors(hi,ui),t=[gr.x,gr.y,gr.z],Ao(t,$i,Zi,Ji,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new K,new K,new K,new K,new K,new K,new K,new K],Cn=new K,pr=new Wt,$i=new K,Zi=new K,Ji=new K,hi=new K,ui=new K,Ti=new K,As=new K,mr=new K,gr=new K,Ai=new K;function Ao(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),d=n.dot(Ai);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ut=new K,xr=new Je,nd=0,Bt=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rh(e,this.array)}};var zs=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new Wt,Es=new K,Eo=new K,Mn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Eo)),this.expandByPoint(Es.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,vn=new $e,Ro=new fn,Ki=new K,un=new Wt,Rs=new Wt,Ht=new K,sn=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(un.min,Rs.min),un.expandByPoint(Ht),Ht.addVectors(un.max,Rs.max),un.expandByPoint(Ht)):(un.expandByPoint(Rs.min),un.expandByPoint(Rs.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ht.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(e,c),Ht.add(Ki)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new K,l[O]=new K;let d=new K,p=new K,u=new K,h=new Je,g=new Je,_=new Je,f=new K,m=new K;function v(O,L,A){c[O]=c[L]=c[A]=1,d.fromBufferAttribute(n,O),p.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),h.fromBufferAttribute(r,O),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,A),p.sub(d),u.sub(d),g.sub(h),_.sub(h);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(R),m.copy(u).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(R),o[O].add(f),o[L].add(f),o[A].add(f),l[O].add(m),l[L].add(m),l[A].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,L=w.length;O<L;++O){let A=w[O],R=A.start,D=A.count;for(let P=R,k=R+D;P<k;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new K,T=new K,M=new K,x=new K;function b(O){M.fromBufferAttribute(s,O),x.copy(M);let L=o[O];y.copy(L),y.sub(M.multiplyScalar(M.dot(L))).normalize(),T.crossVectors(x,L);let R=T.dot(l[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,R)}for(let O=0,L=n.count;O<L;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,d=new K,p=new K;if(e)for(let u=0,h=e.count;u<h;u+=3){let g=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(l.length*d),h=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*d;for(let m=0;m<d;m++)u[g++]=c[h++]}return new Bt(u,d,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let u=c[d],h=e(u,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,u=c.length;p<u;p++){let h=c[p];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let u=0,h=p.length;u<h;u++)d.push(p[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Co=new K,rd=new K,ad=new qe,dn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Co.subVectors(n,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Co),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,mi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ds,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new K,Po=new K,vr=new K,yr=new K,gi=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Po.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Po);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=yr.dot(this.direction),l=-yr.dot(vr),c=yr.lengthSq(),d=Math.abs(1-a*a),p,u,h,g;if(d>0)if(p=a*l-o,u=a*o-l,g=r*d,p>=0)if(u>=-g)if(u<=g){let _=1/d;p*=_,u*=_,h=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Po).addScaledVector(vr,u),h}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-a.x,u=e.y-a.y,h=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(d),x,b,O,L,A,R,D,P,k,V,B,I;if(y>=T&&y>=M?(O=l,R=p,k=g,I=m,l>=0?(x=c,b=d,L=u,A=h,D=_,P=f,V=v,B=w):(x=d,b=c,L=h,A=u,D=f,P=_,V=w,B=v)):T>=M?(O=c,R=u,k=_,I=v,c>=0?(x=d,b=l,L=h,A=p,D=f,P=g,V=w,B=m):(x=l,b=d,L=p,A=h,D=g,P=f,V=m,B=w)):(O=d,R=h,k=f,I=w,d>=0?(x=l,b=c,L=p,A=u,D=g,P=_,V=m,B=v):(x=c,b=l,L=u,A=p,D=_,P=g,V=v,B=m)),O===0)return null;let S=x/O,z=b/O,U=1/O,Y=L-S*R,J=A-z*R,X=D-S*k,ie=P-z*k,se=V-S*I,pe=B-z*I,de=se*ie-pe*X,Ce=Y*pe-J*se,Ve=X*J-ie*Y;if(s){if(de<0||Ce<0||Ve<0)return null}else if((de<0||Ce<0||Ve<0)&&(de>0||Ce>0||Ve>0))return null;let Ie=de+Ce+Ve;if(Ie===0)return null;let Fe=U*(de*R+Ce*k+Ve*I);return(Ie>0?Fe<0:Fe>0)?null:this.at(Fe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$r=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ac=new $e,Ei=new gi,_r=new Mn,oc=new K,Mr=new K,Sr=new K,br=new K,Io=new K,wr=new K,lc=new K,Tr=new K,Xt=class extends fn{constructor(e=new sn,t=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(Io.fromBufferAttribute(p,e),a?wr.addScaledVector(Io,d):wr.addScaledVector(Io.sub(t),d))}t.add(wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(_r.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(_r,oc)===null||Ei.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,u=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],m=a[f.materialIndex],v=Math.max(f.start,h.start),w=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,T=w;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Ar(this,m,e,n,c,d,p,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let v=o.getX(f),w=o.getX(f+1),y=o.getX(f+2);s=Ar(this,a,e,n,c,d,p,v,w,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],m=a[f.materialIndex],v=Math.max(f.start,h.start),w=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let y=v,T=w;y<T;y+=3){let M=y,x=y+1,b=y+2;s=Ar(this,m,e,n,c,d,p,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let f=g,m=_;f<m;f+=3){let v=f,w=f+1,y=f+2;s=Ar(this,a,e,n,c,d,p,v,w,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function ld(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tr);return c<t.near||c>t.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,br);let d=ld(i,e,t,n,Mr,Sr,br,lc);if(d){let p=new K;On.getBarycoord(lc,Mr,Sr,br,p),s&&(d.uv=On.getInterpolatedAttribute(s,o,l,c,p,new Je)),r&&(d.uv1=On.getInterpolatedAttribute(r,o,l,c,p,new Je)),a&&(d.normal=On.getInterpolatedAttribute(a,o,l,c,p,new K),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new K,materialIndex:0};On.getNormal(Mr,Sr,br,u.normal),d.face=u,d.barycoord=p}return d}var Pi=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xt,d=xt,p,u){super(null,a,o,l,c,d,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new $e,cc=new $e,Er=[],hc=new Wt,cd=new $e,Cs=new Xt,Ps=new Mn,Ii=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),hc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(hc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ps.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),cc.multiplyMatrices(n,ji),Cs.matrixWorld=cc,Cs.raycast(e,Er);for(let a=0,o=Er.length;a<o;a++){let l=Er[a];l.instanceId=r,l.object=this,t.push(l)}Er.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,Ln,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Mn,hd=new Je(.5,.5),Rr=new K,ei=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],u=r[6],h=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,h-d,m-g,T-v).normalize(),s[1].setComponents(c+a,h+d,m+g,T+v).normalize(),s[2].setComponents(c+o,h+p,m+_,T+w).normalize(),s[3].setComponents(c-o,h-p,m-_,T-w).normalize(),n)s[4].setComponents(l,u,f,y).normalize(),s[5].setComponents(c-l,h-u,m-f,T-y).normalize();else if(s[4].setComponents(c-l,h-u,m-f,T-y).normalize(),t===_n)s[5].setComponents(c+l,h+u,m+f,T+y).normalize();else if(t===Os)s[5].setComponents(l,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=hd.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new $e,Zr=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new $e,Fo=new gi,Cr=new Mn,Pr=new K,Gs=class extends fn{constructor(e=new sn,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;dc.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(dc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=u,_=h;g<_;g++){let f=c.getX(g);Pr.fromBufferAttribute(p,f),fc(Pr,f,l,s,e,t,this)}}else{let u=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let g=u,_=h;g<_;g++)Pr.fromBufferAttribute(p,g),fc(Pr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fc(i,e,t,n,s,r,a){let o=Fo.distanceSqToPoint(i);if(o<t){let l=new K;Fo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Hs=class extends cn{constructor(e=[],t=Di,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qt=class extends cn{constructor(e,t,n=Yt,s,r,a,o=xt,l=xt,c,d=jn,p=1){if(d!==jn&&d!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Qt{constructor(e,t=Yt,n=Di,s,r,a=xt,o=xt,l,c=jn){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cs=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],u=0,h=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function g(_,f,m,v,w,y,T,M,x,b,O){let L=y/x,A=T/b,R=y/2,D=T/2,P=M/2,k=x+1,V=b+1,B=0,I=0,S=new K;for(let z=0;z<V;z++){let U=z*A-D;for(let Y=0;Y<k;Y++){let J=Y*L-R;S[_]=J*v,S[f]=U*w,S[m]=P,c.push(S.x,S.y,S.z),S[_]=0,S[f]=0,S[m]=M>0?1:-1,d.push(S.x,S.y,S.z),p.push(Y/x),p.push(1-z/b),B+=1}}for(let z=0;z<b;z++)for(let U=0;U<x;U++){let Y=u+U+k*z,J=u+U+k*(z+1),X=u+(U+1)+k*(z+1),ie=u+(U+1)+k*z;l.push(Y,J,ie),l.push(J,X,ie),I+=6}o.addGroup(h,I,O),h+=I,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ti=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,p=e/o,u=t/l,h=[],g=[],_=[],f=[];for(let m=0;m<d;m++){let v=m*u-a;for(let w=0;w<c;w++){let y=w*p-r;g.push(y,-v,0),_.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let w=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;h.push(w,y,M),h.push(y,T,M)}this.setIndex(h),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ud(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var oh={clone:Ui,merge:en},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qr=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Do,endingEnd:Do}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case No:r=e,o=2*t-n;break;case Uo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case No:a=e,l=2*n-t;break;case Uo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),_=g*g,f=_*g,m=-u*f+2*u*_-u*g,v=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*g+1,w=(-1-h)*f+(1.5+h)*_+.5*g,y=h*f-h*_;for(let T=0;T!==o;++T)r[T]=m*a[d+T]+v*a[c+T]+w*a[l+T]+y*a[p+T];return r}},ta=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),p=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*d;return r}},na=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ia=class extends xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let g=(n-t)/(s-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let u=o*2,h=e-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],m=h*u+g*2,v=p[m],w=p[m+1],y=e*u+g*2,T=d[y],M=d[y+1],x=md(n,t,v,T,s);r[g]=lh(x,_,w,M,f)}return r}};function lh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function md(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=lh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Nr:t=this.InterpolantFactoryMethodSmooth;break;case Lo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Nr;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(gc(this.settings.inTangents,e),gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,u=p-n,h=p+n;for(let g=0;g!==n;++g){let _=t[p+g];if(_!==t[u+g]||_!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let h=0;h!==n;++h)t[u+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Wr;var vi=class extends pn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ns;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends pn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ns;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="vector";var la=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=c.length;p<u;p+=2){let h=c[p],g=c[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ch=new la,ca=class{constructor(e){this.manager=e!==void 0?e:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new K,Dr=new zn,Fn=new K,Ys=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},di=new K,xc=new Je,vc=new Je,Ot=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,xc,vc),t.subVectors(vc,xc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pn=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var es=-90,ts=1,hs=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Ot(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Ot(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Ot(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new Ot(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new Ot(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,u,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xl="\\[\\]\\.:\\/",gd=new RegExp("["+xl+"]","g"),vl="[^"+xl+"]",xd="[^"+xl.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",vl),yd=/(WCOD+)?/.source.replace("WCOD",xd),_d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),Sd=new RegExp("^"+vd+yd+_d+Md+"$"),bd=["material","materials","bones","map"],Oo=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Oo;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V0=new Float32Array(1);var yc=new $e,$s=class{constructor(e,t,n=0,s=1/0){this.ray=new gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yc),this}intersectObject(e,t=!0,n=[]){return Bo(e,this,n,t),n.sort(_c),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bo(e[s],this,n,t);return n.sort(_c),n}};function _c(i,e){return i.distance-e.distance}function Bo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bo(r[a],e,t,!0)}}var zo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function yl(i,e,t,n){let s=wd(n);switch(t){case sl:return i*e;case Ln:return i*e/s.components*s.byteLength;case xa:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case va:return i*e*2/s.components*s.byteLength;case rl:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case ya:return i*e*4/s.components*s.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(e,8)/4;case _a:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Ta:case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case nr:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ya:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ir:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wd(i){switch(i){case mn:case el:return{byteLength:1,components:1};case ps:case tl:case In:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case Yt:case pa:case Sn:return{byteLength:4,components:1};case nl:case il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ih(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ad(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,d);else{p.sort((h,g)=>h.start-g.start);let u=0;for(let h=1;h<p.length;h++){let g=p[u],_=p[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,p[u]=_)}p.length=u+1;for(let h=0,g=p.length;h<g;h++){let _=p[h];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Vd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Tf=`uniform sampler2D dfgLUT;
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
}`,Af=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ed,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:zd,iridescence_fragment:kd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:$d,color_vertex:Zd,common:Jd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:jd,displacementmap_vertex:Qd,emissivemap_fragment:ef,emissivemap_pars_fragment:tf,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:yf,envmap_vertex:cf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:vf,lights_toon_fragment:_f,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:bf,lights_physical_fragment:wf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Ef,lights_fragment_end:Rf,lightprobes_pars_fragment:Cf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:kf,morphcolor_vertex:Vf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:$f,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:yp,tonemapping_pars_fragment:_p,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:bp,uv_pars_vertex:wp,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Ep,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:Dp,depth_frag:Np,distance_vert:Up,distance_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:kp,meshbasic_vert:Vp,meshbasic_frag:Gp,meshlambert_vert:Hp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:$p,meshphong_vert:Zp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},Pe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Hn={basic:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:en([Pe.common,Pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:en([Pe.lights,Pe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ja={r:0,b:0,g:0},om=new $e,Lh=new qe;Lh.set(-1,0,0,0,1,0,0,0,1);function lm(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,d=null,p=0,u=null;function h(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(v){let w=!1,y=h(v);y===null?f(a,o):y&&y.isColor&&(f(y,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,w){let y=h(w);y&&y.isCubeTexture?(c===void 0&&(c=new Xt(new cs(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ui(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lh),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,(d!==y||p!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xt(new ti(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ui(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,w){v.getRGB(Ja,gl(i)),t.buffers.color.setClear(Ja.r,Ja.g,Ja.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:_,dispose:m}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,R,D,P,k){let V=!1,B=p(A,P,D,R);r!==B&&(r=B,c(r.object)),V=h(A,P,D,k),V&&g(A,P,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(A,R,D,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function p(A,R,D,P){let k=P.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let B=A.isInstancedMesh===!0?A.id:0,I=V[B];I===void 0&&(I={},V[B]=I);let S=I[D.id];S===void 0&&(S={},I[D.id]=S);let z=S[k];return z===void 0&&(z=u(l()),S[k]=z),z}function u(A){let R=[],D=[],P=[];for(let k=0;k<t;k++)R[k]=0,D[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:P,object:A,attributes:{},index:null}}function h(A,R,D,P){let k=r.attributes,V=R.attributes,B=0,I=D.getAttributes();for(let S in I)if(I[S].location>=0){let U=k[S],Y=V[S];if(Y===void 0&&(S==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),S==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),U===void 0||U.attribute!==Y||Y&&U.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(A,R,D,P){let k={},V=R.attributes,B=0,I=D.getAttributes();for(let S in I)if(I[S].location>=0){let U=V[S];U===void 0&&(S==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),S==="instanceColor"&&A.instanceColor&&(U=A.instanceColor));let Y={};Y.attribute=U,U&&U.data&&(Y.data=U.data),k[S]=Y,B++}r.attributes=k,r.attributesNum=B,r.index=P}function _(){let A=r.newAttributes;for(let R=0,D=A.length;R<D;R++)A[R]=0}function f(A){m(A,0)}function m(A,R){let D=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;D[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),k[A]!==R&&(i.vertexAttribDivisor(A,R),k[A]=R)}function v(){let A=r.newAttributes,R=r.enabledAttributes;for(let D=0,P=R.length;D<P;D++)R[D]!==A[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function w(A,R,D,P,k,V,B){B===!0?i.vertexAttribIPointer(A,R,D,k,V):i.vertexAttribPointer(A,R,D,P,k,V)}function y(A,R,D,P){_();let k=P.attributes,V=D.getAttributes(),B=R.defaultAttributeValues;for(let I in V){let S=V[I];if(S.location>=0){let z=k[I];if(z===void 0&&(I==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),I==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let U=z.normalized,Y=z.itemSize,J=e.get(z);if(J===void 0)continue;let X=J.buffer,ie=J.type,se=J.bytesPerElement,pe=ie===i.INT||ie===i.UNSIGNED_INT||z.gpuType===pa;if(z.isInterleavedBufferAttribute){let de=z.data,Ce=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ve=z.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ie=0;Ie<S.locationSize;Ie++)m(S.location+Ie,de.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<S.locationSize;Ie++)f(S.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ie=0;Ie<S.locationSize;Ie++)w(S.location+Ie,Y/S.locationSize,ie,U,Ce*se,(Ve+Y/S.locationSize*Ie)*se,pe)}else{if(z.isInstancedBufferAttribute){for(let de=0;de<S.locationSize;de++)m(S.location+de,z.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let de=0;de<S.locationSize;de++)f(S.location+de);i.bindBuffer(i.ARRAY_BUFFER,X);for(let de=0;de<S.locationSize;de++)w(S.location+de,Y/S.locationSize,ie,U,Y*se,Y/S.locationSize*de*se,pe)}}else if(B!==void 0){let U=B[I];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(S.location,U);break;case 3:i.vertexAttrib3fv(S.location,U);break;case 4:i.vertexAttrib4fv(S.location,U);break;default:i.vertexAttrib1fv(S.location,U)}}}}v()}function T(){O();for(let A in n){let R=n[A];for(let D in R){let P=R[D];for(let k in P){let V=P[k];for(let B in V)d(V[B].object),delete V[B];delete P[k]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let D in R){let P=R[D];for(let k in P){let V=P[k];for(let B in V)d(V[B].object),delete V[B];delete P[k]}}delete n[A.id]}function x(A){for(let R in n){let D=n[R];for(let P in D){let k=D[P];if(k[A.id]===void 0)continue;let V=k[A.id];for(let B in V)d(V[B].object),delete V[B];delete k[A.id]}}}function b(A){for(let R in n){let D=n[R],P=A.isInstancedMesh===!0?A.id:0,k=D[P];if(k!==void 0){for(let V in k){let B=k[V];for(let I in B)d(B[I].object),delete B[I];delete k[V]}delete D[P],Object.keys(D).length===0&&delete n[R]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function hm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==on&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==Sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ge("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:M}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let h=p.length!==0||u||n!==0||s;return s=u,n=p.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=d(p,u,0)},this.setState=function(p,u,h){let g=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!f)r?d(null):c();else{let v=r?0:n,w=v*4,y=m.clippingState||null;l.value=y,y=d(g,u,w,h);for(let T=0;T!==w;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,u,h,g){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=h+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,y=h;w!==_;++w,y+=4)a.copy(p[w]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var ar=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ni});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=bt),new hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},hh=256,fm=3,pm=20,Dh=256,Nh=16,mm=3,gm=new K,xm=new Qe,ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Xt(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=gm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(xm));let f=new hs(n,s,d);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hh,pl(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===fs?this._setSize(e.image.length===0?hh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uh(e,!1,!1),n=Math.log2(e)-fm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vm(),this._integrationMaterial=ym());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Dh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function uh(i,e,t){return new ar(i,{minFilter:an,generateMipmaps:e,type:In,colorSpace:Us,depthBuffer:t})}function or(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:rn,blending:ni,depthTest:!1,depthWrite:!1})}function vm(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dh}u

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
	`)}function ym(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nh}},`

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
	`)}function _m(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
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
	`)}function dh(){return or("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fh(){return or("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?a(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===ua||h===da)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new ar(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let h=u.mapping,g=h===ua||h===da,_=h===Di||h===fs;if(g||_){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ja(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ja(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",d),f.texture):null}}}return u}function o(u,h){return h===ua?u.mapping=Di:h===da&&(u.mapping=fs),u}function l(u){let h=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&h++;return h===g}function c(u){let h=u.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(u){let h=u.target;h.removeEventListener("dispose",d);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Sm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function p(g){let _=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,w=f.count>=65535?ks:zs,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,O=0;b<v;b+=3){let L=x[b+0],A=x[b+1],R=x[b+2];T[O++]=L,T[O++]=A,T[O++]=A,T[O++]=R,T[O++]=R,T[O++]=L}}else{m=f.version;for(let x=0,b=0;x<v;x+=3){let O=x+0,L=x+1,A=x+2;T[b++]=O,T[b++]=L,T[b++]=L,T[b++]=A,T[b++]=A,T[b++]=O}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function u(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&p(g)}else p(g);return r.get(g)}function h(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function wm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function c(p,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,p*a,h),t.update(u,n,h))}function d(p,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,h);let _=0;for(let f=0;f<h;f++)_+=u[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Tm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==p){let O=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*p),x=new kn(M,y,T,p);x.type=Sn,x.needsUpdate=!0;let b=w*4;for(let L=0;L<p;L++){let A=f[L],R=m[L],D=v[L],P=y*T*4*L;for(let k=0;k<A.count;k++){let V=k*b;h===!0&&(s.fromBufferAttribute(A,k),M[P+V+0]=s.x,M[P+V+1]=s.y,M[P+V+2]=s.z,M[P+V+3]=0),g===!0&&(s.fromBufferAttribute(R,k),M[P+V+4]=s.x,M[P+V+5]=s.y,M[P+V+6]=s.z,M[P+V+7]=0),_===!0&&(s.fromBufferAttribute(D,k),M[P+V+8]=s.x,M[P+V+9]=s.y,M[P+V+10]=s.z,M[P+V+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new Je(y,T)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Em(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Rm={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function Cm(i,e,t,n,s,r){let a=new Et(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new sn;d.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(d,p),h=new Pn(-1,1,1,-1,0,1),g=null,_=null,f=!1,m,v=null,w=[],y=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(T,M)}},this.setEffects=function(T){w=T,y=w.length>0&&w[0].isRenderPass===!0;let M=a.width,x=a.height;w.length>0&&o===null&&(o=new Et(M,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Et(M,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qt(M,x),r===!0&&(c.format=ii,c.type=Ni)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<w.length;O++){let L=w[O];L.setSize&&L.setSize(M,x),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,M){if(f||T.toneMapping===Vn&&w.length===0)return!1;if(v=M,M!==null){let x=M.width,b=M.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Vn,!0},this.hasRenderPass=function(){return y},this.end=function(T,M){T.toneMapping=m,f=!0;let x=a,b=o;for(let O=0;O<w.length;O++){let L=w[O];L.enabled!==!1&&(L.render(T,b,x,M),L.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,p.defines={},ot.getTransfer(g)===gt&&(p.defines.SRGB_TRANSFER="");let O=Rm[_];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(u,h),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var Uh=new cn,Fh=new Qt(1,1),Oh=new Ws(1),Bh=new kn,zh=new Yr,kh=new Hs,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),vh=new Float32Array(4);function vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=mh[e];t===void 0&&(t=new Int32Array(e),mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),kt(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),kt(t,n)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),kt(t,n)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function to(i){return i.version===0&&(i.compareFunction=cl,i.needsUpdate=!0),i}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=to(Fh):r=Uh,t.setTexture2D(e||r,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zh,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=to(Oh):r=kh,t.setTextureCube(e||r,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bh,s)}function Zm(i){switch(i){case 5126:return Pm;case 35664:return Im;case 35665:return Lm;case 35666:return Dm;case 35674:return Nm;case 35675:return Um;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Gm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}function Jm(i,e){i.uniform1fv(this.addr,e)}function Km(i,e){let t=vs(e,this.size,2);i.uniform2fv(this.addr,t)}function jm(i,e){let t=vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Qm(i,e){let t=vs(e,this.size,4);i.uniform4fv(this.addr,t)}function eg(i,e){let t=vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tg(i,e){let t=vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ng(i,e){let t=vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ig(i,e){i.uniform1iv(this.addr,e)}function sg(i,e){i.uniform2iv(this.addr,e)}function rg(i,e){i.uniform3iv(this.addr,e)}function ag(i,e){i.uniform4iv(this.addr,e)}function og(i,e){i.uniform1uiv(this.addr,e)}function lg(i,e){i.uniform2uiv(this.addr,e)}function cg(i,e){i.uniform3uiv(this.addr,e)}function hg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=to(Fh):a=Uh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zh,r[a])}function fg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=to(Oh):a=kh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function pg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bh,r[a])}function mg(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}},bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mg(t.type)}},wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function yh(i,e){i.seq.push(e),i.map[e.id]=e}function gg(i,e,t){let n=i.name,s=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),a=_l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yh(t,c===void 0?new Sl(o,i,e):new bl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new wl(o),yh(t,p)),t=p}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xg=37297,vg=0;function yg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mh=new qe;function _g(i){ot._getMatrix(Mh,ot.workingColorSpace,i);let e=`mat3( ${Mh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yg(i.getShaderSource(e),o)}else return r}function Mg(i,e){let t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sg={[qo]:"Linear",[Yo]:"Reinhard",[$o]:"Cineon",[Zo]:"ACESFilmic",[Ko]:"AgX",[jo]:"Neutral",[Jo]:"Custom"};function bg(i,e){let t=Sg[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new K;function wg(){ot.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function bh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(Rg,Cg)}function Cg(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tl(t)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(i){return i.replace(Pg,Ig)}function Ig(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lg={[Zs]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function Dg(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[fs]:"ENVMAP_MODE_REFRACTION"};function Ug(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fg={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Gc]:"ENVMAP_BLENDING_MIX",[Hc]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function Bg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ug(t),p=Og(t),u=Tg(t),h=Ag(r),g=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(_=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?et.tonemapping_pars_fragment:"",t.toneMapping!==Vn?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=Tl(a),a=bh(a,t),a=wh(a,t),o=Tl(o),o=bh(o,t),o=wh(o,t),a=Th(a),o=Th(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+_+a,w=m+f+o,y=_h(s,s.VERTEX_SHADER,v),T=_h(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(L){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(T)||"",P=A.trim(),k=R.trim(),V=D.trim(),B=!0,I=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let S=Sh(s,y,"vertex"),z=Sh(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+S+`
`+z)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(k===""||V==="")&&(I=!1);I&&(L.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:f}})}s.deleteShader(y),s.deleteShader(T),x=new xs(s,g),b=Eg(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,xg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var zg=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new El(e),t.set(e,n)),n}},El=class{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}};function kg(i){return i===Mi||i===nr||i===ir}function Vg(i,e,t,n,s,r){let a=new os,o=new Al,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,O,L,A,R){let D=L.fog,P=A.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,V),I=u[x.type],S=n.precision;x.precision!==null&&(S=n.getMaxPrecision(x.precision),S!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",S,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=z!==void 0?z.length:0,Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let J,X,ie,se;if(I){let ge=Hn[I];J=ge.vertexShader,X=ge.fragmentShader}else{J=x.vertexShader,X=x.fragmentShader;let ge=o.getVertexShaderStage(x),Ee=o.getFragmentShaderStage(x);o.update(x,ge,Ee),ie=ge.id,se=Ee.id}let pe=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ce=A.isInstancedMesh===!0,Ve=A.isBatchedMesh===!0,Ie=!!x.map,Fe=!!x.matcap,Ze=!!B,Oe=Ze&&B.isPMREMTexture===!0,je=!!x.aoMap,_t=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,pt=!!x.displacementMap,Ye=!!x.emissiveMap,Rt=!!x.metalnessMap,wt=!!x.roughnessMap,Lt=x.anisotropy>0,$=x.clearcoat>0,at=x.diffuseRoughness>0,ht=x.dispersion>0,vt=x.retroreflectivity>0,be=x.iridescence>0,Tt=x.sheen>0,De=x.transmission>0,ze=Lt&&!!x.anisotropyMap,F=$&&!!x.clearcoatMap,E=$&&!!x.clearcoatNormalMap,ee=$&&!!x.clearcoatRoughnessMap,xe=at&&!!x.diffuseRoughnessMap,he=be&&!!x.iridescenceMap,_e=be&&!!x.iridescenceThicknessMap,Me=Tt&&!!x.sheenColorMap,ce=Tt&&!!x.sheenRoughnessMap,le=!!x.specularMap,ve=!!x.specularColorMap,G=!!x.specularIntensityMap,ue=De&&!!x.transmissionMap,N=De&&!!x.thicknessMap,Z=!!x.gradientMap,j=!!x.alphaMap,W=x.alphaTest>0,oe=!!x.alphaHash,fe=!!x.extensions,re=Vn;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(re=i.toneMapping);let ye=Oe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Se={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:X,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:S,batching:Ve,batchingColor:Ve&&A._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&A.instanceColor!==null,instancingMorph:Ce&&A.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:Fe,envMap:Ze,envMapMode:Ze&&B.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ye.length-1:null,envMapSize:Oe?ye[0].width:null,aoMap:je,lightMap:_t,bumpMap:st,normalMap:ct,displacementMap:pt,emissiveMap:Ye,normalMapObjectSpace:ct&&x.normalMapType===qc,normalMapTangentSpace:ct&&x.normalMapType===al,packedNormalMap:ct&&x.normalMapType===al&&kg(x.normalMap.format),metalnessMap:Rt,roughnessMap:wt,anisotropy:Lt,anisotropyMap:ze,clearcoat:$,clearcoatMap:F,clearcoatNormalMap:E,clearcoatRoughnessMap:ee,diffuseRoughness:at,diffuseRoughnessMap:xe,dispersion:ht,retroreflection:vt,iridescence:be,iridescenceMap:he,iridescenceThicknessMap:_e,sheen:Tt,sheenColorMap:Me,sheenRoughnessMap:ce,specularMap:le,specularColorMap:ve,specularIntensityMap:G,transmission:De,transmissionMap:ue,thicknessMap:N,gradientMap:Z,opaque:x.transparent===!1&&x.blending===ds&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:W,alphaHash:oe,combine:x.combine,mapUv:Ie&&h(x.map.channel),aoMapUv:je&&h(x.aoMap.channel),lightMapUv:_t&&h(x.lightMap.channel),bumpMapUv:st&&h(x.bumpMap.channel),normalMapUv:ct&&h(x.normalMap.channel),displacementMapUv:pt&&h(x.displacementMap.channel),emissiveMapUv:Ye&&h(x.emissiveMap.channel),metalnessMapUv:Rt&&h(x.metalnessMap.channel),roughnessMapUv:wt&&h(x.roughnessMap.channel),anisotropyMapUv:ze&&h(x.anisotropyMap.channel),clearcoatMapUv:F&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&h(x.sheenRoughnessMap.channel),specularMapUv:le&&h(x.specularMap.channel),specularColorMapUv:ve&&h(x.specularColorMap.channel),specularIntensityMapUv:G&&h(x.specularIntensityMap.channel),transmissionMapUv:ue&&h(x.transmissionMap.channel),thicknessMapUv:N&&h(x.thicknessMap.channel),alphaMapUv:j&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ct||Lt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(Ie||j),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(f(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],O;if(b){let L=Hn[b];O=oh.clone(L.uniforms)}else O=x.uniforms;return O}function w(x,b){let O=d.get(b);return O!==void 0?++O.usedTimes:(O=new Bg(i,b,x,s),c.push(O),d.set(b,O)),O}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function Gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,g,_,f,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:h,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=h,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=f,v.group=m),e++,v}function l(u,h,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);let w=o(u,h,g,_,f,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(u,h,g,_,f,m){let v=o(u,h,g,_,f,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(u,h){t.length>1&&t.sort(u||Hg),n.length>1&&n.sort(h||Eh),s.length>1&&s.sort(h||Eh)}function p(){for(let u=e,h=i.length;u<h;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function Wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rh,i.set(n,[a])):s>=r.length?(a=new Rh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yg=0;function $g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){let e=new Xg,t=qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new $e,a=new $e;function o(c){let d=0,p=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,g=0,_=0,f=0,m=0,v=0,w=0,y=0,T=0,M=0,x=0,b=0,O=0,L=0;c.sort($g);for(let R=0,D=c.length;R<D;R++){let P=c[R],k=P.color,V=P.intensity,B=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mi?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=k.r*V,p+=k.g*V,u+=k.b*V;else if(P.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(P.sh.coefficients[S],V);L++}else if(P.isSunLight){let S=e.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=U,n.sunShadowMap[g]=I;let Y=z.getViewportCount();for(let J=0;J<Y;J++)n.sunShadowMatrix[_+J]=z.getMatrix(J),n.sunShadowCascade[_+J]=z._cascadeData[J];_+=Y,g++}n.sun[h]=S,h++}else if(P.isDirectionalLight){let S=e.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=S,f++}else if(P.isSpotLight){let S=e.get(P);S.position.setFromMatrixPosition(P.matrixWorld),S.color.copy(k).multiplyScalar(V),S.distance=B,S.coneCos=Math.cos(P.angle),S.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),S.decay=P.decay,n.spot[v]=S;let z=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,z.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[v]=z.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=I,x++}v++}else if(P.isRectAreaLight){let S=e.get(P);S.color.copy(k).multiplyScalar(V),S.halfWidth.set(P.width*.5,0,0),S.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=S,w++}else if(P.isPointLight){let S=e.get(P);if(S.color.copy(P.color).multiplyScalar(P.intensity),S.distance=P.distance,S.decay=P.decay,P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=S,m++}else if(P.isHemisphereLight){let S=e.get(P);S.skyColor.copy(P.color).multiplyScalar(V),S.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[y]=S,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=u;let A=n.hash;(A.sunLength!==h||A.directionalLength!==f||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==L)&&(n.sun.length=h,n.directional.length=f,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,A.sunLength=h,A.directionalLength=f,A.pointLength=m,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=L,n.version=Yg++)}function l(c,d){let p=0,u=0,h=0,g=0,_=0,f=0,m=d.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Ch(i){let e=new Zg(i),t=[],n=[],s=[];function r(p){d.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ch(i),e.set(s,[o])):r>=a.length?(o=new Ch(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`,Qg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],e0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ph=new $e,sr=new K,Ml=new K;function t0(i,e,t){let n=new ei,s=new Je,r=new Je,a=new ft,o=new jr,l=new Qr,c={},d=t.maxTextureSize,p={[_i]:rn,[rn]:_i,[qt]:qt},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Kg,fragmentShader:jg}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let m=this.type;this.render=function(M,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===bc&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ni),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=M.length;P<k;P++){let V=M[P],B=V.shadow;if(B===void 0){Ge("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let I=B.getFrameExtents();s.multiply(I),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/I.x),s.x=r.x*I.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/I.y),s.y=r.y*I.y,B.mapSize.y=r.y));let S=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=S,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===us){if(V.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Et(s.x,s.y,{format:Mi,type:In,minFilter:bt,magFilter:bt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Qt(s.x,s.y,Sn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=jn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt}else V.isPointLight?(B.map=new ar(s.x),B.map.depthTexture=new Ws(s.x,Yt)):(B.map=new Et(s.x,s.y),B.map.depthTexture=new Qt(s.x,s.y,Yt)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=jn,this.type===Zs?(B.map.depthTexture.compareFunction=S?ll:ol,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,b);let U=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Y=0;Y<z;Y++){let J=B.getCamera(Y);if(V.isPointLight){let X=B.camera,ie=B.matrix,se=V.distance||X.far;se!==X.far&&(X.far=se,X.updateProjectionMatrix()),sr.setFromMatrixPosition(V.matrixWorld),X.position.copy(sr),Ml.copy(X.position),Ml.add(Qg[Y]),X.up.copy(e0[Y]),X.lookAt(Ml),X.updateMatrixWorld(),ie.makeTranslation(-sr.x,-sr.y,-sr.z),Ph.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ph,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(B.map),i.clear());let X=B.getViewport(Y);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),R.viewport(a)}n=B.getFrustum(Y),y(x,b,J,V,U,this.type)}B.isPointLightShadow!==!0&&this.type===us&&v(B,b),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(O,L,A)};function v(M,x){let b=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Et(s.x,s.y,{format:Mi,type:In}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,h,_,null)}function w(M,x,b,O){let L=null,A=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)L=A;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=L.uuid,D=x.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let k=P[D];k===void 0&&(k=L.clone(),P[D]=k,x.addEventListener("dispose",T)),L=k}if(L.visible=x.visible,L.wireframe=x.wireframe,O===us?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:p[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let R=i.properties.get(L);R.light=b}return L}function y(M,x,b,O,L,A){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===us)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=e.update(M),k=M.material;if(Array.isArray(k)){let V=P.groups;for(let B=0,I=V.length;B<I;B++){let S=V[B],z=k[S.materialIndex];if(z&&z.visible){let U=w(M,z,O,A);M.onBeforeShadow(i,M,x,b,P,U,S),i.renderBufferDirect(b,null,P,U,M,S),M.onAfterShadow(i,M,x,b,P,U,S)}}}else if(k.visible){let V=w(M,k,O,A);M.onBeforeShadow(i,M,x,b,P,V,null),i.renderBufferDirect(b,null,P,V,M,null),M.onAfterShadow(i,M,x,b,P,V,null)}}let D=M.children;for(let P=0,k=D.length;P<k;P++)y(D[P],x,b,O,L,A)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let O=c[b],L=M.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function n0(i,e){function t(){let G=!1,ue=new ft,N=null,Z=new ft(0,0,0,0);return{setMask:function(j){N!==j&&!G&&(i.colorMask(j,j,j,j),N=j)},setLocked:function(j){G=j},setClear:function(j,W,oe,fe,re){re===!0&&(j*=fe,W*=fe,oe*=fe),ue.set(j,W,oe,fe),Z.equals(ue)===!1&&(i.clearColor(j,W,oe,fe),Z.copy(ue))},reset:function(){G=!1,N=null,Z.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,N=null,Z=null,j=null;return{setReversed:function(W){if(ue!==W){let oe=e.get("EXT_clip_control");W?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ue=W;let fe=j;j=null,this.setClear(fe)}},getReversed:function(){return ue},setTest:function(W){W?de(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(W){N!==W&&!G&&(i.depthMask(W),N=W)},setFunc:function(W){if(ue&&(W=ih[W]),Z!==W){switch(W){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case Vr:i.depthFunc(i.GREATER);break;case Gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=W}},setLocked:function(W){G=W},setClear:function(W){j!==W&&(j=W,ue&&(W=1-W),i.clearDepth(W))},reset:function(){G=!1,N=null,Z=null,j=null,ue=!1}}}function s(){let G=!1,ue=null,N=null,Z=null,j=null,W=null,oe=null,fe=null,re=null;return{setTest:function(ye){G||(ye?de(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ye){ue!==ye&&!G&&(i.stencilMask(ye),ue=ye)},setFunc:function(ye,Se,ge){(N!==ye||Z!==Se||j!==ge)&&(i.stencilFunc(ye,Se,ge),N=ye,Z=Se,j=ge)},setOp:function(ye,Se,ge){(W!==ye||oe!==Se||fe!==ge)&&(i.stencilOp(ye,Se,ge),W=ye,oe=Se,fe=ge)},setLocked:function(ye){G=ye},setClear:function(ye){re!==ye&&(i.clearStencil(ye),re=ye)},reset:function(){G=!1,ue=null,N=null,Z=null,j=null,W=null,oe=null,fe=null,re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},p={},u={},h=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,y=null,T=null,M=null,x=null,b=new Qe(0,0,0),O=0,L=!1,A=null,R=null,D=null,P=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,I=0,S=i.getParameter(i.VERSION);S.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(S)[1]),B=I>=1):S.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),B=I>=2);let z=null,U={},Y=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),X=new ft().fromArray(Y),ie=new ft().fromArray(J);function se(G,ue,N,Z){let j=new Uint8Array(4),W=i.createTexture();i.bindTexture(G,W),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<N;oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ue+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return W}let pe={};pe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(is),st(!1),ct(ko),de(i.CULL_FACE),je(ni);function de(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function Ce(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function Ve(G,ue){return u[G]!==ue?(i.bindFramebuffer(G,ue),u[G]=ue,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(G,ue){let N=g,Z=!1;if(G){N=h.get(ue),N===void 0&&(N=[],h.set(ue,N));let j=G.textures;if(N.length!==j.length||N[0]!==i.COLOR_ATTACHMENT0){for(let W=0,oe=j.length;W<oe;W++)N[W]=i.COLOR_ATTACHMENT0+W;N.length=j.length,Z=!0}}else N[0]!==i.BACK&&(N[0]=i.BACK,Z=!0);Z&&i.drawBuffers(N)}function Fe(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let Ze={[Li]:i.FUNC_ADD,[Tc]:i.FUNC_SUBTRACT,[Ac]:i.FUNC_REVERSE_SUBTRACT};Ze[Ec]=i.MIN,Ze[Rc]=i.MAX;let Oe={[Cc]:i.ZERO,[Pc]:i.ONE,[Ic]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[Oc]:i.SRC_ALPHA_SATURATE,[Uc]:i.DST_COLOR,[Dc]:i.DST_ALPHA,[Lc]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Nc]:i.ONE_MINUS_DST_ALPHA,[Bc]:i.CONSTANT_COLOR,[zc]:i.ONE_MINUS_CONSTANT_COLOR,[kc]:i.CONSTANT_ALPHA,[Vc]:i.ONE_MINUS_CONSTANT_ALPHA};function je(G,ue,N,Z,j,W,oe,fe,re,ye){if(G===ni){f===!0&&(Ce(i.BLEND),f=!1);return}if(f===!1&&(de(i.BLEND),f=!0),G!==wc){if(G!==m||ye!==L){if((v!==Li||T!==Li)&&(i.blendEquation(i.FUNC_ADD),v=Li,T=Li),ye)switch(G){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",G);break}else switch(G){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vo:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",G);break}w=null,y=null,M=null,x=null,b.set(0,0,0),O=0,m=G,L=ye}return}j=j||ue,W=W||N,oe=oe||Z,(ue!==v||j!==T)&&(i.blendEquationSeparate(Ze[ue],Ze[j]),v=ue,T=j),(N!==w||Z!==y||W!==M||oe!==x)&&(i.blendFuncSeparate(Oe[N],Oe[Z],Oe[W],Oe[oe]),w=N,y=Z,M=W,x=oe),(fe.equals(b)===!1||re!==O)&&(i.blendColor(fe.r,fe.g,fe.b,re),b.copy(fe),O=re),m=G,L=!1}function _t(G,ue){G.side===qt?Ce(i.CULL_FACE):de(i.CULL_FACE);let N=G.side===rn;ue&&(N=!N),st(N),G.blending===ds&&G.transparent===!1?je(ni):je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Z=G.stencilWrite;o.setTest(Z),Z&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function ct(G){G!==Mc?(de(i.CULL_FACE),G!==R&&(G===ko?i.cullFace(i.BACK):G===Sc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=G}function pt(G){G!==D&&(B&&i.lineWidth(G),D=G)}function Ye(G,ue,N){G?(de(i.POLYGON_OFFSET_FILL),(P!==ue||k!==N)&&(P=ue,k=N,a.getReversed()&&(ue=-ue,N=-N),i.polygonOffset(ue,N))):Ce(i.POLYGON_OFFSET_FILL)}function Rt(G){G?de(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function wt(G){G===void 0&&(G=i.TEXTURE0+V-1),z!==G&&(i.activeTexture(G),z=G)}function Lt(G,ue,N){N===void 0&&(z===null?N=i.TEXTURE0+V-1:N=z);let Z=U[N];Z===void 0&&(Z={type:void 0,texture:void 0},U[N]=Z),(Z.type!==G||Z.texture!==ue)&&(z!==N&&(i.activeTexture(N),z=N),i.bindTexture(G,ue||pe[G]),Z.type=G,Z.texture=ue)}function $(){let G=U[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function vt(){try{i.texSubImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function be(){try{i.texSubImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ze(){try{i.texStorage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function E(){try{i.texImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ee(){try{i.texImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function xe(G){return p[G]!==void 0?p[G]:i.getParameter(G)}function he(G,ue){p[G]!==ue&&(i.pixelStorei(G,ue),p[G]=ue)}function _e(G){X.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),X.copy(G))}function Me(G){ie.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function ce(G,ue){let N=c.get(ue);N===void 0&&(N=new WeakMap,c.set(ue,N));let Z=N.get(G);Z===void 0&&(Z=i.getUniformBlockIndex(ue,G.name),i.uniformBlockBinding(ue,Z,Z),N.set(G,Z))}function le(G,ue,N){let j=c.get(ue).get(G);l[j]!==N&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,N),l[j]=N)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},z=null,U={},u={},l={},h=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,y=null,T=null,M=null,x=null,b=new Qe(0,0,0),O=0,L=!1,A=null,R=null,D=null,P=null,k=null,X.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ce,bindFramebuffer:Ve,drawBuffers:Ie,useProgram:Fe,setBlending:je,setMaterial:_t,setFlipSided:st,setCullFace:ct,setLineWidth:pt,setPolygonOffset:Ye,setScissorTest:Rt,activeTexture:wt,bindTexture:Lt,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:E,texImage3D:ee,pixelStorei:he,getParameter:xe,updateUBOMapping:ce,uniformBlockBinding:le,texStorage2D:ze,texStorage3D:F,texSubImage2D:vt,texSubImage3D:be,compressedTexSubImage2D:Tt,compressedTexSubImage3D:De,scissor:_e,viewport:Me,reset:ve}}function i0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,d=new WeakMap,p=new Set,u,h=new WeakMap,g=new Set,_=new FinalizationRegistry(F=>g.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,E){return f?new OffscreenCanvas(F,E):Bs("canvas")}function v(F,E,ee){let xe=1,he=ze(F);if((he.width>ee||he.height>ee)&&(xe=ee/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let _e=Math.floor(xe*he.width),Me=Math.floor(xe*he.height);u===void 0&&(u=m(_e,Me));let ce=E?m(_e,Me):u;return ce.width=_e,ce.height=Me,ce.getContext("2d").drawImage(F,0,0,_e,Me),Ge("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+_e+"x"+Me+")."),ce}else return"data"in F&&Ge("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function w(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,E,ee,xe,he,_e=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Me;xe&&(Me=e.get("EXT_texture_norm16"),Me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=E;if(E===i.RED&&(ee===i.FLOAT&&(ce=i.R32F),ee===i.HALF_FLOAT&&(ce=i.R16F),ee===i.UNSIGNED_BYTE&&(ce=i.R8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.R16_EXT),ee===i.SHORT&&Me&&(ce=Me.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.R8UI),ee===i.UNSIGNED_SHORT&&(ce=i.R16UI),ee===i.UNSIGNED_INT&&(ce=i.R32UI),ee===i.BYTE&&(ce=i.R8I),ee===i.SHORT&&(ce=i.R16I),ee===i.INT&&(ce=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(ce=i.RG32F),ee===i.HALF_FLOAT&&(ce=i.RG16F),ee===i.UNSIGNED_BYTE&&(ce=i.RG8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RG16_EXT),ee===i.SHORT&&Me&&(ce=Me.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ee===i.UNSIGNED_INT&&(ce=i.RG32UI),ee===i.BYTE&&(ce=i.RG8I),ee===i.SHORT&&(ce=i.RG16I),ee===i.INT&&(ce=i.RG32I)),E===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ee===i.UNSIGNED_INT&&(ce=i.RGB32UI),ee===i.BYTE&&(ce=i.RGB8I),ee===i.SHORT&&(ce=i.RGB16I),ee===i.INT&&(ce=i.RGB32I)),E===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ee===i.BYTE&&(ce=i.RGBA8I),ee===i.SHORT&&(ce=i.RGBA16I),ee===i.INT&&(ce=i.RGBA32I)),E===i.RGB&&(ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGB16_EXT),ee===i.SHORT&&Me&&(ce=Me.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),E===i.RGBA){let le=_e?Fs:ot.getTransfer(he);ee===i.FLOAT&&(ce=i.RGBA32F),ee===i.HALF_FLOAT&&(ce=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ce=le===gt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGBA16_EXT),ee===i.SHORT&&Me&&(ce=Me.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(F,E){let ee;return F?E===null||E===Yt||E===Ni?ee=i.DEPTH24_STENCIL8:E===Sn?ee=i.DEPTH32F_STENCIL8:E===ps&&(ee=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yt||E===Ni?ee=i.DEPTH_COMPONENT24:E===Sn?ee=i.DEPTH_COMPONENT32F:E===ps&&(ee=i.DEPTH_COMPONENT16),ee}function b(F,E){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==xt&&F.minFilter!==bt?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function O(F){let E=new WeakRef(F);n.get(F).__ref=E,g.add(E),_.register(F,E,E)}function L(F){let E=n.get(F).__ref;E!==void 0&&(g.delete(E),_.unregister(E))}function A(F){D(F.target)}function R(F){P(F.target)}function D(F){F.removeEventListener("dispose",A),L(F),V(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&p.delete(F)}function P(F){F.removeEventListener("dispose",R),L(F),I(F)}function k(){for(let F of g){let E=F.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):D(E))}g.clear(),p.clear()}function V(F){let E=n.get(F);if(E.__webglInit===void 0)return;let ee=F.source,xe=h.get(ee);if(xe){let he=xe[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&B(F),Object.keys(xe).length===0&&h.delete(ee)}n.remove(F)}function B(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let ee=F.source,xe=h.get(ee);delete xe[E.__cacheKey],a.memory.textures--}function I(F){let E=n.get(F);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ee=F.depthTexture;if(ee&&ee.renderTarget===F&&D(ee),F.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let _e=0;_e<E.__webglFramebuffer[he].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[he][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)i.deleteFramebuffer(E.__webglFramebuffer[he]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xe=F.textures;for(let he=0,_e=xe.length;he<_e;he++){let Me=n.get(xe[he]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(xe[he])}n.remove(F)}let S=0;function z(){S=0}function U(){return S}function Y(F){S=F}function J(){let F=S;return F>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),S+=1,F}function X(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.mipmapsAutoUpdate),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function ie(F,E){let ee=n.get(F);if(F.isVideoTexture&&Tt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){let xe=F.image;if(xe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(ee,F,E);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function se(F,E){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){_t(ee,F,E);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function pe(F,E){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){_t(ee,F,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function de(F,E){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){st(ee,F,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let Ce={[fi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},Ve={[xt]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},Ie={[$c]:i.NEVER,[cl]:i.ALWAYS,[Zc]:i.LESS,[ol]:i.LEQUAL,[Jc]:i.EQUAL,[ll]:i.GEQUAL,[Kc]:i.GREATER,[jc]:i.NOTEQUAL};function Fe(F,E){if(E.type===Sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===bt||E.magFilter===fa||E.magFilter===Ks||E.magFilter===an||E.minFilter===bt||E.minFilter===fa||E.minFilter===Ks||E.minFilter===an)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ce[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ce[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ce[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ve[E.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ve[E.minFilter]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xt||E.minFilter!==Ks&&E.minFilter!==an||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ze(F,E){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",A),O(E));let xe=E.source,he=h.get(xe);he===void 0&&(he={},h.set(xe,he));let _e=X(E);if(_e!==F.__cacheKey){he[_e]===void 0&&(he[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),he[_e].usedTimes++;let Me=he[F.__cacheKey];Me!==void 0&&(he[F.__cacheKey].usedTimes--,Me.usedTimes===0&&B(E)),F.__cacheKey=_e,F.__webglTexture=he[_e].texture}return ee}function Oe(F,E,ee){return Math.floor(Math.floor(F/ee)/E)}function je(F,E,ee,xe){let _e=F.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ee,xe,E.data);else{_e.sort((G,ue)=>G.start-ue.start);let Me=0;for(let G=1;G<_e.length;G++){let ue=_e[Me],N=_e[G],Z=ue.start+ue.count,j=Oe(N.start,E.width,4),W=Oe(ue.start,E.width,4);N.start<=Z+1&&j===W&&Oe(N.start+N.count-1,E.width,4)===j?ue.count=Math.max(ue.count,N.start+N.count-ue.start):(++Me,_e[Me]=N)}_e.length=Me+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,ue=_e.length;G<ue;G++){let N=_e[G],Z=Math.floor(N.start/4),j=Math.ceil(N.count/4),W=Z%E.width,oe=Math.floor(Z/E.width),fe=j,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,W,oe,fe,re,ee,xe,E.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function _t(F,E,ee){let xe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=i.TEXTURE_3D);let he=Ze(F,E),_e=E.source;t.bindTexture(xe,F.__webglTexture,i.TEXTURE0+ee);let Me=n.get(_e);if(_e.version!==Me.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=ot.getPrimaries(ot.workingColorSpace),ye=E.colorSpace===si?null:ot.getPrimaries(E.colorSpace),Se=E.colorSpace===si||re===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let le=v(E.image,!1,s.maxTextureSize);le=De(E,le);let ve=r.convert(E.format,E.colorSpace),G=r.convert(E.type),ue=M(E.internalFormat,ve,G,E.normalized,E.colorSpace,E.isVideoTexture);Fe(xe,E);let N,Z=E.mipmaps,j=E.isVideoTexture!==!0,W=Me.__version===void 0||he===!0,oe=_e.dataReady,fe=b(E,le);if(E.isDepthTexture)ue=x(E.format===ii,E.type),W&&(j?t.texStorage2D(i.TEXTURE_2D,1,ue,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ue,le.width,le.height,0,ve,G,null));else if(E.isDataTexture)if(Z.length>0){j&&W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,Z[0].width,Z[0].height);for(let re=0,ye=Z.length;re<ye;re++)N=Z[re],j?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,N.width,N.height,ve,G,N.data):t.texImage2D(i.TEXTURE_2D,re,ue,N.width,N.height,0,ve,G,N.data);E.generateMipmaps=!1}else j?(W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,le.width,le.height),oe&&je(E,le,ve,G)):t.texImage2D(i.TEXTURE_2D,0,ue,le.width,le.height,0,ve,G,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){j&&W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ue,Z[0].width,Z[0].height,le.depth);for(let re=0,ye=Z.length;re<ye;re++)if(N=Z[re],E.format!==on)if(ve!==null)if(j){if(oe)if(E.layerUpdates.size>0){let Se=yl(N.width,N.height,E.format,E.type);for(let ge of E.layerUpdates){let Ee=N.data.subarray(ge*Se/N.data.BYTES_PER_ELEMENT,(ge+1)*Se/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ge,N.width,N.height,1,ve,Ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,N.width,N.height,le.depth,ve,N.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ue,N.width,N.height,le.depth,0,N.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,N.width,N.height,le.depth,ve,G,N.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ue,N.width,N.height,le.depth,0,ve,G,N.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{j&&W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,Z[0].width,Z[0].height);for(let re=0,ye=Z.length;re<ye;re++)N=Z[re],E.format!==on?ve!==null?j?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,N.width,N.height,ve,N.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ue,N.width,N.height,0,N.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,N.width,N.height,ve,G,N.data):t.texImage2D(i.TEXTURE_2D,re,ue,N.width,N.height,0,ve,G,N.data)}else if(E.isDataArrayTexture)if(j){if(W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ue,le.width,le.height,le.depth),oe)if(E.layerUpdates.size>0){let re=yl(le.width,le.height,E.format,E.type);for(let ye of E.layerUpdates){let Se=le.data.subarray(ye*re/le.data.BYTES_PER_ELEMENT,(ye+1)*re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,le.width,le.height,1,ve,G,Se)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,le.width,le.height,le.depth,0,ve,G,le.data);else if(E.isData3DTexture)j?(W&&t.texStorage3D(i.TEXTURE_3D,fe,ue,le.width,le.height,le.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)):t.texImage3D(i.TEXTURE_3D,0,ue,le.width,le.height,le.depth,0,ve,G,le.data);else if(E.isFramebufferTexture){if(W)if(j)t.texStorage2D(i.TEXTURE_2D,fe,ue,le.width,le.height);else{let re=le.width,ye=le.height;for(let Se=0;Se<fe;Se++)t.texImage2D(i.TEXTURE_2D,Se,ue,re,ye,0,ve,G,null),re>>=1,ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),le.parentNode!==re){re.appendChild(le),p.add(E),re.onpaint=ye=>{let Se=ye.changedElements;for(let ge of p)Se.includes(ge.image)&&(ge.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let Se=i.RGBA,ge=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,ge,Ee,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(j&&W){let re=ze(Z[0]);t.texStorage2D(i.TEXTURE_2D,fe,ue,re.width,re.height)}for(let re=0,ye=Z.length;re<ye;re++)N=Z[re],j?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ve,G,N):t.texImage2D(i.TEXTURE_2D,re,ue,ve,G,N);E.generateMipmaps=!1}else if(j){if(W){let re=ze(le);t.texStorage2D(i.TEXTURE_2D,fe,ue,re.width,re.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,G,le)}else t.texImage2D(i.TEXTURE_2D,0,ue,ve,G,le);w(E)&&E.mipmapsAutoUpdate===!0&&y(xe),Me.__version=_e.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function st(F,E,ee){if(E.image.length!==6)return;let xe=Ze(F,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ee);let _e=n.get(he);if(he.version!==_e.__version||xe===!0){t.activeTexture(i.TEXTURE0+ee);let Me=ot.getPrimaries(ot.workingColorSpace),ce=E.colorSpace===si?null:ot.getPrimaries(E.colorSpace),le=E.colorSpace===si||Me===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let ge=0;ge<6;ge++)!ve&&!G?ue[ge]=v(E.image[ge],!0,s.maxCubemapSize):ue[ge]=G?E.image[ge].image:E.image[ge],ue[ge]=De(E,ue[ge]);let N=ue[0],Z=r.convert(E.format,E.colorSpace),j=r.convert(E.type),W=M(E.internalFormat,Z,j,E.normalized,E.colorSpace),oe=E.isVideoTexture!==!0,fe=_e.__version===void 0||xe===!0,re=he.dataReady,ye=b(E,N);Fe(i.TEXTURE_CUBE_MAP,E);let Se;if(E.isDepthTexture){if(W=x(E.format===ii,E.type),fe)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,N.width,N.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,N.width,N.height,0,Z,j,null)}else if(ve){oe&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,W,N.width,N.height);for(let ge=0;ge<6;ge++){Se=ue[ge].mipmaps;for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee];E.format!==on?Z!==null?oe?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Be.width,Be.height,Z,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,W,Be.width,Be.height,0,Be.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Be.width,Be.height,Z,j,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,W,Be.width,Be.height,0,Z,j,Be.data)}}}else{if(Se=E.mipmaps,oe&&fe){Se.length>0&&ye++;let ge=ze(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,W,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(G){oe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue[ge].width,ue[ge].height,Z,j,ue[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,ue[ge].width,ue[ge].height,0,Z,j,ue[ge].data);for(let Ee=0;Ee<Se.length;Ee++){let yt=Se[Ee].image[ge].image;oe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,yt.width,yt.height,Z,j,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,W,yt.width,yt.height,0,Z,j,yt.data)}}else{oe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z,j,ue[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,Z,j,ue[ge]);for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee];oe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,Z,j,Be.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,W,Z,j,Be.image[ge])}}}w(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_e.__version=he.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ct(F,E,ee,xe,he,_e){let Me=r.convert(ee.format,ee.colorSpace),ce=r.convert(ee.type),le=M(ee.internalFormat,Me,ce,ee.normalized,ee.colorSpace),ve=n.get(E),G=n.get(ee);if(G.__renderTarget=E,!ve.__hasExternalTextures){let ue=Math.max(1,E.width>>_e),N=Math.max(1,E.height>>_e);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,_e,le,ue,N,E.depth,0,Me,ce,null):t.texImage2D(he,_e,le,ue,N,0,Me,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,he,G.__webglTexture,0,vt(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,he,G.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let xe=E.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,_e=x(E.stencilBuffer,he),Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(E),_e,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,F)}else{let xe=E.textures;for(let he=0;he<xe.length;he++){let _e=xe[he],Me=r.convert(_e.format,_e.colorSpace),ce=r.convert(_e.type),le=M(_e.internalFormat,Me,ce,_e.normalized,_e.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(E),le,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(F,E,ee){let xe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let _e=xe?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),xe?de(E.depthTexture,0):ie(E.depthTexture,0);let Me=he.__webglTexture,ce=vt(E),le=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,ve=E.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===jn)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,ve,le,Me,0);else if(E.depthTexture.format===ii)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,ve,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(F){let E=n.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let xe=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xe){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=xe}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(ee)for(let xe=0;xe<6;xe++)Ye(E.__webglFramebuffer[xe],F,xe);else F.texture.mipmaps.length>0?Ye(E.__webglFramebuffer[0],F,0):Ye(E.__webglFramebuffer,F,0);else if(ee){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]===void 0)E.__webglDepthbuffer[xe]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[xe],F,!1);else{let he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,F,!1);else{let he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(F,E,ee){let xe=n.get(F);E!==void 0&&ct(xe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Rt(F)}function Lt(F){let E=F.texture,ee=n.get(F),xe=n.get(E);F.addEventListener("dispose",R),O(F);let he=F.textures,_e=F.isWebGLCubeRenderTarget===!0,Me=he.length>1;if(Me||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=E.version,a.memory.textures++),_e){ee.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0){ee.__webglFramebuffer[ce]=[];for(let le=0;le<E.mipmaps.length;le++)ee.__webglFramebuffer[ce][le]=i.createFramebuffer()}else ee.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)ee.__webglFramebuffer[ce]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ce=0,le=he.length;ce<le;ce++){let ve=n.get(he[ce]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){let le=he[ce];ee.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);let ve=r.convert(le.format,le.colorSpace),G=r.convert(le.type),ue=M(le.internalFormat,ve,G,le.normalized,le.colorSpace,F.isXRRenderTarget===!0),N=vt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,ue,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)ct(ee.__webglFramebuffer[ce][le],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else ct(ee.__webglFramebuffer[ce],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);w(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ce=0,le=he.length;ce<le;ce++){let ve=he[ce],G=n.get(ve),ue=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,G.__webglTexture),Fe(ue,ve),ct(ee.__webglFramebuffer,F,ve,i.COLOR_ATTACHMENT0+ce,ue,0),w(ve)&&y(ue)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,xe.__webglTexture),Fe(ce,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)ct(ee.__webglFramebuffer[le],F,E,i.COLOR_ATTACHMENT0,ce,le);else ct(ee.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,ce,0);w(E)?y(ce):E.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Rt(F)}function $(F){let E=F.textures;for(let ee=0,xe=E.length;ee<xe;ee++){let he=E[ee];if(w(he)&&he.mipmapsAutoUpdate===!0){let _e=T(F),Me=n.get(he).__webglTexture;t.bindTexture(_e,Me),y(_e),t.unbindTexture()}}}let at=[];function ht(F){if(F.samples>0){if(be(F)===!1){let E=F.textures,ee=F.width,xe=F.height,he=i.COLOR_BUFFER_BIT,_e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(F),ce=E.length>1;if(ce)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let G=n.get(E[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,he,i.NEAREST),l===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+ve),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&at.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let G=n.get(E[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function be(F){let E=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(F){let E=a.render.frame;d.get(F)!==E&&(d.set(F,E),F.update())}function De(F,E){let ee=F.colorSpace,xe=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Us&&ee!==si&&(ot.getTransfer(ee)===gt?(xe!==on||he!==mn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",ee)),E}function ze(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=Y,this.setTexture2D=ie,this.setTexture2DArray=se,this.setTexture3D=pe,this.setTextureCube=de,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=be,this.dispose=k}function s0(i,e){function t(n,s=si){let r,a=ot.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===el)return i.BYTE;if(n===tl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===Yt)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===sl)return i.ALPHA;if(n===rl)return i.RGB;if(n===on)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===Ln)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===js||n===Qs||n===er||n===tr)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ta||n===Aa||n===Ea||n===Ra||n===nr||n===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ta)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===$a||n===ir||n===Za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:r0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,u=null,h=null,g=null,_=typeof XRWebGLBinding<"u",f=new Rl,m={},v=t.getContextAttributes(),w=null,y=null,T=[],M=[],x=new Je,b=null,O=null,L=new Ot;L.viewport=new ft;let A=new Ot;A.viewport=new ft;let R=[L,A],D=new ha,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=T[X];return ie===void 0&&(ie=new ls,T[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=T[X];return ie===void 0&&(ie=new ls,T[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=T[X];return ie===void 0&&(ie=new ls,T[X]=ie),ie.getHandSpace()};function V(X){let ie=M.indexOf(X.inputSource);if(ie===-1)return;let se=T[ie];se!==void 0&&(se.update(X.inputSource,X.frame,c||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",I);for(let X=0;X<T.length;X++){let ie=M[X];ie!==null&&(M[X]=null,T[X].disconnect(ie))}P=null,k=null,f.reset();for(let X in m)delete m[X];if(e.setRenderTarget(w),h=null,u=null,p=null,s=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),O!==null){let X=O.camera;X.fov=O.fov,X.zoom=O.zoom,X.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?ii:jn,pe=v.stencil?Ni:Yt);let Ce={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Et(u.textureWidth,u.textureHeight,{format:on,type:mn,depthTexture:new Qt(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Et(h.framebufferWidth,h.framebufferHeight,{format:on,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(X){for(let ie=0;ie<X.removed.length;ie++){let se=X.removed[ie],pe=M.indexOf(se);pe>=0&&(M[pe]=null,T[pe].disconnect(se))}for(let ie=0;ie<X.added.length;ie++){let se=X.added[ie],pe=M.indexOf(se);if(pe===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=M.length){M.push(se),pe=Ce;break}else if(M[Ce]===null){M[Ce]=se,pe=Ce;break}if(pe===-1)break}let de=T[pe];de&&de.connect(se)}}function S(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ie=X.near,se=X.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(se=f.depthFar)),D.near=A.near=L.near=ie,D.far=A.far=L.far=se,(P!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,k=D.far),D.layers.mask=X.layers.mask|6,L.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let pe=X.parent,de=D.cameras;S(D,pe);for(let Ce=0;Ce<de.length;Ce++)S(de[Ce],pe);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&X.isPerspectiveCamera&&(O={camera:X,fov:X.fov,zoom:X.zoom}),z(X,D,pe)};function z(X,ie,se){se===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(X){return m[X]};let U=null;function Y(X,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){let se=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let pe=!1;se.length!==D.cameras.length&&(D.cameras.length=0,pe=!0);for(let Ie=0;Ie<se.length;Ie++){let Fe=se[Ie],Ze=null;if(h!==null)Ze=h.getViewport(Fe);else{let je=p.getViewSubImage(u,Fe);Ze=je.viewport,Ie===0&&(e.setRenderTargetTextures(y,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(y))}let Oe=R[Ie];Oe===void 0&&(Oe=new Ot,Oe.layers.enable(Ie),Oe.viewport=new ft,R[Ie]=Oe),Oe.matrix.fromArray(Fe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Fe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ie===0&&(D.matrix.copy(Oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),pe===!0&&D.cameras.push(Oe)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let Ie=p.getDepthInformation(se[0]);Ie&&Ie.isValid&&Ie.texture&&f.init(Ie,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let Ie=0;Ie<se.length;Ie++){let Fe=se[Ie].camera;if(Fe){let Ze=m[Fe];Ze||(Ze=new Xs,m[Fe]=Ze);let Oe=p.getCameraImage(Fe);Ze.sourceTexture=Oe}}}}for(let se=0;se<T.length;se++){let pe=M[se],de=T[se];pe!==null&&de!==void 0&&de.update(pe,ie,c||a)}U&&U(X,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let J=new Ih;J.setAnimationLoop(Y),this.setAnimationLoop=function(X){U=X},this.dispose=function(){}}},o0=new $e,Vh=new qe;Vh.set(-1,0,0,0,1,0,0,0,1);function l0(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,gl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),d(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&h(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,w):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===rn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===rn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,y=v.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Vh),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=w*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,e,t,n){let s={},r={};function a(v,w){let y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,w){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",f));let T=w.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)d(b[O],M,O,T);else d(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,y,T){if(u(v,w,y,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let L=x[O],A=_(L,!0);p(L,v.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function p(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function u(v,w,y,T){let M=v.value,x=w+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],O=!1;for(let L=0;L<M.length;L++)h(M[L],b,L)===!0&&(O=!0);return O}return h(M,T,x)}function h(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let w=v.uniforms,y=0,T=16;for(let x=0,b=w.length;x<b;x++){let O=Array.isArray(w[x])?w[x]:[w[x]];for(let L=0,A=O.length;L<A;L++){let R=O[L],D=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(w[x])||Array.isArray(R.value),k=y;for(let B=0,I=D.length;B<I;B++){let S=D[B],z=_(S,P),U=y%T,Y=U%z.boundary,J=U+Y;y+=Y,J!==0&&T-J<z.storage&&(y+=T-J),B===0&&(k=y),y+=z.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let w=v.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function u0(){return Gn===null&&(Gn=new Pi(h0,16,16,Mi,In),Gn.name="DFG_LUT",Gn.minFilter=bt,Gn.magFilter=bt,Gn.wrapS=yn,Gn.wrapT=yn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Qa=class{constructor(e={}){let{canvas:t=eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:h=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=h,f=new Set([ya,va,xa]),m=new Set([mn,Yt,ps,Ni,ma,ga]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,M=null,x=[],b=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,A=!1,R=null,D=null,P=null,k=null;this._outputColorSpace=nn;let V=0,B=0,I=null,S=-1,z=null,U=new ft,Y=new ft,J=null,X=new Qe(0),ie=0,se=t.width,pe=t.height,de=1,Ce=null,Ve=null,Ie=new ft(0,0,se,pe),Fe=new ft(0,0,se,pe),Ze=!1,Oe=new ei,je=new Zr,_t=!1,st=!1,ct=new $e,pt=new K,Ye=new ft,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Lt(){return I===null?de:1}let $=n;function at(C,q){return t.getContext(C,q)}let ht,vt,be,Tt,De,ze,F,E,ee,xe,he,_e,Me,ce,le,ve,G,ue,N,Z,j,W,oe;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ge,!1),$===null){let q="webgl2";if($=at(q,C),$===null)throw at(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(C){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Xe("WebGLRenderer: "+C.message),C}function fe(){ht=new Sm($),ht.init(),j=new s0($,ht),vt=new um($,ht,e,j),be=new n0($,ht),vt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),D=$.createFramebuffer(),P=$.createFramebuffer(),k=$.createFramebuffer(),Tt=new Tm($),De=new Gg,ze=new i0($,ht,be,De,vt,j,Tt),F=new Mm(L),E=new Ad($),W=new cm($,E),ee=new bm($,E,Tt,W),xe=new Em($,ee,E,W,Tt),ue=new Am($,vt,ze),le=new dm(De),he=new Vg(L,F,ht,vt,W,le),_e=new l0(L,De),Me=new Wg,ce=new Jg(ht),G=new lm(L,F,be,xe,g,l),ve=new t0(L,xe,vt),oe=new c0($,Tt,vt,be),N=new hm($,ht,Tt),Z=new wm($,ht,Tt),Tt.programs=he.programs,L.capabilities=vt,L.extensions=ht,L.properties=De,L.renderLists=Me,L.shadowMap=ve,L.state=be,L.info=Tt}_!==mn&&(O=new Cm(_,t.width,t.height,o,s,r));let re=new Cl(L,$);this.xr=re,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C!==void 0&&(de=C,this.setSize(se,pe,!1))},this.getSize=function(C){return C.set(se,pe)},this.setSize=function(C,q,ne=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,pe=q,t.width=Math.floor(C*de),t.height=Math.floor(q*de),ne===!0&&(t.style.width=C+"px",t.style.height=q+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(se*de,pe*de).floor()},this.setDrawingBufferSize=function(C,q,ne){se=C,pe=q,de=ne,t.width=Math.floor(C*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(_===mn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(Ie)},this.setViewport=function(C,q,ne,Q){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,q,ne,Q),be.viewport(U.copy(Ie).multiplyScalar(Lt()).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,q,ne,Q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,q,ne,Q),be.scissor(Y.copy(Fe).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(C){be.setScissorTest(Ze=C)},this.setOpaqueSort=function(C){Ce=C},this.setTransparentSort=function(C){Ve=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ne=!0){let Q=0;if(C){let te=!1;if(I!==null){let Te=I.texture.format;te=f.has(Te)}if(te){let Te=I.texture.type,Le=m.has(Te),we=G.getClearColor(),Ae=G.getClearAlpha(),Ne=we.r,We=we.g,it=we.b;Le?(v[0]=Ne,v[1]=We,v[2]=it,v[3]=Ae,$.clearBufferuiv($.COLOR,0,v)):(w[0]=Ne,w[1]=We,w[2]=it,w[3]=Ae,$.clearBufferiv($.COLOR,0,w))}else Q|=$.COLOR_BUFFER_BIT}q&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),G.dispose(),Me.dispose(),ce.dispose(),ze.dispose(),De.dispose(),F.dispose(),xe.dispose(),ee.dispose(),W.dispose(),oe.dispose(),he.dispose(),re.dispose(),re.removeEventListener("sessionstart",Tn),re.removeEventListener("sessionend",H),ae.stop()};function ye(C){C.preventDefault(),dl("WebGLRenderer: Context Lost."),A=!0}function Se(){dl("WebGLRenderer: Context Restored."),A=!1;let C=Tt.autoReset,q=ve.enabled,ne=ve.autoUpdate,Q=ve.needsUpdate,te=ve.type;fe(),Tt.autoReset=C,ve.enabled=q,ve.autoUpdate=ne,ve.needsUpdate=Q,ve.type=te}function ge(C){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let q=C.target;q.removeEventListener("dispose",Ee),Be(q)}function Be(C){yt(C),De.remove(C)}function yt(C){let q=De.get(C).programs;q!==void 0&&(q.forEach(function(ne){he.releaseProgram(ne)}),C.isShaderMaterial&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ne,Q,te,Te){q===null&&(q=Rt);let Le=te.isMesh&&te.matrixWorld.determinantAffine()<0,we=xn(C,q,ne,Q,te);be.setMaterial(Q,Le);let Ae=ne.index,Ne=1;if(Q.wireframe===!0){if(Ae=ee.getWireframeAttribute(ne),Ae===void 0)return;Ne=2}let We=ne.drawRange,it=ne.attributes.position,Re=We.start*Ne,Ke=(We.start+We.count)*Ne;Te!==null&&(Re=Math.max(Re,Te.start*Ne),Ke=Math.min(Ke,(Te.start+Te.count)*Ne)),Ae!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,Ae.count)):it!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,it.count));let Nt=Ke-Re;if(Nt<0||Nt===1/0)return;W.setup(te,Q,we,ne,Ae);let At,St=N;if(Ae!==null&&(At=E.get(Ae),St=Z,St.setIndex(At)),te.isMesh)Q.wireframe===!0?(be.setLineWidth(Q.wireframeLinewidth*Lt()),St.setMode($.LINES)):St.setMode($.TRIANGLES);else if(te.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),be.setLineWidth(Zt*Lt()),te.isLineSegments?St.setMode($.LINES):te.isLineLoop?St.setMode($.LINE_LOOP):St.setMode($.LINE_STRIP)}else te.isPoints?St.setMode($.POINTS):te.isSprite&&St.setMode($.TRIANGLES);if(te.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Zt=te._multiDrawStarts,Ue=te._multiDrawCounts,tn=te._multiDrawCount,mt=Ae?E.get(Ae).bytesPerElement:1,bi=De.get(Q).currentProgram.getUniforms();for(let Jt=0;Jt<tn;Jt++)bi.setValue($,"_gl_DrawID",Jt),St.render(Zt[Jt]/mt,Ue[Jt])}else if(te.isInstancedMesh)St.renderInstances(Re,Nt,te.count);else if(ne.isInstancedBufferGeometry){let Zt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,Zt);St.renderInstances(Re,Nt,Ue)}else St.render(Re,Nt)};function ln(C,q,ne,Q){R!==null&&C.isNodeMaterial&&R.setObject(Q,C),_t===!0&&le.setState(C,ne,!1),C.transparent===!0&&C.side===qt&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Mt(C,q,Q),C.side=_i,C.needsUpdate=!0,Mt(C,q,Q),C.side=qt):Mt(C,q,Q)}this.compile=function(C,q,ne=null){ne===null&&(ne=C),R!==null&&R.renderStart(C,q,ne),M=ce.get(ne),M.init(q),b.push(M),ne.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),C!==ne&&C.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),st=this.localClippingEnabled,_t=le.init(this.clippingPlanes,st),_t===!0&&le.setGlobalState(this.clippingPlanes,q),R!==null&&ve.render(M.state.shadowsArray,ne,q);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Te=te.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let we=Te[Le];ln(we,ne,q,te),Q.add(we)}else ln(Te,ne,q,te),Q.add(Te)}),M=b.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(C,q,ne=null){let Q=this.compile(C,q,ne);return new Promise(te=>{function Te(){if(Q.forEach(function(Le){let Ae=De.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&Q.delete(Le)}),Q.size===0){te(C);return}setTimeout(Te,10)}ht.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Vt=null;function Nn(C){Vt&&Vt(C)}function Tn(){ae.stop()}function H(){ae.start()}let ae=new Ih;ae.setAnimationLoop(Nn),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(C){Vt=C,re.setAnimationLoop(C),C===null?ae.stop():ae.start()},re.addEventListener("sessionstart",Tn),re.addEventListener("sessionend",H),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(C,q);let ne=re.enabled===!0&&re.isPresenting===!0,Q=O!==null&&(I===null||ne)&&O.begin(L,I);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(q),q=re.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,q,I),M=ce.get(C,b.length),M.init(q),M.state.textureUnits=ze.getTextureUnits(),b.push(M),ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?je.setFromArrayCamera(q):Oe.setFromProjectionMatrix(ct,_n,q.reversedDepth),st=this.localClippingEnabled,_t=le.init(this.clippingPlanes,st),T=Me.get(C,x.length),T.init(),x.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Le=L.xr.getDepthSensingMesh();Le!==null&&me(Le,q,-1/0,L.sortObjects)}me(C,q,0,L.sortObjects),T.finish(),R!==null&&R.updateLights(M.state.lightsArray),L.sortObjects===!0&&T.sort(Ce,Ve),wt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,wt&&G.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),_t===!0&&le.beginShadows();let te=M.state.shadowsArray;if(ve.render(te,C,q),_t===!0&&le.endShadows(),(Q&&O.hasRenderPass())===!1){let Le=T.opaque,we=T.transmissive;if(M.setupLights(),q.isArrayCamera){let Ae=q.cameras;if(we.length>0)for(let Ne=0,We=Ae.length;Ne<We;Ne++){let it=Ae[Ne];tt(Le,we,C,it)}wt&&G.render(C);for(let Ne=0,We=Ae.length;Ne<We;Ne++){let it=Ae[Ne];ke(T,C,it,it.viewport)}}else we.length>0&&tt(Le,we,C,q),wt&&G.render(C),ke(T,C,q)}I!==null&&B===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),Q&&O.end(L),C.isScene===!0&&C.onAfterRender(L,C,q),W.resetDefaultState(),S=-1,z=null,b.pop(),b.length>0?(M=b[b.length-1],ze.setTextureUnits(M.state.textureUnits),_t===!0&&le.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,R!==null&&R.renderEnd()};function me(C,q,ne,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Le=q.isArrayCamera?je:Oe;if(!C.frustumCulled||C.intersectsFrustum(Le)){Q&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);let we=xe.update(C),Ae=C.material;Ae.visible&&T.push(C,we,Ae,ne,Ye.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Le=q.isArrayCamera?je:Oe;if(!C.frustumCulled||C.intersectsFrustum(Le)){let we=xe.update(C),Ae=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ye.copy(we.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Ae)){let Ne=we.groups;for(let We=0,it=Ne.length;We<it;We++){let Re=Ne[We],Ke=Ae[Re.materialIndex];Ke&&Ke.visible&&T.push(C,we,Ke,ne,Ye.z,Re,q)}}else Ae.visible&&T.push(C,we,Ae,ne,Ye.z,null,q)}}}let Te=C.children;for(let Le=0,we=Te.length;Le<we;Le++)me(Te[Le],q,ne,Q)}function ke(C,q,ne,Q){let{opaque:te,transmissive:Te,transparent:Le}=C;M.setupLightsView(ne),_t===!0&&le.setGlobalState(L.clippingPlanes,ne),Q&&be.viewport(U.copy(Q)),te.length>0&&He(te,q,ne),Te.length>0&&He(Te,q,ne),Le.length>0&&He(Le,q,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function tt(C,q,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Re=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Et(1,1,{generateMipmaps:!0,type:Re?In:mn,minFilter:an,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Te=M.state.transmissionRenderTarget[Q.id],Le=Q.viewport||U;Te.setSize(Le.z*L.transmissionResolutionScale,Le.w*L.transmissionResolutionScale);let we=L.getRenderTarget(),Ae=L.getActiveCubeFace(),Ne=L.getActiveMipmapLevel();L.setRenderTarget(Te),L.getClearColor(X),ie=L.getClearAlpha(),ie<1&&L.setClearColor(16777215,.5),L.clear(),wt&&G.render(ne);let We=L.toneMapping;L.toneMapping=Vn;let it=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),_t===!0&&le.setGlobalState(L.clippingPlanes,Q),He(C,ne,Q),ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,Nt=q.length;Ke<Nt;Ke++){let At=q[Ke],{object:St,geometry:Zt,material:Ue,group:tn}=At;if(Ue.side===qt&&St.layers.test(Q.layers)){let mt=Ue.side;Ue.side=rn,Ue.needsUpdate=!0,nt(St,ne,Q,Zt,Ue,tn),Ue.side=mt,Ue.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te))}L.setRenderTarget(we,Ae,Ne),L.setClearColor(X,ie),it!==void 0&&(Q.viewport=it),L.toneMapping=We}function He(C,q,ne){let Q=q.isScene===!0?q.overrideMaterial:null;for(let te=0,Te=C.length;te<Te;te++){let Le=C[te],{object:we,geometry:Ae,group:Ne}=Le,We=Le.material;We.allowOverride===!0&&Q!==null&&(We=Q),we.layers.test(ne.layers)&&nt(we,q,ne,Ae,We,Ne)}}function nt(C,q,ne,Q,te,Te){R!==null&&te.isNodeMaterial&&R.setObject(C,te),C.onBeforeRender(L,q,ne,Q,te,Te),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(L,q,ne,Q,C,Te),te.transparent===!0&&te.side===qt&&te.forceSinglePass===!1?(te.side=rn,te.needsUpdate=!0,L.renderBufferDirect(ne,q,Q,te,C,Te),te.side=_i,te.needsUpdate=!0,L.renderBufferDirect(ne,q,Q,te,C,Te),te.side=qt):L.renderBufferDirect(ne,q,Q,te,C,Te),C.onAfterRender(L,q,ne,Q,te,Te)}function rt(C){let q=0;for(let ne of C)ne.texture!==null&&q++;return q}function Mt(C,q,ne){q.isScene!==!0&&(q=Rt);let Q=De.get(C),te=M.state.lights,Te=M.state.shadowsArray,Le=te.state.version,we=he.getParameters(C,te.state,Te,q,ne,M.state.lightProbeGridArray),Ae=he.getProgramCacheKey(we),Ne=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=F.get(C.envMap||Q.environment,We),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",Ee),Ne=new Map,Q.programs=Ne,Q.programVariants=new Map);let it=Ne.get(Ae);if(it!==void 0){if(Q.currentProgram===it&&Q.lightsStateVersion===Le)return Un(C,we),it}else we.uniforms=he.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,ne,we),C.onBeforeCompile(we,L),it=he.acquireProgram(we,Ae),Ne.set(Ae,it),Q.uniforms=we.uniforms;let Re=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=le.uniform),Un(C,we),Q.needsLights=bs(C),Q.lightsStateVersion=Le,Q.needsLights&&(Re.ambientLightColor.value=te.state.ambient,Re.lightProbe.value=te.state.probe,Re.sunLights.value=te.state.sun,Re.sunLightShadows.value=te.state.sunShadow,Re.directionalLights.value=te.state.directional,Re.directionalLightShadows.value=te.state.directionalShadow,Re.spotLights.value=te.state.spot,Re.spotLightShadows.value=te.state.spotShadow,Re.rectAreaLights.value=te.state.rectArea,Re.ltc_1.value=te.state.rectAreaLTC1,Re.ltc_2.value=te.state.rectAreaLTC2,Re.pointLights.value=te.state.point,Re.pointLightShadows.value=te.state.pointShadow,Re.hemisphereLights.value=te.state.hemi,Re.sunShadowMatrix.value=te.state.sunShadowMatrix,Re.sunShadowCascade.value=te.state.sunShadowCascade,Re.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Re.spotLightMatrix.value=te.state.spotLightMatrix,Re.spotLightMap.value=te.state.spotLightMap,Re.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=rt(M.state.lightProbeGridArray),Q.currentProgram=it,Q.uniformsList=null,it}function ai(C,q,ne,Q,te){let Te=De.get(C),Le=Te.currentProgram.id+","+Q+","+te,we=Te.programVariants.get(Le);return we===void 0?(we=Mt(C,q,ne),Te.programVariants.set(Le,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Q,Te.toneMapping=te),we}function gn(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=xs.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Un(C,q){let ne=De.get(C);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function xn(C,q,ne,Q,te){q.isScene!==!0&&(q=Rt),ze.resetTextureUnits();let Te=q.fog,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,we=I===null?L.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ot.workingColorSpace,Ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ne=F.get(Q.envMap||Le,Ae),We=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Re=!!ne.morphAttributes.position,Ke=!!ne.morphAttributes.normal,Nt=!!ne.morphAttributes.color,At=Vn;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(At=L.toneMapping);let St=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Zt=St!==void 0?St.length:0,Ue=De.get(Q),tn=M.state.lights;if(_t===!0&&(st===!0||C!==z)){let It=C===z&&Q.id===S;le.setState(Q,C,It)}let mt=!1,bi=!1;Q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==tn.state.version||te.isBatchedMesh&&Ue.batching===!1||!te.isBatchedMesh&&Ue.batching===!0||te.isBatchedMesh&&Ue.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ue.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ue.instancing===!1||!te.isInstancedMesh&&Ue.instancing===!0||te.isSkinnedMesh&&Ue.skinning===!1||!te.isSkinnedMesh&&Ue.skinning===!0||te.isInstancedMesh&&Ue.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ue.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ue.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ue.instancingMorph===!1&&te.morphTexture!==null||Ue.envMap!==Ne||Q.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==it||Ue.morphTargets!==Re||Ue.morphNormals!==Ke||Ue.morphColors!==Nt||Ue.morphTargetsCount!==Zt||Ue.numLightProbeGrids!==rt(M.state.lightProbeGridArray)?mt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==At)&&(bi=!0):(mt=!0,Ue.__version=Q.version);let Jt=Ue.currentProgram;(mt===!0||bi===!0)&&(Jt=bi===!0?ai(Q,q,te,we,At):Mt(Q,q,te),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,Jt,Ue));let hr=!1,oi=!1,wi=!1,dt=Jt.getUniforms(),$t=Ue.uniforms;if(be.useProgram(Jt.program)&&(hr=!0,oi=!0,wi=!0),Q.id!==S&&(S=Q.id,oi=!0),hr||z!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue($,"projectionMatrix",C.projectionMatrix),dt.setValue($,"viewMatrix",C.matrixWorldInverse);let Gt=dt.map.cameraPosition;Gt!==void 0&&Gt.setValue($,pt.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&dt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,oi=!0,wi=!0)}if(Ue.needsLights&&(tn.state.sunShadowMap.length>0&&dt.setValue($,"sunShadowMap",tn.state.sunShadowMap,ze),tn.state.directionalShadowMap.length>0&&dt.setValue($,"directionalShadowMap",tn.state.directionalShadowMap,ze),tn.state.spotShadowMap.length>0&&dt.setValue($,"spotShadowMap",tn.state.spotShadowMap,ze),tn.state.pointShadowMap.length>0&&dt.setValue($,"pointShadowMap",tn.state.pointShadowMap,ze)),te.isSkinnedMesh){dt.setOptional($,te,"bindMatrix"),dt.setOptional($,te,"bindMatrixInverse");let It=te.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue($,"boneTexture",It.boneTexture,ze))}te.isBatchedMesh&&(dt.setOptional($,te,"batchingTexture"),dt.setValue($,"batchingTexture",te._matricesTexture,ze),dt.setOptional($,te,"batchingIdTexture"),dt.setValue($,"batchingIdTexture",te._indirectTexture,ze),dt.setOptional($,te,"batchingColorTexture"),te._colorsTexture!==null&&dt.setValue($,"batchingColorTexture",te._colorsTexture,ze));let An=ne.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ue.update(te,ne,Jt),(oi||Ue.receiveShadow!==te.receiveShadow)&&(Ue.receiveShadow=te.receiveShadow,dt.setValue($,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&($t.envMapIntensity.value=q.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=u0()),oi){if(dt.setValue($,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&Ss($t,wi),Te&&Q.fog===!0&&_e.refreshFogUniforms($t,Te),_e.refreshMaterialUniforms($t,Q,de,pe,M.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let It=y,Gt=0;for(let Xn of M.state.lightProbeGridArray)Xn.texture!==null&&(It.textures[Gt]=Xn.texture,It.min[Gt]=Xn.boundingBox.min,It.max[Gt]=Xn.boundingBox.max,It.resolution[Gt]=Xn.resolution,Gt++);for(let Xn in It)It[Xn].length=Gt;$t.probesSH.value=It.textures,$t.probesMin.value=It.min,$t.probesMax.value=It.max,$t.probesResolution.value=It.resolution}xs.upload($,gn(Ue),$t,ze)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xs.upload($,gn(Ue),$t,ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue($,"center",te.center),dt.setValue($,"modelViewMatrix",te.modelViewMatrix),dt.setValue($,"normalMatrix",te.normalMatrix),dt.setValue($,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let It=Q.uniformsGroups;for(let Gt=0,Xn=It.length;Gt<Xn;Gt++){let ql=It[Gt];oe.update(ql,Jt),oe.bind(ql,Jt)}}return Jt}function Ss(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function bs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,q,ne){let Q=De.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),De.get(C.texture).__webglTexture=q,De.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let ne=De.get(C);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ne=0){I=C,V=q,B=ne;let Q=null,te=!1,Te=!1;if(C){let we=De.get(C);if(we.__useDefaultFramebuffer!==void 0){be.bindFramebuffer($.FRAMEBUFFER,we.__webglFramebuffer),U.copy(C.viewport),Y.copy(C.scissor),J=C.scissorTest,be.viewport(U),be.scissor(Y),be.setScissorTest(J),S=-1;return}else if(we.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(we.__hasExternalTextures)ze.rebindTextures(C,De.get(C.texture).__webglTexture,De.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(we.__boundDepthTexture!==We){if(We!==null&&De.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Te=!0);let Ne=De.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ne[q])?Q=Ne[q][ne]:Q=Ne[q],te=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?Q=De.get(C).__webglMultisampledFramebuffer:Array.isArray(Ne)?Q=Ne[ne]:Q=Ne,U.copy(C.viewport),Y.copy(C.scissor),J=C.scissorTest}else U.copy(Ie).multiplyScalar(de).floor(),Y.copy(Fe).multiplyScalar(de).floor(),J=Ze;if(ne!==0&&(Q=D),be.bindFramebuffer($.FRAMEBUFFER,Q)&&be.drawBuffers(C,Q),be.viewport(U),be.scissor(Y),be.setScissorTest(J),te){let we=De.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,we.__webglTexture,ne)}else if(Te){let we=q;for(let Ae=0;Ae<C.textures.length;Ae++){let Ne=De.get(C.textures[Ae]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,ne,we)}}else if(C!==null&&ne!==0){let we=De.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,we.__webglTexture,ne)}S=-1};function ws(C){let q=De.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=vt.textureFormatReadable(C.format),q.__typeReadable=vt.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,ne,Q,te,Te,Le,we=0){if(!(C&&C.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer($.FRAMEBUFFER,Ae);try{let Ne=C.textures[we],We=Ne.format,it=Ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Re=ws(Ne);if(Re.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&ne>=0&&ne<=C.height-te&&$.readPixels(q,ne,Q,te,j.convert(We),j.convert(it),Te)}finally{let Ne=I!==null?De.get(I).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(C,q,ne,Q,te,Te,Le,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(q>=0&&q<=C.width-Q&&ne>=0&&ne<=C.height-te){be.bindFramebuffer($.FRAMEBUFFER,Ae);let Ne=C.textures[we],We=Ne.format,it=Ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Re=ws(Ne);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.bufferData($.PIXEL_PACK_BUFFER,Te.byteLength,$.STREAM_READ),$.readPixels(q,ne,Q,te,j.convert(We),j.convert(it),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Nt=I!==null?De.get(I).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Nt);let At=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await nh($,At,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Te),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ke),$.deleteSync(At),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ne=0){let Q=Math.pow(2,-ne),te=Math.floor(C.image.width*Q),Te=Math.floor(C.image.height*Q),Le=q!==null?q.x:0,we=q!==null?q.y:0;ze.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,ne,0,0,Le,we,te,Te),be.unbindTexture()},this.copyTextureToTexture=function(C,q,ne=null,Q=null,te=0,Te=0){let Le,we,Ae,Ne,We,it,Re,Ke,Nt,At=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(ne!==null)Le=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Ae=ne.isBox3?ne.max.z-ne.min.z:1,Ne=ne.min.x,We=ne.min.y,it=ne.isBox3?ne.min.z:0;else{let dt=Math.pow(2,-te);Le=Math.floor(At.width*dt),we=Math.floor(At.height*dt),C.isDataArrayTexture?Ae=At.depth:C.isData3DTexture?Ae=Math.floor(At.depth*dt):Ae=1,Ne=0,We=0,it=0}Q!==null?(Re=Q.x,Ke=Q.y,Nt=Q.z):(Re=0,Ke=0,Nt=0);let St=j.convert(q.format),Zt=j.convert(q.type),Ue;q.isData3DTexture?(ze.setTexture3D(q,0),Ue=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ze.setTexture2DArray(q,0),Ue=$.TEXTURE_2D_ARRAY):(ze.setTexture2D(q,0),Ue=$.TEXTURE_2D),be.activeTexture($.TEXTURE0),be.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),be.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),be.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);let tn=be.getParameter($.UNPACK_ROW_LENGTH),mt=be.getParameter($.UNPACK_IMAGE_HEIGHT),bi=be.getParameter($.UNPACK_SKIP_PIXELS),Jt=be.getParameter($.UNPACK_SKIP_ROWS),hr=be.getParameter($.UNPACK_SKIP_IMAGES);be.pixelStorei($.UNPACK_ROW_LENGTH,At.width),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,At.height),be.pixelStorei($.UNPACK_SKIP_PIXELS,Ne),be.pixelStorei($.UNPACK_SKIP_ROWS,We),be.pixelStorei($.UNPACK_SKIP_IMAGES,it);let oi=C.isDataArrayTexture||C.isData3DTexture,wi=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let dt=De.get(C),$t=De.get(q),An=De.get(dt.__renderTarget),It=De.get($t.__renderTarget);be.bindFramebuffer($.READ_FRAMEBUFFER,An.__webglFramebuffer),be.bindFramebuffer($.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Gt=0;Gt<Ae;Gt++)oi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(C).__webglTexture,te,it+Gt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(q).__webglTexture,Te,Nt+Gt)),$.blitFramebuffer(Ne,We,Ne+Le,We+we,Re,Ke,Re+Le,Ke+we,$.DEPTH_BUFFER_BIT,$.NEAREST);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||De.has(C)){let dt=De.get(C),$t=De.get(q);be.bindFramebuffer($.READ_FRAMEBUFFER,P),be.bindFramebuffer($.DRAW_FRAMEBUFFER,k);for(let An=0;An<Ae;An++)oi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.__webglTexture,te,it+An):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dt.__webglTexture,te),wi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$t.__webglTexture,Te,Nt+An):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,$t.__webglTexture,Te),te!==0?$.blitFramebuffer(Ne,We,Ne+Le,We+we,Re,Ke,Re+Le,Ke+we,$.COLOR_BUFFER_BIT,$.NEAREST):wi?$.copyTexSubImage3D(Ue,Te,Re,Ke,Nt+An,Ne,We,Le,we):$.copyTexSubImage2D(Ue,Te,Re,Ke,Ne,We,Le,we);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else wi?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,Zt,At.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,At.data):$.texSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,Zt,At):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Te,Re,Ke,Le,we,St,Zt,At.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Te,Re,Ke,At.width,At.height,St,At.data):$.texSubImage2D($.TEXTURE_2D,Te,Re,Ke,Le,we,St,Zt,At);be.pixelStorei($.UNPACK_ROW_LENGTH,tn),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,mt),be.pixelStorei($.UNPACK_SKIP_PIXELS,bi),be.pixelStorei($.UNPACK_SKIP_ROWS,Jt),be.pixelStorei($.UNPACK_SKIP_IMAGES,hr),Te===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&$.generateMipmap(Ue),be.unbindTexture()},this.initRenderTarget=function(C){De.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){V=0,B=0,I=null,be.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var d0="\u5BFC\u89C8\u8D44\u6E90/model/",Fi=new Map;function lr(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))};let s=globalThis.CAMPUS?.files;n.src=s?s["model/"+i+".js"]:d0+i+".js",document.head.append(n)})}function no(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Gh(i){function e(a){let{pos:o,col:l,idx:c,surf:d}=a,p=new Int32Array(l.length);function u(f){let m=f;for(;p[m]>0;)m=p[m]-1;for(;f!==m;){let v=p[f]-1;p[f]=m+1,f=v}return m}for(let f=0;f<c.length;f+=3){if(l[c[f]]>>>24!==2)continue;let m=u(c[f]);for(let v=1;v<=2;v++){let w=u(c[f+v]);m!==w&&(p[Math.max(m,w)]=Math.min(m,w)+1,m=Math.min(m,w))}}let h=new Float32Array(o.length),g=new Float32Array(o.length),_=new Uint8Array(l.length);for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=u(f),v=3*f,w=3*m;for(let y=0;y<3;y++){let T=o[v+y];f===m?h[w+y]=g[w+y]=T:(T<h[w+y]&&(h[w+y]=T),T>g[w+y]&&(g[w+y]=T))}}for(let f=0;f<l.length;f++){if(l[f]>>>24!==2)continue;let m=p[f]?p[f]-1:f;if(f===m){let v=3*m,w=g[v]-h[v],y=g[v+1]-h[v+1],T=g[v+2]-h[v+2];if(T<5.21&&w*w+y*y<42){let M=Math.round((g[v]+h[v])/11),x=Math.round((g[v+1]+h[v+1])/11),b=Math.floor((g[v+2]+h[v+2])*.125+.021),O=Math.imul(M,73856093)^Math.imul(x,19349663)^Math.imul(b,83492791);O=Math.imul(O^O>>>16,1597334677);let L=(O>>>16)%211;_[m]=1+L+(f*3631>>>6)%32,T<.44&&(_[m]=1)}}d[f]=d[f]&16777215|_[m]<<24}}function t(a,o){let l=a.k==="25"&&a.l==="inside"&&a.col.some(u=>u>>>24===17);if(!(l||a.l==="people"||a.micro||a.k==="birds"&&a.l==="fine"||a.k==="peak"&&a.a?.includes("\u5B54\u6D1E")))return;let c=a.pos,d=a.idx,p=a.curveNormal=new Float32Array(c.length);for(let u=0;u<d.length;u+=3){let h=d[u]*3,g=d[u+1]*3,_=d[u+2]*3,f=c[_]-c[g],m=c[_+1]-c[g+1],v=c[_+2]-c[g+2],w=c[h]-c[g],y=c[h+1]-c[g+1],T=c[h+2]-c[g+2],M=m*T-v*y,x=v*w-f*T,b=f*y-m*w;p[h]+=M,p[h+1]+=x,p[h+2]+=b,p[g]+=M,p[g+1]+=x,p[g+2]+=b,p[_]+=M,p[_+1]+=x,p[_+2]+=b}for(let u=0;u<p.length;u+=3){if(l&&a.col[u/3]>>>24!==17){p[u]=p[u+1]=p[u+2]=0;continue}let h=p[u],g=p[u+1],_=p[u+2],f=1/(Math.sqrt(h*h+g*g+_*_)||1);p[u]=h*f,p[u+1]=g*f,p[u+2]=_*f}o.push(p.buffer)}let n,s;async function r(a,o,l){let c=i(o),d=new DecompressionStream("gzip"),p=new Response(c).body.pipeThrough(d),u=await new Response(p).arrayBuffer(),h=new DataView(u),g=new Uint8Array(u),_=h.getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(g.subarray(4,_+4)));if(a!==f.key||f.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(f.palette){let T=(M,x,b,O)=>M|x<<8|b<<16|O<<24;n=f.palette.map(M=>T(M[0],M[1],M[2],M[3])),s=f.palette.map(M=>T(M[4],M[5],M[6],M[7])),delete f.palette,f.colors=[n,s]}else!n&&l&&([n,s]=l);if(!n)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let m=[],v=_+4,w=1/f.scale;function y(T,M,x,b,O){if(v+4*b>g.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let L=0;for(let A=v;A<v+b;++A)L+=g[A]|g[A+b]<<8|g[A+2*b]<<16|g[A+3*b]<<24,T[x]=L*O,x+=M;v+=4*b}for(let T of f.meshes)if(T.points)T.transforms=new Float32Array(u.slice(v,v+28*T.points)),v+=28*T.points,m.push(T.transforms.buffer);else{let M=T.n,x=T.pos=new Float32Array(M*3);for(let D=0;D<3;++D)y(x,3,D,M,T.micro||T.relief?w/64:w);let b=!1,O=T.treads?T.support=new Uint8Array(M):null;O&&m.push(O.buffer);let L=T.col=new Uint32Array(M),A=T.surf=new Uint32Array(M);for(let D=0;D<M;++D){let P=h.getUint16(v,!0);v+=2,L[D]=n[P],A[D]=s[P],O&&(O[D]=+T.treads.includes(P)),L[D]>>>24===2&&(b=!0)}let R=T.idx=M<65535?new Uint16Array(T.t*3):new Uint32Array(T.t*3);y(R,1,0,T.t*3,1),b&&!T.proto&&e(T),t(T,m),m.push(x.buffer,L.buffer,A.buffer,R.buffer)}if(v!==g.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:f,list:m}}return r}function f0(i,e){let t=i(e);self.onmessage=async n=>{let{id:s,packed:r,colors:a}=n.data;try{let{meta:o,list:l}=await t(s,r,a);self.postMessage({id:s,meta:o},l)}catch(o){self.postMessage({id:s,error:String(o)})}}}var io=class{constructor(){if(this.cache=new Map,this.decode=Gh(no),this.pool=[],window.Worker){let e=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia("(pointer:coarse)").matches,t=new Blob(["(",f0.toString(),")(",Gh.toString(),",",no.toString(),")"],{type:"text/javascript"}),n=URL.createObjectURL(t);try{for(let s=0;s<(e?2:1);s++){let r=new Worker(n);this.pool.push(r),r.onmessage=({data:a})=>this.done(a),r.onerror=()=>{this.pool=this.pool.filter(a=>a!==r),r.terminate();for(let[a,o]of Fi)o.worker===r&&this.fallback(a,o.packed)}}}catch{}finally{URL.revokeObjectURL(n)}}window.JD_BUFFER=(e,t)=>{let n=Fi.get(e);if(!n)return;n.packed=t;let s=Array.from(Fi.values(),a=>a.worker),r=this.pool.find(a=>!s.includes(a))||this.pool[0];r?(n.worker=r,r.postMessage({id:e,packed:t,colors:this.colors})):this.fallback(e,t)}}async start(){return await lr("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t,this.colors);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Fi.get(e);s&&(Fi.delete(e),n?(this.cache.delete(e),s.reject(new Error(n))):(t.colors&&(this.colors=t.colors,delete t.colors),s.resolve(t)))}prepare(e){e&&this.pool.length>1&&Fi.size<2&&!this.cache.has(e)&&this.load(e).catch(()=>{})}load(e){if(this.cache.has(e))return this.cache.get(e);let t=new Promise((n,s)=>{if(!this.manifest?.[e])return s(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));Fi.set(e,{resolve:n,reject:s}),lr(e).catch(r=>this.done({id:e,error:r.message}))});return this.cache.set(e,t),t}};function Hh(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},lr("surface").catch(e)})}var ro=()=>new K,Xh=i=>new Wt(ro().fromArray(i.b),ro().fromArray(i.b,3)),p0=(i,e)=>i.getCenter(e||ro()),Pl=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),so=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),m0=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),g0=new Set(["inside","reading","books","furniture","seats"]);var Wh={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function x0(i){let e=new sn;return e.setAttribute("position",new Bt(i.pos,3)),e.setAttribute("dye",new Bt(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Bt(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Bt(i.idx,1)),i.curveNormal&&e.setAttribute("curveNormal",new Bt(i.curveNormal,3)),e.boundingBox=Xh(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new Mn),e}var Il=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=Xh(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:l,quality:c}=t,d=this.r,p=d.l,u=Wh[p]||Wh.furniture,h=c<.34?.68:c>.9?1.11:.933,g=c<.34,_=u[0]*(p==="trees"?2:h)*(g&&p==="hedges"?.203:g&&a.inside&&["cars","street","city"].includes(p)?.55:1),f=Math.min(this.radius,40),m=a.isolate&&a.key;if(!e||!n.intersectsBox(this.cull)||Pl(d.b,r)>_+f||m&&!g0.has(p)&&p!=="air"&&p!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(p)){this.slots.forEach(R=>{R&&(R.visible=!1)});return}let v=this.entries,w=this.phase,y=this.canopy?t.shadow?0:c>.55?7100:961:u[1]*h*(t.shadow?.51:1),T=u[2]*h,M=this.slots[1]&&(p==="people"||this.canopy||c>.24),x=this.slots[2]&&(!t.shadow||t.nearShadow)&&c>.57,b=!1,O=c<.22,L=t.dot.center,A=n.planes;for(let R=0,D=0;R<d.points;R++,D+=7){let P=v[D],k=v[D+1],V=v[D+2],B=0;if(V<=a.cut+.35){let I=P-r.x,S=k-r.y,z=V-r.z,U=I*I+S*S+z*z;if(U<=_*_&&(p!=="people"||U>.182))if(m&&d.k!==m&&!t.regionBox?.containsPoint(L.set(P,k,V)))B=0;else{let Y=!0;for(let J=0;J<6;J++){let X=A[J],ie=X.normal;if(ie.x*P+ie.y*k+ie.z*V+X.constant<-f){Y=!1;break}}if(Y){if(B=1,M&&U<=y*y&&(B=2),x&&(p==="trees"?this.fullTrees[R]:U<=T*T)&&(B=3),B===3&&p==="trees"){let J=this.slots[2].geometry.boundingSphere,X=v[D+4],ie=v[D+5],se=v[D+6],pe=J.center;L.set(P,k,V+pe.z*se),t.dot.radius=J.radius*Math.max(Math.abs(X),Math.abs(ie),Math.abs(se))+Math.abs(pe.x*X)+Math.abs(pe.y*ie)+.85,n.intersectsSphere(t.dot)||(t.skippedTrees+=this.slots[2].geometry.index.count/3,B=0)}t.nearShadow&&p==="trees"&&B===1&&U<210&&t.nearShadow<2&&(B=0),(p==="grass"||p==="hedges")&&B>1&&(t.blades++>t.grassLimit||t.shadow)&&U>11&&(B=1),p==="veg"&&B>1&&(t.shadow||U>(c>.9?101:30))&&(B=1),p==="people"&&U>81&&t.people++>=t.peopleLimit&&(B=0),O&&p==="trees"&&R%2&&U>19e5&&(B=0)}}}w[R]=B,w[R]!==this.previous[R]&&(b=!0)}if(b){let R=[0,0,0,0];for(let D=0,P=0;D<w.length;D++,P+=7){let k=w[D]-1;if(k<0)continue;let B=this.slots[k].instanceMatrix.array,I=R[k]++*16,S=v[P+3],z=Math.cos(S),U=Math.sin(S);B[I]=z*v[P+4],B[I+1]=U*v[P+4],B[I+4]=-U*v[P+5],B[I+5]=z*v[P+5],B[I+10]=v[P+6],B[I+12]=v[P],B[I+13]=v[P+1],B[I+14]=v[P+2]}this.slots.forEach((D,P)=>{D&&(D.count=R[P],D.count&&(D.boundingSphere=null,D.instanceMatrix.clearUpdateRanges(),D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0))}),this.previous.set(w)}this.slots.forEach((R,D)=>{R&&(R.visible=R.count>0,R.visible&&(R.material=this.canopy&&D===(this.woods?0:1)?this.canopy.mat:s.base))})}},ao=class{constructor(e,t,n,s,r){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new Mn,this.padded=new Wt,this.frustum=new ei,this.combine=new $e,this.cells=Object.entries(t.manifest).filter(([a])=>a.startsWith("q"))}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Ii(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(hl),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=x0(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);continue}let a=new Xt(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let l=0;l<s.n;l+=4)this.fit.push(ro().fromArray(s.pos,l*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new Il(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();this.packs.set(t,n)}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[],l=[],c=[],d=e.d<1830||a;d&&o.push("skin"),(e.d<343||n.walk)&&o.push("lives");let p=this.sites.get(n.key),u=n.walk||e.d<181;for(let[g,_]of this.cells){let f=_.b;if(!f.length)continue;let m=so(f,r),v=so(f,e),w=m<129||v<(u?132:86)&&e.d<358,y=p&&so(f,p0(p))<25&&e.d<610;n.inside&&_.rooms?.includes(n.key)?l.push(g):(n.inside||y)&&_.sites?.includes(n.key)?c.push(g):(w||y)&&o.push(g)}this.manager.manifest.fittings&&(d||n.walk)&&(n.inside?l.push("fittings"):o.push("fittings")),o.unshift(...l,...c),s&&o.push("city"),n.trees&&(e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let h=o.join(",");h!==this.last&&(this.last=h,this.queue=o.filter(g=>!this.loaded.has(g)&&!this.failures.has(g)&&this.busy!==g),this.fetchNext())}async prepareGround(e,t,n){let s=new Set(["skin"]);for(let[r,a]of this.cells)(t.inside&&a.rooms?.includes(t.key)||a.b.length&&so(a.b,e)<10)&&s.add(r);this.manager.manifest.fittings&&s.add("fittings");for(let r of s){if(!n())return;if(this.loaded.has(r))continue;let a=await this.manager.load(r);this.loaded.has(r)||(this.take(a),this.onReady(r))}}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=this.manager.load(t);this.manager.prepare(this.queue[0]);let s=await n;this.take(s),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,l=a.radius;if(!this.frustum.intersectsBox(a.cull)||Pl(a.r.b,e)>30+l)continue;let c=t>.9?24:18.9;for(let d=0,p=0;d<o.length;d+=7,p++){let u=o[d],h=u-e.x;if(Math.abs(h)>c)continue;let g=o[d+1],_=g-e.y,f=o[d+2],m=f-e.z,v=h*h+_*_+m*m;if(v>c*c)continue;let w=!0;for(let y=0;y<6;y++){let T=s[y],M=T.normal;if(M.x*u+M.y*g+M.z*f+T.constant<-l){w=!1;break}}w&&n.push({b:a,i:p,d2:v})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:l}=n[a],c=o.slots[2].geometry.index.count/3;if(r<c*.49&&a>2)break;o.fullTrees[l]=1,r-=c}}refresh(e,t,n,s,r=!1,a=0,o=null){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=this.frustum,c=n.isolate&&n.key;this.regionBox=c&&this.sites.has(c)?this.sites.get(c).clone().expandByScalar(1.6):null;let d=n.key,p=s<.34,u=s>.9?1.34:p?.471:1,h=p&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!c&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=this.skippedTrees=0;for(let g of this.meshes){let _=g.userData,f=_.l,m=!!_.k&&_.k===d,v=f==="city";if(f==="slide"&&(g.position.fromArray(_.move).multiplyScalar(n.roof),g.updateMatrixWorld(!0)),g.visible=!1,_.b[2]>n.cut||!l.intersectsObject(g)||!_.move&&(p||r||o)&&!l.intersectsBox(this.padded.copy(g.geometry.boundingBox).expandByScalar(.012)))continue;if(o&&!_.move){let M=_.b;if(o.x*M[o.x<0?0:3]+o.y*M[o.y<0?1:4]+o.z*M[o.z<0?2:5]+o.w<-.012)continue}if(f==="demo"&&!n.train||_.foliage&&!n.trees||_.era&&(_.era>0?_.era!==n.era:-_.era===n.era)||v&&(!n.land||r)||r&&_.glass||c&&!m&&f!=="ground"&&f!=="roads")continue;let w=Pl(_.b,t);if(_.micro&&w>(p?7.5:19)||h&&!m&&(f==="inside"||f==="fine"||f==="trim")&&w>58||h&&f==="city"&&w>455)continue;let y=w/(h&&!m&&w>83?.255:u);if(_.z===1&&y>1720&&f!=="building"||_.z===2&&y>340&&!m||f==="fine"&&y>305||f==="inside"&&y>320&&!m||r&&f==="inside"&&y>129&&n.cut>80)continue;let T=_.t;if(_.c?.length&&!((_.micro||_.relief)&&w<3.8)){let M=y;(f==="roads"||f==="bridge"||f==="sports"||f==="feature")&&(M*=.62),f==="ground"&&(M*=.38),(f==="inside"||m)&&(M*=.63),p&&_.k==="birds"&&w>3.5&&(M=Math.max(M,24)),f==="slide"&&!p&&(M*=.37),r&&!a&&(M=Math.max(M,28));let x=M>3520?0:M>1821?1:M>824?2:M>429?3:M>221?4:M>105?5:M>48?6:M>23?7:8;T=x<8?_.c[x]:_.t}T&&(g.geometry.setDrawRange(0,T*3),g.material=_.glass?this.mat.glass:n.hover&&_.k===n.hover?this.mat.hot:m&&n.tint?this.mat.chosen:this.mat.base,g.visible=!0,this.seen+=T)}for(let g of this.batches){let _=g.r.l,f=!0,m=g.r.era;m&&(m>0?m!==n.era:-m===n.era)&&(f=!1),(m0.has(_)||g.woods)&&!n.trees&&(f=!1),(_==="city"||_==="fringe")&&!n.land&&(f=!1),_==="people"&&!n.people&&(f=!1),p&&["grass","reeds","flowers","veg","bikes"].includes(_)&&(f=!1),g.setVisible(f,this)}}};var v0=new Set([11,14,15,16]),y0=new Set(["street","cars","bikes","trees","hedges","reading","books","seats","furniture"]),_0=[[1,0],[0,1],[-1,0],[0,-1]],oo=(i,e,t)=>Math.min(t,Math.max(e,i));function Ll(i,e){return i.era&&(i.era>0?i.era!==e.era:-i.era===e.era)||e.isolate&&e.key&&i.k!==e.key&&i.l!=="ground"&&i.l!=="roads"||e.trees===!1&&(i.foliage||i.l==="trees"||i.l==="hedges")?!1:!i.micro&&!i.relief&&!i.move&&i.l!=="city"&&i.l!=="people"&&i.l!=="slide"&&(i.l!=="demo"||e.train)&&!(i.k==="crew"&&i.l==="feature")&&!(i.k==="birds"&&i.l==="fine")&&(!e.cut||i.b[2]<=e.cut)}function M0(i){let t=new Float64Array(8704),n=0,s,r,a,o,l,c,d,p,u=[],h=[];function g(v,w,y,T,M,x,b,O,L,A,R,D,P,k,V,B){if(n===t.length){let de=new Float64Array(n*2);de.set(t),t=de}let I=n;t[I]=v,t[I+1]=w,t[I+2]=y,t[I+3]=T,t[I+4]=M,t[I+5]=x,t[I+6]=b,t[I+7]=O,t[I+8]=L,t[I+9]=A,t[I+10]=R,t[I+11]=D,t[I+12]=P,t[I+13]=k,t[I+14]=V;let S=T-v,z=M-w,U=b-v,Y=O-w,J=S*Y-z*U;if(J>1e-8&&!(B&65)){let de=(x-y)*Y-(L-y)*z,Ce=S*(L-y)-U*(x-y);de*de+Ce*Ce<=.48*J*J&&(B|=2)}t[I+15]=J,t[I+16]=B,n+=17;let X=Math.max(0,Math.floor((A-.204-s)/.43)),ie=Math.min(c-1,Math.floor((P+.204-s)/.43)),se=Math.max(0,Math.floor((R-.204-r)/.43)),pe=Math.min(c-1,Math.floor((k+.204-r)/.43));for(let de=se;de<=pe;de++)for(let Ce=X;Ce<=ie;Ce++)u[de*c+Ce].push(I)}function _(v){let w=v.pos,y=v.idx,T=s-.204,M=s+l+.204,x=r-.204,b=r+l+.204,O=v.l,L=O==="ground"||O==="roads"?4:O==="bridge"?16:O==="building"?8:O==="inside"?32:0,A=v.c?.[6]===void 0?y.length:v.c[6]*3;for(let R=0;R<A;R+=3){let D=y[R]*3,P=y[R+1]*3,k=y[R+2]*3,V=w[D],B=w[P],I=w[k],S=Math.min(V,B,I),z=Math.max(V,B,I);if(S>M||z<T)continue;let U=w[D+1],Y=w[P+1],J=w[k+1],X=Math.min(U,Y,J),ie=Math.max(U,Y,J);if(X>b||ie<x)continue;let se=w[D+2],pe=w[P+2],de=w[k+2],Ce=Math.min(se,pe,de),Ve=Math.max(se,pe,de);if(Ve<a||Ce>o)continue;let Ie=v.col?.[y[R]]>>>24;if(v0.has(Ie))continue;let Fe=Ie===1||Ie===13?1:v.obstacle||v.support?.[y[R]]===0?64:L;g(V,U,se,B,Y,pe,I,J,de,S,X,Ce,z,ie,Ve,Fe)}}function f(v){let w=v.entries,y=v.slots[0]?.geometry;if(!y?.boundingBox)return;let{min:T,max:M}=y.boundingBox,x=v.r.l==="trees",b=v.r.l==="street"&&M.z>2.7,O=(M.x-T.x)/2,L=(M.y-T.y)/2,A=x||b?1:Math.max(Math.abs(M.x),Math.abs(T.x))+Math.max(Math.abs(M.y),Math.abs(T.y));for(let R=0;R<w.length;R+=7){let D=w[R+2],P=w[R+6],k=D+T.z*P,V=D+M.z*P;if(V<a+.22||k>o)continue;let B=w[R],I=w[R+1],S=w[R+4],z=w[R+5],U=Math.max(Math.abs(S),Math.abs(z)),Y=A*U+.204;if(!(B<s-Y||B>s+l+Y||I<r-Y||I>r+l+Y))if(x||b){let J=x?oo(.115*U,.055,.318):.097*U;h.push({x:B,y:I,bottom:k,top:V,radius:J})}else{let J=Math.cos(w[R+3]),X=Math.sin(w[R+3]),ie=(T.x+O)*S,se=(T.y+L)*z;h.push({x:B+ie*J-se*X,y:I+ie*X+se*J,bottom:k,top:V,c:J,s:X,rx:O*Math.abs(S),ry:L*Math.abs(z),radius:0})}}}function m(v,w,y,T,M,x){let b=i.meshes.length+1e6*(i.batches?.length||0),O=[x.era,x.trees,x.cut,x.isolate&&x.key,x.train].join("/");if(!(b===d&&p===O&&v-y>=s&&v+y<s+l&&w-y>=r&&w+y<r+l&&a<=T&&o>=M)){d=b,p=O,c=Math.max(10,Math.ceil(2*(y+.23)/.43)),l=c*.43,s=v-l/2,r=w-l/2,a=T-.52,o=M+.52,t.length>8192*17&&n*8<t.length&&(t=new Float64Array(2048*17)),u.length=c*c,n=0,h.length=0;for(let L=0;L<c*c;L++)u[L]?u[L].length=0:u[L]=[];for(let L of i.meshes){let A=L.userData,R=A.b;R[0]>s+l+.204||R[3]<s-.204||R[1]>r+l+.204||R[4]<r-.204||R[2]>o||R[5]<a||!Ll(A,x)||_(A)}for(let L of i.batches||[]){let A=L.r;y0.has(A.l)&&Ll(A,x)&&f(L)}}}return{prepare:m,objects:h,get rows(){return t},at(v,w){return u[Math.floor((v-s)/.43)+c*Math.floor((w-r)/.43)]}}}function qh(i,e,t,n,s){let r=0,a=e-3;for(let o=0;o<e;a=o,o+=3){let l=s?i[a+2]>=n:i[a+2]<=n,c=s?i[o+2]>=n:i[o+2]<=n;if(l!==c){let d=(n-i[a+2])/(i[o+2]-i[a+2]);t[r++]=i[a]+d*(i[o]-i[a]),t[r++]=i[a+1]+d*(i[o+1]-i[a+1]),t[r++]=n}c&&(t[r++]=i[o],t[r++]=i[o+1],t[r++]=i[o+2])}return r}function S0(i){let e=new Float64Array(18),t=new Float64Array(18),n={x:0,y:0,depth:0};function s(a,o,l){let c=a*a+o*o;if(c>=l*l)return;let d=Math.sqrt(c);if(l-d<=n.depth)return;n.depth=l-d;let p=d>1e-10?(l-d+5e-5)/d:0;n.x=a*p,n.y=o*p}function r(a,o,l,c){n.depth=n.x=n.y=0;for(let p of i.objects){if(p.bottom>c||p.top<l)continue;let u=a-p.x,h=o-p.y;if(p.radius){s(u,h,.204+p.radius);continue}let g=u*p.c+h*p.s,_=h*p.c-u*p.s,f=g-oo(g,-p.rx,p.rx),m=_-oo(_,-p.ry,p.ry);s(p.c*f-p.s*m,p.s*f+p.c*m,.204)}let d=i.rows;for(let p of i.at(a,o)){if(d[p+14]<=l||d[p+11]>=c||d[p+9]>a+.204||d[p+12]<a-.204||d[p+10]>o+.204||d[p+13]<o-.204||d[p+16]===1)continue;for(let w=0;w<9;w++)e[w]=d[p+w];let u=9,h=e;if(d[p+11]<l&&(u=qh(e,u,t,l,!0),h=t),d[p+14]>c){let w=h===e?t:e;u=qh(h,u,w,c,!1),h=w}let g=0,_=0,f=1/0,m=!1,v=!1;for(let w=u-3,y=0;y<u;w=y,y+=3){let T=h[y]-h[w],M=h[y+1]-h[w+1],x=a-h[w],b=o-h[w+1],O=x*M-b*T;O<-1e-10&&(m=!0),O>1e-10&&(v=!0);let L=T*T+M*M,A=L>0?oo((T*x+M*b)/L,0,1):0,R=x-A*T,D=b-A*M,P=R*R+D*D;P<f&&(f=P,g=R,_=D)}m!==v&&Math.abs(d[p+15])>1e-10?s(0,0,.204):f<.204*.204&&s(g,_,.204)}return n.depth>0?n:null}return r}function b0(i){function e(t,n,s,r,a){let o=i.rows,l=-1/0,c=-1/0,d=-1/0,p=-1/0,u=-1/0;for(let h of i.at(t,n)){let g=o[h+16];if(!(g&11)||o[h+9]>t||o[h+12]<t||o[h+10]>n||o[h+13]<n||o[h+14]<s&&!(g&8)||o[h+11]>r&&g!==1)continue;let _=o[h+15];if(Math.abs(_)<1e-10)continue;let f=t-o[h],m=n-o[h+1],v=(f*(o[h+7]-o[h+1])-m*(o[h+6]-o[h]))/_;if(v<-1e-6||v>1.000001)continue;let w=(m*(o[h+3]-o[h])-f*(o[h+4]-o[h+1]))/_;if(w<-1e-6||v+w>1.000001)continue;let y=o[h+2]+v*(o[h+5]-o[h+2])+w*(o[h+8]-o[h+2]);if(g===1){c=Math.max(c,y);continue}g&8&&y<=r&&(_<0?d=Math.max(d,y):p=Math.max(p,y)),!(!(g&2)||y<s||y>r)&&(g&32&&(u=Math.max(u,y)),!(y<l)&&(y<-.1&&(g&4||a&&g&32)||a&&y>.72&&!(g&20)&&(!(g&8)||y>1.33)||(l=y)))}return d>p+.002&&d<l+.27+.002&&u<d?-1/0:l>c+.025?l:-1/0}return function(n,s,r,a,o=!1){let l=e(n,s,r,a,o);if(l!==-1/0)return l;for(let c=0;c<2;c++){let d=c===0?.038:0,p=c===1?.038:0,u=e(n+d,s+p,r,a,o);if(u===-1/0)continue;let h=e(n-d,s-p,r,a,o);if(Math.abs(u-h)<.06)return(u+h)/2}return-1/0}}var Dl=i=>i?5:4;function Yh(i){let e=M0(i),t=b0(e),n=S0(e);function s(l,c,d){for(let[p,u]of _0)if(t(l+.132*p,c+.132*u,d-.34,d+.27)===-1/0)return!1;return!0}function r(l,c,d){if(d<=.32)return!0;let p=0;for(let u=0;u<8;u++){let h=u*Math.PI/4;if(t(l+.84*Math.cos(h),c+.84*Math.sin(h),d-.51,d+.51)!==-1/0&&p++,p===4)return!0}return!1}function a(l,c={}){if(!l||![l.x,l.y,l.z].every(Number.isFinite))return null;let{height:d=1.64,inside:p=!1,radius:u=Dl(p)}=c;if(!Number.isFinite(d)||d<=0)return null;let h=l.z-d,g=p?h-5.2:-4.3,_=p?Math.max(h+.48,Math.min(.69,l.z-.08)):2.65,f=(k,V,B)=>e.prepare(k,V,B+.91,g-.51,_+d+.115,c),m=(k,V)=>{let B=t(k,V,g,_,!p);if(B===-1/0)return null;let I=B+d+.115;return n(k,V,B+.27+.002,p?Math.max(I,l.z):I)||!s(k,V,B)||!r(k,V,B)?null:{x:k,y:V,z:B}};f(l.x,l.y,0);let v=m(l.x,l.y);if(v||!(u>0)||!Number.isFinite(u))return v;let w=Math.min(u,4);f(l.x,l.y,w);for(let k=1;k<=Math.ceil(w/.25);k++){let V=Math.min(w,k*.25),B=Math.max(8,Math.ceil(2*Math.PI*V/.25));for(let I=0;I<B;I++){let S=2*Math.PI*I/B;if(v=m(l.x+V*Math.cos(S),l.y+V*Math.sin(S)),v)return v}}if(u<=4)return null;let y=1/0,T=1/0,M=-1/0,x=-1/0;for(let k of i.meshes){let V=k.userData,B=V.b;B[2]>_||B[5]<g||!Ll(V,c)||(y=Math.min(y,B[0]),M=Math.max(M,B[3]),T=Math.min(T,B[1]),x=Math.max(x,B[4]))}if(y>M||T>x)return null;let b=Math.ceil((y-l.x-4)/8),O=Math.floor((M-l.x+4)/8),L=Math.ceil((T-l.y-4)/8),A=Math.floor((x-l.y+4)/8),R=Math.max(-b,O,-L,A);if(!Number.isSafeInteger(R))return null;let D=u;function P(k,V){if(k<b||k>O||V<L||V>A)return;let B=k*8,I=V*8;if(!(Math.hypot(Math.max(0,Math.abs(B)-4),Math.max(0,Math.abs(I)-4))>D)){f(l.x+B,l.y+I,4);for(let S=I-4;S<=I+4;S+=.25)if(!(Math.abs(S)>D))for(let z=B-4;z<=B+4;z+=.25){let U=z*z+S*S;if(U<=16||U>D*D)continue;let Y=m(l.x+z,l.y+S);Y&&(v=Y,D=Math.sqrt(U))}}}P(0,0);for(let k=Math.max(1,b,-O,L,-A);k<=R&&k*8-4<=D;k++){for(let V=Math.max(b,-k);V<=Math.min(O,k);V++)P(V,-k),P(V,k);for(let V=Math.max(L,1-k);V<=Math.min(A,k-1);V++)P(-k,V),P(k,V)}return v}function o(l,c,d,p={}){if(!l||![l.x,l.y,l.z,c,d].every(Number.isFinite))return l;let{height:u=1.64}=p;if(!Number.isFinite(u)||u<=0)return l;let{x:h,y:g,z:_}=l,f=Math.hypot(c,d);if(!f)return{x:h,y:g,z:_};let m=Math.ceil(f/.083),v=c/m,w=d/m,y=f/m+5e-4,T=!1;function M(x,b){let O=h+x,L=g+b;for(let A=0;A<5;A++){let R=t(O,L,_-.34,_+.27);if(R===-1/0)return T=!0,!1;let D=n(O,L,R+.27+.002,R+u+.115);if(!D)return s(O,L,R)?(O-h)*v+(L-g)*w<1e-10?!1:(h=O,g=L,_=R,!0):(T=!0,!1);if(O+=D.x,L+=D.y,(O-h)**2+(L-g)**2>y*y)return!1}return!1}for(let x=0;x<m&&(e.prepare(h,g,.17+y,_-2*.34,_+.27+u+.115,p),T=!1,!(!M(v,w)&&!(T&&v&&w&&(Math.abs(v)>Math.abs(w)?M(v,0)||M(0,w):M(0,w)||M(v,0)))&&!M(.5*v,.5*w)));x++);return{x:h,y:g,z:_}}return{locate:a,move:o}}var Wn=1.64,w0=1.67,$h=i=>({x:i.x,y:i.y,z:i.z+Wn});function Zh(i,e){let t,n,s,r=0,a=0,o=matchMedia("(prefers-reduced-motion: reduce)"),l=()=>t||(t=Yh(i)),c=(g={})=>({...e,height:Wn,...g});async function d(g,_,f){let m=c(_);if(await i.prepareGround(g,m,f),!f())return;let v=l().locate(g,m);return v&&$h(v)}function p(g){n={x:g.x,y:g.y,z:g.z-Wn},s=n.z,a=0}function u(g,_,f,m){n||p(g);let v=w0*Math.min(1.8,m),w=n;n=l().move(w,v*_,v*f,c());let y=Math.hypot(n.x-w.x,n.y-w.y);return r+=y,y>1e-5&&!a&&(a=performance.now()),$h({x:n.x,y:n.y,z:s})}function h(g){if(!e.grounded||!n)return 0;if(s===n.z)return a=0,0;let _=Math.max(0,Math.min(.2,(g-a)*.001)),f=s;return a=g,s=o.matches?n.z:n.z+(s-n.z)*Math.exp(-_*18),Math.abs(n.z-s)<.001&&(s=n.z,a=0),s-f}return{land:d,move:u,reset:p,smooth:h,clear(){n=null,r=0,a=0},get meters(){return r},get easing(){return n&&n.z!==s}}}var Oi=32,Jh=new WeakMap,Nl=Uint16Array.from({length:32},(i,e)=>e&1|(e&2)<<2|(e&4)<<4|(e&8)<<6|(e&16)<<8),ys=new Uint32Array(32768);function jh(i){let e=Jh.get(i);if(e)return e;let t=i.idx,n=i.pos,s=i.b,r=t.length/3,a=r<=65535?new Uint16Array(r):new Uint32Array(r);if(r<768)for(let c=0;c<r;c++)a[c]=c;else{let c=new Uint16Array(r);ys.fill(0);let d=31.99/(3*Math.max(.001,s[3]-s[0])),p=31.99/(3*Math.max(.001,s[4]-s[1])),u=31.99/(3*Math.max(.001,s[5]-s[2]));for(let g=0,_=0;g<r;g++,_+=3){let f=3*t[_],m=3*t[_+1],v=3*t[_+2],w=(n[f]+n[m]+n[v]-3*s[0])*d|0,y=(n[f+1]+n[m+1]+n[v+1]-3*s[1])*p|0,T=(n[f+2]+n[m+2]+n[v+2]-3*s[2])*u|0,M=Nl[w]|Nl[y]<<1|Nl[T]<<2;c[g]=M,ys[M]++}let h=0;for(let g=0;g<ys.length;g++){let _=ys[g];ys[g]=h,h+=_}for(let g=0;g<r;g++)a[ys[c[g]]++]=g}let o=new Float32Array(Math.ceil(r/Oi)*6);for(let c=0,d=0;c<r;c+=Oi,d+=6){let p=Math.min(c+Oi,r),u=1/0,h=u,g=u,_=-u,f=-u,m=-u;for(let v=c;v<p;v++){let w=3*a[v];for(let y=w;y<w+3;y++){let T=3*t[y];u=Math.min(u,n[T]),h=Math.min(h,n[T+1]),g=Math.min(g,n[T+2]),_=Math.max(_,n[T]),f=Math.max(f,n[T+1]),m=Math.max(m,n[T+2])}}o[d]=u,o[d+1]=h,o[d+2]=g,o[d+3]=_,o[d+4]=f,o[d+5]=m}let l={bounds:o,order:a,ix:t,p:n};return Jh.set(i,l),l}var Kh=new WeakMap,T0=new Set(["reading","books","seats","furniture"]);function A0(i,e,t){let n=Kh.get(i);if(n||(n=new Map,Kh.set(i,n)),n.has(t))return n.get(t);let s=i.entries,r=Math.cos(s[t+3]),a=Math.sin(s[t+3]),o=e.getAttribute("position").array,l=new Float32Array(o.length);for(let p=0;p<o.length;p+=3){let u=o[p]*s[t+4],h=o[p+1]*s[t+5];l[p]=s[t]+u*r-h*a,l[p+1]=s[t+1]+u*a+h*r,l[p+2]=s[t+2]+o[p+2]*s[t+6]}let c=new Wt().setFromArray(l),d=jh({idx:e.index.array,pos:l,b:[...c.min,...c.max]});return n.set(t,d),d}function Qh(i){let e=new Wt,t=new Wt,n=new Wt,s=new On,r=new K,a=new K,o=new K,l=new K,c=new K,d=[],{a:p,b:u,c:h}=s,g=new Map,_=0;function f(L){let A=L.bounds;for(let R=0;R<A.length;R+=6)e.min.fromArray(A,R),e.max.fromArray(A,R+3),t.intersectsBox(e)&&d.push(L,R)}function m(L){for(;_<i.meshes.length;){let A=i.meshes[_++],R=A.userData.k;R&&(g.has(R)||g.set(R,[]),g.get(R).push(A))}d.length=0;for(let A of g.get(L.key)||[]){let R=A.userData;R.move||R.glass||R.relief||R.micro||R.foliage||R.b[2]>L.cut||R.era&&(R.era>0?R.era!==L.era:-R.era===L.era)||t.intersectsBox(A.geometry.boundingBox)&&f(jh(R))}for(let A of i.batches){if(A.r.k!==L.key||!T0.has(A.r.l)||!t.intersectsBox(A.cull))continue;let R=A.slots[0]?.geometry;if(!R)continue;let D=A.entries,{min:P,max:k}=t,{radius:V,center:B}=R.boundingSphere,I=V+B.length();for(let S=0;S<D.length;S+=7){let z=I*Math.max(Math.abs(D[S+4]),Math.abs(D[S+5]),Math.abs(D[S+6]));D[S]<P.x-z||D[S]>k.x+z||D[S+1]<P.y-z||D[S+1]>k.y+z||D[S+2]<P.z-z||D[S+2]>k.z+z||f(A0(A,R,S))}}}function v(L,A){n.min.copy(o).addScalar(-L),n.max.copy(o).addScalar(L);let R=0;for(let D=0;D<d.length;D+=2){let{bounds:P,order:k,ix:V,p:B}=d[D],I=d[D+1];if(e.min.fromArray(P,I),e.max.fromArray(P,I+3),!n.intersectsBox(e))continue;let S=I/6*Oi,z=Math.min(S+Oi,k.length);for(let U=S;U<z;U++){let Y=3*k[U];if(p.fromArray(B,3*V[Y]),u.fromArray(B,3*V[Y+1]),h.fromArray(B,3*V[Y+2]),s.closestPointToPoint(o,r),r.z>A)continue;l.subVectors(o,r);let J=l.lengthSq();J>1e-13&&J<L*L&&(o.addScaledVector(l,L/Math.sqrt(J)-1),R++)}}return R}let w=new gi,y=new K,T=new K;function M(L,A,R=0){w.origin.copy(L),w.direction.subVectors(y,L);let D=w.direction.length();if(D<.86)return!1;if(w.direction.multiplyScalar(1/D),R){let V=w.direction,B=R*.161;V.set(V.x+V.y*B,V.y-V.x*B,V.z-.103).normalize()}let P=Math.min(R?1.64:8,D*.685),k=n.makeEmpty().expandByPoint(L).expandByPoint(w.at(P,r));for(let V=0;V<d.length;V+=2){let{bounds:B,order:I,ix:S,p:z}=d[V],U=d[V+1];if(e.min.fromArray(B,U),e.max.fromArray(B,U+3),!k.intersectsBox(e)||!w.intersectsBox(e))continue;let Y=U/6*Oi,J=Math.min(Y+Oi,I.length);for(let X=Y;X<J;X++){let ie=3*I[X];if(p.fromArray(z,3*S[ie]),u.fromArray(z,3*S[ie+1]),h.fromArray(z,3*S[ie+2]),w.intersectTriangle(p,u,h,!1,r)&&r.z<=A&&r.distanceToSquared(L)<P*P)return!0}}return!1}function x(L,A){return M(L,A)?2:+(M(L,A,1)||M(L,A,-1))}function b(L,A,R){if(L.d<.86)return;y.set(L.x,L.y,L.z),t.expandByPoint(y),m(A);let D=x(o,A.cut);if(!(!D||x(R,A.cut)>=D)){if(T.copy(o),T.z=R.z,x(T,A.cut)<D){o.copy(T);return}if(T.copy(R),T.z=o.z,x(T,A.cut)<D){o.copy(T);return}for(let P of[.67,.333])if(T.lerpVectors(R,o,P),x(T,A.cut)<D){o.copy(T);return}o.copy(R)}}function O(L,A,R,D){if(!(L.d<2.7)&&(c.set(L.x,L.y,L.z).sub(D),!(a.dot(c)<=0)&&(y.copy(o).add(c),t.expandByPoint(y).expandByPoint(T.copy(R).add(c)),m(A),!!M(o,A.cut)&&(y.copy(R).add(c),!M(R,A.cut))))){for(let P of[.75,.5,.25])if(T.lerpVectors(R,o,P),y.copy(T).add(c),!M(T,A.cut)){o.copy(T);return}o.copy(R)}}return function(A,R,D,P,k,V=!1){if(!R.inside||R.walk||!R.key||A.ortho||A.d<.24||A.d>92)return;a.subVectors(P,D);let B=a.length();if(B<1e-7)return;let I=Math.min(.291,Math.max(.036,A.d*.061)),S=Math.min(96,Math.ceil(B/(I*.55)));if(a.multiplyScalar(1/S),t.makeEmpty().expandByPoint(D).expandByPoint(P).expandByScalar(2*I),m(R),!d.length&&!k&&!V)return;o.copy(D);let z=!1;for(let U=0;U<S;U++)o.add(a),v(I,R.cut)&&(z=!0,t.containsPoint(o)||(t.expandByPoint(o).expandByScalar(2*I),m(R)),v(I,R.cut));if(k){if(b(A,R,D),!z&&o.distanceToSquared(P)<1e-12)return;c.set(A.x,A.y,A.z).sub(o);let U=c.length();if(U>.12){A.d=U,A.az=Math.atan2(-c.x,c.y),A.tilt=Math.atan2(-c.z,Math.hypot(c.x,c.y));return}}V&&(O(A,R,D,P),o.distanceToSquared(P)>1e-12&&(z=!0)),z&&(A.x+=o.x-P.x,A.y+=o.y-P.y,A.z+=o.z-P.z)}}var ri=18,E0=`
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
    const float cells=${ri}.;
    vec2 t=vec2(mod(j,cells),floor(j/cells));
    gl_Position=vec4((t+p.xy)*(2./cells)-1.,z,1.);
  }`,R0=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,C0=`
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
  }`,P0=`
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
  }`;function I0(i,e){let t=new sn,n=[],s=[],r=[],a=[],o=[],l=new K;for(let c=0;c<15;c++){let d=e+c,p=d%ri,u=Math.floor(d/ri),h=Math.floor(c/5),g=(c%5+.5)*.2,_=n.length/3;for(let[f,m]of[[0,0],[1,0],[1,1],[0,1]]){let v=h===0?[g,f,m]:h===1?[f,g,m]:[f,m,g];a.push(...v),l.set(...v).multiply(i.getSize(new K)).add(i.min),n.push(...l.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((p+f)/ri,(u+m)/ri)}o.push(_,_+1,_+2,_,_+2,_+3)}return t.setAttribute("position",new Ft(n,3)),t.setAttribute("volume",new Ft(a,3)),t.setAttribute("normal",new Ft(s,3)),t.setAttribute("uv",new Ft(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function eu(i,e,t,n=!1){let s=ri*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/ri),r=new Et(s,s,{generateMipmaps:!0,magFilter:bt,minFilter:an,depthBuffer:!0,stencilBuffer:!1}),a=new Pt({side:qt,vertexShader:C0,fragmentShader:P0,uniforms:{...t,atlas:{value:r.texture}}}),o=new Qn,l=new Pn(-1,1,1,-1,.1,2),c=new Map;e.canopyByTree=new Map;let d=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let g=h.slots[2].geometry;if(!c.has(g)){if((d+1)*15>ri*ri)break;let _=15*d++,f=g.boundingBox.clone(),m=f.getSize(new K);f.expandByVector(m.clone().multiplyScalar(.032));let v=f.getSize(new K),w=new Pt({side:qt,vertexShader:E0,fragmentShader:R0,uniforms:{base:{value:_},origin:{value:f.min},scale0:{value:v}}}),y=new Ii(g,w,15);y.frustumCulled=!1,o.add(y),c.set(g,I0(f,_))}h.canopy={mat:a,geo:c.get(g)},e.canopyByTree.set(g.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let p=i.getClearColor(new Qe),u=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,l),i.setRenderTarget(null),i.setClearColor(p,u);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:c}}function tu(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[c,d,p,u,h,g,_,f,m]of i){let v=u>350?14.3:u>85?6.63:5.9,w=u>350?.86:u>85?.684:.461,y=f+2048/2,T=m+2048/2,M=1/(v*v);for(let x=Math.floor(T-v);x<T+v;x++)for(let b=Math.floor(y-v);b<y+v;b++){let O=((b+.5-y)**2+(x+.5-T)**2)*M;if(O>1)continue;let L=b+x*2048;t[L]=Math.min(255,t[L]+Math.round(255*w*(1-O)**2.75))}n.push(c,d,p),s.push(h,g,_,u>350?1:u>85?.81:.62)}let r=new Pi(t,2048,2048,Ln);r.minFilter=bt,r.magFilter=bt,r.needsUpdate=!0;let a=new sn;a.setAttribute("position",new Ft(n,3)),a.setAttribute("lamp",new Ft(s,4));let o=new Pt({blending:Js,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3},clip:{value:new ft(0,0,0,1)}},vertexShader:`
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
    `}),l=new Gs(a,o);return l.renderOrder=111,l.visible=!1,{lights:l,tex:r,scale:o.uniforms.scale,clip:o.uniforms.clip}}function nu(i,e,t,n,s=!1){let r=s?384:576,a=2*r,o=new Ot(137,1,.156,37),l=new Pt({colorWrite:!1,side:qt,uniforms:{cut:e.cut},vertexShader:t,fragmentShader:n}),c=Array.from({length:4},()=>new $e);Object.assign(e,{roomAtlas:{value:null},roomShadowN:{value:0},roomShadowMatrix:{value:c},roomKernel:{value:e.kernel.value},roomNearFar:{value:new K(o.near,o.far,1/o.projectionMatrix.elements[5])}});let d=new K,p,u="",h=0,g={frames:0,casters:0,tiles:0,edge:0};function _(){h++,u="",e.roomShadowN.value=0}function f(m,v,w,y,T){g.tiles=e.roomShadowN.value=0;let M=Math.min(e.lightCount.value,s||y.performance!=="fine"?2:4);if(!T||!M||y.performance==="fast"||y.clay||!y.inside||e.inside.value<.5)return;let x=[h,M,y.people,y.isolate&&y.key,y.cut,y.roof,y.era,y.trees,y.train];for(let R=0;R<M;R++){let D=e.lightEye.value[R],P=e.lightAxis.value[R];x.push(D.x,D.y,D.z,P.x,P.y,P.z)}let b=x.join("/");if(b===u){g.tiles=e.roomShadowN.value=M;return}if(v.running)return;p||(p=new Et(a,a,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,format:Ln,minFilter:xt,magFilter:xt}),e.roomAtlas.value=p.depthTexture=new Qt(a,a,Yt),g.edge=r);let O=i.getRenderTarget(),L=i.autoClear,A=m.overrideMaterial;g.casters=0;try{m.overrideMaterial=l,i.autoClear=!1,p.viewport.set(0,0,a,a),i.setRenderTarget(p),i.clear(!1,!0,!1);for(let R=0;R<M;R++){let D=e.lightEye.value[R],P=e.lightAxis.value[R];o.position.set(D.x,D.y,D.z),d.set(D.x+P.x,D.y+P.y,D.z+P.z),o.up.set(0,Math.abs(P.y)>.94?0:1,Math.abs(P.y)>.94?1:0),o.lookAt(d),o.updateMatrixWorld(!0),c[R].multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),v.refresh(o,w,y,.815,!0,11),p.viewport.set((R&1)*r,(R>>1)*r,r,r),i.setRenderTarget(p),i.render(m,o),g.casters+=i.info.render.triangles}}finally{i.autoClear=L,m.overrideMaterial=A,i.setRenderTarget(O)}g.tiles=e.roomShadowN.value=M,g.frames++,u=b}return{update:f,invalidate:_,stats:g}}function iu(i,e){let n=()=>Array.from({length:14},()=>new ft),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(u=>{let[h,g,_,f,m,v,w,y,T,M=0,x=0,b=-1,O=0,L=f]=u,A=Math.sqrt(y*T);return{p:new K(h,g,_),flux:f,r:m,g:v,b:w,size:A,area:.37*y*T+.14,special:L,dx:M,dy:x,dz:b,angle:O,spot:O?Math.cos(O*.57):0,limit:Math.min(69,Math.max(14,2.8*A+8))**2}}),l=new K,c=new K,d="";function p(u,h,g){let _=g.recital&&g.night,f=[_,g.inside,g.walk,g.clay,h.d<85].join("."),m=u.distanceToSquared(c);if(d===f&&m<.003||(d=f,c.copy(u),e.solo.value=+_,e.lightCount.value=0,e.inside.value=g.inside?1:0,g.clay||u.z>104||h.d>85&&!g.inside))return;let v=[];l.set(h.x,h.y,h.z).lerp(u,.417);let w=1e6;for(let T of o){let M=_?T.special:T.flux;if(M<=0)continue;let x=T.p.distanceToSquared(u);if(x>T.limit*2.82)continue;let b=T.p.distanceToSquared(l),O=M/(T.area+.53*x+.47*b+.71);v.push({l:T,power:M,weight:O}),T.p.z>u.z-.25&&(w=Math.min(w,Math.sqrt(x)/(1.72+.53*T.size)))}if(!g.inside&&w>2.41||(g.inside||(e.inside.value=.757*(1-gs.smoothstep(w,.62,2.41))),!v.length))return;v.sort((T,M)=>M.weight-T.weight);let y=Math.min(v.length,14);for(let T=0;T<y;T++){let{power:M,l:x}=v[T];s[T].set(x.p.x,x.p.y,x.p.z,x.area),r[T].set(x.r,x.g,x.b,M*(x.spot?.042:.023)),a[T].set(x.dx,x.dy,x.dz,x.spot)}e.lightCount.value=y}return{update:p}}var su=`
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
`;function ru(i,e,t){let n=new kn(i,e,t,2);return n.format=on,n.magFilter=bt,n.minFilter=an,n.generateMipmaps=!0,n.wrapS=fi,n.wrapT=yn,n.needsUpdate=!0,n}function au(){return ru(new Uint8Array(8),1,1)}async function ou(i){let[e,t]=await new Promise((c,d)=>{window.JD_SKIES=(p,u)=>{delete window.JD_SKIES,c([p,u])},lr("sky").catch(p=>{delete window.JD_SKIES,d(p)})});if(![1024,2048,4096].includes(e)||t.length!==2)throw Error("\u5929\u5149\u8D34\u56FE\u5C3A\u5BF8\u9519\u8BEF");let n=e>>2,s=e*n,r=e<=i?1:e/i,a=e/r,o=n/r,l=new Uint8Array(a*o*8);for(let c=0;c<2;c++){let d=no(t[c]);t[c]="";let p=new Response(d).body.pipeThrough(new DecompressionStream("gzip")),u=new Uint8Array(await new Response(p).arrayBuffer());if(u.length!==s*3)throw Error("\u5929\u5149\u8D34\u56FE\u6570\u636E\u4E0D\u5B8C\u6574");for(let h=0;h<n;h+=r){let g=0,_=0,f=0,m=(c*a*o+a*(h/r))*4;for(let v=0,w=h*e;v<e;v++,w++)g+=u[w],_+=u[w+s],f+=u[w+2*s],!(v%r)&&(l[m++]=g,l[m++]=_,l[m++]=f,l[m++]=255)}}return ru(l,a,o)}var Ul=`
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
`;var Bi=48,lo=28,Fl=Bi*lo,cu=new Set(["building","inside","trim","fine","feature","bridge","sports","slide"]),Ol=new Set(["ground","inside","feature","roads"]),lu=new WeakMap;function L0(i){let e=lu.get(i);if(e)return e;let t=[],n=i.idx,s=i.col,r=i.pos,a=cu.has(i.l),o=Ol.has(i.l),l=i.l==="ground"?60:i.l==="inside"?.088:.285;for(let c=0;c<n.length;c+=3){let d=s[n[c]]>>>24;if(d===2||d===8){a&&t.push(c*4+1);continue}if(d===1||d===13){o&&t.push(c*4+(d===1?2:3));continue}if(i.glass||d===3||d===11||d===19)continue;let p=3*n[c],u=3*n[c+1],h=3*n[c+2],g=r[u]-r[p],_=r[u+1]-r[p+1],f=r[u+2]-r[p+2],m=r[h]-r[p],v=r[h+1]-r[p+1],w=r[h+2]-r[p+2],y=_*w-f*v,T=f*m-g*w,M=g*v-_*m;y*y+T*T+M*M>l&&t.push(c*4)}return e=new Uint32Array(t),lu.set(i,e),e}function hu(){let i=new $e,e=new $e,t=new Float32Array(Fl),n=new Int32Array(Fl),s=[],r=[],a=new K,o=new K,l=new K,c=new K,d=new Float64Array(3),p=d.slice(),u=d.slice(),h=new Float64Array(5),g=h.slice(),_=h.slice(),f=[];function m(M,x,b,O){let L=_[M]=1/O;h[M]=(1+x*L)*Bi*.5-.5,g[M]=(1+b*L)*lo*.5-.5}function v(M){let x=0;for(let b=2,O=0;O<3;b=O++){let L=u[b]>M,A=u[O]>M;if(L!==A){let R=(M-u[b])/(u[O]-u[b]);m(x++,d[b]+R*(d[O]-d[b]),p[b]+R*(p[O]-p[b]),M)}A&&m(x++,d[O],p[O],u[O])}return x}function w(M,x,b,O,L){let A=Math.max(0,Math.ceil(Math.min(h[0],h[O],h[L]))),R=Math.min(Bi-1,Math.floor(Math.max(h[0],h[O],h[L])));if(R<A)return;let D=Math.max(0,Math.ceil(Math.min(g[0],g[O],g[L]))),P=Math.min(lo-1,Math.floor(Math.max(g[0],g[O],g[L])));if(P<D)return;let k=h[O]-h[0],V=g[O]-g[0],B=h[L]-h[0],I=g[L]-g[0],S=k*I-V*B;if(Math.abs(S)<.003)return;let z=1/S,U=-1-b;for(let Y=D;Y<=P;Y++)for(let J=A;J<=R;J++){let X=J-h[0],ie=Y-g[0],se=(X*I-ie*B)*z,pe=(k*ie-V*X)*z;if(se<0||pe<0||se+pe>1)continue;let de=Y*Bi+J,Ce=_[0]*(1-se-pe)+_[O]*se+_[L]*pe;Ce<=t[de]||(U===-2&&(U=s.length,s.push(x),r.push(M)),n[de]=U,t[de]=Ce)}}function y(M,x,b,O,L){let A=M.userData,R=A.idx,D=A.pos,P=L0(A),k=M.geometry.drawRange.count;for(let V=0;V<P.length;V++){let B=P[V],I=B>>>2,S=B&3;if(I>=k)break;if(L&&S<2)continue;let z=31;for(let U=0;U<3;U++){let Y=3*R[I+U],J=D[Y],X=D[Y+1],ie=D[Y+2],se=u[U]=x[3]*J+x[7]*X+x[11]*ie+x[15],pe=d[U]=x[0]*J+x[4]*X+x[8]*ie+x[12],de=p[U]=x[1]*J+x[5]*X+x[9]*ie+x[13];z&=(se<=b?1:0)|(pe<-se?2:0)|(pe>se?4:0)|(de<-se?8:0)|(de>se?16:0)}if(!(z||S<2&&Math.min(u[0],u[1],u[2])>O*1.814)){if(Math.min(u[0],u[1],u[2])<=b){let U=v(b);if(U<3)continue;U===4&&w(M,I,S,2,3)}else for(let U=0;U<3;U++)m(U,d[U],p[U],u[U]);w(M,I,S,1,2)}}}function T(M,x,b){let O=M.position;i.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),t.fill(0),n.fill(-1),s.length=0,r.length=0;for(let P of x){if(!P.visible)continue;let k=P.userData,V=P.geometry;if(!(cu.has(k.l)||Ol.has(k.l))||k.micro||k.relief)continue;V.boundingBox.clampPoint(O,c);let B=!k.move&&c.distanceToSquared(O)>b*b;if(B&&!Ol.has(k.l))continue;let I=k.move?e.multiplyMatrices(i,P.matrixWorld):i;y(P,I.elements,M.near,b,B)}f.length=0;let L=0,A=0;for(let P=0;P<Fl;P++){let k=n[P];if(k<0){k===-3&&L++,k===-4&&A++;continue}let V=r[k],B=V.userData,I=B.pos,S=B.idx,z=s[k];if(a.fromArray(I,3*S[z]),o.fromArray(I,3*S[z+1]).sub(a),l.fromArray(I,3*S[z+2]).sub(a).cross(o),l.lengthSq()<1e-7)continue;l.normalize(),B.move&&a.add(V.position);let U=l.dot(c.subVectors(O,a));if(U<0&&(l.negate(),U=-U),U<.125||U>b||Math.abs(l.z)>.8)continue;let Y=(P%Bi+.5)/Bi-.5,J=(Math.floor(P/Bi)+.5)/lo-.5,X=Y*Y+J*J,ie=1/(1+10*X)+3.2*Math.exp(-65*X),se=null;for(let pe of f)if(l.dot(pe.axis)>.99996&&Math.abs(pe.axis.dot(a)+pe.w)<.19){se=pe;break}se||(se={axis:l.clone(),w:-l.dot(a),score:0,d:U,key:B.k},f.push(se)),se.score+=ie}let R=null,D=0;for(let P of f){let k=P.score*(1-Math.min(.74,Math.max(0,P.d-33)/(b-28)));k>D&&(D=k,R=P)}return D>7&&(R.strength=Math.min(1,(D-7)/20)),{pane:D>7?R:null,water:L,pool:A}}return T}function uu(i,e,t,n,s){let r=()=>new Et(2,2,{minFilter:bt,magFilter:bt,depthBuffer:!0,stencilBuffer:!1}),a=r(),o=r(),l=new Ot,c=new K,d=new K,p=new K,u=new K,h=new ft,g=new Qe,_=n.map(A=>({center:new K(...A.slice(0,3)),normal:new K(...A.slice(3,6)).normalize(),thick:A[6],height:A[7],width:A[8]})),f=hu(),m={focus:"",area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0},v=new $e,w=new $e,y="",T=null;function M(A){let R=null,D=1/0;for(let P of _){if(Math.abs(A.z-P.center.z)>P.height+.01)continue;p.subVectors(A,P.center);let k=p.dot(P.normal),V=p.x*P.normal.y-p.y*P.normal.x;Math.abs(k)>8.8||Math.abs(k)<P.thick||Math.abs(V)>P.width+.147||c.dot(P.normal)*Math.sign(k)>.77||p.lengthSq()<D&&(R=P,D=p.lengthSq())}return R}function x(A,R,D,P,k,V,B,I,S,z,U,Y){let J=Math.min(.97,Math.sqrt(B/(P*k)));V.setSize(Math.max(4,Math.round(P*J)),Math.max(4,Math.round(k*J)));let X=A.position;u.set(I.x,I.y,I.z),l.copy(A),l.position.addScaledVector(u,-2*(u.dot(X)+I.w)),A.getWorldDirection(c).reflect(u),l.up.setFromMatrixColumn(A.matrixWorld,1).reflect(u),l.lookAt(d.copy(c).add(l.position)),l.updateMatrixWorld(!0),l.projectionMatrix.elements[8]*=-1,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),S.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let ie=t.refPlane.value,se=t.quality.value,pe=i.getClearAlpha();i.getClearColor(g),t.refPlane.value=h.copy(I),h.w-=Y,t.reflection.value=-1,t.quality.value=z,D.night&&D.cut>81&&(s.clip.value.copy(h),s.scale.value=V.height*1.22,s.lights.visible=!0);try{R.refresh(l,X,D,U,!1,0,h),i.setClearColor(0,0),i.setRenderTarget(V),i.clear(),i.render(e,l)}finally{i.setRenderTarget(null),i.setClearColor(g,pe),s.lights.visible=!1,s.clip.value.set(0,0,0,1),t.refPlane.value=ie,t.quality.value=se,t.reflection.value=0}}function b(A,R){t.reflection.value=A?1:0,t.wallReflection.value=A==="wall"?1:0,t.refWater.value=A?a.texture:null,t.paneWeight.value=R?R.strength:0,t.paneMap.value=R?o.texture:null,m.focus=R?R.key:"",m.area=R?R.score:0}function O(){y="",T=null}function L(A,R,D,P,k,V){if(b("",null),m.water=m.pool=m.elapsed=m.total=0,A.isOrthographicCamera||D.clay||D.isolate||D.cut<.7)return;let B=A.position;if(B.z>192)return;A.getWorldDirection(c);let I=M(B);if(!I&&(!V||R.running))return;let S=performance.now(),z=D.performance==="fine",U=[P,k,V,R.loaded.size,t.textures.value,t.inside.value,t.nearShading.value,D.performance,D.key,D.trees,D.people,D.roof,D.era,D.land,D.inside,D.recital,D.train,D.cut,D.night,D.gold,D.sunAz,D.sunEl,D.lowEl].join("|");if(U===y&&T&&v.equals(A.matrixWorld)&&w.equals(A.projectionMatrix)){b(T.mask,T.pane),m.water=T.water,m.pool=T.pool,m.hits++;return}O();let Y="",J=null,X=t.refPlane.value;if(I){let ie=Math.sign(p.subVectors(B,I.center).dot(I.normal));u.copy(I.normal).multiplyScalar(ie),X.set(u.x,u.y,u.z,-u.dot(I.center)-I.thick),Y="wall"}else{let ie=f(A,R.meshes,z?123:87);m.elapsed=performance.now()-S,m.water=ie.water,m.pool=ie.pool,B.x>96&&B.y>553&&B.y<666&&B.x<174&&B.z<38&&ie.pool?Y="pool":ie.water&&!D.inside&&(Y="water"),Y&&(t.refLevel.value=Y==="pool"?.434:-.72,X.set(0,0,1,-t.refLevel.value)),B.z<148&&D.cut>1.5&&(J=ie.pane)}if(Y&&(x(A,R,D,P,k,a,V?z?189e4:I?14e5:882e3:218e3,X,t.refProjection.value,I?.576:.27,V?I?.785:.468:.21,0),m.liquid++),J){let ie=J.axis,se=t.panePlane.value.set(ie.x,ie.y,ie.z,J.w);x(A,R,D,P,k,o,z?138e4:583200,se,t.paneProjection.value,z?.46:.263,z?.613:.392,.051),m.passes++}return b(Y,J),v.copy(A.matrixWorld),w.copy(A.projectionMatrix),y=U,T={mask:Y,pane:J,water:m.water,pool:m.pool},m.total=performance.now()-S,!!(J||Y)}return{update:L,invalidate:O}}var du=`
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
`,kl=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Vl=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,fu=`
  precision highp sampler2DArray;
  ${su}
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
  ${Ul}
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
    float gloss=kind==7?.71:kind==9?.18:kind==8?.62:kind==17?.91:.047;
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
`;function pu(){let i=new kn(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function mu(i){let e=await Hh(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let l=new Image;l.src=e[o],await l.decode(),s.drawImage(l,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new kn(r,t,t,e.length);return a.format=on,a.generateMipmaps=!0,a.magFilter=bt,a.minFilter=an,a.wrapS=a.wrapT=fi,a.anisotropy=4,a.needsUpdate=!0,a}var Bl=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,D0=`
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
`,N0=`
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
  ${Ul}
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
`,zl=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function gu(i,e){let t=new Qn,n=new Pn(-1,1,1,-1,.1,2),s=new Et(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new Qt(2,2,Yt);let r=new Et(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a=new Et(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:xt,magFilter:xt}),o={aoEnabled:{value:0},indirectLight:{value:a.texture},daylight:e.daylight,daylightReady:e.daylightReady,image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new Je},nf:{value:new Je},lens:{value:new Je},offset0:{value:new Je},skyTurn:{value:new qe},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},l=new Pt({uniforms:o,vertexShader:Bl,fragmentShader:N0,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new Pt({uniforms:o,vertexShader:Bl,fragmentShader:D0,depthTest:!1,depthWrite:!1,blending:ni}),d=new Pt({uniforms:{pic:{value:r.texture}},vertexShader:Bl,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),p=new Xt(new ti(2,2),l);p.frustumCulled=!1,t.add(p);let u=new $e,h=new Qe,g=0,_=0,f=0,m=0,v=0;function w(){v++,g&&(clearTimeout(g),g=0),_&&(cancelAnimationFrame(_),_=0)}function y(T,M,x,b,O,L=1,A=!0,R=0){w();let D=v;s.samples!==O&&(s.dispose(),s.samples=O),s.setSize(x,b),o.nf.value.set(M.near,M.far);let P=M.isOrthographicCamera;o.ortho.value=P?1:0,o.lens.value.set(1/M.projectionMatrix.elements[0],1/M.projectionMatrix.elements[5]),o.pixel.value.set(1/x,1/b),o.skyTurn.value.setFromMatrix4(M.matrixWorld),u.copy(M.projectionMatrix),m=Math.min(L,zl.length),f=0;let k=A&&L>1&&!P&&e.quality.value>.84&&M.position.z<104;o.aoEnabled.value=+k,k&&a.setSize(Math.ceil(x/2),Math.ceil(b/2));let V={};function B(){if(_=0,D!==v||f&&(document.hidden||i.getContext().isContextLost()))return;let I=f,S=M.projectionMatrix.elements,z=P?12:8;S[z]+=(P?-2:2)*zl[I][0]/x,S[z+1]+=(P?-2:2)*zl[I][1]/b,M.projectionMatrixInverse.copy(M.projectionMatrix).invert();let U=I*2.39996323;e.kernel.value.set(Math.cos(U),Math.sin(U)),o.offset0.value.set(S[8],S[9]);let Y=i.getClearAlpha(),J=i.autoClear;i.getClearColor(h);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(T,M),I||(V.tris=i.info.render.triangles,V.calls=i.info.render.calls,V.tris+R>43e5&&m<=5&&(m=Math.min(m,3)),m>1&&r.setSize(i.domElement.width,i.domElement.height)),k&&(p.material=c,i.setRenderTarget(a),i.render(t,n)),p.material=l,o.weight.value=1/(I+1),i.autoClear=!I,i.setRenderTarget(m>1?r:null),i.render(t,n),m>1&&(i.autoClear=!0,i.setRenderTarget(null),p.material=d,i.render(t,n)),f++}finally{i.autoClear=J,i.setRenderTarget(null),i.setClearColor(h,Y),e.kernel.value.set(1,0),M.projectionMatrix.copy(u),M.projectionMatrixInverse.copy(u).invert()}f<m&&D===v&&(I===0?g=setTimeout(()=>{g=0,D===v&&(_=requestAnimationFrame(B))},207):_=requestAnimationFrame(B))}return B(),V}return{apply:y,stop:w,stats:()=>[s.width,s.height,s.samples],status:()=>({max:m,passes:f,active:!!(g||_),indirect:!!o.aoEnabled.value})}}var Si=i=>Math.PI*i/180,Gl=i=>i*180/Math.PI,Dt=(i=0,e=0,t=0)=>new K(i,e,t),ut=(i,e,t)=>Math.max(e,Math.min(t,i)),co=42.7,_s={roll:0,sx:0,sy:0,clip:0},Dn=Math.PI*.5-1e-6,wn=.075,zi=11200;function U0(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new Qa({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=nn,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function F0(i){let e=(t,n=0)=>{let s=t===1,r=new Pt({vertexShader:du,fragmentShader:fu,uniforms:{...i,pass:{value:t},selected:{value:n}},side:qt,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function O0(i,e,t){let n=new Pn(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new Et(e,e,{minFilter:xt,magFilter:xt,depthBuffer:!0,stencilBuffer:!1,format:Ln});s.depthTexture=new Qt(e,e,Yt),t.depth0.value=s.depthTexture;let r=new Pt({colorWrite:!1,side:qt,uniforms:{cut:t.cut},vertexShader:kl,fragmentShader:Vl}),a=Dt(0,0,0),o=Dt(),l=Dt(),c=Dt(),d,p=0,u=0,h=!0;function g(v,w,y,T,M,x){if(M.performance==="fast"||M.night||y.d>85||e<2048){t.nearShading.value=0,u=0;return}let b=y.d>51?48:y.d>27?31:y.d>14?22:y.d>8?13:y.d>4?8:y.d>2.4?5:y.d>1.3?3:y.d>.44?1.42:y.d>.183?.286:.116;if(c.set(y.x,y.y,y.z),y.d>2.4&&c.lerp(T,.227),!h&&u===b&&l.distanceTo(c)<.157*b){t.nearShading.value=1;return}if(!x){u&&l.distanceTo(c)>b*.63&&(t.nearShading.value=0);return}d||(p=e>=4096?2048:1024,d=new Et(p,p,{depthBuffer:!0,minFilter:xt,magFilter:xt,stencilBuffer:!1,format:Ln}),t.depthLocal.value=d.depthTexture=new Qt(p,p,Yt)),l.copy(c),u=b,h=!1;let O=b<.5?35:b<4?181:246+3.5*b;n.left=n.bottom=-b,n.top=n.right=b,n.near=.1,n.far=O,n.position.copy(t.sun.value).multiplyScalar((O+.1)*.5).add(c),n.lookAt(c),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let L=b*2/p;t.biasLocal.value.set(1/p,L/(O-.1),.0116*(O-.1)/L),t.nearShading.value=1,w.refresh(n,T,M,M.performance==="fine"?.95:.82,!0,b),v.overrideMaterial=r,i.setRenderTarget(d),i.clear(),i.render(v,n),i.setRenderTarget(null),v.overrideMaterial=null}let _=0,f=!0;function m(v,w,y,T,M,x){g(v,w,y,T,M,x);let b=y.d>915?1208:y.d>432?631:y.d>208?306:y.d>98?182:y.d>46?104:y.d>16?58:34;return b>1150?o.set(3,0,5):(o.set(y.x,y.y,Math.max(0,y.z*.73)),y.d<85&&o.lerp(T,.37)),!f&&_===b&&a.distanceTo(o)<b*.223||!x&&_>0?!1:(f=!1,_=b,a.copy(o),n.left=n.bottom=-b,n.top=n.right=b,n.near=1,n.far=b*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,b*2/(e*(n.far-n.near))),w.refresh(n,T,M,b>916?.63:.88,!0),v.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(v,n),i.setRenderTarget(null),v.overrideMaterial=null,!0)}return{update:m,redo(){f=h=!0}}}var ki=i=>Dt(i.x,i.y,i.z);function xu(i,e,t,n){let{renderer:s,soft:r,light:a}=U0(i),o=matchMedia("(pointer:coarse)").matches,l=new Ot(co,1,1,11270);l.up.set(0,0,1);let c=new Pn(-1,1,1,-1,1,12500);c.up.set(0,0,1);let d=l,p=new Qn,u=tu(t.lamps);p.add(u.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,grounded:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},g={optics:{value:new Je},daylight:{value:au()},daylightReady:{value:0},paneWeight:{value:0},panePlane:{value:new ft},paneMap:{value:null},paneProjection:{value:new $e},refPlane:{value:new ft(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new $e},sun:{value:Dt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:Dt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:pu()},depth0:{value:null},shadow0:{value:new $e},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new $e},biasLocal:{value:Dt()},kernel:{value:new Je(1,0)},bias0:{value:new Je},irradiance:{value:u.tex}},_=iu(t.extras||[],g),f=nu(s,g,kl,Vl,o||r||a),m=F0(g),v=uu(s,p,g,t.mirrors||[],u),w=s.capabilities.maxTextureSize,y=O0(s,Math.min(w,r||o?2048:4096),g),T=gu(s,g),M=new Xt(new ti(28e3,28e3),m.paper);for(let N of["dye","recipe"])M.geometry.setAttribute(N,new Bt(new Uint8Array(16),4));M.position.z=-9.74,M.renderOrder=100,p.add(M);let x=new ao(p,e,m,N=>{N!=="city"&&y.redo(),f.invalidate(),st(!1)},n.packet);x.take(t);let b=Qh(x),O=Zh(x,h),L=Dt(1e6,1e6,0),A={..._s,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:co,ortho:!1},R=1,D=1,P=!1,k=0,V=null,B=!0,I=0,S=0,z=0,U=0,Y=[],J,X,ie=!1,se=r?.54:a?.88:1,pe=0,de=0,Ce,Ve=new $s,Ie=new Je,Fe=new dn,Ze=(N=A)=>{let Z=Math.cos(N.tilt);return Dt(-Math.sin(N.az)*Z,Math.cos(N.az)*Z,-Math.sin(N.tilt))},Oe=(N=A)=>ki(N).addScaledVector(Ze(N),-N.d);function je(N){let Z=N.ortho?ut(N.fov,2,178):ut(N.fov,3.2,137);d=N.ortho?c:l;let j=ki(N),W=N.d;if(d.position.copy(Oe(N)),d.lookAt(j),N.roll&&d.rotateZ(N.roll),N.ortho){let oe=W*Math.tan(Si(Z)*.5);d.left=-oe*R/D,d.right=-d.left,d.top=oe,d.bottom=-oe,d.near=.01}else{d.fov=Z,d.aspect=R/D;let oe=Math.max(0,(d.position.z-88)*.213);d.near=ut(Math.max(oe,62e-5*W),Math.min(.083,W*.065),W*.23),d.near=Math.max(.012,Math.min(395,d.near))}if(d.near=Math.max(d.near,Math.min(W*.39,N.clip||0)),d.far=Math.max(N.ortho?11500:7950,W+4100),d.updateProjectionMatrix(),!N.ortho&&(N.sy||N.sx)){let oe=d.projectionMatrix.elements;oe[8]=N.sx*D/R,oe[9]=N.sy,d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}d.updateMatrixWorld(!0)}function _t(){let N=R/D<.97,Z={..._s,x:24,y:7,z:8,az:.565,tilt:N?1.038:.875,d:2180,fov:co,ortho:!1};for(let j=0;j<6;++j){je(Z);let W=2,oe=-2,fe=2,re=-2,ye=Dt();for(let Be of x.fit)ye.copy(Be).project(d),W=Math.min(W,ye.x),oe=Math.max(oe,ye.x),fe=Math.min(fe,ye.y),re=Math.max(re,ye.y);let Se=Math.tan(Si(d.fov)/2)*Z.d,ge=(oe+W)*.5*Se*d.aspect,Ee=((re+fe)*.5+(N?.034:.002))*Se/Math.sin(Z.tilt);Z.x+=Math.cos(Z.az)*ge-Math.sin(Z.az)*Ee,Z.y+=Math.sin(Z.az)*ge+Math.cos(Z.az)*Ee,Z.d*=Math.max((oe-W)/(N?1.817:1.67),(re-fe)/(N?1.39:1.814))}return Z}function st(N=!1){T.stop(),N&&(B=!1,de++,ie=!0,S=performance.now()+126,n.changing?.()),!k&&P&&(k=requestAnimationFrame(ct))}function ct(N){if(k=0,!P)return;if(V){let He=ut((N-V.start)/V.ms,0,1),nt=He*He*(3-2*He);for(let rt of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])A[rt]=gs.lerp(V.a[rt],V.b[rt],nt);A.d=Math.exp(gs.lerp(Math.log(V.a.d),Math.log(V.b.d),nt)),He>=1?(Object.assign(A,V.b),V=null):st()}let Z=n.before?.()||!1;h.grounded&&(A.z+=O.smooth(N),O.easing&&st()),Z&&st(!0);let j=!!(V||Z||h.grounded&&O.easing||ie||S>N);ie=!1,j&&!V&&(clearTimeout(I),I=setTimeout(()=>st(!1),148));let W=h.performance==="fine",oe=h.performance==="fast";if(j&&U&&N-z>0){let He=N-z;pe=ut(pe+(He>50?-4:He>39?-1:He<25?1:0),-9,22),pe<=-9&&(se=r?.39:se>.91?.85:se>.747?.711:.599,pe=0),pe>=22&&(se=r?.54:se<.703?.711:se<.827?.85:1,pe=0)}U=j?N:0,z=N,je(A);let fe=d.position,re=h.grounded||fe.z<103&&A.tilt<.567;h.land=!h.isolate&&(h.city||re);let ye=j?se<.67||oe?.19:r||a||h.inside?.239:.311:oe?.55:W?1:.948,Se=g.paper.value;h.night?Se.set(.08,.129,.184):h.clay?Se.set(.908,.926,.922):Se.set(.891,.919,.917),h.land&&Se.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),g.quality.value=ye,g.night.value=+h.night,g.clay.value=+h.clay,g.cut.value=h.cut,le();let ge=h.gold&&!h.clay&&!h.night;g.gold.value=+ge;let Ee=Si(h.sunAz),Be=Si(ge?h.lowEl:h.sunEl);g.sun.value.set(Math.cos(Be)*Math.cos(Ee),Math.cos(Be)*Math.sin(Ee),Math.sin(Be)),ge&&Se.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),_.update(fe,A,h),g.outside.value=h.land?1:0,M.visible=!1,u.lights.visible=!1,(!j||x.loaded.size===1||h.grounded&&L.distanceToSquared(fe)>225)&&(h.grounded&&L.copy(fe),x.request(A,d,h,h.land)),!X&&(h.land||A.d<380)&&!j&&!oe&&(X=ou(Math.min(w,r||o?1024:4096)).then(He=>{g.daylight.value.dispose(),g.daylight.value=He,g.daylightReady.value=1,v.invalidate(),st()}).catch(He=>console.warn("\u5929\u5149\u8D34\u56FE\u4E0D\u53EF\u7528",String(He)))),!J&&(A.d<630||W)&&!j&&!oe&&(J=mu(o||r?512:1024).then(He=>{g.tiles.value.dispose(),g.tiles.value=He,g.textures.value=1,st()}).catch(He=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String(He)))),!j&&!Ce&&x.loaded.has("leaves")&&x.loaded.has("plants")&&(Ce=eu(s,x,g,o||r)),y.update(p,x,A,fe,h,!j)&&v.invalidate(),f.update(p,x,fe,h,!j&&!r&&(!o||W)&&(!a||W)),x.refresh(d,fe,h,ye),v.update(d,x,h,R,D,!j&&!oe&&(!r||W))&&x.refresh(d,fe,h,ye),M.visible=!h.land,u.lights.visible=h.night&&!h.isolate&&h.cut>81;let yt=j?Math.min(1.05,devicePixelRatio||1)*se:Math.min(W?2:1.66,Math.max(r||oe?1:1.177,devicePixelRatio||1)),Vt=Math.min(yt,Math.sqrt((j?r?546e3:a?124e4:185e4:r?186e4:W?574e4:oe?202e4:336e4)/(R*D))),Nn=Math.max(2,Math.round(R*Vt)),Tn=Math.max(2,Math.round(D*Vt)),H=Math.round(R*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(R*D)))),ae=Math.round(D*H/R);(i.width!==H||i.height!==ae)&&s.setSize(H,ae,!1),u.scale.value=Tn*1.2;let me=!j&&!r&&!oe?Math.min(s.capabilities.maxSamples,4):0,ke=j||x.running||oe||r||o&&!W?1:W?o?5:9:5,tt=T.apply(p,d,Nn,Tn,me,ke,A.d<148||h.inside||fe.z<41,x.skippedTrees);if(n.display(A,d,h,R,D,{...tt,id:de,busy:j,soft:r,light:a,detail:x.loaded.size,eye:fe}),!j&&!x.running){let He=Y;Y=[];for(let nt of He)nt();n.settled?.()}}function pt(){let N=i.clientWidth,Z=i.clientHeight;!N||!Z||!P||N===R&&Z===D||(R=N,D=Z,B&&!V&&Object.assign(A,_t()),je(A),st())}function Ye(N){P=N,N?(pt(),st()):(T.stop(),V=null,clearTimeout(I),cancelAnimationFrame(k),k=0)}i.addEventListener("webglcontextrestored",()=>{v.invalidate(),y.redo(),f.invalidate(),st()}),new ResizeObserver(pt).observe(i);function Rt(N){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(Z=>Z in N&&h[Z]!==N[Z])&&y.redo(),Object.keys(N).some(Z=>Z!=="hover"&&Z!=="names"&&Z!=="tint")&&(de++,n.changing?.()),"walk"in N&&(!N.walk||!("grounded"in N))&&(h.grounded=!1),Object.assign(h,N),st()}let wt=()=>{V=null,B=!1};function Lt(N,Z=!1,j=567){wt(),De=null;let W={...A,...N};h.grounded&&(W.ortho=!1,Z=!0,O.clear(),O.reset(Oe(W))),W.az=A.az+Math.atan2(Math.sin(W.az-A.az),Math.cos(W.az-A.az)),W.d=ut(W.d,wn,zi),W.tilt=ut(W.tilt,-Dn,Dn),de++,n.changing?.(),S=0,ie=!1,Z||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(A,W),je(A),st()):(W.ortho!==A.ortho&&(A.ortho=W.ortho),V={start:performance.now(),a:{...A},b:W,ms:j},st())}function $(N,Z,j=!1){if(Rt({key:N||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!N||N==="overview"){Lt(_t(),j),B=!0;return}let[W,oe,fe]=Z.xy,re=x.sites.get(N),ye=re?re.getSize(Dt()).length()*.5:45,Se=re?Math.max(.52,fe*.392):Math.min(6,Math.max(1,fe*.593)),ge=ut(ye*3.35/Math.max(.367,Math.min(1,R/D)),44,845),Ee={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[N]??.603;Lt({..._s,x:W,y:oe,z:Se,d:ge,az:Ee,tilt:re?.49:.477,fov:co,ortho:!1},j)}function at(N,Z=!1,j=!0){let W=N,oe=Dt(...W.eye),fe=Dt(...W.direction||W.dir).normalize(),ye=Math.hypot(fe.x,fe.y)<1e-5&&W.up?Math.atan2(W.up[0]*fe.z,-W.up[1]*fe.z):Math.atan2(-fe.x,fe.y),Se=ut(Math.asin(ut(-fe.z,-1,1)),-Dn,Dn),ge=Math.min(R/D,W.ratio||1.5625),Ee=W.target?Dt(...W.target):ki(A),Be=ut(oe.distanceTo(Ee),wn,zi),yt=W.ortho>0?Gl(2*Math.atan(W.ortho/(2*ge*Be))):ut(Gl(2*Math.atan(18/Math.max(6,W.focal||W.lens)/Math.max(Math.min(.94,12.08/Math.max(6,W.focal||W.lens)),ge))),13,136),ln=oe.clone().addScaledVector(fe,Be),[Vt,Nn]=W.shift||[0,0],H={roll:W.up?Math.asin(ut(-Math.cos(ye)*W.up[0]-Math.sin(ye)*W.up[1],-1,1)):0,sx:2*ge*Vt,sy:2*ge*Nn,clip:W.near||0},ae=+W.id;Rt({hover:"",key:W.site,inside:Z,sunAz:W.sun?.[0]??-103,sunEl:W.sun?.[2]??37.79,lowEl:W.sun?.[3]??12.3,gold:!!W.sun?.[1],recital:ae>=291&&ae<=293,walk:!W.ortho&&Be>1.51&&(Z||oe.z<5.7),isolate:!1,cut:165,era:[185,479,480,500].includes(ae)?185:[323,324].includes(ae)?323:[38,100].includes(ae)?ae:0,train:[223,224,225].includes(ae),roof:[201,205,207].includes(ae)?1:0,tint:!1,focal:!1}),Lt({...ln,...H,d:Be,az:ye,tilt:Se,fov:yt,ortho:W.ortho>0},j,617)}function ht(N=R/2,Z=D/2,j="any"){je(A),Ie.set(N*2/R-1,1-Z*2/D),Ve.setFromCamera(Ie,d);let W=d.isOrthographicCamera?1:Math.max(.001,Ve.ray.direction.dot(Ze()));Ve.near=d.near/W,Ve.far=d.far/W;let oe,fe=1/0,re=[],ye=Dt(),Se=Ve.ray.origin;for(let Ee of x.meshes){let Be=Ee.userData;if(!Ee.visible||Be.l==="city"||Be.glass&&j!=="site")continue;let yt=Ee.geometry.boundingBox;Be.move?re.push([0,Ee]):Ve.ray.intersectsBox(yt)&&(yt.clampPoint(Se,ye),re.push([ye.distanceTo(Se),Ee]))}if(j!=="site"&&A.d<=149)for(let Ee of x.batches){if(!Ee.pickable||!Ve.ray.intersectsBox(Ee.cull))continue;Ee.cull.clampPoint(Se,ye);let Be=ye.distanceTo(Se);for(let yt of Ee.slots)yt?.visible&&re.push([Be,yt])}re.sort((Ee,Be)=>Ee[0]-Be[0]);let ge=[];for(let[Ee,Be]of re){if(Ee>=fe)break;Ve.far=fe,ge.length=0,Be.raycast(Ve,ge);for(let yt of ge)yt.distance>=fe||yt.point.z>h.cut+.001||(oe=yt,fe=yt.distance)}if(oe)return{p:oe.point,key:oe.object.userData.k||"",object:oe.object.name};if(j==="plane"){let Ee=Fe.setFromNormalAndCoplanarPoint(Ze(),ki(A));return{p:Ve.ray.intersectPlane(Ee,Dt())||ki(A),key:""}}return null}function vt(N,Z){return ht(N,Z,"site")?.key||""}function be(N){N.d=ut(N.d,wn,zi),N.tilt=ut(N.tilt,-Dn,Dn),N.az=Math.atan2(Math.sin(N.az),Math.cos(N.az));let Z=Oe(N),j=.104;for(let oe of["20","21","88"]){let fe=x.sites.get(oe);fe&&Z.x>fe.min.x-2&&Z.x<fe.max.x+2&&Z.y>fe.min.y-2&&Z.y<fe.max.y+2&&(j=Math.min(j,fe.min.z+.106))}Z.x>210&&Z.x<311&&Z.y<-331&&Z.y>-401&&(j=-.646),Z.z<j&&(N.z+=j-Z.z),h.walk||(N.z=ut(N.z,-8,Math.max(166,.135*N.d))),Oe(N).z<j&&(N.tilt=Math.asin(ut((j-N.z)/N.d,-.999995,.999995)));let W=Math.max(1350,N.d*.74);return h.walk||(N.x=ut(N.x,-W,W),N.y=ut(N.y,-W,W)),N}let Tt,De;function ze(N,Z=R/2,j=D/2){wt();let W=A,oe=performance.now(),fe=Ze(),re=Oe(),ye=!h.walk&&!W.ortho&&W.d<wn+1e-5;if(h.grounded||h.walk&&(N<=1||W.fov<91)||ye&&(N<1||W.fov<12.9999)){let H=ut(W.fov*N,ye?3.2:Math.min(W.fov,13),ye&&N>1?13:h.grounded?98:136);if(Math.abs(H-W.fov)<1e-5)return;je(W),Ie.set(2*Z/R-1,1-2*j/D),Ve.setFromCamera(Ie,d);let ae=Ve.ray.direction,me=Math.tan(Si(H)*.5),ke=(Ie.x*R/D+W.sx)*me,tt=(Ie.y+W.sy)*me,He=Math.cos(W.roll),nt=Math.sin(W.roll),rt=ke*He-tt*nt,Mt=ke*nt+tt*He,ai=ae.z*Math.sqrt((1+rt*rt+Mt*Mt)/(1+Mt*Mt)),gn=Math.atan(Mt)-Math.asin(ut(ai,-1,1)),Un=Math.atan2(-ae.x,ae.y)+Math.atan2(rt,Math.cos(gn)+Mt*Math.sin(gn));Math.abs(W.tilt)<1.519&&Math.abs(gn)<=Dn&&(W.az=Un,W.tilt=gn),W.fov=H,Object.assign(W,re.addScaledVector(Ze(),W.d)),st(!0);return}h.walk&&Rt({walk:!1,inside:!1});let Se=h.inside?re.clone():null;if(!De||!Tt||oe-Tt>487||Math.hypot(De.x-Z,De.y-j)>6){let H=ht(Z,j,"plane").p;if(!W.ortho&&W.d<2.7){let ae=H.clone().sub(re);ae.dot(fe)>W.d*2.62&&H.copy(re).addScaledVector(ae,W.d/ae.dot(fe))}De={x:Z,y:j,p:H,sign:Math.sign(N-1)}}Tt=oe;let Ee=De.p,Be=Ee.clone().sub(re).dot(fe),yt=h.inside?Math.max(W.d*1.24,.6):Math.max(W.d*2.6,38),ln=W.ortho?W.d:Be>.025?ut(Be,wn,yt):W.d,Vt=ut(ln*N,wn,zi),Nn=Vt/ln,Tn=Ee.clone().sub(re).addScaledVector(fe,-Be);if(W.ortho)Object.assign(W,ki(W).addScaledVector(Tn,1-Nn),{d:Vt});else{let H=re.addScaledVector(fe,ln).addScaledVector(Tn,Be>.025?(ln-Vt)/Be:1-Nn),ae=Vt;if(H.z<-6&&fe.z<-.05){let me=Math.min(Vt-wn,(H.z+6)/fe.z);H.addScaledVector(fe,-me),ae-=me}if(H.z>151&&fe.z>.05){let me=Math.min(Vt-wn,(H.z-151)/fe.z);H.addScaledVector(fe,-me),ae-=me}Object.assign(W,H,{d:ae})}W.d>128&&!h.walk&&(h.inside=!1),Se&&b(W,h,Se,Oe(),!1,!0),be(W),st(!0)}function F(N=R/2,Z=D/2){let j=ht(N,Z);if(!j)return null;if(h.grounded)return ze(.61,N,Z),j;let W=j.p,oe=Oe(),fe=W.clone().sub(oe),re=Math.max(.001,fe.length());fe.divideScalar(re);let ye=Math.asin(ut(-fe.z,-1,1)),Se=Math.atan2(-fe.x,fe.y),ge=ut((A.ortho?A.d:re)*.48,wn,zi),Ee=be({...A,..._s,x:W.x,y:W.y,z:W.z,az:Se,tilt:ye,d:ge,ortho:!1});!h.walk&&Ee.d<3.2&&(Ee.fov=Math.min(58,Ee.fov)),!A.ortho&&re*.48<wn&&(Ee.fov=Math.max(3.2,Gl(2*Math.atan(Math.tan(Si(A.fov)*.5)*re*.48/wn))));let Be=h.focal?{fx:W.x,fy:W.y,fz:W.z}:{};return Rt({walk:!1,hover:"",...Be}),Lt(Ee,!1,407),j}function E(N,Z,j=!1){wt(),De=null;let W=A,oe=h.inside&&!h.walk?Oe():null;if(h.grounded&&j){let fe=Math.hypot(N,Z);fe>0&&ee(-N/fe,Z/fe,0,Math.min(.9,3.8*fe/D));return}if(j){let fe=Math.cos(W.roll)*N+Math.sin(W.roll)*Z;Z=-Math.sin(W.roll)*N+Math.cos(W.roll)*Z,N=fe;let re=2*Math.tan(Si(W.fov)*.5)*Math.min(W.d,h.walk?6:zi)/D,ye=Math.cos(W.az),Se=Math.sin(W.az),ge=Math.sin(W.tilt);W.x+=(-N*ye-Z*ge*Se)*re,W.y+=(-N*Se+Z*ge*ye)*re,W.z+=Math.cos(W.tilt)*Z*re}else{let fe=Oe(),re=h.walk?Si(W.fov)*.98/D:Math.PI*1.39/Math.max(620,R);W.az+=N*re,W.tilt=ut(W.tilt-Z*re,-Dn,Dn),h.walk&&Object.assign(W,fe.addScaledVector(Ze(),W.d))}oe&&b(W,h,oe,Oe(),!j),h.grounded||be(W),st(!0)}function ee(N,Z,j,W=1){wt(),De=null;let oe=A,fe=Math.cos(oe.az),re=Math.sin(oe.az);if(h.grounded){if(!N&&!Z)return;let Se=O.move(Oe(oe),fe*N-re*Z,re*N+fe*Z,W);Object.assign(oe,Dt(Se.x,Se.y,Se.z).addScaledVector(Ze(),oe.d)),st(!0);return}let ye=(oe.d<1.51?ut(oe.d*.91,.072,1.46):ut(oe.d*.556,2.21,773))*W;if(oe.x+=ye*(fe*N-re*Z),oe.y+=ye*(re*N+fe*Z),oe.z+=ye*j,be(oe),h.walk){let Se=Oe(oe);if(j&&oe.tilt>.15&&(oe.z<-7.99||oe.z>Math.max(166,.135*oe.d))){let Ee=ut(oe.z,-7.99,Math.max(166,.135*oe.d));oe.d=ut((Se.z-Ee)/Math.sin(oe.tilt),wn,zi),Object.assign(oe,Se.clone().addScaledVector(Ze(oe),oe.d))}let ge=Math.max(1700,1.36*oe.d,Math.abs(Se.z)*1.8);oe.x+=ut(Se.x,-ge,ge)-Se.x,oe.y+=ut(Se.y,-ge,ge)-Se.y}st(!0)}function xe(N,Z=A.tilt){wt(),De=null;let j=Oe();A.az=N,A.tilt=ut(Z,-Dn,Dn),Object.assign(A,j.addScaledVector(Ze(),A.d)),st(!0)}async function he(N,Z){wt();let j=de,W=()=>P&&j===de&&Z(),{eye:oe,az:fe,tilt:re,inside:ye,key:Se}=N,ge=await O.land(oe,{...N.options,inside:ye||N.raised||N.surface&&oe.z>Wn+2.65,key:Se,isolate:!1,cut:165,train:!1,era:N.era||0,radius:N.radius??Dl(ye)},W);if(!W())return"cancel";if(!ge||N.surface&&Math.abs(ge.z-oe.z)>.58)return"blocked";let Ee={..._s,d:6,az:fe,tilt:re,fov:N.fov||65,ortho:!1},Be=Dt(ge.x,ge.y,ge.z).addScaledVector(Ze(Ee),Ee.d);return Rt({...N.options,key:Se,hover:"",walk:!0,grounded:!0,inside:ye,isolate:!1,tint:!1,cut:165,roof:0,train:!1,era:N.era||0,recital:!1,focal:!1}),Lt({...Ee,...Be},!0),"ok"}function _e(N,Z){let j=ht(N,Z);if(!j)return null;let W=j.p.clone();return W.z+=Wn,{eye:W,key:j.key||h.key}}function Me(N){wt(),De=null,N&&(A.ortho=!1),Rt({walk:N,hover:""}),st()}function ce(N=R/2,Z=D/2){let j=ht(N,Z);if(!j)return;let W=j.p.clone();W.z+=1.64;let oe=A,fe={...oe,..._s,d:6,tilt:.026,fov:65,ortho:!1},re=W.addScaledVector(Ze(fe),fe.d);return Rt({walk:!0,hover:"",focal:!1}),Lt({...fe,...re},!1,410),j}function le(){let N=g.optics.value;if(N.set(0,0),!h.focal||h.clay||h.cut<90)return N;let Z=Dt(h.fx,h.fy,h.fz).applyMatrix4(d.matrixWorldInverse),j=-Z.z;return!Number.isFinite(j)||j<Math.max(d.near,.024)||j>d.far||(Z.applyMatrix4(d.projectionMatrix),Math.max(Math.abs(Z.x),Math.abs(Z.y))>1.26)||N.set(j,Math.min(1,R/D)*ut(h.strength,1,100)*198e-6),N}function ve(N,Z){if(h.clay||h.cut<90)return null;let j=ht(N,Z,"optical");return j?(Rt({focal:!0,fx:j.p.x,fy:j.p.y,fz:j.p.z}),le().x):null}function G(){return je(A),{meters:h.grounded?O.meters:0,eye:d.position.toArray(),target:ki(A).toArray(),up:Dt().setFromMatrixColumn(d.matrixWorld,1).toArray(),optics:le().toArray(),fov:A.fov,shift:[A.sx*D/R*.5,A.sy*D/R*.5],ortho:A.ortho?2*d.right:0,near:d.near,width:R,height:D,mode:{...h},cursor:{...A,az:Math.atan2(Math.sin(A.az),Math.cos(A.az))}}}function ue(){return new Promise(N=>{Y.push(N),st()})}return{samples:T.status,enable:Ye,style:Rt,request:st,fly:Lt,locate:$,shoot:at,cursor:A,mode:h,pick:vt,hit:ht,focus:F,move:ee,walk:Me,ground:ce,zoom:ze,drag:E,frame:G,idle:ue,resize:pt,cancel:wt,pedestrian:he,groundHit:_e,aimAt:xe,eyeOf:Oe,trail:O,aperture:ve,valid:N=>x.sites.has(N),isBusy:()=>!!V||x.running||ie||S>performance.now()}}function vu(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,l=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),c,d="",p=!1,u,h,g,_=i.parentElement.querySelector("#spNames");function f(I,S,z){i.addEventListener(I,S,z),_.addEventListener(I,S,z)}function m(){let I=e.engine();clearTimeout(u),s.hidden=!0,i.classList.remove("sp-point"),I?.mode.hover&&I.style({hover:""})}function v(){clearTimeout(h),g=null,a.clear(),o.clear(),D(),m(),i.classList.remove("sp-drag")}let w=0;function y(I){let S=performance.now();return I.timeStamp>0&&I.timeStamp<=S+1?I.timeStamp:S}function T(){return M(performance.now())}function M(I){if(!o.size&&!A&&!R||document.hidden||!e.isActive())return!1;let S=Math.max(0,I-w)*.001;w=Math.max(I,w);let z=e.engine().mode.grounded,U=+o.has("KeyD")-o.has("KeyA")+(z?A:0),Y=+o.has("KeyW")-o.has("KeyS")+(z?R:0),J=z?0:+o.has("KeyE")-o.has("KeyQ");if(!U&&!Y&&!J)return!1;let ie=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(U,Y,J,S*ie/Math.max(1,Math.hypot(U,Y,J))),!0}let x=i.parentElement.querySelector("#spPad"),b=x.querySelector(".sp-thumbstick"),O=null,L,A=0,R=0;function D(){O=null,A=R=0,L=null,x.classList.remove("sp-held"),b.style.transform=""}function P(I){let S=y(I);o.size||A||R?M(S):w=S;let z=(I.clientX-L.x)/L.r,U=(I.clientY-L.y)/L.r,Y=Math.hypot(z,U),X=Math.max(0,Math.min(1,(Y-.115)/.885))/(Y||1);A=z*X,R=-U*X,b.style.transform="translate("+A*L.r*.77+"px,"+-R*L.r*.77+"px)",e.engine().request()}x.addEventListener("pointerdown",I=>{if(O!==null||I.button!==0||!e.isActive()||!e.engine().mode.grounded)return;I.preventDefault();let S=x.getBoundingClientRect();L={x:S.left+S.width/2,y:S.top+S.height/2,r:S.width*.347},O=I.pointerId,x.setPointerCapture(O),i.focus({preventScroll:!0}),e.contact(),x.classList.add("sp-held"),P(I)}),x.addEventListener("pointermove",I=>{I.pointerId===O&&P(I)});for(let I of["lostpointercapture","pointerup","pointercancel"])x.addEventListener(I,S=>{S.pointerId===O&&(I==="pointerup"&&M(y(S)),D())});x.addEventListener("click",I=>{let S=I.target.closest("[data-heading]");if(!S||I.detail!==0||!e.engine()?.mode.grounded)return;let[z,U]=S.dataset.heading.split(",").map(Number);e.engine().move(z,U,0,.27)});function k(){let[I,S]=a.values();return S?[(I[0]+S[0])/2,(I[1]+S[1])/2,Math.hypot(I[0]-S[0],I[1]-S[1])]:[...I,0]}function V(I){let S=e.engine();if(!S||!e.isActive()||a.size||!e.hover()||S.isBusy()){m();return}if(S.mode.walk||S.cursor.d<35){m();return}let z=S.pick(...I);if(!r[z]){m();return}s.textContent=r[z].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(I[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,I[1]-40)+"px",i.classList.add("sp-point"),S.mode.hover!==z&&S.style({hover:z})}f("contextmenu",I=>I.preventDefault()),f("pointerdown",I=>{e.engine()&&(i.focus({preventScroll:!0}),m(),e.contact(),(I.button===0||I.button===1||I.button===2)&&i.setPointerCapture(I.pointerId),a.size?(p=!0,clearTimeout(h),g=null):(c=t(i,I),p=I.button!==0,d=I.target.closest(".sp-label")?.dataset.place||""),a.set(I.pointerId,t(i,I)))}),i.addEventListener("pointermove",I=>{let S=e.engine();if(!S)return;if(!a.has(I.pointerId)){if(I.pointerType==="touch"||a.size)return;let Y=t(i,I);clearTimeout(u),u=setTimeout(()=>V(Y),126);return}let z=k();a.set(I.pointerId,t(i,I));let U=k();!p&&Math.hypot(U[0]-c[0],U[1]-c[1])<4||(clearTimeout(h),g=null,p=!0,i.classList.add("sp-drag"),(!S.mode.grounded||a.size===1)&&S.drag(U[0]-z[0],U[1]-z[1],a.size>1||I.shiftKey||!!(I.buttons&6)),z[2]>0&&U[2]>0&&S.zoom(n(z[2]/U[2],.47,2.12),z[0],z[1]))});function B(I){if(!(!a.delete(I.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!p&&I.type==="pointerup")){let[S,z]=c,U=performance.now();if(d){let Y=d;d="",e.place(Y);return}if(e.special(S,z))return;if(g&&U-g.then<=318&&Math.hypot(S-g.x,z-g.y)<17){clearTimeout(h),g=null,e.focus(S,z);return}clearTimeout(h),g={x:S,y:z,then:U},h=setTimeout(()=>{if(e.isActive()){if(!a.size&&!e.engine().mode.grounded){let Y=e.engine().pick(S,z);Y&&e.choose(Y)}g=null}},291)}}for(let I of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(I,B);return i.addEventListener("pointerleave",m),f("wheel",I=>{let S=e.engine();if(!S||I.metaKey)return;I.preventDefault(),m(),clearTimeout(h),g=null;let z=I.deltaMode===1?.045:I.deltaMode===2?.319:I.ctrlKey?.0091:.00199;S.zoom(Math.exp(n(I.deltaY*z,-.392,.392)),...t(i,I))},{passive:!1}),i.addEventListener("keydown",I=>{let S=e.engine();if(!S||I.ctrlKey||I.altKey||I.metaKey||I.isComposing)return;let z={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(l.has(I.code)){o.has(I.code)||(o.size||A||R?M(y(I)):w=y(I),o.add(I.code),S.request()),I.key!=="Shift"&&I.preventDefault();return}if(z[I.key])S.drag(...z[I.key],I.shiftKey);else if(I.key==="Home")e.home();else if(["+","="].includes(I.key))S.zoom(.776);else if(I.key==="-")S.zoom(1.289);else if(I.key==="Enter"){let U=i.clientWidth/2,Y=i.clientHeight/2;!e.special(U,Y)&&!e.door()&&e.focus(U,Y)}else return;I.preventDefault()}),window.addEventListener("keyup",I=>{o.has(I.code)&&(M(y(I)),o.delete(I.code))}),window.addEventListener("blur",v),window.addEventListener("pagehide",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()}),i.addEventListener("blur",()=>{o.clear(),D()}),{step:T,reset:v,resetHover:m}}var Ms=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),ho=i=>String(i).padStart(3,"0"),Hl=i=>globalThis.CAMPUS?.files?.["thumb/"+ho(i)+".jpg"]||"\u5BFC\u89C8\u8D44\u6E90/thumb/"+ho(i)+".jpg";function yu(i,e,t,n,s,r){let a=e.places,o=e.views,l=new Set(e.routes.find(U=>U.id==="inside").views),c=new Set(e.routes.find(U=>U.id==="blue").views),d=[26,523,144,519,414,529,520,517,433,527,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],p=[...new Set([...d,...e.routes[0].views])].filter(U=>o[U]),u=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(U=>e.routes.find(Y=>Y.id===U)).filter(Boolean),h=Object.values(o),g=h.map(U=>U.id),_=[{name:"\u63A8\u8350",id:"top",views:p},...u,{name:"\u5168\u90E8",id:"all",views:g}],m=Object.values(a).filter(U=>U.id!=="overview").map(U=>({p:U,t:Ms([U.name,U.tag,U.alias,U.reg].join(" ")),n:Ms(U.name)})),v=h.map(U=>({v:U,t:Ms(U.title),n:Ms(a[U.site]?.name),k:Ms(a[U.site]?.alias)})),w=document.createElement("dialog");w.id="spViews",w.setAttribute("aria-labelledby","spViewTitle"),w.innerHTML=`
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
    </div>`,i.append(w);let y=U=>w.querySelector(U),T=y("input"),M=y("#spCategories"),x=y("#spSpots"),b=y("#spThumbs"),O=y("#spMoreWrap"),L=y("#spScroll"),A=[],R,D=[],P=0,k=0;function V(){let U=A.slice(P,P+24),Y=U.map(J=>{let X=o[J],ie=J>=529&&J<=536?"\u7B79\u5EFA\u65B9\u6848":J===38?"\u4FEE\u7F2E\u524D":J===100?"\u4E34\u65F6\u5C55\u9648":c.has(J)?"\u66AE\u8272":l.has(J)?"\u5BA4\u5185":X.sun?.[1]?"\u659C\u9633":X.ortho?"\u9E1F\u77B0":"";return`<button type="button" class="sp-thumb" data-view="${J}"${J===k?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${Hl(J)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${ho(J)}</span>${ie?'<span class="sp-vtype">'+ie+"</span>":""}</span>
       <span class="sp-vtitle">${t(X.title)}</span>
      </button>`}).join("");b.insertAdjacentHTML("beforeend",Y),P+=U.length,O.hidden=P>=A.length}function B(){let U=T.value.trim(),Y=Ms(U)||U,J=/^\d+$/.test(Y),X=[];for(let se of M.children)se.setAttribute("aria-pressed",String(!Y&&se.dataset.id===R.id));if(Y){let se=({v:pe,t:de,n:Ce,k:Ve})=>J&&+Y===pe.id?80:de.includes(Y)?25:Ce.includes(Y)?14:Ve.includes(Y)?4:J&&ho(pe.id).includes(Y)?2:0;X=m.filter(pe=>pe.t.includes(Y)).sort((pe,de)=>+de.n.includes(Y)-+pe.n.includes(Y)).slice(0,10).map(pe=>pe.p),A=v.map(pe=>[se(pe),pe.v.id]).filter(([pe])=>pe).sort((pe,de)=>de[0]-pe[0]).map(pe=>pe[1])}else A=R.views;let ie=`${Y?"\u641C\u7D22\u7ED3\u679C":R.name} \xB7 ${A.length} \u4E2A\u89C6\u89D2`;y("#spTotal").textContent=ie,x.innerHTML=X.map(se=>`<button type="button" data-go="${se.id}">${n("pin")}${t(se.name)}</button>`).join(""),x.hidden=!X.length,!A.length&&!X.length&&(x.hidden=!1,x.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),b.replaceChildren(),P=0,V(),L.scrollTop=0}function I(U="",Y="",J=0){if(k=J,D=_.slice(),Y&&a[Y]){let X=a[Y],ie=X.views.length?X.views:X.near;ie.length&&D.unshift({name:(X.tag||X.name)+(X.views.length?"":"\u5468\u8FB9"),id:"site",views:ie})}R=D.find(X=>X.id===U)||D[0],M.innerHTML=D.map(X=>`<button type="button" data-id="${t(X.id)}">${t(X.name)}</button>`).join(""),T.value="",B(),w.open||w.showModal(),M.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||U==="search"?T.focus():y("[data-popup=cancel]").focus()}function S(){w.open&&w.close()}let z=U=>{S(),s(U)};return w.addEventListener("click",U=>{if(U.target===w){let X=w.getBoundingClientRect();(U.clientX<X.left||U.clientX>X.right||U.clientY<X.top||U.clientY>X.bottom)&&S();return}let Y=U.target.closest("button");if(!Y)return;let J=Y.dataset;if(J.popup==="cancel"){S();return}if(J.popup==="more"){let X=P;V(),b.children[X]?.focus({preventScroll:!0}),b.children[X]?.scrollIntoView({block:"nearest"});return}if(J.view){z(+J.view);return}if(J.go){S(),r(J.go);return}J.id&&(R=D.find(X=>X.id===J.id)),T.value="",B(),J.id||T.focus()}),T.addEventListener("input",B),T.addEventListener("keydown",U=>{if(!U.isComposing){if(U.key==="Escape"){U.preventDefault(),U.stopPropagation(),S();return}U.key==="Enter"&&(A.length?z(A[0]):x.querySelector("button")?.click()),U.key==="ArrowDown"&&(U.preventDefault(),(x.querySelector("button")||b.querySelector("button"))?.focus())}}),{open:I,close:S,inside:l,blue:c,el:w}}var uo=[[137,"\u5609\u56FE",[-163.812,213.072,1.085],[-167.658,215.685,1.099],[-.8271,.5621]],[421,"\u5FB7\u624D\u9986",[-235.247,343.123,.199],[-238.151,344.692,.217],[-.8797,.4754]],[449,"\u5F00\u7269\u9986",[-135.256,462.832,.81],[-138.556,462.798,.81],[-.99995,-.0104]],[465,"\u667A\u4FE1\u9986",[-145.076,332.326,.267],[-142.372,330.435,.266],[.8196,-.573]],[499,"\u5B81\u8FDC\u9986",[-276.791,485.868,.587],[-279.616,487.573,.595],[-.8561,.5168]],[502,"\u81F4\u81FB\u697C",[-343.21,388.883,.267],[-346.022,390.609,.273],[-.8523,.523]],[330,"\u83DC\u9E1F\u9A7F\u7AD9",[491.6836,311.159,.1399],[491.9763,307.872,.1599],[.088683,-.99606]],[317,"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",[396.9944,144.6644,.1799],[399.7639,142.8701,.1799],[.83925,-.543746]],[322,"\u53CB\u56ED9\u201310\u53F7\u697C",[426.7289,223.2807,.1799],[429.9659,222.639,.1799],[.980913,-.194448]],[344,"\u897F\u5317\u98CE\u5473\u9910\u5385",[275.4837,312.2963,.301],[275.1292,315.5772,.564],[-.10742,.994214]],[261,"\u590F\u83FD\u82D1\u5317\u95E8",[660.6792,-153.806,.082],[658.8568,-156.5572,.196],[-.552228,-.833693]],[348,"\u68A6\u60F3\u5609\u56ED",[329.7907,197.1996,.1455],[331.5011,200.0217,.165],[.518309,.855194]],[253,"\u670B\u56ED7\u53F7\u697C",[606.4652,-167.076,.1621],[608.2876,-164.3248,.2109],[.552228,.833693]],[170,"\u901A\u8FBE\u9986\u897F\u95E8",[-50.7229,433.7575,.3081],[-48.0382,431.8386,.2981],[.813549,-.581496]],[85,"\u827A\u5609\u697C\u5357\u95E8",[245.6134,-126.6451,.186],[247.4778,-123.9222,.208],[.564967,.825113]],[82,"\u827A\u5609\u697C\u5317\u95E8",[322.9419,-85.4484,.1851],[321.0775,-88.1712,.208],[-.564967,-.825113]],[123,"\u590D\u697C\u897F\u95E8",[132.4878,121.3919,.082],[135.1708,119.4705,.2],[.813018,-.582239]],[135,"\u534E\u697C\u95E8\u5385",[252.0784,90.3506,.082],[253.9754,93.051,.1831],[.574824,.818277]],[69,"\u4F53\u80B2\u4E2D\u5FC3\u4E8C\u5C42",[163.0274,587.7388,6.2229],[163.1455,591.0367,6.2839],[.035771,.99936]],[273,"\u8D5B\u8247\u8247\u5E93",[-545.886,245.827,.228],[-542.586,245.827,.2329],[1,0]]],bu=[["\u6821\u56ED\u6F2B\u6B65",[[517,"\u5927\u5B66\u6865\u6B65\u884C\u53E3"],[17,"\u5357\u95E8\u6821\u540D\u77F3"],[20,"\u5609\u56ED\u5E7F\u573A"],[519,"\u6C34\u4E2D\u4E09\u91CD\u95E8"],[29,"\u6797\u95F4\u7816\u5ECA"],[521,"\u4E2D\u592E\u5927\u9053\u6811\u836B"],[26,"\u8774\u8776\u6865"],[22,"\u680B\u6881\u8DEF"],[27,"\u87E0\u9F99\u5E7F\u573A"],[414,"\u4EF0\u671B\u661F\u7A7A"],[412,"\u901A\u8FBE\u82B1\u56ED"],[235,"\u827A\u5609\u4E1C\u5ECA"],[394,"\u540C\u8015\u5C0F\u56ED"]]],["\u697C\u5B87\u5165\u53E3",uo.map(([i,e])=>[i,e])],["\u8D70\u697C\u68AF",[[901,"\u5609\u56FE\u6298\u8FD4\u697C\u68AF"],[902,"\u590D\u697C\u87BA\u65CB\u697C\u68AF"],[903,"\u5FB7\u624D\u9986\u76F4\u68AF"],[904,"\u4F53\u80B2\u4E2D\u5FC3\u5916\u9636"],[905,"\u5B9E\u9A8C\u5267\u573A\u4FA7\u68AF"]]],["\u5BA4\u5185\u63A8\u7ED8",[[138,"\u5609\u56FE\u5171\u4EAB\u5927\u5385"],[144,"\u9AD8\u5C42\u9605\u89C8\u533A"],[202,"\u6CF3\u9986\u6807\u51C6\u6C60"],[347,"\u897F\u5317\u98CE\u5473\u9910\u5385"],[426,"\u5FB7\u624D\u9986\u95E8\u5385"],[451,"\u5F00\u7269\u9986\u4E2D\u5EAD"],[466,"\u667A\u4FE1\u9986\u95E8\u5385"],[482,"\u5B81\u8FDC\u9986\u8F66\u5C55"],[493,"\u7A97\u524D\u7684\u94A2\u7434"],[527,"\u53CB\u56ED\u9636\u68AF\u5EA7"],[529,"X \u5A92\u4F53\u5B9E\u9A8C\u5BA4 \xB7 \u65B9\u6848"],[506,"\u81F4\u81FB\u697C\u95E8\u5385"],[510,"\u5B9E\u8BAD\u5927\u5385"],[515,"\u6FC0\u5149\u5207\u5272\u673A\u623F"]]]],_u=new Map([[901,["0",[-176.9639,232.1004,1.095],[-.827081,.562083],!0,"\u6CBF\u697C\u68AF\u76F4\u884C\uFF0C\u5230\u5E73\u53F0\u540E\u5411\u53F3\u6298\u8FD4\u3002"]],[902,["13",[141.252844,116.1808,.1831],[-.81398,.580893],!0,"\u5411\u524D\u7EA6\u56DB\u7C73\uFF0C\u6CBF\u5185\u5708\u6301\u7EED\u5411\u5DE6\u8F6C\u3002"]],[903,["25",[-238.626,344.136,.217],[-.879748,.47544],!0,"\u6CBF\u76F4\u68AF\u5411\u524D\u8D70\uFF0C25 \u7EA7\u540E\u5230\u8FBE\u4E0A\u5C42\u5E73\u53F0\u3002"]],[904,["34",[178.478,552.078,.138],[-.213,.977],!1,"\u6CBF\u5F69\u7ED8\u53F0\u9636\u76F4\u884C\uFF0C\u5230\u4E0A\u5C42\u5E73\u53F0\u540E\u5411\u5DE6\u8F6C\u3002"]],[905,["21",[-385.09152,97.44859,.198],[-.007102,.999975],!0,"\u76F4\u4E0A 10 \u7EA7\uFF0C\u5230\u5E73\u53F0\u4E2D\u592E\u53F3\u8F6C\uFF0C\u518D\u4E0A 12 \u7EA7\u5230\u63A7\u5236\u5BA4\u3002"]]]),Wl=new Map(bu.flatMap(([,i])=>i));function B0(i){let e="walk/"+String(i).padStart(3,"0")+".jpg";return globalThis.CAMPUS?.files?.[e]||"\u5BFC\u89C8\u8D44\u6E90/"+e}var Mu=([i,e,t])=>({x:i,y:e,z:t}),Su=i=>Math.max(-.46,Math.min(.45,i));function wu({panel:i,V:e,P:t,insideSet:n,H:s,ic:r,engine:a,active:o,snapshot:l,prepare:c,accept:d,restore:p,focusCanvas:u,notify:h,announce:g}){let _=i.querySelector("#spTrails"),f=i.querySelector("#spStops"),m=i.querySelector("#spPace"),v=i.querySelector("#spDoor"),w,y=0,T=-1,M=null,x=!1,b=0,O=_.querySelector("#spTrailTabs");function L(S){for(let z of O.children)z.setAttribute("aria-pressed",String(z.dataset.sectionId===S));for(let z of f.children)z.hidden=S!=="all"&&S!==z.dataset.section;i.querySelector("#spTrailBody").scrollTop=0}O.addEventListener("click",S=>{let z=S.target.closest("[data-section-id]");z&&L(z.dataset.sectionId)});function A(){f.children.length||(f.innerHTML=bu.map(([S,z],U)=>`<section data-section="${U}"><h3>${S}</h3><div class="sp-start-grid">${z.map(([Y,J])=>`<button type="button" data-start="${Y}"><img src="${B0(Y)}" alt="" loading="lazy" decoding="async"><span>${s(J)}</span></button>`).join("")}</div></section>`).join(""));for(let S of f.querySelectorAll("[data-start]"))+S.dataset.start===b&&a().mode.grounded?S.setAttribute("aria-current","location"):S.removeAttribute("aria-current");L("all"),_.showModal(),i.querySelector("#spTrailBody").scrollTop=0}function R(S,z,U=!1){let[Y,,J,X,[ie,se]]=S,[pe,de,Ce]=z?X:J,Ve=U?1.32:0,Ie=z||U?1:-1,Fe=z&&Y===123?"\u6CBF\u82B1\u575B\u53F3\u4FA7\u7ED5\u884C\uFF0C\u53EF\u4EE5\u8D70\u5230\u87BA\u65CB\u697C\u68AF\u3002":null;return{id:U?Y:0,key:e[Y].site,inside:z,hint:Fe,raised:Ce>2.65,radius:.72,eye:{x:pe-ie*Ve,y:de-se*Ve,z:Ce+Wn},az:Math.atan2(-ie*Ie,se*Ie),tilt:U?-.109:-.018}}function D(S){if(_u.has(S)){let[se,[pe,de,Ce],[Ve,Ie],Fe,Ze]=_u.get(S);return{id:0,stop:S,key:se,inside:Fe,eye:{x:pe,y:de,z:Ce+Wn},hint:Ze,az:Math.atan2(-Ve,Ie),tilt:S===902?.035:-.151,radius:0}}let z=uo.find(se=>se[0]===S);if(z)return R(z,!1,!0);let U=e[S];if(!U)return null;let[Y,J,X]=U.direction||U.dir,ie=S===17?{x:-160.754,y:-241.308,z:1.786}:Mu(U.eye);return{id:S,key:U.site,eye:ie,inside:n.has(S),az:S===17?Math.atan2(-13.704,11.808):Math.atan2(-Y,J),tilt:S===17?-.02:Su(Math.asin(-Math.min(1,Math.max(-1,X))))}}function P(S){let{eye:z,mode:U,cursor:Y,chosen:J,current:X}=S,ie=U.inside;if(ie||!Y.ortho&&z[2]>-3.7&&(z[2]<7||U.walk&&z[2]<116))return{id:X,eye:Mu(z),key:U.key,az:Y.az,tilt:Su(Y.tilt),inside:ie,era:U.era,radius:z[2]<7?void 0:10};if(!J||J==="overview")return D(17);let se=uo.find(([Fe])=>e[Fe].site===J)?.[0]||[...Wl.keys()].find(Fe=>e[Fe]?.site===J&&!n.has(Fe)),pe=t[J]?.views?.find(Fe=>!n.has(+Fe)&&e[Fe].eye[2]<4.2&&e[Fe].eye[2]>1);if(se||pe)return D(se||+pe);let[de,Ce,Ve]=t[J].xy,Ie=Math.min(55,Math.max(12,Ve*1.5));return{id:0,key:J,eye:{x:de+Ie*Math.sin(Y.az),y:Ce-Ie*Math.cos(Y.az),z:1.75},inside:!1,az:Y.az,tilt:-.11}}async function k(S,z=!1){if(!S||!o())return;let U=l();c();let Y=++y,J=()=>y===Y&&o(),X=setTimeout(()=>{J()&&h("\u6B63\u5728\u68C0\u67E5\u5730\u9762\u548C\u901A\u884C\u7A7A\u95F4\u2026",5e3)},430),ie;try{ie=await a().pedestrian(S,J)}catch(se){console.warn("\u6B65\u884C\u8D77\u70B9",se),ie="error"}finally{clearTimeout(X)}if(!(ie==="cancel"||!J())){if(ie!=="ok"){h(ie==="blocked"?"\u8FD9\u91CC\u6CA1\u6709\u5408\u9002\u7684\u843D\u811A\u70B9\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u6216\u5728\u56FE\u5C42\u4E2D\u9009\u62E9\u300C\u9009\u70B9\u6B65\u884C\u300D\u3002":"\u6B65\u884C\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u5BFC\u89C8\u8D44\u6E90\u3002",4800),u();return}if(U.mode.grounded||(w=U),S.restore){let{cursor:se,options:pe}=S,Ce=a().eyeOf().z-S.eye.z;a().style({...pe,hover:"",key:S.key,walk:!0,grounded:!0}),a().fly({...se,z:se.z+Ce},!0)}b=z?S.stop||S.id:0,d(S),S.hint&&h(S.hint,4100),g("\u5F00\u59CB\u6B65\u884C\uFF0C"+(Wl.get(S.stop||S.id)||t[S.key]?.name||"\u5F53\u524D\u4F4D\u7F6E")+"\u3002\u6309 G \u8FD4\u56DE\uFF0C\u6309 R \u6362\u8D77\u70B9\u3002")}}function V(){++y;let S=w;w=null,b=0,p(S)}function B(S,z){if(!S.grounded)return;let U=Math.floor(a().trail.meters);T!==U&&(T=U,m.textContent=U<1e3?U+" \u7C73":(U/1e3).toFixed(2)+" \u516C\u91CC");let Y=null;for(let J of uo){let[,,X,ie,[se,pe]]=J,[de,Ce,Ve]=S.inside?ie:X,Ie=z.x-de,Fe=z.y-Ce;if(!(Math.abs(z.z-Wn-Ve)>.55||Math.abs(Ie*se+Fe*pe)>1.8||Math.abs(Ie*pe-Fe*se)>1.5)){Y=J;break}}if(!(Y===M&&S.inside===x)&&(x=S.inside,M=Y,v.hidden=!M,M)){let J=S.inside?"\u56DE\u5230\u5BA4\u5916":"\u8FDB\u5165"+M[1];v.innerHTML=s(J)+r("right"),v.title=J+"\uFF08\u56DE\u8F66\u5207\u6362\u4F4D\u7F6E\uFF09",v.setAttribute("aria-label",J)}}function I(S){return k(D(S),!0)}return{choose:A,start:I,land:k,exit:V,update:B,dialog:_,has:S=>Wl.has(S)||!!e[S],toggle(){if(a().mode.grounded)return V();let S=l(),z=P(S);return k(z,!!z.id&&!S.mode.inside&&(S.cursor.ortho||S.eye[2]>=7))},door(){return!M||!a().mode.grounded?!1:(k(R(M,!a().mode.inside)),!0)},get anchor(){return a()?.mode.grounded?b:0},forget(){++y,w=null,b=0},cancel(){++y}}}function Tu(i,{D:e,H:t,ic:n}){let s=new Map;for(let l of Object.values(e.places)){let c=l.reg?l.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(c)||s.set(c,[]),s.get(c).push(l)}let r=[...s].map(([l,c])=>`<optgroup label="${t(l)}">${c.filter(d=>d.id!=="overview").map(d=>`<option value="${t(d.id)}">${t(d.name)}</option>`).join("")}</optgroup>`).join(""),a=(l,c,d,p="")=>`<button type="button" data-cmd="${l}" title="${d}" aria-label="${d}" ${p}>${n(c)}</button>`,o=(l,c,d=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${l}"${d?" checked":""}><span>${c}</span></label>`;return i.innerHTML=`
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
      </div>
      <div id="spPad" role="group" aria-label="\u6B65\u884C\u65B9\u5411\uFF0C\u62D6\u52A8\u6447\u6746\u79FB\u52A8">
        ${[["up",0,1,"\u524D\u8FDB"],["left",-1,0,"\u5DE6\u79FB"],["right",1,0,"\u53F3\u79FB"],["down",0,-1,"\u540E\u9000"]].map(([l,c,d,p])=>`<button type="button" data-heading="${c},${d}" aria-label="${p}">${n(l)}</button>`).join("")}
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
      </div>
      <div id="spTrailBody">
        <p id="spTrailsHint">\u9009\u62E9\u4E00\u5904\u51FA\u53D1\uFF0C\u6216\u5728\u6C99\u76D8\u4E0A\u70B9\u9009\u5730\u9762\u3002\u5BA4\u5185\u6309\u516C\u5F00\u56FE\u50CF\u63A8\u7ED8\uFF0C\u95E8\u53E3\u6309\u94AE\u53EF\u5207\u6362\u5185\u5916\u89C6\u89D2\u3002</p>
        <button type="button" data-cmd="step">${n("foot")}\u5728\u6C99\u76D8\u4E0A\u9009\u70B9</button>
        <div id="spStops"></div>
      </div>
    </dialog>
    <dialog id="spHelp" aria-labelledby="spHelpTitle">
      <div class="sp-help-title"><h2 id="spHelpTitle">\u5982\u4F55\u770B\u7EC6\u8282</h2>${a("close","x","\u5173\u95ED\u5E2E\u52A9")}</div>
      <p>\u5728\u300C\u9009\u62E9\u89C6\u89D2\u300D\u91CC\u6253\u5F00\u4E00\u5904\u5B9E\u666F\u5BF9\u5E94\u7684\u6A21\u578B\u3002\u53EF\u8BD5\u8BD5\u8774\u8776\u6865 026\u3001\u56FE\u4E66\u9986\u7535\u5B50\u9605\u89C8 144\u3001\u6E38\u6CF3\u9986 202 \u548C\u68A6\u60F3\u5609\u56ED 351\u3002</p>
      <dl>
        <dt>\u73AF\u7ED5</dt><dd>\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\u3002\u628A\u6307\u9488\u79FB\u5230\u60F3\u770B\u7684\u5730\u65B9\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u53CC\u51FB\u62C9\u8FD1\u3002\u89E6\u5C4F\u53EF\u7528\u53CC\u6307\u7F29\u653E\u3001\u5E73\u79FB\u3002</dd>
        <dt>\u6B65\u884C</dt><dd>\u6309 G \u843D\u5230\u9644\u8FD1\u5730\u9762\u3002\u5168\u6821\u9E1F\u77B0\u4ECE\u5357\u95E8\u51FA\u53D1\uFF0C\u518D\u6309 G \u8FD4\u56DE\u3002WASD \u884C\u8D70\uFF0C\u62D6\u52A8\u8F6C\u5934\uFF0C\u6EDA\u8F6E\u53D8\u7126\u3002\u89E6\u5C4F\u53EF\u540C\u65F6\u62D6\u52A8\u5DE6\u4FA7\u6447\u6746\u548C\u53F3\u4FA7\u753B\u9762\u3002\u6309\u4F4F Shift \u52A0\u901F\uFF0CC \u6162\u884C\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u51FA\u73B0\u8FDB\u51FA\u63D0\u793A\u65F6\u6309\u56DE\u8F66\u5207\u6362\u3002\u8DDD\u79BB\u6309\u6A21\u578B\u6C34\u5E73\u4F4D\u79FB\u7D2F\u8BA1\uFF0C\u6362\u8D77\u70B9\u540E\u91CD\u65B0\u8BA1\u6570\u3002</dd>
        <dt>\u81EA\u7531</dt><dd>\u6309 F \u5207\u6362\u3002\u62D6\u52A8\u8F6C\u5934\uFF0C\u6EDA\u8F6E\u6539\u53D8\u89C6\u91CE\u3002W\u3001A\u3001S\u3001D \u79FB\u52A8\uFF0CQ \u964D\u4F4E\uFF0CE \u5347\u9AD8\u3002\u79FB\u52A8\u901F\u5EA6\u968F\u89C2\u5BDF\u8DDD\u79BB\u53D8\u5316\uFF0C\u4E0E\u73AF\u7ED5\u76F8\u540C\u3002\u6309\u4F4F C \u964D\u4E3A\u5341\u5206\u4E4B\u4E00\u901F\u5EA6\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u3002\u53EF\u7A7F\u8FC7\u5899\u4F53\u3002</dd>
        <dt>\u952E\u76D8</dt><dd>\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0CShift \u52A0\u65B9\u5411\u952E\u5E73\u79FB\uFF0C\u52A0\u51CF\u952E\u7F29\u653E\uFF0CEnter \u5BF9\u7126\u5230\u4E2D\u5FC3\u3002</dd>
        <dt>\u666F\u6DF1</dt><dd>\u6309 B \u518D\u70B9\u9009\u6A21\u578B\u8868\u9762\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3\u3002\u56FE\u5C42\u4E2D\u53EF\u8C03\u865A\u5316\u5F3A\u5EA6\uFF0C\u6309 B \u6062\u590D\u6E05\u6670\u3002\u79BB\u5F00\u6784\u56FE\u540E\u6682\u65F6\u505C\u7528\uFF0C\u5207\u6362\u89C6\u89D2\u65F6\u91CD\u7F6E\u3002</dd>
        <dt>\u5E38\u7528</dt><dd>\u6309 / \u67E5\u627E\u5730\u70B9\u548C\u673A\u4F4D\uFF0C\u7A7A\u683C\u9690\u85CF\u754C\u9762\uFF0CH \u5168\u5C4F\uFF0CHome \u56DE\u5230\u5168\u6821\u3002\u6309 Esc \u9000\u51FA\u5F53\u524D\u5DE5\u5177\u3002</dd>
        <dt>\u56FE\u5C42</dt><dd>\u70B9\u51FB\u53F3\u4E0A\u53E0\u5C42\u56FE\u6807\uFF0C\u53EF\u8C03\u9633\u5149\u65B9\u5411\u3001\u9690\u85CF\u6811\u6728\u3001\u6C34\u5E73\u5256\u5207\u6216\u6D4B\u91CF\u6A21\u578B\u3002\u9009\u4E2D\u4F53\u80B2\u4E2D\u5FC3\u8FD8\u80FD\u63A8\u5F00\u6CF3\u9986\u5C4B\u76D6\u3002</dd>
        <dt>\u7CBE\u7EC6\u67E5\u770B</dt><dd>\u4ECE\u9879\u76EE\u6587\u4EF6\u5939\u53CC\u51FB\u300C\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd\u300D\u3002\u9009\u597D\u89C6\u89D2\u540E\u70B9\u51FB\u300C\u7CBE\u7EC6\u67E5\u770B\u300D\uFF0C\u672C\u673A\u4F1A\u6309\u5F53\u524D\u6784\u56FE\u8BA1\u7B97\u6750\u8D28\u548C\u5149\u5F71\u3002\u518D\u6B21\u62D6\u52A8\u5373\u53EF\u7EE7\u7EED\u8F6C\u52A8\u3002</dd>
      </dl>
      <p>\u4E09\u7EF4\u6A21\u578B\u4F9D\u636E\u536B\u661F\u5F71\u50CF\u3001\u6821\u65B9\u8D44\u6599\u548C\u516C\u5F00\u7167\u7247\u91CD\u5EFA\uFF0C\u90E8\u5206\u9AD8\u5EA6\u3001\u7ACB\u9762\u4E0E\u5BA4\u5185\u5E03\u5C40\u542B\u63A8\u6D4B\u3002\u6BD4\u4F8B\u5C3A\u53D6\u81EA\u89C2\u5BDF\u4E2D\u5FC3\uFF0C\u5256\u5207\u9762\u672A\u5C01\u53E3\uFF0C\u6D4B\u91CF\u503C\u4EC5\u4F9B\u6D4F\u89C8\u3002</p>
    </dialog>
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function Au(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:l,focusCanvas:c,view:d}=e,p=location.hostname==="127.0.0.1"&&location.protocol==="http:",u=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),g=i.querySelector('[data-cmd="refine"]'),_=0,f=!1,m=!1,v="",w="",y=0,T=!1,M=()=>m||!h.hidden,x={"Content-Type":"application/json","X-Jiading-Viewer":"1"},b=async(I,S={})=>{let z=await fetch("frame/"+I,{method:"POST",cache:"no-store",headers:x,body:JSON.stringify(S)}),U=await z.json();if(!z.ok)throw Error(U.message||"\u8FDE\u63A5\u5931\u8D25");return U};async function O(){if(p){try{f=(await b("alive")).ready===!0}catch{f=!1}L()}}function L(){g.setAttribute("aria-pressed",String(!u.hidden)),i.classList.toggle("sp-detail",!u.hidden),i.classList.toggle("sp-rendering",m)}function A(){!p||T||(T=!0,O(),setInterval(O,13e3),b("recall").then(({camera:I})=>{I&&e.remember(I)}).catch(()=>{}),window.addEventListener("pagehide",()=>{f&&fetch("frame/bye",{method:"POST",headers:x,body:"{}",keepalive:!0}).catch(()=>{})}))}function R(){!m&&h.hidden||(++_,v&&m&&f&&b("cancel",{id:v}).catch(()=>{}),v="",m=!1,w="",u.style.opacity="1",u.hidden=!0,u.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),L())}function D(I){m&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=I,h.hidden=!1)}function P(){!p&&globalThis.CAMPUS?.files?l("\u5355\u6587\u4EF6\u6C99\u76D8","<p>\u4F60\u53EF\u4EE5\u81EA\u7531\u7F29\u653E\u3001\u6B65\u884C\u548C\u67E5\u770B\u5185\u5D4C\u56FE\u96C6\u3002\u82E5\u8981\u4ECE\u5F53\u524D\u89D2\u5EA6\u91CD\u65B0\u6E32\u67D3\u5149\u5F71\uFF0C\u8BF7\u5728\u914D\u6709 Blender \u7684\u5B8C\u6574\u9879\u76EE\u4E2D\u8FD0\u884C <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002</p>"):p?l("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):l("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let k=I=>new Promise(S=>setTimeout(S,I));async function V(){if(M()){R();return}if(p&&!f&&await O(),!f){P();return}let I=r().mode;if(I.cut<90||I.isolate||I.clay){l("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let S=++_;m=!0,y=performance.now(),L();try{if(await r().idle(),S!==_||!a())return;let z=r().frame();z.view=d(),D("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let U=await b("make",z);if(S!==_){b("cancel",{id:U.id}).catch(()=>{});return}v=U.id;for(let Y=0;Y<1200&&S===_;Y++){if(await k(Y<20?370:760),S!==_)return;let J=await b("state",{id:v});if(S!==_)return;if(J.phase==="failed")throw Error(J.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(J.phase==="canceled"){R();return}if(J.phase==="done"){if(w="frame/result/"+v+".jpg",u.src=w,await u.decode(),S!==_)return;m=!1,u.hidden=!1,L();let ie=((performance.now()-y)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${ie} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${w}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let X=Math.floor((performance.now()-y)/1e3);D(`${J.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${X} \u79D2`)}if(S===_)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(z){if(S!==_)return;R(),l("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(z.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function B(I){!w||m||(u.style.opacity=I?"0":"1")}i.addEventListener("click",I=>{let S=I.target.closest("button")?.dataset.r;S==="cancel"&&(R(),c()),S==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),V())}),h.addEventListener("pointerdown",I=>{let S=I.target.closest('[data-r="compare"]');S&&(S.setPointerCapture(I.pointerId),B(!0))});for(let I of["lostpointercapture","pointerup","pointercancel"])h.addEventListener(I,()=>B(!1),!0);window.addEventListener("blur",()=>B(!1));for(let I of["keydown","keyup"])h.addEventListener(I,S=>{!S.target.closest('[data-r="compare"]')||![" ","Enter"].includes(S.key)||(S.preventDefault(),B(I==="keydown"))});return{connect:A,open:V,showing:M,sync:L,discard:R,idle(){},host:p,async remember(I){if(p)return await b("bookmark",I)}}}var z0=i=>i*Math.PI/180,k0=(i=0,e=0,t=0)=>new K(i,e,t),Eu="Jiading.inspection.angle.2";var Vi=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),Ru=i=>String(i).padStart(3,"0"),cr=i=>i.toFixed(1).replace(/\.0$/,""),Xl=i=>i<.01?cr(i*1e3)+" \u6BEB\u7C73":i<1?cr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:l,local:c,mobile:d,short:p}=i,u=document.querySelector("#spacePage"),h=e.places,g=e.views,_=Object.values(h),f=H=>u.querySelector(H),m=H=>f('[data-cmd="'+H+'"]'),v=Tu(u,i),w=m("dof").querySelector(".ic"),y=f("#spScene"),T=f("#spPlace"),M=f("#spInfo"),x=f("#spStatus"),b=f("#spNames"),O=f("#spHint"),L=f("#spHelp"),A=f("#spSettings"),R=f("#spNote"),D=f("#spProgress"),P=f("#spPlane"),k=f("#spRoof"),V=f("#spTape"),B=f("#spNorth .ic"),I=yu(u,e,t,n,_e,he),S,z,U=0,Y="",J=0,X=!1,ie=!1,se="",pe=null,de=[],Ce,Ve,Ie="",Fe=null,Ze=()=>!!document.querySelector("dialog[open]"),Oe=()=>X&&S&&!Ze(),je=()=>y.focus({preventScroll:!0}),_t=I.inside,ct=vu(y,{local:c,limit:l,tip:O,P:h,isActive:Oe,engine:()=>S,choose:H=>h[H]&&(S.mode.walk||S.mode.inside||S.cursor.d<43?E(H):he(H)),place:he,home:Me,focus:ce,special:j,door:()=>Ye.door(),hover:()=>!se&&!pt.showing()&&!u.classList.contains("sp-clean"),contact(){A.hidden||G(!1),ct.resetHover(),$()}}),pt=Au(u,{ic:n,H:t,note:R,engine:()=>S,active:()=>X,notify:at,info:ht,focusCanvas:je,view:()=>J,onChange:ve,remember(H){Fe||(Fe=H),ve()}}),Ye=wu({panel:u,V:g,P:h,insideSet:_t,H:t,ic:n,engine:()=>S,active:Oe,focusCanvas:je,notify:at,announce:o,snapshot:()=>({...S.frame(),chosen:Y,current:J,cardHidden:M.hidden}),prepare:F,accept(H){Y=h[H.key]?H.key:"overview",J=+H.id||0,$(),Ee(),xe(),ve()},restore(H){if(!H){Me();return}F(),Y=H.chosen,J=H.current,S.style({...H.mode,hover:""}),S.fly(H.cursor,!0),xe(),ze(),H.cardHidden&&Ee(),ve(),je(),o("\u5DF2\u8FD4\u56DE\u6B65\u884C\u524D\u89C6\u89D2")}});function Rt(){ct.reset(),G(!1),Z(),$(),pt.discard(),Ye.cancel(),Ye.choose()}let wt=new Map;b.innerHTML=_.filter(H=>H.id!=="overview"&&H.tag).map(H=>`<button type="button" class="sp-label" data-place="${t(H.id)}" aria-label="${t(H.tag)}\uFF0C\u5B9A\u4F4D${t(H.name)}" tabindex="-1">${t(H.tag||p(H))}</button>`).join("");for(let H of b.children)wt.set(H.dataset.place,H);let Lt=[...wt].sort(([H],[ae])=>h[H].level-h[ae].level);function $(){clearTimeout(Ce),f("#spToast").hidden=!0}function at(H,ae=2580){$();let me=f("#spToast");me.textContent=H,me.hidden=!1,Ce=setTimeout($,ae)}function ht(H,ae){f("#spNoteTitle").textContent=H,f("#spMessage").innerHTML=ae,R.open||R.showModal()}function vt(H,ae,me,ke){clearTimeout(Ve),H>0?Ve=setTimeout(()=>{X&&(D.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",D.hidden=!1)},255):(D.hidden=!0,ke&&at("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function be(H,ae,me,ke,tt,He){let nt=2*Math.tan(z0(H.fov)*.5)*H.d/tt,rt=Math.atan2(Math.sin(H.az),Math.cos(H.az)*Math.sin(H.tilt))*180/Math.PI;Vi(m("top"),H.tilt>1.43),Vi(m("orbit"),!me.walk),Vi(m("walk"),me.walk&&!me.grounded),Vi(m("foot"),me.grounded),Ye.update(me,He.eye),B.style.transform=`rotate(${rt}deg)`;let Mt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(q=>q/nt<Math.min(116,ke*.23)).at(-1)||5e-5,ai=f("#spBar");ai.textContent=Mt<1?Xl(Mt):Mt+" \u7C73",ai.style.width=Mt/nt+"px";let gn=[me.walk,me.grounded,me.inside,H.d<66,ke<1060].join("/");if(Ie!==gn&&(Ie=gn,u.classList.toggle("sp-onfoot",me.grounded),f(".sp-touch").textContent=me.grounded?"\u5DE6\u624B\u79FB\u52A8\u3000\u53F3\u624B\u8F6C\u5934":"\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",f(".sp-desk").textContent=me.grounded?"WASD \u6B65\u884C\u3000Shift \u52A0\u901F\u3000G \u8FD4\u56DE":me.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":ke<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",u.classList.toggle("sp-closeup",me.walk||me.inside||H.d<66)),se&&W(ae,ke,tt),b.hidden=!me.names||me.inside||H.d<46||me.walk||me.isolate||me.cut<90||H.tilt<.233,b.hidden)return;let Un=[],xn=ke<753,Ss=xn?110:70;M.hidden||Un.push([0,tt-M.offsetHeight-(xn?110:72),M.offsetWidth+42,tt]),A.hidden||Un.push([ke-A.offsetWidth-42,0,ke,tt]);let bs=Math.max(xn?7:11,Math.min(24,Math.round(ke*tt/46700))),ws=0,C=(q,ne)=>{let Q=h[q],te=me.key===q;if(!te&&(ws>=bs||!Q.tag||Q.level>Math.min(3.5,Math.max(xn?1.13:.73,2300/H.d*(xn?.96:1.165))))){ne.hidden=!0;return}let[Te,Le,we]=Q.xy,Ae=k0(Te,Le,Math.max(2.4,we+2.5)).project(ae);if(Math.abs(Ae.z)>1||Math.abs(Ae.x)>1||Math.abs(Ae.y)>1){ne.hidden=!0;return}let Ne=.5*ke*(Ae.x+1),We=.5*tt*(1-Ae.y)-17,it=Math.max(28,ne.textContent.length*(xn?6.1:7.1)+13),Re=[Ne-it,We-18,Ne+it,We+21];if(Re[0]<6||Re[2]>ke-9||Re[1]<Ss||Re[3]>tt-(xn?92:68)||Re[2]>ke-69&&Re[3]>tt/2-163&&Re[1]<tt/2+164||Un.some(Ke=>!(Ke[0]>Re[2]+7||Ke[2]+7<Re[0]||Ke[1]>Re[3]+5||Ke[3]+5<Re[1]))){ne.hidden=!0;return}ws++,Un.push(Re),ne.style.left=Ne+"px",ne.style.top=We+"px",ne.classList.toggle("selected",te),ne.hidden=!1};wt.has(me.key)&&C(me.key,wt.get(me.key));for(let[q,ne]of Lt)q!==me.key&&C(q,ne)}let Tt={323:394,394:323,324:391,391:324,499:500,500:499};function De(){let H=Tt[J];if(!H)return;let ae=H===499||H===500,me=H===323||H===324||H===500;pt.discard(),Z(),J=H,S.style({era:me?ae?185:323:0,hover:""}),xe(),ze(),ve();let ke=m("year");if(ke&&ke.focus({preventScroll:!0}),ae)return at(me?"\u5DF2\u5207\u6362\u5230 I \u2665 AUTO \u65E7\u5B57\u724C":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684 I \u2665 CAEE \u5B57\u724C");at(me?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function ze(){let H=h[Y],ae=g[J];if(T.value=H?Y:"overview",M.hidden=S.mode.grounded||!ae&&(!H||Y==="overview"),u.classList.toggle("sp-active",!M.hidden),u.classList.toggle("sp-angle",!!ae),M.hidden){M.replaceChildren();return}let me=H?.views?.length?H.views:H?.near||[],ke=me.find(bs=>_t.has(bs)),tt=ae?.id||me[0],He={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",501:"\u6309\u7AE3\u5DE5\u7167\u7247\u53D6\u666F",502:"\u6309\u53C2\u89C2\u7167\u7247\u53D6\u666F",510:"\u5B9E\u8BAD\u5927\u5385\u63A8\u7ED8",514:"\u8BFE\u7A0B\u573A\u666F\u793A\u610F",515:"\u8BBE\u5907\u4F4D\u7F6E\u793A\u610F",185:"\u65E7\u5B57\u724C",479:"2021 \u5E74\u7167\u7247",480:"2017 \u5E74\u7167\u7247",482:"2023 \u5E74\u8F66\u5C55\u793A\u610F",499:"2026 \u5E74 5 \u6708",500:"\u65E7\u5B57\u724C\u540C\u4F4D\u63A8\u7ED8",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},nt=ae?Ru(ae.id)+"  \xB7  "+(ae.note||He[J]||(_t.has(J)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):H.reg?`${t(H.group)}${H.floor?"\u3000"+H.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",rt=tt?`<button class="sp-pic" data-sp-photo="${tt}" aria-label="\u67E5\u770B${t(g[tt].title)}\u7684\u6E32\u67D3\u56FE"><img src="${Hl(tt)}" alt="">${n("expand")}</button>`:"",ai=`<button data-cmd="angles">${(H?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,gn=ae?`<button data-cmd="outside">${Y==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:ke?`<button data-go-view="${ke}">\u8FDB\u5165\u5BA4\u5185</button>`:"",xn=J===499||J===500?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u9662\u540D\u4E0E\u8349\u576A\u5B57\u724C">\u5207\u6362\u81F3 ${J===499?"AUTO":"CAEE"}</button>`:Tt[J]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${J<390?"2026":"2025"}</button>`:Y==="26"&&[185,479,480,484].includes(J)?'<button data-go-view="499">\u5B57\u724C\u5BF9\u7167</button>':Y==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':gn,Ss='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';M.innerHTML=`${rt}<div class="sp-info-body"><span>${nt}</span><h2>${t(ae?.title||H.name)}</h2><div class="sp-jumps">${xn}${tt?ai:""}${!ae||!xn?Ss:""}</div></div>${v("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function F(){ct.reset(),G(!1),Z(),$(),u.classList.contains("sp-clean")&&ye(!1),pt.discard()}function E(H){Y=H,J=0,S.style({key:H,hover:""}),ze(),ve(),xe(),o("\u5DF2\u9009\u4E2D "+h[H].name)}let ee=()=>Ye.anchor?"w"+Ye.anchor:J?"v"+J:Y&&Y!=="overview"?Y:"";function xe(){let H=ee(),ae="#space"+(H?"/"+H:"");location.hash!==ae&&history.replaceState(null,"",ae)}function he(H,ae=!1,me=!0){S&&(h[H]||(H="overview"),F(),Y=H,J=0,S.locate(H==="overview"?"":H,h[H],ae),xe(),ze(),ve(),me&&je(),o(H==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[H].name))}function _e(H,ae=!0){let me=g[H];if(!me||!S)return;F(),J=+H,Y=me.site;let ke=_t.has(J),tt=I.blue.has(J);S.shoot(me,ke,!0),S.style({night:tt,clay:!1}),xe(),ze(),ve(),ae&&je(),o(Ru(H)+" "+me.title+(ke?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function Me(){S.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),he("overview")}function ce(H,ae){let me=S.focus(H,ae);if(!me){at("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}!S.mode.grounded&&h[me.key]&&Y!==me.key&&E(me.key),ve()}function le(H="top"){S&&($(),G(!1),ct.reset(),I.open(H,Y==="overview"?"":Y,J))}function ve(){let H=S.mode;u.dataset.look=H.night?"night":H.clay?"clay":H.gold?"gold":"sun",f("#spLighting").hidden=H.night||H.clay,f("#spSun").value=Math.round((450-H.sunAz)%360)%360,f("#spAltitude").value=Math.round(H.gold?H.lowEl:H.sunEl),ln(),u.querySelectorAll("[data-tone]").forEach(ae=>Vi(ae,ae.dataset.tone===u.dataset.look)),Vi(m("names"),H.names);for(let ae of A.querySelectorAll("[data-opt]")){let me=ae.dataset.opt;ae.checked=me==="slice"?H.cut<90:H[me],(me==="isolate"||me==="tint")&&(ae.disabled=!S.valid(H.key),ae.closest("label").title=ae.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}P.disabled=H.cut>=90,P.disabled||(P.value=H.cut),f("#spCutLevel").textContent=P.disabled?"\u672A\u5F00\u542F":cr(H.cut)+" \u7C73",k.value=Math.round(H.roof*100),f("#spRoofLevel").textContent=k.value+"%",f("#spArch").hidden=H.key!=="34",f("#spQuality").value=H.performance,f("#spLens").hidden=!H.focal,f("#spIris").value=H.strength,f("#spBlur").textContent=H.strength+"%",m("deep").disabled=!H.focal,m("dof").textContent=H.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",m("dof").prepend(w),m("open").disabled=!oe(),pt.sync()}function G(H){A.hidden=!H,m("settings").setAttribute("aria-expanded",String(!!H)),u.classList.toggle("sp-drawer",!!H),H&&(Z(),ve(),m("unsets").focus({preventScroll:!0})),S?.request()}function ue(H){if(H==="dof"&&(S.mode.clay||S.mode.cut<90)){G(!1),at("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}G(!1),se=H,de=[],V.hidden=!1,V.querySelector("span").textContent=H==="step"?"\u9009\u62E9\u8DEF\u9762\u6216\u5BA4\u5185\u5730\u677F\u4F5C\u4E3A\u6B65\u884C\u8D77\u70B9":H==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":H==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",u.classList.add("sp-picking"),pt.discard(),je(),S.request()}function N(){pe&&(pe=null,$())}function Z(){N(),se="",de=[],V.hidden=!0,u.classList.remove("sp-picking")}function j(H,ae){if(!se)return!1;if(N(),S.isBusy()){let me={w:y.clientWidth,h:y.clientHeight};return pe=me,at("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),S.idle().then(()=>{pe===me&&(N(),Oe()&&me.w===y.clientWidth&&me.h===y.clientHeight&&j(H,ae))}),!0}if(se==="dof"){let me=S.aperture(H,ae);return me?(Z(),ve(),at("\u7126\u5E73\u9762\u7EA6 "+(me<10?Xl(me):cr(me)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(at("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(se==="step"){let me=S.groundHit(H,ae);if(!me)return at("\u8BF7\u70B9\u9009\u5730\u9762"),!0;let{inside:ke,era:tt}=S.mode;return Z(),Ye.land({...me,id:0,az:S.cursor.az,tilt:0,inside:ke,era:tt,surface:!0,radius:1.6}),!0}if(se==="ground"){if(!S.ground(H,ae))return at("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;Z(),ve(),at("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let me=S.hit(H,ae);if(!me)return at("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;de.length>=2&&(de=[]),de.push(me.p.clone());let ke=V.querySelector("span");ke.textContent=de.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${Xl(de[0].distanceTo(de[1]))}`,S.request()}return!0}function W(H,ae,me){let ke=de.map(nt=>nt.clone().project(H)).map(nt=>Math.abs(nt.z)<1?[(nt.x+1)*.5*ae,(1-nt.y)*.5*me]:null),tt=V.querySelector("line"),He=V.querySelectorAll("circle");tt.style.display=ke.length===2&&ke.every(Boolean)?"":"none",He.forEach((nt,rt)=>{let Mt=ke[rt];nt.style.display=Mt?"":"none",Mt&&(nt.setAttribute("cx",Mt[0]),nt.setAttribute("cy",Mt[1]),tt.setAttribute("x"+(rt+1),Mt[0]),tt.setAttribute("y"+(rt+1),Mt[1]))})}function oe(){if(pt.host)return Fe;try{return Fe||JSON.parse(localStorage.getItem(Eu)||"null")}catch{return Fe}}async function fe(){let{cursor:H,mode:ae}=S.frame();Fe={cursor:H,mode:ae,chosen:Y,current:J},G(!1),je();try{pt.host?(await pt.remember(Fe),at("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(Eu,JSON.stringify(Fe)),at("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{at("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}ve()}function re(){let H=oe();if(!H)return;let{cursor:ae,mode:me}=H;if(!ae||!me||["x","y","z","d","fov","az","tilt"].some(rt=>!Number.isFinite(ae[rt]))||ae.d<.073||ae.d>13e3||Math.abs(ae.x)>12e3||Math.abs(ae.y)>12e3){at("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}let ke=h[H.chosen]?H.chosen:"overview",tt=g[+H.current]?+H.current:0,He={grounded:!1};for(let rt of Object.keys(S.mode))typeof me[rt]==typeof S.mode[rt]&&(He[rt]=me[rt]);for(let[rt,Mt]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite(He[rt])||He[rt]<3||He[rt]>87)&&(He[rt]=g[tt]?.sun?.[rt==="sunEl"?2:3]??Mt);let nt={};for(let rt of["x","y","z","az","tilt","d","fov"])nt[rt]=ae[rt];for(let rt of["roll","sx","sy","clip"])nt[rt]=Number.isFinite(ae[rt])?ae[rt]:0;if(nt.ortho=ae.ortho===!0,He.grounded&&He.walk&&!nt.ortho){Ye.land({id:tt,key:ke==="overview"?"":ke,inside:!!He.inside,era:He.era,eye:S.eyeOf(nt),az:nt.az,tilt:nt.tilt,fov:nt.fov,radius:0,options:He,surface:!0,restore:!0,cursor:nt});return}F(),Y=ke,J=tt,Ye.forget(),He.grounded=!1,S.style({...He,hover:""}),S.fly(nt,!0),xe(),ze(),ve(),je()}function ye(H){G(!1),Z(),$(),u.classList.toggle("sp-clean",H),document.body.classList.toggle("canvas-only",H),f("#spUnhide").hidden=!H,H&&ct.resetHover(),S?.request(),je()}function Se(H){u.classList.toggle("sp-wide",H);let ae=m("full");ae.innerHTML=n(H?"exit":"expand"),ae.title=H?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",ae.setAttribute("aria-label",ae.title),Vi(ae,H),S?.resize()}document.addEventListener("fullscreenchange",()=>Se(document.fullscreenElement===u));async function ge(){if(document.fullscreenElement===u||u.classList.contains("sp-wide")){if(document.fullscreenElement===u)try{await document.exitFullscreen()}catch{}Se(!1)}else try{await u.requestFullscreen({navigationUI:"hide"})}catch{Se(!0)}je()}function Ee(){M.hidden=!0,u.classList.remove("sp-active"),T.value=h[Y]?Y:"overview",S.style({hover:"",tint:!1}),je()}function Be(H){ct.reset(),Ye.forget(),S.walk(H),xe(),ve(),je(),at(H?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}T.addEventListener("change",()=>he(T.value)),A.addEventListener("change",H=>{let ae=H.target,me=ae.dataset.opt;if(me==="slice"){let ke=h[Y]?.xy?.[2]||32;S.style({cut:ae.checked?l(+(ke*.61).toFixed(1),1,78):165}),ve()}else me&&(S.style({[me]:ae.checked}),ve());ae===f("#spQuality")&&S.style({performance:ae.value})});function yt(){Z(),S.style({focal:!1}),ve(),G(!1),je(),at("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}f("#spIris").addEventListener("input",H=>{let ae=+H.target.value;S.style({strength:ae}),f("#spBlur").textContent=ae+"%",S.request(!0)});function ln(){let H=+f("#spSun").value,ae=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(H/45)%8]+" "+H+"\xB0";f("#spBearing").textContent=ae,f("#spSun").setAttribute("aria-valuetext",ae);let me=f("#spAltitude"),ke=me.value+"\xB0";f("#spElevation").textContent=ke,me.setAttribute("aria-valuetext",ke)}f("#spAltitude").addEventListener("input",H=>{S.style({[S.mode.gold?"lowEl":"sunEl"]:+H.target.value}),ln()}),f("#spSun").addEventListener("input",H=>{let ae=90-+H.target.value;S.style({sunAz:ae<-180?ae+360:ae}),ln()}),P.addEventListener("input",()=>{S.style({cut:+P.value}),f("#spCutLevel").textContent=cr(+P.value)+" \u7C73",S.request(!0)}),k.addEventListener("input",()=>{S.style({roof:+k.value/100}),f("#spRoofLevel").textContent=k.value+"%",S.request(!0)}),u.addEventListener("click",H=>{let ae=H.target.closest("button");if(!ae||ae.closest("#spViews"))return;let{cmd:me,tone:ke,place:tt,spPhoto:He,goView:nt}=ae.dataset;if(me==="cancelStarts"){Ye.dialog.close();return}if(ae.dataset.start){Ye.dialog.close(),Ye.start(+ae.dataset.start);return}if(me==="help"){ct.reset(),L.showModal();return}if(me==="close"){L.close();return}if(me==="dismiss"){R.close();return}if(S){if(tt){he(tt);return}if(nt){_e(+nt);return}if(He){a(+He,h[Y]?.views.length?"views":"near",Y);return}if(ke){S.style({night:ke==="night",clay:ke==="clay",gold:ke==="gold"}),ve();return}switch(me){case"map":r(Y,!0);break;case"deselect":Ee();break;case"north":S.mode.grounded?S.aimAt(0):S.fly({az:0});break;case"top":S.mode.walk&&Be(!1),S.fly({tilt:S.cursor.tilt>1.43?.847:1.568});break;case"plus":S.zoom(.737);break;case"minus":S.zoom(1.357);break;case"reset":Me();break;case"names":S.style({names:!S.mode.names}),ve();break;case"angles":le("site");break;case"outside":he(Y);break;case"year":De();break;case"foot":Ye.toggle();break;case"starts":Rt();break;case"door":Ye.door();break;case"step":Ye.dialog.close(),ue(me);break;case"walk":Be(!0);break;case"orbit":S.mode.walk?Be(!1):je();break;case"settings":G(A.hidden);break;case"unsets":G(!1),m("settings").focus();break;case"ground":case"tape":case"dof":ue(me);break;case"deep":yt();break;case"undo":Z();break;case"save":fe();break;case"open":re();break;case"browse":le("search");break;case"hide":case"show":ye(me==="hide");break;case"full":ge();break;case"refine":pt.open();break}}}),document.addEventListener("keydown",H=>{if(!Oe()||H.isComposing||H.ctrlKey||H.metaKey||H.altKey||H.defaultPrevented)return;let ae=H.key.toLowerCase();if(ae==="escape")if(!A.hidden)G(!1),m("settings").focus();else if(se)Z();else if(u.classList.contains("sp-clean"))ye(!1);else if(pt.showing())pt.discard();else if(S.mode.grounded)Ye.exit();else if(u.classList.contains("sp-wide"))ge();else if(!M.hidden)Ee();else if(S.mode.walk)Be(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(H.target.tagName))return;if(ae==="/")le("search");else if(ae==="?")L.showModal();else if(ae==="f"&&!H.repeat)Be(S.mode.grounded||!S.mode.walk);else if(ae==="g"&&!H.repeat)Ye.toggle();else if(ae==="r"&&!H.repeat)Rt();else if(ae==="b"&&!H.repeat)se==="dof"?Z():S.mode.focal?yt():(u.classList.contains("sp-clean")&&ye(!1),ue("dof"));else if(ae==="h"&&!H.repeat)ge();else if(ae==="home")Me();else if(ae===" "&&!H.repeat&&!H.target.closest("a,button"))ye(!u.classList.contains("sp-clean"));else return}H.preventDefault()});for(let H of[L,R,Ye.dialog])H.addEventListener("click",ae=>{if(ae.target!==H)return;let me=H.getBoundingClientRect();(ae.clientX<me.left||ae.clientX>me.right||ae.clientY<me.top||ae.clientY>me.bottom)&&H.close()});function Vt(H){x.hidden=!1,x.innerHTML=`<p>${t(H)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,u.classList.add("sp-fail")}y.addEventListener("webglcontextlost",H=>{H.preventDefault(),x.hidden=!1,x.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),y.addEventListener("webglcontextrestored",()=>{x.hidden=!0});async function Nn(){if(!window.WebGL2RenderingContext){Vt("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let H=new io,ae=await H.start();S=xu(y,H,ae,{display(...me){be(...me),ie||(ie=!0,x.hidden=!0,u.dataset.loaded="yes")},packet:vt,before:ct.step,changing(){N(),pt.discard()},settled:pt.idle}),ve(),pt.connect()}catch(H){console.warn("\u4E09\u7EF4\u6C99\u76D8",H),Vt(/webgl/i.test(H.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":window.CAMPUS?.files?"\u4E09\u7EF4\u6570\u636E\u672A\u80FD\u8F7D\u5165\u3002\u8BF7\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u91CD\u65B0\u6253\u5F00\u8FD9\u4E2A\u6587\u4EF6\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(H){let ae=++U,me=X;if(X=!0,z||(z=Nn()),await z,!(!X||ae!==U||!S)){if(S.enable(!0),H==="browse"){!me&&J===0&&!Y&&he("overview",!0,!1),xe(),le();return}I.el.open&&I.close(),Ye.dialog.close(),/^w\d+$/.test(H)&&Ye.has(+H.slice(1))?(me||he("overview",!0,!1),await Ye.start(+H.slice(1))):/^v\d+$/.test(H)&&g[H.slice(1)]?_e(+H.slice(1),me):he(H,!0,me)}},leave(){X=!1,ct.reset(),Tn(),pt.discard(),Ye.cancel(),Ye.dialog.close(),L.close(),R.close(),I.close(),Z(),G(!1),document.fullscreenElement===u&&document.exitFullscreen().catch(()=>{}),Se(!1),S?.enable(!1)}};function Tn(){u.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),f("#spUnhide").hidden=!0,clearTimeout(Ve),D.hidden=!0,$()}};})();
