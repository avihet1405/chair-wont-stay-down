var Dd=0,gu=1,Fd=2;var ya=1,dl=2,gs=3,or=0,gn=1,Yn=2,Lr=0,_s=1,_u=2,vu=3,xu=4,Nd=5;var Dr=100,Ud=101,Od=102,Bd=103,kd=104,zd=200,Vd=201,Gd=202,Hd=203,yu=204,Su=205,Wd=206,Xd=207,$d=208,qd=209,Yd=210,Zd=211,Jd=212,Kd=213,jd=214,Bo=0,ko=1,zo=2,as=3,Vo=4,Go=5,Ho=6,Wo=7,fl=0,Qd=1,ef=2,bi=0,Mu=1,bu=2,wu=3,Eu=4,Tu=5,Au=6,Sa=7;var Ru=300,Gi=301,lr=302,Ma=303,ba=304,Rr=1e3,vi=1001,Xo=1002,Ht=1003,pl=1004;var Cu=1005;var wn=1006,tf=1007;var Fr=1008;var Pn=1009,Pu=1010,Iu=1011,vs=1012,ml=1013,ai=1014,kn=1015,oi=1016,gl=1017,_l=1018,Nr=1020,Lu=35902,Du=35899,Fu=1021,Nu=1022,li=1023,xi=1026,wi=1027,vl=1028,xl=1029,cr=1030,yl=1031;var Sl=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Ml=35840,bl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Ra=37490,Il=37491,Ll=37808,Dl=37809,Fl=37810,Nl=37811,Ul=37812,Ol=37813,Bl=37814,kl=37815,zl=37816,Vl=37817,Gl=37818,Hl=37819,Wl=37820,Xl=37821,$l=36492,ql=36494,Yl=36495,Zl=36283,Jl=36284,Ca=36285,Kl=36286;var $s=2300,$o=2301,Uo=2302,au=2303,ou=2400,lu=2401,cu=2402;var nf=3200;var Pa=0,rf=1,Hi="",bn="srgb",qs="srgb-linear",Ys="linear",At="srgb";var Oo=7680;var sf=519,af=512,of=513,lf=514,Uu=515,cf=516,uf=517,Ou=518,Bu=519,hf=35044;var ku="300 es",Wn=2e3,os=2001;function F_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var N_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N_.Float16Array=Float16Array);function U_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=Zs("canvas");return i.style.display="block",i}var id={},ls=null;function zu(...i){let e="THREE."+i.shift();ls?ls("log",e,...i):console.log(e,...i)}function ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=ff(i);let e="THREE."+i.shift();if(ls)ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=ff(i);let e="THREE."+i.shift();if(ls)ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in id||(id[e]=!0,nt(...i))}function pf(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var mf={[Bo]:Bo,[zo]:Ho,[Vo]:Vo,[as]:Go,[ko]:ko,[Ho]:zo,[Wo]:Wo,[Go]:as},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,Js=180/Math.PI;function Ia(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function O_(i,e){return(i%e+e)%e}function Oc(i,e,t){return(1-t)*i+t*e}function jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B_(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function k_(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,h){let d=n[s+0],f=n[s+1],m=n[s+2],_=n[s+3],g=o[l+0],M=o[l+1],w=o[l+2],I=o[l+3];if(_!==I||d!==g||f!==M||m!==w){let S=d*g+f*M+m*w+_*I;S<0&&(g=-g,M=-M,w=-w,I=-I,S=-S);let y=1-h;if(S<.9995){let P=Math.acos(S),N=Math.sin(P);y=Math.sin(y*P)/N,h=Math.sin(h*P)/N,d=d*y+g*h,f=f*y+M*h,m=m*y+w*h,_=_*y+I*h}else{d=d*y+g*h,f=f*y+M*h,m=m*y+w*h,_=_*y+I*h;let P=1/Math.sqrt(d*d+f*f+m*m+_*_);d*=P,f*=P,m*=P,_*=P}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,o,l){let h=n[s],d=n[s+1],f=n[s+2],m=n[s+3],_=o[l],g=o[l+1],M=o[l+2],w=o[l+3];return e[t]=h*w+m*_+d*M-f*g,e[t+1]=d*w+m*g+f*_-h*M,e[t+2]=f*w+m*M+h*g-d*_,e[t+3]=m*w-h*_-d*g-f*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,l=e._order,h=Math.cos,d=Math.sin,f=h(n/2),m=h(s/2),_=h(o/2),g=d(n/2),M=d(s/2),w=d(o/2);switch(l){case"XYZ":this._x=g*m*_+f*M*w,this._y=f*M*_-g*m*w,this._z=f*m*w+g*M*_,this._w=f*m*_-g*M*w;break;case"YXZ":this._x=g*m*_+f*M*w,this._y=f*M*_-g*m*w,this._z=f*m*w-g*M*_,this._w=f*m*_+g*M*w;break;case"ZXY":this._x=g*m*_-f*M*w,this._y=f*M*_+g*m*w,this._z=f*m*w+g*M*_,this._w=f*m*_-g*M*w;break;case"ZYX":this._x=g*m*_-f*M*w,this._y=f*M*_+g*m*w,this._z=f*m*w-g*M*_,this._w=f*m*_+g*M*w;break;case"YZX":this._x=g*m*_+f*M*w,this._y=f*M*_+g*m*w,this._z=f*m*w-g*M*_,this._w=f*m*_-g*M*w;break;case"XZY":this._x=g*m*_-f*M*w,this._y=f*M*_-g*m*w,this._z=f*m*w+g*M*_,this._w=f*m*_+g*M*w;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],h=t[5],d=t[9],f=t[2],m=t[6],_=t[10],g=n+h+_;if(g>0){let M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(m-d)*M,this._y=(o-f)*M,this._z=(l-s)*M}else if(n>h&&n>_){let M=2*Math.sqrt(1+n-h-_);this._w=(m-d)/M,this._x=.25*M,this._y=(s+l)/M,this._z=(o+f)/M}else if(h>_){let M=2*Math.sqrt(1+h-n-_);this._w=(o-f)/M,this._x=(s+l)/M,this._y=.25*M,this._z=(d+m)/M}else{let M=2*Math.sqrt(1+_-n-h);this._w=(l-s)/M,this._x=(o+f)/M,this._y=(d+m)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=t._x,d=t._y,f=t._z,m=t._w;return this._x=n*m+l*h+s*f-o*d,this._y=s*m+l*d+o*h-n*f,this._z=o*m+l*f+n*d-s*h,this._w=l*m-n*h-s*d-o*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,l=-l,h=-h);let d=1-t;if(h<.9995){let f=Math.acos(h),m=Math.sin(f);d=Math.sin(d*f)/m,t=Math.sin(t*f)/m,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,h=e.z,d=e.w,f=2*(l*s-h*n),m=2*(h*t-o*s),_=2*(o*n-l*t);return this.x=t+d*f+l*_-h*m,this.y=n+d*m+h*f-o*_,this.z=s+d*_+o*m-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,l=t.x,h=t.y,d=t.z;return this.x=s*d-o*h,this.y=o*l-n*d,this.z=n*h-s*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new J,rd=new Rn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,l,h,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f)}set(e,t,n,s,o,l,h,d,f){let m=this.elements;return m[0]=e,m[1]=s,m[2]=h,m[3]=t,m[4]=o,m[5]=d,m[6]=n,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[3],d=n[6],f=n[1],m=n[4],_=n[7],g=n[2],M=n[5],w=n[8],I=s[0],S=s[3],y=s[6],P=s[1],N=s[4],L=s[7],B=s[2],D=s[5],x=s[8];return o[0]=l*I+h*P+d*B,o[3]=l*S+h*N+d*D,o[6]=l*y+h*L+d*x,o[1]=f*I+m*P+_*B,o[4]=f*S+m*N+_*D,o[7]=f*y+m*L+_*x,o[2]=g*I+M*P+w*B,o[5]=g*S+M*N+w*D,o[8]=g*y+M*L+w*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8];return t*l*m-t*h*f-n*o*m+n*h*d+s*o*f-s*l*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],_=m*l-h*f,g=h*d-m*o,M=f*o-l*d,w=t*_+n*g+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=_*I,e[1]=(s*f-m*n)*I,e[2]=(h*n-s*l)*I,e[3]=g*I,e[4]=(m*t-s*d)*I,e[5]=(s*o-h*t)*I,e[6]=M*I,e[7]=(n*d-f*t)*I,e[8]=(l*t-n*o)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,h){let d=Math.cos(o),f=Math.sin(o);return this.set(n*d,n*f,-n*(d*l+f*h)+l+e,-s*f,s*d,-s*(-f*l+d*h)+h+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kc=new st,sd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z_(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===At&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===At&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:sd,fromXYZ:ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:sd,fromXYZ:ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var _t=z_();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=Zs("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=Bi(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V_=0,cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(zc(s[l].image)):o.push(zc(s[l]))}else o=zc(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var G_=0,Vc=new J,En=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,o=wn,l=Fr,h=li,d=Pn,f=i.DEFAULT_ANISOTROPY,m=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Ia(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Ru;En.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,d=e.elements,f=d[0],m=d[4],_=d[8],g=d[1],M=d[5],w=d[9],I=d[2],S=d[6],y=d[10];if(Math.abs(m-g)<.01&&Math.abs(_-I)<.01&&Math.abs(w-S)<.01){if(Math.abs(m+g)<.1&&Math.abs(_+I)<.1&&Math.abs(w+S)<.1&&Math.abs(f+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(f+1)/2,L=(M+1)/2,B=(y+1)/2,D=(m+g)/4,x=(_+I)/4,E=(w+S)/4;return N>L&&N>B?N<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(N),s=D/n,o=x/n):L>B?L<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(L),n=D/s,o=E/s):B<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(B),n=x/o,s=E/o),this.set(n,s,o,t),this}let P=Math.sqrt((S-w)*(S-w)+(_-I)*(_-I)+(g-m)*(g-m));return Math.abs(P)<.001&&(P=1),this.x=(S-w)/P,this.y=(_-I)/P,this.z=(g-m)/P,this.w=Math.acos((f+M+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new En({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],d=h.images?h.images[0]:h.image;d.width=e,d.height=t,d.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=d.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,l,h,d,f,m,_,g,M,w,I,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f,m,_,g,M,w,I,S)}set(e,t,n,s,o,l,h,d,f,m,_,g,M,w,I,S){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=l,y[9]=h,y[13]=d,y[2]=f,y[6]=m,y[10]=_,y[14]=g,y[3]=M,y[7]=w,y[11]=I,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),o=1/$r.setFromMatrixColumn(e,1).length(),l=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),h=Math.sin(n),d=Math.cos(s),f=Math.sin(s),m=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){let g=l*m,M=l*_,w=h*m,I=h*_;t[0]=d*m,t[4]=-d*_,t[8]=f,t[1]=M+w*f,t[5]=g-I*f,t[9]=-h*d,t[2]=I-g*f,t[6]=w+M*f,t[10]=l*d}else if(e.order==="YXZ"){let g=d*m,M=d*_,w=f*m,I=f*_;t[0]=g+I*h,t[4]=w*h-M,t[8]=l*f,t[1]=l*_,t[5]=l*m,t[9]=-h,t[2]=M*h-w,t[6]=I+g*h,t[10]=l*d}else if(e.order==="ZXY"){let g=d*m,M=d*_,w=f*m,I=f*_;t[0]=g-I*h,t[4]=-l*_,t[8]=w+M*h,t[1]=M+w*h,t[5]=l*m,t[9]=I-g*h,t[2]=-l*f,t[6]=h,t[10]=l*d}else if(e.order==="ZYX"){let g=l*m,M=l*_,w=h*m,I=h*_;t[0]=d*m,t[4]=w*f-M,t[8]=g*f+I,t[1]=d*_,t[5]=I*f+g,t[9]=M*f-w,t[2]=-f,t[6]=h*d,t[10]=l*d}else if(e.order==="YZX"){let g=l*d,M=l*f,w=h*d,I=h*f;t[0]=d*m,t[4]=I-g*_,t[8]=w*_+M,t[1]=_,t[5]=l*m,t[9]=-h*m,t[2]=-f*m,t[6]=M*_+w,t[10]=g-I*_}else if(e.order==="XZY"){let g=l*d,M=l*f,w=h*d,I=h*f;t[0]=d*m,t[4]=-_,t[8]=f*m,t[1]=g*_+I,t[5]=l*m,t[9]=M*_-w,t[2]=w*_-M,t[6]=h*m,t[10]=I*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H_,e,W_)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(n,Fn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(n,Fn)),Ki.normalize(),co.crossVectors(Fn,Ki),s[0]=Ki.x,s[4]=co.x,s[8]=Fn.x,s[1]=Ki.y,s[5]=co.y,s[9]=Fn.y,s[2]=Ki.z,s[6]=co.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[4],d=n[8],f=n[12],m=n[1],_=n[5],g=n[9],M=n[13],w=n[2],I=n[6],S=n[10],y=n[14],P=n[3],N=n[7],L=n[11],B=n[15],D=s[0],x=s[4],E=s[8],z=s[12],k=s[1],W=s[5],F=s[9],G=s[13],j=s[2],ie=s[6],se=s[10],K=s[14],pe=s[3],ae=s[7],me=s[11],Fe=s[15];return o[0]=l*D+h*k+d*j+f*pe,o[4]=l*x+h*W+d*ie+f*ae,o[8]=l*E+h*F+d*se+f*me,o[12]=l*z+h*G+d*K+f*Fe,o[1]=m*D+_*k+g*j+M*pe,o[5]=m*x+_*W+g*ie+M*ae,o[9]=m*E+_*F+g*se+M*me,o[13]=m*z+_*G+g*K+M*Fe,o[2]=w*D+I*k+S*j+y*pe,o[6]=w*x+I*W+S*ie+y*ae,o[10]=w*E+I*F+S*se+y*me,o[14]=w*z+I*G+S*K+y*Fe,o[3]=P*D+N*k+L*j+B*pe,o[7]=P*x+N*W+L*ie+B*ae,o[11]=P*E+N*F+L*se+B*me,o[15]=P*z+N*G+L*K+B*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],h=e[5],d=e[9],f=e[13],m=e[2],_=e[6],g=e[10],M=e[14],w=e[3],I=e[7],S=e[11],y=e[15],P=d*M-f*g,N=h*M-f*_,L=h*g-d*_,B=l*M-f*m,D=l*g-d*m,x=l*_-h*m;return t*(I*P-S*N+y*L)-n*(w*P-S*B+y*D)+s*(w*N-I*B+y*x)-o*(w*L-I*D+S*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],l=e[5],h=e[9],d=e[2],f=e[6],m=e[10];return t*(l*m-h*f)-n*(o*m-h*d)+s*(o*f-l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],_=e[9],g=e[10],M=e[11],w=e[12],I=e[13],S=e[14],y=e[15],P=t*h-n*l,N=t*d-s*l,L=t*f-o*l,B=n*d-s*h,D=n*f-o*h,x=s*f-o*d,E=m*I-_*w,z=m*S-g*w,k=m*y-M*w,W=_*S-g*I,F=_*y-M*I,G=g*y-M*S,j=P*G-N*F+L*W+B*k-D*z+x*E;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/j;return e[0]=(h*G-d*F+f*W)*ie,e[1]=(s*F-n*G-o*W)*ie,e[2]=(I*x-S*D+y*B)*ie,e[3]=(g*D-_*x-M*B)*ie,e[4]=(d*k-l*G-f*z)*ie,e[5]=(t*G-s*k+o*z)*ie,e[6]=(S*L-w*x-y*N)*ie,e[7]=(m*x-g*L+M*N)*ie,e[8]=(l*F-h*k+f*E)*ie,e[9]=(n*k-t*F-o*E)*ie,e[10]=(w*D-I*L+y*P)*ie,e[11]=(_*L-m*D-M*P)*ie,e[12]=(h*z-l*W-d*E)*ie,e[13]=(t*W-n*z+s*E)*ie,e[14]=(I*N-w*B-S*P)*ie,e[15]=(m*B-_*N+g*P)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,h=e.y,d=e.z,f=o*l,m=o*h;return this.set(f*l+n,f*h-s*d,f*d+s*h,0,f*h+s*d,m*h+n,m*d-s*l,0,f*d-s*h,m*d+s*l,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,l=t._y,h=t._z,d=t._w,f=o+o,m=l+l,_=h+h,g=o*f,M=o*m,w=o*_,I=l*m,S=l*_,y=h*_,P=d*f,N=d*m,L=d*_,B=n.x,D=n.y,x=n.z;return s[0]=(1-(I+y))*B,s[1]=(M+L)*B,s[2]=(w-N)*B,s[3]=0,s[4]=(M-L)*D,s[5]=(1-(g+y))*D,s[6]=(S+P)*D,s[7]=0,s[8]=(w+N)*x,s[9]=(S-P)*x,s[10]=(1-(g+I))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=$r.set(s[0],s[1],s[2]).length(),h=$r.set(s[4],s[5],s[6]).length(),d=$r.set(s[8],s[9],s[10]).length();o<0&&(l=-l),ti.copy(this);let f=1/l,m=1/h,_=1/d;return ti.elements[0]*=f,ti.elements[1]*=f,ti.elements[2]*=f,ti.elements[4]*=m,ti.elements[5]*=m,ti.elements[6]*=m,ti.elements[8]*=_,ti.elements[9]*=_,ti.elements[10]*=_,t.setFromRotationMatrix(ti),n.x=l,n.y=h,n.z=d,this}makePerspective(e,t,n,s,o,l,h=Wn,d=!1){let f=this.elements,m=2*o/(t-e),_=2*o/(n-s),g=(t+e)/(t-e),M=(n+s)/(n-s),w,I;if(d)w=o/(l-o),I=l*o/(l-o);else if(h===Wn)w=-(l+o)/(l-o),I=-2*l*o/(l-o);else if(h===os)w=-l/(l-o),I=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=M,f[13]=0,f[2]=0,f[6]=0,f[10]=w,f[14]=I,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,o,l,h=Wn,d=!1){let f=this.elements,m=2/(t-e),_=2/(n-s),g=-(t+e)/(t-e),M=-(n+s)/(n-s),w,I;if(d)w=1/(l-o),I=l/(l-o);else if(h===Wn)w=-2/(l-o),I=-(l+o)/(l-o);else if(h===os)w=-1/(l-o),I=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=M,f[2]=0,f[6]=0,f[10]=w,f[14]=I,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new J,ti=new yt,H_=new J(0,0,0),W_=new J(1,1,1),Ki=new J,co=new J,Fn=new J,od=new yt,ld=new Rn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],l=s[4],h=s[8],d=s[1],f=s[5],m=s[9],_=s[2],g=s[6],M=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,M),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,M),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X_=0,cd=new J,qr=new Rn,Di=new yt,uo=new J,zs=new J,$_=new J,q_=new Rn,ud=new J(1,0,0),hd=new J(0,1,0),dd=new J(0,0,1),fd={type:"added"},Y_={type:"removed"},Yr={type:"childadded",child:null},Gc={type:"childremoved",child:null},Hc=!0,Wc=!0,dn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new $n,n=new Rn,s=new J(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new st}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(zs,uo,this.up):Di.lookAt(uo,zs,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Di),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y_),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,$_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,q_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){let _=d[f];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(o(e.materials,this.material[d]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];s.animations.push(o(e.animations,d))}}if(t){let h=l(e.geometries),d=l(e.materials),f=l(e.textures),m=l(e.images),_=l(e.shapes),g=l(e.skeletons),M=l(e.animations),w=l(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),m.length>0&&(n.images=m),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),M.length>0&&(n.animations=M),w.length>0&&(n.nodes=w)}return n.object=s,n;function l(h){let d=[];for(let f in h){let m=h[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=e}};dn.DEFAULT_UP=new J(0,1,0);var xn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z_={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null,h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(let I of e.hand.values()){let S=t.getJointPose(I,n),y=this._getHandJoint(f,I);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}let m=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=m.position.distanceTo(_.position),M=.02,w=.005;f.inputState.pinching&&g>M+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=M-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Z_)))}return h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},br={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=O_(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=Xc(l,o,e+1/3),this.g=Xc(l,o,e),this.b=Xc(l,o,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(o){o!==void 0&&parseFloat(o)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return _t.workingToColorSpace(vn.copy(this),e),Math.round(mt(vn.r*255,0,255))*65536+Math.round(mt(vn.g*255,0,255))*256+Math.round(mt(vn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,o=vn.b,l=Math.max(n,s,o),h=Math.min(n,s,o),d,f,m=(h+l)/2;if(h===l)d=0,f=0;else{let _=l-h;switch(f=m<=.5?_/(l+h):_/(2-l-h),l){case n:d=(s-o)/_+(s<o?6:0);break;case s:d=(o-n)/_+2;break;case o:d=(n-s)/_+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=bn){_t.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(br),ni.s===0&&(ni.h=br.h),br.s===0&&(br.h=ni.h);let n=Oc(ni.h,br.h,t),s=Oc(ni.s,br.s,t),o=Oc(ni.l,br.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new rt;rt.NAMES=gf;var Cr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new J,Fi=new J,$c=new J,Ni=new J,Zr=new J,Jr=new J,pd=new J,qc=new J,Yc=new J,Zc=new J,Jc=new Ot,Kc=new Ot,jc=new Ot,js=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){ii.subVectors(s,t),Fi.subVectors(n,t),$c.subVectors(e,t);let l=ii.dot(ii),h=ii.dot(Fi),d=ii.dot($c),f=Fi.dot(Fi),m=Fi.dot($c),_=l*f-h*h;if(_===0)return o.set(0,0,0),null;let g=1/_,M=(f*d-h*m)*g,w=(l*m-h*d)*g;return o.set(1-M-w,w,M)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,o,l,h,d){return this.getBarycoord(e,t,n,s,Ni)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,Ni.x),d.addScaledVector(l,Ni.y),d.addScaledVector(h,Ni.z),d)}static getInterpolatedAttribute(e,t,n,s,o,l){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector(Jc,o.x),l.addScaledVector(Kc,o.y),l.addScaledVector(jc,o.z),l}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Fi.subVectors(e,t),ii.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,l,h;Zr.subVectors(s,n),Jr.subVectors(o,n),qc.subVectors(e,n);let d=Zr.dot(qc),f=Jr.dot(qc);if(d<=0&&f<=0)return t.copy(n);Yc.subVectors(e,s);let m=Zr.dot(Yc),_=Jr.dot(Yc);if(m>=0&&_<=m)return t.copy(s);let g=d*_-m*f;if(g<=0&&d>=0&&m<=0&&d-m>0)return l=d/(d-m),t.copy(n).addScaledVector(Zr,l);Zc.subVectors(e,o);let M=Zr.dot(Zc),w=Jr.dot(Zc);if(w>=0&&M<=w)return t.copy(o);let I=M*f-d*w;if(I<=0&&f>=0&&w<=0)return h=f/(f-w),t.copy(n).addScaledVector(Jr,h);let S=m*w-M*_;if(S<=0&&_-m>=0&&M-w>=0)return pd.subVectors(o,s),h=(_-m)/(_-m+(M-w)),t.copy(s).addScaledVector(pd,h);let y=1/(S+I+g);return l=I*y,h=g*y,t.copy(n).addScaledVector(Zr,l).addScaledVector(Jr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,ri):ri.fromBufferAttribute(o,l),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vs),fo.subVectors(this.max,Vs),Kr.subVectors(e.a,Vs),jr.subVectors(e.b,Vs),Qr.subVectors(e.c,Vs),!Qc(J_,Kr,jr,Qr,fo)))return!1;ji.subVectors(jr,Kr),Qi.subVectors(Qr,jr),wr.subVectors(Kr,Qr);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-wr.z,wr.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,wr.z,0,-wr.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-wr.y,wr.x,0];return Qc(t,Kr,jr,Qr,fo)?(po.crossVectors(ji,Qi),t=[po.x,po.y,po.z],Qc(t,Kr,jr,Qr,fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new J,new J,new J,new J,new J,new J,new J,new J],ri=new J,ho=new Si,Kr=new J,jr=new J,Qr=new J,ji=new J,Qi=new J,wr=new J,Vs=new J,fo=new J,po=new J,Er=new J,J_=[1,0,0,0,1,0,0,0,1];function Qc(i,e,t,n,s){for(let o=0,l=i.length-3;o<=l;o+=3){Er.fromArray(i,o);let h=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),d=e.dot(Er),f=t.dot(Er),m=n.dot(Er);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>h)return!1}return!0}var en=new J,mo=new je,K_=0,si=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Vu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):k_(e,this.array)}};var Qs=class extends si{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends si{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends si{constructor(e,t,n){super(new Float32Array(e),t,n)}},j_=new Si,Gs=new J,eu=new J,tr=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j_.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(eu)),this.expandByPoint(Gs.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q_=0,Hn=new yt,tu=new dn,es=new J,Nn=new Si,Hs=new Si,gi=new J,go=new J,_o=new J,qn=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F_(e)?ea:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new st().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,Nn.min),_o.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let h=t[o];Hs.setFromBufferAttribute(h),this.morphTargetsRelative?(go.addVectors(Nn.min,Hs.min),_o.addVectors(Nn.max,Hs.max),Nn.expandByPoint(go),Nn.expandByPoint(_o)):(Nn.expandByPoint(Hs.min),Nn.expandByPoint(Hs.max))}Nn.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)gi.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(gi));if(t)for(let o=0,l=t.length;o<l;o++){let h=t[o],d=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)gi.fromBufferAttribute(h,f),d&&(es.fromBufferAttribute(e,f),gi.add(es)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new si(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],d=[],f=new Uint8Array(n.count);for(let z=0;z<n.count;z++)h[z]=new J,d[z]=new J;let m=new J,_=new J,g=new J,M=new je,w=new je,I=new je,S=new J,y=new J;function P(z,k,W){f[z]=f[k]=f[W]=1,m.fromBufferAttribute(n,z),_.fromBufferAttribute(n,k),g.fromBufferAttribute(n,W),M.fromBufferAttribute(o,z),w.fromBufferAttribute(o,k),I.fromBufferAttribute(o,W),_.sub(m),g.sub(m),w.sub(M),I.sub(M);let F=1/(w.x*I.y-I.x*w.y);isFinite(F)&&(S.copy(_).multiplyScalar(I.y).addScaledVector(g,-w.y).multiplyScalar(F),y.copy(g).multiplyScalar(w.x).addScaledVector(_,-I.x).multiplyScalar(F),h[z].add(S),h[k].add(S),h[W].add(S),d[z].add(y),d[k].add(y),d[W].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let z=0,k=N.length;z<k;++z){let W=N[z],F=W.start,G=W.count;for(let j=F,ie=Math.min(e.count,F+G);j<ie;j+=3)P(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let L=new J,B=new J,D=new J,x=new J;function E(z){D.fromBufferAttribute(s,z),x.copy(D);let k=h[z];L.copy(k),L.sub(D.multiplyScalar(D.dot(k))).normalize(),L.lengthSq()===0&&(Math.abs(x.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(x,L).normalize()),B.crossVectors(x,k);let F=B.dot(d[z])<0?-1:1;l.setXYZW(z,L.x,L.y,L.z,F)}for(let z=0,k=n.count;z<k;++z)f[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,M=n.count;g<M;g++)n.setXYZ(g,0,0,0);let s=new J,o=new J,l=new J,h=new J,d=new J,f=new J,m=new J,_=new J;if(e)for(let g=0,M=e.count;g<M;g+=3){let w=e.getX(g+0),I=e.getX(g+1),S=e.getX(g+2);s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,I),l.fromBufferAttribute(t,S),m.subVectors(l,o),_.subVectors(s,o),m.cross(_),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,S),h.add(m),d.add(m),f.add(m),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(I,d.x,d.y,d.z),n.setXYZ(S,f.x,f.y,f.z)}else for(let g=0,M=t.count;g<M;g+=3)s.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,o),_.subVectors(s,o),m.cross(_),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(h,d){let f=h.array,m=h.itemSize,_=h.normalized,g=new f.constructor(d.length*m),M=0,w=0;for(let I=0,S=d.length;I<S;I++){h.isInterleavedBufferAttribute?M=d[I]*h.data.stride+h.offset:M=d[I]*m;for(let y=0;y<m;y++)g[w++]=f[M++]}return new si(g,m,_)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let d=s[h],f=e(d,n);t.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let d=[],f=o[h];for(let m=0,_=f.length;m<_;m++){let g=f[m],M=e(g,n);d.push(M)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let f=l[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let s={},o=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],m=[];for(let _=0,g=f.length;_<g;_++){let M=f[_];m.push(M.toJSON(e.data))}m.length>0&&(s[d]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let m=s[f];this.setAttribute(f,m.clone(t))}let o=e.morphAttributes;for(let f in o){let m=[],_=o[f];for(let g=0,M=_.length;g<M;g++)m.push(_[g].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let f=0,m=l.length;f<m;f++){let _=l[f];this.addGroup(_.start,_.count,_.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nu=new J,ev=new J,tv=new st,Un=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross(ev.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nu),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tv.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nv=0,ki=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=_s,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=Su,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}if(t){let o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new J,iu=new J,vo=new J,xo=new J,ta=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(iu);let o=e.distanceTo(t)*.5,l=-this.direction.dot(vo),h=xo.dot(this.direction),d=-xo.dot(vo),f=xo.lengthSq(),m=Math.abs(1-l*l),_,g,M,w;if(m>0)if(_=l*d-h,g=l*h-d,w=o*m,_>=0)if(g>=-w)if(g<=w){let I=1/m;_*=I,g*=I,M=_*(_+l*g+2*h)+g*(l*_+g+2*d)+f}else g=o,_=Math.max(0,-(l*g+h)),M=-_*_+g*(g+2*d)+f;else g=-o,_=Math.max(0,-(l*g+h)),M=-_*_+g*(g+2*d)+f;else g<=-w?(_=Math.max(0,-(-l*o+h)),g=_>0?-o:Math.min(Math.max(-o,-d),o),M=-_*_+g*(g+2*d)+f):g<=w?(_=0,g=Math.min(Math.max(-o,-d),o),M=g*(g+2*d)+f):(_=Math.max(0,-(l*o+h)),g=_>0?o:Math.min(Math.max(-o,-d),o),M=-_*_+g*(g+2*d)+f);else g=l>0?-o:o,_=Math.max(0,-(l*g+h)),M=-_*_+g*(g+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(iu).addScaledVector(vo,g),M}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,o=e.radius*e.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=n-l,d=n+l;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,h,d,f=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,g=this.origin;return f>=0?(n=(e.min.x-g.x)*f,s=(e.max.x-g.x)*f):(n=(e.max.x-g.x)*f,s=(e.min.x-g.x)*f),m>=0?(o=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),_>=0?(h=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(h=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),n>d||h>s)||((h>n||n!==n)&&(n=h),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,o){let l=this.origin,h=this.direction,d=h.x,f=h.y,m=h.z,_=e.x-l.x,g=e.y-l.y,M=e.z-l.z,w=t.x-l.x,I=t.y-l.y,S=t.z-l.z,y=n.x-l.x,P=n.y-l.y,N=n.z-l.z,L=Math.abs(d),B=Math.abs(f),D=Math.abs(m),x,E,z,k,W,F,G,j,ie,se,K,pe;if(L>=B&&L>=D?(z=d,F=_,ie=w,pe=y,d>=0?(x=f,E=m,k=g,W=M,G=I,j=S,se=P,K=N):(x=m,E=f,k=M,W=g,G=S,j=I,se=N,K=P)):B>=D?(z=f,F=g,ie=I,pe=P,f>=0?(x=m,E=d,k=M,W=_,G=S,j=w,se=N,K=y):(x=d,E=m,k=_,W=M,G=w,j=S,se=y,K=N)):(z=m,F=M,ie=S,pe=N,m>=0?(x=d,E=f,k=_,W=g,G=w,j=I,se=y,K=P):(x=f,E=d,k=g,W=_,G=I,j=w,se=P,K=y)),z===0)return null;let ae=x/z,me=E/z,Fe=1/z,Ge=k-ae*F,ut=W-me*F,de=G-ae*ie,Le=j-me*ie,Be=se-ae*pe,ke=K-me*pe,we=Be*Le-ke*de,Ze=Ge*ke-ut*Be,Ct=de*ut-Le*Ge;if(s){if(we<0||Ze<0||Ct<0)return null}else if((we<0||Ze<0||Ct<0)&&(we>0||Ze>0||Ct>0))return null;let ge=we+Ze+Ct;if(ge===0)return null;let Ue=Fe*(we*F+Ze*ie+Ct*pe);return(ge>0?Ue<0:Ue>0)?null:this.at(Ue/ge,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=new yt,Tr=new ta,yo=new tr,gd=new J,So=new J,Mo=new J,bo=new J,_d=new J,vd=new J,xd=new J,wo=new je,Eo=new je,To=new je,ru=new Ot,Ao=new Ot,yd=new J,Ro=new J,ot=class extends dn{constructor(e=new qn,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,o=s.attributes[e],l=s.morphAttributes[e],h=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let d=this.morphTargetInfluences;if(l&&d){Ao.setScalar(0);for(let f=0,m=l.length;f<m;f++){let _=d[f];_!==0&&(ru.fromBufferAttribute(l[f],t),h?Ao.addScaledVector(ru,_):Ao.addScaledVector(ru.sub(n),_))}n.add(Ao)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(o),Tr.copy(e.ray).recast(e.near),!(yo.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(yo,gd)===null||Tr.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(o).invert(),Tr.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,o=this.geometry,l=this.material,h=o.index,d=o.attributes.position,f=o.attributes.uv,m=o.attributes.uv1,_=o.attributes.normal,g=o.groups,M=o.drawRange;if(h!==null)if(Array.isArray(l))for(let w=0,I=g.length;w<I;w++){let S=g[w],y=l[S.materialIndex],P=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let L=P,B=N;L<B;L+=3){let D=h.getX(L),x=h.getX(L+1),E=h.getX(L+2);s=Co(this,y,e,n,f,m,_,D,x,E),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,M.start),I=Math.min(h.count,M.start+M.count);for(let S=w,y=I;S<y;S+=3){let P=h.getX(S),N=h.getX(S+1),L=h.getX(S+2);s=Co(this,l,e,n,f,m,_,P,N,L),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(l))for(let w=0,I=g.length;w<I;w++){let S=g[w],y=l[S.materialIndex],P=Math.max(S.start,M.start),N=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let L=P,B=N;L<B;L+=3){let D=L,x=L+1,E=L+2;s=Co(this,y,e,n,f,m,_,D,x,E),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,M.start),I=Math.min(d.count,M.start+M.count);for(let S=w,y=I;S<y;S+=3){let P=S,N=S+1,L=S+2;s=Co(this,l,e,n,f,m,_,P,N,L),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function iv(i,e,t,n,s,o,l,h){let d;if(e.side===gn?d=n.intersectTriangle(l,o,s,!0,h):d=n.intersectTriangle(s,o,l,e.side===or,h),d===null)return null;Ro.copy(h),Ro.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Ro);return f<t.near||f>t.far?null:{distance:f,point:Ro.clone(),object:i}}function Co(i,e,t,n,s,o,l,h,d,f){i.getVertexAttribute("position",h,So),i.getVertexAttribute("position",d,Mo),i.getVertexAttribute("position",f,bo);let m=iv(i,e,t,n,So,Mo,bo,yd);if(m){let _=new J;js.getBarycoord(yd,So,Mo,bo,_),s&&(i.getVertexAttribute("uv",h,wo),i.getVertexAttribute("uv",d,Eo),i.getVertexAttribute("uv",f,To),m.uv=new je().addScaledVector(wo,_.x).addScaledVector(Eo,_.y).addScaledVector(To,_.z)),o&&(i.getVertexAttribute("uv1",h,wo),i.getVertexAttribute("uv1",d,Eo),i.getVertexAttribute("uv1",f,To),m.uv1=new je().addScaledVector(wo,_.x).addScaledVector(Eo,_.y).addScaledVector(To,_.z)),l&&(i.getVertexAttribute("normal",h,_d),i.getVertexAttribute("normal",d,vd),i.getVertexAttribute("normal",f,xd),m.normal=new J().addScaledVector(_d,_.x).addScaledVector(vd,_.y).addScaledVector(xd,_.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:d,c:f,normal:new J,materialIndex:0};js.getNormal(So,Mo,bo,g.normal),m.face=g,m.barycoord=_}return m}var na=class extends En{constructor(e=null,t=1,n=1,s,o,l,h,d,f=Ht,m=Ht,_,g){super(null,l,h,d,f,m,s,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends si{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new yt,Sd=new yt,Po=[],Md=new Si,rv=new yt,Ws=new ot,Xs=new tr,Pr=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Md.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Xs.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[l+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ts),Sd.multiplyMatrices(n,ts),Ws.matrixWorld=Sd,Ws.raycast(e,Po);for(let l=0,h=Po.length;l<h;l++){let d=Po[l];d.instanceId=o,d.object=this,t.push(d)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,vl,kn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<n.length;f++)l+=n[f];let h=this.geometry.morphTargetsRelative?1:1-l,d=s*e;return o[d]=h,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new tr,sv=new je(.5,.5),Io=new J,nr=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,o=new Un,l=new Un){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],f=o[3],m=o[4],_=o[5],g=o[6],M=o[7],w=o[8],I=o[9],S=o[10],y=o[11],P=o[12],N=o[13],L=o[14],B=o[15];if(s[0].setComponents(f-l,M-m,y-w,B-P).normalize(),s[1].setComponents(f+l,M+m,y+w,B+P).normalize(),s[2].setComponents(f+h,M+_,y+I,B+N).normalize(),s[3].setComponents(f-h,M-_,y-I,B-N).normalize(),n)s[4].setComponents(d,g,S,L).normalize(),s[5].setComponents(f-d,M-g,y-S,B-L).normalize();else if(s[4].setComponents(f-d,M-g,y-S,B-L).normalize(),t===Wn)s[5].setComponents(f+d,M+g,y+S,B+L).normalize();else if(t===os)s[5].setComponents(d,g,S,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=sv.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new yt,Jo=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];bd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new nr),n[s].setFromProjectionMatrix(bd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ra=class extends En{constructor(e=[],t=Gi,n,s,o,l,h,d,f,m){super(e,t,n,s,o,l,h,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends En{constructor(e,t,n,s,o,l,h,d,f){super(e,t,n,s,o,l,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends En{constructor(e,t,n=ai,s,o,l,h=Ht,d=Ht,f,m=xi,_=1){if(m!==xi&&m!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:_};super(g,s,o,l,h,d,m,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends zi{constructor(e,t=ai,n=Gi,s,o,l=Ht,h=Ht,d,f=xi){let m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,n,s,o,l,h,d,f),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class i extends qn{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let d=[],f=[],m=[],_=[],g=0,M=0;w("z","y","x",-1,-1,n,t,e,l,o,0),w("z","y","x",1,-1,n,t,-e,l,o,1),w("x","z","y",1,1,e,n,t,s,l,2),w("x","z","y",1,-1,e,n,-t,s,l,3),w("x","y","z",1,-1,e,t,n,s,o,4),w("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(m,3)),this.setAttribute("uv",new Gt(_,2));function w(I,S,y,P,N,L,B,D,x,E,z){let k=L/x,W=B/E,F=L/2,G=B/2,j=D/2,ie=x+1,se=E+1,K=0,pe=0,ae=new J;for(let me=0;me<se;me++){let Fe=me*W-G;for(let Ge=0;Ge<ie;Ge++){let ut=Ge*k-F;ae[I]=ut*P,ae[S]=Fe*N,ae[y]=j,f.push(ae.x,ae.y,ae.z),ae[I]=0,ae[S]=0,ae[y]=D>0?1:-1,m.push(ae.x,ae.y,ae.z),_.push(Ge/x),_.push(1-me/E),K+=1}}for(let me=0;me<E;me++)for(let Fe=0;Fe<x;Fe++){let Ge=g+Fe+ie*me,ut=g+Fe+ie*(me+1),de=g+(Fe+1)+ie*(me+1),Le=g+(Fe+1)+ie*me;d.push(Ge,ut,Le),d.push(ut,de,Le),pe+=6}h.addGroup(M,pe,z),M+=pe,g+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ir=class i extends qn{constructor(e=1,t=1,n=1,s=32,o=1,l=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:d};let f=this;s=Math.floor(s),o=Math.floor(o);let m=[],_=[],g=[],M=[],w=0,I=[],S=n/2,y=0;P(),l===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new Gt(_,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(M,2));function P(){let L=new J,B=new J,D=0,x=(t-e)/n;for(let E=0;E<=o;E++){let z=[],k=E/o,W=k*(t-e)+e;for(let F=0;F<=s;F++){let G=F/s,j=G*d+h,ie=Math.sin(j),se=Math.cos(j);B.x=W*ie,B.y=-k*n+S,B.z=W*se,_.push(B.x,B.y,B.z),L.set(ie,x,se).normalize(),g.push(L.x,L.y,L.z),M.push(G,1-k),z.push(w++)}I.push(z)}for(let E=0;E<s;E++)for(let z=0;z<o;z++){let k=I[z][E],W=I[z+1][E],F=I[z+1][E+1],G=I[z][E+1];(e>0||z!==0)&&(m.push(k,W,G),D+=3),(t>0||z!==o-1)&&(m.push(W,F,G),D+=3)}f.addGroup(y,D,0),y+=D}function N(L){let B=w,D=new je,x=new J,E=0,z=L===!0?e:t,k=L===!0?1:-1;for(let F=1;F<=s;F++)_.push(0,S*k,0),g.push(0,k,0),M.push(.5,.5),w++;let W=w;for(let F=0;F<=s;F++){let j=F/s*d+h,ie=Math.cos(j),se=Math.sin(j);x.x=z*se,x.y=S*k,x.z=z*ie,_.push(x.x,x.y,x.z),g.push(0,k,0),D.x=ie*.5+.5,D.y=se*.5*k+.5,M.push(D.x,D.y),w++}for(let F=0;F<s;F++){let G=B+F,j=W+F;L===!0?m.push(j,j+1,G):m.push(j+1,j,G),E+=3}f.addGroup(y,E,L===!0?1:2),y+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ko=class i extends qn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],l=[];h(s),f(n),m(),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(o.slice(),3)),this.setAttribute("uv",new Gt(l,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function h(P){let N=new J,L=new J,B=new J;for(let D=0;D<t.length;D+=3)M(t[D+0],N),M(t[D+1],L),M(t[D+2],B),d(N,L,B,P)}function d(P,N,L,B){let D=B+1,x=[];for(let E=0;E<=D;E++){x[E]=[];let z=P.clone().lerp(L,E/D),k=N.clone().lerp(L,E/D),W=D-E;for(let F=0;F<=W;F++)F===0&&E===D?x[E][F]=z:x[E][F]=z.clone().lerp(k,F/W)}for(let E=0;E<D;E++)for(let z=0;z<2*(D-E)-1;z++){let k=Math.floor(z/2);z%2===0?(g(x[E][k+1]),g(x[E+1][k]),g(x[E][k])):(g(x[E][k+1]),g(x[E+1][k+1]),g(x[E+1][k]))}}function f(P){let N=new J;for(let L=0;L<o.length;L+=3)N.x=o[L+0],N.y=o[L+1],N.z=o[L+2],N.normalize().multiplyScalar(P),o[L+0]=N.x,o[L+1]=N.y,o[L+2]=N.z}function m(){let P=new J;for(let N=0;N<o.length;N+=3){P.x=o[N+0],P.y=o[N+1],P.z=o[N+2];let L=S(P)/2/Math.PI+.5,B=y(P)/Math.PI+.5;l.push(L,1-B)}w(),_()}function _(){for(let P=0;P<l.length;P+=6){let N=l[P+0],L=l[P+2],B=l[P+4],D=Math.max(N,L,B),x=Math.min(N,L,B);D>.9&&x<.1&&(N<.2&&(l[P+0]+=1),L<.2&&(l[P+2]+=1),B<.2&&(l[P+4]+=1))}}function g(P){o.push(P.x,P.y,P.z)}function M(P,N){let L=P*3;N.x=e[L+0],N.y=e[L+1],N.z=e[L+2]}function w(){let P=new J,N=new J,L=new J,B=new J,D=new je,x=new je,E=new je;for(let z=0,k=0;z<o.length;z+=9,k+=6){P.set(o[z+0],o[z+1],o[z+2]),N.set(o[z+3],o[z+4],o[z+5]),L.set(o[z+6],o[z+7],o[z+8]),D.set(l[k+0],l[k+1]),x.set(l[k+2],l[k+3]),E.set(l[k+4],l[k+5]),B.copy(P).add(N).add(L).divideScalar(3);let W=S(B);I(D,k+0,P,W),I(x,k+2,N,W),I(E,k+4,L,W)}}function I(P,N,L,B){B<0&&P.x===1&&(l[N]=P.x-1),L.x===0&&L.z===0&&(l[N]=B/2/Math.PI+.5)}function S(P){return Math.atan2(P.z,-P.x)}function y(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var la=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ca=class i extends qn{constructor(e=[new je(0,-.5),new je(.5,0),new je(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let o=[],l=[],h=[],d=[],f=[],m=1/t,_=new J,g=new je,M=new J,w=new J,I=new J,S=0,y=0;for(let P=0;P<=e.length-1;P++)switch(P){case 0:S=e[P+1].x-e[P].x,y=e[P+1].y-e[P].y,M.x=y*1,M.y=-S,M.z=y*0,I.copy(M),M.normalize(),d.push(M.x,M.y,M.z);break;case e.length-1:I.normalize(),d.push(I.x,I.y,I.z);break;default:S=e[P+1].x-e[P].x,y=e[P+1].y-e[P].y,M.x=y*1,M.y=-S,M.z=y*0,w.copy(M),M.x+=I.x,M.y+=I.y,M.z+=I.z,M.normalize(),d.push(M.x,M.y,M.z),I.copy(w)}for(let P=0;P<=t;P++){let N=n+P*m*s,L=Math.sin(N),B=Math.cos(N);for(let D=0;D<=e.length-1;D++){_.x=e[D].x*L,_.y=e[D].y,_.z=e[D].x*B,l.push(_.x,_.y,_.z),g.x=P/t,g.y=D/(e.length-1),h.push(g.x,g.y);let x=d[3*D+0]*L,E=d[3*D+1],z=d[3*D+0]*B;f.push(x,E,z)}}for(let P=0;P<t;P++)for(let N=0;N<e.length-1;N++){let L=N+P*e.length,B=L,D=L+e.length,x=L+e.length+1,E=L+1;o.push(B,D,E),o.push(x,E,D)}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2)),this.setAttribute("normal",new Gt(f,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Vi=class i extends qn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,l=t/2,h=Math.floor(n),d=Math.floor(s),f=h+1,m=d+1,_=e/h,g=t/d,M=[],w=[],I=[],S=[];for(let y=0;y<m;y++){let P=y*g-l;for(let N=0;N<f;N++){let L=N*_-o;w.push(L,-P,0),I.push(0,0,1),S.push(N/h),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let P=0;P<h;P++){let N=P+f*y,L=P+f*(y+1),B=P+1+f*(y+1),D=P+1+f*y;M.push(N,L,D),M.push(L,B,D)}this.setIndex(M),this.setAttribute("position",new Gt(w,3)),this.setAttribute("normal",new Gt(I,3)),this.setAttribute("uv",new Gt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ua=class i extends qn{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o,thetaStart:l,thetaLength:h},n=Math.floor(n),s=Math.floor(s);let d=[],f=[],m=[],_=[],g=new J,M=new J,w=new J;for(let I=0;I<=n;I++){let S=l+I/n*h;for(let y=0;y<=s;y++){let P=y/s*o;M.x=(e+t*Math.cos(S))*Math.cos(P),M.y=(e+t*Math.cos(S))*Math.sin(P),M.z=t*Math.sin(S),f.push(M.x,M.y,M.z),g.x=e*Math.cos(P),g.y=e*Math.sin(P),w.subVectors(M,g).normalize(),m.push(w.x,w.y,w.z),_.push(y/s),_.push(I/n)}}for(let I=1;I<=n;I++)for(let S=1;S<=s;S++){let y=(s+1)*I+S-1,P=(s+1)*(I-1)+S-1,N=(s+1)*(I-1)+S,L=(s+1)*I+S;d.push(y,P,L),d.push(P,N,L)}this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(m,3)),this.setAttribute("uv",new Gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function av(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var _f={clone:Ur,merge:yn},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ha=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var da=class extends ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qo=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}l=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let d=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let l=0;l!==s;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,l=e+1,h=s[o],d=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case lu:o=e,h=2*t-n;break;case cu:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case lu:l=e,d=2*n-t;break;case cu:l=1,d=n+s[1]-s[0];break;default:l=e-1,d=t}let f=(n-t)*.5,m=this.valueSize;this._weightPrev=f/(t-h),this._weightNext=f/(d-n),this._offsetPrev=o*m,this._offsetNext=l*m}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,M=this._weightNext,w=(n-t)/(s-t),I=w*w,S=I*w,y=-g*S+2*g*I-g*w,P=(1+g)*S+(-1.5-2*g)*I+(-.5+g)*w+1,N=(-1-M)*S+(1.5+M)*I+.5*w,L=M*S-M*I;for(let B=0;B!==h;++B)o[B]=y*l[m+B]+P*l[f+B]+N*l[d+B]+L*l[_+B];return o}},nl=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=(n-t)/(s-t),_=1-m;for(let g=0;g!==h;++g)o[g]=l[f+g]*_+l[d+g]*m;return o}},il=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends rr{interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this.inTangents,_=this.outTangents;if(!m||!_){let w=(n-t)/(s-t),I=1-w;for(let S=0;S!==h;++S)o[S]=l[f+S]*I+l[d+S]*w;return o}let g=h*2,M=e-1;for(let w=0;w!==h;++w){let I=l[f+w],S=l[d+w],y=M*g+w*2,P=_[y],N=_[y+1],L=e*g+w*2,B=m[L],D=m[L+1],x=uv(n,t,P,B,s);o[w]=vf(x,I,N,D,S)}return o}};function vf(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function cv(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function uv(i,e,t,n,s){let o=(i-e)/(s-e);for(let l=0;l<8;l++){let h=vf(o,e,t,n,s)-i;if(Math.abs(h)<1e-10)break;let d=cv(o,e,t,n,s);if(Math.abs(d)<1e-10)break;o=Math.max(0,Math.min(1,o-h/d))}return o}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lo(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lo(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lo(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,l=s-1;for(;o!==s&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==o;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){tt("KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(l!==null&&l>d){tt("KeyframeTrack: Out of order keys.",this,h,d,l),e=!1;break}l=d}if(s!==void 0&&U_(s))for(let h=0,d=s.length;h!==d;++h){let f=s[h];if(isNaN(f)){tt("KeyframeTrack: Value is not a valid number.",this,h,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,o=e.length-1,l=1;for(let h=1;h<o;++h){let d=!1,f=e[h],m=e[h+1];if(f!==m&&(h!==1||f!==e[0]))if(s)d=!0;else{let _=h*n,g=_-n,M=_+n;for(let w=0;w!==n;++w){let I=t[_+w];if(I!==t[g+w]||I!==t[M+w]){d=!0;break}}}if(d){if(h!==l){e[l]=e[h];let _=h*n,g=l*n;for(let M=0;M!==n;++M)t[g+M]=t[_+M]}++l}}if(o>0){e[l]=e[o];for(let h=o*n,d=l*n,f=0;f!==n;++f)t[d+f]=t[h+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Td(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=$o;var sr=class extends Bn{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=$s;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="color";var al=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(n-t)/(s-t),f=e*h;for(let m=f+h;f!==m;f+=4)Rn.slerpFlat(o,0,l,f-h,l,f,d);return o}},fa=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Bn{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=$s;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let s=this,o=!1,l=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&s.onStart!==void 0&&s.onStart(m,l,h),o=!0},this.itemEnd=function(m){l++,s.onProgress!==void 0&&s.onProgress(m,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,_){return f.push(m,_),this},this.removeHandler=function(m){let _=f.indexOf(m);return _!==-1&&f.splice(_,2),this},this.getHandler=function(m){for(let _=0,g=f.length;_<g;_+=2){let M=f[_],w=f[_+1];if(M.global&&(M.lastIndex=0),M.test(m))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new cl,ul=class{constructor(e){this.manager=e!==void 0?e:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pa=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},su=new yt,Ad=new J,Rd=new J,fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,d=s?s.x/o.x:0,f=s?s.y/o.y:0;e.coordinateSystem===os||e.reversedDepth?t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new J,Fo=new Rn,_i=new J,ma=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,Fo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Do,Fo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},er=new J,Cd=new je,Pd=new je,mn=class extends ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let d=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/d,t-=l.offsetY*n/f,s*=l.width/d,n*=l.height/f}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uu=class extends fs{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ga=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,o=0,l=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=l,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hu=class extends fs{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},_a=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},va=class extends ma{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,l=n+e,h=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=m*this.view.offsetY,d=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends fs{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=-90,rs=1,ms=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(is,rs,e,t);s.layers=this.layers,this.add(s);let o=new mn(is,rs,e,t);o.layers=this.layers,this.add(o);let l=new mn(is,rs,e,t);l.layers=this.layers,this.add(l);let h=new mn(is,rs,e,t);h.layers=this.layers,this.add(h);let d=new mn(is,rs,e,t);d.layers=this.layers,this.add(d);let f=new mn(is,rs,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,h,d]=t;for(let f of t)this.remove(f);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,d,f,m]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=I,e.setRenderTarget(n,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,g,M),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},hl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",hv=new RegExp("["+Hu+"]","g"),Wu="[^"+Hu+"]",dv="[^"+Hu.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",Wu),pv=/(WCOD+)?/.source.replace("WCOD",dv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),_v=new RegExp("^"+fv+pv+mv+gv+"$"),vv=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],fu=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);vv.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(t.objectIndex)||No.includes(s)||No.includes(o)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let l=e[s];if(l===void 0){let f=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}if(l[o]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=fu;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);var Id=new yt,xa=class{constructor(e,t,n=0,s=1/0){this.ray=new ta(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Id.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(e,t=!0,n=[]){return pu(e,this,n,t),n.sort(Ld),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)pu(e[s],this,n,t);return n.sort(Ld),n}};function Ld(i,e){return i.distance-e.distance}function pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let l=0,h=o.length;l<h;l++)pu(o[l],e,t,!0)}}var mu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};function Xu(i,e,t,n){let s=xv(n);switch(t){case Fu:return i*e;case vl:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case cr:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case Nu:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Ra:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(i){switch(i){case Pn:case Pu:return{byteLength:1,components:1};case vs:case Iu:case oi:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case ai:case ml:case kn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,e=!1,t=null,n=null;function s(o,l){n=i.requestAnimationFrame(s),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Sv(i){let e=new WeakMap;function t(d,f){let m=d.array,_=d.usage,g=m.byteLength,M=i.createBuffer();i.bindBuffer(f,M),i.bufferData(f,m,_),d.onUploadCallback();let w;if(m instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)w=i.HALF_FLOAT;else if(m instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)w=i.SHORT;else if(m instanceof Uint32Array)w=i.UNSIGNED_INT;else if(m instanceof Int32Array)w=i.INT;else if(m instanceof Int8Array)w=i.BYTE;else if(m instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:M,type:w,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function n(d,f,m){let _=f.array,g=f.updateRanges;if(i.bindBuffer(m,d),g.length===0)i.bufferSubData(m,0,_);else{g.sort(s);let M=0;for(let w=1;w<g.length;w++){let I=g[M],S=g[w];S.start<=I.start+I.count+1?I.count=Math.max(I.count,S.start+S.count-I.start):(++M,g[M]=S)}g.length=M+1;for(let w=0,I=g.length;w<I;w++){let S=g[w];i.bufferSubData(m,S.start*_.BYTES_PER_ELEMENT,_,S.start,S.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(d,f){return d.start-f.start}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);let f=e.get(d);f&&(i.deleteBuffer(f.buffer),e.delete(d))}function h(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,d,f),m.version=d.version}}return{get:o,remove:l,update:h}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,Uv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,xx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Gy=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,eS=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Mv,alphahash_pars_fragment:bv,alphamap_fragment:wv,alphamap_pars_fragment:Ev,alphatest_fragment:Tv,alphatest_pars_fragment:Av,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Pv,batching_vertex:Iv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Fv,iridescence_fragment:Nv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:zv,color_fragment:Vv,color_pars_fragment:Gv,color_pars_vertex:Hv,color_vertex:Wv,common:Xv,defaultnormal_vertex:$v,displacementmap_pars_vertex:qv,displacementmap_vertex:Yv,emissivemap_fragment:Zv,emissivemap_pars_fragment:Jv,colorspace_fragment:Kv,colorspace_pars_fragment:jv,envmap_fragment:Qv,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:rx,fog_pars_vertex:sx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:hx,lights_pars_begin:dx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:_x,lights_physical_fragment:vx,lights_physical_pars_fragment:xx,lights_fragment_begin:yx,lights_fragment_maps:Sx,lights_fragment_end:Mx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Fx,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Hx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Zx,packing:Jx,premultiplied_alpha_fragment:Kx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:ry,shadowmap_vertex:sy,shadowmask_pars_fragment:ay,skinbase_vertex:oy,skinning_pars_vertex:ly,skinning_vertex:cy,skinnormal_vertex:uy,specularmap_fragment:hy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:_y,uv_pars_vertex:vy,uv_vertex:xy,worldpos_vertex:yy,background_vert:Sy,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:wy,cube_vert:Ey,cube_frag:Ty,depth_vert:Ay,depth_frag:Ry,distance_vert:Cy,distance_frag:Py,equirect_vert:Iy,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Fy,meshbasic_vert:Ny,meshbasic_frag:Uy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:ky,meshmatcap_frag:zy,meshnormal_vert:Vy,meshnormal_frag:Gy,meshphong_vert:Hy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:$y,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:Zy,points_frag:Jy,shadow_vert:Ky,shadow_frag:jy,sprite_vert:Qy,sprite_frag:eS},Fa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),o=new Mi({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Lr});o.uniforms.tEquirect.value=t;let l=new ot(s,o),h=t.minFilter;return t.minFilter===Fr&&(t.minFilter=wn),new ms(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ms(1,10,null),this._boxMesh=new ot(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new Fa(i,{minFilter:Fr,generateMipmaps:e,type:oi,colorSpace:qs,depthBuffer:t})}function Ss(i,e,t){return new Mi({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:gn,blending:Lr,depthTest:!1,depthWrite:!1})}function yf(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tS=256,Mf=256,nS=512,Yu=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(jl(6/o),16),tS),h=Math.min(2*l,Mf),d=2/h,f=2/l,m=Math.max(Math.sqrt(Math.max(o*o-f*f/3-d*d/6,0)),.25*f);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=nc(l,!1,!1),n.texture.minFilter=wn);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iS());let g=this._blurMaterial.uniforms;return g.envMap.value=_.texture,g.falloff.value=-.5/(m*m),g.level.value=Math.log2(_.width/h),g.sourceSize.value=h,g.radius.value=l>16?Math.ceil(4*m/d):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===lr?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(jl(s),Mf),nS);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function iS(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ti={basic:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:yn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:yn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:yn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:yn([Ne.points,Ne.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:yn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:yn([Ne.common,Ne.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:yn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:yn([Ne.sprite,Ne.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:yn([Ne.common,Ne.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:yn([Ne.lights,Ne.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ti.physical={uniforms:yn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Ql={r:0,b:0,g:0},rS=new yt,Gf=new st;Gf.set(-1,0,0,0,1,0,0,0,1);function sS(i,e,t,n,s,o){let l=new rt(0),h=s===!0?0:1,d,f,m=null,_=0,g=null,M=new WeakMap,w=null;function I(B){let D=B.isScene===!0?B.background:null;if(D&&D.isTexture){let x=D.mapping;(x===Gi||x===lr||x===Ma||x===ba)&&B.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=S(B):D=e.get(D)}return D}function S(B){let D=B.background,x=M.get(B);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},M.set(B,x));let E=B.backgroundBlurriness;if(x.texture!==D||x.version!==D.pmremVersion||x.blurriness!==E){let z=D.image;if(!(z&&(D.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;w===null&&(w=new Yu(i)),x.renderTarget=w.fromTexture(D,E,x.renderTarget),x.texture!==D&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),D.addEventListener("dispose",x.onTextureDispose),x.texture=D),x.version=D.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function y(B){let D=!1,x=I(B);x===null?N(l,h):x&&x.isColor&&(N(x,1),D=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(B,D){let x=I(D);x&&x.isCubeTexture?(f===void 0&&(f=new ot(new Cn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Ur(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(rS.makeRotationFromEuler(D.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Gf),f.material.toneMapped=_t.getTransfer(x.colorSpace)!==At,(m!==x||_!==x.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=x,_=x.version,g=i.toneMapping),f.layers.enableAll(),B.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(d===void 0&&(d=new ot(new Vi(2,2),new Mi({name:"BackgroundMaterial",uniforms:Ur(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=x,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=_t.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),d.material.uniforms.uvTransform.value.copy(x.matrix),(m!==x||_!==x.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=x,_=x.version,g=i.toneMapping),d.layers.enableAll(),B.unshift(d,d.geometry,d.material,0,0,null))}function N(B,D){B.getRGB(Ql,Gu(i)),t.buffers.color.setClear(Ql.r,Ql.g,Ql.b,D,o)}function L(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),M=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return l},setClearColor:function(B,D=1){l.set(B),h=D,N(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(B){h=B,N(l,h)},render:y,addToRenderList:P,dispose:L}}function aS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),o=s,l=!1;function h(W,F,G,j,ie){let se=!1,K=_(W,j,G,F);o!==K&&(o=K,f(o.object)),se=M(W,j,G,ie),se&&w(W,j,G,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(se||l)&&(l=!1,L(W,F,G,j),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return i.createVertexArray()}function f(W){return i.bindVertexArray(W)}function m(W){return i.deleteVertexArray(W)}function _(W,F,G,j){let ie=j.wireframe===!0,se=n[F.id];se===void 0&&(se={},n[F.id]=se);let K=W.isInstancedMesh===!0?W.id:0,pe=se[K];pe===void 0&&(pe={},se[K]=pe);let ae=pe[G.id];ae===void 0&&(ae={},pe[G.id]=ae);let me=ae[ie];return me===void 0&&(me=g(d()),ae[ie]=me),me}function g(W){let F=[],G=[],j=[];for(let ie=0;ie<t;ie++)F[ie]=0,G[ie]=0,j[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:j,object:W,attributes:{},index:null}}function M(W,F,G,j){let ie=o.attributes,se=F.attributes,K=0,pe=G.getAttributes();for(let ae in pe)if(pe[ae].location>=0){let Fe=ie[ae],Ge=se[ae];if(Ge===void 0&&(ae==="instanceMatrix"&&W.instanceMatrix&&(Ge=W.instanceMatrix),ae==="instanceColor"&&W.instanceColor&&(Ge=W.instanceColor)),Fe===void 0||Fe.attribute!==Ge||Ge&&Fe.data!==Ge.data)return!0;K++}return o.attributesNum!==K||o.index!==j}function w(W,F,G,j){let ie={},se=F.attributes,K=0,pe=G.getAttributes();for(let ae in pe)if(pe[ae].location>=0){let Fe=se[ae];Fe===void 0&&(ae==="instanceMatrix"&&W.instanceMatrix&&(Fe=W.instanceMatrix),ae==="instanceColor"&&W.instanceColor&&(Fe=W.instanceColor));let Ge={};Ge.attribute=Fe,Fe&&Fe.data&&(Ge.data=Fe.data),ie[ae]=Ge,K++}o.attributes=ie,o.attributesNum=K,o.index=j}function I(){let W=o.newAttributes;for(let F=0,G=W.length;F<G;F++)W[F]=0}function S(W){y(W,0)}function y(W,F){let G=o.newAttributes,j=o.enabledAttributes,ie=o.attributeDivisors;G[W]=1,j[W]===0&&(i.enableVertexAttribArray(W),j[W]=1),ie[W]!==F&&(i.vertexAttribDivisor(W,F),ie[W]=F)}function P(){let W=o.newAttributes,F=o.enabledAttributes;for(let G=0,j=F.length;G<j;G++)F[G]!==W[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function N(W,F,G,j,ie,se,K){K===!0?i.vertexAttribIPointer(W,F,G,ie,se):i.vertexAttribPointer(W,F,G,j,ie,se)}function L(W,F,G,j){I();let ie=j.attributes,se=G.getAttributes(),K=F.defaultAttributeValues;for(let pe in se){let ae=se[pe];if(ae.location>=0){let me=ie[pe];if(me===void 0&&(pe==="instanceMatrix"&&W.instanceMatrix&&(me=W.instanceMatrix),pe==="instanceColor"&&W.instanceColor&&(me=W.instanceColor)),me!==void 0){let Fe=me.normalized,Ge=me.itemSize,ut=e.get(me);if(ut===void 0)continue;let de=ut.buffer,Le=ut.type,Be=ut.bytesPerElement,ke=Le===i.INT||Le===i.UNSIGNED_INT||me.gpuType===ml;if(me.isInterleavedBufferAttribute){let we=me.data,Ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Ct=me.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ge=0;ge<ae.locationSize;ge++)y(ae.location+ge,we.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ge=0;ge<ae.locationSize;ge++)S(ae.location+ge);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ge=0;ge<ae.locationSize;ge++)N(ae.location+ge,Ge/ae.locationSize,Le,Fe,Ze*Be,(Ct+Ge/ae.locationSize*ge)*Be,ke)}else{if(me.isInstancedBufferAttribute){for(let we=0;we<ae.locationSize;we++)y(ae.location+we,me.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let we=0;we<ae.locationSize;we++)S(ae.location+we);i.bindBuffer(i.ARRAY_BUFFER,de);for(let we=0;we<ae.locationSize;we++)N(ae.location+we,Ge/ae.locationSize,Le,Fe,Ge*Be,Ge/ae.locationSize*we*Be,ke)}}else if(K!==void 0){let Fe=K[pe];if(Fe!==void 0)switch(Fe.length){case 2:i.vertexAttrib2fv(ae.location,Fe);break;case 3:i.vertexAttrib3fv(ae.location,Fe);break;case 4:i.vertexAttrib4fv(ae.location,Fe);break;default:i.vertexAttrib1fv(ae.location,Fe)}}}}P()}function B(){z();for(let W in n){let F=n[W];for(let G in F){let j=F[G];for(let ie in j){let se=j[ie];for(let K in se)m(se[K].object),delete se[K];delete j[ie]}}delete n[W]}}function D(W){if(n[W.id]===void 0)return;let F=n[W.id];for(let G in F){let j=F[G];for(let ie in j){let se=j[ie];for(let K in se)m(se[K].object),delete se[K];delete j[ie]}}delete n[W.id]}function x(W){for(let F in n){let G=n[F];for(let j in G){let ie=G[j];if(ie[W.id]===void 0)continue;let se=ie[W.id];for(let K in se)m(se[K].object),delete se[K];delete ie[W.id]}}}function E(W){for(let F in n){let G=n[F],j=W.isInstancedMesh===!0?W.id:0,ie=G[j];if(ie!==void 0){for(let se in ie){let K=ie[se];for(let pe in K)m(K[pe].object),delete K[pe];delete ie[se]}delete G[j],Object.keys(G).length===0&&delete n[F]}}}function z(){k(),l=!0,o!==s&&(o=s,f(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:z,resetDefaultState:k,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:I,enableAttribute:S,disableUnusedAttributes:P}}function oS(i,e,t){let n;function s(d){n=d}function o(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawArraysInstanced(n,d,f,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,m);let g=0;for(let M=0;M<m;M++)g+=f[M];t.update(g,n,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function lS(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){let E=x===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==kn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=d(f);m!==f&&(nt("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:w,maxTextureSize:I,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:L,maxSamples:B,samples:D}}function cS(i){let e=this,t=null,n=0,s=!1,o=!1,l=new Un,h=new st,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let M=_.length!==0||g||n!==0||s;return s=g,n=_.length,M},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,M){let w=_.clippingPlanes,I=_.clipIntersection,S=_.clipShadows,y=i.get(_);if(!s||w===null||w.length===0||o&&!S)o?m(null):f();else{let P=o?0:n,N=P*4,L=y.clippingState||null;d.value=L,L=m(w,g,N,M);for(let B=0;B!==N;++B)L[B]=t[B];y.clippingState=L,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=P}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(_,g,M,w){let I=_!==null?_.length:0,S=null;if(I!==0){if(S=d.value,w!==!0||S===null){let y=M+I*4,P=g.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<y)&&(S=new Float32Array(y));for(let N=0,L=M;N!==I;++N,L+=4)l.copy(_[N]).applyMatrix4(P,h),l.normal.toArray(S,L),S[L+3]=l.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,S}}var bf=256,uS=3,hS=20,Hf=256,Wf=16,dS=3,fS=new J,pS=new rt,ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:l=256,position:h=fS}=o,d=this._renderer;this._setSize(l);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let _=d.autoClear,g=d.autoClearColor,M=d.autoClearDepth,w=d.autoClearStencil,I=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,I===null&&(e.background=d.getClearColor(pS));let S=new ms(n,s,m);return S.position.copy(h),S.update(d,e),d.autoClear=_,d.autoClearColor=g,d.autoClearDepth=M,d.autoClearStencil=w,e.background=I,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,jl(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===lr?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-uS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mS(),this._integrationMaterial=gS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Wf);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-dS)o.roughness.value=h,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let d=h>0?Math.log2(t)+.5*Math.log2(6/(Hf*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=d,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_S());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,n)}};function mS(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function gS(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function _S(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hS}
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
	`)}function vS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(g,M=!1){return g==null?null:M?l(g):o(g)}function o(g){if(g&&g.isTexture){let M=g.mapping;if(M===Ma||M===ba)if(e.has(g)){let w=e.get(g).texture;return h(w,g.mapping)}else{let w=g.image;if(w&&w.height>0){let I=new Fa(w.height);return I.fromEquirectangularTexture(i,g),e.set(g,I),g.addEventListener("dispose",f),h(I.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let M=g.mapping,w=M===Ma||M===ba,I=M===Gi||M===lr;if(w||I){let S=t.get(g),y=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return n===null&&(n=new ys(i)),S=w?n.fromEquirectangular(g,S):n.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),S.texture;if(S!==void 0)return S.texture;{let P=g.image;return w&&P&&P.height>0||I&&P&&d(P)?(n===null&&(n=new ys(i)),S=w?n.fromEquirectangular(g):n.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),g.addEventListener("dispose",m),S.texture):null}}}return g}function h(g,M){return M===Ma?g.mapping=Gi:M===ba&&(g.mapping=lr),g}function d(g){let M=0,w=6;for(let I=0;I<w;I++)g[I]!==void 0&&M++;return M===w}function f(g){let M=g.target;M.removeEventListener("dispose",f);let w=e.get(M);w!==void 0&&(e.delete(M),w.dispose())}function m(g){let M=g.target;M.removeEventListener("dispose",m);let w=t.get(M);w!==void 0&&(t.delete(M),w.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function xS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function yS(i,e,t,n){let s={},o=new WeakMap,l=new FinalizationRegistry(w=>delete s[w]);function h(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(let S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",h),delete s[w.id],l.unregister(w);let I=o.get(w);I&&(e.remove(I),o.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function f(w,I){return s[I.id]!==void 0||(I.addEventListener("dispose",h),s[I.id]=new WeakRef(I),l.register(I,I.id,I),t.memory.geometries++),I}function m(w){let I=w.attributes;for(let S in I)e.update(I[S],i.ARRAY_BUFFER)}function _(w){let I=w.index,S=w.attributes.position,y=0;if(S===void 0)return;let P=I!==null?I.count:S.count-1,N=S.count>=65535?ea:Qs,L=new N(Math.ceil(P/3)*6,1),B=L.array;if(I!==null){let x=I.array;y=I.version;for(let E=0,z=0;E<P;E+=3){let k=x[E+0],W=x[E+1],F=x[E+2];B[z++]=k,B[z++]=W,B[z++]=W,B[z++]=F,B[z++]=F,B[z++]=k}}else{y=S.version;for(let x=0,E=0;x<P;x+=3){let z=x+0,k=x+1,W=x+2;B[E++]=z,B[E++]=k,B[E++]=k,B[E++]=W,B[E++]=W,B[E++]=z}}L.version=y;let D=o.get(w);D&&e.remove(D),o.set(w,L)}function g(w){let I=o.get(w);if(I){let S=w.index;S!==null&&I.version<S.version&&_(w)}else _(w);return o.get(w)}function M(){for(let w in s){let I=s[w].deref();I!==void 0&&d(I)}}return{get:f,update:m,getWireframeAttribute:g,dispose:M}}function SS(i,e,t){let n;function s(_){n=_}let o,l;function h(_){o=_.type,l=_.bytesPerElement}function d(_,g){i.drawElements(n,g,o,_*l),t.update(g,n,1)}function f(_,g,M){M!==0&&(i.drawElementsInstanced(n,g,o,_*l,M),t.update(g,n,M))}function m(_,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,_,0,M);let I=0;for(let S=0;S<M;S++)I+=g[S];t.update(I,n,1)}this.setMode=s,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=m}function MS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:tt("WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bS(i,e,t){let n=new WeakMap,s=new Ot;function o(l,h,d){let f=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==_){let z=function(){x.dispose(),n.delete(h),h.removeEventListener("dispose",z)};g!==void 0&&g.texture.dispose();let M=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,I=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],N=0;M===!0&&(N=1),w===!0&&(N=2),I===!0&&(N=3);let L=h.attributes.position.count*N,B=1;L>e.maxTextureSize&&(B=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let D=new Float32Array(L*B*4*_),x=new Ks(D,L,B,_);x.type=kn,x.needsUpdate=!0;let E=N*4;for(let k=0;k<_;k++){let W=S[k],F=y[k],G=P[k],j=L*B*4*k;for(let ie=0;ie<W.count;ie++){let se=ie*E;M===!0&&(s.fromBufferAttribute(W,ie),D[j+se+0]=s.x,D[j+se+1]=s.y,D[j+se+2]=s.z,D[j+se+3]=0),w===!0&&(s.fromBufferAttribute(F,ie),D[j+se+4]=s.x,D[j+se+5]=s.y,D[j+se+6]=s.z,D[j+se+7]=0),I===!0&&(s.fromBufferAttribute(G,ie),D[j+se+8]=s.x,D[j+se+9]=s.y,D[j+se+10]=s.z,D[j+se+11]=G.itemSize===4?s.w:1)}}g={count:_,texture:x,size:new je(L,B)},n.set(h,g),h.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let M=0;for(let I=0;I<f.length;I++)M+=f[I];let w=h.morphTargetsRelative?1:1-M;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function wS(i,e,t,n,s){let o=new WeakMap;function l(f){let m=s.render.frame,_=f.geometry,g=e.get(f,_);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==m&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),o.set(f,m))),f.isSkinnedMesh){let M=f.skeleton;o.get(M)!==m&&(M.update(),o.set(M,m))}return g}function h(){o=new WeakMap}function d(f){let m=f.target;m.removeEventListener("dispose",d),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var ES={[Mu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Au]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function TS(i,e,t,n,s,o){let l=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,f=null,m=new qn;m.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let _=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new ot(m,_),M=new va(-1,1,1,-1,0,1),w=null,I=null,S=!1,y,P=null,N=[],L=!1,B=performance.now();this.setSize=function(D,x){l.setSize(D,x),h!==null&&h.setSize(D,x),d!==null&&d.setSize(D,x);for(let E=0;E<N.length;E++){let z=N[E];z.setSize&&z.setSize(D,x)}},this.setEffects=function(D){N=D,L=N.length>0&&N[0].isRenderPass===!0;let x=l.width,E=l.height;N.length>0&&h===null&&(h=new On(x,E,{type:oi,depthBuffer:!1,stencilBuffer:!1}),d=new On(x,E,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&N.some(k=>k.needsDepthTexture===!0);z!==(l.depthTexture!==null)&&(z===!0&&f===null&&(f=new zi(x,E),o===!0&&(f.format=wi,f.type=Nr)),l.dispose(),l.depthTexture=z?f:null,l.resolveDepthBuffer=z,l.storeMultisampledDepthBuffer=z);for(let k=0;k<N.length;k++){let W=N[k];W.setSize&&W.setSize(x,E),z&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(f)}},this.begin=function(D,x){if(S||D.toneMapping===bi&&N.length===0)return!1;if(P=x,x!==null){let E=x.width,z=x.height;(l.width!==E||l.height!==z)&&this.setSize(E,z)}return L===!1&&D.setRenderTarget(l),y=D.toneMapping,D.toneMapping=bi,!0},this.hasRenderPass=function(){return L},this.end=function(D){D.toneMapping=y,S=!0;let x=performance.now(),E=(x-B)/1e3;B=x;let z=l,k=h;for(let W=0;W<N.length;W++){let F=N[W];F.enabled!==!1&&(F.render(D,k,z,E),F.needsSwap!==!1&&(z=k,k=k===h?d:h))}if(w!==D.outputColorSpace||I!==D.toneMapping){w=D.outputColorSpace,I=D.toneMapping,_.defines={},_t.getTransfer(w)===At&&(_.defines.SRGB_TRANSFER="");let W=ES[I];W&&(_.defines[W]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=z.texture,D.setRenderTarget(P),D.render(g,M),P=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),_.dispose()}}var Xf=new En,$f=new zi(1,1),qf=new aa(1),Yf=new Ks,Zf=new Zo,Jf=new ra,wf=[],Ef=[],Tf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=wf[s];if(o===void 0&&(o=new Float32Array(s),wf[s]=o),e!==0){n.toArray(o,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(o,h)}return o}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=Ef[e];t===void 0&&(t=new Int32Array(e),Ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function AS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function CS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function PS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function IS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),rn(t,n)}}function LS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),rn(t,n)}}function DS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),rn(t,n)}}function FS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function US(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function BS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function VS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=Bu,i.needsUpdate=!0),i}function GS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=sc($f):o=Xf,t.setTexture2D(e||o,s)}function HS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function WS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(qf):o=Jf,t.setTextureCube(e||o,s)}function XS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function $S(i){switch(i){case 5126:return AS;case 35664:return RS;case 35665:return CS;case 35666:return PS;case 35674:return IS;case 35675:return LS;case 35676:return DS;case 5124:case 35670:return FS;case 35667:case 35671:return NS;case 35668:case 35672:return US;case 35669:case 35673:return OS;case 5125:return BS;case 36294:return kS;case 36295:return zS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return GS;case 35679:case 36299:case 36307:return HS;case 35680:case 36300:case 36308:case 36293:return WS;case 36289:case 36303:case 36311:case 36292:return XS}}function qS(i,e){i.uniform1fv(this.addr,e)}function YS(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function ZS(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function JS(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function KS(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jS(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function QS(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function eM(i,e){i.uniform1iv(this.addr,e)}function tM(i,e){i.uniform2iv(this.addr,e)}function nM(i,e){i.uniform3iv(this.addr,e)}function iM(i,e){i.uniform4iv(this.addr,e)}function rM(i,e){i.uniform1uiv(this.addr,e)}function sM(i,e){i.uniform2uiv(this.addr,e)}function aM(i,e){i.uniform3uiv(this.addr,e)}function oM(i,e){i.uniform4uiv(this.addr,e)}function lM(i,e,t){let n=this.cache,s=e.length,o=rc(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=sc($f):l=Xf;for(let h=0;h!==s;++h)t.setTexture2D(e[h]||l,o[h])}function cM(i,e,t){let n=this.cache,s=e.length,o=rc(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||Zf,o[l])}function uM(i,e,t){let n=this.cache,s=e.length,o=rc(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=sc(qf):l=Jf;for(let h=0;h!==s;++h)t.setTextureCube(e[h]||l,o[h])}function hM(i,e,t){let n=this.cache,s=e.length,o=rc(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||Yf,o[l])}function dM(i){switch(i){case 5126:return qS;case 35664:return YS;case 35665:return ZS;case 35666:return JS;case 35674:return KS;case 35675:return jS;case 35676:return QS;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return rM;case 36294:return sM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return hM}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$S(t.type)}},Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function Cf(i,e){i.seq.push(e),i.map[e.id]=e}function fM(i,e,t){let n=i.name,s=n.length;for($u.lastIndex=0;;){let o=$u.exec(n),l=$u.lastIndex,h=o[1],d=o[2]==="]",f=o[3];if(d&&(h=h|0),f===void 0||f==="["&&l+2===s){Cf(t,f===void 0?new Zu(h,i,e):new Ju(h,i,e));break}else{let _=t.map[h];_===void 0&&(_=new Ku(h),Cf(t,_)),t=_}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),d=e.getUniformLocation(t,h.name);fM(h,d,this)}let s=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){let h=t[o],d=n[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let l=e[s];l.id in t&&n.push(l)}return n}};function Pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pM=37297,mM=0;function gM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var If=new st;function _M(i){_t._getMatrix(If,_t.workingColorSpace,i);let e=`mat3( ${If.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Ys:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+gM(i.getShaderSource(e),h)}else return o}function vM(i,e){let t=_M(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[Mu]:"Linear",[bu]:"Reinhard",[wu]:"Cineon",[Eu]:"ACESFilmic",[Au]:"AgX",[Sa]:"Neutral",[Tu]:"Custom"};function yM(i,e){let t=xM[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new J;function SM(){_t.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function bM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function Da(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(EM,TM)}function TM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(AM,RM)}function RM(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Uf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var CM={[ya]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function PM(i){return CM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[lr]:"ENVMAP_MODE_REFRACTION"};function LM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[fl]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function FM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":DM[i.combine]||"ENVMAP_BLENDING_NONE"}function NM(i,e,t,n){let s=i.getContext(),o=t.defines,l=t.vertexShader,h=t.fragmentShader,d=PM(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=LM(t),_=FM(t),g=MM(t),M=bM(o),w=s.createProgram(),I,S,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Da).join(`
`),I.length>0&&(I+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Da).join(`
`),S.length>0&&(S+=`
`)):(I=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),S=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ft.tonemapping_pars_fragment:"",t.toneMapping!==bi?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,vM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),l=ju(l),l=Df(l,t),l=Ff(l,t),h=ju(h),h=Df(h,t),h=Ff(h,t),l=Nf(l),h=Nf(h),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,I=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,S=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let P=y+I+l,N=y+S+h,L=Pf(s,s.VERTEX_SHADER,P),B=Pf(s,s.FRAGMENT_SHADER,N);s.attachShader(w,L),s.attachShader(w,B),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function D(k){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(w)||"",F=s.getShaderInfoLog(L)||"",G=s.getShaderInfoLog(B)||"",j=W.trim(),ie=F.trim(),se=G.trim(),K=!0,pe=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,L,B);else{let ae=Lf(s,L,"vertex"),me=Lf(s,B,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+ae+`
`+me)}else j!==""?nt("WebGLProgram: Program Info Log:",j):(ie===""||se==="")&&(pe=!1);pe&&(k.diagnostics={runnable:K,programLog:j,vertexShader:{log:ie,prefix:I},fragmentShader:{log:se,prefix:S}})}s.deleteShader(L),s.deleteShader(B),x=new xs(s,w),E=wM(s,w)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(w,pM)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=B,this}var UM=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=UM++,this.code=e,this.usedTimes=0}};function OM(i){return i===cr||i===Ra||i===Ca}function BM(i,e,t,n,s,o){let l=new us,h=new Qu,d=new Set,f=[],m=new Map,_=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return d.add(x),x===0?"uv":`uv${x}`}function w(x,E,z,k,W,F){let G=k.fog,j=W.geometry,ie=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||ie,se),pe=g[x.type],ae=n.precision;x.precision!==null&&(ae=n.getMaxPrecision(x.precision),ae!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",ae,"instead."));let me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Fe=me!==void 0?me.length:0,Ge=0;j.morphAttributes.position!==void 0&&(Ge=1),j.morphAttributes.normal!==void 0&&(Ge=2),j.morphAttributes.color!==void 0&&(Ge=3);let ut,de,Le,Be;if(pe){let Te=Ti[pe];ut=Te.vertexShader,de=Te.fragmentShader}else{ut=x.vertexShader,de=x.fragmentShader;let Te=h.getVertexShaderStage(x),at=h.getFragmentShaderStage(x);h.update(x,Te,at),Le=Te.id,Be=at.id}let ke=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ze=W.isInstancedMesh===!0,Ct=W.isBatchedMesh===!0,ge=!!x.map,Ue=!!x.matcap,Dt=!!K,ht=Dt&&K.isPMREMTexture===!0,Pt=!!x.aoMap,kt=!!x.lightMap,on=!!x.bumpMap&&x.wireframe===!1,Ft=!!x.normalMap,Ln=!!x.displacementMap,tn=!!x.emissiveMap,Sn=!!x.metalnessMap,Jt=!!x.roughnessMap,ln=x.anisotropy>0,$=x.clearcoat>0,Kt=x.diffuseRoughness>0,It=x.dispersion>0,Rt=x.retroreflectivity>0,be=x.iridescence>0,St=x.sheen>0,Ye=x.transmission>0,it=ln&&!!x.anisotropyMap,U=$&&!!x.clearcoatMap,R=$&&!!x.clearcoatNormalMap,te=$&&!!x.clearcoatRoughnessMap,ye=Kt&&!!x.diffuseRoughnessMap,fe=be&&!!x.iridescenceMap,Ee=be&&!!x.iridescenceThicknessMap,Ce=St&&!!x.sheenColorMap,le=St&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Ae=!!x.specularColorMap,Ve=!!x.specularIntensityMap,V=Ye&&!!x.transmissionMap,oe=Ye&&!!x.thicknessMap,_e=!!x.gradientMap,Y=!!x.alphaMap,Z=x.alphaTest>0,Re=!!x.alphaHash,Je=!!x.extensions,ve=bi;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Qe=ht?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Xe={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:de,defines:x.defines,customVertexShaderID:Le,customFragmentShaderID:Be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ae,batching:Ct,batchingColor:Ct&&W._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&W.instanceColor!==null,instancingMorph:Ze&&W.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ge,matcap:Ue,envMap:Dt,envMapMode:Dt&&K.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qe.length-1:null,envMapSize:ht?Qe[0].width:null,aoMap:Pt,lightMap:kt,bumpMap:on,normalMap:Ft,displacementMap:Ln,emissiveMap:tn,normalMapObjectSpace:Ft&&x.normalMapType===rf,normalMapTangentSpace:Ft&&x.normalMapType===Pa,packedNormalMap:Ft&&x.normalMapType===Pa&&OM(x.normalMap.format),metalnessMap:Sn,roughnessMap:Jt,anisotropy:ln,anisotropyMap:it,clearcoat:$,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:te,diffuseRoughness:Kt,diffuseRoughnessMap:ye,dispersion:It,retroreflection:Rt,iridescence:be,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:St,sheenColorMap:Ce,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Ae,specularIntensityMap:Ve,transmission:Ye,transmissionMap:V,thicknessMap:oe,gradientMap:_e,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:Y,alphaTest:Z,alphaHash:Re,combine:x.combine,mapUv:ge&&M(x.map.channel),aoMapUv:Pt&&M(x.aoMap.channel),lightMapUv:kt&&M(x.lightMap.channel),bumpMapUv:on&&M(x.bumpMap.channel),normalMapUv:Ft&&M(x.normalMap.channel),displacementMapUv:Ln&&M(x.displacementMap.channel),emissiveMapUv:tn&&M(x.emissiveMap.channel),metalnessMapUv:Sn&&M(x.metalnessMap.channel),roughnessMapUv:Jt&&M(x.roughnessMap.channel),anisotropyMapUv:it&&M(x.anisotropyMap.channel),clearcoatMapUv:U&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&M(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&M(x.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&M(x.sheenRoughnessMap.channel),specularMapUv:ce&&M(x.specularMap.channel),specularColorMapUv:Ae&&M(x.specularColorMap.channel),specularIntensityMapUv:Ve&&M(x.specularIntensityMap.channel),transmissionMapUv:V&&M(x.transmissionMap.channel),thicknessMapUv:oe&&M(x.thicknessMap.channel),alphaMapUv:Y&&M(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ft||ln),vertexNormals:!!j.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(ge||Y),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||j.attributes.normal===void 0&&Ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:we,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:ge&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:tn&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=d.has(1),Xe.vertexUv2s=d.has(2),Xe.vertexUv3s=d.has(3),d.clear(),Xe}function I(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(S(E,x),y(E,x)),E.push(x.customProgramCacheKey),E.join()}function S(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){l.disableAll(),E.instancing&&l.enable(0),E.instancingColor&&l.enable(1),E.instancingMorph&&l.enable(2),E.matcap&&l.enable(3),E.envMap&&l.enable(4),E.normalMapObjectSpace&&l.enable(5),E.normalMapTangentSpace&&l.enable(6),E.clearcoat&&l.enable(7),E.iridescence&&l.enable(8),E.alphaTest&&l.enable(9),E.vertexColors&&l.enable(10),E.vertexAlphas&&l.enable(11),E.vertexUv1s&&l.enable(12),E.vertexUv2s&&l.enable(13),E.vertexUv3s&&l.enable(14),E.vertexTangents&&l.enable(15),E.anisotropy&&l.enable(16),E.alphaHash&&l.enable(17),E.batching&&l.enable(18),E.dispersion&&l.enable(19),E.retroreflection&&l.enable(24),E.diffuseRoughness&&l.enable(25),E.batchingColor&&l.enable(20),E.gradientMap&&l.enable(21),E.packedNormalMap&&l.enable(22),E.vertexNormals&&l.enable(23),x.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reversedDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),E.numLightProbeGrids>0&&l.enable(22),E.hasPositionAttribute&&l.enable(23),x.push(l.mask)}function P(x){let E=g[x.type],z;if(E){let k=Ti[E];z=_f.clone(k.uniforms)}else z=x.uniforms;return z}function N(x,E){let z=m.get(E);return z!==void 0?++z.usedTimes:(z=new NM(i,E,x,s),f.push(z),m.set(E,z)),z}function L(x){if(--x.usedTimes===0){let E=f.indexOf(x);f[E]=f[f.length-1],f.pop(),m.delete(x.cacheKey),x.destroy()}}function B(x){h.remove(x)}function D(){h.dispose()}return{getParameters:w,getProgramCacheKey:I,getUniforms:P,acquireProgram:N,releaseProgram:L,releaseShaderCache:B,programs:f,dispose:D}}function kM(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function s(l,h,d){i.get(l)[h]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function zM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function h(g,M,w,I,S,y){let P=i[e];return P===void 0?(P={id:g.id,object:g,geometry:M,material:w,materialVariant:l(g),groupOrder:I,renderOrder:g.renderOrder,z:S,group:y},i[e]=P):(P.id=g.id,P.object=g,P.geometry=M,P.material=w,P.materialVariant=l(g),P.groupOrder=I,P.renderOrder=g.renderOrder,P.z=S,P.group=y),e++,P}function d(g,M,w,I,S,y,P){P.reversedDepth===!0&&(S=-S);let N=h(g,M,w,I,S,y);w.transmission>0?n.push(N):w.transparent===!0?s.push(N):t.push(N)}function f(g,M,w,I,S,y){let P=h(g,M,w,I,S,y);w.transmission>0?n.unshift(P):w.transparent===!0?s.unshift(P):t.unshift(P)}function m(g,M){t.length>1&&t.sort(g||zM),n.length>1&&n.sort(M||Of),s.length>1&&s.sort(M||Of)}function _(){for(let g=e,M=i.length;g<M;g++){let w=i[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:d,unshift:f,finish:_,sort:m}}function VM(){let i=new WeakMap;function e(n,s){let o=i.get(n),l;return o===void 0?(l=new Bf,i.set(n,[l])):s>=o.length?(l=new Bf,o.push(l)):l=o[s],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function GM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new rt};break;case"SpotLight":t={position:new J,direction:new J,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var WM=0;function XM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $M(i){let e=new GM,t=HM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,o=new yt,l=new yt;function h(f){let m=0,_=0,g=0,M=0,w=0,I=0,S=0,y=0,P=0,N=0,L=0,B=0,D=0,x=0,E=0,z=0;f.sort(XM);for(let W=0,F=f.length;W<F;W++){let G=f[W],j=G.color,ie=G.intensity,se=G.distance,K=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===cr?K=G.shadow.map.texture:K=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)m+=j.r*ie,_+=j.g*ie,g+=j.b*ie;else if(G.isSunLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ae=G.shadow,me=t.get(G);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[w]=me,n.sunShadowMap[w]=K;let Fe=ae.getViewportCount();for(let Ge=0;Ge<Fe;Ge++)n.sunShadowMatrix[I+Ge]=ae.getMatrix(Ge),n.sunShadowCascade[I+Ge]=ae._cascadeData[Ge];I+=Fe,w++}n.sun[M]=pe,M++}else if(G.isDirectionalLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ae=G.shadow,me=t.get(G);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,n.directionalShadow[S]=me,n.directionalShadowMap[S]=K,n.directionalShadowMatrix[S]=G.shadow.matrix,B++}n.directional[S]=pe,S++}else if(G.isSpotLight){let pe=e.get(G);pe.position.setFromMatrixPosition(G.matrixWorld),pe.color.copy(j).multiplyScalar(ie),pe.distance=se,pe.coneCos=Math.cos(G.angle),pe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),pe.decay=G.decay,n.spot[P]=pe;let ae=G.shadow;if(G.map&&(n.spotLightMap[E]=G.map,E++,ae.updateMatrices(G),G.castShadow&&z++),n.spotLightMatrix[P]=ae.matrix,G.castShadow){let me=t.get(G);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,n.spotShadow[P]=me,n.spotShadowMap[P]=K,x++}P++}else if(G.isRectAreaLight){let pe=e.get(G);pe.color.copy(j).multiplyScalar(ie),pe.halfWidth.set(G.width*.5,0,0),pe.halfHeight.set(0,G.height*.5,0),n.rectArea[N]=pe,N++}else if(G.isPointLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),pe.distance=G.distance,pe.decay=G.decay,G.castShadow){let ae=G.shadow,me=t.get(G);me.shadowIntensity=ae.intensity,me.shadowBias=ae.bias,me.shadowNormalBias=ae.normalBias,me.shadowRadius=ae.radius,me.shadowMapSize=ae.mapSize,me.shadowCameraNear=ae.camera.near,me.shadowCameraFar=ae.camera.far,n.pointShadow[y]=me,n.pointShadowMap[y]=K,n.pointShadowMatrix[y]=G.shadow.matrix,D++}n.point[y]=pe,y++}else if(G.isHemisphereLight){let pe=e.get(G);pe.skyColor.copy(G.color).multiplyScalar(ie),pe.groundColor.copy(G.groundColor).multiplyScalar(ie),n.hemi[L]=pe,L++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=_,n.ambient[2]=g;let k=n.hash;(k.sunLength!==M||k.directionalLength!==S||k.pointLength!==y||k.spotLength!==P||k.rectAreaLength!==N||k.hemiLength!==L||k.numSunShadows!==w||k.numDirectionalShadows!==B||k.numPointShadows!==D||k.numSpotShadows!==x||k.numSpotMaps!==E)&&(n.sun.length=M,n.directional.length=S,n.spot.length=P,n.rectArea.length=N,n.point.length=y,n.hemi.length=L,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-z,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=z,k.sunLength=M,k.directionalLength=S,k.pointLength=y,k.spotLength=P,k.rectAreaLength=N,k.hemiLength=L,k.numSunShadows=w,k.numDirectionalShadows=B,k.numPointShadows=D,k.numSpotShadows=x,k.numSpotMaps=E,n.version=WM++)}function d(f,m){let _=0,g=0,M=0,w=0,I=0,S=0,y=m.matrixWorldInverse;for(let P=0,N=f.length;P<N;P++){let L=f[P];if(L.isSunLight){let B=n.sun[_];B.direction.setFromMatrixPosition(L.matrixWorld),B.direction.transformDirection(y),_++}else if(L.isDirectionalLight){let B=n.directional[g];B.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(y),g++}else if(L.isSpotLight){let B=n.spot[w];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(y),B.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(y),w++}else if(L.isRectAreaLight){let B=n.rectArea[I];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(y),l.identity(),o.copy(L.matrixWorld),o.premultiply(y),l.extractRotation(o),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),B.halfWidth.applyMatrix4(l),B.halfHeight.applyMatrix4(l),I++}else if(L.isPointLight){let B=n.point[M];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(y),M++}else if(L.isHemisphereLight){let B=n.hemi[S];B.direction.setFromMatrixPosition(L.matrixWorld),B.direction.transformDirection(y),S++}}}return{setup:h,setupView:d,state:n}}function kf(i){let e=new $M(i),t=[],n=[],s=[];function o(_){m.camera=_,t.length=0,n.length=0,s.length=0}function l(_){_.isLightProbeGrid?s.push(_):t.push(_)}function h(_){n.push(_)}function d(){e.setup(t),s.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function f(_){e.setupView(t,_)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:h}}function qM(i){let e=new WeakMap;function t(s,o=0){let l=e.get(s),h;return l===void 0?(h=new kf(i),e.set(s,[h])):o>=l.length?(h=new kf(i),l.push(h)):h=l[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,JM=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],KM=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],zf=new yt,La=new J,qu=new J;function jM(i,e,t){let n=new nr,s=new je,o=new je,l=new Ot,h=new Qo,d=new el,f={},m=t.maxTextureSize,_={[or]:gn,[gn]:or,[Yn]:Yn},g=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),M=g.clone();M.defines.HORIZONTAL_PASS=1;let w=new qn;w.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new ot(w,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let y=this.type;this.render=function(D,x,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;this.type===dl&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let z=i.getRenderTarget(),k=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Lr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=y!==this.type;G&&x.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ie=>ie.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ie=D.length;j<ie;j++){let se=D[j],K=se.shadow;if(K===void 0){nt("WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let pe=K.getFrameExtents();s.multiply(pe),o.copy(K.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/pe.x),s.x=o.x*pe.x,K.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/pe.y),s.y=o.y*pe.y,K.mapSize.y=o.y));let ae=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ae,K.map===null||G===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===gs){if(se.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new On(s.x,s.y,{format:cr,type:oi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),K.map.texture.name=se.name+".shadowMap",K.map.depthTexture=new zi(s.x,s.y,kn),K.map.depthTexture.name=se.name+".shadowMapDepth",K.map.depthTexture.format=xi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ht,K.map.depthTexture.magFilter=Ht}else se.isPointLight?(K.map=new Fa(s.x),K.map.depthTexture=new aa(s.x,ai)):(K.map=new On(s.x,s.y),K.map.depthTexture=new zi(s.x,s.y,ai)),K.map.depthTexture.name=se.name+".shadowMap",K.map.depthTexture.format=xi,this.type===ya?(K.map.depthTexture.compareFunction=ae?Ou:Uu,K.map.depthTexture.minFilter=wn,K.map.depthTexture.magFilter=wn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ht,K.map.depthTexture.magFilter=Ht);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let me=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();se.isPointLight!==!0&&K.updateMatrices(se,E);let Fe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:E.layers;for(let Ge=0;Ge<me;Ge++){let ut=K.getCamera(Ge);if(se.isPointLight){let de=K.camera,Le=K.matrix,Be=se.distance||de.far;Be!==de.far&&(de.far=Be,de.updateProjectionMatrix()),La.setFromMatrixPosition(se.matrixWorld),de.position.copy(La),qu.copy(de.position),qu.add(JM[Ge]),de.up.copy(KM[Ge]),de.lookAt(qu),de.updateMatrixWorld(),Le.makeTranslation(-La.x,-La.y,-La.z),zf.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),K._frustum.setFromProjectionMatrix(zf,de.coordinateSystem,de.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(K.map),i.clear());let de=K.getViewport(Ge);l.set(o.x*de.x,o.y*de.y,o.x*de.z,o.y*de.w),F.viewport(l)}n=K.getFrustum(Ge),L(x,E,ut,se,Fe,this.type)}K.isPointLightShadow!==!0&&this.type===gs&&P(K,E),K.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(z,k,W)};function P(D,x){let E=e.update(I);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null?D.mapPass=new On(s.x,s.y,{format:cr,type:oi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(x,null,E,g,I,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value.set(D.map.width,D.map.height),M.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(x,null,E,M,I,null)}function N(D,x,E,z){let k=null,W=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(W!==void 0)k=W;else if(k=E.isPointLight===!0?d:h,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=k.uuid,G=x.uuid,j=f[F];j===void 0&&(j={},f[F]=j);let ie=j[G];ie===void 0&&(ie=k.clone(),j[G]=ie,x.addEventListener("dispose",B)),k=ie}if(k.visible=x.visible,k.wireframe=x.wireframe,z===gs?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:_[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let F=i.properties.get(k);F.light=E}return k}function L(D,x,E,z,k,W){if(D.visible===!1)return;if(D.layers.test(k)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&W===gs)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);let j=e.update(D),ie=D.material;if(Array.isArray(ie)){let se=j.groups;for(let K=0,pe=se.length;K<pe;K++){let ae=se[K],me=ie[ae.materialIndex];if(me&&me.visible){let Fe=N(D,me,z,W);D.onBeforeShadow(i,D,x,E,j,Fe,ae),i.renderBufferDirect(E,null,j,Fe,D,ae),D.onAfterShadow(i,D,x,E,j,Fe,ae)}}}else if(ie.visible){let se=N(D,ie,z,W);D.onBeforeShadow(i,D,x,E,j,se,null),i.renderBufferDirect(E,null,j,se,D,null),D.onAfterShadow(i,D,x,E,j,se,null)}}let G=D.children;for(let j=0,ie=G.length;j<ie;j++)L(G[j],x,E,z,k,W)}function B(D){D.target.removeEventListener("dispose",B);for(let E in f){let z=f[E],k=D.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function QM(i,e){function t(){let V=!1,oe=new Ot,_e=null,Y=new Ot(0,0,0,0);return{setMask:function(Z){_e!==Z&&!V&&(i.colorMask(Z,Z,Z,Z),_e=Z)},setLocked:function(Z){V=Z},setClear:function(Z,Re,Je,ve,Qe){Qe===!0&&(Z*=ve,Re*=ve,Je*=ve),oe.set(Z,Re,Je,ve),Y.equals(oe)===!1&&(i.clearColor(Z,Re,Je,ve),Y.copy(oe))},reset:function(){V=!1,_e=null,Y.set(-1,0,0,0)}}}function n(){let V=!1,oe=!1,_e=null,Y=null,Z=null;return{setReversed:function(Re){if(oe!==Re){let Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),oe=Re;let ve=Z;Z=null,this.setClear(ve)}},getReversed:function(){return oe},setTest:function(Re){Re?we(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(Re){_e!==Re&&!V&&(i.depthMask(Re),_e=Re)},setFunc:function(Re){if(oe&&(Re=mf[Re]),Y!==Re){switch(Re){case Bo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=Re}},setLocked:function(Re){V=Re},setClear:function(Re){Z!==Re&&(Z=Re,oe&&(Re=1-Re),i.clearDepth(Re))},reset:function(){V=!1,_e=null,Y=null,Z=null,oe=!1}}}function s(){let V=!1,oe=null,_e=null,Y=null,Z=null,Re=null,Je=null,ve=null,Qe=null;return{setTest:function(Xe){V||(Xe?we(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!V&&(i.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,Te,at){(_e!==Xe||Y!==Te||Z!==at)&&(i.stencilFunc(Xe,Te,at),_e=Xe,Y=Te,Z=at)},setOp:function(Xe,Te,at){(Re!==Xe||Je!==Te||ve!==at)&&(i.stencilOp(Xe,Te,at),Re=Xe,Je=Te,ve=at)},setLocked:function(Xe){V=Xe},setClear:function(Xe){Qe!==Xe&&(i.clearStencil(Xe),Qe=Xe)},reset:function(){V=!1,oe=null,_e=null,Y=null,Z=null,Re=null,Je=null,ve=null,Qe=null}}}let o=new t,l=new n,h=new s,d={},f=new WeakMap,m={},_={},g={},M=new WeakMap,w=[],I=null,S=!1,y=null,P=null,N=null,L=null,B=null,D=null,x=null,E=new rt(0,0,0),z=0,k=!1,W=null,F=null,G=null,j=null,ie=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,pe=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ae)[1]),K=pe>=1):ae.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),K=pe>=2);let me=null,Fe={},Ge=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),de=new Ot().fromArray(Ge),Le=new Ot().fromArray(ut);function Be(V,oe,_e,Y){let Z=new Uint8Array(4),Re=i.createTexture();i.bindTexture(V,Re),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<_e;Je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(oe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return Re}let ke={};ke[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),we(i.DEPTH_TEST),l.setFunc(as),Ft(!1),Ln(gu),we(i.CULL_FACE),kt(Lr);function we(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function Ze(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function Ct(V,oe){return V===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===oe&&g[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),g[i.DRAW_FRAMEBUFFER]=oe,g[i.READ_FRAMEBUFFER]=oe,!0):g[V]===oe?!1:(i.bindFramebuffer(V,oe),g[V]=oe,!0)}function ge(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),g[V]||null}function Ue(V,oe){let _e=w,Y=!1;if(V){_e=M.get(oe),_e===void 0&&(_e=[],M.set(oe,_e));let Z=V.textures;if(_e.length!==Z.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=Z.length;Re<Je;Re++)_e[Re]=i.COLOR_ATTACHMENT0+Re;_e.length=Z.length,Y=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Y=!0);Y&&i.drawBuffers(_e)}function Dt(V){return I!==V?(i.useProgram(V),I=V,!0):!1}let ht={[Dr]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};ht[Bd]=i.MIN,ht[kd]=i.MAX;let Pt={[zd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[yu]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(V,oe,_e,Y,Z,Re,Je,ve,Qe,Xe){if(V===Lr){S===!0&&(Ze(i.BLEND),S=!1);return}if(S===!1&&(we(i.BLEND),S=!0),V!==Nd){if(V!==y||Xe!==k){if((P!==Dr||B!==Dr)&&(i.blendEquation(i.FUNC_ADD),P=Dr,B=Dr),Xe)switch(V){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",V);break}else switch(V){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",V);break}N=null,L=null,D=null,x=null,E.set(0,0,0),z=0,y=V,k=Xe}return}Z=Z||oe,Re=Re||_e,Je=Je||Y,(oe!==P||Z!==B)&&(i.blendEquationSeparate(ht[oe],ht[Z]),P=oe,B=Z),(_e!==N||Y!==L||Re!==D||Je!==x)&&(i.blendFuncSeparate(Pt[_e],Pt[Y],Pt[Re],Pt[Je]),N=_e,L=Y,D=Re,x=Je),(ve.equals(E)===!1||Qe!==z)&&(i.blendColor(ve.r,ve.g,ve.b,Qe),E.copy(ve),z=Qe),y=V,k=!1}function on(V,oe){V.side===Yn?Ze(i.CULL_FACE):we(i.CULL_FACE);let _e=V.side===gn;oe&&(_e=!_e),Ft(_e),V.blending===_s&&V.transparent===!1?kt(Lr):kt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let Y=V.stencilWrite;h.setTest(Y),Y&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Sn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(V){W!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),W=V)}function Ln(V){V!==Dd?(we(i.CULL_FACE),V!==F&&(V===gu?i.cullFace(i.BACK):V===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),F=V}function tn(V){V!==G&&(K&&i.lineWidth(V),G=V)}function Sn(V,oe,_e){V?(we(i.POLYGON_OFFSET_FILL),(j!==oe||ie!==_e)&&(j=oe,ie=_e,l.getReversed()&&(oe=-oe,_e=-_e),i.polygonOffset(oe,_e))):Ze(i.POLYGON_OFFSET_FILL)}function Jt(V){V?we(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function ln(V){V===void 0&&(V=i.TEXTURE0+se-1),me!==V&&(i.activeTexture(V),me=V)}function $(V,oe,_e){_e===void 0&&(me===null?_e=i.TEXTURE0+se-1:_e=me);let Y=Fe[_e];Y===void 0&&(Y={type:void 0,texture:void 0},Fe[_e]=Y),(Y.type!==V||Y.texture!==oe)&&(me!==_e&&(i.activeTexture(_e),me=_e),i.bindTexture(V,oe||ke[V]),Y.type=V,Y.texture=oe)}function Kt(){let V=Fe[me];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function be(){try{i.texSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function St(){try{i.texSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function U(){try{i.texStorage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function R(){try{i.texStorage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function te(){try{i.texImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function ye(){try{i.texImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function fe(V){return _[V]!==void 0?_[V]:i.getParameter(V)}function Ee(V,oe){_[V]!==oe&&(i.pixelStorei(V,oe),_[V]=oe)}function Ce(V){de.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),de.copy(V))}function le(V){Le.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Le.copy(V))}function ce(V,oe){let _e=f.get(oe);_e===void 0&&(_e=new WeakMap,f.set(oe,_e));let Y=_e.get(V);Y===void 0&&(Y=i.getUniformBlockIndex(oe,V.name),i.uniformBlockBinding(oe,Y,Y),_e.set(V,Y))}function Ae(V,oe,_e){let Z=f.get(oe).get(V);d[Z]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Z,_e),d[Z]=_e)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},_={},me=null,Fe={},g={},d={},M=new WeakMap,w=[],I=null,S=!1,y=null,P=null,N=null,L=null,B=null,D=null,x=null,E=new rt(0,0,0),z=0,k=!1,W=null,F=null,G=null,j=null,ie=null,de.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:we,disable:Ze,bindFramebuffer:Ct,getBoundFramebuffer:ge,drawBuffers:Ue,useProgram:Dt,setBlending:kt,setMaterial:on,setFlipSided:Ft,setCullFace:Ln,setLineWidth:tn,setPolygonOffset:Sn,setScissorTest:Jt,activeTexture:ln,bindTexture:$,unbindTexture:Kt,compressedTexImage2D:It,compressedTexImage3D:Rt,texImage2D:te,texImage3D:ye,pixelStorei:Ee,getParameter:fe,updateUBOMapping:ce,uniformBlockBinding:Ae,texStorage2D:U,texStorage3D:R,texSubImage2D:be,texSubImage3D:St,compressedTexSubImage2D:Ye,compressedTexSubImage3D:it,scissor:Ce,viewport:le,reset:Ve}}function eb(i,e,t,n,s,o,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new je,m=new WeakMap,_=new Set,g,M=new WeakMap,w=new Set,I=new FinalizationRegistry(U=>w.delete(U)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,R){return S?new OffscreenCanvas(U,R):Zs("canvas")}function P(U,R,te){let ye=1,fe=it(U);if((fe.width>te||fe.height>te)&&(ye=te/Math.max(fe.width,fe.height)),ye<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ee=Math.floor(ye*fe.width),Ce=Math.floor(ye*fe.height);g===void 0&&(g=y(Ee,Ce));let le=R?y(Ee,Ce):g;return le.width=Ee,le.height=Ce,le.getContext("2d").drawImage(U,0,0,Ee,Ce),nt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Ce+")."),le}else return"data"in U&&nt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function N(U){return U.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function L(U){i.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(U,R,te,ye,fe,Ee=!1){if(U!==null){if(i[U]!==void 0)return i[U];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ce;ye&&(Ce=e.get("EXT_texture_norm16"),Ce||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=R;if(R===i.RED&&(te===i.FLOAT&&(le=i.R32F),te===i.HALF_FLOAT&&(le=i.R16F),te===i.UNSIGNED_BYTE&&(le=i.R8),te===i.UNSIGNED_SHORT&&Ce&&(le=Ce.R16_EXT),te===i.SHORT&&Ce&&(le=Ce.R16_SNORM_EXT)),R===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.R8UI),te===i.UNSIGNED_SHORT&&(le=i.R16UI),te===i.UNSIGNED_INT&&(le=i.R32UI),te===i.BYTE&&(le=i.R8I),te===i.SHORT&&(le=i.R16I),te===i.INT&&(le=i.R32I)),R===i.RG&&(te===i.FLOAT&&(le=i.RG32F),te===i.HALF_FLOAT&&(le=i.RG16F),te===i.UNSIGNED_BYTE&&(le=i.RG8),te===i.UNSIGNED_SHORT&&Ce&&(le=Ce.RG16_EXT),te===i.SHORT&&Ce&&(le=Ce.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RG8UI),te===i.UNSIGNED_SHORT&&(le=i.RG16UI),te===i.UNSIGNED_INT&&(le=i.RG32UI),te===i.BYTE&&(le=i.RG8I),te===i.SHORT&&(le=i.RG16I),te===i.INT&&(le=i.RG32I)),R===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGB8UI),te===i.UNSIGNED_SHORT&&(le=i.RGB16UI),te===i.UNSIGNED_INT&&(le=i.RGB32UI),te===i.BYTE&&(le=i.RGB8I),te===i.SHORT&&(le=i.RGB16I),te===i.INT&&(le=i.RGB32I)),R===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),te===i.UNSIGNED_INT&&(le=i.RGBA32UI),te===i.BYTE&&(le=i.RGBA8I),te===i.SHORT&&(le=i.RGBA16I),te===i.INT&&(le=i.RGBA32I)),R===i.RGB&&(te===i.UNSIGNED_SHORT&&Ce&&(le=Ce.RGB16_EXT),te===i.SHORT&&Ce&&(le=Ce.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),R===i.RGBA){let ce=Ee?Ys:_t.getTransfer(fe);te===i.FLOAT&&(le=i.RGBA32F),te===i.HALF_FLOAT&&(le=i.RGBA16F),te===i.UNSIGNED_BYTE&&(le=ce===At?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Ce&&(le=Ce.RGBA16_EXT),te===i.SHORT&&Ce&&(le=Ce.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(U,R){let te;return U?R===null||R===ai||R===Nr?te=i.DEPTH24_STENCIL8:R===kn?te=i.DEPTH32F_STENCIL8:R===vs&&(te=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ai||R===Nr?te=i.DEPTH_COMPONENT24:R===kn?te=i.DEPTH_COMPONENT32F:R===vs&&(te=i.DEPTH_COMPONENT16),te}function E(U,R){return N(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ht&&U.minFilter!==wn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function z(U){let R=new WeakRef(U);n.get(U).__ref=R,w.add(R),I.register(U,R,R)}function k(U){let R=n.get(U).__ref;R!==void 0&&(w.delete(R),I.unregister(R))}function W(U){G(U.target)}function F(U){j(U.target)}function G(U){U.removeEventListener("dispose",W),k(U),se(U),U.isVideoTexture&&m.delete(U),U.isHTMLTexture&&_.delete(U)}function j(U){U.removeEventListener("dispose",F),k(U),pe(U)}function ie(){for(let U of w){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?j(R):G(R))}w.clear(),_.clear()}function se(U){let R=n.get(U);if(R.__webglInit===void 0)return;let te=U.source,ye=M.get(te);if(ye){let fe=ye[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&K(U),Object.keys(ye).length===0&&M.delete(te)}n.remove(U)}function K(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let te=U.source,ye=M.get(te);delete ye[R.__cacheKey],l.memory.textures--}function pe(U){let R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let te=U.depthTexture;if(te&&te.renderTarget===U&&G(te),U.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(R.__webglFramebuffer[fe]))for(let Ee=0;Ee<R.__webglFramebuffer[fe].length;Ee++)i.deleteFramebuffer(R.__webglFramebuffer[fe][Ee]);else i.deleteFramebuffer(R.__webglFramebuffer[fe]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[fe])}else{if(Array.isArray(R.__webglFramebuffer))for(let fe=0;fe<R.__webglFramebuffer.length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[fe]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let fe=0;fe<R.__webglColorRenderbuffer.length;fe++)R.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[fe]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ye=U.textures;for(let fe=0,Ee=ye.length;fe<Ee;fe++){let Ce=n.get(ye[fe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),l.memory.textures--),n.remove(ye[fe])}n.remove(U)}let ae=0;function me(){ae=0}function Fe(){return ae}function Ge(U){ae=U}function ut(){let U=ae;return U>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),ae+=1,U}function de(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function Le(U,R){let te=n.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){let ye=U.image;if(ye===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(te,U,R);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+R)}function Be(U,R){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){kt(te,U,R);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+R)}function ke(U,R){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){kt(te,U,R);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+R)}function we(U,R){let te=n.get(U);if(U.version>0&&te.__version!==U.version){on(te,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+R)}let Ze={[Rr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},Ct={[Ht]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Cu]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[tf]:i.LINEAR_MIPMAP_NEAREST,[Fr]:i.LINEAR_MIPMAP_LINEAR},ge={[af]:i.NEVER,[Bu]:i.ALWAYS,[of]:i.LESS,[Uu]:i.LEQUAL,[lf]:i.EQUAL,[Ou]:i.GEQUAL,[cf]:i.GREATER,[uf]:i.NOTEQUAL};function Ue(U,R){let te=R.magFilter,ye=R.minFilter;if(R.type===kn&&R.format!==xi&&R.format!==wi&&e.has("OES_texture_float_linear")===!1&&((te!==Ht||ye!==Ht&&ye!==pl)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Ht,ye=ye!==Ht&&ye!==wn&&R.mipmaps.length>0?pl:Ht),i.texParameteri(U,i.TEXTURE_WRAP_S,Ze[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ze[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ze[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ct[te]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ct[ye]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ge[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ht||R.minFilter!==Cu&&R.minFilter!==Fr||R.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Dt(U,R){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",W),z(R));let ye=R.source,fe=M.get(ye);fe===void 0&&(fe={},M.set(ye,fe));let Ee=de(R);if(Ee!==U.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,te=!0),fe[Ee].usedTimes++;let Ce=fe[U.__cacheKey];Ce!==void 0&&(fe[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&K(R)),U.__cacheKey=Ee,U.__webglTexture=fe[Ee].texture}return te}function ht(U,R,te){return Math.floor(Math.floor(U/te)/R)}function Pt(U,R,te,ye){let Ee=U.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,te,ye,R.data);else{Ee.sort((Ve,V)=>Ve.start-V.start);let Ce=0;for(let Ve=1;Ve<Ee.length;Ve++){let V=Ee[Ce],oe=Ee[Ve],_e=V.start+V.count,Y=ht(oe.start,R.width,4),Z=ht(V.start,R.width,4);oe.start<=_e+1&&Y===Z&&ht(oe.start+oe.count-1,R.width,4)===Y?V.count=Math.max(V.count,oe.start+oe.count-V.start):(++Ce,Ee[Ce]=oe)}Ee.length=Ce+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ve=0,V=Ee.length;Ve<V;Ve++){let oe=Ee[Ve],_e=Math.floor(oe.start/4),Y=Math.ceil(oe.count/4),Z=_e%R.width,Re=Math.floor(_e/R.width),Je=Y,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Z,Re,Je,ve,te,ye,R.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function kt(U,R,te){let ye=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ye=i.TEXTURE_3D);let fe=Dt(U,R),Ee=R.source;t.bindTexture(ye,U.__webglTexture,i.TEXTURE0+te);let Ce=n.get(Ee);if(Ee.version!==Ce.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=_t.getPrimaries(_t.workingColorSpace),Qe=R.colorSpace===Hi?null:_t.getPrimaries(R.colorSpace),Xe=R.colorSpace===Hi||ve===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=P(R.image,!1,s.maxTextureSize);ce=Ye(R,ce);let Ae=o.convert(R.format,R.colorSpace),Ve=o.convert(R.type),V=D(R.internalFormat,Ae,Ve,R.normalized,R.colorSpace,R.isVideoTexture);Ue(ye,R);let oe,_e=R.mipmaps,Y=R.isVideoTexture!==!0,Z=Ce.__version===void 0||fe===!0,Re=Ee.dataReady,Je=E(R,ce);if(R.isDepthTexture)V=x(R.format===wi,R.type),Z&&(Y?t.texStorage2D(i.TEXTURE_2D,1,V,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,V,ce.width,ce.height,0,Ae,Ve,null));else if(R.isDataTexture)if(_e.length>0){Y&&Z&&t.texStorage2D(i.TEXTURE_2D,Je,V,_e[0].width,_e[0].height);for(let ve=0,Qe=_e.length;ve<Qe;ve++)oe=_e[ve],Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Ae,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,ve,V,oe.width,oe.height,0,Ae,Ve,oe.data);R.generateMipmaps=!1}else Y?(Z&&t.texStorage2D(i.TEXTURE_2D,Je,V,ce.width,ce.height),Re&&Pt(R,ce,Ae,Ve)):t.texImage2D(i.TEXTURE_2D,0,V,ce.width,ce.height,0,Ae,Ve,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,V,_e[0].width,_e[0].height,ce.depth);for(let ve=0,Qe=_e.length;ve<Qe;ve++)if(oe=_e[ve],R.format!==li)if(Ae!==null)if(Y){if(Re)if(R.layerUpdates.size>0){let Xe=Xu(oe.width,oe.height,R.format,R.type);for(let Te of R.layerUpdates){let at=oe.data.subarray(Te*Xe/oe.data.BYTES_PER_ELEMENT,(Te+1)*Xe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Te,oe.width,oe.height,1,Ae,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,oe.width,oe.height,ce.depth,Ae,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,V,oe.width,oe.height,ce.depth,0,oe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,oe.width,oe.height,ce.depth,Ae,Ve,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,V,oe.width,oe.height,ce.depth,0,Ae,Ve,oe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Y&&Z&&t.texStorage2D(i.TEXTURE_2D,Je,V,_e[0].width,_e[0].height);for(let ve=0,Qe=_e.length;ve<Qe;ve++)oe=_e[ve],R.format!==li?Ae!==null?Y?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,V,oe.width,oe.height,0,oe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Ae,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,ve,V,oe.width,oe.height,0,Ae,Ve,oe.data)}else if(R.isDataArrayTexture)if(Y){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,V,ce.width,ce.height,ce.depth),Re)if(R.layerUpdates.size>0){let ve=Xu(ce.width,ce.height,R.format,R.type);for(let Qe of R.layerUpdates){let Xe=ce.data.subarray(Qe*ve/ce.data.BYTES_PER_ELEMENT,(Qe+1)*ve/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,ce.width,ce.height,1,Ae,Ve,Xe)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ve,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ce.width,ce.height,ce.depth,0,Ae,Ve,ce.data);else if(R.isData3DTexture)Y?(Z&&t.texStorage3D(i.TEXTURE_3D,Je,V,ce.width,ce.height,ce.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ve,ce.data)):t.texImage3D(i.TEXTURE_3D,0,V,ce.width,ce.height,ce.depth,0,Ae,Ve,ce.data);else if(R.isFramebufferTexture){if(Z)if(Y)t.texStorage2D(i.TEXTURE_2D,Je,V,ce.width,ce.height);else{let ve=ce.width,Qe=ce.height;for(let Xe=0;Xe<Je;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,V,ve,Qe,0,Ae,Ve,null),ve>>=1,Qe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ve){ve.appendChild(ce),_.add(R),ve.onpaint=at=>{let Wt=at.changedElements;for(let Dn of _)Wt.includes(Dn.image)&&(Dn.needsUpdate=!0)},ve.requestPaint();return}let Qe;try{Qe=ve.getElementImageDefaultSize(ce)}catch(at){if(at.name!=="InvalidStateError")throw at;ve.requestPaint();return}let Xe=Math.ceil(Qe.width),Te=Math.ceil(Qe.height);if(Xe===0||Te===0)return;(Z||U.__width!==Xe||U.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Xe,U.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:Xe,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Y&&Z){let ve=it(_e[0]);t.texStorage2D(i.TEXTURE_2D,Je,V,ve.width,ve.height)}for(let ve=0,Qe=_e.length;ve<Qe;ve++)oe=_e[ve],Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ae,Ve,oe):t.texImage2D(i.TEXTURE_2D,ve,V,Ae,Ve,oe);R.generateMipmaps=!1}else if(Y){if(Z){let ve=it(ce);t.texStorage2D(i.TEXTURE_2D,Je,V,ve.width,ve.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ve,ce)}else t.texImage2D(i.TEXTURE_2D,0,V,Ae,Ve,ce);N(R)&&R.mipmapsAutoUpdate===!0&&L(ye),Ce.__version=Ee.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function on(U,R,te){if(R.image.length!==6)return;let ye=Dt(U,R),fe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+te);let Ee=n.get(fe);if(fe.version!==Ee.__version||ye===!0){t.activeTexture(i.TEXTURE0+te);let Ce=_t.getPrimaries(_t.workingColorSpace),le=R.colorSpace===Hi?null:_t.getPrimaries(R.colorSpace),ce=R.colorSpace===Hi||Ce===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ae=R.isCompressedTexture||R.image[0].isCompressedTexture,Ve=R.image[0]&&R.image[0].isDataTexture,V=[];for(let Te=0;Te<6;Te++)!Ae&&!Ve?V[Te]=P(R.image[Te],!0,s.maxCubemapSize):V[Te]=Ve?R.image[Te].image:R.image[Te],V[Te]=Ye(R,V[Te]);let oe=V[0],_e=o.convert(R.format,R.colorSpace),Y=o.convert(R.type),Z=D(R.internalFormat,_e,Y,R.normalized,R.colorSpace),Re=R.isVideoTexture!==!0,Je=Ee.__version===void 0||ye===!0,ve=fe.dataReady,Qe=E(R,oe);Ue(i.TEXTURE_CUBE_MAP,R);let Xe;if(R.isDepthTexture){if(Z=x(R.format===wi,R.type),Je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,oe.width,oe.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Z,oe.width,oe.height,0,_e,Y,null)}else if(Ae){Re&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Z,oe.width,oe.height);for(let Te=0;Te<6;Te++){Xe=V[Te].mipmaps;for(let at=0;at<Xe.length;at++){let Wt=Xe[at];R.format!==li?_e!==null?Re?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Wt.width,Wt.height,_e,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Z,Wt.width,Wt.height,0,Wt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,Wt.width,Wt.height,_e,Y,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Z,Wt.width,Wt.height,0,_e,Y,Wt.data)}}}else{if(Xe=R.mipmaps,Re&&Je){Xe.length>0&&Qe++;let Te=it(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Z,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ve){Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,V[Te].width,V[Te].height,_e,Y,V[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Z,V[Te].width,V[Te].height,0,_e,Y,V[Te].data);for(let at=0;at<Xe.length;at++){let Dn=Xe[at].image[Te].image;Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,Dn.width,Dn.height,_e,Y,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Z,Dn.width,Dn.height,0,_e,Y,Dn.data)}}else{Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e,Y,V[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Z,_e,Y,V[Te]);for(let at=0;at<Xe.length;at++){let Wt=Xe[at];Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,_e,Y,Wt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Z,_e,Y,Wt.image[Te])}}}N(R)&&R.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),Ee.__version=fe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ft(U,R,te,ye,fe,Ee){let Ce=o.convert(te.format,te.colorSpace),le=o.convert(te.type),ce=D(te.internalFormat,Ce,le,te.normalized,te.colorSpace),Ae=n.get(R),Ve=n.get(te);if(Ve.__renderTarget=R,!Ae.__hasExternalTextures){let V=Math.max(1,R.width>>Ee),oe=Math.max(1,R.height>>Ee);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,ce,V,oe,R.depth,0,Ce,le,null):t.texImage2D(fe,Ee,ce,V,oe,0,Ce,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,Ve.__webglTexture,0,Rt(R)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,Ve.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(U,R,te){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let ye=R.depthTexture,fe=ye&&ye.isDepthTexture?ye.type:null,Ee=x(R.stencilBuffer,fe),Ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(R),Ee,R.width,R.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(R),Ee,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,U)}else{let ye=R.textures;for(let fe=0;fe<ye.length;fe++){let Ee=ye[fe],Ce=o.convert(Ee.format,Ee.colorSpace),le=o.convert(Ee.type),ce=D(Ee.internalFormat,Ce,le,Ee.normalized,Ee.colorSpace);be(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(R),ce,R.width,R.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(R),ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tn(U,R,te){let ye=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(R.depthTexture);fe.__renderTarget=R;let Ee=ye?R.depthTexture.image[0]:R.depthTexture.image;(!fe.__webglTexture||Ee.width!==R.width||Ee.height!==R.height)&&(Ee.width=R.width,Ee.height=R.height,R.depthTexture.needsUpdate=!0),ye?we(R.depthTexture,0):Le(R.depthTexture,0);let Ce=fe.__webglTexture,le=Rt(R),ce=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ae=R.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===xi)be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Ce,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Ce,0);else if(R.depthTexture.format===wi)be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Ce,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(U){let R=n.get(U),te=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ye=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ye){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ye.removeEventListener("dispose",fe)};ye.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=ye}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(te)for(let ye=0;ye<6;ye++)tn(R.__webglFramebuffer[ye],U,ye);else U.texture.mipmaps.length>0?tn(R.__webglFramebuffer[0],U,0):tn(R.__webglFramebuffer,U,0);else if(te){R.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ye]),R.__webglDepthbuffer[ye]===void 0)R.__webglDepthbuffer[ye]=i.createRenderbuffer(),Ln(R.__webglDepthbuffer[ye],U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=R.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ln(R.__webglDepthbuffer,U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(U,R,te){let ye=n.get(U);R!==void 0&&Ft(ye.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Sn(U)}function ln(U){let R=U.texture,te=n.get(U),ye=n.get(R);U.addEventListener("dispose",F),z(U);let fe=U.textures,Ee=U.isWebGLCubeRenderTarget===!0,Ce=fe.length>1;if(Ce||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=R.version,l.memory.textures++),Ee){te.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps.length>0){te.__webglFramebuffer[le]=[];for(let ce=0;ce<R.mipmaps.length;ce++)te.__webglFramebuffer[le][ce]=i.createFramebuffer()}else te.__webglFramebuffer[le]=i.createFramebuffer()}else{if(R.mipmaps.length>0){te.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)te.__webglFramebuffer[le]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let le=0,ce=fe.length;le<ce;le++){let Ae=n.get(fe[le]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),l.memory.textures++)}if(U.samples>0&&be(U)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let le=0;le<fe.length;le++){let ce=fe[le];te.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[le]);let Ae=o.convert(ce.format,ce.colorSpace),Ve=o.convert(ce.type),V=D(ce.internalFormat,Ae,Ve,ce.normalized,ce.colorSpace,U.isXRRenderTarget===!0),oe=Rt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,V,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,te.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ft(te.__webglFramebuffer[le][ce],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else Ft(te.__webglFramebuffer[le],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);N(R)?L(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let le=0,ce=fe.length;le<ce;le++){let Ae=fe[le],Ve=n.get(Ae),V=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Ve.__webglTexture),Ue(V,Ae),Ft(te.__webglFramebuffer,U,Ae,i.COLOR_ATTACHMENT0+le,V,0),N(Ae)&&L(V)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ye.__webglTexture),Ue(le,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ft(te.__webglFramebuffer[ce],U,R,i.COLOR_ATTACHMENT0,le,ce);else Ft(te.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,le,0);N(R)?L(le):R.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Sn(U)}function $(U){let R=U.textures;for(let te=0,ye=R.length;te<ye;te++){let fe=R[te];if(N(fe)&&fe.mipmapsAutoUpdate===!0){let Ee=B(U),Ce=n.get(fe).__webglTexture;t.bindTexture(Ee,Ce),L(Ee),t.unbindTexture()}}}let Kt=[];function It(U){if(U.samples>0){if(be(U)===!1){let R=U.textures,te=U.width,ye=U.height,fe=i.COLOR_BUFFER_BIT,Ee=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(U),le=R.length>1;if(le)for(let Ae=0;Ae<R.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<R.length;Ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let Ve=n.get(R[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,te,ye,0,0,te,ye,fe,i.NEAREST),d===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Ae),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Kt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ae=0;Ae<R.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let Ve=n.get(R[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&d){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Rt(U){return Math.min(s.maxSamples,U.samples)}function be(U){let R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function St(U){let R=l.render.frame;m.get(U)!==R&&(m.set(U,R),U.update())}function Ye(U,R){let te=U.colorSpace,ye=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==qs&&te!==Hi&&(_t.getTransfer(te)===At?(ye!==li||fe!==Pn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",te)),R}function it(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=ut,this.resetTextureUnits=me,this.getTextureUnits=Fe,this.setTextureUnits=Ge,this.setTexture2D=Le,this.setTexture2DArray=Be,this.setTexture3D=ke,this.setTextureCube=we,this.rebindTextures=Jt,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=be,this.dispose=ie}function tb(i,e){function t(n,s=Hi){let o,l=_t.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return i.BYTE;if(n===Iu)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===li)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===cr)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(l===At)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===bl||n===wl||n===El)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ml)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Ra||n===Il)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Tl||n===Al)return l===At?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Rl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return o.COMPRESSED_R11_EAC;if(n===Pl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return o.COMPRESSED_RG11_EAC;if(n===Il)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ll)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return l===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===ql||n===Yl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===$l)return l===At?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===Ca||n===Kl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Zl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mi({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends yi{constructor(e,t){super();let n=this,s=null,o=1,l=null,h="local-floor",d=1,f=null,m=null,_=null,g=null,M=null,w=null,I=typeof XRWebGLBinding<"u",S=new th,y={},P=t.getContextAttributes(),N=null,L=null,B=[],D=[],x=new je,E=null,z=null,k=new mn;k.viewport=new Ot;let W=new mn;W.viewport=new Ot;let F=[k,W],G=new hl,j=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Le=B[de];return Le===void 0&&(Le=new hs,B[de]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(de){let Le=B[de];return Le===void 0&&(Le=new hs,B[de]=Le),Le.getGripSpace()},this.getHand=function(de){let Le=B[de];return Le===void 0&&(Le=new hs,B[de]=Le),Le.getHandSpace()};function se(de){let Le=D.indexOf(de.inputSource);if(Le===-1)return;let Be=B[Le];Be!==void 0&&(Be.update(de.inputSource,de.frame,f||l),Be.dispatchEvent({type:de.type,data:de.inputSource}))}function K(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",pe);for(let de=0;de<B.length;de++){let Le=D[de];Le!==null&&(D[de]=null,B[de].disconnect(Le))}j=null,ie=null,S.reset();for(let de in y)delete y[de];if(e.setRenderTarget(N),M=null,g=null,_=null,s=null,L=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),z!==null){let de=z.camera;de.fov=z.fov,de.zoom=z.zoom,de.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){o=de,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){h=de,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(de){f=de},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return _===null&&I&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",K),s.addEventListener("inputsourceschange",pe),P.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,ke=null,we=null;P.depth&&(we=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=P.stencil?wi:xi,ke=P.stencil?Nr:ai);let Ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(Ze),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new On(g.textureWidth,g.textureHeight,{format:li,type:Pn,depthTexture:new zi(g.textureWidth,g.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Be={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:o};M=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new On(M.framebufferWidth,M.framebufferHeight,{format:li,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(d),f=null,l=await s.requestReferenceSpace(h),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function pe(de){for(let Le=0;Le<de.removed.length;Le++){let Be=de.removed[Le],ke=D.indexOf(Be);ke>=0&&(D[ke]=null,B[ke].disconnect(Be))}for(let Le=0;Le<de.added.length;Le++){let Be=de.added[Le],ke=D.indexOf(Be);if(ke===-1){for(let Ze=0;Ze<B.length;Ze++)if(Ze>=D.length){D.push(Be),ke=Ze;break}else if(D[Ze]===null){D[Ze]=Be,ke=Ze;break}if(ke===-1)break}let we=B[ke];we&&we.connect(Be)}}function ae(de,Le){Le===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Le.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Le=de.near,Be=de.far;S.texture!==null&&(S.depthNear>0&&(Le=S.depthNear),S.depthFar>0&&(Be=S.depthFar)),G.near=W.near=k.near=Le,G.far=W.far=k.far=Be,(j!==G.near||ie!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),j=G.near,ie=G.far),G.layers.mask=de.layers.mask|6,k.layers.mask=G.layers.mask&-5,W.layers.mask=G.layers.mask&-3;let ke=de.parent,we=G.cameras;ae(G,ke);for(let Ze=0;Ze<we.length;Ze++)ae(we[Ze],ke);G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&de.isPerspectiveCamera&&(z={camera:de,fov:de.fov,zoom:de.zoom}),me(de,G,ke)};function me(de,Le,Be){Be===null?de.matrix.copy(Le.matrixWorld):(de.matrix.copy(Be.matrixWorld),de.matrix.invert(),de.matrix.multiply(Le.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Le.projectionMatrix),de.projectionMatrixInverse.copy(Le.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Js*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(g===null&&M===null))return d},this.setFoveation=function(de){d=de,g!==null&&(g.fixedFoveation=de),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=de)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(G)},this.getCameraTexture=function(de){return y[de]};let Fe=null;function Ge(de,Le){if(m=Le.getViewerPose(f||l),w=Le,m!==null){let Be=m.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let ke=!1;Be.length!==G.cameras.length&&(G.cameras.length=0,ke=!0);for(let ge=0;ge<Be.length;ge++){let Ue=Be[ge],Dt=null;if(M!==null)Dt=M.getViewport(Ue);else{let Pt=_.getViewSubImage(g,Ue);Dt=Pt.viewport,ge===0&&(e.setRenderTargetTextures(L,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(L))}let ht=F[ge];ht===void 0&&(ht=new mn,ht.layers.enable(ge),ht.viewport=new Ot,F[ge]=ht),ht.matrix.fromArray(Ue.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ue.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ge===0&&(G.matrix.copy(ht.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ke===!0&&G.cameras.push(ht)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){_=n.getBinding();let ge=_.getDepthInformation(Be[0]);ge&&ge.isValid&&ge.texture&&S.init(ge,s.renderState)}if(we&&we.includes("camera-access")&&I){e.state.unbindTexture(),_=n.getBinding();for(let ge=0;ge<Be.length;ge++){let Ue=Be[ge].camera;if(Ue){let Dt=y[Ue];Dt||(Dt=new oa,y[Ue]=Dt);let ht=_.getCameraImage(Ue);Dt.sourceTexture=ht}}}}for(let Be=0;Be<B.length;Be++){let ke=D[Be],we=B[Be];ke!==null&&we!==void 0&&we.update(ke,Le,f||l)}Fe&&Fe(de,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),w=null}let ut=new Vf;ut.setAnimationLoop(Ge),this.setAnimationLoop=function(de){Fe=de},this.dispose=function(){}}},rb=new yt,Kf=new st;Kf.set(-1,0,0,0,1,0,0,0,1);function sb(i,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function n(S,y){y.color.getRGB(S.fogColor.value,Gu(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function s(S,y,P,N,L){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(S,y):y.isMeshLambertMaterial?(o(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(S,y),_(S,y)):y.isMeshPhongMaterial?(o(S,y),m(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(S,y),g(S,y),y.isMeshPhysicalMaterial&&M(S,y,L)):y.isMeshMatcapMaterial?(o(S,y),w(S,y)):y.isMeshDepthMaterial?o(S,y):y.isMeshDistanceMaterial?(o(S,y),I(S,y)):y.isMeshNormalMaterial?o(S,y):y.isLineBasicMaterial?(l(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?d(S,y,P,N):y.isSpriteMaterial?f(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===gn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===gn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);let P=e.get(y),N=P.envMap,L=P.envMapRotation;N&&(S.envMap.value=N,S.envMapRotation.value.setFromMatrix4(rb.makeRotationFromEuler(L)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Kf),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function l(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,P,N){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*P,S.scale.value=N*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function f(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function g(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,P){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===gn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,y){y.matcap&&(S.matcap.value=y.matcap)}function I(S,y){let P=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ab(i,e,t,n){let s={},o={};function l(P,N){let L=N.program;n.uniformBlockBinding(P,L,s[P.id])}function h(P,N){let L=s[P.id];L===void 0&&(w(P),L=d(P),s[P.id]=L,P.addEventListener("dispose",S));let B=N.program;n.updateUBOMapping(P,B);let D=e.render.frame;o[P.id]!==D&&(f(P),o[P.id]=D)}function d(P){let N=i.createBuffer(),L=P.__size,B=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,L,B),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function f(P){let N=s[P.id],L=P.uniforms,B=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let D=0,x=L.length;D<x;D++){let E=L[D];if(Array.isArray(E))for(let z=0,k=E.length;z<k;z++)m(E[z],D,z,B);else m(E,D,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(P,N,L,B){if(g(P,N,L,B)===!0){let D=P.__offset,x=P.value;if(Array.isArray(x)){let E=0;for(let z=0;z<x.length;z++){let k=x[z],W=I(k,!0);_(k,P.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}function _(P,N,L){typeof P=="number"||typeof P=="boolean"?N[L]=P:P.isMatrix3?(N[L]=P.elements[0],N[L+1]=P.elements[1],N[L+2]=P.elements[2],N[L+3]=0,N[L+4]=P.elements[3],N[L+5]=P.elements[4],N[L+6]=P.elements[5],N[L+7]=0,N[L+8]=P.elements[6],N[L+9]=P.elements[7],N[L+10]=P.elements[8],N[L+11]=0):ArrayBuffer.isView(P)?N.set(P.subarray(0,N.length-L),L):P.toArray(N,L)}function g(P,N,L,B){let D=P.value,x=N+"_"+L;if(Array.isArray(D)){B[x]===void 0&&(B[x]=[]);let E=B[x],z=!1;for(let k=0;k<D.length;k++)M(D[k],E,k)===!0&&(z=!0);return z}return M(D,B,x)}function M(P,N,L){if(N[L]===void 0)return typeof P=="number"||typeof P=="boolean"?N[L]=P:ArrayBuffer.isView(P)?N[L]=P.slice():N[L]=P.clone(),!0;{let B=N[L];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return N[L]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(B.equals(P)===!1)return B.copy(P),!0}}return!1}function w(P){let N=P.uniforms,L=0,B=16;for(let x=0,E=N.length;x<E;x++){let z=Array.isArray(N[x])?N[x]:[N[x]];for(let k=0,W=z.length;k<W;k++){let F=z[k],G=Array.isArray(F.value)?F.value:[F.value],j=Array.isArray(N[x])||Array.isArray(F.value),ie=L;for(let K=0,pe=G.length;K<pe;K++){let ae=G[K],me=I(ae,j),Fe=L%B,Ge=Fe%me.boundary,ut=Fe+Ge;L+=Ge,ut!==0&&B-ut<me.storage&&(L+=B-ut),K===0&&(ie=L),L+=me.storage}let se=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new se((L-ie)/Float32Array.BYTES_PER_ELEMENT),F.__offset=ie}}let D=L%B;return D>0&&(L+=B-D),P.__size=L,P.__cache={},this}function I(P,N){let L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=16,L.storage=48):P.isMatrix4?(L.boundary=16,L.storage=64):P.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(L.boundary=16,L.storage=P.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",P),N===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function S(P){let N=P.target;N.removeEventListener("dispose",S),i.deleteBuffer(s[N.id]),delete s[N.id],delete o[N.id]}function y(){for(let P in s)i.deleteBuffer(s[P]);s={},o={}}return{bind:l,update:h,dispose:y}}var ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function lb(){return Ei===null&&(Ei=new na(ob,16,16,cr,oi),Ei.name="DFG_LUT",Ei.minFilter=wn,Ei.magFilter=wn,Ei.wrapS=vi,Ei.wrapT=vi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var ic=class{constructor(e={}){let{canvas:t=df(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:M=Pn}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=l;let I=M,S=new Set([Sl,yl,xl]),y=new Set([Pn,ai,vs,Nr,gl,_l]),P=new Uint32Array(4),N=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,D=null,x=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,W=!1,F=null,G=null,j=null,ie=null;this._outputColorSpace=bn;let se=0,K=0,pe=null,ae=-1,me=null,Fe=new Ot,Ge=new Ot,ut=null,de=new rt(0),Le=0,Be=t.width,ke=t.height,we=1,Ze=null,Ct=null,ge=new Ot(0,0,Be,ke),Ue=new Ot(0,0,Be,ke),Dt=!1,ht=new nr,Pt=new Jo,kt=!1,on=!1,Ft=new yt,Ln=new J,tn=new Ot,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ln(){return pe===null?we:1}let $=n;function Kt(C,H){return t.getContext(C,H)}let It,Rt,be,St,Ye,it,U,R,te,ye,fe,Ee,Ce,le,ce,Ae,Ve,V,oe,_e,Y,Z,Re;try{let C={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),$===null){let H="webgl2";if($=Kt(H,C),$===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(C){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),tt("WebGLRenderer: "+C.message),C}function Je(){It=new xS($),It.init(),Y=new tb($,It),Rt=new lS($,It,e,Y),be=new QM($,It),Rt.reversedDepthBuffer&&g&&be.buffers.depth.setReversed(!0),G=$.createFramebuffer(),j=$.createFramebuffer(),ie=$.createFramebuffer(),St=new MS($),Ye=new kM,it=new eb($,It,be,Ye,Rt,Y,St),U=new vS(k),R=new Sv($),Z=new aS($,R),te=new yS($,R,St,Z),ye=new wS($,te,R,Z,St),V=new bS($,Rt,it),ce=new cS(Ye),fe=new BM(k,U,It,Rt,Z,ce),Ee=new sb(k,Ye),Ce=new VM,le=new qM(It),Ve=new sS(k,U,be,ye,w,d),Ae=new jM(k,ye,Rt),Re=new ab($,St,Rt,be),oe=new oS($,It,St),_e=new SS($,It,St),St.programs=fe.programs,k.capabilities=Rt,k.extensions=It,k.properties=Ye,k.renderLists=Ce,k.shadowMap=Ae,k.state=be,k.info=St}I!==Pn&&(z=new TS(I,t.width,t.height,h,s,o));let ve=new nh(k,$);this.xr=ve,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=It.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=It.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C===void 0||C===we||(we=C,this.setSize(Be,ke,!1))},this.getSize=function(C){return C.set(Be,ke)},this.setSize=function(C,H,ne=!0){if(ve.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=C,ke=H,t.width=Math.floor(C*we),t.height=Math.floor(H*we),ne===!0&&(t.style.width=C+"px",t.style.height=H+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Be*we,ke*we).floor()},this.setDrawingBufferSize=function(C,H,ne){Be=C,ke=H,we=ne,t.width=Math.floor(C*ne),t.height=Math.floor(H*ne),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(I===Pn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Fe)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,H,ne,ee){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,H,ne,ee),be.viewport(Fe.copy(ge).multiplyScalar(ln()).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,H,ne,ee){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,H,ne,ee),be.scissor(Ge.copy(Ue).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(C){be.setScissorTest(Dt=C)},this.setOpaqueSort=function(C){Ze=C},this.setTransparentSort=function(C){Ct=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ne=!0){let ee=0;if(C){let X=!1;if(pe!==null){let Pe=pe.texture.format;X=S.has(Pe)}if(X){let Pe=pe.texture.type,He=y.has(Pe),Ie=Ve.getClearColor(),De=Ve.getClearAlpha(),$e=Ie.r,et=Ie.g,pt=Ie.b;He?(P[0]=$e,P[1]=et,P[2]=pt,P[3]=De,$.clearBufferuiv($.COLOR,0,P)):(N[0]=$e,N[1]=et,N[2]=pt,N[3]=De,$.clearBufferiv($.COLOR,0,N))}else ee|=$.COLOR_BUFFER_BIT}H&&(ee|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(ee|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&$.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),z!==null&&z.dispose(),Ve.dispose(),Ce.dispose(),le.dispose(),it.dispose(),Ye.dispose(),U.dispose(),ye.dispose(),te.dispose(),Z.dispose(),Re.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",_r),ve.removeEventListener("sessionend",Gr),Pi.stop()};function Qe(C){C.preventDefault(),zu("WebGLRenderer: Context Lost."),W=!0}function Xe(){zu("WebGLRenderer: Context Restored."),W=!1;let C=St.autoReset,H=Ae.enabled,ne=Ae.autoUpdate,ee=Ae.needsUpdate,X=Ae.type;Je(),St.autoReset=C,Ae.enabled=H,Ae.autoUpdate=ne,Ae.needsUpdate=ee,Ae.type=X}function Te(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){let H=C.target;H.removeEventListener("dispose",at),Wt(H)}function Wt(C){Dn(C),Ye.remove(C)}function Dn(C){let H=Ye.get(C).programs;H!==void 0&&(H.forEach(function(ne){fe.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ne,ee,X,Pe){H===null&&(H=Sn);let He=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ie=Yi(C,H,ne,ee,X);be.setMaterial(ee,He);let De=ne.index,$e=1;if(ee.wireframe===!0){if(De=te.getWireframeAttribute(ne),De===void 0)return;$e=2}let et=ne.drawRange,pt=ne.attributes.position,We=et.start*$e,dt=(et.start+et.count)*$e;Pe!==null&&(We=Math.max(We,Pe.start*$e),dt=Math.min(dt,(Pe.start+Pe.count)*$e)),De!==null?(We=Math.max(We,0),dt=Math.min(dt,De.count)):pt!=null&&(We=Math.max(We,0),dt=Math.min(dt,pt.count));let zt=dt-We;if(zt<0||zt===1/0)return;Z.setup(X,ee,Ie,ne,De);let b,Ke=oe;if(De!==null&&(b=R.get(De),Ke=_e,Ke.setIndex(b)),X.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*ln()),Ke.setMode($.LINES)):Ke.setMode($.TRIANGLES);else if(X.isLine){let cn=ee.linewidth;cn===void 0&&(cn=1),be.setLineWidth(cn*ln()),X.isLineSegments?Ke.setMode($.LINES):X.isLineLoop?Ke.setMode($.LINE_LOOP):Ke.setMode($.LINE_STRIP)}else X.isPoints?Ke.setMode($.POINTS):X.isSprite&&Ke.setMode($.TRIANGLES);if(X.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Ke.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,ze=X._multiDrawCounts,Xt=X._multiDrawCount,Mt=De?R.get(De).bytesPerElement:1,Ii=Ye.get(ee).currentProgram.getUniforms();for(let un=0;un<Xt;un++)Ii.setValue($,"_gl_DrawID",un),Ke.render(cn[un]/Mt,ze[un])}else if(X.isInstancedMesh)Ke.renderInstances(We,zt,X.count);else if(ne.isInstancedBufferGeometry){let cn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ze=Math.min(ne.instanceCount,cn);Ke.renderInstances(We,zt,ze)}else Ke.render(We,zt)};function Vn(C,H,ne,ee){F!==null&&C.isNodeMaterial&&F.setObject(ee,C),kt===!0&&ce.setState(C,ne,!1),C.transparent===!0&&C.side===Yn&&C.forceSinglePass===!1?(C.side=gn,C.needsUpdate=!0,vr(C,H,ee),C.side=or,C.needsUpdate=!0,vr(C,H,ee),C.side=Yn):vr(C,H,ee)}this.compile=function(C,H,ne=null){ne===null&&(ne=C),F!==null&&F.renderStart(C,H,ne),D=le.get(ne),D.init(H),E.push(D),ne.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(D.pushLight(X),X.castShadow&&D.pushShadow(X))}),C!==ne&&C.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(D.pushLight(X),X.castShadow&&D.pushShadow(X))}),D.setupLights(),F!==null&&F.updateLights(D.state.lightsArray),on=this.localClippingEnabled,kt=ce.init(this.clippingPlanes,on),kt===!0&&ce.setGlobalState(this.clippingPlanes,H),F!==null&&Ae.render(D.state.shadowsArray,ne,H);let ee=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Ie=Pe[He];Vn(Ie,ne,H,X),ee.add(Ie)}else Vn(Pe,ne,H,X),ee.add(Pe)}),D=E.pop(),F!==null&&F.renderEnd(),ee},this.compileAsync=function(C,H,ne=null){let ee=this.compile(C,H,ne);return new Promise(X=>{function Pe(){if(ee.forEach(function(He){let De=Ye.get(He).currentProgram;(De===void 0||De.isReady())&&ee.delete(He)}),ee.size===0){X(C);return}setTimeout(Pe,10)}It.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Is=null;function Vr(C){Is&&Is(C)}function _r(){Pi.stop()}function Gr(){Pi.start()}let Pi=new Vf;Pi.setAnimationLoop(Vr),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){Is=C,ve.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},ve.addEventListener("sessionstart",_r),ve.addEventListener("sessionend",Gr),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;F!==null&&F.renderStart(C,H);let ne=ve.enabled===!0&&ve.isPresenting===!0,ee=z!==null&&(pe===null||ne)&&z.begin(k,pe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(k,C,H,pe),D=le.get(C,E.length),D.init(H),D.state.textureUnits=it.getTextureUnits(),E.push(D),Ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Pt.setFromArrayCamera(H):ht.setFromProjectionMatrix(Ft,Wn,H.reversedDepth),on=this.localClippingEnabled,kt=ce.init(this.clippingPlanes,on),B=Ce.get(C,x.length),B.init(),x.push(B),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let He=k.xr.getDepthSensingMesh();He!==null&&Ls(He,H,-1/0,k.sortObjects)}Ls(C,H,0,k.sortObjects),B.finish(),F!==null&&F.updateLights(D.state.lightsArray),k.sortObjects===!0&&B.sort(Ze,Ct),Jt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Jt&&Ve.addToRenderList(B,C),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ce.beginShadows();let X=D.state.shadowsArray;if(Ae.render(X,C,H),kt===!0&&ce.endShadows(),(ee&&z.hasRenderPass())===!1){let He=B.opaque,Ie=B.transmissive;if(D.setupLights(),H.isArrayCamera){let De=H.cameras;if(Ie.length>0)for(let $e=0,et=De.length;$e<et;$e++){let pt=De[$e];Ds(He,Ie,C,pt)}Jt&&Ve.render(C);for(let $e=0,et=De.length;$e<et;$e++){let pt=De[$e];Wa(B,C,pt,pt.viewport)}}else Ie.length>0&&Ds(He,Ie,C,H),Jt&&Ve.render(C),Wa(B,C,H)}pe!==null&&K===0&&(it.updateMultisampleRenderTarget(pe),it.updateRenderTargetMipmap(pe)),ee&&z.end(k),C.isScene===!0&&C.onAfterRender(k,C,H),Z.resetDefaultState(),ae=-1,me=null,E.pop(),E.length>0?(D=E[E.length-1],it.setTextureUnits(D.state.textureUnits),kt===!0&&ce.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,x.pop(),x.length>0?B=x[x.length-1]:B=null,F!==null&&F.renderEnd()};function Ls(C,H,ne,ee){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)D.pushLight(C),C.castShadow&&D.pushShadow(C);else if(C.isSprite){let He=H.isArrayCamera?Pt:ht;if(!C.frustumCulled||C.intersectsFrustum(He)){ee&&tn.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);let Ie=ye.update(C),De=C.material;De.visible&&B.push(C,Ie,De,ne,tn.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let He=H.isArrayCamera?Pt:ht;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ie=ye.update(C),De=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tn.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),tn.copy(Ie.boundingSphere.center)),tn.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(De)){let $e=Ie.groups;for(let et=0,pt=$e.length;et<pt;et++){let We=$e[et],dt=De[We.materialIndex];dt&&dt.visible&&B.push(C,Ie,dt,ne,tn.z,We,H)}}else De.visible&&B.push(C,Ie,De,ne,tn.z,null,H)}}}let Pe=C.children;for(let He=0,Ie=Pe.length;He<Ie;He++)Ls(Pe[He],H,ne,ee)}function Wa(C,H,ne,ee){let{opaque:X,transmissive:Pe,transparent:He}=C;D.setupLightsView(ne),kt===!0&&ce.setGlobalState(k.clippingPlanes,ne),ee&&be.viewport(Fe.copy(ee)),X.length>0&&Hr(X,H,ne),Pe.length>0&&Hr(Pe,H,ne),He.length>0&&Hr(He,H,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Ds(C,H,ne,ee){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ee.id]===void 0){let We=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ee.id]=new On(1,1,{generateMipmaps:!0,type:We?oi:Pn,minFilter:Fr,samples:Math.max(4,Rt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Pe=D.state.transmissionRenderTarget[ee.id],He=ee.viewport||Fe;Pe.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);let Ie=k.getRenderTarget(),De=k.getActiveCubeFace(),$e=k.getActiveMipmapLevel();k.setRenderTarget(Pe),k.getClearColor(de),Le=k.getClearAlpha(),Le<1&&k.setClearColor(16777215,.5),k.clear(),Jt&&Ve.render(ne);let et=k.toneMapping;k.toneMapping=bi;let pt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),D.setupLightsView(ee),kt===!0&&ce.setGlobalState(k.clippingPlanes,ee),Hr(C,ne,ee),it.updateMultisampleRenderTarget(Pe),it.updateRenderTargetMipmap(Pe),It.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let dt=0,zt=H.length;dt<zt;dt++){let b=H[dt],{object:Ke,geometry:cn,material:ze,group:Xt}=b;if(ze.side===Yn&&Ke.layers.test(ee.layers)){let Mt=ze.side;ze.side=gn,ze.needsUpdate=!0,Xa(Ke,ne,ee,cn,ze,Xt),ze.side=Mt,ze.needsUpdate=!0,We=!0}}We===!0&&(it.updateMultisampleRenderTarget(Pe),it.updateRenderTargetMipmap(Pe))}k.setRenderTarget(Ie,De,$e),k.setClearColor(de,Le),pt!==void 0&&(ee.viewport=pt),k.toneMapping=et}function Hr(C,H,ne){let ee=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Pe=C.length;X<Pe;X++){let He=C[X],{object:Ie,geometry:De,group:$e}=He,et=He.material;et.allowOverride===!0&&ee!==null&&(et=ee),Ie.layers.test(ne.layers)&&Xa(Ie,H,ne,De,et,$e)}}function Xa(C,H,ne,ee,X,Pe){F!==null&&X.isNodeMaterial&&F.setObject(C,X),C.onBeforeRender(k,H,ne,ee,X,Pe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(k,H,ne,ee,C,Pe),X.transparent===!0&&X.side===Yn&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,k.renderBufferDirect(ne,H,ee,X,C,Pe),X.side=or,X.needsUpdate=!0,k.renderBufferDirect(ne,H,ee,X,C,Pe),X.side=Yn):k.renderBufferDirect(ne,H,ee,X,C,Pe),C.onAfterRender(k,H,ne,ee,X,Pe)}function $a(C){let H=0;for(let ne of C)ne.texture!==null&&H++;return H}function vr(C,H,ne){H.isScene!==!0&&(H=Sn);let ee=Ye.get(C),X=D.state.lights,Pe=D.state.shadowsArray,He=X.state.version,Ie=fe.getParameters(C,X.state,Pe,H,ne,D.state.lightProbeGridArray),De=fe.getProgramCacheKey(Ie),$e=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=U.get(C.envMap||ee.environment,et),ee.envMapRotation=ee.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",at),$e=new Map,ee.programs=$e,ee.programVariants=new Map);let pt=$e.get(De);if(pt!==void 0){if(ee.currentProgram===pt&&ee.lightsStateVersion===He)return Fs(C,Ie),pt}else Ie.uniforms=fe.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,ne,Ie),C.onBeforeCompile(Ie,k),pt=fe.acquireProgram(Ie,De),$e.set(De,pt),ee.uniforms=Ie.uniforms;let We=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=ce.uniform),Fs(C,Ie),ee.needsLights=Zi(C),ee.lightsStateVersion=He,ee.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.numLightProbeGrids=$a(D.state.lightProbeGridArray),ee.currentProgram=pt,ee.uniformsList=null,pt}function Et(C,H,ne,ee,X){let Pe=Ye.get(C),He=Pe.currentProgram.id+","+ee+","+X,Ie=Pe.programVariants.get(He);return Ie===void 0?(Ie=vr(C,H,ne),Pe.programVariants.set(He,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=ee,Pe.toneMapping=X),Ie}function qa(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=xs.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Fs(C,H){let ne=Ye.get(C);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function Yi(C,H,ne,ee,X){H.isScene!==!0&&(H=Sn),it.resetTextureUnits();let Pe=H.fog,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Ie=pe===null?k.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:_t.workingColorSpace,De=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,$e=U.get(ee.envMap||He,De),et=ee.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pt=!!ne.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,zt=!!ne.morphAttributes.color,b=bi;ee.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(b=k.toneMapping);let Ke=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,cn=Ke!==void 0?Ke.length:0,ze=Ye.get(ee),Xt=D.state.lights;if(kt===!0&&(on===!0||C!==me)){let bt=C===me&&ee.id===ae;ce.setState(ee,C,bt)}let Mt=!1,Ii=!1;ee.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Xt.state.version||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==$e||ee.fog===!0&&ze.fog!==Pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==pt||ze.morphTargets!==We||ze.morphNormals!==dt||ze.morphColors!==zt||ze.morphTargetsCount!==cn||ze.numLightProbeGrids!==$a(D.state.lightProbeGridArray)?Mt=!0:(ze.outputColorSpace!==Ie||ze.toneMapping!==b)&&(Ii=!0):(Mt=!0,ze.__version=ee.version);let un=ze.currentProgram;(Mt===!0||Ii===!0)&&(un=Ii===!0?Et(ee,H,X,Ie,b):vr(ee,H,X),F&&ee.isNodeMaterial&&F.onUpdateProgram(ee,un,ze));let Wr=!1,hi=!1,Li=!1,vt=un.getUniforms(),jt=ze.uniforms;if(be.useProgram(un.program)&&(Wr=!0,hi=!0,Li=!0),ee.id!==ae&&(ae=ee.id,hi=!0),Wr||me!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue($,"projectionMatrix",C.projectionMatrix),vt.setValue($,"viewMatrix",C.matrixWorldInverse);let Nt=vt.map.cameraPosition;Nt!==void 0&&Nt.setValue($,Ln.setFromMatrixPosition(C.matrixWorld)),Rt.logarithmicDepthBuffer&&vt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&vt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),me!==C&&(me=C,hi=!0,Li=!0)}if(ze.needsLights&&(Xt.state.sunShadowMap.length>0&&vt.setValue($,"sunShadowMap",Xt.state.sunShadowMap,it),Xt.state.directionalShadowMap.length>0&&vt.setValue($,"directionalShadowMap",Xt.state.directionalShadowMap,it),Xt.state.spotShadowMap.length>0&&vt.setValue($,"spotShadowMap",Xt.state.spotShadowMap,it),Xt.state.pointShadowMap.length>0&&vt.setValue($,"pointShadowMap",Xt.state.pointShadowMap,it)),X.isSkinnedMesh){vt.setOptional($,X,"bindMatrix"),vt.setOptional($,X,"bindMatrixInverse");let bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),vt.setValue($,"boneTexture",bt.boneTexture,it))}X.isBatchedMesh&&(vt.setOptional($,X,"batchingTexture"),vt.setValue($,"batchingTexture",X._matricesTexture,it),vt.setOptional($,X,"batchingIdTexture"),vt.setValue($,"batchingIdTexture",X._indirectTexture,it),vt.setOptional($,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue($,"batchingColorTexture",X._colorsTexture,it));let wt=ne.morphAttributes;if((wt.position!==void 0||wt.normal!==void 0||wt.color!==void 0)&&V.update(X,ne,un),(hi||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,vt.setValue($,"receiveShadow",X.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(jt.envMapIntensity.value=H.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=lb()),hi){if(vt.setValue($,"toneMappingExposure",k.toneMappingExposure),ze.needsLights&&Ns(jt,Li),Pe&&ee.fog===!0&&Ee.refreshFogUniforms(jt,Pe),Ee.refreshMaterialUniforms(jt,ee,we,ke,D.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){let bt=L,Nt=0;for(let Mn of D.state.lightProbeGridArray)Mn.texture!==null&&(bt.textures[Nt]=Mn.texture,bt.min[Nt]=Mn.boundingBox.min,bt.max[Nt]=Mn.boundingBox.max,bt.resolution[Nt]=Mn.resolution,bt.intensity[Nt]=Mn.intensity,Nt++);for(let Mn in bt)bt[Mn].length=Nt;jt.probesSH.value=bt.textures,jt.probesMin.value=bt.min,jt.probesMax.value=bt.max,jt.probesResolution.value=bt.resolution,jt.probesIntensity.value=bt.intensity}xs.upload($,qa(ze),jt,it)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(xs.upload($,qa(ze),jt,it),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&vt.setValue($,"center",X.center),vt.setValue($,"modelViewMatrix",X.modelViewMatrix),vt.setValue($,"normalMatrix",X.normalMatrix),vt.setValue($,"modelMatrix",X.matrixWorld),ee.uniformsGroups!==void 0){let bt=ee.uniformsGroups;for(let Nt=0,Mn=bt.length;Nt<Mn;Nt++){let Ji=bt[Nt];Re.update(Ji,un),Re.bind(Ji,un)}}return un}function Ns(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Zi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(C,H,ne){let ee=Ye.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ye.get(C.texture).__webglTexture=H,Ye.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ne,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ne=Ye.get(C);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ne=0){pe=C,se=H,K=ne;let ee=null,X=!1,Pe=!1;if(C){let Ie=Ye.get(C);if(Ie.__useDefaultFramebuffer!==void 0){be.bindFramebuffer($.FRAMEBUFFER,Ie.__webglFramebuffer),Fe.copy(C.viewport),Ge.copy(C.scissor),ut=C.scissorTest,be.viewport(Fe),be.scissor(Ge),be.setScissorTest(ut),ae=-1;return}else if(Ie.__webglFramebuffer===void 0)it.setupRenderTarget(C);else if(Ie.__hasExternalTextures)it.rebindTextures(C,Ye.get(C.texture).__webglTexture,Ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(Ie.__boundDepthTexture!==et){if(et!==null&&Ye.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(C)}}let De=C.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Pe=!0);let $e=Ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[H])?ee=$e[H][ne]:ee=$e[H],X=!0):C.samples>0&&it.useMultisampledRTT(C)===!1?ee=Ye.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[ne]:ee=$e,Fe.copy(C.viewport),Ge.copy(C.scissor),ut=C.scissorTest}else Fe.copy(ge).multiplyScalar(we).round(),Ge.copy(Ue).multiplyScalar(we).round(),ut=Dt;if(ne!==0&&(ee=G),be.bindFramebuffer($.FRAMEBUFFER,ee)&&be.drawBuffers(C,ee),be.viewport(Fe),be.scissor(Ge),be.setScissorTest(ut),X){let Ie=Ye.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,ne)}else if(Pe){let Ie=H;for(let De=0;De<C.textures.length;De++){let $e=Ye.get(C.textures[De]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+De,$e.__webglTexture,ne,Ie)}}else if(C!==null&&ne!==0){let Ie=Ye.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ie.__webglTexture,ne)}ae=-1};function Us(C){let H=Ye.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Rt.textureFormatReadable(C.format),H.__typeReadable=Rt.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ne,ee,X,Pe,He,Ie=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He]),Array.isArray(De)&&(De=De[0]),De){let $e=be.getBoundFramebuffer($.READ_FRAMEBUFFER);be.bindFramebuffer($.READ_FRAMEBUFFER,De);try{let et=C.textures[Ie],pt=et.format,We=et.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ie);let dt=Us(et);if(dt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-ee&&ne>=0&&ne<=C.height-X&&$.readPixels(H,ne,ee,X,Y.convert(pt),Y.convert(We),Pe)}finally{be.bindFramebuffer($.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,H,ne,ee,X,Pe,He,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He]),Array.isArray(De)&&(De=De[0]),De)if(H>=0&&H<=C.width-ee&&ne>=0&&ne<=C.height-X){let $e=be.getBoundFramebuffer($.READ_FRAMEBUFFER);be.bindFramebuffer($.READ_FRAMEBUFFER,De);let et=C.textures[Ie],pt=et.format,We=et.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ie);let dt=Us(et);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,zt),$.bufferData($.PIXEL_PACK_BUFFER,Pe.byteLength,$.STREAM_READ),$.readPixels(H,ne,ee,X,Y.convert(pt),Y.convert(We),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),be.bindFramebuffer($.READ_FRAMEBUFFER,$e);let b=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await pf($,b,4),$.bindBuffer($.PIXEL_PACK_BUFFER,zt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Pe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(zt),$.deleteSync(b),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ne=0){let ee=Math.pow(2,-ne),X=Math.floor(C.image.width*ee),Pe=Math.floor(C.image.height*ee),He=H!==null?H.x:0,Ie=H!==null?H.y:0;it.setTexture2D(C,0),be.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,ne,0,0,He,Ie,X,Pe),be.unbindTexture()},this.copyTextureToTexture=function(C,H,ne=null,ee=null,X=0,Pe=0){let He,Ie,De,$e,et,pt,We,dt,zt,b=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ne!==null)He=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,et=ne.min.y,pt=ne.isBox3?ne.min.z:0;else{let vt=Math.pow(2,-X);He=Math.floor(C.width*vt),Ie=Math.floor(C.height*vt),C.isDataArrayTexture?De=b.depth:C.isData3DTexture?De=Math.floor(b.depth*vt):De=1,$e=0,et=0,pt=0}ee!==null?(We=ee.x,dt=ee.y,zt=ee.z):(We=0,dt=0,zt=0);let Ke=Y.convert(H.format),cn=Y.convert(H.type),ze;H.isData3DTexture?(it.setTexture3D(H,0),ze=$.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(it.setTexture2DArray(H,0),ze=$.TEXTURE_2D_ARRAY):(it.setTexture2D(H,0),ze=$.TEXTURE_2D),be.activeTexture($.TEXTURE0),be.pixelStorei($.UNPACK_FLIP_Y_WEBGL,H.flipY),be.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),be.pixelStorei($.UNPACK_ALIGNMENT,H.unpackAlignment);let Xt=be.getParameter($.UNPACK_ROW_LENGTH),Mt=be.getParameter($.UNPACK_IMAGE_HEIGHT),Ii=be.getParameter($.UNPACK_SKIP_PIXELS),un=be.getParameter($.UNPACK_SKIP_ROWS),Wr=be.getParameter($.UNPACK_SKIP_IMAGES);be.pixelStorei($.UNPACK_ROW_LENGTH,b.width),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,b.height),be.pixelStorei($.UNPACK_SKIP_PIXELS,$e),be.pixelStorei($.UNPACK_SKIP_ROWS,et),be.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let hi=C.isDataArrayTexture||C.isData3DTexture,Li=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let vt=Ye.get(C),jt=Ye.get(H),wt=Ye.get(vt.__renderTarget),bt=Ye.get(jt.__renderTarget);be.bindFramebuffer($.READ_FRAMEBUFFER,wt.__webglFramebuffer),be.bindFramebuffer($.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<De;Nt++)hi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(C).__webglTexture,X,pt+Nt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.get(H).__webglTexture,Pe,zt+Nt)),$.blitFramebuffer($e,et,$e+He,et+Ie,We,dt,We+He,dt+Ie,$.DEPTH_BUFFER_BIT,$.NEAREST);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Ye.has(C)){let vt=Ye.get(C),jt=Ye.get(H);be.bindFramebuffer($.READ_FRAMEBUFFER,j),be.bindFramebuffer($.DRAW_FRAMEBUFFER,ie);for(let wt=0;wt<De;wt++)hi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,vt.__webglTexture,X,pt+wt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vt.__webglTexture,X),Li?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,jt.__webglTexture,Pe,zt+wt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,jt.__webglTexture,Pe),X!==0?$.blitFramebuffer($e,et,$e+He,et+Ie,We,dt,We+He,dt+Ie,$.COLOR_BUFFER_BIT,$.NEAREST):Li?$.copyTexSubImage3D(ze,Pe,We,dt,zt+wt,$e,et,He,Ie):$.copyTexSubImage2D(ze,Pe,We,dt,$e,et,He,Ie);be.bindFramebuffer($.READ_FRAMEBUFFER,null),be.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Li?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(ze,Pe,We,dt,zt,He,Ie,De,Ke,cn,b.data):H.isCompressedArrayTexture?$.compressedTexSubImage3D(ze,Pe,We,dt,zt,b.width,b.height,De,Ke,b.data):$.texSubImage3D(ze,Pe,We,dt,zt,He,Ie,De,Ke,cn,b):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Pe,We,dt,He,Ie,Ke,cn,b.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Pe,We,dt,b.width,b.height,Ke,b.data):$.texSubImage2D($.TEXTURE_2D,Pe,We,dt,He,Ie,Ke,cn,b);be.pixelStorei($.UNPACK_ROW_LENGTH,Xt),be.pixelStorei($.UNPACK_IMAGE_HEIGHT,Mt),be.pixelStorei($.UNPACK_SKIP_PIXELS,Ii),be.pixelStorei($.UNPACK_SKIP_ROWS,un),be.pixelStorei($.UNPACK_SKIP_IMAGES,Wr),Pe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&$.generateMipmap(ze),be.unbindTexture()},this.initRenderTarget=function(C){Ye.get(C).__webglFramebuffer===void 0&&it.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?it.setTextureCube(C,0):C.isData3DTexture?it.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?it.setTexture2DArray(C,0):it.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){se=0,K=0,pe=null,be.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var ac=class extends Cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Cn;e.deleteAttribute("uv");let t=new $t({side:gn}),n=new $t,s=new _a(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new ot(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Pr(e,n,6),h=new dn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let d=new ot(e,bs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ot(e,bs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new ot(e,bs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new ot(e,bs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new ot(e,bs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let M=new ot(e,bs(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bs(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}var cb=(async function(i={}){var e,t=i,n=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!s;if(o){let{createRequire:r}=await import("module");var h=r(import.meta.url)}var d=[],f="./this.program",m=(r,a)=>{throw a},_=import.meta.url,g="";function M(r){return t.locateFile?t.locateFile(r,g):g+r}var w,I;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var S=process.versions.node,y=S.split(".").slice(0,3);if(y=y[0]*1e4+y[1]*100+y[2].split("-")[0]*1,y<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+S+")");var P=h("fs");_.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(_))+"/"),I=a=>{a=z(a)?new URL(a):a;var c=P.readFileSync(a);return E(Buffer.isBuffer(c)),c},w=async(a,c=!0)=>{a=z(a)?new URL(a):a;var u=P.readFileSync(a,c?void 0:"utf8");return E(c?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(a,c)=>{throw process.exitCode=a,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||s){try{g=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");s&&(I=r=>{var a=new XMLHttpRequest;return a.open("GET",r,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),w=async r=>{if(z(r))return new Promise((c,u)=>{var p=new XMLHttpRequest;p.open("GET",r,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(r,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var N=console.log.bind(console),L=console.error.bind(console);E(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var B;typeof WebAssembly!="object"&&L("no native wasm support detected");var D=!1,x;function E(r,a){r||be("Assertion failed"+(a?": "+a:""))}var z=r=>r.startsWith("file://");function k(){var r=Dc();E((r&3)==0),r==0&&(r+=4),Ue[r>>2]=34821223,Ue[r+4>>2]=2310721022,Ue[0]=1668509029}function W(){if(!D){var r=Dc();r==0&&(r+=4);var a=Ue[r>>2],c=Ue[r+4>>2];(a!=34821223||c!=2310721022)&&be(`Stack overflow! Stack cookie has been overwritten at ${_e(r)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${_e(c)} ${_e(a)}`),Ue[0]!=1668509029&&be("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class F extends Error{}class G extends F{}class j extends F{constructor(a){super(a),this.excPtr=a;let c=Gh(a);this.name=c[0],this.message=c[1]}}var ie=!0;(()=>{var r=new Int16Array(1),a=new Int8Array(r.buffer);if(r[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function se(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,set(){be(`Attempt to set \`Module.${r}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function K(r){return()=>E(!1,`call to '${r}' via reference taken before Wasm module initialization`)}function pe(r){Object.getOwnPropertyDescriptor(t,r)&&be(`\`Module.${r}\` was supplied but \`${r}\` not included in INCOMING_MODULE_JS_API`)}function ae(r){return r==="FS_createPath"||r==="FS_createDataFile"||r==="FS_createPreloadedFile"||r==="FS_unlink"||r==="addRunDependency"||r==="FS_createLazyFile"||r==="FS_createDevice"||r==="removeRunDependency"}function me(r,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,r)&&Object.defineProperty(globalThis,r,{configurable:!0,get(){a()}})}function Fe(r,a){me(r,()=>{Re(`\`${r}\` is not longer defined by emscripten. ${a}`)})}Fe("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Fe("asm","Please use wasmExports instead");function Ge(r){me(r,()=>{var a=`\`${r}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=r;c.startsWith("_")||(c="$"+r),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,ae(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Re(a)}),ut(r)}function ut(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,get(){var a=`'${r}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ae(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),be(a)}})}var de,Le,Be,ke,we,Ze,Ct,ge,Ue,Dt,ht,Pt,kt,on=!1;function Ft(){var r=Be.buffer;ke=new Int8Array(r),Ze=new Int16Array(r),we=new Uint8Array(r),Ct=new Uint16Array(r),ge=new Int32Array(r),Ue=new Uint32Array(r),Dt=new Float32Array(r),ht=new Float64Array(r),Pt=new BigInt64Array(r),kt=new BigUint64Array(r)}E(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Ln(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)V(t.preRun.shift());se("preRun"),le(Ve)}function tn(){E(!on),on=!0,W(),!t.noFSInit&&!b.initialized&&b.init(),ne.init(),Mr.__wasm_call_ctors(),b.ignorePermissions=!1}function Sn(){if(W(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ae(t.postRun.shift());se("postRun"),le(ce)}var Jt=0,ln=null,$={},Kt=null;function It(r){Jt++,t.monitorRunDependencies?.(Jt),r?(E(!$[r]),$[r]=1,Kt===null&&typeof setInterval<"u"&&(Kt=setInterval(()=>{if(D){clearInterval(Kt),Kt=null;return}var a=!1;for(var c in $)a||(a=!0,L("still waiting on run dependencies:")),L(`dependency: ${c}`);a&&L("(end of list)")},1e4))):L("warning: run dependency added without ID")}function Rt(r){if(Jt--,t.monitorRunDependencies?.(Jt),r?(E($[r]),delete $[r]):L("warning: run dependency removed without ID"),Jt==0&&(Kt!==null&&(clearInterval(Kt),Kt=null),ln)){var a=ln;ln=null,a()}}function be(r){t.onAbort?.(r),r="Aborted("+r+")",L(r),D=!0;var a=new WebAssembly.RuntimeError(r);throw Le?.(a),a}function St(r,a){return(...c)=>{E(on,`native function \`${r}\` called before runtime initialization`);var u=Mr[r];return E(u,`exported native function \`${r}\` not found`),E(c.length<=a,`native function \`${r}\` called with ${c.length} args but expects ${a}`),u(...c)}}var Ye;function it(){return t.locateFile?M("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(r){if(r==Ye&&B)return new Uint8Array(B);if(I)return I(r);throw"both async and sync fetching of the wasm failed"}async function R(r){if(!B)try{var a=await w(r);return new Uint8Array(a)}catch{}return U(r)}async function te(r,a){try{var c=await R(r),u=await WebAssembly.instantiate(c,a);return u}catch(p){L(`failed to asynchronously prepare wasm: ${p}`),z(Ye)&&L(`warning: Loading from a file URI (${Ye}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),be(p)}}async function ye(r,a,c){if(!r&&typeof WebAssembly.instantiateStreaming=="function"&&!z(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,c);return p}catch(v){L(`wasm streaming compile failed: ${v}`),L("falling back to ArrayBuffer instantiation")}return te(a,c)}function fe(){return{env:ed,wasi_snapshot_preview1:ed}}async function Ee(){function r(T,A){return Mr=T.exports,Be=Mr.memory,E(Be,"memory not found in wasm exports"),Ft(),no=Mr.__indirect_function_table,E(no,"table not found in wasm exports"),O0(Mr),Rt("wasm-instantiate"),Mr}It("wasm-instantiate");var a=t;function c(T){return E(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,r(T.instance)}var u=fe();if(t.instantiateWasm)return new Promise((T,A)=>{try{t.instantiateWasm(u,(O,q)=>{T(r(O,q))})}catch(O){L(`Module.instantiateWasm callback failed with error: ${O}`),A(O)}});Ye??=it();var p=await ye(B,Ye,u),v=c(p);return v}class Ce{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var le=r=>{for(;r.length>0;)r.shift()(t)},ce=[],Ae=r=>ce.push(r),Ve=[],V=r=>Ve.push(r),oe=!0,_e=r=>(E(typeof r=="number"),r>>>=0,"0x"+r.toString(16).padStart(8,"0")),Y=r=>Yh(r),Z=()=>Jh(),Re=r=>{Re.shown||={},Re.shown[r]||(Re.shown[r]=1,o&&(r="warning: "+r),L(r))},Je=typeof TextDecoder<"u"?new TextDecoder:void 0,ve=(r,a=0,c=NaN)=>{for(var u=a+c,p=a;r[p]&&!(p>=u);)++p;if(p-a>16&&r.buffer&&Je)return Je.decode(r.subarray(a,p));for(var v="";a<p;){var T=r[a++];if(!(T&128)){v+=String.fromCharCode(T);continue}var A=r[a++]&63;if((T&224)==192){v+=String.fromCharCode((T&31)<<6|A);continue}var O=r[a++]&63;if((T&240)==224?T=(T&15)<<12|A<<6|O:((T&248)!=240&&Re("Invalid UTF-8 leading byte "+_e(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|A<<12|O<<6|r[a++]&63),T<65536)v+=String.fromCharCode(T);else{var q=T-65536;v+=String.fromCharCode(55296|q>>10,56320|q&1023)}}return v},Qe=(r,a)=>(E(typeof r=="number",`UTF8ToString expects a number (got ${typeof r})`),r?ve(we,r,a):""),Xe=(r,a,c,u)=>be(`Assertion failed: ${Qe(r)}, at: `+[a?Qe(a):"unknown filename",c,u?Qe(u):"unknown function"]),Te=[],at=0,Wt=r=>{var a=new Vr(r);return a.get_caught()||(a.set_caught(!0),at--),a.set_rethrown(!1),Te.push(a),lo(r),Qh(r)},Dn=()=>{if(!Te.length)return 0;var r=Te[Te.length-1];return lo(r.excPtr),r.excPtr},Vn=0,Is=()=>{Se(0,0),E(Te.length>0);var r=Te.pop();Fc(r.excPtr),Vn=0};class Vr{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){Ue[this.ptr+4>>2]=a}get_type(){return Ue[this.ptr+4>>2]}set_destructor(a){Ue[this.ptr+8>>2]=a}get_destructor(){return Ue[this.ptr+8>>2]}set_caught(a){a=a?1:0,ke[this.ptr+12]=a}get_caught(){return ke[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,ke[this.ptr+13]=a}get_rethrown(){return ke[this.ptr+13]!=0}init(a,c){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(c)}set_adjusted_ptr(a){Ue[this.ptr+16>>2]=a}get_adjusted_ptr(){return Ue[this.ptr+16>>2]}}var _r=r=>$h(r),Gr=r=>{var a=Vn?.excPtr;if(!a)return _r(0),0;var c=new Vr(a);c.set_adjusted_ptr(a);var u=c.get_type();if(!u)return _r(0),a;for(var p of r){if(p===0||p===u)break;var v=c.ptr+16;if(jh(p,u,v))return _r(p),a}return _r(u),a},Pi=()=>Gr([]),Ls=r=>Gr([r]),Wa=(r,a)=>Gr([r,a]),Ds=()=>{var r=Te.pop();r||be("no exception to throw");var a=r.excPtr;throw r.get_rethrown()||(Te.push(r),r.set_rethrown(!0),r.set_caught(!1),at++),Vn=new j(a),Vn},Hr=r=>{if(r){var a=new Vr(r);Te.push(a),a.set_rethrown(!0),Ds()}},Xa=(r,a,c)=>{var u=new Vr(r);throw u.init(a,c),Vn=new j(r),at++,Vn},$a=()=>at,vr=r=>{throw Vn||(Vn=new j(r)),Vn},Et={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(r).slice(1)},normalizeArray:(r,a)=>{for(var c=0,u=r.length-1;u>=0;u--){var p=r[u];p==="."?r.splice(u,1):p===".."?(r.splice(u,1),c++):c&&(r.splice(u,1),c--)}if(a)for(;c;c--)r.unshift("..");return r},normalize:r=>{var a=Et.isAbs(r),c=r.slice(-1)==="/";return r=Et.normalizeArray(r.split("/").filter(u=>!!u),!a).join("/"),!r&&!a&&(r="."),r&&c&&(r+="/"),(a?"/":"")+r},dirname:r=>{var a=Et.splitPath(r),c=a[0],u=a[1];return!c&&!u?".":(u&&(u=u.slice(0,-1)),c+u)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>Et.normalize(r.join("/")),join2:(r,a)=>Et.normalize(r+"/"+a)},qa=()=>{if(o){var r=h("crypto");return a=>r.randomFillSync(a)}return a=>crypto.getRandomValues(a)},Fs=r=>{(Fs=qa())(r)},Yi={resolve:(...r)=>{for(var a="",c=!1,u=r.length-1;u>=-1&&!c;u--){var p=u>=0?r[u]:b.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,c=Et.isAbs(p)}return a=Et.normalizeArray(a.split("/").filter(v=>!!v),!c).join("/"),(c?"/":"")+a||"."},relative:(r,a)=>{r=Yi.resolve(r).slice(1),a=Yi.resolve(a).slice(1);function c(q){for(var Q=0;Q<q.length&&q[Q]==="";Q++);for(var re=q.length-1;re>=0&&q[re]==="";re--);return Q>re?[]:q.slice(Q,re-Q+1)}for(var u=c(r.split("/")),p=c(a.split("/")),v=Math.min(u.length,p.length),T=v,A=0;A<v;A++)if(u[A]!==p[A]){T=A;break}for(var O=[],A=T;A<u.length;A++)O.push("..");return O=O.concat(p.slice(T)),O.join("/")}},Ns=[],Zi=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.charCodeAt(c);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++c):a+=3}return a},Us=(r,a,c,u)=>{if(E(typeof r=="string",`stringToUTF8Array expects a string (got ${typeof r})`),!(u>0))return 0;for(var p=c,v=c+u-1,T=0;T<r.length;++T){var A=r.codePointAt(T);if(A<=127){if(c>=v)break;a[c++]=A}else if(A<=2047){if(c+1>=v)break;a[c++]=192|A>>6,a[c++]=128|A&63}else if(A<=65535){if(c+2>=v)break;a[c++]=224|A>>12,a[c++]=128|A>>6&63,a[c++]=128|A&63}else{if(c+3>=v)break;A>1114111&&Re("Invalid Unicode code point "+_e(A)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[c++]=240|A>>18,a[c++]=128|A>>12&63,a[c++]=128|A>>6&63,a[c++]=128|A&63,T++}}return a[c]=0,c-p},C=(r,a,c)=>{var u=c>0?c:Zi(r)+1,p=new Array(u),v=Us(r,p,0,p.length);return a&&(p.length=v),p},H=()=>{if(!Ns.length){var r=null;if(o){var a=256,c=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=P.readSync(p,c,0,a)}catch(v){if(v.toString().includes("EOF"))u=0;else throw v}u>0&&(r=c.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;Ns=C(r,!0)}return Ns.shift()},ne={ttys:[],init(){},shutdown(){},register(r,a){ne.ttys[r]={input:[],output:[],ops:a},b.registerDevice(r,ne.stream_ops)},stream_ops:{open(r){var a=ne.ttys[r.node.rdev];if(!a)throw new b.ErrnoError(43);r.tty=a,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,a,c,u,p){if(!r.tty||!r.tty.ops.get_char)throw new b.ErrnoError(60);for(var v=0,T=0;T<u;T++){var A;try{A=r.tty.ops.get_char(r.tty)}catch{throw new b.ErrnoError(29)}if(A===void 0&&v===0)throw new b.ErrnoError(6);if(A==null)break;v++,a[c+T]=A}return v&&(r.node.atime=Date.now()),v},write(r,a,c,u,p){if(!r.tty||!r.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var v=0;v<u;v++)r.tty.ops.put_char(r.tty,a[c+v])}catch{throw new b.ErrnoError(29)}return u&&(r.node.mtime=r.node.ctime=Date.now()),v}},default_tty_ops:{get_char(r){return H()},put_char(r,a){a===null||a===10?(N(ve(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(N(ve(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,a,c){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,a){a===null||a===10?(L(ve(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(L(ve(r.output)),r.output=[])}}},ee=r=>{be("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},X={ops_table:null,mount(r){return X.createNode(null,"/",16895,0)},createNode(r,a,c,u){if(b.isBlkdev(c)||b.isFIFO(c))throw new b.ErrnoError(63);X.ops_table||={dir:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,lookup:X.node_ops.lookup,mknod:X.node_ops.mknod,rename:X.node_ops.rename,unlink:X.node_ops.unlink,rmdir:X.node_ops.rmdir,readdir:X.node_ops.readdir,symlink:X.node_ops.symlink},stream:{llseek:X.stream_ops.llseek}},file:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:{llseek:X.stream_ops.llseek,read:X.stream_ops.read,write:X.stream_ops.write,mmap:X.stream_ops.mmap,msync:X.stream_ops.msync}},link:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,readlink:X.node_ops.readlink},stream:{}},chrdev:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:b.chrdev_stream_ops}};var p=b.createNode(r,a,c,u);return b.isDir(p.mode)?(p.node_ops=X.ops_table.dir.node,p.stream_ops=X.ops_table.dir.stream,p.contents={}):b.isFile(p.mode)?(p.node_ops=X.ops_table.file.node,p.stream_ops=X.ops_table.file.stream,p.usedBytes=0,p.contents=null):b.isLink(p.mode)?(p.node_ops=X.ops_table.link.node,p.stream_ops=X.ops_table.link.stream):b.isChrdev(p.mode)&&(p.node_ops=X.ops_table.chrdev.node,p.stream_ops=X.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),r&&(r.contents[a]=p,r.atime=r.mtime=r.ctime=p.atime),p},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,a){var c=r.contents?r.contents.length:0;if(!(c>=a)){var u=1024*1024;a=Math.max(a,c*(c<u?2:1.125)>>>0),c!=0&&(a=Math.max(a,256));var p=r.contents;r.contents=new Uint8Array(a),r.usedBytes>0&&r.contents.set(p.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,a){if(r.usedBytes!=a)if(a==0)r.contents=null,r.usedBytes=0;else{var c=r.contents;r.contents=new Uint8Array(a),c&&r.contents.set(c.subarray(0,Math.min(a,r.usedBytes))),r.usedBytes=a}},node_ops:{getattr(r){var a={};return a.dev=b.isChrdev(r.mode)?r.id:1,a.ino=r.id,a.mode=r.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=r.rdev,b.isDir(r.mode)?a.size=4096:b.isFile(r.mode)?a.size=r.usedBytes:b.isLink(r.mode)?a.size=r.link.length:a.size=0,a.atime=new Date(r.atime),a.mtime=new Date(r.mtime),a.ctime=new Date(r.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(r,a){for(let c of["mode","atime","mtime","ctime"])a[c]!=null&&(r[c]=a[c]);a.size!==void 0&&X.resizeFileStorage(r,a.size)},lookup(r,a){throw new b.ErrnoError(44)},mknod(r,a,c,u){return X.createNode(r,a,c,u)},rename(r,a,c){var u;try{u=b.lookupNode(a,c)}catch{}if(u){if(b.isDir(r.mode))for(var p in u.contents)throw new b.ErrnoError(55);b.hashRemoveNode(u)}delete r.parent.contents[r.name],a.contents[c]=r,r.name=c,a.ctime=a.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,a){delete r.contents[a],r.ctime=r.mtime=Date.now()},rmdir(r,a){var c=b.lookupNode(r,a);for(var u in c.contents)throw new b.ErrnoError(55);delete r.contents[a],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,a,c){var u=X.createNode(r,a,41471,0);return u.link=c,u},readlink(r){if(!b.isLink(r.mode))throw new b.ErrnoError(28);return r.link}},stream_ops:{read(r,a,c,u,p){var v=r.node.contents;if(p>=r.node.usedBytes)return 0;var T=Math.min(r.node.usedBytes-p,u);if(E(T>=0),T>8&&v.subarray)a.set(v.subarray(p,p+T),c);else for(var A=0;A<T;A++)a[c+A]=v[p+A];return T},write(r,a,c,u,p,v){if(E(!(a instanceof ArrayBuffer)),a.buffer===ke.buffer&&(v=!1),!u)return 0;var T=r.node;if(T.mtime=T.ctime=Date.now(),a.subarray&&(!T.contents||T.contents.subarray)){if(v)return E(p===0,"canOwn must imply no weird position inside the file"),T.contents=a.subarray(c,c+u),T.usedBytes=u,u;if(T.usedBytes===0&&p===0)return T.contents=a.slice(c,c+u),T.usedBytes=u,u;if(p+u<=T.usedBytes)return T.contents.set(a.subarray(c,c+u),p),u}if(X.expandFileStorage(T,p+u),T.contents.subarray&&a.subarray)T.contents.set(a.subarray(c,c+u),p);else for(var A=0;A<u;A++)T.contents[p+A]=a[c+A];return T.usedBytes=Math.max(T.usedBytes,p+u),u},llseek(r,a,c){var u=a;if(c===1?u+=r.position:c===2&&b.isFile(r.node.mode)&&(u+=r.node.usedBytes),u<0)throw new b.ErrnoError(28);return u},mmap(r,a,c,u,p){if(!b.isFile(r.node.mode))throw new b.ErrnoError(43);var v,T,A=r.node.contents;if(!(p&2)&&A&&A.buffer===ke.buffer)T=!1,v=A.byteOffset;else{if(T=!0,v=ee(a),!v)throw new b.ErrnoError(48);A&&((c>0||c+a<A.length)&&(A.subarray?A=A.subarray(c,c+a):A=Array.prototype.slice.call(A,c,c+a)),ke.set(A,v))}return{ptr:v,allocated:T}},msync(r,a,c,u,p){return X.stream_ops.write(r,a,0,u,c,!1),0}}},Pe=async r=>{var a=await w(r);return E(a,`Loading data file "${r}" failed (no arrayBuffer).`),new Uint8Array(a)},He=(...r)=>b.createDataFile(...r),Ie=r=>{for(var a=r;;){if(!$[r])return r;r=a+Math.random()}},De=[],$e=(r,a,c,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return De.forEach(v=>{p||v.canHandle(a)&&(v.handle(r,a,c,u),p=!0)}),p},et=(r,a,c,u,p,v,T,A,O,q)=>{var Q=a?Yi.resolve(Et.join2(r,a)):r,re=Ie(`cp ${Q}`);function ue(he){function xe(qe){q?.(),A||He(r,a,qe,u,p,O),v?.(),Rt(re)}$e(he,Q,xe,()=>{T?.(),Rt(re)})||xe(he)}It(re),typeof c=="string"?Pe(c).then(ue,T):ue(c)},pt=r=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=a[r];if(typeof c>"u")throw new Error(`Unknown file open mode: ${r}`);return c},We=(r,a)=>{var c=0;return r&&(c|=365),a&&(c|=146),c},dt=r=>Qe(Xh(r)),zt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(r){super(on?dt(r):""),this.errno=r;for(var a in zt)if(zt[a]===r){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,a,c,u){r||(r=this),this.parent=r,this.mount=r.mount,this.id=b.nextInode++,this.name=a,this.mode=c,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(r,a={}){if(!r)throw new b.ErrnoError(44);a.follow_mount??=!0,Et.isAbs(r)||(r=b.cwd()+"/"+r);e:for(var c=0;c<40;c++){for(var u=r.split("/").filter(q=>!!q),p=b.root,v="/",T=0;T<u.length;T++){var A=T===u.length-1;if(A&&a.parent)break;if(u[T]!=="."){if(u[T]===".."){if(v=Et.dirname(v),b.isRoot(p)){r=v+"/"+u.slice(T+1).join("/");continue e}else p=p.parent;continue}v=Et.join2(v,u[T]);try{p=b.lookupNode(p,u[T])}catch(q){if(q?.errno===44&&A&&a.noent_okay)return{path:v};throw q}if(b.isMountpoint(p)&&(!A||a.follow_mount)&&(p=p.mounted.root),b.isLink(p.mode)&&(!A||a.follow)){if(!p.node_ops.readlink)throw new b.ErrnoError(52);var O=p.node_ops.readlink(p);Et.isAbs(O)||(O=Et.dirname(v)+"/"+O),r=O+"/"+u.slice(T+1).join("/");continue e}}}return{path:v,node:p}}throw new b.ErrnoError(32)},getPath(r){for(var a;;){if(b.isRoot(r)){var c=r.mount.mountpoint;return a?c[c.length-1]!=="/"?`${c}/${a}`:c+a:c}a=a?`${r.name}/${a}`:r.name,r=r.parent}},hashName(r,a){for(var c=0,u=0;u<a.length;u++)c=(c<<5)-c+a.charCodeAt(u)|0;return(r+c>>>0)%b.nameTable.length},hashAddNode(r){var a=b.hashName(r.parent.id,r.name);r.name_next=b.nameTable[a],b.nameTable[a]=r},hashRemoveNode(r){var a=b.hashName(r.parent.id,r.name);if(b.nameTable[a]===r)b.nameTable[a]=r.name_next;else for(var c=b.nameTable[a];c;){if(c.name_next===r){c.name_next=r.name_next;break}c=c.name_next}},lookupNode(r,a){var c=b.mayLookup(r);if(c)throw new b.ErrnoError(c);for(var u=b.hashName(r.id,a),p=b.nameTable[u];p;p=p.name_next){var v=p.name;if(p.parent.id===r.id&&v===a)return p}return b.lookup(r,a)},createNode(r,a,c,u){E(typeof r=="object");var p=new b.FSNode(r,a,c,u);return b.hashAddNode(p),p},destroyNode(r){b.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var a=["r","w","rw"][r&3];return r&512&&(a+="w"),a},nodePermissions(r,a){return b.ignorePermissions?0:a.includes("r")&&!(r.mode&292)||a.includes("w")&&!(r.mode&146)||a.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!b.isDir(r.mode))return 54;var a=b.nodePermissions(r,"x");return a||(r.node_ops.lookup?0:2)},mayCreate(r,a){if(!b.isDir(r.mode))return 54;try{var c=b.lookupNode(r,a);return 20}catch{}return b.nodePermissions(r,"wx")},mayDelete(r,a,c){var u;try{u=b.lookupNode(r,a)}catch(v){return v.errno}var p=b.nodePermissions(r,"wx");if(p)return p;if(c){if(!b.isDir(u.mode))return 54;if(b.isRoot(u)||b.getPath(u)===b.cwd())return 10}else if(b.isDir(u.mode))return 31;return 0},mayOpen(r,a){return r?b.isLink(r.mode)?32:b.isDir(r.mode)&&(b.flagsToPermissionString(a)!=="r"||a&576)?31:b.nodePermissions(r,b.flagsToPermissionString(a)):44},checkOpExists(r,a){if(!r)throw new b.ErrnoError(a);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=b.MAX_OPEN_FDS;r++)if(!b.streams[r])return r;throw new b.ErrnoError(33)},getStreamChecked(r){var a=b.getStream(r);if(!a)throw new b.ErrnoError(8);return a},getStream:r=>b.streams[r],createStream(r,a=-1){return E(a>=-1),r=Object.assign(new b.FSStream,r),a==-1&&(a=b.nextfd()),r.fd=a,b.streams[a]=r,r},closeStream(r){b.streams[r]=null},dupStream(r,a=-1){var c=b.createStream(r,a);return c.stream_ops?.dup?.(c),c},doSetAttr(r,a,c){var u=r?.stream_ops.setattr,p=u?r:a;u??=a.node_ops.setattr,b.checkOpExists(u,63),u(p,c)},chrdev_stream_ops:{open(r){var a=b.getDevice(r.node.rdev);r.stream_ops=a.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new b.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,a)=>r<<8|a,registerDevice(r,a){b.devices[r]={stream_ops:a}},getDevice:r=>b.devices[r],getMounts(r){for(var a=[],c=[r];c.length;){var u=c.pop();a.push(u),c.push(...u.mounts)}return a},syncfs(r,a){typeof r=="function"&&(a=r,r=!1),b.syncFSRequests++,b.syncFSRequests>1&&L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=b.getMounts(b.root.mount),u=0;function p(T){return E(b.syncFSRequests>0),b.syncFSRequests--,a(T)}function v(T){if(T)return v.errored?void 0:(v.errored=!0,p(T));++u>=c.length&&p(null)}c.forEach(T=>{if(!T.type.syncfs)return v(null);T.type.syncfs(T,r,v)})},mount(r,a,c){if(typeof r=="string")throw r;var u=c==="/",p=!c,v;if(u&&b.root)throw new b.ErrnoError(10);if(!u&&!p){var T=b.lookupPath(c,{follow_mount:!1});if(c=T.path,v=T.node,b.isMountpoint(v))throw new b.ErrnoError(10);if(!b.isDir(v.mode))throw new b.ErrnoError(54)}var A={type:r,opts:a,mountpoint:c,mounts:[]},O=r.mount(A);return O.mount=A,A.root=O,u?b.root=O:v&&(v.mounted=A,v.mount&&v.mount.mounts.push(A)),O},unmount(r){var a=b.lookupPath(r,{follow_mount:!1});if(!b.isMountpoint(a.node))throw new b.ErrnoError(28);var c=a.node,u=c.mounted,p=b.getMounts(u);Object.keys(b.nameTable).forEach(T=>{for(var A=b.nameTable[T];A;){var O=A.name_next;p.includes(A.mount)&&b.destroyNode(A),A=O}}),c.mounted=null;var v=c.mount.mounts.indexOf(u);E(v!==-1),c.mount.mounts.splice(v,1)},lookup(r,a){return r.node_ops.lookup(r,a)},mknod(r,a,c){var u=b.lookupPath(r,{parent:!0}),p=u.node,v=Et.basename(r);if(!v)throw new b.ErrnoError(28);if(v==="."||v==="..")throw new b.ErrnoError(20);var T=b.mayCreate(p,v);if(T)throw new b.ErrnoError(T);if(!p.node_ops.mknod)throw new b.ErrnoError(63);return p.node_ops.mknod(p,v,a,c)},statfs(r){return b.statfsNode(b.lookupPath(r,{follow:!0}).node)},statfsStream(r){return b.statfsNode(r.node)},statfsNode(r){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:b.nextInode,ffree:b.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(a,r.node_ops.statfs(r.mount.opts.root)),a},create(r,a=438){return a&=4095,a|=32768,b.mknod(r,a,0)},mkdir(r,a=511){return a&=1023,a|=16384,b.mknod(r,a,0)},mkdirTree(r,a){var c=r.split("/"),u="";for(var p of c)if(p){(u||Et.isAbs(r))&&(u+="/"),u+=p;try{b.mkdir(u,a)}catch(v){if(v.errno!=20)throw v}}},mkdev(r,a,c){return typeof c>"u"&&(c=a,a=438),a|=8192,b.mknod(r,a,c)},symlink(r,a){if(!Yi.resolve(r))throw new b.ErrnoError(44);var c=b.lookupPath(a,{parent:!0}),u=c.node;if(!u)throw new b.ErrnoError(44);var p=Et.basename(a),v=b.mayCreate(u,p);if(v)throw new b.ErrnoError(v);if(!u.node_ops.symlink)throw new b.ErrnoError(63);return u.node_ops.symlink(u,p,r)},rename(r,a){var c=Et.dirname(r),u=Et.dirname(a),p=Et.basename(r),v=Et.basename(a),T,A,O;if(T=b.lookupPath(r,{parent:!0}),A=T.node,T=b.lookupPath(a,{parent:!0}),O=T.node,!A||!O)throw new b.ErrnoError(44);if(A.mount!==O.mount)throw new b.ErrnoError(75);var q=b.lookupNode(A,p),Q=Yi.relative(r,u);if(Q.charAt(0)!==".")throw new b.ErrnoError(28);if(Q=Yi.relative(a,c),Q.charAt(0)!==".")throw new b.ErrnoError(55);var re;try{re=b.lookupNode(O,v)}catch{}if(q!==re){var ue=b.isDir(q.mode),he=b.mayDelete(A,p,ue);if(he)throw new b.ErrnoError(he);if(he=re?b.mayDelete(O,v,ue):b.mayCreate(O,v),he)throw new b.ErrnoError(he);if(!A.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint(q)||re&&b.isMountpoint(re))throw new b.ErrnoError(10);if(O!==A&&(he=b.nodePermissions(A,"w"),he))throw new b.ErrnoError(he);b.hashRemoveNode(q);try{A.node_ops.rename(q,O,v),q.parent=O}catch(xe){throw xe}finally{b.hashAddNode(q)}}},rmdir(r){var a=b.lookupPath(r,{parent:!0}),c=a.node,u=Et.basename(r),p=b.lookupNode(c,u),v=b.mayDelete(c,u,!0);if(v)throw new b.ErrnoError(v);if(!c.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.rmdir(c,u),b.destroyNode(p)},readdir(r){var a=b.lookupPath(r,{follow:!0}),c=a.node,u=b.checkOpExists(c.node_ops.readdir,54);return u(c)},unlink(r){var a=b.lookupPath(r,{parent:!0}),c=a.node;if(!c)throw new b.ErrnoError(44);var u=Et.basename(r),p=b.lookupNode(c,u),v=b.mayDelete(c,u,!1);if(v)throw new b.ErrnoError(v);if(!c.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.unlink(c,u),b.destroyNode(p)},readlink(r){var a=b.lookupPath(r),c=a.node;if(!c)throw new b.ErrnoError(44);if(!c.node_ops.readlink)throw new b.ErrnoError(28);return c.node_ops.readlink(c)},stat(r,a){var c=b.lookupPath(r,{follow:!a}),u=c.node,p=b.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(r){var a=b.getStreamChecked(r),c=a.node,u=a.stream_ops.getattr,p=u?a:c;return u??=c.node_ops.getattr,b.checkOpExists(u,63),u(p)},lstat(r){return b.stat(r,!0)},doChmod(r,a,c,u){b.doSetAttr(r,a,{mode:c&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(r,a,c){var u;if(typeof r=="string"){var p=b.lookupPath(r,{follow:!c});u=p.node}else u=r;b.doChmod(null,u,a,c)},lchmod(r,a){b.chmod(r,a,!0)},fchmod(r,a){var c=b.getStreamChecked(r);b.doChmod(c,c.node,a,!1)},doChown(r,a,c){b.doSetAttr(r,a,{timestamp:Date.now(),dontFollow:c})},chown(r,a,c,u){var p;if(typeof r=="string"){var v=b.lookupPath(r,{follow:!u});p=v.node}else p=r;b.doChown(null,p,u)},lchown(r,a,c){b.chown(r,a,c,!0)},fchown(r,a,c){var u=b.getStreamChecked(r);b.doChown(u,u.node,!1)},doTruncate(r,a,c){if(b.isDir(a.mode))throw new b.ErrnoError(31);if(!b.isFile(a.mode))throw new b.ErrnoError(28);var u=b.nodePermissions(a,"w");if(u)throw new b.ErrnoError(u);b.doSetAttr(r,a,{size:c,timestamp:Date.now()})},truncate(r,a){if(a<0)throw new b.ErrnoError(28);var c;if(typeof r=="string"){var u=b.lookupPath(r,{follow:!0});c=u.node}else c=r;b.doTruncate(null,c,a)},ftruncate(r,a){var c=b.getStreamChecked(r);if(a<0||(c.flags&2097155)===0)throw new b.ErrnoError(28);b.doTruncate(c,c.node,a)},utime(r,a,c){var u=b.lookupPath(r,{follow:!0}),p=u.node,v=b.checkOpExists(p.node_ops.setattr,63);v(p,{atime:a,mtime:c})},open(r,a,c=438){if(r==="")throw new b.ErrnoError(44);a=typeof a=="string"?pt(a):a,a&64?c=c&4095|32768:c=0;var u,p;if(typeof r=="object")u=r;else{p=r.endsWith("/");var v=b.lookupPath(r,{follow:!(a&131072),noent_okay:!0});u=v.node,r=v.path}var T=!1;if(a&64)if(u){if(a&128)throw new b.ErrnoError(20)}else{if(p)throw new b.ErrnoError(31);u=b.mknod(r,c|511,0),T=!0}if(!u)throw new b.ErrnoError(44);if(b.isChrdev(u.mode)&&(a&=-513),a&65536&&!b.isDir(u.mode))throw new b.ErrnoError(54);if(!T){var A=b.mayOpen(u,a);if(A)throw new b.ErrnoError(A)}a&512&&!T&&b.truncate(u,0),a&=-131713;var O=b.createStream({node:u,path:b.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return O.stream_ops.open&&O.stream_ops.open(O),T&&b.chmod(u,c&511),t.logReadFiles&&!(a&1)&&(r in b.readFiles||(b.readFiles[r]=1)),O},close(r){if(b.isClosed(r))throw new b.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(a){throw a}finally{b.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,a,c){if(b.isClosed(r))throw new b.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new b.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new b.ErrnoError(28);return r.position=r.stream_ops.llseek(r,a,c),r.ungotten=[],r.position},read(r,a,c,u,p){if(E(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.read)throw new b.ErrnoError(28);var v=typeof p<"u";if(!v)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var T=r.stream_ops.read(r,a,c,u,p);return v||(r.position+=T),T},write(r,a,c,u,p,v){if(E(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===0)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.write)throw new b.ErrnoError(28);r.seekable&&r.flags&1024&&b.llseek(r,0,2);var T=typeof p<"u";if(!T)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var A=r.stream_ops.write(r,a,c,u,p,v);return T||(r.position+=A),A},mmap(r,a,c,u,p){if((u&2)!==0&&(p&2)===0&&(r.flags&2097155)!==2)throw new b.ErrnoError(2);if((r.flags&2097155)===1)throw new b.ErrnoError(2);if(!r.stream_ops.mmap)throw new b.ErrnoError(43);if(!a)throw new b.ErrnoError(28);return r.stream_ops.mmap(r,a,c,u,p)},msync(r,a,c,u,p){return E(c>=0),r.stream_ops.msync?r.stream_ops.msync(r,a,c,u,p):0},ioctl(r,a,c){if(!r.stream_ops.ioctl)throw new b.ErrnoError(59);return r.stream_ops.ioctl(r,a,c)},readFile(r,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var c=b.open(r,a.flags),u=b.stat(r),p=u.size,v=new Uint8Array(p);return b.read(c,v,0,p,0),a.encoding==="utf8"&&(v=ve(v)),b.close(c),v},writeFile(r,a,c={}){c.flags=c.flags||577;var u=b.open(r,c.flags,c.mode);if(typeof a=="string"&&(a=new Uint8Array(C(a,!0))),ArrayBuffer.isView(a))b.write(u,a,0,a.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");b.close(u)},cwd:()=>b.currentPath,chdir(r){var a=b.lookupPath(r,{follow:!0});if(a.node===null)throw new b.ErrnoError(44);if(!b.isDir(a.node.mode))throw new b.ErrnoError(54);var c=b.nodePermissions(a.node,"x");if(c)throw new b.ErrnoError(c);b.currentPath=a.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(u,p,v,T,A)=>T,llseek:()=>0}),b.mkdev("/dev/null",b.makedev(1,3)),ne.register(b.makedev(5,0),ne.default_tty_ops),ne.register(b.makedev(6,0),ne.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var r=new Uint8Array(1024),a=0,c=()=>(a===0&&(Fs(r),a=r.byteLength),r[--a]);b.createDevice("/dev","random",c),b.createDevice("/dev","urandom",c),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var r=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var a=b.createNode(r,"fd",16895,73);return a.stream_ops={llseek:X.stream_ops.llseek},a.node_ops={lookup(c,u){var p=+u,v=b.getStreamChecked(p),T={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>v.path},id:p+1};return T.parent=T,T},readdir(){return Array.from(b.streams.entries()).filter(([c,u])=>u).map(([c,u])=>c.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(r,a,c){r?b.createDevice("/dev","stdin",r):b.symlink("/dev/tty","/dev/stdin"),a?b.createDevice("/dev","stdout",null,a):b.symlink("/dev/tty","/dev/stdout"),c?b.createDevice("/dev","stderr",null,c):b.symlink("/dev/tty1","/dev/stderr");var u=b.open("/dev/stdin",0),p=b.open("/dev/stdout",1),v=b.open("/dev/stderr",1);E(u.fd===0,`invalid handle for stdin (${u.fd})`),E(p.fd===1,`invalid handle for stdout (${p.fd})`),E(v.fd===2,`invalid handle for stderr (${v.fd})`)},staticInit(){b.nameTable=new Array(4096),b.mount(X,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:X}},init(r,a,c){E(!b.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),b.initialized=!0,r??=t.stdin,a??=t.stdout,c??=t.stderr,b.createStandardStreams(r,a,c)},quit(){b.initialized=!1,Lc(0);for(var r of b.streams)r&&b.close(r)},findObject(r,a){var c=b.analyzePath(r,a);return c.exists?c.object:null},analyzePath(r,a){try{var c=b.lookupPath(r,{follow:!a});r=c.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=b.lookupPath(r,{parent:!0});u.parentExists=!0,u.parentPath=c.path,u.parentObject=c.node,u.name=Et.basename(r),c=b.lookupPath(r,{follow:!a}),u.exists=!0,u.path=c.path,u.object=c.node,u.name=c.node.name,u.isRoot=c.path==="/"}catch(p){u.error=p.errno}return u},createPath(r,a,c,u){r=typeof r=="string"?r:b.getPath(r);for(var p=a.split("/").reverse();p.length;){var v=p.pop();if(v){var T=Et.join2(r,v);try{b.mkdir(T)}catch(A){if(A.errno!=20)throw A}r=T}}return T},createFile(r,a,c,u,p){var v=Et.join2(typeof r=="string"?r:b.getPath(r),a),T=We(u,p);return b.create(v,T)},createDataFile(r,a,c,u,p,v){var T=a;r&&(r=typeof r=="string"?r:b.getPath(r),T=a?Et.join2(r,a):r);var A=We(u,p),O=b.create(T,A);if(c){if(typeof c=="string"){for(var q=new Array(c.length),Q=0,re=c.length;Q<re;++Q)q[Q]=c.charCodeAt(Q);c=q}b.chmod(O,A|146);var ue=b.open(O,577);b.write(ue,c,0,c.length,0,v),b.close(ue),b.chmod(O,A)}},createDevice(r,a,c,u){var p=Et.join2(typeof r=="string"?r:b.getPath(r),a),v=We(!!c,!!u);b.createDevice.major??=64;var T=b.makedev(b.createDevice.major++,0);return b.registerDevice(T,{open(A){A.seekable=!1},close(A){u?.buffer?.length&&u(10)},read(A,O,q,Q,re){for(var ue=0,he=0;he<Q;he++){var xe;try{xe=c()}catch{throw new b.ErrnoError(29)}if(xe===void 0&&ue===0)throw new b.ErrnoError(6);if(xe==null)break;ue++,O[q+he]=xe}return ue&&(A.node.atime=Date.now()),ue},write(A,O,q,Q,re){for(var ue=0;ue<Q;ue++)try{u(O[q+ue])}catch{throw new b.ErrnoError(29)}return Q&&(A.node.mtime=A.node.ctime=Date.now()),ue}}),b.mkdev(p,v,T)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=I(r.url),r.usedBytes=r.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(r,a,c,u,p){class v{lengthKnown=!1;chunks=[];get(he){if(!(he>this.length-1||he<0)){var xe=he%this.chunkSize,qe=he/this.chunkSize|0;return this.getter(qe)[xe]}}setDataGetter(he){this.getter=he}cacheLength(){var he=new XMLHttpRequest;if(he.open("HEAD",c,!1),he.send(null),!(he.status>=200&&he.status<300||he.status===304))throw new Error("Couldn't load "+c+". Status: "+he.status);var xe=Number(he.getResponseHeader("Content-length")),qe,ct=(qe=he.getResponseHeader("Accept-Ranges"))&&qe==="bytes",lt=(qe=he.getResponseHeader("Content-Encoding"))&&qe==="gzip",Lt=1024*1024;ct||(Lt=xe);var xt=(Yt,pn)=>{if(Yt>pn)throw new Error("invalid range ("+Yt+", "+pn+") or no bytes requested!");if(pn>xe-1)throw new Error("only "+xe+" bytes available! programmer error!");var Tt=new XMLHttpRequest;if(Tt.open("GET",c,!1),xe!==Lt&&Tt.setRequestHeader("Range","bytes="+Yt+"-"+pn),Tt.responseType="arraybuffer",Tt.overrideMimeType&&Tt.overrideMimeType("text/plain; charset=x-user-defined"),Tt.send(null),!(Tt.status>=200&&Tt.status<300||Tt.status===304))throw new Error("Couldn't load "+c+". Status: "+Tt.status);return Tt.response!==void 0?new Uint8Array(Tt.response||[]):C(Tt.responseText||"",!0)},hn=this;hn.setDataGetter(Yt=>{var pn=Yt*Lt,Tt=(Yt+1)*Lt-1;if(Tt=Math.min(Tt,xe-1),typeof hn.chunks[Yt]>"u"&&(hn.chunks[Yt]=xt(pn,Tt)),typeof hn.chunks[Yt]>"u")throw new Error("doXHR failed!");return hn.chunks[Yt]}),(lt||!xe)&&(Lt=xe=1,xe=this.getter(0).length,Lt=xe,N("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=xe,this._chunkSize=Lt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!s)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var T=new v,A={isDevice:!1,contents:T}}else var A={isDevice:!1,url:c};var O=b.createFile(r,a,A,u,p);A.contents?O.contents=A.contents:A.url&&(O.contents=null,O.url=A.url),Object.defineProperties(O,{usedBytes:{get:function(){return this.contents.length}}});var q={},Q=Object.keys(O.stream_ops);Q.forEach(ue=>{var he=O.stream_ops[ue];q[ue]=(...xe)=>(b.forceLoadFile(O),he(...xe))});function re(ue,he,xe,qe,ct){var lt=ue.node.contents;if(ct>=lt.length)return 0;var Lt=Math.min(lt.length-ct,qe);if(E(Lt>=0),lt.slice)for(var xt=0;xt<Lt;xt++)he[xe+xt]=lt[ct+xt];else for(var xt=0;xt<Lt;xt++)he[xe+xt]=lt.get(ct+xt);return Lt}return q.read=(ue,he,xe,qe,ct)=>(b.forceLoadFile(O),re(ue,he,xe,qe,ct)),q.mmap=(ue,he,xe,qe,ct)=>{b.forceLoadFile(O);var lt=ee(he);if(!lt)throw new b.ErrnoError(48);return re(ue,ke,lt,he,xe),{ptr:lt,allocated:!0}},O.stream_ops=q,O},absolutePath(){be("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){be("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){be("FS.createLink has been removed; use FS.symlink instead")},joinPath(){be("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){be("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){be("FS.standardizePath has been removed; use PATH.normalize instead")}},Ke={DEFAULT_POLLMASK:5,calculateAt(r,a,c){if(Et.isAbs(a))return a;var u;if(r===-100)u=b.cwd();else{var p=Ke.getStreamFromFD(r);u=p.path}if(a.length==0){if(!c)throw new b.ErrnoError(44);return u}return u+"/"+a},writeStat(r,a){ge[r>>2]=a.dev,ge[r+4>>2]=a.mode,Ue[r+8>>2]=a.nlink,ge[r+12>>2]=a.uid,ge[r+16>>2]=a.gid,ge[r+20>>2]=a.rdev,Pt[r+24>>3]=BigInt(a.size),ge[r+32>>2]=4096,ge[r+36>>2]=a.blocks;var c=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return Pt[r+40>>3]=BigInt(Math.floor(c/1e3)),Ue[r+48>>2]=c%1e3*1e3*1e3,Pt[r+56>>3]=BigInt(Math.floor(u/1e3)),Ue[r+64>>2]=u%1e3*1e3*1e3,Pt[r+72>>3]=BigInt(Math.floor(p/1e3)),Ue[r+80>>2]=p%1e3*1e3*1e3,Pt[r+88>>3]=BigInt(a.ino),0},writeStatFs(r,a){ge[r+4>>2]=a.bsize,ge[r+40>>2]=a.bsize,ge[r+8>>2]=a.blocks,ge[r+12>>2]=a.bfree,ge[r+16>>2]=a.bavail,ge[r+20>>2]=a.files,ge[r+24>>2]=a.ffree,ge[r+28>>2]=a.fsid,ge[r+44>>2]=a.flags,ge[r+36>>2]=a.namelen},doMsync(r,a,c,u,p){if(!b.isFile(a.node.mode))throw new b.ErrnoError(43);if(u&2)return 0;var v=we.slice(r,r+c);b.msync(a,v,p,c,u)},getStreamFromFD(r){var a=b.getStreamChecked(r);return a},varargs:void 0,getStr(r){var a=Qe(r);return a}};function cn(r,a,c){try{var u=Ke.getStreamFromFD(r);if(E(!c),u.fd===a)return-28;if(a<0||a>=b.MAX_OPEN_FDS)return-8;var p=b.getStream(a);return p&&b.close(p),b.dupStream(u,a).fd}catch(v){if(typeof b>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}var ze=()=>{E(Ke.varargs!=null);var r=ge[+Ke.varargs>>2];return Ke.varargs+=4,r},Xt=ze;function Mt(r,a,c){Ke.varargs=c;try{var u=Ke.getStreamFromFD(r);switch(a){case 0:{var p=ze();if(p<0)return-28;for(;b.streams[p];)p++;var v;return v=b.dupStream(u,p),v.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=ze();return u.flags|=p,0}case 12:{var p=Xt(),T=0;return Ze[p+T>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof b>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Ii(r,a){try{return Ke.writeStat(a,b.fstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function un(r,a,c){Ke.varargs=c;try{var u=Ke.getStreamFromFD(r);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),v=Xt();ge[v>>2]=p.c_iflag||0,ge[v+4>>2]=p.c_oflag||0,ge[v+8>>2]=p.c_cflag||0,ge[v+12>>2]=p.c_lflag||0;for(var T=0;T<32;T++)ke[v+T+17]=p.c_cc[T]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var v=Xt(),A=ge[v>>2],O=ge[v+4>>2],q=ge[v+8>>2],Q=ge[v+12>>2],re=[],T=0;T<32;T++)re.push(ke[v+T+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:A,c_oflag:O,c_cflag:q,c_lflag:Q,c_cc:re})}return 0}case 21519:{if(!u.tty)return-59;var v=Xt();return ge[v>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var v=Xt();return b.ioctl(u,a,v)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var ue=u.tty.ops.ioctl_tiocgwinsz(u.tty),v=Xt();Ze[v>>1]=ue[0],Ze[v+2>>1]=ue[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(he){if(typeof b>"u"||he.name!=="ErrnoError")throw he;return-he.errno}}function Wr(r,a){try{return r=Ke.getStr(r),Ke.writeStat(a,b.lstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function hi(r,a,c,u){try{a=Ke.getStr(a);var p=u&256,v=u&4096;return u=u&-6401,E(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=Ke.calculateAt(r,a,v),Ke.writeStat(c,p?b.lstat(a):b.stat(a))}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function Li(r,a,c,u){Ke.varargs=u;try{a=Ke.getStr(a),a=Ke.calculateAt(r,a);var p=u?ze():0;return b.open(a,c,p).fd}catch(v){if(typeof b>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}function vt(r,a){try{return r=Ke.getStr(r),Ke.writeStat(a,b.stat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var jt=()=>be("native code called abort()"),wt=r=>{for(var a="";;){var c=we[r++];if(!c)return a;a+=String.fromCharCode(c)}},bt={},Nt={},Mn={},Ji=class extends Error{constructor(a){super(a),this.name="BindingError"}},gt=r=>{throw new Ji(r)};function Cp(r,a,c={}){var u=a.name;if(r||gt(`type "${u}" must have a positive integer typeid pointer`),Nt.hasOwnProperty(r)){if(c.ignoreDuplicateRegistrations)return;gt(`Cannot register type '${u}' twice`)}if(Nt[r]=a,delete Mn[r],bt.hasOwnProperty(r)){var p=bt[r];delete bt[r],p.forEach(v=>v())}}function Gn(r,a,c={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Cp(r,a,c)}var gh=(r,a,c)=>{switch(a){case 1:return c?u=>ke[u]:u=>we[u];case 2:return c?u=>Ze[u>>1]:u=>Ct[u>>1];case 4:return c?u=>ge[u>>2]:u=>Ue[u>>2];case 8:return c?u=>Pt[u>>3]:u=>kt[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},xr=r=>{if(r===null)return"null";var a=typeof r;return a==="object"||a==="array"||a==="function"?r.toString():""+r},_h=(r,a,c,u)=>{if(a<c||a>u)throw new TypeError(`Passing a number "${xr(a)}" from JS side to C/C++ side to an argument of type "${r}", which is outside the valid range [${c}, ${u}]!`)},Pp=(r,a,c,u,p)=>{a=wt(a);let v=u===0n,T=A=>A;if(v){let A=c*8;T=O=>BigInt.asUintN(A,O),p=T(p)}Gn(r,{name:a,fromWireType:T,toWireType:(A,O)=>{if(typeof O=="number")O=BigInt(O);else if(typeof O!="bigint")throw new TypeError(`Cannot convert "${xr(O)}" to ${this.name}`);return _h(a,O,u,p),O},argPackAdvance:di,readValueFromPointer:gh(a,c,!v),destructorFunction:null})},di=8,Ip=(r,a,c,u)=>{a=wt(a),Gn(r,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,v){return v?c:u},argPackAdvance:di,readValueFromPointer:function(p){return this.fromWireType(we[p])},destructorFunction:null})},Lp=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),Sc=r=>{function a(c){return c.$$.ptrType.registeredClass.name}gt(a(r)+" instance already deleted")},Mc=!1,vh=r=>{},Dp=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},xh=r=>{r.count.value-=1;var a=r.count.value===0;a&&Dp(r)},yh=(r,a,c)=>{if(a===c)return r;if(c.baseClass===void 0)return null;var u=yh(r,a,c.baseClass);return u===null?null:c.downcast(u)},Sh={},Fp={},Np=(r,a)=>{for(a===void 0&&gt("ptr should not be undefined");r.baseClass;)a=r.upcast(a),r=r.baseClass;return a},Up=(r,a)=>(a=Np(r,a),Fp[a]),Op=class extends Error{constructor(a){super(a),this.name="InternalError"}},Ya=r=>{throw new Op(r)},Za=(r,a)=>{(!a.ptrType||!a.ptr)&&Ya("makeClassHandle requires ptr and ptrType");var c=!!a.smartPtrType,u=!!a.smartPtr;return c!==u&&Ya("Both smartPtrType and smartPtr must be specified"),a.count={value:1},Os(Object.create(r,{$$:{value:a,writable:!0}}))};function Mh(r){var a=this.getPointee(r);if(!a)return this.destructor(r),null;var c=Up(this.registeredClass,a);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=a,c.$$.smartPtr=r,c.clone();var u=c.clone();return this.destructor(r),u}function p(){return this.isSmartPointer?Za(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:r}):Za(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var v=this.registeredClass.getActualType(a),T=Sh[v];if(!T)return p.call(this);var A;this.isConst?A=T.constPointerType:A=T.pointerType;var O=yh(a,this.registeredClass,A.registeredClass);return O===null?p.call(this):this.isSmartPointer?Za(A.registeredClass.instancePrototype,{ptrType:A,ptr:O,smartPtrType:this,smartPtr:r}):Za(A.registeredClass.instancePrototype,{ptrType:A,ptr:O})}var Os=r=>typeof FinalizationRegistry>"u"?(Os=a=>a,r):(Mc=new FinalizationRegistry(a=>{console.warn(a.leakWarning),xh(a.$$)}),Os=a=>{var c=a.$$,u=!!c.smartPtr;if(u){var p={$$:c},v=c.ptrType.registeredClass,T=new Error(`Embind found a leaked C++ instance ${v.name} <${_e(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(T,Mh),p.leakWarning=T.stack.replace(/^Error: /,""),Mc.register(a,p,a)}return a},vh=a=>Mc.unregister(a),Os(r)),Ja=[],Bp=()=>{for(;Ja.length;){var r=Ja.pop();r.$$.deleteScheduled=!1,r.delete()}},bh,kp=()=>{let r=Ka.prototype;Object.assign(r,{isAliasOf(c){if(!(this instanceof Ka)||!(c instanceof Ka))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var v=c.$$.ptrType.registeredClass,T=c.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;v.baseClass;)T=v.upcast(T),v=v.baseClass;return u===v&&p===T},clone(){if(this.$$.ptr||Sc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=Os(Object.create(Object.getPrototypeOf(this),{$$:{value:Lp(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||Sc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),vh(this),xh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Sc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),Ja.push(this),Ja.length===1&&bh&&bh(Bp),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(r[a]=r.delete)};function Ka(){}var ja=(r,a)=>Object.defineProperty(a,"name",{value:r}),bc=(r,a,c)=>{if(r[a].overloadTable===void 0){var u=r[a];r[a]=function(...p){return r[a].overloadTable.hasOwnProperty(p.length)||gt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${r[a].overloadTable})!`),r[a].overloadTable[p.length].apply(this,p)},r[a].overloadTable=[],r[a].overloadTable[u.argCount]=u}},wc=(r,a,c)=>{t.hasOwnProperty(r)?((c===void 0||t[r].overloadTable!==void 0&&t[r].overloadTable[c]!==void 0)&&gt(`Cannot register public name '${r}' twice`),bc(t,r,r),t[r].overloadTable.hasOwnProperty(c)&&gt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[r].overloadTable[c]=a):(t[r]=a,t[r].argCount=c)},zp=48,Vp=57,Gp=r=>{E(typeof r=="string"),r=r.replace(/[^a-zA-Z0-9_]/g,"$");var a=r.charCodeAt(0);return a>=zp&&a<=Vp?`_${r}`:r};function Hp(r,a,c,u,p,v,T,A){this.name=r,this.constructor=a,this.instancePrototype=c,this.rawDestructor=u,this.baseClass=p,this.getActualType=v,this.upcast=T,this.downcast=A,this.pureVirtualFunctions=[]}var Qa=(r,a,c)=>{for(;a!==c;)a.upcast||gt(`Expected null or instance of ${c.name}, got an instance of ${a.name}`),r=a.upcast(r),a=a.baseClass;return r};function Wp(r,a){if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;a.$$||gt(`Cannot pass "${xr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Qa(a.$$.ptr,c,this.registeredClass);return u}function Xp(r,a){var c;if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,c),c):0;(!a||!a.$$)&&gt(`Cannot pass "${xr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(c=Qa(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&gt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?c=a.$$.smartPtr:gt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)c=a.$$.smartPtr;else{var p=a.clone();c=this.rawShare(c,Qt.toHandle(()=>p.delete())),r!==null&&r.push(this.rawDestructor,c)}break;default:gt("Unsupporting sharing policy")}return c}function $p(r,a){if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;a.$$||gt(`Cannot pass "${xr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Qa(a.$$.ptr,c,this.registeredClass);return u}function eo(r){return this.fromWireType(Ue[r>>2])}var qp=()=>{Object.assign(to.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},argPackAdvance:di,readValueFromPointer:eo,fromWireType:Mh})};function to(r,a,c,u,p,v,T,A,O,q,Q){this.name=r,this.registeredClass=a,this.isReference=c,this.isConst=u,this.isSmartPointer=p,this.pointeeType=v,this.sharingPolicy=T,this.rawGetPointee=A,this.rawConstructor=O,this.rawShare=q,this.rawDestructor=Q,!p&&a.baseClass===void 0?u?(this.toWireType=Wp,this.destructorFunction=null):(this.toWireType=$p,this.destructorFunction=null):this.toWireType=Xp}var wh=(r,a,c)=>{t.hasOwnProperty(r)||Ya("Replacing nonexistent public symbol"),t[r].overloadTable!==void 0&&c!==void 0?t[r].overloadTable[c]=a:(t[r]=a,t[r].argCount=c)},Eh=[],no,Me=r=>{var a=Eh[r];return a||(Eh[r]=a=no.get(r)),E(no.get(r)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},fi=(r,a,c=!1)=>{E(!c,"Async bindings are only supported with JSPI."),r=wt(r);function u(){var v=Me(a);return v}var p=u();return typeof p!="function"&&gt(`unknown function pointer with signature ${r}: ${a}`),p};class Yp extends Error{}var Th=r=>{var a=Wh(r),c=wt(a);return ei(a),c},yr=(r,a)=>{var c=[],u={};function p(v){if(!u[v]&&!Nt[v]){if(Mn[v]){Mn[v].forEach(p);return}c.push(v),u[v]=!0}}throw a.forEach(p),new Yp(`${r}: `+c.map(Th).join([", "]))},Qn=(r,a,c)=>{r.forEach(A=>Mn[A]=a);function u(A){var O=c(A);O.length!==r.length&&Ya("Mismatched type converter count");for(var q=0;q<r.length;++q)Gn(r[q],O[q])}var p=new Array(a.length),v=[],T=0;a.forEach((A,O)=>{Nt.hasOwnProperty(A)?p[O]=Nt[A]:(v.push(A),bt.hasOwnProperty(A)||(bt[A]=[]),bt[A].push(()=>{p[O]=Nt[A],++T,T===v.length&&u(p)}))}),v.length===0&&u(p)},Zp=(r,a,c,u,p,v,T,A,O,q,Q,re,ue)=>{Q=wt(Q),v=fi(p,v),A&&=fi(T,A),q&&=fi(O,q),ue=fi(re,ue);var he=Gp(Q);wc(he,function(){yr(`Cannot construct ${Q} due to unbound types`,[u])}),Qn([r,a,c],u?[u]:[],xe=>{xe=xe[0];var qe,ct;u?(qe=xe.registeredClass,ct=qe.instancePrototype):ct=Ka.prototype;var lt=ja(Q,function(...Tt){if(Object.getPrototypeOf(this)!==Lt)throw new Ji(`Use 'new' to construct ${Q}`);if(xt.constructor_body===void 0)throw new Ji(`${Q} has no accessible constructor`);var mi=xt.constructor_body[Tt.length];if(mi===void 0)throw new Ji(`Tried to invoke ctor of ${Q} with invalid number of parameters (${Tt.length}) - expected (${Object.keys(xt.constructor_body).toString()}) parameters instead!`);return mi.apply(this,Tt)}),Lt=Object.create(ct,{constructor:{value:lt}});lt.prototype=Lt;var xt=new Hp(Q,lt,Lt,ue,qe,v,A,q);xt.baseClass&&(xt.baseClass.__derivedClasses??=[],xt.baseClass.__derivedClasses.push(xt));var hn=new to(Q,xt,!0,!1,!1),Yt=new to(Q+"*",xt,!1,!1,!1),pn=new to(Q+" const*",xt,!1,!0,!1);return Sh[r]={pointerType:Yt,constPointerType:pn},wh(he,lt),[hn,Yt,pn]})},Ec=r=>{for(;r.length;){var a=r.pop(),c=r.pop();c(a)}};function Ah(r){for(var a=1;a<r.length;++a)if(r[a]!==null&&r[a].destructorFunction===void 0)return!0;return!1}function Jp(r,a,c,u,p){if(r<a||r>c){var v=a==c?a:`${a} to ${c}`;p(`function ${u} called with ${r} arguments, expected ${v}`)}}function Kp(r,a,c,u){var p=Ah(r),v=r.length-2,T=[],A=["fn"];a&&A.push("thisWired");for(var O=0;O<v;++O)T.push(`arg${O}`),A.push(`arg${O}Wired`);T=T.join(","),A=A.join(",");var q=`return function (${T}) {
`;q+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&(q+=`var destructors = [];
`);var Q=p?"destructors":"null",re=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(q+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var O=0;O<v;++O)q+=`var arg${O}Wired = argType${O}['toWireType'](${Q}, arg${O});
`,re.push(`argType${O}`);if(q+=(c||u?"var rv = ":"")+`invoker(${A});
`,p)q+=`runDestructors(destructors);
`;else for(var O=a?1:2;O<r.length;++O){var ue=O===1?"thisWired":"arg"+(O-2)+"Wired";r[O].destructorFunction!==null&&(q+=`${ue}_dtor(${ue});
`,re.push(`${ue}_dtor`))}return c&&(q+=`var ret = retType['fromWireType'](rv);
return ret;
`),q+=`}
`,re.push("checkArgCount","minArgs","maxArgs"),q=`if (arguments.length !== ${re.length}){ throw new Error(humanName + "Expected ${re.length} closure arguments " + arguments.length + " given."); }
${q}`,[re,q]}function jp(r){for(var a=r.length-2,c=r.length-1;c>=2&&r[c].optional;--c)a--;return a}function io(r,a,c,u,p,v){var T=a.length;T<2&&gt("argTypes array size mismatch! Must at least get return value and 'this' types!"),E(!v,"Async bindings are only supported with JSPI.");for(var A=a[1]!==null&&c!==null,O=Ah(a),q=a[0].name!=="void",Q=T-2,re=jp(a),ue=[r,gt,u,p,Ec,a[0],a[1]],he=0;he<T-2;++he)ue.push(a[he+2]);if(!O)for(var he=A?1:2;he<a.length;++he)a[he].destructorFunction!==null&&ue.push(a[he].destructorFunction);ue.push(Jp,re,Q);let[xe,qe]=Kp(a,A,q,v);var ct=new Function(...xe,qe)(...ue);return ja(r,ct)}var ro=(r,a)=>{for(var c=[],u=0;u<r;u++)c.push(Ue[a+u*4>>2]);return c},Tc=r=>{r=r.trim();let a=r.indexOf("(");return a===-1?r:(E(r.endsWith(")"),"Parentheses for argument names should match."),r.slice(0,a))},Qp=(r,a,c,u,p,v,T,A,O)=>{var q=ro(c,u);a=wt(a),a=Tc(a),v=fi(p,v,A),Qn([],[r],Q=>{Q=Q[0];var re=`${Q.name}.${a}`;function ue(){yr(`Cannot call ${re} due to unbound types`,q)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var he=Q.registeredClass.constructor;return he[a]===void 0?(ue.argCount=c-1,he[a]=ue):(bc(he,a,re),he[a].overloadTable[c-1]=ue),Qn([],q,xe=>{var qe=[xe[0],null].concat(xe.slice(1)),ct=io(re,qe,null,v,T,A);if(he[a].overloadTable===void 0?(ct.argCount=c-1,he[a]=ct):he[a].overloadTable[c-1]=ct,Q.registeredClass.__derivedClasses)for(let lt of Q.registeredClass.__derivedClasses)lt.constructor.hasOwnProperty(a)||(lt.constructor[a]=ct);return[]}),[]})},em=(r,a,c,u,p,v)=>{E(a>0);var T=ro(a,c);p=fi(u,p),Qn([],[r],A=>{A=A[0];var O=`constructor ${A.name}`;if(A.registeredClass.constructor_body===void 0&&(A.registeredClass.constructor_body=[]),A.registeredClass.constructor_body[a-1]!==void 0)throw new Ji(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${A.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return A.registeredClass.constructor_body[a-1]=()=>{yr(`Cannot construct ${A.name} due to unbound types`,T)},Qn([],T,q=>(q.splice(1,0,null),A.registeredClass.constructor_body[a-1]=io(O,q,null,p,v),[])),[]})},tm=(r,a,c,u,p,v,T,A,O,q)=>{var Q=ro(c,u);a=wt(a),a=Tc(a),v=fi(p,v,O),Qn([],[r],re=>{re=re[0];var ue=`${re.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),A&&re.registeredClass.pureVirtualFunctions.push(a);function he(){yr(`Cannot call ${ue} due to unbound types`,Q)}var xe=re.registeredClass.instancePrototype,qe=xe[a];return qe===void 0||qe.overloadTable===void 0&&qe.className!==re.name&&qe.argCount===c-2?(he.argCount=c-2,he.className=re.name,xe[a]=he):(bc(xe,a,ue),xe[a].overloadTable[c-2]=he),Qn([],Q,ct=>{var lt=io(ue,ct,re,v,T,O);return xe[a].overloadTable===void 0?(lt.argCount=c-2,xe[a]=lt):xe[a].overloadTable[c-2]=lt,[]}),[]})},Rh=(r,a,c)=>(r instanceof Object||gt(`${c} with invalid "this": ${r}`),r instanceof a.registeredClass.constructor||gt(`${c} incompatible with "this" of type ${r.constructor.name}`),r.$$.ptr||gt(`cannot call emscripten binding method ${c} on deleted object`),Qa(r.$$.ptr,r.$$.ptrType.registeredClass,a.registeredClass)),nm=(r,a,c,u,p,v,T,A,O,q)=>{a=wt(a),p=fi(u,p),Qn([],[r],Q=>{Q=Q[0];var re=`${Q.name}.${a}`,ue={get(){yr(`Cannot access ${re} due to unbound types`,[c,T])},enumerable:!0,configurable:!0};return O?ue.set=()=>yr(`Cannot access ${re} due to unbound types`,[c,T]):ue.set=he=>gt(re+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,a,ue),Qn([],O?[c,T]:[c],he=>{var xe=he[0],qe={get(){var lt=Rh(this,Q,re+" getter");return xe.fromWireType(p(v,lt))},enumerable:!0};if(O){O=fi(A,O);var ct=he[1];qe.set=function(lt){var Lt=Rh(this,Q,re+" setter"),xt=[];O(q,Lt,ct.toWireType(xt,lt)),Ec(xt)}}return Object.defineProperty(Q.registeredClass.instancePrototype,a,qe),[]}),[]})},im=(r,a,c)=>{r=wt(r),Qn([],[a],u=>(u=u[0],t[r]=u.fromWireType(c),[]))},Ch=[],pi=[0,1,,1,null,1,!0,1,!1,1],Ac=r=>{r>9&&--pi[r+1]===0&&(E(pi[r]!==void 0,"Decref for unallocated handle."),pi[r]=void 0,Ch.push(r))},Qt={toValue:r=>(r||gt(`Cannot use deleted val. handle = ${r}`),E(r===2||pi[r]!==void 0&&r%2===0,`invalid handle: ${r}`),pi[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Ch.pop()||pi.length;return pi[a]=r,pi[a+1]=1,a}}}},Ph={name:"emscripten::val",fromWireType:r=>{var a=Qt.toValue(r);return Ac(r),a},toWireType:(r,a)=>Qt.toHandle(a),argPackAdvance:di,readValueFromPointer:eo,destructorFunction:null},Ih=r=>Gn(r,Ph),rm=(r,a,c)=>{switch(a){case 1:return c?function(u){return this.fromWireType(ke[u])}:function(u){return this.fromWireType(we[u])};case 2:return c?function(u){return this.fromWireType(Ze[u>>1])}:function(u){return this.fromWireType(Ct[u>>1])};case 4:return c?function(u){return this.fromWireType(ge[u>>2])}:function(u){return this.fromWireType(Ue[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},sm=(r,a,c,u)=>{a=wt(a);function p(){}p.values={},Gn(r,{name:a,constructor:p,fromWireType:function(v){return this.constructor.values[v]},toWireType:(v,T)=>T.value,argPackAdvance:di,readValueFromPointer:rm(a,c,u),destructorFunction:null}),wc(a,p)},Bs=(r,a)=>{var c=Nt[r];return c===void 0&&gt(`${a} has unknown type ${Th(r)}`),c},am=(r,a,c)=>{var u=Bs(r,"enum");a=wt(a);var p=u.constructor,v=Object.create(u.constructor.prototype,{value:{value:c},constructor:{value:ja(`${u.name}_${a}`,function(){})}});p.values[c]=v,p[a]=v},om=(r,a)=>{switch(a){case 4:return function(c){return this.fromWireType(Dt[c>>2])};case 8:return function(c){return this.fromWireType(ht[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${r}`)}},lm=(r,a,c)=>{a=wt(a),Gn(r,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${xr(p)} to ${this.name}`);return p},argPackAdvance:di,readValueFromPointer:om(a,c),destructorFunction:null})},cm=(r,a,c,u,p,v,T,A)=>{var O=ro(a,c);r=wt(r),r=Tc(r),p=fi(u,p,T),wc(r,function(){yr(`Cannot call ${r} due to unbound types`,O)},a-1),Qn([],O,q=>{var Q=[q[0],null].concat(q.slice(1));return wh(r,io(r,Q,null,p,v,T),a-1),[]})},um=(r,a,c,u,p)=>{a=wt(a);let v=u===0,T=O=>O;if(v){var A=32-8*c;T=O=>O<<A>>>A,p=T(p)}Gn(r,{name:a,fromWireType:T,toWireType:(O,q)=>{if(typeof q!="number"&&typeof q!="boolean")throw new TypeError(`Cannot convert "${xr(q)}" to ${a}`);return _h(a,q,u,p),q},argPackAdvance:di,readValueFromPointer:gh(a,c,u!==0),destructorFunction:null})},hm=(r,a,c)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function v(T){var A=Ue[T>>2],O=Ue[T+4>>2];return new p(ke.buffer,O,A)}c=wt(c),Gn(r,{name:c,fromWireType:v,argPackAdvance:di,readValueFromPointer:v},{ignoreDuplicateRegistrations:!0})},dm=Object.assign({optional:!0},Ph),fm=(r,a)=>{Gn(r,dm)},Sr=(r,a,c)=>(E(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Us(r,we,a,c)),pm=(r,a)=>{a=wt(a);var c=!0;Gn(r,{name:a,fromWireType(u){var p=Ue[u>>2],v=u+4,T;if(c)for(var A=v,O=0;O<=p;++O){var q=v+O;if(O==p||we[q]==0){var Q=q-A,re=Qe(A,Q);T===void 0?T=re:(T+="\0",T+=re),A=q+1}}else{for(var ue=new Array(p),O=0;O<p;++O)ue[O]=String.fromCharCode(we[v+O]);T=ue.join("")}return ei(u),T},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var v,T=typeof p=="string";T||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||gt("Cannot pass non-string to std::string"),c&&T?v=Zi(p):v=p.length;var A=Ic(4+v+1),O=A+4;if(Ue[A>>2]=v,T)if(c)Sr(p,O,v+1);else for(var q=0;q<v;++q){var Q=p.charCodeAt(q);Q>255&&(ei(A),gt("String has UTF-16 code units that do not fit in 8 bits")),we[O+q]=Q}else we.set(p,O);return u!==null&&u.push(ei,A),A},argPackAdvance:di,readValueFromPointer:eo,destructorFunction(u){ei(u)}})},Lh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,mm=(r,a)=>{E(r%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=r>>1,u=c+a/2,p=c;!(p>=u)&&Ct[p];)++p;if(p-c>16&&Lh)return Lh.decode(Ct.subarray(c,p));for(var v="",T=c;!(T>=u);++T){var A=Ct[T];if(A==0)break;v+=String.fromCharCode(A)}return v},gm=(r,a,c)=>{if(E(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),E(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var u=a,p=c<r.length*2?c/2:r.length,v=0;v<p;++v){var T=r.charCodeAt(v);Ze[a>>1]=T,a+=2}return Ze[a>>1]=0,a-u},_m=r=>r.length*2,vm=(r,a)=>{E(r%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",u=0;!(u>=a/4);u++){var p=ge[r+u*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},xm=(r,a,c)=>{if(E(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),E(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var u=a,p=u+c-4,v=0;v<r.length;++v){var T=r.codePointAt(v);if(T>65535&&v++,ge[a>>2]=T,a+=4,a+4>p)break}return ge[a>>2]=0,a-u},ym=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.codePointAt(c);u>65535&&c++,a+=4}return a},Sm=(r,a,c)=>{c=wt(c);var u,p,v,T;a===2?(u=mm,p=gm,T=_m,v=A=>Ct[A>>1]):a===4&&(u=vm,p=xm,T=ym,v=A=>Ue[A>>2]),Gn(r,{name:c,fromWireType:A=>{for(var O=Ue[A>>2],q,Q=A+4,re=0;re<=O;++re){var ue=A+4+re*a;if(re==O||v(ue)==0){var he=ue-Q,xe=u(Q,he);q===void 0?q=xe:(q+="\0",q+=xe),Q=ue+a}}return ei(A),q},toWireType:(A,O)=>{typeof O!="string"&&gt(`Cannot pass non-string to C++ string type ${c}`);var q=T(O),Q=Ic(4+q+a);return Ue[Q>>2]=q/a,p(O,Q+4,q+a),A!==null&&A.push(ei,Q),Q},argPackAdvance:di,readValueFromPointer:eo,destructorFunction(A){ei(A)}})},Mm=(r,a)=>{Ih(r)},bm=(r,a)=>{a=wt(a),Gn(r,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,u)=>{}})},wm=()=>{throw new G},Dh=(r,a,c)=>{var u=[],p=r.toWireType(u,c);return u.length&&(Ue[a>>2]=Qt.toHandle(u)),p},Em=(r,a,c)=>(r=Qt.toValue(r),a=Bs(a,"emval::as"),Dh(a,c,r)),Tm=(r,a)=>(r=Qt.toValue(r),a=Bs(a,"emval::as"),a.toWireType(null,r)),so=[],Am=(r,a,c,u)=>(r=so[r],a=Qt.toValue(a),r(null,a,c,u)),Rm={},Rc=r=>{var a=Rm[r];return a===void 0?wt(r):a},Cm=(r,a,c,u,p)=>(r=so[r],a=Qt.toValue(a),c=Rc(c),r(a,a[c],u,p)),Fh=()=>globalThis,Pm=r=>r===0?Qt.toHandle(Fh()):(r=Rc(r),Qt.toHandle(Fh()[r])),Im=r=>{var a=so.length;return so.push(r),a},Lm=(r,a)=>{for(var c=new Array(r),u=0;u<r;++u)c[u]=Bs(Ue[a+u*4>>2],`parameter ${u}`);return c},Dm=(r,a,c)=>{var u=Lm(r,a),p=u.shift();r--;var v=`return function (obj, func, destructorsRef, args) {
`,T=0,A=[];c===0&&A.push("obj");for(var O=["retType"],q=[p],Q=0;Q<r;++Q)A.push(`arg${Q}`),O.push(`argType${Q}`),q.push(u[Q]),v+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${T?"+"+T:""});
`,T+=u[Q].argPackAdvance;var re=c===1?"new func":"func.call";v+=`  var rv = ${re}(${A.join(", ")});
`,p.isVoid||(O.push("emval_returnValue"),q.push(Dh),v+=`  return emval_returnValue(retType, destructorsRef, rv);
`),v+=`};
`;var ue=new Function(...O,v)(...q),he=`methodCaller<(${u.map(xe=>xe.name).join(", ")}) => ${p.name}>`;return Im(ja(he,ue))},Fm=(r,a)=>(r=Qt.toValue(r),a=Qt.toValue(a),Qt.toHandle(r[a])),Nm=r=>{r>9&&(pi[r+1]+=1)},Um=r=>(r=Qt.toValue(r),typeof r=="number"),Om=r=>(r=Qt.toValue(r),typeof r=="string"),Bm=()=>Qt.toHandle([]),km=r=>Qt.toHandle(Rc(r)),zm=r=>{var a=Qt.toValue(r);Ec(a),Ac(r)},Vm=(r,a)=>{r=Bs(r,"_emval_take_value");var c=r.readValueFromPointer(a);return Qt.toHandle(c)},Gm=r=>{throw r=Qt.toValue(r),r},Hm=r=>r%4===0&&(r%100!==0||r%400===0),Wm=[0,31,60,91,121,152,182,213,244,274,305,335],Xm=[0,31,59,90,120,151,181,212,243,273,304,334],Nh=r=>{var a=Hm(r.getFullYear()),c=a?Wm:Xm,u=c[r.getMonth()]+r.getDate()-1;return u},$m=9007199254740992,qm=-9007199254740992,Cc=r=>r<qm||r>$m?NaN:Number(r);function Ym(r,a){r=Cc(r);var c=new Date(r*1e3);ge[a>>2]=c.getSeconds(),ge[a+4>>2]=c.getMinutes(),ge[a+8>>2]=c.getHours(),ge[a+12>>2]=c.getDate(),ge[a+16>>2]=c.getMonth(),ge[a+20>>2]=c.getFullYear()-1900,ge[a+24>>2]=c.getDay();var u=Nh(c)|0;ge[a+28>>2]=u,ge[a+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),v=new Date(c.getFullYear(),6,1).getTimezoneOffset(),T=p.getTimezoneOffset(),A=(v!=T&&c.getTimezoneOffset()==Math.min(T,v))|0;ge[a+32>>2]=A}var Zm=function(r){var a=(()=>{var c=new Date(ge[r+20>>2]+1900,ge[r+16>>2],ge[r+12>>2],ge[r+8>>2],ge[r+4>>2],ge[r>>2],0),u=ge[r+32>>2],p=c.getTimezoneOffset(),v=new Date(c.getFullYear(),0,1),T=new Date(c.getFullYear(),6,1).getTimezoneOffset(),A=v.getTimezoneOffset(),O=Math.min(A,T);if(u<0)ge[r+32>>2]=+(T!=A&&O==p);else if(u>0!=(O==p)){var q=Math.max(A,T),Q=u>0?O:q;c.setTime(c.getTime()+(Q-p)*6e4)}ge[r+24>>2]=c.getDay();var re=Nh(c)|0;ge[r+28>>2]=re,ge[r>>2]=c.getSeconds(),ge[r+4>>2]=c.getMinutes(),ge[r+8>>2]=c.getHours(),ge[r+12>>2]=c.getDate(),ge[r+16>>2]=c.getMonth(),ge[r+20>>2]=c.getYear();var ue=c.getTime();return isNaN(ue)?-1:ue/1e3})();return BigInt(a)},Jm=(r,a,c,u)=>{var p=new Date().getFullYear(),v=new Date(p,0,1),T=new Date(p,6,1),A=v.getTimezoneOffset(),O=T.getTimezoneOffset(),q=Math.max(A,O);Ue[r>>2]=q*60,ge[a>>2]=+(A!=O);var Q=he=>{var xe=he>=0?"-":"+",qe=Math.abs(he),ct=String(Math.floor(qe/60)).padStart(2,"0"),lt=String(qe%60).padStart(2,"0");return`UTC${xe}${ct}${lt}`},re=Q(A),ue=Q(O);E(re),E(ue),E(Zi(re)<=16,`timezone name truncated to fit in TZNAME_MAX (${re})`),E(Zi(ue)<=16,`timezone name truncated to fit in TZNAME_MAX (${ue})`),O<A?(Sr(re,c,17),Sr(ue,u,17)):(Sr(re,u,17),Sr(ue,c,17))},Uh=()=>performance.now(),Oh=()=>Date.now(),Km=1,jm=r=>r>=0&&r<=3;function Qm(r,a,c){if(a=Cc(a),!jm(r))return 28;var u;if(r===0)u=Oh();else if(Km)u=Uh();else return 52;var p=Math.round(u*1e3*1e3);return Pt[c>>3]=BigInt(p),0}var ao=[],e0=(r,a)=>{E(Array.isArray(ao)),E(a%16==0),ao.length=0;for(var c;c=we[r++];){var u=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),E(p.includes(u),`Invalid character ${c}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var v=c!=105;v&=c!=112,a+=v&&a%8?4:0,ao.push(c==112?Ue[a>>2]:c==106?Pt[a>>3]:c==105?ge[a>>2]:ht[a>>3]),a+=v?8:4}return ao},t0=(r,a,c)=>{var u=e0(a,c);return E(Hh.hasOwnProperty(r),`No EM_ASM constant found at address ${r}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Hh[r](...u)},n0=(r,a,c)=>t0(r,a,c),Bh=()=>2147483648,i0=()=>Bh(),r0=(r,a)=>(E(a,"alignment argument is required"),Math.ceil(r/a)*a),s0=r=>{var a=Be.buffer,c=(r-a.byteLength+65535)/65536|0;try{return Be.grow(c),Ft(),1}catch(u){L(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${u}`)}},a0=r=>{var a=we.length;r>>>=0,E(r>a);var c=Bh();if(r>c)return L(`Cannot enlarge memory, requested ${r} bytes, but the limit is ${c} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,r+100663296);var v=Math.min(c,r0(Math.max(r,p),65536)),T=s0(v);if(T)return!0}return L(`Failed to grow the heap from ${a} bytes to ${v} bytes, not enough memory!`),!1},Pc={},o0=()=>f||"./this.program",ks=()=>{if(!ks.strings){var r=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:r,_:o0()};for(var c in Pc)Pc[c]===void 0?delete a[c]:a[c]=Pc[c];var u=[];for(var c in a)u.push(`${c}=${a[c]}`);ks.strings=u}return ks.strings},l0=(r,a)=>{var c=0,u=0;for(var p of ks()){var v=a+c;Ue[r+u>>2]=v,c+=Sr(p,v,1/0)+1,u+=4}return 0},c0=(r,a)=>{var c=ks();Ue[r>>2]=c.length;var u=0;for(var p of c)u+=Zi(p)+1;return Ue[a>>2]=u,0},kh=0,zh=()=>oe||kh>0,u0=r=>{x=r,zh()||(t.onExit?.(r),D=!0),m(r,new Ce(r))},h0=(r,a)=>{if(x=r,L_(),zh()&&!a){var c=`program exited (with status: ${r}), but keepRuntimeAlive() is set (counter=${kh}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Le?.(c),L(c)}u0(r)},d0=h0;function f0(r){try{var a=Ke.getStreamFromFD(r);return b.close(a),0}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var p0=(r,a,c,u)=>{for(var p=0,v=0;v<c;v++){var T=Ue[a>>2],A=Ue[a+4>>2];a+=8;var O=b.read(r,ke,T,A,u);if(O<0)return-1;if(p+=O,O<A)break;typeof u<"u"&&(u+=O)}return p};function m0(r,a,c,u){try{var p=Ke.getStreamFromFD(r),v=p0(p,a,c);return Ue[u>>2]=v,0}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return T.errno}}function g0(r,a,c,u){a=Cc(a);try{if(isNaN(a))return 61;var p=Ke.getStreamFromFD(r);return b.llseek(p,a,c),Pt[u>>3]=BigInt(p.position),p.getdents&&a===0&&c===0&&(p.getdents=null),0}catch(v){if(typeof b>"u"||v.name!=="ErrnoError")throw v;return v.errno}}var _0=(r,a,c,u)=>{for(var p=0,v=0;v<c;v++){var T=Ue[a>>2],A=Ue[a+4>>2];a+=8;var O=b.write(r,ke,T,A,u);if(O<0)return-1;if(p+=O,O<A)break;typeof u<"u"&&(u+=O)}return p};function v0(r,a,c,u){try{var p=Ke.getStreamFromFD(r),v=_0(p,a,c);return Ue[u>>2]=v,0}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var x0=r=>r,y0=r=>{var a=t["_"+r];return E(a,"Cannot call unknown function "+r+", make sure it is exported"),a},S0=(r,a)=>{E(r.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ke.set(r,a)},oo=r=>Zh(r),M0=r=>{var a=Zi(r)+1,c=oo(a);return Sr(r,c,a),c},Vh=(r,a,c,u,p)=>{var v={string:xe=>{var qe=0;return xe!=null&&xe!==0&&(qe=M0(xe)),qe},array:xe=>{var qe=oo(xe.length);return S0(xe,qe),qe}};function T(xe){return a==="string"?Qe(xe):a==="boolean"?!!xe:xe}var A=y0(r),O=[],q=0;if(E(a!=="array",'Return type should not be "array".'),u)for(var Q=0;Q<u.length;Q++){var re=v[c[Q]];re?(q===0&&(q=Z()),O[Q]=re(u[Q])):O[Q]=u[Q]}var ue=A(...O);function he(xe){return q!==0&&Y(q),T(xe)}return ue=he(ue),ue},b0=(r,a,c,u)=>(...p)=>Vh(r,a,c,p,u),w0=(...r)=>b.createPath(...r),E0=(...r)=>b.unlink(...r),T0=(...r)=>b.createLazyFile(...r),A0=(...r)=>b.createDevice(...r),R0=r=>lo(r),C0=r=>Fc(r),P0=r=>{var a=Z(),c=oo(4),u=oo(4);Kh(r,c,u);var p=Ue[c>>2],v=Ue[u>>2],T=Qe(p);ei(p);var A;return v&&(A=Qe(v),ei(v)),Y(a),[T,A]},Gh=r=>P0(r);b.createPreloadedFile=et,b.staticInit(),kp(),qp(),E(pi.length===10),t.noExitRuntime&&(oe=t.noExitRuntime),t.preloadPlugins&&(De=t.preloadPlugins),t.print&&(N=t.print),t.printErr&&(L=t.printErr),t.wasmBinary&&(B=t.wasmBinary),D0(),t.arguments&&(d=t.arguments),t.thisProgram&&(f=t.thisProgram),E(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),E(typeof t.read>"u","Module.read option was removed"),E(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),E(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),E(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),E(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),E(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),E(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),E(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),E(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=It,t.removeRunDependency=Rt,t.ccall=Vh,t.cwrap=b0,t.FS_createPreloadedFile=et,t.FS_unlink=E0,t.FS_createPath=w0,t.FS_createDevice=A0,t.FS=b,t.FS_createDataFile=He,t.FS_createLazyFile=T0,t.MEMFS=X;var I0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];I0.forEach(Ge);var L0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];L0.forEach(ut),t.incrementExceptionRefcount=R0,t.decrementExceptionRefcount=C0,t.getExceptionMessage=Gh;function D0(){pe("fetchSettings")}var Hh={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(r){Object.defineProperty(t,r,{get:function(){return t["get_"+r]()},set:function(a){},enumerable:!0,configurable:!0})})}},Wh=K("___getTypeName"),Ic=K("_malloc"),F0=K("___cxa_free_exception"),Lc=K("_fflush"),ei=K("_free"),Dc=K("_emscripten_stack_get_end"),N0=K("_emscripten_stack_get_base"),Xh=K("_strerror"),Se=K("_setThrew"),$h=K("__emscripten_tempret_set"),qh=K("_emscripten_stack_init"),U0=K("_emscripten_stack_get_free"),Yh=K("__emscripten_stack_restore"),Zh=K("__emscripten_stack_alloc"),Jh=K("_emscripten_stack_get_current"),Fc=K("___cxa_decrement_exception_refcount"),lo=K("___cxa_increment_exception_refcount"),Kh=K("___get_exception_message"),jh=K("___cxa_can_catch"),Qh=K("___cxa_get_exception_ptr");function O0(r){Wh=St("__getTypeName",1),Ic=St("malloc",1),F0=St("__cxa_free_exception",1),Lc=St("fflush",1),ei=St("free",1),Dc=r.emscripten_stack_get_end,N0=r.emscripten_stack_get_base,Xh=St("strerror",1),Se=St("setThrew",2),$h=St("_emscripten_tempret_set",1),qh=r.emscripten_stack_init,U0=r.emscripten_stack_get_free,Yh=r._emscripten_stack_restore,Zh=r._emscripten_stack_alloc,Jh=r.emscripten_stack_get_current,Fc=St("__cxa_decrement_exception_refcount",1),lo=St("__cxa_increment_exception_refcount",1),Kh=St("__get_exception_message",3),jh=St("__cxa_can_catch",3),Qh=St("__cxa_get_exception_ptr",1)}var ed={__assert_fail:Xe,__cxa_begin_catch:Wt,__cxa_current_primary_exception:Dn,__cxa_end_catch:Is,__cxa_find_matching_catch_2:Pi,__cxa_find_matching_catch_3:Ls,__cxa_find_matching_catch_4:Wa,__cxa_rethrow:Ds,__cxa_rethrow_primary_exception:Hr,__cxa_throw:Xa,__cxa_uncaught_exceptions:$a,__resumeException:vr,__syscall_dup3:cn,__syscall_fcntl64:Mt,__syscall_fstat64:Ii,__syscall_ioctl:un,__syscall_lstat64:Wr,__syscall_newfstatat:hi,__syscall_openat:Li,__syscall_stat64:vt,_abort_js:jt,_embind_register_bigint:Pp,_embind_register_bool:Ip,_embind_register_class:Zp,_embind_register_class_class_function:Qp,_embind_register_class_constructor:em,_embind_register_class_function:tm,_embind_register_class_property:nm,_embind_register_constant:im,_embind_register_emval:Ih,_embind_register_enum:sm,_embind_register_enum_value:am,_embind_register_float:lm,_embind_register_function:cm,_embind_register_integer:um,_embind_register_memory_view:hm,_embind_register_optional:fm,_embind_register_std_string:pm,_embind_register_std_wstring:Sm,_embind_register_user_type:Mm,_embind_register_void:bm,_emscripten_throw_longjmp:wm,_emval_as:Em,_emval_as_int64:Tm,_emval_call:Am,_emval_call_method:Cm,_emval_decref:Ac,_emval_get_global:Pm,_emval_get_method_caller:Dm,_emval_get_property:Fm,_emval_incref:Nm,_emval_is_number:Um,_emval_is_string:Om,_emval_new_array:Bm,_emval_new_cstring:km,_emval_run_destructors:zm,_emval_take_value:Vm,_emval_throw:Gm,_localtime_js:Ym,_mktime_js:Zm,_tzset_js:Jm,clock_time_get:Qm,emscripten_asm_const_int:n0,emscripten_date_now:Oh,emscripten_get_heap_max:i0,emscripten_get_now:Uh,emscripten_resize_heap:a0,environ_get:l0,environ_sizes_get:c0,exit:d0,fd_close:f0,fd_read:m0,fd_seek:g0,fd_write:v0,invoke_ddd:x_,invoke_dddi:Cg,invoke_dddidi:Pg,invoke_ddidi:Rg,invoke_di:Ig,invoke_didd:c_,invoke_dii:xg,invoke_diii:j0,invoke_diiii:Ag,invoke_diiiidd:Eg,invoke_diiiidi:tg,invoke_diiiii:$0,invoke_diiiiii:og,invoke_diiiiiii:Lg,invoke_diiiiiiiii:sg,invoke_diiiiiiiiiiii:ag,invoke_fiii:R_,invoke_i:q0,invoke_id:$g,invoke_ii:z0,invoke_iid:Hg,invoke_iidiii:gg,invoke_iidiiid:pg,invoke_iidiiiiidi:_g,invoke_iif:M_,invoke_iii:B0,invoke_iiid:vg,invoke_iiididdddddd:mg,invoke_iiidiiiiiiii:fg,invoke_iiii:H0,invoke_iiiidddiiiii:Fg,invoke_iiiii:K0,invoke_iiiiid:o_,invoke_iiiiii:Kg,invoke_iiiiiii:Xg,invoke_iiiiiiii:Gg,invoke_iiiiiiiidd:r_,invoke_iiiiiiiii:wg,invoke_iiiiiiiiid:v_,invoke_iiiiiiiiii:Zg,invoke_iiiiiiiiiidddiiiiiiiii:hg,invoke_iiiiiiiiiidddiiiiiiiiii:dg,invoke_iiiiiiiiiii:qg,invoke_iiiiiiiiiiii:C_,invoke_iiiiiiiiiiiii:A_,invoke_iiij:Jg,invoke_iiji:Yg,invoke_j:E_,invoke_ji:__,invoke_jiiii:jg,invoke_jij:d_,invoke_v:G0,invoke_vi:V0,invoke_vid:Wg,invoke_viddd:Qg,invoke_vidddd:e_,invoke_vidi:Tg,invoke_vidiii:cg,invoke_vif:b_,invoke_vii:X0,invoke_viid:Mg,invoke_viiddii:Dg,invoke_viidi:Sg,invoke_viidii:eg,invoke_viidiii:zg,invoke_viidiiid:Bg,invoke_viidiiiii:ug,invoke_viidiiiiidi:Vg,invoke_viidiiiiiiii:lg,invoke_viii:k0,invoke_viiid:ig,invoke_viiidd:n_,invoke_viiidi:yg,invoke_viiididdddddd:kg,invoke_viiidiiiiiiii:Og,invoke_viiii:Z0,invoke_viiiid:s_,invoke_viiiiddddii:a_,invoke_viiiidi:y_,invoke_viiiifi:S_,invoke_viiiii:W0,invoke_viiiiid:ng,invoke_viiiiidd:l_,invoke_viiiiii:Y0,invoke_viiiiiii:Q0,invoke_viiiiiiii:bg,invoke_viiiiiiiii:i_,invoke_viiiiiiiiii:u_,invoke_viiiiiiiiiidddiiiiiiiii:Ng,invoke_viiiiiiiiiidddiiiiiiiiii:Ug,invoke_viiiiiiiiiiid:rg,invoke_viiiiiiiiiiii:p_,invoke_viiiiiiiiiiiii:m_,invoke_viiiiiiiiiiiiii:f_,invoke_viiiiiiiiiiiiiii:P_,invoke_viiiiiiiiiiiiiiiiii:g_,invoke_viiij:J0,invoke_viij:w_,invoke_viijii:T_,invoke_vij:h_,invoke_vijji:t_,llvm_eh_typeid_for:x0},Mr=await Ee();function B0(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function k0(r,a,c,u){var p=Z();try{Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function z0(r,a){var c=Z();try{return Me(r)(a)}catch(u){if(Y(c),!(u instanceof F))throw u;Se(1,0)}}function V0(r,a){var c=Z();try{Me(r)(a)}catch(u){if(Y(c),!(u instanceof F))throw u;Se(1,0)}}function G0(r){var a=Z();try{Me(r)()}catch(c){if(Y(a),!(c instanceof F))throw c;Se(1,0)}}function H0(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function W0(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function X0(r,a,c){var u=Z();try{Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function $0(r,a,c,u,p,v){var T=Z();try{return Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function q0(r){var a=Z();try{return Me(r)()}catch(c){if(Y(a),!(c instanceof F))throw c;Se(1,0)}}function Y0(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function Z0(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function J0(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function K0(r,a,c,u,p){var v=Z();try{return Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function j0(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function Q0(r,a,c,u,p,v,T,A){var O=Z();try{Me(r)(a,c,u,p,v,T,A)}catch(q){if(Y(O),!(q instanceof F))throw q;Se(1,0)}}function eg(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function tg(r,a,c,u,p,v,T){var A=Z();try{return Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function ng(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function ig(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function rg(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function sg(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function ag(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function og(r,a,c,u,p,v,T){var A=Z();try{return Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function lg(r,a,c,u,p,v,T,A,O,q,Q,re){var ue=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re)}catch(he){if(Y(ue),!(he instanceof F))throw he;Se(1,0)}}function cg(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function ug(r,a,c,u,p,v,T,A,O){var q=Z();try{Me(r)(a,c,u,p,v,T,A,O)}catch(Q){if(Y(q),!(Q instanceof F))throw Q;Se(1,0)}}function hg(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt){var pn=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt)}catch(Tt){if(Y(pn),!(Tt instanceof F))throw Tt;Se(1,0)}}function dg(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn){var Tt=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn)}catch(mi){if(Y(Tt),!(mi instanceof F))throw mi;Se(1,0)}}function fg(r,a,c,u,p,v,T,A,O,q,Q,re){var ue=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re)}catch(he){if(Y(ue),!(he instanceof F))throw he;Se(1,0)}}function pg(r,a,c,u,p,v,T){var A=Z();try{return Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function mg(r,a,c,u,p,v,T,A,O,q,Q,re){var ue=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re)}catch(he){if(Y(ue),!(he instanceof F))throw he;Se(1,0)}}function gg(r,a,c,u,p,v){var T=Z();try{return Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function _g(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function vg(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function xg(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function yg(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function Sg(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function Mg(r,a,c,u){var p=Z();try{Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function bg(r,a,c,u,p,v,T,A,O){var q=Z();try{Me(r)(a,c,u,p,v,T,A,O)}catch(Q){if(Y(q),!(Q instanceof F))throw Q;Se(1,0)}}function wg(r,a,c,u,p,v,T,A,O){var q=Z();try{return Me(r)(a,c,u,p,v,T,A,O)}catch(Q){if(Y(q),!(Q instanceof F))throw Q;Se(1,0)}}function Eg(r,a,c,u,p,v,T){var A=Z();try{return Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function Tg(r,a,c,u){var p=Z();try{Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function Ag(r,a,c,u,p){var v=Z();try{return Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function Rg(r,a,c,u,p){var v=Z();try{return Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function Cg(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function Pg(r,a,c,u,p,v){var T=Z();try{return Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function Ig(r,a){var c=Z();try{return Me(r)(a)}catch(u){if(Y(c),!(u instanceof F))throw u;Se(1,0)}}function Lg(r,a,c,u,p,v,T,A){var O=Z();try{return Me(r)(a,c,u,p,v,T,A)}catch(q){if(Y(O),!(q instanceof F))throw q;Se(1,0)}}function Dg(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function Fg(r,a,c,u,p,v,T,A,O,q,Q,re){var ue=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re)}catch(he){if(Y(ue),!(he instanceof F))throw he;Se(1,0)}}function Ng(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn){var Tt=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn)}catch(mi){if(Y(Tt),!(mi instanceof F))throw mi;Se(1,0)}}function Ug(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn,Tt){var mi=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt,xt,hn,Yt,pn,Tt)}catch(nd){if(Y(mi),!(nd instanceof F))throw nd;Se(1,0)}}function Og(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function Bg(r,a,c,u,p,v,T,A){var O=Z();try{Me(r)(a,c,u,p,v,T,A)}catch(q){if(Y(O),!(q instanceof F))throw q;Se(1,0)}}function kg(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function zg(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function Vg(r,a,c,u,p,v,T,A,O,q,Q){var re=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q)}catch(ue){if(Y(re),!(ue instanceof F))throw ue;Se(1,0)}}function Gg(r,a,c,u,p,v,T,A){var O=Z();try{return Me(r)(a,c,u,p,v,T,A)}catch(q){if(Y(O),!(q instanceof F))throw q;Se(1,0)}}function Hg(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function Wg(r,a,c){var u=Z();try{Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function Xg(r,a,c,u,p,v,T){var A=Z();try{return Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function $g(r,a){var c=Z();try{return Me(r)(a)}catch(u){if(Y(c),!(u instanceof F))throw u;Se(1,0)}}function qg(r,a,c,u,p,v,T,A,O,q,Q){var re=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q)}catch(ue){if(Y(re),!(ue instanceof F))throw ue;Se(1,0)}}function Yg(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function Zg(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function Jg(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function Kg(r,a,c,u,p,v){var T=Z();try{return Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function jg(r,a,c,u,p){var v=Z();try{return Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;return Se(1,0),0n}}function Qg(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function e_(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function t_(r,a,c,u,p){var v=Z();try{Me(r)(a,c,u,p)}catch(T){if(Y(v),!(T instanceof F))throw T;Se(1,0)}}function n_(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function i_(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function r_(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function s_(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function a_(r,a,c,u,p,v,T,A,O,q,Q){var re=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q)}catch(ue){if(Y(re),!(ue instanceof F))throw ue;Se(1,0)}}function o_(r,a,c,u,p,v){var T=Z();try{return Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function l_(r,a,c,u,p,v,T,A){var O=Z();try{Me(r)(a,c,u,p,v,T,A)}catch(q){if(Y(O),!(q instanceof F))throw q;Se(1,0)}}function c_(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function u_(r,a,c,u,p,v,T,A,O,q,Q){var re=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q)}catch(ue){if(Y(re),!(ue instanceof F))throw ue;Se(1,0)}}function h_(r,a,c){var u=Z();try{Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function d_(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;return Se(1,0),0n}}function f_(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe){var qe=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe)}catch(ct){if(Y(qe),!(ct instanceof F))throw ct;Se(1,0)}}function p_(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function m_(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he){var xe=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he)}catch(qe){if(Y(xe),!(qe instanceof F))throw qe;Se(1,0)}}function g_(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt){var xt=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe,ct,lt,Lt)}catch(hn){if(Y(xt),!(hn instanceof F))throw hn;Se(1,0)}}function __(r,a){var c=Z();try{return Me(r)(a)}catch(u){if(Y(c),!(u instanceof F))throw u;return Se(1,0),0n}}function v_(r,a,c,u,p,v,T,A,O,q){var Q=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q)}catch(re){if(Y(Q),!(re instanceof F))throw re;Se(1,0)}}function x_(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function y_(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function S_(r,a,c,u,p,v,T){var A=Z();try{Me(r)(a,c,u,p,v,T)}catch(O){if(Y(A),!(O instanceof F))throw O;Se(1,0)}}function M_(r,a,c){var u=Z();try{return Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function b_(r,a,c){var u=Z();try{Me(r)(a,c)}catch(p){if(Y(u),!(p instanceof F))throw p;Se(1,0)}}function w_(r,a,c,u){var p=Z();try{Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function E_(r){var a=Z();try{return Me(r)()}catch(c){if(Y(a),!(c instanceof F))throw c;return Se(1,0),0n}}function T_(r,a,c,u,p,v){var T=Z();try{Me(r)(a,c,u,p,v)}catch(A){if(Y(T),!(A instanceof F))throw A;Se(1,0)}}function A_(r,a,c,u,p,v,T,A,O,q,Q,re,ue){var he=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue)}catch(xe){if(Y(he),!(xe instanceof F))throw xe;Se(1,0)}}function R_(r,a,c,u){var p=Z();try{return Me(r)(a,c,u)}catch(v){if(Y(p),!(v instanceof F))throw v;Se(1,0)}}function C_(r,a,c,u,p,v,T,A,O,q,Q,re){var ue=Z();try{return Me(r)(a,c,u,p,v,T,A,O,q,Q,re)}catch(he){if(Y(ue),!(he instanceof F))throw he;Se(1,0)}}function P_(r,a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe){var ct=Z();try{Me(r)(a,c,u,p,v,T,A,O,q,Q,re,ue,he,xe,qe)}catch(lt){if(Y(ct),!(lt instanceof F))throw lt;Se(1,0)}}var td;function I_(){qh(),k()}function Nc(){if(Jt>0){ln=Nc;return}if(I_(),Ln(),Jt>0){ln=Nc;return}function r(){E(!td),td=!0,t.calledRun=!0,!D&&(tn(),de?.(t),t.onRuntimeInitialized?.(),se("onRuntimeInitialized"),E(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Sn())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),r()},1)):r(),W()}function L_(){var r=N,a=L,c=!1;N=L=u=>{c=!0};try{Lc(0),["stdout","stderr"].forEach(u=>{var p=b.analyzePath("/dev/"+u);if(p){var v=p.object,T=v.rdev,A=ne.ttys[T];A?.output?.length&&(c=!0)}})}catch{}N=r,L=a,c&&Re("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function D_(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();se("preInit")}D_(),Nc(),on?e=t:e=new Promise((r,a)=>{de=r,Le=a});for(let r of Object.keys(t))r in i||Object.defineProperty(i,r,{configurable:!0,get(){be(`Access to module property ('${r}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Qf=cb;var ur=[["fl",1,1],["fr",1,-1],["bl",-1,1],["br",-1,-1]],hr=["seat",...ur.flatMap(([i])=>[i+"_thigh",i+"_shin"])],ub=[["swing",90,3,34],["side",90,3,34],["knee",70,2.4,26]];function ih(i="",e=.3,t=!1){let n="",s="",o=Math.sqrt(e);for(let[d,f,m]of ur){let _=d===i,g=.215*(_?.12:1),M=.215*(_?.01:1),w=_?.002:.017;n+=`<body name="${d}_thigh" pos="${f*(.23-.03)} ${m*(.23-.03)} -.02"><joint name="${d}_swing" axis="0 1 0" range="-150 150" damping=".9" armature=".01"/><joint name="${d}_side" axis="1 0 0" range="-60 60" damping=".9" armature=".01"/><geom type="box" size=".019 .019 ${g/2}" pos="0 0 ${-g/2}" density="600"/><body name="${d}_shin" pos="0 0 ${-g}"><joint name="${d}_knee" axis="0 1 0" range="-150 150" damping=".7" armature=".008"/><geom type="box" size="${w} ${w} ${M/2}" pos="0 0 ${-M/2}" density="600" friction="1.1 .02 .001"/></body></body>`;for(let[I,S,y,P]of ub)s+=`<position joint="${d}_${I}" kp="${S*o}" kv="${y*o}" forcerange="${-P*e} ${P*e}" ctrlrange="-2.6 2.6"/>`}let l=.44;return`<mujoco><compiler angle="degree"/><option timestep="${.004}" integrator="implicitfast" iterations="20"/><default><geom friction=".8 .02 .001" solref=".008 1" condim="4"/></default><worldbody><geom name="floor" type="plane" size="20 20 .1"/>${t?'<geom type="plane" size="20 20 .1" pos="0 1.9 0" zaxis="0 -1 0"/><geom type="plane" size="20 20 .1" pos="-2.6 0 0" zaxis="1 0 0"/><geom type="plane" size="20 20 .1" pos="2.6 0 0" zaxis="-1 0 0"/><geom type="plane" size="20 20 .1" pos="0 -1.5 0" zaxis="0 1 0"/>':""}<body name="seat" pos="0 0 .5"><freejoint/><geom type="box" size="${.23} ${.23} .02" density="620"/><geom type="box" size=".018 .018 ${l/2}" pos="${-.23+.02} ${.23-.03} ${l/2+.02}" density="560"/><geom type="box" size=".018 .018 ${l/2}" pos="${-.23+.02} ${-.23+.03} ${l/2+.02}" density="560"/><geom type="box" size=".012 ${.23-.045} .05" pos="${-.23+.02} 0 ${l-.04}" density="520"/><geom type="box" size=".010 ${.23-.045} .022" pos="${-.23+.02} 0 ${l*.52}" density="520"/>${n}</body></worldbody><actuator>${s}</actuator></mujoco>`}var Na=(i,e=3)=>[2*(i[e]*i[e+2]-i[e+1]*i[e+3]),-2*(i[e+2]*i[e+3]+i[e]*i[e+1]),2*(i[e+1]**2+i[e+2]**2)-1],hb={back:[-1,0,0],face:[1,0,0],left:[0,1,0],right:[0,-1,0]};function oc(i){let e=Na(i);return e[2]<-.93?i[2]>.45*.88?"stand":"sit":Object.entries(hb).map(([t,n])=>[t,n[0]*e[0]+n[1]*e[1]]).sort((t,n)=>n[1]-t[1])[0][0]}var Wi=9,Ua=5,sn=12,ep=Math.round(Ua/.004);function rh(i,e,t){let n=Ua*.72/(Wi-1),s=Math.min(Wi-1,Math.floor(e/n)),o=Math.min(1,e/n-s),l=s<Wi-1?o*o*(3-2*o):0,h=Math.min(Wi-1,s+1);for(let d=0;d<sn;d++)t[d]=i[s*sn+d]*(1-l)+i[h*sn+d]*l;return t}var tp=i=>{let e=new Array(i.length);for(let t=0;t<Wi;t++)for(let n=0;n<4;n++)for(let s=0;s<3;s++)e[t*sn+n*3+s]=i[t*sn+(n^1)*3+s]*(s===1?-1:1);return e};var ah=10,np=ep/ah;var lc=class{constructor(e=40,t=5,n=Math.random){Object.assign(this,{pop:e,keep:t,rnd:n,g:0,best:{score:-99},mu:new Array(Wi*sn).fill(0),sig:new Array(Wi*sn).fill(.9)})}n(){return Math.sqrt(-2*Math.log(1-this.rnd()))*Math.cos(6.28318*this.rnd())}ask(){return Array.from({length:this.pop},(e,t)=>t===0&&this.best.p?[...this.best.p]:this.mu.map((n,s)=>{let o=Math.floor(s/sn);return o===0||o===Wi-1?0:Math.max(-2.5,Math.min(2.5,n+this.sig[s]*this.n()))}))}tell(e){let t=[...e].sort((n,s)=>s.score-n.score).slice(0,this.keep);return this.mu=this.mu.map((n,s)=>.25*n+.75*t.reduce((o,l)=>o+l.p[s],0)/this.keep),this.sig=this.sig.map((n,s)=>{let o=t.reduce((l,h)=>l+h.p[s],0)/this.keep;return Math.max(.08,.3*n+.7*Math.sqrt(t.reduce((l,h)=>l+(h.p[s]-o)**2,0)/this.keep))}),t[0].score>this.best.score&&(this.best={score:t[0].score,ok:t[0].ok,p:t[0].p}),this.g++,this.best}};var Oa=new J;function Zn(i,e,t,n,s,o){let l=2*Math.PI*s/4,h=Math.max(o-2*s,0),d=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let f=.5*l/(l+h),m=1-Oa.angleTo(i)/d;return Math.sign(Oa[t])===1?m*f:h/(l+h)+f+f*(1-m)}var cc=class i extends Cn{constructor(e=1,t=1,n=1,s=2,o=.1){let l=s*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:o},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let d=new J,f=new J,m=new J(e,t,n).divideScalar(2).subScalar(o),_=this.attributes.position.array,g=this.attributes.normal.array,M=this.attributes.uv.array,w=_.length/6,I=new J,S=.5/l;for(let y=0,P=0;y<_.length;y+=3,P+=2)switch(d.fromArray(_,y),f.copy(d),f.x-=Math.sign(f.x)*S,f.y-=Math.sign(f.y)*S,f.z-=Math.sign(f.z)*S,f.normalize(),_[y+0]=m.x*Math.sign(d.x)+f.x*o,_[y+1]=m.y*Math.sign(d.y)+f.y*o,_[y+2]=m.z*Math.sign(d.z)+f.z*o,g[y+0]=f.x,g[y+1]=f.y,g[y+2]=f.z,Math.floor(y/w)){case 0:I.set(1,0,0),M[P+0]=Zn(I,f,"z","y",o,n),M[P+1]=1-Zn(I,f,"y","z",o,t);break;case 1:I.set(-1,0,0),M[P+0]=1-Zn(I,f,"z","y",o,n),M[P+1]=1-Zn(I,f,"y","z",o,t);break;case 2:I.set(0,1,0),M[P+0]=1-Zn(I,f,"x","z",o,e),M[P+1]=Zn(I,f,"z","x",o,n);break;case 3:I.set(0,-1,0),M[P+0]=1-Zn(I,f,"x","z",o,e),M[P+1]=1-Zn(I,f,"z","x",o,n);break;case 4:I.set(0,0,1),M[P+0]=1-Zn(I,f,"x","y",o,e),M[P+1]=1-Zn(I,f,"y","x",o,t);break;case 5:I.set(0,0,-1),M[P+0]=Zn(I,f,"x","y",o,e),M[P+1]=1-Zn(I,f,"y","x",o,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ai=(i,e,t,n=.006)=>new cc(i*2,e*2,t*2,3,Math.min(n,i*.9,e*.9,t*.9)),Or=(i,e)=>new ir(i,i,e,24);function rp(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new sa(n);return s.anisotropy=8,s}var ip=5,fr=()=>(ip=ip*16807%2147483647)/2147483647;function sp(){let i=rp(256,256,(e,t,n)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,t,n);for(let s=0;s<900;s++){let o=110+fr()*100|0;e.fillStyle=`rgba(${o},${o},${o},.25)`,e.fillRect(fr()*t,0,1+fr()*1.6,n)}});return i.wrapS=i.wrapT=Rr,{paint:new ha({color:"#1f5fd0",roughness:.42,roughnessMap:i,bumpMap:i,bumpScale:.25,clearcoat:.25,clearcoatRoughness:.45}),brass:new $t({color:"#d9a441",metalness:1,roughness:.28}),raw:new $t({color:"#d9ae78",roughness:.8})}}function ap(){let i=[[0,Ai(.23,.23,.02,.012),[0,0,0],"paint"],[0,Ai(.23-.035,.23-.035,.004,.003),[0,0,.0195],"paint"],[0,Ai(.018,.018,.44/2+.008),[-.23+.02,.23-.03,.44/2+.02],"paint"],[0,Ai(.018,.018,.44/2+.008),[-.23+.02,-.23+.03,.44/2+.02],"paint"],[0,Ai(.012,.23-.045,.05,.01),[-.23+.02,0,.44-.04],"paint"],[0,Ai(.01,.23-.045,.022,.008),[-.23+.02,0,.44*.52],"paint"]];return ur.forEach(([e,t,n],s)=>{let o=1+s*2,l=o+1;i.push([o,Ai(.019,.019,.215/2-.006),[0,0,-.215/2],"paint"],[o,Or(.0215,.047),[0,0,0],"brass"],[l,Ai(.017,.017,.215/2-.004),[0,0,-.215/2-.002],"paint"],[l,Or(.0205,.044),[0,0,0],"brass"],[l,Ai(.0175,.0175,.008,.004),[0,0,-.215+.008],"brass"])}),i}function op(i){let e=new xn,t=new $t({color:"#ffd071",roughness:.95}),n=new $t({color:"#fbf6ea",roughness:.6}),s=new xn,o=new xn;e.add(s,o);let l=rp(1024,1024,(z,k)=>{let F=k/4;for(let G=0;G<4;G++)for(let j=0;j<4;j++){let ie=(G+j)%2,se=fr()*10-5;z.fillStyle=ie?`rgb(${201+se},${96+se},${62+se})`:`rgb(${247+se},${234+se},${208+se})`,z.fillRect(G*F,j*F,F,F);for(let K=0;K<260;K++){z.fillStyle=`rgba(${ie?"110,40,20":"150,120,80"},${fr()*.1})`;let pe=fr()*5;z.fillRect(G*F+fr()*F,j*F+fr()*F,pe,pe)}}z.strokeStyle="#b9a283",z.lineWidth=5;for(let G=0;G<=4;G++)z.beginPath(),z.moveTo(G*F,0),z.lineTo(G*F,k),z.moveTo(0,G*F),z.lineTo(k,G*F),z.stroke()});l.colorSpace=bn,l.wrapS=l.wrapT=Rr,l.repeat.set(30,30);let h=new ot(new Vi(36,36),new $t({map:l,roughness:.38}));h.receiveShadow=!0,e.add(h);let d=new ot(new Vi(40,9),t);d.rotation.x=Math.PI/2,d.position.set(0,0,4.5),d.receiveShadow=!0,s.add(d);let f=new ot(new Vi(40,.92),new $t({color:"#fbf0d6",roughness:.8}));f.rotation.x=Math.PI/2,f.position.set(0,-.006,.46),f.receiveShadow=!0,s.add(f);let m=(z,k,W,F,G,j,ie,se=s)=>{let K=new ot(Ai(z,k,W,.008),ie);return K.position.set(F,G,j),K.castShadow=K.receiveShadow=!0,se.add(K),K};m(20,.012,.07,0,-.012,.07,n),m(20,.016,.018,0,-.014,.93,n);let _=new xn;_.position.set(1.62,-.52,0),s.add(_);let g=new ot(Or(.48,.03),i.raw);g.rotation.x=Math.PI/2,g.position.z=.74;let M=new ot(Or(.035,.72),i.raw);M.rotation.x=Math.PI/2,M.position.z=.36;let w=new ot(Or(.24,.03),i.raw);w.rotation.x=Math.PI/2,w.position.z=.015;let I=[[0,0],[.065,0],[.085,.06],[.075,.13],[.045,.18],[.052,.215]].map(z=>new je(...z)),S=new ot(new ca(I,40),new $t({color:"#fdfaf0",roughness:.25,side:Yn}));S.rotation.x=Math.PI/2,S.position.set(-.08,.02,.755),_.add(g,M,w,S);for(let z=0;z<7;z++){let k=new ot(new ir(.004,.004,.34,6),new $t({color:"#4d7d4c",roughness:.8})),W=z*2.4;k.rotation.set(Math.PI/2+Math.cos(W)*.28,0,Math.sin(W)*.3),k.position.set(-.08+Math.sin(W)*.035,.02-Math.cos(W)*.035,1.08);let F=new ot(new la(.036,2),new $t({color:z%3?"#f6b93b":"#ef6f4c",roughness:.7}));F.position.set(-.08+Math.sin(W)*.1,.02-Math.cos(W)*.1,1.24+z%3*.035),F.castShadow=k.castShadow=!0,_.add(k,F)}for(let z of[g,M,w,S])z.castShadow=z.receiveShadow=!0;let y=new xn;y.position.set(-.98,-.02,1.78),s.add(y);let P=new ot(Or(.2,.035),n),N=new ot(Or(.178,.04),new $t({color:"#fffdf6",roughness:.5}));y.add(P,N),P.castShadow=!0;let L=(z,k)=>{let W=new ot(new Cn(k,.006,z),new $t({color:"#23324a"}));return W.geometry.translate(0,-.026,z/2-.015),y.add(W),W},B=L(.1,.012),D=L(.145,.008);for(let z=0;z<12;z++){let k=new ot(new Cn(.007,.004,.02),B.material),W=z/12*6.2832;k.position.set(Math.sin(W)*.155,-.021,Math.cos(W)*.155),k.rotation.y=W,y.add(k)}let x=new ds({colorWrite:!1,depthWrite:!1}),E=(z,k,W,F)=>{let G=new ot(new Cn(.04,W*2,F*2),x);G.position.set(-3,z,k),G.castShadow=!0,o.add(G)};return E(-5.05,2,3.2,3),E(4.15,2,3.05,3),E(-.4,5.15,1.7,1.9),E(-.4,.2,1.7,.5),E(-.38,1.95,.03,1.4),E(-.4,2.05,1.6,.028),_.userData.x=1.62,y.userData.x=-.98,{props:[_,y],g:e,back:s,side:o,floor:h,clock:z=>{D.rotation.y=z/60*6.2832,B.rotation.y=z/720*6.2832}}}var uc=class{constructor(){let e=this.C=new AudioContext,t=this.out=e.createGain();t.gain.value=.7;let n=e.createDynamicsCompressor();t.connect(n).connect(e.destination);let s=e.sampleRate*.9,o=e.createBuffer(2,s,e.sampleRate);for(let m=0;m<2;m++){let _=o.getChannelData(m);for(let g=0;g<s;g++)_[g]=(Math.random()*2-1)*(1-g/s)**4}let l=this.room=e.createConvolver();l.buffer=o;let h=e.createGain();h.gain.value=.22,l.connect(h).connect(t);let d=this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate),f=d.getChannelData(0);for(let m=0;m<f.length;m++)f[m]=Math.random()*2-1;this.hum=e.createGain(),this.hum.gain.value=0,this.f=e.createBiquadFilter(),this.f.type="bandpass",this.f.frequency.value=420,this.f.Q.value=1.4,this.o=[0,7].map(m=>{let _=e.createOscillator();return _.type="sawtooth",_.frequency.value=90,_.detune.value=m,_.connect(this.f),_.start(),_}),this.f.connect(this.hum).connect(t),this.last=0}burst(e,t,n,s,o="bandpass"){let l=this.C,h=l.currentTime,d=l.createBufferSource(),f=l.createBiquadFilter(),m=l.createGain();d.buffer=this.noise,f.type=o,f.frequency.value=e,f.Q.value=t,m.gain.setValueAtTime(n,h),m.gain.exponentialRampToValueAtTime(1e-4,h+s),d.connect(f).connect(m),m.connect(this.out),m.connect(this.room),d.start(h,Math.random()*.6),d.stop(h+s+.02)}knock(e,t){let n=this.C;if(n.currentTime-this.last<.012)return;this.last=n.currentTime,e=Math.min(1,e);let s=.92+Math.random()*.16;this.burst((t?260:610)*s,5,e*1.5,t?.16:.08),this.burst((t?730:1500)*s,6,e*.8,.05),t&&this.burst(120,1,e*1.1,.12,"lowpass")}motor(e){let t=this.C.currentTime;this.hum.gain.setTargetAtTime(Math.min(.06,e*.012),t,.05);for(let n of this.o)n.frequency.setTargetAtTime(70+60*Math.min(2.5,e),t,.06)}saw(){for(let e=0;e<6;e++)setTimeout(()=>this.burst(e%2?2600:3300,1.6,.28,.12),e*125);setTimeout(()=>this.knock(.8,!1),820)}up(e){let t=this.C,n=t.currentTime;[392,523.25,659.25].slice(0,e).forEach((s,o)=>{for(let[l,h]of[[1,.16],[3.9,.03]]){let d=t.createOscillator(),f=t.createGain(),m=n+o*.11;d.frequency.value=s*l,f.gain.setValueAtTime(0,m),f.gain.linearRampToValueAtTime(h,m+.004),f.gain.exponentialRampToValueAtTime(1e-4,m+.5),d.connect(f),f.connect(this.out),f.connect(this.room),d.start(m),d.stop(m+.55)}})}};var oh={"|face":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,-.362,-.144,.001,-.692,-.495,-.262,.057,.448,.136,-.167,.848,1.19,-.72,.913,1.418,-1.137,-.873,-.981,-.624,-.01,.43,-.063,-.63,-1.208,.124,.296,.184,-2.17,.77,-.577,-.772,.069,.431,.465,-.162,.387,.244,-.793,-.517,-2.203,1.345,-.797,.21,-.755,.232,.378,.049,.664,-.281,-1.362,-.232,-1.619,-1.079,-.398,-.558,-.793,2.455,.596,-.289,.384,-1.697,-.91,-.87,-1.677,-.213,-.368,.748,.762,-.917,.793,-.012,-1.197,.683,.555,.515,.055,-.105,.151,.046,-.065,-.134,-.268,-.258,.289,0,0,0,0,0,0,0,0,0,0,0,0]},"fl|right":{ok:0,roll:1,p:[-.367,.349,.279,.377,.557,.366,-.545,-.529,.541,.248,-.816,-1.042,.75,.896,-.446,.303,2.294,-2.4,-1.257,.621,1.246,-.901,-.388,.866,1.753,.28,.76,-1.16,1.077,-.145,-1.123,.646,-.775,1.008,.955,-1.534,.297,.85,-.445,-.02,1.804,-.738,.704,.631,.565,.199,1.475,-.524,1.162,1.211,-.084,-.651,1.617,-.33,-.787,.103,1.155,-1.149,1.455,.228,-.44,-.065,.66,-1.427,-1.973,-.704,1.903,1.516,.135,1.133,1.59,.148,-.82,.59,-2.4,-.149,.011,.307,.803,1.034,1.156,-1.24,-.56,-.049,.13,.356,-.295,-.779,.546,-1.791,-1.482,.193,-1.48,-2.4,2.037,.737,-.021,-.438,-.016,.996,-.87,.683,-.247,-.409,.485,-.759,-.305,-.027]},"|left":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,.196,-1.935,-.592,.334,.228,-1.239,.422,1.145,.278,-.698,.07,-.476,-.552,-.85,-.221,.956,.316,-.164,.339,-.87,.026,-.403,-.334,-.397,-.007,-1.888,-.425,-.082,-.012,.076,-.302,-.954,-.686,-.175,-.005,.078,-1.255,-1.365,-.237,.818,-.641,-1.244,-.453,-.764,-.137,-.557,-.491,.602,-1.372,1.509,-.657,-.361,-.499,-.751,1.242,-1.144,.399,1.472,-1.261,-.203,.464,.542,.485,-.674,-.425,-2.111,-1.017,-.156,.221,1.024,.029,.282,-.846,-.367,-.69,.236,-.314,.289,-1.453,-1.56,.242,-.631,-.247,-.805,0,0,0,0,0,0,0,0,0,0,0,0]},"bl|back":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,.789,.49,-.466,-.447,2.107,.028,-.302,.171,1.283,-.242,.222,-.008,-.179,-.741,.968,-1.385,-1.229,.916,-.974,.884,.781,.276,.736,-1.186,-.239,.383,1.178,-1.287,.311,-1.046,.067,-.495,.603,.899,-.199,-.914,.156,.705,-.195,.093,-.262,.406,-.016,-.413,-.681,2.215,-2.132,1.382,1.195,2.276,.352,-.891,-.456,-1.027,-1.777,.666,-.862,-.359,-1.349,2.166,-.162,.441,.055,.186,-.159,.642,-.197,-.395,.27,.029,.678,.144,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09]},"|back":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,.642,.66,.04,-.669,1.669,.024,-.562,.259,.85,-.073,.712,-.45,-.325,-.242,1.013,-.626,-.768,.468,-.65,.761,.658,.498,-.086,-.552,.206,.008,.996,.305,.05,-.59,.436,.569,.457,.314,-.574,-.284,.281,-.133,-.475,.853,-.374,-.113,-.034,-1.093,-.095,1.694,-1.627,.577,.344,1.753,-.142,-.681,-.12,-1.024,-1.256,.07,-.637,.008,-.91,1.668,-.042,.723,-.372,-.459,.42,-.202,-1.512,-.529,.391,.218,.089,-1.837,-.819,-1.164,.409,.188,-1.261,-.392,-.636,.653,-1.02,-1.16,.76,.87,0,0,0,0,0,0,0,0,0,0,0,0]},"fl|back":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,.444,1.259,-.632,-.69,1.944,-.097,-.273,.357,1.139,.158,.984,-.803,-.399,.09,1.128,-.2,-.226,.86,-.124,1.127,.09,.569,.263,-1.095,.475,.296,1.175,.025,.667,-.437,.437,.286,.746,.321,-.602,-.552,.126,-.66,-.796,1.181,-.119,.26,-.409,-.98,-.388,1.899,-1.571,.998,.4,1.747,.021,-1.068,-.317,-1.3,-1.133,.965,-1.026,.096,-.979,1.686,-.426,.874,-.33,-1.261,.541,-.558,-1.154,.424,.299,1.066,.109,-.947,-1.144,.266,-.376,-.767,-1.185,-.635,-.536,.5,-1.587,-.244,.948,1.586,.05,-.471,-.089,-.044,.004,.077,.013,.039,.004,-.068,.046,.308]},"fl|left":{ok:0,roll:1,p:[.283,.028,-.684,.519,.097,-.551,.181,.217,.933,-.43,.431,-.044,.954,.532,.015,-.416,1.077,-1.025,-.562,.041,.899,.255,.61,.156,-.337,-.176,1.441,-.32,-.8,.544,-1.016,.467,.724,.921,-.289,-.115,1.196,1.102,1.028,.853,.376,-.175,.878,.854,.895,.434,-.679,-.131,.555,.507,-.262,1.252,.368,-.553,-.138,-.795,-.054,1.214,-1.104,.569,-.13,2.4,-.758,-.662,-.43,-.943,-.948,-.314,-.664,-.033,-1.389,2.276,.068,.602,-.683,-.604,.514,-.411,-.864,-1.782,-.66,.112,-.813,-1.849,-1.127,-.851,.638,.866,-.778,.259,-.348,1.21,-.746,-1.433,.156,.286,.264,-1.172,.111,-.354,.391,.123,-.353,.03,-1.117,.158,.256,-.898]},"bl|left":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,-.93,-1.637,-.54,.52,.952,-1.827,.547,1.33,.002,-.609,.515,-.394,-1.241,-1.147,-.043,1.566,.987,-.884,1.153,-.97,.004,-.394,.261,-.402,-.483,-1.324,.15,-.045,-.503,.069,-.371,-1.303,-.34,.349,.209,.082,-2.252,-.693,-.844,.705,-1.108,-1.163,.567,-1.337,-.451,-1.245,-1.205,1.291,-2.201,1.781,-.61,-.506,-.507,-.663,.345,-1.259,.416,1.894,-.187,.938,1.881,1.101,.981,.199,-1.285,-2.287,-.396,.279,-.088,.975,1.029,.46,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09]},"bl|right":{ok:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,.409,-.667,-1.402,-.289,2.259,-.728,-.419,-.359,-.588,.739,-1.018,.892,1.235,-.112,.025,-.417,.766,-.144,.306,.584,-.088,.695,.239,.001,.486,.591,-.502,-.326,1.705,.233,.453,.428,1.014,-.324,1.138,-.855,.929,1.094,-1.958,-1.993,1.382,-.427,-1.185,.155,.093,-.456,1.372,-.17,.435,.793,-.602,-1.022,-1.97,-.496,1.692,1.02,.484,1.043,1.232,.337,-.365,.715,-.399,.508,-.309,.826,.101,.048,.055,-.045,.012,-.374,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09,.01,.38,-.04,-.14,-.35,-.03,-.05,.16,.06,.28,.13,.09]},"bl|face":{ok:0,roll:1,p:[0,0,0,0,0,0,0,0,0,0,0,0,-.362,-.144,.001,-.692,-.495,-.262,.057,.448,.136,-.167,.848,1.19,-.72,.913,1.418,-1.137,-.873,-.981,-.624,-.01,.43,-.063,-.63,-1.208,.124,.296,.184,-2.17,.77,-.577,-.772,.069,.431,.465,-.162,.387,.244,-.793,-.517,-2.203,1.345,-.797,.21,-.755,.232,.378,.049,.664,-.281,-1.362,-.232,-1.619,-1.079,-.398,-.558,-.793,2.455,.596,-.289,.384,-1.697,-.91,-.87,-1.677,-.213,-.368,.748,.762,-.917,.793,-.012,-1.197,.683,.555,.515,.055,-.105,.151,.046,-.065,-.134,-.268,-.258,.289,0,0,0,0,0,0,0,0,0,0,0,0]},"fl|face":{ok:0,roll:1,p:[-.059,-1.159,1.44,-.688,-.485,-1.1,-1.405,2.08,-2.109,.817,.071,1.471,-1.761,-1.327,-.337,-1.761,-.622,-2.4,2.14,-.23,2.148,-.03,1.103,2.4,-2.4,2.4,2.4,-1.852,-1.482,-.568,-1.797,2.234,.742,.608,-.74,-2.32,-.291,-.206,.795,-1.255,1.409,-.322,-.242,1.367,.417,-.235,.517,-.719,.418,-.739,.285,-.809,2.312,-2.4,1.819,.612,1.217,-.217,-.466,.407,-2.021,-1.784,-1.645,-2.4,-.62,.016,-.717,1.608,2.142,-.786,-.149,1.233,-.522,-2.104,.553,-2.4,1.254,.157,.6,.304,.465,1.331,1.144,.232,1.8,.698,-.492,-.876,.834,-.358,.318,.092,-1.254,-1.384,-1.051,1.538,.745,.313,-1.05,.421,.088,-.358,-1.416,1.084,-.879,.827,-.062,1.168]}};var an=i=>document.querySelector(i),_c=matchMedia("(pointer:coarse)").matches,fb=matchMedia("(prefers-reduced-motion:reduce)").matches,Va=(i,e,t)=>Math.max(e,Math.min(t,i)),Kn=new ic({canvas:an("#gl"),antialias:!0,powerPreference:"high-performance"});Kn.setPixelRatio(Math.min(devicePixelRatio,_c?1.6:2));Kn.shadowMap.enabled=!0;Kn.shadowMap.type=dl;Kn.toneMapping=Sa;Kn.toneMappingExposure=.92;var An=new Cr;An.background=new rt("#ffd071");An.environment=new ys(Kn).fromScene(new ac,.04).texture;An.environmentIntensity=.36;var In=new mn(34,1,.05,80);In.up.set(0,0,1);var mr=sp(),$i=op(mr),Ci=ap();An.add($i.g);var jn=new ps("#ffe6bd",5.6);jn.castShadow=!0;jn.shadow.mapSize.set(_c?2048:4096,_c?2048:4096);Object.assign(jn.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22});jn.shadow.bias=-3e-4;jn.shadow.normalBias=.012;jn.shadow.radius=4;An.add(jn,jn.target);var pb=new pa("#dfeaff","#d99a6b",.55);An.add(pb);var ci=new ga("#fff3dc",26,14,.62,.9,1.6);ci.castShadow=!0;ci.shadow.mapSize.set(1024,1024);ci.shadow.radius=9;ci.shadow.bias=-6e-4;ci.shadow.normalBias=.02;An.add(ci,ci.target);var gp=new ps("#fff4e2",1.5);gp.position.set(2,-6,3);An.add(gp);var Ps=hr.map(()=>{let i=new xn;return An.add(i),i}),_p=Ci.map(([i,e,t,n])=>{let s=new ot(e,mr[n]);return s.position.set(...t),s.castShadow=s.receiveShadow=!0,s.userData.b=i,Ps[i].add(s),s}),kr=40,vp={...mr,paint:mr.paint.clone()};vp.paint.color.set("#ffffff");var Ga=Ci.map(([i,e,t,n])=>{let s=new Pr(e,vp[n],kr);if(s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.visible=!1,An.add(s),n==="paint")for(let o=0;o<kr;o++)s.setColorAt(o,new rt("#e9e2d0"));return s}),pr=new ot(new ir(.006,.006,1,8),new $t({color:"#23324a",roughness:.7})),Cs=new ot(new ua(.035,.008,10,28),new $t({color:"#23324a"}));pr.visible=Cs.visible=!1;pr.castShadow=!0;An.add(pr,Cs);var Oe=window.__c={mode:"load",gone:"",falls:0,ups:0,tries:0,hold:new Array(sn).fill(0),cam:In,W:An,R:Kn,MOVES:oh},qi,mb={},Ut,ui,Es=new Array(sn).fill(0),Br=0,gc=0,Rs="",Bt=null,zr=!1,lp=null,Tn=null,ka=0,Ts=0,dh=0,fh=0,cp=0;var fn=(i,e="",t=0)=>{let n=an("#say");n.replaceChildren(i,...e?[Object.assign(document.createElement("small"),{textContent:e})]:[]),n.classList.toggle("v",!!i),clearTimeout(fn.t),t&&(fn.t=setTimeout(()=>n.classList.remove("v"),t*1e3))},xp=i=>mb[i]||=(()=>{let e=qi.MjModel.from_xml_string(ih(i)),t=new qi.MjData(e);return{m:e,d:t,ids:hr.map(n=>qi.mj_name2id(e,qi.mjtObj.mjOBJ_BODY.value,n))}})(),zn=i=>{Oe.mode=i,Br=0,gc=0},gb={fl:"left front leg",fr:"right front leg",bl:"left back leg",br:"right back leg"},up={back:"on its back",face:"on its face",left:"on its left side",right:"on its right side",sit:"half up"};function _b(i,e){let t=e?e==="fr"||e==="br":i==="right",n={fr:"fl",br:"bl"}[e]||e,s=t&&{left:"right",right:"left"}[i]||i,o=oh[n+"|"+s];return Oe.roll=o?.roll,o&&(t?tp(o.p):o.p)}function ph(i){if(Oe.gone===i)return;let e=Ut;Oe.gone=i,Ut=xp(i),e!==Ut&&(qi.mj_resetData(Ut.m,Ut.d),Ut.d.qpos.set(e.d.qpos),Ut.d.qvel.set(e.d.qvel),qi.mj_forward(Ut.m,Ut.d)),Oe.hold=new Array(sn).fill(0),Oe.falls=Oe.ups=0,uh(),an("#glue").hidden=!i,Ha(!1),yp(),i?(ui?.saw(),vb(i),zn("fall"),fn(`You sawed off its ${gb[i]}.`,i[0]==="f"?"Most of its weight is at the back, so three legs still hold it. Now throw it over.":"Its weight was on that leg.",9)):(zn("fall"),fn("Four legs again.","",3))}function yp(){_p.forEach((i,e)=>{let[t,,n]=Ci[e],s=t?ur[t-1>>1][0]:"",o=s&&s===Oe.gone,l=t%2===1;if(i.visible=!(o&&!l),l&&t){let h=Ci[e][3]==="paint";i.scale.z=o&&h?.12:1,i.position.z=o&&h?n[2]*.12:n[2]}})}var Ri=new xn;{let i=new ot(Ci.find(n=>n[0]===1&&n[3]==="paint")[1],mr.paint),e=new ot(Ci.find(n=>n[0]===2&&n[3]==="paint")[1],mr.paint),t=new ot(Ci.find(n=>n[0]===2&&n[3]==="brass")[1],mr.brass);i.position.z=.215/2,e.position.z=-.215/2,Ri.add(i,e,t),i.castShadow=e.castShadow=t.castShadow=!0,Ri.visible=!1,An.add(Ri)}var Jn=null;function vb(i){let e=Ps[hr.indexOf(i+"_shin")];Ri.position.copy(e.position),Ri.quaternion.copy(e.quaternion),Ri.visible=!0;let t=i[1]==="l"?1:-1;Jn={t:0,p:e.position.clone(),q:e.quaternion.clone(),to:new J(e.position.x+.25,e.position.y+t*.1-.1,.02),e:new Rn().setFromEuler(new $n(Math.PI/2,0,.7*t))}}var Ha=i=>{zr=i,an("#saw").setAttribute("aria-pressed",i),document.body.classList.toggle("saw",i),i&&fn("Which leg?","Tap a leg to saw it off.")},uh=()=>{an("#n").textContent=Oe.falls?`Down ${Oe.falls}. Up ${Oe.ups}.`:""};function Sp(){let{m:i,d:e}=Ut,t=e.qpos,n=e.qvel;Br+=.004;let s=0;for(let l=0;l<18;l++)s=Math.max(s,Math.abs(n[l]));cp+=(s-cp)*.02,gc=s<.2?gc+.004:0;let o=e.xfrc_applied;if(o.fill(0),Bt?.on){let l=Ut.ids[Bt.b]*6,h=Bt.at,d=Ut.ids[Bt.b]*3,[f,m]=[e.xpos,e.xmat],_=Ut.ids[Bt.b]*9,g=Bt.l,M=[0,1,2].map(L=>m[_+3*L]*g[0]+m[_+3*L+1]*g[1]+m[_+3*L+2]*g[2]),w=M.map((L,B)=>L+f[d+B]);Bt.p=w;let I=Bt.o?w.map((L,B)=>(L-Bt.o[B])/.004):[0,0,0];Bt.o=w;let S=[0,1,2].map(L=>320*(h[L]-w[L])-16*Va(I[L],-6,6)),y=Math.hypot(...S),P=150;y>P&&(S=S.map(L=>L*P/y));let N=[0,1,2].map(L=>w[L]-e.xipos[d+L]);o[l]=S[0],o[l+1]=S[1],o[l+2]=S[2],o[l+3]=N[1]*S[2]-N[2]*S[1],o[l+4]=N[2]*S[0]-N[0]*S[2],o[l+5]=N[0]*S[1]-N[1]*S[0]}if(Oe.mode==="rise")rh(Oe.p,Br,Es),Br>Ua&&(oc(t)==="stand"||Oe.gone&&-Na(t)[2]>.93&&t[2]>.45*.82?(Oe.hold=Oe.p.slice(-sn),Oe.ups++,uh(),ui?.up(3),Ts=0,zn("still"),Sb()):(zn("fall"),Oe.again=Oe.roll?"roll":!0));else{let l=Oe.mode==="still"&&!Oe.gone&&!Bt&&Ts>5&&!fb?Math.max(0,Math.sin((Ts-5)*1.6))*(Math.sin((Ts-5)*9)*.5+.5):0;for(let h=0;h<sn;h++)Es[h]=Oe.hold[h];if(Oe.mode==="still"&&(Ts+=.004,Es[0]-=.35*l,Es[2]+=.55*l,(-Na(t)[2]<.9||t[2]<.45*.75)&&(zn("fall"),Oe.hold=new Array(sn).fill(0))),Oe.mode==="fall"){for(let h=0;h<sn;h++)Es[h]=0;(gc>.3&&Br>.4||Br>5)&&(Rs=oc(t),Rs==="stand"?(Ts=0,zn("still"),Oe.again&&(Oe.again=!1)):(Oe.again||(Oe.falls++,uh()),yb(),zn("wait")))}if(Oe.mode==="wait"&&Br>Oe.pause){let h=_b(Rs==="sit"?xb(t):Rs,Oe.gone);h&&(Oe.p=h,Oe.tries++,zn("rise"))}}e.ctrl.set(Es),qi.mj_step(i,e)}var xb=i=>{let e=Na(i);return Math.abs(e[0])>Math.abs(e[1])?e[0]<0?"back":"face":e[1]>0?"left":"right"};function yb(){if(Oe.pause=Oe.again?.5:.7,Oe.again){Oe.again==="roll"?fn(`Now it is ${up[Rs]}.`,"It rolled over first. From here it knows the way.",4):fn("Not this time.","It tries again.",3),Oe.again=!1;return}Oe.falls===10&&!Oe.gone?(Oe.pause=4.5,fn("Ten times.","It lies there for a moment.",6)):fn(`It is ${up[Rs]}.`,Oe.falls===1&&!Oe.gone?"It knows four ways to lie, and has one move for each.":"",3.5)}function Sb(){let i=Oe.falls;if(Oe.gone){fn("Up, on three legs.",Oe.gone[0]==="b"?"It moved the leg it has left under its weight.":"",5);return}i===1?fn("Up again.","Try the other sides. You can also pick it up and drop it.",7):i===4?fn("Still up.","You could saw a leg off.",7):i===10&&fn("And up again.","Nobody taught it to stop.",7)}function Mp(){if(!Ut||Tn)return;yc();let i=Math.random()*6.283,e=Ut.d.qvel;e[0]+=Math.cos(i)*1.9,e[1]+=Math.sin(i)*1.9,e[2]+=.8,e[3]+=(Math.random()-.5)*5,e[4]+=(Math.random()-.5)*5;let t=Math.random()<.5?5:-5;e[3+(Math.random()*2|0)]+=t,Oe.hold=new Array(sn).fill(0),zn("fall"),ui?.knock(.8,!0)}var vc=[],hh={},Mb=0,bb=()=>{if(vc.length)return;let i=Math.max(2,Math.min(_c?3:8,(navigator.hardwareConcurrency||4)-1));for(let e=0;e<i;e++){let t=new Worker("worker.js",{type:"module"});t.onmessage=n=>{hh[n.data.id]?.(n.data.out),delete hh[n.data.id]},vc.push(t)}},hp=i=>Promise.all(vc.map((e,t)=>{let n=i.map((o,l)=>[o,l]).filter(([,o])=>o%vc.length===t),s=++Mb;return new Promise(o=>{hh[s]=l=>o(l.map((h,d)=>[n[d][1],h])),e.postMessage({id:s,ps:n.map(l=>l[0])})})})).then(e=>{let t=[];return e.flat().forEach(([n,s])=>{t[n]=s}),t});async function bp(){if(Tn)return xc();yc(),bb();let i=Tn={x:Ut.d.qpos[0],y:Ut.d.qpos[1],L:new lc(kr,5),t:0,out:null,best:[],round:0};Oe.cls=i,an("#class").textContent="Send them home",document.body.classList.add("class"),fn("Forty chairs that know nothing.","They all try at once, each in its own way.");let e=hp(i.L.ask());for(;Tn===i&&i.round<40;){let t=await e;if(Tn!==i)return;let n=t.map((h,d)=>[h.score,d]).sort((h,d)=>d[0]-h[0]).slice(0,5).map(h=>h[1]),s=i.L.tell(t),o=t.filter(h=>h.ok).length;if(e=hp(i.L.ask()),i.out=t,i.rank=n,i.up=o,i.t=0,i.round++,dp(null),an("#r").textContent=`Round ${i.round}`,an("#k").textContent=i.round===1?"":`${i.was} of 40 stood up last time`,i.was=o,Ga.forEach(h=>{h.visible=!0}),await new Promise(h=>{i.wake=h}),Tn!==i)return;dp(n);let l=o;if(an("#k").textContent=l?`${l} of 40 stand`:"nobody stands yet",i.round===1&&fn("The five that got furthest turn blue.","The next forty tries are small changes of those five.",9),l&&!i.first&&(i.first=i.round,fn(`Round ${i.round}: the first one is up.`,`That took ${((i.round-1)*kr+t.findIndex(h=>h.ok)+1).toLocaleString("en")} tries.`,9),ui?.up(2)),l>=34){fn(`${l} of 40 can do it.`,`They needed ${i.round} rounds. ${(i.round*kr).toLocaleString("en")} tries, and nobody showed them how.`),ui?.up(3);return}await new Promise(h=>setTimeout(h,i.round<3?1500:650))}Tn===i&&fn(`${i.up} of 40 can do it.`,"This class was slower. Send them home and forty new ones will find their own way.")}var dp=i=>{let e=new rt("#e9e2d0"),t=new rt("#1f5fd0");Ga.forEach((n,s)=>{if(Ci[s][3]==="paint"){for(let o=0;o<kr;o++)n.setColorAt(o,i?.includes(o)?t:e);n.instanceColor.needsUpdate=!0}})};function xc(){let i=Tn;Tn=null,i?.wake?.(),an("#class").textContent="Forty start from nothing",document.body.classList.remove("class"),Ga.forEach(e=>{e.visible=!1}),an("#say").classList.remove("v")}var hc=new yt,wb=new yt,RT=new yt,Eb=new yt().makeRotationZ(-Math.PI/2),Tb=new J(1,1,1),fp=new J,lh=new Rn,Ab=Ci.map(([,,i])=>new yt().makeTranslation(...i));function Rb(i){let e=Tn;if(!e?.out)return;if(e.t+=i*(e.round<3?1.25:e.round<8?1.7:2.2),e.t>=Ua){let d=e.wake;e.wake=null,d?.()}let t=Math.min(np-1.001,e.t/(ah*.004)),n=t|0,s=t-n,o=hr.length*7,l=e.mats||=Array.from({length:hr.length},()=>new yt),h=new Rn;for(let d=0;d<kr;d++){let f=e.out[d].track,m=In.aspect<.8?5:8,_=(d%m-(m-1)/2)*1.35,g=2+(d/m|0)*1.45;for(let M=0;M<hr.length;M++){let w=n*o+M*7,I=w+o;fp.set(f[w]+(f[I]-f[w])*s,f[w+1]+(f[I+1]-f[w+1])*s,f[w+2]+(f[I+2]-f[w+2])*s),lh.set(f[w+4],f[w+5],f[w+6],f[w+3]),h.set(f[I+4],f[I+5],f[I+6],f[I+3]),lh.slerp(h,s),hc.compose(fp,lh,Tb).premultiply(Eb),hc.elements[12]+=_+e.x,hc.elements[13]+=g+e.y,l[M].copy(hc)}Ci.forEach((M,w)=>Ga[w].setMatrixAt(d,wb.multiplyMatrices(l[M[0]],Ab[w])))}Ga.forEach(d=>{d.instanceMatrix.needsUpdate=!0})}var mh=new xa,pp=new je,wp=new Un,dc=new J,gr=Kn.domElement,Ep=i=>{pp.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),mh.setFromCamera(pp,In)},Tp=()=>mh.intersectObjects(_p.filter(i=>i.visible))[0],yc=()=>{document.body.classList.contains("on")||document.body.classList.add("on"),ui||=new uc,ui.C.resume()};gr.onpointerdown=i=>{if(!Ut)return;Ep(i);let e=Tn?null:Tp();if(zr){let t=e?.object.userData.b;t?ph(ur[t-1>>1][0]):(Ha(!1),an("#say").classList.remove("v"));return}if(gr.setPointerCapture(i.pointerId),e){yc();let t=e.object.userData.b,n=Ps[t].worldToLocal(e.point.clone());wp.setFromNormalAndCoplanarPoint(In.getWorldDirection(new J),e.point),Bt={on:!0,b:t,l:n.toArray(),at:e.point.toArray()},(Oe.mode==="rise"||Oe.mode==="wait")&&(Oe.again=!1),zn("held"),Oe.hold=Oe.mode==="still"?Oe.hold:new Array(sn).fill(0),ui.knock(.15,!1),an("#say").classList.remove("v")}else Bt={x:i.clientX,y:i.clientY,o:dh,t:fh}};gr.onpointermove=i=>{if(Ep(i),Bt?.on)mh.ray.intersectPlane(wp,dc)&&(Bt.at=[dc.x,Va(dc.y,Ut.d.qpos[1]-2,Ut.d.qpos[1]+1.2),Va(dc.z,.03,1.7)]);else if(Bt)dh=Va(Bt.o-(i.clientX-Bt.x)/innerWidth*2.4,-1.1,1.1),fh=Va(Bt.t+(i.clientY-Bt.y)/innerHeight*1.2,-.12,.7);else{let e=Tn?null:Tp();gr.style.cursor=zr?"crosshair":e?"grab":"default";let t=zr&&e?.object.userData.b?e.object.userData.b-1>>1:null;t!==lp&&(lp=t)}};gr.onpointerup=gr.onpointercancel=()=>{Bt?.on&&zn("fall"),Bt=null,pr.visible=Cs.visible=!1};an("#shove").onclick=Mp;an("#saw").onclick=()=>{yc(),Tn&&xc(),zr?(Ha(!1),an("#say").classList.remove("v")):Ha(!0)};an("#glue").onclick=()=>ph("");an("#class").onclick=bp;onkeydown=i=>{i.key==="Escape"&&(Tn&&xc(),zr&&(Ha(!1),an("#say").classList.remove("v")))};var Ap=[[0,.23,.23,-.02],[0,.23,-.23,-.02],[0,-.23,.23,.44+.02],[0,-.23,-.23,.44+.02],...ur.flatMap((i,e)=>[[1+e*2,0,0,-.215],[2+e*2,0,0,-.215]])],ch=Ap.map(()=>1);function Cb(i){if(!ui||i<=0)return;let{d:e,ids:t}=Ut;Ap.forEach(([s,o,l,h],d)=>{let f=t[s],m=e.xmat,_=e.xpos[f*3+2]+m[f*9+6]*o+m[f*9+7]*l+m[f*9+8]*h-(s?.017:.004),g=(ch[d]-_)/i;_<.012&&ch[d]>=.012&&g>.12&&ui.knock(g*.35,!s),ch[d]=_});let n=0;for(let s=6;s<18;s++)n+=Math.abs(e.qvel[s]);ui.motor(Oe.mode==="rise"?n/6:0)}var Pb=new J(0,1,0),fc=new J,za=new J,As=new J(0,0,.4),qt=new J(0,0,.4),mp=0,pc=0,mc=1;function Rp(i){requestAnimationFrame(Rp);let e=i/1e3,t=Math.min(.05,e-mp||.016);mp=e;let n=innerWidth,s=innerHeight;if((gr.width!==Math.floor(n*Kn.getPixelRatio())||gr.height!==Math.floor(s*Kn.getPixelRatio()))&&Kn.setSize(n,s,!1),In.aspect=n/s,!Oe.freeze){pc+=t;let N=0;for(;pc>=.004&&N++<14;)Sp(),pc-=.004;N>=14&&(pc=0)}let{d:o,ids:l}=Ut;if(l.forEach((N,L)=>{Ps[L].position.set(o.xpos[N*3],o.xpos[N*3+1],o.xpos[N*3+2]),Ps[L].quaternion.set(o.xquat[N*4+1],o.xquat[N*4+2],o.xquat[N*4+3],o.xquat[N*4])}),Cb(t),Rb(t),Jn){Jn.t+=t;let N=Math.min(1,Jn.t/.38),L=N*N;Ri.position.lerpVectors(Jn.p,Jn.to,N),Ri.position.z=Jn.p.z+(Jn.to.z-Jn.p.z)*L,Ri.quaternion.slerpQuaternions(Jn.q,Jn.e,N),N===1&&(Jn=null)}if(Oe.gone||(Ri.visible=!1),Bt?.on&&Bt.p){fc.set(...Bt.p),za.set(...Bt.at);let N=fc.distanceTo(za);pr.visible=Cs.visible=!0,pr.scale.set(1,Math.max(.001,N),1),pr.position.copy(fc).lerp(za,.5),pr.quaternion.setFromUnitVectors(Pb,za.clone().sub(fc).normalize()),Cs.position.copy(za),Cs.quaternion.copy(In.quaternion)}mr.paint.emissive.set(zr?"#401008":"#000");let h=new Date;$i.clock(h.getHours()*60+h.getMinutes()+h.getSeconds()/60);let d=document.body.classList.contains("on"),f=In.aspect<.8;ka+=((Tn?1:0)-ka)*Math.min(1,t*1.7),mc+=((d?0:1)-mc)*Math.min(1,t*2);let _=ka*ka*(3-2*ka),g=o.qpos[0],M=o.qpos[1];qt.x+=(g-qt.x)*Math.min(1,t*2.6),qt.y+=(M-qt.y)*Math.min(1,t*2.6),$i.back.position.y+=(Math.max(qt.y+1.9+(f?12.4:8.2)*_,M+1.45)-$i.back.position.y)*Math.min(1,t*4);for(let N of $i.props)N.position.x=N.userData.x+Math.round((qt.x-N.userData.x)/6.4)*6.4;$i.props[1].visible=!f||_>.5,$i.side.position.set(qt.x-6*_,qt.y,0),$i.floor.position.set(Math.round(qt.x/2.4)*2.4,Math.round(qt.y/2.4)*2.4,0),An.userData.o=[qt.x,qt.y];let w=(f?4.5:3.15)*(1-_)+(f?15:8.9)*_,I=dh*(1-_*.6)+(d?0:.05*Math.sin(e*.3)),S=(.62+fh*2)*(1-_)+(f?7.4:4.9)*_,y=f?0:-.52*mc*(1-_);As.set(qt.x+y,qt.y+3.55*_,(f?.3+.25*mc:.36)*(1-_)+.35*_),In.position.set(As.x+Math.sin(I)*w,As.y-Math.cos(I)*w,As.z+S),Oe.shot&&(In.position.set(...Oe.shot.p),As.set(...Oe.shot.l)),In.fov=Oe.shot?.fov||34,In.lookAt(As),In.updateProjectionMatrix(),ci.position.set(qt.x+.3,qt.y-.5+4*_,4.6+3.5*_),ci.target.position.set(qt.x,qt.y+4*_,0),ci.angle=.5+.35*_,ci.intensity=26+60*_,jn.position.set(qt.x-7.4-3*_,qt.y-1.9+2*_,5.6+1.5*_),jn.target.position.set(qt.x+.2,qt.y+.3+3.2*_,.2);let P=4.2+4.6*_;Object.assign(jn.shadow.camera,{left:-P,right:P,top:P,bottom:-P}),jn.shadow.camera.updateProjectionMatrix(),Kn.render(An,In)}Qf({locateFile:i=>i}).then(i=>{qi=i,Ut=xp("");let e=Ut.d.qpos;e[2]=.46;let t=-.95;e[3]=Math.cos(t/2),e[6]=Math.sin(t/2);for(let n=0;n<200;n++)qi.mj_step(Ut.m,Ut.d);yp(),zn("still"),Oe.saw=ph,Oe.body=Ps,Oe.K=$i,Oe.shove=Mp,Oe.lesson=bp,Oe.leave=xc,Oe.S=()=>Ut,Oe.tick=Sp,Oe.go=zn,Oe.lying=oc,Oe.ready=!0,document.body.classList.add("ready"),requestAnimationFrame(Rp)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
