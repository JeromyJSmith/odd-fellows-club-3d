var Ap=0,Nh=1,Rp=2;var Oa=1,Cp=2,go=3,Ui=0,Dn=1,rn=2,us=0,xo=1,hs=2,Dh=3,Uh=4,Ip=5;var pr=100,Pp=101,Lp=102,Np=103,Dp=104,Up=200,Op=201,Fp=202,Bp=203,Oh=204,Fh=205,kp=206,zp=207,Hp=208,Gp=209,Vp=210,Wp=211,Xp=212,qp=213,Yp=214,ql=0,Yl=1,Kl=2,Zr=3,Zl=4,Jl=5,$l=6,jl=7,Bh=0,Kp=1,Zp=2,Oi=0,Fa=1,Ba=2,ka=3,za=4,Ha=5,mr=6,gr=7,vh="attached",Jp="detached",kh=300,xr=301,_o=302,_r=303,Mc=304,Pi=1e3,Fn=1001,Jr=1002,$t=1003,bc=1004;var yr=1005;var Wt=1006,yo=1007;var ri=1008;var zn=1009,zh=1010,Hh=1011,vo=1012,Sc=1013,bi=1014,$n=1015,cn=1016,wc=1017,Tc=1018,vr=1020,Gh=35902,Vh=35899,Wh=1021,Xh=1022,oi=1023,es=1026,fs=1027,Ec=1028,Ac=1029,Ns=1030,Rc=1031;var Cc=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,Ic=35840,Pc=35841,Lc=35842,Nc=35843,Dc=36196,Uc=37492,Oc=37496,Fc=37488,Bc=37489,qa=37490,kc=37491,zc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Kc=37816,Zc=37817,Jc=37818,$c=37819,jc=37820,Qc=37821,eu=36492,tu=36494,nu=36495,iu=36283,su=36284,Ya=36285,ru=36286,$p=2200,jp=2201,Qp=2202,sr=2300,rr=2301,Wl=2302,Mh=2303,tr=2400,nr=2401,sa=2402,ou=2500,em=2501,qh=0,Ka=1,Mo=2,tm=3200;var au=0,nm=1,Si="",Et="srgb",yn="srgb-linear",ra="linear",vt="srgb";var Xl=7680;var im=519,sm=512,rm=513,om=514,Yh=515,am=516,lm=517,Kh=518,Zh=519,Jh=35044;var $h="300 es",ii=2e3,$r=2001;function _0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=jr("canvas");return i.style.display="block",i}var Ld={},Qr=null;function oa(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function um(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=um(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=um(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in Ld||(Ld[e]=!0,qe(...i))}function hm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fm={[ql]:ql,[Kl]:$l,[Zl]:Zl,[Zr]:Jl,[Yl]:Yl,[$l]:Kl,[jl]:jl,[Jl]:Zr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,ea=Math.PI/180,or=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function v0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function M0(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function b0(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function S0(i,e=1){return e-Math.abs(jh(i,e*2)-e)}function w0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function T0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function E0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A0(i,e){return i+Math.random()*(e-i)}function R0(i){return i*(.5-Math.random())}function C0(i){i!==void 0&&(Nd=i);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I0(i){return i*ea}function P0(i){return i*or}function L0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,e){if(e.constructor===Float32Array)return i;let t=lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tf(i,e){if(e.constructor===Float32Array)return i;let t=lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var cu={DEG2RAD:ea,RAD2DEG:or,generateUUID:wi,clamp:ut,euclideanModulo:jh,mapLinear:v0,inverseLerp:M0,lerp:ta,damp:b0,pingpong:S0,smoothstep:w0,smootherstep:T0,randInt:E0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:I0,radToDeg:P0,isPowerOfTwo:L0,ceilPowerOfTwo:N0,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:D0,normalize:tf,denormalize:ef},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],x=r[o+2],M=r[o+3];if(f!==M||l!==h||c!==d||u!==x){let m=l*h+c*d+u*x+f*M;m<0&&(h=-h,d=-d,x=-x,M=-M,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);_=Math.sin(_*y)/T,a=Math.sin(a*y)/T,l=l*_+h*a,c=c*_+d*a,u=u*_+x*a,f=f*_+M*a}else{l=l*_+h*a,c=c*_+d*a,u=u*_+x*a,f=f*_+M*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+u*f+l*d-c*h,e[t+1]=l*x+u*h+c*f-a*d,e[t+2]=c*x+u*d+a*h-l*f,e[t+3]=u*x-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*x,this._y=c*d*f-h*u*x,this._z=c*u*x+h*d*f,this._w=c*u*f-h*d*x;break;case"YXZ":this._x=h*u*f+c*d*x,this._y=c*d*f-h*u*x,this._z=c*u*x-h*d*f,this._w=c*u*f+h*d*x;break;case"ZXY":this._x=h*u*f-c*d*x,this._y=c*d*f+h*u*x,this._z=c*u*x+h*d*f,this._w=c*u*f-h*d*x;break;case"ZYX":this._x=h*u*f-c*d*x,this._y=c*d*f+h*u*x,this._z=c*u*x-h*d*f,this._w=c*u*f+h*d*x;break;case"YZX":this._x=h*u*f+c*d*x,this._y=c*d*f+h*u*x,this._z=c*u*x-h*d*f,this._w=c*u*f-h*d*x;break;case"XZY":this._x=h*u*f-c*d*x,this._y=c*d*f-h*u*x,this._z=c*u*x+h*d*f,this._w=c*u*f+h*d*x;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new V,Dd=new Vt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],x=n[8],M=s[0],m=s[3],_=s[6],y=s[1],T=s[4],S=s[7],w=s[2],b=s[5],p=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*m+a*T+l*b,r[6]=o*_+a*S+l*p,r[1]=c*M+u*y+f*w,r[4]=c*m+u*T+f*b,r[7]=c*_+u*S+f*p,r[2]=h*M+d*y+x*w,r[5]=h*m+d*T+x*b,r[8]=h*_+d*S+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,x=t*f+n*h+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=f*M,e[1]=(s*c-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ku=new nt,Ud=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){let i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var ot=U0();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=jr("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},O0=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zu(s[o].image)):r.push(Zu(s[o]))}else r=Zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var F0=0,Ju=new V,ln=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=Wt,o=ri,a=oi,l=zn,c=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=wi(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=kh;ln.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],x=l[9],M=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(d+1)/2,w=(_+1)/2,b=(u+h)/4,p=(f+M)/4,v=(x+m)/4;return T>S&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=p/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=v/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-M)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,x,M,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,x,M,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=x,_[11]=M,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,x=c*u,M=c*f;t[0]=h+M*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,x=c*u,M=c*f;t[0]=h-M*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=x*c-d,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=M-h*f,t[8]=x*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+x,t[10]=h-M*f}else if(e.order==="XZY"){let h=o*l,d=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=o*u,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,k0)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Ms.crossVectors(n,Xn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Ms.crossVectors(n,Xn)),Ms.normalize(),xl.crossVectors(Xn,Ms),s[0]=Ms.x,s[4]=xl.x,s[8]=Xn.x,s[1]=Ms.y,s[5]=xl.y,s[9]=Xn.y,s[2]=Ms.z,s[6]=xl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],x=n[2],M=n[6],m=n[10],_=n[14],y=n[3],T=n[7],S=n[11],w=n[15],b=s[0],p=s[4],v=s[8],P=s[12],L=s[1],D=s[5],O=s[9],W=s[13],R=s[2],N=s[6],H=s[10],F=s[14],z=s[3],X=s[7],I=s[11],B=s[15];return r[0]=o*b+a*L+l*R+c*z,r[4]=o*p+a*D+l*N+c*X,r[8]=o*v+a*O+l*H+c*I,r[12]=o*P+a*W+l*F+c*B,r[1]=u*b+f*L+h*R+d*z,r[5]=u*p+f*D+h*N+d*X,r[9]=u*v+f*O+h*H+d*I,r[13]=u*P+f*W+h*F+d*B,r[2]=x*b+M*L+m*R+_*z,r[6]=x*p+M*D+m*N+_*X,r[10]=x*v+M*O+m*H+_*I,r[14]=x*P+M*W+m*F+_*B,r[3]=y*b+T*L+S*R+w*z,r[7]=y*p+T*D+S*N+w*X,r[11]=y*v+T*O+S*H+w*I,r[15]=y*P+T*W+S*F+w*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],x=e[3],M=e[7],m=e[11],_=e[15],y=l*d-c*h,T=a*d-c*f,S=a*h-l*f,w=o*d-c*u,b=o*h-l*u,p=o*f-a*u;return t*(M*y-m*T+_*S)-n*(x*y-m*w+_*b)+s*(x*T-M*w+_*p)-r*(x*S-M*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],x=e[12],M=e[13],m=e[14],_=e[15],y=t*a-n*o,T=t*l-s*o,S=t*c-r*o,w=n*l-s*a,b=n*c-r*a,p=s*c-r*l,v=u*M-f*x,P=u*m-h*x,L=u*_-d*x,D=f*m-h*M,O=f*_-d*M,W=h*_-d*m,R=y*W-T*O+S*D+w*L-b*P+p*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return e[0]=(a*W-l*O+c*D)*N,e[1]=(s*O-n*W-r*D)*N,e[2]=(M*p-m*b+_*w)*N,e[3]=(h*b-f*p-d*w)*N,e[4]=(l*L-o*W-c*P)*N,e[5]=(t*W-s*L+r*P)*N,e[6]=(m*S-x*p-_*T)*N,e[7]=(u*p-h*S+d*T)*N,e[8]=(o*O-a*L+c*v)*N,e[9]=(n*L-t*O-r*v)*N,e[10]=(x*b-M*S+_*y)*N,e[11]=(f*S-u*b-d*y)*N,e[12]=(a*P-o*D-l*v)*N,e[13]=(t*D-n*P+s*v)*N,e[14]=(M*T-x*w-m*y)*N,e[15]=(u*w-f*T+h*y)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,x=r*f,M=o*u,m=o*f,_=a*f,y=l*c,T=l*u,S=l*f,w=n.x,b=n.y,p=n.z;return s[0]=(1-(M+_))*w,s[1]=(d+S)*w,s[2]=(x-T)*w,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(h+_))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(x+T)*p,s[9]=(m-y)*p,s[10]=(1-(h+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===ii)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===$r)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===ii)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===$r)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new V,mi=new Ze,B0=new V(0,0,0),k0=new V(1,1,1),Ms=new V,xl=new V,Xn=new V,Fd=new Ze,Bd=new Vt,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,kd=new V,Ur=new Vt,Yi=new Ze,_l=new V,Wo=new V,H0=new V,G0=new Vt,zd=new V(1,0,0),Hd=new V(0,1,0),Gd=new V(0,0,1),Vd={type:"added"},V0={type:"removed"},Or={type:"childadded",child:null},$u={type:"childremoved",child:null},Kt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new yi,n=new Vt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new nt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_l.copy(e):_l.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Wo,_l,this.up):Yi.lookAt(_l,Wo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),Or.child=e,this.dispatchEvent(Or),Or.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new V(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),_=this._getHandJoint(c,M);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&h>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},yl={h:0,s:0,l:0};function ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=jh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ju(o,r,e+1/3),this.g=ju(o,r,e),this.b=ju(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ot.workingToColorSpace(wn.copy(this),e),Math.round(ut(wn.r*255,0,255))*65536+Math.round(ut(wn.g*255,0,255))*256+Math.round(ut(wn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Et){ot.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(yl);let n=ta(bs.h,yl.h,t),s=ta(bs.s,yl.s,t),r=ta(bs.l,yl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new De;De.NAMES=dm;var la=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new V,Ki=new V,Qu=new V,Zi=new V,Fr=new V,Br=new V,Wd=new V,eh=new V,th=new V,nh=new V,ih=new ct,sh=new ct,rh=new ct,As=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Ki.subVectors(n,t),Qu.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Ki),l=gi.dot(Qu),c=Ki.dot(Ki),u=Ki.dot(Qu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Ki.subVectors(e,t),gi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),gi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Br.subVectors(r,n),eh.subVectors(e,n);let l=Fr.dot(eh),c=Br.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,s);let u=Fr.dot(th),f=Br.dot(th);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Fr,o);nh.subVectors(e,r);let d=Fr.dot(nh),x=Br.dot(nh);if(x>=0&&d<=x)return t.copy(r);let M=d*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Br,a);let m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return Wd.subVectors(r,s),a=(f-u)/(f-u+(d-x)),t.copy(s).addScaledVector(Wd,a);let _=1/(m+M+h);return o=M*_,a=h*_,t.copy(n).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Ml.subVectors(this.max,Xo),kr.subVectors(e.a,Xo),zr.subVectors(e.b,Xo),Hr.subVectors(e.c,Xo),Ss.subVectors(zr,kr),ws.subVectors(Hr,zr),$s.subVectors(kr,Hr);let t=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-$s.y,$s.x,0];return!oh(t,kr,zr,Hr,Ml)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,kr,zr,Hr,Ml))?!1:(bl.crossVectors(Ss,ws),t=[bl.x,bl.y,bl.z],oh(t,kr,zr,Hr,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new V,new V,new V,new V,new V,new V,new V,new V],xi=new V,vl=new Ln,kr=new V,zr=new V,Hr=new V,Ss=new V,ws=new V,$s=new V,Xo=new V,Ml=new V,bl=new V,js=new V;function oh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),u=n.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sn=new V,Sl=new ge,X0=0,Ct=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?lu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var ca=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=new Ln,qo=new V,ah=new V,Tn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(ah)),this.expandByPoint(qo.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Y0=0,ni=new Ze,lh=new Kt,Gr=new V,qn=new Ln,Yo=new Ln,gn=new V,Ht=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_0(e)?ua:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(qn.min,Yo.min),qn.expandByPoint(gn),gn.addVectors(qn.max,Yo.max),qn.expandByPoint(gn)):(qn.expandByPoint(Yo.min),qn.expandByPoint(Yo.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),gn.add(Gr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let u=new V,f=new V,h=new V,d=new ge,x=new ge,M=new ge,m=new V,_=new V;function y(P,L,D){c[P]=c[L]=c[D]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),x.fromBufferAttribute(r,L),M.fromBufferAttribute(r,D),f.sub(u),h.sub(u),x.sub(d),M.sub(d);let O=1/(x.x*M.y-M.x*x.y);isFinite(O)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(O),_.copy(h).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(O),a[P].add(m),a[L].add(m),a[D].add(m),l[P].add(_),l[L].add(_),l[D].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,L=T.length;P<L;++P){let D=T[P],O=D.start,W=D.count;for(let R=O,N=O+W;R<N;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new V,w=new V,b=new V,p=new V;function v(P){b.fromBufferAttribute(s,P),p.copy(b);let L=a[P];S.copy(L),S.sub(b.multiplyScalar(b.dot(L))).normalize(),w.crossVectors(p,L);let O=w.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,O)}for(let P=0,L=n.count;P<L;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let x=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,x=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*u;for(let _=0;_<u;_++)h[x++]=c[d++]}return new Ct(h,u,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new V,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?lu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.data.array)}},ch=new V,K0=new V,Z0=new nt,Yn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z0.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},J0=0,Bn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=xo,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Fh,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new V,uh=new V,wl=new V,Tl=new V,Li=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uh.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(uh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=Tl.dot(this.direction),l=-Tl.dot(wl),c=Tl.lengthSq(),u=Math.abs(1-o*o),f,h,d,x;if(u>0)if(f=o*l-a,h=o*a-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let M=1/u;f*=M,h*=M,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uh).addScaledVector(wl,h),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,x=t.x-o.x,M=t.y-o.y,m=t.z-o.z,_=n.x-o.x,y=n.y-o.y,T=n.z-o.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(u),p,v,P,L,D,O,W,R,N,H,F,z;if(S>=w&&S>=b?(P=l,O=f,N=x,z=_,l>=0?(p=c,v=u,L=h,D=d,W=M,R=m,H=y,F=T):(p=u,v=c,L=d,D=h,W=m,R=M,H=T,F=y)):w>=b?(P=c,O=h,N=M,z=y,c>=0?(p=u,v=l,L=d,D=f,W=m,R=x,H=T,F=_):(p=l,v=u,L=f,D=d,W=x,R=m,H=_,F=T)):(P=u,O=d,N=m,z=T,u>=0?(p=l,v=c,L=f,D=h,W=x,R=M,H=_,F=y):(p=c,v=l,L=h,D=f,W=M,R=x,H=y,F=_)),P===0)return null;let X=p/P,I=v/P,B=1/P,Y=L-X*O,J=D-I*O,Z=W-X*N,ne=R-I*N,ue=H-X*z,be=F-I*z,xe=ue*ne-be*Z,Ke=Y*be-J*ue,wt=Z*J-ne*Y;if(s){if(xe<0||Ke<0||wt<0)return null}else if((xe<0||Ke<0||wt<0)&&(xe>0||Ke>0||wt>0))return null;let _e=xe+Ke+wt;if(_e===0)return null;let Ce=B*(xe*O+Ke*N+wt*z);return(_e>0?Ce<0:Ce>0)?null:this.at(Ce/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qd=new Ze,Qs=new Li,El=new Tn,Yd=new V,Al=new V,Rl=new V,Cl=new V,hh=new V,Il=new V,Kd=new V,Pl=new V,yt=class extends Kt{constructor(e=new Ht,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(hh.fromBufferAttribute(f,e),o?Il.addScaledVector(hh,u):Il.addScaledVector(hh.sub(t),u))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(El.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(El,Yd)===null||Qs.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(qd.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let m=h[x],_=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=T;S<w;S+=3){let b=a.getX(S),p=a.getX(S+1),v=a.getX(S+2);s=Ll(this,_,e,n,c,u,f,b,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=x,_=M;m<_;m+=3){let y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Ll(this,o,e,n,c,u,f,y,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let m=h[x],_=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=T;S<w;S+=3){let b=S,p=S+1,v=S+2;s=Ll(this,_,e,n,c,u,f,b,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=x,_=M;m<_;m+=3){let y=m,T=m+1,S=m+2;s=Ll(this,o,e,n,c,u,f,y,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $0(i,e,t,n,s,r,o,a){let l;if(e.side===Dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ui,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Al),i.getVertexPosition(l,Rl),i.getVertexPosition(c,Cl);let u=$0(i,e,t,n,Al,Rl,Cl,Kd);if(u){let f=new V;As.getBarycoord(Kd,Al,Rl,Cl,f),s&&(u.uv=As.getInterpolatedAttribute(s,a,l,c,f,new ge)),r&&(u.uv1=As.getInterpolatedAttribute(r,a,l,c,f,new ge)),o&&(u.normal=As.getInterpolatedAttribute(o,a,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};As.getNormal(Al,Rl,Cl,h.normal),u.face=h,u.barycoord=f}return u}var Ko=new ct,Zd=new ct,Jd=new ct,j0=new ct,$d=new Ze,Nl=new V,fh=new Tn,jd=new Ze,dh=new Li,ar=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(s),e.ray.intersectsSphere(fh)!==!1&&(jd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(jd),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zd.fromBufferAttribute(s.attributes.skinIndex,e),Jd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ko.copy(t),t.set(0,0,0,0)):(Ko.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ko.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Jd.getComponent(r);if(o!==0){let a=Zd.getComponent(r);$d.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(j0.copy(Ko).applyMatrix4($d),o)}}return t.isVector4&&(t.w=Ko.w),t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,l,c=$t,u=$t,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new Ze,Q0=new Ze,lr=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Q0;Qd.multiplyMatrices(a,t[r]),Qd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,oi,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new Is),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ts=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Ze,ep=new Ze,Dl=[],tp=new Ln,ex=new Ze,Zo=new yt,Jo=new Tn,ha=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),tp.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Jo.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),ep.multiplyMatrices(n,Vr),Zo.matrixWorld=ep,Zo.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let l=Dl[o];l.instanceId=r,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Ec,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Tn,tx=new ge(.5,.5),Ul=new V,Ps=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],x=r[8],M=r[9],m=r[10],_=r[11],y=r[12],T=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,_-x,w-y).normalize(),s[1].setComponents(c+o,d+u,_+x,w+y).normalize(),s[2].setComponents(c+a,d+f,_+M,w+T).normalize(),s[3].setComponents(c-a,d-f,_-M,w-T).normalize(),n)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,d-h,_-m,w-S).normalize();else if(s[4].setComponents(c-l,d-h,_-m,w-S).normalize(),t===ii)s[5].setComponents(c+l,d+h,_+m,w+S).normalize();else if(t===$r)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=tx.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},np=new Ze,nc=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(np,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var io=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new V,sc=new V,ip=new Ze,$o=new Li,Ol=new Tn,ph=new V,sp=new V,cr=class extends Kt{constructor(e=new Ht,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new Ut(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;ip.copy(s).invert(),$o.copy(e.ray).applyMatrix4(ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=d,m=x-1;M<m;M+=c){let _=u.getX(M),y=u.getX(M+1),T=Fl(this,e,$o,l,_,y,M);T&&t.push(T)}if(this.isLineLoop){let M=u.getX(x-1),m=u.getX(d),_=Fl(this,e,$o,l,M,m,x-1);_&&t.push(_)}}else{let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=d,m=x-1;M<m;M+=c){let _=Fl(this,e,$o,l,M,M+1,M);_&&t.push(_)}if(this.isLineLoop){let M=Fl(this,e,$o,l,x-1,d,x-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ic.fromBufferAttribute(a,s),sc.fromBufferAttribute(a,r),t.distanceSqToSegment(ic,sc,ph,sp)>n)return;ph.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:sp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var rp=new V,op=new V,fa=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rp.fromBufferAttribute(t,s),op.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rp.distanceTo(op);e.setAttribute("lineDistance",new Ut(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},da=class extends cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new Ze,bh=new Li,Bl=new Tn,kl=new V,pa=class extends Kt{constructor(e=new Ht,t=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;ap.copy(s).invert(),bh.copy(e.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=h,M=d;x<M;x++){let m=c.getX(x);kl.fromBufferAttribute(f,m),lp(kl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=h,M=d;x<M;x++)kl.fromBufferAttribute(f,x),lp(kl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lp(i,e,t,n,s,r,o){let a=bh.distanceSqToPoint(i);if(a<t){let l=new V;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends ln{constructor(e=[],t=xr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends ln{constructor(e,t,n=bi,s,r,o,a=$t,l=$t,c,u=es,f=1){if(u!==es&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends ns{constructor(e,t=bi,n=xr,s,r,o=$t,a=$t,l,c=es){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oo=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2));function x(M,m,_,y,T,S,w,b,p,v,P){let L=S/p,D=w/v,O=S/2,W=w/2,R=b/2,N=p+1,H=v+1,F=0,z=0,X=new V;for(let I=0;I<H;I++){let B=I*D-W;for(let Y=0;Y<N;Y++){let J=Y*L-O;X[M]=J*y,X[m]=B*T,X[_]=R,c.push(X.x,X.y,X.z),X[M]=0,X[m]=0,X[_]=b>0?1:-1,u.push(X.x,X.y,X.z),f.push(Y/p),f.push(1-I/v),F+=1}}for(let I=0;I<v;I++)for(let B=0;B<p;B++){let Y=h+B+N*I,J=h+B+N*(I+1),Z=h+(B+1)+N*(I+1),ne=h+(B+1)+N*I;l.push(Y,J,ne),l.push(J,Z,ne),z+=6}a.addGroup(d,z,P),d+=z,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],x=0,M=[],m=n/2,_=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2));function y(){let S=new V,w=new V,b=0,p=(t-e)/n;for(let v=0;v<=r;v++){let P=[],L=v/r,D=L*(t-e)+e;for(let O=0;O<=s;O++){let W=O/s,R=W*l+a,N=Math.sin(R),H=Math.cos(R);w.x=D*N,w.y=-L*n+m,w.z=D*H,f.push(w.x,w.y,w.z),S.set(N,p,H).normalize(),h.push(S.x,S.y,S.z),d.push(W,1-L),P.push(x++)}M.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let L=M[P][v],D=M[P+1][v],O=M[P+1][v+1],W=M[P][v+1];(e>0||P!==0)&&(u.push(L,D,W),b+=3),(t>0||P!==r-1)&&(u.push(D,O,W),b+=3)}c.addGroup(_,b,0),_+=b}function T(S){let w=x,b=new ge,p=new V,v=0,P=S===!0?e:t,L=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*L,0),h.push(0,L,0),d.push(.5,.5),x++;let D=x;for(let O=0;O<=s;O++){let R=O/s*l+a,N=Math.cos(R),H=Math.sin(R);p.x=P*H,p.y=m*L,p.z=P*N,f.push(p.x,p.y,p.z),h.push(0,L,0),b.x=N*.5+.5,b.y=H*.5*L+.5,d.push(b.x,b.y),x++}for(let O=0;O<s;O++){let W=w+O,R=D+O;S===!0?u.push(R,R+1,W):u.push(R+1,R,W),v+=3}c.addGroup(_,v,S===!0?1:2),_+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Ze;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var cp=new V,up=new V,mh=new nf,gh=new nf,xh=new nf,oc=class extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(up.subVectors(s[0],s[1]).add(s[0]),c=up);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);M<1e-4&&(M=1),x<1e-4&&(x=M),m<1e-4&&(m=M),mh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,M,m),gh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,M,m),xh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,M,m)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),gh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),xh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function nx(i,e){let t=1-i;return t*t*e}function ix(i,e){return 2*(1-i)*i*e}function sx(i,e){return i*i*e}function na(i,e,t,n){return nx(i,e)+ix(i,t)+sx(i,n)}function rx(i,e){let t=1-i;return t*t*t*e}function ox(i,e){let t=1-i;return 3*t*t*i*e}function ax(i,e){return 3*(1-i)*i*i*e}function lx(i,e){return i*i*i*e}function ia(i,e,t,n,s){return rx(i,e)+ox(i,t)+ax(i,n)+lx(i,s)}var ya=class extends Kn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(e,s.x,r.x,o.x,a.x),ia(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Kn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(e,s.x,r.x,o.x,a.x),ia(e,s.y,r.y,o.y,a.y),ia(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Kn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Kn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Kn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(na(e,s.x,r.x,o.x),na(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Kn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(na(e,s.x,r.x,o.x),na(e,s.y,r.y,o.y),na(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(hp(a,l.x,c.x,u.x,f.x),hp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:ya,CubicBezierCurve3:ac,EllipseCurve:ao,LineCurve:va,LineCurve3:lc,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:cc,SplineCurve:ba}),uc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ur=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ya(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ao(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lo=class extends ur{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ur().fromJSON(s))}return this}};function cx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=px(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],x=i[h+1];d<a&&(a=d),x<l&&(l=x),d>u&&(u=d),x>f&&(f=x)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Sa(r,o,t,a,l,c,0),o}function pm(i,e,t,n,s){let r;if(s===Tx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=dp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=dp(o/n|0,i[o],i[o+1],r);return r&&co(r,r.next)&&(Ta(r),r=r.next),r}function hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(co(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&yx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hx(i,n,s,r):ux(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fx(hr(i),e),Sa(i,e,t,n,s,r,2)):o===2&&dx(i,e,t,n,s,r):Sa(hr(i),e,t,n,s,r,1);break}}}function ux(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=d&&jo(s,a,r,l,o,c,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),x=Math.min(u,f,h),M=Math.max(a,l,c),m=Math.max(u,f,h),_=Sh(d,x,e,t,n),y=Sh(M,m,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=_&&S&&S.z<=y;){if(T.x>=d&&T.x<=M&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&jo(a,u,l,f,c,h,T.x,T.y)&&Yt(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=M&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=_;){if(T.x>=d&&T.x<=M&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&jo(a,u,l,f,c,h,T.x,T.y)&&Yt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=M&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!co(n,s)&&gm(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return hr(t)}function dx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bx(o,a)){let l=xm(o,a);o=hr(o,o.next),l=hr(l,l.next),Sa(o,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function px(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=pm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mx(c))}s.sort(mx);for(let r=0;r<s.length;r++)t=gx(s[r],t);return t}function mx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gx(i,e){let t=xx(i,e);if(!t)return e;let n=xm(t,i);return hr(n,n.next),hr(t,t.next)}function xx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(co(i,t))return t;do{if(co(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&_x(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function _x(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function yx(i,e,t,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&mm(i,e,t,n,s,r,o,a)}function bx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sx(i,e)&&(wa(i,e)&&wa(e,i)&&wx(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||co(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function co(i,e){return i.x===e.x&&i.y===e.y}function gm(i,e,t,n){let s=Hl(Yt(i,e,t)),r=Hl(Yt(i,e,n)),o=Hl(Yt(t,n,i)),a=Hl(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&zl(i,t,e)||r===0&&zl(i,n,e)||o===0&&zl(t,i,n)||a===0&&zl(t,e,n))}function zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hl(i){return i>0?1:i<0?-1:0}function Sx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xm(i,e){let t=wh(i.i,i.x,i.y),n=wh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dp(i,e,t,n){let s=wh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Th=class{static triangulate(e,t,n=2){return cx(e,t,n)}},Kr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pp(e),mp(n,e);let o=e.length;t.forEach(pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mp(n,t[l]);let a=Th.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ea=class i extends Ht{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new V,h=new ge,d=new V,x=new V,M=new V,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-m,d.z=_*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-m,d.z=_*0,x.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(x)}for(let y=0;y<=t;y++){let T=n+y*u*s,S=Math.sin(T),w=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*S,f.y=e[b].y,f.z=e[b].x*w,o.push(f.x,f.y,f.z),h.x=y/t,h.y=b/(e.length-1),a.push(h.x,h.y);let p=l[3*b+0]*S,v=l[3*b+1],P=l[3*b+0]*w;c.push(p,v,P)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let S=T+y*e.length,w=S,b=S+e.length,p=S+e.length+1,v=S+1;r.push(w,b,v),r.push(p,v,b)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],x=[],M=[],m=[];for(let _=0;_<u;_++){let y=_*h-o;for(let T=0;T<c;T++){let S=T*f-r;x.push(S,-y,0),M.push(0,0,1),m.push(T/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let T=y+c*_,S=y+c*(_+1),w=y+1+c*(_+1),b=y+1+c*_;d.push(T,S,b),d.push(S,w,b)}this.setIndex(d),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Aa=class i extends Ht{constructor(e=new lo([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,x=h.holes;Kr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,_=x.length;m<_;m++){let y=x[m];Kr.isClockWise(y)===!0&&(x[m]=y.reverse())}let M=Kr.triangulateShape(d,x);for(let m=0,_=x.length;m<_;m++){let y=x[m];d=d.concat(y)}for(let m=0,_=d.length;m<_;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,_=M.length;m<_;m++){let y=M[m],T=y[0]+f,S=y[1]+f,w=y[2]+f;n.push(T,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ex(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Ex(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gp(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function gp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ax(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ds={clone:Mr,merge:En},Rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rx,this.fragmentShader=Cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uo=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},is=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ix(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Px(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-n;break;case sa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*n-t;break;case sa:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),M=x*x,m=M*x,_=-h*m+2*h*M-h*x,y=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,T=(-1-d)*m+(1.5+d)*M+.5*x,S=d*m-d*M;for(let w=0;w!==a;++w)r[w]=_*o[u+w]+y*o[c+w]+T*o[l+w]+S*o[f+w];return r}},Ra=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mc=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(s-t),M=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*x;return r}let h=a*2,d=e-1;for(let x=0;x!==a;++x){let M=o[c+x],m=o[l+x],_=d*h+x*2,y=f[_],T=f[_+1],S=e*h+x*2,w=u[S],b=u[S+1],p=Nx(n,t,y,w,s);r[x]=_m(p,M,T,b,m)}return r}};function _m(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=_m(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Lx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Qo(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Qo(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Qo(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let x=0;x!==n;++x){let M=t[f+x];if(M!==t[h+x]||M!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=rr;var ss=class extends kn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=sr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var rs=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};rs.prototype.ValueTypeName="number";var gc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Di=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends kn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=sr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};as.prototype.ValueTypeName="vector";var Ls=class{constructor(e="",t=-1,n=[],s=ou){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ux(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Ix(l);l=xp(l,1,u),c=xp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new rs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return as;case"color":return Ca;case"quaternion":return Di;case"bool":case"boolean":return ss;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ux(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dx(i.type);if(i.times===void 0){let n=[],s=[];Px(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Qo(i.settings)&&(t.settings={inTangents:Es(i.settings.inTangents,Float32Array),outTangents:Es(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ym=new xc,si=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ji[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,x=d!==0,M=0,m=new ReadableStream({start(_){y();function y(){f.read().then(({done:T,value:S})=>{if(T)_.close();else{M+=S.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:d});for(let b=0,p=u.length;b<p;b++){let v=u[b];v.onProgress&&v.onProgress(w)}_.enqueue(S),y()}},T=>{_.error(T)})}}});return new Response(m)}else throw new Eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{Ii.add(`file:${e}`,c);let u=ji[e];delete ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ji[e];if(u===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,fr=class extends si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Wr.get(o);f===void 0&&(f=[],Wr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=jr("img");function l(){u(),t&&t(this);let f=Wr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Ii.remove(`image:${e}`);let h=Wr.get(this)||[];for(let d=0;d<h.length;d++){let x=h[d];x.onError&&x.onError(f)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var dr=class extends si{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new fr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ho=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _h=new Ze,Mp=new V,bp=new V,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$r||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=new V,Vl=new Vt,Ci=new V,Ia=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gl,Vl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new V,Sp=new ge,wp=new ge,an=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,wp),t.subVectors(wp,Sp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ah=class extends fo{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends ho{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rh=class extends fo{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends ho{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mi=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends fo{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yh=new WeakMap,Da=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{yh.has(o)===!0?(s&&s(yh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),yh.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=-90,qr=1,po=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Xr,qr,e,t);s.layers=this.layers,this.add(s);let r=new an(Xr,qr,e,t);r.layers=this.layers,this.add(r);let o=new an(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new an(Xr,qr,e,t);a.layers=this.layers,this.add(a);let l=new an(Xr,qr,e,t);l.layers=this.layers,this.add(l);let c=new an(Xr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},_c=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ox.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ox(){this._document.hidden===!1&&this.reset()}var yc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Vt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},rf="\\[\\]\\.:\\/",Fx=new RegExp("["+rf+"]","g"),of="[^"+rf+"]",Bx="[^"+rf.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",of),zx=/(WCOD+)?/.source.replace("WCOD",Bx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),Vx=new RegExp("^"+kx+zx+Hx+Gx+"$"),Wx=["material","materials","bones","map"],Ih=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Ih;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case em:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ou:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Qp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===$p){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=sa,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=sa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Xx=new Float32Array(1),mo=class extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let f=0;f!==r;++f){let h=s[f],d=h.name,x=u[d];if(x!==void 0)++x.referenceCount,o[f]=x;else{if(x=o[f],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,d));continue}let M=t&&t._propertyBindings[f].binding.parsedPath;x=new yc(Rt.create(n,d,M),h.ValueTypeName,h.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,d),o[f]=x}a[f].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ra(new Float32Array(2),new Float32Array(2),1,Xx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ls.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ou),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new vc(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ls.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Tp=new Ze,cs=class{constructor(e,t,n=0,s=1/0){this.ray=new Li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(e,t=!0,n=[]){return Ph(e,this,n,t),n.sort(Ep),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ph(e[s],this,n,t);return n.sort(Ep),n}};function Ep(i,e){return i.distance-e.distance}function Ph(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ph(r[o],e,t,!0)}}var Lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function af(i,e,t,n){let s=qx(n);switch(t){case Wh:return i*e;case Ec:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Lc:return Math.max(i,8)*Math.max(e,8)/2;case Dc:case Uc:case Fc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oc:case qa:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case iu:case su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ya:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qx(i){switch(i){case zn:case zh:return{byteLength:1,components:1};case vo:case Hh:case cn:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case bi:case Sc:case $n:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,x)=>d.start-x.start);let h=0;for(let d=1;d<f.length;d++){let x=f[h],M=f[d];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let d=0,x=f.length;d<x;d++){let M=f[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n_=`#ifdef USE_AOMAP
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
#endif`,i_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s_=`#ifdef USE_BATCHING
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
#endif`,r_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y_=`#define PI 3.141592653589793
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
} // validated`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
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
#endif`,Y_=`uniform sampler2D dfgLUT;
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
}`,K_=`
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform float backgroundBlurriness;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Jx,alphahash_pars_fragment:$x,alphamap_fragment:jx,alphamap_pars_fragment:Qx,alphatest_fragment:e_,alphatest_pars_fragment:t_,aomap_fragment:n_,aomap_pars_fragment:i_,batching_pars_vertex:s_,batching_vertex:r_,begin_vertex:o_,beginnormal_vertex:a_,bsdfs:l_,iridescence_fragment:c_,bumpmap_pars_fragment:u_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:f_,clipping_planes_pars_vertex:d_,clipping_planes_vertex:p_,color_fragment:m_,color_pars_fragment:g_,color_pars_vertex:x_,color_vertex:__,common:y_,defaultnormal_vertex:v_,displacementmap_pars_vertex:M_,displacementmap_vertex:b_,emissivemap_fragment:S_,emissivemap_pars_fragment:w_,colorspace_fragment:T_,colorspace_pars_fragment:E_,envmap_fragment:A_,envmap_common_pars_fragment:R_,envmap_pars_fragment:C_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:H_,envmap_vertex:P_,fog_vertex:L_,fog_pars_vertex:N_,fog_fragment:D_,fog_pars_fragment:U_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:F_,lights_lambert_fragment:B_,lights_lambert_pars_fragment:k_,lights_pars_begin:z_,lights_toon_fragment:G_,lights_toon_pars_fragment:V_,lights_phong_fragment:W_,lights_phong_pars_fragment:X_,lights_physical_fragment:q_,lights_physical_pars_fragment:Y_,lights_fragment_begin:K_,lights_fragment_maps:Z_,lights_fragment_end:J_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:ly,morphcolor_vertex:cy,morphnormal_vertex:uy,morphtarget_pars_vertex:hy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:xy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ty,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Ry,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Ny,shadowmask_pars_fragment:Dy,skinbase_vertex:Uy,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:zy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Gy,transmission_fragment:Vy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:Ky,background_vert:Zy,background_frag:Jy,backgroundCube_vert:$y,backgroundCube_frag:jy,cube_vert:Qy,cube_frag:ev,depth_vert:tv,depth_frag:nv,distance_vert:iv,distance_frag:sv,equirect_vert:rv,equirect_frag:ov,linedashed_vert:av,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:uv,meshlambert_vert:hv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:vv,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Sv,points_frag:wv,shadow_vert:Tv,shadow_frag:Ev,sprite_vert:Av,sprite_frag:Rv},Ie={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Bi={basic:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:En([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:En([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new De(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:En([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:En([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:En([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:En([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:En([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:En([Ie.lights,Ie.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Bi.physical={uniforms:En([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var uu={r:0,b:0,g:0},Cv=new Ze,Gm=new nt;Gm.set(-1,0,0,0,1,0,0,0,1);function Iv(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let S=y.backgroundBlurriness>0;T=e.get(T,S)}return T}function x(y){let T=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,T){let S=d(T);S&&S.isCubeTexture?(c===void 0&&(c=new yt(new oo(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Mr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gm),c.material.toneMapped=ot.getTransfer(S.colorSpace)!==vt,(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new yt(new Zn(2,2),new Jt({name:"BackgroundMaterial",uniforms:Mr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ot.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(uu,sf(i)),t.buffers.color.setClear(uu.r,uu.g,uu.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:x,addToRenderList:M,dispose:_}}function Pv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(D,O,W,R,N){let H=!1,F=f(D,R,W,O);r!==F&&(r=F,c(r.object)),H=d(D,R,W,N),H&&x(D,R,W,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(D,O,W,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,O,W,R){let N=R.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let F=D.isInstancedMesh===!0?D.id:0,z=H[F];z===void 0&&(z={},H[F]=z);let X=z[W.id];X===void 0&&(X={},z[W.id]=X);let I=X[N];return I===void 0&&(I=h(l()),X[N]=I),I}function h(D){let O=[],W=[],R=[];for(let N=0;N<t;N++)O[N]=0,W[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,O,W,R){let N=r.attributes,H=O.attributes,F=0,z=W.getAttributes();for(let X in z)if(z[X].location>=0){let B=N[X],Y=H[X];if(Y===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),B===void 0||B.attribute!==Y||Y&&B.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function x(D,O,W,R){let N={},H=O.attributes,F=0,z=W.getAttributes();for(let X in z)if(z[X].location>=0){let B=H[X];B===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(B=D.instanceColor));let Y={};Y.attribute=B,B&&B.data&&(Y.data=B.data),N[X]=Y,F++}r.attributes=N,r.attributesNum=F,r.index=R}function M(){let D=r.newAttributes;for(let O=0,W=D.length;O<W;O++)D[O]=0}function m(D){_(D,0)}function _(D,O){let W=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;W[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),N[D]!==O&&(i.vertexAttribDivisor(D,O),N[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let W=0,R=O.length;W<R;W++)O[W]!==D[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function T(D,O,W,R,N,H,F){F===!0?i.vertexAttribIPointer(D,O,W,N,H):i.vertexAttribPointer(D,O,W,R,N,H)}function S(D,O,W,R){M();let N=R.attributes,H=W.getAttributes(),F=O.defaultAttributeValues;for(let z in H){let X=H[z];if(X.location>=0){let I=N[z];if(I===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let B=I.normalized,Y=I.itemSize,J=e.get(I);if(J===void 0)continue;let Z=J.buffer,ne=J.type,ue=J.bytesPerElement,be=ne===i.INT||ne===i.UNSIGNED_INT||I.gpuType===Sc;if(I.isInterleavedBufferAttribute){let xe=I.data,Ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,wt=I.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)_(X.location+_e,xe.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<X.locationSize;_e++)T(X.location+_e,Y/X.locationSize,ne,B,Ke*ue,(wt+Y/X.locationSize*_e)*ue,be)}else{if(I.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)_(X.location+xe,I.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xe=0;xe<X.locationSize;xe++)T(X.location+xe,Y/X.locationSize,ne,B,Y*ue,Y/X.locationSize*xe*ue,be)}}else if(F!==void 0){let B=F[z];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(X.location,B);break;case 3:i.vertexAttrib3fv(X.location,B);break;case 4:i.vertexAttrib4fv(X.location,B);break;default:i.vertexAttrib1fv(X.location,B)}}}}y()}function w(){P();for(let D in n){let O=n[D];for(let W in O){let R=O[W];for(let N in R){let H=R[N];for(let F in H)u(H[F].object),delete H[F];delete R[N]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let W in O){let R=O[W];for(let N in R){let H=R[N];for(let F in H)u(H[F].object),delete H[F];delete R[N]}}delete n[D.id]}function p(D){for(let O in n){let W=n[O];for(let R in W){let N=W[R];if(N[D.id]===void 0)continue;let H=N[D.id];for(let F in H)u(H[F].object),delete H[F];delete N[D.id]}}}function v(D){for(let O in n){let W=n[O],R=D.isInstancedMesh===!0?D.id:0,N=W[R];if(N!==void 0){for(let H in N){let F=N[H];for(let z in F)u(F[z].object),delete F[z];delete N[H]}delete W[R],Object.keys(W).length===0&&delete n[O]}}}function P(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function Lv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Nv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==oi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==zn&&p!==$n&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:b}}function Dv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let x=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,_=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,T=y*4,S=_.clippingState||null;l.value=S,S=u(x,h,T,d);for(let w=0;w!==T;++w)S[w]=t[w];_.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,x){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let _=d+M*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let T=0,S=d;T!==M;++T,S+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var $a=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oo(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:us});r.uniforms.tEquirect.value=t;let o=new yt(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=Wt),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vm=256,Uv=3,Ov=20,Vm=256,Wm=16,Fv=3,Bv=new V,kv=new De,So=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new po(1,10,null),this._boxMesh=new yt(new oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(kv));let m=new po(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=x,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,Qh(e))}_fromTexture(e,t){e.mapping===xr||e.mapping===_o?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mm(e,!1,!1),n=Math.log2(e)-Uv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xr||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=Hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Vm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Mm(i,e,t){return new $a(i,{minFilter:ri,generateMipmaps:e,type:cn,colorSpace:yn,depthBuffer:t})}function ja(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Dn,blending:us,depthTest:!1,depthWrite:!1})}function zv(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function Hv(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function Gv(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ov}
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
	`)}function bm(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sm(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===_r||d===Mc)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new $a(x.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,x=d===_r||d===Mc,M=d===xr||d===_o;if(x||M){let m=t.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new So(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return x&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new So(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===_r?h.mapping=xr:d===Mc&&(h.mapping=_o),h}function l(h){let d=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&d++;return d===x}function c(h){let d=h.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(x){let M=x.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(x){let M=x.index,m=x.attributes.position,_=0;if(m===void 0)return;let y=M!==null?M.array.length:m.array.length/3-1,T=m.count>=65535?ua:ca,S=new T(Math.ceil(y/3)*6,1),w=S.array;if(M!==null){let p=M.array;_=M.version;for(let v=0,P=0;v<y;v+=3){let L=p[v+0],D=p[v+1],O=p[v+2];w[P++]=L,w[P++]=D,w[P++]=D,w[P++]=O,w[P++]=O,w[P++]=L}}else{_=m.version;for(let p=0,v=0;p<y;p+=3){let P=p+0,L=p+1,D=p+2;w[v++]=P,w[v++]=L,w[v++]=L,w[v++]=D,w[v++]=D,w[v++]=P}}S.version=_;let b=r.get(x);b&&e.remove(b),r.set(x,S)}function h(x){let M=r.get(x);if(M){let m=x.index;m!==null&&M.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function qv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let M=0;for(let m=0;m<d;m++)M+=h[m];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let P=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),M===!0&&(T=3);let S=a.attributes.position.count*T,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*w*4*f),p=new aa(b,S,w,f);p.type=$n,p.needsUpdate=!0;let v=T*4;for(let L=0;L<f;L++){let D=m[L],O=_[L],W=y[L],R=S*w*4*L;for(let N=0;N<D.count;N++){let H=N*v;d===!0&&(s.fromBufferAttribute(D,N),b[R+H+0]=s.x,b[R+H+1]=s.y,b[R+H+2]=s.z,b[R+H+3]=0),x===!0&&(s.fromBufferAttribute(O,N),b[R+H+4]=s.x,b[R+H+5]=s.y,b[R+H+6]=s.z,b[R+H+7]=0),M===!0&&(s.fromBufferAttribute(W,N),b[R+H+8]=s.x,b[R+H+9]=s.y,b[R+H+10]=s.z,b[R+H+11]=W.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new ge(S,w)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Jv={[Fa]:"LINEAR_TONE_MAPPING",[Ba]:"REINHARD_TONE_MAPPING",[ka]:"CINEON_TONE_MAPPING",[za]:"ACES_FILMIC_TONE_MAPPING",[mr]:"AGX_TONE_MAPPING",[gr]:"NEUTRAL_TONE_MAPPING",[Ha]:"CUSTOM_TONE_MAPPING"};function $v(i,e,t,n,s,r){let o=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let f=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new yt(u,f),d=new Mi(-1,1,1,-1,0,1),x=null,M=null,m=!1,_,y=null,T=[],S=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let p=0;p<T.length;p++){let v=T[p];v.setSize&&v.setSize(w,b)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let b=o.width,p=o.height;T.length>0&&a===null&&(a=new jt(b,p,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(b,p,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(P=>P.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new ns(b,p),r===!0&&(c.format=fs,c.type=vr)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let P=0;P<T.length;P++){let L=T[P];L.setSize&&L.setSize(b,p),v&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Oi&&T.length===0)return!1;if(y=b,b!==null){let p=b.width,v=b.height;(o.width!==p||o.height!==v)&&this.setSize(p,v)}return S===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return S},this.end=function(w,b){w.toneMapping=_,m=!0;let p=o,v=a;for(let P=0;P<T.length;P++){let L=T[P];L.enabled!==!1&&(L.render(w,v,p,b),L.needsSwap!==!1&&(p=v,v=v===a?l:a))}if(x!==w.outputColorSpace||M!==w.toneMapping){x=w.outputColorSpace,M=w.toneMapping,f.defines={},ot.getTransfer(x)===vt&&(f.defines.SRGB_TRANSFER="");let P=Jv[M];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,w.setRenderTarget(y),w.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Xm=new ln,qm=new ns(1,1),Ym=new ga(1),Km=new aa,Zm=new tc,Jm=new ma,wm=[],Tm=[],Em=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);function wo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wm[s];if(r===void 0&&(r=new Float32Array(s),wm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function du(i,e){let t=Tm[e];t===void 0&&(t=new Int32Array(e),Tm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Rm.set(n),i.uniformMatrix2fv(this.addr,!1,Rm),hn(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Am.set(n),i.uniformMatrix3fv(this.addr,!1,Am),hn(t,n)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Em.set(n),i.uniformMatrix4fv(this.addr,!1,Em),hn(t,n)}}function rM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function cM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function pu(i){return i.version===0&&(i.compareFunction=Zh,i.needsUpdate=!0),i}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pu(qm):r=Xm,t.setTexture2D(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zm,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pu(Ym):r=Jm,t.setTextureCube(e||r,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Km,s)}function xM(i){switch(i){case 5126:return jv;case 35664:return Qv;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return uM;case 36295:return hM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function _M(i,e){i.uniform1fv(this.addr,e)}function yM(i,e){let t=wo(e,this.size,2);i.uniform2fv(this.addr,t)}function vM(i,e){let t=wo(e,this.size,3);i.uniform3fv(this.addr,t)}function MM(i,e){let t=wo(e,this.size,4);i.uniform4fv(this.addr,t)}function bM(i,e){let t=wo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function SM(i,e){let t=wo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wM(i,e){let t=wo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function TM(i,e){i.uniform1iv(this.addr,e)}function EM(i,e){i.uniform2iv(this.addr,e)}function AM(i,e){i.uniform3iv(this.addr,e)}function RM(i,e){i.uniform4iv(this.addr,e)}function CM(i,e){i.uniform1uiv(this.addr,e)}function IM(i,e){i.uniform2uiv(this.addr,e)}function PM(i,e){i.uniform3uiv(this.addr,e)}function LM(i,e){i.uniform4uiv(this.addr,e)}function NM(i,e,t){let n=this.cache,s=e.length,r=du(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pu(qm):o=Xm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function DM(i,e,t){let n=this.cache,s=e.length,r=du(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zm,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=du(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pu(Ym):o=Jm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function OM(i,e,t){let n=this.cache,s=e.length,r=du(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Km,r[o])}function FM(i){switch(i){case 5126:return _M;case 35664:return yM;case 35665:return vM;case 35666:return MM;case 35674:return bM;case 35675:return SM;case 35676:return wM;case 5124:case 35670:return TM;case 35667:case 35671:return EM;case 35668:case 35672:return AM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return IM;case 36295:return PM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return OM}}var uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function Cm(i,e){i.seq.push(e),i.map[e.id]=e}function BM(i,e,t){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),o=lf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cm(t,c===void 0?new uf(a,i,e):new hf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new ff(a),Cm(t,f)),t=f}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);BM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Im(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kM=37297,zM=0;function HM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pm=new nt;function GM(i){ot._getMatrix(Pm,ot.workingColorSpace,i);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HM(i.getShaderSource(e),a)}else return r}function VM(i,e){let t=GM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WM={[Fa]:"Linear",[Ba]:"Reinhard",[ka]:"Cineon",[za]:"ACESFilmic",[mr]:"AgX",[gr]:"Neutral",[Ha]:"Custom"};function XM(i,e){let t=WM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hu=new V;function qM(){ot.getLuminanceCoefficients(hu);let i=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function KM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ja(i){return i!==""}function Nm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(i){return i.replace(JM,$M)}function $M(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return df(t)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(i){return i.replace(jM,QM)}function QM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Om(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var eb={[Oa]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function tb(i){return eb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nb={[_o]:"ENVMAP_MODE_REFRACTION"};function ib(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sb={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function rb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sb[i.combine]||"ENVMAP_BLENDING_NONE"}function ob(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ib(t),f=rb(t),h=YM(t),d=KM(r),x=s.createProgram(),M,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(M=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?it.tonemapping_pars_fragment:"",t.toneMapping!==Oi?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,VM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=df(o),o=Nm(o,t),o=Dm(o,t),a=df(a),a=Nm(a,t),a=Dm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+M+o,T=_+m+a,S=Im(s,s.VERTEX_SHADER,y),w=Im(s,s.FRAGMENT_SHADER,T);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(w)||"",R=D.trim(),N=O.trim(),H=W.trim(),F=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let X=Lm(s,S,"vertex"),I=Lm(s,w,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+R+`
`+X+`
`+I)}else R!==""?qe("WebGLProgram: Program Info Log:",R):(N===""||H==="")&&(z=!1);z&&(L.diagnostics={runnable:F,programLog:R,vertexShader:{log:N,prefix:M},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(w),p=new bo(s,x),v=ZM(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,kM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var ab=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mf(e),t.set(e,n)),n}},mf=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};function lb(i){return i===Ns||i===qa||i===Ya}function cb(i,e,t,n,s,r){let o=new to,a=new pf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,v,P,L,D,O){let W=L.fog,R=D.geometry,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?L.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=e.get(p.envMap||N,H),z=h[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let I=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,B=I!==void 0?I.length:0,Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let J,Z,ne,ue;if(z){let C=Bi[z];J=C.vertexShader,Z=C.fragmentShader}else{J=p.vertexShader,Z=p.fragmentShader;let C=a.getVertexShaderStage(p),k=a.getFragmentShaderStage(p);a.update(p,C,k),ne=C.id,ue=k.id}let be=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ke=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,_e=!!p.map,Ce=!!p.matcap,je=!!F,He=je&&F.isPMREMTexture===!0,gt=!!p.aoMap,Pt=!!p.lightMap,Tt=!!p.bumpMap&&p.wireframe===!1,St=!!p.normalMap,ti=!!p.displacementMap,kt=!!p.emissiveMap,fn=!!p.metalnessMap,dn=!!p.roughnessMap,on=p.anisotropy>0,K=p.clearcoat>0,On=p.diffuseRoughness>0,Lt=p.dispersion>0,At=p.retroreflectivity>0,Ee=p.iridescence>0,Xt=p.sheen>0,$e=p.transmission>0,Qe=on&&!!p.anisotropyMap,U=K&&!!p.clearcoatMap,E=K&&!!p.clearcoatNormalMap,$=K&&!!p.clearcoatRoughnessMap,pe=On&&!!p.diffuseRoughnessMap,le=Ee&&!!p.iridescenceMap,ye=Ee&&!!p.iridescenceThicknessMap,Te=Xt&&!!p.sheenColorMap,oe=Xt&&!!p.sheenRoughnessMap,ae=!!p.specularMap,Se=!!p.specularColorMap,G=!!p.specularIntensityMap,ce=$e&&!!p.transmissionMap,ie=$e&&!!p.thicknessMap,we=!!p.gradientMap,de=!!p.alphaMap,fe=p.alphaTest>0,Oe=!!p.alphaHash,at=!!p.extensions,me=Oi;p.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ye=He?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,rt={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:J,fragmentShader:Z,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&D.instanceColor!==null,instancingMorph:Ke&&D.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:_e,matcap:Ce,envMap:je,envMapMode:je&&F.mapping,envMapPMREM:He,envMapMaxLod:He?Ye.length-1:null,envMapSize:He?Ye[0].width:null,aoMap:gt,lightMap:Pt,bumpMap:Tt,normalMap:St,displacementMap:ti,emissiveMap:kt,normalMapObjectSpace:St&&p.normalMapType===nm,normalMapTangentSpace:St&&p.normalMapType===au,packedNormalMap:St&&p.normalMapType===au&&lb(p.normalMap.format),metalnessMap:fn,roughnessMap:dn,anisotropy:on,anisotropyMap:Qe,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:On,diffuseRoughnessMap:pe,dispersion:Lt,retroreflection:At,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Xt,sheenColorMap:Te,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Se,specularIntensityMap:G,transmission:$e,transmissionMap:ce,thicknessMap:ie,gradientMap:we,opaque:p.transparent===!1&&p.blending===xo&&p.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Oe,combine:p.combine,mapUv:_e&&d(p.map.channel),aoMapUv:gt&&d(p.aoMap.channel),lightMapUv:Pt&&d(p.lightMap.channel),bumpMapUv:Tt&&d(p.bumpMap.channel),normalMapUv:St&&d(p.normalMap.channel),displacementMapUv:ti&&d(p.displacementMap.channel),emissiveMapUv:kt&&d(p.emissiveMap.channel),metalnessMapUv:fn&&d(p.metalnessMap.channel),roughnessMapUv:dn&&d(p.roughnessMap.channel),anisotropyMapUv:Qe&&d(p.anisotropyMap.channel),clearcoatMapUv:U&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(p.sheenRoughnessMap.channel),specularMapUv:ae&&d(p.specularMap.channel),specularColorMapUv:Se&&d(p.specularColorMap.channel),specularIntensityMapUv:G&&d(p.specularIntensityMap.channel),transmissionMapUv:ce&&d(p.transmissionMap.channel),thicknessMapUv:ie&&d(p.thicknessMap.channel),alphaMapUv:de&&d(p.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(St||on),vertexNormals:!!R.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(_e||de),fog:!!W,useFog:p.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||R.attributes.normal===void 0&&St===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:O.filter(C=>C.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:_e&&p.map.isVideoTexture===!0&&ot.getTransfer(p.map.colorSpace)===vt,decodeVideoTextureEmissive:kt&&p.emissiveMap.isVideoTexture===!0&&ot.getTransfer(p.emissiveMap.colorSpace)===vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rn,flipSided:p.side===Dn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:at&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&p.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function M(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)v.push(P),v.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(v,p),_(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function _(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let v=h[p.type],P;if(v){let L=Bi[v];P=ds.clone(L.uniforms)}else P=p.uniforms;return P}function T(p,v){let P=u.get(v);return P!==void 0?++P.usedTimes:(P=new ob(i,v,p,s),c.push(P),u.set(v,P)),P}function S(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function ub(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,x,M,m,_){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:x,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:_},i[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=x,y.materialVariant=o(h),y.groupOrder=M,y.renderOrder=h.renderOrder,y.z=m,y.group=_),e++,y}function l(h,d,x,M,m,_,y){y.reversedDepth===!0&&(m=-m);let T=a(h,d,x,M,m,_);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(h,d,x,M,m,_){let y=a(h,d,x,M,m,_);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||hb),n.length>1&&n.sort(d||Fm),s.length>1&&s.sort(d||Fm)}function f(){for(let h=e,d=i.length;h<d;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function fb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bm,i.set(n,[o])):s>=r.length?(o=new Bm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new De};break;case"SpotLight":t={position:new V,direction:new V,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function pb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mb=0;function gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xb(i){let e=new db,t=pb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Ze,o=new Ze;function a(c){let u=0,f=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,x=0,M=0,m=0,_=0,y=0,T=0,S=0,w=0,b=0,p=0,v=0,P=0,L=0;c.sort(gb);for(let O=0,W=c.length;O<W;O++){let R=c[O],N=R.color,H=R.intensity,F=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ns?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*H,f+=N.g*H,h+=N.b*H;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],H);L++}else if(R.isSunLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let I=R.shadow,B=t.get(R);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[x]=B,n.sunShadowMap[x]=z;let Y=I.getViewportCount();for(let J=0;J<Y;J++)n.sunShadowMatrix[M+J]=I.getMatrix(J),n.sunShadowCascade[M+J]=I._cascadeData[J];M+=Y,x++}n.sun[d]=X,d++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let I=R.shadow,B=t.get(R);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(N).multiplyScalar(H),X.distance=F,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[y]=X;let I=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,I.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[y]=I.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=z,p++}y++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(N).multiplyScalar(H),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=X,T++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let I=R.shadow,B=t.get(R);B.shadowIntensity=I.intensity,B.shadowBias=I.bias,B.shadowNormalBias=I.normalBias,B.shadowRadius=I.radius,B.shadowMapSize=I.mapSize,B.shadowCameraNear=I.camera.near,B.shadowCameraFar=I.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=R.shadow.matrix,b++}n.point[_]=X,_++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(H),X.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[S]=X,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==_||D.spotLength!==y||D.rectAreaLength!==T||D.hemiLength!==S||D.numSunShadows!==x||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==p||D.numSpotMaps!==v||D.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=_,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,D.sunLength=d,D.directionalLength=m,D.pointLength=_,D.spotLength=y,D.rectAreaLength=T,D.hemiLength=S,D.numSunShadows=x,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=p,D.numSpotMaps=v,D.numLightProbes=L,n.version=mb++)}function l(c,u){let f=0,h=0,d=0,x=0,M=0,m=0,_=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),f++}else if(S.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),h++}else if(S.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),x++}else if(S.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function km(i){let e=new xb(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _b(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new km(i),e.set(s,[a])):r>=o.length?(a=new km(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`,Mb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],bb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],zm=new Ze,Za=new V,cf=new V;function Sb(i,e,t){let n=new Ps,s=new ge,r=new ge,o=new ct,a=new hc,l=new fc,c={},u=t.maxTextureSize,f={[Ui]:Dn,[Dn]:Ui,[rn]:rn},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:yb,fragmentShader:vb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new yt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let _=this.type;this.render=function(b,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Cp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let P=i.getRenderTarget(),L=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=_!==this.type;W&&p.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=b.length;R<N;R++){let H=b[R],F=H.shadow;if(F===void 0){qe("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||W===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===go){if(H.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new jt(s.x,s.y,{format:Ns,type:cn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new ns(s.x,s.y,$n),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=es,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$t,F.map.depthTexture.magFilter=$t}else H.isPointLight?(F.map=new $a(s.x),F.map.depthTexture=new ga(s.x,bi)):(F.map=new jt(s.x,s.y),F.map.depthTexture=new ns(s.x,s.y,bi)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=es,this.type===Oa?(F.map.depthTexture.compareFunction=X?Kh:Yh,F.map.depthTexture.minFilter=Wt,F.map.depthTexture.magFilter=Wt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$t,F.map.depthTexture.magFilter=$t);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let I=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,v);let B=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let Y=0;Y<I;Y++){let J=F.getCamera(Y);if(H.isPointLight){let Z=F.camera,ne=F.matrix,ue=H.distance||Z.far;ue!==Z.far&&(Z.far=ue,Z.updateProjectionMatrix()),Za.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Za),cf.copy(Z.position),cf.add(Mb[Y]),Z.up.copy(bb[Y]),Z.lookAt(cf),Z.updateMatrixWorld(),ne.makeTranslation(-Za.x,-Za.y,-Za.z),zm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(zm,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(Y);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=F.getFrustum(Y),S(p,v,J,H,B,this.type)}F.isPointLightShadow!==!0&&this.type===go&&y(F,v),F.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(P,L,D)};function y(b,p){let v=e.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new jt(s.x,s.y,{format:Ns,type:cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,v,h,M,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,v,d,M,null)}function T(b,p,v,P){let L=null,D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)L=D;else if(L=v.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=L.uuid,W=p.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let N=R[W];N===void 0&&(N=L.clone(),R[W]=N,p.addEventListener("dispose",w)),L=N}if(L.visible=p.visible,L.wireframe=p.wireframe,P===go?L.side=p.shadowSide!==null?p.shadowSide:p.side:L.side=p.shadowSide!==null?p.shadowSide:f[p.side],L.alphaMap=p.alphaMap,L.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,L.map=p.map,L.clipShadows=p.clipShadows,L.clippingPlanes=p.clippingPlanes,L.clipIntersection=p.clipIntersection,L.displacementMap=p.displacementMap,L.displacementScale=p.displacementScale,L.displacementBias=p.displacementBias,L.wireframeLinewidth=p.wireframeLinewidth,L.linewidth=p.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=i.properties.get(L);O.light=v}return L}function S(b,p,v,P,L,D){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===go)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let R=e.update(b),N=b.material;if(Array.isArray(N)){let H=R.groups;for(let F=0,z=H.length;F<z;F++){let X=H[F],I=N[X.materialIndex];if(I&&I.visible){let B=T(b,I,P,D);b.onBeforeShadow(i,b,p,v,R,B,X),i.renderBufferDirect(v,null,R,B,b,X),b.onAfterShadow(i,b,p,v,R,B,X)}}}else if(N.visible){let H=T(b,N,P,D);b.onBeforeShadow(i,b,p,v,R,H,null),i.renderBufferDirect(v,null,R,H,b,null),b.onAfterShadow(i,b,p,v,R,H,null)}}let W=b.children;for(let R=0,N=W.length;R<N;R++)S(W[R],p,v,P,L,D)}function w(b){b.target.removeEventListener("dispose",w);for(let v in c){let P=c[v],L=b.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function wb(i,e){function t(){let G=!1,ce=new ct,ie=null,we=new ct(0,0,0,0);return{setMask:function(de){ie!==de&&!G&&(i.colorMask(de,de,de,de),ie=de)},setLocked:function(de){G=de},setClear:function(de,fe,Oe,at,me){me===!0&&(de*=at,fe*=at,Oe*=at),ce.set(de,fe,Oe,at),we.equals(ce)===!1&&(i.clearColor(de,fe,Oe,at),we.copy(ce))},reset:function(){G=!1,ie=null,we.set(-1,0,0,0)}}}function n(){let G=!1,ce=!1,ie=null,we=null,de=null;return{setReversed:function(fe){if(ce!==fe){let Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ce=fe;let at=de;de=null,this.setClear(at)}},getReversed:function(){return ce},setTest:function(fe){fe?xe(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(fe){ie!==fe&&!G&&(i.depthMask(fe),ie=fe)},setFunc:function(fe){if(ce&&(fe=fm[fe]),we!==fe){switch(fe){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=fe}},setLocked:function(fe){G=fe},setClear:function(fe){de!==fe&&(de=fe,ce&&(fe=1-fe),i.clearDepth(fe))},reset:function(){G=!1,ie=null,we=null,de=null,ce=!1}}}function s(){let G=!1,ce=null,ie=null,we=null,de=null,fe=null,Oe=null,at=null,me=null;return{setTest:function(Ye){G||(Ye?xe(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!G&&(i.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,rt,C){(ie!==Ye||we!==rt||de!==C)&&(i.stencilFunc(Ye,rt,C),ie=Ye,we=rt,de=C)},setOp:function(Ye,rt,C){(fe!==Ye||Oe!==rt||at!==C)&&(i.stencilOp(Ye,rt,C),fe=Ye,Oe=rt,at=C)},setLocked:function(Ye){G=Ye},setClear:function(Ye){me!==Ye&&(i.clearStencil(Ye),me=Ye)},reset:function(){G=!1,ce=null,ie=null,we=null,de=null,fe=null,Oe=null,at=null,me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,x=[],M=null,m=!1,_=null,y=null,T=null,S=null,w=null,b=null,p=null,v=new De(0,0,0),P=0,L=!1,D=null,O=null,W=null,R=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=z>=2);let I=null,B={},Y=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),Z=new ct().fromArray(Y),ne=new ct().fromArray(J);function ue(G,ce,ie,we){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(G,fe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ie;Oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ce+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let be={};be[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Zr),Tt(!1),St(Nh),xe(i.CULL_FACE),gt(us);function xe(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ke(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function wt(G,ce){return h[G]!==ce?(i.bindFramebuffer(G,ce),h[G]=ce,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function _e(G,ce){let ie=x,we=!1;if(G){ie=d.get(ce),ie===void 0&&(ie=[],d.set(ce,ie));let de=G.textures;if(ie.length!==de.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Oe=de.length;fe<Oe;fe++)ie[fe]=i.COLOR_ATTACHMENT0+fe;ie.length=de.length,we=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,we=!0);we&&i.drawBuffers(ie)}function Ce(G){return M!==G?(i.useProgram(G),M=G,!0):!1}let je={[pr]:i.FUNC_ADD,[Pp]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};je[Np]=i.MIN,je[Dp]=i.MAX;let He={[Up]:i.ZERO,[Op]:i.ONE,[Fp]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Gp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(G,ce,ie,we,de,fe,Oe,at,me,Ye){if(G===us){m===!0&&(Ke(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),G!==Ip){if(G!==_||Ye!==L){if((y!==pr||w!==pr)&&(i.blendEquation(i.FUNC_ADD),y=pr,w=pr),Ye)switch(G){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",G);break}else switch(G){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",G);break}T=null,S=null,b=null,p=null,v.set(0,0,0),P=0,_=G,L=Ye}return}de=de||ce,fe=fe||ie,Oe=Oe||we,(ce!==y||de!==w)&&(i.blendEquationSeparate(je[ce],je[de]),y=ce,w=de),(ie!==T||we!==S||fe!==b||Oe!==p)&&(i.blendFuncSeparate(He[ie],He[we],He[fe],He[Oe]),T=ie,S=we,b=fe,p=Oe),(at.equals(v)===!1||me!==P)&&(i.blendColor(at.r,at.g,at.b,me),v.copy(at),P=me),_=G,L=!1}function Pt(G,ce){G.side===rn?Ke(i.CULL_FACE):xe(i.CULL_FACE);let ie=G.side===Dn;ce&&(ie=!ie),Tt(ie),G.blending===xo&&G.transparent===!1?gt(us):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let we=G.stencilWrite;a.setTest(we),we&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),kt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(G){D!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),D=G)}function St(G){G!==Ap?(xe(i.CULL_FACE),G!==O&&(G===Nh?i.cullFace(i.BACK):G===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),O=G}function ti(G){G!==W&&(F&&i.lineWidth(G),W=G)}function kt(G,ce,ie){G?(xe(i.POLYGON_OFFSET_FILL),(R!==ce||N!==ie)&&(R=ce,N=ie,o.getReversed()&&(ce=-ce,ie=-ie),i.polygonOffset(ce,ie))):Ke(i.POLYGON_OFFSET_FILL)}function fn(G){G?xe(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function dn(G){G===void 0&&(G=i.TEXTURE0+H-1),I!==G&&(i.activeTexture(G),I=G)}function on(G,ce,ie){ie===void 0&&(I===null?ie=i.TEXTURE0+H-1:ie=I);let we=B[ie];we===void 0&&(we={type:void 0,texture:void 0},B[ie]=we),(we.type!==G||we.texture!==ce)&&(I!==ie&&(i.activeTexture(ie),I=ie),i.bindTexture(G,ce||be[G]),we.type=G,we.texture=ce)}function K(){let G=B[I];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function At(){try{i.texSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Qe(){try{i.texStorage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function U(){try{i.texStorage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function E(){try{i.texImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function $(){try{i.texImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function pe(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function le(G,ce){f[G]!==ce&&(i.pixelStorei(G,ce),f[G]=ce)}function ye(G){Z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function Te(G){ne.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ne.copy(G))}function oe(G,ce){let ie=c.get(ce);ie===void 0&&(ie=new WeakMap,c.set(ce,ie));let we=ie.get(G);we===void 0&&(we=i.getUniformBlockIndex(ce,G.name),i.uniformBlockBinding(ce,we,we),ie.set(G,we))}function ae(G,ce,ie){let de=c.get(ce).get(G);l[de]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ie),l[de]=ie)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},I=null,B={},h={},l={},d=new WeakMap,x=[],M=null,m=!1,_=null,y=null,T=null,S=null,w=null,b=null,p=null,v=new De(0,0,0),P=0,L=!1,D=null,O=null,W=null,R=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ke,bindFramebuffer:wt,drawBuffers:_e,useProgram:Ce,setBlending:gt,setMaterial:Pt,setFlipSided:Tt,setCullFace:St,setLineWidth:ti,setPolygonOffset:kt,setScissorTest:fn,activeTexture:dn,bindTexture:on,unbindTexture:K,compressedTexImage2D:On,compressedTexImage3D:Lt,texImage2D:E,texImage3D:$,pixelStorei:le,getParameter:pe,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:Qe,texStorage3D:U,texSubImage2D:At,texSubImage3D:Ee,compressedTexSubImage2D:Xt,compressedTexSubImage3D:$e,scissor:ye,viewport:Te,reset:Se}}function Tb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,f=new Set,h,d=new WeakMap,x=new Set,M=new FinalizationRegistry(U=>x.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,E){return m?new OffscreenCanvas(U,E):jr("canvas")}function y(U,E,$){let pe=1,le=Qe(U);if((le.width>$||le.height>$)&&(pe=$/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ye=Math.floor(pe*le.width),Te=Math.floor(pe*le.height);h===void 0&&(h=_(ye,Te));let oe=E?_(ye,Te):h;return oe.width=ye,oe.height=Te,oe.getContext("2d").drawImage(U,0,0,ye,Te),qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+Te+")."),oe}else return"data"in U&&qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function T(U){return U.generateMipmaps}function S(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,E,$,pe,le,ye=!1){if(U!==null){if(i[U]!==void 0)return i[U];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Te;pe&&(Te=e.get("EXT_texture_norm16"),Te||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=E;if(E===i.RED&&($===i.FLOAT&&(oe=i.R32F),$===i.HALF_FLOAT&&(oe=i.R16F),$===i.UNSIGNED_BYTE&&(oe=i.R8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.R16_EXT),$===i.SHORT&&Te&&(oe=Te.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.R8UI),$===i.UNSIGNED_SHORT&&(oe=i.R16UI),$===i.UNSIGNED_INT&&(oe=i.R32UI),$===i.BYTE&&(oe=i.R8I),$===i.SHORT&&(oe=i.R16I),$===i.INT&&(oe=i.R32I)),E===i.RG&&($===i.FLOAT&&(oe=i.RG32F),$===i.HALF_FLOAT&&(oe=i.RG16F),$===i.UNSIGNED_BYTE&&(oe=i.RG8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.RG16_EXT),$===i.SHORT&&Te&&(oe=Te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RG8UI),$===i.UNSIGNED_SHORT&&(oe=i.RG16UI),$===i.UNSIGNED_INT&&(oe=i.RG32UI),$===i.BYTE&&(oe=i.RG8I),$===i.SHORT&&(oe=i.RG16I),$===i.INT&&(oe=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),$===i.UNSIGNED_INT&&(oe=i.RGB32UI),$===i.BYTE&&(oe=i.RGB8I),$===i.SHORT&&(oe=i.RGB16I),$===i.INT&&(oe=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),$===i.UNSIGNED_INT&&(oe=i.RGBA32UI),$===i.BYTE&&(oe=i.RGBA8I),$===i.SHORT&&(oe=i.RGBA16I),$===i.INT&&(oe=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGB16_EXT),$===i.SHORT&&Te&&(oe=Te.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),E===i.RGBA){let ae=ye?ra:ot.getTransfer(le);$===i.FLOAT&&(oe=i.RGBA32F),$===i.HALF_FLOAT&&(oe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(oe=ae===vt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGBA16_EXT),$===i.SHORT&&Te&&(oe=Te.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function p(U,E){let $;return U?E===null||E===bi||E===vr?$=i.DEPTH24_STENCIL8:E===$n?$=i.DEPTH32F_STENCIL8:E===vo&&($=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===vr?$=i.DEPTH_COMPONENT24:E===$n?$=i.DEPTH_COMPONENT32F:E===vo&&($=i.DEPTH_COMPONENT16),$}function v(U,E){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==$t&&U.minFilter!==Wt?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function P(U){let E=new WeakRef(U);n.get(U).__ref=E,x.add(E),M.register(U,E,E)}function L(U){let E=n.get(U).__ref;E!==void 0&&(x.delete(E),M.unregister(E))}function D(U){W(U.target)}function O(U){R(U.target)}function W(U){U.removeEventListener("dispose",D),L(U),H(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function R(U){U.removeEventListener("dispose",O),L(U),z(U)}function N(){for(let U of x){let E=U.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):W(E))}x.clear(),f.clear()}function H(U){let E=n.get(U);if(E.__webglInit===void 0)return;let $=U.source,pe=d.get($);if(pe){let le=pe[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&F(U),Object.keys(pe).length===0&&d.delete($)}n.remove(U)}function F(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let $=U.source,pe=d.get($);delete pe[E.__cacheKey],o.memory.textures--}function z(U){let E=n.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=U.depthTexture;if($&&$.renderTarget===U&&W($),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let ye=0;ye<E.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(E.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pe=U.textures;for(let le=0,ye=pe.length;le<ye;le++){let Te=n.get(pe[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(U)}let X=0;function I(){X=0}function B(){return X}function Y(U){X=U}function J(){let U=X;return U>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,U}function Z(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function ne(U,E){let $=n.get(U);if(U.isVideoTexture&&Xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let pe=U.image;if(pe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt($,U,E);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function ue(U,E){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Pt($,U,E);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function be(U,E){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Pt($,U,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function xe(U,E){let $=n.get(U);if(U.version>0&&$.__version!==U.version){Tt($,U,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let Ke={[Pi]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},wt={[$t]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},_e={[sm]:i.NEVER,[Zh]:i.ALWAYS,[rm]:i.LESS,[Yh]:i.LEQUAL,[om]:i.EQUAL,[Kh]:i.GEQUAL,[am]:i.GREATER,[lm]:i.NOTEQUAL};function Ce(U,E){if(E.type===$n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Wt||E.magFilter===yo||E.magFilter===yr||E.magFilter===ri||E.minFilter===Wt||E.minFilter===yo||E.minFilter===yr||E.minFilter===ri)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Ke[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ke[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ke[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,wt[E.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,wt[E.minFilter]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$t||E.minFilter!==yr&&E.minFilter!==ri||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function je(U,E){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",D),P(E));let pe=E.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let ye=Z(E);if(ye!==U.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[ye].usedTimes++;let Te=le[U.__cacheKey];Te!==void 0&&(le[U.__cacheKey].usedTimes--,Te.usedTimes===0&&F(E)),U.__cacheKey=ye,U.__webglTexture=le[ye].texture}return $}function He(U,E,$){return Math.floor(Math.floor(U/$)/E)}function gt(U,E,$,pe){let ye=U.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,pe,E.data);else{ye.sort((G,ce)=>G.start-ce.start);let Te=0;for(let G=1;G<ye.length;G++){let ce=ye[Te],ie=ye[G],we=ce.start+ce.count,de=He(ie.start,E.width,4),fe=He(ce.start,E.width,4);ie.start<=we+1&&de===fe&&He(ie.start+ie.count-1,E.width,4)===de?ce.count=Math.max(ce.count,ie.start+ie.count-ce.start):(++Te,ye[Te]=ie)}ye.length=Te+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,ce=ye.length;G<ce;G++){let ie=ye[G],we=Math.floor(ie.start/4),de=Math.ceil(ie.count/4),fe=we%E.width,Oe=Math.floor(we/E.width),at=de,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Oe,at,me,$,pe,E.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Pt(U,E,$){let pe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=i.TEXTURE_3D);let le=je(U,E),ye=E.source;t.bindTexture(pe,U.__webglTexture,i.TEXTURE0+$);let Te=n.get(ye);if(ye.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let me=ot.getPrimaries(ot.workingColorSpace),Ye=E.colorSpace===Si?null:ot.getPrimaries(E.colorSpace),rt=E.colorSpace===Si||me===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=y(E.image,!1,s.maxTextureSize);ae=$e(E,ae);let Se=r.convert(E.format,E.colorSpace),G=r.convert(E.type),ce=b(E.internalFormat,Se,G,E.normalized,E.colorSpace,E.isVideoTexture);Ce(pe,E);let ie,we=E.mipmaps,de=E.isVideoTexture!==!0,fe=Te.__version===void 0||le===!0,Oe=ye.dataReady,at=v(E,ae);if(E.isDepthTexture)ce=p(E.format===fs,E.type),fe&&(de?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,G,null));else if(E.isDataTexture)if(we.length>0){de&&fe&&t.texStorage2D(i.TEXTURE_2D,at,ce,we[0].width,we[0].height);for(let me=0,Ye=we.length;me<Ye;me++)ie=we[me],de?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Se,G,ie.data):t.texImage2D(i.TEXTURE_2D,me,ce,ie.width,ie.height,0,Se,G,ie.data);E.generateMipmaps=!1}else de?(fe&&t.texStorage2D(i.TEXTURE_2D,at,ce,ae.width,ae.height),Oe&&gt(E,ae,Se,G)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,G,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ce,we[0].width,we[0].height,ae.depth);for(let me=0,Ye=we.length;me<Ye;me++)if(ie=we[me],E.format!==oi)if(Se!==null)if(de){if(Oe)if(E.layerUpdates.size>0){let rt=af(ie.width,ie.height,E.format,E.type);for(let C of E.layerUpdates){let k=ie.data.subarray(C*rt/ie.data.BYTES_PER_ELEMENT,(C+1)*rt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,C,ie.width,ie.height,1,Se,k)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Se,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ce,ie.width,ie.height,ae.depth,0,ie.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,ae.depth,Se,G,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ce,ie.width,ie.height,ae.depth,0,Se,G,ie.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&fe&&t.texStorage2D(i.TEXTURE_2D,at,ce,we[0].width,we[0].height);for(let me=0,Ye=we.length;me<Ye;me++)ie=we[me],E.format!==oi?Se!==null?de?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Se,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ce,ie.width,ie.height,0,ie.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Se,G,ie.data):t.texImage2D(i.TEXTURE_2D,me,ce,ie.width,ie.height,0,Se,G,ie.data)}else if(E.isDataArrayTexture)if(de){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ce,ae.width,ae.height,ae.depth),Oe)if(E.layerUpdates.size>0){let me=af(ae.width,ae.height,E.format,E.type);for(let Ye of E.layerUpdates){let rt=ae.data.subarray(Ye*me/ae.data.BYTES_PER_ELEMENT,(Ye+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,ae.width,ae.height,1,Se,G,rt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,G,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Se,G,ae.data);else if(E.isData3DTexture)de?(fe&&t.texStorage3D(i.TEXTURE_3D,at,ce,ae.width,ae.height,ae.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,G,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Se,G,ae.data);else if(E.isFramebufferTexture){if(fe)if(de)t.texStorage2D(i.TEXTURE_2D,at,ce,ae.width,ae.height);else{let me=ae.width,Ye=ae.height;for(let rt=0;rt<at;rt++)t.texImage2D(i.TEXTURE_2D,rt,ce,me,Ye,0,Se,G,null),me>>=1,Ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),f.add(E),me.onpaint=Ye=>{let rt=Ye.changedElements;for(let C of f)rt.includes(C.image)&&(C.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let rt=i.RGBA,C=i.RGBA,k=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,C,k,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(de&&fe){let me=Qe(we[0]);t.texStorage2D(i.TEXTURE_2D,at,ce,me.width,me.height)}for(let me=0,Ye=we.length;me<Ye;me++)ie=we[me],de?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se,G,ie):t.texImage2D(i.TEXTURE_2D,me,ce,Se,G,ie);E.generateMipmaps=!1}else if(de){if(fe){let me=Qe(ae);t.texStorage2D(i.TEXTURE_2D,at,ce,me.width,me.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,G,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,Se,G,ae);T(E)&&E.mipmapsAutoUpdate===!0&&S(pe),Te.__version=ye.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Tt(U,E,$){if(E.image.length!==6)return;let pe=je(U,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let ye=n.get(le);if(le.version!==ye.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let Te=ot.getPrimaries(ot.workingColorSpace),oe=E.colorSpace===Si?null:ot.getPrimaries(E.colorSpace),ae=E.colorSpace===Si||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,ce=[];for(let C=0;C<6;C++)!Se&&!G?ce[C]=y(E.image[C],!0,s.maxCubemapSize):ce[C]=G?E.image[C].image:E.image[C],ce[C]=$e(E,ce[C]);let ie=ce[0],we=r.convert(E.format,E.colorSpace),de=r.convert(E.type),fe=b(E.internalFormat,we,de,E.normalized,E.colorSpace),Oe=E.isVideoTexture!==!0,at=ye.__version===void 0||pe===!0,me=le.dataReady,Ye=v(E,ie);Ce(i.TEXTURE_CUBE_MAP,E);let rt;if(E.isDepthTexture){if(fe=p(E.format===fs,E.type),at)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,ie.width,ie.height);else for(let C=0;C<6;C++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,fe,ie.width,ie.height,0,we,de,null)}else if(Se){Oe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,fe,ie.width,ie.height);for(let C=0;C<6;C++){rt=ce[C].mipmaps;for(let k=0;k<rt.length;k++){let re=rt[k];E.format!==oi?we!==null?Oe?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k,fe,re.width,re.height,0,re.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k,0,0,re.width,re.height,we,de,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k,fe,re.width,re.height,0,we,de,re.data)}}}else{if(rt=E.mipmaps,Oe&&at){rt.length>0&&Ye++;let C=Qe(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,fe,C.width,C.height)}for(let C=0;C<6;C++)if(G){Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,ce[C].width,ce[C].height,we,de,ce[C].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,fe,ce[C].width,ce[C].height,0,we,de,ce[C].data);for(let k=0;k<rt.length;k++){let ee=rt[k].image[C].image;Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k+1,0,0,ee.width,ee.height,we,de,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k+1,fe,ee.width,ee.height,0,we,de,ee.data)}}else{Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,we,de,ce[C]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,fe,we,de,ce[C]);for(let k=0;k<rt.length;k++){let re=rt[k];Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k+1,0,0,we,de,re.image[C]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k+1,fe,we,de,re.image[C])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ye.__version=le.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function St(U,E,$,pe,le,ye){let Te=r.convert($.format,$.colorSpace),oe=r.convert($.type),ae=b($.internalFormat,Te,oe,$.normalized,$.colorSpace),Se=n.get(E),G=n.get($);if(G.__renderTarget=E,!Se.__hasExternalTextures){let ce=Math.max(1,E.width>>ye),ie=Math.max(1,E.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,ae,ce,ie,E.depth,0,Te,oe,null):t.texImage2D(le,ye,ae,ce,ie,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,G.__webglTexture,0,At(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,G.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ti(U,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let pe=E.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,ye=p(E.stencilBuffer,le),Te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),ye,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,U)}else{let pe=E.textures;for(let le=0;le<pe.length;le++){let ye=pe[le],Te=r.convert(ye.format,ye.colorSpace),oe=r.convert(ye.type),ae=b(ye.internalFormat,Te,oe,ye.normalized,ye.colorSpace);Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),ae,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(U,E,$){let pe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(E.depthTexture);le.__renderTarget=E;let ye=pe?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),pe?xe(E.depthTexture,0):ne(E.depthTexture,0);let Te=le.__webglTexture,oe=At(E),ae=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Se=E.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===es)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Te,0);else if(E.depthTexture.format===fs)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(U){let E=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let pe=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=pe}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let pe=0;pe<6;pe++)kt(E.__webglFramebuffer[pe],U,pe);else U.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],U,0):kt(E.__webglFramebuffer,U,0);else if($){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=i.createRenderbuffer(),ti(E.__webglDepthbuffer[pe],U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ti(E.__webglDepthbuffer,U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(U,E,$){let pe=n.get(U);E!==void 0&&St(pe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&fn(U)}function on(U){let E=U.texture,$=n.get(U),pe=n.get(E);U.addEventListener("dispose",O),P(U);let le=U.textures,ye=U.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=E.version,o.memory.textures++),ye){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let ae=0;ae<E.mipmaps.length;ae++)$.__webglFramebuffer[oe][ae]=i.createFramebuffer()}else $.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)$.__webglFramebuffer[oe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,ae=le.length;oe<ae;oe++){let Se=n.get(le[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Ee(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<le.length;oe++){let ae=le[oe];$.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let Se=r.convert(ae.format,ae.colorSpace),G=r.convert(ae.type),ce=b(ae.internalFormat,Se,G,ae.normalized,ae.colorSpace,U.isXRRenderTarget===!0),ie=At(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ce,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ti($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)St($.__webglFramebuffer[oe][ae],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else St($.__webglFramebuffer[oe],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);T(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let oe=0,ae=le.length;oe<ae;oe++){let Se=le[oe],G=n.get(Se),ce=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ce=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,G.__webglTexture),Ce(ce,Se),St($.__webglFramebuffer,U,Se,i.COLOR_ATTACHMENT0+oe,ce,0),T(Se)&&S(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,pe.__webglTexture),Ce(oe,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)St($.__webglFramebuffer[ae],U,E,i.COLOR_ATTACHMENT0,oe,ae);else St($.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,oe,0);T(E)?S(oe):E.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&fn(U)}function K(U){let E=U.textures;for(let $=0,pe=E.length;$<pe;$++){let le=E[$];if(T(le)&&le.mipmapsAutoUpdate===!0){let ye=w(U),Te=n.get(le).__webglTexture;t.bindTexture(ye,Te),S(ye),t.unbindTexture()}}}let On=[];function Lt(U){if(U.samples>0){if(Ee(U)===!1){let E=U.textures,$=U.width,pe=U.height,le=i.COLOR_BUFFER_BIT,ye=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(U),oe=E.length>1;if(oe)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let G=n.get(E[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,$,pe,0,0,$,pe,le,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+Se),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&On.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let G=n.get(E[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function At(U){return Math.min(s.maxSamples,U.samples)}function Ee(U){let E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xt(U){let E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function $e(U,E){let $=U.colorSpace,pe=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==yn&&$!==Si&&(ot.getTransfer($)===vt?(pe!==oi||le!==zn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",$)),E}function Qe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=I,this.getTextureUnits=B,this.setTextureUnits=Y,this.setTexture2D=ne,this.setTexture2DArray=ue,this.setTexture3D=be,this.setTextureCube=xe,this.rebindTextures=dn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ee,this.dispose=N}function Eb(i,e){function t(n,s=Si){let r,o=ot.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===oi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Ga||n===Va||n===Wa||n===Xa)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Pc||n===Lc||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Oc||n===Fc||n===Bc||n===qa||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===Jc||n===$c||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eu||n===tu||n===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eu)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===su||n===Ya||n===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:Ab,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,x=null,M=typeof XRWebGLBinding<"u",m=new gf,_={},y=t.getContextAttributes(),T=null,S=null,w=[],b=[],p=new ge,v=null,P=null,L=new an;L.viewport=new ct;let D=new an;D.viewport=new ct;let O=[L,D],W=new _c,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=w[Z];return ne===void 0&&(ne=new no,w[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=w[Z];return ne===void 0&&(ne=new no,w[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=w[Z];return ne===void 0&&(ne=new no,w[Z]=ne),ne.getHandSpace()};function H(Z){let ne=b.indexOf(Z.inputSource);if(ne===-1)return;let ue=w[ne];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||o),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let ne=b[Z];ne!==null&&(b[Z]=null,w[Z].disconnect(ne))}R=null,N=null,m.reset();for(let Z in _)delete _[Z];if(e.setRenderTarget(T),d=null,h=null,f=null,s=null,S=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,be=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?fs:es,be=y.stencil?vr:bi);let Ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new jt(h.textureWidth,h.textureHeight,{format:oi,type:zn,depthTexture:new ns(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new jt(d.framebufferWidth,d.framebufferHeight,{format:oi,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let ne=0;ne<Z.removed.length;ne++){let ue=Z.removed[ne],be=b.indexOf(ue);be>=0&&(b[be]=null,w[be].disconnect(ue))}for(let ne=0;ne<Z.added.length;ne++){let ue=Z.added[ne],be=b.indexOf(ue);if(be===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=b.length){b.push(ue),be=Ke;break}else if(b[Ke]===null){b[Ke]=ue,be=Ke;break}if(be===-1)break}let xe=w[be];xe&&xe.connect(ue)}}function X(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),W.near=D.near=L.near=ne,W.far=D.far=L.far=ue,(R!==W.near||N!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),R=W.near,N=W.far),W.layers.mask=Z.layers.mask|6,L.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let be=Z.parent,xe=W.cameras;X(W,be);for(let Ke=0;Ke<xe.length;Ke++)X(xe[Ke],be);W.projectionMatrix.copy(L.projectionMatrix),W.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),I(Z,W,be)};function I(Z,ne,ue){ue===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=or*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(Z){return _[Z]};let B=null;function Y(Z,ne){if(u=ne.getViewerPose(c||o),x=ne,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let be=!1;ue.length!==W.cameras.length&&(W.cameras.length=0,be=!0);for(let _e=0;_e<ue.length;_e++){let Ce=ue[_e],je=null;if(d!==null)je=d.getViewport(Ce);else{let gt=f.getViewSubImage(h,Ce);je=gt.viewport,_e===0&&(e.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(S))}let He=O[_e];He===void 0&&(He=new an,He.layers.enable(_e),He.viewport=new ct,O[_e]=He),He.matrix.fromArray(Ce.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ce.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(je.x,je.y,je.width,je.height),_e===0&&(W.matrix.copy(He.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),be===!0&&W.cameras.push(He)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let _e=f.getDepthInformation(ue[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(xe&&xe.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<ue.length;_e++){let Ce=ue[_e].camera;if(Ce){let je=_[Ce];je||(je=new xa,_[Ce]=je);let He=f.getCameraImage(Ce);je.sourceTexture=He}}}}for(let ue=0;ue<w.length;ue++){let be=b[ue],xe=w[ue];be!==null&&xe!==void 0&&xe.update(be,ne,c||o)}B&&B(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),x=null}let J=new Hm;J.setAnimationLoop(Y),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}},Cb=new Ze,$m=new nt;$m.set(-1,0,0,0,1,0,0,0,1);function Ib(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,sf(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,T,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),h(m,_),_.isMeshPhysicalMaterial&&d(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),x(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),M(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,y,T):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Dn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Dn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($m),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,T){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=T*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Dn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,_){_.matcap&&(m.matcap.value=_.matcap)}function M(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pb(i,e,t,n){let s={},r={};function o(y,T){let S=T.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,T){let S=s[y.id];S===void 0&&(x(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(y,w);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let T=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,p=S.length;b<p;b++){let v=S[b];if(Array.isArray(v))for(let P=0,L=v.length;P<L;P++)u(v[P],b,P,w);else u(v,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,S,w){if(h(y,T,S,w)===!0){let b=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let P=0;P<p.length;P++){let L=p[P],D=M(L,!0);f(L,y.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function h(y,T,S,w){let b=y.value,p=T+"_"+S;if(Array.isArray(b)){w[p]===void 0&&(w[p]=[]);let v=w[p],P=!1;for(let L=0;L<b.length;L++)d(b[L],v,L)===!0&&(P=!0);return P}return d(b,w,p)}function d(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let w=T[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function x(y){let T=y.uniforms,S=0,w=16;for(let p=0,v=T.length;p<v;p++){let P=Array.isArray(T[p])?T[p]:[T[p]];for(let L=0,D=P.length;L<D;L++){let O=P[L],W=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(T[p])||Array.isArray(O.value),N=S;for(let F=0,z=W.length;F<z;F++){let X=W[F],I=M(X,R),B=S%w,Y=B%I.boundary,J=B+Y;S+=Y,J!==0&&w-J<I.storage&&(S+=w-J),F===0&&(N=S),S+=I.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((S-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let b=S%w;return b>0&&(S+=w-b),y.__size=S,y.__cache={},this}function M(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var Lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Nb(){return Fi===null&&(Fi=new vi(Lb,16,16,Ns,cn),Fi.name="DFG_LUT",Fi.minFilter=Wt,Fi.magFilter=Wt,Fi.wrapS=Fn,Fi.wrapT=Fn,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var fu=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=d,m=new Set([Cc,Rc,Ac]),_=new Set([zn,bi,vo,vr,wc,Tc]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,b=null,p=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,D=!1,O=null,W=null,R=null,N=null;this._outputColorSpace=Et;let H=0,F=0,z=null,X=-1,I=null,B=new ct,Y=new ct,J=null,Z=new De(0),ne=0,ue=t.width,be=t.height,xe=1,Ke=null,wt=null,_e=new ct(0,0,ue,be),Ce=new ct(0,0,ue,be),je=!1,He=new Ps,gt=new nc,Pt=!1,Tt=!1,St=new Ze,ti=new V,kt=new ct,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function on(){return z===null?xe:1}let K=n;function On(A,q){return t.getContext(A,q)}let Lt,At,Ee,Xt,$e,Qe,U,E,$,pe,le,ye,Te,oe,ae,Se,G,ce,ie,we,de,fe,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",C,!1),K===null){let q="webgl2";if(K=On(q,A),K===null)throw On(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",C,!1),tt("WebGLRenderer: "+A.message),A}function at(){Lt=new Wv(K),Lt.init(),de=new Eb(K,Lt),At=new Nv(K,Lt,e,de),Ee=new wb(K,Lt),At.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),W=K.createFramebuffer(),R=K.createFramebuffer(),N=K.createFramebuffer(),Xt=new Yv(K),$e=new ub,Qe=new Tb(K,Lt,Ee,$e,At,de,Xt),U=new Vv(L),E=new Zx(K),fe=new Pv(K,E),$=new Xv(K,E,Xt,fe),pe=new Zv(K,$,E,fe,Xt),ce=new Kv(K,At,Qe),ae=new Dv($e),le=new cb(L,U,Lt,At,fe,ae),ye=new Ib(L,$e),Te=new fb,oe=new _b(Lt),G=new Iv(L,U,Ee,pe,x,l),Se=new Sb(L,pe,At),Oe=new Pb(K,Xt,At,Ee),ie=new Lv(K,Lt,Xt),we=new qv(K,Lt,Xt),Xt.programs=le.programs,L.capabilities=At,L.extensions=Lt,L.properties=$e,L.renderLists=Te,L.shadowMap=Se,L.state=Ee,L.info=Xt}M!==zn&&(P=new $v(M,t.width,t.height,a,s,r));let me=new xf(L,K);this.xr=me,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(ue,be,!1))},this.getSize=function(A){return A.set(ue,be)},this.setSize=function(A,q,te=!0){if(me.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,be=q,t.width=Math.floor(A*xe),t.height=Math.floor(q*xe),te===!0&&(t.style.width=A+"px",t.style.height=q+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ue*xe,be*xe).floor()},this.setDrawingBufferSize=function(A,q,te){ue=A,be=q,xe=te,t.width=Math.floor(A*te),t.height=Math.floor(q*te),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(M===zn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(_e)},this.setViewport=function(A,q,te,j){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,q,te,j),Ee.viewport(B.copy(_e).multiplyScalar(on()).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,q,te,j){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,q,te,j),Ee.scissor(Y.copy(Ce).multiplyScalar(on()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){Ee.setScissorTest(je=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,te=!0){let j=0;if(A){let Q=!1;if(z!==null){let Re=z.texture.format;Q=m.has(Re)}if(Q){let Re=z.texture.type,Be=_.has(Re),Ae=G.getClearColor(),Le=G.getClearAlpha(),Xe=Ae.r,st=Ae.g,pt=Ae.b;Be?(y[0]=Xe,y[1]=st,y[2]=pt,y[3]=Le,K.clearBufferuiv(K.COLOR,0,y)):(T[0]=Xe,T[1]=st,T[2]=pt,T[3]=Le,K.clearBufferiv(K.COLOR,0,T))}else j|=K.COLOR_BUFFER_BIT}q&&(j|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&K.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",C,!1),G.dispose(),Te.dispose(),oe.dispose(),Qe.dispose(),$e.dispose(),U.dispose(),pe.dispose(),$.dispose(),fe.dispose(),Oe.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ue),me.removeEventListener("sessionend",Me),Pe.stop()};function Ye(A){A.preventDefault(),oa("WebGLRenderer: Context Lost."),D=!0}function rt(){oa("WebGLRenderer: Context Restored."),D=!1;let A=Xt.autoReset,q=Se.enabled,te=Se.autoUpdate,j=Se.needsUpdate,Q=Se.type;at(),Xt.autoReset=A,Se.enabled=q,Se.autoUpdate=te,Se.needsUpdate=j,Se.type=Q}function C(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function k(A){let q=A.target;q.removeEventListener("dispose",k),re(q)}function re(A){ee(A),$e.remove(A)}function ee(A){let q=$e.get(A).programs;q!==void 0&&(q.forEach(function(te){le.releaseProgram(te)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,te,j,Q,Re){q===null&&(q=fn);let Be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=Go(A,q,te,j,Q);Ee.setMaterial(j,Be);let Le=te.index,Xe=1;if(j.wireframe===!0){if(Le=$.getWireframeAttribute(te),Le===void 0)return;Xe=2}let st=te.drawRange,pt=te.attributes.position,ke=st.start*Xe,mt=(st.start+st.count)*Xe;Re!==null&&(ke=Math.max(ke,Re.start*Xe),mt=Math.min(mt,(Re.start+Re.count)*Xe)),Le!==null?(ke=Math.max(ke,0),mt=Math.min(mt,Le.count)):pt!=null&&(ke=Math.max(ke,0),mt=Math.min(mt,pt.count));let nn=mt-ke;if(nn<0||nn===1/0)return;fe.setup(Q,j,Ae,te,Le);let Ft,Dt=ie;if(Le!==null&&(Ft=E.get(Le),Dt=we,Dt.setIndex(Ft)),Q.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*on()),Dt.setMode(K.LINES)):Dt.setMode(K.TRIANGLES);else if(Q.isLine){let Mn=j.linewidth;Mn===void 0&&(Mn=1),Ee.setLineWidth(Mn*on()),Q.isLineSegments?Dt.setMode(K.LINES):Q.isLineLoop?Dt.setMode(K.LINE_LOOP):Dt.setMode(K.LINE_STRIP)}else Q.isPoints?Dt.setMode(K.POINTS):Q.isSprite&&Dt.setMode(K.TRIANGLES);if(Q.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Mn=Q._multiDrawStarts,ze=Q._multiDrawCounts,In=Q._multiDrawCount,bt=Le?E.get(Le).bytesPerElement:1,Zs=$e.get(j).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)Zs.setValue(K,"_gl_DrawID",bn),Dt.render(Mn[bn]/bt,ze[bn])}else if(Q.isInstancedMesh)Dt.renderInstances(ke,nn,Q.count);else if(te.isInstancedBufferGeometry){let Mn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,Mn);Dt.renderInstances(ke,nn,ze)}else Dt.render(ke,nn)};function se(A,q,te,j){O!==null&&A.isNodeMaterial&&O.setObject(j,A),Pt===!0&&ae.setState(A,te,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,pn(A,q,j),A.side=Ui,A.needsUpdate=!0,pn(A,q,j),A.side=rn):pn(A,q,j)}this.compile=function(A,q,te=null){te===null&&(te=A),O!==null&&O.renderStart(A,q,te),b=oe.get(te),b.init(q),v.push(b),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),A!==te&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Tt=this.localClippingEnabled,Pt=ae.init(this.clippingPlanes,Tt),Pt===!0&&ae.setGlobalState(this.clippingPlanes,q),O!==null&&Se.render(b.state.shadowsArray,te,q);let j=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Re=Q.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let Ae=Re[Be];se(Ae,te,q,Q),j.add(Ae)}else se(Re,te,q,Q),j.add(Re)}),b=v.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(A,q,te=null){let j=this.compile(A,q,te);return new Promise(Q=>{function Re(){if(j.forEach(function(Be){let Le=$e.get(Be).currentProgram;(Le===void 0||Le.isReady())&&j.delete(Be)}),j.size===0){Q(A);return}setTimeout(Re,10)}Lt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let he=null;function ve(A){he&&he(A)}function Ue(){Pe.stop()}function Me(){Pe.start()}let Pe=new Hm;Pe.setAnimationLoop(ve),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(A){he=A,me.setAnimationLoop(A),A===null?Pe.stop():Pe.start()},me.addEventListener("sessionstart",Ue),me.addEventListener("sessionend",Me),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,q);let te=me.enabled===!0&&me.isPresenting===!0,j=P!==null&&(z===null||te)&&P.begin(L,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(q),q=me.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,q,z),b=oe.get(A,v.length),b.init(q),b.state.textureUnits=Qe.getTextureUnits(),v.push(b),St.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?gt.setFromArrayCamera(q):He.setFromProjectionMatrix(St,ii,q.reversedDepth),Tt=this.localClippingEnabled,Pt=ae.init(this.clippingPlanes,Tt),w=Te.get(A,p.length),w.init(),p.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Be=L.xr.getDepthSensingMesh();Be!==null&&Ne(Be,q,-1/0,L.sortObjects)}Ne(A,q,0,L.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),L.sortObjects===!0&&w.sort(Ke,wt),dn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,dn&&G.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ae.beginShadows();let Q=b.state.shadowsArray;if(Se.render(Q,A,q),Pt===!0&&ae.endShadows(),(j&&P.hasRenderPass())===!1){let Be=w.opaque,Ae=w.transmissive;if(b.setupLights(),q.isArrayCamera){let Le=q.cameras;if(Ae.length>0)for(let Xe=0,st=Le.length;Xe<st;Xe++){let pt=Le[Xe];lt(Be,Ae,A,pt)}dn&&G.render(A);for(let Xe=0,st=Le.length;Xe<st;Xe++){let pt=Le[Xe];Ge(w,A,pt,pt.viewport)}}else Ae.length>0&&lt(Be,Ae,A,q),dn&&G.render(A),Ge(w,A,q)}z!==null&&F===0&&(Qe.updateMultisampleRenderTarget(z),Qe.updateRenderTargetMipmap(z)),j&&P.end(L),A.isScene===!0&&A.onAfterRender(L,A,q),fe.resetDefaultState(),X=-1,I=null,v.pop(),v.length>0?(b=v[v.length-1],Qe.setTextureUnits(b.state.textureUnits),Pt===!0&&ae.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,O!==null&&O.renderEnd()};function Ne(A,q,te,j){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Be=q.isArrayCamera?gt:He;if(!A.frustumCulled||A.intersectsFrustum(Be)){j&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);let Ae=pe.update(A),Le=A.material;Le.visible&&w.push(A,Ae,Le,te,kt.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=q.isArrayCamera?gt:He;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Ae=pe.update(A),Le=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),kt.copy(Ae.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Le)){let Xe=Ae.groups;for(let st=0,pt=Xe.length;st<pt;st++){let ke=Xe[st],mt=Le[ke.materialIndex];mt&&mt.visible&&w.push(A,Ae,mt,te,kt.z,ke,q)}}else Le.visible&&w.push(A,Ae,Le,te,kt.z,null,q)}}}let Re=A.children;for(let Be=0,Ae=Re.length;Be<Ae;Be++)Ne(Re[Be],q,te,j)}function Ge(A,q,te,j){let{opaque:Q,transmissive:Re,transparent:Be}=A;b.setupLightsView(te),Pt===!0&&ae.setGlobalState(L.clippingPlanes,te),j&&Ee.viewport(B.copy(j)),Q.length>0&&et(Q,q,te),Re.length>0&&et(Re,q,te),Be.length>0&&et(Be,q,te),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function lt(A,q,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let ke=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new jt(1,1,{generateMipmaps:!0,type:ke?cn:zn,minFilter:ri,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Re=b.state.transmissionRenderTarget[j.id],Be=j.viewport||B;Re.setSize(Be.z*L.transmissionResolutionScale,Be.w*L.transmissionResolutionScale);let Ae=L.getRenderTarget(),Le=L.getActiveCubeFace(),Xe=L.getActiveMipmapLevel();L.setRenderTarget(Re),L.getClearColor(Z),ne=L.getClearAlpha(),ne<1&&L.setClearColor(16777215,.5),L.clear(),dn&&G.render(te);let st=L.toneMapping;L.toneMapping=Oi;let pt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),Pt===!0&&ae.setGlobalState(L.clippingPlanes,j),et(A,te,j),Qe.updateMultisampleRenderTarget(Re),Qe.updateRenderTargetMipmap(Re),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,nn=q.length;mt<nn;mt++){let Ft=q[mt],{object:Dt,geometry:Mn,material:ze,group:In}=Ft;if(ze.side===rn&&Dt.layers.test(j.layers)){let bt=ze.side;ze.side=Dn,ze.needsUpdate=!0,dt(Dt,te,j,Mn,ze,In),ze.side=bt,ze.needsUpdate=!0,ke=!0}}ke===!0&&(Qe.updateMultisampleRenderTarget(Re),Qe.updateRenderTargetMipmap(Re))}L.setRenderTarget(Ae,Le,Xe),L.setClearColor(Z,ne),pt!==void 0&&(j.viewport=pt),L.toneMapping=st}function et(A,q,te){let j=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Re=A.length;Q<Re;Q++){let Be=A[Q],{object:Ae,geometry:Le,group:Xe}=Be,st=Be.material;st.allowOverride===!0&&j!==null&&(st=j),Ae.layers.test(te.layers)&&dt(Ae,q,te,Le,st,Xe)}}function dt(A,q,te,j,Q,Re){O!==null&&Q.isNodeMaterial&&O.setObject(A,Q),A.onBeforeRender(L,q,te,j,Q,Re),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(L,q,te,j,A,Re),Q.transparent===!0&&Q.side===rn&&Q.forceSinglePass===!1?(Q.side=Dn,Q.needsUpdate=!0,L.renderBufferDirect(te,q,j,Q,A,Re),Q.side=Ui,Q.needsUpdate=!0,L.renderBufferDirect(te,q,j,Q,A,Re),Q.side=rn):L.renderBufferDirect(te,q,j,Q,A,Re),A.onAfterRender(L,q,te,j,Q,Re)}function Nt(A){let q=0;for(let te of A)te.texture!==null&&q++;return q}function pn(A,q,te){q.isScene!==!0&&(q=fn);let j=$e.get(A),Q=b.state.lights,Re=b.state.shadowsArray,Be=Q.state.version,Ae=le.getParameters(A,Q.state,Re,q,te,b.state.lightProbeGridArray),Le=le.getProgramCacheKey(Ae),Xe=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=U.get(A.envMap||j.environment,st),j.envMapRotation=j.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",k),Xe=new Map,j.programs=Xe,j.programVariants=new Map);let pt=Xe.get(Le);if(pt!==void 0){if(j.currentProgram===pt&&j.lightsStateVersion===Be)return Pr(A,Ae),pt}else Ae.uniforms=le.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,te,Ae),A.onBeforeCompile(Ae,L),pt=le.acquireProgram(Ae,Le),Xe.set(Le,pt),j.uniforms=Ae.uniforms;let ke=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=ae.uniform),Pr(A,Ae),j.needsLights=Vo(A),j.lightsStateVersion=Be,j.needsLights&&(ke.ambientLightColor.value=Q.state.ambient,ke.lightProbe.value=Q.state.probe,ke.sunLights.value=Q.state.sun,ke.sunLightShadows.value=Q.state.sunShadow,ke.directionalLights.value=Q.state.directional,ke.directionalLightShadows.value=Q.state.directionalShadow,ke.spotLights.value=Q.state.spot,ke.spotLightShadows.value=Q.state.spotShadow,ke.rectAreaLights.value=Q.state.rectArea,ke.ltc_1.value=Q.state.rectAreaLTC1,ke.ltc_2.value=Q.state.rectAreaLTC2,ke.pointLights.value=Q.state.point,ke.pointLightShadows.value=Q.state.pointShadow,ke.hemisphereLights.value=Q.state.hemi,ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,ke.sunShadowCascade.value=Q.state.sunShadowCascade,ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ke.spotLightMatrix.value=Q.state.spotLightMatrix,ke.spotLightMap.value=Q.state.spotLightMap,ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Nt(b.state.lightProbeGridArray),j.currentProgram=pt,j.uniformsList=null,pt}function Wn(A,q,te,j,Q){let Re=$e.get(A),Be=Re.currentProgram.id+","+j+","+Q,Ae=Re.programVariants.get(Be);return Ae===void 0?(Ae=pn(A,q,te),Re.programVariants.set(Be,Ae)):(Re.currentProgram=Ae,Re.uniformsList=null,Re.outputColorSpace=j,Re.toneMapping=Q),Ae}function Wi(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=bo.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Pr(A,q){let te=$e.get(A);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function Go(A,q,te,j,Q){q.isScene!==!0&&(q=fn),Qe.resetTextureUnits();let Re=q.fog,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,Ae=z===null?L.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ot.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Xe=U.get(j.envMap||Be,Le),st=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,nn=!!te.morphAttributes.color,Ft=Oi;j.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ft=L.toneMapping);let Dt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Mn=Dt!==void 0?Dt.length:0,ze=$e.get(j),In=b.state.lights;if(Pt===!0&&(Tt===!0||A!==I)){let qt=A===I&&j.id===X;ae.setState(j,A,qt)}let bt=!1,Zs=!1;j.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==In.state.version||Q.isBatchedMesh&&ze.batching===!1||!Q.isBatchedMesh&&ze.batching===!0||Q.isBatchedMesh&&ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ze.instancing===!1||!Q.isInstancedMesh&&ze.instancing===!0||Q.isSkinnedMesh&&ze.skinning===!1||!Q.isSkinnedMesh&&ze.skinning===!0||Q.isInstancedMesh&&ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ze.instancingMorph===!1&&Q.morphTexture!==null||ze.envMap!==Xe||j.fog===!0&&ze.fog!==Re||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==st||ze.vertexTangents!==pt||ze.morphTargets!==ke||ze.morphNormals!==mt||ze.morphColors!==nn||ze.morphTargetsCount!==Mn||ze.numLightProbeGrids!==Nt(b.state.lightProbeGridArray)?bt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Ft)&&(Zs=!0):(bt=!0,ze.__version=j.version);let bn=ze.currentProgram;(bt===!0||Zs===!0)&&(bn=Zs===!0?Wn(j,q,Q,Ae,Ft):pn(j,q,Q),O&&j.isNodeMaterial&&O.onUpdateProgram(j,bn,ze));let gl=!1,vs=!1,Js=!1,_t=bn.getUniforms(),_n=ze.uniforms;if(Ee.useProgram(bn.program)&&(gl=!0,vs=!0,Js=!0),j.id!==X&&(X=j.id,vs=!0),gl||I!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(K,"projectionMatrix",A.projectionMatrix),_t.setValue(K,"viewMatrix",A.matrixWorldInverse);let mn=_t.map.cameraPosition;mn!==void 0&&mn.setValue(K,ti.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&_t.setValue(K,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(K,"isOrthographic",A.isOrthographicCamera===!0),I!==A&&(I=A,vs=!0,Js=!0)}if(ze.needsLights&&(In.state.sunShadowMap.length>0&&_t.setValue(K,"sunShadowMap",In.state.sunShadowMap,Qe),In.state.directionalShadowMap.length>0&&_t.setValue(K,"directionalShadowMap",In.state.directionalShadowMap,Qe),In.state.spotShadowMap.length>0&&_t.setValue(K,"spotShadowMap",In.state.spotShadowMap,Qe),In.state.pointShadowMap.length>0&&_t.setValue(K,"pointShadowMap",In.state.pointShadowMap,Qe)),Q.isSkinnedMesh){_t.setOptional(K,Q,"bindMatrix"),_t.setOptional(K,Q,"bindMatrixInverse");let qt=Q.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),_t.setValue(K,"boneTexture",qt.boneTexture,Qe))}Q.isBatchedMesh&&(_t.setOptional(K,Q,"batchingTexture"),_t.setValue(K,"batchingTexture",Q._matricesTexture,Qe),_t.setOptional(K,Q,"batchingIdTexture"),_t.setValue(K,"batchingIdTexture",Q._indirectTexture,Qe),_t.setOptional(K,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_t.setValue(K,"batchingColorTexture",Q._colorsTexture,Qe));let pi=te.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ce.update(Q,te,bn),(vs||ze.receiveShadow!==Q.receiveShadow)&&(ze.receiveShadow=Q.receiveShadow,_t.setValue(K,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(_n.envMapIntensity.value=q.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Nb()),vs){if(_t.setValue(K,"toneMappingExposure",L.toneMappingExposure),ze.needsLights&&Xi(_n,Js),Re&&j.fog===!0&&ye.refreshFogUniforms(_n,Re),ye.refreshMaterialUniforms(_n,j,xe,be,b.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let qt=S,mn=0;for(let qi of b.state.lightProbeGridArray)qi.texture!==null&&(qt.textures[mn]=qi.texture,qt.min[mn]=qi.boundingBox.min,qt.max[mn]=qi.boundingBox.max,qt.resolution[mn]=qi.resolution,mn++);for(let qi in qt)qt[qi].length=mn;_n.probesSH.value=qt.textures,_n.probesMin.value=qt.min,_n.probesMax.value=qt.max,_n.probesResolution.value=qt.resolution}bo.upload(K,Wi(ze),_n,Qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(bo.upload(K,Wi(ze),_n,Qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(K,"center",Q.center),_t.setValue(K,"modelViewMatrix",Q.modelViewMatrix),_t.setValue(K,"normalMatrix",Q.normalMatrix),_t.setValue(K,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let qt=j.uniformsGroups;for(let mn=0,qi=qt.length;mn<qi;mn++){let Pd=qt[mn];Oe.update(Pd,bn),Oe.bind(Pd,bn)}}return bn}function Xi(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Vo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,q,te){let j=$e.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$e.get(A.texture).__webglTexture=q,$e.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let te=$e.get(A);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,te=0){z=A,H=q,F=te;let j=null,Q=!1,Re=!1;if(A){let Ae=$e.get(A);if(Ae.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(K.FRAMEBUFFER,Ae.__webglFramebuffer),B.copy(A.viewport),Y.copy(A.scissor),J=A.scissorTest,Ee.viewport(B),Ee.scissor(Y),Ee.setScissorTest(J),X=-1;return}else if(Ae.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(Ae.__hasExternalTextures)Qe.rebindTextures(A,$e.get(A.texture).__webglTexture,$e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Ae.__boundDepthTexture!==st){if(st!==null&&$e.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);let Xe=$e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?j=Xe[q][te]:j=Xe[q],Q=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?j=$e.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?j=Xe[te]:j=Xe,B.copy(A.viewport),Y.copy(A.scissor),J=A.scissorTest}else B.copy(_e).multiplyScalar(xe).floor(),Y.copy(Ce).multiplyScalar(xe).floor(),J=je;if(te!==0&&(j=W),Ee.bindFramebuffer(K.FRAMEBUFFER,j)&&Ee.drawBuffers(A,j),Ee.viewport(B),Ee.scissor(Y),Ee.setScissorTest(J),Q){let Ae=$e.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ae.__webglTexture,te)}else if(Re){let Ae=q;for(let Le=0;Le<A.textures.length;Le++){let Xe=$e.get(A.textures[Le]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Le,Xe.__webglTexture,te,Ae)}}else if(A!==null&&te!==0){let Ae=$e.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ae.__webglTexture,te)}X=-1};function Lr(A){let q=$e.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=At.textureFormatReadable(A.format),q.__typeReadable=At.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,te,j,Q,Re,Be,Ae=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le){Ee.bindFramebuffer(K.FRAMEBUFFER,Le);try{let Xe=A.textures[Ae],st=Xe.format,pt=Xe.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ae);let ke=Lr(Xe);if(ke.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-j&&te>=0&&te<=A.height-Q&&K.readPixels(q,te,j,Q,de.convert(st),de.convert(pt),Re)}finally{let Xe=z!==null?$e.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(K.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,q,te,j,Q,Re,Be,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le)if(q>=0&&q<=A.width-j&&te>=0&&te<=A.height-Q){Ee.bindFramebuffer(K.FRAMEBUFFER,Le);let Xe=A.textures[Ae],st=Xe.format,pt=Xe.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ae);let ke=Lr(Xe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,mt),K.bufferData(K.PIXEL_PACK_BUFFER,Re.byteLength,K.STREAM_READ),K.readPixels(q,te,j,Q,de.convert(st),de.convert(pt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let nn=z!==null?$e.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(K.FRAMEBUFFER,nn);let Ft=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await hm(K,Ft,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,mt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Re),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(mt),K.deleteSync(Ft),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,te=0){let j=Math.pow(2,-te),Q=Math.floor(A.image.width*j),Re=Math.floor(A.image.height*j),Be=q!==null?q.x:0,Ae=q!==null?q.y:0;Qe.setTexture2D(A,0),K.copyTexSubImage2D(K.TEXTURE_2D,te,0,0,Be,Ae,Q,Re),Ee.unbindTexture()},this.copyTextureToTexture=function(A,q,te=null,j=null,Q=0,Re=0){let Be,Ae,Le,Xe,st,pt,ke,mt,nn,Ft=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(te!==null)Be=te.max.x-te.min.x,Ae=te.max.y-te.min.y,Le=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,st=te.min.y,pt=te.isBox3?te.min.z:0;else{let _t=Math.pow(2,-Q);Be=Math.floor(Ft.width*_t),Ae=Math.floor(Ft.height*_t),A.isDataArrayTexture?Le=Ft.depth:A.isData3DTexture?Le=Math.floor(Ft.depth*_t):Le=1,Xe=0,st=0,pt=0}j!==null?(ke=j.x,mt=j.y,nn=j.z):(ke=0,mt=0,nn=0);let Dt=de.convert(q.format),Mn=de.convert(q.type),ze;q.isData3DTexture?(Qe.setTexture3D(q,0),ze=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Qe.setTexture2DArray(q,0),ze=K.TEXTURE_2D_ARRAY):(Qe.setTexture2D(q,0),ze=K.TEXTURE_2D),Ee.activeTexture(K.TEXTURE0),Ee.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),Ee.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ee.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);let In=Ee.getParameter(K.UNPACK_ROW_LENGTH),bt=Ee.getParameter(K.UNPACK_IMAGE_HEIGHT),Zs=Ee.getParameter(K.UNPACK_SKIP_PIXELS),bn=Ee.getParameter(K.UNPACK_SKIP_ROWS),gl=Ee.getParameter(K.UNPACK_SKIP_IMAGES);Ee.pixelStorei(K.UNPACK_ROW_LENGTH,Ft.width),Ee.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft.height),Ee.pixelStorei(K.UNPACK_SKIP_PIXELS,Xe),Ee.pixelStorei(K.UNPACK_SKIP_ROWS,st),Ee.pixelStorei(K.UNPACK_SKIP_IMAGES,pt);let vs=A.isDataArrayTexture||A.isData3DTexture,Js=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let _t=$e.get(A),_n=$e.get(q),pi=$e.get(_t.__renderTarget),qt=$e.get(_n.__renderTarget);Ee.bindFramebuffer(K.READ_FRAMEBUFFER,pi.__webglFramebuffer),Ee.bindFramebuffer(K.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let mn=0;mn<Le;mn++)vs&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$e.get(A).__webglTexture,Q,pt+mn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$e.get(q).__webglTexture,Re,nn+mn)),K.blitFramebuffer(Xe,st,Xe+Be,st+Ae,ke,mt,ke+Be,mt+Ae,K.DEPTH_BUFFER_BIT,K.NEAREST);Ee.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||$e.has(A)){let _t=$e.get(A),_n=$e.get(q);Ee.bindFramebuffer(K.READ_FRAMEBUFFER,R),Ee.bindFramebuffer(K.DRAW_FRAMEBUFFER,N);for(let pi=0;pi<Le;pi++)vs?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,_t.__webglTexture,Q,pt+pi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,_t.__webglTexture,Q),Js?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,_n.__webglTexture,Re,nn+pi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,_n.__webglTexture,Re),Q!==0?K.blitFramebuffer(Xe,st,Xe+Be,st+Ae,ke,mt,ke+Be,mt+Ae,K.COLOR_BUFFER_BIT,K.NEAREST):Js?K.copyTexSubImage3D(ze,Re,ke,mt,nn+pi,Xe,st,Be,Ae):K.copyTexSubImage2D(ze,Re,ke,mt,Xe,st,Be,Ae);Ee.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Js?A.isDataTexture||A.isData3DTexture?K.texSubImage3D(ze,Re,ke,mt,nn,Be,Ae,Le,Dt,Mn,Ft.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(ze,Re,ke,mt,nn,Be,Ae,Le,Dt,Ft.data):K.texSubImage3D(ze,Re,ke,mt,nn,Be,Ae,Le,Dt,Mn,Ft):A.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Re,ke,mt,Be,Ae,Dt,Mn,Ft.data):A.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Re,ke,mt,Ft.width,Ft.height,Dt,Ft.data):K.texSubImage2D(K.TEXTURE_2D,Re,ke,mt,Be,Ae,Dt,Mn,Ft);Ee.pixelStorei(K.UNPACK_ROW_LENGTH,In),Ee.pixelStorei(K.UNPACK_IMAGE_HEIGHT,bt),Ee.pixelStorei(K.UNPACK_SKIP_PIXELS,Zs),Ee.pixelStorei(K.UNPACK_SKIP_ROWS,bn),Ee.pixelStorei(K.UNPACK_SKIP_IMAGES,gl),Re===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(ze),Ee.unbindTexture()},this.initRenderTarget=function(A){$e.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){H=0,F=0,z=null,Ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function _f(i,e){if(e===qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Ka){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function jm(i){let e=new Map,t=new Map,n=i.clone();return Qm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Qm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Qm(i.children[n],e.children[n],t)}var mu=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new gu(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gu(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Jn.extractUrlBase(e);o=Jn.resolveURL(c,this.path)}else o=Jn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ls(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sg){try{o[ht.KHR_BINARY_GLTF]=new zf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case ht.KHR_MATERIALS_UNLIT:o[f]=new Sf;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[f]=new Hf(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[f]=new Gf;break;case ht.KHR_MESH_QUANTIZATION:o[f]=new Vf;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Db(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bf=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Na(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new La(u),c.distance=f;break;case"spot":c=new Pa(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Sf=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],yn),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ff=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},gu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},kf=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let x of f){let M=new Ze,m=new V,_=new Vt,y=new V(1,1,1),T=new ha(x.geometry,x.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,M.compose(m,_,y));let S=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];T.instanceColor=new ts(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){let p=T.geometry;S=new Ht,S.name=p.name;for(let v in p.attributes)S.setAttribute(v,p.attributes[v]);for(let v in p.morphAttributes)S.morphAttributes[v]=p.morphAttributes[v];p.index!==null&&S.setIndex(p.index),S.morphTargetsRelative=p.morphTargetsRelative;for(let v of p.groups)S.addGroup(v.start,v.count,v.materialIndex);p.boundingBox!==null&&(S.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(S.boundingSphere=p.boundingSphere.clone()),S.drawRange.start=p.drawRange.start,S.drawRange.count=p.drawRange.count,S.userData=Object.assign({},p.userData),T.geometry=S}let b=l[w];S.setAttribute(w,new ts(b.array,b.itemSize,b.normalized))}Kt.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},sg="glTF",el=12,eg={JSON:1313821514,BIN:5130562},zf=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-el,r=new DataView(e,el),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===eg.JSON){let c=new Uint8Array(e,el+o,a);this.content=n.decode(c)}else if(l===eg.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Xf[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Xf[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=To[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let x in d.attributes){let M=d.attributes[x],m=l[x];m!==void 0&&(M.normalized=m)}f(d)},a,c,yn,h)})})}},Gf=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Vf=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},xu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,x=e*c,M=x-c,m=-2*d+3*h,_=d-h,y=1-m,T=_-h+f;for(let S=0;S!==a;S++){let w=o[M+S+a],b=o[M+S+l]*u,p=o[x+S+a],v=o[x+S]*u;r[S]=y*w+T*b+m*p+_*v}return r}},Ub=new Vt,Wf=class extends xu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ub.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},To={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tg={9728:$t,9729:Wt,9984:bc,9985:yo,9986:yr,9987:ri},ng={33071:Fn,33648:Jr,10497:Pi},yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ob={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),i.DefaultMaterial}function br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function kb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zb(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mf(t.attributes):e=i.indices+":"+Mf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Mf(i.targets[n]);return e}function Mf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gb=new Ze,Yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new dr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return br(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Jn.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=yf[s.type],a=To[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ct(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=yf[s.type],c=To[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,M,m;if(d&&d!==f){let _=Math.floor(h/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count,T=t.cache.get(y);T||(M=new c(a,_*d,s.count*d/u),T=new Rs(M,d/u),t.cache.add(y,T)),m=new Cs(T,l,h%d/u,x)}else a===null?M=new c(s.count*l):M=new c(a,h,s.count*l),m=new Ct(M,l,x);if(s.sparse!==void 0){let _=yf.SCALAR,y=To[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new y(o[1],T,s.sparse.count*_),b=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let p=0,v=w.length;p<v;p++){let P=w[p];if(m.setX(P,b[p*l]),l>=2&&m.setY(P,b[p*l+1]),l>=3&&m.setZ(P,b[p*l+2]),l>=4&&m.setW(P,b[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=tg[h.magFilter]||Wt,u.minFilter=tg[h.minFilter]||ri,u.wrapS=ng[h.wrapS]||Pi,u.wrapT=ng[h.wrapT]||Pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,x){t.parse(h,d,x)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,x){let M=d;t.isImageBitmapLoader===!0&&(M=function(m){let _=new ln(m);_.needsUpdate=!0,d(_)}),t.load(Jn.resolveURL(h,r.path),M,void 0,x)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),ki(h,o),h.userData.mimeType=o.mimeType||Hb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new so,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new io,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return is}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let f=s[ht.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],yn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Et)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);let u=r.alphaMode||vf.OPAQUE;if(u===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){let f=r.emissiveFactor;a.emissive=new De().setRGB(f[0],f[1],f[2],yn)}return r.emissiveTexture!==void 0&&o!==Qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ki(f,r),t.associations.set(f,{materials:e}),r.extensions&&br(s,f,r),f})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ig(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=zb(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=ig(new Ht,c,t),c.mode===ai.TRIANGLE_STRIP?h=h.then(d=>_f(d,Ka)):c.mode===ai.TRIANGLE_FAN&&(h=h.then(d=>_f(d,Mo))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Fb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,x=u.length;d<x;d++){let M=u[d],m=o[d],_,y=c[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=T&&S?new ar(M,y):new yt(M,y),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(m.mode===ai.LINES)_=new fa(M,y);else if(m.mode===ai.LINE_STRIP)_=new cr(M,y);else if(m.mode===ai.LINE_LOOP)_=new da(M,y);else if(m.mode===ai.POINTS)_=new pa(M,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&kb(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),ki(_,r),m.extensions&&br(s,_,m),t.assignFinalMaterial(_),f.push(_)}for(let d=0,x=f.length;d<x;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&br(s,f[0],r),f[0];let h=new zt;r.extensions&&br(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,x=f.length;d<x;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(cu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new Ze;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],x=s.samplers[d.sampler],M=d.target,m=M.node,_=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;M.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",y)),c.push(x),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],x=f[2],M=f[3],m=f[4],_=[];for(let T=0,S=h.length;T<S;T++){let w=h[T],b=d[T],p=x[T],v=M[T],P=m[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let L=n._createAnimationTracks(w,b,p,v,P);if(L)for(let D=0;D<L.length;D++)_.push(L[D])}let y=new Ls(r,void 0,_);return ki(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Gb)});for(let d=0,x=f.length;d<x;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,x=f[0];u.pivot=new V().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Is:c.length>1?u=new zt:c.length===1?u=c[0]:u=new Kt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),ki(u,r),r.extensions&&br(n,u,r),r.matrix!==void 0){let f=new Ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&br(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(jm(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Bn||h instanceof ln)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ds[r.path]===Ds.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ds[r.path]){case Ds.weights:u=rs;break;case Ds.rotation:u=Di;break;case Ds.translation:case Ds.scale:u=as;break;default:n.itemSize===1?u=rs:u=as;break}let f=s.interpolation!==void 0?Ob[s.interpolation]:rr,h=this._getArrayFromAccessor(n);for(let d=0,x=l.length;d<x;d++){let M=new u(l[d]+"."+Ds[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Di?Wf:xu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vb(i,e,t){let n=e.attributes,s=new Ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let u=qf(To[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,x=h.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),h.normalized){let M=qf(To[h.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ig(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Xf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),ki(i,e),Vb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Bb(i,e.targets,t):i})}var Kf=new WeakMap,Wb=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),Xb=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),qb=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),jT={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},_u=class extends si{constructor(e){super(e),this.decoderPaths={js:Xb,wasm:Wb,dep_js:qb},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Jn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Jn.resolveURL("draco_decoder.wasm",e),t.dep_js=Jn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new ls(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Et,n).catch(n)}decodeDracoFile(e,t,n,s,r=yn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Kf.has(e)){let l=Kf.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(s=l,new Promise((c,u)=>{s._callbacks[r]={resolve:c,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Kf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Ht;e.index&&t.setIndex(new Ct(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new Ct(r,o);else{let u=new Rs(r,a);c=new Cs(u,o,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Et)return;let n=new De;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),ot.colorSpaceToWorking(n,Et),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new ls(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let o=Yb.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function Yb(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(f){u({draco:f})},DracoDecoderModule(i)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let f=u.draco,h=new f.Decoder;try{let d=t(f,h,new Int8Array(l),c),x=d.attributes.map(M=>M.array.buffer);d.index&&x.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},x)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{f.destroy(h)}});break}};function t(o,a,l,c){let u=c.attributeIDs,f=c.attributeTypes,h,d,x=a.GetEncodedGeometryType(l);if(x===o.TRIANGULAR_MESH)h=new o.Mesh,d=a.DecodeArrayToMesh(l,l.byteLength,h);else if(x===o.POINT_CLOUD)h=new o.PointCloud,d=a.DecodeArrayToPointCloud(l,l.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let M={index:null,attributes:[]};for(let m in u){let _=self[f[m]],y,T;if(c.useUniqueIDs)T=u[m],y=a.GetAttributeByUniqueId(h,T);else{if(T=a.GetAttributeId(h,o[u[m]]),T===-1)continue;y=a.GetAttribute(h,T)}let S=s(o,a,h,m,_,y);m==="color"&&(S.vertexColorSpace=c.vertexColorSpace),M.attributes.push(S)}return x===o.TRIANGULAR_MESH&&(M.index=n(o,a,h)),o.destroy(h),M}function n(o,a,l){let u=l.num_faces()*3,f=u*4,h=o._malloc(f);a.GetTrianglesUInt32Array(l,f,h);let d=new Uint32Array(o.HEAPF32.buffer,h,u).slice();return o._free(h),{array:d,itemSize:1}}function s(o,a,l,c,u,f){let h=l.num_points(),d=f.num_components(),x=r(o,u),M=d*u.BYTES_PER_ELEMENT,m=Math.ceil(M/4)*4,_=m/u.BYTES_PER_ELEMENT,y=h*M,T=h*m,S=o._malloc(y);a.GetAttributeDataArrayForAllPoints(l,f,x,y,S);let w=new u(o.HEAPF32.buffer,S,y/u.BYTES_PER_ELEMENT),b;if(M===m)b=w.slice();else{b=new u(T/u.BYTES_PER_ELEMENT);let p=0;for(let v=0;v<h;v++){for(let P=0;P<d;P++)b[p+P]=w[v*d+P];p+=_}}return o._free(S),{name:c,count:h,itemSize:d,array:b,stride:_}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Kb=new Mi(-1,1,1,-1,0,1),Zf=class extends Ht{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},Zb=new Zf,Us=class{constructor(e){this._mesh=new yt(Zb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yu=class extends jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ds.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var tl=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vu=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Mu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yu(Eo),this.copyPass.material.blending=us,this.timer=new Ua}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tl!==void 0&&(o instanceof tl?n=!0:o instanceof vu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bu=class extends jn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var rg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ao=class i extends jn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new jt(r,o,{type:cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new jt(r,o,{type:cn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=rg;this.highPassUniforms=ds.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ge(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ds.clone(Eo.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,premultipliedAlpha:!0,blending:hs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new Qt,this._fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Jt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ao.BlurDirectionX=new ge(1,0);Ao.BlurDirectionY=new ge(0,1);var nl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Su=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ds.clone(nl.uniforms),this.material=new uo({name:nl.name,uniforms:this.uniforms,vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ro=!!window.__lite,Jb=/^tex\/|_lm_\w+\.jpg$|_probe\.jpg$|_plan_\w+\.jpg$|\.glb$/,xn=i=>"./assets/"+(Ro&&Jb.test(i)?"m/":"")+i;var Ti=i=>document.querySelector(i),ps=Math.PI/180,il=i=>{let e=Math.round(i/.0254);return`${Math.floor(e/12)}\u2032 ${e%12}\u2033`},wu={velvet_blue:"Blue velvet",velvet_wine:"Wine velvet",velvet_green:"Green velvet",velvet_olive:"Olive velvet",velvet_rust:"Rust velvet",velvet_red:"Red velvet",velvet_blush:"Blush velvet",velvet_rose:"Rose velvet",leather_tan:"Tan leather",leather_black:"Black leather"},$b={velvet_blue:"#2746a8",velvet_wine:"#7d1530",velvet_green:"#1f5b3c",velvet_olive:"#767033",velvet_rust:"#b4582a",velvet_red:"#96181b",velvet_blush:"#b5655c",velvet_rose:"#8c3038",leather_tan:"#a5673c",leather_black:"#1f1b1a"},og=i=>[["sofa",i>0?0:3,-.55,i*4.19,180],["lamp",i>0?0:3,-1.74,i*4.22,0],["highboy",i>0?6:7,1.2,i*3.9,0]],Co=[...og(1),...og(-1),["coffee",0,-1.75,2.9,0],["coffee",1,-1.75,-2.9,0],["ottoman",0,-2.35,1.95,0],["ottoman",1,-1.15,1.95,0],["ottoman",2,-2.35,-1.95,0],["ottoman",3,-1.15,-1.95,0]],ag=[["ottoman",0,-2.95,3.2,0],["ottoman",1,-.55,3.2,0],["ottoman",2,-2.95,-3.2,0],["ottoman",3,-.55,-3.2,0]],zi={pool:{"Pool night":{note:"The velvet comes off and the three real tables are ready to play. The stools move to the walls, so there is room to swing a cue.",drop:["velvet"],set:[["stool",2,-4.48,2.9,0],["stool",1,-3.28,3,0],["stool",4,-1.44,2.9,0],["stool",6,-.92,3,0],["stool",3,-.4,3,0],["stool",5,.12,3,0],["stool",8,2.96,3,0],["stool",10,4.12,3,0],["stool",0,-4.28,-3,0],["stool",7,-2.88,-3,0],["stool",9,-.8,-3,0],["stool",11,.6,-3,0],["stool",12,2.76,-3,0]]}},closets:{},hall:{Everyday:{note:"The base setup. Sofas line both walls around a coffee table and two ottomans, with the middle open.",set:Co},"Cocktail party":{from:"Everyday",crowd:"mingle",tag:"cocktails",note:"Four standing tables come out onto the floor and the ottomans tuck in by the sofas. Guests stand and talk with a drink.",set:[...Co,...ag,...[[-3.4,1.3],[-3.4,-1.3],[-1.4,1.2],[-1.4,-1.2]].map(([i,e],t)=>["highboy",8+t,i,e,0])]},"Dance party":{from:"Everyday",crowd:"dance",tag:"dance",note:"The ottomans tuck in by the sofas to open up the floor, about 15 by 15 feet in front of the stage.",set:[...Co,...ag]},"Show night":{from:"Everyday",crowd:"show",tag:"show",note:"About 24 seats: ottomans in front, six high tables with three stools each behind, and an aisle down the middle to the stage.",set:[...Co,...[1,-1].flatMap((i,e)=>[["ottoman",e*2,-3.75,i*.8,0],["ottoman",e*2+1,-3.75,i*1.5,0],["coffee",e,-3.2,i*2.95,0],["highboy",8+e,-1.85,i*1.25,0],["highboy",10+e,-1.85,i*2.9,0],...[[-1.85,1.25,50,[0,1,4]],[-1.85,2.9,48,[6,7,8]],[1.2,3.9,48,[9,10,11]]].flatMap(([t,n,s,r])=>[-s,0,s].map((o,a)=>["stool",r[a]<6?[r,[2,3,5]][e][a]:r[a]+e*6,t+.69*Math.cos(o*ps),i*(n+.69*Math.sin(o*ps)),0]))])]},Dinner:{crowd:"dine",tag:"dinner",rent:!0,drop:["coffee","ottoman","highboy0","highboy1"],note:"Six round tables of six, 36 seats. The tables and chairs are rented and brought in. Coffee tables, ottomans and two standing tables go into storage.",set:[...Co.filter(i=>!/coffee|ottoman/.test(i[0])),...[[-3.4,1.9,30],[-3.4,-1.9,-30],[-1.45,2.2,15],[-1.45,-2.2,-15],[4.6,1.9,15],[4.6,-1.9,-15]].flatMap(([i,e,t],n)=>[["etable",n,i,e,0],...[0,1,2,3,4,5].map(s=>{let r=s*60+t;return["echair",n*6+s,i+.95*Math.cos(r*ps),e+.95*Math.sin(r*ps),r+90]})])]},Ceremony:{crowd:"watch",tag:"ceremony",rent:!0,drop:["coffee","ottoman"],note:"Forty rented chairs in four rows facing the stage, with an aisle down the middle. For a wedding, a talk or a lodge meeting.",set:[...Co.filter(i=>!/coffee|ottoman/.test(i[0])),...[-3.75,-2.9,-2.05,-1.2].flatMap((i,e)=>[1,-1].flatMap((t,n)=>[0,1,2,3,4].map(s=>["echair",e*10+n*5+s,i,t*(.8+s*.55),90])))]}},sky:{"Open middle":{note:"Tables and poufs move to the seating, so there is a clear path from the windows to the plant wall.",set:[["drum",0,5.15,-2.35,0],["drum",1,1.95,-.55,0],["drum",2,5.15,2.05,0],["pouf",0,5.2,-3.35,0],["pouf",1,5.2,-1.35,0],["pouf",2,1.85,-1.55,0],["pouf",3,1.85,-3.65,0],["pouf",4,1.85,.45,0],["pouf",5,1.85,-2.6,0],["pouf",6,5.2,3.05,0],["pouf",7,5.2,1.05,0],["pouf",8,5.2,-.15,0]]}},rebekah:{"Open floor":{note:"One sofa stands along the east wall and one under the windows, so most of the big rug is free for dancing or a small show.",set:[["sofa",0,3.05,-.55,-90],["sofa",1,.55,-2.65,0],["coffee",0,2,-.55,90],["lamp",0,3.2,1,0],["lamp",1,1.95,-2.8,0]]}}},Os={get:i=>{try{return JSON.parse(localStorage.getItem("velvet-lodge-"+i))}catch{return null}},set:(i,e)=>{try{return localStorage.setItem("velvet-lodge-"+i,JSON.stringify(e)),!0}catch{return!1}}};function lg({scene:i,cam:e,canvas:t,S:n,rooms:s,material:r,tex:o,toast:a,onChange:l,onName:c=()=>{}}){let u=new zt;u.visible=!1,i.add(u);let f=C=>new Qt({color:C,transparent:!0,depthTest:!1,side:rn,toneMapped:!1}),h=new De(3.2,1.9,.6),d=new De(4,.25,.15),x=new yt(new Ht,f(h));x.renderOrder=20,x.material.depthTest=!0,u.add(x);let M=[0,1,2,3].map(()=>{let C=new yt(new Zn(1,1).rotateX(-Math.PI/2),f(h));C.renderOrder=21,u.add(C);let k=document.createElement("output");return Ti("#gaps").append(k),{m:C,e:k}}),m=null,_=()=>m||y,y=null,T=null,S=[],w=null,b="As designed",p=C=>y.nav[C.level],v=C=>y.base[C.level];function P(C,k){y&&(y.lname=b),b="As designed",S=[];let re=C.meta.pieces.map(et=>({...et,meshes:[]})),ee=[];k.traverse(et=>{if(et.isMesh){let dt=(et.name+" "+et.parent.name).match(/_[BV]_p(\d+)/);dt&&ee.push([+dt[1],et])}});for(let[et,dt]of ee)dt.userData.V=/_V_p/.test(dt.name+dt.parent.name),re[et].meshes.push(dt);for(let[,et]of ee)et.removeFromParent();let se={};re.forEach(et=>{et.n=se[et.kind]=(se[et.kind]??-1)+1});let he=C.nav.main,ve={};for(let et in C.nav){let dt=C.nav[et];ve[et]={b:dt.b.slice(),c:dt.c.slice(),s:L(dt,et)}}Object.assign(C,{src:re,base:ve,items:[],holder:new zt}),k.add(C.holder);let Ue=.1,Me=he.x0-.5,Pe=-8.6,Ne=Math.ceil((he.nx*he.cell+1)/Ue),Ge=Math.ceil((he.y0+he.ny*he.cell+.5-Pe)/Ue),lt=new Uint8Array(Ne*Ge*4).fill(255);C.mask={c:Ue,x0:Me,y0:Pe,w:Ne,h:Ge,d:lt,t:new vi(lt,Ne,Ge)},C.mask.t.minFilter=C.mask.t.magFilter=Wt,C.mask.t.needsUpdate=!0,C.uMask.value=C.mask.t,C.uBox.value.set(Me,Pe,Ne*Ue,Ge*Ue),y=C,ue(D())}function L(C,k){let re=new Uint8Array(C.s.length).fill(1),ee=[],se=-1,he=1e9,ve=k==="gallery"?0:C.x0+C.nx*C.cell/2,Ue=k==="gallery"?-7.3:0;for(let Me=0;Me<C.nx;Me++)for(let Pe=0;Pe<C.ny;Pe++){let Ne=Me*C.ny+Pe;if(C.s[Ne])continue;let Ge=Math.hypot(C.x0+Me*C.cell-ve,C.y0+Pe*C.cell-Ue);Ge<he&&(he=Ge,se=Ne)}for(ee.push(se),re[se]=0;ee.length;){let Me=ee.pop(),Pe=Math.floor(Me/C.ny),Ne=Me%C.ny;for(let[Ge,lt]of[[1,0],[-1,0],[0,1],[0,-1]]){let et=Pe+Ge,dt=Ne+lt,Nt=et*C.ny+dt;et<0||dt<0||et>=C.nx||dt>=C.ny||!re[Nt]||C.s[Nt]||Math.abs(C.h[Nt]-C.h[Me])>52||(re[Nt]=0,ee.push(Nt))}}return re}let D=()=>y.src.map((C,k)=>({s:k,x:C.x,y:C.y,r:0})).filter(C=>!y.src[C.s].stored),O=C=>C.rent??=C.crowd.rentals(C).then(k=>{for(let re of k)C.src.push({...re,n:0})}).catch(k=>{throw C.rent=null,k}),W=C=>{let k=y.src[C.s];return!C.copy&&!k.stored&&Math.abs(C.x-k.x)<.004&&Math.abs(C.y-k.y)<.004&&Math.abs(Math.sin(C.r/2))<.004},R=()=>y.id==="rebekah"?"rebekah2":y.id,N=()=>y.items.map(C=>[C.s,+C.x.toFixed(3),+C.y.toFixed(3),Math.round(C.r/ps*10)/10,...C.c?[C.c]:[]]),H=C=>Array.isArray(C)?C.filter(k=>Array.isArray(k)&&y.src[k[0]]&&[k[1],k[2],k[3]].every(Number.isFinite)).slice(0,300).map(k=>({s:k[0],x:k[1],y:k[2],r:k[3]*ps,c:wu[k[4]]?k[4]:void 0})):D(),F=()=>y.items.length===y.src.filter(C=>!C.stored).length&&y.items.every(C=>W(C)&&!C.c);function z(C){let k=y.src[C.s],re=new zt,ee=new zt;ee.position.set(-k.x,-k.z,k.y),re.add(ee);for(let he of k.meshes){let ve=new yt(he.geometry,he.material);ve.renderOrder=he.renderOrder,ve.userData=he.userData,ee.add(ve)}C.g=re,C.p=k,re.userData.it=C,y.holder.add(re);let se=new yt(new Zn(1,1).rotateX(-Math.PI/2),I(k));if(se.scale.set(k.w+1.2,1,k.d+1.2),se.position.y=.024,se.renderOrder=1,C.sh=se,re.add(se),/lamp|mtable/.test(k.kind)){let he=new yt(new Zn(3.4,3.4).rotateX(-Math.PI/2),Y());he.position.y=.026,he.renderOrder=1,C.gl=he,re.add(he)}C.c&&J(C,C.c),ne(C)}let X=(C,k,re)=>{let ee=new Uint8Array(C*k*4);for(let he=0;he<k;he++)for(let ve=0;ve<C;ve++)ee[(he*C+ve)*4]=ee[(he*C+ve)*4+1]=ee[(he*C+ve)*4+2]=255,ee[(he*C+ve)*4+3]=255*re(ve,he);let se=new vi(ee,C,k);return se.minFilter=se.magFilter=Wt,se.needsUpdate=!0,se};function I(C){if(C.shade)return C.shade;let k=64,re=C.w+1.2,ee=C.d+1.2,se=new Float32Array(k*k);for(let ve=0;ve<C.fp.length;ve+=2){let Ue=Math.round((C.fp[ve]*.05/re+.5)*k-.5),Me=Math.round((.5+C.fp[ve+1]*.05/ee)*k-.5),Pe=Math.ceil(.03/re*k),Ne=Math.ceil(.03/ee*k);for(let Ge=-Pe;Ge<=Pe;Ge++)for(let lt=-Ne;lt<=Ne;lt++)Ue+Ge>=0&&Me+lt>=0&&Ue+Ge<k&&Me+lt<k&&(se[(Me+lt)*k+Ue+Ge]=1)}let he=(ve,Ue)=>{for(let[Me,Pe,Ne]of[[ve,1,0],[Ue,0,1]]){let Ge=new Float32Array(k*k);for(let lt=0;lt<k;lt++)for(let et=0;et<k;et++){let dt=0;for(let Nt=-Me;Nt<=Me;Nt++){let pn=et+Nt*Pe,Wn=lt+Nt*Ne;pn>=0&&Wn>=0&&pn<k&&Wn<k&&(dt+=se[Wn*k+pn])}Ge[lt*k+et]=dt/(2*Me+1)}se=Ge}};for(let ve=0;ve<3;ve++)he(Math.max(1,Math.round(.1/re*k)),Math.max(1,Math.round(.1/ee*k)));return C.shade=new Qt({color:0,map:X(k,k,(ve,Ue)=>Math.min(1,se[Ue*k+ve]*1.1)*.78),transparent:!0,depthWrite:!1})}let B,Y=()=>B??=new Qt({color:new De(.34,.13,.035),map:X(64,64,(C,k)=>{let re=Math.hypot(C-31.5,k-31.5)/32;return re<1?(1-re)**2:0}),transparent:!0,depthWrite:!1,blending:hs});async function J(C,k){let re=y.id,ee=y;C.c=k;for(let se of C.g.children[0].children)if(C.p.fab.includes(se.material.name)||se.userData.fab){se.userData={...se.userData,fab:!0};let he=se.userData.V?"V":"B",ve=he+k;ee.mats[ve]??=r(k,he,ee.meta,ee.env,re,ee);let Ue=await ee.mats[ve];C.c===k&&(se.material=Ue)}}let Z=(C,k,re)=>{let ee=p(C),se=Math.floor((k-ee.x0)/ee.cell),he=Math.floor((re-ee.y0)/ee.cell);return se<0||he<0||se>=ee.nx||he>=ee.ny?0:ee.h[se*ee.ny+he]*.005};function ne(C){let k=C.p,re=W(C),ee=re?k.z:p(k).z+Z(k,C.x,C.y);C.g.position.set(C.x,ee,-C.y),C.g.rotation.y=C.r,C.sh.visible=!re,C.gl&&(C.gl.visible=!re),C.z=ee}function ue(C){for(let re of y.items)re.g.removeFromParent();let k=new Set;y.items=C.map(re=>{let ee=k.has(re.s);return k.add(re.s),{...re,copy:ee}}),y.items.forEach(z),T=null,u.visible=!1,_e()}let be=(C,k,re)=>{let ee=p(C.p),se=Math.cos(C.r),he=Math.sin(C.r);for(let ve=0;ve<k.length;ve+=2){let Ue=k[ve]*.05,Me=k[ve+1]*.05,Pe=Math.floor((C.x+Ue*se-Me*he-ee.x0)/ee.cell),Ne=Math.floor((C.y+Ue*he+Me*se-ee.y0)/ee.cell);re(Pe<0||Ne<0||Pe>=ee.nx||Ne>=ee.ny?-1:Pe*ee.ny+Ne,Pe,Ne)}},xe=C=>{let k=[],re=Math.round(C/.05);for(let ee=-re;ee<=re;ee++)for(let se=-re;se<=re;se++)ee*ee+se*se<=re*re&&k.push([ee,se]);return k},Ke=xe(.22),wt=xe(.12);function _e(){for(let ee in y.nav){let se=y.nav[ee],he=y.base[ee];se.b.set(he.b),se.c.set(he.c)}for(let ee of y.items){let se=p(ee.p);for(let[he,ve,Ue]of[[ee.p.fp,se.b,Ke],[ee.p.cp,se.c,wt]]){let Me=new Set;be(ee,he,(Pe,Ne,Ge)=>{if(!(Pe<0||Me.has(Pe))){Me.add(Pe);for(let[lt,et]of Ue){let dt=Ne+lt,Nt=Ge+et;dt>=0&&Nt>=0&&dt<se.nx&&Nt<se.ny&&(ve[dt*se.ny+Nt]=1)}}})}}y.event=zi[y.id]?.[(y===_()?b:y.lname||"").replace(" (edited)","")]?.crowd||null,y.crowd?.settle(y,W);let C=y.mask,k=[],re=new Set(y.items.filter(W).map(ee=>ee.s));y.src.forEach((ee,se)=>{!re.has(se)&&!ee.stored&&k.push(ee)}),C.d.fill(255);for(let ee of k){let se=ee.level==="gallery"?1:0,he=/lamp|mtable/.test(ee.kind)?.9:.3,ve=/lamp|mtable/.test(ee.kind)?1:.45;for(let Ue=0;Ue<C.h;Ue++)for(let Me=0;Me<C.w;Me++){let Pe=Math.max(0,Math.abs(C.x0+(Me+.5)*C.c-ee.x)-ee.w/2),Ne=Math.max(0,Math.abs(C.y0+(Ue+.5)*C.c-ee.y)-ee.d/2),Ge=Math.min(1,Math.max(0,(Math.hypot(Pe,Ne)-he)/ve)),lt=(Ue*C.w+Me)*4+se;C.d[lt]=Math.min(C.d[lt],255*Ge*Ge*(3-2*Ge))}}C.t.needsUpdate=!0,k.length&&Ce(y),l(y)}function Ce(C){C.lm0??=o(xn(`${C.id}_lm_A0.jpg`),!0,1,1).then(k=>{C.uLM0.value=k,C.uHas0.value=1}).catch(()=>console.warn("Unfurnished light layer unavailable"))}function je(C){let k=p(C.p),re=v(C.p).s.slice();for(let ee of y.items)ee!==C&&ee.p.level===C.p.level&&be(ee,ee.p.fp,se=>{se>=0&&(re[se]=1)});return{o:re,n:k}}function He(C,k,re=C.x,ee=C.y,se=C.r){let he=Z(C.p,re,ee)/.005,ve=0;return be({p:C.p,x:re,y:ee,r:se},C.p.fp,Ue=>{(Ue<0||k.o[Ue]||Math.abs(k.n.h[Ue]-he)>14)&&ve++}),ve}function gt(C){if(T=C,u.visible=!!C,C){let k=C.p,re=k.w/2+.07,ee=k.d/2+.07,se=.035,he=new lo([[-re,-ee],[re,-ee],[re,ee],[-re,ee]].map(ve=>new ge(...ve)));he.holes.push(new ur([[-re+se,-ee+se],[-re+se,ee-se],[re-se,ee-se],[re-se,-ee+se]].map(ve=>new ge(...ve)))),x.geometry.dispose(),x.geometry=new Aa(he).rotateX(-Math.PI/2),Tt()}Oe()}let Pt=[];function Tt(C){if(!T)return;let k=T,{o:re,n:ee}=w?.G||je(k),se=k.z+.04;x.position.set(k.x,se,-k.y),x.rotation.y=k.r,x.material.color.copy(C?d:h);let he=[new Map,new Map,new Map,new Map];be(k,k.p.fp,(Pe,Ne,Ge)=>{if(Pe<0)return;let lt=(et,dt,Nt,pn)=>{(!et.has(dt)||pn*Nt>pn*et.get(dt))&&et.set(dt,Nt)};lt(he[0],Ge,Ne,1),lt(he[1],Ge,Ne,-1),lt(he[2],Ne,Ge,1),lt(he[3],Ne,Ge,-1)}),Pt=M.map((Pe,Ne)=>{let Ge=80,lt=null;for(let[Pr,Go]of he[Ne])for(let Xi=1;Xi<Ge;Xi++){let Vo=Ne<2?Go+(Ne?-Xi:Xi):Pr,Lr=Ne<2?Pr:Go+(Ne===3?-Xi:Xi),A=Vo*ee.ny+Lr;if(Vo<0||Lr<0||Vo>=ee.nx||Lr>=ee.ny||re[A]){Ge=Xi,lt=[Pr,Go];break}}let et=(Ge-1)*ee.cell,dt=lt&&et>.12;if(Pe.m.visible=dt,Pe.on=dt,!dt)return null;let Nt=lt[1]+.5+(Ne%2?-Ge/2:Ge/2),pn=ee.x0+(Ne<2?Nt:lt[0]+.5)*ee.cell,Wn=ee.y0+(Ne<2?lt[0]+.5:Nt)*ee.cell,Wi=et<.914;return Pe.m.position.set(pn,se,-Wn),Pe.m.scale.set(Ne<2?et:.03,1,Ne<2?.03:et),Pe.m.material.color.copy(Wi?d:h),Pe.at=Pe.m.position.clone(),Pe.e.textContent=il(et),Pe.e.className=Wi?"tight":"",et});let ve=Pt.filter(Pe=>Pe),Ue=Math.min(...ve),Me=Ti("#gapnote");Me&&(Me.textContent=ve.length?Ue<.914?`Tightest gap ${il(Ue)}. Under 3 feet is a squeeze.`:`Tightest gap ${il(Ue)}.`:"Nothing within 13 feet.",Me.className=Ue<.914?"tight":"")}let St=new V;function ti(){for(let C of M){let k=n.arrange&&T&&C.on;k&&(St.copy(C.at).project(e),k=St.z<1&&Math.abs(St.x)<1&&Math.abs(St.y)<1,k&&(C.e.style.transform=`translate(${((St.x+1)/2*innerWidth).toFixed(1)}px,${((1-St.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`)),C.e.hidden=!k}}let kt=()=>{S.push([b,N()]),S.length>60&&S.shift()},fn=()=>{let C=Os.get("now")||{};C[R()]=F()?null:{name:b,set:N()},Os.set("now",C)},dn=()=>{_e(),fn(),Tt(),Oe()},on=()=>{b.endsWith("(edited)")||(b+=" (edited)")};function K(C){if(!T)return;let k=je(T),re=T.r+C*ps,ee=He(T,k),se=null;for(let he=0;he<=.6&&!se;he+=.05)for(let ve=0;ve<6.28;ve+=he?.39:7){let Ue=T.x+he*Math.cos(ve),Me=T.y+he*Math.sin(ve);if(He(T,k,Ue,Me,re)<=ee){se=[Ue,Me];break}}if(!se)return a("No room to turn it here");kt(),on(),[T.x,T.y]=se,T.r=re,ne(T),dn()}function On(C,k){if(!T)return;let re=je(T);He(T,re,T.x+C,T.y+k)>He(T,re)||(kt(),on(),T.x+=C,T.y+=k,ne(T),dn())}function Lt(){T&&(kt(),on(),T.g.removeFromParent(),y.items.splice(y.items.indexOf(T),1),gt(null),dn())}function At(C,k,re){let ee=y.src[C],se={s:C,x:k.x,y:k.y,r:k.r||0,c:re,copy:y.items.some(Ue=>Ue.s===C)};se.p=ee;let he=je(se),ve=null;for(let Ue=0;Ue<9&&!ve;Ue+=.15)for(let Me=0;Me<6.28;Me+=Ue?Math.min(.8,.3/Ue):7){let Pe=k.x+Ue*Math.cos(Me),Ne=k.y+Ue*Math.sin(Me);if(!He(se,he,Pe,Ne)){ve=[Pe,Ne];break}}if(!ve)return a("No free floor for another one");kt(),on(),[se.x,se.y]=ve,y.items.push(se),z(se),gt(se),dn()}function Ee(C){let k=zi[y.id][C],re=D().filter(se=>{let he=y.src[se.s];return he.level!=="main"||!k.drop?.some(ve=>ve===he.kind||ve===he.kind+he.n)}),ee=(se,he)=>y.src.findIndex(Ue=>Ue.kind===se&&Ue.n===he);for(let[se,he,ve,Ue,Me]of k.set){let Pe=ee(se,he),Ne=Pe>=0&&re.find(Ge=>Ge.s===Pe);Ne?Object.assign(Ne,{x:ve,y:Ue,r:Me*ps}):re.push({s:ee(se,he%y.src.filter(Ge=>Ge.kind===se).length),x:ve,y:Ue,r:Me*ps})}return re}function Xt(C){let k=zi[y.id][C]?.from;if(!k)return"";let re=Ee(k),ee=Ee(C),se=[...new Set(ee.map(Ne=>y.src[Ne.s].kind))],he=[],ve=[],Ue=0,Me=(Ne,Ge)=>Math.hypot(Ne.x-Ge.x,Ne.y-Ge.y)<.02&&Math.abs(Math.sin((Ne.r-Ge.r)/2))<.01,Pe=(Ne,Ge)=>`${Ne} ${Ge.toLowerCase()}${Ne>1?"s":""}`;for(let Ne of se){let Ge=Wn=>Wn.filter(Wi=>y.src[Wi.s].kind===Ne),lt=Ge(re),et=Ge(ee),dt=y.src.find(Wn=>Wn.kind===Ne).label,Nt=Math.max(0,et.length-lt.length),pn=et.filter(Wn=>!lt.some(Wi=>Me(Wi,Wn))).length-Nt;pn>0&&(he.push(Pe(pn,dt)),Ue+=pn),Nt&&ve.push(Pe(Nt,dt))}return`${Ue} pieces to move from ${k}: ${he.join(", ")}.${ve.length?` From storage: ${ve.join(", ")}.`:""}`}function $e(C,k){kt(),b=C,ue(k),fn(),Oe(),c(y,C)}async function Qe(C){let k=y;if(zi[k.id][C]?.rent){try{await O(k)}catch{return a("The rental tables did not load. Try again")}if(y!==k)return}$e(C,C==="As designed"?D():Ee(C))}function U(){let C=S.pop();C&&(b=C[0],ue(H(C[1])),fn(),gt(null))}let E=new cs,$=new ge,pe=new Ln,le=new V,ye=new Yn,Te=new Ze,oe=new Li,ae=C=>{$.set(C.clientX/innerWidth*2-1,1-C.clientY/innerHeight*2),E.setFromCamera($,e)};function Se(C){ae(C);let k=null,re=1e9;for(let ee of y.items){if(n.level!==ee.p.level)continue;ee.g.updateMatrixWorld(),Te.copy(ee.g.matrixWorld).invert(),oe.copy(E.ray).applyMatrix4(Te);let se=ee.p;if(pe.min.set(-se.w/2-.04,0,-se.d/2-.04),pe.max.set(se.w/2+.04,se.h,se.d/2+.04),oe.intersectBox(pe,le)){let he=le.distanceTo(oe.origin);he<re&&(re=he,k=ee)}}return k}function G(C){let k=Se(C);return k?(k!==T&&gt(k),ye.set(new V(0,1,0),-k.z),E.ray.intersectPlane(ye,le)&&(w={it:k,ox:k.x-le.x,oy:k.y+le.z,G:je(k),from:[b,N()],moved:!1}),!0):!1}function ce(C){if(!w||(ae(C),!E.ray.intersectPlane(ye,le)))return;let{it:k,G:re}=w,ee=le.x+w.ox,se=-le.z+w.oy,he=He(k,re),ve=(Pe,Ne)=>He(k,re,Pe,Ne)<=he,Ue=!1,Me=ve(ee,se)?[ee,se]:ie(k,re,ee,se,he);(Me[0]!==ee||Me[1]!==se)&&(Ue=!0),Math.hypot(Me[0]-k.x,Me[1]-k.y)>.002&&(w.moved=!0,[k.x,k.y]=Me,ne(k),W(k)&&(k.sh.visible=!0)),Tt(Ue)}function ie(C,k,re,ee,se){let he=C.x,ve=C.y,Ue=Math.max(1,Math.ceil(Math.hypot(re-he,ee-ve)/.04)),Me=(re-he)/Ue,Pe=(ee-ve)/Ue;for(let Ne=0;Ne<Math.min(Ue,60);Ne++)if(He(C,k,he+Me,ve+Pe)<=se)he+=Me,ve+=Pe;else if(Me&&He(C,k,he+Me,ve)<=se)he+=Me;else if(Pe&&He(C,k,he,ve+Pe)<=se)ve+=Pe;else break;return[he,ve]}function we(){if(!w)return;let C=w;w=null,C.moved?(S.push(C.from),on(),dn()):Tt()}let de=(C,k,re={})=>{let ee=document.createElement("button");ee.textContent=C,ee.onclick=()=>{k(),ee.isConnected&&ee.blur()};for(let se in re)se==="class"?ee.className=re[se]:ee.setAttribute(se,re[se]);return ee},fe=(C,k,...re)=>{let ee=document.createElement(C);return k&&(ee.className=k),ee.append(...re),ee};function Oe(){let C=Ti("#arrange");if(!y||!n.arrange)return;let k=[];y.src.forEach((Me,Pe)=>{Me.level===n.level&&!k.some(Ne=>Ne.kind===Me.kind)&&k.push({kind:Me.kind,label:Me.label,s:Pe})});let re=(Os.get("saved")||{})[R()]||{},ee=["As designed",...n.level==="main"?Object.keys(zi[y.id]):[]],se=b.replace(" (edited)",""),he=[];if(T){let Me=T.p,Pe=[fe("h3","",Me.label),fe("p","",Object.assign(fe("span"),{id:"gapnote"})),fe("div","row",de("Turn left",()=>K(15)),de("Turn right",()=>K(-15)),de("Copy",()=>At(T.s,T,T.c)),de("Remove",Lt))];if(Me.fab.length){let Ne=T.c||Me.fab[0];Pe.push(fe("div","swatches",...Object.keys(wu).filter(Ge=>y.meta.specs[Ge]).map(Ge=>{let lt=de("",()=>{kt(),on(),J(T,Ge),fn(),Oe()},{"aria-label":wu[Ge],title:wu[Ge],"aria-pressed":Ge===Ne});return lt.style.setProperty("--c",$b[Ge]),lt})))}he.push(fe("section","picked",...Pe))}else he.push(fe("section","picked",fe("h3","","Move the furniture"),fe("p","","Drag any piece. Drag empty space to look around.")));let ve=zi[y.id][se]?.note;he.push(fe("section","",fe("h3","","Layouts"),fe("div","row",...ee.map(Me=>de(Me,()=>Qe(Me),{"aria-pressed":b===Me})),...Object.keys(re).map(Me=>de(Me,()=>$e(Me,H(re[Me])),{"aria-pressed":b===Me}))),...ve?[fe("p","",ve)]:[],...Xt(se)?[fe("p","",Xt(se))]:[],fe("div","row",de("Undo",U,S.length?{}:{disabled:""}),de("Save layout",at,F()?{disabled:""}:{}),de("Copy link",me),...re[se]?[de("Delete saved",()=>{let Me=Os.get("saved");delete Me[R()][se],Os.set("saved",Me),b===se&&(b+=" (edited)"),a("Saved layout deleted"),Oe()})]:[]))),he.push(fe("section","",fe("h3","","Add a piece"),fe("div","row",...k.map(Me=>de(Me.label,()=>{let Pe=y.src.findIndex((Ne,Ge)=>Ne.kind===Me.kind&&!y.items.some(lt=>lt.s===Ge));At(Pe>=0?Pe:Me.s,n.spot())})))));let Ue=C.scrollTop;Ti("#arrange .in").replaceChildren(...he),C.scrollTop=Ue,Tt()}function at(){let C=Ti("#save"),k=Ti("#savename");k.value=b.replace(" (edited)","").replace(/^As designed$/,"")||"My layout",zi[y.id][k.value]&&(k.value="My "+k.value.toLowerCase()),C.showModal(),k.select()}Ti("#save form").addEventListener("submit",C=>{C.preventDefault();let k=Ti("#savename").value.trim().slice(0,40);if(!k)return;if(k==="As designed"||zi[y.id][k]){Ti("#saveerr").textContent="That name is taken by a built-in layout. Try another.";return}Ti("#saveerr").textContent="";let re=Os.get("saved")||{};(re[R()]??={})[k]=N();let ee=Os.set("saved",re);Ti("#save").close(),ee&&(b=k,fn()),a(ee?"Layout saved in this browser":"This browser blocked saving. Use Copy link instead"),Oe()});async function me(){let C=new URL(location.href);C.search=`?room=${n.place}&view=overview`,C.hash="layout="+btoa(JSON.stringify([R(),b.replace(" (edited)",""),N()].map(k=>typeof k=="string"?encodeURIComponent(k):k))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");try{await navigator.clipboard.writeText(C.href),a("Link copied")}catch{prompt("Copy this link",C.href)}}function Ye(C,k){let re=y,ee=()=>{let se=y,he=b;y=re,b=C,ue(H(k)),se!==re&&(re.lname=C,y=se,b=he)};Array.isArray(k)&&k.some(se=>se?.[0]>=re.src.length)?O(re).then(ee).catch(()=>console.warn("The rental tables did not load")):ee()}function rt(){try{let k=location.hash.match(/layout=([\w-]+)/);if(k){let[re,ee,se]=JSON.parse(atob(k[1].replace(/-/g,"+").replace(/_/g,"/")));if(re===R()){Ye(decodeURIComponent(ee),se);return}}}catch{console.warn("The layout link could not be read")}let C=Os.get("now")?.[R()];C&&Ye(C.name==="Dance floor"?"Dance party":C.name,C.set)}return{choose:Qe,events:C=>zi[C]||{},get name(){return b},attach:P,restore:rt,refresh(C){let k=y;m=k,y=C,_e(),y=k,m=null},enter(C){y!==C&&(gt(null),y&&(y.lname=b),y=C,S=[],b=C.lname||"As designed")},leave(){y&&(y.lname=b)},open(){gt(null),Oe()},close(){gt(null)},panel:Oe,down:G,move:ce,up:we,draw:ti,turn:K,nudge:On,remove:Lt,undo:U,deselect:()=>T?(gt(null),!0):!1,get dragging(){return!!w},get selected(){return T},pristine:F,items:()=>y.items,blocked:C=>He(C,je(C)),load:Qe,ideas:()=>Object.keys(zi[y.id]),moves:Xt,select:gt,add:At}}var Ot=(i=0,e=0,t=0)=>new V(i,e,t),ci=Math.PI,gs=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),An=(i,e,t)=>{let n=gs((t-i)/(e-i));return n*n*(3-2*n)},Sr=[["hips",null],["spine","hips"],["chest","spine"],["neck","chest"],["head","neck"],...["R","L"].flatMap(i=>[["clav"+i,"chest"],["arm"+i,"clav"+i],["fore"+i,"arm"+i],["hand"+i,"fore"+i],["thigh"+i,"hips"],["shin"+i,"thigh"+i],["foot"+i,"shin"+i]])],Hn=Object.fromEntries(Sr.map(([i],e)=>[i,e])),$f=[["R",1],["L",-1]],LE=Ot(1),jb=Ot(0,1),Qb=Ot(0,0,1),cg=Ot(),eS=(i,e)=>{let t=(n,s,r)=>cg.copy(i).sub(n).addScaledVector(s,-gs(cg.dot(s),0,r)).length();return Math.min(t(e.a,e.u,e.e.distanceTo(e.a)),t(e.e,e.v,.46))};function tS(i,e){let t=i.attributes.position,n=t.count,s=new Uint8Array(n*4),r=new Float32Array(n*4),o=e.J,a=e.s,l=Ot(),c=Ot(),u=$f.map(([d])=>{let x=Ot(...o["arm"+d]),M=Ot(...o["fore"+d]),m=Ot(...o["hand"+d]);return{k:d,a:x,e:M,w:m,u:M.clone().sub(x).normalize(),v:m.clone().sub(M).normalize()}}),f=o.hips[2];for(let d of u)d.m=d.u.clone().add(d.v).normalize();let h=new Float32Array(Sr.length);for(let d=0;d<n;d++){l.fromBufferAttribute(t,d),h.fill(0);let x=1;for(let m of u){c.copy(l).sub(m.a);let _=c.dot(m.u);if(_<-.06)continue;let y=c.addScaledVector(m.u,-_).length(),T=An(-.035*a,.055*a,_)*(_>.22*a?An(.2*a,.15*a,eS(l,m)):An(.125*a,.085*a,y));if(T<=0)continue;let S=An(-.045,.045,c.copy(l).sub(m.e).dot(m.m)),w=An(-.022,.014,c.copy(l).sub(m.w).dot(m.v));h[Hn["arm"+m.k]]=T*(1-S),h[Hn["fore"+m.k]]=T*S*(1-w),h[Hn["hand"+m.k]]=T*S*w,x=1-T;break}if(x>0){let m=(l.z-f)/a,_=m+.95*gs(l.y/a-.02,0,.1),y=An(.6,.665,_),T=An(.565,.505,m);if(m>.44){let S=l.x>0?"R":"L",w=T*An(.06,.15,Math.abs(l.x)/a)*.7;h[Hn.head]+=x*y*(1-T),h[Hn.neck]+=x*(1-y)*(1-T),h[Hn["clav"+S]]+=x*w,h[Hn.chest]+=x*(T-w)}else if(m>.02){let S=An(.2,.36,m),w=An(.17,.05,m);h[Hn.chest]+=x*S,h[Hn.hips]+=x*w,h[Hn.spine]+=x*Math.max(0,1-S-w)}else{let S=An(.02,-.13,m),w=e.skirt&&m>-.44?An(-.075*a,.075*a,l.x):An(-.02*a,.02*a,l.x);h[Hn.hips]+=x*(1-S);for(let[b,p]of[["R",w],["L",1-w]]){let v=An(.055,-.055,l.z-o["shin"+b][2]),P=An(.035,-.015,l.z-o["foot"+b][2]-(e.pump?.01:0)),L=x*S*p;h[Hn["thigh"+b]]+=L*(1-v),h[Hn["shin"+b]]+=L*v*(1-P),h[Hn["foot"+b]]+=L*v*P}}}let M=0;for(let m=0;m<4;m++){let _=0;for(let y=1;y<h.length;y++)h[y]>h[_]&&(_=y);s[d*4+m]=_,r[d*4+m]=h[_],M+=h[_],h[_]=0}for(let m=0;m<4;m++)r[d*4+m]/=M||1}i.setAttribute("skinIndex",new Ct(s,4)),i.setAttribute("skinWeight",new Ct(r,4))}function nS(i){let e=i.count,t=i.array,n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=Math.max(t[r*3],t[r*3+1],t[r*3+2]);let s=Float32Array.from(n).sort()[Math.floor(e*.4)]*1.4;for(let r=0;r<e;r++)if(n[r]>s){let o=s*(1+.16*Math.log(n[r]/s))/n[r];for(let a=0;a<3;a++)t[r*3+a]*=o}}function iS(i){let e={};for(let[t,n]of Sr){let s=e[t]=new Is;s.name=t,s.position.set(...i.J[t]),n&&(s.position.sub(Ot(...i.J[n])),e[n].add(s))}return{B:e,sk:new lr(Sr.map(([t])=>e[t]),Sr.map(([t])=>new Ze().makeTranslation(-i.J[t][0],-i.J[t][1],-i.J[t][2])))}}var ms={x:0,y:0,z:-.02,yaw:0,roll:0,lean:0,cy:0,cr:0,cl:0,hy:0,hn:0,ht:0,rx:.24,ry:.06,rz:-.06,lx:-.24,ly:.06,lz:-.06,rf:0,lf:0,ax:.11,ay:.02,az:0,at:.16,bx:-.11,by:-.02,bz:0,bt:.16},li=(i,e=0)=>Math.sin((i+e)*ci),Fs=i=>Math.abs(Math.sin(i*ci)),sl=i=>{let e=gs(i);return e*e*(3-2*e)},rl={step(i,e){let t=(i%4+4)%4,n=.2*e,s=t<1?sl(t*1.25):t<3?t<2?1:1-sl((t-2)*1.25):0,r=t<1?0:t<2?sl((t-1)*1.25):t<3?1:1-sl((t-3)*1.25),o=l=>.055*Math.sin(ci*gs(l%1*1.25)),a=li(i/2);return{x:n*(s+r)/2-n/2,z:-.045-.035*Fs(i+.5),yaw:.1*a,roll:.07*li(i),cy:-.22*a,cr:-.05*li(i),hn:-.05+.06*Fs(i),hy:.12*a,ax:.1+n*s-n/2,bx:-.1+n*r-n/2,az:t<1||t>=2&&t<3?o(t):0,bz:t>=1&&t<2||t>=3?o(t):0,rx:.25,ry:.25+.1*a,rz:.2+.07*Fs(i),lx:-.25,ly:.25-.1*a,lz:.2+.07*Fs(i+.5),rf:1,lf:1}},pump(i,e){let t=li(i/2),n=Math.floor(i/8)%2,s=Fs(i),r=n?.3:.74+.1*s,o=n?.74+.1*s:.24;return{x:.05*t*e,z:-.05-.055*s*e,roll:.06*t,yaw:.12*li(i/2,.5),cy:-.12*t,cl:.06+.04*s,hn:.1*s-.06,ax:.15,bx:-.15,ay:.05,by:-.05,rx:n?.25:.2,ry:n?.26:.12,rz:r,lx:n?-.2:-.25,ly:n?.12:.26,lz:o,rf:1,lf:1}},twist(i,e){let t=li(i),n=li(i,.5);return{z:-.085-.02*Math.abs(n),yaw:.42*t*e,cy:-.62*t*e,roll:.05*n,lean:.05,hn:.02,ax:.12,bx:-.12,at:.16-.42*t*e,bt:.16+.42*t*e,rx:.3,ry:.2-.13*t,rz:.16+.05*n,lx:-.3,ly:.2+.13*t,lz:.16-.05*n,rf:1,lf:1}},high(i,e){let t=li(i/2),n=Fs(i);return{x:.09*t*e,z:-.03-.045*n,roll:.09*t*e,cr:.07*t,hn:-.14,ht:.06*t,ax:.13,bx:-.13,az:.03*Math.max(0,-t),bz:.03*Math.max(0,t),rx:.24+.13*t,ry:.1,rz:.86+.05*n,lx:-.24+.13*t,ly:.1,lz:.86+.05*n,rf:1,lf:1}},sway(i,e){let t=li(i/2),n=li(i/2,.5);return{x:.065*t*e,y:.02*n,z:-.045-.02*Math.abs(t),roll:.13*t*e,yaw:.12*n,cr:-.12*t,cy:-.1*n,ht:.07*t,hn:.02,ax:.11,bx:-.12,az:.02*Math.max(0,-t),bz:.02*Math.max(0,t),rx:.3+.05*n,ry:.2+.06*t,rz:.3+.13*n,lx:-.3+.05*n,ly:.2-.06*t,lz:.3-.13*n,rf:1,lf:1}},lead(i){let e=li(i/4);return{x:.06*e,z:-.03-.012*Fs(i/2),roll:.05*e,cr:-.03*e,hn:.08,ax:.12,bx:-.12,az:.02*Math.max(0,-e),bz:.02*Math.max(0,e),rx:.15,ry:.3,rz:.16,lx:-.15,ly:.3,lz:.16,rf:1,lf:1}},follow(i){let e=li(i/4);return{x:-.06*e,z:-.03-.012*Fs(i/2),roll:-.05*e,cr:.03*e,hn:-.02,ht:.1,ax:.09,bx:-.09,az:.02*Math.max(0,e),bz:.02*Math.max(0,-e),rx:.13,ry:.3,rz:.5,lx:-.13,ly:.3,lz:.5,rf:1,lf:1}},mingle(i,e){let t=Math.sin(i*.55),n=Math.sin(i*.31+1),s=An(.93,.985,Math.sin(i*.37+e*5)),r=Math.max(0,Math.sin(i*.8+e*3))*Math.max(0,n);return{x:.025*t,z:-.012,roll:.035*t,yaw:.05*n,cy:.08*n,cr:-.03*t,hy:.3*Math.sin(i*.43+e),hn:.03-.16*s,ax:.11,bx:-.11,ay:.05,by:-.03,rx:.15-.1*s,ry:.29-.07*s,rz:.27+.29*s,lx:-.25,ly:.05+.22*r,lz:-.07+.3*r,rf:1,lf:r}}};rl.toe=rl.step;function sS(i,e,t,n){let s=Math.max(0,Math.sin(i*.5+e*7))**3*(t.quiet?.3:1),r=Math.sin(i*.33+e*3),o=t.table;return{...ms,seat:t.z,y:0,lean:0,cl:o?.1+.03*r:-.04+.02*r,cy:.06*r,hy:t.watch?.1*r:.42*Math.sin(i*.41+e*5),hn:o?.06:0,ht:.04*r,ax:.1,bx:-.1,ay:.4,by:.37,az:t.feet||0,bz:t.feet||0,at:.12,bt:.12,rx:.13+.06*s,ry:o?.43:.27+.06*s,rz:(o?.235:.155)+.17*s,lx:-.13,ly:o?.42:.25,lz:o?.235:.155,rf:1,lf:1,knee:1}}var Io=new Vt,NE=new Vt,rS=new Vt,Gn=Ot(),ug=Ot(),oS=Ot(),hg=Ot(),Jf=new yi,Tu=(i,e,t,n)=>(hg.copy(i).applyQuaternion(t),n.setFromUnitVectors(hg,e).multiply(t));function fg(i,e,t,n,s,r){Gn.copy(e).sub(i);let o=Gn.length(),a=(t+n)*.998;o>a&&(e.copy(i).addScaledVector(Gn,a/o),o=a),Gn.normalize();let l=gs((t*t+o*o-n*n)/(2*t*o),-1,1);return ug.copy(s).addScaledVector(Gn,-s.dot(Gn)).normalize(),r.copy(i).addScaledVector(Gn,t*l).addScaledVector(ug,t*Math.sqrt(1-l*l))}function aS(i,e){let{f:t,B:n,R:s}=i,r=t.s,o=s.J,a=i.Q,l=(h,d,x,M,m)=>{a[h].setFromEuler(Jf.set(-M,x,d,"ZYX")),m&&a[h].premultiply(a[m])},c=(h,d)=>{n[h].quaternion.copy(rS.copy(a[d]).invert().multiply(a[h]))},u=e.seat?e.seat+.085*r:o.hips.z+e.z*r;if(i.at.set(e.x*r,e.y*r,u),l("hips",e.yaw,e.roll,e.lean),l("spine",e.cy*.4,e.cr*.4,e.cl*.5,"hips"),l("chest",e.cy*.6,e.cr*.6,e.cl*.5,"spine"),Io.setFromEuler(Jf.set(-e.cl*.5-e.lean*.5,-(e.roll+e.cr)*.6,-(e.yaw+e.cy)*.75,"ZYX")),l("neck",e.hy*.35,e.ht*.4,e.hn*.4,"chest"),a.neck.multiply(Io),l("head",e.hy*.65,e.ht*.6,e.hn*.6,"neck"),!e.seat)for(let h=0;h<2;h++)for(let[d,x]of $f){let M=d==="R";Gn.copy(s.off["thigh"+d]).applyQuaternion(a.hips).add(i.at);let m=(M?e.ax:e.bx)*r-Gn.x,_=(M?e.ay:e.by)*r-Gn.y,y=(s.len["thigh"+d]+s.len["shin"+d])*.996,T=Math.sqrt(Math.max(.01,y*y-m*m-_*_))+o["foot"+d].z+(M?e.az:e.bz)*r;Gn.z>T&&(i.at.z-=Gn.z-T)}n.hips.position.copy(i.at),n.hips.quaternion.copy(a.hips),c("spine","hips"),c("chest","spine"),c("neck","chest"),c("head","neck");let f=i.p.chest.copy(s.off.spine).applyQuaternion(a.hips).add(i.at).add(Gn.copy(s.off.chest).applyQuaternion(a.spine));for(let[h,d]of $f){let x=h==="R",M=oS.set(x?e.rx:e.lx,x?e.ry:e.ly,x?e.rz:e.lz).multiplyScalar(r);e.seat||M.applyAxisAngle(Qb,(e.yaw+e.cy)*.6),M.x+=i.at.x,M.y+=i.at.y,M.z+=u;let m=gs((M.z-u-.45*r)/(.45*r));Io.setFromAxisAngle(jb,-d*.42*m),a["clav"+h].copy(a.chest).multiply(Io);let _=Gn.copy(s.off["arm"+h]).applyQuaternion(a["clav"+h]).add(i.s1.copy(s.off["clav"+h]).applyQuaternion(a.chest)).add(f),y=i.p["a"+h].copy(_),T=i.p.e,S=i.p.w.copy(M),w=m;i.pole.set(d*(.55+.5*w),-.55+.55*w,-.8+.2*w).applyQuaternion(a.chest),fg(y,S,s.len["arm"+h],s.len["fore"+h],i.pole,T),Tu(s.dir["arm"+h],i.d.copy(T).sub(y).normalize(),a["clav"+h],a["arm"+h]),Tu(s.dir["fore"+h],i.d.copy(S).sub(T).normalize(),a["arm"+h],a["fore"+h]);let b=x?e.rf:e.lf;b&&(Io.setFromAxisAngle(s.dir["fore"+h],-d*b*(.9-1.1*m)),a["fore"+h].multiply(Io)),a["hand"+h].copy(a["fore"+h]),c("clav"+h,"chest"),c("arm"+h,"clav"+h),c("fore"+h,"arm"+h),c("hand"+h,"fore"+h);let p=y.copy(s.off["thigh"+h]).applyQuaternion(a.hips).add(i.at),v=S.set((x?e.ax:e.bx)*r,(x?e.ay:e.by)*r,o["foot"+h].z+(x?e.az:e.bz)*r);e.seat&&(v.x+=i.at.x,v.y+=i.at.y),i.pole.set(d*(t.sex==="f"?.06:.16),1,e.seat?.6:0),e.seat||i.pole.applyQuaternion(a.hips),fg(p,v,s.len["thigh"+h],s.len["shin"+h],i.pole,T),Tu(s.dir["thigh"+h],i.d.copy(T).sub(p).normalize(),a.hips,a["thigh"+h]),Tu(s.dir["shin"+h],i.d.copy(v).sub(T).normalize(),a["thigh"+h],a["shin"+h]);let P=x?e.az:e.bz;a["foot"+h].setFromEuler(Jf.set(e.seat?0:-gs(P*5,0,.5),0,-d*((x?e.at:e.bt)-.16),"ZYX")),c("thigh"+h,"hips"),c("shin"+h,"thigh"+h),c("foot"+h,"shin"+h)}}var lS=[[-3.9,1.9,"step"],[-3.75,.75,"pump"],[-3.95,-.55,"high"],[-3.7,-1.75,"step"],[-2.75,2.5,"sway"],[-2.7,-2.6,"twist"],[-1.75,1.85,"pump"],[-1.55,-1.75,"sway"],[-2.6,.15,"twist"],[-1.3,.55,"step"]],cS=[[-2.75,1.3,40],[-2.5,-1.15,115],[-.95,-.6,80]],uS=[[-3.4,1.3,3],[-1.4,-1.2,3],[-1.4,1.2,3],[-3.4,-1.3,2],[4.35,.7,2,.46],[4.5,-.95,3,.5]];function dg({gl:i,sure:e,material:t,music:n}){let s=null,r=null,o=null,a=null,l=[],c=0,u=matchMedia("(prefers-reduced-motion:reduce)").matches,f=()=>{let w=new Uint8Array(16384);for(let p=0;p<64;p++)for(let v=0;v<64;v++){let P=Math.hypot(v-31.5,p-31.5)/32;w[(p*64+v)*4+3]=P<1?185*(1-P)**1.4:0}let b=new vi(w,64,64);return b.minFilter=b.magFilter=Wt,b.needsUpdate=!0,new Qt({color:0,map:b,transparent:!0,depthWrite:!1})};async function h(S,w,b){let[p,v]=await Promise.all([M(),e(()=>i.loadAsync(xn("hall_party.glb")))]);v.scene.updateMatrixWorld(!0);let P={...S.meta,vrange:p.vrange,specs:{...S.meta.specs,...p.specs,people_all:{color:[1,1,1],rough:.5}}},L=await t("people_all","V",P,S.env,"hall",S);b(L,"hall");let D=f(),O=new Zn(1,1);o=S;let W=new Ea([[0,0],[.034,0],[.034,.003],[.004,.01],[.0036,.1],[.014,.108],[.042,.126],[.05,.15]].map(N=>new ge(...N)),14).rotateX(ci/2),R=new Qt({color:9067044,transparent:!0,opacity:.42,side:rn,depthWrite:!1});r=[];for(let N of p.people){let H=v.scene.children.find(Ce=>Ce.name==="party_who_"+N.id);if(!H)continue;let F=[];H.traverse(Ce=>{if(!Ce.isMesh)return;let je=Ce.geometry;for(let He of["position","normal"]){let gt=je.attributes[He],Pt=new Float32Array(gt.count*3);for(let Tt=0;Tt<gt.count;Tt++)Pt[Tt*3]=gt.getX(Tt),Pt[Tt*3+1]=-gt.getZ(Tt),Pt[Tt*3+2]=gt.getY(Tt);je.setAttribute(He,new Ct(Pt,3))}F.push([je,p.specs[Ce.material.name.replace(/\.\d+$/,"")]||{color:[.3,.2,.2],rough:.6}])});let z=w(F,p);nS(z.attributes.color),tS(z,N);let{B:X,sk:I}=iS(N),B=new ar(z,L),Y=new zt,J=new yt(O,D),Z=new yt(W,R);B.add(X.hips),B.bind(I,new Ze),B.boundingSphere=new Tn(Ot(0,0,.95),1.35),J.scale.set(.95,.8,1),J.position.z=.012,J.renderOrder=1,Z.renderOrder=2;let ne={},ue={},be={},xe={},Ke={armR:"foreR",foreR:"handR",armL:"foreL",foreL:"handL",thighR:"shinR",shinR:"footR",thighL:"shinL",shinL:"footL"};for(let[Ce,je]of Sr)ne[Ce]=Ot(...N.J[Ce]),ue[Ce]=ne[Ce].clone(),je&&ue[Ce].sub(Ot(...N.J[je]));for(let Ce in Ke)xe[Ce]=ne[Ke[Ce]].clone().sub(ne[Ce]),be[Ce]=xe[Ce].length(),xe[Ce].normalize();let wt=xe.foreR.clone().multiplyScalar(.085*N.s);Z.position.copy(wt).add(Ot(-.035,0,-.06)),X.handR.add(Z),Y.add(B,J),Y.visible=!1;let _e=new zt;_e.rotation.x=-ci/2,_e.add(Y),S.group.add(_e),r.push({f:N,B:X,mesh:B,body:Y,flat:J,glass:Z,R:{J:ne,off:ue,len:be,dir:xe},Q:Object.fromEntries(Sr.map(([Ce])=>[Ce,new Vt])),at:Ot(),p:{chest:Ot(),e:Ot(),w:Ot(),aR:Ot(),aL:Ot()},s1:Ot(),d:Ot(),pole:Ot(),k:r.length,dx:0,dy:0,now:{...ms},seen:!1})}return r}async function d(S,w){let[b,p]=await Promise.all([M(),e(()=>i.loadAsync(xn("hall_rentals.glb")))]),v={...S.meta,vrange:b.vrange,specs:{...b.specs,...S.meta.specs}},P={},L=b.pieces.map(D=>({...D,meshes:[]}));p.scene.updateMatrixWorld(!0);for(let D of L){let O=p.scene.children.find(R=>R.name==="rental_"+D.kind),W=[];O?.traverse(R=>R.isMesh&&W.push(R));for(let R of W){let N=R.material.name.replace(/\.\d+$/,"");w(R.geometry,b),R.material=await(P[N]??=t(N,"V",v,S.env,"hall",S)),R.userData.V=!0,D.meshes.push(R)}}return L}let x=null,M=()=>x??=e(async()=>{let S=await fetch("./assets/hall_party.json");if(!S.ok)throw new Error(S.status);return S.json()}).catch(S=>{throw x=null,S}),m=(S,w,b)=>{let p=S.nav.main,v=Math.floor((w-p.x0)/p.cell),P=Math.floor((b-p.y0)/p.cell);return v>=0&&P>=0&&v<p.nx&&P<p.ny&&!p.b[v*p.ny+P]};function _(S,w,b){if(S.id!=="hall"||(a=w,!r))return;for(let R of r)R.body.visible=!1,R.go=null;if(l=[],!w||!b)return;let p=(R,N)=>S.nav.main.z+(()=>{let H=S.nav.main,F=Math.floor((R-H.x0)/H.cell),z=Math.floor((N-H.y0)/H.cell);return(H.h[F*H.ny+z]||0)*.005})(),v=[...r],P=()=>v.findIndex(R=>R.f.sex==="m"),L=()=>v.findIndex(R=>R.f.sex==="f"),D=(R,N)=>{let H=v.splice(R,1)[0];H&&(H.go={...N,z:p(N.x,N.y)},H.body.visible=!0,l.push(H))},O=Ro?11:16;if(w==="dance"){for(let[R,N,H]of cS){if(l.length+2>O||!m(S,R,N))continue;let F=H*ci/180,z=.235;D(P(),{x:R-Math.sin(F)*-z,y:N-Math.cos(F)*z,h:F,move:"lead",pair:[R,N]}),D(L(),{x:R+Math.sin(F)*-z,y:N+Math.cos(F)*z,h:F+ci,move:"follow",pair:[R,N]})}for(let[R,N,H]of lS)if(l.length<O&&m(S,R,N)){let F=l.length%3?Math.atan2(-(-2.5-R),0-N):ci/2;D(0,{x:R,y:N,h:F+(l.length*37%11-5)*.07,move:H})}}if(w==="mingle")for(let[R,N,H,F=.66]of uS)for(let z=0;z<H&&l.length<O;z++){let X=z/H*2*ci+R+N,I=R+F*Math.cos(X),B=N+F*Math.sin(X);m(S,I,B)&&D(0,{x:I,y:B,h:X+ci/2,move:"mingle",glass:!0})}let W=(R,N)=>{let H=S.items.filter(z=>z.p.kind===R&&!(R==="stool"&&S.people?.some(X=>X.here&&X.kind==="stool"&&X.seat===z.s&&!z.copy))),F=Math.max(1,H.length/(O-l.length));for(let z=0;z<H.length&&l.length<O;z+=F){let X=H[Math.floor(z)];D(0,{x:X.x+Math.sin(X.r)*-.02,y:X.y+Math.cos(X.r)*.02,h:N.face?N.face(X):X.r,sit:N})}};w==="dine"&&W("echair",{z:.482,table:!0}),w==="watch"&&W("echair",{z:.482,watch:!0,quiet:!0}),w==="show"&&W("stool",{z:.782,feet:.235,watch:!0,quiet:!0,face:()=>ci/2})}let y=(S,w,b)=>{let p={};for(let v in ms)p[v]=(S[v]??ms[v])+((w[v]??ms[v])-(S[v]??ms[v]))*b;return p};function T(S,w){if(!l.length)return;u||(c+=S);let b=n.on?n.beat():c*112/60;for(let p of l){let v=p.go,P=p.k*.618%1,L,D=v.h,O=v.x,W=v.y;if(v.sit)L=sS(c+P*40,P,v.sit,p.f.s);else if(v.move==="mingle")L={...ms,...rl.mingle(c+P*40,P)};else if(v.pair){L={...ms,...rl[v.move](b)};let F=b*.055+P*0,z=O-v.pair[0],X=W-v.pair[1];D+=F,O=v.pair[0]+z*Math.cos(F)-X*Math.sin(F),W=v.pair[1]+z*Math.sin(F)+X*Math.cos(F)}else{let F=["step","pump","sway","twist","high"],z=F.indexOf(v.move),X=b+p.k%4*.03,I=Math.floor((X+p.k*5)/16),B=gs((X+p.k*5-I*16)/1.5),Y=J=>({...ms,...rl[F[((z+J*(1+p.k%3))%5+5)%5]](X,.8+.4*P)});L=B<1?y(Y(I-1),Y(I),sl(B)):Y(I),D+=.35*Math.sin(b*ci/16+p.k)}let R=0,N=0;if(w&&!v.sit){let F=O-w[0],z=W-w[1],X=Math.hypot(F,z)||.01,I=Math.max(0,.85-X);R=F/X*I,N=z/X*I}let H=1-Math.exp(-S*5);p.dx+=(R-p.dx)*H,p.dy+=(N-p.dy)*H,p.body.position.set(O+p.dx,W+p.dy,v.z),p.body.rotation.z=D,p.flat.visible=!v.sit,p.glass.visible=!!v.glass,aS(p,L),p.flat.position.x=p.at.x,p.flat.position.y=p.at.y,v.glass&&p.glass.quaternion.copy(p.Q.handR).invert()}}return{facts:M,rentals:d,bring:(...S)=>s??=h(...S).catch(w=>{throw s=null,w}),settle:_,tick:T,get on(){return l.length>0},get kind(){return a},get list(){return l}}}var hS=["hall","sky"],fS=1.3,dS=[.016,.009,.008],pg="velvet-lodge-people",pS=/^(bar|highboy|drum|coffee|cardtable|tsec)$/;function mg({gl:i,sure:e,material:t,refresh:n,music:s}){let r=dg({gl:i,sure:e,material:t,music:s}),o=(p,v)=>{let P=p.attributes.color,L=new Float32Array(P.count*3);for(let D=0;D<P.count;D++)for(let O=0;O<3;O++){let W=P.getComponent(D,O);L[D*3+O]=(v.enc==="sqrt"?W*W:W)*fS+dS[O]/v.vrange}return p.setAttribute("color",new Ct(L,3)),p},a=new URLSearchParams(location.search).get("people"),l=null;try{l=sessionStorage.getItem(pg)}catch{}let c=a!==null?!/^(0|no|off|false)$/.test(a):l!=="0",u=new Set;async function f(p){u.add(p),!(!hS.includes(p.id)||!c)&&(p.folk??=h(p),p.people=await p.folk.catch(v=>(console.warn("The people did not load",v),p.folk=null,null)),p.people&&n(p))}async function h(p){let v=p.id,[P,L]=await Promise.all([e(async()=>{let z=await fetch(`./assets/${v}_people.json`);if(!z.ok)throw new Error(z.status);return z.json()}),e(()=>i.loadAsync(xn(`${v}_people.glb`)))]),D={...p.meta,vrange:P.vrange,specs:{...p.meta.specs,...P.specs,people_all:{color:[1,1,1],rough:.5}}},O={},W=z=>o(z,P),R=z=>P.specs[z]?.trans||P.specs[z]?.metal>=1,N=z=>O[z]??=t(z,"V",D,p.env,v,p).then(X=>(z==="people_all"&&x(X,v),X)),H=M(p),F={};L.scene.updateMatrixWorld(!0);for(let z of[...L.scene.children]){let[,X,I]=z.name.match(/_(who|shade)_(\w+)$/)||[];if(!I)continue;let B=[];z.traverse(ne=>ne.isMesh&&B.push(ne));let Y=F[I]??=new zt;if(X==="shade"){for(let ne of B){let ue=new yt(ne.geometry,H);ue.renderOrder=1,Y.add(ue)}continue}let J=ne=>ne.material.name.replace(/\.\d+$/,""),Z=B.filter(ne=>!R(J(ne)));Y.add(new yt(d(Z.map(ne=>[W(ne.geometry),P.specs[J(ne)]||{color:[.3,.2,.2],rough:.6}])),await N("people_all")));for(let ne of B)if(R(J(ne))){let ue=new yt(W(ne.geometry),await N(J(ne)));ue.material.transparent&&(ue.renderOrder=2),Y.add(ue)}}return P.people.filter(z=>F[z.id]).map(z=>{let X=-1;if(z.kind){let J=.7;p.src.forEach((Z,ne)=>{let ue=Math.hypot(Z.x-z.x,Z.y-z.y);Z.kind===z.kind&&ue<J&&(J=ue,X=ne)})}let I=new zt,B=new zt,Y=p.src[X];return I.add(F[z.id]),B.add(I),Y&&I.position.set(-Y.x,-Y.z,Y.y),B.visible=!1,z.kind&&!Y&&console.warn("No seat for",z.id,z.kind),{...z,seat:X,g:B}})}function d(p){let v=0,P=0;for(let[z]of p)v+=z.attributes.position.count,P+=z.index.count;let L=new Float32Array(v*3),D=new Float32Array(v*3),O=new Float32Array(v*3),W=new Float32Array(v*4),R=new Uint32Array(P),N=0,H=0;for(let[z,X]of p){let I=z.attributes.position,B=z.attributes.normal,Y=z.attributes.color;for(let J=0;J<I.count;J++){let Z=N+J;L.set([I.getX(J),I.getY(J),I.getZ(J)],Z*3),D.set([B.getX(J),B.getY(J),B.getZ(J)],Z*3),O.set([Y.getX(J),Y.getY(J),Y.getZ(J)],Z*3),W.set([...X.color,X.rough??.6],Z*4)}for(let J=0;J<z.index.count;J++)R[H++]=z.index.getX(J)+N;N+=I.count}let F=new Ht;for(let[z,X,I]of[["position",L,3],["normal",D,3],["color",O,3],["tint",W,4]])F.setAttribute(z,new Ct(X,I));return F.setIndex(new Ct(R,1)),F}function x(p,v){let P=p.onBeforeCompile;p.onBeforeCompile=(L,D)=>{P(L,D),L.vertexShader=`attribute vec4 tint; varying vec4 vTint;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = tint;`),L.fragmentShader=`varying vec4 vTint;
`+L.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb *= vTint.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor = vTint.a;")},p.customProgramCacheKey=()=>v+",V,people"}let M=p=>new Jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4,uniforms:{uCam:p.cut.uCam,uPl:p.cut.uPl,uN:p.cut.uN,uTop:p.cut.uTop},vertexColors:!0,vertexShader:"uniform mat4 uCam; varying vec3 w; varying float a; void main() { vec4 v = modelViewMatrix * vec4( position, 1. ); w = ( uCam * v ).xyz; a = color.r; gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec4 uPl[8]; uniform int uN; uniform float uTop; varying vec3 w; varying float a; void main() { if ( w.y > uTop ) discard; for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( w.y > uPl[ i ].w && dot( w.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } gl_FragColor = vec4( 0., 0., 0., a ); }"}),m=(p,v,P)=>[p*Math.cos(P)-v*Math.sin(P),p*Math.sin(P)+v*Math.cos(P)];function _(p,v,P){let L=p.p,D=L.cellSet??=new Set(Array.from({length:L.fp.length/2},(H,F)=>L.fp[F*2]*1e3+L.fp[F*2+1])),[O,W]=m(v-p.x,P-p.y,-p.r),R=Math.round(O/.05),N=Math.round(W/.05);for(let H=-1;H<=1;H++)for(let F=-1;F<=1;F++)if(D.has((R+H)*1e3+N+F))return!0;return!1}function y(p,v,P,L){let D=null,O=1.9;for(let W of p)if(W!==L&&pS.test(W.p.kind)){let R=Math.max(0,Math.hypot(W.x-v,W.y-P)-(W.p.kind==="bar"?1.2:0));R<O&&(O=R,D=W)}return D&&Math.atan2(D.y-P,D.x-v)}function T(p,v){S(p,v),p.id==="hall"&&(r.settle(p,p.event,c),p.event&&c&&r.bring(p,(P,L)=>d(P.map(([D,O])=>[o(D,L),O])),x).then(()=>r.settle(p,p.event,c)).catch(P=>console.warn("The party guests did not load",P)))}function S(p,v){if(!p.people)return;let P=[],L=p.src.map((D,O)=>({s:O,p:D,x:D.x,y:D.y,r:0}));for(let D of[...p.people].sort((O,W)=>(O.kind?1:0)-(W.kind?1:0)||(O.stand?1:0)-(W.stand?1:0))){let O=D.kind?p.items.find(I=>I.s===D.seat&&!I.copy):null,W=!O||v(O),R=p.src[D.seat],N=c&&(!D.kind||!!O),H=0;if(O){if(D.spin&&!W){let I=y(p.items,O.x,O.y,O),B=y(L,R.x,R.y,L[D.seat]);I!==null&&B!==null&&(H=I-B-O.r)}D.g.rotation.y=H,O.g.add(D.g)}else D.kind||p.group.add(D.g);let F=(I,B)=>{if(!O)return[I,B];let[Y,J]=m(I-R.x,B-R.y,O.r+H);return[O.x+Y,O.y+J]},z=F(D.px,D.py),X=D.feet.map(I=>F(...I));if(D.stand)for(let I=0;I<6.28;I+=.785)X.push([z[0]+.17*Math.cos(I),z[1]+.17*Math.sin(I)]);if(N){for(let I of p.items)if(I!==O&&I.p.level===D.level&&!(W&&v(I))&&X.some(B=>_(I,...B))){N=!1;break}}if(N&&!W){let I=p.nav[D.level],B=p.base[D.level].s;N=!X.some(([Y,J])=>{let Z=Math.floor((Y-I.x0)/I.cell),ne=Math.floor((J-I.y0)/I.cell);return Z<0||ne<0||Z>=I.nx||ne>=I.ny||B[Z*I.ny+ne]})}if(N){for(let I of P)if(I.level===D.level&&!(I.still&&W)&&[z,...X].some(B=>Math.hypot(B[0]-I.c[0],B[1]-I.c[1])<.36)){N=!1;break}}if(D.g.visible=D.here=N,!!N&&(P.push({level:D.level,c:z,still:W}),D.stand&&!D.behind)){let I=p.nav[D.level];for(let[B,Y]of[[I.b,.5],[I.c,.4]]){let J=Math.ceil(Y/I.cell),Z=Math.floor((z[0]-I.x0)/I.cell),ne=Math.floor((z[1]-I.y0)/I.cell);for(let ue=-J;ue<=J;ue++)for(let be=-J;be<=J;be++)Math.hypot(ue,be)*I.cell<=Y&&Z+ue>=0&&ne+be>=0&&Z+ue<I.nx&&ne+be<I.ny&&(B[(Z+ue)*I.ny+ne+be]=1)}}}}async function w(p=!c){c=p;try{sessionStorage.setItem(pg,c?"1":"0")}catch{}for(let v of u)v.people&&n(v);return c&&await Promise.all([...u].filter(v=>!v.people).map(f)),c}function b(p){let v=[...u].flatMap(P=>P.people||[]);for(let P of v)P.g.visible=!1;for(let P of r.list)P.body.visible=!1;try{return p()}finally{for(let P of v)P.g.visible=!!P.here;for(let P of r.list)P.body.visible=!0}}return{fest:r,rentals:p=>r.rentals(p,o),join:f,settle:T,toggle:w,without:b,get on(){return c}}}var Ru=[[1,.01,.03],[1,.01,.24],[1,.4,.1],[1,.012,.2]],wr=[[350,.97,1],[331,.95,1],[30,.72,1],[333,.96,1]],jf=["Walls","Accents","Lamps","Bar and beams"],gg="velvet-lodge-lights",Bs=["hall","sky","rebekah","pool","closets"],Qf=`uniform vec4 uL[4]; uniform vec4 uKz; uniform float uMix;
vec3 relight( vec3 c ) { if ( uMix <= 0. ) return c; float a = min( c.r, c.g / .40 ); vec3 q = c - a * vec3( 1., .40, .10 ); float w = q.r, b = max( 0., q.b ), t = smoothstep( .10, .24, b / max( w, 1e-4 ) );
  return mix( c, a * uL[2].rgb + w * mix( uL[0].rgb, uL[1].rgb, t ) + vec3( 0., max( 0., q.g ), max( 0., b - w * mix( .03, .24, t ) ) ), uMix ); }
vec3 reglow( vec3 e, vec4 z, float k ) { return mix( e, mix( e * k, max( e.r, max( e.g, e.b ) ) * z.rgb, z.a ), uMix ); }
`,ks={Velvet:null,Midnight:[[226,.92,1.15],[272,.86,1.1],[30,.72,.7],[205,.95,1]],Ultraviolet:[[276,.92,1.15],[314,.92,1.1],[24,.8,.6],[288,.95,1.1]],Emerald:[[152,.93,.95],[178,.92,1],[36,.76,.9],[140,.95,.9]],Sunset:[[16,.96,1],[336,.92,1],[30,.8,1],[24,.95,1]],Peacock:[[188,.92,1],[306,.9,1.1],[32,.75,.8],[186,.95,1]],"Rose gold":[[346,.62,.9],[22,.74,.9],[28,.68,1],[340,.66,.9]],Candlelit:[[24,.88,.34],[30,.82,.3],[28,.8,1],[26,.9,.35]]},Eu=["Velvet","Midnight","Sunset","Ultraviolet","Peacock","Emerald"],Po={drift:["Drift","Colors wander slowly around the wheel"],swap:["Swap","Walls and accents trade colors"],pulse:["Pulse","Lights breathe with the music"],party:["Party","New colors every few bars, beams on the move"],ember:["Fireside","Low, uneven, like a fire"]},Au=new De,xg=i=>.2126*i[0]+.7152*i[1]+.0722*i[2];function mS([i,e,t],n){let s=a=>{let l=(a+i/60)%6;return 1-e*Math.max(0,Math.min(l,4-l,1))};Au.setRGB(s(5),s(3),s(1),Et);let r=[Au.r,Au.g,Au.b],o=t*Math.min(1.5,(xg(Ru[n])/xg(r))**.55);return r.map(a=>a*o)}var ol=([i,e,t],n=1)=>{let s=r=>{let o=(r+i/60)%6;return Math.round(255*n*(1-e*Math.max(0,Math.min(o,4-o,1))))};return`rgb(${s(5)},${s(3)},${s(1)})`},gS=i=>.5+.22*Math.sin(i*1.7)+.16*Math.sin(i*3.1+1.3)+.12*Math.sin(i*5.3+4.1);function _g({S:i,PLACES:e,music:t,toast:n,changed:s}){let r=Object.fromEntries(Bs.map(I=>[I,{z:[null,null,null,null],prog:null,speed:1,ball:!0,beams:!0,cur:Ru.map((B,Y)=>[...B,0,1]),u:{uL:{value:Ru.map(B=>new ct(...B,0))},uKz:{value:new ct(1,1,1,1)},uMix:{value:0}}}]));try{let I=JSON.parse(localStorage.getItem(gg))||{};for(let B of Bs){let Y=I[B],J=r[B];if(!Y)continue;let Z=ne=>Array.isArray(ne)&&ne.length===3&&ne.every(Number.isFinite);J.z=J.z.map((ne,ue)=>Z(Y.z?.[ue])?Y.z[ue]:null),J.prog=Po[Y.prog]?Y.prog:null,J.speed=Math.max(.5,Math.min(2,+Y.speed||1)),J.ball=Y.ball!==!1,J.beams=Y.beams!==!1}}catch{}let o=0,a=()=>{clearTimeout(o),o=setTimeout(()=>{try{localStorage.setItem(gg,JSON.stringify(Object.fromEntries(Bs.map(I=>{let{z:B,prog:Y,speed:J,ball:Z,beams:ne}=r[I];return[I,{z:B,prog:Y,speed:J,ball:Z,beams:ne}]}))))}catch{}},250)},l=()=>!i.place||e[i.place].room==="out",c=()=>l()?Bs:[e[i.place].room],u=I=>!!r[I]&&r[I].z.some(Boolean),f=(I,B)=>B?I.every((Y,J)=>Y&&B[J]&&Y.every((Z,ne)=>Math.abs(Z-B[J][ne])<.01)):I.every(Y=>!Y),h=0;function d(I){h+=I;let B=1-Math.exp(-I*4.5);for(let Y of Bs){let J=r[Y],Z=J.prog,ne=(t.on?t.beat():h*112/60*(Z==="party"?1:.68))*J.speed,ue=J.z.map((_e,Ce)=>_e||wr[Ce]),be=J.z.map(_e=>_e?1:0),xe=[1,1,1,1];if(Z==="drift"){let _e=ne*3.75;ue=ue.map((Ce,je)=>je===2?Ce:[(Ce[0]+_e)%360,Math.max(.8,Ce[1]),Ce[2]]),be=[1,1,be[2],1]}if(Z==="swap"&&(Math.sin(ne*Math.PI/4)>0&&(ue=[ue[1],ue[0],ue[2],ue[0]]),be=[1,1,be[2],1]),Z==="pulse"){let _e=.5+.5*Math.cos(ne*Math.PI);xe=[.55+.55*_e,1.1-.55*_e,1,.6+.5*_e]}if(Z==="party"){let _e=Math.floor(ne/8);ue=(ks[Eu[(_e%Eu.length+Eu.length)%Eu.length]]||wr).map((He,gt)=>gt===2?ue[2]:He),be=[1,1,be[2],1];let je=.5+.5*Math.cos(ne*Math.PI);xe=[.75+.35*je,1.1-.35*je,1,.7+.45*je]}if(Z==="ember"){let _e=h*J.speed;xe=[0,1,2,3].map(Ce=>.45+.65*gS(_e*(Ce===2?1.6:1)+Ce*2.4))}let Ke=0;J.cur.forEach((_e,Ce)=>{let je=be[Ce]?mS(ue[Ce],Ce):Ru[Ce];for(let He=0;He<3;He++)_e[He]+=(je[He]*xe[Ce]-_e[He])*B;_e[3]+=(be[Ce]-_e[3])*B,_e[4]+=(xe[Ce]-_e[4])*B,Ke+=Math.abs(_e[3])+Math.abs(_e[4]-1),J.u.uL.value[Ce].set(_e[0],_e[1],_e[2],_e[3])}),J.u.uKz.value.set(...J.cur.map(_e=>_e[4]));let wt=Z||be.some(Boolean);J.u.uMix.value+=((wt||Ke>.02?1:0)-J.u.uMix.value)*B,!wt&&J.u.uMix.value<.004&&(J.u.uMix.value=0)}}let x=I=>{let B=r.hall,Y=B.u.uMix.value;return Y<=0?null:[B.cur[[3,1,3,0][I]],Y*Math.max(B.cur[3][3],B.cur[1][3],B.cur[0][3]),B.cur[3][4]]},M=I=>document.querySelector(I),m=M("#wheel"),_=m.getContext("2d"),y=M("#dim"),T=M("#speed"),S=M("#zones"),w=0,b=()=>r[c()[0]],p=()=>l()||e[i.place]?.room==="hall",v=()=>b().z[w]||wr[w],P=document.createElement("canvas");{let I=P.width=P.height=m.width,B=P.getContext("2d"),Y=B.createImageData(I,I),J=I/2-4;for(let Z=0;Z<I;Z++)for(let ne=0;ne<I;ne++){let ue=ne+.5-I/2,be=Z+.5-I/2,xe=Math.hypot(ue,be),Ke=(Math.atan2(be,ue)*180/Math.PI+450)%360,wt=Math.min(1,xe/J),_e=je=>{let He=(je+Ke/60)%6;return 255*(1-wt*Math.max(0,Math.min(He,4-He,1)))},Ce=(Z*I+ne)*4;Y.data[Ce]=_e(5),Y.data[Ce+1]=_e(3),Y.data[Ce+2]=_e(1),Y.data[Ce+3]=255*Math.max(0,Math.min(1,J-xe+.5))}B.putImageData(Y,0,0)}let L=(I,B)=>{let Y=m.width,J=(Y/2-4)*B,Z=(I-90)*Math.PI/180;return[Y/2+Math.cos(Z)*J,Y/2+Math.sin(Z)*J]};function D(){let I=m.width,B=b();_.clearRect(0,0,I,I),_.drawImage(P,0,0),_.strokeStyle="#d9a65a",_.lineWidth=4,_.beginPath(),_.arc(I/2,I/2,I/2-3,0,7),_.stroke(),jf.forEach((ne,ue)=>{if(ue===w||ue===3&&!p())return;let be=B.z[ue]||wr[ue],[xe,Ke]=L(be[0],be[1]);_.beginPath(),_.arc(xe,Ke,8,0,7),_.fillStyle=ol(be),_.fill(),_.lineWidth=3,_.strokeStyle="rgba(24,6,8,.85)",_.stroke()});let Y=v(),[J,Z]=L(Y[0],Y[1]);_.beginPath(),_.arc(J,Z,17,0,7),_.fillStyle=ol(Y),_.fill(),_.lineWidth=6,_.strokeStyle="#1b0808",_.stroke(),_.lineWidth=3.5,_.strokeStyle="#fff3d8",_.stroke(),m.setAttribute("aria-valuenow",Math.round(Y[0])),m.setAttribute("aria-valuetext",`${jf[w]}: hue ${Math.round(Y[0])} degrees, strength ${Math.round(Y[1]*100)}%`)}function O(){if(!i.place)return;let I=b(),B=l();w===3&&!p()&&(w=0);for(let Y of document.querySelectorAll(".whose"))Y.textContent=B?"All rooms":e[i.place].label;[...S.children].forEach((Y,J)=>{Y.hidden=J===3&&!p(),Y.setAttribute("aria-checked",J===w),Y.tabIndex=J===w?0:-1,Y.style.setProperty("--c",ol(I.z[J]||wr[J]))}),y.value=Math.round(v()[2]*100),M("#dimout").textContent=y.value+"%";for(let Y of M("#presets").children)Y.setAttribute("aria-pressed",c().every(J=>f(r[J].z,ks[Y.dataset.p])));for(let Y of M("#programs").children)Y.setAttribute("aria-pressed",c().every(J=>r[J].prog===Y.dataset.g));M("#pace").hidden=!I.prog,T.value=I.speed*100,M("#rig").hidden=!p(),M("#rig [data-k=ball]").setAttribute("aria-pressed",r.hall.ball),M("#rig [data-k=beams]").setAttribute("aria-pressed",r.hall.beams),M("#every").hidden=B,D()}let W=I=>{for(let B of c())I(r[B],B);a(),O(),s(c())},R=(I,B,Y)=>W(J=>{J.z[w]=[(I%360+360)%360,Math.max(0,Math.min(1,B)),Y??(J.z[w]||wr[w])[2]]}),N=(I,B,Y={})=>{let J=document.createElement("button");J.type="button",J.textContent=I,J.onclick=B;for(let Z in Y)J.setAttribute(Z,Y[Z]);return J};jf.forEach((I,B)=>S.append(N(I,()=>{w=B,O()},{role:"radio"}))),S.addEventListener("keydown",I=>{let B={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[I.key];if(!B)return;I.preventDefault();let Y=p()?4:3;w=(w+B+Y)%Y,O(),S.children[w].focus()});for(let I in ks){let B=ks[I]||wr,Y=N(I,()=>{W(J=>{J.z=ks[I]?ks[I].map(Z=>[...Z]):[null,null,null,null],J.prog==="party"&&(J.prog=null)}),n(I)},{"data-p":I});Y.style.setProperty("--a",ol(B[0],Math.min(1,.35+.65*B[0][2]))),Y.style.setProperty("--b",ol(B[1],Math.min(1,.35+.65*B[1][2]))),M("#presets").append(Y)}for(let I in Po)M("#programs").append(N(Po[I][0],()=>{let B=!c().every(Y=>r[Y].prog===I);W(Y=>Y.prog=B?I:null),n(B?Po[I][0]+" on":Po[I][0]+" off")},{"data-g":I,title:Po[I][1]}));let H=!1,F=I=>{let B=m.getBoundingClientRect(),Y=I.clientX-B.left-B.width/2,J=I.clientY-B.top-B.height/2;R(Math.atan2(J,Y)*180/Math.PI+90,Math.hypot(Y,J)/(B.width/2-2))};m.addEventListener("pointerdown",I=>{H=!0;try{m.setPointerCapture(I.pointerId)}catch{}F(I)}),m.addEventListener("pointermove",I=>H&&F(I));for(let I of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(I,()=>H=!1);m.addEventListener("keydown",I=>{let B=v(),Y={ArrowRight:[5,0],ArrowLeft:[-5,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[I.key];Y&&(I.preventDefault(),R(B[0]+Y[0],B[1]+Y[1]))}),y.addEventListener("input",()=>{let I=v();R(I[0],I[1],y.value/100)}),T.addEventListener("input",()=>W(I=>I.speed=T.value/100)),M("#rig").addEventListener("click",I=>{let B=I.target.closest("button")?.dataset.k;B&&(r.hall[B]=!r.hall[B],a(),O())}),M("#every").onclick=()=>{let I=b();for(let B of Bs)r[B]!==I&&Object.assign(r[B],{z:I.z.map(Y=>Y&&[...Y]),prog:I.prog,speed:I.speed});a(),s(Bs),n("Every room matches the "+e[i.place].label)},M("#asbuilt").onclick=()=>{W(I=>{I.z=[null,null,null,null],I.prog=null,I.speed=1}),n("Back to the original lights")},M("#corner").addEventListener("keydown",I=>{(/^Arrow|^(Home|End|Page)/.test(I.key)&&/INPUT|CANVAS/.test(I.target.tagName)||/^Arrow/.test(I.key)&&I.target.closest("#zones,.tabs"))&&I.stopPropagation()});let z=null;return{mood:(I,B)=>{let Y=r.hall;I===void 0?(Object.assign(Y,z||{z:[null,null,null,null],prog:null,speed:1}),z=null):(z??={z:Y.z.map(J=>J&&[...J]),prog:Y.prog,speed:Y.speed},Y.z=ks[I]?ks[I].map(J=>[...J]):[null,null,null,null],Y.prog=B||null,Y.speed=1),a(),O(),s(["hall"])},u:I=>r[I]?.u,rooms:r,tick:d,beam:x,sync:O,custom:u,get moving(){let I=r[i.room?.id];return l()?Bs.some(B=>r[B].prog):!!I?.prog}}}var ed=76,Hi=60/ed,Ei=i=>440*2**((i-69)/12),Cu=[[41,[56,60,63,67]],[46,[56,60,62,67]],[39,[55,58,62,65]],[44,[55,60,63,67]],[38,[56,60,65,68]],[43,[53,59,63,68]],[36,[55,58,62,63]],[36,[52,58,61,63]]],yg=[60,63,65,67,70,72,75];function vg(){let i="lounge",e,t,n,s,r,o,a=!1,l=0,c=0,u=0;function f(){e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=0,n=e.createBiquadFilter(),n.type="lowpass",n.frequency.value=5200,s=e.createStereoPanner();let w=e.createDynamicsCompressor();n.connect(s).connect(t).connect(w).connect(e.destination);let b=e.sampleRate*1.7,p=e.createBuffer(2,b,e.sampleRate);for(let D=0;D<2;D++){let O=p.getChannelData(D);for(let W=0;W<b;W++)O[W]=(Math.random()*2-1)*(1-W/b)**3.2}let v=e.createConvolver(),P=e.createGain();v.buffer=p,P.gain.value=.22,r=e.createGain(),r.gain.value=.8,r.connect(v).connect(P).connect(n),r.connect(n),o=e.createBuffer(1,e.sampleRate,e.sampleRate);let L=o.getChannelData(0);for(let D=0;D<L.length;D++)L[D]=Math.random()*2-1}function h(w,b,p,v,P,L=.006,D=0){let O=e.createOscillator(),W=e.createGain();O.type=w,O.frequency.value=b,W.gain.setValueAtTime(0,p),W.gain.linearRampToValueAtTime(P,p+L),W.gain.exponentialRampToValueAtTime(4e-4,p+v);let R=O;if(D){let N=e.createBiquadFilter();N.type="lowpass",N.frequency.value=D,R=O.connect(N)}R.connect(W).connect(r),O.start(p),O.stop(p+v+.05)}let d=(w,b,p,v)=>{h("sine",Ei(w),b,p,v,.008),h("sine",Ei(w)*2.003,b,p*.45,v*.22,.004),h("triangle",Ei(w)*.999,b,p*.8,v*.18,.01,1400)},x=(w,b,p,v)=>{h("triangle",Ei(w),b,p,v,.012,420),h("sine",Ei(w),b,p,v*.7,.01)};function M(w,b,p,v){let P=e.createBufferSource(),L=e.createBiquadFilter(),D=e.createGain();P.buffer=o,L.type="bandpass",L.frequency.value=v,L.Q.value=.7,D.gain.setValueAtTime(0,w),D.gain.linearRampToValueAtTime(p,w+.012),D.gain.exponentialRampToValueAtTime(4e-4,w+b),P.connect(L).connect(D).connect(r),P.start(w,Math.random()*.4),P.stop(w+b+.02)}let m=[[41,[60,63,67,68]],[41,[60,63,67,68]],[44,[60,63,67,70]],[46,[58,62,65,68]]],_=[72,0,75,72,0,70,0,68,0,70,72,0,67,0,0,0];function y(w){let b=e.createOscillator(),p=e.createGain();b.frequency.setValueAtTime(125,w),b.frequency.exponentialRampToValueAtTime(44,w+.11),p.gain.setValueAtTime(.42,w),p.gain.exponentialRampToValueAtTime(4e-4,w+.3),b.connect(p).connect(n),b.start(w),b.stop(w+.32)}function T(w){let b=c>>2,[p,v]=m[(b>>1)%4],P=c%4,L=Hi/2,D=Math.random;y(w),M(w+L,.07,.1,8200),M(w+L*.5,.03,.035,9e3),M(w+L*1.5,.03,.035,9e3),P%2&&M(w,.16,.17,1900),h("sawtooth",Ei(p-12),w,L*.8,.1,.006,380),h("sawtooth",Ei(p),w+L,L*.8,.12,.006,620),P===3&&h("sawtooth",Ei(p+7),w+L*1.5,L*.4,.08,.006,620);for(let O of v)(P===0||P===2)&&h("sawtooth",Ei(O),w+L,L*.55,.018,.006,2300),P===1&&h("sawtooth",Ei(O),w+L*1.5,L*.4,.014,.006,2e3),P===0&&h("triangle",Ei(O-12),w,Hi*3.8,.012,.3,900);if((b>>2)%2)for(let O=0;O<2;O++){let W=_[(c*2+O)%16];W&&d(W,w+O*L,L*1.3,.045)}}function S(){for(l<e.currentTime&&(l=e.currentTime+.08);l<e.currentTime+.7;){if(i==="dance"){T(l),l+=Hi,c++;continue}let w=c%8,[b,p]=Cu[(c>>3)%Cu.length],v=Cu[((c>>3)+1)%Cu.length][0],P=l,L=Hi*.64,D=Math.random;x(w===7?v+(D()<.5?1:-1):b+[0,7,12,7,0,3,7,0][w],P,Hi*.95,.2),(w===0||w===5||w===3&&D()<.4)&&p.forEach((O,W)=>d(O,P+W*.012+(w?L:0),Hi*(w?1.4:3.2),.045)),(c>>5)%2&&D()<.42&&d(yg[D()*yg.length|0]+12,P+(D()<.5?0:L),Hi*1.5,.05),M(P,.22,w%2?.055:.028,w%2?2600:3800),M(P+L,.1,.022,6500),w%4===0&&h("sine",52,P,.22,.13,.004),l+=Hi,c++}}return{get on(){return a},get style(){return i},set style(w){w!==i&&(i=w,ed=w==="dance"?112:76,Hi=60/ed)},beat(){return c-(l-e.currentTime)/Hi},toggle(){return e||f(),a=!a,a?(e.resume(),S(),u||=setInterval(S,180)):(clearInterval(u),u=0),t.gain.setTargetAtTime(0,e.currentTime,.2),a},hear(w,b,p){if(!e)return;let v=e.currentTime;t.gain.setTargetAtTime(a?(p?.28:.95)/(1+w*.085):0,v,.25),n.frequency.setTargetAtTime(p?420:5200,v,.25),s.pan.setTargetAtTime(b*.55,v,.15)}}}var bg=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Sg=i=>new Int16Array(bg(i).buffer),td={low:"halls",high:"upper"},Iu=([i,e],t,n)=>{let s=new Uint32Array(bg(i).buffer),r=Sg(e),o=new n(t),a=0;return s.forEach((l,c)=>{o.fill(r[c],a,a+l),a+=l}),o},xS=30,Mg=null;function wg(i){return Mg??=i(async()=>{let e=await fetch("./assets/building.json");if(!e.ok)throw new Error(e.status);return e.json()}).then(e=>({...e,to:e.to.map(t=>td[t]||t),doors:e.doors.map(([t,n,s,r,o])=>({a:td[t]||t,b:td[n]||n,x:s,y:r,z:o}))})).catch(e=>(console.warn("Doorways unavailable, rooms stay separate",e),Mg=null,null))}var Tg=i=>Object.fromEntries(Object.entries(i.maps).map(([e,t])=>{let n=t.nx*t.ny;return[e,{...t,name:e,b:Iu(t.b,n,Uint8Array),c:Iu(t.c,n,Uint8Array),h:Iu(t.h,n,Int16Array),g:Iu(t.g,n,Uint8Array)}]}));function Eg(i,e,t=xS){let n=i.nx+2*t,s=i.ny+2*t,r=n*s,o={...i,nx:n,ny:s,x0:i.x0-t*i.cell,y0:i.y0-t*i.cell,b:new Uint8Array(r).fill(1),c:new Uint8Array(r).fill(1),s:new Uint8Array(r).fill(1),h:new Int16Array(r),g:new Uint8Array(r)};for(let c=0;c<i.nx;c++){let u=c*i.ny,f=(c+t)*s+t;for(let h of"bcsh")o[h].set(i[h].subarray(u,u+i.ny),f)}let a=(c,u)=>c>=0&&u>=0&&c<i.nx&&u<i.ny&&!i.b[c*i.ny+u],l=Sg(e);for(let c=0;c<l.length;c+=4){let u=l[c]+t,f=l[c+1]+t;if(u<0||f<0||u>=n||f>=s)continue;let h=u*s+f;if(!(!l[c+3]&&a(u-t,f-t))){o.b[h]=0,o.h[h]=l[c+2],o.g[h]=l[c+3];for(let d=-1;d<2;d++)for(let x=-1;x<2;x++)u+d>=0&&f+x>=0&&u+d<n&&f+x<s&&(o.c[(u+d)*s+f+x]=0)}}return o}function nd(i){if(i.part)return i.part;let e=i.part=new Uint8Array(i.b.length),t=0;for(let n=0;n<e.length;n++){if(i.b[n]||e[n]||i.g?.[n])continue;let s=[n];for(e[n]=++t;s.length;){let r=s.pop(),o=r%i.ny;for(let a of[r-i.ny,r+i.ny,o?r-1:-1,o<i.ny-1?r+1:-1])a>=0&&a<e.length&&!e[a]&&!i.b[a]&&Math.abs(i.h[a]-i.h[r])<=60&&(e[a]=t,i.g?.[a]||s.push(a))}if(t>250)break}return e}function Ag(i,e){let t={[e]:0},n=[e];for(;n.length;){let s=n.shift();for(let r of i[s]||[])r in t||(t[r]=t[s]+1,n.push(r))}return t}var Lu=[["Mood lighting",1],["Candlelight",.55],["Lights up",2.6]],Nu={uT:{value:0},uBall:{value:1},uGlow:{value:1}},_S=matchMedia("(prefers-reduced-motion:reduce)").matches,_d=1.727,Ve=i=>document.querySelector(i),tn=Ve("#c"),Vs=new URLSearchParams(location.search),ft={outside:{label:"Outside",room:"out",level:"main",views:{"Pearl Street":{v:[2.6,-27.5,0,-15,6.6]},"Front door":{v:[.5,-20.6,-.1,-15,2.5]},Corner:{v:[20.5,-29,2,-8,6.6]},"Stained glass":{v:[20.6,3.2,7.7,6.4,6.4],sign:[7.95,7,10.9]}}},ballroom:{label:"Ballroom",room:"hall",level:"main",views:{Entrance:{v:[6.75,-.2,-3,0,1.9]},"The Bar":{v:[4.45,-2.2,.7,.7,1.05],sign:[1.5,0,2.55]},"Window lounge":{v:[-.75,.35,-4.4,3.5,1],sign:[-2.95,2.7,1.75]},"Picture lounge":{v:[-.75,-.35,-4.4,-3.5,1.1],sign:[-2.95,-2.7,1.75]},Stage:{v:[-1.5,0,-7.4,0,2.1],sign:[-6.9,0,4.85]},"Stained glass":{v:[3.4,-3.55,-1.6,5.2,2.1],sign:[1.76,6,5.5]},Balcony:{to:"mezzanine"},"View from the balcony":{to:"mezzanine"}}},mezzanine:{label:"Ballroom",name:"Balcony",part:"ballroom",room:"hall",level:"gallery",views:{Balcony:{v:[-5,-7.4,3.4,-6.6,5],sign:[-.7,-7,6]},"Card table":{v:[-1.55,-7.75,-3.45,-6.8,5],sign:[-3.29,-6.86,6]},"View from the balcony":{v:[2.35,-7.3,-2.6,2.2,1.6],sign:[2.4,-6.7,6]}}},halls:{label:"Entrance Hall",room:"out",level:"low",views:{"Entrance hall":{v:[.55,-1.6,-5.2,-2,5.5],sign:[-2.6,-2.2,6.5]},"Front stairs":{v:[0,-12.9,0,-5.5,5]},"Small room":{v:[6.7,-1.2,3.2,-3.4,5.4],sign:[5,-2.6,6.4]}}},upper:{label:"3rd Floor Hall",room:"out",level:"high",views:{"3rd-floor hall":{v:[-5.3,-6.9,-.4,-5.4,9.5],sign:[-2.2,-5.2,10.2]},"Short hall":{v:[-3.9,-7,-3.95,-10,9.5]},"Top of the balcony stairs":{v:[-6.9,1.5,-6.3,8,9.4]}}},sky:{label:"Sky Lounge",room:"sky",level:"main",views:{Entrance:{v:[.8,2.585,5.4,-.6,1.35]},"Brass tables":{v:[2,-3.3,6.9,3.6,1.15],sign:[4.25,-3.25,1.35]},"Plant wall":{v:[3.7,3.3,3.7,6.4,1.75],sign:[3.7,6.2,3.55]},"City windows":{v:[5.6,4.4,1.6,-4.5,1.2],sign:[3.7,-6.5,3.35]},"Music corner":{v:[2.35,-2.1,3.7,-5.7,.75],sign:[3.75,-5.4,1.95]}}},rebekah:{label:"Rebekah Room",room:"rebekah",level:"main",views:{Entrance:{v:[.45,1.3,-.2,-3.2,1.2]},"Leather sofas":{v:[3.2,-.55,-3.2,-.62,1.2],sign:[.55,-.85,1.45]},"Wing chairs":{v:[-.55,-.45,-2.5,-3,.95],sign:[-2.16,-2.75,1.75]},"Wine corner":{v:[.3,.95,-2.4,2.9,1],sign:[-1.95,2.6,1.7]},"Fig and olive trees":{v:[1.2,.95,-3.4,.1,1.2],sign:[-3.3,.1,2.75]}}},pool:{label:"Pool Room",room:"pool",level:"main",views:{Entrance:{v:[-2.75,2.35,6,-1.6,1.15]},"Velvet tables":{v:[-6.45,1.35,1,-.55,1.05],sign:[2.07,.06,1.62]},"Cue racks":{v:[.35,1.55,2,3.4,1.55],sign:[1.66,3.3,2.3]},"Leather lounge":{v:[-2.95,-1.75,-7,.6,1.1],sign:[-6.2,0,2.2]},"Pearl Street windows":{v:[6.6,-2.25,-2.5,-2.6,1.3],sign:[1.75,-3.3,2.6]}}},closets:{label:"Closets",room:"closets",level:"main",views:{Entrance:{v:[.1,-5.95,-.1,4.5,1.45]},Closets:{v:[.36,-1.4,-.44,.9,1.25],sign:[-.2,.4,2.55]},"Balcony stairs":{v:[.12,-3.4,-.15,-7.2,1.35],sign:[-.2,-6.5,2.35]},"Tower door":{v:[.2,4.2,.1,7.8,1.3],sign:[.14,7.6,2.4]}}}},Wg={outside:[["halls",[0,-15.5,2.95],"Go inside"]],halls:[["ballroom",[-4.7,-.75,6.45]],["closets",[-6.7,-1.1,6.45]],["pool",[-2.3,-7.8,6.5]],["pool",[6.38,-7.8,6.5]],["upper",[-6.8,-2.6,6.6],"Up to the 3rd floor"],["outside",[0,-8.6,5.3],"Down to the street"]],upper:[["sky",[.1,-5.6,10.4]],["rebekah",[-3.95,-7.9,10.4]],["mezzanine",[-6.5,1.7,10.2],"To the balcony"],["halls",[-6.6,-5.4,8.9],"Down to the 2nd floor"]],ballroom:[["mezzanine",[-1.6,-6.2,5.35],"Up to the balcony"],["sky",[6.8,-5.45,3.1]],["pool",[6.8,-5.45,3.75]],["closets",[-6.4,-6,2.3]],["outside",[6.8,-5.45,2.45],"Go outside"]],mezzanine:[["ballroom",[1.5,0,2.7],"Down to the floor"]],sky:[["ballroom",[.25,2.67,3.1]],["rebekah",[.25,2.67,2.45]]],rebekah:[["ballroom",[.47,1.75,2.75]],["sky",[.47,1.75,2.1]]],pool:[["ballroom",[-2.3,3.25,2.5]],["closets",[-2.3,3.25,1.95]]],closets:[["ballroom",[.55,6.45,1.95]],["pool",[.55,-7.4,1.95]]]},Rg=(i,e,t,n)=>({w:t,h:n,c:[i,e],to:(s,r)=>[(r-e)/t+.5,(s-i)/n+.5],from:(s,r)=>[(r-.5)*n+i,(s-.5)*t+e],north:Math.PI/2}),Gi={hall:{at:[.888,7,4.3],turn:-Math.PI/2,cut:"ballroom"},sky:{at:[0,-8.185,8.15],turn:0,cut:"sky"},rebekah:{at:[-3.73,-11.34,8.15],turn:0,cut:"rebekah"},pool:{at:[0,-11.36,4.3],turn:0,cut:"pool"},closets:{at:[-6.595,6.925,4.3],turn:0,cut:"closets"}},yS={ballroom:[.9,7,7.6],sky:[3.7,-8.2,11],rebekah:[-3.73,-11.9,11],pool:[0,-11.6,7.2],closets:[-6.5,7.5,7.4]},vS={3:{Balcony:[-6.1,8.5,9.7],"Stairs from 2nd floor":[-5.3,-6.9,8.6],Kitchen:[-2.2,-3.2,9.3],"Sky Lounge entrance":[-.4,-5.6,9.2],"Bathroom  ":[-1.3,-7.9,9.2],"Short hall":[-3.26,-8.7,9.2],"Balcony stairs":[-6.3,.4,9.3]},2:{"Entrance hall":[-2.4,-2.3,5.2],"Stairs to 3rd floor":[-6.85,-4.7,6.1],"Balcony stairs":[-6.6,.4,6.3],"Small room":[4.9,-2.7,5.2],Bathroom:[2.1,-1.7,5.3],"Bathroom ":[2.1,-5.4,5.3],"Very small room":[6.6,-6.1,5.3]}},Cg=i=>({src:i,w:15.8,h:32,c:[0,-.6],to:(e,t)=>[e/15.8+.5,(15.4-t)/32],from:(e,t)=>[(e-.5)*15.8,15.4-t*32],north:0}),zs={halls:Cg("halls_plan_low"),upper:Cg("halls_plan_high"),outside:{src:"out_plan_main",span:30,w:42,h:54,c:[2,-5],to:(i,e)=>[(i-2)/42+.5,.5-(e+5)/54],from:(i,e)=>[(i-.5)*42+2,(.5-e)*54-5],north:0},ballroom:{src:"hall_plan_main",...Rg(0,0,13.4,16.2)},mezzanine:{src:"hall_plan_gallery",...Rg(0,-1,15.4,16.2)},sky:{src:"sky_plan_main",w:7.8,h:13.6,c:[3.68,0],to:(i,e)=>[(i-3.68)/7.8+.5,.5-e/13.6],from:(i,e)=>[(i-.5)*7.8+3.68,(.5-e)*13.6],north:0},rebekah:{src:"rebekah_plan_main",w:7.6,h:7.6,c:[0,0],to:(i,e)=>[i/7.6+.5,.5-e/7.6],from:(i,e)=>[(i-.5)*7.6,(.5-e)*7.6],north:0},pool:{src:"pool_plan_main",w:15.2,h:7.4,c:[0,0],to:(i,e)=>[i/15.2+.5,.5-e/7.4],from:(i,e)=>[(i-.5)*15.2,(.5-e)*7.4],north:0},closets:{src:"closets_plan_main",w:3,h:16.4,c:[0,0],to:(i,e)=>[i/3+.5,.5-e/16.4],from:(i,e)=>[(i-.5)*3,(.5-e)*16.4],north:0}},yd={out:{min:[-14,0,-20],max:[14,14,24],box:[[-60,-.3,-60],[60,60,60]]},hall:{min:[-7.65,0,-6.3],max:[7.65,9.15,6.3]},sky:{min:[0,0,-6.65],max:[7.36,4.65,6.65]},rebekah:{min:[-3.62,0,-3.5],max:[3.62,4.45,3.5]},pool:{min:[-7.36,0,-3.475],max:[7.36,3.45,3.485]},closets:{min:[-.87,0,-7.8],max:[.645,3.42,7.97]}},MS=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,e])=>[i*.7071,e*.7071,8.35,1.25]),Ri={outside:{top:99,plan:40,walls:[],look:[.5,0,5.2],r:17,az:.72,pol:1},ballroom:{top:6.7,plan:3.55,walls:[[0,1,5.75,1.25],[0,-1,7.42,4],[1,0,6.9,1.25],[-1,0,5.95,1.25],...MS],look:[0,-.9,1.5],r:7.6,az:1.78,pol:.92},mezzanine:{},sky:{top:3.6,plan:3.3,walls:[[0,1,6.15,1.25],[0,-1,6.3,1.25],[1,0,7.12,1.25],[-1,0,-.22,1.25]],look:[3.68,0,.7],r:6,az:2.6,pol:.8},rebekah:{top:3.4,plan:3.3,notch:[-.26,1.86],walls:[[0,1,3.44,1.1],[0,-1,3.44,1.1],[1,0,3.5,1.1],[-1,0,3.56,1.1]],look:[0,-.4,.7],r:4.6,az:-.5,pol:.8},pool:{top:2.96,plan:2.9,walls:[[0,1,3.4,1.1],[0,-1,3.4,1.1],[1,0,7.3,1.1],[-1,0,7.3,1.1]],look:[0,0,.6],r:7.6,az:.35,pol:.8},closets:{top:3.2,plan:3.2,walls:[[0,1,7.74,1.1],[0,-1,7.86,1.1],[1,0,.62,1.1],[-1,0,.4,1.1]],look:[0,0,.6],r:7.4,az:1.25,pol:.8}};Ri.mezzanine={...Ri.ballroom,plan:5.75};Ri.halls=Ri.upper=Ri.outside;var Er=()=>g.place==="halls"||g.place==="upper",bS=`uniform float uMood; uniform vec4 uLamp[12];
vec3 lanterns( vec3 p, vec3 n ) { vec3 L = vec3( .10, .035, .045 ) * ( .8 + .2 * n.y );
  for ( int i = 0; i < 12; i ++ ) { vec3 d = uLamp[ i ].xyz - p; float q = dot( d, d ); if ( q > 30. || abs( d.y ) > 3.4 ) continue; float f = 1. - q / 30.; L += vec3( 1., .47, .19 ) * uLamp[ i ].w * f * f * ( .22 + .78 * max( 0., dot( n, d ) / sqrt( q ) ) ) / ( .35 + q ); }
  return L; }
`,SS=()=>({uCam:{value:new Ze},uPl:{value:Array.from({length:8},()=>new ct)},uN:{value:0},uTop:{value:99},uKeep:{value:0},uOut:{value:Array.from({length:8},()=>new ct)},uOutN:{value:0},uBk:{value:new ge(99,99)},uLamp:{value:Array.from({length:12},()=>new ct)},uMood:{value:0}}),Un={uOpen:{value:0},uWall:{value:0},uLow:{value:0},uIn:{value:0},uSide:{value:new ct},uDay:{value:1},uMood:{value:0},uLamp:{value:Array.from({length:12},()=>new ct)}};{let i=it.tonemapping_pars_fragment,e=i.replace("color = AgXOutsetMatrix * color;",`color = AgXOutsetMatrix * color;
  color = pow( max( color, vec3( 0. ) ), vec3( 1.24 ) ); { float l = dot( color, vec3( .2126, .7152, .0722 ) ); color = l + 1.12 * ( color - l ); }`);i===e&&console.warn("AgX look patch did not apply"),it.tonemapping_pars_fragment=e}var Cn=new fu({canvas:tn,antialias:!1,powerPreference:"high-performance"}),Fo=Math.min(devicePixelRatio,2);Cn.setPixelRatio(Fo);var _s=new la,Xg=new De(459267);_s.background=Xg;var We=new an(66,1,.05,110);We.rotation.order="YXZ";var ys=new Mu(Cn,new jt(4,4,{type:cn,samples:4}));ys.addPass(new bu(_s,We));var wS=new Ao(new ge(4,4),.16,.55,1.1);ys.addPass(wS);ys.addPass(new Su);var qg=new dr,Hu=new mu,Yg=new _u().setDecoderPath("./vendor/draco/");Hu.setDRACOLoader(Yg);Yg.preload();var TS=new So(Cn),ES=Math.min(8,Cn.capabilities.getMaxAnisotropy()),Lo={},xs={},Je={};async function Ws(i,e=3){for(let t=1;;t++)try{return await i()}catch(n){if(t>=e)throw n;await new Promise(s=>setTimeout(s,350*t))}}function Do(i,e,t=1,n=0){let s=i+e+t+n;return Lo[s]||(Lo[s]=Ws(()=>qg.loadAsync(i)).then(r=>(r.flipY=!1,r.wrapS=r.wrapT=n?Fn:Pi,r.repeat.set(t,t),r.colorSpace=e?Et:Si,r.channel=n,r.anisotropy=ES,r)),Lo[s].catch(()=>delete Lo[s])),Lo[s]}async function AS(i){let e=await Ws(()=>new fr().loadAsync(i)),t=document.createElement("canvas"),n=t.width=e.width,s=t.height=e.height,r=t.getContext("2d");r.drawImage(e,-n/4,0),r.drawImage(e,n*3/4,0);let o=new ro(t);o.mapping=_r,o.colorSpace=Et;let a=TS.fromEquirectangular(o);return o.dispose(),a.texture}async function vd(i,e,t,n,s,r){let o=t.specs[i]||{color:[.4,.3,.2],rough:.6},a=new is({name:i}),l=T=>xn("tex/"+T),c=1/(o.scale||1);a.color.setRGB(...o.tex?o.tint||[1,1,1]:o.color),a.roughness=o.rtex?1:Math.max(o.rough,o.metal?.3:0),a.metalness=o.metal||0;let u=[];o.tex&&u.push(Do(l(o.tex),!0,c).then(T=>a.map=T)),o.rtex&&u.push(Do(l(o.rtex),!1,c).then(T=>a.roughnessMap=T)),o.ntex&&u.push(Do(l(o.ntex),!1,c).then(T=>{a.normalMap=T,a.normalScale.setScalar((o.ns??1)*(o.metal?.45:1))})),o.es&&(a.emissive.setRGB(...o.etex?[1,1,1]:o.emit),a.emissiveIntensity=o.es,o.etex&&(a.color.setScalar(.02),u.push(Do(l(o.etex),!0,c).then(T=>a.emissiveMap=T))));let f=e!=="V";f?(u.push(Do(xn(`${t.room}_lm_${e}.jpg`),!0,1,1).then(T=>a.lightMap=T)),a.lightMapIntensity=t.lm[e]*Math.PI):a.vertexColors=!0,o.trans&&(a.transparent=!0,a.depthWrite=!1,a.opacity=o.alpha?Math.min(.8,o.alpha+.25):i==="glass_clear"?.34:i.startsWith("glass")?.24:.82,i.startsWith("glass")||a.color.multiplyScalar(.6),a.roughness=.05),/leaf|rose|petal|glass_(panel|lun)|rug_runner|screen/.test(i)&&(a.side=rn),s==="out"&&Math.abs(o.rough-.92)<.005&&(a.side=rn),a.envMap=n,a.envMapIntensity=t.probe.range*(o.metal?1:.85);let h=yd[s],d=t.probe.pos,x=new De(...o.sheen_t||[1,1,1]).multiplyScalar((o.sheen||0)*.5),M=s==="hall"&&i==="brass_flute",m=s!=="out"&&i==="led_amber",_=s!=="out"&&/^(shade_glow|alabaster_glow|opal_glow|bulb|amber_bulb|rshade|lamp_amber|lens_core|lens_glow)$/.test(i),y=/^(flame|wax_glow)$/.test(i)&&!matchMedia("(prefers-reduced-motion:reduce)").matches;return a.onBeforeCompile=T=>{Object.assign(T.uniforms,Nu,s==="out"?{}:Vn.u(s),r.cut,s==="out"?Un:{},e==="A"?{uLM0:r.uLM0,uHas0:r.uHas0,uMask:r.uMask,uBox:r.uBox}:{},{uMin:{value:new V(...h.box?.[0]||h.min)},uMax:{value:new V(...h.box?.[1]||h.max)},uProbe:{value:new V(d[0],d[2],-d[1])},uSheen:{value:x}});let S=it.lights_fragment_maps.replace("vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );",e!=="A"?"$&":`$&
      if ( uHas0 > 0. ) { vec3 mp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; vec4 mk = texture2D( uMask, vec2( mp.x - uBox.x, - mp.z - uBox.y ) / uBox.zw ); float keep = mp.y > 3.75 ? mk.g : mix( mk.r, 1., smoothstep( 1.9, 3.6, mp.y ) ); lightMapTexel = mix( texture2D( uLM0, vLightMapUv ), lightMapTexel, keep ); }`).replace("vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;",s==="out"?"$&":"vec3 lightMapIrradiance = relight( lightMapTexel.rgb ) * lightMapIntensity;").replace("iblIrradiance += getIBLIrradiance( geometryNormal );","")+(s==="out"?"":`
      if ( uOutN > 0 ) { vec3 bp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, bn = ( uCam * vec4( normal, 0. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( bp.xz, uOut[ i ].xy ) > uOut[ i ].z - .15 && dot( bn.xz, uOut[ i ].xy ) > .5 ) { irradiance = max( irradiance, vec3( 1., .93, .82 ) * uOut[ i ].w ); if ( uMood > 0. ) irradiance = lanterns( bp, bn ) * uMood; break; } } if ( bp.x > uBk.x && - bp.z > uBk.y && max( bn.x, - bn.z ) > .5 ) irradiance = max( irradiance, vec3( 1.4, 1.3, 1.15 ) ); }`).replace("radiance += iblRadiance;",o.metal?(s==="out"?"iblRadiance *= mix( .10, 1., uDay ); ":"iblRadiance = relight( iblRadiance ); ")+`radiance += mix( iblRadiance, ${s==="out"?"dot( iblRadiance, vec3( .45, .45, .1 ) )":"mix( dot( iblRadiance, vec3( .45, .45, .1 ) ), max( iblRadiance.r, max( iblRadiance.g, iblRadiance.b ) ) * .5, uMix )"} * vec3( 1.75, 1.02, .40 ), ${s==="out"?".7":"mix( .7, .45, uMix )"} ) * 1.05;`:(s==="out"?"iblRadiance *= mix( .04, 1., uDay ); ":"iblRadiance = relight( iblRadiance ); ")+"radiance += iblRadiance * mix( .22, 1., smoothstep( 0., 1.1, dot( irradiance, vec3( .3, .5, .2 ) ) ) );");T.fragmentShader=(s==="out"?"":Qf)+bS+`uniform float uT, uBall, uGlow; uniform mat4 uCam; uniform vec4 uPl[8]; uniform int uN, uOutN; uniform vec2 uBk; uniform vec4 uOut[8]; uniform float uTop, uKeep; uniform vec3 uMin, uMax, uProbe, uSheen;
`+(s==="out"?`uniform float uOpen, uWall, uLow, uIn, uDay; uniform vec4 uSide;
`:"")+(e==="A"?`uniform sampler2D uLM0, uMask; uniform vec4 uBox; uniform float uHas0;
`:"")+T.fragmentShader.replace("#include <clipping_planes_fragment>",s==="out"?`if ( uOpen > 0. || uWall > 0. ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; bool nn = cp.z < .93; float fl = nn ? ( cp.x < -5.5 ? mix( 7.95, 6.45, uLow ) : 4.16 ) : mix( cp.x > -.12 ? 8.02 : 9.75, 6.45, uLow ), base = nn ? 5.55 : mix( 9.4, 5.55, uLow );
        if ( cp.x > -7.4 && cp.x < ( uSide.x > 0. ? 7.25 : 7.4 ) && cp.z > -14.86 && cp.z < ( uSide.z > 0. ? 14.6 : 14.86 ) ) { if ( cp.y > mix( 17., fl, uOpen ) ) discard; }
        else if ( cp.y > mix( 17., mix( 4.45, base, uOpen ), cp.y < 13.3 ? uWall : uOpen ) && cp.z < 16.3 && cp.z > -23. && cp.x > -7.94 && cp.x < 9.2 && ( uSide.x > 0. && cp.x >= 7.25 || uSide.y > 0. && cp.x <= -7.4 || uSide.z > 0. && cp.z >= 14.6 || uSide.w > 0. && cp.z <= -14.86 ) ) discard; }`:"if ( uTop < 90. || uN > 0 ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( cp.y > uTop ) discard; bool st = uKeep > 0. && ( cp.x > 7.95 || cp.x + cp.z > 12.84 && cp.z < 6.6 || cp.x > 6.2 && cp.x < 7.85 && cp.z > 5.7 && cp.z < 8.25 || cp.x > 5.4 && cp.x < 7.85 && cp.z > 6.6 && cp.z < 8.25 && cp.y < 4.9 ); if ( ! st ) for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( cp.y > uPl[ i ].w && dot( cp.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } }").replace("#include <alphatest_fragment>",s!=="out"&&/leaf|fern|frond|palm/.test(i)?`#include <alphatest_fragment>
	if ( uOutN > 0 ) { vec3 lp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( lp.xz, uOut[ i ].xy ) > uOut[ i ].z ) discard; } }`:"#include <alphatest_fragment>").replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>",M?`#include <emissivemap_fragment>
        { vec3 gp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, gn = ( uCam * vec4( normal, 0. ) ).xyz; if ( gp.y < 1.02 && gp.y > .06 ) { vec2 gr = normalize( ( gp.xz - vec2( 1.5, 0. ) ) / vec2( 1.9, 3.3 ) ); float gh = 1. - ( gp.y - .06 ) / .96, gs = pow( saturate( dot( normalize( gn.xz + 1e-4 ), gr ) ), 14. ); totalEmissiveRadiance += mix( vec3( 1., .012, .20 ), uL[3].rgb, uMix ) * ( .10 + .75 * gs ) * pow( clamp( gh, 0., 1. ), 1.3 ) * uGlow; } }`:y?`#include <emissivemap_fragment>
        { vec3 fp = floor( ( uCam * vec4( - vViewPosition, 1. ) ).xyz * 7. ); float ph = fract( sin( dot( fp.xz, vec2( 12.99, 78.23 ) ) ) * 43758.5 ) * 6.28; totalEmissiveRadiance *= .9 + .11 * sin( uT * 5.3 + ph ) + .08 * sin( uT * 11.7 + ph * 3. ) + .05 * sin( uT * 23. + ph * 5. ); }`:"#include <emissivemap_fragment>"+(_?`
totalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[2], uKz.z );`:m?`
totalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[3], uKz.w );`:"")).replace("#include <envmap_physical_pars_fragment>",it.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = normalize( ( uCam * vec4( reflectVec, 0. ) ).xyz );
         vec3 wp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, mm = max( ( uMax - wp ) / reflectVec, ( uMin - wp ) / reflectVec ); float tt = min( min( mm.x, mm.y ), mm.z );
         if ( tt > 0. ) reflectVec = normalize( wp + reflectVec * tt - uProbe );`)).replace("#include <lights_fragment_maps>",(f?"":`irradiance += ${s==="out"?"vColor.rgb":"relight( vColor.rgb )"} * ${(t.vrange*Math.PI).toFixed(4)};
`)+S+(s==="out"?`
if ( uOpen > 0. || uWall > 0. || uIn > 0. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( abs( ip.x ) < 7.62 && abs( ip.z ) < 15.05 && ip.y > ( uIn > 0. ? .05 : 4.1 ) ) { vec3 wn = ( uCam * vec4( normal, 0. ) ).xyz; irradiance = max( irradiance, vec3( 1.5, 1.25, 1.05 ) * ( .9 + .14 * wn.x + .14 * wn.y + .07 * wn.z ) * max( uIn, max( uOpen, uWall ) ) ); } }
	if ( uMood > 0. || uDay < 1. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, wn = ( uCam * vec4( normal, 0. ) ).xyz; irradiance *= uDay; bool indoors = abs( ip.x ) < 7.62 && ip.z < 14.86 && ip.z > - 15.2 && ip.y < 13.9;
	  if ( ! indoors ) irradiance += vec3( .035, .045, .085 ) * ( 1. - uDay ); else { irradiance += lanterns( ip, wn ) * uMood; } }`:s==="hall"?`
if ( uKeep > 0. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( ip.x > 7.95 || ip.x + ip.z > 12.84 && ip.z < 6.6 || ip.x > 6.2 && ip.x < 7.85 && ip.z > 5.7 && ip.z < 8.25 ) irradiance = max( irradiance, vec3( 2.6, 2.2, 1.85 ) ); }`:"")+(s!=="hall"?"":`
      if ( uBall > 0. ) {              // light thrown round the room by the mirror ball
        vec3 bw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz - vec3( -6.30, 4.02, 0. ), bm = ( uCam * vec4( normal, 0. ) ).xyz; float bl = length( bw ); vec3 bd = bw / bl;
        float la = asin( bd.y ) * 11., row = floor( la ), lat = ( row + .5 ) / 11., n = max( 5., floor( 62. * cos( lat ) ) ), lo = fract( atan( bd.z, bd.x ) / 6.28318 + uT * .011 ) * n, h = fract( sin( row * 91.7 + mod( floor( lo ), n ) * 47.3 ) * 43758.5 );
        vec2 q = vec2( ( fract( lo ) - .5 ) * 6.28318 / n * cos( lat ), ( fract( la ) - .5 ) / 11. ) + ( vec2( fract( h * 7. ), fract( h * 13. ) ) - .5 ) * .03;
        float px = .0095, spot = ( 1. - smoothstep( px, px * 1.9, length( q ) ) ) * step( .42, h ) * max( 0., - dot( bd, bm ) );
        if ( bl > .5 ) irradiance += relight( mix( vec3( 1., .10, .34 ), vec3( 1., .50, .30 ), step( .8, h ) ) ) * spot * uBall * 9. / ( 3. + bl * bl * .10 );
      }`)+`
vec3 gIrr = irradiance;`).replace("#include <opaque_fragment>",`outgoingLight += uSheen * gIrr * pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 3. ) * .16;
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>[s,e,o.metal?1:0,y?1:0,M?1:0,_?1:m?2:0,/leaf|fern|frond|palm/.test(i)?1:0].join(),await Promise.all(u),a}function RS(i){let e=i.attributes.position,t=i.attributes.color,n=new Map,s=o=>`${Math.round(e.getX(o)*500)},${Math.round(e.getY(o)*500)},${Math.round(e.getZ(o)*500)}`,r=o=>t.getX(o)+t.getY(o)+t.getZ(o);for(let o=0;o<e.count;o++){let a=s(o),l=n.get(a);(l===void 0||r(o)<r(l))&&n.set(a,o)}for(let o=0;o<e.count;o++){let a=n.get(s(o));r(o)>2.2*r(a)&&t.setXYZ(o,1.6*t.getX(a),1.6*t.getY(a),1.6*t.getZ(a))}}function CS(i){let e=i.attributes.position,t=i.attributes.color,n=[],s=[];for(let o=0;o<e.count;o++){let a=e.getY(o);a>.4055&&a<.45?s.push(o):a>.37&&a<=.4055&&n.push(o)}let r=s.map(o=>{let a=-1,l=.12;for(let c of n){let u=(e.getX(o)-e.getX(c))**2+(e.getZ(o)-e.getZ(c))**2;u<l&&(l=u,a=c)}return a});s.forEach((o,a)=>{let l=r[a];l>=0&&t.setXYZ(o,t.getX(l),t.getY(l),t.getZ(l))})}var Kg=[];function IS(i){let e=new _a(.55,.035,8.5,28,1,!0).translate(0,4.25,0);for(let[t,n,s]of[[-4.15,16714320,0],[-2.3,7999743,1.7],[2.3,16714320,3.1],[4.15,16734740,4.6]]){let r=new yt(e,new Jt({transparent:!0,depthWrite:!1,side:rn,blending:hs,uniforms:{c:{value:new De(n)},k:{value:1}},vertexShader:"varying float h, e; void main() { h = position.y / 8.5; vec4 v = modelViewMatrix * vec4( position, 1. ); vec3 n = normalize( normalMatrix * vec3( normal.x, 0., normal.z ) ); e = abs( dot( n, normalize( - v.xyz ) ) ); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h, e; void main() { gl_FragColor = vec4( c * k * .34 * pow( clamp( e, 0., 1. ), 1.6 ) * pow( clamp( 1. - h, 0., 1. ), 1.7 ) * smoothstep( 0., .015, h ), 1. ); }"}));r.position.set(-5.3,.56,-t),r.renderOrder=3,r.frustumCulled=!1,r.userData={p:s,s:Math.sign(t),own:new De(n)},i.add(r),Kg.push(r)}}var Ig=2,Pg=2,Pu=1,PS=new De;function LS(i){let e=!_S||Vn.moving,t=g.lights===2,n=Vn.rooms.hall,s=(o,a)=>(o+=((a?1:0)-o)*.06,o<.01?0:o);e&&(Ig+=i,Pg+=i*(n.prog==="party"?2.6*n.speed:1)),Nu.uT.value=Ig,Nu.uBall.value=s(Nu.uBall.value,!t&&n.ball),Pu=s(Pu,!t&&n.beams);let r=Pg;Kg.forEach((o,a)=>{let{p:l,s:c,own:u}=o.userData,f=Vn.beam(a);o.visible=Pu>0&&(!g.over||g.place!=="outside"),o.material.uniforms.c.value.copy(u),o.material.uniforms.k.value=Pu*(f?1+(f[2]-1)*f[1]:1),f&&o.material.uniforms.c.value.lerp(PS.setRGB(f[0][0],f[0][1],f[0][2]),f[1]),o.rotation.set(c*(.3+.3*Math.sin(r*.21+l)),0,-.62-.22*Math.sin(r*.17+l*2),"XYZ")})}var Ou=new Set,Zg=(i,e)=>{for(let t of i.needs??[]){if(Ou.has(t))continue;Ou.add(t);let n=new Image;n.crossOrigin="anonymous",e&&(n.fetchPriority="low"),n.src=xn(t)}},Lg=0;function NS(){if(clearTimeout(Lg),Ro||Fu.matches||navigator.connection?.saveData)return;let i=g.place;Lg=setTimeout(async()=>{for(let[e]of Wg[i]??[]){let t=ft[e].room;if(g.place!==i)return;if(!(xs[t]||t==="out"||Ou.has(t))){Ou.add(t);try{let n=await(await fetch(`./assets/${t}.json`,{priority:"low"})).json();Zg(n,!0),await(await fetch(xn(`${t}.glb`),{priority:"low"})).arrayBuffer(),await(await fetch(xn(`${t}_probe.jpg`),{priority:"low"})).blob()}catch{}}}},6e3)}var cl=[],Rn=null;async function Rr(i){return xs[i]?xs[i]:xs[i]=(async()=>{let e=await Ws(async()=>{let c=await fetch(`./assets/${i}.json`);if(!c.ok)throw new Error(c.status);return c.json()});Zg(e);let[t,n,s]=await Promise.all([Ws(()=>Hu.loadAsync(xn(`${i}.glb`),c=>c.total&&cd(.75*c.loaded/c.total))),AS(xn(`${i}_probe.jpg`)),wg(Ws)]);Rn=s;let r={},o=[],a={id:i,meta:e,env:n,mats:r,group:t.scene,cut:SS(),uLM0:{value:null},uHas0:{value:0},uMask:{value:null},uBox:{value:new ct(0,0,1,1)}};t.scene.traverse(c=>{if(!c.isMesh)return;let u=(c.name+" "+c.parent.name).match(/_(A|B|V)(?=_|\s|\d|$)/)[1],f=c.material.name.replace(/\.\d+$/,""),h=u+f;i!=="out"&&u==="V"&&/pouf|velvet|pillow|leather|walnut/.test(f)&&RS(c.geometry),i==="sky"&&u==="V"&&/pouf|velvet_(wine|rust)|pillow_cream/.test(f)&&CS(c.geometry),r[h]??=vd(f,u,e,n,i,a),o.push(r[h].then(d=>{c.material=d,d.transparent&&(c.renderOrder=2)})),c.matrixAutoUpdate=!1,c.updateMatrix()}),await Promise.all(o),i==="hall"&&IS(t.scene),cd(.95);let l={};for(let c of e.nav)l[c.name]={...c,h:Uint8Array.from(atob(c.h),u=>u.charCodeAt(0)),b:Uint8Array.from(atob(c.b),u=>u.charCodeAt(0)),c:Uint8Array.from(atob(c.c),u=>u.charCodeAt(0)),s:Uint8Array.from(atob(c.s),u=>u.charCodeAt(0))};if(s){for(let c in s.patch[i])l[c]=Eg(l[c],s.patch[i][c],i==="out"?0:void 0);i==="out"&&Object.assign(l,Tg(s))}if(a.nav=l,i==="out")a.sky=await Ws(()=>qg.loadAsync(xn("tex/day_sky.jpg"))),a.sky.mapping=_r,a.sky.colorSpace=Et;else{let c=g.room;a.crowd=Ys,Mt.attach(a,t.scene),Mt.restore(),Mt.leave(),c?.src&&Mt.enter(c);let u=Gi[i];a.site=new Ze().makeRotationY(u.turn).setPosition(u.at[0],u.at[2],-u.at[1]),a.inv=a.site.clone().invert()}if(i!=="out"){let c=Ys.join(a);window.__ready||!cl?await c:cl.push(c)}return Je[i]=a,g.room&&fl(),a})()}var cd=i=>Ve("#bar i").style.width=(i*100).toFixed(0)+"%",g={back:null,goal:null,roll:0,rise:0,detour:null,side:0,balk:0,jam:0,push:null,place:null,view:null,room:null,nav:null,x:0,y:0,h:0,yaw:0,pitch:0,path:null,face:null,aim:null,steer:!1,follow:!1,body:0,pace:0,phase:0,pull:0,tour:null,eye:_d,over:!1,lights:0,lit:1,arrange:!1,doll:!1,floor:3,level:"main",dirty:new Set},Fe={t:new V,az:0,pol:1,d:10},Gt={t:1,p:new V,q:new Vt,f:66},Mt=lg({scene:_s,cam:We,canvas:tn,S:g,material:vd,tex:Do,toast:i=>xt.toast(i),onName:(i,e)=>{i.id==="hall"&&p0(e,!0)},onChange:i=>{for(let e in ft)ft[e].room===i.id&&g.dirty.add(e);g.room===i&&g.nav&&!ei(g.x,g.y)?.free&&([g.x,g.y]=hl(g.x,g.y))}}),Ys=mg({gl:Hu,sure:Ws,material:vd,music:{get on(){return di.on},beat:()=>di.beat()},refresh:i=>Mt.refresh(i)}),vn=new Set,al=i=>Math.atan2(Math.sin(i),Math.cos(i)),Fu=matchMedia("(max-width:860px)"),Ks=(i,e)=>{let t=g.nav,n=Math.floor((i-t.x0)/t.cell),s=Math.floor((e-t.y0)/t.cell);return n<0||s<0||n>=t.nx||s>=t.ny?-1:n*t.ny+s};function ei(i,e){let t=Ks(i,e);return t<0?null:{free:!g.nav.b[t],h:g.nav.h[t]*.005}}var Md=()=>g.rise>.9,ud=(i,e,t=ei(g.x,g.y))=>{if(Md()){let s=Ks(i,e);return s>=0&&!g.nav.c[s]}let n=ei(i,e);return n&&n.free&&(!t||Math.abs(n.h-t.h)<.3)};function hl(i,e){for(let t=0;t<4;t+=.05)for(let n=0;n<6.283;n+=.2){let s=i+t*Math.cos(n),r=e+t*Math.sin(n);if(ei(s,r)?.free)return[s,r]}return[i,e]}var ul=0,Jg=(i,e)=>ul&&i.g&&i.g[e]&&i.g[e]!==ul;function DS(i,e,t,n){let s=Math.hypot(t-i,n-e),r=Math.ceil(s/.04),o=ei(i,e);for(let a=1;a<=r;a++){let l=ei(i+(t-i)*a/r,e+(n-e)*a/r);if(!l||!l.free||Math.abs(l.h-o.h)>.3||ul&&Jg(g.nav,Ks(i+(t-i)*a/r,e+(n-e)*a/r)))return!1;o=l}return!0}function bd(i,e,t=1e9){let n=g.nav,s=n.nx*n.ny,r=new Float32Array(s).fill(1e9),o=new Int32Array(s).fill(-1),a=new Uint8Array(s),l=[],[c,u]=hl(g.x,g.y),f=Ks(c,u),h=Math.floor(f/n.ny),d=f%n.ny,x=(i-n.x0)/n.cell,M=(e-n.y0)/n.cell,m=v=>Math.hypot(Math.floor(v/n.ny)-x,v%n.ny-M),_=(v,P)=>{let L=l.push([v,P])-1;for(;L;){let D=L-1>>1;if(l[D][0]<=l[L][0])break;[l[D],l[L]]=[l[L],l[D]],L=D}},y=()=>{let v=l[0],P=l.pop();if(l.length){l[0]=P;let L=0;for(;;){let D=2*L+1;if(D>=l.length||(D+1<l.length&&l[D+1][0]<l[D][0]&&D++,l[D][0]>=l[L][0]))break;[l[D],l[L]]=[l[L],l[D]],L=D}}return v[1]},T=f,S=m(f);for(r[f]=0,_(S,f);l.length;){let v=y();if(a[v])continue;a[v]=1;let P=m(v);if(P<S&&(S=P,T=v,P<1))break;let L=Math.floor(v/n.ny),D=v%n.ny;for(let O=-1;O<2;O++)for(let W=-1;W<2;W++){let R=L+O,N=D+W;if(!O&&!W||R<0||N<0||R>=n.nx||N>=n.ny)continue;let H=R*n.ny+N;if(a[H]||n.b[H]||Jg(n,H)||Math.abs(R-h)>t||Math.abs(N-d)>t||Math.abs(n.h[H]-n.h[v])>60||O&&W&&(n.b[L*n.ny+N]||n.b[R*n.ny+D]))continue;let F=r[v]+(O&&W?1.414:1);F<r[H]&&(r[H]=F,o[H]=v,_(F+m(H),H))}}let w=[];for(let v=T;v>=0;v=o[v])w.unshift([n.x0+(Math.floor(v/n.ny)+.5)*n.cell,n.y0+(v%n.ny+.5)*n.cell]);let b=[],p=0;for(;p<w.length-1;){let v=w.length-1;for(;v>p+1&&!DS(...w[p],...w[v]);)v=p+Math.max(1,(v-p)*.7|0);b.push(w[v]),p=v}return b}function hd(i,e,t){g.push&&g.push.ux*i+g.push.uy*e<.94&&(g.push=null),g.push||(g.push={ux:i,uy:e,x:g.x,y:g.y,far:0},g.side=g.jam=g.balk=0);let n=()=>{let s=g.push;s.far=Math.max(s.far,(g.x-s.x)*s.ux+(g.y-s.y)*s.uy)};for(g.detour&&g.detour.ux*i+g.detour.uy*e<.94&&(g.detour=null);t>1e-5;){let s=g.detour;if(s){let[d,x]=s.pts[0],M=Math.hypot(d-g.x,x-g.y),m=Math.min(t,M);M>1e-6&&(g.x+=(d-g.x)/M*m,g.y+=(x-g.y)/M*m),t-=m,m>=M-1e-6&&(s.pts.shift(),s.pts.length||(g.detour=null));continue}let r=Math.min(t,.04);if(ud(g.x+i*r,g.y+e*r)){g.x+=i*r,g.y+=e*r,t-=r,g.free=(g.free||0)+r,g.free>.3&&(g.side=g.jam=0),n();continue}if(g.free=0,n(),!Md()&&--g.balk<0){if(g.detour=US(i,e,g.jam>1),g.detour){g.jam=0;continue}g.jam++,g.balk=15}let o=(d,x)=>[i*Math.cos(d)-e*Math.sin(d)*x,e*Math.cos(d)+i*Math.sin(d)*x],a=d=>[.3,.6,.9,1.2,1.5].find(x=>{let[M,m]=o(x,d);return ud(g.x+M*r,g.y+m*r)})??9,l=g.side,c=l?a(l):9;if(c===9){let d=a(1),x=a(-1);c=Math.min(d,x),l=d<=x?1:-1}if(c===9)return;let[u,f]=o(c,l),h=Math.max(.25,Math.cos(c));g.side=l,g.x+=u*r*h,g.y+=f*r*h,t-=r}}function US(i,e,t){let n=g.push,s=g.nav,r=(l,c)=>(l-n.x)*n.ux+(c-n.y)*n.uy,o=r(g.x,g.y),a=[[g.x,g.y,0]];t&&a.push([n.x,n.y,o]);for(let[l,c,u]of a){let f=0,h=-9;for(let d=.3;d<7.2&&f<8;d+=.1){let x=l+i*(u+d),M=c+e*(u+d);if(!ei(x,M)?.free||d-h<.5||r(x,M)<n.far+.25)continue;h=d,f++;let _=bd(x,M,Math.ceil((d*.5+(t?6:4.5))/s.cell)),y=_.at(-1);if(!y||Math.hypot(y[0]-x,y[1]-M)>.15||r(...y)<n.far+.15)continue;let T=0,S=g.x,w=g.y;for(let b of _)T+=Math.hypot(b[0]-S,b[1]-w),[S,w]=b;if(T<d*2+(t?5.5:3.2))return{ux:i,uy:e,pts:_}}}return null}function OS(i){if(g.over||g.detour||g.path||Md()||!g.nav||ei(g.x,g.y)?.free)return;let[e,t]=hl(g.x,g.y),n=Math.hypot(e-g.x,t-g.y),s=Math.min(n,3*i);g.rise>.5&&(g.rise=.9),n>1e-6&&(g.x+=(e-g.x)/n*s,g.y+=(t-g.y)/n*s),g.detour=null}var Sd=()=>g.nav.z+g.h+g.eye,FS=(i,e)=>Math.atan2(-(i-g.x),e-g.y);function wd(i){return{yaw:FS(i[2],i[3]),pitch:Math.atan2(i[4]-Sd(),Math.hypot(i[2]-g.x,i[3]-g.y))}}function Ng(i){[g.x,g.y]=hl(i[0],i[1]),g.h=ei(g.x,g.y)?.h||0,g.rise=0,g.detour=null,g.path=g.face=g.aim=null;let e=wd(i);g.yaw=g.body=e.yaw,g.pitch=e.pitch,g.pull=0,g.follow&&BS(),$g()}function $g(){let i=Ri[g.place],e=Math.tan(21*Math.PI/180),t=e*We.aspect;Fe.t.set(i.look[0],i.look[2],-i.look[1]),Fe.az=i.az,Fe.pol=i.pol,Fe.d=i.r*(g.place==="outside"&&We.aspect<1?.84:1)/Math.min(e,t*.92)}function BS(){for(let i=0;i<40&&fd()<.95;i++){let e=g.x-Math.sin(g.yaw)*.05,t=g.y+Math.cos(g.yaw)*.05;if(!ud(e,t))break;g.x=e,g.y=t,g.h=ei(e,t).h}g.pull=fd()}function fd(){let i=Math.sin(g.yaw),e=Math.cos(g.yaw),t=i*2.3+e*.42,n=-e*2.3+i*.42,s=0;for(let r=1;r<=46;r++){let o=Ks(g.x+t*r/46,g.y+n*r/46);if(o<0||g.nav.c[o])break;s=r/46}return s}function ko(i,e,t=null,n=!0){g.back=null;let s=Ks(i,e);ul=s>=0&&g.nav.g?.[s]||-1,g.path=bd(i,e),ul=0,g.face=t,g.aim=null,g.steer=n,!g.path.length&&t&&(g.aim=wd(t))}var dd=0,id=null,kS=new Ze,Ar=i=>i?.site||kS,Dg=i=>Gi[i?.id]?.turn||0,It={day:1,ev:0,dip:0,view:null,snap:!0},Bt=new V;function fl(){let i=Ar(g.room).clone().invert();for(let e in Je){let t=Je[e],n=t.group,s=t===g.room;if(n.matrixAutoUpdate=!1,s?n.matrix.identity():n.matrix.copy(i).multiply(Ar(t)),t.back=n.matrix.clone().invert(),n.matrixWorldNeedsUpdate=!0,n.visible=s,n.parent||_s.add(n),e!=="out"){let r=Ri[Gi[e].cut],o=s?[]:r.walls;t.cut.uOutN.value=o.length,t.cut.uBk.value.set(...!s&&g.over&&r.notch||[99,99]),o.forEach(([a,l,c],u)=>t.cut.uOut.value[u].set(a,-l,c,g.over?1.4:.1))}}}function jg(i){g.room=i,fl();let e=i.id==="out";We.near=e&&g.over?.1:.05,We.far=400,We.updateProjectionMatrix(),Ve("#dock [data-act=arrange]").disabled=e,s0(i)}function Qg(i){let e=ft[i],t=Je[e.room],n=g.room,s=g.place;if(!t||!t.nav[e.level])return;let r=Ar(t).clone().invert().multiply(Ar(n)),o=Dg(n)-Dg(t),a=(c,u)=>(Bt.set(c,0,-u).applyMatrix4(r),[Bt.x,-Bt.z]);Bt.set(g.x,g.nav.z+g.h,-g.y).applyMatrix4(r);let l=Bt.y;g.path&&(g.path=g.path.map(c=>a(...c))),[g.x,g.y]=a(g.x,g.y),g.yaw+=o,g.body+=o,dd=o,g.face=g.aim=g.detour=g.push=null,Gt.t<1&&(Gt.t=1),t!==n&&(n.src&&Mt.leave?.(),t.src&&Mt.enter(t),jg(t)),g.place=i,g.level=e.level,g.nav=t.nav[e.level],g.h=l-g.nav.z,g.view=Object.keys(e.views)[0],Ve("#start").hidden=!0,xt.enter().then(()=>{g.place===i&&e.label!==ft[s].label&&xt.toast(e.name||e.label)}),zo(),g.goal&&Gu()}function zS(){if(g.over||g.arrange||qs)return;let i=Ks(g.x,g.y),e=i<0||!g.nav.g||g.nav.b[i]?0:g.nav.g[i];if(!e)return;let t=Rn.to[e],n=ft[t].room;if(Je[n])return Qg(t);id!==n&&(id=n,xt.toast("Opening the "+ft[t].label),Rr(n).catch(()=>{xs[n]=null,xt.toast(ft[t].label+" did not load. Try again.")}).finally(()=>{id=null}))}var HS=["outside","halls","upper"],e0=i=>Je[ft[i].room]?.nav[ft[i].level];function Du(i,e,t){let n=e0(i);if(!n)return i;let s=Je[ft[i].room],r=nd(n);s.inv&&(Bt.set(e,0,-t).applyMatrix4(s.inv),e=Bt.x,t=-Bt.z);let o=Math.floor((e-n.x0)/n.cell),a=Math.floor((t-n.y0)/n.cell);for(let l=0;l<14;l++)for(let c=-l;c<=l;c++)for(let u=-l;u<=l;u++){if(Math.max(Math.abs(c),Math.abs(u))!==l)continue;let f=o+c,h=a+u;if(f>=0&&h>=0&&f<n.nx&&h<n.ny&&r[f*n.ny+h])return i+r[f*n.ny+h]}return i}var pd=(i,e)=>[i.x0+(Math.floor(e/i.ny)+.5)*i.cell,i.y0+(e%i.ny+.5)*i.cell];function GS(){let i=Object.keys(Je).join();if(Rn.key===i)return Rn.links;Rn.key=i;let e=Rn.links={},t=(n,s)=>{(e[n]??=new Set).add(s),(e[s]??=new Set).add(n)};for(let n of HS){let s=e0(n),r=nd(s);if(s.g)for(let o=0;o<r.length;o++)s.g[o]&&r[o]&&t(n+r[o],Du(Rn.to[s.g[o]],...pd(s,o)))}return e}var VS=(i,e,t)=>{let n=Je[ft[i].room];return n?.site?(Bt.set(e,0,-t).applyMatrix4(n.site),[Bt.x,-Bt.z]):[e,t]};function Gu(){let i=g.goal,e=(ft[i].views[g.goalView]||Object.values(ft[i].views)[0]).v,t=g.nav,n=Ar(g.room),s=(M,m)=>(Bt.set(M,0,-m).applyMatrix4(n),[Bt.x,-Bt.z]),r=Du(i,...VS(i,e[0],e[1]));if(Du(g.place,...s(g.x,g.y))===r)return g.goal=g.goalView=null,ko(e[0],e[1],e);let o=Ag(GS(),r),a=hl(g.x,g.y),l=[Ks(...a)],c=new Uint8Array(t.b.length),u={};c[l[0]]=1;for(let M=0;M<l.length;M++){let m=l[M],_=m%t.ny;if(t.g?.[m]){u[Du(Rn.to[t.g[m]],...s(...pd(t,m)))]??=m;continue}for(let y of[m-t.ny,m+t.ny,_?m-1:-1,_<t.ny-1?m+1:-1])y>=0&&y<c.length&&!c[y]&&!t.b[y]&&Math.abs(t.h[y]-t.h[m])<=60&&(c[y]=1,l.push(y))}let f=Object.keys(u).filter(M=>M in o).sort((M,m)=>o[M]-o[m])[0];if(!f)return g.goal=null;let h=u[f],[d,x]=pd(t,h);Rr(ft[Rn.to[t.g[h]]].room),ko(d,x),g.path.push([d,x])}async function Ug(i){if(i.warm)return;let e=new Set;i.group.traverse(t=>{for(let n of[t.material].flat())if(n)for(let s in n)n[s]?.isTexture&&n[s].image&&e.add(n[s])});try{await Cn.compileAsync(i.group,We,_s)}catch(t){console.warn(t)}for(let t of e)Cn.initTexture(t),await Uo(12);i.warm=!0}var No=!1,WS=Ro?6:17;function Td(){if(g.over||!Rn){if(g.place!=="outside")for(let t in Je)Je[t].group.visible=Je[t]===g.room;return}Bt.copy(We.position).applyMatrix4(Ar(g.room));let i=new Set([g.room.id]),e=[];if(g.place!=="outside"||g.y>-24)for(let t of Rn.doors){let n=Math.hypot(Bt.x-t.x,(Bt.y-t.z-1.4)*2,Bt.z+t.y);if(!(n>17))for(let s of[t.a,t.b]){let r=ft[s].room;e.push([n,r]),n<13&&(Je[r]?.warm||n<1.5)&&i.add(r),Je[r]&&!Je[r].warm&&!No&&!qs&&(No=!0,Ug(Je[r]).finally(()=>{No=!1}))}}for(let t in Je)Je[t].group.visible=i.has(t);if(!No&&!qs&&!cl){let t=e.sort((n,s)=>n[0]-s[0]).find(([n,s])=>n<WS&&!Je[s]);t&&(No=!0,Rr(t[1]).then(Ug).catch(()=>{xs[t[1]]=null}).finally(()=>setTimeout(()=>{No=!1},400)))}}function XS(i){let e=It.snap,t=c=>e?1:1-Math.exp(-i*c),n=g.nav.z+g.h,s=Math.max(0,Math.min(1,(n-.5)/3)),r=g.place==="outside"?1:Er()?1-s*s*(3-2*s):0;It.snap=!1,It.day+=(r-It.day)*t(4),It.day<.004&&(It.day=0);let o=g.place==="outside"||Er()&&It.day>.5?"AgX":"Neutral",a=g.room.meta.look,l=o==="AgX"?Je.out?.meta.look.exposure??a.exposure:g.room.id==="out"?-.35:a.exposure;if(o!==It.view?(It.dip=e?1:It.dip+i/.16,It.dip>=1&&(It.view=o,It.ev=l,It.dip=e?0:1,Cn.toneMapping=o==="AgX"?mr:gr)):(It.dip=Math.max(0,It.dip-i/.45),It.ev+=(l-It.ev)*t(2.5)),_s.background=It.day>.01&&Je.out?Je.out.sky:Xg,_s.backgroundIntensity=It.day,Un.uDay.value=g.over&&g.place==="outside"?1:It.day,Un.uMood.value=g.over?0:(1+1.2*It.day)*3.2,Rn?.lamps&&!g.over){Bt.copy(We.position).applyMatrix4(Ar(g.room));let c=Rn.lamps.map(([u,f,h])=>[u,h+.55,-f,Math.hypot(u-Bt.x,(h+1-Bt.y)*2,f+Bt.z)]).sort((u,f)=>u[3]-f[3]);Un.uLamp.value.forEach((u,f)=>c[f]?u.set(c[f][0],c[f][1],c[f][2],1):u.set(0,-99,0,0));for(let u in Je)u!=="out"&&Je[u].cut.uLamp.value.forEach((f,h)=>{let d=Un.uLamp.value[h];Bt.set(d.x,d.y,d.z).applyMatrix4(Je[u].inv),f.set(Bt.x,Bt.y,Bt.z,d.w)})}for(let c in Je)c!=="out"&&(Je[c].cut.uMood.value=Un.uMood.value);if(g.room.id==="out")for(let c of ku)c.envMapIntensity=g.room.meta.probe.range*(.35+1.75*It.day)}var Uo=i=>new Promise(e=>setTimeout(e,i)),qs=!1;async function Ai(i,e,t){let n=ft[i].views[e]?.to;if(n)return Ai(n,e,t);let s=ft[i],r=e&&s.views[e]?e:Object.keys(s.views)[0],o=g.room&&g.place&&Je[s.room]===g.room&&(s.room!=="out"||!g.over&&i!=="outside"&&g.place!=="outside");if(!qs){if(g.place===i){if(g.view=r,g.over)return Ng(s.views[r].v),Vi("eyes");Rn&&Er()?(g.goal=i,g.goalView=r,Gu()):ko(s.views[r].v[0],s.views[r].v[1],s.views[r].v);return}qs=!0,vn.clear(),g.back=null;try{g.arrange&&s.room==="out"&&Cr(!1),Je[s.room]?g.place&&!o&&(Ve("#fade").classList.add("on"),await Uo(360)):(Ve("#msg").textContent=i==="outside"?"Walking up to the building":"Opening the "+s.label,cd(0),Ve("#load").classList.remove("off"));let a;try{a=await Rr(s.room)}catch(l){console.error(l),xs[s.room]=null,Ve("#msg").textContent="The room did not load. Reload the page to try again.",window.__ready&&xt.toast(s.label+" did not load. Try again.");return}a.src&&Mt.enter(a),g.room!==a&&(YS(),jg(a)),o&&Vu(),g.place=i,g.level=s.level,g.nav=a.nav[s.level],g.view=r,Ng(s.views[r].v),It.snap=!0,g.over&&Er()?Vi("over"):g.over&&i==="outside"&&Ed(),zo(),g.arrange&&Mt.open(),await xt.enter(),t||xt.toast(s.name||s.label),Cn.compile(_s,We),window.__ready=!0,NS()}finally{qs=!1,Ve("#fade").classList.remove("on"),window.__ready&&(Ve("#load").classList.add("off"),setTimeout(()=>document.documentElement.classList.remove("still"),700))}}}var ui=0,hi=0,Hs=0,sd=(i,e,t)=>Math.max(e-i,0,i-t),Bu=i=>Math.hypot(sd(i.x,-7.93,7.93),sd(i.y,0,13.8),sd(i.z,-15.4,15.4));function Vu(){Gt.p.copy(We.position),Gt.q.copy(We.quaternion),Gt.f=We.fov,Gt.t=matchMedia("(prefers-reduced-motion:reduce)").matches?1:0}function qS(i,e,t,n){Vu(),Fe.t.set(i,t,-e),Fe.pol=Math.min(Fe.pol,.6),Fe.d=n}async function Ed(){let i=Object.keys(Gi).filter(e=>!Je[e]);i.length&&g.doll&&xt.toast("Bringing in the rooms");try{for(let e of Object.keys(Gi))await Rr(e)}catch(e){console.error(e);for(let t of i)Je[t]||(xs[t]=null);return g.doll&&xt.toast("The rooms did not load. Try again."),g.doll=!1,zo()}g.place!=="outside"||!g.over||fl()}function YS(){ui=hi=Un.uOpen.value=Un.uWall.value=0}function zo(){let i=g.over&&g.doll;Ve("#shell").hidden=g.place!=="outside",Ve("#start").classList.toggle("up",g.place==="outside"),Ve("#doll").setAttribute("aria-pressed",i),Ve("#floors").hidden=!i;for(let e of document.querySelectorAll("#floors button"))e.setAttribute("aria-pressed",+e.dataset.open===g.floor)}function t0(i){fi(),g.doll=i,g.over?i&&Ed():Vi("over"),i&&(Fe.pol>1.1||Bu(We.position)===0)&&(Gt.t>=1&&Vu(),Fe.pol=Math.min(Fe.pol,.9),Bu(We.position)===0&&(Fe.d=Math.max(Fe.d,16))),zo()}function n0(i){i===2&&Fe.pol>.62&&(Vu(),Fe.pol=.62),g.floor=i,zo()}var KS=()=>g.place==="outside"&&Object.keys(Gi).every(i=>Je[i]),Qn=new zt,Tr={},Oo={stride:[1.24,2.3],eye:1.635};Qn.visible=!1;_s.add(Qn);var ll={uL:{value:Array.from({length:4},()=>new ct)},uKz:{value:new ct(1,1,1,1)},uMix:{value:0}},ku=[],md=null,i0=null,ZS=()=>i0??=Hu.loadAsync(xn("avatar.glb")).then(i=>{i.scene.traverse(r=>{r.userData.stride&&(Oo.stride=r.userData.stride,Oo.eye=r.userData.eye),r.isMesh&&(r.frustumCulled=!1,ku.includes(r.material)||(ku.push(r.material),r.material.onBeforeCompile=o=>{Object.assign(o.uniforms,ll),o.fragmentShader=Qf+o.fragmentShader.replace("#include <lights_fragment_maps>",it.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","iblIrradiance += relight( getIBLIrradiance( geometryNormal ) );").replace("radiance += iblRadiance;","radiance += relight( iblRadiance );"))}))}),md=new mo(i.scene);for(let r of i.animations){let o=Tr[r.name]=md.clipAction(r);o.play().setEffectiveWeight(+(r.name==="idle")),r.name!=="idle"&&o.setEffectiveTimeScale(0)}Qn.add(i.scene);let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,32);n.addColorStop(0,"rgba(0,0,0,.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new yt(new Zn(.95,.95),new Qt({map:new ro(e),transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.02,Qn.add(s),g.room&&s0(g.room)}).catch(i=>console.warn("Guest model unavailable",i));function s0(i){for(let e of ku)e.envMap=i.env,e.envMapIntensity=i.meta.probe.range*(i.meta.room==="out"?2.1:7.5),e.needsUpdate=!0}function JS(i){if(Qn.visible=g.follow||g.over,!Qn.visible)return;let e=g.eye/Oo.eye,t=g.pace/e,n=(o,a)=>{let l=Math.max(0,Math.min(1,(t-o)/(a-o)));return l*l*(3-2*l)},s=n(.05,.7),r=n(2,2.9);if(Qn.position.set(g.x,g.nav.z+g.h,-g.y),Qn.rotation.y=g.body,Qn.scale.setScalar(e),!!Tr.walk){g.phase=(g.phase+t*i/(Oo.stride[0]+(Oo.stride[1]-Oo.stride[0])*r))%1;for(let o of["walk","stride"])Tr[o].time=g.phase*Tr[o].getClip().duration;Tr.idle.setEffectiveWeight(1-s),Tr.walk.setEffectiveWeight(s*(1-r)),Tr.stride.setEffectiveWeight(s*r),md.update(i)}}var Uu={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Og={KeyC:"camera",KeyO:"over",KeyL:"arrange",KeyT:"tour",KeyN:"snap",KeyP:"people",KeyB:"guide",KeyG:"lights",KeyJ:"music",KeyM:"plan",KeyK:"color",KeyH:"fold",KeyI:"tags"},$S=()=>!!document.querySelector("dialog[open]"),fi=()=>{g.goal=g.goalView=null,Rd(),Ve("#start").hidden=!0};function Wu(i){g.eye=Math.max(1.067,Math.min(2.439,Math.round(i/.0254)*.0254)),Ve("#eye output").textContent=il(g.eye);try{localStorage.setItem("velvet-lodge-eye",g.eye)}catch{}}function Vi(i){if(i==="over"&&Er())g.back={place:g.place,x:g.x,y:g.y,h:g.h,yaw:g.yaw,pitch:g.pitch,body:g.body},g.doll=!0,g.floor=g.place==="upper"?3:2,Fg("outside"),Fe.t.set(g.x,g.h+.6,-g.y),Fe.az=.72,Fe.pol=.62,Fe.d=24;else if(i!=="over"&&g.back){let e=g.back;g.back=null,Fg(e.place),Object.assign(g,e),delete g.back,g.back=null}g.place&&(Gt.p.copy(We.position),Gt.q.copy(We.quaternion),Gt.f=We.fov,Gt.t=matchMedia("(prefers-reduced-motion:reduce)").matches?1:0),g.over=i==="over",g.follow=i==="follow",g.pull=0,vn.clear(),g.over&&(g.path=g.aim=null);for(let e of["eyes","follow","over"])xt.press(e,e===i);Ve("#eye").hidden=g.over,Ve("#lift").hidden=!1,g.rise=0,g.room&&(fl(),We.near=g.room.id==="out"&&g.over?.1:.05,We.updateProjectionMatrix()),g.place==="outside"&&g.over&&Ed(),zo()}function Fg(i){g.path=g.aim=g.detour=null,g.place=i,g.level=ft[i].level,g.nav=g.room.nav[g.level],g.view=Object.keys(ft[i].views)[0],xt.enter()}function Cr(i=!g.arrange){g.arrange=i,i?(fi(),g.over||Vi("over"),Mt.open()):Mt.close(),document.body.classList.toggle("arranging",i),Ve("#arrange").hidden=!i,xt.press("arrange",i),r0()}function r0(){let i=innerWidth,e=innerHeight;g.arrange?Fu.matches?We.setViewOffset(i,e,0,e*.16,i,e):We.setViewOffset(i,e,-164,0,i,e):We.clearViewOffset()}g.spot=()=>{let i=new cs;i.setFromCamera(new ge(0,0),We);let e=i.ray.origin,t=i.ray.direction,n=(g.nav.z-e.y)/t.y;return g.over&&n>0?{x:e.x+t.x*n,y:-(e.z+t.z*n)}:{x:g.x-Math.sin(g.yaw)*1.6,y:g.y+Math.cos(g.yaw)*1.6}};addEventListener("keydown",i=>{if(!($S()||/INPUT|TEXTAREA/.test(i.target.tagName))){if(g.arrange&&(i.metaKey||i.ctrlKey)&&i.code==="KeyZ")return i.preventDefault(),Mt.undo();if(!(i.metaKey||i.ctrlKey||i.altKey)){if(g.arrange){if(i.code==="Escape")return Mt.deselect()||Cr(!1);if(Mt.selected){if(i.code==="KeyR")return Mt.turn(i.shiftKey?-15:15);if(/^(Delete|Backspace)$/.test(i.code))return i.preventDefault(),Mt.remove();if(/^Arrow/.test(i.code)){i.preventDefault();let e=g.over?Fe.az+Math.PI/2:g.yaw+Math.PI/2,t=Math.round((e+{ArrowUp:0,ArrowLeft:Math.PI/2,ArrowDown:Math.PI,ArrowRight:-Math.PI/2}[i.code])/(Math.PI/2))*Math.PI/2;return Mt.nudge(.05*Math.round(Math.cos(t)),.05*Math.round(Math.sin(t)))}}}if(Og[i.code]&&!i.repeat)return i.preventDefault(),qu(Og[i.code]);if(i.code==="BracketLeft"||i.code==="BracketRight")return Wu(g.eye+(i.code==="BracketLeft"?-.0508:.0508));Uu[i.code]||/^Arrow|^Key[QE]$/.test(i.code)||/^Page(Up|Down)$/.test(i.code)?(i.preventDefault(),vn.add(i.code),g.path=g.aim=null,fi()):/^Shift/.test(i.code)&&vn.add(i.code)}}});addEventListener("keyup",i=>vn.delete(i.code));addEventListener("blur",()=>vn.clear());var en=null,Xs=new Map,Gs=null,jS={out:[45,.2,24,45]},dl=()=>{let i=yd[g.room.id],e=jS[g.room.id],t=Fe.t;e?(t.x=Math.max(-e[0],Math.min(e[0],t.x)),t.y=Math.max(e[1],Math.min(e[2],t.y)),t.z=Math.max(-e[3],Math.min(e[3],t.z))):(t.x=Math.max(i.min[0]-4,Math.min(i.max[0]+4,t.x)),t.y=Math.max(0,Math.min(i.max[1]+4,t.y)),t.z=Math.max(i.min[2]-4,Math.min(i.max[2]+4,t.z)))},o0=()=>2*Math.max(Fe.d,4)*Math.tan(We.fov*Math.PI/360)/innerHeight,Bg=(i,e)=>{let t=o0(),n=Math.sin(Fe.az),s=Math.cos(Fe.az),r=1/Math.max(.35,Math.abs(Math.cos(Fe.pol)));Fe.t.x-=i*t*s+e*t*r*n,Fe.t.z-=-i*t*n+e*t*r*s,dl()},QS=(i,e)=>{let t=o0();Fe.t.x-=i*t*Math.cos(Fe.az),Fe.t.z+=i*t*Math.sin(Fe.az),Fe.t.y+=e*t,dl()},kg=2,rd=new cs,zg=new V,a0=(i,e=innerWidth/2,t=innerHeight/2)=>{rd.setFromCamera(zg.set(e/innerWidth*2-1,1-t/innerHeight*2,0),We);let n=rd.ray.origin,s=rd.ray.direction,r=We.getWorldDirection(zg),o=Math.min(g.place==="outside"?90:60,Fe.d*i),a=Fe.t.clone().sub(n).dot(r)/Math.max(.2,s.dot(r));o>=kg?(a>0&&Fe.t.lerp(n.clone().addScaledVector(s,a),1-o/Fe.d),Fe.d=o):(Fe.t.addScaledVector(s,Math.max(Fe.d,4)*(1-i)),Fe.d=kg),dl()};function e1(i,e){let t=8*Math.tan(We.fov*Math.PI/360)/innerHeight,n=-i*t;g.path=g.aim=g.face=null,g.steer=!1,Ad(e*t),n&&hd(Math.cos(g.yaw)*Math.sign(n),Math.sin(g.yaw)*Math.sign(n),Math.abs(n))}tn.addEventListener("contextmenu",i=>i.preventDefault());tn.addEventListener("mousedown",i=>i.button===1&&i.preventDefault());tn.addEventListener("auxclick",i=>i.preventDefault());tn.addEventListener("pointerdown",i=>{if(g.nav){Xs.set(i.pointerId,[i.clientX,i.clientY]);try{tn.setPointerCapture(i.pointerId)}catch{}if(Xs.size===2){Mt.up(),en=null,Gs=null;return}Xs.size>2||(en={x:i.clientX,y:i.clientY,id:i.pointerId,d:0,b:i.ctrlKey?2:i.button,ctrl:i.ctrlKey,pan:i.button===1||i.shiftKey,lift:i.button===2||i.ctrlKey||i.altKey,piece:g.arrange&&i.button===0&&!i.shiftKey&&!i.altKey&&!i.ctrlKey&&Mt.down(i)},tn.classList.add("drag"))}});tn.addEventListener("pointermove",i=>{if(Xs.has(i.pointerId)&&Xs.set(i.pointerId,[i.clientX,i.clientY]),Xs.size===2){let[s,r]=[...Xs.values()],o={d:Math.hypot(s[0]-r[0],s[1]-r[1]),x:(s[0]+r[0])/2,y:(s[1]+r[1])/2};Gs&&(g.over?(a0(Gs.d/o.d),Bg(o.x-Gs.x,o.y-Gs.y)):c0((Gs.d-o.d)*.1)),Gs=o;return}if(!en||i.pointerId!==en.id)return;let e=i.clientX-en.x,t=i.clientY-en.y,n=We.fov*Math.PI/180/innerHeight;if(en.d+=Math.abs(e)+Math.abs(t),en.x=i.clientX,en.y=i.clientY,!(en.d<6)){if(en.piece)return Mt.move(i);if(fi(),g.over){en.lift||i.buttons&2?QS(e,t):en.pan?Bg(e,t):(Fe.az-=e*.0055,Fe.pol=Math.max(.02,Math.min(2.3,Fe.pol-t*.0045)));return}if(i.buttons&2||en.ctrl)return e1(e,t);g.steer=!1,g.aim=null,g.yaw+=e*n,g.pitch=Math.max(-1.35,Math.min(1.35,g.pitch+t*n))}});var l0=i=>{if(Xs.delete(i.pointerId),Gs=null,tn.classList.remove("drag"),en?.piece)Mt.up();else if(en&&en.b===0&&en.d<6&&i.type==="pointerup"&&g.nav){if(g.arrange&&Mt.deselect()){en=null;return}let e=new cs;e.setFromCamera(new ge(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),We);let t=e.ray.origin,n=e.ray.direction,s=(g.nav.z+g.h-t.y)/n.y;!g.arrange&&s>0&&s<(g.over||g.place==="outside"?90:18)&&(fi(),ko(t.x+n.x*s,-(t.z+n.z*s),null,!1))}en=null};tn.addEventListener("pointerup",l0);tn.addEventListener("pointercancel",l0);var c0=i=>{g.fov=Math.max(38,Math.min(80,(g.fov||66)+i))};tn.addEventListener("wheel",i=>{if(i.preventDefault(),!g.nav)return;let e=i.deltaY*(i.deltaMode?16:1);if(g.over)return a0(Math.exp(Math.max(-60,Math.min(60,e))*.0022),i.clientX,i.clientY);if(i.ctrlKey)return c0(e*.2);Math.abs(e)<Math.abs(i.deltaX)||(fi(),g.path=g.aim=g.face=null,g.steer=!1,g.roll=Math.max(-2.5,Math.min(2.5,(g.roll*e>0?0:g.roll)-Math.max(-120,Math.min(120,e))*.006)))},{passive:!1});function Ad(i){i&&(g.rise=Math.max(.4-g.eye,Math.min(Er()?2.75-g.eye:yd[g.room.id].max[1]-.3+(g.place==="outside"?10:0)-Sd(),g.rise+i)))}function u0(i){let e=0,t=0,n=0;for(let b of vn)Uu[b]&&(e+=Uu[b][0],t+=Uu[b][1]),(b==="ArrowLeft"||b==="KeyQ")&&n++,(b==="ArrowRight"||b==="KeyE")&&n--;let s=g.over&&vn.size;if(!g.over){let b=(...p)=>p.some(v=>vn.has(v))?1:0;Ad((b("PageUp","Up")-b("PageDown","Down"))*(g.place==="outside"?5:1.6)*i)}g.over&&(n=0),g.yaw+=n*1.6*i;let r=0,o=0,a=vn.has("ShiftLeft")||vn.has("ShiftRight"),l=g.x,c=g.y,u=0,f=0;if(dd=0,s){let b=(...D)=>D.some(O=>vn.has(O))?1:0;e=b("KeyD","ArrowRight")-b("KeyA","ArrowLeft");let p=b("KeyE","PageUp","Up")-b("KeyQ","PageDown","Down"),v=Math.max(3,Fe.d*.4)*(a?2.5:1)*i,P=Math.sin(Fe.az),L=Math.cos(Fe.az);(e||t||p)&&(Fe.t.x+=(e*L-t*P)*v,Fe.t.z+=(-e*P-t*L)*v,Fe.t.y+=p*Math.max(2,Math.min(6,Fe.d*.12))*(a?2.5:1)*i,dl()),e=t=0}let h=g.over?null:ei(g.x,g.y),d=h?.free?Math.max(.12,Math.min(1,.12/Math.abs(h.h-g.h||.01))):1;if(e||t){let b=Math.hypot(e,t),p=Math.sin(g.yaw),v=Math.cos(g.yaw),P=(a?3:1.5)*(g.place==="outside"?1.7:1);r=(e*v-t*p)/b*P,o=(e*p+t*v)/b*P,hd(r/P,o/P,P*i*d)}else if(g.path){let b=(a?3:1.7)*(g.place==="outside"?2.4:1)*i*d;for(;b>0&&g.path.length;){let[p,v]=g.path[0],P=Math.hypot(p-g.x,v-g.y);P<=b?(g.x=p,g.y=v,b-=P,g.path.shift()):(g.x+=(p-g.x)/P*b,g.y+=(v-g.y)/P*b,b=0)}g.path.length||(g.path=null,g.face&&(g.aim=wd(g.face)),g.face=null)}if((g.over||g.path)&&(g.roll=0),g.roll){let b=Math.abs(g.roll)<.01?g.roll:g.roll*(1-Math.exp(-i*8)),p=Math.sign(b);g.roll-=b,Math.abs(g.roll)<1e-4&&(g.roll=0),hd(-Math.sin(g.yaw)*p,Math.cos(g.yaw)*p,Math.min(Math.abs(b)*(g.place==="outside"?2:1),7*i*d))}if(!e&&!t&&!en&&!g.roll&&(g.detour=g.push=null),OS(i),l!==g.x||c!==g.y){u=g.x-l,f=g.y-c;let b=ei(g.x,g.y);b?.free&&(g.h+=(b.h-g.h)*(1-Math.exp(-i*10)))}zS();let x=u||f?dd:0,M=u*Math.cos(x)-f*Math.sin(x),m=u*Math.sin(x)+f*Math.cos(x),_=Math.hypot(M,m),y=b=>1-Math.exp(-i*b);if(g.pace+=(_/Math.max(i,1e-4)-g.pace)*y(10),_>1e-4){let b=Math.atan2(-M,m);g.body+=al(b-g.body)*y(9),g.path&&g.steer&&(g.yaw+=al(b-g.yaw)*y(2.6),g.pitch+=(-.04-g.pitch)*y(1.6))}else if(g.aim){let b=al(g.aim.yaw-g.yaw),p=g.aim.pitch-g.pitch;g.yaw+=b*y(3),g.pitch+=p*y(3),g.body+=al(g.aim.yaw-g.body)*y(4),Math.abs(b)+Math.abs(p)<.004&&(g.aim=null)}if(!_){let b=ei(g.x,g.y);b?.free&&(g.h+=(b.h-g.h)*y(10))}let T=g.x,S=g.y;if(g.follow){let b=Math.sin(g.yaw),p=Math.cos(g.yaw),v=b*2.3+p*.42,P=-p*2.3+b*.42,L=fd();g.pull+=(L-g.pull)*y(L<g.pull?14:3),T+=v*g.pull,S+=P*g.pull}We.position.set(T,Sd()+g.rise,-S),We.rotation.set(g.pitch,g.yaw,0);let w=g.fov||66;if(g.over){let b=Math.sin(Fe.pol);We.position.set(Fe.t.x+Fe.d*b*Math.sin(Fe.az),Math.max(.12,Fe.t.y+Fe.d*Math.cos(Fe.pol)),Fe.t.z+Fe.d*b*Math.cos(Fe.az)),We.lookAt(Fe.t),Fe.pol<.03&&(We.rotation.z=0),w=42}if(Gt.t<1){Gt.t=Math.min(1,Gt.t+i/.9);let b=Gt.t*Gt.t*(3-2*Gt.t);We.position.lerpVectors(Gt.p,We.position,b),We.quaternion.slerpQuaternions(Gt.q,We.quaternion,b),w=Gt.f+(w-Gt.f)*b}We.fov!==w&&(We.fov=w,We.updateProjectionMatrix()),We.updateMatrixWorld(),Td(),t1(i),XS(i),h0(),JS(i),(g.follow&&g.pull<.5||g.over&&Gt.t<.4)&&(Qn.visible=!1)}function t1(i){let e=!!(g.over&&g.doll&&KS()),t=matchMedia("(prefers-reduced-motion:reduce)").matches;hi=e?Math.min(1,hi+i/.9):Math.max(0,hi-i/.9),t&&(hi=e?1:0),Un.uWall.value=hi*hi*(3-2*hi);let n=e?1:0;ui=n>ui?Math.min(1,ui+i/1.5):Math.max(0,ui-i/1.1),t&&(ui=n);let s=ui*ui*(3-2*ui);if(Un.uOpen.value=s,Hs=(g.floor===2?1:0)>Hs?Math.min(1,Hs+i/.8):Math.max(0,Hs-i/.8),Un.uLow.value=Hs,g.place!=="outside"||!g.over)Un.uIn.value=0;else{Un.uIn.value=g.over&&Bu(We.position)===0?1:0;for(let a in Gi)Je[a]&&(Je[a].group.visible=(hi>0||g.over&&Bu(We.position)<3)&&!((a==="sky"||a==="rebekah")&&Hs>.3&&ui>.3));let o=We.position;Un.uSide.value.set(o.x>7.6?1:0,o.x<-7.6?1:0,o.z>15?1:0,o.z<-15?1:0)}}var n1=new V;function Hg(i,e,t,n){let s=i.cut;if(s.uKeep.value=0,s.uN.value=0,s.uTop.value=99,!!n){t.y>e.top&&(s.uTop.value=e.top);for(let[r,o,a,l]of e.walls)t.x*r-t.z*o>a&&s.uPl.value[s.uN.value++].set(r,-o,a,l)}}function h0(){let i=We.position,e=g.over?Gt.t:1-Gt.t,t=g.over||Gt.t<1,n=g.place==="outside";Cn.toneMappingExposure=2**It.ev*(1-.94*Math.min(1,It.dip))*(It.view==="AgX"?1:g.lit)*(1+(n?0:g.place==="sky"?.7:.2)*(t?e:0)),g.room.cut.uCam.value.copy(We.matrixWorld),Hg(g.room,Ri[g.place],i,t);for(let s in Je)Je[s]!==g.room&&Je[s].cut.uCam.value.multiplyMatrices(Je[s].back,We.matrixWorld);if(!g.over){for(let s in Je)Je[s]!==g.room&&(Je[s].cut.uN.value=0,Je[s].cut.uTop.value=99,Je[s].cut.uKeep.value=0);return}if(n){for(let s in Gi)if(Je[s]){Hg(Je[s],Ri[Gi[s].cut],n1.copy(i).applyMatrix4(Je[s].inv),hi>0);for(let o=0;o<Je[s].cut.uN.value;o++)Je[s].cut.uPl.value[o].w=Math.min(Je[s].cut.uPl.value[o].w,.03);Je[s].cut.uKeep.value=s==="hall"?1:0;let r=Ri[Gi[s].cut].top;Je[s].cut.uTop.value=ui===0?99:Hs>0&&s==="hall"?Math.min(r,6.7+(2.15-6.7)*Hs):r}}}function i1(i){let e=zs[i],t=innerWidth/innerHeight,n=Math.max(e.h,e.w/t),s=new Mi(-n*t/2,n*t/2,n/2,-n/2,.01,30),r=ft[i].room==="hall",o=g.room.cut,a=Ri[i].plan,l=V;s.matrixAutoUpdate=!1,s.matrix.makeBasis(r?new l(0,0,-1):new l(1,0,0),r?new l(-1,0,0):new l(0,0,-1),new l(0,1,0)).setPosition(e.c[0],a+6,-e.c[1]),s.updateMatrixWorld(!0);let c=ys.passes[0],u=Qn.visible,f=Cn.toneMappingExposure;c.camera=s,o.uCam.value.copy(s.matrixWorld),o.uN.value=0,o.uTop.value=a,Qn.visible=!1,Cn.toneMappingExposure=f*1.6,Ys.without(()=>ys.render());let h=document.createElement("canvas");h.height=Math.min(1200,tn.height),h.width=Math.round(h.height*e.w/e.h);let d=tn.width*e.w/(n*t),x=tn.height*e.h/n;return h.getContext("2d").drawImage(tn,(tn.width-d)/2,(tn.height-x)/2,d,x,0,0,h.width,h.height),c.camera=We,o.uCam.value.copy(We.matrixWorld),Qn.visible=u,Cn.toneMappingExposure=f,h}function s1(){for(let i of[...g.dirty])ft[i].room===g.room?.id&&(g.dirty.delete(i),xt.setPlan(i,Mt.pristine()&&!Vn.custom(g.room.id)?null:i1(i)))}var od=[["outside","Pearl Street"],["outside","Stained glass"],["outside","Front door"],["ballroom","Entrance"],["ballroom","The Bar"],["ballroom","Stained glass"],["ballroom","Window lounge"],["ballroom","Stage"],["mezzanine","Balcony"],["mezzanine","Card table"],["mezzanine","View from the balcony"],["sky","Entrance"],["sky","Brass tables"],["sky","Plant wall"],["sky","City windows"],["sky","Music corner"],["rebekah","Entrance"],["rebekah","Leather sofas"],["rebekah","Wing chairs"],["rebekah","Wine corner"],["pool","Entrance"],["pool","Velvet tables"],["pool","Leather lounge"],["closets","Entrance"],["closets","Closets"]];function Rd(){g.tour&&(g.tour=null,xt.press("tour",!1))}async function f0(){g.arrange&&Cr(!1),g.over&&Vi("follow");let i=g.tour={};xt.press("tour",!0),Ve("#start").hidden=!0;let e=()=>g.tour===i,t=Math.max(0,od.findIndex(([n])=>n===g.place));for(let[n,s]of[...od.slice(t),...od.slice(0,t)]){if(!e())return;for(;qs;)await Uo(100);let r=n!==g.place;if(await Ai(n,s,!0),!e())return;for(xt.toast(s==="Entrance"||s==="Pearl Street"?ft[n].label:s),r&&await Uo(600);e()&&(g.path||g.aim);)await Uo(120);e()&&await Uo(2600)}e()&&(Rd(),xt.toast("Look around as long as you like"))}var di=vg(),r1={hall:[-6.4,0],sky:[4.7,-5]},Vn=_g({S:g,PLACES:ft,music:di,toast:i=>xt.toast(i),changed:i=>{clearTimeout(Vn.wait),Vn.wait=setTimeout(()=>{for(let e in ft)i.includes(ft[e].room)&&!Vn.rooms[ft[e].room].prog&&g.dirty.add(e)},900)}});function o1(){if(!di.on)return;let i=r1[g.room.id],e=We.position;if(!i)return di.hear(g.place==="outside"?14:Er()?Math.max(4,Math.min(14,Math.hypot(e.x-.9,e.y-5,e.z+7)*.8)):9,0,!0);let t=i[0]-e.x,n=i[1]+e.z,s=Math.hypot(t,n),r=We.matrixWorld.elements;di.hear(s,(t*r[0]-n*r[2])/(s+1.5),!1)}var d0={"Cocktail party":["Velvet",null],"Dance party":["Velvet","party"],"Show night":["Velvet",null],Dinner:["Candlelit",null],Ceremony:["Rose gold",null]},Bo=!1,gd=i=>{di.on!==i&&di.toggle(),Ve("#mood [data-act=music]").setAttribute("aria-pressed",di.on)};function p0(i,e){let t=d0[i],n=i==="Dance party";di.style=n?"dance":"lounge",e&&(Vn.mood(...t||[]),n&&!di.on?(gd(!0),Bo=!0):!n&&Bo&&(gd(!1),Bo=!1),xt.toast(t?i+(n?": music on":""):i)),Xu()}var m0=()=>Object.entries(Mt.events("hall")).filter(([,i])=>i.tag);function Xu(){let i=Je.hall?g.room?.id==="hall"?Mt.name.replace(" (edited)",""):Je.hall.lname||"As designed":"As designed";Ve("#events").replaceChildren(...[["Everyday",{all:!0}],...m0()].map(([e,t])=>{let n=document.createElement("button"),s=t.all?!d0[i]:i===e;return n.type="button",n.textContent=t.all?"No event":e,n.setAttribute("aria-pressed",s),n.onclick=()=>{n.blur(),g0(t.all?"As designed":e)},n})),Ve("#eventnote").textContent=Mt.events("hall")[i]?.note||"Pick an event. The furniture, guests, lights and music change together."}async function g0(i){g.room?.id!=="hall"&&await Ai("ballroom","Entrance"),g.arrange&&Cr(!1),await Mt.choose(i),Xu()}function qu(i){if(i==="camera"&&Vi(g.over?"eyes":g.follow?"over":"follow"),(i==="eyes"||i==="follow"||i==="over")&&(i==="over"&&g.over&&$g(),Vi(i)),i==="arrange"&&(g.room.id==="out"?xt.toast("Go into a room to arrange furniture"):Cr()),i==="tour"&&(g.tour?(Rd(),g.path=null):f0()),i==="people"&&Ys.toggle().then(e=>{xt.press("people",e),xt.toast(["ballroom","mezzanine","sky","outside"].includes(g.place)?e?"People shown":"People hidden":"Guests are in the Ballroom and Sky Lounge: "+(e?"shown":"hidden"))}),i==="guide"&&(vn.clear(),Ve("#guide").showModal()),i==="plan"&&(vn.clear(),xt.plan()),i==="color"){let e=Ve("#corner"),t=!e.classList.contains("tucked")&&Ve("#t-color").getAttribute("aria-selected")==="true";ml(t?"plan":"color")}if(i==="fold"&&a1(),i==="tags"&&x0(document.body.classList.contains("notags"),!0),i==="music"){Bo=!1;let e=di.toggle();Ve("#mood [data-act=music]").setAttribute("aria-pressed",e),xt.toast(e?"Music on":"Music off")}i==="lights"&&(g.lights=(g.lights+1)%Lu.length,xt.toast(g.place==="outside"?Lu[g.lights][0]+" inside":Lu[g.lights][0]),Ve("#mood [data-act=lights]").dataset.level=g.lights),i==="snap"&&(ys.render(),tn.toBlob(e=>{if(!e)return xt.toast("The picture could not be saved");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`odd-fellows-${g.place}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),xt.toast("Picture saved")},"image/png"))}var zu=["rooms","mood","corner","dock","eye"],Ir=document.createElement("button");Ir.className="tuck";Ir.dataset.tuck="rooms";Ir.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';Ir.setAttribute("aria-label","Collapse the room list");Ir.setAttribute("aria-expanded","true");var Cd=(i,e)=>{try{localStorage.setItem("velvet-lodge-"+i,e)}catch{}},xd=i=>{try{return localStorage.getItem("velvet-lodge-"+i)}catch{return null}},pl=i=>Ve("#"+i).classList.contains("tucked");function Ho(i,e){let t=Ve("#"+i),n=i==="rooms"?Ir:t.querySelector(".tuck");t.classList.toggle("tucked",e),n.setAttribute("aria-expanded",!e),n.setAttribute("aria-label",n.getAttribute("aria-label").replace(/^\w+/,e?"Open":"Collapse")),Cd("folded",zu.filter(pl).join())}function a1(){let i=zu.some(e=>!pl(e));for(let e of zu)Ho(e,i);xt.toast(i?"Controls folded. Press H to open them":"Controls open")}function x0(i,e){document.body.classList.toggle("notags",!i),xt.press("tags",i),Cd("tags",i?1:0),e&&xt.toast(i?"Tags shown":"Tags hidden")}function ml(i){for(let e of document.querySelectorAll(".tabs [data-tab]")){let t=e.dataset.tab===i;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,Ve("#p-"+e.dataset.tab).hidden=!t}pl("corner")&&Ho("corner",!1),Cd("tab",i),Vn.sync(),i==="events"&&Xu()}document.addEventListener("click",i=>{let e=i.target.closest(".tuck");e&&(Ho(e.dataset.tuck,!pl(e.dataset.tuck)),e.blur())});Ve(".tabs").addEventListener("click",i=>{let e=i.target.closest("[data-tab]");e&&(e.getAttribute("aria-selected")==="true"&&!pl("corner")?Ho("corner",!0):ml(e.dataset.tab))});Ve(".tabs").addEventListener("keydown",i=>{let e={ArrowRight:1,ArrowLeft:-1}[i.key],t=["plan","color","scenes","events"],n=t.indexOf(document.activeElement.dataset.tab);if(e&&n>=0){i.preventDefault();let s=t[(n+e+4)%4];ml(s),Ve("#t-"+s).focus()}});var xt=(()=>{let i=Ve("#signs"),e=Ve("#compass"),t=e.getContext("2d"),n=Ve("#mini canvas"),s=n.getContext("2d"),r=Ve("#plan canvas"),o=r.getContext("2d"),a={},l=[],c,u=0,f=R=>a[R]??=Ws(()=>new fr().loadAsync(xn(zs[R].src+".jpg"))).catch(()=>null),h={},d=new V,x=(R,N,H)=>{let F=document.createElement("button");return F.textContent=R,F.onclick=N,H&&(F.className=H),F},M=()=>zs[g.place].north-(g.over?Fe.az:g.yaw),m=()=>zs[g.place].north-g.body,_={},y=()=>_[g.place]||h[g.place];function T(R,N,H,F,z){R.save(),R.translate(N,H),R.rotate(z),R.beginPath(),R.moveTo(0,-F),R.lineTo(F*.72,F*.8),R.lineTo(0,F*.42),R.lineTo(-F*.72,F*.8),R.closePath(),R.fillStyle="#ffe2a8",R.strokeStyle="#210b06",R.lineWidth=F*.22,R.stroke(),R.fill(),R.restore()}function S(){let R=e.width,N=e.height,H=M(),F=760,z=1.25;t.clearRect(0,0,R,N),t.lineCap="round",t.shadowColor="rgba(0,0,0,.8)",t.shadowBlur=8;let X=(I,B)=>{let Y=I*.52;return[R/2+Math.sin(Y)*B,N-30-F+Math.cos(Y)*B]};t.strokeStyle="#d9a65a",t.lineWidth=2,t.beginPath();for(let I=-1;I<=1.001;I+=.05){let[B,Y]=X(I,F);I===-1?t.moveTo(B,Y):t.lineTo(B,Y)}t.stroke();for(let I=0;I<360;I+=15){let B=al(I*Math.PI/180-H)/z;if(Math.abs(B)>.97)continue;let Y=I%90===0;t.globalAlpha=Math.min(1,(1-Math.abs(B))*3);let[J,Z]=X(B,F),[ne,ue]=X(B,F-(Y?0:I%45?9:16));Y?(t.font=`${I?34:42}px "Iowan Old Style",Palatino,Georgia,serif`,t.textAlign="center",t.fillStyle=I?"#f6e7cb":"#ffd896",t.fillText("NESW"[I/90],J,Z-10)):(t.beginPath(),t.moveTo(J,Z),t.lineTo(ne,ue),t.stroke())}t.globalAlpha=1,t.fillStyle="#ffe2a8",t.beginPath(),t.moveTo(R/2,N-24),t.lineTo(R/2+9,N-8),t.lineTo(R/2-9,N-8),t.fill()}function w(R,N,H,F){R.fillStyle="#ffd896",R.strokeStyle="#210b06",R.lineWidth=F*.4;for(let z of l)if(!z.door){let[X,I]=zs[g.place].to(z.p[0],z.p[1]);R.beginPath(),R.arc(N(X),H(I),F,0,7),R.stroke(),R.fill()}}function b(){let R=zs[g.place],N=n.width,H=N/(R.span||7.5),[F,z]=R.to(g.x,g.y);s.fillStyle="#120506",s.fillRect(0,0,N,N);let X=R.w*H,I=R.h*H,B=Z=>N/2+(Z-F)*X,Y=Z=>N/2+(Z-z)*I;y()&&s.drawImage(y(),B(0),Y(0),X,I),w(s,B,Y,6),s.save(),s.translate(N/2,N/2),s.rotate(g.over?m():M());let J=s.createRadialGradient(0,0,0,0,0,N*.36);J.addColorStop(0,"rgba(255,226,168,.55)"),J.addColorStop(1,"rgba(255,226,168,0)"),s.fillStyle=J,s.beginPath(),s.moveTo(0,0),s.arc(0,0,N*.36,-Math.PI/2-.55,-Math.PI/2+.55),s.fill(),s.restore(),T(s,N/2,N/2,17,g.over?m():M()),s.font='30px "Iowan Old Style",Palatino,Georgia,serif',s.textAlign="center",s.lineWidth=6,s.strokeStyle="#120506",s.strokeText("N",N/2,36),s.fillStyle="#ffd896",s.fillText("N",N/2,36)}function p(){let R=zs[g.place];r.height=1200,r.width=Math.round(1200*R.w/R.h),y()&&o.drawImage(y(),0,0,r.width,r.height);let N=X=>X*r.width,H=X=>X*r.height;o.font='34px "Iowan Old Style",Palatino,Georgia,serif',o.textAlign="center";for(let X of l)if(!X.door){let[I,B]=R.to(X.p[0],X.p[1]),Y=o.measureText(X.t).width/2+8,J=Math.max(Y,Math.min(r.width-Y,N(I))),Z=H(R.to(g.x,g.y)[1]),ne=N(R.to(g.x,g.y)[0]),ue=Math.abs(ne-J)<Y+24&&Math.abs(Z-H(B))<56,be=Math.max(40,ue?Z-52:H(B));o.lineWidth=9,o.strokeStyle="rgba(18,5,6,.92)",o.lineJoin="round",o.strokeText(X.t,J,be),o.fillStyle="#ffe2a8",o.fillText(X.t,J,be)}let[F,z]=R.to(g.x,g.y);T(o,N(F),H(z),30,M())}function v(){let R=ft[g.place],N=R.part||g.place;Ve("#plan h2").textContent=R.name||R.label,Ve("#places").replaceChildren(...Object.keys(ft[N].views).map(H=>x(H,()=>{Ve("#plan").close(),fi(),Ai(N,H)}))),Ve("#plan").showModal(),p()}r.addEventListener("click",R=>{let N=r.getBoundingClientRect(),[H,F]=zs[g.place].from((R.clientX-N.left)/N.width,(R.clientY-N.top)/N.height);Ve("#plan").close(),fi(),ko(H,F)});async function P(){let R=ft[g.place];h[g.place]=await f(g.place),Ve("#rooms").replaceChildren(...Object.entries(ft).map(([N,H])=>{let F=x(H.name||H.label,()=>{if(N===g.place&&!g.over&&Ve("#rooms").classList.contains("tucked"))return Ho("rooms",!1);fi(),N!==g.place&&Ai(N)});return F.setAttribute("aria-pressed",N===g.place),F}),Ir),Vn.sync();{let N=Ve("#rooms"),H=N.querySelector("[aria-pressed=true]");H&&(N.scrollLeft=H.offsetLeft-(N.clientWidth-H.offsetWidth)/2)}l=[...Object.entries(R.views).filter(([,N])=>N.sign).map(([N,H])=>({t:N,p:H.sign,f:()=>Ai(g.place,N)})),...Wg[g.place].map(([N,H,F])=>({t:F||"To the "+ft[N].label,p:H,door:!0,f:()=>Ai(N)})),...g.place==="outside"?Object.entries(yS).map(([N,H])=>({t:ft[N].label,p:H,door:!0,open:!0,fl:{ballroom:0,pool:2,closets:2}[N]??3,f:()=>{Vi("follow"),Ai(N)}})):[],...g.place==="outside"?Object.entries(vS).flatMap(([N,H])=>Object.entries(H).map(([F,z])=>({t:F.trim(),p:z,door:!0,open:!0,spot:!0,fl:+N,f:()=>qS(z[0],z[1],z[2]-.8,9)}))):[]];for(let N of l)N.b=x(N.t,()=>{fi(),N.f()},N.door?"room off":"off");i.replaceChildren(...l.map(N=>N.b));for(let N of l)N.w=N.b.offsetWidth,N.hh=N.b.offsetHeight}function L(){if(!g.place||!l.length)return;let R=innerWidth,N=innerHeight,H=Fu.matches,F=W();if(g.arrange){for(let z of l)z.b.classList.add("off");Mt.draw(),++u%2&&(H||S(),n.offsetParent&&b());return}for(let z of l)d.set(z.p[0],z.p[2],-z.p[1]),z.d=d.distanceTo(We.position),d.project(We),z.x=(d.x+1)/2*R,z.y=(1-d.y)/2*N,z.on=d.z<1&&z.d>1.9&&!(z.d>(g.over?110:g.place==="outside"?34:H?9:15))&&(z.open?g.over&&Math.max(ui,hi)>.8&&(!z.fl||z.fl===g.floor):!(g.over&&z.door)&&!(g.place==="outside"&&hi>0));for(let z of[...l].sort((X,I)=>X.d-I.d)){let X=z.open?1:Math.max(.78,Math.min(1.06,6/z.d)),I=z.w*X/2,B=z.y-z.hh*X-14,Y=[z.x-I,B,z.x+I,z.y];z.on&&(Y[0]<4||Y[2]>R-4||B<4||z.y>N-4||F.some(J=>Y[0]<J[2]+6&&Y[2]>J[0]-6&&Y[1]<J[3]+6&&Y[3]>J[1]-6))&&(z.on=!1),z.on&&F.push(Y),z.b.classList.toggle("off",!z.on),z.on&&(z.b.style.transform=`translate(${(z.x-z.w/2).toFixed(1)}px,${(z.y-z.hh-14).toFixed(1)}px) scale(${X.toFixed(3)})`)}Mt.draw(),++u%2&&(H||S(),n.offsetParent&&b())}let D=[],O=0;function W(){return O++%20===0&&(D=[Ve("#toast").classList.contains("on")?"#toast":"#rooms","#rooms","#dock","#mood","#corner","#eye","#lift","#start","#shell",...Fu.matches?[]:["#compass"]].map(Ve).filter(R=>R.getClientRects().length).map(R=>{let N=R.getBoundingClientRect();return[N.left,N.top,N.right,N.bottom]})),[...D]}return{enter:P,draw:L,plan:v,setPlan:(R,N)=>{_[R]=N},press:(R,N)=>Ve(`[data-act=${R}]`).setAttribute("aria-pressed",N),toast:R=>{let N=Ve("#toast");N.textContent=R,N.classList.add("on"),clearTimeout(c),c=setTimeout(()=>N.classList.remove("on"),2600)},list:()=>l}})();for(let i of["#dock","#mood"])Ve(i).addEventListener("click",e=>{let t=e.target.closest("button");t?.dataset.act&&(t.dataset.act!=="tour"&&(Ve("#start").hidden=!0),qu(t.dataset.act),t.blur())});Ve("#eye").addEventListener("click",i=>{let e=i.target.closest("button");e&&!e.dataset.tuck&&(e.dataset.d||(g.rise=0),Wu(e.dataset.d?g.eye+ +e.dataset.d:_d),e.blur())});Ve("#arrange [data-done]").onclick=()=>Cr(!1);Ve("#mini").onclick=()=>qu("plan");Ve("#walkin").onclick=()=>{if(fi(),tn.focus(),g.place==="outside"){if(!Rn||g.over)return Ai("halls");g.goal="ballroom",Gu()}};Ve("#doll").onclick=i=>{t0(!(g.over&&g.doll)),i.currentTarget.blur()};Ve("#floors").addEventListener("click",i=>{let e=i.target.closest("button");e&&(e.blur(),n0(+e.dataset.open))});for(let i of document.querySelectorAll("#lift button")){let e=i.dataset.lift,t=()=>vn.delete(e);i.addEventListener("pointerdown",n=>{fi(),vn.add(e);try{i.setPointerCapture(n.pointerId)}catch{}});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,t);i.addEventListener("contextmenu",n=>n.preventDefault()),i.addEventListener("click",n=>{if(n.detail)i.blur();else{let s=e==="Up"?.5:-.5;g.over?(Fe.t.y+=s,dl()):Ad(s)}})}Ve("#tourin").onclick=()=>f0();for(let i of document.querySelectorAll("dialog"))i.querySelector("[data-close]").onclick=()=>i.close(),i.addEventListener("click",e=>e.target===i&&i.close());function Id(){let i=innerWidth,e=innerHeight;!i||!e||(We.aspect=i/e,r0(),We.updateProjectionMatrix(),Cn.setPixelRatio(Fo),Cn.setSize(i,e,!1),ys.setPixelRatio(Fo),ys.setSize(i,e))}xt.press("people",Ys.on);x0(xd("tags")!=="0");{let i=xd("tab"),e=(xd("folded")||"").split(",");(i==="color"||i==="scenes"||i==="events")&&ml(i);for(let t of zu)e.includes(t)&&Ho(t,!0)}addEventListener("resize",Id);Id();var ad=0,ld=0,Gg=0;window.__lodge={S:g,O:Fe,SKY:It,keys:vn,plans:Mt,mode:Vi,pass:Qg,loadRoom:Rr,walkThere:i=>{g.goal=i,Gu()},near:Td,regroup:fl,WAY:()=>Rn,arrange:Cr,setEye:Wu,cam:We,go:Ai,act:qu,walkTo:ko,route:bd,renderer:Cn,step:u0,hud:xt,PLACES:ft,ready:Je,light:Vn,tab:ml,setDoll:t0,setFloor:n0,SHELL:Un,folk:Ys,fps:0};Cn.setAnimationLoop(i=>{let e=Math.min(.05,(i-ad)/1e3||0);if(ld+=i-ad,ad=i,Vn.tick(e),LS(e),Je.hall&&Ys.fest.on&&(g.room?.id==="hall"||g.over||Td.hall)&&Ys.fest.tick(e,g.place==="ballroom"&&!g.over?[g.x,g.y]:null),g.room){let t=Vn.u(g.room.id);if(t){for(let n=0;n<4;n++)ll.uL.value[n].copy(t.uL.value[n]);ll.uKz.value.copy(t.uKz.value),ll.uMix.value=t.uMix.value}else ll.uMix.value=0}if(g.lit+=(Lu[g.lights][1]-g.lit)*(1-Math.exp(-e*3.2)),!(!g.nav||qs&&!window.__ready)&&(u0(e),g.dirty.size&&!Mt.dragging&&(We.updateMatrixWorld(),s1(),h0()),ys.render(),xt.draw(),o1(),++Gg===60)){let t=ld/60;window.__lodge.fps=1e3/t,Gg=0,ld=0,t>30&&Fo>1&&!document.hidden&&(Fo=Math.max(1,Fo*.8),Id())}});var Vg=(()=>{try{return+localStorage.getItem("velvet-lodge-eye")}catch{return 0}})();Wu(Vg>1?Vg:_d);Vi({eyes:"eyes",overview:"over"}[Vs.get("camera")]||(Vs.get("view")==="overview"?"over":"follow"));var l1=(()=>{try{return{hall:"ballroom",sky:"sky",rebekah:"rebekah",pool:"pool",closets:"closets"}[JSON.parse(atob(location.hash.match(/layout=([\w-]+)/)[1].replace(/-/g,"+").replace(/_/g,"/")))[0]]}catch{return null}})();await Ai(ft[Vs.get("room")]?Vs.get("room"):l1||Object.keys(ft).find(i=>ft[i].views[Vs.get("view")])||"ballroom",Vs.get("view"));Ve("#start").hidden=Vs.has("view")||g.over;g.place!=="outside"&&(Ve("#walkin").textContent="Look around");{let i=Mt.name.replace(" (edited)",""),e=m0().find(([,t])=>t.tag===Vs.get("event"));e?(await g0(e[0]),Bo&&(gd(!1),Bo=!1)):g.room?.id==="hall"&&p0(i),Xu()}ZS();Promise.allSettled([...cl,i0]).then(()=>{cl=null});g.place==="outside"&&!navigator.connection?.saveData&&setTimeout(()=>Rr("hall").catch(()=>{xs.hall=null}),1500);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
