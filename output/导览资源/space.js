(()=>{var _c=0,zo=1,Mc=2;var Zs=1,Sc=2,us=3,_i=0,rn=1,Xt=2,ni=0,ds=1,Js=2,ko=3,Vo=4,bc=5;var Li=100,wc=101,Tc=102,Ac=103,Ec=104,Rc=200,Cc=201,Pc=202,Ic=203,Go=204,Ho=205,Lc=206,Dc=207,Nc=208,Uc=209,Fc=210,Oc=211,Bc=212,zc=213,kc=214,Fr=0,Or=1,Br=2,is=3,zr=4,kr=5,Vr=6,Gr=7,Wo=0,Vc=1,Gc=2,Vn=0,Xo=1,qo=2,Yo=3,$o=4,Zo=5,Jo=6,Ko=7;var jo=300,Di=301,fs=302,ua=303,da=304,fi=1e3,yn=1001,Hr=1002,xt=1003,Hc=1004;var Ks=1005;var bt=1006,fa=1007;var an=1008;var mn=1009,Qo=1010,el=1011,ps=1012,pa=1013,qt=1014,Sn=1015,In=1016,ma=1017,ga=1018,Ni=1020,tl=35902,nl=35899,il=1021,sl=1022,on=1023,jn=1026,ii=1027,Ln=1028,xa=1029,Mi=1030,va=1031;var ya=1033,js=33776,Qs=33777,er=33778,tr=33779,_a=35840,Ma=35841,Sa=35842,ba=35843,wa=36196,Ta=37492,Aa=37496,Ea=37488,Ra=37489,nr=37490,Ca=37491,Pa=37808,Ia=37809,La=37810,Da=37811,Na=37812,Ua=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,ka=37818,Va=37819,Ga=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,Ya=36283,$a=36284,ir=36285,Za=36286;var Ns=2300,Wr=2301,Nr=2302,Io=2303,Lo=2400,Do=2401,No=2402;var Wc=3200;var rl=0,Xc=1,si="",nn="srgb",Us="srgb-linear",Fs="linear",gt="srgb";var Ur=7680;var qc=519,Yc=512,$c=513,Zc=514,al=515,Jc=516,Kc=517,ol=518,ll=519,jc=35044,cl=35048;var hl="300 es",_n=2e3,Os=2001;function Ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qc(){let i=Bs("canvas");return i.style.display="block",i}var ql={},ss=null;function ul(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function eh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=eh(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=eh(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in ql||(ql[e]=!0,Ge(...i))}function th(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nh={[Fr]:Fr,[Br]:Vr,[zr]:zr,[is]:kr,[Or]:Or,[Vr]:Br,[Gr]:Gr,[kr]:is},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,Ls=Math.PI/180,rs=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function dl(i,e){return(i%e+e)%e}function Pu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Iu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function Lu(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function Du(i,e=1){return e-Math.abs(dl(i,e*2)-e)}function Nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ou(i,e){return i+Math.random()*(e-i)}function Bu(i){return i*(.5-Math.random())}function zu(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ku(i){return i*Ls}function Vu(i){return i*rs}function Gu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),m=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*m,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*m,o*c);break;case"ZXZ":i.set(l*m,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*h,o*c);break;case"YXY":i.set(l*h,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*h,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ih(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sh(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gs={DEG2RAD:Ls,RAD2DEG:rs,generateUUID:ms,clamp:lt,euclideanModulo:dl,mapLinear:Pu,inverseLerp:Iu,lerp:Ds,damp:Lu,pingpong:Du,smoothstep:Nu,smootherstep:Uu,randInt:Fu,randFloat:Ou,randFloatSpread:Bu,seededRandom:zu,degToRad:ku,radToDeg:Vu,isPowerOfTwo:Gu,ceilPowerOfTwo:Hu,floorPowerOfTwo:fl,setQuaternionFromProperEuler:Wu,normalize:sh,denormalize:ih},Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],d=r[a+0],h=r[a+1],p=r[a+2],y=r[a+3];if(m!==y||l!==d||c!==h||u!==p){let f=l*d+c*h+u*p+m*y;f<0&&(d=-d,h=-h,p=-p,y=-y,f=-f);let g=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,m=m*g+y*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,m=m*g+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=_,c*=_,u*=_,m*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=o*p+u*m+l*h-c*d,e[t+1]=l*p+u*d+c*m-o*h,e[t+2]=c*p+u*h+o*d-l*m,e[t+3]=u*p-o*m-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),d=l(n/2),h=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*m+c*h*p,this._y=c*h*m-d*u*p,this._z=c*u*p+d*h*m,this._w=c*u*m-d*h*p;break;case"YXZ":this._x=d*u*m+c*h*p,this._y=c*h*m-d*u*p,this._z=c*u*p-d*h*m,this._w=c*u*m+d*h*p;break;case"ZXY":this._x=d*u*m-c*h*p,this._y=c*h*m+d*u*p,this._z=c*u*p+d*h*m,this._w=c*u*m-d*h*p;break;case"ZYX":this._x=d*u*m-c*h*p,this._y=c*h*m+d*u*p,this._z=c*u*p-d*h*m,this._w=c*u*m+d*h*p;break;case"YZX":this._x=d*u*m+c*h*p,this._y=c*h*m+d*u*p,this._z=c*u*p-d*h*m,this._w=c*u*m-d*h*p;break;case"XZY":this._x=d*u*m-c*h*p,this._y=c*h*m-d*u*p,this._z=c*u*p+d*h*m,this._w=c*u*m+d*h*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],d=n+o+m;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>m){let h=2*Math.sqrt(1+n-o-m);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>m){let h=2*Math.sqrt(1+o-n-m);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+m-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($l.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new K,$l=new zn,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],d=n[2],h=n[5],p=n[8],y=s[0],f=s[3],g=s[6],_=s[1],S=s[4],v=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*A,r[3]=a*f+o*S+l*w,r[6]=a*g+o*v+l*x,r[1]=c*y+u*_+m*A,r[4]=c*f+u*S+m*w,r[7]=c*g+u*v+m*x,r[2]=d*y+h*_+p*A,r[5]=d*f+h*S+p*w,r[8]=d*g+h*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,d=o*l-u*r,h=c*r-a*l,p=t*m+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=m*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=h*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fo.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fo=new qe,Zl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ot=Xu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,Xr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Bs("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Yu=0,mo=new K,cn=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=bt,a=an,o=on,l=mn,c=i.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ms(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=jo;cn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],d=l[1],h=l[5],p=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(m-y)<.01&&Math.abs(p-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+y)<.1&&Math.abs(p+f)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(h+1)/2,A=(g+1)/2,w=(u+d)/4,x=(m+y)/4,b=(p+f)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((f-p)*(f-p)+(m-y)*(m-y)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(f-p)/_,this.y=(m-y)/_,this.z=(d-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new as(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kn=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,m,d,h,p,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,m,d,h,p,y,f)}set(e,t,n,s,r,a,o,l,c,u,m,d,h,p,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=d,g[3]=h,g[7]=p,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*m,p=o*u,y=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=h+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*m,p=c*u,y=c*m;t[0]=d+y*o,t[4]=p*o-h,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=h*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*m,p=c*u,y=c*m;t[0]=d-y*o,t[4]=-a*m,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*m,p=o*u,y=o*m;t[0]=l*u,t[4]=p*c-h,t[8]=d*c+y,t[1]=l*m,t[5]=y*c+d,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-d*m,t[8]=p*m+h,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*m+p,t[10]=d-y*m}else if(e.order==="XZY"){let d=a*l,h=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=d*m+y,t[5]=a*u,t[9]=h*m-p,t[2]=p*m-h,t[6]=o*u,t[10]=y*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($u,e,Zu)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),ur.crossVectors(hn,li),s[0]=li.x,s[4]=ur.x,s[8]=hn.x,s[1]=li.y,s[5]=ur.y,s[9]=hn.y,s[2]=li.z,s[6]=ur.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],d=n[9],h=n[13],p=n[2],y=n[6],f=n[10],g=n[14],_=n[3],S=n[7],v=n[11],A=n[15],w=s[0],x=s[4],b=s[8],O=s[12],L=s[1],T=s[5],R=s[9],D=s[13],P=s[2],k=s[6],V=s[10],B=s[14],I=s[3],M=s[7],z=s[11],U=s[15];return r[0]=a*w+o*L+l*P+c*I,r[4]=a*x+o*T+l*k+c*M,r[8]=a*b+o*R+l*V+c*z,r[12]=a*O+o*D+l*B+c*U,r[1]=u*w+m*L+d*P+h*I,r[5]=u*x+m*T+d*k+h*M,r[9]=u*b+m*R+d*V+h*z,r[13]=u*O+m*D+d*B+h*U,r[2]=p*w+y*L+f*P+g*I,r[6]=p*x+y*T+f*k+g*M,r[10]=p*b+y*R+f*V+g*z,r[14]=p*O+y*D+f*B+g*U,r[3]=_*w+S*L+v*P+A*I,r[7]=_*x+S*T+v*k+A*M,r[11]=_*b+S*R+v*V+A*z,r[15]=_*O+S*D+v*B+A*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],d=e[10],h=e[14],p=e[3],y=e[7],f=e[11],g=e[15],_=l*h-c*d,S=o*h-c*m,v=o*d-l*m,A=a*h-c*u,w=a*d-l*u,x=a*m-o*u;return t*(y*_-f*S+g*v)-n*(p*_-f*A+g*w)+s*(p*S-y*A+g*x)-r*(p*v-y*w+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],d=e[10],h=e[11],p=e[12],y=e[13],f=e[14],g=e[15],_=t*o-n*a,S=t*l-s*a,v=t*c-r*a,A=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=u*y-m*p,O=u*f-d*p,L=u*g-h*p,T=m*f-d*y,R=m*g-h*y,D=d*g-h*f,P=_*D-S*R+v*T+A*L-w*O+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*D-l*R+c*T)*k,e[1]=(s*R-n*D-r*T)*k,e[2]=(y*x-f*w+g*A)*k,e[3]=(d*w-m*x-h*A)*k,e[4]=(l*L-a*D-c*O)*k,e[5]=(t*D-s*L+r*O)*k,e[6]=(f*v-p*x-g*S)*k,e[7]=(u*x-d*v+h*S)*k,e[8]=(a*R-o*L+c*b)*k,e[9]=(n*L-t*R-r*b)*k,e[10]=(p*w-y*v+g*_)*k,e[11]=(m*v-u*w-h*_)*k,e[12]=(o*O-a*T-l*b)*k,e[13]=(t*T-n*O+s*b)*k,e[14]=(y*S-p*A-f*_)*k,e[15]=(u*A-m*S+d*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,d=r*c,h=r*u,p=r*m,y=a*u,f=a*m,g=o*m,_=l*c,S=l*u,v=l*m,A=n.x,w=n.y,x=n.z;return s[0]=(1-(y+g))*A,s[1]=(h+v)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(h-v)*w,s[5]=(1-(d+g))*w,s[6]=(f+_)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(f-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),l=Hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,u=1/o,m=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=m,En.elements[9]*=m,En.elements[10]*=m,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===_n)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Os)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===_n)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Os)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new K,En=new $e,$u=new K(0,0,0),Zu=new K(1,1,1),li=new K,ur=new K,hn=new K,Kl=new $e,jl=new zn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ju=0,Ql=new K,Wi=new zn,qn=new $e,dr=new K,Ts=new K,Ku=new K,ju=new zn,ec=new K(1,0,0),tc=new K(0,1,0),nc=new K(0,0,1),ic={type:"added"},Qu={type:"removed"},Xi={type:"childadded",child:null},go={type:"childremoved",child:null},fn=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new pi,n=new zn,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ts,dr,this.up):qn.lookAt(dr,Ts,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(qn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new K(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=u.position.distanceTo(m.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},fr={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=dl(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xo(a,r,e+1/3),this.g=xo(a,r,e),this.b=xo(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ot.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=nn){ot.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(fr);let n=Ds(ci.h,fr.h,t),s=Ds(ci.s,fr.s,t),r=Ds(ci.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Qe;Qe.NAMES=rh;var Qn=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new K,Yn=new K,vo=new K,$n=new K,qi=new K,Yi=new K,sc=new K,yo=new K,_o=new K,Mo=new K,So=new ft,bo=new ft,wo=new ft,On=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Yn.subVectors(n,t),vo.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Yn),l=Rn.dot(vo),c=Yn.dot(Yn),u=Yn.dot(vo),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,h=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return So.setScalar(0),bo.setScalar(0),wo.setScalar(0),So.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(bo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Yn.subVectors(e,t),Rn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),yo.subVectors(e,n);let l=qi.dot(yo),c=Yi.dot(yo);if(l<=0&&c<=0)return t.copy(n);_o.subVectors(e,s);let u=qi.dot(_o),m=Yi.dot(_o);if(u>=0&&m<=u)return t.copy(s);let d=l*m-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(qi,a);Mo.subVectors(e,r);let h=qi.dot(Mo),p=Yi.dot(Mo);if(p>=0&&h<=p)return t.copy(r);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yi,o);let f=u*p-h*m;if(f<=0&&m-u>=0&&h-p>=0)return sc.subVectors(r,s),o=(m-u)/(m-u+(h-p)),t.copy(s).addScaledVector(sc,o);let g=1/(f+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$t=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),mr.subVectors(this.max,As),$i.subVectors(e.a,As),Zi.subVectors(e.b,As),Ji.subVectors(e.c,As),hi.subVectors(Zi,$i),ui.subVectors(Ji,Zi),Ti.subVectors($i,Ji);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ti.z,Ti.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ti.z,0,-Ti.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ti.y,Ti.x,0];return!To(t,$i,Zi,Ji,mr)||(t=[1,0,0,0,1,0,0,0,1],!To(t,$i,Zi,Ji,mr))?!1:(gr.crossVectors(hi,ui),t=[gr.x,gr.y,gr.z],To(t,$i,Zi,Ji,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new K,new K,new K,new K,new K,new K,new K,new K],Cn=new K,pr=new $t,$i=new K,Zi=new K,Ji=new K,hi=new K,ui=new K,Ti=new K,As=new K,mr=new K,gr=new K,Ai=new K;function To(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ut=new K,xr=new Je,td=0,Ht=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.array)}};var zs=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=new $t,Es=new K,Ao=new K,Mn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ao)),this.expandByPoint(Es.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},id=0,vn=new $e,Eo=new fn,Ki=new K,un=new $t,Rs=new $t,Gt=new K,sn=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(un.min,Rs.min),un.expandByPoint(Gt),Gt.addVectors(un.max,Rs.max),un.expandByPoint(Gt)):(un.expandByPoint(Rs.min),un.expandByPoint(Rs.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gt.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(e,c),Gt.add(Ki)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new K,l[O]=new K;let u=new K,m=new K,d=new K,h=new Je,p=new Je,y=new Je,f=new K,g=new K;function _(O,L,T){c[O]=c[L]=c[T]=1,u.fromBufferAttribute(n,O),m.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),h.fromBufferAttribute(r,O),p.fromBufferAttribute(r,L),y.fromBufferAttribute(r,T),m.sub(u),d.sub(u),p.sub(h),y.sub(h);let R=1/(p.x*y.y-y.x*p.y);isFinite(R)&&(f.copy(m).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(m,-y.x).multiplyScalar(R),o[O].add(f),o[L].add(f),o[T].add(f),l[O].add(g),l[L].add(g),l[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let O=0,L=S.length;O<L;++O){let T=S[O],R=T.start,D=T.count;for(let P=R,k=R+D;P<k;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new K,A=new K,w=new K,x=new K;function b(O){w.fromBufferAttribute(s,O),x.copy(w);let L=o[O];v.copy(L),v.sub(w.multiplyScalar(w.dot(L))).normalize(),A.crossVectors(x,L);let R=A.dot(l[O])<0?-1:1;a.setXYZW(O,v.x,v.y,v.z,R)}for(let O=0,L=n.count;O<L;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,m=new K;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,m=o.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new Ht(d,u,m)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,d=c.length;m<d;m++){let h=c[m];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let d=0,h=m.length;d<h;d++)u.push(m[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new K,sd=new K,rd=new qe,dn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ro.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ad=0,mi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ds,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Ho,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new K,Co=new K,vr=new K,yr=new K,gi=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Co.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Co);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=yr.dot(this.direction),l=-yr.dot(vr),c=yr.lengthSq(),u=Math.abs(1-a*a),m,d,h,p;if(u>0)if(m=a*l-o,d=a*o-l,p=r*u,m>=0)if(d>=-p)if(d<=p){let y=1/u;m*=y,d*=y,h=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;else d<=-p?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),h=-m*m+d*(d+2*l)+c):d<=p?(m=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),h=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Co).addScaledVector(vr,d),h}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,d=e.y-a.y,h=e.z-a.z,p=t.x-a.x,y=t.y-a.y,f=t.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,v=Math.abs(l),A=Math.abs(c),w=Math.abs(u),x,b,O,L,T,R,D,P,k,V,B,I;if(v>=A&&v>=w?(O=l,R=m,k=p,I=g,l>=0?(x=c,b=u,L=d,T=h,D=y,P=f,V=_,B=S):(x=u,b=c,L=h,T=d,D=f,P=y,V=S,B=_)):A>=w?(O=c,R=d,k=y,I=_,c>=0?(x=u,b=l,L=h,T=m,D=f,P=p,V=S,B=g):(x=l,b=u,L=m,T=h,D=p,P=f,V=g,B=S)):(O=u,R=h,k=f,I=S,u>=0?(x=l,b=c,L=m,T=d,D=p,P=y,V=g,B=_):(x=c,b=l,L=d,T=m,D=y,P=p,V=_,B=g)),O===0)return null;let M=x/O,z=b/O,U=1/O,Y=L-M*R,J=T-z*R,q=D-M*k,ie=P-z*k,ae=V-M*I,me=B-z*I,de=ae*ie-me*q,Ce=Y*me-J*ae,Ve=q*J-ie*Y;if(s){if(de<0||Ce<0||Ve<0)return null}else if((de<0||Ce<0||Ve<0)&&(de>0||Ce>0||Ve>0))return null;let Ie=de+Ce+Ve;if(Ie===0)return null;let Fe=U*(de*R+Ce*k+Ve*I);return(Ie>0?Fe<0:Fe>0)?null:this.at(Fe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$r=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new $e,Ei=new gi,_r=new Mn,ac=new K,Mr=new K,Sr=new K,br=new K,Po=new K,wr=new K,oc=new K,Tr=new K,Wt=class extends fn{constructor(e=new sn,t=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],m=r[l];u!==0&&(Po.fromBufferAttribute(m,e),a?wr.addScaledVector(Po,u):wr.addScaledVector(Po.sub(t),u))}t.add(wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(_r.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(_r,ac)===null||Ei.origin.distanceToSquared(ac)>(e.far-e.near)**2))&&(rc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let f=d[p],g=a[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let v=_,A=S;v<A;v+=3){let w=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);s=Ar(this,g,e,n,c,u,m,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let f=p,g=y;f<g;f+=3){let _=o.getX(f),S=o.getX(f+1),v=o.getX(f+2);s=Ar(this,a,e,n,c,u,m,_,S,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let f=d[p],g=a[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let v=_,A=S;v<A;v+=3){let w=v,x=v+1,b=v+2;s=Ar(this,g,e,n,c,u,m,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let f=p,g=y;f<g;f+=3){let _=f,S=f+1,v=f+2;s=Ar(this,a,e,n,c,u,m,_,S,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function od(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tr);return c<t.near||c>t.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,br);let u=od(i,e,t,n,Mr,Sr,br,oc);if(u){let m=new K;On.getBarycoord(oc,Mr,Sr,br,m),s&&(u.uv=On.getInterpolatedAttribute(s,o,l,c,m,new Je)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,m,new Je)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,m,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};On.getNormal(Mr,Sr,br,d.normal),u.face=d,u.barycoord=m}return u}var Pi=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xt,u=xt,m,d){super(null,a,o,l,c,u,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new $e,lc=new $e,Er=[],cc=new $t,ld=new $e,Cs=new Wt,Ps=new Mn,Ii=class extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),cc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ps.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),lc.multiplyMatrices(n,ji),Cs.matrixWorld=lc,Cs.raycast(e,Er);for(let a=0,o=Er.length;a<o;a++){let l=Er[a];l.instanceId=r,l.object=this,t.push(l)}Er.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,Ln,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Mn,cd=new Je(.5,.5),Rr=new K,ei=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],d=r[6],h=r[7],p=r[8],y=r[9],f=r[10],g=r[11],_=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,h-u,g-p,A-_).normalize(),s[1].setComponents(c+a,h+u,g+p,A+_).normalize(),s[2].setComponents(c+o,h+m,g+y,A+S).normalize(),s[3].setComponents(c-o,h-m,g-y,A-S).normalize(),n)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,h-d,g-f,A-v).normalize();else if(s[4].setComponents(c-l,h-d,g-f,A-v).normalize(),t===_n)s[5].setComponents(c+l,h+d,g+f,A+v).normalize();else if(t===Os)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=cd.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hc=new $e,Zr=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(hc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uc=new $e,Uo=new gi,Cr=new Mn,Pr=new K,Gs=class extends fn{constructor(e=new sn,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;uc.copy(s).invert(),Uo.copy(e.ray).applyMatrix4(uc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=d,y=h;p<y;p++){let f=c.getX(p);Pr.fromBufferAttribute(m,f),dc(Pr,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(m.count,a.start+a.count);for(let p=d,y=h;p<y;p++)Pr.fromBufferAttribute(m,p),dc(Pr,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dc(i,e,t,n,s,r,a){let o=Uo.distanceSqToPoint(i);if(o<t){let l=new K;Uo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Hs=class extends cn{constructor(e=[],t=Di,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qt=class extends cn{constructor(e,t,n=qt,s,r,a,o=xt,l=xt,c,u=jn,m=1){if(u!==jn&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Qt{constructor(e,t=qt,n=Di,s,r,a=xt,o=xt,l,c=jn){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cs=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],d=0,h=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(m,2));function p(y,f,g,_,S,v,A,w,x,b,O){let L=v/x,T=A/b,R=v/2,D=A/2,P=w/2,k=x+1,V=b+1,B=0,I=0,M=new K;for(let z=0;z<V;z++){let U=z*T-D;for(let Y=0;Y<k;Y++){let J=Y*L-R;M[y]=J*_,M[f]=U*S,M[g]=P,c.push(M.x,M.y,M.z),M[y]=0,M[f]=0,M[g]=w>0?1:-1,u.push(M.x,M.y,M.z),m.push(Y/x),m.push(1-z/b),B+=1}}for(let z=0;z<b;z++)for(let U=0;U<x;U++){let Y=d+U+k*z,J=d+U+k*(z+1),q=d+(U+1)+k*(z+1),ie=d+(U+1)+k*z;l.push(Y,J,ie),l.push(J,q,ie),I+=6}o.addGroup(h,I,O),h+=I,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ti=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=e/o,d=t/l,h=[],p=[],y=[],f=[];for(let g=0;g<u;g++){let _=g*d-a;for(let S=0;S<c;S++){let v=S*m-r;p.push(v,-_,0),y.push(0,0,1),f.push(S/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,v=_+c*(g+1),A=_+1+c*(g+1),w=_+1+c*g;h.push(S,v,w),h.push(v,A,w)}this.setIndex(h),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ah={clone:Ui,merge:en},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qr=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lo,endingEnd:Lo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Do:r=e,o=2*t-n;break;case No:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Do:a=e,l=2*n-t;break;case No:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-t)/(s-t),y=p*p,f=y*p,g=-d*f+2*d*y-d*p,_=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*p+1,S=(-1-h)*f+(1.5+h)*y+.5*p,v=h*f-h*y;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+_*a[c+A]+S*a[l+A]+v*a[m+A];return r}},ta=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),m=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*u;return r}},na=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ia=class extends xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let p=(n-t)/(s-t),y=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*p;return r}let d=o*2,h=e-1;for(let p=0;p!==o;++p){let y=a[c+p],f=a[l+p],g=h*d+p*2,_=m[g],S=m[g+1],v=e*d+p*2,A=u[v],w=u[v+1],x=pd(n,t,_,A,s);r[p]=oh(x,y,S,w,f)}return r}};function oh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=oh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Nr:t=this.InterpolantFactoryMethodSmooth;break;case Io:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Nr;case this.InterpolantFactoryMethodBezier:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(pc(this.settings.inTangents,e),pc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,h=m+n;for(let p=0;p!==n;++p){let y=t[m+p];if(y!==t[d+p]||y!==t[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[m+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Wr;var vi=class extends pn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ns;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends pn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ns;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="vector";var la=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,d=c.length;m<d;m+=2){let h=c[m],p=c[m+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lh=new la,ca=class{constructor(e){this.manager=e!==void 0?e:lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new K,Dr=new zn,Fn=new K,Ys=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lr,Dr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},di=new K,gc=new Je,xc=new Je,Ot=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,gc,xc),t.subVectors(xc,gc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pn=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var es=-90,ts=1,hs=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Ot(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Ot(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Ot(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new Ot(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new Ot(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ha=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gl="\\[\\]\\.:\\/",md=new RegExp("["+gl+"]","g"),xl="[^"+gl+"]",gd="[^"+gl.replace("\\.","")+"]",xd=/((?:WC+[\/:])*)/.source.replace("WC",xl),vd=/(WCOD+)?/.source.replace("WCOD",gd),yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),Md=new RegExp("^"+xd+vd+yd+_d+"$"),Sd=["material","materials","bones","map"],Fo=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(md,"")}static parseTrackName(e){let t=Md.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Fo;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z0=new Float32Array(1);var vc=new $e,$s=class{constructor(e,t,n=0,s=1/0){this.ray=new gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(e,t=!0,n=[]){return Oo(e,this,n,t),n.sort(yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Oo(e[s],this,n,t);return n.sort(yc),n}};function yc(i,e){return i.distance-e.distance}function Oo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Oo(r[a],e,t,!0)}}var Bo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function vl(i,e,t,n){let s=bd(n);switch(t){case il:return i*e;case Ln:return i*e/s.components*s.byteLength;case xa:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case va:return i*e*2/s.components*s.byteLength;case sl:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case ya:return i*e*4/s.components*s.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(e,8)/4;case _a:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Ta:case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case nr:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ya:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ir:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bd(i){switch(i){case mn:case Qo:return{byteLength:1,components:1};case ps:case el:case In:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case qt:case pa:case Sn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Td(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,m=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let u=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,u);else{m.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<m.length;h++){let p=m[d],y=m[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,m[d]=y)}m.length=d+1;for(let h=0,p=m.length;h<p;h++){let y=m[h];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,wf=`uniform sampler2D dfgLUT;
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
}`,Tf=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform float backgroundBlurriness;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,em=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ad,alphahash_pars_fragment:Ed,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Pd,alphatest_pars_fragment:Id,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Nd,batching_vertex:Ud,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:$d,common:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:vf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:xf,lights_toon_fragment:yf,lights_toon_pars_fragment:_f,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:bf,lights_physical_pars_fragment:wf,lights_fragment_begin:Tf,lights_fragment_maps:Af,lights_fragment_end:Ef,lightprobes_pars_fragment:Rf,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:Nf,map_particle_fragment:Uf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Of,metalnessmap_pars_fragment:Bf,morphinstance_vertex:zf,morphcolor_vertex:kf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:Yf,normal_vertex:$f,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:ep,packing:tp,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:ap,roughnessmap_pars_fragment:op,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:cp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:dp,skinning_pars_vertex:fp,skinning_vertex:pp,skinnormal_vertex:mp,specularmap_fragment:gp,specularmap_pars_fragment:xp,tonemapping_fragment:vp,tonemapping_pars_fragment:yp,transmission_fragment:_p,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:bp,uv_vertex:wp,worldpos_vertex:Tp,background_vert:Ap,background_frag:Ep,backgroundCube_vert:Rp,backgroundCube_frag:Cp,cube_vert:Pp,cube_frag:Ip,depth_vert:Lp,depth_frag:Dp,distance_vert:Np,distance_frag:Up,equirect_vert:Fp,equirect_frag:Op,linedashed_vert:Bp,linedashed_frag:zp,meshbasic_vert:kp,meshbasic_frag:Vp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Wp,meshmatcap_frag:Xp,meshnormal_vert:qp,meshnormal_frag:Yp,meshphong_vert:$p,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:Kp,meshtoon_vert:jp,meshtoon_frag:Qp,points_vert:em,points_frag:tm,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm},Pe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Hn={basic:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:en([Pe.common,Pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:en([Pe.lights,Pe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ja={r:0,b:0,g:0},am=new $e,Ih=new qe;Ih.set(-1,0,0,0,1,0,0,0,1);function om(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,u=null,m=0,d=null;function h(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let v=_.backgroundBlurriness>0;S=e.get(S,v)}return S}function p(_){let S=!1,v=h(_);v===null?f(a,o):v&&v.isColor&&(f(v,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,S){let v=h(S);v&&v.isCubeTexture?(c===void 0&&(c=new Wt(new cs(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ui(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ih),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,(u!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Wt(new ti(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ui(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||m!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,m=v.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,S){_.getRGB(Ja,ml(i)),t.buffers.color.setClear(Ja.r,Ja.g,Ja.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:p,addToRenderList:y,dispose:g}}function lm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,R,D,P,k){let V=!1,B=m(T,P,D,R);r!==B&&(r=B,c(r.object)),V=h(T,P,D,k),V&&p(T,P,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(T,R,D,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function m(T,R,D,P){let k=P.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let B=T.isInstancedMesh===!0?T.id:0,I=V[B];I===void 0&&(I={},V[B]=I);let M=I[D.id];M===void 0&&(M={},I[D.id]=M);let z=M[k];return z===void 0&&(z=d(l()),M[k]=z),z}function d(T){let R=[],D=[],P=[];for(let k=0;k<t;k++)R[k]=0,D[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:P,object:T,attributes:{},index:null}}function h(T,R,D,P){let k=r.attributes,V=R.attributes,B=0,I=D.getAttributes();for(let M in I)if(I[M].location>=0){let U=k[M],Y=V[M];if(Y===void 0&&(M==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),M==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),U===void 0||U.attribute!==Y||Y&&U.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(T,R,D,P){let k={},V=R.attributes,B=0,I=D.getAttributes();for(let M in I)if(I[M].location>=0){let U=V[M];U===void 0&&(M==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),M==="instanceColor"&&T.instanceColor&&(U=T.instanceColor));let Y={};Y.attribute=U,U&&U.data&&(Y.data=U.data),k[M]=Y,B++}r.attributes=k,r.attributesNum=B,r.index=P}function y(){let T=r.newAttributes;for(let R=0,D=T.length;R<D;R++)T[R]=0}function f(T){g(T,0)}function g(T,R){let D=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;D[T]=1,P[T]===0&&(i.enableVertexAttribArray(T),P[T]=1),k[T]!==R&&(i.vertexAttribDivisor(T,R),k[T]=R)}function _(){let T=r.newAttributes,R=r.enabledAttributes;for(let D=0,P=R.length;D<P;D++)R[D]!==T[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function S(T,R,D,P,k,V,B){B===!0?i.vertexAttribIPointer(T,R,D,k,V):i.vertexAttribPointer(T,R,D,P,k,V)}function v(T,R,D,P){y();let k=P.attributes,V=D.getAttributes(),B=R.defaultAttributeValues;for(let I in V){let M=V[I];if(M.location>=0){let z=k[I];if(z===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let U=z.normalized,Y=z.itemSize,J=e.get(z);if(J===void 0)continue;let q=J.buffer,ie=J.type,ae=J.bytesPerElement,me=ie===i.INT||ie===i.UNSIGNED_INT||z.gpuType===pa;if(z.isInterleavedBufferAttribute){let de=z.data,Ce=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ve=z.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ie=0;Ie<M.locationSize;Ie++)g(M.location+Ie,de.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<M.locationSize;Ie++)f(M.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ie=0;Ie<M.locationSize;Ie++)S(M.location+Ie,Y/M.locationSize,ie,U,Ce*ae,(Ve+Y/M.locationSize*Ie)*ae,me)}else{if(z.isInstancedBufferAttribute){for(let de=0;de<M.locationSize;de++)g(M.location+de,z.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let de=0;de<M.locationSize;de++)f(M.location+de);i.bindBuffer(i.ARRAY_BUFFER,q);for(let de=0;de<M.locationSize;de++)S(M.location+de,Y/M.locationSize,ie,U,Y*ae,Y/M.locationSize*de*ae,me)}}else if(B!==void 0){let U=B[I];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(M.location,U);break;case 3:i.vertexAttrib3fv(M.location,U);break;case 4:i.vertexAttrib4fv(M.location,U);break;default:i.vertexAttrib1fv(M.location,U)}}}}_()}function A(){O();for(let T in n){let R=n[T];for(let D in R){let P=R[D];for(let k in P){let V=P[k];for(let B in V)u(V[B].object),delete V[B];delete P[k]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let D in R){let P=R[D];for(let k in P){let V=P[k];for(let B in V)u(V[B].object),delete V[B];delete P[k]}}delete n[T.id]}function x(T){for(let R in n){let D=n[R];for(let P in D){let k=D[P];if(k[T.id]===void 0)continue;let V=k[T.id];for(let B in V)u(V[B].object),delete V[B];delete k[T.id]}}}function b(T){for(let R in n){let D=n[R],P=T.isInstancedMesh===!0?T.id:0,k=D[P];if(k!==void 0){for(let V in k){let B=k[V];for(let I in B)u(B[I].object),delete B[I];delete k[V]}delete D[P],Object.keys(D).length===0&&delete n[R]}}}function O(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function cm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==on&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==Sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:w}}function um(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let h=m.length!==0||d||n!==0||s;return s=d,n=m.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,h){let p=m.clippingPlanes,y=m.clipIntersection,f=m.clipShadows,g=i.get(m);if(!s||p===null||p.length===0||r&&!f)r?u(null):c();else{let _=r?0:n,S=_*4,v=g.clippingState||null;l.value=v,v=u(p,d,S,h);for(let A=0;A!==S;++A)v[A]=t[A];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,d,h,p){let y=m!==null?m.length:0,f=null;if(y!==0){if(f=l.value,p!==!0||f===null){let g=h+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,v=h;S!==y;++S,v+=4)a.copy(m[S]).applyMatrix4(_,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var ar=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ni});r.uniforms.tEquirect.value=t;let a=new Wt(s,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=bt),new hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ch=256,dm=3,fm=20,Lh=256,Dh=16,pm=3,mm=new K,gm=new Qe,ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Wt(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=mm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(gm));let f=new hs(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ch,fl(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===fs?this._setSize(e.image.length===0?ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-dm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xm(),this._integrationMaterial=vm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Lh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hh(i,e,t){return new ar(i,{minFilter:an,generateMipmaps:e,type:In,colorSpace:Us,depthBuffer:t})}function or(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:rn,blending:ni,depthTest:!1,depthWrite:!1})}function xm(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lh}u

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
	`)}function vm(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dh}},`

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
	`)}function ym(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function uh(){return or("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dh(){return or("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _m(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===ua||h===da)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new ar(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===ua||h===da,y=h===Di||h===fs;if(p||y){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ja(i)),f=p?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return p&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new ja(i)),f=p?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,h){return h===ua?d.mapping=Di:h===da&&(d.mapping=fs),d}function l(d){let h=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Mm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function m(p){let y=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let _=y!==null?y.array.length:f.array.length/3-1,S=f.count>=65535?ks:zs,v=new S(Math.ceil(_/3)*6,1),A=v.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,O=0;b<_;b+=3){let L=x[b+0],T=x[b+1],R=x[b+2];A[O++]=L,A[O++]=T,A[O++]=T,A[O++]=R,A[O++]=R,A[O++]=L}}else{g=f.version;for(let x=0,b=0;x<_;x+=3){let O=x+0,L=x+1,T=x+2;A[b++]=O,A[b++]=L,A[b++]=L,A[b++]=T,A[b++]=T,A[b++]=O}}v.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,v)}function d(p){let y=r.get(p);if(y){let f=p.index;f!==null&&y.version<f.version&&m(p)}else m(p);return r.get(p)}function h(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function bm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function c(m,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,m*a,h),t.update(d,n,h))}function u(m,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,h);let y=0;for(let f=0;f<h;f++)y+=d[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==m){let O=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;h===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*m),x=new kn(w,v,A,m);x.type=Sn,x.needsUpdate=!0;let b=S*4;for(let L=0;L<m;L++){let T=f[L],R=g[L],D=_[L],P=v*A*4*L;for(let k=0;k<T.count;k++){let V=k*b;h===!0&&(s.fromBufferAttribute(T,k),w[P+V+0]=s.x,w[P+V+1]=s.y,w[P+V+2]=s.z,w[P+V+3]=0),p===!0&&(s.fromBufferAttribute(R,k),w[P+V+4]=s.x,w[P+V+5]=s.y,w[P+V+6]=s.z,w[P+V+7]=0),y===!0&&(s.fromBufferAttribute(D,k),w[P+V+8]=s.x,w[P+V+9]=s.y,w[P+V+10]=s.z,w[P+V+11]=D.itemSize===4?s.w:1)}}d={count:m,texture:x,size:new Je(v,A)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Am(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Em={[Xo]:"LINEAR_TONE_MAPPING",[qo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Jo]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Zo]:"CUSTOM_TONE_MAPPING"};function Rm(i,e,t,n,s,r){let a=new Et(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let m=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(u,m),h=new Pn(-1,1,1,-1,0,1),p=null,y=null,f=!1,g,_=null,S=[],v=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(A,w)}},this.setEffects=function(A){S=A,v=S.length>0&&S[0].isRenderPass===!0;let w=a.width,x=a.height;S.length>0&&o===null&&(o=new Et(w,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Et(w,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qt(w,x),r===!0&&(c.format=ii,c.type=Ni)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<S.length;O++){let L=S[O];L.setSize&&L.setSize(w,x),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,w){if(f||A.toneMapping===Vn&&S.length===0)return!1;if(_=w,w!==null){let x=w.width,b=w.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return v===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Vn,!0},this.hasRenderPass=function(){return v},this.end=function(A,w){A.toneMapping=g,f=!0;let x=a,b=o;for(let O=0;O<S.length;O++){let L=S[O];L.enabled!==!1&&(L.render(A,b,x,w),L.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,m.defines={},ot.getTransfer(p)===gt&&(m.defines.SRGB_TRANSFER="");let O=Em[y];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(d,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var Nh=new cn,Uh=new Qt(1,1),Fh=new Ws(1),Oh=new kn,Bh=new Yr,zh=new Hs,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),zt(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),zt(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),zt(t,n)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function to(i){return i.version===0&&(i.compareFunction=ll,i.needsUpdate=!0),i}function Wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=to(Uh):r=Nh,t.setTexture2D(e||r,s)}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bh,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=to(Fh):r=zh,t.setTextureCube(e||r,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Oh,s)}function $m(i){switch(i){case 5126:return Cm;case 35664:return Pm;case 35665:return Im;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Vm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(i,e){i.uniform1fv(this.addr,e)}function Jm(i,e){let t=vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Km(i,e){let t=vs(e,this.size,3);i.uniform3fv(this.addr,t)}function jm(i,e){let t=vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){let t=vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){let t=vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){let t=vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function ag(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function hg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=to(Uh):a=Nh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ug(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bh,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=to(Fh):a=zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fg(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Oh,r[a])}function pg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return jm;case 35674:return Qm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function vh(i,e){i.seq.push(e),i.map[e.id]=e}function mg(i,e,t){let n=i.name,s=n.length;for(yl.lastIndex=0;;){let r=yl.exec(n),a=yl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vh(t,c===void 0?new Ml(o,i,e):new Sl(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new bl(o),vh(t,m)),t=m}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gg=37297,xg=0;function vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _h=new qe;function yg(i){ot._getMatrix(_h,ot.workingColorSpace,i);let e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vg(i.getShaderSource(e),o)}else return r}function _g(i,e){let t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[Xo]:"Linear",[qo]:"Reinhard",[Yo]:"Cineon",[$o]:"ACESFilmic",[Jo]:"AgX",[Ko]:"Neutral",[Zo]:"Custom"};function Sg(i,e){let t=Mg[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new K;function bg(){ot.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ag(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function Sh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(Eg,Rg)}function Rg(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wl(t)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Cg,Pg)}function Pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ig={[Zs]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dg={[fs]:"ENVMAP_MODE_REFRACTION"};function Ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[Wo]:"ENVMAP_BLENDING_MULTIPLY",[Vc]:"ENVMAP_BLENDING_MIX",[Gc]:"ENVMAP_BLENDING_ADD"};function Fg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[i.combine]||"ENVMAP_BLENDING_NONE"}function Og(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Lg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ng(t),m=Fg(t),d=wg(t),h=Tg(r),p=s.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(y=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?et.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=wl(a),a=Sh(a,t),a=bh(a,t),o=wl(o),o=Sh(o,t),o=bh(o,t),a=wh(a),o=wh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+y+a,S=g+f+o,v=yh(s,s.VERTEX_SHADER,_),A=yh(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(L){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(A)||"",P=T.trim(),k=R.trim(),V=D.trim(),B=!0,I=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,A);else{let M=Mh(s,v,"vertex"),z=Mh(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+M+`
`+z)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(k===""||V==="")&&(I=!1);I&&(L.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:y},fragmentShader:{log:V,prefix:f}})}s.deleteShader(v),s.deleteShader(A),x=new xs(s,p),b=Ag(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,gg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var Bg=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Al(e),t.set(e,n)),n}},Al=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function zg(i){return i===Mi||i===nr||i===ir}function kg(i,e,t,n,s,r){let a=new os,o=new Tl,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,O,L,T,R){let D=L.fog,P=T.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,V),I=d[x.type],M=n.precision;x.precision!==null&&(M=n.getMaxPrecision(x.precision),M!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",M,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=z!==void 0?z.length:0,Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let J,q,ie,ae;if(I){let ge=Hn[I];J=ge.vertexShader,q=ge.fragmentShader}else{J=x.vertexShader,q=x.fragmentShader;let ge=o.getVertexShaderStage(x),Ee=o.getFragmentShaderStage(x);o.update(x,ge,Ee),ie=ge.id,ae=Ee.id}let me=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ce=T.isInstancedMesh===!0,Ve=T.isBatchedMesh===!0,Ie=!!x.map,Fe=!!x.matcap,Ze=!!B,Oe=Ze&&B.isPMREMTexture===!0,je=!!x.aoMap,_t=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,pt=!!x.displacementMap,Ye=!!x.emissiveMap,Rt=!!x.metalnessMap,wt=!!x.roughnessMap,Lt=x.anisotropy>0,$=x.clearcoat>0,at=x.diffuseRoughness>0,ht=x.dispersion>0,vt=x.retroreflectivity>0,be=x.iridescence>0,Tt=x.sheen>0,De=x.transmission>0,ze=Lt&&!!x.anisotropyMap,F=$&&!!x.clearcoatMap,E=$&&!!x.clearcoatNormalMap,ee=$&&!!x.clearcoatRoughnessMap,xe=at&&!!x.diffuseRoughnessMap,he=be&&!!x.iridescenceMap,_e=be&&!!x.iridescenceThicknessMap,Me=Tt&&!!x.sheenColorMap,ce=Tt&&!!x.sheenRoughnessMap,le=!!x.specularMap,ve=!!x.specularColorMap,G=!!x.specularIntensityMap,ue=De&&!!x.transmissionMap,N=De&&!!x.thicknessMap,Z=!!x.gradientMap,j=!!x.alphaMap,W=x.alphaTest>0,oe=!!x.alphaHash,fe=!!x.extensions,se=Vn;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(se=i.toneMapping);let ye=Oe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Se={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:q,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:M,batching:Ve,batchingColor:Ve&&T._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&T.instanceColor!==null,instancingMorph:Ce&&T.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:Fe,envMap:Ze,envMapMode:Ze&&B.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ye.length-1:null,envMapSize:Oe?ye[0].width:null,aoMap:je,lightMap:_t,bumpMap:st,normalMap:ct,displacementMap:pt,emissiveMap:Ye,normalMapObjectSpace:ct&&x.normalMapType===Xc,normalMapTangentSpace:ct&&x.normalMapType===rl,packedNormalMap:ct&&x.normalMapType===rl&&zg(x.normalMap.format),metalnessMap:Rt,roughnessMap:wt,anisotropy:Lt,anisotropyMap:ze,clearcoat:$,clearcoatMap:F,clearcoatNormalMap:E,clearcoatRoughnessMap:ee,diffuseRoughness:at,diffuseRoughnessMap:xe,dispersion:ht,retroreflection:vt,iridescence:be,iridescenceMap:he,iridescenceThicknessMap:_e,sheen:Tt,sheenColorMap:Me,sheenRoughnessMap:ce,specularMap:le,specularColorMap:ve,specularIntensityMap:G,transmission:De,transmissionMap:ue,thicknessMap:N,gradientMap:Z,opaque:x.transparent===!1&&x.blending===ds&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:W,alphaHash:oe,combine:x.combine,mapUv:Ie&&h(x.map.channel),aoMapUv:je&&h(x.aoMap.channel),lightMapUv:_t&&h(x.lightMap.channel),bumpMapUv:st&&h(x.bumpMap.channel),normalMapUv:ct&&h(x.normalMap.channel),displacementMapUv:pt&&h(x.displacementMap.channel),emissiveMapUv:Ye&&h(x.emissiveMap.channel),metalnessMapUv:Rt&&h(x.metalnessMap.channel),roughnessMapUv:wt&&h(x.roughnessMap.channel),anisotropyMapUv:ze&&h(x.anisotropyMap.channel),clearcoatMapUv:F&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&h(x.sheenRoughnessMap.channel),specularMapUv:le&&h(x.specularMap.channel),specularColorMapUv:ve&&h(x.specularColorMap.channel),specularIntensityMapUv:G&&h(x.specularIntensityMap.channel),transmissionMapUv:ue&&h(x.transmissionMap.channel),thicknessMapUv:N&&h(x.thicknessMap.channel),alphaMapUv:j&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ct||Lt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(Ie||j),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:de,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(f(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=d[x.type],O;if(b){let L=Hn[b];O=ah.clone(L.uniforms)}else O=x.uniforms;return O}function S(x,b){let O=u.get(b);return O!==void 0?++O.usedTimes:(O=new Og(i,b,x,s),c.push(O),u.set(b,O)),O}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:w}}function Vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,y,f,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=f,_.group=g),e++,_}function l(d,h,p,y,f,g,_){_.reversedDepth===!0&&(f=-f);let S=o(d,h,p,y,f,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,h,p,y,f,g){let _=o(d,h,p,y,f,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,h){t.length>1&&t.sort(d||Gg),n.length>1&&n.sort(h||Ah),s.length>1&&s.sort(h||Ah)}function m(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function Hg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Eh,i.set(n,[a])):s>=r.length?(a=new Eh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){let e=new Wg,t=Xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new $e,a=new $e;function o(c){let u=0,m=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,p=0,y=0,f=0,g=0,_=0,S=0,v=0,A=0,w=0,x=0,b=0,O=0,L=0;c.sort(Yg);for(let R=0,D=c.length;R<D;R++){let P=c[R],k=P.color,V=P.intensity,B=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mi?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*V,m+=k.g*V,d+=k.b*V;else if(P.isLightProbe){for(let M=0;M<9;M++)n.probe[M].addScaledVector(P.sh.coefficients[M],V);L++}else if(P.isSunLight){let M=e.get(P);if(M.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=I;let Y=z.getViewportCount();for(let J=0;J<Y;J++)n.sunShadowMatrix[y+J]=z.getMatrix(J),n.sunShadowCascade[y+J]=z._cascadeData[J];y+=Y,p++}n.sun[h]=M,h++}else if(P.isDirectionalLight){let M=e.get(P);if(M.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=P.shadow.matrix,A++}n.directional[f]=M,f++}else if(P.isSpotLight){let M=e.get(P);M.position.setFromMatrixPosition(P.matrixWorld),M.color.copy(k).multiplyScalar(V),M.distance=B,M.coneCos=Math.cos(P.angle),M.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),M.decay=P.decay,n.spot[_]=M;let z=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,z.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[_]=z.matrix,P.castShadow){let U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=I,x++}_++}else if(P.isRectAreaLight){let M=e.get(P);M.color.copy(k).multiplyScalar(V),M.halfWidth.set(P.width*.5,0,0),M.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=M,S++}else if(P.isPointLight){let M=e.get(P);if(M.color.copy(P.color).multiplyScalar(P.intensity),M.distance=P.distance,M.decay=P.decay,P.castShadow){let z=P.shadow,U=t.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=M,g++}else if(P.isHemisphereLight){let M=e.get(P);M.skyColor.copy(P.color).multiplyScalar(V),M.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[v]=M,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=d;let T=n.hash;(T.sunLength!==h||T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==S||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==b||T.numLightProbes!==L)&&(n.sun.length=h,n.directional.length=f,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=L,T.sunLength=h,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=S,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=b,T.numLightProbes=L,n.version=qg++)}function l(c,u){let m=0,d=0,h=0,p=0,y=0,f=0,g=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let A=n.sun[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}else if(v.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let A=n.hemi[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Rh(i){let e=new $g(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rh(i),e.set(s,[o])):r>=a.length?(o=new Rh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`,jg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Qg=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ch=new $e,sr=new K,_l=new K;function e0(i,e,t){let n=new ei,s=new Je,r=new Je,a=new ft,o=new jr,l=new Qr,c={},u=t.maxTextureSize,m={[_i]:rn,[rn]:_i,[Xt]:Xt},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Jg,fragmentShader:Kg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(p,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(w,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Sc&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let O=i.getRenderTarget(),L=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ni),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=w.length;P<k;P++){let V=w[P],B=V.shadow;if(B===void 0){Ge("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let I=B.getFrameExtents();s.multiply(I),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/I.x),s.x=r.x*I.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/I.y),s.y=r.y*I.y,B.mapSize.y=r.y));let M=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=M,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===us){if(V.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Et(s.x,s.y,{format:Mi,type:In,minFilter:bt,magFilter:bt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Qt(s.x,s.y,Sn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=jn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt}else V.isPointLight?(B.map=new ar(s.x),B.map.depthTexture=new Ws(s.x,qt)):(B.map=new Et(s.x,s.y),B.map.depthTexture=new Qt(s.x,s.y,qt)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=jn,this.type===Zs?(B.map.depthTexture.compareFunction=M?ol:al,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,b);let U=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Y=0;Y<z;Y++){let J=B.getCamera(Y);if(V.isPointLight){let q=B.camera,ie=B.matrix,ae=V.distance||q.far;ae!==q.far&&(q.far=ae,q.updateProjectionMatrix()),sr.setFromMatrixPosition(V.matrixWorld),q.position.copy(sr),_l.copy(q.position),_l.add(jg[Y]),q.up.copy(Qg[Y]),q.lookAt(_l),q.updateMatrixWorld(),ie.makeTranslation(-sr.x,-sr.y,-sr.z),Ch.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ch,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(Y);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),R.viewport(a)}n=B.getFrustum(Y),v(x,b,J,V,U,this.type)}B.isPointLightShadow!==!0&&this.type===us&&_(B,b),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(O,L,T)};function _(w,x){let b=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Et(s.x,s.y,{format:Mi,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,h,y,null)}function S(w,x,b,O){let L=null,T=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)L=T;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=L.uuid,D=x.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let k=P[D];k===void 0&&(k=L.clone(),P[D]=k,x.addEventListener("dispose",A)),L=k}if(L.visible=x.visible,L.wireframe=x.wireframe,O===us?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:m[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let R=i.properties.get(L);R.light=b}return L}function v(w,x,b,O,L,T){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===us)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let P=e.update(w),k=w.material;if(Array.isArray(k)){let V=P.groups;for(let B=0,I=V.length;B<I;B++){let M=V[B],z=k[M.materialIndex];if(z&&z.visible){let U=S(w,z,O,T);w.onBeforeShadow(i,w,x,b,P,U,M),i.renderBufferDirect(b,null,P,U,w,M),w.onAfterShadow(i,w,x,b,P,U,M)}}}else if(k.visible){let V=S(w,k,O,T);w.onBeforeShadow(i,w,x,b,P,V,null),i.renderBufferDirect(b,null,P,V,w,null),w.onAfterShadow(i,w,x,b,P,V,null)}}let D=w.children;for(let P=0,k=D.length;P<k;P++)v(D[P],x,b,O,L,T)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let O=c[b],L=w.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function t0(i,e){function t(){let G=!1,ue=new ft,N=null,Z=new ft(0,0,0,0);return{setMask:function(j){N!==j&&!G&&(i.colorMask(j,j,j,j),N=j)},setLocked:function(j){G=j},setClear:function(j,W,oe,fe,se){se===!0&&(j*=fe,W*=fe,oe*=fe),ue.set(j,W,oe,fe),Z.equals(ue)===!1&&(i.clearColor(j,W,oe,fe),Z.copy(ue))},reset:function(){G=!1,N=null,Z.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,N=null,Z=null,j=null;return{setReversed:function(W){if(ue!==W){let oe=e.get("EXT_clip_control");W?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ue=W;let fe=j;j=null,this.setClear(fe)}},getReversed:function(){return ue},setTest:function(W){W?de(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(W){N!==W&&!G&&(i.depthMask(W),N=W)},setFunc:function(W){if(ue&&(W=nh[W]),Z!==W){switch(W){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case Vr:i.depthFunc(i.GREATER);break;case Gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=W}},setLocked:function(W){G=W},setClear:function(W){j!==W&&(j=W,ue&&(W=1-W),i.clearDepth(W))},reset:function(){G=!1,N=null,Z=null,j=null,ue=!1}}}function s(){let G=!1,ue=null,N=null,Z=null,j=null,W=null,oe=null,fe=null,se=null;return{setTest:function(ye){G||(ye?de(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ye){ue!==ye&&!G&&(i.stencilMask(ye),ue=ye)},setFunc:function(ye,Se,ge){(N!==ye||Z!==Se||j!==ge)&&(i.stencilFunc(ye,Se,ge),N=ye,Z=Se,j=ge)},setOp:function(ye,Se,ge){(W!==ye||oe!==Se||fe!==ge)&&(i.stencilOp(ye,Se,ge),W=ye,oe=Se,fe=ge)},setLocked:function(ye){G=ye},setClear:function(ye){se!==ye&&(i.clearStencil(ye),se=ye)},reset:function(){G=!1,ue=null,N=null,Z=null,j=null,W=null,oe=null,fe=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},m={},d={},h=new WeakMap,p=[],y=null,f=!1,g=null,_=null,S=null,v=null,A=null,w=null,x=null,b=new Qe(0,0,0),O=0,L=!1,T=null,R=null,D=null,P=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,I=0,M=i.getParameter(i.VERSION);M.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(M)[1]),B=I>=1):M.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),B=I>=2);let z=null,U={},Y=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),q=new ft().fromArray(Y),ie=new ft().fromArray(J);function ae(G,ue,N,Z){let j=new Uint8Array(4),W=i.createTexture();i.bindTexture(G,W),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<N;oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ue+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return W}let me={};me[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(is),st(!1),ct(zo),de(i.CULL_FACE),je(ni);function de(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ce(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ve(G,ue){return d[G]!==ue?(i.bindFramebuffer(G,ue),d[G]=ue,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(G,ue){let N=p,Z=!1;if(G){N=h.get(ue),N===void 0&&(N=[],h.set(ue,N));let j=G.textures;if(N.length!==j.length||N[0]!==i.COLOR_ATTACHMENT0){for(let W=0,oe=j.length;W<oe;W++)N[W]=i.COLOR_ATTACHMENT0+W;N.length=j.length,Z=!0}}else N[0]!==i.BACK&&(N[0]=i.BACK,Z=!0);Z&&i.drawBuffers(N)}function Fe(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let Ze={[Li]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Tc]:i.FUNC_REVERSE_SUBTRACT};Ze[Ac]=i.MIN,Ze[Ec]=i.MAX;let Oe={[Rc]:i.ZERO,[Cc]:i.ONE,[Pc]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Fc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Lc]:i.DST_ALPHA,[Ic]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[Uc]:i.ONE_MINUS_DST_COLOR,[Dc]:i.ONE_MINUS_DST_ALPHA,[Oc]:i.CONSTANT_COLOR,[Bc]:i.ONE_MINUS_CONSTANT_COLOR,[zc]:i.CONSTANT_ALPHA,[kc]:i.ONE_MINUS_CONSTANT_ALPHA};function je(G,ue,N,Z,j,W,oe,fe,se,ye){if(G===ni){f===!0&&(Ce(i.BLEND),f=!1);return}if(f===!1&&(de(i.BLEND),f=!0),G!==bc){if(G!==g||ye!==L){if((_!==Li||A!==Li)&&(i.blendEquation(i.FUNC_ADD),_=Li,A=Li),ye)switch(G){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",G);break}else switch(G){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ko:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vo:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",G);break}S=null,v=null,w=null,x=null,b.set(0,0,0),O=0,g=G,L=ye}return}j=j||ue,W=W||N,oe=oe||Z,(ue!==_||j!==A)&&(i.blendEquationSeparate(Ze[ue],Ze[j]),_=ue,A=j),(N!==S||Z!==v||W!==w||oe!==x)&&(i.blendFuncSeparate(Oe[N],Oe[Z],Oe[W],Oe[oe]),S=N,v=Z,w=W,x=oe),(fe.equals(b)===!1||se!==O)&&(i.blendColor(fe.r,fe.g,fe.b,se),b.copy(fe),O=se),g=G,L=!1}function _t(G,ue){G.side===Xt?Ce(i.CULL_FACE):de(i.CULL_FACE);let N=G.side===rn;ue&&(N=!N),st(N),G.blending===ds&&G.transparent===!1?je(ni):je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Z=G.stencilWrite;o.setTest(Z),Z&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){T!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),T=G)}function ct(G){G!==_c?(de(i.CULL_FACE),G!==R&&(G===zo?i.cullFace(i.BACK):G===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=G}function pt(G){G!==D&&(B&&i.lineWidth(G),D=G)}function Ye(G,ue,N){G?(de(i.POLYGON_OFFSET_FILL),(P!==ue||k!==N)&&(P=ue,k=N,a.getReversed()&&(ue=-ue,N=-N),i.polygonOffset(ue,N))):Ce(i.POLYGON_OFFSET_FILL)}function Rt(G){G?de(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function wt(G){G===void 0&&(G=i.TEXTURE0+V-1),z!==G&&(i.activeTexture(G),z=G)}function Lt(G,ue,N){N===void 0&&(z===null?N=i.TEXTURE0+V-1:N=z);let Z=U[N];Z===void 0&&(Z={type:void 0,texture:void 0},U[N]=Z),(Z.type!==G||Z.texture!==ue)&&(z!==N&&(i.activeTexture(N),z=N),i.bindTexture(G,ue||me[G]),Z.type=G,Z.texture=ue)}function $(){let G=U[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function vt(){try{i.texSubImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function be(){try{i.texSubImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ze(){try{i.texStorage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function E(){try{i.texImage2D(...arguments)}catch(G){Xe("WebGLState:",G)}}function ee(){try{i.texImage3D(...arguments)}catch(G){Xe("WebGLState:",G)}}function xe(G){return m[G]!==void 0?m[G]:i.getParameter(G)}function he(G,ue){m[G]!==ue&&(i.pixelStorei(G,ue),m[G]=ue)}function _e(G){q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function Me(G){ie.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function ce(G,ue){let N=c.get(ue);N===void 0&&(N=new WeakMap,c.set(ue,N));let Z=N.get(G);Z===void 0&&(Z=i.getUniformBlockIndex(ue,G.name),i.uniformBlockBinding(ue,Z,Z),N.set(G,Z))}function le(G,ue,N){let j=c.get(ue).get(G);l[j]!==N&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,N),l[j]=N)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},z=null,U={},d={},l={},h=new WeakMap,p=[],y=null,f=!1,g=null,_=null,S=null,v=null,A=null,w=null,x=null,b=new Qe(0,0,0),O=0,L=!1,T=null,R=null,D=null,P=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ce,bindFramebuffer:Ve,drawBuffers:Ie,useProgram:Fe,setBlending:je,setMaterial:_t,setFlipSided:st,setCullFace:ct,setLineWidth:pt,setPolygonOffset:Ye,setScissorTest:Rt,activeTexture:wt,bindTexture:Lt,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:E,texImage3D:ee,pixelStorei:he,getParameter:xe,updateUBOMapping:ce,uniformBlockBinding:le,texStorage2D:ze,texStorage3D:F,texSubImage2D:vt,texSubImage3D:be,compressedTexSubImage2D:Tt,compressedTexSubImage3D:De,scissor:_e,viewport:Me,reset:ve}}function n0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,m=new Set,d,h=new WeakMap,p=new Set,y=new FinalizationRegistry(F=>p.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,E){return f?new OffscreenCanvas(F,E):Bs("canvas")}function _(F,E,ee){let xe=1,he=ze(F);if((he.width>ee||he.height>ee)&&(xe=ee/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let _e=Math.floor(xe*he.width),Me=Math.floor(xe*he.height);d===void 0&&(d=g(_e,Me));let ce=E?g(_e,Me):d;return ce.width=_e,ce.height=Me,ce.getContext("2d").drawImage(F,0,0,_e,Me),Ge("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+_e+"x"+Me+")."),ce}else return"data"in F&&Ge("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function S(F){return F.generateMipmaps}function v(F){i.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,E,ee,xe,he,_e=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Me;xe&&(Me=e.get("EXT_texture_norm16"),Me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=E;if(E===i.RED&&(ee===i.FLOAT&&(ce=i.R32F),ee===i.HALF_FLOAT&&(ce=i.R16F),ee===i.UNSIGNED_BYTE&&(ce=i.R8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.R16_EXT),ee===i.SHORT&&Me&&(ce=Me.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.R8UI),ee===i.UNSIGNED_SHORT&&(ce=i.R16UI),ee===i.UNSIGNED_INT&&(ce=i.R32UI),ee===i.BYTE&&(ce=i.R8I),ee===i.SHORT&&(ce=i.R16I),ee===i.INT&&(ce=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(ce=i.RG32F),ee===i.HALF_FLOAT&&(ce=i.RG16F),ee===i.UNSIGNED_BYTE&&(ce=i.RG8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RG16_EXT),ee===i.SHORT&&Me&&(ce=Me.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ee===i.UNSIGNED_INT&&(ce=i.RG32UI),ee===i.BYTE&&(ce=i.RG8I),ee===i.SHORT&&(ce=i.RG16I),ee===i.INT&&(ce=i.RG32I)),E===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ee===i.UNSIGNED_INT&&(ce=i.RGB32UI),ee===i.BYTE&&(ce=i.RGB8I),ee===i.SHORT&&(ce=i.RGB16I),ee===i.INT&&(ce=i.RGB32I)),E===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ee===i.BYTE&&(ce=i.RGBA8I),ee===i.SHORT&&(ce=i.RGBA16I),ee===i.INT&&(ce=i.RGBA32I)),E===i.RGB&&(ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGB16_EXT),ee===i.SHORT&&Me&&(ce=Me.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),E===i.RGBA){let le=_e?Fs:ot.getTransfer(he);ee===i.FLOAT&&(ce=i.RGBA32F),ee===i.HALF_FLOAT&&(ce=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ce=le===gt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGBA16_EXT),ee===i.SHORT&&Me&&(ce=Me.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(F,E){let ee;return F?E===null||E===qt||E===Ni?ee=i.DEPTH24_STENCIL8:E===Sn?ee=i.DEPTH32F_STENCIL8:E===ps&&(ee=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qt||E===Ni?ee=i.DEPTH_COMPONENT24:E===Sn?ee=i.DEPTH_COMPONENT32F:E===ps&&(ee=i.DEPTH_COMPONENT16),ee}function b(F,E){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==xt&&F.minFilter!==bt?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function O(F){let E=new WeakRef(F);n.get(F).__ref=E,p.add(E),y.register(F,E,E)}function L(F){let E=n.get(F).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function T(F){D(F.target)}function R(F){P(F.target)}function D(F){F.removeEventListener("dispose",T),L(F),V(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&m.delete(F)}function P(F){F.removeEventListener("dispose",R),L(F),I(F)}function k(){for(let F of p){let E=F.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):D(E))}p.clear(),m.clear()}function V(F){let E=n.get(F);if(E.__webglInit===void 0)return;let ee=F.source,xe=h.get(ee);if(xe){let he=xe[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&B(F),Object.keys(xe).length===0&&h.delete(ee)}n.remove(F)}function B(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let ee=F.source,xe=h.get(ee);delete xe[E.__cacheKey],a.memory.textures--}function I(F){let E=n.get(F);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ee=F.depthTexture;if(ee&&ee.renderTarget===F&&D(ee),F.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let _e=0;_e<E.__webglFramebuffer[he].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[he][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)i.deleteFramebuffer(E.__webglFramebuffer[he]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xe=F.textures;for(let he=0,_e=xe.length;he<_e;he++){let Me=n.get(xe[he]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(xe[he])}n.remove(F)}let M=0;function z(){M=0}function U(){return M}function Y(F){M=F}function J(){let F=M;return F>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),M+=1,F}function q(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.mipmapsAutoUpdate),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function ie(F,E){let ee=n.get(F);if(F.isVideoTexture&&Tt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){let xe=F.image;if(xe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(ee,F,E);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function ae(F,E){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){_t(ee,F,E);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function me(F,E){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){_t(ee,F,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function de(F,E){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){st(ee,F,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let Ce={[fi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},Ve={[xt]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},Ie={[Yc]:i.NEVER,[ll]:i.ALWAYS,[$c]:i.LESS,[al]:i.LEQUAL,[Zc]:i.EQUAL,[ol]:i.GEQUAL,[Jc]:i.GREATER,[Kc]:i.NOTEQUAL};function Fe(F,E){if(E.type===Sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===bt||E.magFilter===fa||E.magFilter===Ks||E.magFilter===an||E.minFilter===bt||E.minFilter===fa||E.minFilter===Ks||E.minFilter===an)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ce[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ce[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ce[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ve[E.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ve[E.minFilter]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xt||E.minFilter!==Ks&&E.minFilter!==an||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ze(F,E){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",T),O(E));let xe=E.source,he=h.get(xe);he===void 0&&(he={},h.set(xe,he));let _e=q(E);if(_e!==F.__cacheKey){he[_e]===void 0&&(he[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),he[_e].usedTimes++;let Me=he[F.__cacheKey];Me!==void 0&&(he[F.__cacheKey].usedTimes--,Me.usedTimes===0&&B(E)),F.__cacheKey=_e,F.__webglTexture=he[_e].texture}return ee}function Oe(F,E,ee){return Math.floor(Math.floor(F/ee)/E)}function je(F,E,ee,xe){let _e=F.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ee,xe,E.data);else{_e.sort((G,ue)=>G.start-ue.start);let Me=0;for(let G=1;G<_e.length;G++){let ue=_e[Me],N=_e[G],Z=ue.start+ue.count,j=Oe(N.start,E.width,4),W=Oe(ue.start,E.width,4);N.start<=Z+1&&j===W&&Oe(N.start+N.count-1,E.width,4)===j?ue.count=Math.max(ue.count,N.start+N.count-ue.start):(++Me,_e[Me]=N)}_e.length=Me+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,ue=_e.length;G<ue;G++){let N=_e[G],Z=Math.floor(N.start/4),j=Math.ceil(N.count/4),W=Z%E.width,oe=Math.floor(Z/E.width),fe=j,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,W,oe,fe,se,ee,xe,E.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function _t(F,E,ee){let xe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=i.TEXTURE_3D);let he=Ze(F,E),_e=E.source;t.bindTexture(xe,F.__webglTexture,i.TEXTURE0+ee);let Me=n.get(_e);if(_e.version!==Me.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let se=ot.getPrimaries(ot.workingColorSpace),ye=E.colorSpace===si?null:ot.getPrimaries(E.colorSpace),Se=E.colorSpace===si||se===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let le=_(E.image,!1,s.maxTextureSize);le=De(E,le);let ve=r.convert(E.format,E.colorSpace),G=r.convert(E.type),ue=w(E.internalFormat,ve,G,E.normalized,E.colorSpace,E.isVideoTexture);Fe(xe,E);let N,Z=E.mipmaps,j=E.isVideoTexture!==!0,W=Me.__version===void 0||he===!0,oe=_e.dataReady,fe=b(E,le);if(E.isDepthTexture)ue=x(E.format===ii,E.type),W&&(j?t.texStorage2D(i.TEXTURE_2D,1,ue,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ue,le.width,le.height,0,ve,G,null));else if(E.isDataTexture)if(Z.length>0){j&&W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,Z[0].width,Z[0].height);for(let se=0,ye=Z.length;se<ye;se++)N=Z[se],j?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,N.width,N.height,ve,G,N.data):t.texImage2D(i.TEXTURE_2D,se,ue,N.width,N.height,0,ve,G,N.data);E.generateMipmaps=!1}else j?(W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,le.width,le.height),oe&&je(E,le,ve,G)):t.texImage2D(i.TEXTURE_2D,0,ue,le.width,le.height,0,ve,G,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){j&&W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ue,Z[0].width,Z[0].height,le.depth);for(let se=0,ye=Z.length;se<ye;se++)if(N=Z[se],E.format!==on)if(ve!==null)if(j){if(oe)if(E.layerUpdates.size>0){let Se=vl(N.width,N.height,E.format,E.type);for(let ge of E.layerUpdates){let Ee=N.data.subarray(ge*Se/N.data.BYTES_PER_ELEMENT,(ge+1)*Se/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ge,N.width,N.height,1,ve,Ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,N.width,N.height,le.depth,ve,N.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ue,N.width,N.height,le.depth,0,N.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,N.width,N.height,le.depth,ve,G,N.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ue,N.width,N.height,le.depth,0,ve,G,N.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{j&&W&&t.texStorage2D(i.TEXTURE_2D,fe,ue,Z[0].width,Z[0].height);for(let se=0,ye=Z.length;se<ye;se++)N=Z[se],E.format!==on?ve!==null?j?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,N.width,N.height,ve,N.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ue,N.width,N.height,0,N.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,N.width,N.height,ve,G,N.data):t.texImage2D(i.TEXTURE_2D,se,ue,N.width,N.height,0,ve,G,N.data)}else if(E.isDataArrayTexture)if(j){if(W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,ue,le.width,le.height,le.depth),oe)if(E.layerUpdates.size>0){let se=vl(le.width,le.height,E.format,E.type);for(let ye of E.layerUpdates){let Se=le.data.subarray(ye*se/le.data.BYTES_PER_ELEMENT,(ye+1)*se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,le.width,le.height,1,ve,G,Se)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,le.width,le.height,le.depth,0,ve,G,le.data);else if(E.isData3DTexture)j?(W&&t.texStorage3D(i.TEXTURE_3D,fe,ue,le.width,le.height,le.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)):t.texImage3D(i.TEXTURE_3D,0,ue,le.width,le.height,le.depth,0,ve,G,le.data);else if(E.isFramebufferTexture){if(W)if(j)t.texStorage2D(i.TEXTURE_2D,fe,ue,le.width,le.height);else{let se=le.width,ye=le.height;for(let Se=0;Se<fe;Se++)t.texImage2D(i.TEXTURE_2D,Se,ue,se,ye,0,ve,G,null),se>>=1,ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),le.parentNode!==se){se.appendChild(le),m.add(E),se.onpaint=ye=>{let Se=ye.changedElements;for(let ge of m)Se.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let Se=i.RGBA,ge=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,ge,Ee,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(j&&W){let se=ze(Z[0]);t.texStorage2D(i.TEXTURE_2D,fe,ue,se.width,se.height)}for(let se=0,ye=Z.length;se<ye;se++)N=Z[se],j?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ve,G,N):t.texImage2D(i.TEXTURE_2D,se,ue,ve,G,N);E.generateMipmaps=!1}else if(j){if(W){let se=ze(le);t.texStorage2D(i.TEXTURE_2D,fe,ue,se.width,se.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,G,le)}else t.texImage2D(i.TEXTURE_2D,0,ue,ve,G,le);S(E)&&E.mipmapsAutoUpdate===!0&&v(xe),Me.__version=_e.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function st(F,E,ee){if(E.image.length!==6)return;let xe=Ze(F,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ee);let _e=n.get(he);if(he.version!==_e.__version||xe===!0){t.activeTexture(i.TEXTURE0+ee);let Me=ot.getPrimaries(ot.workingColorSpace),ce=E.colorSpace===si?null:ot.getPrimaries(E.colorSpace),le=E.colorSpace===si||Me===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let ge=0;ge<6;ge++)!ve&&!G?ue[ge]=_(E.image[ge],!0,s.maxCubemapSize):ue[ge]=G?E.image[ge].image:E.image[ge],ue[ge]=De(E,ue[ge]);let N=ue[0],Z=r.convert(E.format,E.colorSpace),j=r.convert(E.type),W=w(E.internalFormat,Z,j,E.normalized,E.colorSpace),oe=E.isVideoTexture!==!0,fe=_e.__version===void 0||xe===!0,se=he.dataReady,ye=b(E,N);Fe(i.TEXTURE_CUBE_MAP,E);let Se;if(E.isDepthTexture){if(W=x(E.format===ii,E.type),fe)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,N.width,N.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,N.width,N.height,0,Z,j,null)}else if(ve){oe&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,W,N.width,N.height);for(let ge=0;ge<6;ge++){Se=ue[ge].mipmaps;for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee];E.format!==on?Z!==null?oe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Be.width,Be.height,Z,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,W,Be.width,Be.height,0,Be.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Be.width,Be.height,Z,j,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,W,Be.width,Be.height,0,Z,j,Be.data)}}}else{if(Se=E.mipmaps,oe&&fe){Se.length>0&&ye++;let ge=ze(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,W,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(G){oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue[ge].width,ue[ge].height,Z,j,ue[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,ue[ge].width,ue[ge].height,0,Z,j,ue[ge].data);for(let Ee=0;Ee<Se.length;Ee++){let yt=Se[Ee].image[ge].image;oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,yt.width,yt.height,Z,j,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,W,yt.width,yt.height,0,Z,j,yt.data)}}else{oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z,j,ue[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,W,Z,j,ue[ge]);for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee];oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,Z,j,Be.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,W,Z,j,Be.image[ge])}}}S(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_e.__version=he.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ct(F,E,ee,xe,he,_e){let Me=r.convert(ee.format,ee.colorSpace),ce=r.convert(ee.type),le=w(ee.internalFormat,Me,ce,ee.normalized,ee.colorSpace),ve=n.get(E),G=n.get(ee);if(G.__renderTarget=E,!ve.__hasExternalTextures){let ue=Math.max(1,E.width>>_e),N=Math.max(1,E.height>>_e);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,_e,le,ue,N,E.depth,0,Me,ce,null):t.texImage2D(he,_e,le,ue,N,0,Me,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,he,G.__webglTexture,0,vt(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,he,G.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let xe=E.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,_e=x(E.stencilBuffer,he),Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(E),_e,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,F)}else{let xe=E.textures;for(let he=0;he<xe.length;he++){let _e=xe[he],Me=r.convert(_e.format,_e.colorSpace),ce=r.convert(_e.type),le=w(_e.internalFormat,Me,ce,_e.normalized,_e.colorSpace);be(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(E),le,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(F,E,ee){let xe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let _e=xe?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),xe?de(E.depthTexture,0):ie(E.depthTexture,0);let Me=he.__webglTexture,ce=vt(E),le=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,ve=E.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===jn)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,ve,le,Me,0);else if(E.depthTexture.format===ii)be(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,ve,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(F){let E=n.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let xe=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xe){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=xe}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(ee)for(let xe=0;xe<6;xe++)Ye(E.__webglFramebuffer[xe],F,xe);else F.texture.mipmaps.length>0?Ye(E.__webglFramebuffer[0],F,0):Ye(E.__webglFramebuffer,F,0);else if(ee){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]===void 0)E.__webglDepthbuffer[xe]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[xe],F,!1);else{let he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,F,!1);else{let he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(F,E,ee){let xe=n.get(F);E!==void 0&&ct(xe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Rt(F)}function Lt(F){let E=F.texture,ee=n.get(F),xe=n.get(E);F.addEventListener("dispose",R),O(F);let he=F.textures,_e=F.isWebGLCubeRenderTarget===!0,Me=he.length>1;if(Me||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=E.version,a.memory.textures++),_e){ee.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0){ee.__webglFramebuffer[ce]=[];for(let le=0;le<E.mipmaps.length;le++)ee.__webglFramebuffer[ce][le]=i.createFramebuffer()}else ee.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ce=0;ce<E.mipmaps.length;ce++)ee.__webglFramebuffer[ce]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ce=0,le=he.length;ce<le;ce++){let ve=n.get(he[ce]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){let le=he[ce];ee.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);let ve=r.convert(le.format,le.colorSpace),G=r.convert(le.type),ue=w(le.internalFormat,ve,G,le.normalized,le.colorSpace,F.isXRRenderTarget===!0),N=vt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,ue,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,E);for(let ce=0;ce<6;ce++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)ct(ee.__webglFramebuffer[ce][le],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else ct(ee.__webglFramebuffer[ce],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);S(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ce=0,le=he.length;ce<le;ce++){let ve=he[ce],G=n.get(ve),ue=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,G.__webglTexture),Fe(ue,ve),ct(ee.__webglFramebuffer,F,ve,i.COLOR_ATTACHMENT0+ce,ue,0),S(ve)&&v(ue)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,xe.__webglTexture),Fe(ce,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)ct(ee.__webglFramebuffer[le],F,E,i.COLOR_ATTACHMENT0,ce,le);else ct(ee.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,ce,0);S(E)?v(ce):E.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Rt(F)}function $(F){let E=F.textures;for(let ee=0,xe=E.length;ee<xe;ee++){let he=E[ee];if(S(he)&&he.mipmapsAutoUpdate===!0){let _e=A(F),Me=n.get(he).__webglTexture;t.bindTexture(_e,Me),v(_e),t.unbindTexture()}}}let at=[];function ht(F){if(F.samples>0){if(be(F)===!1){let E=F.textures,ee=F.width,xe=F.height,he=i.COLOR_BUFFER_BIT,_e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(F),ce=E.length>1;if(ce)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let G=n.get(E[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,he,i.NEAREST),l===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+ve),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&at.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let G=n.get(E[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function be(F){let E=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(F){let E=a.render.frame;u.get(F)!==E&&(u.set(F,E),F.update())}function De(F,E){let ee=F.colorSpace,xe=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Us&&ee!==si&&(ot.getTransfer(ee)===gt?(xe!==on||he!==mn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",ee)),E}function ze(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=Y,this.setTexture2D=ie,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=de,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=be,this.dispose=k}function i0(i,e){function t(n,s=si){let r,a=ot.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qo)return i.BYTE;if(n===el)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===qt)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===sl)return i.RGB;if(n===on)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===Ln)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===js||n===Qs||n===er||n===tr)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ta||n===Aa||n===Ea||n===Ra||n===nr||n===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ta)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===$a||n===ir||n===Za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,d=null,h=null,p=null,y=typeof XRWebGLBinding<"u",f=new El,g={},_=t.getContextAttributes(),S=null,v=null,A=[],w=[],x=new Je,b=null,O=null,L=new Ot;L.viewport=new ft;let T=new Ot;T.viewport=new ft;let R=[L,T],D=new ha,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=A[q];return ie===void 0&&(ie=new ls,A[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=A[q];return ie===void 0&&(ie=new ls,A[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=A[q];return ie===void 0&&(ie=new ls,A[q]=ie),ie.getHandSpace()};function V(q){let ie=w.indexOf(q.inputSource);if(ie===-1)return;let ae=A[ie];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||a),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",I);for(let q=0;q<A.length;q++){let ie=w[q];ie!==null&&(w[q]=null,A[q].disconnect(ie))}P=null,k=null,f.reset();for(let q in g)delete g[q];if(e.setRenderTarget(S),h=null,d=null,m=null,s=null,v=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),O!==null){let q=O.camera;q.fov=O.fov,q.zoom=O.zoom,q.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?ii:jn,me=_.stencil?Ni:qt);let Ce={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Et(d.textureWidth,d.textureHeight,{format:on,type:mn,depthTexture:new Qt(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Et(h.framebufferWidth,h.framebufferHeight,{format:on,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(q){for(let ie=0;ie<q.removed.length;ie++){let ae=q.removed[ie],me=w.indexOf(ae);me>=0&&(w[me]=null,A[me].disconnect(ae))}for(let ie=0;ie<q.added.length;ie++){let ae=q.added[ie],me=w.indexOf(ae);if(me===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=w.length){w.push(ae),me=Ce;break}else if(w[Ce]===null){w[Ce]=ae,me=Ce;break}if(me===-1)break}let de=A[me];de&&de.connect(ae)}}function M(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ae=q.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),D.near=T.near=L.near=ie,D.far=T.far=L.far=ae,(P!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,k=D.far),D.layers.mask=q.layers.mask|6,L.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let me=q.parent,de=D.cameras;M(D,me);for(let Ce=0;Ce<de.length;Ce++)M(de[Ce],me);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&q.isPerspectiveCamera&&(O={camera:q,fov:q.fov,zoom:q.zoom}),z(q,D,me)};function z(q,ie,ae){ae===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(q){return g[q]};let U=null;function Y(q,ie){if(u=ie.getViewerPose(c||a),p=ie,u!==null){let ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let me=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let Ie=0;Ie<ae.length;Ie++){let Fe=ae[Ie],Ze=null;if(h!==null)Ze=h.getViewport(Fe);else{let je=m.getViewSubImage(d,Fe);Ze=je.viewport,Ie===0&&(e.setRenderTargetTextures(v,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(v))}let Oe=R[Ie];Oe===void 0&&(Oe=new Ot,Oe.layers.enable(Ie),Oe.viewport=new ft,R[Ie]=Oe),Oe.matrix.fromArray(Fe.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Fe.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ie===0&&(D.matrix.copy(Oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(Oe)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ie=m.getDepthInformation(ae[0]);Ie&&Ie.isValid&&Ie.texture&&f.init(Ie,s.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Ie=0;Ie<ae.length;Ie++){let Fe=ae[Ie].camera;if(Fe){let Ze=g[Fe];Ze||(Ze=new Xs,g[Fe]=Ze);let Oe=m.getCameraImage(Fe);Ze.sourceTexture=Oe}}}}for(let ae=0;ae<A.length;ae++){let me=w[ae],de=A[ae];me!==null&&de!==void 0&&de.update(me,ie,c||a)}U&&U(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let J=new Ph;J.setAnimationLoop(Y),this.setAnimationLoop=function(q){U=q},this.dispose=function(){}}},a0=new $e,kh=new qe;kh.set(-1,0,0,0,1,0,0,0,1);function o0(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,ml(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,_,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),m(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&h(f,g,v)):g.isMeshMatcapMaterial?(r(f,g),p(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,_,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===rn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===rn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,v=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(kh),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,_,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=S*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function m(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function h(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let _=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l0(i,e,t,n){let s={},r={};function a(_,S){let v=S.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,S){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",f));let A=S.program;n.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=i.createBuffer(),v=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=v.length;w<x;w++){let b=v[w];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)u(b[O],w,O,A);else u(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,v,A){if(d(_,S,v,A)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let L=x[O],T=y(L,!0);m(L,_.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function m(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function d(_,S,v,A){let w=_.value,x=S+"_"+v;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let b=A[x],O=!1;for(let L=0;L<w.length;L++)h(w[L],b,L)===!0&&(O=!0);return O}return h(w,A,x)}function h(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let A=S[v];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let S=_.uniforms,v=0,A=16;for(let x=0,b=S.length;x<b;x++){let O=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,T=O.length;L<T;L++){let R=O[L],D=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(S[x])||Array.isArray(R.value),k=v;for(let B=0,I=D.length;B<I;B++){let M=D[B],z=y(M,P),U=v%A,Y=U%z.boundary,J=U+Y;v+=Y,J!==0&&A-J<z.storage&&(v+=A-J),B===0&&(k=v),v+=z.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((v-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let w=v%A;return w>0&&(v+=A-w),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(_){let S=_.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var c0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function h0(){return Gn===null&&(Gn=new Pi(c0,16,16,Mi,In),Gn.name="DFG_LUT",Gn.minFilter=bt,Gn.magFilter=bt,Gn.wrapS=yn,Gn.wrapT=yn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Qa=class{constructor(e={}){let{canvas:t=Qc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:h=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=h,f=new Set([ya,va,xa]),g=new Set([mn,qt,ps,Ni,ma,ga]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,w=null,x=[],b=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,T=!1,R=null,D=null,P=null,k=null;this._outputColorSpace=nn;let V=0,B=0,I=null,M=-1,z=null,U=new ft,Y=new ft,J=null,q=new Qe(0),ie=0,ae=t.width,me=t.height,de=1,Ce=null,Ve=null,Ie=new ft(0,0,ae,me),Fe=new ft(0,0,ae,me),Ze=!1,Oe=new ei,je=new Zr,_t=!1,st=!1,ct=new $e,pt=new K,Ye=new ft,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Lt(){return I===null?de:1}let $=n;function at(C,X){return t.getContext(C,X)}let ht,vt,be,Tt,De,ze,F,E,ee,xe,he,_e,Me,ce,le,ve,G,ue,N,Z,j,W,oe;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ge,!1),$===null){let X="webgl2";if($=at(X,C),$===null)throw at(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(C){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Xe("WebGLRenderer: "+C.message),C}function fe(){ht=new Mm($),ht.init(),j=new i0($,ht),vt=new hm($,ht,e,j),be=new t0($,ht),vt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=$.createFramebuffer(),P=$.createFramebuffer(),k=$.createFramebuffer(),Tt=new wm($),De=new Vg,ze=new n0($,ht,be,De,vt,j,Tt),F=new _m(L),E=new Td($),W=new lm($,E),ee=new Sm($,E,Tt,W),xe=new Am($,ee,E,W,Tt),ue=new Tm($,vt,ze),le=new um(De),he=new kg(L,F,ht,vt,W,le),_e=new o0(L,De),Me=new Hg,ce=new Zg(ht),G=new om(L,F,be,xe,p,l),ve=new e0(L,xe,vt),oe=new l0($,Tt,vt,be),N=new cm($,ht,Tt),Z=new bm($,ht,Tt),Tt.programs=he.programs,L.capabilities=vt,L.extensions=ht,L.properties=De,L.renderLists=Me,L.shadowMap=ve,L.state=be,L.info=Tt}y!==mn&&(O=new Rm(y,t.width,t.height,o,s,r));let se=new Rl(L,$);this.xr=se,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C!==void 0&&(de=C,this.setSize(ae,me,!1))},this.getSize=function(C){return C.set(ae,me)},this.setSize=function(C,X,ne=!0){if(se.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,me=X,t.width=Math.floor(C*de),t.height=Math.floor(X*de),ne===!0&&(t.style.width=C+"px",t.style.height=X+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(ae*de,me*de).floor()},this.setDrawingBufferSize=function(C,X,ne){ae=C,me=X,de=ne,t.width=Math.floor(C*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(y===mn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(Ie)},this.setViewport=function(C,X,ne,Q){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,X,ne,Q),be.viewport(U.copy(Ie).multiplyScalar(Lt()).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,X,ne,Q){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,X,ne,Q),be.scissor(Y.copy(Fe).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(C){be.setScissorTest(Ze=C)},this.setOpaqueSort=function(C){Ce=C},this.setTransparentSort=function(C){Ve=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ne=!0){let Q=0;if(C){let te=!1;if(I!==null){let Te=I.texture.format;te=f.has(Te)}if(te){let Te=I.texture.type,Le=g.has(Te),we=G.getClearColor(),Ae=G.getClearAlpha(),Ne=we.r,We=we.g,it=we.b;Le?(_[0]=Ne,_[1]=We,_[2]=it,_[3]=Ae,$.clearBufferuiv($.COLOR,0,_)):(S[0]=Ne,S[1]=We,S[2]=it,S[3]=Ae,$.clearBufferiv($.COLOR,0,S))}else Q|=$.COLOR_BUFFER_BIT}X&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),G.dispose(),Me.dispose(),ce.dispose(),ze.dispose(),De.dispose(),F.dispose(),xe.dispose(),ee.dispose(),W.dispose(),oe.dispose(),he.dispose(),se.dispose(),se.removeEventListener("sessionstart",Tn),se.removeEventListener("sessionend",H),re.stop()};function ye(C){C.preventDefault(),ul("WebGLRenderer: Context Lost."),T=!0}function Se(){ul("WebGLRenderer: Context Restored."),T=!1;let C=Tt.autoReset,X=ve.enabled,ne=ve.autoUpdate,Q=ve.needsUpdate,te=ve.type;fe(),Tt.autoReset=C,ve.enabled=X,ve.autoUpdate=ne,ve.needsUpdate=Q,ve.type=te}function ge(C){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let X=C.target;X.removeEventListener("dispose",Ee),Be(X)}function Be(C){yt(C),De.remove(C)}function yt(C){let X=De.get(C).programs;X!==void 0&&(X.forEach(function(ne){he.releaseProgram(ne)}),C.isShaderMaterial&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ne,Q,te,Te){X===null&&(X=Rt);let Le=te.isMesh&&te.matrixWorld.determinantAffine()<0,we=xn(C,X,ne,Q,te);be.setMaterial(Q,Le);let Ae=ne.index,Ne=1;if(Q.wireframe===!0){if(Ae=ee.getWireframeAttribute(ne),Ae===void 0)return;Ne=2}let We=ne.drawRange,it=ne.attributes.position,Re=We.start*Ne,Ke=(We.start+We.count)*Ne;Te!==null&&(Re=Math.max(Re,Te.start*Ne),Ke=Math.min(Ke,(Te.start+Te.count)*Ne)),Ae!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,Ae.count)):it!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,it.count));let Nt=Ke-Re;if(Nt<0||Nt===1/0)return;W.setup(te,Q,we,ne,Ae);let At,St=N;if(Ae!==null&&(At=E.get(Ae),St=Z,St.setIndex(At)),te.isMesh)Q.wireframe===!0?(be.setLineWidth(Q.wireframeLinewidth*Lt()),St.setMode($.LINES)):St.setMode($.TRIANGLES);else if(te.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),be.setLineWidth(Zt*Lt()),te.isLineSegments?St.setMode($.LINES):te.isLineLoop?St.setMode($.LINE_LOOP):St.setMode($.LINE_STRIP)}else te.isPoints?St.setMode($.POINTS):te.isSprite&&St.setMode($.TRIANGLES);if(te.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Zt=te._multiDrawStarts,Ue=te._multiDrawCounts,tn=te._multiDrawCount,mt=Ae?E.get(Ae).bytesPerElement:1,bi=De.get(Q).currentProgram.getUniforms();for(let Jt=0;Jt<tn;Jt++)bi.setValue($,"_gl_DrawID",Jt),St.render(Zt[Jt]/mt,Ue[Jt])}else if(te.isInstancedMesh)St.renderInstances(Re,Nt,te.count);else if(ne.isInstancedBufferGeometry){let Zt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,Zt);St.renderInstances(Re,Nt,Ue)}else St.render(Re,Nt)};function ln(C,X,ne,Q){R!==null&&C.isNodeMaterial&&R.setObject(Q,C),_t===!0&&le.setState(C,ne,!1),C.transparent===!0&&C.side===Xt&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Mt(C,X,Q),C.side=_i,C.needsUpdate=!0,Mt(C,X,Q),C.side=Xt):Mt(C,X,Q)}this.compile=function(C,X,ne=null){ne===null&&(ne=C),R!==null&&R.renderStart(C,X,ne),w=ce.get(ne),w.init(X),b.push(w),ne.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),C!==ne&&C.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),st=this.localClippingEnabled,_t=le.init(this.clippingPlanes,st),_t===!0&&le.setGlobalState(this.clippingPlanes,X),R!==null&&ve.render(w.state.shadowsArray,ne,X);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Te=te.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let we=Te[Le];ln(we,ne,X,te),Q.add(we)}else ln(Te,ne,X,te),Q.add(Te)}),w=b.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(C,X,ne=null){let Q=this.compile(C,X,ne);return new Promise(te=>{function Te(){if(Q.forEach(function(Le){let Ae=De.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&Q.delete(Le)}),Q.size===0){te(C);return}setTimeout(Te,10)}ht.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let kt=null;function Nn(C){kt&&kt(C)}function Tn(){re.stop()}function H(){re.start()}let re=new Ph;re.setAnimationLoop(Nn),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(C){kt=C,se.setAnimationLoop(C),C===null?re.stop():re.start()},se.addEventListener("sessionstart",Tn),se.addEventListener("sessionend",H),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(C,X);let ne=se.enabled===!0&&se.isPresenting===!0,Q=O!==null&&(I===null||ne)&&O.begin(L,I);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,X,I),w=ce.get(C,b.length),w.init(X),w.state.textureUnits=ze.getTextureUnits(),b.push(w),ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?je.setFromArrayCamera(X):Oe.setFromProjectionMatrix(ct,_n,X.reversedDepth),st=this.localClippingEnabled,_t=le.init(this.clippingPlanes,st),A=Me.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Le=L.xr.getDepthSensingMesh();Le!==null&&pe(Le,X,-1/0,L.sortObjects)}pe(C,X,0,L.sortObjects),A.finish(),R!==null&&R.updateLights(w.state.lightsArray),L.sortObjects===!0&&A.sort(Ce,Ve),wt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,wt&&G.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),_t===!0&&le.beginShadows();let te=w.state.shadowsArray;if(ve.render(te,C,X),_t===!0&&le.endShadows(),(Q&&O.hasRenderPass())===!1){let Le=A.opaque,we=A.transmissive;if(w.setupLights(),X.isArrayCamera){let Ae=X.cameras;if(we.length>0)for(let Ne=0,We=Ae.length;Ne<We;Ne++){let it=Ae[Ne];tt(Le,we,C,it)}wt&&G.render(C);for(let Ne=0,We=Ae.length;Ne<We;Ne++){let it=Ae[Ne];ke(A,C,it,it.viewport)}}else we.length>0&&tt(Le,we,C,X),wt&&G.render(C),ke(A,C,X)}I!==null&&B===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),Q&&O.end(L),C.isScene===!0&&C.onAfterRender(L,C,X),W.resetDefaultState(),M=-1,z=null,b.pop(),b.length>0?(w=b[b.length-1],ze.setTextureUnits(w.state.textureUnits),_t===!0&&le.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,R!==null&&R.renderEnd()};function pe(C,X,ne,Q){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Le=X.isArrayCamera?je:Oe;if(!C.frustumCulled||C.intersectsFrustum(Le)){Q&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);let we=xe.update(C),Ae=C.material;Ae.visible&&A.push(C,we,Ae,ne,Ye.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Le=X.isArrayCamera?je:Oe;if(!C.frustumCulled||C.intersectsFrustum(Le)){let we=xe.update(C),Ae=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ye.copy(we.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Ae)){let Ne=we.groups;for(let We=0,it=Ne.length;We<it;We++){let Re=Ne[We],Ke=Ae[Re.materialIndex];Ke&&Ke.visible&&A.push(C,we,Ke,ne,Ye.z,Re,X)}}else Ae.visible&&A.push(C,we,Ae,ne,Ye.z,null,X)}}}let Te=C.children;for(let Le=0,we=Te.length;Le<we;Le++)pe(Te[Le],X,ne,Q)}function ke(C,X,ne,Q){let{opaque:te,transmissive:Te,transparent:Le}=C;w.setupLightsView(ne),_t===!0&&le.setGlobalState(L.clippingPlanes,ne),Q&&be.viewport(U.copy(Q)),te.length>0&&He(te,X,ne),Te.length>0&&He(Te,X,ne),Le.length>0&&He(Le,X,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function tt(C,X,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Re=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new Et(1,1,{generateMipmaps:!0,type:Re?In:mn,minFilter:an,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Te=w.state.transmissionRenderTarget[Q.id],Le=Q.viewport||U;Te.setSize(Le.z*L.transmissionResolutionScale,Le.w*L.transmissionResolutionScale);let we=L.getRenderTarget(),Ae=L.getActiveCubeFace(),Ne=L.getActiveMipmapLevel();L.setRenderTarget(Te),L.getClearColor(q),ie=L.getClearAlpha(),ie<1&&L.setClearColor(16777215,.5),L.clear(),wt&&G.render(ne);let We=L.toneMapping;L.toneMapping=Vn;let it=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),_t===!0&&le.setGlobalState(L.clippingPlanes,Q),He(C,ne,Q),ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,Nt=X.length;Ke<Nt;Ke++){let At=X[Ke],{object:St,geometry:Zt,material:Ue,group:tn}=At;if(Ue.side===Xt&&St.layers.test(Q.layers)){let mt=Ue.side;Ue.side=rn,Ue.needsUpdate=!0,nt(St,ne,Q,Zt,Ue,tn),Ue.side=mt,Ue.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(Te),ze.updateRenderTargetMipmap(Te))}L.setRenderTarget(we,Ae,Ne),L.setClearColor(q,ie),it!==void 0&&(Q.viewport=it),L.toneMapping=We}function He(C,X,ne){let Q=X.isScene===!0?X.overrideMaterial:null;for(let te=0,Te=C.length;te<Te;te++){let Le=C[te],{object:we,geometry:Ae,group:Ne}=Le,We=Le.material;We.allowOverride===!0&&Q!==null&&(We=Q),we.layers.test(ne.layers)&&nt(we,X,ne,Ae,We,Ne)}}function nt(C,X,ne,Q,te,Te){R!==null&&te.isNodeMaterial&&R.setObject(C,te),C.onBeforeRender(L,X,ne,Q,te,Te),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(L,X,ne,Q,C,Te),te.transparent===!0&&te.side===Xt&&te.forceSinglePass===!1?(te.side=rn,te.needsUpdate=!0,L.renderBufferDirect(ne,X,Q,te,C,Te),te.side=_i,te.needsUpdate=!0,L.renderBufferDirect(ne,X,Q,te,C,Te),te.side=Xt):L.renderBufferDirect(ne,X,Q,te,C,Te),C.onAfterRender(L,X,ne,Q,te,Te)}function rt(C){let X=0;for(let ne of C)ne.texture!==null&&X++;return X}function Mt(C,X,ne){X.isScene!==!0&&(X=Rt);let Q=De.get(C),te=w.state.lights,Te=w.state.shadowsArray,Le=te.state.version,we=he.getParameters(C,te.state,Te,X,ne,w.state.lightProbeGridArray),Ae=he.getProgramCacheKey(we),Ne=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=F.get(C.envMap||Q.environment,We),Q.envMapRotation=Q.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",Ee),Ne=new Map,Q.programs=Ne,Q.programVariants=new Map);let it=Ne.get(Ae);if(it!==void 0){if(Q.currentProgram===it&&Q.lightsStateVersion===Le)return Un(C,we),it}else we.uniforms=he.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,ne,we),C.onBeforeCompile(we,L),it=he.acquireProgram(we,Ae),Ne.set(Ae,it),Q.uniforms=we.uniforms;let Re=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=le.uniform),Un(C,we),Q.needsLights=bs(C),Q.lightsStateVersion=Le,Q.needsLights&&(Re.ambientLightColor.value=te.state.ambient,Re.lightProbe.value=te.state.probe,Re.sunLights.value=te.state.sun,Re.sunLightShadows.value=te.state.sunShadow,Re.directionalLights.value=te.state.directional,Re.directionalLightShadows.value=te.state.directionalShadow,Re.spotLights.value=te.state.spot,Re.spotLightShadows.value=te.state.spotShadow,Re.rectAreaLights.value=te.state.rectArea,Re.ltc_1.value=te.state.rectAreaLTC1,Re.ltc_2.value=te.state.rectAreaLTC2,Re.pointLights.value=te.state.point,Re.pointLightShadows.value=te.state.pointShadow,Re.hemisphereLights.value=te.state.hemi,Re.sunShadowMatrix.value=te.state.sunShadowMatrix,Re.sunShadowCascade.value=te.state.sunShadowCascade,Re.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Re.spotLightMatrix.value=te.state.spotLightMatrix,Re.spotLightMap.value=te.state.spotLightMap,Re.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=rt(w.state.lightProbeGridArray),Q.currentProgram=it,Q.uniformsList=null,it}function ai(C,X,ne,Q,te){let Te=De.get(C),Le=Te.currentProgram.id+","+Q+","+te,we=Te.programVariants.get(Le);return we===void 0?(we=Mt(C,X,ne),Te.programVariants.set(Le,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Q,Te.toneMapping=te),we}function gn(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=xs.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Un(C,X){let ne=De.get(C);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function xn(C,X,ne,Q,te){X.isScene!==!0&&(X=Rt),ze.resetTextureUnits();let Te=X.fog,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,we=I===null?L.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ot.workingColorSpace,Ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ne=F.get(Q.envMap||Le,Ae),We=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Re=!!ne.morphAttributes.position,Ke=!!ne.morphAttributes.normal,Nt=!!ne.morphAttributes.color,At=Vn;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(At=L.toneMapping);let St=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Zt=St!==void 0?St.length:0,Ue=De.get(Q),tn=w.state.lights;if(_t===!0&&(st===!0||C!==z)){let It=C===z&&Q.id===M;le.setState(Q,C,It)}let mt=!1,bi=!1;Q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==tn.state.version||te.isBatchedMesh&&Ue.batching===!1||!te.isBatchedMesh&&Ue.batching===!0||te.isBatchedMesh&&Ue.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ue.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ue.instancing===!1||!te.isInstancedMesh&&Ue.instancing===!0||te.isSkinnedMesh&&Ue.skinning===!1||!te.isSkinnedMesh&&Ue.skinning===!0||te.isInstancedMesh&&Ue.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ue.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ue.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ue.instancingMorph===!1&&te.morphTexture!==null||Ue.envMap!==Ne||Q.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==it||Ue.morphTargets!==Re||Ue.morphNormals!==Ke||Ue.morphColors!==Nt||Ue.morphTargetsCount!==Zt||Ue.numLightProbeGrids!==rt(w.state.lightProbeGridArray)?mt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==At)&&(bi=!0):(mt=!0,Ue.__version=Q.version);let Jt=Ue.currentProgram;(mt===!0||bi===!0)&&(Jt=bi===!0?ai(Q,X,te,we,At):Mt(Q,X,te),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,Jt,Ue));let hr=!1,oi=!1,wi=!1,dt=Jt.getUniforms(),Yt=Ue.uniforms;if(be.useProgram(Jt.program)&&(hr=!0,oi=!0,wi=!0),Q.id!==M&&(M=Q.id,oi=!0),hr||z!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue($,"projectionMatrix",C.projectionMatrix),dt.setValue($,"viewMatrix",C.matrixWorldInverse);let Vt=dt.map.cameraPosition;Vt!==void 0&&Vt.setValue($,pt.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&dt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,oi=!0,wi=!0)}if(Ue.needsLights&&(tn.state.sunShadowMap.length>0&&dt.setValue($,"sunShadowMap",tn.state.sunShadowMap,ze),tn.state.directionalShadowMap.length>0&&dt.setValue($,"directionalShadowMap",tn.state.directionalShadowMap,ze),tn.state.spotShadowMap.length>0&&dt.setValue($,"spotShadowMap",tn.state.spotShadowMap,ze),tn.state.pointShadowMap.length>0&&dt.setValue($,"pointShadowMap",tn.state.pointShadowMap,ze)),te.isSkinnedMesh){dt.setOptional($,te,"bindMatrix"),dt.setOptional($,te,"bindMatrixInverse");let It=te.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue($,"boneTexture",It.boneTexture,ze))}te.isBatchedMesh&&(dt.setOptional($,te,"batchingTexture"),dt.setValue($,"batchingTexture",te._matricesTexture,ze),dt.setOptional($,te,"batchingIdTexture"),dt.setValue($,"batchingIdTexture",te._indirectTexture,ze),dt.setOptional($,te,"batchingColorTexture"),te._colorsTexture!==null&&dt.setValue($,"batchingColorTexture",te._colorsTexture,ze));let An=ne.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ue.update(te,ne,Jt),(oi||Ue.receiveShadow!==te.receiveShadow)&&(Ue.receiveShadow=te.receiveShadow,dt.setValue($,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(Yt.envMapIntensity.value=X.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=h0()),oi){if(dt.setValue($,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&Ss(Yt,wi),Te&&Q.fog===!0&&_e.refreshFogUniforms(Yt,Te),_e.refreshMaterialUniforms(Yt,Q,de,me,w.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let It=v,Vt=0;for(let Xn of w.state.lightProbeGridArray)Xn.texture!==null&&(It.textures[Vt]=Xn.texture,It.min[Vt]=Xn.boundingBox.min,It.max[Vt]=Xn.boundingBox.max,It.resolution[Vt]=Xn.resolution,Vt++);for(let Xn in It)It[Xn].length=Vt;Yt.probesSH.value=It.textures,Yt.probesMin.value=It.min,Yt.probesMax.value=It.max,Yt.probesResolution.value=It.resolution}xs.upload($,gn(Ue),Yt,ze)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xs.upload($,gn(Ue),Yt,ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue($,"center",te.center),dt.setValue($,"modelViewMatrix",te.modelViewMatrix),dt.setValue($,"normalMatrix",te.normalMatrix),dt.setValue($,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let It=Q.uniformsGroups;for(let Vt=0,Xn=It.length;Vt<Xn;Vt++){let Xl=It[Vt];oe.update(Xl,Jt),oe.bind(Xl,Jt)}}return Jt}function Ss(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function bs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,X,ne){let Q=De.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),De.get(C.texture).__webglTexture=X,De.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let ne=De.get(C);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ne=0){I=C,V=X,B=ne;let Q=null,te=!1,Te=!1;if(C){let we=De.get(C);if(we.__useDefaultFramebuffer!==void 0){be.bindFramebuffer($.FRAMEBUFFER,we.__webglFramebuffer),U.copy(C.viewport),Y.copy(C.scissor),J=C.scissorTest,be.viewport(U),be.scissor(Y),be.setScissorTest(J),M=-1;return}else if(we.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(we.__hasExternalTextures)ze.rebindTextures(C,De.get(C.texture).__webglTexture,De.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(we.__boundDepthTexture!==We){if(We!==null&&De.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Te=!0);let Ne=De.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ne[X])?Q=Ne[X][ne]:Q=Ne[X],te=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?Q=De.get(C).__webglMultisampledFramebuffer:Array.isArray(Ne)?Q=Ne[ne]:Q=Ne,U.copy(C.viewport),Y.copy(C.scissor),J=C.scissorTest}else U.copy(Ie).multiplyScalar(de).floor(),Y.copy(Fe).multiplyScalar(de).floor(),J=Ze;if(ne!==0&&(Q=D),be.bindFramebuffer($.FRAMEBUFFER,Q)&&be.drawBuffers(C,Q),be.viewport(U),be.scissor(Y),be.setScissorTest(J),te){let we=De.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,we.__webglTexture,ne)}else if(Te){let we=X;for(let Ae=0;Ae<C.textures.length;Ae++){let Ne=De.get(C.textures[Ae]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,ne,we)}}else if(C!==null&&ne!==0){let we=De.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,we.__webglTexture,ne)}M=-1};function ws(C){let X=De.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=vt.textureFormatReadable(C.format),X.__typeReadable=vt.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,ne,Q,te,Te,Le,we=0){if(!(C&&C.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer($.FRAMEBUFFER,Ae);try{let Ne=C.textures[we],We=Ne.format,it=Ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Re=ws(Ne);if(Re.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-Q&&ne>=0&&ne<=C.height-te&&$.readPixels(X,ne,Q,te,j.convert(We),j.convert(it),Te)}finally{let Ne=I!==null?De.get(I).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(C,X,ne,Q,te,Te,Le,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(X>=0&&X<=C.width-Q&&ne>=0&&ne<=C.height-te){be.bindFramebuffer($.FRAMEBUFFER,Ae);let Ne=C.textures[we],We=Ne.format,it=Ne.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Re=ws(Ne);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.bufferData($.PIXEL_PACK_BUFFER,Te.byteLength,$.STREAM_READ),$.readPixels(X,ne,Q,te,j.convert(We),j.convert(it),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Nt=I!==null?De.get(I).__webglFramebuffer:null;be.bindFramebuffer($.FRAMEBUFFER,Nt);let At=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await th($,At,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ke),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Te),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ke),$.deleteSync(At),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ne=0){let Q=Math.pow(2,-ne),te=Math.floor(C.image.width*Q),Te=Math.floor(C.image.height*Q),Le=X!==null?X.x:0,we=X!==null?X.y:0;ze.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,ne,0,0,Le,we,te,Te),be.unbindTexture()},this.copyTextureToTexture=function(C,X,ne=null,Q=null,te=0,Te=0){let Le,we,Ae,Ne,We,it,Re,Ke,Nt,At=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(ne!==null)Le=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Ae=ne.isBox3?ne.max.z-ne.min.z:1,Ne=ne.min.x,We=ne.min.y,it=ne.isBox3?ne.min.z:0;else{let dt=Math.pow(2,-te);Le=Math.floor(At.width*dt),we=Math.floor(At.height*dt),C.isDataArrayTexture?Ae=At.depth:C.isData3DTexture?Ae=Math.floor(At.depth*dt):Ae=1,Ne=0,We=0,it=0}Q!==null?(Re=Q.x,Ke=Q.y,Nt=Q.z):(Re=0,Ke=0,Nt=0);let St=j.convert(X.format),Zt=j.convert(X.type),Ue;X.isData3DTexture?(ze.setTexture3D(X,0),Ue=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ze.setTexture2DArray(X,0),Ue=$.TEXTURE_2D_ARRAY):(ze.setTexture2D(X,0),Ue=$.TEXTURE_2D),be.activeTexture($.TEXTURE0),be.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),be.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),be.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let tn=be.getParameter($.UNPACK_ROW_LENGTH),mt=be.getParameter($.UNPACK_IMAGE_HEIGHT),bi=be.getParameter($.UNPACK_SKIP_PIXELS),Jt=be.getParameter($.UNPACK_SKIP_ROWS),hr=be.getParameter($.UNPACK_SKIP_IMAGES);be.pixelStorei($.UNPACK_ROW_LENGTH,At.width),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,At.height),be.pixelStorei($.UNPACK_SKIP_PIXELS,Ne),be.pixelStorei($.UNPACK_SKIP_ROWS,We),be.pixelStorei($.UNPACK_SKIP_IMAGES,it);let oi=C.isDataArrayTexture||C.isData3DTexture,wi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let dt=De.get(C),Yt=De.get(X),An=De.get(dt.__renderTarget),It=De.get(Yt.__renderTarget);be.bindFramebuffer($.READ_FRAMEBUFFER,An.__webglFramebuffer),be.bindFramebuffer($.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Vt=0;Vt<Ae;Vt++)oi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(C).__webglTexture,te,it+Vt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.get(X).__webglTexture,Te,Nt+Vt)),$.blitFramebuffer(Ne,We,Ne+Le,We+we,Re,Ke,Re+Le,Ke+we,$.DEPTH_BUFFER_BIT,$.NEAREST);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||De.has(C)){let dt=De.get(C),Yt=De.get(X);be.bindFramebuffer($.READ_FRAMEBUFFER,P),be.bindFramebuffer($.DRAW_FRAMEBUFFER,k);for(let An=0;An<Ae;An++)oi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.__webglTexture,te,it+An):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dt.__webglTexture,te),wi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Yt.__webglTexture,Te,Nt+An):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Yt.__webglTexture,Te),te!==0?$.blitFramebuffer(Ne,We,Ne+Le,We+we,Re,Ke,Re+Le,Ke+we,$.COLOR_BUFFER_BIT,$.NEAREST):wi?$.copyTexSubImage3D(Ue,Te,Re,Ke,Nt+An,Ne,We,Le,we):$.copyTexSubImage2D(Ue,Te,Re,Ke,Ne,We,Le,we);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else wi?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,Zt,At.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,At.data):$.texSubImage3D(Ue,Te,Re,Ke,Nt,Le,we,Ae,St,Zt,At):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Te,Re,Ke,Le,we,St,Zt,At.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Te,Re,Ke,At.width,At.height,St,At.data):$.texSubImage2D($.TEXTURE_2D,Te,Re,Ke,Le,we,St,Zt,At);be.pixelStorei($.UNPACK_ROW_LENGTH,tn),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,mt),be.pixelStorei($.UNPACK_SKIP_PIXELS,bi),be.pixelStorei($.UNPACK_SKIP_ROWS,Jt),be.pixelStorei($.UNPACK_SKIP_IMAGES,hr),Te===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(Ue),be.unbindTexture()},this.initRenderTarget=function(C){De.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){V=0,B=0,I=null,be.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var u0="\u5BFC\u89C8\u8D44\u6E90/model/",Fi=new Map;function lr(i){return new Promise((e,t)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),t(new Error("\u65E0\u6CD5\u8BFB\u53D6 "+i))},n.src=u0+i+".js",document.head.append(n)})}function no(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Vh(i){function e(r){let{pos:a,col:o,idx:l,surf:c}=r,u=new Int32Array(o.length);function m(y){let f=y;for(;u[f]>0;)f=u[f]-1;for(;y!==f;){let g=u[y]-1;u[y]=f+1,y=g}return f}for(let y=0;y<l.length;y+=3){if(o[l[y]]>>>24!==2)continue;let f=m(l[y]);for(let g=1;g<=2;g++){let _=m(l[y+g]);f!==_&&(u[Math.max(f,_)]=Math.min(f,_)+1,f=Math.min(f,_))}}let d=new Float32Array(a.length),h=new Float32Array(a.length),p=new Uint8Array(o.length);for(let y=0;y<o.length;y++){if(o[y]>>>24!==2)continue;let f=m(y),g=3*y,_=3*f;for(let S=0;S<3;S++){let v=a[g+S];y===f?d[_+S]=h[_+S]=v:(v<d[_+S]&&(d[_+S]=v),v>h[_+S]&&(h[_+S]=v))}}for(let y=0;y<o.length;y++){if(o[y]>>>24!==2)continue;let f=u[y]?u[y]-1:y;if(y===f){let g=3*f,_=h[g]-d[g],S=h[g+1]-d[g+1],v=h[g+2]-d[g+2];if(v<5.21&&_*_+S*S<42){let A=Math.round((h[g]+d[g])/11),w=Math.round((h[g+1]+d[g+1])/11),x=Math.floor((h[g+2]+d[g+2])*.125+.021),b=Math.imul(A,73856093)^Math.imul(w,19349663)^Math.imul(x,83492791);b=Math.imul(b^b>>>16,1597334677);let O=(b>>>16)%211;p[f]=1+O+(y*3631>>>6)%32,v<.44&&(p[f]=1)}}c[y]=c[y]&16777215|p[f]<<24}}let t,n;async function s(r,a,o){let l=i(a),c=new DecompressionStream("gzip"),u=await new Response(new Blob([l]).stream().pipeThrough(c)).arrayBuffer(),m=new DataView(u),d=new Uint8Array(u),h=m.getUint32(0,!0),p=JSON.parse(new TextDecoder().decode(d.subarray(4,h+4)));if(r!==p.key||p.version!==3)throw Error("\u4E0D\u517C\u5BB9\u7684\u4E09\u7EF4\u6570\u636E\u7248\u672C");if(p.palette){let S=(v,A,w,x)=>v|A<<8|w<<16|x<<24;t=p.palette.map(v=>S(v[0],v[1],v[2],v[3])),n=p.palette.map(v=>S(v[4],v[5],v[6],v[7])),delete p.palette,p.colors=[t,n]}else!t&&o&&([t,n]=o);if(!t)throw Error("\u8BF7\u5148\u8F7D\u5165\u57FA\u7840\u6570\u636E");let y=[],f=h+4,g=1/p.scale;function _(S,v,A,w,x){if(f+4*w>d.length)throw Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");let b=0;for(let O=f;O<f+w;++O)b+=d[O]|d[O+w]<<8|d[O+2*w]<<16|d[O+3*w]<<24,S[A]=b*x,A+=v;f+=4*w}for(let S of p.meshes)if(S.points)S.transforms=new Float32Array(u.slice(f,f+28*S.points)),f+=28*S.points,y.push(S.transforms.buffer);else{let v=S.n,A=S.pos=new Float32Array(v*3);for(let L=0;L<3;++L)_(A,3,L,v,S.micro||S.relief?g/64:g);let w=!1,x=S.col=new Uint32Array(v),b=S.surf=new Uint32Array(v);for(let L=0;L<v;++L){let T=m.getUint16(f,!0);f+=2,x[L]=t[T],b[L]=n[T],x[L]>>>24===2&&(w=!0)}let O=S.idx=v<65535?new Uint16Array(S.t*3):new Uint32Array(S.t*3);_(O,1,0,S.t*3,1),w&&!S.proto&&e(S),y.push(A.buffer,x.buffer,b.buffer,O.buffer)}if(f!==d.length)throw Error("\u6587\u4EF6\u957F\u5EA6\u4E0D\u7B26");return{meta:p,list:y}}return s}function d0(i,e){let t=i(e);self.onmessage=async n=>{let{id:s,packed:r,colors:a}=n.data;try{let{meta:o,list:l}=await t(s,r,a);self.postMessage({id:s,meta:o},l)}catch(o){self.postMessage({id:s,error:String(o)})}}}var io=class{constructor(){if(this.cache=new Map,this.decode=Vh(no),this.pool=[],window.Worker){let e=navigator.hardwareConcurrency>=8&&navigator.deviceMemory>=8&&!matchMedia("(pointer:coarse)").matches,t=new Blob(["(",d0.toString(),")(",Vh.toString(),",",no.toString(),")"],{type:"text/javascript"}),n=URL.createObjectURL(t);try{for(let s=0;s<(e?2:1);s++){let r=new Worker(n);this.pool.push(r),r.onmessage=({data:a})=>this.done(a),r.onerror=()=>{this.pool=this.pool.filter(a=>a!==r),r.terminate();for(let[a,o]of Fi)o.worker===r&&this.fallback(a,o.packed)}}}catch{}finally{URL.revokeObjectURL(n)}}window.JD_BUFFER=(e,t)=>{let n=Fi.get(e);if(!n)return;n.packed=t;let s=Array.from(Fi.values(),a=>a.worker),r=this.pool.find(a=>!s.includes(a))||this.pool[0];r?(n.worker=r,r.postMessage({id:e,packed:t,colors:this.colors})):this.fallback(e,t)}}async start(){return await lr("manifest"),this.manifest=window.JD_MANIFEST.groups,this.load("core")}async fallback(e,t){try{let{meta:n}=await this.decode(e,t,this.colors);this.done({id:e,meta:n})}catch(n){this.done({id:e,error:String(n)})}}done({id:e,meta:t,error:n}){let s=Fi.get(e);s&&(Fi.delete(e),n?(this.cache.delete(e),s.reject(new Error(n))):(t.colors&&(this.colors=t.colors,delete t.colors),s.resolve(t)))}prepare(e){e&&this.pool.length>1&&Fi.size<2&&!this.cache.has(e)&&this.load(e).catch(()=>{})}load(e){if(this.cache.has(e))return this.cache.get(e);let t=new Promise((n,s)=>{if(!this.manifest?.[e])return s(new Error("\u672A\u627E\u5230\u4E09\u7EF4\u5206\u533A "+e));Fi.set(e,{resolve:n,reject:s}),lr(e).catch(r=>this.done({id:e,error:r.message}))});return this.cache.set(e,t),t}};function Gh(){return new Promise((i,e)=>{window.JD_TEXTURES=t=>{delete window.JD_TEXTURES,i(t)},lr("surface").catch(e)})}var ro=()=>new K,Wh=i=>new $t(ro().fromArray(i.b),ro().fromArray(i.b,3)),f0=(i,e)=>i.getCenter(e||ro()),Cl=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4]),Math.max(0,i[2]-e.z,e.z-i[5])),so=(i,e)=>Math.hypot(Math.max(0,i[0]-e.x,e.x-i[3]),Math.max(0,i[1]-e.y,e.y-i[4])),p0=new Set(["trees","fringe","hedges","grass","flowers","reeds","veg","blooms"]),m0=new Set(["inside","reading","books","furniture","seats"]);var Hh={trees:[4e3,156,20],fringe:[1320,18,0],city:[861,20,0],hedges:[1250,23,0],grass:[40,7,0],veg:[326,21,0],flowers:[171,21,0],blooms:[311,56,0],reeds:[129,20,0],air:[497,82,0],street:[515,69,0],cars:[2480,81,0],bikes:[213,44,0],seats:[209,62,0],stones:[388,48,0],people:[94,13.8,0],reading:[126,61,0],books:[135,20,0],furniture:[158,61,0]};function g0(i){let e=new sn;e.setAttribute("position",new Ht(i.pos,3)),e.setAttribute("dye",new Ht(new Uint8Array(i.col.buffer),4)),e.setAttribute("recipe",new Ht(new Uint8Array(i.surf.buffer),4)),e.setIndex(new Ht(i.idx,1));let t=i.k==="25"&&i.l==="inside"&&i.col.some(n=>n>>>24===17);if(t||i.l==="people"||i.micro||i.k==="birds"&&i.l==="fine"||i.k==="peak"&&i.a?.includes("\u5B54\u6D1E")){if(e.computeVertexNormals(),t){let n=e.getAttribute("normal");for(let s=0;s<n.count;s++)i.col[s]>>>24!==17&&n.setXYZ(s,0,0,0)}e.setAttribute("curveNormal",e.getAttribute("normal")),e.deleteAttribute("normal")}return e.boundingBox=Wh(i),e.boundingSphere=e.boundingBox.getBoundingSphere(new Mn),e}var Pl=class{constructor(e,t){this.r=e,this.db=t,this.slots=[],this.bounds=Wh(e),this.phase=new Uint8Array(e.points),e.l==="trees"&&(this.fullTrees=new Uint8Array(e.points)),this.previous=new Uint8Array(e.points),this.previous.fill(255),this.entries=e.transforms,this.rebuild()}rebuild(){for(let t=0;t<this.r.assets.length;t++)this.slots[t]||(this.slots[t]=this.db.spawn(this.r,t));this.previous.fill(255);let e=this.slots[0]?.geometry.boundingSphere.radius||1;this.radius=e*2.62,this.cull=this.bounds.clone().expandByScalar(this.radius),(this.r.l==="fringe"||this.r.l==="city")&&this.connectTree(),this.pickable=["people","furniture","books","reading","seats","bikes","street","cars","air","stones"].includes(this.r.l)||this.r.k==="farm"&&["veg","flowers"].includes(this.r.l)}connectTree(){if(this.canopy)return;this.woods=this.r.l==="city"&&this.r.a.includes("\u80CC\u666F\u6797");let e=this.woods?0:1,t=this.slots[e]?.geometry;if(!t||!this.db.canopyByTree)return;let n=t.name.split(".")[0].replace(" \xB7 \u7B80\u6A21"," \xB7 \u679D\u53F6"),s=this.db.canopyByTree.get(n);s&&(this.canopy=s,this.slots[e].geometry=s.geo,this.previous.fill(255))}setVisible(e,t){let{frustum:n,mat:s,eye:r,mode:a,level:o,focus:l,quality:c}=t,u=this.r,m=u.l,d=Hh[m]||Hh.furniture,h=c<.34?.68:c>.9?1.11:.933,p=c<.34,y=d[0]*(m==="trees"?2:h)*(p&&m==="hedges"?.203:p&&a.inside&&["cars","street","city"].includes(m)?.55:1),f=Math.min(this.radius,40),g=a.isolate&&a.key;if(!e||!n.intersectsBox(this.cull)||Cl(u.b,r)>y+f||g&&!m0.has(m)&&m!=="air"&&m!=="people"||t.shadow&&(t.nearShadow?["fringe","city","grass","reeds","books"]:["people","grass","flowers","stones","reeds","fringe","city","bikes","reading","books","furniture"]).includes(m)){this.slots.forEach(R=>{R&&(R.visible=!1)});return}let _=this.entries,S=this.phase,v=this.canopy?t.shadow?0:c>.55?7100:961:d[1]*h*(t.shadow?.51:1),A=d[2]*h,w=this.slots[1]&&(m==="people"||this.canopy||c>.24),x=this.slots[2]&&(!t.shadow||t.nearShadow)&&c>.57,b=!1,O=c<.22,L=t.dot.center,T=n.planes;for(let R=0,D=0;R<u.points;R++,D+=7){let P=_[D],k=_[D+1],V=_[D+2],B=0;if(V<=a.cut+.35){let I=P-r.x,M=k-r.y,z=V-r.z,U=I*I+M*M+z*z;if(U<=y*y&&(m!=="people"||U>.182))if(g&&u.k!==g&&!t.regionBox?.containsPoint(L.set(P,k,V)))B=0;else{let Y=!0;for(let J=0;J<6;J++){let q=T[J],ie=q.normal;if(ie.x*P+ie.y*k+ie.z*V+q.constant<-f){Y=!1;break}}Y&&(B=1,w&&U<=v*v&&(B=2),x&&(m==="trees"?this.fullTrees[R]:U<=A*A)&&(B=3),t.nearShadow&&m==="trees"&&B===1&&U<210&&t.nearShadow<2&&(B=0),(m==="grass"||m==="hedges")&&B>1&&(t.blades++>t.grassLimit||t.shadow)&&U>11&&(B=1),m==="veg"&&B>1&&(t.shadow||U>(c>.9?101:30))&&(B=1),m==="people"&&U>81&&t.people++>=t.peopleLimit&&(B=0),O&&m==="trees"&&R%2&&U>19e5&&(B=0))}}S[R]=B,S[R]!==this.previous[R]&&(b=!0)}if(b){let R=[0,0,0,0];for(let D=0,P=0;D<S.length;D++,P+=7){let k=S[D]-1;if(k<0)continue;let B=this.slots[k].instanceMatrix.array,I=R[k]++*16,M=_[P+3],z=Math.cos(M),U=Math.sin(M);B[I]=z*_[P+4],B[I+1]=U*_[P+4],B[I+4]=-U*_[P+5],B[I+5]=z*_[P+5],B[I+10]=_[P+6],B[I+12]=_[P],B[I+13]=_[P+1],B[I+14]=_[P+2]}this.slots.forEach((D,P)=>{D&&(D.count=R[P],D.count&&(D.boundingSphere=null,D.instanceMatrix.clearUpdateRanges(),D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0))}),this.previous.set(S)}this.slots.forEach((R,D)=>{R&&(R.visible=R.count>0,R.visible&&(R.material=this.canopy&&D===(this.woods?0:1)?this.canopy.mat:s.base))})}},ao=class{constructor(e,t,n,s,r){this.scene=e,this.manager=t,this.mat=n,this.onReady=s,this.tell=r,this.sites=new Map,this.meshes=[],this.packs=new Map,this.prefabs=new Map,this.batches=[],this.fit=[],this.loaded=new Set,this.failures=new Set,this.queue=[],this.running=!1,this.dot=new Mn,this.frustum=new ei,this.combine=new $e,this.cells=Object.entries(t.manifest).filter(([a])=>a.startsWith("q"))}spawn(e,t){let n=this.prefabs.get(e.assets[t]);if(!n)return null;let s=new Ii(n,this.mat.base,e.points);return s.name=e.a,s.count=0,s.visible=!1,s.instanceMatrix.setUsage(cl),s.frustumCulled=!1,s.userData=e,s.matrixAutoUpdate=!1,this.scene.add(s),s}take(e){let t=e.key;if(this.loaded.has(t))return;this.loaded.add(t);let n=[];for(let s of e.meshes){if(s.points)continue;let r=g0(s);if(s.proto){r.name=s.a,this.prefabs.set(s.proto,r);continue}let a=new Wt(r,s.glass?this.mat.glass:this.mat.base);a.name=s.a,a.matrixAutoUpdate=!!s.move,a.visible=!1,a.userData=s;let o=r.boundingBox;if(s.k&&s.l==="building"&&t==="core"&&(this.sites.has(s.k)?this.sites.get(s.k).union(o):this.sites.set(s.k,o.clone())),t==="core"&&s.l==="ground"&&s.a.includes("\u5E95\u5EA7"))for(let l=0;l<s.n;l+=4)this.fit.push(ro().fromArray(s.pos,l*3).setZ(0));s.glass&&(a.renderOrder=23),this.meshes.push(a),n.push(a),this.scene.add(a)}if(t==="core"&&!this.fit.length)for(let s of this.sites.values())this.fit.push(s.min,s.max);for(let s of e.meshes)s.points&&this.batches.push(new Pl(s,this));for(let s of this.batches)s.slots.some(r=>!r)&&s.rebuild();this.packs.set(t,n)}request(e,t,n,s){let r=t.position,a=n.performance==="fine",o=[],l=[],c=[],u=e.d<1830||a;u&&o.push("skin"),(e.d<343||n.walk)&&o.push("lives");let m=this.sites.get(n.key),d=n.walk||e.d<181;for(let[p,y]of this.cells){let f=y.b;if(!f.length)continue;let g=so(f,r),_=so(f,e),S=g<129||_<(d?132:86)&&e.d<358,v=m&&so(f,f0(m))<25&&e.d<610;n.inside&&y.rooms?.includes(n.key)?l.push(p):(n.inside||v)&&y.sites?.includes(n.key)?c.push(p):(S||v)&&o.push(p)}this.manager.manifest.fittings&&(u||n.walk)&&(n.inside?l.push("fittings"):o.push("fittings")),o.unshift(...l,...c),s&&o.push("city"),n.trees&&(e.d<589||n.performance!=="fast")&&o.push("plants"),n.trees&&n.performance!=="fast"&&o.push("leaves");let h=o.join(",");h!==this.last&&(this.last=h,this.queue=o.filter(p=>!this.loaded.has(p)&&!this.failures.has(p)&&this.busy!==p),this.fetchNext())}async prepareGround(e,t,n){let s=new Set(["skin"]);for(let[r,a]of this.cells)(t.inside&&a.rooms?.includes(t.key)||a.b.length&&so(a.b,e)<10)&&s.add(r);this.manager.manifest.fittings&&s.add("fittings");for(let r of s){if(!n())return;if(this.loaded.has(r))continue;let a=await this.manager.load(r);this.loaded.has(r)||(this.take(a),this.onReady(r))}}async fetchNext(){if(this.running)return;this.running=!0;let e=this.queue.length;for(;this.queue.length;){let t=this.queue.shift();if(!this.loaded.has(t)){this.busy=t,this.tell(this.queue.length+1,Math.max(this.queue.length+1,e),t);try{let n=this.manager.load(t);this.manager.prepare(this.queue[0]);let s=await n;this.take(s),this.onReady(t)}catch(n){console.error("\u4E09\u7EF4\u5206\u533A",t,n),this.failures.add(t)}}}this.tell(0,e,"",this.failures.size),this.running=!1,this.busy=""}rankTrees(e,t){let n=[],s=this.frustum.planes;for(let a of this.batches){if(!a.fullTrees||!a.slots[2])continue;a.fullTrees.fill(0);let o=a.entries,l=a.radius;if(!this.frustum.intersectsBox(a.cull)||Cl(a.r.b,e)>30+l)continue;let c=t>.9?24:18.9;for(let u=0,m=0;u<o.length;u+=7,m++){let d=o[u],h=d-e.x;if(Math.abs(h)>c)continue;let p=o[u+1],y=p-e.y,f=o[u+2],g=f-e.z,_=h*h+y*y+g*g;if(_>c*c)continue;let S=!0;for(let v=0;v<6;v++){let A=s[v],w=A.normal;if(w.x*d+w.y*p+w.z*f+A.constant<-l){S=!1;break}}S&&n.push({b:a,i:m,d2:_})}}n.sort((a,o)=>a.d2-o.d2);let r=t>.9?214e4:109e4;for(let a=0;a<n.length&&a<this.treeLimit;a++){let{b:o,i:l}=n[a],c=o.slots[2].geometry.index.count/3;if(r<c*.49&&a>2)break;o.fullTrees[l]=1,r-=c}}refresh(e,t,n,s,r=!1,a=0){this.nearShadow=a,this.eye=t,this.mode=n,this.shadow=r,this.quality=s,this.frustum.setFromProjectionMatrix(this.combine.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let o=this.frustum,l=n.isolate&&n.key;this.regionBox=l&&this.sites.has(l)?this.sites.get(l).clone().expandByScalar(1.6):null;let c=n.key,u=s<.34,m=s>.9?1.34:u?.471:1,d=u&&n.inside;this.rich=0,this.blades=0,this.people=0,this.treeLimit=s>.9?14:7,s>.57&&n.trees&&(!r||a)&&!l&&this.rankTrees(t,s),this.grassLimit=s>.9?38:12,this.peopleLimit=s>.9?39:13,this.seen=0;for(let h of this.meshes){let p=h.userData,y=p.l,f=!!p.k&&p.k===c,g=y==="city";if(y==="slide"&&(h.position.fromArray(p.move).multiplyScalar(n.roof),h.updateMatrixWorld(!0)),h.visible=!1,p.b[2]>n.cut||!o.intersectsObject(h)||y==="demo"&&!n.train||p.foliage&&!n.trees||p.era&&(p.era>0?p.era!==n.era:-p.era===n.era)||g&&(!n.land||r)||r&&p.glass||l&&!f&&y!=="ground"&&y!=="roads")continue;let _=Cl(p.b,t);if(p.micro&&_>(u?7.5:19)||d&&!f&&(y==="inside"||y==="fine"||y==="trim")&&_>58||d&&y==="city"&&_>455)continue;let S=_/(d&&!f&&_>83?.255:m);if(p.z===1&&S>1720&&y!=="building"||p.z===2&&S>340&&!f||y==="fine"&&S>305||y==="inside"&&S>320&&!f||r&&y==="inside"&&S>129&&n.cut>80)continue;let v=p.t;if(p.c?.length&&!((p.micro||p.relief)&&_<3.8)){let A=S;(y==="roads"||y==="bridge"||y==="sports"||y==="feature")&&(A*=.62),y==="ground"&&(A*=.38),(y==="inside"||f)&&(A*=.63),u&&p.k==="birds"&&_>3.5&&(A=Math.max(A,24)),y==="slide"&&!u&&(A*=.37),r&&!a&&(A=Math.max(A,28));let w=A>3520?0:A>1821?1:A>824?2:A>429?3:A>221?4:A>105?5:A>48?6:A>23?7:8;v=w<8?p.c[w]:p.t}v&&(h.geometry.setDrawRange(0,v*3),h.material=p.glass?this.mat.glass:n.hover&&p.k===n.hover?this.mat.hot:f&&n.tint?this.mat.chosen:this.mat.base,h.visible=!0,this.seen+=v)}for(let h of this.batches){let p=h.r.l,y=!0,f=h.r.era;f&&(f>0?f!==n.era:-f===n.era)&&(y=!1),(p0.has(p)||h.woods)&&!n.trees&&(y=!1),(p==="city"||p==="fringe")&&!n.land&&(y=!1),p==="people"&&!n.people&&(y=!1),u&&["grass","reeds","flowers","veg","bikes"].includes(p)&&(y=!1),h.setVisible(y,this)}}};var x0=new Set([11,14,15,16]),v0=new Set(["street","cars","bikes","trees","hedges","reading","books","seats","furniture"]),y0=[[1,0],[0,1],[-1,0],[0,-1]],oo=(i,e,t)=>Math.min(t,Math.max(e,i));function Il(i,e){return i.era&&(i.era>0?i.era!==e.era:-i.era===e.era)||e.isolate&&e.key&&i.k!==e.key&&i.l!=="ground"&&i.l!=="roads"||e.trees===!1&&(i.foliage||i.l==="trees"||i.l==="hedges")?!1:!i.micro&&!i.relief&&!i.move&&i.l!=="city"&&i.l!=="people"&&i.l!=="slide"&&(i.l!=="demo"||e.train)&&!(i.k==="crew"&&i.l==="feature")&&!(i.k==="birds"&&i.l==="fine")&&(!e.cut||i.b[2]<=e.cut)}function _0(i){let t=new Float64Array(8704),n=0,s,r,a,o,l,c,u,m,d=[],h=[];function p(_,S,v,A,w,x,b,O,L,T,R,D,P,k,V,B){if(n===t.length){let de=new Float64Array(n*2);de.set(t),t=de}let I=n;t[I]=_,t[I+1]=S,t[I+2]=v,t[I+3]=A,t[I+4]=w,t[I+5]=x,t[I+6]=b,t[I+7]=O,t[I+8]=L,t[I+9]=T,t[I+10]=R,t[I+11]=D,t[I+12]=P,t[I+13]=k,t[I+14]=V;let M=A-_,z=w-S,U=b-_,Y=O-S,J=M*Y-z*U;if(J>1e-8&&B!==1){let de=(x-v)*Y-(L-v)*z,Ce=M*(L-v)-U*(x-v);de*de+Ce*Ce<=.48*J*J&&(B|=2)}t[I+15]=J,t[I+16]=B,n+=17;let q=Math.max(0,Math.floor((T-.204-s)/.43)),ie=Math.min(c-1,Math.floor((P+.204-s)/.43)),ae=Math.max(0,Math.floor((R-.204-r)/.43)),me=Math.min(c-1,Math.floor((k+.204-r)/.43));for(let de=ae;de<=me;de++)for(let Ce=q;Ce<=ie;Ce++)d[de*c+Ce].push(I)}function y(_){let S=_.pos,v=_.idx,A=s-.204,w=s+l+.204,x=r-.204,b=r+l+.204,O=_.l,L=O==="ground"||O==="roads"?4:O==="bridge"?16:O==="building"?8:O==="inside"?32:0,T=_.c?.[6]===void 0?v.length:_.c[6]*3;for(let R=0;R<T;R+=3){let D=v[R]*3,P=v[R+1]*3,k=v[R+2]*3,V=S[D],B=S[P],I=S[k],M=Math.min(V,B,I),z=Math.max(V,B,I);if(M>w||z<A)continue;let U=S[D+1],Y=S[P+1],J=S[k+1],q=Math.min(U,Y,J),ie=Math.max(U,Y,J);if(q>b||ie<x)continue;let ae=S[D+2],me=S[P+2],de=S[k+2],Ce=Math.min(ae,me,de),Ve=Math.max(ae,me,de);if(Ve<a||Ce>o)continue;let Ie=_.col?.[v[R]]>>>24;x0.has(Ie)||p(V,U,ae,B,Y,me,I,J,de,M,q,Ce,z,ie,Ve,Ie===1||Ie===13?1:L)}}function f(_){let S=_.entries,v=_.slots[0]?.geometry;if(!v?.boundingBox)return;let{min:A,max:w}=v.boundingBox,x=_.r.l==="trees",b=_.r.l==="street"&&w.z>2.7,O=(w.x-A.x)/2,L=(w.y-A.y)/2,T=x||b?1:Math.max(Math.abs(w.x),Math.abs(A.x))+Math.max(Math.abs(w.y),Math.abs(A.y));for(let R=0;R<S.length;R+=7){let D=S[R+2],P=S[R+6],k=D+A.z*P,V=D+w.z*P;if(V<a+.22||k>o)continue;let B=S[R],I=S[R+1],M=S[R+4],z=S[R+5],U=Math.max(Math.abs(M),Math.abs(z)),Y=T*U+.204;if(!(B<s-Y||B>s+l+Y||I<r-Y||I>r+l+Y))if(x||b){let J=x?oo(.115*U,.055,.318):.097*U;h.push({x:B,y:I,bottom:k,top:V,radius:J})}else{let J=Math.cos(S[R+3]),q=Math.sin(S[R+3]),ie=(A.x+O)*M,ae=(A.y+L)*z;h.push({x:B+ie*J-ae*q,y:I+ie*q+ae*J,bottom:k,top:V,c:J,s:q,rx:O*Math.abs(M),ry:L*Math.abs(z),radius:0})}}}function g(_,S,v,A,w,x){let b=i.meshes.length+1e6*(i.batches?.length||0),O=[x.era,x.trees,x.cut,x.isolate&&x.key,x.train].join("/");if(!(b===u&&m===O&&_-v>=s&&_+v<s+l&&S-v>=r&&S+v<r+l&&a<=A&&o>=w)){u=b,m=O,c=Math.max(10,Math.ceil(2*(v+.23)/.43)),l=c*.43,s=_-l/2,r=S-l/2,a=A-.52,o=w+.52,t.length>8192*17&&n*8<t.length&&(t=new Float64Array(2048*17)),d.length=c*c,n=0,h.length=0;for(let L=0;L<c*c;L++)d[L]?d[L].length=0:d[L]=[];for(let L of i.meshes){let T=L.userData,R=T.b;R[0]>s+l+.204||R[3]<s-.204||R[1]>r+l+.204||R[4]<r-.204||R[2]>o||R[5]<a||!Il(T,x)||y(T)}for(let L of i.batches||[]){let T=L.r;v0.has(T.l)&&Il(T,x)&&f(L)}}}return{prepare:g,objects:h,get rows(){return t},at(_,S){return d[Math.floor((_-s)/.43)+c*Math.floor((S-r)/.43)]}}}function Xh(i,e,t,n,s){let r=0,a=e-3;for(let o=0;o<e;a=o,o+=3){let l=s?i[a+2]>=n:i[a+2]<=n,c=s?i[o+2]>=n:i[o+2]<=n;if(l!==c){let u=(n-i[a+2])/(i[o+2]-i[a+2]);t[r++]=i[a]+u*(i[o]-i[a]),t[r++]=i[a+1]+u*(i[o+1]-i[a+1]),t[r++]=n}c&&(t[r++]=i[o],t[r++]=i[o+1],t[r++]=i[o+2])}return r}function M0(i){let e=new Float64Array(18),t=new Float64Array(18),n={x:0,y:0,depth:0};function s(a,o,l){let c=a*a+o*o;if(c>=l*l)return;let u=Math.sqrt(c);if(l-u<=n.depth)return;n.depth=l-u;let m=u>1e-10?(l-u+5e-5)/u:0;n.x=a*m,n.y=o*m}function r(a,o,l,c){n.depth=n.x=n.y=0;for(let m of i.objects){if(m.bottom>c||m.top<l)continue;let d=a-m.x,h=o-m.y;if(m.radius){s(d,h,.204+m.radius);continue}let p=d*m.c+h*m.s,y=h*m.c-d*m.s,f=p-oo(p,-m.rx,m.rx),g=y-oo(y,-m.ry,m.ry);s(m.c*f-m.s*g,m.s*f+m.c*g,.204)}let u=i.rows;for(let m of i.at(a,o)){if(u[m+14]<=l||u[m+11]>=c||u[m+9]>a+.204||u[m+12]<a-.204||u[m+10]>o+.204||u[m+13]<o-.204||u[m+16]===1)continue;for(let S=0;S<9;S++)e[S]=u[m+S];let d=9,h=e;if(u[m+11]<l&&(d=Xh(e,d,t,l,!0),h=t),u[m+14]>c){let S=h===e?t:e;d=Xh(h,d,S,c,!1),h=S}let p=0,y=0,f=1/0,g=!1,_=!1;for(let S=d-3,v=0;v<d;S=v,v+=3){let A=h[v]-h[S],w=h[v+1]-h[S+1],x=a-h[S],b=o-h[S+1],O=x*w-b*A;O<-1e-10&&(g=!0),O>1e-10&&(_=!0);let L=A*A+w*w,T=L>0?oo((A*x+w*b)/L,0,1):0,R=x-T*A,D=b-T*w,P=R*R+D*D;P<f&&(f=P,p=R,y=D)}g!==_&&Math.abs(u[m+15])>1e-10?s(0,0,.204):f<.204*.204&&s(p,y,.204)}return n.depth>0?n:null}return r}function S0(i){function e(t,n,s,r,a){let o=i.rows,l=-1/0,c=-1/0,u=-1/0,m=-1/0,d=-1/0;for(let h of i.at(t,n)){let p=o[h+16];if(!(p&11)||o[h+9]>t||o[h+12]<t||o[h+10]>n||o[h+13]<n||o[h+14]<s&&!(p&8)||o[h+11]>r&&p!==1)continue;let y=o[h+15];if(Math.abs(y)<1e-10)continue;let f=t-o[h],g=n-o[h+1],_=(f*(o[h+7]-o[h+1])-g*(o[h+6]-o[h]))/y;if(_<-1e-6||_>1.000001)continue;let S=(g*(o[h+3]-o[h])-f*(o[h+4]-o[h+1]))/y;if(S<-1e-6||_+S>1.000001)continue;let v=o[h+2]+_*(o[h+5]-o[h+2])+S*(o[h+8]-o[h+2]);if(p===1){c=Math.max(c,v);continue}p&8&&v<=r&&(y<0?u=Math.max(u,v):m=Math.max(m,v)),!(!(p&2)||v<s||v>r)&&(p&32&&(d=Math.max(d,v)),!(v<l)&&(v<-.1&&(p&4||a&&p&32)||a&&v>.72&&!(p&20)&&(!(p&8)||v>1.33)||(l=v)))}return u>m+.002&&u<l+.27+.002&&d<u?-1/0:l>c+.025?l:-1/0}return function(n,s,r,a,o=!1){let l=e(n,s,r,a,o);if(l!==-1/0)return l;for(let c=0;c<2;c++){let u=c===0?.038:0,m=c===1?.038:0,d=e(n+u,s+m,r,a,o);if(d===-1/0)continue;let h=e(n-u,s-m,r,a,o);if(Math.abs(d-h)<.06)return(d+h)/2}return-1/0}}function qh(i){let e=_0(i),t=S0(e),n=M0(e);function s(l,c,u){for(let[m,d]of y0)if(t(l+.132*m,c+.132*d,u-.34,u+.27)===-1/0)return!1;return!0}function r(l,c,u){if(u<=.32)return!0;let m=0;for(let d=0;d<8;d++){let h=d*Math.PI/4;if(t(l+.84*Math.cos(h),c+.84*Math.sin(h),u-.51,u+.51)!==-1/0&&m++,m===4)return!0}return!1}function a(l,c={}){if(!l||![l.x,l.y,l.z].every(Number.isFinite))return null;let{height:u=1.64,inside:m=!1,radius:d=4}=c;if(!Number.isFinite(u)||u<=0)return null;let h=l.z-u,p=m?h-5.2:-4.3,y=m?Math.max(h+.48,Math.min(.69,l.z-.08)):2.65,f=(k,V,B)=>e.prepare(k,V,B+.91,p-.51,y+u+.115,c),g=(k,V)=>{let B=t(k,V,p,y,!m);return B===-1/0||n(k,V,B+.27+.002,B+u+.115)||!s(k,V,B)||!r(k,V,B)?null:{x:k,y:V,z:B}};f(l.x,l.y,0);let _=g(l.x,l.y);if(_||!(d>0)||!Number.isFinite(d))return _;let S=Math.min(d,4);f(l.x,l.y,S);for(let k=1;k<=Math.ceil(S/.25);k++){let V=Math.min(S,k*.25),B=Math.max(8,Math.ceil(2*Math.PI*V/.25));for(let I=0;I<B;I++){let M=2*Math.PI*I/B;if(_=g(l.x+V*Math.cos(M),l.y+V*Math.sin(M)),_)return _}}if(d<=4)return null;let v=1/0,A=1/0,w=-1/0,x=-1/0;for(let k of i.meshes){let V=k.userData,B=V.b;B[2]>y||B[5]<p||!Il(V,c)||(v=Math.min(v,B[0]),w=Math.max(w,B[3]),A=Math.min(A,B[1]),x=Math.max(x,B[4]))}if(v>w||A>x)return null;let b=Math.ceil((v-l.x-4)/8),O=Math.floor((w-l.x+4)/8),L=Math.ceil((A-l.y-4)/8),T=Math.floor((x-l.y+4)/8),R=Math.max(-b,O,-L,T);if(!Number.isSafeInteger(R))return null;let D=d;function P(k,V){if(k<b||k>O||V<L||V>T)return;let B=k*8,I=V*8;if(!(Math.hypot(Math.max(0,Math.abs(B)-4),Math.max(0,Math.abs(I)-4))>D)){f(l.x+B,l.y+I,4);for(let M=I-4;M<=I+4;M+=.25)if(!(Math.abs(M)>D))for(let z=B-4;z<=B+4;z+=.25){let U=z*z+M*M;if(U<=16||U>D*D)continue;let Y=g(l.x+z,l.y+M);Y&&(_=Y,D=Math.sqrt(U))}}}P(0,0);for(let k=Math.max(1,b,-O,L,-T);k<=R&&k*8-4<=D;k++){for(let V=Math.max(b,-k);V<=Math.min(O,k);V++)P(V,-k),P(V,k);for(let V=Math.max(L,1-k);V<=Math.min(T,k-1);V++)P(-k,V),P(k,V)}return _}function o(l,c,u,m={}){if(!l||![l.x,l.y,l.z,c,u].every(Number.isFinite))return l;let{height:d=1.64}=m;if(!Number.isFinite(d)||d<=0)return l;let{x:h,y:p,z:y}=l,f=Math.hypot(c,u);if(!f)return{x:h,y:p,z:y};let g=Math.ceil(f/.083),_=c/g,S=u/g,v=f/g+5e-4,A=!1;function w(x,b){let O=h+x,L=p+b;for(let T=0;T<5;T++){let R=t(O,L,y-.34,y+.27);if(R===-1/0)return A=!0,!1;let D=n(O,L,R+.27+.002,R+d+.115);if(!D)return s(O,L,R)?(O-h)*_+(L-p)*S<1e-10?!1:(h=O,p=L,y=R,!0):(A=!0,!1);if(O+=D.x,L+=D.y,(O-h)**2+(L-p)**2>v*v)return!1}return!1}for(let x=0;x<g&&(e.prepare(h,p,.17+v,y-2*.34,y+.27+d+.115,m),A=!1,!(!w(_,S)&&!(A&&_&&S&&(Math.abs(_)>Math.abs(S)?w(_,0)||w(0,S):w(0,S)||w(_,0)))&&!w(.5*_,.5*S)));x++);return{x:h,y:p,z:y}}return{locate:a,move:o}}var Wn=1.64,b0=1.67,Yh=i=>({x:i.x,y:i.y,z:i.z+Wn});function $h(i,e){let t,n,s,r=0,a=0,o=matchMedia("(prefers-reduced-motion: reduce)"),l=()=>t||(t=qh(i)),c=(p={})=>({...e,height:Wn,...p});async function u(p,y,f){let g=c(y);if(await i.prepareGround(p,g,f),!f())return;let _=l().locate(p,g);return _&&Yh(_)}function m(p){n={x:p.x,y:p.y,z:p.z-Wn},s=n.z,a=0}function d(p,y,f,g){n||m(p);let _=b0*Math.min(1.8,g),S=n;n=l().move(S,_*y,_*f,c());let v=Math.hypot(n.x-S.x,n.y-S.y);return r+=v,v>1e-5&&!a&&(a=performance.now()),Yh({x:n.x,y:n.y,z:s})}function h(p){if(!e.grounded||!n)return 0;if(s===n.z)return a=0,0;let y=Math.max(0,Math.min(.2,(p-a)*.001)),f=s;return a=p,s=o.matches?n.z:n.z+(s-n.z)*Math.exp(-y*18),Math.abs(n.z-s)<.001&&(s=n.z,a=0),s-f}return{land:u,move:d,reset:m,smooth:h,clear(){n=null,r=0,a=0},get meters(){return r},get easing(){return n&&n.z!==s}}}var Oi=32,Zh=new WeakMap,Ll=Uint16Array.from({length:32},(i,e)=>e&1|(e&2)<<2|(e&4)<<4|(e&8)<<6|(e&16)<<8),ys=new Uint32Array(32768);function Kh(i){let e=Zh.get(i);if(e)return e;let t=i.idx,n=i.pos,s=i.b,r=t.length/3,a=r<=65535?new Uint16Array(r):new Uint32Array(r);if(r<768)for(let c=0;c<r;c++)a[c]=c;else{let c=new Uint16Array(r);ys.fill(0);let u=31.99/(3*Math.max(.001,s[3]-s[0])),m=31.99/(3*Math.max(.001,s[4]-s[1])),d=31.99/(3*Math.max(.001,s[5]-s[2]));for(let p=0,y=0;p<r;p++,y+=3){let f=3*t[y],g=3*t[y+1],_=3*t[y+2],S=(n[f]+n[g]+n[_]-3*s[0])*u|0,v=(n[f+1]+n[g+1]+n[_+1]-3*s[1])*m|0,A=(n[f+2]+n[g+2]+n[_+2]-3*s[2])*d|0,w=Ll[S]|Ll[v]<<1|Ll[A]<<2;c[p]=w,ys[w]++}let h=0;for(let p=0;p<ys.length;p++){let y=ys[p];ys[p]=h,h+=y}for(let p=0;p<r;p++)a[ys[c[p]]++]=p}let o=new Float32Array(Math.ceil(r/Oi)*6);for(let c=0,u=0;c<r;c+=Oi,u+=6){let m=Math.min(c+Oi,r),d=1/0,h=d,p=d,y=-d,f=-d,g=-d;for(let _=c;_<m;_++){let S=3*a[_];for(let v=S;v<S+3;v++){let A=3*t[v];d=Math.min(d,n[A]),h=Math.min(h,n[A+1]),p=Math.min(p,n[A+2]),y=Math.max(y,n[A]),f=Math.max(f,n[A+1]),g=Math.max(g,n[A+2])}}o[u]=d,o[u+1]=h,o[u+2]=p,o[u+3]=y,o[u+4]=f,o[u+5]=g}let l={bounds:o,order:a,ix:t,p:n};return Zh.set(i,l),l}var Jh=new WeakMap,w0=new Set(["reading","books","seats","furniture"]);function T0(i,e,t){let n=Jh.get(i);if(n||(n=new Map,Jh.set(i,n)),n.has(t))return n.get(t);let s=i.entries,r=Math.cos(s[t+3]),a=Math.sin(s[t+3]),o=e.getAttribute("position").array,l=new Float32Array(o.length);for(let m=0;m<o.length;m+=3){let d=o[m]*s[t+4],h=o[m+1]*s[t+5];l[m]=s[t]+d*r-h*a,l[m+1]=s[t+1]+d*a+h*r,l[m+2]=s[t+2]+o[m+2]*s[t+6]}let c=new $t().setFromArray(l),u=Kh({idx:e.index.array,pos:l,b:[...c.min,...c.max]});return n.set(t,u),u}function jh(i){let e=new $t,t=new $t,n=new $t,s=new On,r=new K,a=new K,o=new K,l=new K,c=new K,u=[],{a:m,b:d,c:h}=s,p=new Map,y=0;function f(L){let T=L.bounds;for(let R=0;R<T.length;R+=6)e.min.fromArray(T,R),e.max.fromArray(T,R+3),t.intersectsBox(e)&&u.push(L,R)}function g(L){for(;y<i.meshes.length;){let T=i.meshes[y++],R=T.userData.k;R&&(p.has(R)||p.set(R,[]),p.get(R).push(T))}u.length=0;for(let T of p.get(L.key)||[]){let R=T.userData;R.move||R.glass||R.relief||R.micro||R.foliage||R.b[2]>L.cut||R.era&&(R.era>0?R.era!==L.era:-R.era===L.era)||t.intersectsBox(T.geometry.boundingBox)&&f(Kh(R))}for(let T of i.batches){if(T.r.k!==L.key||!w0.has(T.r.l)||!t.intersectsBox(T.cull))continue;let R=T.slots[0]?.geometry;if(!R)continue;let D=T.entries,{min:P,max:k}=t,{radius:V,center:B}=R.boundingSphere,I=V+B.length();for(let M=0;M<D.length;M+=7){let z=I*Math.max(Math.abs(D[M+4]),Math.abs(D[M+5]),Math.abs(D[M+6]));D[M]<P.x-z||D[M]>k.x+z||D[M+1]<P.y-z||D[M+1]>k.y+z||D[M+2]<P.z-z||D[M+2]>k.z+z||f(T0(T,R,M))}}}function _(L,T){n.min.copy(o).addScalar(-L),n.max.copy(o).addScalar(L);let R=0;for(let D=0;D<u.length;D+=2){let{bounds:P,order:k,ix:V,p:B}=u[D],I=u[D+1];if(e.min.fromArray(P,I),e.max.fromArray(P,I+3),!n.intersectsBox(e))continue;let M=I/6*Oi,z=Math.min(M+Oi,k.length);for(let U=M;U<z;U++){let Y=3*k[U];if(m.fromArray(B,3*V[Y]),d.fromArray(B,3*V[Y+1]),h.fromArray(B,3*V[Y+2]),s.closestPointToPoint(o,r),r.z>T)continue;l.subVectors(o,r);let J=l.lengthSq();J>1e-13&&J<L*L&&(o.addScaledVector(l,L/Math.sqrt(J)-1),R++)}}return R}let S=new gi,v=new K,A=new K;function w(L,T,R=0){S.origin.copy(L),S.direction.subVectors(v,L);let D=S.direction.length();if(D<.86)return!1;if(S.direction.multiplyScalar(1/D),R){let V=S.direction,B=R*.161;V.set(V.x+V.y*B,V.y-V.x*B,V.z-.103).normalize()}let P=Math.min(R?1.64:8,D*.685),k=n.makeEmpty().expandByPoint(L).expandByPoint(S.at(P,r));for(let V=0;V<u.length;V+=2){let{bounds:B,order:I,ix:M,p:z}=u[V],U=u[V+1];if(e.min.fromArray(B,U),e.max.fromArray(B,U+3),!k.intersectsBox(e)||!S.intersectsBox(e))continue;let Y=U/6*Oi,J=Math.min(Y+Oi,I.length);for(let q=Y;q<J;q++){let ie=3*I[q];if(m.fromArray(z,3*M[ie]),d.fromArray(z,3*M[ie+1]),h.fromArray(z,3*M[ie+2]),S.intersectTriangle(m,d,h,!1,r)&&r.z<=T&&r.distanceToSquared(L)<P*P)return!0}}return!1}function x(L,T){return w(L,T)?2:+(w(L,T,1)||w(L,T,-1))}function b(L,T,R){if(L.d<.86)return;v.set(L.x,L.y,L.z),t.expandByPoint(v),g(T);let D=x(o,T.cut);if(!(!D||x(R,T.cut)>=D)){if(A.copy(o),A.z=R.z,x(A,T.cut)<D){o.copy(A);return}if(A.copy(R),A.z=o.z,x(A,T.cut)<D){o.copy(A);return}for(let P of[.67,.333])if(A.lerpVectors(R,o,P),x(A,T.cut)<D){o.copy(A);return}o.copy(R)}}function O(L,T,R,D){if(!(L.d<2.7)&&(c.set(L.x,L.y,L.z).sub(D),!(a.dot(c)<=0)&&(v.copy(o).add(c),t.expandByPoint(v).expandByPoint(A.copy(R).add(c)),g(T),!!w(o,T.cut)&&(v.copy(R).add(c),!w(R,T.cut))))){for(let P of[.75,.5,.25])if(A.lerpVectors(R,o,P),v.copy(A).add(c),!w(A,T.cut)){o.copy(A);return}o.copy(R)}}return function(T,R,D,P,k,V=!1){if(!R.inside||R.walk||!R.key||T.ortho||T.d<.24||T.d>92)return;a.subVectors(P,D);let B=a.length();if(B<1e-7)return;let I=Math.min(.291,Math.max(.036,T.d*.061)),M=Math.min(96,Math.ceil(B/(I*.55)));if(a.multiplyScalar(1/M),t.makeEmpty().expandByPoint(D).expandByPoint(P).expandByScalar(2*I),g(R),!u.length&&!k&&!V)return;o.copy(D);let z=!1;for(let U=0;U<M;U++)o.add(a),_(I,R.cut)&&(z=!0,t.containsPoint(o)||(t.expandByPoint(o).expandByScalar(2*I),g(R)),_(I,R.cut));if(k){if(b(T,R,D),!z&&o.distanceToSquared(P)<1e-12)return;c.set(T.x,T.y,T.z).sub(o);let U=c.length();if(U>.12){T.d=U,T.az=Math.atan2(-c.x,c.y),T.tilt=Math.atan2(-c.z,Math.hypot(c.x,c.y));return}}V&&(O(T,R,D,P),o.distanceToSquared(P)>1e-12&&(z=!0)),z&&(T.x+=o.x-P.x,T.y+=o.y-P.y,T.z+=o.z-P.z)}}var ri=18,A0=`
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
  }`,E0=`
  varying vec3 a;
  varying vec3 b;
  void main(){
    float shade=clamp(.68+b.z*.31+.19*length(b.xy-.5),.6,1.1);
    gl_FragColor=vec4(a*shade,1.);
  }`,R0=`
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
  }`,C0=`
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
  }`;function P0(i,e){let t=new sn,n=[],s=[],r=[],a=[],o=[],l=new K;for(let c=0;c<15;c++){let u=e+c,m=u%ri,d=Math.floor(u/ri),h=Math.floor(c/5),p=(c%5+.5)*.2,y=n.length/3;for(let[f,g]of[[0,0],[1,0],[1,1],[0,1]]){let _=h===0?[p,f,g]:h===1?[f,p,g]:[f,g,p];a.push(..._),l.set(..._).multiply(i.getSize(new K)).add(i.min),n.push(...l.toArray()),s.push(+(h===0),+(h===1),+(h===2)),r.push((m+f)/ri,(d+g)/ri)}o.push(y,y+1,y+2,y,y+2,y+3)}return t.setAttribute("position",new Ft(n,3)),t.setAttribute("volume",new Ft(a,3)),t.setAttribute("normal",new Ft(s,3)),t.setAttribute("uv",new Ft(r,2)),t.setIndex(o),t.computeBoundingBox(),t.computeBoundingSphere(),t}function Qh(i,e,t,n=!1){let s=ri*Math.floor(Math.min(i.capabilities.maxTextureSize,n?2048:4096)/ri),r=new Et(s,s,{generateMipmaps:!0,magFilter:bt,minFilter:an,depthBuffer:!0,stencilBuffer:!1}),a=new Pt({side:Xt,vertexShader:R0,fragmentShader:C0,uniforms:{...t,atlas:{value:r.texture}}}),o=new Qn,l=new Pn(-1,1,1,-1,.1,2),c=new Map;e.canopyByTree=new Map;let u=0;for(let h of e.batches){if(h.r.l!=="trees"||!h.slots[1]||!h.slots[2])continue;let p=h.slots[2].geometry;if(!c.has(p)){if((u+1)*15>ri*ri)break;let y=15*u++,f=p.boundingBox.clone(),g=f.getSize(new K);f.expandByVector(g.clone().multiplyScalar(.032));let _=f.getSize(new K),S=new Pt({side:Xt,vertexShader:A0,fragmentShader:E0,uniforms:{base:{value:y},origin:{value:f.min},scale0:{value:_}}}),v=new Ii(p,S,15);v.frustumCulled=!1,o.add(v),c.set(p,P0(f,y))}h.canopy={mat:a,geo:c.get(p)},e.canopyByTree.set(p.name.split(".")[0],h.canopy),h.slots[1].geometry=h.canopy.geo,h.previous.fill(255)}for(let h of e.batches)(h.r.l==="fringe"||h.r.l==="city")&&h.connectTree();let m=i.getClearColor(new Qe),d=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(r),i.clear(),i.render(o,l),i.setRenderTarget(null),i.setClearColor(m,d);for(let h of o.children)h.material.dispose(),h.dispose();return{atlas:r,mat:a,roots:c}}function eu(i){let t=new Uint8Array(4194304),n=[],s=[];for(let[c,u,m,d,h,p,y,f,g]of i){let _=d>350?14.3:d>85?6.63:5.9,S=d>350?.86:d>85?.684:.461,v=f+2048/2,A=g+2048/2,w=1/(_*_);for(let x=Math.floor(A-_);x<A+_;x++)for(let b=Math.floor(v-_);b<v+_;b++){let O=((b+.5-v)**2+(x+.5-A)**2)*w;if(O>1)continue;let L=b+x*2048;t[L]=Math.min(255,t[L]+Math.round(255*S*(1-O)**2.75))}n.push(c,u,m),s.push(h,p,y,d>350?1:d>85?.81:.62)}let r=new Pi(t,2048,2048,Ln);r.minFilter=bt,r.magFilter=bt,r.needsUpdate=!0;let a=new sn;a.setAttribute("position",new Ft(n,3)),a.setAttribute("lamp",new Ft(s,4));let o=new Pt({blending:Js,transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{scale:{value:1e3},clip:{value:new ft(0,0,0,1)}},vertexShader:`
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
    `}),l=new Gs(a,o);return l.renderOrder=111,l.visible=!1,{lights:l,tex:r,scale:o.uniforms.scale,clip:o.uniforms.clip}}function tu(i,e,t,n,s=!1){let r=s?384:576,a=2*r,o=new Ot(137,1,.156,37),l=new Pt({colorWrite:!1,side:Xt,uniforms:{cut:e.cut},vertexShader:t,fragmentShader:n}),c=Array.from({length:4},()=>new $e);Object.assign(e,{roomAtlas:{value:null},roomShadowN:{value:0},roomShadowMatrix:{value:c},roomKernel:{value:e.kernel.value},roomNearFar:{value:new K(o.near,o.far,1/o.projectionMatrix.elements[5])}});let u=new K,m,d="",h=0,p={frames:0,casters:0,tiles:0,edge:0};function y(){h++,d="",e.roomShadowN.value=0}function f(g,_,S,v,A){p.tiles=e.roomShadowN.value=0;let w=Math.min(e.lightCount.value,s||v.performance!=="fine"?2:4);if(!A||!w||v.performance==="fast"||v.clay||!v.inside||e.inside.value<.5)return;let x=[h,w,v.people,v.isolate&&v.key,v.cut,v.roof,v.era,v.trees,v.train];for(let R=0;R<w;R++){let D=e.lightEye.value[R],P=e.lightAxis.value[R];x.push(D.x,D.y,D.z,P.x,P.y,P.z)}let b=x.join("/");if(b===d){p.tiles=e.roomShadowN.value=w;return}if(_.running)return;m||(m=new Et(a,a,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,format:Ln,minFilter:xt,magFilter:xt}),e.roomAtlas.value=m.depthTexture=new Qt(a,a,qt),p.edge=r);let O=i.getRenderTarget(),L=i.autoClear,T=g.overrideMaterial;p.casters=0;try{g.overrideMaterial=l,i.autoClear=!1,m.viewport.set(0,0,a,a),i.setRenderTarget(m),i.clear(!1,!0,!1);for(let R=0;R<w;R++){let D=e.lightEye.value[R],P=e.lightAxis.value[R];o.position.set(D.x,D.y,D.z),u.set(D.x+P.x,D.y+P.y,D.z+P.z),o.up.set(0,Math.abs(P.y)>.94?0:1,Math.abs(P.y)>.94?1:0),o.lookAt(u),o.updateMatrixWorld(!0),c[R].multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),_.refresh(o,S,v,.815,!0,11),m.viewport.set((R&1)*r,(R>>1)*r,r,r),i.setRenderTarget(m),i.render(g,o),p.casters+=i.info.render.triangles}}finally{i.autoClear=L,g.overrideMaterial=T,i.setRenderTarget(O)}p.tiles=e.roomShadowN.value=w,p.frames++,d=b}return{update:f,invalidate:y,stats:p}}function nu(i,e){let n=()=>Array.from({length:14},()=>new ft),s=n(),r=n(),a=n();Object.assign(e,{lightCount:{value:0},lightEye:{value:s},lightHue:{value:r},lightAxis:{value:a},solo:{value:0}});let o=i.map(d=>{let[h,p,y,f,g,_,S,v,A,w=0,x=0,b=-1,O=0,L=f]=d,T=Math.sqrt(v*A);return{p:new K(h,p,y),flux:f,r:g,g:_,b:S,size:T,area:.37*v*A+.14,special:L,dx:w,dy:x,dz:b,angle:O,spot:O?Math.cos(O*.57):0,limit:Math.min(69,Math.max(14,2.8*T+8))**2}}),l=new K,c=new K,u="";function m(d,h,p){let y=p.recital&&p.night,f=[y,p.inside,p.walk,p.clay,h.d<85].join("."),g=d.distanceToSquared(c);if(u===f&&g<.003||(u=f,c.copy(d),e.solo.value=+y,e.lightCount.value=0,e.inside.value=p.inside?1:0,p.clay||d.z>104||h.d>85&&!p.inside))return;let _=[];l.set(h.x,h.y,h.z).lerp(d,.417);let S=1e6;for(let A of o){let w=y?A.special:A.flux;if(w<=0)continue;let x=A.p.distanceToSquared(d);if(x>A.limit*2.82)continue;let b=A.p.distanceToSquared(l),O=w/(A.area+.53*x+.47*b+.71);_.push({l:A,power:w,weight:O}),A.p.z>d.z-.25&&(S=Math.min(S,Math.sqrt(x)/(1.72+.53*A.size)))}if(!p.inside&&S>2.41||(p.inside||(e.inside.value=.757*(1-gs.smoothstep(S,.62,2.41))),!_.length))return;_.sort((A,w)=>w.weight-A.weight);let v=Math.min(_.length,14);for(let A=0;A<v;A++){let{power:w,l:x}=_[A];s[A].set(x.p.x,x.p.y,x.p.z,x.area),r[A].set(x.r,x.g,x.b,w*(x.spot?.042:.023)),a[A].set(x.dx,x.dy,x.dz,x.spot)}e.lightCount.value=v}return{update:m}}var iu=`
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
`;function su(i,e,t){let n=new kn(i,e,t,2);return n.format=on,n.magFilter=bt,n.minFilter=an,n.generateMipmaps=!0,n.wrapS=fi,n.wrapT=yn,n.needsUpdate=!0,n}function ru(){return su(new Uint8Array(8),1,1)}async function au(i){let[e,t]=await new Promise((c,u)=>{window.JD_SKIES=(m,d)=>{delete window.JD_SKIES,c([m,d])},lr("sky").catch(m=>{delete window.JD_SKIES,u(m)})});if(![1024,2048,4096].includes(e)||t.length!==2)throw Error("\u5929\u5149\u8D34\u56FE\u5C3A\u5BF8\u9519\u8BEF");let n=e>>2,s=e*n,r=e<=i?1:e/i,a=e/r,o=n/r,l=new Uint8Array(a*o*8);for(let c=0;c<2;c++){let u=no(t[c]);t[c]="";let m=new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip")),d=new Uint8Array(await new Response(m).arrayBuffer());if(d.length!==s*3)throw Error("\u5929\u5149\u8D34\u56FE\u6570\u636E\u4E0D\u5B8C\u6574");for(let h=0;h<n;h+=r){let p=0,y=0,f=0,g=(c*a*o+a*(h/r))*4;for(let _=0,S=h*e;_<e;_++,S++)p+=d[S],y+=d[S+s],f+=d[S+2*s],!(_%r)&&(l[g++]=p,l[g++]=y,l[g++]=f,l[g++]=255)}}return su(l,a,o)}var Dl=`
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
`;var Bi=48,lo=28,Nl=Bi*lo,lu=new Set(["building","inside","trim","fine","feature","bridge","sports","slide"]),Ul=new Set(["ground","inside","feature","roads"]),ou=new WeakMap;function I0(i){let e=ou.get(i);if(e)return e;let t=[],n=i.idx,s=i.col,r=i.pos,a=lu.has(i.l),o=Ul.has(i.l),l=i.l==="ground"?60:i.l==="inside"?.088:.285;for(let c=0;c<n.length;c+=3){let u=s[n[c]]>>>24;if(u===2||u===8){a&&t.push(c*4+1);continue}if(u===1||u===13){o&&t.push(c*4+(u===1?2:3));continue}if(i.glass||u===3||u===11||u===19)continue;let m=3*n[c],d=3*n[c+1],h=3*n[c+2],p=r[d]-r[m],y=r[d+1]-r[m+1],f=r[d+2]-r[m+2],g=r[h]-r[m],_=r[h+1]-r[m+1],S=r[h+2]-r[m+2],v=y*S-f*_,A=f*g-p*S,w=p*_-y*g;v*v+A*A+w*w>l&&t.push(c*4)}return e=new Uint32Array(t),ou.set(i,e),e}function cu(){let i=new $e,e=new $e,t=new Float32Array(Nl),n=new Int32Array(Nl),s=[],r=[],a=new K,o=new K,l=new K,c=new K,u=new Float64Array(3),m=u.slice(),d=u.slice(),h=new Float64Array(5),p=h.slice(),y=h.slice(),f=[];function g(w,x,b,O){let L=y[w]=1/O;h[w]=(1+x*L)*Bi*.5-.5,p[w]=(1+b*L)*lo*.5-.5}function _(w){let x=0;for(let b=2,O=0;O<3;b=O++){let L=d[b]>w,T=d[O]>w;if(L!==T){let R=(w-d[b])/(d[O]-d[b]);g(x++,u[b]+R*(u[O]-u[b]),m[b]+R*(m[O]-m[b]),w)}T&&g(x++,u[O],m[O],d[O])}return x}function S(w,x,b,O,L){let T=Math.max(0,Math.ceil(Math.min(h[0],h[O],h[L]))),R=Math.min(Bi-1,Math.floor(Math.max(h[0],h[O],h[L])));if(R<T)return;let D=Math.max(0,Math.ceil(Math.min(p[0],p[O],p[L]))),P=Math.min(lo-1,Math.floor(Math.max(p[0],p[O],p[L])));if(P<D)return;let k=h[O]-h[0],V=p[O]-p[0],B=h[L]-h[0],I=p[L]-p[0],M=k*I-V*B;if(Math.abs(M)<.003)return;let z=1/M,U=-1-b;for(let Y=D;Y<=P;Y++)for(let J=T;J<=R;J++){let q=J-h[0],ie=Y-p[0],ae=(q*I-ie*B)*z,me=(k*ie-V*q)*z;if(ae<0||me<0||ae+me>1)continue;let de=Y*Bi+J,Ce=y[0]*(1-ae-me)+y[O]*ae+y[L]*me;Ce<=t[de]||(U===-2&&(U=s.length,s.push(x),r.push(w)),n[de]=U,t[de]=Ce)}}function v(w,x,b,O,L){let T=w.userData,R=T.idx,D=T.pos,P=I0(T),k=w.geometry.drawRange.count;for(let V=0;V<P.length;V++){let B=P[V],I=B>>>2,M=B&3;if(I>=k)break;if(L&&M<2)continue;let z=31;for(let U=0;U<3;U++){let Y=3*R[I+U],J=D[Y],q=D[Y+1],ie=D[Y+2],ae=d[U]=x[3]*J+x[7]*q+x[11]*ie+x[15],me=u[U]=x[0]*J+x[4]*q+x[8]*ie+x[12],de=m[U]=x[1]*J+x[5]*q+x[9]*ie+x[13];z&=(ae<=b?1:0)|(me<-ae?2:0)|(me>ae?4:0)|(de<-ae?8:0)|(de>ae?16:0)}if(!(z||M<2&&Math.min(d[0],d[1],d[2])>O*1.814)){if(Math.min(d[0],d[1],d[2])<=b){let U=_(b);if(U<3)continue;U===4&&S(w,I,M,2,3)}else for(let U=0;U<3;U++)g(U,u[U],m[U],d[U]);S(w,I,M,1,2)}}}function A(w,x,b){let O=w.position;i.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),t.fill(0),n.fill(-1),s.length=0,r.length=0;for(let P of x){if(!P.visible)continue;let k=P.userData,V=P.geometry;if(!(lu.has(k.l)||Ul.has(k.l))||k.micro||k.relief)continue;V.boundingBox.clampPoint(O,c);let B=!k.move&&c.distanceToSquared(O)>b*b;if(B&&!Ul.has(k.l))continue;let I=k.move?e.multiplyMatrices(i,P.matrixWorld):i;v(P,I.elements,w.near,b,B)}f.length=0;let L=0,T=0;for(let P=0;P<Nl;P++){let k=n[P];if(k<0){k===-3&&L++,k===-4&&T++;continue}let V=r[k],B=V.userData,I=B.pos,M=B.idx,z=s[k];if(a.fromArray(I,3*M[z]),o.fromArray(I,3*M[z+1]).sub(a),l.fromArray(I,3*M[z+2]).sub(a).cross(o),l.lengthSq()<1e-7)continue;l.normalize(),B.move&&a.add(V.position);let U=l.dot(c.subVectors(O,a));if(U<0&&(l.negate(),U=-U),U<.125||U>b||Math.abs(l.z)>.8)continue;let Y=(P%Bi+.5)/Bi-.5,J=(Math.floor(P/Bi)+.5)/lo-.5,q=Y*Y+J*J,ie=1/(1+10*q)+3.2*Math.exp(-65*q),ae=null;for(let me of f)if(l.dot(me.axis)>.99996&&Math.abs(me.axis.dot(a)+me.w)<.19){ae=me;break}ae||(ae={axis:l.clone(),w:-l.dot(a),score:0,d:U,key:B.k},f.push(ae)),ae.score+=ie}let R=null,D=0;for(let P of f){let k=P.score*(1-Math.min(.74,Math.max(0,P.d-33)/(b-28)));k>D&&(D=k,R=P)}return D>7&&(R.strength=Math.min(1,(D-7)/20)),{pane:D>7?R:null,water:L,pool:T}}return A}function hu(i,e,t,n,s){let r=()=>new Et(2,2,{minFilter:bt,magFilter:bt,depthBuffer:!0,stencilBuffer:!1}),a=r(),o=r(),l=new Ot,c=new K,u=new K,m=new K,d=new K,h=new ft,p=new Qe,y=n.map(T=>({center:new K(...T.slice(0,3)),normal:new K(...T.slice(3,6)).normalize(),thick:T[6],height:T[7],width:T[8]})),f=cu(),g={focus:"",area:0,elapsed:0,passes:0,total:0,water:0,pool:0,liquid:0,hits:0},_=new $e,S=new $e,v="",A=null;function w(T){let R=null,D=1/0;for(let P of y){if(Math.abs(T.z-P.center.z)>P.height+.01)continue;m.subVectors(T,P.center);let k=m.dot(P.normal),V=m.x*P.normal.y-m.y*P.normal.x;Math.abs(k)>8.8||Math.abs(k)<P.thick||Math.abs(V)>P.width+.147||c.dot(P.normal)*Math.sign(k)>.77||m.lengthSq()<D&&(R=P,D=m.lengthSq())}return R}function x(T,R,D,P,k,V,B,I,M,z,U,Y){let J=Math.min(.97,Math.sqrt(B/(P*k)));V.setSize(Math.max(4,Math.round(P*J)),Math.max(4,Math.round(k*J)));let q=T.position;d.set(I.x,I.y,I.z),l.copy(T),l.position.addScaledVector(d,-2*(d.dot(q)+I.w)),T.getWorldDirection(c).reflect(d),l.up.setFromMatrixColumn(T.matrixWorld,1).reflect(d),l.lookAt(u.copy(c).add(l.position)),l.updateMatrixWorld(!0),l.projectionMatrix.elements[8]*=-1,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),M.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let ie=t.refPlane.value,ae=t.quality.value,me=i.getClearAlpha();i.getClearColor(p),t.refPlane.value=h.copy(I),h.w-=Y,t.reflection.value=-1,t.quality.value=z,D.night&&D.cut>81&&(s.clip.value.copy(h),s.scale.value=V.height*1.22,s.lights.visible=!0);try{R.refresh(l,q,D,U),i.setClearColor(0,0),i.setRenderTarget(V),i.clear(),i.render(e,l)}finally{i.setRenderTarget(null),i.setClearColor(p,me),s.lights.visible=!1,s.clip.value.set(0,0,0,1),t.refPlane.value=ie,t.quality.value=ae,t.reflection.value=0}}function b(T,R){t.reflection.value=T?1:0,t.wallReflection.value=T==="wall"?1:0,t.refWater.value=T?a.texture:null,t.paneWeight.value=R?R.strength:0,t.paneMap.value=R?o.texture:null,g.focus=R?R.key:"",g.area=R?R.score:0}function O(){v="",A=null}function L(T,R,D,P,k,V){if(b("",null),g.water=g.pool=g.elapsed=g.total=0,T.isOrthographicCamera||D.clay||D.isolate||D.cut<.7)return;let B=T.position;if(B.z>192)return;T.getWorldDirection(c);let I=w(B);if(!I&&(!V||R.running))return;let M=performance.now(),z=D.performance==="fine",U=[P,k,V,R.loaded.size,t.textures.value,t.inside.value,t.nearShading.value,D.performance,D.key,D.trees,D.people,D.roof,D.era,D.land,D.inside,D.recital,D.train,D.cut,D.night,D.gold,D.sunAz,D.sunEl,D.lowEl].join("|");if(U===v&&A&&_.equals(T.matrixWorld)&&S.equals(T.projectionMatrix)){b(A.mask,A.pane),g.water=A.water,g.pool=A.pool,g.hits++;return}O();let Y="",J=null,q=t.refPlane.value;if(I){let ie=Math.sign(m.subVectors(B,I.center).dot(I.normal));d.copy(I.normal).multiplyScalar(ie),q.set(d.x,d.y,d.z,-d.dot(I.center)-I.thick),Y="wall"}else{let ie=f(T,R.meshes,z?123:87);g.elapsed=performance.now()-M,g.water=ie.water,g.pool=ie.pool,B.x>96&&B.y>553&&B.y<666&&B.x<174&&B.z<38&&ie.pool?Y="pool":ie.water&&!D.inside&&(Y="water"),Y&&(t.refLevel.value=Y==="pool"?.434:-.72,q.set(0,0,1,-t.refLevel.value)),B.z<148&&D.cut>1.5&&(J=ie.pane)}if(Y&&(x(T,R,D,P,k,a,V?z?189e4:I?14e5:882e3:218e3,q,t.refProjection.value,I?.576:.27,V?I?.785:.468:.21,0),g.liquid++),J){let ie=J.axis,ae=t.panePlane.value.set(ie.x,ie.y,ie.z,J.w);x(T,R,D,P,k,o,z?138e4:583200,ae,t.paneProjection.value,z?.46:.263,z?.613:.392,.051),g.passes++}return b(Y,J),_.copy(T.matrixWorld),S.copy(T.projectionMatrix),v=U,A={mask:Y,pane:J,water:g.water,pool:g.pool},g.total=performance.now()-M,!!(J||Y)}return{update:L,invalidate:O}}var uu=`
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
`,Bl=`
  varying float height;
  void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;height=p.z;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,zl=`
  uniform float cut;
  varying float height;
  void main(){if(height>cut)discard;gl_FragColor=vec4(1.);}
`,du=`
  precision highp sampler2DArray;
  ${iu}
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
  ${Dl}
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
`;function fu(){let i=new kn(new Uint8Array([255,255,255,255]),1,1,1);return i.needsUpdate=!0,i}async function pu(i){let e=await Gh(),t=Math.min(i,1024),n=document.createElement("canvas");n.width=t,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0}),r=new Uint8Array(t*t*4*e.length);for(let o=0;o<e.length;o++){let l=new Image;l.src=e[o],await l.decode(),s.drawImage(l,0,0,t,t),r.set(s.getImageData(0,0,t,t).data,o*4*t*t),e[o]=""}let a=new kn(r,t,t,e.length);return a.format=on,a.generateMipmaps=!0,a.magFilter=bt,a.minFilter=an,a.wrapS=a.wrapT=fi,a.anisotropy=4,a.needsUpdate=!0,a}var Fl=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
`,L0=`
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
`,D0=`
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
  ${Dl}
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
`,Ol=[[0,0],[-.374,.129],[.374,-.129],[.129,.374],[-.129,-.374],[-.27,-.315],[.27,.315],[.304,-.275],[-.304,.275]];function mu(i,e){let t=new Qn,n=new Pn(-1,1,1,-1,.1,2),s=new Et(2,2,{depthBuffer:!0,stencilBuffer:!1});s.depthTexture=new Qt(2,2,qt);let r=new Et(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),a=new Et(2,2,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:xt,magFilter:xt}),o={aoEnabled:{value:0},indirectLight:{value:a.texture},daylight:e.daylight,daylightReady:e.daylightReady,image0:{value:s.texture},sceneZ:{value:s.depthTexture},pixel:{value:new Je},nf:{value:new Je},lens:{value:new Je},offset0:{value:new Je},skyTurn:{value:new qe},paper:e.paper,night:e.night,gold:e.gold,exterior:e.outside,quality:e.quality,sun:e.sun,ortho:{value:0},kernel:e.kernel,weight:{value:1},optics:e.optics},l=new Pt({uniforms:o,vertexShader:Fl,fragmentShader:D0,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0}),c=new Pt({uniforms:o,vertexShader:Fl,fragmentShader:L0,depthTest:!1,depthWrite:!1,blending:ni}),u=new Pt({uniforms:{pic:{value:r.texture}},vertexShader:Fl,fragmentShader:"uniform sampler2D pic;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(pic,at).rgb,1.);}",depthTest:!1,depthWrite:!1}),m=new Wt(new ti(2,2),l);m.frustumCulled=!1,t.add(m);let d=new $e,h=new Qe,p=0,y=0,f=0,g=0,_=0;function S(){_++,p&&(clearTimeout(p),p=0),y&&(cancelAnimationFrame(y),y=0)}function v(A,w,x,b,O,L=1,T=!0){S();let R=_;s.samples!==O&&(s.dispose(),s.samples=O),s.setSize(x,b),o.nf.value.set(w.near,w.far);let D=w.isOrthographicCamera;o.ortho.value=D?1:0,o.lens.value.set(1/w.projectionMatrix.elements[0],1/w.projectionMatrix.elements[5]),o.pixel.value.set(1/x,1/b),o.skyTurn.value.setFromMatrix4(w.matrixWorld),d.copy(w.projectionMatrix),g=Math.min(L,Ol.length),f=0;let P=T&&L>1&&!D&&e.quality.value>.84&&w.position.z<104;o.aoEnabled.value=+P,P&&a.setSize(Math.ceil(x/2),Math.ceil(b/2));let k={};function V(){if(y=0,R!==_||f&&(document.hidden||i.getContext().isContextLost()))return;let B=f,I=w.projectionMatrix.elements,M=D?12:8;I[M]+=(D?-2:2)*Ol[B][0]/x,I[M+1]+=(D?-2:2)*Ol[B][1]/b,w.projectionMatrixInverse.copy(w.projectionMatrix).invert();let z=B*2.39996323;e.kernel.value.set(Math.cos(z),Math.sin(z)),o.offset0.value.set(I[8],I[9]);let U=i.getClearAlpha(),Y=i.autoClear;i.getClearColor(h);try{i.setClearColor(0,0),i.setRenderTarget(s),i.render(A,w),B||(k.tris=i.info.render.triangles,k.calls=i.info.render.calls,k.tris>43e5&&g<=5&&(g=Math.min(g,3)),g>1&&r.setSize(i.domElement.width,i.domElement.height)),P&&(m.material=c,i.setRenderTarget(a),i.render(t,n)),m.material=l,o.weight.value=1/(B+1),i.autoClear=!B,i.setRenderTarget(g>1?r:null),i.render(t,n),g>1&&(i.autoClear=!0,i.setRenderTarget(null),m.material=u,i.render(t,n)),f++}finally{i.autoClear=Y,i.setRenderTarget(null),i.setClearColor(h,U),e.kernel.value.set(1,0),w.projectionMatrix.copy(d),w.projectionMatrixInverse.copy(d).invert()}f<g&&R===_&&(B===0?p=setTimeout(()=>{p=0,R===_&&(y=requestAnimationFrame(V))},207):y=requestAnimationFrame(V))}return V(),k}return{apply:v,stop:S,stats:()=>[s.width,s.height,s.samples],status:()=>({max:g,passes:f,active:!!(p||y),indirect:!!o.aoEnabled.value})}}var Si=i=>Math.PI*i/180,kl=i=>i*180/Math.PI,Dt=(i=0,e=0,t=0)=>new K(i,e,t),ut=(i,e,t)=>Math.max(e,Math.min(t,i)),co=42.7,_s={roll:0,sx:0,sy:0,clip:0},Dn=Math.PI*.5-1e-6,wn=.075,zi=11200;function N0(i){let e=i.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",desynchronized:!1,alpha:!1,depth:!0,stencil:!1});if(!e)throw Error("WebGL 2 \u6CA1\u6709\u542F\u52A8");let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)),s=/SwiftShader|llvmpipe|WARP|Basic Render/i.test(n),r=/Intel|UHD|Iris/i.test(n),a=new Qa({canvas:i,context:e,antialias:!1,alpha:!1});return a.outputColorSpace=nn,a.setClearColor(15200235,1),{renderer:a,soft:s,light:r}}function U0(i){let e=(t,n=0)=>{let s=t===1,r=new Pt({vertexShader:uu,fragmentShader:du,uniforms:{...i,pass:{value:t},selected:{value:n}},side:Xt,transparent:s,forceSinglePass:!0,depthWrite:!s});return r.defaultAttributeValues.curveNormal=[0,0,0],r};return{base:e(0),hot:e(0,.91),chosen:e(0,.58),glass:e(1),paper:e(2)}}function F0(i,e,t){let n=new Pn(-1,1,1,-1,1,4210);n.up.set(0,0,1);let s=new Et(e,e,{minFilter:xt,magFilter:xt,depthBuffer:!0,stencilBuffer:!1,format:Ln});s.depthTexture=new Qt(e,e,qt),t.depth0.value=s.depthTexture;let r=new Pt({colorWrite:!1,side:Xt,uniforms:{cut:t.cut},vertexShader:Bl,fragmentShader:zl}),a=Dt(0,0,0),o=Dt(),l=Dt(),c=Dt(),u,m=0,d=0,h=!0;function p(_,S,v,A,w,x){if(w.performance==="fast"||w.night||v.d>85||e<2048){t.nearShading.value=0,d=0;return}let b=v.d>51?48:v.d>27?31:v.d>14?22:v.d>8?13:v.d>4?8:v.d>2.4?5:v.d>1.3?3:v.d>.44?1.42:v.d>.183?.286:.116;if(c.set(v.x,v.y,v.z),v.d>2.4&&c.lerp(A,.227),!h&&d===b&&l.distanceTo(c)<.157*b){t.nearShading.value=1;return}if(!x){d&&l.distanceTo(c)>b*.63&&(t.nearShading.value=0);return}u||(m=e>=4096?2048:1024,u=new Et(m,m,{depthBuffer:!0,minFilter:xt,magFilter:xt,stencilBuffer:!1,format:Ln}),t.depthLocal.value=u.depthTexture=new Qt(m,m,qt)),l.copy(c),d=b,h=!1;let O=b<.5?35:b<4?181:246+3.5*b;n.left=n.bottom=-b,n.top=n.right=b,n.near=.1,n.far=O,n.position.copy(t.sun.value).multiplyScalar((O+.1)*.5).add(c),n.lookAt(c),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadowLocal.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let L=b*2/m;t.biasLocal.value.set(1/m,L/(O-.1),.0116*(O-.1)/L),t.nearShading.value=1,S.refresh(n,A,w,w.performance==="fine"?.95:.82,!0,b),_.overrideMaterial=r,i.setRenderTarget(u),i.clear(),i.render(_,n),i.setRenderTarget(null),_.overrideMaterial=null}let y=0,f=!0;function g(_,S,v,A,w,x){p(_,S,v,A,w,x);let b=v.d>915?1208:v.d>432?631:v.d>208?306:v.d>98?182:v.d>46?104:v.d>16?58:34;return b>1150?o.set(3,0,5):(o.set(v.x,v.y,Math.max(0,v.z*.73)),v.d<85&&o.lerp(A,.37)),!f&&y===b&&a.distanceTo(o)<b*.223||!x&&y>0?!1:(f=!1,y=b,a.copy(o),n.left=n.bottom=-b,n.top=n.right=b,n.near=1,n.far=b*3.4+310,n.position.copy(t.sun.value).multiplyScalar((n.far+1)*.5).add(o),n.lookAt(o),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),t.shadow0.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.bias0.value.set(1/e,b*2/(e*(n.far-n.near))),S.refresh(n,A,w,b>916?.63:.88,!0),_.overrideMaterial=r,i.setRenderTarget(s),i.clear(),i.render(_,n),i.setRenderTarget(null),_.overrideMaterial=null,!0)}return{update:g,redo(){f=h=!0}}}var ki=i=>Dt(i.x,i.y,i.z);function gu(i,e,t,n){let{renderer:s,soft:r,light:a}=N0(i),o=matchMedia("(pointer:coarse)").matches,l=new Ot(co,1,1,11270);l.up.set(0,0,1);let c=new Pn(-1,1,1,-1,1,12500);c.up.set(0,0,1);let u=l,m=new Qn,d=eu(t.lamps);m.add(d.lights);let h={key:"",hover:"",night:!1,gold:!1,sunAz:-103,sunEl:37.79,lowEl:12.3,recital:!1,clay:!1,names:!0,trees:!0,people:!0,roof:0,train:!1,era:0,tint:!1,cut:165,walk:!1,grounded:!1,inside:!1,land:!1,city:!1,isolate:!1,performance:"auto",focal:!1,fx:0,fy:0,fz:0,strength:48},p={optics:{value:new Je},daylight:{value:ru()},daylightReady:{value:0},paneWeight:{value:0},panePlane:{value:new ft},paneMap:{value:null},paneProjection:{value:new $e},refPlane:{value:new ft(0,0,1,.72)},wallReflection:{value:0},refLevel:{value:-.72},reflection:{value:0},refWater:{value:null},refProjection:{value:new $e},sun:{value:Dt(-.391,-.67,.769).normalize()},gold:{value:0},paper:{value:Dt(.9,.93,.92)},night:{value:0},clay:{value:0},inside:{value:0},outside:{value:0},textures:{value:0},quality:{value:1},cut:{value:165},tiles:{value:fu()},depth0:{value:null},shadow0:{value:new $e},nearShading:{value:0},depthLocal:{value:null},shadowLocal:{value:new $e},biasLocal:{value:Dt()},kernel:{value:new Je(1,0)},bias0:{value:new Je},irradiance:{value:d.tex}},y=nu(t.extras||[],p),f=tu(s,p,Bl,zl,o||r||a),g=U0(p),_=hu(s,m,p,t.mirrors||[],d),S=s.capabilities.maxTextureSize,v=F0(s,Math.min(S,r||o?2048:4096),p),A=mu(s,p),w=new Wt(new ti(28e3,28e3),g.paper);for(let N of["dye","recipe"])w.geometry.setAttribute(N,new Ht(new Uint8Array(16),4));w.position.z=-9.74,w.renderOrder=100,m.add(w);let x=new ao(m,e,g,N=>{N!=="city"&&v.redo(),f.invalidate(),st(!1)},n.packet);x.take(t);let b=jh(x),O=$h(x,h),L=Dt(1e6,1e6,0),T={..._s,x:0,y:0,z:8,d:2250,az:.5,tilt:.857,fov:co,ortho:!1},R=1,D=1,P=!1,k=0,V=null,B=!0,I=0,M=0,z=0,U=0,Y=[],J,q,ie=!1,ae=r?.54:a?.88:1,me=0,de=0,Ce,Ve=new $s,Ie=new Je,Fe=new dn,Ze=(N=T)=>{let Z=Math.cos(N.tilt);return Dt(-Math.sin(N.az)*Z,Math.cos(N.az)*Z,-Math.sin(N.tilt))},Oe=(N=T)=>ki(N).addScaledVector(Ze(N),-N.d);function je(N){let Z=N.ortho?ut(N.fov,2,178):ut(N.fov,3.2,137);u=N.ortho?c:l;let j=ki(N),W=N.d;if(u.position.copy(Oe(N)),u.lookAt(j),N.roll&&u.rotateZ(N.roll),N.ortho){let oe=W*Math.tan(Si(Z)*.5);u.left=-oe*R/D,u.right=-u.left,u.top=oe,u.bottom=-oe,u.near=.01}else{u.fov=Z,u.aspect=R/D;let oe=Math.max(0,(u.position.z-88)*.213);u.near=ut(Math.max(oe,62e-5*W),Math.min(.083,W*.065),W*.23),u.near=Math.max(.012,Math.min(395,u.near))}if(u.near=Math.max(u.near,Math.min(W*.39,N.clip||0)),u.far=Math.max(N.ortho?11500:7950,W+4100),u.updateProjectionMatrix(),!N.ortho&&(N.sy||N.sx)){let oe=u.projectionMatrix.elements;oe[8]=N.sx*D/R,oe[9]=N.sy,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}u.updateMatrixWorld(!0)}function _t(){let N=R/D<.97,Z={..._s,x:24,y:7,z:8,az:.565,tilt:N?1.038:.875,d:2180,fov:co,ortho:!1};for(let j=0;j<6;++j){je(Z);let W=2,oe=-2,fe=2,se=-2,ye=Dt();for(let Be of x.fit)ye.copy(Be).project(u),W=Math.min(W,ye.x),oe=Math.max(oe,ye.x),fe=Math.min(fe,ye.y),se=Math.max(se,ye.y);let Se=Math.tan(Si(u.fov)/2)*Z.d,ge=(oe+W)*.5*Se*u.aspect,Ee=((se+fe)*.5+(N?.034:.002))*Se/Math.sin(Z.tilt);Z.x+=Math.cos(Z.az)*ge-Math.sin(Z.az)*Ee,Z.y+=Math.sin(Z.az)*ge+Math.cos(Z.az)*Ee,Z.d*=Math.max((oe-W)/(N?1.817:1.67),(se-fe)/(N?1.39:1.814))}return Z}function st(N=!1){A.stop(),N&&(B=!1,de++,ie=!0,M=performance.now()+126,n.changing?.()),!k&&P&&(k=requestAnimationFrame(ct))}function ct(N){if(k=0,!P)return;if(V){let He=ut((N-V.start)/V.ms,0,1),nt=He*He*(3-2*He);for(let rt of["x","y","z","fov","az","tilt","roll","sx","sy","clip"])T[rt]=gs.lerp(V.a[rt],V.b[rt],nt);T.d=Math.exp(gs.lerp(Math.log(V.a.d),Math.log(V.b.d),nt)),He>=1?(Object.assign(T,V.b),V=null):st()}let Z=n.before?.()||!1;h.grounded&&(T.z+=O.smooth(N),O.easing&&st()),Z&&st(!0);let j=!!(V||Z||h.grounded&&O.easing||ie||M>N);ie=!1,j&&!V&&(clearTimeout(I),I=setTimeout(()=>st(!1),148));let W=h.performance==="fine",oe=h.performance==="fast";if(j&&U&&N-z>0){let He=N-z;me=ut(me+(He>50?-4:He>39?-1:He<25?1:0),-9,22),me<=-9&&(ae=r?.39:ae>.91?.85:ae>.747?.711:.599,me=0),me>=22&&(ae=r?.54:ae<.703?.711:ae<.827?.85:1,me=0)}U=j?N:0,z=N,je(T);let fe=u.position,se=h.grounded||fe.z<103&&T.tilt<.567;h.land=!h.isolate&&(h.city||se);let ye=j?ae<.67||oe?.19:r||a||h.inside?.239:.311:oe?.55:W?1:.948,Se=p.paper.value;h.night?Se.set(.08,.129,.184):h.clay?Se.set(.908,.926,.922):Se.set(.891,.919,.917),h.land&&Se.set(...h.night?[.284,.371,.526]:[.823,.877,.921]),p.quality.value=ye,p.night.value=+h.night,p.clay.value=+h.clay,p.cut.value=h.cut,le();let ge=h.gold&&!h.clay&&!h.night;p.gold.value=+ge;let Ee=Si(h.sunAz),Be=Si(ge?h.lowEl:h.sunEl);p.sun.value.set(Math.cos(Be)*Math.cos(Ee),Math.cos(Be)*Math.sin(Ee),Math.sin(Be)),ge&&Se.set(...h.land?[.947,.825,.695]:[.946,.919,.871]),y.update(fe,T,h),p.outside.value=h.land?1:0,w.visible=!1,d.lights.visible=!1,(!j||x.loaded.size===1||h.grounded&&L.distanceToSquared(fe)>225)&&(h.grounded&&L.copy(fe),x.request(T,u,h,h.land)),!q&&(h.land||T.d<380)&&!j&&!oe&&(q=au(Math.min(S,r||o?1024:4096)).then(He=>{p.daylight.value.dispose(),p.daylight.value=He,p.daylightReady.value=1,_.invalidate(),st()}).catch(He=>console.warn("\u5929\u5149\u8D34\u56FE\u4E0D\u53EF\u7528",String(He)))),!J&&(T.d<630||W)&&!j&&!oe&&(J=pu(o||r?512:1024).then(He=>{p.tiles.value.dispose(),p.tiles.value=He,p.textures.value=1,st()}).catch(He=>console.warn("\u6750\u8D28\u7EB9\u7406\u4E0D\u53EF\u7528",String(He)))),!j&&!Ce&&x.loaded.has("leaves")&&x.loaded.has("plants")&&(Ce=Qh(s,x,p,o||r)),v.update(m,x,T,fe,h,!j)&&_.invalidate(),f.update(m,x,fe,h,!j&&!r&&(!o||W)&&(!a||W)),x.refresh(u,fe,h,ye),_.update(u,x,h,R,D,!j&&!oe&&(!r||W))&&x.refresh(u,fe,h,ye),w.visible=!h.land,d.lights.visible=h.night&&!h.isolate&&h.cut>81;let yt=j?Math.min(1.05,devicePixelRatio||1)*ae:Math.min(W?2:1.66,Math.max(r||oe?1:1.177,devicePixelRatio||1)),kt=Math.min(yt,Math.sqrt((j?r?546e3:a?124e4:185e4:r?186e4:W?574e4:oe?202e4:336e4)/(R*D))),Nn=Math.max(2,Math.round(R*kt)),Tn=Math.max(2,Math.round(D*kt)),H=Math.round(R*Math.min(devicePixelRatio||1,1.8,Math.sqrt(53e5/(R*D)))),re=Math.round(D*H/R);(i.width!==H||i.height!==re)&&s.setSize(H,re,!1),d.scale.value=Tn*1.2;let pe=!j&&!r&&!oe?Math.min(s.capabilities.maxSamples,4):0,ke=j||x.running||oe||r||o&&!W?1:W?o?5:9:5,tt=A.apply(m,u,Nn,Tn,pe,ke,T.d<148||h.inside||fe.z<41);if(n.display(T,u,h,R,D,{...tt,id:de,busy:j,soft:r,light:a,detail:x.loaded.size,eye:fe}),!j&&!x.running){let He=Y;Y=[];for(let nt of He)nt();n.settled?.()}}function pt(){let N=i.clientWidth,Z=i.clientHeight;!N||!Z||!P||N===R&&Z===D||(R=N,D=Z,B&&!V&&Object.assign(T,_t()),je(T),st())}function Ye(N){P=N,N?(pt(),st()):(A.stop(),V=null,clearTimeout(I),cancelAnimationFrame(k),k=0)}i.addEventListener("webglcontextrestored",()=>{_.invalidate(),v.redo(),f.invalidate(),st()}),new ResizeObserver(pt).observe(i);function Rt(N){["cut","trees","people","isolate","key","roof","era","gold","sunAz","sunEl","lowEl","night","clay","performance"].some(Z=>Z in N&&h[Z]!==N[Z])&&v.redo(),Object.keys(N).some(Z=>Z!=="hover"&&Z!=="names"&&Z!=="tint")&&(de++,n.changing?.()),"walk"in N&&(!N.walk||!("grounded"in N))&&(h.grounded=!1),Object.assign(h,N),st()}let wt=()=>{V=null,B=!1};function Lt(N,Z=!1,j=567){wt(),De=null;let W={...T,...N};h.grounded&&(W.ortho=!1,Z=!0,O.clear(),O.reset(Oe(W))),W.az=T.az+Math.atan2(Math.sin(W.az-T.az),Math.cos(W.az-T.az)),W.d=ut(W.d,wn,zi),W.tilt=ut(W.tilt,-Dn,Dn),de++,n.changing?.(),M=0,ie=!1,Z||matchMedia("(prefers-reduced-motion: reduce)").matches?(Object.assign(T,W),je(T),st()):(W.ortho!==T.ortho&&(T.ortho=W.ortho),V={start:performance.now(),a:{...T},b:W,ms:j},st())}function $(N,Z,j=!1){if(Rt({key:N||"",hover:"",inside:!1,walk:!1,isolate:!1,cut:165,train:!1,era:0,recital:!1,roof:0,focal:!1}),!N||N==="overview"){Lt(_t(),j),B=!0;return}let[W,oe,fe]=Z.xy,se=x.sites.get(N),ye=se?se.getSize(Dt()).length()*.5:45,Se=se?Math.max(.52,fe*.392):Math.min(6,Math.max(1,fe*.593)),ge=ut(ye*3.35/Math.max(.367,Math.min(1,R/D)),44,845),Ee={0:.419,20:.607,34:.734,entry:.18,bridge:.155,garden:.05,crew:.263}[N]??.603;Lt({..._s,x:W,y:oe,z:Se,d:ge,az:Ee,tilt:se?.49:.477,fov:co,ortho:!1},j)}function at(N,Z=!1,j=!0){let W=N,oe=Dt(...W.eye),fe=Dt(...W.direction||W.dir).normalize(),ye=Math.hypot(fe.x,fe.y)<1e-5&&W.up?Math.atan2(W.up[0]*fe.z,-W.up[1]*fe.z):Math.atan2(-fe.x,fe.y),Se=ut(Math.asin(ut(-fe.z,-1,1)),-Dn,Dn),ge=Math.min(R/D,W.ratio||1.5625),Ee=W.target?Dt(...W.target):ki(T),Be=ut(oe.distanceTo(Ee),wn,zi),yt=W.ortho>0?kl(2*Math.atan(W.ortho/(2*ge*Be))):ut(kl(2*Math.atan(18/Math.max(6,W.focal||W.lens)/Math.max(Math.min(.94,12.08/Math.max(6,W.focal||W.lens)),ge))),13,136),ln=oe.clone().addScaledVector(fe,Be),[kt,Nn]=W.shift||[0,0],H={roll:W.up?Math.asin(ut(-Math.cos(ye)*W.up[0]-Math.sin(ye)*W.up[1],-1,1)):0,sx:2*ge*kt,sy:2*ge*Nn,clip:W.near||0},re=+W.id;Rt({hover:"",key:W.site,inside:Z,sunAz:W.sun?.[0]??-103,sunEl:W.sun?.[2]??37.79,lowEl:W.sun?.[3]??12.3,gold:!!W.sun?.[1],recital:re>=291&&re<=293,walk:!W.ortho&&Be>1.51&&(Z||oe.z<5.7),isolate:!1,cut:165,era:[185,479,480,500].includes(re)?185:[323,324].includes(re)?323:[38,100].includes(re)?re:0,train:[223,224,225].includes(re),roof:[201,205,207].includes(re)?1:0,tint:!1,focal:!1}),Lt({...ln,...H,d:Be,az:ye,tilt:Se,fov:yt,ortho:W.ortho>0},j,617)}function ht(N=R/2,Z=D/2,j="any"){je(T),Ie.set(N*2/R-1,1-Z*2/D),Ve.setFromCamera(Ie,u);let W=u.isOrthographicCamera?1:Math.max(.001,Ve.ray.direction.dot(Ze()));Ve.near=u.near/W,Ve.far=u.far/W;let oe,fe=1/0,se=[],ye=Dt(),Se=Ve.ray.origin;for(let Ee of x.meshes){let Be=Ee.userData;if(!Ee.visible||Be.l==="city"||Be.glass&&j!=="site")continue;let yt=Ee.geometry.boundingBox;Be.move?se.push([0,Ee]):Ve.ray.intersectsBox(yt)&&(yt.clampPoint(Se,ye),se.push([ye.distanceTo(Se),Ee]))}if(j!=="site"&&T.d<=149)for(let Ee of x.batches){if(!Ee.pickable||!Ve.ray.intersectsBox(Ee.cull))continue;Ee.cull.clampPoint(Se,ye);let Be=ye.distanceTo(Se);for(let yt of Ee.slots)yt?.visible&&se.push([Be,yt])}se.sort((Ee,Be)=>Ee[0]-Be[0]);let ge=[];for(let[Ee,Be]of se){if(Ee>=fe)break;Ve.far=fe,ge.length=0,Be.raycast(Ve,ge);for(let yt of ge)yt.distance>=fe||yt.point.z>h.cut+.001||(oe=yt,fe=yt.distance)}if(oe)return{p:oe.point,key:oe.object.userData.k||"",object:oe.object.name};if(j==="plane"){let Ee=Fe.setFromNormalAndCoplanarPoint(Ze(),ki(T));return{p:Ve.ray.intersectPlane(Ee,Dt())||ki(T),key:""}}return null}function vt(N,Z){return ht(N,Z,"site")?.key||""}function be(N){N.d=ut(N.d,wn,zi),N.tilt=ut(N.tilt,-Dn,Dn),N.az=Math.atan2(Math.sin(N.az),Math.cos(N.az));let Z=Oe(N),j=.104;for(let oe of["20","21","88"]){let fe=x.sites.get(oe);fe&&Z.x>fe.min.x-2&&Z.x<fe.max.x+2&&Z.y>fe.min.y-2&&Z.y<fe.max.y+2&&(j=Math.min(j,fe.min.z+.106))}Z.x>210&&Z.x<311&&Z.y<-331&&Z.y>-401&&(j=-.646),Z.z<j&&(N.z+=j-Z.z),h.walk||(N.z=ut(N.z,-8,Math.max(166,.135*N.d))),Oe(N).z<j&&(N.tilt=Math.asin(ut((j-N.z)/N.d,-.999995,.999995)));let W=Math.max(1350,N.d*.74);return h.walk||(N.x=ut(N.x,-W,W),N.y=ut(N.y,-W,W)),N}let Tt,De;function ze(N,Z=R/2,j=D/2){wt();let W=T,oe=performance.now(),fe=Ze(),se=Oe(),ye=!h.walk&&!W.ortho&&W.d<wn+1e-5;if(h.grounded||h.walk&&(N<=1||W.fov<91)||ye&&(N<1||W.fov<12.9999)){let H=ut(W.fov*N,ye?3.2:Math.min(W.fov,13),ye&&N>1?13:h.grounded?98:136);if(Math.abs(H-W.fov)<1e-5)return;je(W),Ie.set(2*Z/R-1,1-2*j/D),Ve.setFromCamera(Ie,u);let re=Ve.ray.direction,pe=Math.tan(Si(H)*.5),ke=(Ie.x*R/D+W.sx)*pe,tt=(Ie.y+W.sy)*pe,He=Math.cos(W.roll),nt=Math.sin(W.roll),rt=ke*He-tt*nt,Mt=ke*nt+tt*He,ai=re.z*Math.sqrt((1+rt*rt+Mt*Mt)/(1+Mt*Mt)),gn=Math.atan(Mt)-Math.asin(ut(ai,-1,1)),Un=Math.atan2(-re.x,re.y)+Math.atan2(rt,Math.cos(gn)+Mt*Math.sin(gn));Math.abs(W.tilt)<1.519&&Math.abs(gn)<=Dn&&(W.az=Un,W.tilt=gn),W.fov=H,Object.assign(W,se.addScaledVector(Ze(),W.d)),st(!0);return}h.walk&&Rt({walk:!1,inside:!1});let Se=h.inside?se.clone():null;if(!De||!Tt||oe-Tt>487||Math.hypot(De.x-Z,De.y-j)>6){let H=ht(Z,j,"plane").p;if(!W.ortho&&W.d<2.7){let re=H.clone().sub(se);re.dot(fe)>W.d*2.62&&H.copy(se).addScaledVector(re,W.d/re.dot(fe))}De={x:Z,y:j,p:H,sign:Math.sign(N-1)}}Tt=oe;let Ee=De.p,Be=Ee.clone().sub(se).dot(fe),yt=h.inside?Math.max(W.d*1.24,.6):Math.max(W.d*2.6,38),ln=W.ortho?W.d:Be>.025?ut(Be,wn,yt):W.d,kt=ut(ln*N,wn,zi),Nn=kt/ln,Tn=Ee.clone().sub(se).addScaledVector(fe,-Be);if(W.ortho)Object.assign(W,ki(W).addScaledVector(Tn,1-Nn),{d:kt});else{let H=se.addScaledVector(fe,ln).addScaledVector(Tn,Be>.025?(ln-kt)/Be:1-Nn),re=kt;if(H.z<-6&&fe.z<-.05){let pe=Math.min(kt-wn,(H.z+6)/fe.z);H.addScaledVector(fe,-pe),re-=pe}if(H.z>151&&fe.z>.05){let pe=Math.min(kt-wn,(H.z-151)/fe.z);H.addScaledVector(fe,-pe),re-=pe}Object.assign(W,H,{d:re})}W.d>128&&!h.walk&&(h.inside=!1),Se&&b(W,h,Se,Oe(),!1,!0),be(W),st(!0)}function F(N=R/2,Z=D/2){let j=ht(N,Z);if(!j)return null;if(h.grounded)return ze(.61,N,Z),j;let W=j.p,oe=Oe(),fe=W.clone().sub(oe),se=Math.max(.001,fe.length());fe.divideScalar(se);let ye=Math.asin(ut(-fe.z,-1,1)),Se=Math.atan2(-fe.x,fe.y),ge=ut((T.ortho?T.d:se)*.48,wn,zi),Ee=be({...T,..._s,x:W.x,y:W.y,z:W.z,az:Se,tilt:ye,d:ge,ortho:!1});!h.walk&&Ee.d<3.2&&(Ee.fov=Math.min(58,Ee.fov)),!T.ortho&&se*.48<wn&&(Ee.fov=Math.max(3.2,kl(2*Math.atan(Math.tan(Si(T.fov)*.5)*se*.48/wn))));let Be=h.focal?{fx:W.x,fy:W.y,fz:W.z}:{};return Rt({walk:!1,hover:"",...Be}),Lt(Ee,!1,407),j}function E(N,Z,j=!1){wt(),De=null;let W=T,oe=h.inside&&!h.walk?Oe():null;if(h.grounded&&j){let fe=Math.hypot(N,Z);fe>0&&ee(-N/fe,Z/fe,0,Math.min(.9,3.8*fe/D));return}if(j){let fe=Math.cos(W.roll)*N+Math.sin(W.roll)*Z;Z=-Math.sin(W.roll)*N+Math.cos(W.roll)*Z,N=fe;let se=2*Math.tan(Si(W.fov)*.5)*Math.min(W.d,h.walk?6:zi)/D,ye=Math.cos(W.az),Se=Math.sin(W.az),ge=Math.sin(W.tilt);W.x+=(-N*ye-Z*ge*Se)*se,W.y+=(-N*Se+Z*ge*ye)*se,W.z+=Math.cos(W.tilt)*Z*se}else{let fe=Oe(),se=h.walk?Si(W.fov)*.98/D:Math.PI*1.39/Math.max(620,R);W.az+=N*se,W.tilt=ut(W.tilt-Z*se,-Dn,Dn),h.walk&&Object.assign(W,fe.addScaledVector(Ze(),W.d))}oe&&b(W,h,oe,Oe(),!j),h.grounded||be(W),st(!0)}function ee(N,Z,j,W=1){wt(),De=null;let oe=T,fe=Math.cos(oe.az),se=Math.sin(oe.az);if(h.grounded){if(!N&&!Z)return;let Se=O.move(Oe(oe),fe*N-se*Z,se*N+fe*Z,W);Object.assign(oe,Dt(Se.x,Se.y,Se.z).addScaledVector(Ze(),oe.d)),st(!0);return}let ye=(oe.d<1.51?ut(oe.d*.91,.072,1.46):ut(oe.d*.556,2.21,773))*W;if(oe.x+=ye*(fe*N-se*Z),oe.y+=ye*(se*N+fe*Z),oe.z+=ye*j,be(oe),h.walk){let Se=Oe(oe);if(j&&oe.tilt>.15&&(oe.z<-7.99||oe.z>Math.max(166,.135*oe.d))){let Ee=ut(oe.z,-7.99,Math.max(166,.135*oe.d));oe.d=ut((Se.z-Ee)/Math.sin(oe.tilt),wn,zi),Object.assign(oe,Se.clone().addScaledVector(Ze(oe),oe.d))}let ge=Math.max(1700,1.36*oe.d,Math.abs(Se.z)*1.8);oe.x+=ut(Se.x,-ge,ge)-Se.x,oe.y+=ut(Se.y,-ge,ge)-Se.y}st(!0)}function xe(N,Z=T.tilt){wt(),De=null;let j=Oe();T.az=N,T.tilt=ut(Z,-Dn,Dn),Object.assign(T,j.addScaledVector(Ze(),T.d)),st(!0)}async function he(N,Z){wt();let j=de,W=()=>P&&j===de&&Z(),{eye:oe,az:fe,tilt:se,inside:ye,key:Se}=N,ge=await O.land(oe,{...N.options,inside:ye||N.raised||N.surface&&oe.z>Wn+2.65,key:Se,isolate:!1,cut:165,train:!1,era:N.era||0,radius:N.radius??4},W);if(!W())return"cancel";if(!ge||N.surface&&Math.abs(ge.z-oe.z)>.58)return"blocked";let Ee={..._s,d:6,az:fe,tilt:se,fov:N.fov||65,ortho:!1},Be=Dt(ge.x,ge.y,ge.z).addScaledVector(Ze(Ee),Ee.d);return Rt({...N.options,key:Se,hover:"",walk:!0,grounded:!0,inside:ye,isolate:!1,tint:!1,cut:165,roof:0,train:!1,era:N.era||0,recital:!1,focal:!1}),Lt({...Ee,...Be},!0),"ok"}function _e(N,Z){let j=ht(N,Z);if(!j)return null;let W=j.p.clone();return W.z+=Wn,{eye:W,key:j.key||h.key}}function Me(N){wt(),De=null,N&&(T.ortho=!1),Rt({walk:N,hover:""}),st()}function ce(N=R/2,Z=D/2){let j=ht(N,Z);if(!j)return;let W=j.p.clone();W.z+=1.64;let oe=T,fe={...oe,..._s,d:6,tilt:.026,fov:65,ortho:!1},se=W.addScaledVector(Ze(fe),fe.d);return Rt({walk:!0,hover:"",focal:!1}),Lt({...fe,...se},!1,410),j}function le(){let N=p.optics.value;if(N.set(0,0),!h.focal||h.clay||h.cut<90)return N;let Z=Dt(h.fx,h.fy,h.fz).applyMatrix4(u.matrixWorldInverse),j=-Z.z;return!Number.isFinite(j)||j<Math.max(u.near,.024)||j>u.far||(Z.applyMatrix4(u.projectionMatrix),Math.max(Math.abs(Z.x),Math.abs(Z.y))>1.26)||N.set(j,Math.min(1,R/D)*ut(h.strength,1,100)*198e-6),N}function ve(N,Z){if(h.clay||h.cut<90)return null;let j=ht(N,Z,"optical");return j?(Rt({focal:!0,fx:j.p.x,fy:j.p.y,fz:j.p.z}),le().x):null}function G(){return je(T),{meters:h.grounded?O.meters:0,eye:u.position.toArray(),target:ki(T).toArray(),up:Dt().setFromMatrixColumn(u.matrixWorld,1).toArray(),optics:le().toArray(),fov:T.fov,shift:[T.sx*D/R*.5,T.sy*D/R*.5],ortho:T.ortho?2*u.right:0,near:u.near,width:R,height:D,mode:{...h},cursor:{...T,az:Math.atan2(Math.sin(T.az),Math.cos(T.az))}}}function ue(){return new Promise(N=>{Y.push(N),st()})}return{samples:A.status,enable:Ye,style:Rt,request:st,fly:Lt,locate:$,shoot:at,cursor:T,mode:h,pick:vt,hit:ht,focus:F,move:ee,walk:Me,ground:ce,zoom:ze,drag:E,frame:G,idle:ue,resize:pt,cancel:wt,pedestrian:he,groundHit:_e,aimAt:xe,eyeOf:Oe,trail:O,aperture:ve,valid:N=>x.sites.has(N),isBusy:()=>!!V||x.running||ie||M>performance.now()}}function xu(i,e){let{local:t,limit:n,tip:s,P:r}=e,a=new Map,o=new Set,l=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","ShiftLeft","ShiftRight"]),c,u="",m=!1,d,h,p,y=i.parentElement.querySelector("#spNames");function f(I,M,z){i.addEventListener(I,M,z),y.addEventListener(I,M,z)}function g(){let I=e.engine();clearTimeout(d),s.hidden=!0,i.classList.remove("sp-point"),I?.mode.hover&&I.style({hover:""})}function _(){clearTimeout(h),p=null,a.clear(),o.clear(),D(),g(),i.classList.remove("sp-drag")}let S=0;function v(I){let M=performance.now();return I.timeStamp>0&&I.timeStamp<=M+1?I.timeStamp:M}function A(){return w(performance.now())}function w(I){if(!o.size&&!T&&!R||document.hidden||!e.isActive())return!1;let M=Math.max(0,I-S)*.001;S=Math.max(I,S);let z=e.engine().mode.grounded,U=+o.has("KeyD")-o.has("KeyA")+(z?T:0),Y=+o.has("KeyW")-o.has("KeyS")+(z?R:0),J=z?0:+o.has("KeyE")-o.has("KeyQ");if(!U&&!Y&&!J)return!1;let ie=e.engine().mode.walk&&o.has("KeyC")?.1:o.has("ShiftLeft")||o.has("ShiftRight")?3.57:1;return e.engine().move(U,Y,J,M*ie/Math.max(1,Math.hypot(U,Y,J))),!0}let x=i.parentElement.querySelector("#spPad"),b=x.querySelector(".sp-thumbstick"),O=null,L,T=0,R=0;function D(){O=null,T=R=0,L=null,x.classList.remove("sp-held"),b.style.transform=""}function P(I){let M=v(I);o.size||T||R?w(M):S=M;let z=(I.clientX-L.x)/L.r,U=(I.clientY-L.y)/L.r,Y=Math.hypot(z,U),q=Math.max(0,Math.min(1,(Y-.115)/.885))/(Y||1);T=z*q,R=-U*q,b.style.transform="translate("+T*L.r*.77+"px,"+-R*L.r*.77+"px)",e.engine().request()}x.addEventListener("pointerdown",I=>{if(O!==null||I.button!==0||!e.isActive()||!e.engine().mode.grounded)return;I.preventDefault();let M=x.getBoundingClientRect();L={x:M.left+M.width/2,y:M.top+M.height/2,r:M.width*.347},O=I.pointerId,x.setPointerCapture(O),i.focus({preventScroll:!0}),e.contact(),x.classList.add("sp-held"),P(I)}),x.addEventListener("pointermove",I=>{I.pointerId===O&&P(I)});for(let I of["lostpointercapture","pointerup","pointercancel"])x.addEventListener(I,M=>{M.pointerId===O&&(I==="pointerup"&&w(v(M)),D())});x.addEventListener("click",I=>{let M=I.target.closest("[data-heading]");if(!M||I.detail!==0||!e.engine()?.mode.grounded)return;let[z,U]=M.dataset.heading.split(",").map(Number);e.engine().move(z,U,0,.27)});function k(){let[I,M]=a.values();return M?[(I[0]+M[0])/2,(I[1]+M[1])/2,Math.hypot(I[0]-M[0],I[1]-M[1])]:[...I,0]}function V(I){let M=e.engine();if(!M||!e.isActive()||a.size||!e.hover()||M.isBusy()){g();return}if(M.mode.walk||M.cursor.d<35){g();return}let z=M.pick(...I);if(!r[z]){g();return}s.textContent=r[z].name,s.hidden=!1,s.style.left=Math.max(6,Math.min(I[0]+16,i.clientWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(4,I[1]-40)+"px",i.classList.add("sp-point"),M.mode.hover!==z&&M.style({hover:z})}f("contextmenu",I=>I.preventDefault()),f("pointerdown",I=>{e.engine()&&(i.focus({preventScroll:!0}),g(),e.contact(),(I.button===0||I.button===1||I.button===2)&&i.setPointerCapture(I.pointerId),a.size?(m=!0,clearTimeout(h),p=null):(c=t(i,I),m=I.button!==0,u=I.target.closest(".sp-label")?.dataset.place||""),a.set(I.pointerId,t(i,I)))}),i.addEventListener("pointermove",I=>{let M=e.engine();if(!M)return;if(!a.has(I.pointerId)){if(I.pointerType==="touch"||a.size)return;let Y=t(i,I);clearTimeout(d),d=setTimeout(()=>V(Y),126);return}let z=k();a.set(I.pointerId,t(i,I));let U=k();!m&&Math.hypot(U[0]-c[0],U[1]-c[1])<4||(clearTimeout(h),p=null,m=!0,i.classList.add("sp-drag"),(!M.mode.grounded||a.size===1)&&M.drag(U[0]-z[0],U[1]-z[1],a.size>1||I.shiftKey||!!(I.buttons&6)),z[2]>0&&U[2]>0&&M.zoom(n(z[2]/U[2],.47,2.12),z[0],z[1]))});function B(I){if(!(!a.delete(I.pointerId)||a.size)&&(i.classList.remove("sp-drag"),!m&&I.type==="pointerup")){let[M,z]=c,U=performance.now();if(u){let Y=u;u="",e.place(Y);return}if(e.special(M,z))return;if(p&&U-p.then<=318&&Math.hypot(M-p.x,z-p.y)<17){clearTimeout(h),p=null,e.focus(M,z);return}clearTimeout(h),p={x:M,y:z,then:U},h=setTimeout(()=>{if(e.isActive()){if(!a.size&&!e.engine().mode.grounded){let Y=e.engine().pick(M,z);Y&&e.choose(Y)}p=null}},291)}}for(let I of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(I,B);return i.addEventListener("pointerleave",g),f("wheel",I=>{let M=e.engine();if(!M||I.metaKey)return;I.preventDefault(),g(),clearTimeout(h),p=null;let z=I.deltaMode===1?.045:I.deltaMode===2?.319:I.ctrlKey?.0091:.00199;M.zoom(Math.exp(n(I.deltaY*z,-.392,.392)),...t(i,I))},{passive:!1}),i.addEventListener("keydown",I=>{let M=e.engine();if(!M||I.ctrlKey||I.altKey||I.metaKey||I.isComposing)return;let z={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,45],ArrowDown:[0,-45]};if(l.has(I.code)){o.has(I.code)||(o.size||T||R?w(v(I)):S=v(I),o.add(I.code),M.request()),I.key!=="Shift"&&I.preventDefault();return}if(z[I.key])M.drag(...z[I.key],I.shiftKey);else if(I.key==="Home")e.home();else if(["+","="].includes(I.key))M.zoom(.776);else if(I.key==="-")M.zoom(1.289);else if(I.key==="Enter"){let U=i.clientWidth/2,Y=i.clientHeight/2;!e.special(U,Y)&&!e.door()&&e.focus(U,Y)}else return;I.preventDefault()}),window.addEventListener("keyup",I=>{o.has(I.code)&&(w(v(I)),o.delete(I.code))}),window.addEventListener("blur",_),window.addEventListener("pagehide",_),document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),i.addEventListener("blur",()=>{o.clear(),D()}),{step:A,reset:_,resetHover:g}}var Ms=i=>String(i||"").normalize("NFKC").toLowerCase().replace(/[\s·，。\-号栋楼馆]/g,"").replace(/圖/g,"\u56FE"),Vl=i=>String(i).padStart(3,"0"),Gl=i=>"\u5BFC\u89C8\u8D44\u6E90/thumb/"+Vl(i)+".jpg";function vu(i,e,t,n,s,r){let a=e.places,o=e.views,l=new Set(e.routes.find(U=>U.id==="inside").views),c=new Set(e.routes.find(U=>U.id==="blue").views),u=[26,144,414,415,413,202,401,410,408,383,387,389,391,390,17,22,72,380,381,368,367,80,237,350,351,360,364,375,376,355,224,282,153,53,201,278,317,347,30,334,243],m=[...new Set([...u,...e.routes[0].views])].filter(U=>o[U]),d=["inside","people","water","study","life","arts","play","blue","air","entrance","institutes"].map(U=>e.routes.find(Y=>Y.id===U)).filter(Boolean),h=Object.values(o),p=h.map(U=>U.id),y=[{name:"\u63A8\u8350",id:"top",views:m},...d,{name:"\u5168\u90E8",id:"all",views:p}],g=Object.values(a).filter(U=>U.id!=="overview").map(U=>({p:U,t:Ms([U.name,U.tag,U.alias,U.reg].join(" ")),n:Ms(U.name)})),_=h.map(U=>({v:U,t:Ms(U.title),n:Ms(a[U.site]?.name),k:Ms(a[U.site]?.alias)})),S=document.createElement("dialog");S.id="spViews",S.setAttribute("aria-labelledby","spViewTitle"),S.innerHTML=`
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
    </div>`,i.append(S);let v=U=>S.querySelector(U),A=v("input"),w=v("#spCategories"),x=v("#spSpots"),b=v("#spThumbs"),O=v("#spMoreWrap"),L=v("#spScroll"),T=[],R,D=[],P=0,k=0;function V(){let U=T.slice(P,P+24),Y=U.map(J=>{let q=o[J],ie=J===38?"\u4FEE\u7F2E\u524D":J===100?"\u4E34\u65F6\u5C55\u9648":c.has(J)?"\u66AE\u8272":l.has(J)?"\u5BA4\u5185":q.sun?.[1]?"\u659C\u9633":q.ortho?"\u9E1F\u77B0":"";return`<button type="button" class="sp-thumb" data-view="${J}"${J===k?' aria-current="true"':""}>
       <span class="sp-frame"><img src="${Gl(J)}" alt="" decoding="async" loading="lazy"><span class="sp-vnum">${Vl(J)}</span>${ie?'<!----><span class="sp-vtype">'+ie+"</span>":""}</span>
       <span class="sp-vtitle">${t(q.title)}</span>
      </button>`}).join("");b.insertAdjacentHTML("beforeend",Y),P+=U.length,O.hidden=P>=T.length}function B(){let U=A.value.trim(),Y=Ms(U)||U,J=/^\d+$/.test(Y),q=[];for(let ae of w.children)ae.setAttribute("aria-pressed",String(!Y&&ae.dataset.id===R.id));if(Y){let ae=({v:me,t:de,n:Ce,k:Ve})=>J&&+Y===me.id?80:de.includes(Y)?25:Ce.includes(Y)?14:Ve.includes(Y)?4:J&&Vl(me.id).includes(Y)?2:0;q=g.filter(me=>me.t.includes(Y)).sort((me,de)=>+de.n.includes(Y)-+me.n.includes(Y)).slice(0,10).map(me=>me.p),T=_.map(me=>[ae(me),me.v.id]).filter(([me])=>me).sort((me,de)=>de[0]-me[0]).map(me=>me[1])}else T=R.views;let ie=`${Y?"\u641C\u7D22\u7ED3\u679C":R.name} \xB7 ${T.length} \u4E2A\u89C6\u89D2`;v("#spTotal").textContent=ie,x.innerHTML=q.map(ae=>`<button type="button" data-go="${ae.id}">${n("pin")}${t(ae.name)}</button>`).join(""),x.hidden=!q.length,!T.length&&!q.length&&(x.hidden=!1,x.innerHTML='<p>\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u573A\u666F\u3002\u53EF\u8F93\u5165\u201C\u6CF3\u9986\u201D\u201C\u8774\u8776\u6865\u201D\u6216\u673A\u4F4D\u7F16\u53F7 144\u3002</p><button data-popup="clear">\u6E05\u7A7A\u641C\u7D22</button>'),b.replaceChildren(),P=0,V(),L.scrollTop=0}function I(U="",Y="",J=0){if(k=J,D=y.slice(),Y&&a[Y]){let q=a[Y],ie=q.views.length?q.views:q.near;ie.length&&D.unshift({name:(q.tag||q.name)+(q.views.length?"":"\u5468\u8FB9"),id:"site",views:ie})}R=D.find(q=>q.id===U)||D[0],w.innerHTML=D.map(q=>`<button type="button" data-id="${t(q.id)}">${t(q.name)}</button>`).join(""),A.value="",B(),S.open||S.showModal(),w.scrollLeft=0,!matchMedia("(pointer:coarse)").matches||U==="search"?A.focus():v("[data-popup=cancel]").focus()}function M(){S.open&&S.close()}let z=U=>{M(),s(U)};return S.addEventListener("click",U=>{if(U.target===S){let q=S.getBoundingClientRect();(U.clientX<q.left||U.clientX>q.right||U.clientY<q.top||U.clientY>q.bottom)&&M();return}let Y=U.target.closest("button");if(!Y)return;let J=Y.dataset;if(J.popup==="cancel"){M();return}if(J.popup==="more"){let q=P;V(),b.children[q]?.focus({preventScroll:!0}),b.children[q]?.scrollIntoView({block:"nearest"});return}if(J.view){z(+J.view);return}if(J.go){M(),r(J.go);return}J.id&&(R=D.find(q=>q.id===J.id)),A.value="",B(),J.id||A.focus()}),A.addEventListener("input",B),A.addEventListener("keydown",U=>{if(!U.isComposing){if(U.key==="Escape"){U.preventDefault(),U.stopPropagation(),M();return}U.key==="Enter"&&(T.length?z(T[0]):x.querySelector("button")?.click()),U.key==="ArrowDown"&&(U.preventDefault(),(x.querySelector("button")||b.querySelector("button"))?.focus())}}),{open:I,close:M,inside:l,blue:c,el:S}}var ho=[[137,"\u5609\u56FE",[-163.812,213.072,1.085],[-167.658,215.685,1.099],[-.8271,.5621]],[421,"\u5FB7\u624D\u9986",[-235.247,343.123,.199],[-238.151,344.692,.217],[-.8797,.4754]],[449,"\u5F00\u7269\u9986",[-135.256,462.832,.81],[-138.556,462.798,.81],[-.99995,-.0104]],[465,"\u667A\u4FE1\u9986",[-145.076,332.326,.267],[-142.372,330.435,.266],[.8196,-.573]],[499,"\u5B81\u8FDC\u9986",[-276.791,485.868,.587],[-279.616,487.573,.595],[-.8561,.5168]],[502,"\u81F4\u81FB\u697C",[-343.21,388.883,.267],[-346.022,390.609,.273],[-.8523,.523]],[330,"\u83DC\u9E1F\u9A7F\u7AD9",[491.6836,311.159,.1399],[491.9763,307.872,.1599],[.088683,-.99606]],[317,"\u53CB\u56ED\u9752\u5E74\u4E2D\u5FC3",[395.1548,145.2593,.1799],[397.9243,143.465,.1799],[.83925,-.543746]],[322,"\u53CB\u56ED9\u201310\u53F7\u697C",[426.7289,223.2807,.1799],[429.9659,222.639,.1799],[.980913,-.194448]],[344,"\u897F\u5317\u98CE\u5473\u9910\u5385",[275.4837,312.2963,.301],[275.1292,315.5772,.564],[-.10742,.994214]],[261,"\u590F\u83FD\u82D1\u5317\u95E8",[660.6792,-153.806,.082],[658.8568,-156.5572,.196],[-.552228,-.833693]],[348,"\u68A6\u60F3\u5609\u56ED",[329.7907,197.1996,.1455],[331.5011,200.0217,.165],[.518309,.855194]],[253,"\u670B\u56ED7\u53F7\u697C",[606.4652,-167.076,.1621],[608.2876,-164.3248,.2109],[.552228,.833693]],[170,"\u901A\u8FBE\u9986\u897F\u95E8",[-50.7229,433.7575,.3081],[-48.0382,431.8386,.2981],[.813549,-.581496]],[85,"\u827A\u5609\u697C\u5357\u95E8",[245.6134,-126.6451,.186],[247.4778,-123.9222,.208],[.564967,.825113]],[82,"\u827A\u5609\u697C\u5317\u95E8",[322.9419,-85.4484,.1851],[321.0775,-88.1712,.208],[-.564967,-.825113]],[123,"\u590D\u697C\u897F\u95E8",[132.4878,121.3919,.082],[135.1708,119.4705,.2],[.813018,-.582239]],[135,"\u534E\u697C\u95E8\u5385",[252.0784,90.3506,.082],[253.9754,93.051,.1831],[.574824,.818277]],[69,"\u4F53\u80B2\u4E2D\u5FC3\u4E8C\u5C42",[163.0274,587.7388,6.2229],[163.1455,591.0367,6.2839],[.035771,.99936]],[273,"\u8D5B\u8247\u8247\u5E93",[-545.886,245.827,.228],[-542.586,245.827,.2329],[1,0]]],Su=[["\u6821\u56ED\u6F2B\u6B65",[[17,"\u5357\u95E8\u6821\u540D\u77F3"],[20,"\u5609\u56ED\u5E7F\u573A"],[29,"\u6797\u95F4\u7816\u5ECA"],[26,"\u8774\u8776\u6865"],[22,"\u680B\u6881\u8DEF"],[27,"\u87E0\u9F99\u5E7F\u573A"],[414,"\u4EF0\u671B\u661F\u7A7A"],[412,"\u901A\u8FBE\u82B1\u56ED"],[235,"\u827A\u5609\u4E1C\u5ECA"],[394,"\u540C\u8015\u5C0F\u56ED"]]],["\u697C\u5B87\u5165\u53E3",ho.map(([i,e])=>[i,e])],["\u8D70\u697C\u68AF",[[901,"\u5609\u56FE\u6298\u8FD4\u697C\u68AF"],[902,"\u590D\u697C\u87BA\u65CB\u697C\u68AF"],[903,"\u5FB7\u624D\u9986\u76F4\u68AF"],[904,"\u4F53\u80B2\u4E2D\u5FC3\u5916\u9636"]]],["\u5BA4\u5185\u63A8\u7ED8",[[138,"\u5609\u56FE\u5171\u4EAB\u5927\u5385"],[144,"\u9AD8\u5C42\u9605\u89C8\u533A"],[202,"\u6CF3\u9986\u6807\u51C6\u6C60"],[347,"\u897F\u5317\u98CE\u5473\u9910\u5385"],[426,"\u5FB7\u624D\u9986\u95E8\u5385"],[451,"\u5F00\u7269\u9986\u4E2D\u5EAD"],[466,"\u667A\u4FE1\u9986\u95E8\u5385"],[482,"\u5B81\u8FDC\u9986\u8F66\u5C55"],[493,"\u7A97\u524D\u7684\u94A2\u7434"],[506,"\u81F4\u81FB\u697C\u95E8\u5385"],[510,"\u5B9E\u8BAD\u5927\u5385"],[515,"\u6FC0\u5149\u5207\u5272\u673A\u623F"]]]],yu=new Map([[901,["0",[-176.9639,232.1004,1.095],[-.827081,.562083],!0,"\u6CBF\u697C\u68AF\u76F4\u884C\uFF0C\u5230\u5E73\u53F0\u540E\u5411\u53F3\u6298\u8FD4\u3002"]],[902,["13",[141.252844,116.1808,.1831],[-.81398,.580893],!0,"\u5411\u524D\u7EA6\u56DB\u7C73\uFF0C\u6CBF\u5185\u5708\u6301\u7EED\u5411\u5DE6\u8F6C\u3002"]],[903,["25",[-238.626,344.136,.217],[-.879748,.47544],!0,"\u6CBF\u76F4\u68AF\u5411\u524D\u8D70\uFF0C25 \u7EA7\u540E\u5230\u8FBE\u4E0A\u5C42\u5E73\u53F0\u3002"]],[904,["34",[178.478,552.078,.138],[-.213,.977],!1,"\u6CBF\u5F69\u7ED8\u53F0\u9636\u76F4\u884C\uFF0C\u5230\u4E0A\u5C42\u5E73\u53F0\u540E\u5411\u5DE6\u8F6C\u3002"]]]),Hl=new Map(Su.flatMap(([,i])=>i)),_u=([i,e,t])=>({x:i,y:e,z:t}),Mu=i=>Math.max(-.46,Math.min(.45,i));function bu({panel:i,V:e,P:t,insideSet:n,H:s,ic:r,engine:a,active:o,snapshot:l,prepare:c,accept:u,restore:m,focusCanvas:d,notify:h,announce:p}){let y=i.querySelector("#spTrails"),f=i.querySelector("#spStops"),g=i.querySelector("#spPace"),_=i.querySelector("#spDoor"),S,v=0,A=-1,w=null,x=!1,b=0,O=y.querySelector("#spTrailTabs");function L(M){for(let z of O.children)z.setAttribute("aria-pressed",String(z.dataset.sectionId===M));for(let z of f.children)z.hidden=M!=="all"&&M!==z.dataset.section;i.querySelector("#spTrailBody").scrollTop=0}O.addEventListener("click",M=>{let z=M.target.closest("[data-section-id]");z&&L(z.dataset.sectionId)});function T(){f.children.length||(f.innerHTML=Su.map(([M,z],U)=>`<section data-section="${U}"><h3>${M}</h3><div class="sp-start-grid">${z.map(([Y,J])=>`<button type="button" data-start="${Y}"><img src="\u5BFC\u89C8\u8D44\u6E90/walk/${String(Y).padStart(3,"0")}.jpg" alt="" loading="lazy" decoding="async"><span>${s(J)}</span></button>`).join("")}</div></section>`).join(""));for(let M of f.querySelectorAll("[data-start]"))+M.dataset.start===b&&a().mode.grounded?M.setAttribute("aria-current","location"):M.removeAttribute("aria-current");L("all"),y.showModal(),i.querySelector("#spTrailBody").scrollTop=0}function R(M,z,U=!1){let[Y,,J,q,[ie,ae]]=M,[me,de,Ce]=z?q:J,Ve=U?1.32:0,Ie=z||U?1:-1,Fe=z&&Y===123?"\u6CBF\u82B1\u575B\u53F3\u4FA7\u7ED5\u884C\uFF0C\u53EF\u4EE5\u8D70\u5230\u87BA\u65CB\u697C\u68AF\u3002":null;return{id:U?Y:0,key:e[Y].site,inside:z,hint:Fe,raised:Ce>2.65,radius:.72,eye:{x:me-ie*Ve,y:de-ae*Ve,z:Ce+Wn},az:Math.atan2(-ie*Ie,ae*Ie),tilt:U?-.109:-.018}}function D(M){if(yu.has(M)){let[ae,[me,de,Ce],[Ve,Ie],Fe,Ze]=yu.get(M);return{id:0,stop:M,key:ae,inside:Fe,eye:{x:me,y:de,z:Ce+Wn},hint:Ze,az:Math.atan2(-Ve,Ie),tilt:M===902?.035:-.151,radius:0}}let z=ho.find(ae=>ae[0]===M);if(z)return R(z,!1,!0);let U=e[M];if(!U)return null;let[Y,J,q]=U.direction||U.dir,ie=M===17?{x:-160.754,y:-241.308,z:1.786}:_u(U.eye);return{id:M,key:U.site,eye:ie,inside:n.has(M),az:M===17?Math.atan2(-13.704,11.808):Math.atan2(-Y,J),tilt:M===17?-.02:Mu(Math.asin(-Math.min(1,Math.max(-1,q))))}}function P(M){let{eye:z,mode:U,cursor:Y,chosen:J,current:q}=M,ie=U.inside;if(ie||!Y.ortho&&z[2]>-3.7&&(z[2]<7||U.walk&&z[2]<116))return{id:q,eye:_u(z),key:U.key,az:Y.az,tilt:Mu(Y.tilt),inside:ie,era:U.era,radius:z[2]<7?4:10};if(!J||J==="overview")return D(17);let ae=ho.find(([Fe])=>e[Fe].site===J)?.[0]||[...Hl.keys()].find(Fe=>e[Fe]?.site===J&&!n.has(Fe)),me=t[J]?.views?.find(Fe=>!n.has(+Fe)&&e[Fe].eye[2]<4.2&&e[Fe].eye[2]>1);if(ae||me)return D(ae||+me);let[de,Ce,Ve]=t[J].xy,Ie=Math.min(55,Math.max(12,Ve*1.5));return{id:0,key:J,eye:{x:de+Ie*Math.sin(Y.az),y:Ce-Ie*Math.cos(Y.az),z:1.75},inside:!1,az:Y.az,tilt:-.11}}async function k(M,z=!1){if(!M||!o())return;let U=l();c();let Y=++v,J=()=>v===Y&&o(),q=setTimeout(()=>{J()&&h("\u6B63\u5728\u68C0\u67E5\u5730\u9762\u548C\u901A\u884C\u7A7A\u95F4\u2026",5e3)},430),ie;try{ie=await a().pedestrian(M,J)}catch(ae){console.warn("\u6B65\u884C\u8D77\u70B9",ae),ie="error"}finally{clearTimeout(q)}if(!(ie==="cancel"||!J())){if(ie!=="ok"){h(ie==="blocked"?"\u8FD9\u91CC\u6CA1\u6709\u5408\u9002\u7684\u843D\u811A\u70B9\u3002\u6309 R \u6362\u8D77\u70B9\uFF0C\u6216\u5728\u56FE\u5C42\u4E2D\u9009\u62E9\u300C\u9009\u70B9\u6B65\u884C\u300D\u3002":"\u6B65\u884C\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u5BFC\u89C8\u8D44\u6E90\u3002",4800),d();return}if(U.mode.grounded||(S=U),M.restore){let{cursor:ae,options:me}=M,Ce=a().eyeOf().z-M.eye.z;a().style({...me,hover:"",key:M.key,walk:!0,grounded:!0}),a().fly({...ae,z:ae.z+Ce},!0)}b=z?M.stop||M.id:0,u(M),M.hint&&h(M.hint,4100),p("\u5F00\u59CB\u6B65\u884C\uFF0C"+(Hl.get(M.stop||M.id)||t[M.key]?.name||"\u5F53\u524D\u4F4D\u7F6E")+"\u3002\u6309 G \u8FD4\u56DE\uFF0C\u6309 R \u6362\u8D77\u70B9\u3002")}}function V(){++v;let M=S;S=null,b=0,m(M)}function B(M,z){if(!M.grounded)return;let U=Math.floor(a().trail.meters);A!==U&&(A=U,g.textContent=U<1e3?U+" \u7C73":(U/1e3).toFixed(2)+" \u516C\u91CC");let Y=null;for(let J of ho){let[,,q,ie,[ae,me]]=J,[de,Ce,Ve]=M.inside?ie:q,Ie=z.x-de,Fe=z.y-Ce;if(!(Math.abs(z.z-Wn-Ve)>.55||Math.abs(Ie*ae+Fe*me)>1.8||Math.abs(Ie*me-Fe*ae)>1.5)){Y=J;break}}if(!(Y===w&&M.inside===x)&&(x=M.inside,w=Y,_.hidden=!w,w)){let J=M.inside?"\u56DE\u5230\u5BA4\u5916":"\u8FDB\u5165"+w[1];_.innerHTML=s(J)+r("right"),_.title=J+"\uFF08\u56DE\u8F66\u5207\u6362\u4F4D\u7F6E\uFF09",_.setAttribute("aria-label",J)}}function I(M){return k(D(M),!0)}return{choose:T,start:I,land:k,exit:V,update:B,dialog:y,has:M=>Hl.has(M)||!!e[M],toggle(){if(a().mode.grounded)return V();let M=l(),z=P(M);return k(z,!!z.id&&!M.mode.inside&&(M.cursor.ortho||M.eye[2]>=7))},door(){return!w||!a().mode.grounded?!1:(k(R(w,!a().mode.inside)),!0)},get anchor(){return a()?.mode.grounded?b:0},forget(){++v,S=null,b=0},cancel(){++v}}}function wu(i,{D:e,H:t,ic:n}){let s=new Map;for(let l of Object.values(e.places)){let c=l.reg?l.group:"\u5E7F\u573A\u3001\u6CB3\u9053\u4E0E\u6821\u56ED\u666F\u89C2";s.has(c)||s.set(c,[]),s.get(c).push(l)}let r=[...s].map(([l,c])=>`<optgroup label="${t(l)}">${c.filter(u=>u.id!=="overview").map(u=>`<option value="${t(u.id)}">${t(u.name)}</option>`).join("")}</optgroup>`).join(""),a=(l,c,u,m="")=>`<button type="button" data-cmd="${l}" title="${u}" aria-label="${u}" ${m}>${n(c)}</button>`,o=(l,c,u=!1)=>`<label class="sp-check"><input type="checkbox" data-opt="${l}"${u?" checked":""}><span>${c}</span></label>`;return i.innerHTML=`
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
        ${[["up",0,1,"\u524D\u8FDB"],["left",-1,0,"\u5DE6\u79FB"],["right",1,0,"\u53F3\u79FB"],["down",0,-1,"\u540E\u9000"]].map(([l,c,u,m])=>`<button type="button" data-heading="${c},${u}" aria-label="${m}">${n(l)}</button>`).join("")}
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
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">\u7CBE\u7EC6\u67E5\u770B</h2>${a("dismiss","x","\u5173\u95ED\u63D0\u793A")}</div><div id="spMessage"></div></dialog>`,a}function Tu(i,e){let{ic:t,H:n,note:s,engine:r,active:a,notify:o,info:l,focusCanvas:c,view:u}=e,m=location.hostname==="127.0.0.1"&&location.protocol==="http:",d=i.querySelector("#spPolish"),h=i.querySelector("#spRender"),p=i.querySelector('[data-cmd="refine"]'),y=0,f=!1,g=!1,_="",S="",v=0,A=!1,w=()=>g||!h.hidden,x={"Content-Type":"application/json","X-Jiading-Viewer":"1"},b=async(I,M={})=>{let z=await fetch("frame/"+I,{method:"POST",cache:"no-store",headers:x,body:JSON.stringify(M)}),U=await z.json();if(!z.ok)throw Error(U.message||"\u8FDE\u63A5\u5931\u8D25");return U};async function O(){if(m){try{f=(await b("alive")).ready===!0}catch{f=!1}L()}}function L(){p.setAttribute("aria-pressed",String(!d.hidden)),i.classList.toggle("sp-detail",!d.hidden),i.classList.toggle("sp-rendering",g)}function T(){!m||A||(A=!0,O(),setInterval(O,13e3),b("recall").then(({camera:I})=>{I&&e.remember(I)}).catch(()=>{}),window.addEventListener("pagehide",()=>{f&&fetch("frame/bye",{method:"POST",headers:x,body:"{}",keepalive:!0}).catch(()=>{})}))}function R(){!g&&h.hidden||(++y,_&&g&&f&&b("cancel",{id:_}).catch(()=>{}),_="",g=!1,S="",d.style.opacity="1",d.hidden=!0,d.removeAttribute("src"),h.hidden=!0,h.replaceChildren(),L())}function D(I){g&&((h.hidden||!h.querySelector("[data-note]"))&&(h.innerHTML='<span role="status" data-note></span><button type="button" data-r="cancel">\u53D6\u6D88</button>'),h.querySelector("[data-note]").textContent=I,h.hidden=!1)}function P(){m?l("\u672C\u673A\u6E32\u67D3\u6682\u4E0D\u53EF\u7528","<p>\u6CA1\u6709\u8FDE\u4E0A\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u6E32\u67D3\u8FDB\u7A0B\u3002\u8BF7\u4ECE\u9879\u76EE\u76EE\u5F55\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong> \u91CD\u65B0\u6253\u5F00\u3002\u5F53\u524D\u9875\u9762\u4ECD\u53EF\u8FDB\u884C\u5B9E\u65F6\u89C2\u5BDF\u3002</p>"):l("\u5728\u4EFB\u610F\u89D2\u5EA6\u7CBE\u7EC6\u67E5\u770B",`<p>\u8BF7\u5728\u9879\u76EE\u6587\u4EF6\u5939\u4E2D\u53CC\u51FB <strong>\u6253\u5F00\u4E09\u7EF4\u6821\u56ED.cmd</strong>\u3002\u7528\u5B83\u6253\u5F00\u7684\u6C99\u76D8\u53EF\u8C03\u7528\u540C\u76EE\u5F55\u7684 Blender\uFF0C\u6309\u4F60\u9009\u62E9\u7684\u89D2\u5EA6\u91CD\u65B0\u8BA1\u7B97\u5149\u7167\u3001\u53CD\u5C04\u548C\u7EC6\u5C0F\u6784\u4EF6\u3002</p><p>\u76F4\u63A5\u6253\u5F00 HTML \u4E5F\u80FD\u81EA\u7531\u7F29\u653E\u3001\u8FDB\u5165\u5BA4\u5185\u548C\u5256\u5207\u3002\u56FE\u96C6\u91CC\u53EF\u67E5\u770B\u9884\u5148\u7B97\u597D\u7684\u5149\u5F71\u3002</p><a href="#gallery" class="action">\u67E5\u770B\u56FE\u96C6 ${t("right")}</a>`)}let k=I=>new Promise(M=>setTimeout(M,I));async function V(){if(w()){R();return}if(m&&!f&&await O(),!f){P();return}let I=r().mode;if(I.cut<90||I.isolate||I.clay){l("\u5148\u56DE\u5230\u5B8C\u6574\u573A\u666F",'<p>\u6C34\u5E73\u5256\u5207\u3001\u5355\u72EC\u663E\u793A\u548C\u767D\u6A21\u9002\u7528\u4E8E\u5B9E\u65F6\u68C0\u67E5\u3002\u8BF7\u5148\u5173\u95ED\u8FD9\u4E9B\u9009\u9879\uFF0C\u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5207\u56DE\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97\u5149\u5F71\u3002</p><button class="action" type="button" data-r="normal">\u6062\u590D\u5B8C\u6574\u573A\u666F\u5E76\u8BA1\u7B97</button>');return}let M=++y;g=!0,v=performance.now(),L();try{if(await r().idle(),M!==y||!a())return;let z=r().frame();z.view=u(),D("\u6B63\u5728\u51C6\u5907\u672C\u673A\u7CBE\u7EC6\u67E5\u770B\u2026");let U=await b("make",z);if(M!==y){b("cancel",{id:U.id}).catch(()=>{});return}_=U.id;for(let Y=0;Y<1200&&M===y;Y++){if(await k(Y<20?370:760),M!==y)return;let J=await b("state",{id:_});if(M!==y)return;if(J.phase==="failed")throw Error(J.message||"Blender \u8BA1\u7B97\u672A\u5B8C\u6210");if(J.phase==="canceled"){R();return}if(J.phase==="done"){if(S="frame/result/"+_+".jpg",d.src=S,await d.decode(),M!==y)return;g=!1,d.hidden=!1,L();let ie=((performance.now()-v)/1e3).toFixed(1);h.innerHTML=`<span role="status">\u7CBE\u7EC6\u5149\u5F71 \xB7 ${ie} \u79D2</span><button type="button" data-r="compare">\u6309\u4F4F\u5BF9\u6BD4</button><a href="${S}" download="\u5609\u5B9A\u6821\u533A-\u5F53\u524D\u89C6\u89D2.jpg">${t("download")}\u4FDD\u5B58</a><button type="button" data-r="cancel" aria-label="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8" title="\u56DE\u5230\u5B9E\u65F6\u6C99\u76D8">${t("x")}</button>`;return}let q=Math.floor((performance.now()-v)/1e3);D(`${J.phase==="rendering"?"\u6B63\u5728\u8BA1\u7B97\u5149\u5F71":"\u6B63\u5728\u8F7D\u5165 Blender \u573A\u666F"} \xB7 ${q} \u79D2`)}if(M===y)throw Error("\u7B49\u5F85\u65F6\u95F4\u8FC7\u957F\uFF0C\u8BF7\u91CD\u8BD5\u3002")}catch(z){if(M!==y)return;R(),l("\u65E0\u6CD5\u5B8C\u6210\u672C\u6B21\u7CBE\u7EC6\u67E5\u770B",`<p>${n(z.message)}</p><p>\u5F53\u524D\u5B9E\u65F6\u89C6\u89D2\u5DF2\u4FDD\u7559\uFF0C\u53EF\u4EE5\u8C03\u6574\u89D2\u5EA6\u540E\u91CD\u8BD5\u3002</p>`)}}function B(I){!S||g||(d.style.opacity=I?"0":"1")}i.addEventListener("click",I=>{let M=I.target.closest("button")?.dataset.r;M==="cancel"&&(R(),c()),M==="normal"&&(s.close(),r().style({isolate:!1,cut:165,clay:!1}),e.onChange(),V())}),h.addEventListener("pointerdown",I=>{let M=I.target.closest('[data-r="compare"]');M&&(M.setPointerCapture(I.pointerId),B(!0))});for(let I of["lostpointercapture","pointerup","pointercancel"])h.addEventListener(I,()=>B(!1),!0);window.addEventListener("blur",()=>B(!1));for(let I of["keydown","keyup"])h.addEventListener(I,M=>{!M.target.closest('[data-r="compare"]')||![" ","Enter"].includes(M.key)||(M.preventDefault(),B(I==="keydown"))});return{connect:T,open:V,showing:w,sync:L,discard:R,idle(){},host:m,async remember(I){if(m)return await b("bookmark",I)}}}var O0=i=>i*Math.PI/180,B0=(i=0,e=0,t=0)=>new K(i,e,t),Au="Jiading.inspection.angle.2";var Vi=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),Eu=i=>String(i).padStart(3,"0"),cr=i=>i.toFixed(1).replace(/\.0$/,""),Wl=i=>i<.01?cr(i*1e3)+" \u6BEB\u7C73":i<1?cr(i*100)+" \u5398\u7C73":i.toFixed(2)+" \u7C73";window.JIADING_space=i=>{let{D:e,H:t,ic:n,photoURL:s,chooseWhere:r,openImage:a,announce:o,limit:l,local:c,mobile:u,short:m}=i,d=document.querySelector("#spacePage"),h=e.places,p=e.views,y=Object.values(h),f=H=>d.querySelector(H),g=H=>f('[data-cmd="'+H+'"]'),_=wu(d,i),S=g("dof").querySelector(".ic"),v=f("#spScene"),A=f("#spPlace"),w=f("#spInfo"),x=f("#spStatus"),b=f("#spNames"),O=f("#spHint"),L=f("#spHelp"),T=f("#spSettings"),R=f("#spNote"),D=f("#spProgress"),P=f("#spPlane"),k=f("#spRoof"),V=f("#spTape"),B=f("#spNorth .ic"),I=vu(d,e,t,n,_e,he),M,z,U=0,Y="",J=0,q=!1,ie=!1,ae="",me=null,de=[],Ce,Ve,Ie="",Fe=null,Ze=()=>!!document.querySelector("dialog[open]"),Oe=()=>q&&M&&!Ze(),je=()=>v.focus({preventScroll:!0}),_t=I.inside,ct=xu(v,{local:c,limit:l,tip:O,P:h,isActive:Oe,engine:()=>M,choose:H=>h[H]&&(M.mode.walk||M.mode.inside||M.cursor.d<43?E(H):he(H)),place:he,home:Me,focus:ce,special:j,door:()=>Ye.door(),hover:()=>!ae&&!pt.showing()&&!d.classList.contains("sp-clean"),contact(){T.hidden||G(!1),ct.resetHover(),$()}}),pt=Tu(d,{ic:n,H:t,note:R,engine:()=>M,active:()=>q,notify:at,info:ht,focusCanvas:je,view:()=>J,onChange:ve,remember(H){Fe||(Fe=H),ve()}}),Ye=bu({panel:d,V:p,P:h,insideSet:_t,H:t,ic:n,engine:()=>M,active:Oe,focusCanvas:je,notify:at,announce:o,snapshot:()=>({...M.frame(),chosen:Y,current:J,cardHidden:w.hidden}),prepare:F,accept(H){Y=h[H.key]?H.key:"overview",J=+H.id||0,$(),Ee(),xe(),ve()},restore(H){if(!H){Me();return}F(),Y=H.chosen,J=H.current,M.style({...H.mode,hover:""}),M.fly(H.cursor,!0),xe(),ze(),H.cardHidden&&Ee(),ve(),je(),o("\u5DF2\u8FD4\u56DE\u6B65\u884C\u524D\u89C6\u89D2")}});function Rt(){ct.reset(),G(!1),Z(),$(),pt.discard(),Ye.cancel(),Ye.choose()}let wt=new Map;b.innerHTML=y.filter(H=>H.id!=="overview"&&H.tag).map(H=>`<button type="button" class="sp-label" data-place="${t(H.id)}" aria-label="${t(H.tag)}\uFF0C\u5B9A\u4F4D${t(H.name)}" tabindex="-1">${t(H.tag||m(H))}</button>`).join("");for(let H of b.children)wt.set(H.dataset.place,H);let Lt=[...wt].sort(([H],[re])=>h[H].level-h[re].level);function $(){clearTimeout(Ce),f("#spToast").hidden=!0}function at(H,re=2580){$();let pe=f("#spToast");pe.textContent=H,pe.hidden=!1,Ce=setTimeout($,re)}function ht(H,re){f("#spNoteTitle").textContent=H,f("#spMessage").innerHTML=re,R.open||R.showModal()}function vt(H,re,pe,ke){clearTimeout(Ve),H>0?Ve=setTimeout(()=>{q&&(D.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F",D.hidden=!1)},255):(D.hidden=!0,ke&&at("\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u201C\u5BFC\u89C8\u8D44\u6E90\u201D\u6587\u4EF6\u5939\u3002",4800))}function be(H,re,pe,ke,tt,He){let nt=2*Math.tan(O0(H.fov)*.5)*H.d/tt,rt=Math.atan2(Math.sin(H.az),Math.cos(H.az)*Math.sin(H.tilt))*180/Math.PI;Vi(g("top"),H.tilt>1.43),Vi(g("orbit"),!pe.walk),Vi(g("walk"),pe.walk&&!pe.grounded),Vi(g("foot"),pe.grounded),Ye.update(pe,He.eye),B.style.transform=`rotate(${rt}deg)`;let Mt=[5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3,2e3].filter(X=>X/nt<Math.min(116,ke*.23)).at(-1)||5e-5,ai=f("#spBar");ai.textContent=Mt<1?Wl(Mt):Mt+" \u7C73",ai.style.width=Mt/nt+"px";let gn=[pe.walk,pe.grounded,pe.inside,H.d<66,ke<1060].join("/");if(Ie!==gn&&(Ie=gn,d.classList.toggle("sp-onfoot",pe.grounded),f(".sp-touch").textContent=pe.grounded?"\u5DE6\u624B\u79FB\u52A8\u3000\u53F3\u624B\u8F6C\u5934":"\u5355\u6307\u8F6C\u52A8\u3000\u53CC\u6307\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",f(".sp-desk").textContent=pe.grounded?"WASD \u6B65\u884C\u3000Shift \u52A0\u901F\u3000G \u8FD4\u56DE":pe.walk?"WASD \u79FB\u52A8\u3000Q / E \u5347\u964D\u3000C \u6162\u79FB":ke<1060?"\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u53F3\u952E\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1",d.classList.toggle("sp-closeup",pe.walk||pe.inside||H.d<66)),ae&&W(re,ke,tt),b.hidden=!pe.names||pe.inside||H.d<46||pe.walk||pe.isolate||pe.cut<90||H.tilt<.233,b.hidden)return;let Un=[],xn=ke<753,Ss=xn?110:70;w.hidden||Un.push([0,tt-w.offsetHeight-(xn?110:72),w.offsetWidth+42,tt]),T.hidden||Un.push([ke-T.offsetWidth-42,0,ke,tt]);let bs=Math.max(xn?7:11,Math.min(24,Math.round(ke*tt/46700))),ws=0,C=(X,ne)=>{let Q=h[X],te=pe.key===X;if(!te&&(ws>=bs||!Q.tag||Q.level>Math.min(3.5,Math.max(xn?1.13:.73,2300/H.d*(xn?.96:1.165))))){ne.hidden=!0;return}let[Te,Le,we]=Q.xy,Ae=B0(Te,Le,Math.max(2.4,we+2.5)).project(re);if(Math.abs(Ae.z)>1||Math.abs(Ae.x)>1||Math.abs(Ae.y)>1){ne.hidden=!0;return}let Ne=.5*ke*(Ae.x+1),We=.5*tt*(1-Ae.y)-17,it=Math.max(28,ne.textContent.length*(xn?6.1:7.1)+13),Re=[Ne-it,We-18,Ne+it,We+21];if(Re[0]<6||Re[2]>ke-9||Re[1]<Ss||Re[3]>tt-(xn?92:68)||Re[2]>ke-69&&Re[3]>tt/2-163&&Re[1]<tt/2+164||Un.some(Ke=>!(Ke[0]>Re[2]+7||Ke[2]+7<Re[0]||Ke[1]>Re[3]+5||Ke[3]+5<Re[1]))){ne.hidden=!0;return}ws++,Un.push(Re),ne.style.left=Ne+"px",ne.style.top=We+"px",ne.classList.toggle("selected",te),ne.hidden=!1};wt.has(pe.key)&&C(pe.key,wt.get(pe.key));for(let[X,ne]of Lt)X!==pe.key&&C(X,ne)}let Tt={323:394,394:323,324:391,391:324,499:500,500:499};function De(){let H=Tt[J];if(!H)return;let re=H===499||H===500,pe=H===323||H===324||H===500;pt.discard(),Z(),J=H,M.style({era:pe?re?185:323:0,hover:""}),xe(),ze(),ve();let ke=g("year");if(ke&&ke.focus({preventScroll:!0}),re)return at(pe?"\u5DF2\u5207\u6362\u5230 I \u2665 AUTO \u65E7\u5B57\u724C":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684 I \u2665 CAEE \u5B57\u724C");at(pe?"\u5DF2\u5207\u6362\u5230 2025 \u5E74\u62A5\u9053\u4E2D\u7684\u82B1\u56ED":"\u5DF2\u5207\u6362\u5230 2026 \u5E74 5 \u6708\u7684\u79CD\u690D\u6D3B\u52A8")}function ze(){let H=h[Y],re=p[J];if(A.value=H?Y:"overview",w.hidden=M.mode.grounded||!re&&(!H||Y==="overview"),d.classList.toggle("sp-active",!w.hidden),d.classList.toggle("sp-angle",!!re),w.hidden){w.replaceChildren();return}let pe=H?.views?.length?H.views:H?.near||[],ke=pe.find(bs=>_t.has(bs)),tt=re?.id||pe[0],He={38:"\u79CB\u8C37\u82D1\u4FEE\u7F2E\u524D",100:"2021 \u5E74\u4E34\u65F6\u5E03\u7F6E",223:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",224:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",225:"\u8BD5\u9A8C\u7EBF\u5386\u53F2\u793A\u610F",501:"\u6309\u7AE3\u5DE5\u7167\u7247\u53D6\u666F",502:"\u6309\u53C2\u89C2\u7167\u7247\u53D6\u666F",510:"\u5B9E\u8BAD\u5927\u5385\u63A8\u7ED8",514:"\u8BFE\u7A0B\u573A\u666F\u793A\u610F",515:"\u8BBE\u5907\u4F4D\u7F6E\u793A\u610F",185:"\u65E7\u5B57\u724C",479:"2021 \u5E74\u7167\u7247",480:"2017 \u5E74\u7167\u7247",482:"2023 \u5E74\u8F66\u5C55\u793A\u610F",499:"2026 \u5E74 5 \u6708",500:"\u65E7\u5B57\u724C\u540C\u4F4D\u63A8\u7ED8",323:"2025 \u82B1\u56ED",324:"2025 \u82B1\u56ED",390:"2026 \u5E74 5 \u6708",391:"2026 \u5E74 5 \u6708",392:"2026 \u5E74 5 \u6708",393:"2026 \u5E74 5 \u6708",394:"2026 \u5E74 5 \u6708",395:"2026 \u5E74 5 \u6708"},nt=re?Eu(re.id)+"  \xB7  "+(He[J]||(_t.has(J)?"\u5BA4\u5185\u793A\u610F":"\u4E09\u7EF4\u89C6\u89D2")):H.reg?`${t(H.group)}${H.floor?"\u3000"+H.floor+" \u5C42":""}`:"\u6821\u56ED\u666F\u89C2",rt=tt?`<button class="sp-pic" data-sp-photo="${tt}" aria-label="\u67E5\u770B${t(p[tt].title)}\u7684\u6E32\u67D3\u56FE"><img src="${Gl(tt)}" alt="">${n("expand")}</button>`:"",ai=`<button data-cmd="angles">${(H?.views.length||0)>1?"\u66F4\u591A\u89C6\u89D2":"\u5468\u8FB9\u89C6\u89D2"} ${n("right")}</button>`,gn=re?`<button data-cmd="outside">${Y==="overview"?"\u5168\u6821\u9E1F\u77B0":"\u5730\u70B9\u5168\u8C8C"}</button>`:ke?`<button data-go-view="${ke}">\u8FDB\u5165\u5BA4\u5185</button>`:"",xn=J===499||J===500?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u9662\u540D\u4E0E\u8349\u576A\u5B57\u724C">\u5207\u6362\u81F3 ${J===499?"AUTO":"CAEE"}</button>`:Tt[J]?`<button data-cmd="year" title="\u4FDD\u7559\u5F53\u524D\u89D2\u5EA6\uFF0C\u5207\u6362\u79CD\u690D\u573A\u666F">\u5207\u6362\u81F3 ${J<390?"2026":"2025"}</button>`:Y==="26"&&[185,479,480,484].includes(J)?'<button data-go-view="499">\u5B57\u724C\u5BF9\u7167</button>':Y==="farm"?'<button data-go-view="394">\u79CD\u690D\u5BF9\u7167</button>':gn,Ss='<button data-cmd="map">\u5730\u56FE\u8D44\u6599</button>';w.innerHTML=`${rt}<div class="sp-info-body"><span>${nt}</span><h2>${t(re?.title||H.name)}</h2><div class="sp-jumps">${xn}${tt?ai:""}${!re||!xn?Ss:""}</div></div>${_("deselect","x","\u6536\u8D77\u5730\u70B9\u4FE1\u606F")}`}function F(){ct.reset(),G(!1),Z(),$(),d.classList.contains("sp-clean")&&ye(!1),pt.discard()}function E(H){Y=H,J=0,M.style({key:H,hover:""}),ze(),ve(),xe(),o("\u5DF2\u9009\u4E2D "+h[H].name)}let ee=()=>Ye.anchor?"w"+Ye.anchor:J?"v"+J:Y&&Y!=="overview"?Y:"";function xe(){let H=ee(),re="#space"+(H?"/"+H:"");location.hash!==re&&history.replaceState(null,"",re)}function he(H,re=!1,pe=!0){M&&(h[H]||(H="overview"),F(),Y=H,J=0,M.locate(H==="overview"?"":H,h[H],re),xe(),ze(),ve(),pe&&je(),o(H==="overview"?"\u4E09\u7EF4\u5168\u6821\u9E1F\u77B0":"\u5DF2\u5B9A\u4F4D "+h[H].name))}function _e(H,re=!0){let pe=p[H];if(!pe||!M)return;F(),J=+H,Y=pe.site;let ke=_t.has(J),tt=I.blue.has(J);M.shoot(pe,ke,!0),M.style({night:tt,clay:!1}),xe(),ze(),ve(),re&&je(),o(Eu(H)+" "+pe.title+(ke?"\u3002\u5BA4\u5185\u793A\u610F\uFF0C\u62D6\u52A8\u53EF\u8F6C\u5934":""))}function Me(){M.style({city:!1,tint:!1,train:!1,trees:!0,sunAz:-103,sunEl:37.79,lowEl:12.3}),he("overview")}function ce(H,re){let pe=M.focus(H,re);if(!pe){at("\u8BF7\u53CC\u51FB\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762");return}!M.mode.grounded&&h[pe.key]&&Y!==pe.key&&E(pe.key),ve()}function le(H="top"){M&&($(),G(!1),ct.reset(),I.open(H,Y==="overview"?"":Y,J))}function ve(){let H=M.mode;d.dataset.look=H.night?"night":H.clay?"clay":H.gold?"gold":"sun",f("#spLighting").hidden=H.night||H.clay,f("#spSun").value=Math.round((450-H.sunAz)%360)%360,f("#spAltitude").value=Math.round(H.gold?H.lowEl:H.sunEl),ln(),d.querySelectorAll("[data-tone]").forEach(re=>Vi(re,re.dataset.tone===d.dataset.look)),Vi(g("names"),H.names);for(let re of T.querySelectorAll("[data-opt]")){let pe=re.dataset.opt;re.checked=pe==="slice"?H.cut<90:H[pe],(pe==="isolate"||pe==="tint")&&(re.disabled=!M.valid(H.key),re.closest("label").title=re.disabled?"\u8BF7\u5148\u9009\u4E2D\u4E00\u5EA7\u697C\u5B87":"")}P.disabled=H.cut>=90,P.disabled||(P.value=H.cut),f("#spCutLevel").textContent=P.disabled?"\u672A\u5F00\u542F":cr(H.cut)+" \u7C73",k.value=Math.round(H.roof*100),f("#spRoofLevel").textContent=k.value+"%",f("#spArch").hidden=H.key!=="34",f("#spQuality").value=H.performance,f("#spLens").hidden=!H.focal,f("#spIris").value=H.strength,f("#spBlur").textContent=H.strength+"%",g("deep").disabled=!H.focal,g("dof").textContent=H.focal?"\u91CD\u65B0\u5BF9\u7126":"\u70B9\u9009\u5BF9\u7126",g("dof").prepend(S),g("open").disabled=!oe(),pt.sync()}function G(H){T.hidden=!H,g("settings").setAttribute("aria-expanded",String(!!H)),d.classList.toggle("sp-drawer",!!H),H&&(Z(),ve(),g("unsets").focus({preventScroll:!0})),M?.request()}function ue(H){if(H==="dof"&&(M.mode.clay||M.mode.cut<90)){G(!1),at("\u8BF7\u5148\u5173\u95ED\u5256\u5207\u548C\u767D\u6A21");return}G(!1),ae=H,de=[],V.hidden=!1,V.querySelector("span").textContent=H==="step"?"\u9009\u62E9\u8DEF\u9762\u6216\u5BA4\u5185\u5730\u677F\u4F5C\u4E3A\u6B65\u884C\u8D77\u70B9":H==="ground"?"\u70B9\u9009\u5730\u9762\uFF0C\u5C06\u89C6\u70B9\u653E\u5230\u4EBA\u773C\u9AD8\u5EA6":H==="dof"?"\u70B9\u9009\u4E3B\u4F53\uFF0C\u6216\u6309\u56DE\u8F66\u5BF9\u7126\u4E2D\u5FC3":"\u9009\u53D6\u7B2C\u4E00\u4E2A\u6A21\u578B\u8868\u9762\u70B9",d.classList.add("sp-picking"),pt.discard(),je(),M.request()}function N(){me&&(me=null,$())}function Z(){N(),ae="",de=[],V.hidden=!0,d.classList.remove("sp-picking")}function j(H,re){if(!ae)return!1;if(N(),M.isBusy()){let pe={w:v.clientWidth,h:v.clientHeight};return me=pe,at("\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u9009\u70B9\u3002\u6309 Esc \u53D6\u6D88\u3002",9e3),M.idle().then(()=>{me===pe&&(N(),Oe()&&pe.w===v.clientWidth&&pe.h===v.clientHeight&&j(H,re))}),!0}if(ae==="dof"){let pe=M.aperture(H,re);return pe?(Z(),ve(),at("\u7126\u5E73\u9762\u7EA6 "+(pe<10?Wl(pe):cr(pe)+" \u7C73")+" \xB7 B \u6062\u590D\u6E05\u6670",2970),!0):(at("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0)}if(ae==="step"){let pe=M.groundHit(H,re);if(!pe)return at("\u8BF7\u70B9\u9009\u5730\u9762"),!0;let{inside:ke,era:tt}=M.mode;return Z(),Ye.land({...pe,id:0,az:M.cursor.az,tilt:0,inside:ke,era:tt,surface:!0,radius:1.6}),!0}if(ae==="ground"){if(!M.ground(H,re))return at("\u8BF7\u70B9\u9009\u6A21\u578B\u8868\u9762"),!0;Z(),ve(),at("\u89C6\u9AD8 1.64 \u7C73\u3002\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0C\u6309\u4F4F C \u6162\u79FB\u3002")}else{let pe=M.hit(H,re);if(!pe)return at("\u8BF7\u70B9\u9009\u5EFA\u7B51\u3001\u5730\u9762\u6216\u6C34\u9762"),!0;de.length>=2&&(de=[]),de.push(pe.p.clone());let ke=V.querySelector("span");ke.textContent=de.length===1?"\u9009\u53D6\u7B2C\u4E8C\u70B9":`\u6A21\u578B\u76F4\u7EBF\u8DDD\u79BB \u2248 ${Wl(de[0].distanceTo(de[1]))}`,M.request()}return!0}function W(H,re,pe){let ke=de.map(nt=>nt.clone().project(H)).map(nt=>Math.abs(nt.z)<1?[(nt.x+1)*.5*re,(1-nt.y)*.5*pe]:null),tt=V.querySelector("line"),He=V.querySelectorAll("circle");tt.style.display=ke.length===2&&ke.every(Boolean)?"":"none",He.forEach((nt,rt)=>{let Mt=ke[rt];nt.style.display=Mt?"":"none",Mt&&(nt.setAttribute("cx",Mt[0]),nt.setAttribute("cy",Mt[1]),tt.setAttribute("x"+(rt+1),Mt[0]),tt.setAttribute("y"+(rt+1),Mt[1]))})}function oe(){if(pt.host)return Fe;try{return Fe||JSON.parse(localStorage.getItem(Au)||"null")}catch{return Fe}}async function fe(){let{cursor:H,mode:re}=M.frame();Fe={cursor:H,mode:re,chosen:Y,current:J},G(!1),je();try{pt.host?(await pt.remember(Fe),at("\u5DF2\u5728\u9879\u76EE\u4E2D\u8BB0\u4F4F\u89C6\u89D2\u3002\u4E0B\u6B21\u6253\u5F00\u53EF\u70B9\u300C\u4E0A\u6B21\u4FDD\u5B58\u300D\u6062\u590D\u3002")):(localStorage.setItem(Au,JSON.stringify(Fe)),at("\u5DF2\u5728\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E2D\u8BB0\u4F4F\u5F53\u524D\u89C6\u89D2\u3002"))}catch{at("\u5DF2\u5728\u672C\u9875\u8BB0\u4F4F\u89C6\u89D2\uFF0C\u5173\u95ED\u9875\u9762\u540E\u5931\u6548\u3002")}ve()}function se(){let H=oe();if(!H)return;let{cursor:re,mode:pe}=H;if(!re||!pe||["x","y","z","d","fov","az","tilt"].some(rt=>!Number.isFinite(re[rt]))||re.d<.073||re.d>13e3||Math.abs(re.x)>12e3||Math.abs(re.y)>12e3){at("\u65E0\u6CD5\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u89D2\u5EA6\u3002");return}let ke=h[H.chosen]?H.chosen:"overview",tt=p[+H.current]?+H.current:0,He={grounded:!1};for(let rt of Object.keys(M.mode))typeof pe[rt]==typeof M.mode[rt]&&(He[rt]=pe[rt]);for(let[rt,Mt]of[["sunEl",37.79],["lowEl",12.3]])(!Number.isFinite(He[rt])||He[rt]<3||He[rt]>87)&&(He[rt]=p[tt]?.sun?.[rt==="sunEl"?2:3]??Mt);let nt={};for(let rt of["x","y","z","az","tilt","d","fov"])nt[rt]=re[rt];for(let rt of["roll","sx","sy","clip"])nt[rt]=Number.isFinite(re[rt])?re[rt]:0;if(nt.ortho=re.ortho===!0,He.grounded&&He.walk&&!nt.ortho){Ye.land({id:tt,key:ke==="overview"?"":ke,inside:!!He.inside,era:He.era,eye:M.eyeOf(nt),az:nt.az,tilt:nt.tilt,fov:nt.fov,radius:0,options:He,surface:!0,restore:!0,cursor:nt});return}F(),Y=ke,J=tt,Ye.forget(),He.grounded=!1,M.style({...He,hover:""}),M.fly(nt,!0),xe(),ze(),ve(),je()}function ye(H){G(!1),Z(),$(),d.classList.toggle("sp-clean",H),document.body.classList.toggle("canvas-only",H),f("#spUnhide").hidden=!H,H&&ct.resetHover(),M?.request(),je()}function Se(H){d.classList.toggle("sp-wide",H);let re=g("full");re.innerHTML=n(H?"exit":"expand"),re.title=H?"\u9000\u51FA\u5168\u5C4F\uFF08H\uFF09":"\u5168\u5C4F\u89C2\u5BDF\uFF08H\uFF09",re.setAttribute("aria-label",re.title),Vi(re,H),M?.resize()}document.addEventListener("fullscreenchange",()=>Se(document.fullscreenElement===d));async function ge(){if(document.fullscreenElement===d||d.classList.contains("sp-wide")){if(document.fullscreenElement===d)try{await document.exitFullscreen()}catch{}Se(!1)}else try{await d.requestFullscreen({navigationUI:"hide"})}catch{Se(!0)}je()}function Ee(){w.hidden=!0,d.classList.remove("sp-active"),A.value=h[Y]?Y:"overview",M.style({hover:"",tint:!1}),je()}function Be(H){ct.reset(),Ye.forget(),M.walk(H),xe(),ve(),je(),at(H?"\u62D6\u52A8\u8F6C\u5934\uFF0CWASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D\u3002\u6309\u4F4F C \u6162\u79FB\uFF0CShift \u52A0\u901F\u3002":"\u5DF2\u5207\u6362\u5230\u73AF\u7ED5\uFF0C\u53EF\u53CC\u51FB\u9009\u62E9\u65CB\u8F6C\u4E2D\u5FC3\u3002")}A.addEventListener("change",()=>he(A.value)),T.addEventListener("change",H=>{let re=H.target,pe=re.dataset.opt;if(pe==="slice"){let ke=h[Y]?.xy?.[2]||32;M.style({cut:re.checked?l(+(ke*.61).toFixed(1),1,78):165}),ve()}else pe&&(M.style({[pe]:re.checked}),ve());re===f("#spQuality")&&M.style({performance:re.value})});function yt(){Z(),M.style({focal:!1}),ve(),G(!1),je(),at("\u5DF2\u6062\u590D\u5168\u666F\u6E05\u6670")}f("#spIris").addEventListener("input",H=>{let re=+H.target.value;M.style({strength:re}),f("#spBlur").textContent=re+"%",M.request(!0)});function ln(){let H=+f("#spSun").value,re=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(H/45)%8]+" "+H+"\xB0";f("#spBearing").textContent=re,f("#spSun").setAttribute("aria-valuetext",re);let pe=f("#spAltitude"),ke=pe.value+"\xB0";f("#spElevation").textContent=ke,pe.setAttribute("aria-valuetext",ke)}f("#spAltitude").addEventListener("input",H=>{M.style({[M.mode.gold?"lowEl":"sunEl"]:+H.target.value}),ln()}),f("#spSun").addEventListener("input",H=>{let re=90-+H.target.value;M.style({sunAz:re<-180?re+360:re}),ln()}),P.addEventListener("input",()=>{M.style({cut:+P.value}),f("#spCutLevel").textContent=cr(+P.value)+" \u7C73",M.request(!0)}),k.addEventListener("input",()=>{M.style({roof:+k.value/100}),f("#spRoofLevel").textContent=k.value+"%",M.request(!0)}),d.addEventListener("click",H=>{let re=H.target.closest("button");if(!re||re.closest("#spViews"))return;let{cmd:pe,tone:ke,place:tt,spPhoto:He,goView:nt}=re.dataset;if(pe==="cancelStarts"){Ye.dialog.close();return}if(re.dataset.start){Ye.dialog.close(),Ye.start(+re.dataset.start);return}if(pe==="help"){ct.reset(),L.showModal();return}if(pe==="close"){L.close();return}if(pe==="dismiss"){R.close();return}if(M){if(tt){he(tt);return}if(nt){_e(+nt);return}if(He){a(+He,h[Y]?.views.length?"views":"near",Y);return}if(ke){M.style({night:ke==="night",clay:ke==="clay",gold:ke==="gold"}),ve();return}switch(pe){case"map":r(Y,!0);break;case"deselect":Ee();break;case"north":M.mode.grounded?M.aimAt(0):M.fly({az:0});break;case"top":M.mode.walk&&Be(!1),M.fly({tilt:M.cursor.tilt>1.43?.847:1.568});break;case"plus":M.zoom(.737);break;case"minus":M.zoom(1.357);break;case"reset":Me();break;case"names":M.style({names:!M.mode.names}),ve();break;case"angles":le("site");break;case"outside":he(Y);break;case"year":De();break;case"foot":Ye.toggle();break;case"starts":Rt();break;case"door":Ye.door();break;case"step":Ye.dialog.close(),ue(pe);break;case"walk":Be(!0);break;case"orbit":M.mode.walk?Be(!1):je();break;case"settings":G(T.hidden);break;case"unsets":G(!1),g("settings").focus();break;case"ground":case"tape":case"dof":ue(pe);break;case"deep":yt();break;case"undo":Z();break;case"save":fe();break;case"open":se();break;case"browse":le("search");break;case"hide":case"show":ye(pe==="hide");break;case"full":ge();break;case"refine":pt.open();break}}}),document.addEventListener("keydown",H=>{if(!Oe()||H.isComposing||H.ctrlKey||H.metaKey||H.altKey||H.defaultPrevented)return;let re=H.key.toLowerCase();if(re==="escape")if(!T.hidden)G(!1),g("settings").focus();else if(ae)Z();else if(d.classList.contains("sp-clean"))ye(!1);else if(pt.showing())pt.discard();else if(M.mode.grounded)Ye.exit();else if(d.classList.contains("sp-wide"))ge();else if(!w.hidden)Ee();else if(M.mode.walk)Be(!1);else return;else{if(/INPUT|SELECT|TEXTAREA/.test(H.target.tagName))return;if(re==="/")le("search");else if(re==="?")L.showModal();else if(re==="f"&&!H.repeat)Be(M.mode.grounded||!M.mode.walk);else if(re==="g"&&!H.repeat)Ye.toggle();else if(re==="r"&&!H.repeat)Rt();else if(re==="b"&&!H.repeat)ae==="dof"?Z():M.mode.focal?yt():(d.classList.contains("sp-clean")&&ye(!1),ue("dof"));else if(re==="h"&&!H.repeat)ge();else if(re==="home")Me();else if(re===" "&&!H.repeat&&!H.target.closest("a,button"))ye(!d.classList.contains("sp-clean"));else return}H.preventDefault()});for(let H of[L,R,Ye.dialog])H.addEventListener("click",re=>{if(re.target!==H)return;let pe=H.getBoundingClientRect();(re.clientX<pe.left||re.clientX>pe.right||re.clientY<pe.top||re.clientY>pe.bottom)&&H.close()});function kt(H){x.hidden=!1,x.innerHTML=`<p>${t(H)}</p><a class="action" href="#map">\u6253\u5F00\u6821\u56ED\u5730\u56FE ${n("right")}</a>`,d.classList.add("sp-fail")}v.addEventListener("webglcontextlost",H=>{H.preventDefault(),x.hidden=!1,x.textContent="\u6B63\u5728\u6062\u590D\u4E09\u7EF4\u89C6\u56FE\u2026"}),v.addEventListener("webglcontextrestored",()=>{x.hidden=!0});async function Nn(){if(!window.WebGL2RenderingContext){kt("\u5F53\u524D\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528 WebGL 2\uFF0C\u53EF\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002");return}try{let H=new io,re=await H.start();M=gu(v,H,re,{display(...pe){be(...pe),ie||(ie=!0,x.hidden=!0,d.dataset.loaded="yes")},packet:vt,before:ct.step,changing(){N(),pt.discard()},settled:pt.idle}),ve(),pt.connect()}catch(H){console.warn("\u4E09\u7EF4\u6C99\u76D8",H),kt(/webgl/i.test(H.message)?"\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u8BF7\u7528\u5730\u56FE\u548C\u56FE\u96C6\u67E5\u770B\u6821\u56ED\u3002":"\u65E0\u6CD5\u8F7D\u5165\u4E09\u7EF4\u6570\u636E\u3002\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u5BFC\u89C8\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u5E76\u4F7F\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002")}}return{async enter(H){let re=++U,pe=q;if(q=!0,z||(z=Nn()),await z,!(!q||re!==U||!M)){if(M.enable(!0),H==="browse"){!pe&&J===0&&!Y&&he("overview",!0,!1),xe(),le();return}I.el.open&&I.close(),Ye.dialog.close(),/^w\d+$/.test(H)&&Ye.has(+H.slice(1))?(pe||he("overview",!0,!1),await Ye.start(+H.slice(1))):/^v\d+$/.test(H)&&p[H.slice(1)]?_e(+H.slice(1),pe):he(H,!0,pe)}},leave(){q=!1,ct.reset(),Tn(),pt.discard(),Ye.cancel(),Ye.dialog.close(),L.close(),R.close(),I.close(),Z(),G(!1),document.fullscreenElement===d&&document.exitFullscreen().catch(()=>{}),Se(!1),M?.enable(!1)}};function Tn(){d.classList.remove("sp-clean"),document.body.classList.remove("canvas-only"),f("#spUnhide").hidden=!0,clearTimeout(Ve),D.hidden=!0,$()}};})();
