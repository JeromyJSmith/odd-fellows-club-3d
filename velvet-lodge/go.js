var Qp=0,tf=1,em=2;var Ka=1,tm=2,Ro=3,Xi=0,Bn=1,en=2,bs=0,Co=1,Ss=2,nf=3,sf=4,nm=5;var br=100,im=101,sm=102,rm=103,om=104,am=200,lm=201,cm=202,um=203,rf=204,of=205,hm=206,fm=207,dm=208,pm=209,mm=210,gm=211,xm=212,_m=213,ym=214,ac=0,lc=1,cc=2,ao=3,uc=4,hc=5,fc=6,dc=7,af=0,vm=1,Mm=2,gi=0,Za=1,Ja=2,$a=3,Sr=4,ja=5,wr=6,Tr=7,Vh="attached",bm="detached",lf=300,Er=301,Po=302,Ar=303,Oc=304,zi=1e3,Wn=1001,lo=1002,zt=1003,Fc=1004;var Rr=1005;var Yt=1006,Io=1007;var Yn=1008;var Kn=1009,cf=1010,uf=1011,Lo=1012,Bc=1013,Zn=1014,li=1015,tn=1016,kc=1017,zc=1018,Cr=1020,hf=35902,ff=35899,df=1021,pf=1022,xi=1023,hs=1026,ws=1027,Hc=1028,Vc=1029,Gs=1030,Gc=1031;var Wc=1033,Qa=33776,el=33777,tl=33778,nl=33779,Xc=35840,qc=35841,Yc=35842,Kc=35843,Zc=36196,Jc=37492,$c=37496,jc=37488,Qc=37489,il=37490,eu=37491,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,lu=37815,cu=37816,uu=37817,hu=37818,fu=37819,du=37820,pu=37821,mu=36492,gu=36494,xu=36495,_u=36283,yu=36284,sl=36285,vu=36286,Sm=2200,wm=2201,Tm=2202,pr=2300,mr=2301,rc=2302,Gh=2303,hr=2400,fr=2401,ga=2402,Mu=2500,Em=2501,mf=0,rl=1,No=2,Am=3200;var bu=0,Rm=1,Ii="",Rt="srgb",Mn="srgb-linear",xa="linear",Mt="srgb";var oc=7680;var Cm=519,Pm=512,Im=513,Lm=514,gf=515,Nm=516,Dm=517,xf=518,_f=519,yf=35044;var vf="300 es",di=2e3,co=2001;function ox(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){let i=uo("canvas");return i.style.display="block",i}var sp={},ho=null;function _a(...i){let e="THREE."+i.shift();ho?ho("log",e,...i):console.log(e,...i)}function Om(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Om(i);let e="THREE."+i.shift();if(ho)ho("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Om(i);let e="THREE."+i.shift();if(ho)ho("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in sp||(sp[e]=!0,Ze(...i))}function Fm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bm={[ac]:ac,[cc]:fc,[uc]:uc,[ao]:hc,[lc]:lc,[fc]:cc,[dc]:dc,[hc]:ao},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rp=1234567,fa=Math.PI/180,gr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Mf(i,e){return(i%e+e)%e}function lx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cx(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function ux(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function hx(i,e=1){return e-Math.abs(Mf(i,e*2)-e)}function fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function px(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mx(i,e){return i+Math.random()*(e-i)}function gx(i){return i*(.5-Math.random())}function xx(i){i!==void 0&&(rp=i);let e=rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _x(i){return i*fa}function yx(i){return i*gr}function vx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,e){if(e.constructor===Float32Array)return i;let t=Su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wf(i,e){if(e.constructor===Float32Array)return i;let t=Su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wu={DEG2RAD:fa,RAD2DEG:gr,generateUUID:Li,clamp:ut,euclideanModulo:Mf,mapLinear:lx,inverseLerp:cx,lerp:da,damp:ux,pingpong:hx,smoothstep:fx,smootherstep:dx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:xx,degToRad:_x,radToDeg:yx,isPowerOfTwo:vx,ceilPowerOfTwo:Mx,floorPowerOfTwo:bf,setQuaternionFromProperEuler:bx,normalize:wf,denormalize:Sf},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],b=r[o+3];if(f!==b||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*b;p<0&&(h=-h,d=-d,m=-m,b=-b,p=-p);let _=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);_=Math.sin(_*v)/E,a=Math.sin(a*v)/E,l=l*_+h*a,c=c*_+d*a,u=u*_+m*a,f=f*_+b*a}else{l=l*_+h*a,c=c*_+d*a,u=u*_+m*a,f=f*_+b*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new W,op=new Ot,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],b=s[0],p=s[3],_=s[6],v=s[1],E=s[4],S=s[7],T=s[2],M=s[5],x=s[8];return r[0]=o*b+a*v+l*T,r[3]=o*p+a*E+l*M,r[6]=o*_+a*S+l*x,r[1]=c*b+u*v+f*T,r[4]=c*p+u*E+f*M,r[7]=c*_+u*S+f*x,r[2]=h*b+d*v+m*T,r[5]=h*p+d*E+m*M,r[8]=h*_+d*S+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*c-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=h*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new it,ap=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var at=Sx();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=uo("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Tx=0,_h=new W,un=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Yt,o=Yn,a=xi,l=Kn,c=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Li(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=lf;un.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],b=l[2],p=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(d+1)/2,T=(_+1)/2,M=(u+h)/4,x=(f+b)/4,y=(m+p)/4;return E>S&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-b)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var He=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,m,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,b,p)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,b,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=m,_[11]=b,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),o=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,b=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-b*c,t[9]=-a*l,t[2]=b-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,b=c*f;t[0]=h+b*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=b+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,b=c*f;t[0]=h-b*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=b-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,b=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+b,t[1]=l*f,t[5]=b*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,m=a*l,b=a*c;t[0]=l*u,t[4]=b-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-b*f}else if(e.order==="XZY"){let h=o*l,d=o*c,m=a*l,b=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+b,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ex,e,Ax)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ls.crossVectors(n,ei),Ls.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ls.crossVectors(n,ei)),Ls.normalize(),Ll.crossVectors(ei,Ls),s[0]=Ls.x,s[4]=Ll.x,s[8]=ei.x,s[1]=Ls.y,s[5]=Ll.y,s[9]=ei.y,s[2]=Ls.z,s[6]=Ll.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],b=n[6],p=n[10],_=n[14],v=n[3],E=n[7],S=n[11],T=n[15],M=s[0],x=s[4],y=s[8],L=s[12],P=s[1],D=s[5],O=s[9],H=s[13],w=s[2],C=s[6],k=s[10],z=s[14],q=s[3],B=s[7],N=s[11],U=s[15];return r[0]=o*M+a*P+l*w+c*q,r[4]=o*x+a*D+l*C+c*B,r[8]=o*y+a*O+l*k+c*N,r[12]=o*L+a*H+l*z+c*U,r[1]=u*M+f*P+h*w+d*q,r[5]=u*x+f*D+h*C+d*B,r[9]=u*y+f*O+h*k+d*N,r[13]=u*L+f*H+h*z+d*U,r[2]=m*M+b*P+p*w+_*q,r[6]=m*x+b*D+p*C+_*B,r[10]=m*y+b*O+p*k+_*N,r[14]=m*L+b*H+p*z+_*U,r[3]=v*M+E*P+S*w+T*q,r[7]=v*x+E*D+S*C+T*B,r[11]=v*y+E*O+S*k+T*N,r[15]=v*L+E*H+S*z+T*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],b=e[7],p=e[11],_=e[15],v=l*d-c*h,E=a*d-c*f,S=a*h-l*f,T=o*d-c*u,M=o*h-l*u,x=o*f-a*u;return t*(b*v-p*E+_*S)-n*(m*v-p*T+_*M)+s*(m*E-b*T+_*x)-r*(m*S-b*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],b=e[13],p=e[14],_=e[15],v=t*a-n*o,E=t*l-s*o,S=t*c-r*o,T=n*l-s*a,M=n*c-r*a,x=s*c-r*l,y=u*b-f*m,L=u*p-h*m,P=u*_-d*m,D=f*p-h*b,O=f*_-d*b,H=h*_-d*p,w=v*H-E*O+S*D+T*P-M*L+x*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=(a*H-l*O+c*D)*C,e[1]=(s*O-n*H-r*D)*C,e[2]=(b*x-p*M+_*T)*C,e[3]=(h*M-f*x-d*T)*C,e[4]=(l*P-o*H-c*L)*C,e[5]=(t*H-s*P+r*L)*C,e[6]=(p*S-m*x-_*E)*C,e[7]=(u*x-h*S+d*E)*C,e[8]=(o*O-a*P+c*y)*C,e[9]=(n*P-t*O-r*y)*C,e[10]=(m*M-b*S+_*v)*C,e[11]=(f*S-u*M-d*v)*C,e[12]=(a*L-o*D-l*y)*C,e[13]=(t*D-n*L+s*y)*C,e[14]=(b*E-m*T-p*v)*C,e[15]=(u*T-f*E+h*v)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,m=r*f,b=o*u,p=o*f,_=a*f,v=l*c,E=l*u,S=l*f,T=n.x,M=n.y,x=n.z;return s[0]=(1-(b+_))*T,s[1]=(d+S)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(h+_))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+E)*x,s[9]=(p-v)*x,s[10]=(1-(h+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qr.set(s[0],s[1],s[2]).length(),a=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,u=1/a,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,t.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===di)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===di)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qr=new W,Ai=new He,Ex=new W(0,0,0),Ax=new W(1,1,1),Ls=new W,Ll=new W,ei=new W,cp=new He,up=new Ot,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return up.setFromEuler(this),this.setFromQuaternion(up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rx=0,hp=new W,Yr=new Ot,ss=new He,Nl=new W,na=new W,Cx=new W,Px=new Ot,fp=new W(1,0,0),dp=new W(0,1,0),pp=new W(0,0,1),mp={type:"added"},Ix={type:"removed"},Kr={type:"childadded",child:null},yh={type:"childremoved",child:null},$t=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new ni,n=new Ot,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new it}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(na,Nl,this.up):ss.lookAt(Nl,na,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ss),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new W(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),_=this._getHandJoint(c,b);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Mf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return at.workingToColorSpace(An.copy(this),e),Math.round(ut(An.r*255,0,255))*65536+Math.round(ut(An.g*255,0,255))*256+Math.round(ut(An.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Rt){at.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Dl);let n=da(Ns.h,Dl.h,t),s=da(Ns.s,Dl.s,t),r=da(Ns.l,Dl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ue;Ue.NAMES=km;var va=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new W,rs=new W,Mh=new W,os=new W,Zr=new W,Jr=new W,gp=new W,bh=new W,Sh=new W,wh=new W,Th=new nt,Eh=new nt,Ah=new nt,Bs=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),rs.subVectors(n,t),Mh.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(rs),l=Ri.dot(Mh),c=rs.dot(rs),u=rs.dot(Mh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Th.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),Th.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),rs.subVectors(e,t),Ri.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ri.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),Jr.subVectors(r,n),bh.subVectors(e,n);let l=Zr.dot(bh),c=Jr.dot(bh);if(l<=0&&c<=0)return t.copy(n);Sh.subVectors(e,s);let u=Zr.dot(Sh),f=Jr.dot(Sh);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Zr,o);wh.subVectors(e,r);let d=Zr.dot(wh),m=Jr.dot(wh);if(m>=0&&d<=m)return t.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Jr,a);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return gp.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(gp,a);let _=1/(p+b+h);return o=b*_,a=h*_,t.copy(n).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Ol.subVectors(this.max,ia),$r.subVectors(e.a,ia),jr.subVectors(e.b,ia),Qr.subVectors(e.c,ia),Ds.subVectors(jr,$r),Us.subVectors(Qr,jr),ar.subVectors($r,Qr);let t=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-ar.z,ar.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,ar.z,0,-ar.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-ar.y,ar.x,0];return!Rh(t,$r,jr,Qr,Ol)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,$r,jr,Qr,Ol))?!1:(Fl.crossVectors(Ds,Us),t=[Fl.x,Fl.y,Fl.z],Rh(t,$r,jr,Qr,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new W,new W,new W,new W,new W,new W,new W,new W],Ci=new W,Ul=new On,$r=new W,jr=new W,Qr=new W,Ds=new W,Us=new W,ar=new W,ia=new W,Ol=new W,Fl=new W,lr=new W;function Rh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new W,Bl=new xe,Nx=0,bt=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.array)}};var Ma=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dx=new On,sa=new W,Ch=new W,_n=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Ch)),this.expandByPoint(sa.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ux=0,fi=new He,Ph=new $t,eo=new W,ti=new On,ra=new On,xn=new W,Ht=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ox(e)?ba:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ti.min,ra.min),ti.expandByPoint(xn),xn.addVectors(ti.max,ra.max),ti.expandByPoint(xn)):(ti.expandByPoint(ra.min),ti.expandByPoint(ra.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),xn.add(eo)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new W,l[L]=new W;let u=new W,f=new W,h=new W,d=new xe,m=new xe,b=new xe,p=new W,_=new W;function v(L,P,D){c[L]=c[P]=c[D]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,P),b.fromBufferAttribute(r,D),f.sub(u),h.sub(u),m.sub(d),b.sub(d);let O=1/(m.x*b.y-b.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(b.y).addScaledVector(h,-m.y).multiplyScalar(O),_.copy(h).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(O),a[L].add(p),a[P].add(p),a[D].add(p),l[L].add(_),l[P].add(_),l[D].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,P=E.length;L<P;++L){let D=E[L],O=D.start,H=D.count;for(let w=O,C=O+H;w<C;w+=3)v(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let S=new W,T=new W,M=new W,x=new W;function y(L){M.fromBufferAttribute(s,L),x.copy(M);let P=a[L];S.copy(P),S.sub(M.multiplyScalar(M.dot(P))).normalize(),T.crossVectors(x,P);let O=T.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,O)}for(let L=0,P=n.count;L<P;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),b=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let b=0,p=l.length;b<p;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*u;for(let _=0;_<u;_++)h[m++]=c[d++]}return new bt(h,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yf,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new W,zs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Su(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.data.array)}},Ih=new W,Ox=new W,Fx=new it,Un=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ih.subVectors(n,t).cross(Ox.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fx.getNormalMatrix(e),s=this.coplanarPoint(Ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bx=0,Xn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Co,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=of,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new W,Lh=new W,kl=new W,zl=new W,Hi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lh.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(Lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(kl),a=zl.dot(this.direction),l=-zl.dot(kl),c=zl.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*l-a,h=o*a-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let b=1/u;f*=b,h*=b,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lh).addScaledVector(kl,h),d}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,b=t.y-o.y,p=t.z-o.z,_=n.x-o.x,v=n.y-o.y,E=n.z-o.z,S=Math.abs(l),T=Math.abs(c),M=Math.abs(u),x,y,L,P,D,O,H,w,C,k,z,q;if(S>=T&&S>=M?(L=l,O=f,C=m,q=_,l>=0?(x=c,y=u,P=h,D=d,H=b,w=p,k=v,z=E):(x=u,y=c,P=d,D=h,H=p,w=b,k=E,z=v)):T>=M?(L=c,O=h,C=b,q=v,c>=0?(x=u,y=l,P=d,D=f,H=p,w=m,k=E,z=_):(x=l,y=u,P=f,D=d,H=m,w=p,k=_,z=E)):(L=u,O=d,C=p,q=E,u>=0?(x=l,y=c,P=f,D=h,H=m,w=b,k=_,z=v):(x=c,y=l,P=h,D=f,H=b,w=m,k=v,z=_)),L===0)return null;let B=x/L,N=y/L,U=1/L,X=P-B*O,J=D-N*O,Y=H-B*C,ne=w-N*C,he=k-B*q,fe=z-N*q,ue=he*ne-fe*Y,Xe=X*fe-J*he,xt=Y*J-ne*X;if(s){if(ue<0||Xe<0||xt<0)return null}else if((ue<0||Xe<0||xt<0)&&(ue>0||Xe>0||xt>0))return null;let _e=ue+Xe+xt;if(_e===0)return null;let Ee=U*(ue*O+Xe*C+xt*q);return(_e>0?Ee<0:Ee>0)?null:this.at(Ee/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_p=new He,cr=new Hi,Hl=new _n,yp=new W,Vl=new W,Gl=new W,Wl=new W,Nh=new W,Xl=new W,vp=new W,ql=new W,vt=class extends $t{constructor(e=new Ht,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Nh.fromBufferAttribute(f,e),o?Xl.addScaledVector(Nh,u):Xl.addScaledVector(Nh.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Hl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Hl,yp)===null||cr.origin.distanceToSquared(yp)>(e.far-e.near)**2))&&(_p.copy(r).invert(),cr.copy(e.ray).applyMatrix4(_p),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=h.length;m<b;m++){let p=h[m],_=o[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,T=E;S<T;S+=3){let M=a.getX(S),x=a.getX(S+1),y=a.getX(S+2);s=Yl(this,_,e,n,c,u,f,M,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let p=m,_=b;p<_;p+=3){let v=a.getX(p),E=a.getX(p+1),S=a.getX(p+2);s=Yl(this,o,e,n,c,u,f,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=h.length;m<b;m++){let p=h[m],_=o[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,T=E;S<T;S+=3){let M=S,x=S+1,y=S+2;s=Yl(this,_,e,n,c,u,f,M,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=m,_=b;p<_;p+=3){let v=p,E=p+1,S=p+2;s=Yl(this,o,e,n,c,u,f,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function kx(i,e,t,n,s,r,o,a){let l;if(e.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;ql.copy(a),ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ql);return c<t.near||c>t.far?null:{distance:c,point:ql.clone(),object:i}}function Yl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Vl),i.getVertexPosition(l,Gl),i.getVertexPosition(c,Wl);let u=kx(i,e,t,n,Vl,Gl,Wl,vp);if(u){let f=new W;Bs.getBarycoord(vp,Vl,Gl,Wl,f),s&&(u.uv=Bs.getInterpolatedAttribute(s,a,l,c,f,new xe)),r&&(u.uv1=Bs.getInterpolatedAttribute(r,a,l,c,f,new xe)),o&&(u.normal=Bs.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new W,materialIndex:0};Bs.getNormal(Vl,Gl,Wl,h.normal),u.face=h,u.barycoord=f}return u}var oa=new nt,Mp=new nt,bp=new nt,zx=new nt,Sp=new He,Kl=new W,Dh=new _n,wp=new He,Uh=new Hi,fs=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(s),e.ray.intersectsSphere(Dh)!==!1&&(wp.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(wp),!(this.boundingBox!==null&&Uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mp.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(oa.copy(t),t.set(0,0,0,0)):(oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=Mp.getComponent(r);Sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(zx.copy(oa).applyMatrix4(Sp),o)}}return t.isVector4&&(t.w=oa.w),t.applyMatrix4(this.bindMatrixInverse)}},Vi=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},ii=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,u=zt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new He,Hx=new He,ds=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Hx;Tp.multiplyMatrices(a,t[r]),Tp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ii(t,e,e,xi,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new Vi),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ps=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new He,Ep=new He,Zl=[],Ap=new On,Vx=new He,aa=new vt,la=new _n,Sa=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),Ap.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),la.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,to),Ep.multiplyMatrices(n,to),aa.matrixWorld=Ep,aa.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){let l=Zl[o];l.instanceId=r,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(s*this.count),s,this.count,Hc,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new _n,Gx=new xe(.5,.5),Jl=new W,Hs=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],b=r[9],p=r[10],_=r[11],v=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,_-m,T-v).normalize(),s[1].setComponents(c+o,d+u,_+m,T+v).normalize(),s[2].setComponents(c+a,d+f,_+b,T+E).normalize(),s[3].setComponents(c-a,d-f,_-b,T-E).normalize(),n)s[4].setComponents(l,h,p,S).normalize(),s[5].setComponents(c-l,d-h,_-p,T-S).normalize();else if(s[4].setComponents(c-l,d-h,_-p,T-S).normalize(),t===di)s[5].setComponents(c+l,d+h,_+p,T+S).normalize();else if(t===co)s[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Gx.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jl.x=s.normal.x>0?e.max.x:e.min.x,Jl.y=s.normal.y>0?e.max.y:e.min.y,Jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rp=new He,xc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var go=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new W,yc=new W,Cp=new He,ca=new Hi,$l=new _n,Oh=new W,Pp=new W,xr=class extends $t{constructor(e=new Ht,t=new go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_c.fromBufferAttribute(t,s-1),yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_c.distanceTo(yc);e.setAttribute("lineDistance",new Ft(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;Cp.copy(s).invert(),ca.copy(e.ray).applyMatrix4(Cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let b=d,p=m-1;b<p;b+=c){let _=u.getX(b),v=u.getX(b+1),E=jl(this,e,ca,l,_,v,b);E&&t.push(E)}if(this.isLineLoop){let b=u.getX(m-1),p=u.getX(d),_=jl(this,e,ca,l,b,p,m-1);_&&t.push(_)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let b=d,p=m-1;b<p;b+=c){let _=jl(this,e,ca,l,b,b+1,b);_&&t.push(_)}if(this.isLineLoop){let b=jl(this,e,ca,l,m-1,d,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(_c.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),t.distanceSqToSegment(_c,yc,Oh,Pp)>n)return;Oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oh);if(!(c<e.near||c>e.far))return{distance:c,point:Pp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new W,Lp=new W,wa=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Lp);e.setAttribute("lineDistance",new Ft(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xo=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new He,Wh=new Hi,Ql=new _n,ec=new W,Ea=class extends $t{constructor(e=new Ht,t=new xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;Np.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=h,b=d;m<b;m++){let p=c.getX(m);ec.fromBufferAttribute(f,p),Dp(ec,p,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,b=d;m<b;m++)ec.fromBufferAttribute(f,m),Dp(ec,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(i,e,t,n,s,r,o){let a=Wh.distanceSqToPoint(i);if(a<t){let l=new W;Wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Aa=class extends un{constructor(e=[],t=Er,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends un{constructor(e,t,n=Zn,s,r,o,a=zt,l=zt,c,u=hs,f=1){if(u!==hs&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends pi{constructor(e,t=Zn,n=Er,s,r,o=zt,a=zt,l,c=hs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yo=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function m(b,p,_,v,E,S,T,M,x,y,L){let P=S/x,D=T/y,O=S/2,H=T/2,w=M/2,C=x+1,k=y+1,z=0,q=0,B=new W;for(let N=0;N<k;N++){let U=N*D-H;for(let X=0;X<C;X++){let J=X*P-O;B[b]=J*v,B[p]=U*E,B[_]=w,c.push(B.x,B.y,B.z),B[b]=0,B[p]=0,B[_]=M>0?1:-1,u.push(B.x,B.y,B.z),f.push(X/x),f.push(1-N/y),z+=1}}for(let N=0;N<y;N++)for(let U=0;U<x;U++){let X=h+U+C*N,J=h+U+C*(N+1),Y=h+(U+1)+C*(N+1),ne=h+(U+1)+C*N;l.push(X,J,ne),l.push(J,Y,ne),q+=6}a.addGroup(d,q,L),d+=q,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pa=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,b=[],p=n/2,_=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function v(){let S=new W,T=new W,M=0,x=(t-e)/n;for(let y=0;y<=r;y++){let L=[],P=y/r,D=P*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,w=H*l+a,C=Math.sin(w),k=Math.cos(w);T.x=D*C,T.y=-P*n+p,T.z=D*k,f.push(T.x,T.y,T.z),S.set(C,x,k).normalize(),h.push(S.x,S.y,S.z),d.push(H,1-P),L.push(m++)}b.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let P=b[L][y],D=b[L+1][y],O=b[L+1][y+1],H=b[L][y+1];(e>0||L!==0)&&(u.push(P,D,H),M+=3),(t>0||L!==r-1)&&(u.push(D,O,H),M+=3)}c.addGroup(_,M,0),_+=M}function E(S){let T=m,M=new xe,x=new W,y=0,L=S===!0?e:t,P=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*P,0),h.push(0,P,0),d.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let w=O/s*l+a,C=Math.cos(w),k=Math.sin(w);x.x=L*k,x.y=p*P,x.z=L*C,f.push(x.x,x.y,x.z),h.push(0,P,0),M.x=C*.5+.5,M.y=k*.5*P+.5,d.push(M.x,M.y),m++}for(let O=0;O<s;O++){let H=T+O,w=D+O;S===!0?u.push(w,w+1,H):u.push(w+1,w,H),y+=3}c.addGroup(_,y,S===!0?1:2),_+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new He;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends vo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Up=new W,Op=new W,Fh=new Tf,Bh=new Tf,kh=new Tf,Mc=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Op.subVectors(s[0],s[1]).add(s[0]),c=Op);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Up.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);b<1e-4&&(b=1),m<1e-4&&(m=b),p<1e-4&&(p=b),Fh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,b,p),Bh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,b,p),kh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,b,p)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Bh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),kh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Fh.calc(l),Bh.calc(l),kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wx(i,e){let t=1-i;return t*t*e}function Xx(i,e){return 2*(1-i)*i*e}function qx(i,e){return i*i*e}function pa(i,e,t,n){return Wx(i,e)+Xx(i,t)+qx(i,n)}function Yx(i,e){let t=1-i;return t*t*t*e}function Kx(i,e){let t=1-i;return 3*t*t*i*e}function Zx(i,e){return 3*(1-i)*i*i*e}function Jx(i,e){return i*i*i*e}function ma(i,e,t,n,s){return Yx(i,e)+Kx(i,t)+Zx(i,n)+Jx(i,s)}var Ia=class extends si{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends si{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y),ma(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends si{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends si{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends si{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends si{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y),pa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(a,l.x,c.x,u.x,f.x),Fp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Bp=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:Ia,CubicBezierCurve3:bc,EllipseCurve:vo,LineCurve:La,LineCurve3:Sc,QuadraticBezierCurve:Na,QuadraticBezierCurve3:wc,SplineCurve:Da}),Tc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_r=class extends Tc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ia(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class extends _r{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _r().fromJSON(s))}return this}};function $x(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=n_(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ua(r,o,t,a,l,c,0),o}function zm(i,e,t,n,s){let r;if(s===d_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=kp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=kp(o/n|0,i[o],i[o+1],r);return r&&bo(r,r.next)&&(Fa(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ua(i,e,t,n,s,r,o){if(!i)return;!o&&r&&a_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qx(i,n,s,r):jx(i)){e.push(l.i,i.i,c.i),Fa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=e_(yr(i),e),Ua(i,e,t,n,s,r,2)):o===2&&t_(i,e,t,n,s,r):Ua(yr(i),e,t,n,s,r,1);break}}}function jx(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&ua(s,a,r,l,o,c,m.x,m.y)&&Jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),m=Math.min(u,f,h),b=Math.max(a,l,c),p=Math.max(u,f,h),_=Xh(d,m,e,t,n),v=Xh(b,p,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=_&&S&&S.z<=v;){if(E.x>=d&&E.x<=b&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&ua(a,u,l,f,c,h,E.x,E.y)&&Jt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=b&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&ua(a,u,l,f,c,h,S.x,S.y)&&Jt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=_;){if(E.x>=d&&E.x<=b&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&ua(a,u,l,f,c,h,E.x,E.y)&&Jt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=b&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&ua(a,u,l,f,c,h,S.x,S.y)&&Jt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function e_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bo(n,s)&&Vm(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),Fa(t),Fa(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function t_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u_(o,a)){let l=Gm(o,a);o=yr(o,o.next),l=yr(l,l.next),Ua(o,e,t,n,s,r,0),Ua(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function n_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=zm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(c_(c))}s.sort(i_);for(let r=0;r<s.length;r++)t=s_(s[r],t);return t}function i_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function s_(i,e){let t=r_(i,e);if(!t)return e;let n=Gm(t,i);return yr(n,n.next),yr(t,t.next)}function r_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(bo(i,t))return t;do{if(bo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&o_(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function o_(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function a_(i,e,t,n){let s=i;do s.z===0&&(s.z=Xh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l_(s)}function l_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Xh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function c_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ua(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hm(i,e,t,n,s,r,o,a)}function u_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!h_(i,e)&&(Oa(i,e)&&Oa(e,i)&&f_(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||bo(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bo(i,e){return i.x===e.x&&i.y===e.y}function Vm(i,e,t,n){let s=nc(Jt(i,e,t)),r=nc(Jt(i,e,n)),o=nc(Jt(t,n,i)),a=nc(Jt(t,n,e));return!!(s!==r&&o!==a||s===0&&tc(i,t,e)||r===0&&tc(i,n,e)||o===0&&tc(t,i,n)||a===0&&tc(t,e,n))}function tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nc(i){return i>0?1:i<0?-1:0}function h_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function f_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gm(i,e){let t=qh(i.i,i.x,i.y),n=qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kp(i,e,t,n){let s=qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Yh=class{static triangulate(e,t,n=2){return $x(e,t,n)}},oo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zp(e),Hp(n,e);let o=e.length;t.forEach(zp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hp(n,t[l]);let a=Yh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ba=class i extends Ht{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new W,h=new xe,d=new W,m=new W,b=new W,p=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,d.x=_*1,d.y=-p,d.z=_*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,d.x=_*1,d.y=-p,d.z=_*0,m.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(m)}for(let v=0;v<=t;v++){let E=n+v*u*s,S=Math.sin(E),T=Math.cos(E);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*S,f.y=e[M].y,f.z=e[M].x*T,o.push(f.x,f.y,f.z),h.x=v/t,h.y=M/(e.length-1),a.push(h.x,h.y);let x=l[3*M+0]*S,y=l[3*M+1],L=l[3*M+0]*T;c.push(x,y,L)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,T=S,M=S+e.length,x=S+e.length+1,y=S+1;r.push(T,M,y),r.push(x,y,M)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ri=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],m=[],b=[],p=[];for(let _=0;_<u;_++){let v=_*h-o;for(let E=0;E<c;E++){let S=E*f-r;m.push(S,-v,0),b.push(0,0,1),p.push(E/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let E=v+c*_,S=v+c*(_+1),T=v+1+c*(_+1),M=v+1+c*_;d.push(E,S,M),d.push(S,T,M)}this.setIndex(d),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(b,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ka=class i extends Ht{constructor(e=new Mo([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,m=h.holes;oo.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,_=m.length;p<_;p++){let v=m[p];oo.isClockWise(v)===!0&&(m[p]=v.reverse())}let b=oo.triangulateShape(d,m);for(let p=0,_=m.length;p<_;p++){let v=m[p];d=d.concat(v)}for(let p=0,_=d.length;p<_;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,_=b.length;p<_;p++){let v=b[p],E=v[0]+f,S=v[1]+f,T=v[2]+f;n.push(E,S,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function p_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vp(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let s in n)e[s]=n[s]}return e}function Vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ts={clone:Pr,merge:Rn},g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=x_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=m_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ms=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fn=class extends ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ec=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function __(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function y_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fr:r=e,a=2*t-n;break;case ga:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fr:o=e,l=2*n-t;break;case ga:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),b=m*m,p=b*m,_=-h*p+2*h*b-h*m,v=(1+h)*p+(-1.5-2*h)*b+(-.5+h)*m+1,E=(-1-d)*p+(1.5+d)*b+.5*m,S=d*p-d*b;for(let T=0;T!==a;++T)r[T]=_*o[u+T]+v*o[c+T]+E*o[l+T]+S*o[f+T];return r}},za=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Cc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pc=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),b=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*b+o[l+p]*m;return r}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let b=o[c+m],p=o[l+m],_=d*h+m*2,v=f[_],E=f[_+1],S=e*h+m*2,T=u[S],M=u[S+1],x=M_(n,t,v,T,s);r[m]=Wm(x,b,E,M,p)}return r}};function Wm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function v_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Wm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=v_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ax(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let b=t[f+m];if(b!==t[h+m]||b!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=mr;var gs=class extends qn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=pr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var xs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="number";var Ic=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ot.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wi=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends qn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=pr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ys.prototype.ValueTypeName="vector";var Vs=class{constructor(e="",t=-1,n=[],s=Mu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(S_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=__(l);l=Gp(l,1,u),c=Gp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new xs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return Ha;case"quaternion":return Wi;case"bool":case"boolean":return gs;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function S_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b_(i.type);if(i.times===void 0){let n=[],s=[];y_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ha(i.settings)&&(t.settings={inTangents:Fs(i.settings.inTangents,Float32Array),outTangents:Fs(i.settings.outTangents,Float32Array)}),t}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Lc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new Lc,mi=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Kh=class extends Error{constructor(e,t){super(e),this.response=t}},vs=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=cs[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,b=0,p=new ReadableStream({start(_){v();function v(){f.read().then(({done:E,value:S})=>{if(E)_.close();else{b+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:d});for(let M=0,x=u.length;M<x;M++){let y=u[M];y.onProgress&&y.onProgress(T)}_.enqueue(S),v()}},E=>{_.error(E)})}}});return new Response(p)}else throw new Kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ki.add(`file:${e}`,c);let u=cs[e];delete cs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=cs[e];if(u===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var no=new WeakMap,vr=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=no.get(o);f===void 0&&(f=[],no.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=uo("img");function l(){u(),t&&t(this);let f=no.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}no.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),ki.remove(`image:${e}`);let h=no.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(f)}no.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Mr=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new un,o=new vr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wo=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var zh=new He,Yp=new W,Kp=new W,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new W,sc=new Ot,Bi=new W,Va=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,sc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ic,sc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new W,Zp=new xe,Jp=new xe,nn=class extends Va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Jp),t.subVectors(Jp,Zp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zh=class extends To{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends wo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jh=class extends To{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Wa=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oi=class extends Va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends To{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new $h}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Hh=new WeakMap,qa=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Hh.has(o)===!0?(s&&s(Hh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Hh.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var io=-90,so=1,Eo=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(io,so,e,t);s.layers=this.layers,this.add(s);let r=new nn(io,so,e,t);r.layers=this.layers,this.add(r);let o=new nn(io,so,e,t);o.layers=this.layers,this.add(o);let a=new nn(io,so,e,t);a.layers=this.layers,this.add(a);let l=new nn(io,so,e,t);l.layers=this.layers,this.add(l);let c=new nn(io,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=w_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function w_(){this._document.hidden===!1&&this.reset()}var Dc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,o,e,t,e,n),Ot.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Af="\\[\\]\\.:\\/",T_=new RegExp("["+Af+"]","g"),Rf="[^"+Af+"]",E_="[^"+Af.replace("\\.","")+"]",A_=/((?:WC+[\/:])*)/.source.replace("WC",Rf),R_=/(WCOD+)?/.source.replace("WCOD",E_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),I_=new RegExp("^"+A_+R_+C_+P_+"$"),L_=["material","materials","bones","map"],jh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){let t=I_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=jh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:hr,endingEnd:hr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Em:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Mu:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Tm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Sm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=fr,s.endingEnd=fr):(e?s.endingStart=this.zeroSlopeAtStart?fr:hr:s.endingStart=ga,t?s.endingEnd=this.zeroSlopeAtEnd?fr:hr:s.endingEnd=ga)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},N_=new Float32Array(1),Ao=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let f=0;f!==r;++f){let h=s[f],d=h.name,m=u[d];if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let b=t&&t._propertyBindings[f].binding.parsedPath;m=new Dc(Pt.create(n,d,b),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new za(new Float32Array(2),new Float32Array(2),1,N_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Vs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Mu),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Uc(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Vs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var $p=new He,Ms=class{constructor(e,t,n=0,s=1/0){this.ray=new Hi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $p.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($p),this}intersectObject(e,t=!0,n=[]){return Qh(e,this,n,t),n.sort(jp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qh(e[s],this,n,t);return n.sort(jp),n}};function jp(i,e){return i.distance-e.distance}function Qh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],e,t,!0)}}var ef=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Cf(i,e,t,n){let s=D_(n);switch(t){case df:return i*e;case Hc:return i*e/s.components*s.byteLength;case Vc:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case Gc:return i*e*2/s.components*s.byteLength;case pf:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case Wc:return i*e*4/s.components*s.byteLength;case Qa:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case Zc:case Jc:case jc:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:case il:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mu:case gu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(i){switch(i){case Kn:case cf:return{byteLength:1,components:1};case Lo:case uf:case tn:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case Zn:case Bc:case li:return{byteLength:4,components:1};case hf:case ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function F_(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],b=f[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++h,f[h]=b)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let b=f[d];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var B_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W_=`#ifdef USE_AOMAP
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
#endif`,X_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q_=`#ifdef USE_BATCHING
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
#endif`,Y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ay=`#define PI 3.141592653589793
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
} // validated`,ly=`vec3 transformedNormal = objectNormal;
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
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,My=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wy=`#ifdef USE_GRADIENTMAP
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
}`,Ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Uy=`uniform sampler2D dfgLUT;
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
}`,Oy=`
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ky=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yy=`#if defined( USE_POINTS_UV )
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
#endif`,Ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$y=`#if defined( USE_MORPHCOLORS )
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
#endif`,jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform float backgroundBlurriness;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,tM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,oM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,uM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:B_,alphahash_pars_fragment:k_,alphamap_fragment:z_,alphamap_pars_fragment:H_,alphatest_fragment:V_,alphatest_pars_fragment:G_,aomap_fragment:W_,aomap_pars_fragment:X_,batching_pars_vertex:q_,batching_vertex:Y_,begin_vertex:K_,beginnormal_vertex:Z_,bsdfs:J_,iridescence_fragment:$_,bumpmap_pars_fragment:j_,clipping_planes_fragment:Q_,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ty,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:sy,color_pars_vertex:ry,color_vertex:oy,common:ay,defaultnormal_vertex:ly,displacementmap_pars_vertex:cy,displacementmap_vertex:uy,emissivemap_fragment:hy,emissivemap_pars_fragment:fy,colorspace_fragment:dy,colorspace_pars_fragment:py,envmap_fragment:my,envmap_common_pars_fragment:gy,envmap_pars_fragment:xy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Cy,envmap_vertex:yy,fog_vertex:vy,fog_pars_vertex:My,fog_fragment:by,fog_pars_fragment:Sy,gradientmap_pars_fragment:wy,lightmap_pars_fragment:Ty,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:Ay,lights_pars_begin:Ry,lights_toon_fragment:Py,lights_toon_pars_fragment:Iy,lights_phong_fragment:Ly,lights_phong_pars_fragment:Ny,lights_physical_fragment:Dy,lights_physical_pars_fragment:Uy,lights_fragment_begin:Oy,lights_fragment_maps:Fy,lights_fragment_end:By,lightprobes_pars_fragment:ky,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:Hy,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Gy,map_fragment:Wy,map_pars_fragment:Xy,map_particle_fragment:qy,map_particle_pars_fragment:Yy,metalnessmap_fragment:Ky,metalnessmap_pars_fragment:Zy,morphinstance_vertex:Jy,morphcolor_vertex:$y,morphnormal_vertex:jy,morphtarget_pars_vertex:Qy,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:hv,packing:fv,premultiplied_alpha_fragment:dv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:_v,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:vv,shadowmap_vertex:Mv,shadowmask_pars_fragment:bv,skinbase_vertex:Sv,skinning_pars_vertex:wv,skinning_vertex:Tv,skinnormal_vertex:Ev,specularmap_fragment:Av,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:Nv,uv_pars_vertex:Dv,uv_vertex:Uv,worldpos_vertex:Ov,background_vert:Fv,background_frag:Bv,backgroundCube_vert:kv,backgroundCube_frag:zv,cube_vert:Hv,cube_frag:Vv,depth_vert:Gv,depth_frag:Wv,distance_vert:Xv,distance_frag:qv,equirect_vert:Yv,equirect_frag:Kv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:$v,meshbasic_frag:jv,meshlambert_vert:Qv,meshlambert_frag:eM,meshmatcap_vert:tM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:oM,meshphysical_vert:aM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:uM,points_vert:hM,points_frag:fM,shadow_vert:dM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},Pe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yi={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yi.physical={uniforms:Rn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Tu={r:0,b:0,g:0},xM=new He,pg=new it;pg.set(-1,0,0,0,1,0,0,0,1);function _M(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function m(v){let E=!1,S=d(v);S===null?p(o,a):S&&S.isColor&&(p(S,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,E){let S=d(E);S&&S.isCubeTexture?(c===void 0&&(c=new vt(new yo(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Pr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pg),c.material.toneMapped=at.getTransfer(S.colorSpace)!==Mt,(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new ri(2,2),new qt({name:"BackgroundMaterial",uniforms:Pr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=at.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(Tu,Ef(i)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,E,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:b,dispose:_}}function yM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(D,O,H,w,C){let k=!1,z=f(D,w,H,O);r!==z&&(r=z,c(r.object)),k=d(D,w,H,C),k&&m(D,w,H,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(D,O,H,w),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,O,H,w){let C=w.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let z=D.isInstancedMesh===!0?D.id:0,q=k[z];q===void 0&&(q={},k[z]=q);let B=q[H.id];B===void 0&&(B={},q[H.id]=B);let N=B[C];return N===void 0&&(N=h(l()),B[C]=N),N}function h(D){let O=[],H=[],w=[];for(let C=0;C<t;C++)O[C]=0,H[C]=0,w[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:w,object:D,attributes:{},index:null}}function d(D,O,H,w){let C=r.attributes,k=O.attributes,z=0,q=H.getAttributes();for(let B in q)if(q[B].location>=0){let U=C[B],X=k[B];if(X===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;z++}return r.attributesNum!==z||r.index!==w}function m(D,O,H,w){let C={},k=O.attributes,z=0,q=H.getAttributes();for(let B in q)if(q[B].location>=0){let U=k[B];U===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(U=D.instanceColor));let X={};X.attribute=U,U&&U.data&&(X.data=U.data),C[B]=X,z++}r.attributes=C,r.attributesNum=z,r.index=w}function b(){let D=r.newAttributes;for(let O=0,H=D.length;O<H;O++)D[O]=0}function p(D){_(D,0)}function _(D,O){let H=r.newAttributes,w=r.enabledAttributes,C=r.attributeDivisors;H[D]=1,w[D]===0&&(i.enableVertexAttribArray(D),w[D]=1),C[D]!==O&&(i.vertexAttribDivisor(D,O),C[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let H=0,w=O.length;H<w;H++)O[H]!==D[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function E(D,O,H,w,C,k,z){z===!0?i.vertexAttribIPointer(D,O,H,C,k):i.vertexAttribPointer(D,O,H,w,C,k)}function S(D,O,H,w){b();let C=w.attributes,k=H.getAttributes(),z=O.defaultAttributeValues;for(let q in k){let B=k[q];if(B.location>=0){let N=C[q];if(N===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(N=D.instanceColor)),N!==void 0){let U=N.normalized,X=N.itemSize,J=e.get(N);if(J===void 0)continue;let Y=J.buffer,ne=J.type,he=J.bytesPerElement,fe=ne===i.INT||ne===i.UNSIGNED_INT||N.gpuType===Bc;if(N.isInterleavedBufferAttribute){let ue=N.data,Xe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,xt=N.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let _e=0;_e<B.locationSize;_e++)_(B.location+_e,ue.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let _e=0;_e<B.locationSize;_e++)p(B.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _e=0;_e<B.locationSize;_e++)E(B.location+_e,X/B.locationSize,ne,U,Xe*he,(xt+X/B.locationSize*_e)*he,fe)}else{if(N.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)_(B.location+ue,N.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ue=0;ue<B.locationSize;ue++)E(B.location+ue,X/B.locationSize,ne,U,X*he,X/B.locationSize*ue*he,fe)}}else if(z!==void 0){let U=z[q];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(B.location,U);break;case 3:i.vertexAttrib3fv(B.location,U);break;case 4:i.vertexAttrib4fv(B.location,U);break;default:i.vertexAttrib1fv(B.location,U)}}}}v()}function T(){L();for(let D in n){let O=n[D];for(let H in O){let w=O[H];for(let C in w){let k=w[C];for(let z in k)u(k[z].object),delete k[z];delete w[C]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let H in O){let w=O[H];for(let C in w){let k=w[C];for(let z in k)u(k[z].object),delete k[z];delete w[C]}}delete n[D.id]}function x(D){for(let O in n){let H=n[O];for(let w in H){let C=H[w];if(C[D.id]===void 0)continue;let k=C[D.id];for(let z in k)u(k[z].object),delete k[z];delete C[D.id]}}}function y(D){for(let O in n){let H=n[O],w=D.isInstancedMesh===!0?D.id:0,C=H[w];if(C!==void 0){for(let k in C){let z=C[k];for(let q in z)u(z[q].object),delete z[q];delete C[k]}delete H[w],Object.keys(H).length===0&&delete n[O]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function vM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function MM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kn&&x!==li&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:M}}function bM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,E=v*4,S=_.clippingState||null;l.value=S,S=u(m,h,E,d);for(let T=0;T!==E;++T)S[T]=t[T];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,m!==!0||p===null){let _=d+b*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,S=d;E!==b;++E,S+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var ll=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yo(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:bs});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Yt),new Eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qm=256,SM=3,wM=20,mg=256,gg=16,TM=3,EM=new W,AM=new Ue,Uo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new vt(new yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=EM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(AM));let p=new Eo(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qm,bf(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===Po?this._setSize(e.image.length===0?qm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ym(e,!1,!1),n=Math.log2(e)-SM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ym(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===Po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RM(),this._integrationMaterial=CM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-TM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(mg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ym(i,e,t){return new ll(i,{minFilter:Yn,generateMipmaps:e,type:tn,colorSpace:Mn,depthBuffer:t})}function cl(i,e,t){return new qt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Bn,blending:bs,depthTest:!1,depthWrite:!1})}function RM(){return cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mg}u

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
	`)}function CM(){return cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gg}},`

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
	`)}function PM(){return cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wM}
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
	`)}function Km(){return cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zm(){return cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function IM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ar||d===Oc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let b=new ll(m.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",c),a(b.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Ar||d===Oc,b=d===Er||d===Po;if(m||b){let p=t.get(h),_=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Uo(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return m&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Uo(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,d){return d===Ar?h.mapping=Er:d===Oc&&(h.mapping=Po),h}function l(h){let d=0,m=6;for(let b=0;b<m;b++)h[b]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function LM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function NM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function u(m){let b=m.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function f(m){let b=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let v=b!==null?b.array.length:p.array.length/3-1,E=p.count>=65535?ba:Ma,S=new E(Math.ceil(v/3)*6,1),T=S.array;if(b!==null){let x=b.array;_=b.version;for(let y=0,L=0;y<v;y+=3){let P=x[y+0],D=x[y+1],O=x[y+2];T[L++]=P,T[L++]=D,T[L++]=D,T[L++]=O,T[L++]=O,T[L++]=P}}else{_=p.version;for(let x=0,y=0;x<v;x+=3){let L=x+0,P=x+1,D=x+2;T[y++]=L,T[y++]=P,T[y++]=P,T[y++]=D,T[y++]=D,T[y++]=L}}S.version=_;let M=r.get(m);M&&e.remove(M),r.set(m,S)}function h(m){let b=r.get(m);if(b){let p=m.index;p!==null&&b.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function DM(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let b=0;for(let p=0;p<d;p++)b+=h[p];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function UM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function OM(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),b===!0&&(E=3);let S=a.attributes.position.count*E,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*T*4*f),x=new ya(M,S,T,f);x.type=li,x.needsUpdate=!0;let y=E*4;for(let P=0;P<f;P++){let D=p[P],O=_[P],H=v[P],w=S*T*4*P;for(let C=0;C<D.count;C++){let k=C*y;d===!0&&(s.fromBufferAttribute(D,C),M[w+k+0]=s.x,M[w+k+1]=s.y,M[w+k+2]=s.z,M[w+k+3]=0),m===!0&&(s.fromBufferAttribute(O,C),M[w+k+4]=s.x,M[w+k+5]=s.y,M[w+k+6]=s.z,M[w+k+7]=0),b===!0&&(s.fromBufferAttribute(H,C),M[w+k+8]=s.x,M[w+k+9]=s.y,M[w+k+10]=s.z,M[w+k+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new xe(S,T)},n.set(a,h),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function FM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var BM={[Za]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[wr]:"AGX_TONE_MAPPING",[Tr]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function kM(i,e,t,n,s,r){let o=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let f=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vt(u,f),d=new oi(-1,1,1,-1,0,1),m=null,b=null,p=!1,_,v=null,E=[],S=!1;this.setSize=function(T,M){o.setSize(T,M),a!==null&&a.setSize(T,M),l!==null&&l.setSize(T,M);for(let x=0;x<E.length;x++){let y=E[x];y.setSize&&y.setSize(T,M)}},this.setEffects=function(T){E=T,S=E.length>0&&E[0].isRenderPass===!0;let M=o.width,x=o.height;E.length>0&&a===null&&(a=new Xt(M,x,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(M,x,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(L=>L.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new pi(M,x),r===!0&&(c.format=ws,c.type=Cr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let L=0;L<E.length;L++){let P=E[L];P.setSize&&P.setSize(M,x),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,M){if(p||T.toneMapping===gi&&E.length===0)return!1;if(v=M,M!==null){let x=M.width,y=M.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return S===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=gi,!0},this.hasRenderPass=function(){return S},this.end=function(T,M){T.toneMapping=_,p=!0;let x=o,y=a;for(let L=0;L<E.length;L++){let P=E[L];P.enabled!==!1&&(P.render(T,y,x,M),P.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,f.defines={},at.getTransfer(m)===Mt&&(f.defines.SRGB_TRANSFER="");let L=BM[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(h,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var xg=new un,_g=new pi(1,1),yg=new Ra(1),vg=new ya,Mg=new gc,bg=new Aa,Jm=[],$m=[],jm=new Float32Array(16),Qm=new Float32Array(9),eg=new Float32Array(4);function Oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jm[s];if(r===void 0&&(r=new Float32Array(s),Jm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ru(i,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function WM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;eg.set(n),i.uniformMatrix2fv(this.addr,!1,eg),fn(t,n)}}function XM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;Qm.set(n),i.uniformMatrix3fv(this.addr,!1,Qm),fn(t,n)}}function qM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;jm.set(n),i.uniformMatrix4fv(this.addr,!1,jm),fn(t,n)}}function YM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function $M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Cu(i){return i.version===0&&(i.compareFunction=_f,i.needsUpdate=!0),i}function tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cu(_g):r=xg,t.setTexture2D(e||r,s)}function nb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mg,s)}function ib(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cu(yg):r=bg,t.setTextureCube(e||r,s)}function sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vg,s)}function rb(i){switch(i){case 5126:return zM;case 35664:return HM;case 35665:return VM;case 35666:return GM;case 35674:return WM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return KM;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return $M;case 36294:return jM;case 36295:return QM;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(i,e){i.uniform1fv(this.addr,e)}function ab(i,e){let t=Oo(e,this.size,2);i.uniform2fv(this.addr,t)}function lb(i,e){let t=Oo(e,this.size,3);i.uniform3fv(this.addr,t)}function cb(i,e){let t=Oo(e,this.size,4);i.uniform4fv(this.addr,t)}function ub(i,e){let t=Oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hb(i,e){let t=Oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fb(i,e){let t=Oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function db(i,e){i.uniform1iv(this.addr,e)}function pb(i,e){i.uniform2iv(this.addr,e)}function mb(i,e){i.uniform3iv(this.addr,e)}function gb(i,e){i.uniform4iv(this.addr,e)}function xb(i,e){i.uniform1uiv(this.addr,e)}function _b(i,e){i.uniform2uiv(this.addr,e)}function yb(i,e){i.uniform3uiv(this.addr,e)}function vb(i,e){i.uniform4uiv(this.addr,e)}function Mb(i,e,t){let n=this.cache,s=e.length,r=Ru(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cu(_g):o=xg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function bb(i,e,t){let n=this.cache,s=e.length,r=Ru(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mg,r[o])}function Sb(i,e,t){let n=this.cache,s=e.length,r=Ru(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cu(yg):o=bg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wb(i,e,t){let n=this.cache,s=e.length,r=Ru(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vg,r[o])}function Tb(i){switch(i){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return ub;case 35675:return hb;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return _b;case 36295:return yb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}var Lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},Df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function tg(i,e){i.seq.push(e),i.map[e.id]=e}function Eb(i,e,t){let n=i.name,s=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),o=Pf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tg(t,c===void 0?new Lf(a,i,e):new Nf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Df(a),tg(t,f)),t=f}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Eb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ng(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ab=37297,Rb=0;function Cb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ig=new it;function Pb(i){at._getMatrix(ig,at.workingColorSpace,i);let e=`mat3( ${ig.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cb(i.getShaderSource(e),a)}else return r}function Ib(i,e){let t=Pb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[Za]:"Linear",[Ja]:"Reinhard",[$a]:"Cineon",[Sr]:"ACESFilmic",[wr]:"AgX",[Tr]:"Neutral",[ja]:"Custom"};function Nb(i,e){let t=Lb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eu=new W;function Db(){at.getLuminanceCoefficients(Eu);let i=Eu.x.toFixed(4),e=Eu.y.toFixed(4),t=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function Ob(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function al(i){return i!==""}function rg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function og(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(Bb,kb)}function kb(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uf(t)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(i){return i.replace(zb,Hb)}function Hb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vb={[Ka]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function Gb(i){return Vb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[Po]:"ENVMAP_MODE_REFRACTION"};function Xb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[af]:"ENVMAP_BLENDING_MULTIPLY",[vm]:"ENVMAP_BLENDING_MIX",[Mm]:"ENVMAP_BLENDING_ADD"};function Yb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qb[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xb(t),f=Yb(t),h=Ub(t),d=Ob(r),m=s.createProgram(),b,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(al).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(al).join(`
`),p.length>0&&(p+=`
`)):(b=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),p=[lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?st.tonemapping_pars_fragment:"",t.toneMapping!==gi?Nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ib("linearToOutputTexel",t.outputColorSpace),Db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(al).join(`
`)),o=Uf(o),o=rg(o,t),o=og(o,t),a=Uf(a),a=rg(a,t),a=og(a,t),o=ag(o),a=ag(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+b+o,E=_+p+a,S=ng(s,s.VERTEX_SHADER,v),T=ng(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(T)||"",w=D.trim(),C=O.trim(),k=H.trim(),z=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let B=sg(s,S,"vertex"),N=sg(s,T,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+w+`
`+B+`
`+N)}else w!==""?Ze("WebGLProgram: Program Info Log:",w):(C===""||k==="")&&(q=!1);q&&(P.diagnostics={runnable:z,programLog:w,vertexShader:{log:C,prefix:b},fragmentShader:{log:k,prefix:p}})}s.deleteShader(S),s.deleteShader(T),x=new Do(s,m),y=Fb(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Ab)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var Zb=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ff(e),t.set(e,n)),n}},Ff=class{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}};function Jb(i){return i===Gs||i===il||i===sl}function $b(i,e,t,n,s,r){let o=new po,a=new Of,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,L,P,D,O){let H=P.fog,w=D.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||C,k),q=h[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let N=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,U=N!==void 0?N.length:0,X=0;w.morphAttributes.position!==void 0&&(X=1),w.morphAttributes.normal!==void 0&&(X=2),w.morphAttributes.color!==void 0&&(X=3);let J,Y,ne,he;if(q){let I=Yi[q];J=I.vertexShader,Y=I.fragmentShader}else{J=x.vertexShader,Y=x.fragmentShader;let I=a.getVertexShaderStage(x),V=a.getFragmentShaderStage(x);a.update(x,I,V),ne=I.id,he=V.id}let fe=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Xe=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,_e=!!x.map,Ee=!!x.matcap,$e=!!z,De=$e&&z.isPMREMTexture===!0,gt=!!x.aoMap,Lt=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,hi=!!x.displacementMap,Wt=!!x.emissiveMap,dn=!!x.metalnessMap,pn=!!x.roughnessMap,cn=x.anisotropy>0,Z=x.clearcoat>0,Gn=x.diffuseRoughness>0,Nt=x.dispersion>0,Ct=x.retroreflectivity>0,Ae=x.iridescence>0,Kt=x.sheen>0,je=x.transmission>0,Qe=cn&&!!x.anisotropyMap,F=Z&&!!x.clearcoatMap,A=Z&&!!x.clearcoatNormalMap,$=Z&&!!x.clearcoatRoughnessMap,ge=Gn&&!!x.diffuseRoughnessMap,le=Ae&&!!x.iridescenceMap,ve=Ae&&!!x.iridescenceThicknessMap,Te=Kt&&!!x.sheenColorMap,oe=Kt&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Se=!!x.specularColorMap,G=!!x.specularIntensityMap,ce=je&&!!x.transmissionMap,ie=je&&!!x.thicknessMap,we=!!x.gradientMap,me=!!x.alphaMap,pe=x.alphaTest>0,Be=!!x.alphaHash,lt=!!x.extensions,ye=gi;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Je=De?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ot={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:Y,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&D.instanceColor!==null,instancingMorph:Xe&&D.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:Ee,envMap:$e,envMapMode:$e&&z.mapping,envMapPMREM:De,envMapMaxLod:De?Je.length-1:null,envMapSize:De?Je[0].width:null,aoMap:gt,lightMap:Lt,bumpMap:At,normalMap:Tt,displacementMap:hi,emissiveMap:Wt,normalMapObjectSpace:Tt&&x.normalMapType===Rm,normalMapTangentSpace:Tt&&x.normalMapType===bu,packedNormalMap:Tt&&x.normalMapType===bu&&Jb(x.normalMap.format),metalnessMap:dn,roughnessMap:pn,anisotropy:cn,anisotropyMap:Qe,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Gn,diffuseRoughnessMap:ge,dispersion:Nt,retroreflection:Ct,iridescence:Ae,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:Kt,sheenColorMap:Te,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Se,specularIntensityMap:G,transmission:je,transmissionMap:ce,thicknessMap:ie,gradientMap:we,opaque:x.transparent===!1&&x.blending===Co&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:pe,alphaHash:Be,combine:x.combine,mapUv:_e&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:Lt&&d(x.lightMap.channel),bumpMapUv:At&&d(x.bumpMap.channel),normalMapUv:Tt&&d(x.normalMap.channel),displacementMapUv:hi&&d(x.displacementMap.channel),emissiveMapUv:Wt&&d(x.emissiveMap.channel),metalnessMapUv:dn&&d(x.metalnessMap.channel),roughnessMapUv:pn&&d(x.roughnessMap.channel),anisotropyMapUv:Qe&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:Se&&d(x.specularColorMap.channel),specularIntensityMapUv:G&&d(x.specularIntensityMap.channel),transmissionMapUv:ce&&d(x.transmissionMap.channel),thicknessMapUv:ie&&d(x.thicknessMap.channel),alphaMapUv:me&&d(x.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Tt||cn),vertexNormals:!!w.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!w.attributes.uv&&(_e||me),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||w.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:X,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:O.filter(I=>I.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function b(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(y,x),_(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function _(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=h[x.type],L;if(y){let P=Yi[y];L=Ts.clone(P.uniforms)}else L=x.uniforms;return L}function E(x,y){let L=u.get(y);return L!==void 0?++L.usedTimes:(L=new Kb(i,y,x,s),c.push(L),u.set(y,L)),L}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:M}}function jb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ug(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,b,p,_){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:b,renderOrder:h.renderOrder,z:p,group:_},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=m,v.materialVariant=o(h),v.groupOrder=b,v.renderOrder=h.renderOrder,v.z=p,v.group=_),e++,v}function l(h,d,m,b,p,_,v){v.reversedDepth===!0&&(p=-p);let E=a(h,d,m,b,p,_);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,d,m,b,p,_){let v=a(h,d,m,b,p,_);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||Qb),n.length>1&&n.sort(d||cg),s.length>1&&s.sort(d||cg)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function eS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ug,i.set(n,[o])):s>=r.length?(o=new ug,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ue};break;case"SpotLight":t={position:new W,direction:new W,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function nS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iS=0;function sS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rS(i){let e=new tS,t=nS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new He,o=new He;function a(c){let u=0,f=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,m=0,b=0,p=0,_=0,v=0,E=0,S=0,T=0,M=0,x=0,y=0,L=0,P=0;c.sort(sS);for(let O=0,H=c.length;O<H;O++){let w=c[O],C=w.color,k=w.intensity,z=w.distance,q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Gs?q=w.shadow.map.texture:q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=C.r*k,f+=C.g*k,h+=C.b*k;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],k);P++}else if(w.isSunLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let N=w.shadow,U=t.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[m]=U,n.sunShadowMap[m]=q;let X=N.getViewportCount();for(let J=0;J<X;J++)n.sunShadowMatrix[b+J]=N.getMatrix(J),n.sunShadowCascade[b+J]=N._cascadeData[J];b+=X,m++}n.sun[d]=B,d++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let N=w.shadow,U=t.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=w.shadow.matrix,T++}n.directional[p]=B,p++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(C).multiplyScalar(k),B.distance=z,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[v]=B;let N=w.shadow;if(w.map&&(n.spotLightMap[y]=w.map,y++,N.updateMatrices(w),w.castShadow&&L++),n.spotLightMatrix[v]=N.matrix,w.castShadow){let U=t.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=q,x++}v++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(C).multiplyScalar(k),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[E]=B,E++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let N=w.shadow,U=t.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,n.pointShadow[_]=U,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=w.shadow.matrix,M++}n.point[_]=B,_++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(k),B.groundColor.copy(w.groundColor).multiplyScalar(k),n.hemi[S]=B,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==E||D.hemiLength!==S||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==y||D.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,D.sunLength=d,D.directionalLength=p,D.pointLength=_,D.spotLength=v,D.rectAreaLength=E,D.hemiLength=S,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=y,D.numLightProbes=P,n.version=iS++)}function l(c,u){let f=0,h=0,d=0,m=0,b=0,p=0,_=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),f++}else if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),h++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function hg(i){let e=new rS(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hg(i),e.set(s,[a])):r>=o.length?(a=new hg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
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
}`,cS=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],uS=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],fg=new He,ol=new W,If=new W;function hS(i,e,t){let n=new Hs,s=new xe,r=new xe,o=new nt,a=new Ec,l=new Ac,c={},u=t.maxTextureSize,f={[Xi]:Bn,[Bn]:Xi,[en]:en},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:aS,fragmentShader:lS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let _=this.type;this.render=function(M,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===tm&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ka);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=_!==this.type;H&&x.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(C=>C.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,C=M.length;w<C;w++){let k=M[w],z=k.shadow;if(z===void 0){Ze("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ro){if(k.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Xt(s.x,s.y,{format:Gs,type:tn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,li),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt}else k.isPointLight?(z.map=new ll(s.x),z.map.depthTexture=new Ra(s.x,Zn)):(z.map=new Xt(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,Zn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=hs,this.type===Ka?(z.map.depthTexture.compareFunction=B?xf:gf,z.map.depthTexture.minFilter=Yt,z.map.depthTexture.magFilter=Yt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let N=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,y);let U=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let X=0;X<N;X++){let J=z.getCamera(X);if(k.isPointLight){let Y=z.camera,ne=z.matrix,he=k.distance||Y.far;he!==Y.far&&(Y.far=he,Y.updateProjectionMatrix()),ol.setFromMatrixPosition(k.matrixWorld),Y.position.copy(ol),If.copy(Y.position),If.add(cS[X]),Y.up.copy(uS[X]),Y.lookAt(If),Y.updateMatrixWorld(),ne.makeTranslation(-ol.x,-ol.y,-ol.z),fg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(fg,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,X),i.clear();else{X===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(X);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(o)}n=z.getFrustum(X),S(x,y,J,k,U,this.type)}z.isPointLightShadow!==!0&&this.type===Ro&&v(z,y),z.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(L,P,D)};function v(M,x){let y=e.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xt(s.x,s.y,{format:Gs,type:tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,h,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,d,b,null)}function E(M,x,y,L){let P=null,D=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)P=D;else if(P=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=P.uuid,H=x.uuid,w=c[O];w===void 0&&(w={},c[O]=w);let C=w[H];C===void 0&&(C=P.clone(),w[H]=C,x.addEventListener("dispose",T)),P=C}if(P.visible=x.visible,P.wireframe=x.wireframe,L===Ro?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=y}return P}function S(M,x,y,L,P,D){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ro)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let w=e.update(M),C=M.material;if(Array.isArray(C)){let k=w.groups;for(let z=0,q=k.length;z<q;z++){let B=k[z],N=C[B.materialIndex];if(N&&N.visible){let U=E(M,N,L,D);M.onBeforeShadow(i,M,x,y,w,U,B),i.renderBufferDirect(y,null,w,U,M,B),M.onAfterShadow(i,M,x,y,w,U,B)}}}else if(C.visible){let k=E(M,C,L,D);M.onBeforeShadow(i,M,x,y,w,k,null),i.renderBufferDirect(y,null,w,k,M,null),M.onAfterShadow(i,M,x,y,w,k,null)}}let H=M.children;for(let w=0,C=H.length;w<C;w++)S(H[w],x,y,L,P,D)}function T(M){M.target.removeEventListener("dispose",T);for(let y in c){let L=c[y],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function fS(i,e){function t(){let G=!1,ce=new nt,ie=null,we=new nt(0,0,0,0);return{setMask:function(me){ie!==me&&!G&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){G=me},setClear:function(me,pe,Be,lt,ye){ye===!0&&(me*=lt,pe*=lt,Be*=lt),ce.set(me,pe,Be,lt),we.equals(ce)===!1&&(i.clearColor(me,pe,Be,lt),we.copy(ce))},reset:function(){G=!1,ie=null,we.set(-1,0,0,0)}}}function n(){let G=!1,ce=!1,ie=null,we=null,me=null;return{setReversed:function(pe){if(ce!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ce=pe;let lt=me;me=null,this.setClear(lt)}},getReversed:function(){return ce},setTest:function(pe){pe?ue(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){ie!==pe&&!G&&(i.depthMask(pe),ie=pe)},setFunc:function(pe){if(ce&&(pe=Bm[pe]),we!==pe){switch(pe){case ac:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=pe}},setLocked:function(pe){G=pe},setClear:function(pe){me!==pe&&(me=pe,ce&&(pe=1-pe),i.clearDepth(pe))},reset:function(){G=!1,ie=null,we=null,me=null,ce=!1}}}function s(){let G=!1,ce=null,ie=null,we=null,me=null,pe=null,Be=null,lt=null,ye=null;return{setTest:function(Je){G||(Je?ue(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!G&&(i.stencilMask(Je),ce=Je)},setFunc:function(Je,ot,I){(ie!==Je||we!==ot||me!==I)&&(i.stencilFunc(Je,ot,I),ie=Je,we=ot,me=I)},setOp:function(Je,ot,I){(pe!==Je||Be!==ot||lt!==I)&&(i.stencilOp(Je,ot,I),pe=Je,Be=ot,lt=I)},setLocked:function(Je){G=Je},setClear:function(Je){ye!==Je&&(i.clearStencil(Je),ye=Je)},reset:function(){G=!1,ce=null,ie=null,we=null,me=null,pe=null,Be=null,lt=null,ye=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],b=null,p=!1,_=null,v=null,E=null,S=null,T=null,M=null,x=null,y=new Ue(0,0,0),L=0,P=!1,D=null,O=null,H=null,w=null,C=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=q>=2);let N=null,U={},X=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),Y=new nt().fromArray(X),ne=new nt().fromArray(J);function he(G,ce,ie,we){let me=new Uint8Array(4),pe=i.createTexture();i.bindTexture(G,pe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ie;Be++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ce+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return pe}let fe={};fe[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(ao),At(!1),Tt(tf),ue(i.CULL_FACE),gt(bs);function ue(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Xe(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function xt(G,ce){return h[G]!==ce?(i.bindFramebuffer(G,ce),h[G]=ce,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function _e(G,ce){let ie=m,we=!1;if(G){ie=d.get(ce),ie===void 0&&(ie=[],d.set(ce,ie));let me=G.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Be=me.length;pe<Be;pe++)ie[pe]=i.COLOR_ATTACHMENT0+pe;ie.length=me.length,we=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,we=!0);we&&i.drawBuffers(ie)}function Ee(G){return b!==G?(i.useProgram(G),b=G,!0):!1}let $e={[br]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};$e[rm]=i.MIN,$e[om]=i.MAX;let De={[am]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[rf]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[of]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[xm]:i.ONE_MINUS_CONSTANT_COLOR,[_m]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(G,ce,ie,we,me,pe,Be,lt,ye,Je){if(G===bs){p===!0&&(Xe(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),G!==nm){if(G!==_||Je!==P){if((v!==br||T!==br)&&(i.blendEquation(i.FUNC_ADD),v=br,T=br),Je)switch(G){case Co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",G);break}else switch(G){case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nf:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",G);break}E=null,S=null,M=null,x=null,y.set(0,0,0),L=0,_=G,P=Je}return}me=me||ce,pe=pe||ie,Be=Be||we,(ce!==v||me!==T)&&(i.blendEquationSeparate($e[ce],$e[me]),v=ce,T=me),(ie!==E||we!==S||pe!==M||Be!==x)&&(i.blendFuncSeparate(De[ie],De[we],De[pe],De[Be]),E=ie,S=we,M=pe,x=Be),(lt.equals(y)===!1||ye!==L)&&(i.blendColor(lt.r,lt.g,lt.b,ye),y.copy(lt),L=ye),_=G,P=!1}function Lt(G,ce){G.side===en?Xe(i.CULL_FACE):ue(i.CULL_FACE);let ie=G.side===Bn;ce&&(ie=!ie),At(ie),G.blending===Co&&G.transparent===!1?gt(bs):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let we=G.stencilWrite;a.setTest(we),we&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(G){D!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),D=G)}function Tt(G){G!==Qp?(ue(i.CULL_FACE),G!==O&&(G===tf?i.cullFace(i.BACK):G===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),O=G}function hi(G){G!==H&&(z&&i.lineWidth(G),H=G)}function Wt(G,ce,ie){G?(ue(i.POLYGON_OFFSET_FILL),(w!==ce||C!==ie)&&(w=ce,C=ie,o.getReversed()&&(ce=-ce,ie=-ie),i.polygonOffset(ce,ie))):Xe(i.POLYGON_OFFSET_FILL)}function dn(G){G?ue(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function pn(G){G===void 0&&(G=i.TEXTURE0+k-1),N!==G&&(i.activeTexture(G),N=G)}function cn(G,ce,ie){ie===void 0&&(N===null?ie=i.TEXTURE0+k-1:ie=N);let we=U[ie];we===void 0&&(we={type:void 0,texture:void 0},U[ie]=we),(we.type!==G||we.texture!==ce)&&(N!==ie&&(i.activeTexture(ie),N=ie),i.bindTexture(G,ce||fe[G]),we.type=G,we.texture=ce)}function Z(){let G=U[N];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Gn(){try{i.compressedTexImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Qe(){try{i.texStorage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function A(){try{i.texImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function $(){try{i.texImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function ge(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function le(G,ce){f[G]!==ce&&(i.pixelStorei(G,ce),f[G]=ce)}function ve(G){Y.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function Te(G){ne.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ne.copy(G))}function oe(G,ce){let ie=c.get(ce);ie===void 0&&(ie=new WeakMap,c.set(ce,ie));let we=ie.get(G);we===void 0&&(we=i.getUniformBlockIndex(ce,G.name),i.uniformBlockBinding(ce,we,we),ie.set(G,we))}function ae(G,ce,ie){let me=c.get(ce).get(G);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},N=null,U={},h={},l={},d=new WeakMap,m=[],b=null,p=!1,_=null,v=null,E=null,S=null,T=null,M=null,x=null,y=new Ue(0,0,0),L=0,P=!1,D=null,O=null,H=null,w=null,C=null,Y.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Xe,bindFramebuffer:xt,drawBuffers:_e,useProgram:Ee,setBlending:gt,setMaterial:Lt,setFlipSided:At,setCullFace:Tt,setLineWidth:hi,setPolygonOffset:Wt,setScissorTest:dn,activeTexture:pn,bindTexture:cn,unbindTexture:Z,compressedTexImage2D:Gn,compressedTexImage3D:Nt,texImage2D:A,texImage3D:$,pixelStorei:le,getParameter:ge,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:Qe,texStorage3D:F,texSubImage2D:Ct,texSubImage3D:Ae,compressedTexSubImage2D:Kt,compressedTexSubImage3D:je,scissor:ve,viewport:Te,reset:Se}}function dS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,b=new FinalizationRegistry(F=>m.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,A){return p?new OffscreenCanvas(F,A):uo("canvas")}function v(F,A,$){let ge=1,le=Qe(F);if((le.width>$||le.height>$)&&(ge=$/Math.max(le.width,le.height)),ge<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ve=Math.floor(ge*le.width),Te=Math.floor(ge*le.height);h===void 0&&(h=_(ve,Te));let oe=A?_(ve,Te):h;return oe.width=ve,oe.height=Te,oe.getContext("2d").drawImage(F,0,0,ve,Te),Ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Te+")."),oe}else return"data"in F&&Ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function E(F){return F.generateMipmaps}function S(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,A,$,ge,le,ve=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Te;ge&&(Te=e.get("EXT_texture_norm16"),Te||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===i.RED&&($===i.FLOAT&&(oe=i.R32F),$===i.HALF_FLOAT&&(oe=i.R16F),$===i.UNSIGNED_BYTE&&(oe=i.R8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.R16_EXT),$===i.SHORT&&Te&&(oe=Te.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.R8UI),$===i.UNSIGNED_SHORT&&(oe=i.R16UI),$===i.UNSIGNED_INT&&(oe=i.R32UI),$===i.BYTE&&(oe=i.R8I),$===i.SHORT&&(oe=i.R16I),$===i.INT&&(oe=i.R32I)),A===i.RG&&($===i.FLOAT&&(oe=i.RG32F),$===i.HALF_FLOAT&&(oe=i.RG16F),$===i.UNSIGNED_BYTE&&(oe=i.RG8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.RG16_EXT),$===i.SHORT&&Te&&(oe=Te.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RG8UI),$===i.UNSIGNED_SHORT&&(oe=i.RG16UI),$===i.UNSIGNED_INT&&(oe=i.RG32UI),$===i.BYTE&&(oe=i.RG8I),$===i.SHORT&&(oe=i.RG16I),$===i.INT&&(oe=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),$===i.UNSIGNED_INT&&(oe=i.RGB32UI),$===i.BYTE&&(oe=i.RGB8I),$===i.SHORT&&(oe=i.RGB16I),$===i.INT&&(oe=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),$===i.UNSIGNED_INT&&(oe=i.RGBA32UI),$===i.BYTE&&(oe=i.RGBA8I),$===i.SHORT&&(oe=i.RGBA16I),$===i.INT&&(oe=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGB16_EXT),$===i.SHORT&&Te&&(oe=Te.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),A===i.RGBA){let ae=ve?xa:at.getTransfer(le);$===i.FLOAT&&(oe=i.RGBA32F),$===i.HALF_FLOAT&&(oe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(oe=ae===Mt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGBA16_EXT),$===i.SHORT&&Te&&(oe=Te.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(F,A){let $;return F?A===null||A===Zn||A===Cr?$=i.DEPTH24_STENCIL8:A===li?$=i.DEPTH32F_STENCIL8:A===Lo&&($=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zn||A===Cr?$=i.DEPTH_COMPONENT24:A===li?$=i.DEPTH_COMPONENT32F:A===Lo&&($=i.DEPTH_COMPONENT16),$}function y(F,A){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==zt&&F.minFilter!==Yt?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function L(F){let A=new WeakRef(F);n.get(F).__ref=A,m.add(A),b.register(F,A,A)}function P(F){let A=n.get(F).__ref;A!==void 0&&(m.delete(A),b.unregister(A))}function D(F){H(F.target)}function O(F){w(F.target)}function H(F){F.removeEventListener("dispose",D),P(F),k(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&f.delete(F)}function w(F){F.removeEventListener("dispose",O),P(F),q(F)}function C(){for(let F of m){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?w(A):H(A))}m.clear(),f.clear()}function k(F){let A=n.get(F);if(A.__webglInit===void 0)return;let $=F.source,ge=d.get($);if(ge){let le=ge[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&z(F),Object.keys(ge).length===0&&d.delete($)}n.remove(F)}function z(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let $=F.source,ge=d.get($);delete ge[A.__cacheKey],o.memory.textures--}function q(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&H($),F.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let ve=0;ve<A.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(A.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)i.deleteFramebuffer(A.__webglFramebuffer[le]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ge=F.textures;for(let le=0,ve=ge.length;le<ve;le++){let Te=n.get(ge[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(ge[le])}n.remove(F)}let B=0;function N(){B=0}function U(){return B}function X(F){B=F}function J(){let F=B;return F>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,F}function Y(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ne(F,A){let $=n.get(F);if(F.isVideoTexture&&Kt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let ge=F.image;if(ge===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt($,F,A);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function he(F,A){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Lt($,F,A);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function fe(F,A){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Lt($,F,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function ue(F,A){let $=n.get(F);if(F.version>0&&$.__version!==F.version){At($,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let Xe={[zi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},xt={[zt]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},_e={[Pm]:i.NEVER,[_f]:i.ALWAYS,[Im]:i.LESS,[gf]:i.LEQUAL,[Lm]:i.EQUAL,[xf]:i.GEQUAL,[Nm]:i.GREATER,[Dm]:i.NOTEQUAL};function Ee(F,A){if(A.type===li&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yt||A.magFilter===Io||A.magFilter===Rr||A.magFilter===Yn||A.minFilter===Yt||A.minFilter===Io||A.minFilter===Rr||A.minFilter===Yn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Xe[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Xe[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Xe[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,xt[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,xt[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,_e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zt||A.minFilter!==Rr&&A.minFilter!==Yn||A.type===li&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $e(F,A){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",D),L(A));let ge=A.source,le=d.get(ge);le===void 0&&(le={},d.set(ge,le));let ve=Y(A);if(ve!==F.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[ve].usedTimes++;let Te=le[F.__cacheKey];Te!==void 0&&(le[F.__cacheKey].usedTimes--,Te.usedTimes===0&&z(A)),F.__cacheKey=ve,F.__webglTexture=le[ve].texture}return $}function De(F,A,$){return Math.floor(Math.floor(F/$)/A)}function gt(F,A,$,ge){let ve=F.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,ge,A.data);else{ve.sort((G,ce)=>G.start-ce.start);let Te=0;for(let G=1;G<ve.length;G++){let ce=ve[Te],ie=ve[G],we=ce.start+ce.count,me=De(ie.start,A.width,4),pe=De(ce.start,A.width,4);ie.start<=we+1&&me===pe&&De(ie.start+ie.count-1,A.width,4)===me?ce.count=Math.max(ce.count,ie.start+ie.count-ce.start):(++Te,ve[Te]=ie)}ve.length=Te+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let G=0,ce=ve.length;G<ce;G++){let ie=ve[G],we=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),pe=we%A.width,Be=Math.floor(we/A.width),lt=me,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,pe,Be,lt,ye,$,ge,A.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Lt(F,A,$){let ge=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=i.TEXTURE_3D);let le=$e(F,A),ve=A.source;t.bindTexture(ge,F.__webglTexture,i.TEXTURE0+$);let Te=n.get(ve);if(ve.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ye=at.getPrimaries(at.workingColorSpace),Je=A.colorSpace===Ii?null:at.getPrimaries(A.colorSpace),ot=A.colorSpace===Ii||ye===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=v(A.image,!1,s.maxTextureSize);ae=je(A,ae);let Se=r.convert(A.format,A.colorSpace),G=r.convert(A.type),ce=M(A.internalFormat,Se,G,A.normalized,A.colorSpace,A.isVideoTexture);Ee(ge,A);let ie,we=A.mipmaps,me=A.isVideoTexture!==!0,pe=Te.__version===void 0||le===!0,Be=ve.dataReady,lt=y(A,ae);if(A.isDepthTexture)ce=x(A.format===ws,A.type),pe&&(me?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,G,null));else if(A.isDataTexture)if(we.length>0){me&&pe&&t.texStorage2D(i.TEXTURE_2D,lt,ce,we[0].width,we[0].height);for(let ye=0,Je=we.length;ye<Je;ye++)ie=we[ye],me?Be&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,Se,G,ie.data):t.texImage2D(i.TEXTURE_2D,ye,ce,ie.width,ie.height,0,Se,G,ie.data);A.generateMipmaps=!1}else me?(pe&&t.texStorage2D(i.TEXTURE_2D,lt,ce,ae.width,ae.height),Be&&gt(A,ae,Se,G)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,G,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ce,we[0].width,we[0].height,ae.depth);for(let ye=0,Je=we.length;ye<Je;ye++)if(ie=we[ye],A.format!==xi)if(Se!==null)if(me){if(Be)if(A.layerUpdates.size>0){let ot=Cf(ie.width,ie.height,A.format,A.type);for(let I of A.layerUpdates){let V=ie.data.subarray(I*ot/ie.data.BYTES_PER_ELEMENT,(I+1)*ot/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,I,ie.width,ie.height,1,Se,V)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,ae.depth,Se,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ce,ie.width,ie.height,ae.depth,0,ie.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,ae.depth,Se,G,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ce,ie.width,ie.height,ae.depth,0,Se,G,ie.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{me&&pe&&t.texStorage2D(i.TEXTURE_2D,lt,ce,we[0].width,we[0].height);for(let ye=0,Je=we.length;ye<Je;ye++)ie=we[ye],A.format!==xi?Se!==null?me?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,Se,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ce,ie.width,ie.height,0,ie.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Be&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,Se,G,ie.data):t.texImage2D(i.TEXTURE_2D,ye,ce,ie.width,ie.height,0,Se,G,ie.data)}else if(A.isDataArrayTexture)if(me){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ce,ae.width,ae.height,ae.depth),Be)if(A.layerUpdates.size>0){let ye=Cf(ae.width,ae.height,A.format,A.type);for(let Je of A.layerUpdates){let ot=ae.data.subarray(Je*ye/ae.data.BYTES_PER_ELEMENT,(Je+1)*ye/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,Se,G,ot)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,G,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Se,G,ae.data);else if(A.isData3DTexture)me?(pe&&t.texStorage3D(i.TEXTURE_3D,lt,ce,ae.width,ae.height,ae.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,G,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Se,G,ae.data);else if(A.isFramebufferTexture){if(pe)if(me)t.texStorage2D(i.TEXTURE_2D,lt,ce,ae.width,ae.height);else{let ye=ae.width,Je=ae.height;for(let ot=0;ot<lt;ot++)t.texImage2D(i.TEXTURE_2D,ot,ce,ye,Je,0,Se,G,null),ye>>=1,Je>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),ae.parentNode!==ye){ye.appendChild(ae),f.add(A),ye.onpaint=Je=>{let ot=Je.changedElements;for(let I of f)ot.includes(I.image)&&(I.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let ot=i.RGBA,I=i.RGBA,V=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,I,V,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(me&&pe){let ye=Qe(we[0]);t.texStorage2D(i.TEXTURE_2D,lt,ce,ye.width,ye.height)}for(let ye=0,Je=we.length;ye<Je;ye++)ie=we[ye],me?Be&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Se,G,ie):t.texImage2D(i.TEXTURE_2D,ye,ce,Se,G,ie);A.generateMipmaps=!1}else if(me){if(pe){let ye=Qe(ae);t.texStorage2D(i.TEXTURE_2D,lt,ce,ye.width,ye.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,G,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,Se,G,ae);E(A)&&A.mipmapsAutoUpdate===!0&&S(ge),Te.__version=ve.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function At(F,A,$){if(A.image.length!==6)return;let ge=$e(F,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);let ve=n.get(le);if(le.version!==ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+$);let Te=at.getPrimaries(at.workingColorSpace),oe=A.colorSpace===Ii?null:at.getPrimaries(A.colorSpace),ae=A.colorSpace===Ii||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,ce=[];for(let I=0;I<6;I++)!Se&&!G?ce[I]=v(A.image[I],!0,s.maxCubemapSize):ce[I]=G?A.image[I].image:A.image[I],ce[I]=je(A,ce[I]);let ie=ce[0],we=r.convert(A.format,A.colorSpace),me=r.convert(A.type),pe=M(A.internalFormat,we,me,A.normalized,A.colorSpace),Be=A.isVideoTexture!==!0,lt=ve.__version===void 0||ge===!0,ye=le.dataReady,Je=y(A,ie);Ee(i.TEXTURE_CUBE_MAP,A);let ot;if(A.isDepthTexture){if(pe=x(A.format===ws,A.type),lt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,ie.width,ie.height);else for(let I=0;I<6;I++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,pe,ie.width,ie.height,0,we,me,null)}else if(Se){Be&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,pe,ie.width,ie.height);for(let I=0;I<6;I++){ot=ce[I].mipmaps;for(let V=0;V<ot.length;V++){let re=ot[V];A.format!==xi?we!==null?Be?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V,pe,re.width,re.height,0,re.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V,0,0,re.width,re.height,we,me,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V,pe,re.width,re.height,0,we,me,re.data)}}}else{if(ot=A.mipmaps,Be&&lt){ot.length>0&&Je++;let I=Qe(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,pe,I.width,I.height)}for(let I=0;I<6;I++)if(G){Be?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,ce[I].width,ce[I].height,we,me,ce[I].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,pe,ce[I].width,ce[I].height,0,we,me,ce[I].data);for(let V=0;V<ot.length;V++){let ee=ot[V].image[I].image;Be?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V+1,0,0,ee.width,ee.height,we,me,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V+1,pe,ee.width,ee.height,0,we,me,ee.data)}}else{Be?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,we,me,ce[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,pe,we,me,ce[I]);for(let V=0;V<ot.length;V++){let re=ot[V];Be?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V+1,0,0,we,me,re.image[I]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+I,V+1,pe,we,me,re.image[I])}}}E(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ve.__version=le.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Tt(F,A,$,ge,le,ve){let Te=r.convert($.format,$.colorSpace),oe=r.convert($.type),ae=M($.internalFormat,Te,oe,$.normalized,$.colorSpace),Se=n.get(A),G=n.get($);if(G.__renderTarget=A,!Se.__hasExternalTextures){let ce=Math.max(1,A.width>>ve),ie=Math.max(1,A.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,ae,ce,ie,A.depth,0,Te,oe,null):t.texImage2D(le,ve,ae,ce,ie,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ae(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,le,G.__webglTexture,0,Ct(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,le,G.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hi(F,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ge=A.depthTexture,le=ge&&ge.isDepthTexture?ge.type:null,ve=x(A.stencilBuffer,le),Te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(A),ve,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(A),ve,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ve,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,F)}else{let ge=A.textures;for(let le=0;le<ge.length;le++){let ve=ge[le],Te=r.convert(ve.format,ve.colorSpace),oe=r.convert(ve.type),ae=M(ve.internalFormat,Te,oe,ve.normalized,ve.colorSpace);Ae(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(A),ae,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(F,A,$){let ge=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(A.depthTexture);le.__renderTarget=A;let ve=ge?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||ve.width!==A.width||ve.height!==A.height)&&(ve.width=A.width,ve.height=A.height,A.depthTexture.needsUpdate=!0),ge?ue(A.depthTexture,0):ne(A.depthTexture,0);let Te=le.__webglTexture,oe=Ct(A),ae=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Se=A.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hs)Ae(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Te,0);else if(A.depthTexture.format===ws)Ae(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(F){let A=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ge=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",le)};ge.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=ge}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let ge=0;ge<6;ge++)Wt(A.__webglFramebuffer[ge],F,ge);else F.texture.mipmaps.length>0?Wt(A.__webglFramebuffer[0],F,0):Wt(A.__webglFramebuffer,F,0);else if($){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=i.createRenderbuffer(),hi(A.__webglDepthbuffer[ge],F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),hi(A.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(F,A,$){let ge=n.get(F);A!==void 0&&Tt(ge.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&dn(F)}function cn(F){let A=F.texture,$=n.get(F),ge=n.get(A);F.addEventListener("dispose",O),L(F);let le=F.textures,ve=F.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=A.version,o.memory.textures++),ve){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let ae=0;ae<A.mipmaps.length;ae++)$.__webglFramebuffer[oe][ae]=i.createFramebuffer()}else $.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)$.__webglFramebuffer[oe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,ae=le.length;oe<ae;oe++){let Se=n.get(le[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ae(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<le.length;oe++){let ae=le[oe];$.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let Se=r.convert(ae.format,ae.colorSpace),G=r.convert(ae.type),ce=M(ae.internalFormat,Se,G,ae.normalized,ae.colorSpace,F.isXRRenderTarget===!0),ie=Ct(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ce,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),hi($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)Tt($.__webglFramebuffer[oe][ae],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Tt($.__webglFramebuffer[oe],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let oe=0,ae=le.length;oe<ae;oe++){let Se=le[oe],G=n.get(Se),ce=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,G.__webglTexture),Ee(ce,Se),Tt($.__webglFramebuffer,F,Se,i.COLOR_ATTACHMENT0+oe,ce,0),E(Se)&&S(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(oe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ge.__webglTexture),Ee(oe,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)Tt($.__webglFramebuffer[ae],F,A,i.COLOR_ATTACHMENT0,oe,ae);else Tt($.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,oe,0);E(A)?S(oe):A.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&dn(F)}function Z(F){let A=F.textures;for(let $=0,ge=A.length;$<ge;$++){let le=A[$];if(E(le)&&le.mipmapsAutoUpdate===!0){let ve=T(F),Te=n.get(le).__webglTexture;t.bindTexture(ve,Te),S(ve),t.unbindTexture()}}}let Gn=[];function Nt(F){if(F.samples>0){if(Ae(F)===!1){let A=F.textures,$=F.width,ge=F.height,le=i.COLOR_BUFFER_BIT,ve=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(F),oe=A.length>1;if(oe)for(let Se=0;Se<A.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let G=n.get(A[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,$,ge,0,0,$,ge,le,i.NEAREST),l===!0&&(Gn.length=0,Gn.push(i.COLOR_ATTACHMENT0+Se),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Gn.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<A.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let G=n.get(A[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ct(F){return Math.min(s.maxSamples,F.samples)}function Ae(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Kt(F){let A=o.render.frame;u.get(F)!==A&&(u.set(F,A),F.update())}function je(F,A){let $=F.colorSpace,ge=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Mn&&$!==Ii&&(at.getTransfer($)===Mt?(ge!==xi||le!==Kn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",$)),A}function Qe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=N,this.getTextureUnits=U,this.setTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=he,this.setTexture3D=fe,this.setTextureCube=ue,this.rebindTextures=pn,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ae,this.dispose=C}function pS(i,e){function t(n,s=Ii){let r,o=at.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return i.BYTE;if(n===uf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===xi)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Qa||n===el||n===tl||n===nl)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Jc||n===$c||n===jc||n===Qc||n===il||n===eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Jc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jc)return r.COMPRESSED_R11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===il)return r.COMPRESSED_RG11_EAC;if(n===eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===du)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mu||n===gu||n===xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mu)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===yu||n===sl||n===vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gS=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:mS,fragmentShader:gS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,b=typeof XRWebGLBinding<"u",p=new Bf,_={},v=t.getContextAttributes(),E=null,S=null,T=[],M=[],x=new xe,y=null,L=null,P=new nn;P.viewport=new nt;let D=new nn;D.viewport=new nt;let O=[P,D],H=new Nc,w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=T[Y];return ne===void 0&&(ne=new mo,T[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=T[Y];return ne===void 0&&(ne=new mo,T[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=T[Y];return ne===void 0&&(ne=new mo,T[Y]=ne),ne.getHandSpace()};function k(Y){let ne=M.indexOf(Y.inputSource);if(ne===-1)return;let he=T[ne];he!==void 0&&(he.update(Y.inputSource,Y.frame,c||o),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<T.length;Y++){let ne=M[Y];ne!==null&&(M[Y]=null,T[Y].disconnect(ne))}w=null,C=null,p.reset();for(let Y in _)delete _[Y];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,S=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,fe=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?ws:hs,fe=v.stencil?Cr:Zn);let Xe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Xt(h.textureWidth,h.textureHeight,{format:xi,type:Kn,depthTexture:new pi(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Xt(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Y){for(let ne=0;ne<Y.removed.length;ne++){let he=Y.removed[ne],fe=M.indexOf(he);fe>=0&&(M[fe]=null,T[fe].disconnect(he))}for(let ne=0;ne<Y.added.length;ne++){let he=Y.added[ne],fe=M.indexOf(he);if(fe===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=M.length){M.push(he),fe=Xe;break}else if(M[Xe]===null){M[Xe]=he,fe=Xe;break}if(fe===-1)break}let ue=T[fe];ue&&ue.connect(he)}}function B(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,he=Y.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(he=p.depthFar)),H.near=D.near=P.near=ne,H.far=D.far=P.far=he,(w!==H.near||C!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),w=H.near,C=H.far),H.layers.mask=Y.layers.mask|6,P.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let fe=Y.parent,ue=H.cameras;B(H,fe);for(let Xe=0;Xe<ue.length;Xe++)B(ue[Xe],fe);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),N(Y,H,fe)};function N(Y,ne,he){he===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(he.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Y){return _[Y]};let U=null;function X(Y,ne){if(u=ne.getViewerPose(c||o),m=ne,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;he.length!==H.cameras.length&&(H.cameras.length=0,fe=!0);for(let _e=0;_e<he.length;_e++){let Ee=he[_e],$e=null;if(d!==null)$e=d.getViewport(Ee);else{let gt=f.getViewSubImage(h,Ee);$e=gt.viewport,_e===0&&(e.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(S))}let De=O[_e];De===void 0&&(De=new nn,De.layers.enable(_e),De.viewport=new nt,O[_e]=De),De.matrix.fromArray(Ee.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ee.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set($e.x,$e.y,$e.width,$e.height),_e===0&&(H.matrix.copy(De.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),fe===!0&&H.cameras.push(De)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let _e=f.getDepthInformation(he[0]);_e&&_e.isValid&&_e.texture&&p.init(_e,s.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<he.length;_e++){let Ee=he[_e].camera;if(Ee){let $e=_[Ee];$e||($e=new Ca,_[Ee]=$e);let De=f.getCameraImage(Ee);$e.sourceTexture=De}}}}for(let he=0;he<T.length;he++){let fe=M[he],ue=T[he];fe!==null&&ue!==void 0&&ue.update(fe,ne,c||o)}U&&U(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let J=new dg;J.setAnimationLoop(X),this.setAnimationLoop=function(Y){U=Y},this.dispose=function(){}}},xS=new He,Sg=new it;Sg.set(-1,0,0,0,1,0,0,0,1);function _S(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Ef(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,v,E,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),f(p,_)):_.isMeshPhongMaterial?(r(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),h(p,_),_.isMeshPhysicalMaterial&&d(p,_,S)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),b(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,v,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Bn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Bn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=e.get(_),E=v.envMap,S=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sg),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=E*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function h(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Bn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function b(p,_){let v=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yS(i,e,t,n){let s={},r={};function o(v,E){let S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,E){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=S.length;M<x;M++){let y=S[M];if(Array.isArray(y))for(let L=0,P=y.length;L<P;L++)u(y[L],M,L,T);else u(y,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,S,T){if(h(v,E,S,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let L=0;L<x.length;L++){let P=x[L],D=b(P,!0);f(P,v.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function h(v,E,S,T){let M=v.value,x=E+"_"+S;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let y=T[x],L=!1;for(let P=0;P<M.length;P++)d(M[P],y,P)===!0&&(L=!0);return L}return d(M,T,x)}function d(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let T=E[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let E=v.uniforms,S=0,T=16;for(let x=0,y=E.length;x<y;x++){let L=Array.isArray(E[x])?E[x]:[E[x]];for(let P=0,D=L.length;P<D;P++){let O=L[P],H=Array.isArray(O.value)?O.value:[O.value],w=Array.isArray(E[x])||Array.isArray(O.value),C=S;for(let z=0,q=H.length;z<q;z++){let B=H[z],N=b(B,w),U=S%T,X=U%N.boundary,J=U+X;S+=X,J!==0&&T-J<N.storage&&(S+=T-J),z===0&&(C=S),S+=N.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((S-C)/Float32Array.BYTES_PER_ELEMENT),O.__offset=C}}let M=S%T;return M>0&&(S+=T-M),v.__size=S,v.__cache={},this}function b(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:_}}var vS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function MS(){return qi===null&&(qi=new ii(vS,16,16,Gs,tn),qi.name="DFG_LUT",qi.minFilter=Yt,qi.magFilter=Yt,qi.wrapS=Wn,qi.wrapT=Wn,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Au=class{constructor(e={}){let{canvas:t=Um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=d,p=new Set([Wc,Gc,Vc]),_=new Set([Kn,Zn,Lo,Cr,kc,zc]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,M=null,x=[],y=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,H=null,w=null,C=null;this._outputColorSpace=Rt;let k=0,z=0,q=null,B=-1,N=null,U=new nt,X=new nt,J=null,Y=new Ue(0),ne=0,he=t.width,fe=t.height,ue=1,Xe=null,xt=null,_e=new nt(0,0,he,fe),Ee=new nt(0,0,he,fe),$e=!1,De=new Hs,gt=new xc,Lt=!1,At=!1,Tt=new He,hi=new W,Wt=new nt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function cn(){return q===null?ue:1}let Z=n;function Gn(R,K){return t.getContext(R,K)}let Nt,Ct,Ae,Kt,je,Qe,F,A,$,ge,le,ve,Te,oe,ae,Se,G,ce,ie,we,me,pe,Be;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",I,!1),Z===null){let K="webgl2";if(Z=Gn(K,R),Z===null)throw Gn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",I,!1),tt("WebGLRenderer: "+R.message),R}function lt(){Nt=new LM(Z),Nt.init(),me=new pS(Z,Nt),Ct=new MM(Z,Nt,e,me),Ae=new fS(Z,Nt),Ct.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),H=Z.createFramebuffer(),w=Z.createFramebuffer(),C=Z.createFramebuffer(),Kt=new UM(Z),je=new jb,Qe=new dS(Z,Nt,Ae,je,Ct,me,Kt),F=new IM(P),A=new F_(Z),pe=new yM(Z,A),$=new NM(Z,A,Kt,pe),ge=new FM(Z,$,A,pe,Kt),ce=new OM(Z,Ct,Qe),ae=new bM(je),le=new $b(P,F,Nt,Ct,pe,ae),ve=new _S(P,je),Te=new eS,oe=new oS(Nt),G=new _M(P,F,Ae,ge,m,l),Se=new hS(P,ge,Ct),Be=new yS(Z,Kt,Ct,Ae),ie=new vM(Z,Nt,Kt),we=new DM(Z,Nt,Kt),Kt.programs=le.programs,P.capabilities=Ct,P.extensions=Nt,P.properties=je,P.renderLists=Te,P.shadowMap=Se,P.state=Ae,P.info=Kt}b!==Kn&&(L=new kM(b,t.width,t.height,a,s,r));let ye=new kf(P,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=Nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(R){R!==void 0&&(ue=R,this.setSize(he,fe,!1))},this.getSize=function(R){return R.set(he,fe)},this.setSize=function(R,K,te=!0){if(ye.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}he=R,fe=K,t.width=Math.floor(R*ue),t.height=Math.floor(K*ue),te===!0&&(t.style.width=R+"px",t.style.height=K+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(he*ue,fe*ue).floor()},this.setDrawingBufferSize=function(R,K,te){he=R,fe=K,ue=te,t.width=Math.floor(R*te),t.height=Math.floor(K*te),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(b===Kn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(_e)},this.setViewport=function(R,K,te,j){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,K,te,j),Ae.viewport(U.copy(_e).multiplyScalar(cn()).round())},this.getScissor=function(R){return R.copy(Ee)},this.setScissor=function(R,K,te,j){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,K,te,j),Ae.scissor(X.copy(Ee).multiplyScalar(cn()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(R){Ae.setScissorTest($e=R)},this.setOpaqueSort=function(R){Xe=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,te=!0){let j=0;if(R){let Q=!1;if(q!==null){let Ce=q.texture.format;Q=p.has(Ce)}if(Q){let Ce=q.texture.type,ze=_.has(Ce),Re=G.getClearColor(),Le=G.getClearAlpha(),Ke=Re.r,rt=Re.g,pt=Re.b;ze?(v[0]=Ke,v[1]=rt,v[2]=pt,v[3]=Le,Z.clearBufferuiv(Z.COLOR,0,v)):(E[0]=Ke,E[1]=rt,E[2]=pt,E[3]=Le,Z.clearBufferiv(Z.COLOR,0,E))}else j|=Z.COLOR_BUFFER_BIT}K&&(j|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",I,!1),G.dispose(),Te.dispose(),oe.dispose(),Qe.dispose(),je.dispose(),F.dispose(),ge.dispose(),$.dispose(),pe.dispose(),Be.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Oe),ye.removeEventListener("sessionend",be),Ie.stop()};function Je(R){R.preventDefault(),_a("WebGLRenderer: Context Lost."),D=!0}function ot(){_a("WebGLRenderer: Context Restored."),D=!1;let R=Kt.autoReset,K=Se.enabled,te=Se.autoUpdate,j=Se.needsUpdate,Q=Se.type;lt(),Kt.autoReset=R,Se.enabled=K,Se.autoUpdate=te,Se.needsUpdate=j,Se.type=Q}function I(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function V(R){let K=R.target;K.removeEventListener("dispose",V),re(K)}function re(R){ee(R),je.remove(R)}function ee(R){let K=je.get(R).programs;K!==void 0&&(K.forEach(function(te){le.releaseProgram(te)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,te,j,Q,Ce){K===null&&(K=dn);let ze=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Re=ea(R,K,te,j,Q);Ae.setMaterial(j,ze);let Le=te.index,Ke=1;if(j.wireframe===!0){if(Le=$.getWireframeAttribute(te),Le===void 0)return;Ke=2}let rt=te.drawRange,pt=te.attributes.position,Ge=rt.start*Ke,mt=(rt.start+rt.count)*Ke;Ce!==null&&(Ge=Math.max(Ge,Ce.start*Ke),mt=Math.min(mt,(Ce.start+Ce.count)*Ke)),Le!==null?(Ge=Math.max(Ge,0),mt=Math.min(mt,Le.count)):pt!=null&&(Ge=Math.max(Ge,0),mt=Math.min(mt,pt.count));let an=mt-Ge;if(an<0||an===1/0)return;pe.setup(Q,j,Re,te,Le);let kt,Ut=ie;if(Le!==null&&(kt=A.get(Le),Ut=we,Ut.setIndex(kt)),Q.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*cn()),Ut.setMode(Z.LINES)):Ut.setMode(Z.TRIANGLES);else if(Q.isLine){let wn=j.linewidth;wn===void 0&&(wn=1),Ae.setLineWidth(wn*cn()),Q.isLineSegments?Ut.setMode(Z.LINES):Q.isLineLoop?Ut.setMode(Z.LINE_LOOP):Ut.setMode(Z.LINE_STRIP)}else Q.isPoints?Ut.setMode(Z.POINTS):Q.isSprite&&Ut.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let wn=Q._multiDrawStarts,We=Q._multiDrawCounts,Nn=Q._multiDrawCount,wt=Le?A.get(Le).bytesPerElement:1,rr=je.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<Nn;Tn++)rr.setValue(Z,"_gl_DrawID",Tn),Ut.render(wn[Tn]/wt,We[Tn])}else if(Q.isInstancedMesh)Ut.renderInstances(Ge,an,Q.count);else if(te.isInstancedBufferGeometry){let wn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,We=Math.min(te.instanceCount,wn);Ut.renderInstances(Ge,an,We)}else Ut.render(Ge,an)};function se(R,K,te,j){O!==null&&R.isNodeMaterial&&O.setObject(j,R),Lt===!0&&ae.setState(R,te,!1),R.transparent===!0&&R.side===en&&R.forceSinglePass===!1?(R.side=Bn,R.needsUpdate=!0,mn(R,K,j),R.side=Xi,R.needsUpdate=!0,mn(R,K,j),R.side=en):mn(R,K,j)}this.compile=function(R,K,te=null){te===null&&(te=R),O!==null&&O.renderStart(R,K,te),M=oe.get(te),M.init(K),y.push(M),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),R!==te&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),At=this.localClippingEnabled,Lt=ae.init(this.clippingPlanes,At),Lt===!0&&ae.setGlobalState(this.clippingPlanes,K),O!==null&&Se.render(M.state.shadowsArray,te,K);let j=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ce=Q.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){let Re=Ce[ze];se(Re,te,K,Q),j.add(Re)}else se(Ce,te,K,Q),j.add(Ce)}),M=y.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(R,K,te=null){let j=this.compile(R,K,te);return new Promise(Q=>{function Ce(){if(j.forEach(function(ze){let Le=je.get(ze).currentProgram;(Le===void 0||Le.isReady())&&j.delete(ze)}),j.size===0){Q(R);return}setTimeout(Ce,10)}Nt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let de=null;function Me(R){de&&de(R)}function Oe(){Ie.stop()}function be(){Ie.start()}let Ie=new dg;Ie.setAnimationLoop(Me),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(R){de=R,ye.setAnimationLoop(R),R===null?Ie.stop():Ie.start()},ye.addEventListener("sessionstart",Oe),ye.addEventListener("sessionend",be),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(R,K);let te=ye.enabled===!0&&ye.isPresenting===!0,j=L!==null&&(q===null||te)&&L.begin(P,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(K),K=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,K,q),M=oe.get(R,y.length),M.init(K),M.state.textureUnits=Qe.getTextureUnits(),y.push(M),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?gt.setFromArrayCamera(K):De.setFromProjectionMatrix(Tt,di,K.reversedDepth),At=this.localClippingEnabled,Lt=ae.init(this.clippingPlanes,At),T=Te.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ze=P.xr.getDepthSensingMesh();ze!==null&&Ne(ze,K,-1/0,P.sortObjects)}Ne(R,K,0,P.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),P.sortObjects===!0&&T.sort(Xe,xt),pn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,pn&&G.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ae.beginShadows();let Q=M.state.shadowsArray;if(Se.render(Q,R,K),Lt===!0&&ae.endShadows(),(j&&L.hasRenderPass())===!1){let ze=T.opaque,Re=T.transmissive;if(M.setupLights(),K.isArrayCamera){let Le=K.cameras;if(Re.length>0)for(let Ke=0,rt=Le.length;Ke<rt;Ke++){let pt=Le[Ke];ct(ze,Re,R,pt)}pn&&G.render(R);for(let Ke=0,rt=Le.length;Ke<rt;Ke++){let pt=Le[Ke];qe(T,R,pt,pt.viewport)}}else Re.length>0&&ct(ze,Re,R,K),pn&&G.render(R),qe(T,R,K)}q!==null&&z===0&&(Qe.updateMultisampleRenderTarget(q),Qe.updateRenderTargetMipmap(q)),j&&L.end(P),R.isScene===!0&&R.onAfterRender(P,R,K),pe.resetDefaultState(),B=-1,N=null,y.pop(),y.length>0?(M=y[y.length-1],Qe.setTextureUnits(M.state.textureUnits),Lt===!0&&ae.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Ne(R,K,te,j){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let ze=K.isArrayCamera?gt:De;if(!R.frustumCulled||R.intersectsFrustum(ze)){j&&Wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Re=ge.update(R),Le=R.material;Le.visible&&T.push(R,Re,Le,te,Wt.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=K.isArrayCamera?gt:De;if(!R.frustumCulled||R.intersectsFrustum(ze)){let Re=ge.update(R),Le=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Wt.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Wt.copy(Re.boundingSphere.center)),Wt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Le)){let Ke=Re.groups;for(let rt=0,pt=Ke.length;rt<pt;rt++){let Ge=Ke[rt],mt=Le[Ge.materialIndex];mt&&mt.visible&&T.push(R,Re,mt,te,Wt.z,Ge,K)}}else Le.visible&&T.push(R,Re,Le,te,Wt.z,null,K)}}}let Ce=R.children;for(let ze=0,Re=Ce.length;ze<Re;ze++)Ne(Ce[ze],K,te,j)}function qe(R,K,te,j){let{opaque:Q,transmissive:Ce,transparent:ze}=R;M.setupLightsView(te),Lt===!0&&ae.setGlobalState(P.clippingPlanes,te),j&&Ae.viewport(U.copy(j)),Q.length>0&&et(Q,K,te),Ce.length>0&&et(Ce,K,te),ze.length>0&&et(ze,K,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ct(R,K,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Ge=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Xt(1,1,{generateMipmaps:!0,type:Ge?tn:Kn,minFilter:Yn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Ce=M.state.transmissionRenderTarget[j.id],ze=j.viewport||U;Ce.setSize(ze.z*P.transmissionResolutionScale,ze.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),Le=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(Y),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),pn&&G.render(te);let rt=P.toneMapping;P.toneMapping=gi;let pt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),Lt===!0&&ae.setGlobalState(P.clippingPlanes,j),et(R,te,j),Qe.updateMultisampleRenderTarget(Ce),Qe.updateRenderTargetMipmap(Ce),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let mt=0,an=K.length;mt<an;mt++){let kt=K[mt],{object:Ut,geometry:wn,material:We,group:Nn}=kt;if(We.side===en&&Ut.layers.test(j.layers)){let wt=We.side;We.side=Bn,We.needsUpdate=!0,dt(Ut,te,j,wn,We,Nn),We.side=wt,We.needsUpdate=!0,Ge=!0}}Ge===!0&&(Qe.updateMultisampleRenderTarget(Ce),Qe.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Re,Le,Ke),P.setClearColor(Y,ne),pt!==void 0&&(j.viewport=pt),P.toneMapping=rt}function et(R,K,te){let j=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Ce=R.length;Q<Ce;Q++){let ze=R[Q],{object:Re,geometry:Le,group:Ke}=ze,rt=ze.material;rt.allowOverride===!0&&j!==null&&(rt=j),Re.layers.test(te.layers)&&dt(Re,K,te,Le,rt,Ke)}}function dt(R,K,te,j,Q,Ce){O!==null&&Q.isNodeMaterial&&O.setObject(R,Q),R.onBeforeRender(P,K,te,j,Q,Ce),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(P,K,te,j,R,Ce),Q.transparent===!0&&Q.side===en&&Q.forceSinglePass===!1?(Q.side=Bn,Q.needsUpdate=!0,P.renderBufferDirect(te,K,j,Q,R,Ce),Q.side=Xi,Q.needsUpdate=!0,P.renderBufferDirect(te,K,j,Q,R,Ce),Q.side=en):P.renderBufferDirect(te,K,j,Q,R,Ce),R.onAfterRender(P,K,te,j,Q,Ce)}function Dt(R){let K=0;for(let te of R)te.texture!==null&&K++;return K}function mn(R,K,te){K.isScene!==!0&&(K=dn);let j=je.get(R),Q=M.state.lights,Ce=M.state.shadowsArray,ze=Q.state.version,Re=le.getParameters(R,Q.state,Ce,K,te,M.state.lightProbeGridArray),Le=le.getProgramCacheKey(Re),Ke=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,j.fog=K.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=F.get(R.envMap||j.environment,rt),j.envMapRotation=j.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",V),Ke=new Map,j.programs=Ke,j.programVariants=new Map);let pt=Ke.get(Le);if(pt!==void 0){if(j.currentProgram===pt&&j.lightsStateVersion===ze)return Gr(R,Re),pt}else Re.uniforms=le.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,te,Re),R.onBeforeCompile(Re,P),pt=le.acquireProgram(Re,Le),Ke.set(Le,pt),j.uniforms=Re.uniforms;let Ge=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),Gr(R,Re),j.needsLights=ta(R),j.lightsStateVersion=ze,j.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.lightProbe.value=Q.state.probe,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Dt(M.state.lightProbeGridArray),j.currentProgram=pt,j.uniformsList=null,pt}function Qn(R,K,te,j,Q){let Ce=je.get(R),ze=Ce.currentProgram.id+","+j+","+Q,Re=Ce.programVariants.get(ze);return Re===void 0?(Re=mn(R,K,te),Ce.programVariants.set(ze,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=j,Ce.toneMapping=Q),Re}function ts(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Do.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Gr(R,K){let te=je.get(R);te.outputColorSpace=K.outputColorSpace,te.batching=K.batching,te.batchingColor=K.batchingColor,te.instancing=K.instancing,te.instancingColor=K.instancingColor,te.instancingMorph=K.instancingMorph,te.skinning=K.skinning,te.morphTargets=K.morphTargets,te.morphNormals=K.morphNormals,te.morphColors=K.morphColors,te.morphTargetsCount=K.morphTargetsCount,te.numClippingPlanes=K.numClippingPlanes,te.numIntersection=K.numClipIntersection,te.vertexAlphas=K.vertexAlphas,te.vertexTangents=K.vertexTangents,te.toneMapping=K.toneMapping}function ea(R,K,te,j,Q){K.isScene!==!0&&(K=dn),Qe.resetTextureUnits();let Ce=K.fog,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?K.environment:null,Re=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:at.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ke=F.get(j.envMap||ze,Le),rt=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,an=!!te.morphAttributes.color,kt=gi;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(kt=P.toneMapping);let Ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,wn=Ut!==void 0?Ut.length:0,We=je.get(j),Nn=M.state.lights;if(Lt===!0&&(At===!0||R!==N)){let Zt=R===N&&j.id===B;ae.setState(j,R,Zt)}let wt=!1,rr=!1;j.version===We.__version?We.needsLights&&We.lightsStateVersion!==Nn.state.version||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==Ke||j.fog===!0&&We.fog!==Ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ae.numPlanes||We.numIntersection!==ae.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==pt||We.morphTargets!==Ge||We.morphNormals!==mt||We.morphColors!==an||We.morphTargetsCount!==wn||We.numLightProbeGrids!==Dt(M.state.lightProbeGridArray)?wt=!0:(We.outputColorSpace!==Re||We.toneMapping!==kt)&&(rr=!0):(wt=!0,We.__version=j.version);let Tn=We.currentProgram;(wt===!0||rr===!0)&&(Tn=rr===!0?Qn(j,K,Q,Re,kt):mn(j,K,Q),O&&j.isNodeMaterial&&O.onUpdateProgram(j,Tn,We));let Il=!1,Is=!1,or=!1,yt=Tn.getUniforms(),vn=We.uniforms;if(Ae.useProgram(Tn.program)&&(Il=!0,Is=!0,or=!0),j.id!==B&&(B=j.id,Is=!0),Il||N!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),yt.setValue(Z,"projectionMatrix",R.projectionMatrix),yt.setValue(Z,"viewMatrix",R.matrixWorldInverse);let gn=yt.map.cameraPosition;gn!==void 0&&gn.setValue(Z,hi.setFromMatrixPosition(R.matrixWorld)),Ct.logarithmicDepthBuffer&&yt.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&yt.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,Is=!0,or=!0)}if(We.needsLights&&(Nn.state.sunShadowMap.length>0&&yt.setValue(Z,"sunShadowMap",Nn.state.sunShadowMap,Qe),Nn.state.directionalShadowMap.length>0&&yt.setValue(Z,"directionalShadowMap",Nn.state.directionalShadowMap,Qe),Nn.state.spotShadowMap.length>0&&yt.setValue(Z,"spotShadowMap",Nn.state.spotShadowMap,Qe),Nn.state.pointShadowMap.length>0&&yt.setValue(Z,"pointShadowMap",Nn.state.pointShadowMap,Qe)),Q.isSkinnedMesh){yt.setOptional(Z,Q,"bindMatrix"),yt.setOptional(Z,Q,"bindMatrixInverse");let Zt=Q.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),yt.setValue(Z,"boneTexture",Zt.boneTexture,Qe))}Q.isBatchedMesh&&(yt.setOptional(Z,Q,"batchingTexture"),yt.setValue(Z,"batchingTexture",Q._matricesTexture,Qe),yt.setOptional(Z,Q,"batchingIdTexture"),yt.setValue(Z,"batchingIdTexture",Q._indirectTexture,Qe),yt.setOptional(Z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(Z,"batchingColorTexture",Q._colorsTexture,Qe));let Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&ce.update(Q,te,Tn),(Is||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,yt.setValue(Z,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&K.environment!==null&&(vn.envMapIntensity.value=K.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=MS()),Is){if(yt.setValue(Z,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&ns(vn,or),Ce&&j.fog===!0&&ve.refreshFogUniforms(vn,Ce),ve.refreshMaterialUniforms(vn,j,ue,fe,M.state.transmissionRenderTarget[R.id]),We.needsLights&&We.numLightProbeGrids>0){let Zt=S,gn=0;for(let is of M.state.lightProbeGridArray)is.texture!==null&&(Zt.textures[gn]=is.texture,Zt.min[gn]=is.boundingBox.min,Zt.max[gn]=is.boundingBox.max,Zt.resolution[gn]=is.resolution,gn++);for(let is in Zt)Zt[is].length=gn;vn.probesSH.value=Zt.textures,vn.probesMin.value=Zt.min,vn.probesMax.value=Zt.max,vn.probesResolution.value=Zt.resolution}Do.upload(Z,ts(We),vn,Qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Do.upload(Z,ts(We),vn,Qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&yt.setValue(Z,"center",Q.center),yt.setValue(Z,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(Z,"normalMatrix",Q.normalMatrix),yt.setValue(Z,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Zt=j.uniformsGroups;for(let gn=0,is=Zt.length;gn<is;gn++){let ip=Zt[gn];Be.update(ip,Tn),Be.bind(ip,Tn)}}return Tn}function ns(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function ta(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,K,te){let j=je.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),je.get(R.texture).__webglTexture=K,je.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let te=je.get(R);te.__webglFramebuffer=K,te.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,te=0){q=R,k=K,z=te;let j=null,Q=!1,Ce=!1;if(R){let Re=je.get(R);if(Re.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(Z.FRAMEBUFFER,Re.__webglFramebuffer),U.copy(R.viewport),X.copy(R.scissor),J=R.scissorTest,Ae.viewport(U),Ae.scissor(X),Ae.setScissorTest(J),B=-1;return}else if(Re.__webglFramebuffer===void 0)Qe.setupRenderTarget(R);else if(Re.__hasExternalTextures)Qe.rebindTextures(R,je.get(R.texture).__webglTexture,je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let rt=R.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&je.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ce=!0);let Ke=je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?j=Ke[K][te]:j=Ke[K],Q=!0):R.samples>0&&Qe.useMultisampledRTT(R)===!1?j=je.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?j=Ke[te]:j=Ke,U.copy(R.viewport),X.copy(R.scissor),J=R.scissorTest}else U.copy(_e).multiplyScalar(ue).floor(),X.copy(Ee).multiplyScalar(ue).floor(),J=$e;if(te!==0&&(j=H),Ae.bindFramebuffer(Z.FRAMEBUFFER,j)&&Ae.drawBuffers(R,j),Ae.viewport(U),Ae.scissor(X),Ae.setScissorTest(J),Q){let Re=je.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re.__webglTexture,te)}else if(Ce){let Re=K;for(let Le=0;Le<R.textures.length;Le++){let Ke=je.get(R.textures[Le]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Le,Ke.__webglTexture,te,Re)}}else if(R!==null&&te!==0){let Re=je.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Re.__webglTexture,te)}B=-1};function Wr(R){let K=je.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=Ct.textureFormatReadable(R.format),K.__typeReadable=Ct.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,te,j,Q,Ce,ze,Re=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze],Array.isArray(Le)&&(Le=Le[0])),Le){Ae.bindFramebuffer(Z.FRAMEBUFFER,Le);try{let Ke=R.textures[Re],rt=Ke.format,pt=Ke.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let Ge=Wr(Ke);if(Ge.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-j&&te>=0&&te<=R.height-Q&&Z.readPixels(K,te,j,Q,me.convert(rt),me.convert(pt),Ce)}finally{let Ke=q!==null?je.get(q).__webglFramebuffer:null;Ae.bindFramebuffer(Z.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,K,te,j,Q,Ce,ze,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze],Array.isArray(Le)&&(Le=Le[0])),Le)if(K>=0&&K<=R.width-j&&te>=0&&te<=R.height-Q){Ae.bindFramebuffer(Z.FRAMEBUFFER,Le);let Ke=R.textures[Re],rt=Ke.format,pt=Ke.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let Ge=Wr(Ke);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ce.byteLength,Z.STREAM_READ),Z.readPixels(K,te,j,Q,me.convert(rt),me.convert(pt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let an=q!==null?je.get(q).__webglFramebuffer:null;Ae.bindFramebuffer(Z.FRAMEBUFFER,an);let kt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Fm(Z,kt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ce),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(mt),Z.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,te=0){let j=Math.pow(2,-te),Q=Math.floor(R.image.width*j),Ce=Math.floor(R.image.height*j),ze=K!==null?K.x:0,Re=K!==null?K.y:0;Qe.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,te,0,0,ze,Re,Q,Ce),Ae.unbindTexture()},this.copyTextureToTexture=function(R,K,te=null,j=null,Q=0,Ce=0){let ze,Re,Le,Ke,rt,pt,Ge,mt,an,kt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(te!==null)ze=te.max.x-te.min.x,Re=te.max.y-te.min.y,Le=te.isBox3?te.max.z-te.min.z:1,Ke=te.min.x,rt=te.min.y,pt=te.isBox3?te.min.z:0;else{let yt=Math.pow(2,-Q);ze=Math.floor(kt.width*yt),Re=Math.floor(kt.height*yt),R.isDataArrayTexture?Le=kt.depth:R.isData3DTexture?Le=Math.floor(kt.depth*yt):Le=1,Ke=0,rt=0,pt=0}j!==null?(Ge=j.x,mt=j.y,an=j.z):(Ge=0,mt=0,an=0);let Ut=me.convert(K.format),wn=me.convert(K.type),We;K.isData3DTexture?(Qe.setTexture3D(K,0),We=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Qe.setTexture2DArray(K,0),We=Z.TEXTURE_2D_ARRAY):(Qe.setTexture2D(K,0),We=Z.TEXTURE_2D),Ae.activeTexture(Z.TEXTURE0),Ae.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Ae.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ae.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let Nn=Ae.getParameter(Z.UNPACK_ROW_LENGTH),wt=Ae.getParameter(Z.UNPACK_IMAGE_HEIGHT),rr=Ae.getParameter(Z.UNPACK_SKIP_PIXELS),Tn=Ae.getParameter(Z.UNPACK_SKIP_ROWS),Il=Ae.getParameter(Z.UNPACK_SKIP_IMAGES);Ae.pixelStorei(Z.UNPACK_ROW_LENGTH,kt.width),Ae.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,kt.height),Ae.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ke),Ae.pixelStorei(Z.UNPACK_SKIP_ROWS,rt),Ae.pixelStorei(Z.UNPACK_SKIP_IMAGES,pt);let Is=R.isDataArrayTexture||R.isData3DTexture,or=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let yt=je.get(R),vn=je.get(K),Ei=je.get(yt.__renderTarget),Zt=je.get(vn.__renderTarget);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let gn=0;gn<Le;gn++)Is&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,je.get(R).__webglTexture,Q,pt+gn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,je.get(K).__webglTexture,Ce,an+gn)),Z.blitFramebuffer(Ke,rt,Ke+ze,rt+Re,Ge,mt,Ge+ze,mt+Re,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||je.has(R)){let yt=je.get(R),vn=je.get(K);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,w),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,C);for(let Ei=0;Ei<Le;Ei++)Is?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,yt.__webglTexture,Q,pt+Ei):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,yt.__webglTexture,Q),or?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,vn.__webglTexture,Ce,an+Ei):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,vn.__webglTexture,Ce),Q!==0?Z.blitFramebuffer(Ke,rt,Ke+ze,rt+Re,Ge,mt,Ge+ze,mt+Re,Z.COLOR_BUFFER_BIT,Z.NEAREST):or?Z.copyTexSubImage3D(We,Ce,Ge,mt,an+Ei,Ke,rt,ze,Re):Z.copyTexSubImage2D(We,Ce,Ge,mt,Ke,rt,ze,Re);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else or?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(We,Ce,Ge,mt,an,ze,Re,Le,Ut,wn,kt.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(We,Ce,Ge,mt,an,ze,Re,Le,Ut,kt.data):Z.texSubImage3D(We,Ce,Ge,mt,an,ze,Re,Le,Ut,wn,kt):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ce,Ge,mt,ze,Re,Ut,wn,kt.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ce,Ge,mt,kt.width,kt.height,Ut,kt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ce,Ge,mt,ze,Re,Ut,wn,kt);Ae.pixelStorei(Z.UNPACK_ROW_LENGTH,Nn),Ae.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,wt),Ae.pixelStorei(Z.UNPACK_SKIP_PIXELS,rr),Ae.pixelStorei(Z.UNPACK_SKIP_ROWS,Tn),Ae.pixelStorei(Z.UNPACK_SKIP_IMAGES,Il),Ce===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(We),Ae.unbindTexture()},this.initRenderTarget=function(R){je.get(R).__webglFramebuffer===void 0&&Qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qe.setTextureCube(R,0):R.isData3DTexture?Qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qe.setTexture2DArray(R,0):Qe.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){k=0,z=0,q=null,Ae.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function zf(i,e){if(e===mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===No||e===rl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===No)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function wg(i){let e=new Map,t=new Map,n=i.clone();return Tg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tg(i.children[n],e.children[n],t)}var Pu=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Iu(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Iu(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ad(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ai.extractUrlBase(e);o=ai.resolveURL(c,this.path)}else o=ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pg){try{o[ht.KHR_BINARY_GLTF]=new ld(e)}catch(f){s&&s(f);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case ht.KHR_MATERIALS_UNLIT:o[f]=new Xf;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[f]=new cd(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[f]=new ud;break;case ht.KHR_MESH_QUANTIZATION:o[f]=new hd;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function bS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wf=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Mn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xa(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wa(u),c.distance=f;break;case"spot":c=new Ga(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Xf=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Jf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Mn),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rd=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},od=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Iu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},ad=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let m of f){let b=new He,p=new W,_=new Ot,v=new W(1,1,1),E=new Sa(m.geometry,m.material,h);for(let T=0;T<h;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),E.setMatrixAt(T,b.compose(p,_,v));let S=null;for(let T in l)if(T==="_COLOR_0"){let M=l[T];E.instanceColor=new ps(M.array,M.itemSize,M.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){let x=E.geometry;S=new Ht,S.name=x.name;for(let y in x.attributes)S.setAttribute(y,x.attributes[y]);for(let y in x.morphAttributes)S.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let y of x.groups)S.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),E.geometry=S}let M=l[T];S.setAttribute(T,new ps(M.array,M.itemSize,M.normalized))}$t.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),d.push(E)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Pg="glTF",ul=12,Eg={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ul),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ul,r=new DataView(e,ul),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Eg.JSON){let c=new Uint8Array(e,ul+o,a);this.content=n.decode(c)}else if(l===Eg.BIN){let c=ul+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=dd[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=dd[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Fo[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let b=d.attributes[m],p=l[m];p!==void 0&&(b.normalized=p)}f(d)},a,c,Mn,h)})})}},ud=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hd=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Lu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,m=e*c,b=m-c,p=-2*d+3*h,_=d-h,v=1-p,E=_-h+f;for(let S=0;S!==a;S++){let T=o[b+S+a],M=o[b+S+l]*u,x=o[m+S+a],y=o[m+S]*u;r[S]=v*T+E*M+p*x+_*y}return r}},SS=new Ot,fd=class extends Lu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return SS.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ag={9728:zt,9729:Yt,9984:Fc,9985:Io,9986:Rr,9987:Yn},Rg={33071:Wn,33648:lo,10497:zi},Hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wS={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ms({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),i.DefaultMaterial}function Lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ES(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function AS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RS(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gf(t.attributes):e=i.indices+":"+Gf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Gf(i.targets[n]);return e}function Gf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var PS=new He,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Mr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Lr(r,a,s),Ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ai.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hf[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new bt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Hf[s.type],c=Fo[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,p;if(d&&d!==f){let _=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count,E=t.cache.get(v);E||(b=new c(a,_*d,s.count*d/u),E=new ks(b,d/u),t.cache.add(v,E)),p=new zs(E,l,h%d/u,m)}else a===null?b=new c(s.count*l):b=new c(a,h,s.count*l),p=new bt(b,l,m);if(s.sparse!==void 0){let _=Hf.SCALAR,v=Fo[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,T=new v(o[1],E,s.sparse.count*_),M=new c(o[2],S,s.sparse.count*l);a!==null&&(p=new bt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,y=T.length;x<y;x++){let L=T[x];if(p.setX(L,M[x*l]),l>=2&&p.setY(L,M[x*l+1]),l>=3&&p.setZ(L,M[x*l+2]),l>=4&&p.setW(L,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ag[h.magFilter]||Yt,u.minFilter=Ag[h.minFilter]||Yn,u.wrapS=Rg[h.wrapS]||zi,u.wrapT=Rg[h.wrapT]||zi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,m){t.parse(h,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,m){let b=d;t.isImageBitmapLoader===!0&&(b=function(p){let _=new un(p);_.needsUpdate=!0,d(_)}),t.load(ai.resolveURL(h,r.path),b,void 0,m)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Ki(h,o),h.userData.mimeType=o.mimeType||CS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xo,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new go,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ms}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let f=s[ht.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Mn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Rt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=en);let u=r.alphaMode||Vf.OPAQUE;if(u===Vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let f=r.emissiveFactor;a.emissive=new Ue().setRGB(f[0],f[1],f[2],Mn)}return r.emissiveTexture!==void 0&&o!==jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Ki(f,r),t.associations.set(f,{materials:e}),r.extensions&&Lr(s,f,r),f})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=RS(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Cg(new Ht,c,t),c.mode===_i.TRIANGLE_STRIP?h=h.then(d=>zf(d,rl)):c.mode===_i.TRIANGLE_FAN&&(h=h.then(d=>zf(d,No))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?TS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,m=u.length;d<m;d++){let b=u[d],p=o[d],_,v=c[d];if(p.mode===_i.TRIANGLES||p.mode===_i.TRIANGLE_STRIP||p.mode===_i.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,S=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");E&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=E&&S?new fs(b,v):new vt(b,v),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(p.mode===_i.LINES)_=new wa(b,v);else if(p.mode===_i.LINE_STRIP)_=new xr(b,v);else if(p.mode===_i.LINE_LOOP)_=new Ta(b,v);else if(p.mode===_i.POINTS)_=new Ea(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(_.geometry.morphAttributes).length>0&&AS(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),Ki(_,r),p.extensions&&Lr(s,_,p),t.assignFinalMaterial(_),f.push(_)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Lr(s,f[0],r),f[0];let h=new It;r.extensions&&Lr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(wu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new He;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ds(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],m=s.samplers[d.sampler],b=d.target,p=b.node,_=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],m=f[2],b=f[3],p=f[4],_=[];for(let E=0,S=h.length;E<S;E++){let T=h[E],M=d[E],x=m[E],y=b[E],L=p[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let P=n._createAnimationTracks(T,M,x,y,L);if(P)for(let D=0;D<P.length;D++)_.push(P[D])}let v=new Vs(r,void 0,_);return Ki(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,PS)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,m=f[0];u.pivot=new W().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Vi:c.length>1?u=new It:c.length===1?u=c[0]:u=new $t,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Ki(u,r),r.extensions&&Lr(n,u,r),r.matrix!==void 0){let f=new He;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&Lr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(wg(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Xn||h instanceof un)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ws[r.path]===Ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ws[r.path]){case Ws.weights:u=xs;break;case Ws.rotation:u=Wi;break;case Ws.translation:case Ws.scale:u=ys;break;default:n.itemSize===1?u=xs:u=ys;break}let f=s.interpolation!==void 0?wS[s.interpolation]:mr,h=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let b=new u(l[d]+"."+Ws[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?fd:Lu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function IS(i,e,t){let n=e.attributes,s=new On;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),a.normalized){let u=pd(Fo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new W,l=new W;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){let b=pd(Fo[h.componentType]);l.multiplyScalar(b)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Cg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=dd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ki(i,e),IS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ES(i,e.targets,t):i})}var gd=new WeakMap,LS=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),NS=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),DS=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),eA={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Nu=class extends mi{constructor(e){super(e),this.decoderPaths={js:NS,wasm:LS,dep_js:DS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ai.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ai.resolveURL("draco_decoder.wasm",e),t.dep_js=ai.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new vs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Rt,n).catch(n)}decodeDracoFile(e,t,n,s,r=Mn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(gd.has(e)){let l=gd.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(s=l,new Promise((c,u)=>{s._callbacks[r]={resolve:c,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),gd.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Ht;e.index&&t.setIndex(new bt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new bt(r,o);else{let u=new ks(r,a);c=new zs(u,o,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Rt)return;let n=new Ue;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),at.colorSpaceToWorking(n,Rt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new vs(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let o=US.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function US(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(f){u({draco:f})},DracoDecoderModule(i)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let f=u.draco,h=new f.Decoder;try{let d=t(f,h,new Int8Array(l),c),m=d.attributes.map(b=>b.array.buffer);d.index&&m.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},m)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{f.destroy(h)}});break}};function t(o,a,l,c){let u=c.attributeIDs,f=c.attributeTypes,h,d,m=a.GetEncodedGeometryType(l);if(m===o.TRIANGULAR_MESH)h=new o.Mesh,d=a.DecodeArrayToMesh(l,l.byteLength,h);else if(m===o.POINT_CLOUD)h=new o.PointCloud,d=a.DecodeArrayToPointCloud(l,l.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let b={index:null,attributes:[]};for(let p in u){let _=self[f[p]],v,E;if(c.useUniqueIDs)E=u[p],v=a.GetAttributeByUniqueId(h,E);else{if(E=a.GetAttributeId(h,o[u[p]]),E===-1)continue;v=a.GetAttribute(h,E)}let S=s(o,a,h,p,_,v);p==="color"&&(S.vertexColorSpace=c.vertexColorSpace),b.attributes.push(S)}return m===o.TRIANGULAR_MESH&&(b.index=n(o,a,h)),o.destroy(h),b}function n(o,a,l){let u=l.num_faces()*3,f=u*4,h=o._malloc(f);a.GetTrianglesUInt32Array(l,f,h);let d=new Uint32Array(o.HEAPF32.buffer,h,u).slice();return o._free(h),{array:d,itemSize:1}}function s(o,a,l,c,u,f){let h=l.num_points(),d=f.num_components(),m=r(o,u),b=d*u.BYTES_PER_ELEMENT,p=Math.ceil(b/4)*4,_=p/u.BYTES_PER_ELEMENT,v=h*b,E=h*p,S=o._malloc(v);a.GetAttributeDataArrayForAllPoints(l,f,m,v,S);let T=new u(o.HEAPF32.buffer,S,v/u.BYTES_PER_ELEMENT),M;if(b===p)M=T.slice();else{M=new u(E/u.BYTES_PER_ELEMENT);let x=0;for(let y=0;y<h;y++){for(let L=0;L<d;L++)M[x+L]=T[y*d+L];x+=_}}return o._free(S),{name:c,count:h,itemSize:d,array:M,stride:_}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Bo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OS=new oi(-1,1,1,-1,0,1),xd=class extends Ht{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}},FS=new xd,Ni=class{constructor(e){this._mesh=new vt(FS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Du=class extends kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ts.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ni(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hl=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Uu=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ou=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Du(Bo),this.copyPass.material.blending=bs,this.timer=new Ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}hl!==void 0&&(o instanceof hl?n=!0:o instanceof Uu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fu=class extends kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ig={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ko=class i extends kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Xt(r,o,{type:tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Xt(r,o,{type:tn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Ig;this.highPassUniforms=Ts.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(Bo.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,premultipliedAlpha:!0,blending:Ss,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new jt,this._fsQuad=new Ni(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ko.BlurDirectionX=new xe(1,0);ko.BlurDirectionY=new xe(0,1);var fl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Bu=class extends kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(fl.uniforms),this.material=new So({name:fl.name,uniforms:this.uniforms,vertexShader:fl.vertexShader,fragmentShader:fl.fragmentShader}),this._fsQuad=new Ni(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xs=!!window.__lite,BS=/^tex\/|_lm_\w+\.jpg$|_probe\.jpg$|_plan_\w+\.jpg$|\.glb$/,yn=i=>"./assets/"+(Xs&&BS.test(i)?"m/":"")+i;var Di=i=>document.querySelector(i),Es=Math.PI/180,dl=i=>{let e=Math.round(i/.0254);return`${Math.floor(e/12)}\u2032 ${e%12}\u2033`},ku={velvet_blue:"Blue velvet",velvet_wine:"Wine velvet",velvet_green:"Green velvet",velvet_olive:"Olive velvet",velvet_rust:"Rust velvet",velvet_red:"Red velvet",velvet_blush:"Blush velvet",velvet_rose:"Rose velvet",leather_tan:"Tan leather",leather_black:"Black leather"},kS={velvet_blue:"#2746a8",velvet_wine:"#7d1530",velvet_green:"#1f5b3c",velvet_olive:"#767033",velvet_rust:"#b4582a",velvet_red:"#96181b",velvet_blush:"#b5655c",velvet_rose:"#8c3038",leather_tan:"#a5673c",leather_black:"#1f1b1a"},Lg=i=>[["sofa",i>0?0:3,-.55,i*4.19,180],["lamp",i>0?0:3,-1.74,i*4.22,0],["highboy",i>0?6:7,1.2,i*3.9,0]],zo=[...Lg(1),...Lg(-1),["coffee",0,-1.75,2.9,0],["coffee",1,-1.75,-2.9,0],["ottoman",0,-2.35,1.95,0],["ottoman",1,-1.15,1.95,0],["ottoman",2,-2.35,-1.95,0],["ottoman",3,-1.15,-1.95,0]],Ng=[["ottoman",0,-2.95,3.2,0],["ottoman",1,-.55,3.2,0],["ottoman",2,-2.95,-3.2,0],["ottoman",3,-.55,-3.2,0]],Zi={pool:{"Pool night":{note:"The velvet comes off and the three real tables are ready to play. The stools move to the walls, so there is room to swing a cue.",drop:["velvet"],set:[["stool",2,-4.48,2.9,0],["stool",1,-3.28,3,0],["stool",4,-1.44,2.9,0],["stool",6,-.92,3,0],["stool",3,-.4,3,0],["stool",5,.12,3,0],["stool",8,2.96,3,0],["stool",10,4.12,3,0],["stool",0,-4.28,-3,0],["stool",7,-2.88,-3,0],["stool",9,-.8,-3,0],["stool",11,.6,-3,0],["stool",12,2.76,-3,0]]}},closets:{},hall:{Everyday:{note:"The base setup. Sofas line both walls around a coffee table and two ottomans, with the middle open.",set:zo},"Cocktail party":{from:"Everyday",crowd:"mingle",tag:"cocktails",note:"Four standing tables come out onto the floor and the ottomans tuck in by the sofas. Guests stand and talk with a drink.",set:[...zo,...Ng,...[[-3.4,1.3],[-3.4,-1.3],[-1.4,1.2],[-1.4,-1.2]].map(([i,e],t)=>["highboy",8+t,i,e,0])]},"Dance party":{from:"Everyday",crowd:"dance",tag:"dance",note:"The ottomans tuck in by the sofas to open up the floor, about 15 by 15 feet in front of the stage.",set:[...zo,...Ng]},"Show night":{from:"Everyday",crowd:"show",tag:"show",note:"About 24 seats: ottomans in front, six high tables with three stools each behind, and an aisle down the middle to the stage.",set:[...zo,...[1,-1].flatMap((i,e)=>[["ottoman",e*2,-3.75,i*.8,0],["ottoman",e*2+1,-3.75,i*1.5,0],["coffee",e,-3.2,i*2.95,0],["highboy",8+e,-1.85,i*1.25,0],["highboy",10+e,-1.85,i*2.9,0],...[[-1.85,1.25,50,[0,1,4]],[-1.85,2.9,48,[6,7,8]],[1.2,3.9,48,[9,10,11]]].flatMap(([t,n,s,r])=>[-s,0,s].map((o,a)=>["stool",r[a]<6?[r,[2,3,5]][e][a]:r[a]+e*6,t+.69*Math.cos(o*Es),i*(n+.69*Math.sin(o*Es)),0]))])]},Dinner:{crowd:"dine",tag:"dinner",rent:!0,drop:["coffee","ottoman","highboy0","highboy1"],note:"Six round tables of six, 36 seats. The tables and chairs are rented and brought in. Coffee tables, ottomans and two standing tables go into storage.",set:[...zo.filter(i=>!/coffee|ottoman/.test(i[0])),...[[-3.4,1.9,30],[-3.4,-1.9,-30],[-1.45,2.2,15],[-1.45,-2.2,-15],[4.6,1.9,15],[4.6,-1.9,-15]].flatMap(([i,e,t],n)=>[["etable",n,i,e,0],...[0,1,2,3,4,5].map(s=>{let r=s*60+t;return["echair",n*6+s,i+.95*Math.cos(r*Es),e+.95*Math.sin(r*Es),r+90]})])]},Ceremony:{crowd:"watch",tag:"ceremony",rent:!0,drop:["coffee","ottoman"],note:"Forty rented chairs in four rows facing the stage, with an aisle down the middle. For a wedding, a talk or a lodge meeting.",set:[...zo.filter(i=>!/coffee|ottoman/.test(i[0])),...[-3.75,-2.9,-2.05,-1.2].flatMap((i,e)=>[1,-1].flatMap((t,n)=>[0,1,2,3,4].map(s=>["echair",e*10+n*5+s,i,t*(.8+s*.55),90])))]}},sky:{"Open middle":{note:"Tables and poufs move to the seating, so there is a clear path from the windows to the plant wall.",set:[["drum",0,5.15,-2.35,0],["drum",1,1.95,-.55,0],["drum",2,5.15,2.05,0],["pouf",0,5.2,-3.35,0],["pouf",1,5.2,-1.35,0],["pouf",2,1.85,-1.55,0],["pouf",3,1.85,-3.65,0],["pouf",4,1.85,.45,0],["pouf",5,1.85,-2.6,0],["pouf",6,5.2,3.05,0],["pouf",7,5.2,1.05,0],["pouf",8,5.2,-.15,0]]}},rebekah:{"Open floor":{note:"One sofa stands along the east wall and one under the windows, so most of the big rug is free for dancing or a small show.",set:[["sofa",0,3.05,-.55,-90],["sofa",1,.55,-2.65,0],["coffee",0,2,-.55,90],["lamp",0,3.2,1,0],["lamp",1,1.95,-2.8,0]]}}},qs={get:i=>{try{return JSON.parse(localStorage.getItem("velvet-lodge-"+i))}catch{return null}},set:(i,e)=>{try{return localStorage.setItem("velvet-lodge-"+i,JSON.stringify(e)),!0}catch{return!1}}};function Dg({scene:i,cam:e,canvas:t,S:n,rooms:s,material:r,tex:o,toast:a,onChange:l,onName:c=()=>{}}){let u=new It;u.visible=!1,i.add(u);let f=I=>new jt({color:I,transparent:!0,depthTest:!1,side:en,toneMapped:!1}),h=new Ue(3.2,1.9,.6),d=new Ue(4,.25,.15),m=new vt(new Ht,f(h));m.renderOrder=20,m.material.depthTest=!0,u.add(m);let b=[0,1,2,3].map(()=>{let I=new vt(new ri(1,1).rotateX(-Math.PI/2),f(h));I.renderOrder=21,u.add(I);let V=document.createElement("output");return Di("#gaps").append(V),{m:I,e:V}}),p=null,_=()=>p||v,v=null,E=null,S=[],T=null,M="As designed",x=I=>v.nav[I.level],y=I=>v.base[I.level];function L(I,V){v&&(v.lname=M),M="As designed",S=[];let re=I.meta.pieces.map(et=>({...et,meshes:[]})),ee=[];V.traverse(et=>{if(et.isMesh){let dt=(et.name+" "+et.parent.name).match(/_[BV]_p(\d+)/);dt&&ee.push([+dt[1],et])}});for(let[et,dt]of ee)dt.userData.V=/_V_p/.test(dt.name+dt.parent.name),re[et].meshes.push(dt);for(let[,et]of ee)et.removeFromParent();let se={};re.forEach(et=>{et.n=se[et.kind]=(se[et.kind]??-1)+1});let de=I.nav.main,Me={};for(let et in I.nav){let dt=I.nav[et];Me[et]={b:dt.b.slice(),c:dt.c.slice(),s:P(dt,et)}}Object.assign(I,{src:re,base:Me,items:[],holder:new It}),V.add(I.holder);let Oe=.1,be=de.x0-.5,Ie=-8.6,Ne=Math.ceil((de.nx*de.cell+1)/Oe),qe=Math.ceil((de.y0+de.ny*de.cell+.5-Ie)/Oe),ct=new Uint8Array(Ne*qe*4).fill(255);I.mask={c:Oe,x0:be,y0:Ie,w:Ne,h:qe,d:ct,t:new ii(ct,Ne,qe)},I.mask.t.minFilter=I.mask.t.magFilter=Yt,I.mask.t.needsUpdate=!0,I.uMask.value=I.mask.t,I.uBox.value.set(be,Ie,Ne*Oe,qe*Oe),v=I,he(D())}function P(I,V){let re=new Uint8Array(I.s.length).fill(1),ee=[],se=-1,de=1e9,Me=V==="gallery"?0:I.x0+I.nx*I.cell/2,Oe=V==="gallery"?-7.3:0;for(let be=0;be<I.nx;be++)for(let Ie=0;Ie<I.ny;Ie++){let Ne=be*I.ny+Ie;if(I.s[Ne])continue;let qe=Math.hypot(I.x0+be*I.cell-Me,I.y0+Ie*I.cell-Oe);qe<de&&(de=qe,se=Ne)}for(ee.push(se),re[se]=0;ee.length;){let be=ee.pop(),Ie=Math.floor(be/I.ny),Ne=be%I.ny;for(let[qe,ct]of[[1,0],[-1,0],[0,1],[0,-1]]){let et=Ie+qe,dt=Ne+ct,Dt=et*I.ny+dt;et<0||dt<0||et>=I.nx||dt>=I.ny||!re[Dt]||I.s[Dt]||Math.abs(I.h[Dt]-I.h[be])>52||(re[Dt]=0,ee.push(Dt))}}return re}let D=()=>v.src.map((I,V)=>({s:V,x:I.x,y:I.y,r:0})).filter(I=>!v.src[I.s].stored),O=I=>I.rent??=I.crowd.rentals(I).then(V=>{for(let re of V)I.src.push({...re,n:0})}).catch(V=>{throw I.rent=null,V}),H=I=>{let V=v.src[I.s];return!I.copy&&!V.stored&&Math.abs(I.x-V.x)<.004&&Math.abs(I.y-V.y)<.004&&Math.abs(Math.sin(I.r/2))<.004},w=()=>v.id==="rebekah"?"rebekah2":v.id,C=()=>v.items.map(I=>[I.s,+I.x.toFixed(3),+I.y.toFixed(3),Math.round(I.r/Es*10)/10,...I.c?[I.c]:[]]),k=I=>Array.isArray(I)?I.filter(V=>Array.isArray(V)&&v.src[V[0]]&&[V[1],V[2],V[3]].every(Number.isFinite)).slice(0,300).map(V=>({s:V[0],x:V[1],y:V[2],r:V[3]*Es,c:ku[V[4]]?V[4]:void 0})):D(),z=()=>v.items.length===v.src.filter(I=>!I.stored).length&&v.items.every(I=>H(I)&&!I.c);function q(I){let V=v.src[I.s],re=new It,ee=new It;ee.position.set(-V.x,-V.z,V.y),re.add(ee);for(let de of V.meshes){let Me=new vt(de.geometry,de.material);Me.renderOrder=de.renderOrder,Me.userData=de.userData,ee.add(Me)}I.g=re,I.p=V,re.userData.it=I,v.holder.add(re);let se=new vt(new ri(1,1).rotateX(-Math.PI/2),N(V));if(se.scale.set(V.w+1.2,1,V.d+1.2),se.position.y=.024,se.renderOrder=1,I.sh=se,re.add(se),/lamp|mtable/.test(V.kind)){let de=new vt(new ri(3.4,3.4).rotateX(-Math.PI/2),X());de.position.y=.026,de.renderOrder=1,I.gl=de,re.add(de)}I.c&&J(I,I.c),ne(I)}let B=(I,V,re)=>{let ee=new Uint8Array(I*V*4);for(let de=0;de<V;de++)for(let Me=0;Me<I;Me++)ee[(de*I+Me)*4]=ee[(de*I+Me)*4+1]=ee[(de*I+Me)*4+2]=255,ee[(de*I+Me)*4+3]=255*re(Me,de);let se=new ii(ee,I,V);return se.minFilter=se.magFilter=Yt,se.needsUpdate=!0,se};function N(I){if(I.shade)return I.shade;let V=64,re=I.w+1.2,ee=I.d+1.2,se=new Float32Array(V*V);for(let Me=0;Me<I.fp.length;Me+=2){let Oe=Math.round((I.fp[Me]*.05/re+.5)*V-.5),be=Math.round((.5+I.fp[Me+1]*.05/ee)*V-.5),Ie=Math.ceil(.03/re*V),Ne=Math.ceil(.03/ee*V);for(let qe=-Ie;qe<=Ie;qe++)for(let ct=-Ne;ct<=Ne;ct++)Oe+qe>=0&&be+ct>=0&&Oe+qe<V&&be+ct<V&&(se[(be+ct)*V+Oe+qe]=1)}let de=(Me,Oe)=>{for(let[be,Ie,Ne]of[[Me,1,0],[Oe,0,1]]){let qe=new Float32Array(V*V);for(let ct=0;ct<V;ct++)for(let et=0;et<V;et++){let dt=0;for(let Dt=-be;Dt<=be;Dt++){let mn=et+Dt*Ie,Qn=ct+Dt*Ne;mn>=0&&Qn>=0&&mn<V&&Qn<V&&(dt+=se[Qn*V+mn])}qe[ct*V+et]=dt/(2*be+1)}se=qe}};for(let Me=0;Me<3;Me++)de(Math.max(1,Math.round(.1/re*V)),Math.max(1,Math.round(.1/ee*V)));return I.shade=new jt({color:0,map:B(V,V,(Me,Oe)=>Math.min(1,se[Oe*V+Me]*1.1)*.78),transparent:!0,depthWrite:!1})}let U,X=()=>U??=new jt({color:new Ue(.34,.13,.035),map:B(64,64,(I,V)=>{let re=Math.hypot(I-31.5,V-31.5)/32;return re<1?(1-re)**2:0}),transparent:!0,depthWrite:!1,blending:Ss});async function J(I,V){let re=v.id,ee=v;I.c=V;for(let se of I.g.children[0].children)if(I.p.fab.includes(se.material.name)||se.userData.fab){se.userData={...se.userData,fab:!0};let de=se.userData.V?"V":"B",Me=de+V;ee.mats[Me]??=r(V,de,ee.meta,ee.env,re,ee);let Oe=await ee.mats[Me];I.c===V&&(se.material=Oe)}}let Y=(I,V,re)=>{let ee=x(I),se=Math.floor((V-ee.x0)/ee.cell),de=Math.floor((re-ee.y0)/ee.cell);return se<0||de<0||se>=ee.nx||de>=ee.ny?0:ee.h[se*ee.ny+de]*.005};function ne(I){let V=I.p,re=H(I),ee=re?V.z:x(V).z+Y(V,I.x,I.y);I.g.position.set(I.x,ee,-I.y),I.g.rotation.y=I.r,I.sh.visible=!re,I.gl&&(I.gl.visible=!re),I.z=ee}function he(I){for(let re of v.items)re.g.removeFromParent();let V=new Set;v.items=I.map(re=>{let ee=V.has(re.s);return V.add(re.s),{...re,copy:ee}}),v.items.forEach(q),E=null,u.visible=!1,_e()}let fe=(I,V,re)=>{let ee=x(I.p),se=Math.cos(I.r),de=Math.sin(I.r);for(let Me=0;Me<V.length;Me+=2){let Oe=V[Me]*.05,be=V[Me+1]*.05,Ie=Math.floor((I.x+Oe*se-be*de-ee.x0)/ee.cell),Ne=Math.floor((I.y+Oe*de+be*se-ee.y0)/ee.cell);re(Ie<0||Ne<0||Ie>=ee.nx||Ne>=ee.ny?-1:Ie*ee.ny+Ne,Ie,Ne)}},ue=I=>{let V=[],re=Math.round(I/.05);for(let ee=-re;ee<=re;ee++)for(let se=-re;se<=re;se++)ee*ee+se*se<=re*re&&V.push([ee,se]);return V},Xe=ue(.22),xt=ue(.12);function _e(){for(let ee in v.nav){let se=v.nav[ee],de=v.base[ee];se.b.set(de.b),se.c.set(de.c)}for(let ee of v.items){let se=x(ee.p);for(let[de,Me,Oe]of[[ee.p.fp,se.b,Xe],[ee.p.cp,se.c,xt]]){let be=new Set;fe(ee,de,(Ie,Ne,qe)=>{if(!(Ie<0||be.has(Ie))){be.add(Ie);for(let[ct,et]of Oe){let dt=Ne+ct,Dt=qe+et;dt>=0&&Dt>=0&&dt<se.nx&&Dt<se.ny&&(Me[dt*se.ny+Dt]=1)}}})}}v.event=Zi[v.id]?.[(v===_()?M:v.lname||"").replace(" (edited)","")]?.crowd||null,v.crowd?.settle(v,H);let I=v.mask,V=[],re=new Set(v.items.filter(H).map(ee=>ee.s));v.src.forEach((ee,se)=>{!re.has(se)&&!ee.stored&&V.push(ee)}),I.d.fill(255);for(let ee of V){let se=ee.level==="gallery"?1:0,de=/lamp|mtable/.test(ee.kind)?.9:.3,Me=/lamp|mtable/.test(ee.kind)?1:.45;for(let Oe=0;Oe<I.h;Oe++)for(let be=0;be<I.w;be++){let Ie=Math.max(0,Math.abs(I.x0+(be+.5)*I.c-ee.x)-ee.w/2),Ne=Math.max(0,Math.abs(I.y0+(Oe+.5)*I.c-ee.y)-ee.d/2),qe=Math.min(1,Math.max(0,(Math.hypot(Ie,Ne)-de)/Me)),ct=(Oe*I.w+be)*4+se;I.d[ct]=Math.min(I.d[ct],255*qe*qe*(3-2*qe))}}I.t.needsUpdate=!0,V.length&&Ee(v),l(v)}function Ee(I){I.lm0??=o(yn(`${I.id}_lm_A0.jpg`),!0,1,1).then(V=>{I.uLM0.value=V,I.uHas0.value=1}).catch(()=>console.warn("Unfurnished light layer unavailable"))}function $e(I){let V=x(I.p),re=y(I.p).s.slice();for(let ee of v.items)ee!==I&&ee.p.level===I.p.level&&fe(ee,ee.p.fp,se=>{se>=0&&(re[se]=1)});return{o:re,n:V}}function De(I,V,re=I.x,ee=I.y,se=I.r){let de=Y(I.p,re,ee)/.005,Me=0;return fe({p:I.p,x:re,y:ee,r:se},I.p.fp,Oe=>{(Oe<0||V.o[Oe]||Math.abs(V.n.h[Oe]-de)>14)&&Me++}),Me}function gt(I){if(E=I,u.visible=!!I,I){let V=I.p,re=V.w/2+.07,ee=V.d/2+.07,se=.035,de=new Mo([[-re,-ee],[re,-ee],[re,ee],[-re,ee]].map(Me=>new xe(...Me)));de.holes.push(new _r([[-re+se,-ee+se],[-re+se,ee-se],[re-se,ee-se],[re-se,-ee+se]].map(Me=>new xe(...Me)))),m.geometry.dispose(),m.geometry=new ka(de).rotateX(-Math.PI/2),At()}Be()}let Lt=[];function At(I){if(!E)return;let V=E,{o:re,n:ee}=T?.G||$e(V),se=V.z+.04;m.position.set(V.x,se,-V.y),m.rotation.y=V.r,m.material.color.copy(I?d:h);let de=[new Map,new Map,new Map,new Map];fe(V,V.p.fp,(Ie,Ne,qe)=>{if(Ie<0)return;let ct=(et,dt,Dt,mn)=>{(!et.has(dt)||mn*Dt>mn*et.get(dt))&&et.set(dt,Dt)};ct(de[0],qe,Ne,1),ct(de[1],qe,Ne,-1),ct(de[2],Ne,qe,1),ct(de[3],Ne,qe,-1)}),Lt=b.map((Ie,Ne)=>{let qe=80,ct=null;for(let[Gr,ea]of de[Ne])for(let ns=1;ns<qe;ns++){let ta=Ne<2?ea+(Ne?-ns:ns):Gr,Wr=Ne<2?Gr:ea+(Ne===3?-ns:ns),R=ta*ee.ny+Wr;if(ta<0||Wr<0||ta>=ee.nx||Wr>=ee.ny||re[R]){qe=ns,ct=[Gr,ea];break}}let et=(qe-1)*ee.cell,dt=ct&&et>.12;if(Ie.m.visible=dt,Ie.on=dt,!dt)return null;let Dt=ct[1]+.5+(Ne%2?-qe/2:qe/2),mn=ee.x0+(Ne<2?Dt:ct[0]+.5)*ee.cell,Qn=ee.y0+(Ne<2?ct[0]+.5:Dt)*ee.cell,ts=et<.914;return Ie.m.position.set(mn,se,-Qn),Ie.m.scale.set(Ne<2?et:.03,1,Ne<2?.03:et),Ie.m.material.color.copy(ts?d:h),Ie.at=Ie.m.position.clone(),Ie.e.textContent=dl(et),Ie.e.className=ts?"tight":"",et});let Me=Lt.filter(Ie=>Ie),Oe=Math.min(...Me),be=Di("#gapnote");be&&(be.textContent=Me.length?Oe<.914?`Tightest gap ${dl(Oe)}. Under 3 feet is a squeeze.`:`Tightest gap ${dl(Oe)}.`:"Nothing within 13 feet.",be.className=Oe<.914?"tight":"")}let Tt=new W;function hi(){for(let I of b){let V=n.arrange&&E&&I.on;V&&(Tt.copy(I.at).project(e),V=Tt.z<1&&Math.abs(Tt.x)<1&&Math.abs(Tt.y)<1,V&&(I.e.style.transform=`translate(${((Tt.x+1)/2*innerWidth).toFixed(1)}px,${((1-Tt.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`)),I.e.hidden=!V}}let Wt=()=>{S.push([M,C()]),S.length>60&&S.shift()},dn=()=>{let I=qs.get("now")||{};I[w()]=z()?null:{name:M,set:C()},qs.set("now",I)},pn=()=>{_e(),dn(),At(),Be()},cn=()=>{M.endsWith("(edited)")||(M+=" (edited)")};function Z(I){if(!E)return;let V=$e(E),re=E.r+I*Es,ee=De(E,V),se=null;for(let de=0;de<=.6&&!se;de+=.05)for(let Me=0;Me<6.28;Me+=de?.39:7){let Oe=E.x+de*Math.cos(Me),be=E.y+de*Math.sin(Me);if(De(E,V,Oe,be,re)<=ee){se=[Oe,be];break}}if(!se)return a("No room to turn it here");Wt(),cn(),[E.x,E.y]=se,E.r=re,ne(E),pn()}function Gn(I,V){if(!E)return;let re=$e(E);De(E,re,E.x+I,E.y+V)>De(E,re)||(Wt(),cn(),E.x+=I,E.y+=V,ne(E),pn())}function Nt(){E&&(Wt(),cn(),E.g.removeFromParent(),v.items.splice(v.items.indexOf(E),1),gt(null),pn())}function Ct(I,V,re){let ee=v.src[I],se={s:I,x:V.x,y:V.y,r:V.r||0,c:re,copy:v.items.some(Oe=>Oe.s===I)};se.p=ee;let de=$e(se),Me=null;for(let Oe=0;Oe<9&&!Me;Oe+=.15)for(let be=0;be<6.28;be+=Oe?Math.min(.8,.3/Oe):7){let Ie=V.x+Oe*Math.cos(be),Ne=V.y+Oe*Math.sin(be);if(!De(se,de,Ie,Ne)){Me=[Ie,Ne];break}}if(!Me)return a("No free floor for another one");Wt(),cn(),[se.x,se.y]=Me,v.items.push(se),q(se),gt(se),pn()}function Ae(I){let V=Zi[v.id][I],re=D().filter(se=>{let de=v.src[se.s];return de.level!=="main"||!V.drop?.some(Me=>Me===de.kind||Me===de.kind+de.n)}),ee=(se,de)=>v.src.findIndex(Oe=>Oe.kind===se&&Oe.n===de);for(let[se,de,Me,Oe,be]of V.set){let Ie=ee(se,de),Ne=Ie>=0&&re.find(qe=>qe.s===Ie);Ne?Object.assign(Ne,{x:Me,y:Oe,r:be*Es}):re.push({s:ee(se,de%v.src.filter(qe=>qe.kind===se).length),x:Me,y:Oe,r:be*Es})}return re}function Kt(I){let V=Zi[v.id][I]?.from;if(!V)return"";let re=Ae(V),ee=Ae(I),se=[...new Set(ee.map(Ne=>v.src[Ne.s].kind))],de=[],Me=[],Oe=0,be=(Ne,qe)=>Math.hypot(Ne.x-qe.x,Ne.y-qe.y)<.02&&Math.abs(Math.sin((Ne.r-qe.r)/2))<.01,Ie=(Ne,qe)=>`${Ne} ${qe.toLowerCase()}${Ne>1?"s":""}`;for(let Ne of se){let qe=Qn=>Qn.filter(ts=>v.src[ts.s].kind===Ne),ct=qe(re),et=qe(ee),dt=v.src.find(Qn=>Qn.kind===Ne).label,Dt=Math.max(0,et.length-ct.length),mn=et.filter(Qn=>!ct.some(ts=>be(ts,Qn))).length-Dt;mn>0&&(de.push(Ie(mn,dt)),Oe+=mn),Dt&&Me.push(Ie(Dt,dt))}return`${Oe} pieces to move from ${V}: ${de.join(", ")}.${Me.length?` From storage: ${Me.join(", ")}.`:""}`}function je(I,V){Wt(),M=I,he(V),dn(),Be(),c(v,I)}async function Qe(I){let V=v;if(Zi[V.id][I]?.rent){try{await O(V)}catch{return a("The rental tables did not load. Try again")}if(v!==V)return}je(I,I==="As designed"?D():Ae(I))}function F(){let I=S.pop();I&&(M=I[0],he(k(I[1])),dn(),gt(null))}let A=new Ms,$=new xe,ge=new On,le=new W,ve=new Un,Te=new He,oe=new Hi,ae=I=>{$.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),A.setFromCamera($,e)};function Se(I){ae(I);let V=null,re=1e9;for(let ee of v.items){if(n.level!==ee.p.level)continue;ee.g.updateMatrixWorld(),Te.copy(ee.g.matrixWorld).invert(),oe.copy(A.ray).applyMatrix4(Te);let se=ee.p;if(ge.min.set(-se.w/2-.04,0,-se.d/2-.04),ge.max.set(se.w/2+.04,se.h,se.d/2+.04),oe.intersectBox(ge,le)){let de=le.distanceTo(oe.origin);de<re&&(re=de,V=ee)}}return V}function G(I){let V=Se(I);return V?(V!==E&&gt(V),ve.set(new W(0,1,0),-V.z),A.ray.intersectPlane(ve,le)&&(T={it:V,ox:V.x-le.x,oy:V.y+le.z,G:$e(V),from:[M,C()],moved:!1}),!0):!1}function ce(I){if(!T||(ae(I),!A.ray.intersectPlane(ve,le)))return;let{it:V,G:re}=T,ee=le.x+T.ox,se=-le.z+T.oy,de=De(V,re),Me=(Ie,Ne)=>De(V,re,Ie,Ne)<=de,Oe=!1,be=Me(ee,se)?[ee,se]:ie(V,re,ee,se,de);(be[0]!==ee||be[1]!==se)&&(Oe=!0),Math.hypot(be[0]-V.x,be[1]-V.y)>.002&&(T.moved=!0,[V.x,V.y]=be,ne(V),H(V)&&(V.sh.visible=!0)),At(Oe)}function ie(I,V,re,ee,se){let de=I.x,Me=I.y,Oe=Math.max(1,Math.ceil(Math.hypot(re-de,ee-Me)/.04)),be=(re-de)/Oe,Ie=(ee-Me)/Oe;for(let Ne=0;Ne<Math.min(Oe,60);Ne++)if(De(I,V,de+be,Me+Ie)<=se)de+=be,Me+=Ie;else if(be&&De(I,V,de+be,Me)<=se)de+=be;else if(Ie&&De(I,V,de,Me+Ie)<=se)Me+=Ie;else break;return[de,Me]}function we(){if(!T)return;let I=T;T=null,I.moved?(S.push(I.from),cn(),pn()):At()}let me=(I,V,re={})=>{let ee=document.createElement("button");ee.textContent=I,ee.onclick=()=>{V(),ee.isConnected&&ee.blur()};for(let se in re)se==="class"?ee.className=re[se]:ee.setAttribute(se,re[se]);return ee},pe=(I,V,...re)=>{let ee=document.createElement(I);return V&&(ee.className=V),ee.append(...re),ee};function Be(){let I=Di("#arrange");if(!v||!n.arrange)return;let V=[];v.src.forEach((be,Ie)=>{be.level===n.level&&!V.some(Ne=>Ne.kind===be.kind)&&V.push({kind:be.kind,label:be.label,s:Ie})});let re=(qs.get("saved")||{})[w()]||{},ee=["As designed",...n.level==="main"?Object.keys(Zi[v.id]):[]],se=M.replace(" (edited)",""),de=[];if(E){let be=E.p,Ie=[pe("h3","",be.label),pe("p","",Object.assign(pe("span"),{id:"gapnote"})),pe("div","row",me("Turn left",()=>Z(15)),me("Turn right",()=>Z(-15)),me("Copy",()=>Ct(E.s,E,E.c)),me("Remove",Nt))];if(be.fab.length){let Ne=E.c||be.fab[0];Ie.push(pe("div","swatches",...Object.keys(ku).filter(qe=>v.meta.specs[qe]).map(qe=>{let ct=me("",()=>{Wt(),cn(),J(E,qe),dn(),Be()},{"aria-label":ku[qe],title:ku[qe],"aria-pressed":qe===Ne});return ct.style.setProperty("--c",kS[qe]),ct})))}de.push(pe("section","picked",...Ie))}else de.push(pe("section","picked",pe("h3","","Move the furniture"),pe("p","","Drag any piece. Drag empty space to look around.")));let Me=Zi[v.id][se]?.note;de.push(pe("section","",pe("h3","","Layouts"),pe("div","row",...ee.map(be=>me(be,()=>Qe(be),{"aria-pressed":M===be})),...Object.keys(re).map(be=>me(be,()=>je(be,k(re[be])),{"aria-pressed":M===be}))),...Me?[pe("p","",Me)]:[],...Kt(se)?[pe("p","",Kt(se))]:[],pe("div","row",me("Undo",F,S.length?{}:{disabled:""}),me("Save layout",lt,z()?{disabled:""}:{}),me("Copy link",ye),...re[se]?[me("Delete saved",()=>{let be=qs.get("saved");delete be[w()][se],qs.set("saved",be),M===se&&(M+=" (edited)"),a("Saved layout deleted"),Be()})]:[]))),de.push(pe("section","",pe("h3","","Add a piece"),pe("div","row",...V.map(be=>me(be.label,()=>{let Ie=v.src.findIndex((Ne,qe)=>Ne.kind===be.kind&&!v.items.some(ct=>ct.s===qe));Ct(Ie>=0?Ie:be.s,n.spot())})))));let Oe=I.scrollTop;Di("#arrange .in").replaceChildren(...de),I.scrollTop=Oe,At()}function lt(){let I=Di("#save"),V=Di("#savename");V.value=M.replace(" (edited)","").replace(/^As designed$/,"")||"My layout",Zi[v.id][V.value]&&(V.value="My "+V.value.toLowerCase()),I.showModal(),V.select()}Di("#save form").addEventListener("submit",I=>{I.preventDefault();let V=Di("#savename").value.trim().slice(0,40);if(!V)return;if(V==="As designed"||Zi[v.id][V]){Di("#saveerr").textContent="That name is taken by a built-in layout. Try another.";return}Di("#saveerr").textContent="";let re=qs.get("saved")||{};(re[w()]??={})[V]=C();let ee=qs.set("saved",re);Di("#save").close(),ee&&(M=V,dn()),a(ee?"Layout saved in this browser":"This browser blocked saving. Use Copy link instead"),Be()});async function ye(){let I=new URL(location.href);I.search=`?room=${n.place}&view=overview`,I.hash="layout="+btoa(JSON.stringify([w(),M.replace(" (edited)",""),C()].map(V=>typeof V=="string"?encodeURIComponent(V):V))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");try{await navigator.clipboard.writeText(I.href),a("Link copied")}catch{prompt("Copy this link",I.href)}}function Je(I,V){let re=v,ee=()=>{let se=v,de=M;v=re,M=I,he(k(V)),se!==re&&(re.lname=I,v=se,M=de)};Array.isArray(V)&&V.some(se=>se?.[0]>=re.src.length)?O(re).then(ee).catch(()=>console.warn("The rental tables did not load")):ee()}function ot(){try{let V=location.hash.match(/layout=([\w-]+)/);if(V){let[re,ee,se]=JSON.parse(atob(V[1].replace(/-/g,"+").replace(/_/g,"/")));if(re===w()){Je(decodeURIComponent(ee),se);return}}}catch{console.warn("The layout link could not be read")}let I=qs.get("now")?.[w()];I&&Je(I.name==="Dance floor"?"Dance party":I.name,I.set)}return{choose:Qe,events:I=>Zi[I]||{},get name(){return M},attach:L,restore:ot,refresh(I){let V=v;p=V,v=I,_e(),v=V,p=null},enter(I){v!==I&&(gt(null),v&&(v.lname=M),v=I,S=[],M=I.lname||"As designed")},leave(){v&&(v.lname=M)},open(){gt(null),Be()},close(){gt(null)},panel:Be,down:G,move:ce,up:we,draw:hi,turn:Z,nudge:Gn,remove:Nt,undo:F,deselect:()=>E?(gt(null),!0):!1,get dragging(){return!!T},get selected(){return E},pristine:z,items:()=>v.items,blocked:I=>De(I,$e(I)),load:Qe,ideas:()=>Object.keys(Zi[v.id]),moves:Kt,select:gt,add:Ct}}var Bt=(i=0,e=0,t=0)=>new W(i,e,t),vi=Math.PI,Rs=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Cn=(i,e,t)=>{let n=Rs((t-i)/(e-i));return n*n*(3-2*n)},Nr=[["hips",null],["spine","hips"],["chest","spine"],["neck","chest"],["head","neck"],...["R","L"].flatMap(i=>[["clav"+i,"chest"],["arm"+i,"clav"+i],["fore"+i,"arm"+i],["hand"+i,"fore"+i],["thigh"+i,"hips"],["shin"+i,"thigh"+i],["foot"+i,"shin"+i]])],Jn=Object.fromEntries(Nr.map(([i],e)=>[i,e])),yd=[["R",1],["L",-1]],DA=Bt(1),zS=Bt(0,1),HS=Bt(0,0,1),Ug=Bt(),VS=(i,e)=>{let t=(n,s,r)=>Ug.copy(i).sub(n).addScaledVector(s,-Rs(Ug.dot(s),0,r)).length();return Math.min(t(e.a,e.u,e.e.distanceTo(e.a)),t(e.e,e.v,.46))};function GS(i,e){let t=i.attributes.position,n=t.count,s=new Uint8Array(n*4),r=new Float32Array(n*4),o=e.J,a=e.s,l=Bt(),c=Bt(),u=yd.map(([d])=>{let m=Bt(...o["arm"+d]),b=Bt(...o["fore"+d]),p=Bt(...o["hand"+d]);return{k:d,a:m,e:b,w:p,u:b.clone().sub(m).normalize(),v:p.clone().sub(b).normalize()}}),f=o.hips[2];for(let d of u)d.m=d.u.clone().add(d.v).normalize();let h=new Float32Array(Nr.length);for(let d=0;d<n;d++){l.fromBufferAttribute(t,d),h.fill(0);let m=1;for(let p of u){c.copy(l).sub(p.a);let _=c.dot(p.u);if(_<-.06)continue;let v=c.addScaledVector(p.u,-_).length(),E=Cn(-.035*a,.055*a,_)*(_>.22*a?Cn(.2*a,.15*a,VS(l,p)):Cn(.125*a,.085*a,v));if(E<=0)continue;let S=Cn(-.045,.045,c.copy(l).sub(p.e).dot(p.m)),T=Cn(-.022,.014,c.copy(l).sub(p.w).dot(p.v));h[Jn["arm"+p.k]]=E*(1-S),h[Jn["fore"+p.k]]=E*S*(1-T),h[Jn["hand"+p.k]]=E*S*T,m=1-E;break}if(m>0){let p=(l.z-f)/a,_=p+.95*Rs(l.y/a-.02,0,.1),v=Cn(.6,.665,_),E=Cn(.565,.505,p);if(p>.44){let S=l.x>0?"R":"L",T=E*Cn(.06,.15,Math.abs(l.x)/a)*.7;h[Jn.head]+=m*v*(1-E),h[Jn.neck]+=m*(1-v)*(1-E),h[Jn["clav"+S]]+=m*T,h[Jn.chest]+=m*(E-T)}else if(p>.02){let S=Cn(.2,.36,p),T=Cn(.17,.05,p);h[Jn.chest]+=m*S,h[Jn.hips]+=m*T,h[Jn.spine]+=m*Math.max(0,1-S-T)}else{let S=Cn(.02,-.13,p),T=e.skirt&&p>-.44?Cn(-.075*a,.075*a,l.x):Cn(-.02*a,.02*a,l.x);h[Jn.hips]+=m*(1-S);for(let[M,x]of[["R",T],["L",1-T]]){let y=Cn(.055,-.055,l.z-o["shin"+M][2]),L=Cn(.035,-.015,l.z-o["foot"+M][2]-(e.pump?.01:0)),P=m*S*x;h[Jn["thigh"+M]]+=P*(1-y),h[Jn["shin"+M]]+=P*y*(1-L),h[Jn["foot"+M]]+=P*y*L}}}let b=0;for(let p=0;p<4;p++){let _=0;for(let v=1;v<h.length;v++)h[v]>h[_]&&(_=v);s[d*4+p]=_,r[d*4+p]=h[_],b+=h[_],h[_]=0}for(let p=0;p<4;p++)r[d*4+p]/=b||1}i.setAttribute("skinIndex",new bt(s,4)),i.setAttribute("skinWeight",new bt(r,4))}function WS(i){let e=i.count,t=i.array,n=new Float32Array(e);for(let r=0;r<e;r++)n[r]=Math.max(t[r*3],t[r*3+1],t[r*3+2]);let s=Float32Array.from(n).sort()[Math.floor(e*.4)]*1.4;for(let r=0;r<e;r++)if(n[r]>s){let o=s*(1+.16*Math.log(n[r]/s))/n[r];for(let a=0;a<3;a++)t[r*3+a]*=o}for(let r=0;r<e;r++){let o=t[r*3];t[r*3+1]=Math.min(t[r*3+1],o*.45)}}function XS(i){let e={};for(let[t,n]of Nr){let s=e[t]=new Vi;s.name=t,s.position.set(...i.J[t]),n&&(s.position.sub(Bt(...i.J[n])),e[n].add(s))}return{B:e,sk:new ds(Nr.map(([t])=>e[t]),Nr.map(([t])=>new He().makeTranslation(-i.J[t][0],-i.J[t][1],-i.J[t][2])))}}var As={x:0,y:0,z:-.02,yaw:0,roll:0,lean:0,cy:0,cr:0,cl:0,hy:0,hn:0,ht:0,rx:.24,ry:.06,rz:-.06,lx:-.24,ly:.06,lz:-.06,rf:0,lf:0,ax:.11,ay:.02,az:0,at:.16,bx:-.11,by:-.02,bz:0,bt:.16},yi=(i,e=0)=>Math.sin((i+e)*vi),Ys=i=>Math.abs(Math.sin(i*vi)),pl=i=>{let e=Rs(i);return e*e*(3-2*e)},ml={step(i,e){let t=(i%4+4)%4,n=.2*e,s=t<1?pl(t*1.25):t<3?t<2?1:1-pl((t-2)*1.25):0,r=t<1?0:t<2?pl((t-1)*1.25):t<3?1:1-pl((t-3)*1.25),o=l=>.055*Math.sin(vi*Rs(l%1*1.25)),a=yi(i/2);return{x:n*(s+r)/2-n/2,z:-.045-.035*Ys(i+.5),yaw:.1*a,roll:.07*yi(i),cy:-.22*a,cr:-.05*yi(i),hn:-.05+.06*Ys(i),hy:.12*a,ax:.1+n*s-n/2,bx:-.1+n*r-n/2,az:t<1||t>=2&&t<3?o(t):0,bz:t>=1&&t<2||t>=3?o(t):0,rx:.25,ry:.25+.1*a,rz:.2+.07*Ys(i),lx:-.25,ly:.25-.1*a,lz:.2+.07*Ys(i+.5),rf:1,lf:1}},pump(i,e){let t=yi(i/2),n=Math.floor(i/8)%2,s=Ys(i),r=n?.3:.74+.1*s,o=n?.74+.1*s:.24;return{x:.05*t*e,z:-.05-.055*s*e,roll:.06*t,yaw:.12*yi(i/2,.5),cy:-.12*t,cl:.06+.04*s,hn:.1*s-.06,ax:.15,bx:-.15,ay:.05,by:-.05,rx:n?.25:.2,ry:n?.26:.12,rz:r,lx:n?-.2:-.25,ly:n?.12:.26,lz:o,rf:1,lf:1}},twist(i,e){let t=yi(i),n=yi(i,.5);return{z:-.085-.02*Math.abs(n),yaw:.42*t*e,cy:-.62*t*e,roll:.05*n,lean:.05,hn:.02,ax:.12,bx:-.12,at:.16-.42*t*e,bt:.16+.42*t*e,rx:.3,ry:.2-.13*t,rz:.16+.05*n,lx:-.3,ly:.2+.13*t,lz:.16-.05*n,rf:1,lf:1}},high(i,e){let t=yi(i/2),n=Ys(i);return{x:.09*t*e,z:-.03-.045*n,roll:.09*t*e,cr:.07*t,hn:-.14,ht:.06*t,ax:.13,bx:-.13,az:.03*Math.max(0,-t),bz:.03*Math.max(0,t),rx:.24+.13*t,ry:.1,rz:.86+.05*n,lx:-.24+.13*t,ly:.1,lz:.86+.05*n,rf:1,lf:1}},sway(i,e){let t=yi(i/2),n=yi(i/2,.5);return{x:.065*t*e,y:.02*n,z:-.045-.02*Math.abs(t),roll:.13*t*e,yaw:.12*n,cr:-.12*t,cy:-.1*n,ht:.07*t,hn:.02,ax:.11,bx:-.12,az:.02*Math.max(0,-t),bz:.02*Math.max(0,t),rx:.3+.05*n,ry:.2+.06*t,rz:.3+.13*n,lx:-.3+.05*n,ly:.2-.06*t,lz:.3-.13*n,rf:1,lf:1}},lead(i){let e=yi(i/4);return{x:.06*e,z:-.03-.012*Ys(i/2),roll:.05*e,cr:-.03*e,hn:.08,ax:.12,bx:-.12,az:.02*Math.max(0,-e),bz:.02*Math.max(0,e),rx:.15,ry:.3,rz:.16,lx:-.15,ly:.3,lz:.16,rf:1,lf:1}},follow(i){let e=yi(i/4);return{x:-.06*e,z:-.03-.012*Ys(i/2),roll:-.05*e,cr:.03*e,hn:-.02,ht:.1,ax:.09,bx:-.09,az:.02*Math.max(0,e),bz:.02*Math.max(0,-e),rx:.13,ry:.3,rz:.5,lx:-.13,ly:.3,lz:.5,rf:1,lf:1}},mingle(i,e){let t=Math.sin(i*.55),n=Math.sin(i*.31+1),s=Cn(.93,.985,Math.sin(i*.37+e*5)),r=Math.max(0,Math.sin(i*.8+e*3))*Math.max(0,n);return{x:.025*t,z:-.012,roll:.035*t,yaw:.05*n,cy:.08*n,cr:-.03*t,hy:.3*Math.sin(i*.43+e),hn:.03-.16*s,ax:.11,bx:-.11,ay:.05,by:-.03,rx:.15-.1*s,ry:.29-.07*s,rz:.27+.29*s,lx:-.25,ly:.05+.22*r,lz:-.07+.3*r,rf:1,lf:r}}};ml.toe=ml.step;function qS(i,e,t,n){let s=Math.max(0,Math.sin(i*.5+e*7))**3*(t.quiet?.3:1),r=Math.sin(i*.33+e*3),o=t.table;return{...As,seat:t.z,y:0,lean:0,cl:o?.1+.03*r:-.04+.02*r,cy:.06*r,hy:t.watch?.1*r:.42*Math.sin(i*.41+e*5),hn:o?.06:0,ht:.04*r,ax:.1,bx:-.1,ay:.4,by:.37,az:t.feet||0,bz:t.feet||0,at:.12,bt:.12,rx:.13+.06*s,ry:o?.43:.27+.06*s,rz:(o?.235:.155)+.17*s,lx:-.13,ly:o?.42:.25,lz:o?.235:.155,rf:1,lf:1,knee:1}}var Ho=new Ot,UA=new Ot,YS=new Ot,$n=Bt(),Og=Bt(),KS=Bt(),Fg=Bt(),_d=new ni,zu=(i,e,t,n)=>(Fg.copy(i).applyQuaternion(t),n.setFromUnitVectors(Fg,e).multiply(t));function Bg(i,e,t,n,s,r){$n.copy(e).sub(i);let o=$n.length(),a=(t+n)*.998;o>a&&(e.copy(i).addScaledVector($n,a/o),o=a),$n.normalize();let l=Rs((t*t+o*o-n*n)/(2*t*o),-1,1);return Og.copy(s).addScaledVector($n,-s.dot($n)).normalize(),r.copy(i).addScaledVector($n,t*l).addScaledVector(Og,t*Math.sqrt(1-l*l))}function ZS(i,e){let{f:t,B:n,R:s}=i,r=t.s,o=s.J,a=i.Q,l=(h,d,m,b,p)=>{a[h].setFromEuler(_d.set(-b,m,d,"ZYX")),p&&a[h].premultiply(a[p])},c=(h,d)=>{n[h].quaternion.copy(YS.copy(a[d]).invert().multiply(a[h]))},u=e.seat?e.seat+.085*r:o.hips.z+e.z*r;if(i.at.set(e.x*r,e.y*r,u),l("hips",e.yaw,e.roll,e.lean),l("spine",e.cy*.4,e.cr*.4,e.cl*.5,"hips"),l("chest",e.cy*.6,e.cr*.6,e.cl*.5,"spine"),Ho.setFromEuler(_d.set(-e.cl*.5-e.lean*.5,-(e.roll+e.cr)*.6,-(e.yaw+e.cy)*.75,"ZYX")),l("neck",e.hy*.35,e.ht*.4,e.hn*.4,"chest"),a.neck.multiply(Ho),l("head",e.hy*.65,e.ht*.6,e.hn*.6,"neck"),!e.seat)for(let h=0;h<2;h++)for(let[d,m]of yd){let b=d==="R";$n.copy(s.off["thigh"+d]).applyQuaternion(a.hips).add(i.at);let p=(b?e.ax:e.bx)*r-$n.x,_=(b?e.ay:e.by)*r-$n.y,v=(s.len["thigh"+d]+s.len["shin"+d])*.996,E=Math.sqrt(Math.max(.01,v*v-p*p-_*_))+o["foot"+d].z+(b?e.az:e.bz)*r;$n.z>E&&(i.at.z-=$n.z-E)}n.hips.position.copy(i.at),n.hips.quaternion.copy(a.hips),c("spine","hips"),c("chest","spine"),c("neck","chest"),c("head","neck");let f=i.p.chest.copy(s.off.spine).applyQuaternion(a.hips).add(i.at).add($n.copy(s.off.chest).applyQuaternion(a.spine));for(let[h,d]of yd){let m=h==="R",b=KS.set(m?e.rx:e.lx,m?e.ry:e.ly,m?e.rz:e.lz).multiplyScalar(r);e.seat||b.applyAxisAngle(HS,(e.yaw+e.cy)*.6),b.x+=i.at.x,b.y+=i.at.y,b.z+=u;let p=Rs((b.z-u-.45*r)/(.45*r));Ho.setFromAxisAngle(zS,-d*.42*p),a["clav"+h].copy(a.chest).multiply(Ho);let _=$n.copy(s.off["arm"+h]).applyQuaternion(a["clav"+h]).add(i.s1.copy(s.off["clav"+h]).applyQuaternion(a.chest)).add(f),v=i.p["a"+h].copy(_),E=i.p.e,S=i.p.w.copy(b),T=p;i.pole.set(d*(.55+.5*T),-.55+.55*T,-.8+.2*T).applyQuaternion(a.chest),Bg(v,S,s.len["arm"+h],s.len["fore"+h],i.pole,E),zu(s.dir["arm"+h],i.d.copy(E).sub(v).normalize(),a["clav"+h],a["arm"+h]),zu(s.dir["fore"+h],i.d.copy(S).sub(E).normalize(),a["arm"+h],a["fore"+h]);let M=m?e.rf:e.lf;M&&(Ho.setFromAxisAngle(s.dir["fore"+h],-d*M*(.9-1.1*p)),a["fore"+h].multiply(Ho)),a["hand"+h].copy(a["fore"+h]),c("clav"+h,"chest"),c("arm"+h,"clav"+h),c("fore"+h,"arm"+h),c("hand"+h,"fore"+h);let x=v.copy(s.off["thigh"+h]).applyQuaternion(a.hips).add(i.at),y=S.set((m?e.ax:e.bx)*r,(m?e.ay:e.by)*r,o["foot"+h].z+(m?e.az:e.bz)*r);e.seat&&(y.x+=i.at.x,y.y+=i.at.y),i.pole.set(d*(t.sex==="f"?.06:.16),1,e.seat?.6:0),e.seat||i.pole.applyQuaternion(a.hips),Bg(x,y,s.len["thigh"+h],s.len["shin"+h],i.pole,E),zu(s.dir["thigh"+h],i.d.copy(E).sub(x).normalize(),a.hips,a["thigh"+h]),zu(s.dir["shin"+h],i.d.copy(y).sub(E).normalize(),a["thigh"+h],a["shin"+h]);let L=m?e.az:e.bz;a["foot"+h].setFromEuler(_d.set(e.seat?0:-Rs(L*5,0,.5),0,-d*((m?e.at:e.bt)-.16),"ZYX")),c("thigh"+h,"hips"),c("shin"+h,"thigh"+h),c("foot"+h,"shin"+h)}}var JS=[[-3.9,1.9,"step"],[-3.75,.75,"pump"],[-3.95,-.55,"high"],[-3.7,-1.75,"step"],[-2.75,2.5,"sway"],[-2.7,-2.6,"twist"],[-1.75,1.85,"pump"],[-1.55,-1.75,"sway"],[-2.6,.15,"twist"],[-1.3,.55,"step"]],$S=[[-2.75,1.3,40],[-2.5,-1.15,115],[-.95,-.6,80]],jS=[[-3.4,1.3,3],[-1.4,-1.2,3],[-1.4,1.2,3],[-3.4,-1.3,2],[4.35,.7,2,.46],[4.5,-.95,3,.5]];function kg({gl:i,sure:e,material:t,music:n}){let s=null,r=null,o=null,a=null,l=[],c=0,u=matchMedia("(prefers-reduced-motion:reduce)").matches,f=()=>{let T=new Uint8Array(16384);for(let x=0;x<64;x++)for(let y=0;y<64;y++){let L=Math.hypot(y-31.5,x-31.5)/32;T[(x*64+y)*4+3]=L<1?185*(1-L)**1.4:0}let M=new ii(T,64,64);return M.minFilter=M.magFilter=Yt,M.needsUpdate=!0,new jt({color:0,map:M,transparent:!0,depthWrite:!1})};async function h(S,T,M){let[x,y]=await Promise.all([b(),e(()=>i.loadAsync(yn("hall_party.glb")))]);y.scene.updateMatrixWorld(!0);let L={...S.meta,vrange:x.vrange,specs:{...S.meta.specs,...x.specs,people_all:{color:[1,1,1],rough:.5}}},P=await t("people_all","V",L,S.env,"hall",S);M(P,"hall");let D=f(),O=new ri(1,1);o=S;let H=new Ba([[0,0],[.034,0],[.034,.003],[.004,.01],[.0036,.1],[.014,.108],[.042,.126],[.05,.15]].map(C=>new xe(...C)),14).rotateX(vi/2),w=new jt({color:9067044,transparent:!0,opacity:.42,side:en,depthWrite:!1});r=[];for(let C of x.people){let k=y.scene.children.find(Ee=>Ee.name==="party_who_"+C.id);if(!k)continue;let z=[];k.traverse(Ee=>{if(!Ee.isMesh)return;let $e=Ee.geometry;for(let De of["position","normal"]){let gt=$e.attributes[De],Lt=new Float32Array(gt.count*3);for(let At=0;At<gt.count;At++)Lt[At*3]=gt.getX(At),Lt[At*3+1]=-gt.getZ(At),Lt[At*3+2]=gt.getY(At);$e.setAttribute(De,new bt(Lt,3))}z.push([$e,x.specs[Ee.material.name.replace(/\.\d+$/,"")]||{color:[.3,.2,.2],rough:.6}])});let q=T(z,x);WS(q.attributes.color),GS(q,C);let{B,sk:N}=XS(C),U=new fs(q,P),X=new It,J=new vt(O,D),Y=new vt(H,w);U.add(B.hips),U.bind(N,new He),U.boundingSphere=new _n(Bt(0,0,.95),1.35),J.scale.set(.95,.8,1),J.position.z=.012,J.renderOrder=1,Y.renderOrder=2;let ne={},he={},fe={},ue={},Xe={armR:"foreR",foreR:"handR",armL:"foreL",foreL:"handL",thighR:"shinR",shinR:"footR",thighL:"shinL",shinL:"footL"};for(let[Ee,$e]of Nr)ne[Ee]=Bt(...C.J[Ee]),he[Ee]=ne[Ee].clone(),$e&&he[Ee].sub(Bt(...C.J[$e]));for(let Ee in Xe)ue[Ee]=ne[Xe[Ee]].clone().sub(ne[Ee]),fe[Ee]=ue[Ee].length(),ue[Ee].normalize();let xt=ue.foreR.clone().multiplyScalar(.085*C.s);Y.position.copy(xt).add(Bt(-.035,0,-.06)),B.handR.add(Y),X.add(U,J),X.visible=!1;let _e=new It;_e.rotation.x=-vi/2,_e.add(X),S.group.add(_e),r.push({f:C,B,mesh:U,body:X,flat:J,glass:Y,R:{J:ne,off:he,len:fe,dir:ue},Q:Object.fromEntries(Nr.map(([Ee])=>[Ee,new Ot])),at:Bt(),p:{chest:Bt(),e:Bt(),w:Bt(),aR:Bt(),aL:Bt()},s1:Bt(),d:Bt(),pole:Bt(),k:r.length,dx:0,dy:0,now:{...As},seen:!1})}return r}async function d(S,T){let[M,x]=await Promise.all([b(),e(()=>i.loadAsync(yn("hall_rentals.glb")))]),y={...S.meta,vrange:M.vrange,specs:{...M.specs,...S.meta.specs}},L={},P=M.pieces.map(D=>({...D,meshes:[]}));x.scene.updateMatrixWorld(!0);for(let D of P){let O=x.scene.children.find(w=>w.name==="rental_"+D.kind),H=[];O?.traverse(w=>w.isMesh&&H.push(w));for(let w of H){let C=w.material.name.replace(/\.\d+$/,"");T(w.geometry,M),w.material=await(L[C]??=t(C,"V",y,S.env,"hall",S)),w.userData.V=!0,D.meshes.push(w)}}return P}let m=null,b=()=>m??=e(async()=>{let S=await fetch("./assets/hall_party.json");if(!S.ok)throw new Error(S.status);return S.json()}).catch(S=>{throw m=null,S}),p=(S,T,M)=>{let x=S.nav.main,y=Math.floor((T-x.x0)/x.cell),L=Math.floor((M-x.y0)/x.cell);return y>=0&&L>=0&&y<x.nx&&L<x.ny&&!x.b[y*x.ny+L]};function _(S,T,M){if(S.id!=="hall"||(a=T,!r))return;for(let w of r)w.body.visible=!1,w.go=null;if(l=[],!T||!M)return;let x=(w,C)=>S.nav.main.z+(()=>{let k=S.nav.main,z=Math.floor((w-k.x0)/k.cell),q=Math.floor((C-k.y0)/k.cell);return(k.h[z*k.ny+q]||0)*.005})(),y=[...r],L=()=>y.findIndex(w=>w.f.sex==="m"),P=()=>y.findIndex(w=>w.f.sex==="f"),D=(w,C)=>{let k=y.splice(w,1)[0];k&&(k.go={...C,z:x(C.x,C.y)},k.body.visible=!0,l.push(k))},O=Xs?11:16;if(T==="dance"){for(let[w,C,k]of $S){if(l.length+2>O||!p(S,w,C))continue;let z=k*vi/180,q=.235;D(L(),{x:w-Math.sin(z)*-q,y:C-Math.cos(z)*q,h:z,move:"lead",pair:[w,C]}),D(P(),{x:w+Math.sin(z)*-q,y:C+Math.cos(z)*q,h:z+vi,move:"follow",pair:[w,C]})}for(let[w,C,k]of JS)if(l.length<O&&p(S,w,C)){let z=l.length%3?Math.atan2(-(-2.5-w),0-C):vi/2;D(0,{x:w,y:C,h:z+(l.length*37%11-5)*.07,move:k})}}if(T==="mingle")for(let[w,C,k,z=.66]of jS)for(let q=0;q<k&&l.length<O;q++){let B=q/k*2*vi+w+C,N=w+z*Math.cos(B),U=C+z*Math.sin(B);p(S,N,U)&&D(0,{x:N,y:U,h:B+vi/2,move:"mingle",glass:!0})}let H=(w,C)=>{let k=S.items.filter(q=>q.p.kind===w&&!(w==="stool"&&S.people?.some(B=>B.here&&B.kind==="stool"&&B.seat===q.s&&!q.copy))),z=Math.max(1,k.length/(O-l.length));for(let q=0;q<k.length&&l.length<O;q+=z){let B=k[Math.floor(q)];D(0,{x:B.x+Math.sin(B.r)*-.02,y:B.y+Math.cos(B.r)*.02,h:C.face?C.face(B):B.r,sit:C})}};T==="dine"&&H("echair",{z:.482,table:!0}),T==="watch"&&H("echair",{z:.482,watch:!0,quiet:!0}),T==="show"&&H("stool",{z:.782,feet:.235,watch:!0,quiet:!0,face:()=>vi/2})}let v=(S,T,M)=>{let x={};for(let y in As)x[y]=(S[y]??As[y])+((T[y]??As[y])-(S[y]??As[y]))*M;return x};function E(S,T){if(!l.length)return;(!u||n.on)&&(c+=S);let M=n.on?n.beat():c*112/60;for(let x of l){let y=x.go,L=x.k*.618%1,P,D=y.h,O=y.x,H=y.y;if(y.sit)P=qS(c+L*40,L,y.sit,x.f.s);else if(y.move==="mingle")P={...As,...ml.mingle(c+L*40,L)};else if(y.pair){P={...As,...ml[y.move](M)};let z=M*.055+L*0,q=O-y.pair[0],B=H-y.pair[1];D+=z,O=y.pair[0]+q*Math.cos(z)-B*Math.sin(z),H=y.pair[1]+q*Math.sin(z)+B*Math.cos(z)}else{let z=["step","pump","sway","twist","high"],q=z.indexOf(y.move),B=M+x.k%4*.03,N=Math.floor((B+x.k*5)/16),U=Rs((B+x.k*5-N*16)/1.5),X=J=>({...As,...ml[z[((q+J*(1+x.k%3))%5+5)%5]](B,.8+.4*L)});P=U<1?v(X(N-1),X(N),pl(U)):X(N),D+=.35*Math.sin(M*vi/16+x.k)}let w=0,C=0;if(T&&!y.sit){let z=O-T[0],q=H-T[1],B=Math.hypot(z,q)||.01,N=Math.max(0,.85-B);w=z/B*N,C=q/B*N}let k=1-Math.exp(-S*5);x.dx+=(w-x.dx)*k,x.dy+=(C-x.dy)*k,x.body.position.set(O+x.dx,H+x.dy,y.z),x.body.rotation.z=D,x.flat.visible=!y.sit,x.glass.visible=!!y.glass,ZS(x,P),x.flat.position.x=x.at.x,x.flat.position.y=x.at.y,y.glass&&x.glass.quaternion.copy(x.Q.handR).invert()}}return{facts:b,rentals:d,bring:(...S)=>s??=h(...S).catch(T=>{throw s=null,T}),settle:_,tick:E,get on(){return l.length>0},get kind(){return a},get list(){return l},bodies:()=>l.map(S=>S.mesh)}}var In=(i=0,e=0,t=0)=>new W(i,e,t),_l=Math.PI,Gu=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),sn=(i,e,t)=>{let n=Gu((t-i)/(e-i));return n*n*(3-2*n)},Vo=i=>Math.sin(i*_l),vd=i=>Math.abs(Math.sin(i*_l)),gl=[["R",1],["L",-1]],xl=["hips","chest","neck","head","jaw",...["R","L"].flatMap(i=>["arm","fore","hand","thigh","shin","foot"].map(e=>e+i))],Pn=Object.fromEntries(xl.map((i,e)=>[i,e])),QS=/^(hair|eye|iris|lip)/,e1=/^(guitar|chrome|guard|maple|rosewood|strap|gear)/,t1=/^(denim|trouser)/,n1=/^(shoe|sole)/;function i1(i,e,t,n){let s=i.attributes.position,r=i.attributes.normal,o=s.count,a=new Uint8Array(o*4),l=new Float32Array(o*4),c=new Float32Array(xl.length),u=Object.fromEntries(Object.entries(t.J).map(([w,C])=>[w,In(...C)])),f=t.s,h=In(),d=In(),m=Math.cos(t.turn),b=Math.sin(t.turn),p=(w,C)=>{let k=C.clone().sub(w),z=k.length();return k.normalize(),q=>d.copy(q).sub(w).addScaledVector(k,-Gu(d.dot(k),0,z)).length()},_=(w,C)=>C.clone().sub(w).normalize(),v=gl.map(([w])=>{let C=u["arm"+w],k=u["fore"+w],z=u["hand"+w],q=u["tip"+w],B=u["thigh"+w],N=u["shin"+w],U=u["foot"+w];return{k:w,S:C,E:k,H:z,A:B,K:N,u:_(C,k),v:_(k,z),a:_(B,N),m:_(C,k).add(_(k,z)).normalize(),km:_(B,N).add(_(N,U)).normalize(),up:p(C,k),fo:p(k,z),ha:p(z,q),th:p(B,N),sh:p(N,U),F:U}}),E=p(u.neck,u.head),[S,T,M]=t.face,x=()=>{let w=h.x-S[0],C=h.y-S[1],k=h.z-S[2],z=(w*T[0][1]+C*T[1][1]+k*T[2][1])/M,q=(w*T[0][2]+C*T[1][2]+k*T[2][2])/M;return sn(-.05,-.062,q)*sn(.01,.05,z)*sn(-.15,-.118,q)},y=(w,C)=>w(v[0])<w(v[1])?v[0]:v[1],L=w=>{let C=sn(0,.3,(h.z-u.hips.z)/f);c[Pn.chest]+=w*C,c[Pn.hips]+=w*(1-C)},P=w=>{let C=sn(u.neck.z-.01,u.head.z+.01,h.z),k=sn(u.neck.z-.075,u.neck.z+.005,h.z),z=n==="singer"?x():0;c[Pn.head]+=w*C*(1-z),c[Pn.jaw]+=w*C*z,c[Pn.neck]+=w*(1-C)*k,c[Pn.chest]+=w*(1-C)*(1-k)},D=(w,C)=>{let k=sn(-.035,.035,d.copy(h).sub(w.E).dot(w.m)),z=w.fo(h),q=w.ha(h),B=Math.max(sn(-.012,.012,z-q),sn(.004,.03,d.copy(h).sub(w.H).dot(w.v)))*(q<.13?1:0);c[Pn["arm"+w.k]]+=C*(1-k)*(1-B),c[Pn["fore"+w.k]]+=C*k*(1-B),c[Pn["hand"+w.k]]+=C*B},O=0,H=e[0][1];for(let w=0;w<o;w++){for(;w>=H;)H+=e[++O][1];let C=e[O][0];c.fill(0);let k=s.getX(w)-t.x,z=-s.getZ(w)-t.y;if(h.set(k*m+z*b,-k*b+z*m,s.getY(w)-t.z),s.setXYZ(w,h.x,h.y,h.z),k=r.getX(w),z=-r.getZ(w),r.setXYZ(w,k*m+z*b,-k*b+z*m,r.getY(w)),QS.test(C)||n==="keys"&&/^gear/.test(C))P(1);else if(/^stick/.test(C))c[Pn[h.x>.17?"handR":"handL"]]=1;else if(e1.test(C))c[Pn.chest]=1;else if(n1.test(C))c[Pn["foot"+y(B=>B.F.distanceTo(h)).k]]=1;else if(t1.test(C)){let B=y(ne=>Math.min(ne.th(h),ne.sh(h))),N=d.copy(h).sub(B.A).dot(B.a),U=sn(-.05,.1,N),X=sn(-.05,.05,d.copy(h).sub(B.K).dot(B.km)),J=B===v[0]?v[1]:v[0],Y=.5*sn(.03,0,Math.abs(Math.min(B.th(h),B.sh(h))-Math.min(J.th(h),J.sh(h))))*(1-X);c[Pn.hips]+=1-U,c[Pn["thigh"+B.k]]+=U*(1-X)*(1-Y),c[Pn["thigh"+J.k]]+=U*(1-X)*Y,c[Pn["shin"+B.k]]+=U*X}else if(/^skin/.test(C)){let B=y(N=>Math.min(N.up(h),N.fo(h),N.ha(h)));Math.min(B.up(h),B.fo(h),B.ha(h))<E(h)&&h.distanceTo(u.head)>.15*f?D(B,1):P(1)}else{let B=1,N=y(ne=>Math.min(ne.up(h),ne.fo(h))),U=N.up(h),X=N.fo(h),J=d.copy(h).sub(N.S).dot(N.u),Y=C.startsWith("vest")?0:X<U?sn(.1,.066,X):sn(-.03,.07,J)*sn(.105,.07,U);Y>0&&(D(N,Y),B-=Y),L(B)}let q=0;for(let B=0;B<4;B++){let N=0;for(let U=1;U<c.length;U++)c[U]>c[N]&&(N=U);a[w*4+B]=N,l[w*4+B]=c[N],q+=c[N],c[N]=0}for(let B=0;B<4;B++)l[w*4+B]/=q||1}i.setAttribute("skinIndex",new bt(a,4)),i.setAttribute("skinWeight",new bt(l,4)),i.boundingSphere=new _n(In(0,.1,.95),1.4),i.boundingBox=null}var Xg=(i,e,t)=>{let n=t,s=t;i=(i%t+t)%t;for(let r of e)n=Math.min(n,(i-r+t)%t),s=Math.min(s,(r-i+t)%t||t);return[n,s]},Hu=(i,e,t)=>{let[n,s]=Xg(i,e,t);return n+s<=.8?Math.sin(_l*Gu(n/(n+s)))*.55:sn(0,.2,s)*(.28*sn(0,.15,n)+.72*sn(1,.35,s))},zg=(i,e,t,n=.35)=>{let s=Xg(i,e,t)[0];return s<n?(1-s/n)**2:0},Hg={lounge:{ride:[[0,1,1.64,2,3,3.64],4],snare:[[1,3],4],kick:[[0],4],bass:[[0],1],strum:[[0,1,1.64,3],4],right:[[0,2.64,3.64,5.64,7],8],left:[[0,5.64],8]},dance:{ride:[[0,.5],1],snare:[[1],2],kick:[[0],1],bass:[[0,.5],1],strum:[[0,.5],1],right:[[.5,1.75,2.5],4],left:[[0,2],4]}},s1=[0,.055,-.03,.025,.07,-.015,.04,-.04],Vu=(i,e,t=0)=>{let n=Math.floor(i/e),s=r=>s1[((r*3+t)%8+8)%8];return s(n)+(s(n+1)-s(n))*sn(e-.45,e-.05,i-n*e)},r1=new ni,FA=new Ot,BA=new Ot,bi=In(),Vg=In(),Gg=In(),Wg=(i,e,t,n)=>(Gg.copy(i).applyQuaternion(t),n.setFromUnitVectors(Gg,e).multiply(t)),Mi=(i,e,t,n,s)=>(i.setFromEuler(r1.set(e,t,n,"ZYX")),s?i.premultiply(s):i);function o1(i,e,t,n,s,r){bi.copy(e).sub(i);let o=bi.length(),a=(t+n)*.999;o>a&&(o=a),bi.normalize();let l=Gu((t*t+o*o-n*n)/(2*t*o),-1,1);return Vg.copy(s).addScaledVector(bi,-s.dot(bi)).normalize(),r.copy(i).addScaledVector(bi,t*l).addScaledVector(Vg,t*Math.sqrt(1-l*l))}var Md=class{constructor(e,t){this.who=e,this.f=t;let n=this.J=Object.fromEntries(Object.entries(t.J).map(([s,r])=>[s,In(...r)]));n.jaw=n.head.clone(),this.bones=xl.map(s=>{let r=new Vi;return r.position.copy(n[s]),r}),this.skeleton=new ds(this.bones,xl.map(s=>new He().makeTranslation(-n[s].x,-n[s].y,-n[s].z))),this.root=new It,this.root.rotation.x=-_l/2,this.body=new It,this.body.position.set(t.x,t.y,t.z),this.body.rotation.z=t.turn,this.body.add(...this.bones),this.root.add(this.body),this.B=Object.fromEntries(xl.map((s,r)=>[s,this.bones[r]])),this.off={},this.t=In(),this.p=In(),this.e=In(),this.R=[];for(let[s]of gl)for(let[r,o,a]of[["arm","fore","hand"],["thigh","shin","foot"]]){let l=n[r+s],c=n[o+s],u=n[a+s],f=u.clone().sub(l).normalize(),h=c.clone().sub(l);h.addScaledVector(f,-h.dot(f)),h.length()<.004&&h.set(0,r==="arm"?-1:1,0),this.R.push({k:s,a:r,b:o,c:a,l1:l.distanceTo(c),l2:c.distanceTo(u),d1:c.clone().sub(l).normalize(),d2:u.clone().sub(c).normalize(),pole:h.normalize()})}t.neckway&&(this.along=In(...t.neckway),this.across=In(...t.across))}add(e,t,n,s){i1(e,t,this.f,this.who);let r=new fs(e,n);r.renderOrder=s,r.bind(this.skeleton,new He),r.boundingSphere=e.boundingSphere,this.body.add(r)}play(e,t,n,s){let{B:r,J:o,who:a}=this,l=a==="drummer",c=(M,x,y)=>r[M].position.copy(o[M]).sub(o[y]).applyQuaternion(x).add(r[y].position),u=n?1.35:1,f=e+s*.02,h=Vo(f/2+s*.5)*u,d=Vo(f/8+s*.7),m={};r.hips.position.copy(o.hips),l||(r.hips.position.x+=.014*h,r.hips.position.z-=.012+.011*u*vd(f)),Mi(r.hips.quaternion,0,l?0:.022*h,l?0:.035*h),c("chest",r.hips.quaternion,"hips"),Mi(r.chest.quaternion,-.018*vd(f)*u-(a==="keys"?.035*d:0),-.026*h-(l?.02*h:0),-.045*h+(l?.05*d:0),r.hips.quaternion),c("neck",r.chest.quaternion,"chest");let b=(n?.085:.055)*(1-vd(f));Mi(r.neck.quaternion,-b*.5,.02*h,.05*d,r.chest.quaternion),c("head",r.neck.quaternion,"neck"),Mi(r.head.quaternion,-b,-.03*h+(a==="singer"?.05*d:0),(a==="singer"?.1:.13)*d*(l?1.4:1),r.neck.quaternion),r.jaw.position.copy(r.head.position);let p=a==="singer"?sn(.1,.3,Vo(e/6)+.55)*(.5+.5*Math.sin(e*5.1+2*Math.sin(e*1.3))):0;Mi(r.jaw.quaternion,a==="singer"?.1-.17*p:0,0,0,r.head.quaternion);let _={},v={R:r.handR.quaternion,L:r.handL.quaternion},E=(M,x)=>_[M].copy(o["hand"+M]).add(x||bi.set(0,0,0)).sub(o.chest).applyQuaternion(r.chest.quaternion).add(r.chest.position);_.R=this.tR??=In(),_.L=this.tL??=In();let S=0,T=0;if(a==="guitarist"){let M=n?Math.cos(2*_l*e)*.034:(Hu(e,...t.strum)-.25)*.055;E("R",bi.copy(this.across).multiplyScalar(M)),Mi(v.R,0,M*2.2,0,r.chest.quaternion),E("L",bi.copy(this.along).multiplyScalar(Vu(e,8))),Mi(v.L,.03*zg(e,...t.strum),0,0,r.chest.quaternion),T=1}else if(a==="bassist"){let M=zg(e,...t.bass,.3);E("R",bi.copy(this.across).multiplyScalar(.012*M-.004)),Mi(v.R,.1*M,0,.05*M,r.chest.quaternion),E("L",bi.copy(this.along).multiplyScalar(Vu(e,2,1)*.9)),Mi(v.L,0,0,0,r.chest.quaternion),T=1}else if(a==="keys")for(let[M,x]of gl){let y=M==="R"?t.right:t.left,L=Hu(e,...y);_[M].copy(o["hand"+M]),_[M].x+=M==="R"?Vu(e,n?4:2,2)*1.5+.03:Vu(e,8,5)-.03,_[M].z+=.05*L,_[M].y-=.012*L,Mi(v[M],-.2*L,0,0)}else if(a==="drummer"){for(let[M]of gl){let x=Hu(e,...M==="R"?t.ride:t.snare),y=M==="R";_[M].copy(o["hand"+M]),_[M].z+=(y?.035:.085)*x,_[M].y-=.02*x,v[M].setFromAxisAngle(this["ax"+M]??=o["tip"+M].clone().sub(o["hand"+M]).setZ(0).normalize().cross(a1),(y?.42:.62)*x)}S=Hu(e,...t.kick)}else{_.R.copy(o.handR),v.R.identity();let M=Vo(e/6+.2),x=Vo(e/4+.6),y=sn(-.2,.9,M);_.L.copy(o.handL).add(bi.set(-.03*x,.05*y,-.1+.24*y+.02*h)),Mi(v.L,.3*y,.2*x,.15*x)}for(let[M]of gl)c("arm"+M,r.chest.quaternion,"chest"),c("thigh"+M,r.hips.quaternion,"hips");for(let M of this.R){let x=M.a==="arm",y=r[M.a+M.k],L=r[M.b+M.k],P=r[M.c+M.k],D=x?r.chest.quaternion:r.hips.quaternion,O;if(x)O=_[M.k];else{O=this.t.copy(o["foot"+M.k]);let H=l&&M.k==="R"?S:0;O.z+=.022*H,Mi(P.quaternion,l?.2*H:T&&M.k===(a==="bassist"?"L":"R")?.16*Math.max(0,Vo(2*e-.5)):0,0,0)}o1(y.position,O,M.l1,M.l2,this.p.copy(M.pole).applyQuaternion(D),L.position),Wg(M.d1,this.e.copy(L.position).sub(y.position).normalize(),D,y.quaternion),Wg(M.d2,this.e.copy(O).sub(L.position).normalize(),y.quaternion,L.quaternion),P.position.copy(L.position).addScaledVector(this.e,M.l2),!x&&!l&&P.position.copy(O)}}},a1=In(0,0,1);function qg(i){let e=[],t=matchMedia("(prefers-reduced-motion:reduce)").matches,n=0;return{all:e,make(s,r){let o=new Md(s,r);return e.push(o),o},SCORE:Hg,tick(s){if(t&&!i.on||!e.length)return;let r=i.style==="dance";n+=s*(r?112:76)/60;let o=i.on?i.beat():n;e.forEach((a,l)=>a.play(o,Hg[r?"dance":"lounge"],r,l))}}}var l1=["hall","sky"],c1=1.3,u1=[.016,.009,.008],Yg="velvet-lodge-people",h1=/^(bar|highboy|drum|coffee|cardtable|tsec)$/;function Kg({gl:i,sure:e,material:t,refresh:n,music:s}){let r=kg({gl:i,sure:e,material:t,music:s}),o=qg(s),a=(y,L)=>{let P=y.attributes.color,D=new Float32Array(P.count*3);for(let O=0;O<P.count;O++)for(let H=0;H<3;H++){let w=P.getComponent(O,H);D[O*3+H]=(L.enc==="sqrt"?w*w:w)*c1+u1[H]/L.vrange}return y.setAttribute("color",new bt(D,3)),y},l=new URLSearchParams(location.search).get("people"),c=null;try{c=sessionStorage.getItem(Yg)}catch{}let u=l!==null?!/^(0|no|off|false)$/.test(l):c!=="0",f=new Set;async function h(y){f.add(y),!(!l1.includes(y.id)||!u)&&(y.folk??=d(y),y.people=await y.folk.catch(L=>(console.warn("The people did not load",L),y.folk=null,null)),y.people&&n(y))}async function d(y){let L=y.id,[P,D]=await Promise.all([e(async()=>{let B=await fetch(`./assets/${L}_people.json`);if(!B.ok)throw new Error(B.status);return B.json()}),e(()=>i.loadAsync(yn(`${L}_people.glb`)))]),O={...y.meta,vrange:P.vrange,specs:{...y.meta.specs,...P.specs,people_all:{color:[1,1,1],rough:.5}}},H={},w=B=>a(B,P),C=B=>P.specs[B]?.trans||P.specs[B]?.metal>=1,k=B=>H[B]??=t(B,"V",O,y.env,L,y).then(N=>(B==="people_all"&&b(N,L),N)),z=p(y),q={};D.scene.updateMatrixWorld(!0);for(let B of[...D.scene.children]){let[,N,U]=B.name.match(/_(who|shade)_(\w+)$/)||[];if(!U)continue;let X=[];B.traverse(fe=>fe.isMesh&&X.push(fe));let J=q[U]??=new It;if(N==="shade"){for(let fe of X){let ue=new vt(fe.geometry,z);ue.renderOrder=1,J.add(ue)}continue}let Y=fe=>fe.material.name.replace(/\.\d+$/,""),ne=X.filter(fe=>!C(Y(fe))),he=P.band?.[U]&&o.make(U,P.band[U]);if(he){let fe=ue=>ue.map(Xe=>[Y(Xe),Xe.geometry.attributes.position.count]);he.add(m(ne.map(ue=>[w(ue.geometry),P.specs[Y(ue)]||{color:[.3,.2,.2],rough:.6}])),fe(ne),await k("people_all"),0);for(let ue of X)if(C(Y(ue))){let Xe=w(ue.geometry),xt=new Ht;for(let _e of["position","normal"]){let Ee=Xe.attributes[_e],$e=new Float32Array(Ee.count*3);for(let De=0;De<Ee.count;De++)$e[De*3]=Ee.getX(De),$e[De*3+1]=Ee.getY(De),$e[De*3+2]=Ee.getZ(De);xt.setAttribute(_e,new bt($e,3))}xt.setAttribute("color",Xe.attributes.color),xt.setIndex(Xe.index),he.add(xt,fe([ue]),await k(Y(ue)),0)}J.add(he.root);continue}J.add(new vt(m(ne.map(fe=>[w(fe.geometry),P.specs[Y(fe)]||{color:[.3,.2,.2],rough:.6}])),await k("people_all")));for(let fe of X)if(C(Y(fe))){let ue=new vt(w(fe.geometry),await k(Y(fe)));ue.material.transparent&&(ue.renderOrder=2),J.add(ue)}}return P.people.filter(B=>q[B.id]).map(B=>{let N=-1;if(B.kind){let Y=.7;y.src.forEach((ne,he)=>{let fe=Math.hypot(ne.x-B.x,ne.y-B.y);ne.kind===B.kind&&fe<Y&&(Y=fe,N=he)})}let U=new It,X=new It,J=y.src[N];return U.add(q[B.id]),X.add(U),J&&U.position.set(-J.x,-J.z,J.y),X.visible=!1,B.kind&&!J&&console.warn("No seat for",B.id,B.kind),{...B,seat:N,g:X}})}function m(y){let L=0,P=0;for(let[B]of y)L+=B.attributes.position.count,P+=B.index.count;let D=new Float32Array(L*3),O=new Float32Array(L*3),H=new Float32Array(L*3),w=new Float32Array(L*4),C=new Uint32Array(P),k=0,z=0;for(let[B,N]of y){let U=B.attributes.position,X=B.attributes.normal,J=B.attributes.color;for(let Y=0;Y<U.count;Y++){let ne=k+Y;D.set([U.getX(Y),U.getY(Y),U.getZ(Y)],ne*3),O.set([X.getX(Y),X.getY(Y),X.getZ(Y)],ne*3),H.set([J.getX(Y),J.getY(Y),J.getZ(Y)],ne*3),w.set([...N.color,N.rough??.6],ne*4)}for(let Y=0;Y<B.index.count;Y++)C[z++]=B.index.getX(Y)+k;k+=U.count}let q=new Ht;for(let[B,N,U]of[["position",D,3],["normal",O,3],["color",H,3],["tint",w,4]])q.setAttribute(B,new bt(N,U));return q.setIndex(new bt(C,1)),q}function b(y,L){let P=y.onBeforeCompile;y.onBeforeCompile=(D,O)=>{P(D,O),D.vertexShader=`attribute vec4 tint; varying vec4 vTint;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = tint;`),D.fragmentShader=`varying vec4 vTint;
`+D.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb *= vTint.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor = vTint.a;")},y.customProgramCacheKey=()=>L+",V,people"}let p=y=>new qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4,uniforms:{uCam:y.cut.uCam,uPl:y.cut.uPl,uN:y.cut.uN,uTop:y.cut.uTop},vertexColors:!0,vertexShader:"uniform mat4 uCam; varying vec3 w; varying float a; void main() { vec4 v = modelViewMatrix * vec4( position, 1. ); w = ( uCam * v ).xyz; a = color.r; gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec4 uPl[8]; uniform int uN; uniform float uTop; varying vec3 w; varying float a; void main() { if ( w.y > uTop ) discard; for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( w.y > uPl[ i ].w && dot( w.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } gl_FragColor = vec4( 0., 0., 0., a ); }"}),_=(y,L,P)=>[y*Math.cos(P)-L*Math.sin(P),y*Math.sin(P)+L*Math.cos(P)];function v(y,L,P){let D=y.p,O=D.cellSet??=new Set(Array.from({length:D.fp.length/2},(z,q)=>D.fp[q*2]*1e3+D.fp[q*2+1])),[H,w]=_(L-y.x,P-y.y,-y.r),C=Math.round(H/.05),k=Math.round(w/.05);for(let z=-1;z<=1;z++)for(let q=-1;q<=1;q++)if(O.has((C+z)*1e3+k+q))return!0;return!1}function E(y,L,P,D){let O=null,H=1.9;for(let w of y)if(w!==D&&h1.test(w.p.kind)){let C=Math.max(0,Math.hypot(w.x-L,w.y-P)-(w.p.kind==="bar"?1.2:0));C<H&&(H=C,O=w)}return O&&Math.atan2(O.y-P,O.x-L)}function S(y,L){T(y,L),y.id==="hall"&&(r.settle(y,y.event,u),y.event&&u&&r.bring(y,(P,D)=>m(P.map(([O,H])=>[a(O,D),H])),b).then(()=>r.settle(y,y.event,u)).catch(P=>console.warn("The party guests did not load",P)))}function T(y,L){if(!y.people)return;let P=[],D=y.src.map((O,H)=>({s:H,p:O,x:O.x,y:O.y,r:0}));for(let O of[...y.people].sort((H,w)=>(H.kind?1:0)-(w.kind?1:0)||(H.stand?1:0)-(w.stand?1:0))){let H=O.kind?y.items.find(U=>U.s===O.seat&&!U.copy):null,w=!H||L(H),C=y.src[O.seat],k=u&&(!O.kind||!!H),z=0;if(H){if(O.spin&&!w){let U=E(y.items,H.x,H.y,H),X=E(D,C.x,C.y,D[O.seat]);U!==null&&X!==null&&(z=U-X-H.r)}O.g.rotation.y=z,H.g.add(O.g)}else O.kind||y.group.add(O.g);let q=(U,X)=>{if(!H)return[U,X];let[J,Y]=_(U-C.x,X-C.y,H.r+z);return[H.x+J,H.y+Y]},B=q(O.px,O.py),N=O.feet.map(U=>q(...U));if(O.stand)for(let U=0;U<6.28;U+=.785)N.push([B[0]+.17*Math.cos(U),B[1]+.17*Math.sin(U)]);if(k){for(let U of y.items)if(U!==H&&U.p.level===O.level&&!(w&&L(U))&&N.some(X=>v(U,...X))){k=!1;break}}if(k&&!w){let U=y.nav[O.level],X=y.base[O.level].s;k=!N.some(([J,Y])=>{let ne=Math.floor((J-U.x0)/U.cell),he=Math.floor((Y-U.y0)/U.cell);return ne<0||he<0||ne>=U.nx||he>=U.ny||X[ne*U.ny+he]})}if(k){for(let U of P)if(U.level===O.level&&!(U.still&&w)&&[B,...N].some(X=>Math.hypot(X[0]-U.c[0],X[1]-U.c[1])<.36)){k=!1;break}}if(O.g.visible=O.here=k,!!k&&(P.push({level:O.level,c:B,still:w}),O.stand&&!O.behind)){let U=y.nav[O.level];for(let[X,J]of[[U.b,.5],[U.c,.4]]){let Y=Math.ceil(J/U.cell),ne=Math.floor((B[0]-U.x0)/U.cell),he=Math.floor((B[1]-U.y0)/U.cell);for(let fe=-Y;fe<=Y;fe++)for(let ue=-Y;ue<=Y;ue++)Math.hypot(fe,ue)*U.cell<=J&&ne+fe>=0&&he+ue>=0&&ne+fe<U.nx&&he+ue<U.ny&&(X[(ne+fe)*U.ny+he+ue]=1)}}}}async function M(y=!u){u=y;try{sessionStorage.setItem(Yg,u?"1":"0")}catch{}for(let L of f)L.people&&n(L);return u&&await Promise.all([...f].filter(L=>!L.people).map(h)),u}function x(y){let L=[...f].flatMap(P=>P.people||[]);for(let P of L)P.g.visible=!1;for(let P of r.list)P.body.visible=!1;try{return y()}finally{for(let P of L)P.g.visible=!!P.here;for(let P of r.list)P.body.visible=!0}}return{fest:r,stage:o,rentals:y=>r.rentals(y,a),join:h,settle:S,toggle:M,without:x,get on(){return u}}}var qu=[[1,.01,.03],[1,.01,.24],[1,.4,.1],[1,.012,.2]],Dr=[[350,.97,1],[331,.95,1],[30,.72,1],[333,.96,1]],bd=["Walls","Accents","Lamps","Bar and beams"],Zg="velvet-lodge-lights",Ks=["hall","sky","rebekah","pool","closets"],Sd=`uniform vec4 uL[4]; uniform vec4 uKz; uniform float uMix;
vec3 relight( vec3 c ) { if ( uMix <= 0. ) return c; float a = min( c.r, c.g / .40 ); vec3 q = c - a * vec3( 1., .40, .10 ); float w = q.r, b = max( 0., q.b ), t = smoothstep( .10, .24, b / max( w, 1e-4 ) );
  return mix( c, a * uL[2].rgb + w * mix( uL[0].rgb, uL[1].rgb, t ) + vec3( 0., max( 0., q.g ), max( 0., b - w * mix( .03, .24, t ) ) ), uMix ); }
vec3 reglow( vec3 e, vec4 z, float k ) { return mix( e, mix( e * k, max( e.r, max( e.g, e.b ) ) * z.rgb, z.a ), uMix ); }
`,Zs={Velvet:null,Midnight:[[226,.92,1.15],[272,.86,1.1],[30,.72,.7],[205,.95,1]],Ultraviolet:[[276,.92,1.15],[314,.92,1.1],[24,.8,.6],[288,.95,1.1]],Emerald:[[152,.93,.95],[178,.92,1],[36,.76,.9],[140,.95,.9]],Sunset:[[16,.96,1],[336,.92,1],[30,.8,1],[24,.95,1]],Peacock:[[188,.92,1],[306,.9,1.1],[32,.75,.8],[186,.95,1]],"Rose gold":[[346,.62,.9],[22,.74,.9],[28,.68,1],[340,.66,.9]],Candlelit:[[24,.88,.34],[30,.82,.3],[28,.8,1],[26,.9,.35]]},Wu=["Velvet","Midnight","Sunset","Ultraviolet","Peacock","Emerald"],Go={drift:["Drift","Colors wander slowly around the wheel"],swap:["Swap","Walls and accents trade colors"],pulse:["Pulse","Lights breathe with the music"],party:["Party","New colors every few bars, beams on the move"],ember:["Fireside","Low, uneven, like a fire"]},Xu=new Ue,Jg=i=>.2126*i[0]+.7152*i[1]+.0722*i[2];function f1([i,e,t],n){let s=a=>{let l=(a+i/60)%6;return 1-e*Math.max(0,Math.min(l,4-l,1))};Xu.setRGB(s(5),s(3),s(1),Rt);let r=[Xu.r,Xu.g,Xu.b],o=t*Math.min(1.5,(Jg(qu[n])/Jg(r))**.55);return r.map(a=>a*o)}var yl=([i,e,t],n=1)=>{let s=r=>{let o=(r+i/60)%6;return Math.round(255*n*(1-e*Math.max(0,Math.min(o,4-o,1))))};return`rgb(${s(5)},${s(3)},${s(1)})`},d1=i=>.5+.22*Math.sin(i*1.7)+.16*Math.sin(i*3.1+1.3)+.12*Math.sin(i*5.3+4.1);function $g({S:i,PLACES:e,music:t,toast:n,changed:s}){let r=Object.fromEntries(Ks.map(N=>[N,{z:[null,null,null,null],prog:null,speed:1,ball:!0,beams:!0,cur:qu.map((U,X)=>[...U,0,1]),u:{uL:{value:qu.map(U=>new nt(...U,0))},uKz:{value:new nt(1,1,1,1)},uMix:{value:0}}}]));try{let N=JSON.parse(localStorage.getItem(Zg))||{};for(let U of Ks){let X=N[U],J=r[U];if(!X)continue;let Y=ne=>Array.isArray(ne)&&ne.length===3&&ne.every(Number.isFinite);J.z=J.z.map((ne,he)=>Y(X.z?.[he])?X.z[he]:null),J.prog=Go[X.prog]?X.prog:null,J.speed=Math.max(.5,Math.min(2,+X.speed||1)),J.ball=X.ball!==!1,J.beams=X.beams!==!1}}catch{}let o=0,a=()=>{clearTimeout(o),o=setTimeout(()=>{try{localStorage.setItem(Zg,JSON.stringify(Object.fromEntries(Ks.map(N=>{let{z:U,prog:X,speed:J,ball:Y,beams:ne}=r[N];return[N,{z:U,prog:X,speed:J,ball:Y,beams:ne}]}))))}catch{}},250)},l=()=>!i.place||e[i.place].room==="out",c=()=>l()?Ks:[e[i.place].room],u=N=>!!r[N]&&r[N].z.some(Boolean),f=(N,U)=>U?N.every((X,J)=>X&&U[J]&&X.every((Y,ne)=>Math.abs(Y-U[J][ne])<.01)):N.every(X=>!X),h=0;function d(N){h+=N;let U=1-Math.exp(-N*4.5);for(let X of Ks){let J=r[X],Y=J.prog,ne=(t.on?t.beat():h*112/60*(Y==="party"?1:.68))*J.speed,he=J.z.map((_e,Ee)=>_e||Dr[Ee]),fe=J.z.map(_e=>_e?1:0),ue=[1,1,1,1];if(Y==="drift"){let _e=ne*3.75;he=he.map((Ee,$e)=>$e===2?Ee:[(Ee[0]+_e)%360,Math.max(.8,Ee[1]),Ee[2]]),fe=[1,1,fe[2],1]}if(Y==="swap"&&(Math.sin(ne*Math.PI/4)>0&&(he=[he[1],he[0],he[2],he[0]]),fe=[1,1,fe[2],1]),Y==="pulse"){let _e=.5+.5*Math.cos(ne*Math.PI);ue=[.55+.55*_e,1.1-.55*_e,1,.6+.5*_e]}if(Y==="party"){let _e=Math.floor(ne/8);he=(Zs[Wu[(_e%Wu.length+Wu.length)%Wu.length]]||Dr).map((De,gt)=>gt===2?he[2]:De),fe=[1,1,fe[2],1];let $e=.5+.5*Math.cos(ne*Math.PI);ue=[.75+.35*$e,1.1-.35*$e,1,.7+.45*$e]}if(Y==="ember"){let _e=h*J.speed;ue=[0,1,2,3].map(Ee=>.45+.65*d1(_e*(Ee===2?1.6:1)+Ee*2.4))}let Xe=0;J.cur.forEach((_e,Ee)=>{let $e=fe[Ee]?f1(he[Ee],Ee):qu[Ee];for(let De=0;De<3;De++)_e[De]+=($e[De]*ue[Ee]-_e[De])*U;_e[3]+=(fe[Ee]-_e[3])*U,_e[4]+=(ue[Ee]-_e[4])*U,Xe+=Math.abs(_e[3])+Math.abs(_e[4]-1),J.u.uL.value[Ee].set(_e[0],_e[1],_e[2],_e[3])}),J.u.uKz.value.set(...J.cur.map(_e=>_e[4]));let xt=Y||fe.some(Boolean);J.u.uMix.value+=((xt||Xe>.02?1:0)-J.u.uMix.value)*U,!xt&&J.u.uMix.value<.004&&(J.u.uMix.value=0)}}let m=N=>{let U=r.hall,X=U.u.uMix.value;return X<=0?null:[U.cur[[3,1,3,0][N]],X*Math.max(U.cur[3][3],U.cur[1][3],U.cur[0][3]),U.cur[3][4]]},b=N=>document.querySelector(N),p=b("#wheel"),_=p.getContext("2d"),v=b("#dim"),E=b("#speed"),S=b("#zones"),T=0,M=()=>r[c()[0]],x=()=>l()||e[i.place]?.room==="hall",y=()=>M().z[T]||Dr[T],L=document.createElement("canvas");{let N=L.width=L.height=p.width,U=L.getContext("2d"),X=U.createImageData(N,N),J=N/2-4;for(let Y=0;Y<N;Y++)for(let ne=0;ne<N;ne++){let he=ne+.5-N/2,fe=Y+.5-N/2,ue=Math.hypot(he,fe),Xe=(Math.atan2(fe,he)*180/Math.PI+450)%360,xt=Math.min(1,ue/J),_e=$e=>{let De=($e+Xe/60)%6;return 255*(1-xt*Math.max(0,Math.min(De,4-De,1)))},Ee=(Y*N+ne)*4;X.data[Ee]=_e(5),X.data[Ee+1]=_e(3),X.data[Ee+2]=_e(1),X.data[Ee+3]=255*Math.max(0,Math.min(1,J-ue+.5))}U.putImageData(X,0,0)}let P=(N,U)=>{let X=p.width,J=(X/2-4)*U,Y=(N-90)*Math.PI/180;return[X/2+Math.cos(Y)*J,X/2+Math.sin(Y)*J]};function D(){let N=p.width,U=M();_.clearRect(0,0,N,N),_.drawImage(L,0,0),_.strokeStyle="#d9a65a",_.lineWidth=4,_.beginPath(),_.arc(N/2,N/2,N/2-3,0,7),_.stroke(),bd.forEach((ne,he)=>{if(he===T||he===3&&!x())return;let fe=U.z[he]||Dr[he],[ue,Xe]=P(fe[0],fe[1]);_.beginPath(),_.arc(ue,Xe,8,0,7),_.fillStyle=yl(fe),_.fill(),_.lineWidth=3,_.strokeStyle="rgba(24,6,8,.85)",_.stroke()});let X=y(),[J,Y]=P(X[0],X[1]);_.beginPath(),_.arc(J,Y,17,0,7),_.fillStyle=yl(X),_.fill(),_.lineWidth=6,_.strokeStyle="#1b0808",_.stroke(),_.lineWidth=3.5,_.strokeStyle="#fff3d8",_.stroke(),p.setAttribute("aria-valuenow",Math.round(X[0])),p.setAttribute("aria-valuetext",`${bd[T]}: hue ${Math.round(X[0])} degrees, strength ${Math.round(X[1]*100)}%`)}function O(){if(!i.place)return;let N=M(),U=l();T===3&&!x()&&(T=0);for(let X of document.querySelectorAll(".whose"))X.textContent=U?"All rooms":e[i.place].label;[...S.children].forEach((X,J)=>{X.hidden=J===3&&!x(),X.setAttribute("aria-checked",J===T),X.tabIndex=J===T?0:-1,X.style.setProperty("--c",yl(N.z[J]||Dr[J]))}),v.value=Math.round(y()[2]*100),b("#dimout").textContent=v.value+"%";for(let X of b("#presets").children)X.setAttribute("aria-pressed",c().every(J=>f(r[J].z,Zs[X.dataset.p])));for(let X of b("#programs").children)X.setAttribute("aria-pressed",c().every(J=>r[J].prog===X.dataset.g));b("#pace").hidden=!N.prog,E.value=N.speed*100,b("#rig").hidden=!x(),b("#rig [data-k=ball]").setAttribute("aria-pressed",r.hall.ball),b("#rig [data-k=beams]").setAttribute("aria-pressed",r.hall.beams),b("#every").hidden=U,D()}let H=N=>{for(let U of c())N(r[U],U);a(),O(),s(c())},w=(N,U,X)=>H(J=>{J.z[T]=[(N%360+360)%360,Math.max(0,Math.min(1,U)),X??(J.z[T]||Dr[T])[2]]}),C=(N,U,X={})=>{let J=document.createElement("button");J.type="button",J.textContent=N,J.onclick=U;for(let Y in X)J.setAttribute(Y,X[Y]);return J};bd.forEach((N,U)=>S.append(C(N,()=>{T=U,O()},{role:"radio"}))),S.addEventListener("keydown",N=>{let U={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[N.key];if(!U)return;N.preventDefault();let X=x()?4:3;T=(T+U+X)%X,O(),S.children[T].focus()});for(let N in Zs){let U=Zs[N]||Dr,X=C(N,()=>{H(J=>{J.z=Zs[N]?Zs[N].map(Y=>[...Y]):[null,null,null,null],J.prog==="party"&&(J.prog=null)}),n(N)},{"data-p":N});X.style.setProperty("--a",yl(U[0],Math.min(1,.35+.65*U[0][2]))),X.style.setProperty("--b",yl(U[1],Math.min(1,.35+.65*U[1][2]))),b("#presets").append(X)}for(let N in Go)b("#programs").append(C(Go[N][0],()=>{let U=!c().every(X=>r[X].prog===N);H(X=>X.prog=U?N:null),n(U?Go[N][0]+" on":Go[N][0]+" off")},{"data-g":N,title:Go[N][1]}));let k=!1,z=N=>{let U=p.getBoundingClientRect(),X=N.clientX-U.left-U.width/2,J=N.clientY-U.top-U.height/2;w(Math.atan2(J,X)*180/Math.PI+90,Math.hypot(X,J)/(U.width/2-2))};p.addEventListener("pointerdown",N=>{k=!0;try{p.setPointerCapture(N.pointerId)}catch{}z(N)}),p.addEventListener("pointermove",N=>k&&z(N));for(let N of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(N,()=>k=!1);p.addEventListener("keydown",N=>{let U=y(),X={ArrowRight:[5,0],ArrowLeft:[-5,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[N.key];X&&(N.preventDefault(),w(U[0]+X[0],U[1]+X[1]))}),v.addEventListener("input",()=>{let N=y();w(N[0],N[1],v.value/100)}),E.addEventListener("input",()=>H(N=>N.speed=E.value/100)),b("#rig").addEventListener("click",N=>{let U=N.target.closest("button")?.dataset.k;U&&(r.hall[U]=!r.hall[U],a(),O())}),b("#every").onclick=()=>{let N=M();for(let U of Ks)r[U]!==N&&Object.assign(r[U],{z:N.z.map(X=>X&&[...X]),prog:N.prog,speed:N.speed});a(),s(Ks),n("Every room matches the "+e[i.place].label)},b("#asbuilt").onclick=()=>{H(N=>{N.z=[null,null,null,null],N.prog=null,N.speed=1}),n("Back to the original lights")},b("#corner").addEventListener("keydown",N=>{(/^Arrow|^(Home|End|Page)/.test(N.key)&&/INPUT|CANVAS/.test(N.target.tagName)||/^Arrow/.test(N.key)&&N.target.closest("#zones,.tabs"))&&N.stopPropagation()});let q=null;return{mood:(N,U)=>{let X=r.hall;N===void 0?(Object.assign(X,q||{z:[null,null,null,null],prog:null,speed:1}),q=null):(q??={z:X.z.map(J=>J&&[...J]),prog:X.prog,speed:X.speed},X.z=Zs[N]?Zs[N].map(J=>[...J]):[null,null,null,null],X.prog=U||null,X.speed=1),a(),O(),s(["hall"])},u:N=>r[N]?.u,rooms:r,tick:d,beam:m,sync:O,custom:u,get moving(){let N=r[i.room?.id];return l()?Ks.some(U=>r[U].prog):!!N?.prog}}}var wd=76,Ji=60/wd,Ui=i=>440*2**((i-69)/12),Yu=[[41,[56,60,63,67]],[46,[56,60,62,67]],[39,[55,58,62,65]],[44,[55,60,63,67]],[38,[56,60,65,68]],[43,[53,59,63,68]],[36,[55,58,62,63]],[36,[52,58,61,63]]],jg=[60,63,65,67,70,72,75];function Qg(){let i="lounge",e,t,n,s,r,o,a=!1,l=0,c=0,u=0;function f(){e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=0,n=e.createBiquadFilter(),n.type="lowpass",n.frequency.value=5200,s=e.createStereoPanner();let T=e.createDynamicsCompressor();n.connect(s).connect(t).connect(T).connect(e.destination);let M=e.sampleRate*1.7,x=e.createBuffer(2,M,e.sampleRate);for(let D=0;D<2;D++){let O=x.getChannelData(D);for(let H=0;H<M;H++)O[H]=(Math.random()*2-1)*(1-H/M)**3.2}let y=e.createConvolver(),L=e.createGain();y.buffer=x,L.gain.value=.22,r=e.createGain(),r.gain.value=.8,r.connect(y).connect(L).connect(n),r.connect(n),o=e.createBuffer(1,e.sampleRate,e.sampleRate);let P=o.getChannelData(0);for(let D=0;D<P.length;D++)P[D]=Math.random()*2-1}function h(T,M,x,y,L,P=.006,D=0){let O=e.createOscillator(),H=e.createGain();O.type=T,O.frequency.value=M,H.gain.setValueAtTime(0,x),H.gain.linearRampToValueAtTime(L,x+P),H.gain.exponentialRampToValueAtTime(4e-4,x+y);let w=O;if(D){let C=e.createBiquadFilter();C.type="lowpass",C.frequency.value=D,w=O.connect(C)}w.connect(H).connect(r),O.start(x),O.stop(x+y+.05)}let d=(T,M,x,y)=>{h("sine",Ui(T),M,x,y,.008),h("sine",Ui(T)*2.003,M,x*.45,y*.22,.004),h("triangle",Ui(T)*.999,M,x*.8,y*.18,.01,1400)},m=(T,M,x,y)=>{h("triangle",Ui(T),M,x,y,.012,420),h("sine",Ui(T),M,x,y*.7,.01)};function b(T,M,x,y){let L=e.createBufferSource(),P=e.createBiquadFilter(),D=e.createGain();L.buffer=o,P.type="bandpass",P.frequency.value=y,P.Q.value=.7,D.gain.setValueAtTime(0,T),D.gain.linearRampToValueAtTime(x,T+.012),D.gain.exponentialRampToValueAtTime(4e-4,T+M),L.connect(P).connect(D).connect(r),L.start(T,Math.random()*.4),L.stop(T+M+.02)}let p=[[41,[60,63,67,68]],[41,[60,63,67,68]],[44,[60,63,67,70]],[46,[58,62,65,68]]],_=[72,0,75,72,0,70,0,68,0,70,72,0,67,0,0,0];function v(T){let M=e.createOscillator(),x=e.createGain();M.frequency.setValueAtTime(125,T),M.frequency.exponentialRampToValueAtTime(44,T+.11),x.gain.setValueAtTime(.42,T),x.gain.exponentialRampToValueAtTime(4e-4,T+.3),M.connect(x).connect(n),M.start(T),M.stop(T+.32)}function E(T){let M=c>>2,[x,y]=p[(M>>1)%4],L=c%4,P=Ji/2,D=Math.random;v(T),b(T+P,.07,.1,8200),b(T+P*.5,.03,.035,9e3),b(T+P*1.5,.03,.035,9e3),L%2&&b(T,.16,.17,1900),h("sawtooth",Ui(x-12),T,P*.8,.1,.006,380),h("sawtooth",Ui(x),T+P,P*.8,.12,.006,620),L===3&&h("sawtooth",Ui(x+7),T+P*1.5,P*.4,.08,.006,620);for(let O of y)(L===0||L===2)&&h("sawtooth",Ui(O),T+P,P*.55,.018,.006,2300),L===1&&h("sawtooth",Ui(O),T+P*1.5,P*.4,.014,.006,2e3),L===0&&h("triangle",Ui(O-12),T,Ji*3.8,.012,.3,900);if((M>>2)%2)for(let O=0;O<2;O++){let H=_[(c*2+O)%16];H&&d(H,T+O*P,P*1.3,.045)}}function S(){for(l<e.currentTime&&(l=e.currentTime+.08);l<e.currentTime+.7;){if(i==="dance"){E(l),l+=Ji,c++;continue}let T=c%8,[M,x]=Yu[(c>>3)%Yu.length],y=Yu[((c>>3)+1)%Yu.length][0],L=l,P=Ji*.64,D=Math.random;m(T===7?y+(D()<.5?1:-1):M+[0,7,12,7,0,3,7,0][T],L,Ji*.95,.2),(T===0||T===5||T===3&&D()<.4)&&x.forEach((O,H)=>d(O,L+H*.012+(T?P:0),Ji*(T?1.4:3.2),.045)),(c>>5)%2&&D()<.42&&d(jg[D()*jg.length|0]+12,L+(D()<.5?0:P),Ji*1.5,.05),b(L,.22,T%2?.055:.028,T%2?2600:3800),b(L+P,.1,.022,6500),T%4===0&&h("sine",52,L,.22,.13,.004),l+=Ji,c++}}return{get on(){return a},get style(){return i},set style(T){T!==i&&(i=T,wd=T==="dance"?112:76,Ji=60/wd)},beat(){return c-(l-e.currentTime)/Ji},toggle(){return e||f(),a=!a,a?(e.resume(),S(),u||=setInterval(S,180)):(clearInterval(u),u=0),t.gain.setTargetAtTime(0,e.currentTime,.2),a},hear(T,M,x){if(!e)return;let y=e.currentTime;t.gain.setTargetAtTime(a?(x?.28:.95)/(1+T*.085):0,y,.25),n.frequency.setTargetAtTime(x?420:5200,y,.25),s.pan.setTargetAtTime(M*.55,y,.15)}}}var Js=new URLSearchParams(location.search).get("fx")!=="0",vl=Js&&!Xs,p1=[[/^(skin|people)/,[70,.05,16e-5,.05]],[/^(velvet|drape|oxblood|suit|dress|trouser|shirt|denim|knit|vest|tee|strap|pillow|pouf|cloth|seat|satin|tie|felt|fur|rug|tweed|gear_grille|sheer|basket)/,[150,.11,3e-4,.06]],[/^(leather|trunk|shoe|vinyl|gear_black|book)/,[120,.1,35e-5,.16]],[/^(hall_white|hall_ceiling|cream|warm_plaster|wall_|ceiling|trim_|rail_|beam_|radiator|track|art_print|paper)/,[22,.045,6e-4,.07]],[/^(ebony|walnut|floor|oak|honey|stage_deck|carved|mission|golden|closet_wal|blind|maple|rosewood|cue|stick|bark)/,[34,.09,3e-4,.14]],[/^(brass_hammered)/,[55,.05,.001,.1]],[/^(brass|chrome|gilt|cymbal|gold|iron|chair_gold|shaker|white_iron)/,[40,.05,4e-5,.13]],[/^(terracotta|soil|glaze|drumhead)/,[38,.12,7e-4,.12]],[/^(leaf|stem|rose|petal)/,[45,.14,5e-4,.1]],[/^(marble|checker|guitar|ball|ivory|key|guard|pearl|mug|glass_none)/,[18,.02,0,.05]],[/^hair/,[190,.16,5e-4,.1]],[/^ground/,[60,.05,0,.03]]],m1=[[/^leaf|^stem/,[.62,1,.16,.42]],[/^(rose|petal)/,[1,.34,.3,.5]],[/^(sheer|pillow_cream|cloth_event)/,[1,.8,.58,.3]],[/^(drape|velvet|dress|satin)/,[1,.3,.18,.16]],[/^(wax|rshade|shade)/,[1,.55,.24,.55]],[/^(ivory|marble)/,[1,.7,.5,.1]]],t0=(i,e)=>i.find(([t])=>t.test(e))?.[1],g1=/^(floor|oak_floor|honey_floor|checker)$/;function x1(i,e,t){return e.es||e.trans||/^(mirror|night|screen|glass|lens)/.test(i)?[1,0,0,0]:t==="out"&&i.startsWith("own")?e.metal?[40,.04,0,.1]:e.color&&!e.tex&&e.rough>.8&&e.color[0]>e.color[2]*1.7?[13,.24,.0016,.06]:e.rough>.7?[13,.035,9e-4,.06]:[30,.05,4e-4,.1]:t0(p1,i)||[30,.04,2e-4,.08]}var _1=`uniform vec4 uGrain, uThin; uniform float uRim, dGrain, dThin, dRim; varying vec3 vObj;
float hash3( vec3 p ) { p = fract( p * .1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float corner( vec3 i, vec3 f, vec3 o ) { vec3 q = i + o; float a = hash3( q ) * 6.28318, z = hash3( q + 17.3 ) * 2. - 1.; return dot( vec3( cos( a ) * sqrt( 1. - z * z ), sin( a ) * sqrt( 1. - z * z ), z ), f - o ); }
float perlin( vec3 p ) { vec3 i = floor( p ), f = p - i, u = f * f * f * ( f * ( f * 6. - 15. ) + 10. ); vec2 e = vec2( 0., 1. );
  return 1.5 * mix( mix( mix( corner( i, f, e.xxx ), corner( i, f, e.yxx ), u.x ), mix( corner( i, f, e.xyx ), corner( i, f, e.yyx ), u.x ), u.y ), mix( mix( corner( i, f, e.xxy ), corner( i, f, e.yxy ), u.x ), mix( corner( i, f, e.xyy ), corner( i, f, e.yyy ), u.x ), u.y ), u.z ); }
`,y1=`uniform sampler2D uSh; uniform mat4 uShM; uniform float uShOn;
float moved( vec3 p, vec3 n ) { vec4 q = uShM * vec4( p + n * .02, 1. ); vec3 c = q.xyz * .5 + .5; if ( uShOn <= 0. || min( c.x, c.y ) < .01 || max( c.x, c.y ) > .99 ) return 0.;
  float a = 6.28318 * fract( 52.98292 * fract( dot( floor( gl_FragCoord.xy ), vec2( .06711, .00584 ) ) ) ), gap = 0., k = 0., s = 0.; mat2 r = mat2( cos( a ), sin( a ), - sin( a ), cos( a ) );
  for ( int i = 0; i < 5; i ++ ) { float t = float( i ) * 2.4; float d = texture2D( uSh, c.xy + r * vec2( cos( t ), sin( t ) ) * ( .3 + .17 * float( i ) ) * .013 ).r; if ( d < c.z - .004 ) { gap += c.z - d; k ++; } } if ( k < .5 ) return 0.;
  float w = clamp( gap / k * .055, .0012, .013 );      // the higher the thing that throws it, the softer the edge
  for ( int i = 0; i < 14; i ++ ) { float t = float( i ) * 2.4; s += step( texture2D( uSh, c.xy + r * vec2( cos( t ), sin( t ) ) * sqrt( ( float( i ) + .5 ) / 14. ) * w ).r, c.z - .004 ); } return s / 14.; }
`,Ml=new ii(new Uint8Array([255,255,255,255]),1,1);Ml.needsUpdate=!0;var Ur={uSh:{value:Ml},uShM:{value:new He},uShOn:{value:0}},Ku={uRe:{value:Ml},uReM:{value:new He}},Td={},n0=i=>Td[i]??={value:0},i0=new W(.42,1,-.34).normalize(),Or={grain:{value:1},thin:{value:1},rim:{value:1}};function s0(i,e,t,n,s){if(!Js)return;let r=x1(e,t,n),o=t0(m1,e)||[0,0,0,0],a=e==="people_all",l=vl&&n!=="out"&&g1.test(e),c=vl&&n==="hall"&&!a,u=!t.trans&&!t.es,f=i.onBeforeCompile,h=i.customProgramCacheKey,d={uGrain:{value:new nt(...r)},uThin:{value:new nt(...o)},uRim:{value:!u||s!=="V"?0:a?1.15:.28}},m=n==="out"?"":"relight";i.onBeforeCompile=(b,p)=>{f(b,p),Object.assign(b.uniforms,d,{dGrain:Or.grain,dThin:Or.thin,dRim:Or.rim},l?{...Ku,uReOn:n0(n)}:{},c?Ur:{}),b.vertexShader=`varying vec3 vObj;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),b.fragmentShader=_1+(c?y1:"")+(l?`uniform sampler2D uRe; uniform mat4 uReM; uniform float uReOn;
`:"")+b.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
	float gSkin = ${a?"1. - smoothstep( .003, .009, abs( vTint.a - .52 ) )":"0."};
	if ( uGrain.y * dGrain > 0. ) { vec3 gp = vObj * uGrain.x; float foot = max( length( dFdx( gp ) ), length( dFdy( gp ) ) ), near = 1. - smoothstep( .3, .9, foot ), wide = 1. - smoothstep( 1.6, 5., foot );
	  float fine = near > 0. ? perlin( gp ) * near : 0., broad = wide > 0. ? perlin( gp * .17 + 9.7 ) * wide : 0., amt = ${a?"mix( 1.6, .55, gSkin )":"1."};
	  diffuseColor.rgb *= 1. + uGrain.y * amt * ( broad * 1.1 + fine * .9 ); roughnessFactor = clamp( roughnessFactor + uGrain.w * ( broad + fine * .5 ), .04, 1. );
	  if ( near > 0. && uGrain.z > 0. ) { float h = fine * uGrain.z * amt; vec3 sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); float det = dot( sx, r1 ) * faceDirection; vec3 gd = sign( det ) * ( dFdx( h ) * r1 + dFdy( h ) * r2 ); normal = normalize( max( abs( det ), 1e-12 ) * normal - gd ); } }${l?`
	roughnessFactor *= .72;`:""}`).replace(`
vec3 gIrr = irradiance;`,`${c?`
if ( uShOn > 0. ) { vec3 sw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, sn = ( uCam * vec4( nonPerturbedNormal, 0. ) ).xyz; float up = smoothstep( .15, .6, dot( sn, vec3( `+i0.toArray().map(_=>_.toFixed(4))+" ) ) ); if ( up > 0. ) irradiance *= 1. - .62 * up * moved( sw, sn ); }":""}
	{ vec3 bd = ( uCam * vec4( normal - nonPerturbedNormal, 0. ) ).xyz; irradiance *= clamp( 1. + dot( bd, vec3( .34, .80, .46 ) ), .55, 1.5 )${a?" * 1.3":""}; }      // baked light has no direction of its own, so bumps are lit from above
	vec3 gIrr = irradiance;${l?`
	{ vec3 fw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( uReOn > 0. && fw.y < .06 && fw.y > -.05 ) { vec3 fn = ( uCam * vec4( normal, 0. ) ).xyz; vec4 q = uReM * vec4( fw, 1. ); if ( q.w > 0. ) { vec2 ru = q.xy / q.w + fn.xz * .045; vec3 rc = min( textureLod( uRe, ru, 1.2 + 3.6 * roughnessFactor ).rgb, vec3( 6. ) ); radiance = mix( radiance, rc * 1.5, uReOn ); } } }`:""}`).replace("#include <opaque_fragment>",u?`{ vec3 vv = normalize( vViewPosition ); float nv = saturate( dot( normal, vv ) );
	  vec4 th = ${a?"mix( uThin, vec4( 1., .30, .16, .30 ), gSkin )":"uThin"}; if ( th.a * dThin > 0. ) { vec3 back = ${m}( getIBLIrradiance( - normal ) ) * .3; back = min( back, gIrr * 1.6 + .02 ); outgoingLight += diffuseColor.rgb * th.rgb * ( back * .7 + gIrr * .35 * ( 1. - nv ) ) * th.a * .3183; }
	  if ( uRim * dRim > 0. ) { vec3 behind = ${m}( getIBLIrradiance( normalize( normal - vv * 1.4 ) ) ) * .3; outgoingLight += min( behind, vec3( 1.2 ) ) * pow( 1. - nv, 3. ) * uRim * ( .30 + diffuseColor.rgb ); } }
	#include <opaque_fragment>`:"#include <opaque_fragment>")},i.customProgramCacheKey=()=>h.call(i)+`|${u?1:0}${l?1:0}${c?1:0}${a?1:0}`}var e0="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 1., 1. ); }",Ed=class extends kn{constructor(e){super(),this.cam=e,this.half=new Xt(4,4,{type:tn,depthBuffer:!1,minFilter:zt,magFilter:zt});let t=()=>new nt;this.u={tD:{value:null},uP:{value:new He},uPi:{value:new He},uW:{value:new He},uPx:{value:new xe},uAir:{value:new nt},uT:{value:0},uAp:{value:Array.from({length:4},t)},uAx:{value:Array.from({length:4},t)},uBc:{value:Array.from({length:4},()=>new W)},uTop:{value:9}},this.a=new Ni(new qt({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:e0,fragmentShader:`uniform highp sampler2D tD; uniform mat4 uP, uPi, uW; uniform vec2 uPx; uniform vec4 uAir, uAp[4], uAx[4]; uniform vec3 uBc[4]; uniform float uT, uTop; varying vec2 vUv;
vec3 at( vec2 u ) { vec4 p = uPi * vec4( vec3( u, texture2D( tD, u ).r ) * 2. - 1., 1. ); return p.xyz / p.w; }
float h3( vec3 p ) { p = fract( p * .1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float n3( vec3 p ) { vec3 i = floor( p ), f = p - i; f = f * f * ( 3. - 2. * f ); vec2 e = vec2( 0., 1. ); return mix( mix( mix( h3( i ), h3( i + e.yxx ), f.x ), mix( h3( i + e.xyx ), h3( i + e.yyx ), f.x ), f.y ), mix( mix( h3( i + e.xxy ), h3( i + e.yxy ), f.x ), mix( h3( i + e.xyy ), h3( i + 1. ), f.x ), f.y ), f.z ); }
void main() {
  vec3 p = at( vUv ), l = at( vUv - vec2( uPx.x, 0. ) ), r = at( vUv + vec2( uPx.x, 0. ) ), d = at( vUv - vec2( 0., uPx.y ) ), t = at( vUv + vec2( 0., uPx.y ) );
  vec3 n = normalize( cross( abs( r.z - p.z ) < abs( p.z - l.z ) ? r - p : p - l, abs( t.z - p.z ) < abs( p.z - d.z ) ? t - p : p - d ) );
  vec2 c = mod( floor( gl_FragCoord.xy ), 4. ); float b = fract( ( c.x * 5. + c.y * 7. ) / 16. + .03 ), dist = - p.z, ao = 0.; 
  if ( dist < 40. ) { float R = min( .42, dist * .22 ), rad = R * uP[1][1] * .5 / dist; for ( int i = 0; i < 12; i ++ ) { float k = ( float( i ) + b ) / 12., a = float( i ) * 2.4 + b * 6.28318; vec3 v = at( vUv + vec2( cos( a ) * uPx.x / uPx.y, sin( a ) ) * rad * k ) - p; float q = dot( v, v ); ao += max( 0., dot( v, n ) - .012 - dist * .0025 ) / ( sqrt( q ) + .02 ) * max( 0., 1. - q / ( R * R ) ); } ao = clamp( ao / 12. * 2.6, 0., 1. ); }
  vec3 haze = vec3( 0. );
  if ( uAir.a > 0. ) { vec3 o = uW[3].xyz, w = ( uW * vec4( p, 1. ) ).xyz - o; float far = length( w ), len = min( far, 15. ), st = len / 12.; w /= far;
    for ( int i = 0; i < 12; i ++ ) { vec3 x = o + w * st * ( float( i ) + b ); if ( x.y > uTop ) continue; float m = n3( x * .9 + vec3( uT * .05, - uT * .03, uT * .02 ) ), dn = ( .35 + 1.3 * m * m ) * exp( - max( 0., x.y ) * .16 ); vec3 s = uAir.rgb;
      for ( int j = 0; j < 4; j ++ ) { vec3 v = x - uAp[j].xyz; float h = dot( v, uAx[j].xyz ); if ( h > 0. && h < 8.5 ) { float w0 = .035 + h * .0606, q = length( v - uAx[j].xyz * h ) / w0; s += uBc[j] * smoothstep( 1., .15, q ) * pow( 1. - h / 8.5, 1.3 ); } }
      haze += s * dn * st; } haze *= uAir.a; }
  gl_FragColor = vec4( haze, 1. - ao ); }`})),this.v={tC:{value:null},tA:{value:this.half.texture},tD:this.u.tD,uPi:this.u.uPi,uHp:{value:new xe},uAo:{value:.8}},this.b=new Ni(new qt({uniforms:this.v,depthTest:!1,depthWrite:!1,vertexShader:e0,fragmentShader:`uniform sampler2D tC, tA; uniform highp sampler2D tD; uniform mat4 uPi; uniform vec2 uHp; uniform float uAo; varying vec2 vUv;
float z( vec2 u ) { float d = texture2D( tD, u ).r * 2. - 1.; return - ( uPi[2][2] * d + uPi[3][2] ) / ( uPi[2][3] * d + uPi[3][3] ); }
void main() { vec4 c = texture2D( tC, vUv ), s = vec4( 0. ); c.rgb = clamp( c.rgb, 0., 60. ); float z0 = z( vUv ), k = 0.; vec2 o = ( floor( vUv / uHp - .5 ) + .5 ) * uHp;
  for ( int x = -1; x < 3; x ++ ) for ( int y = -1; y < 3; y ++ ) { vec2 u = o + vec2( x, y ) * uHp; float w = 1e-4 + exp( - abs( z( u ) - z0 ) / ( .03 + .02 * z0 ) ); s += texture2D( tA, u ) * w; k += w; } s /= k;
  float l = dot( c.rgb, vec3( .3, .6, .1 ) ); gl_FragColor = vec4( c.rgb * mix( 1., s.a, uAo * ( 1. - smoothstep( .5, 1.6, l ) ) ) + s.rgb, c.a ); }`}))}setSize(e,t){let n=Math.max(1,e>>1),s=Math.max(1,t>>1);this.half.setSize(n,s),this.u.uPx.value.set(1/n,1/s),this.v.uHp.value.set(1/n,1/s)}render(e,t,n){let s=this.cam;this.u.tD.value=n.depthTexture,this.u.uP.value.copy(s.projectionMatrix),this.u.uPi.value.copy(s.projectionMatrixInverse),this.u.uW.value.copy(s.matrixWorld),this.v.tC.value=n.texture,e.setRenderTarget(this.half),this.a.render(e),e.setRenderTarget(this.renderToScreen?null:t),this.b.render(e)}};function r0({renderer:i,scene:e,cam:t,comp:n,still:s}){if(!vl)return{before(){},ease(){for(let D of Js?["grain","thin","rim"]:[])if(Or[D].value)return Or[D].value=0,!0;return!1},pause:D=>D(),on:{mirror:!1,air:!1}};let r=new Ed(t),o={mirror:!0,air:!0,shadow:!0};n.insertPass(r,1);for(let D of[n.renderTarget1,n.renderTarget2])D.depthTexture=new pi(4,4,Zn);let a=1024,l=new oi(-7.6,7.6,7.6,-7.6,.1,14),c=new Xt(a,a,{depthTexture:new pi(a,a,Zn),minFilter:zt,magFilter:zt}),u=new jt({colorWrite:!1,side:en});l.position.set(-.6,0,0).addScaledVector(i0,8),l.lookAt(-.6,0,0),l.updateMatrixWorld(),l.layers.set(5);function f(D){if(Ur.uShOn.value=0,!o.shadow||!D.length)return;for(let w of D)w.layers.enable(5);let O=e.background,H=e.overrideMaterial;e.background=null,e.overrideMaterial=u,Ur.uSh.value=Ml,i.setRenderTarget(c),i.clear(),i.render(e,l),i.setRenderTarget(null),e.background=O,e.overrideMaterial=H,Ur.uSh.value=c.depthTexture,Ur.uShM.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),Ur.uShOn.value=1}let h=new Xt(4,4,{type:tn,samples:0,generateMipmaps:!0,minFilter:Yn}),d=new nn,m=new xe,b=new Un,p=new nt,_=new nt,v=new W,E=new W,S=new W;function T(){for(let D in Td)Td[D].value=0}function M(D,O){if(T(),!o.mirror||t.matrixWorld.elements[13]<.1)return;i.getDrawingBufferSize(m).multiplyScalar(.5).floor(),(h.width!==m.x||h.height!==m.y)&&h.setSize(m.x,m.y),v.setFromMatrixPosition(t.matrixWorld),E.set(0,0,-1).transformDirection(t.matrixWorld),S.set(0,1,0).transformDirection(t.matrixWorld),d.position.set(v.x,-v.y,v.z),d.up.set(S.x,-S.y,S.z),d.lookAt(v.x+E.x,-v.y-E.y,v.z+E.z),d.updateMatrixWorld(),d.projectionMatrix.copy(t.projectionMatrix),Ku.uReM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse),b.setFromNormalAndCoplanarPoint(S.set(0,1,0),E.set(0,.012,0)).applyMatrix4(d.matrixWorldInverse),p.set(b.normal.x,b.normal.y,b.normal.z,b.constant);let H=d.projectionMatrix.elements;_.set((Math.sign(p.x)+H[8])/H[0],(Math.sign(p.y)+H[9])/H[5],-1,(1+H[10])/H[14]),p.multiplyScalar(2/p.dot(_)),H[2]=p.x,H[6]=p.y,H[10]=p.z+1,H[14]=p.w,d.projectionMatrixInverse.copy(d.projectionMatrix).invert();let w=D(d),C=i.toneMapping;Ku.uRe.value=Ml,i.toneMapping=gi,i.setRenderTarget(h),i.clear(),i.render(e,d),i.setRenderTarget(null),i.toneMapping=C,w(),Ku.uRe.value=h.texture,n0(O).value=1}let x=r.u,y=new W,L=0,P=null;return{on:o,air:r,before({dt:D,indoors:O,over:H,colors:w,beams:C,casters:k,cuts:z,top:q,id:B}){s||(x.uT.value+=D);let N=O&&!H&&o.air?1:0;r.enabled=o.air&&(O||!H),x.uAir.value.set(...w,.0045*N),x.uTop.value=q,C.forEach((U,X)=>{let J=N&&U.visible&&U.parent.visible;U.updateWorldMatrix(!0,!1),x.uAp.value[X].setFromMatrixPosition(U.matrixWorld),y.set(0,1,0).transformDirection(U.matrixWorld),x.uAx.value[X].set(y.x,y.y,y.z,0);let Y=U.material.uniforms.c.value,ne=J?U.material.uniforms.k.value*22:0;x.uBc.value[X].set(Y.r*ne,Y.g*ne,Y.b*ne)}),L^=1,B!==P&&(P=B,L=1,T(),Ur.uShOn.value=0),!O||H?T():(L||!o.mirror)&&M(z,B),(!L||!k.length||!o.shadow)&&f(k)},ease(){for(let D of["mirror","air","shadow"])if(o[D])return o[D]=!1,!0;return!1},pause(D){let O=r.enabled;r.enabled=!1,T(),D(),r.enabled=O}}}var a0=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),l0=i=>new Int16Array(a0(i).buffer),Ad={low:"halls",high:"upper"},Zu=([i,e],t,n)=>{let s=new Uint32Array(a0(i).buffer),r=l0(e),o=new n(t),a=0;return s.forEach((l,c)=>{o.fill(r[c],a,a+l),a+=l}),o},v1=30,o0=null;function c0(i){return o0??=i(async()=>{let e=await fetch("./assets/building.json");if(!e.ok)throw new Error(e.status);return e.json()}).then(e=>({...e,to:e.to.map(t=>Ad[t]||t),doors:e.doors.map(([t,n,s,r,o])=>({a:Ad[t]||t,b:Ad[n]||n,x:s,y:r,z:o}))})).catch(e=>(console.warn("Doorways unavailable, rooms stay separate",e),o0=null,null))}var u0=i=>Object.fromEntries(Object.entries(i.maps).map(([e,t])=>{let n=t.nx*t.ny;return[e,{...t,name:e,b:Zu(t.b,n,Uint8Array),c:Zu(t.c,n,Uint8Array),h:Zu(t.h,n,Int16Array),g:Zu(t.g,n,Uint8Array)}]}));function h0(i,e,t=v1){let n=i.nx+2*t,s=i.ny+2*t,r=n*s,o={...i,nx:n,ny:s,x0:i.x0-t*i.cell,y0:i.y0-t*i.cell,b:new Uint8Array(r).fill(1),c:new Uint8Array(r).fill(1),s:new Uint8Array(r).fill(1),h:new Int16Array(r),g:new Uint8Array(r)};for(let c=0;c<i.nx;c++){let u=c*i.ny,f=(c+t)*s+t;for(let h of"bcsh")o[h].set(i[h].subarray(u,u+i.ny),f)}let a=(c,u)=>c>=0&&u>=0&&c<i.nx&&u<i.ny&&!i.b[c*i.ny+u],l=l0(e);for(let c=0;c<l.length;c+=4){let u=l[c]+t,f=l[c+1]+t;if(u<0||f<0||u>=n||f>=s)continue;let h=u*s+f;if(!(!l[c+3]&&a(u-t,f-t))){o.b[h]=0,o.h[h]=l[c+2],o.g[h]=l[c+3];for(let d=-1;d<2;d++)for(let m=-1;m<2;m++)u+d>=0&&f+m>=0&&u+d<n&&f+m<s&&(o.c[(u+d)*s+f+m]=0)}}return o}function Rd(i){if(i.part)return i.part;let e=i.part=new Uint8Array(i.b.length),t=0;for(let n=0;n<e.length;n++){if(i.b[n]||e[n]||i.g?.[n])continue;let s=[n];for(e[n]=++t;s.length;){let r=s.pop(),o=r%i.ny;for(let a of[r-i.ny,r+i.ny,o?r-1:-1,o<i.ny-1?r+1:-1])a>=0&&a<e.length&&!e[a]&&!i.b[a]&&Math.abs(i.h[a]-i.h[r])<=60&&(e[a]=t,i.g?.[a]||s.push(a))}if(t>250)break}return e}function f0(i,e){let t={[e]:0},n=[e];for(;n.length;){let s=n.shift();for(let r of i[s]||[])r in t||(t[r]=t[s]+1,n.push(r))}return t}var ju=[["Mood lighting",1],["Candlelight",.55],["Lights up",2.6]],Qu={uT:{value:0},uBall:{value:1},uGlow:{value:1}},P0=matchMedia("(prefers-reduced-motion:reduce)").matches,Wd=1.727,Ye=i=>document.querySelector(i),on=Ye("#c"),er=new URLSearchParams(location.search),ft={outside:{label:"Outside",room:"out",level:"main",views:{"Pearl Street":{v:[2.6,-27.5,0,-15,6.6]},"Front door":{v:[.5,-20.6,-.1,-15,2.5]},Corner:{v:[20.5,-29,2,-8,6.6]},"Stained glass":{v:[20.6,3.2,7.7,6.4,6.4],sign:[7.95,7,10.9]}}},ballroom:{label:"Ballroom",room:"hall",level:"main",views:{Entrance:{v:[6.75,-.2,-3,0,1.9]},"The Bar":{v:[4.45,-2.2,.7,.7,1.05],sign:[1.5,0,2.55]},"Window lounge":{v:[-.75,.35,-4.4,3.5,1],sign:[-2.95,2.7,1.75]},"Picture lounge":{v:[-.75,-.35,-4.4,-3.5,1.1],sign:[-2.95,-2.7,1.75]},Stage:{v:[-1.5,0,-7.4,0,2.1],sign:[-6.9,0,4.85]},"Stained glass":{v:[3.4,-3.55,-1.6,5.2,2.1],sign:[1.76,6,5.5]},Balcony:{to:"mezzanine"},"View from the balcony":{to:"mezzanine"}}},mezzanine:{label:"Ballroom",name:"Balcony",part:"ballroom",room:"hall",level:"gallery",views:{Balcony:{v:[-5,-7.4,3.4,-6.6,5],sign:[-.7,-7,6]},"Card table":{v:[-1.55,-7.75,-3.45,-6.8,5],sign:[-3.29,-6.86,6]},"View from the balcony":{v:[2.35,-7.3,-2.6,2.2,1.6],sign:[2.4,-6.7,6]}}},halls:{label:"Entrance Hall",room:"out",level:"low",views:{"Entrance hall":{v:[.55,-1.6,-5.2,-2,5.5],sign:[-2.6,-2.2,6.5]},"Front stairs":{v:[0,-12.9,0,-5.5,5]},"Small room":{v:[6.7,-1.2,3.2,-3.4,5.4],sign:[5,-2.6,6.4]}}},upper:{label:"3rd Floor Hall",room:"out",level:"high",views:{"3rd-floor hall":{v:[-5.3,-6.9,-.4,-5.4,9.5],sign:[-2.2,-5.2,10.2]},"Short hall":{v:[-3.9,-7,-3.95,-10,9.5]},"Top of the balcony stairs":{v:[-6.9,1.5,-6.3,8,9.4]}}},sky:{label:"Sky Lounge",room:"sky",level:"main",views:{Entrance:{v:[.8,2.585,5.4,-.6,1.35]},"Brass tables":{v:[2,-3.3,6.9,3.6,1.15],sign:[4.25,-3.25,1.35]},"Plant wall":{v:[3.7,3.3,3.7,6.4,1.75],sign:[3.7,6.2,3.55]},"City windows":{v:[5.6,4.4,1.6,-4.5,1.2],sign:[3.7,-6.5,3.35]},"Music corner":{v:[2.35,-2.1,3.7,-5.7,.75],sign:[3.75,-5.4,1.95]}}},rebekah:{label:"Rebekah Room",room:"rebekah",level:"main",views:{Entrance:{v:[.45,1.3,-.2,-3.2,1.2]},"Leather sofas":{v:[3.2,-.55,-3.2,-.62,1.2],sign:[.55,-.85,1.45]},"Wing chairs":{v:[-.55,-.45,-2.5,-3,.95],sign:[-2.16,-2.75,1.75]},"Wine corner":{v:[.3,.95,-2.4,2.9,1],sign:[-1.95,2.6,1.7]},"Fig and olive trees":{v:[1.2,.95,-3.4,.1,1.2],sign:[-3.3,.1,2.75]}}},pool:{label:"Pool Room",room:"pool",level:"main",views:{Entrance:{v:[-2.75,2.35,6,-1.6,1.15]},"Velvet tables":{v:[-6.45,1.35,1,-.55,1.05],sign:[2.07,.06,1.62]},"Cue racks":{v:[.35,1.55,2,3.4,1.55],sign:[1.66,3.3,2.3]},"Leather lounge":{v:[-2.95,-1.75,-7,.6,1.1],sign:[-6.2,0,2.2]},"Pearl Street windows":{v:[6.6,-2.25,-2.5,-2.6,1.3],sign:[1.75,-3.3,2.6]}}},closets:{label:"Closets",room:"closets",level:"main",views:{Entrance:{v:[.1,-5.95,-.1,4.5,1.45]},Closets:{v:[.36,-1.4,-.44,.9,1.25],sign:[-.2,.4,2.55]},"Balcony stairs":{v:[.12,-3.4,-.15,-7.2,1.35],sign:[-.2,-6.5,2.35]},"Tower door":{v:[.2,4.2,.1,7.8,1.3],sign:[.14,7.6,2.4]}}}},I0={outside:[["halls",[0,-15.5,2.95],"Go inside"]],halls:[["ballroom",[-4.7,-.75,6.45]],["closets",[-6.7,-1.1,6.45]],["pool",[-2.3,-7.8,6.5]],["pool",[6.38,-7.8,6.5]],["upper",[-6.8,-2.6,6.6],"Up to the 3rd floor"],["outside",[0,-8.6,5.3],"Down to the street"]],upper:[["sky",[.1,-5.6,10.4]],["rebekah",[-3.95,-7.9,10.4]],["mezzanine",[-6.5,1.7,10.2],"To the balcony"],["halls",[-6.6,-5.4,8.9],"Down to the 2nd floor"]],ballroom:[["mezzanine",[-1.6,-6.2,5.35],"Up to the balcony"],["sky",[6.8,-5.45,3.1]],["pool",[6.8,-5.45,3.75]],["closets",[-6.4,-6,2.3]],["outside",[6.8,-5.45,2.45],"Go outside"]],mezzanine:[["ballroom",[1.5,0,2.7],"Down to the floor"]],sky:[["ballroom",[.25,2.67,3.1]],["rebekah",[.25,2.67,2.45]]],rebekah:[["ballroom",[.47,1.75,2.75]],["sky",[.47,1.75,2.1]]],pool:[["ballroom",[-2.3,3.25,2.5]],["closets",[-2.3,3.25,1.95]]],closets:[["ballroom",[.55,6.45,1.95]],["pool",[.55,-7.4,1.95]]]},d0=(i,e,t,n)=>({w:t,h:n,c:[i,e],to:(s,r)=>[(r-e)/t+.5,(s-i)/n+.5],from:(s,r)=>[(r-.5)*n+i,(s-.5)*t+e],north:Math.PI/2}),$i={hall:{at:[.888,7,4.3],turn:-Math.PI/2,cut:"ballroom"},sky:{at:[0,-8.185,8.15],turn:0,cut:"sky"},rebekah:{at:[-3.73,-11.34,8.15],turn:0,cut:"rebekah"},pool:{at:[0,-11.36,4.3],turn:0,cut:"pool"},closets:{at:[-6.595,6.925,4.3],turn:0,cut:"closets"}},M1={ballroom:[.9,7,7.6],sky:[3.7,-8.2,11],rebekah:[-3.73,-11.9,11],pool:[0,-11.6,7.2],closets:[-6.5,7.5,7.4]},b1={3:{Balcony:[-6.1,8.5,9.7],"Stairs from 2nd floor":[-5.3,-6.9,8.6],Kitchen:[-2.2,-3.2,9.3],"Sky Lounge entrance":[-.4,-5.6,9.2],"Bathroom  ":[-1.3,-7.9,9.2],"Short hall":[-3.26,-8.7,9.2],"Balcony stairs":[-6.3,.4,9.3]},2:{"Entrance hall":[-2.4,-2.3,5.2],"Stairs to 3rd floor":[-6.85,-4.7,6.1],"Balcony stairs":[-6.6,.4,6.3],"Small room":[4.9,-2.7,5.2],Bathroom:[2.1,-1.7,5.3],"Bathroom ":[2.1,-5.4,5.3],"Very small room":[6.6,-6.1,5.3]}},p0=i=>({src:i,w:15.8,h:32,c:[0,-.6],to:(e,t)=>[e/15.8+.5,(15.4-t)/32],from:(e,t)=>[(e-.5)*15.8,15.4-t*32],north:0}),$s={halls:p0("halls_plan_low"),upper:p0("halls_plan_high"),outside:{src:"out_plan_main",span:30,w:42,h:54,c:[2,-5],to:(i,e)=>[(i-2)/42+.5,.5-(e+5)/54],from:(i,e)=>[(i-.5)*42+2,(.5-e)*54-5],north:0},ballroom:{src:"hall_plan_main",...d0(0,0,13.4,16.2)},mezzanine:{src:"hall_plan_gallery",...d0(0,-1,15.4,16.2)},sky:{src:"sky_plan_main",w:7.8,h:13.6,c:[3.68,0],to:(i,e)=>[(i-3.68)/7.8+.5,.5-e/13.6],from:(i,e)=>[(i-.5)*7.8+3.68,(.5-e)*13.6],north:0},rebekah:{src:"rebekah_plan_main",w:7.6,h:7.6,c:[0,0],to:(i,e)=>[i/7.6+.5,.5-e/7.6],from:(i,e)=>[(i-.5)*7.6,(.5-e)*7.6],north:0},pool:{src:"pool_plan_main",w:15.2,h:7.4,c:[0,0],to:(i,e)=>[i/15.2+.5,.5-e/7.4],from:(i,e)=>[(i-.5)*15.2,(.5-e)*7.4],north:0},closets:{src:"closets_plan_main",w:3,h:16.4,c:[0,0],to:(i,e)=>[i/3+.5,.5-e/16.4],from:(i,e)=>[(i-.5)*3,(.5-e)*16.4],north:0}},Xd={out:{min:[-14,0,-20],max:[14,14,24],box:[[-60,-.3,-60],[60,60,60]]},hall:{min:[-7.65,0,-6.3],max:[7.65,9.15,6.3]},sky:{min:[0,0,-6.65],max:[7.36,4.65,6.65]},rebekah:{min:[-3.62,0,-3.5],max:[3.62,4.45,3.5]},pool:{min:[-7.36,0,-3.475],max:[7.36,3.45,3.485]},closets:{min:[-.87,0,-7.8],max:[.645,3.42,7.97]}},S1=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,e])=>[i*.7071,e*.7071,8.35,1.25]),Fi={outside:{top:99,plan:40,walls:[],look:[.5,0,5.2],r:17,az:.72,pol:1},ballroom:{top:6.7,plan:3.55,walls:[[0,1,5.75,1.25],[0,-1,7.42,4],[1,0,6.9,1.25],[-1,0,5.95,1.25],...S1],look:[0,-.9,1.5],r:7.6,az:1.78,pol:.92},mezzanine:{},sky:{top:3.6,plan:3.3,walls:[[0,1,6.15,1.25],[0,-1,6.3,1.25],[1,0,7.12,1.25],[-1,0,-.22,1.25]],look:[3.68,0,.7],r:6,az:2.6,pol:.8},rebekah:{top:3.4,plan:3.3,notch:[-.26,1.86],walls:[[0,1,3.44,1.1],[0,-1,3.44,1.1],[1,0,3.5,1.1],[-1,0,3.56,1.1]],look:[0,-.4,.7],r:4.6,az:-.5,pol:.8},pool:{top:2.96,plan:2.9,walls:[[0,1,3.4,1.1],[0,-1,3.4,1.1],[1,0,7.3,1.1],[-1,0,7.3,1.1]],look:[0,0,.6],r:7.6,az:.35,pol:.8},closets:{top:3.2,plan:3.2,walls:[[0,1,7.74,1.1],[0,-1,7.86,1.1],[1,0,.62,1.1],[-1,0,.4,1.1]],look:[0,0,.6],r:7.4,az:1.25,pol:.8}};Fi.mezzanine={...Fi.ballroom,plan:5.75};Fi.halls=Fi.upper=Fi.outside;var ir=()=>g.place==="halls"||g.place==="upper",w1=`uniform float uMood; uniform vec4 uLamp[12];
vec3 lanterns( vec3 p, vec3 n ) { vec3 L = vec3( .10, .035, .045 ) * ( .8 + .2 * n.y );
  for ( int i = 0; i < 12; i ++ ) { vec3 d = uLamp[ i ].xyz - p; float q = dot( d, d ); if ( q > 30. || abs( d.y ) > 3.4 ) continue; float f = 1. - q / 30.; L += vec3( 1., .47, .19 ) * uLamp[ i ].w * f * f * ( .22 + .78 * max( 0., dot( n, d ) / sqrt( q ) ) ) / ( .35 + q ); }
  return L; }
`,T1=()=>({uCam:{value:new He},uPl:{value:Array.from({length:8},()=>new nt)},uN:{value:0},uTop:{value:99},uKeep:{value:0},uOut:{value:Array.from({length:8},()=>new nt)},uOutN:{value:0},uBk:{value:new xe(99,99)},uLamp:{value:Array.from({length:12},()=>new nt)},uMood:{value:0}}),zn={uOpen:{value:0},uWall:{value:0},uLow:{value:0},uIn:{value:0},uSide:{value:new nt},uDay:{value:1},uMood:{value:0},uLamp:{value:Array.from({length:12},()=>new nt)}};{let i=st.tonemapping_pars_fragment,e=i.replace("color = AgXOutsetMatrix * color;",`color = AgXOutsetMatrix * color;
  color = pow( max( color, vec3( 0. ) ), vec3( 1.24 ) ); { float l = dot( color, vec3( .2126, .7152, .0722 ) ); color = l + 1.12 * ( color - l ); }`);i===e&&console.warn("AgX look patch did not apply"),st.tonemapping_pars_fragment=e}var Sn=new Au({canvas:on,antialias:!1,powerPreference:"high-performance"}),Ko=Math.min(devicePixelRatio,2);Sn.setPixelRatio(Ko);var ji=new va,L0=new Ue(459267);ji.background=L0;var Ve=new nn(66,1,.05,110);Ve.rotation.order="YXZ";var Qi=new Ou(Sn,new Xt(4,4,{type:tn,samples:4}));Qi.addPass(new Fu(ji,Ve));var N0=new ko(new xe(4,4),Js?.24:.16,Js?.62:.55,Js?1:1.1);Qi.addPass(N0);Qi.addPass(new Bu);var lh=r0({renderer:Sn,scene:ji,cam:Ve,comp:Qi,still:P0}),nh=Js?{AgX:.68,Neutral:.92,halls:.78}:null,D0=new Mr,ch=new Pu,U0=new Nu().setDecoderPath("./vendor/draco/");ch.setDRACOLoader(U0);U0.preload();var E1=new Uo(Sn),A1=Math.min(8,Sn.capabilities.getMaxAnisotropy()),Wo={},Cs={},Fe={};async function tr(i,e=3){for(let t=1;;t++)try{return await i()}catch(n){if(t>=e)throw n;await new Promise(s=>setTimeout(s,350*t))}}function Xo(i,e,t=1,n=0){let s=i+e+t+n;return Wo[s]||(Wo[s]=tr(()=>D0.loadAsync(i)).then(r=>(r.flipY=!1,r.wrapS=r.wrapT=n?Wn:zi,r.repeat.set(t,t),r.colorSpace=e?Rt:Ii,r.channel=n,r.anisotropy=A1,r)),Wo[s].catch(()=>delete Wo[s])),Wo[s]}async function R1(i){let e=await tr(()=>new vr().loadAsync(i)),t=document.createElement("canvas"),n=t.width=e.width,s=t.height=e.height,r=t.getContext("2d");r.drawImage(e,-n/4,0),r.drawImage(e,n*3/4,0);let o=new _o(t);o.mapping=Ar,o.colorSpace=Rt;let a=E1.fromEquirectangular(o);return o.dispose(),a.texture}async function qd(i,e,t,n,s,r){let o=t.specs[i]||{color:[.4,.3,.2],rough:.6},a=new ms({name:i}),l=S=>yn("tex/"+S),c=1/(o.scale||1);a.color.setRGB(...o.tex?o.tint||[1,1,1]:o.color),a.roughness=o.rtex?1:Math.max(o.rough,o.metal?.3:0),a.metalness=o.metal||0;let u=[];o.tex&&u.push(Xo(l(o.tex),!0,c).then(S=>a.map=S)),o.rtex&&u.push(Xo(l(o.rtex),!1,c).then(S=>a.roughnessMap=S)),o.ntex&&u.push(Xo(l(o.ntex),!1,c).then(S=>{a.normalMap=S,a.normalScale.setScalar((o.ns??1)*(o.metal?.45:1))})),o.es&&(a.emissive.setRGB(...o.etex?[1,1,1]:o.emit),a.emissiveIntensity=o.es,o.etex&&(a.color.setScalar(.02),u.push(Xo(l(o.etex),!0,c).then(S=>a.emissiveMap=S))));let f=e!=="V";f?(u.push(Xo(yn(`${t.room}_lm_${e}.jpg`),!0,1,1).then(S=>a.lightMap=S)),a.lightMapIntensity=t.lm[e]*Math.PI):a.vertexColors=!0,o.trans&&(a.transparent=!0,a.depthWrite=!1,a.opacity=o.alpha?Math.min(.8,o.alpha+.25):i==="glass_clear"?.34:i.startsWith("glass")?.24:.82,i.startsWith("glass")||a.color.multiplyScalar(.6),a.roughness=.05),/leaf|rose|petal|glass_(panel|lun)|rug_runner|screen/.test(i)&&(a.side=en),s==="out"&&Math.abs(o.rough-.92)<.005&&(a.side=en),a.envMap=n,a.envMapIntensity=t.probe.range*(o.metal?1:.85);let h=Xd[s],d=t.probe.pos,m=new Ue(...o.sheen_t||[1,1,1]).multiplyScalar((o.sheen||0)*.5),b=s==="hall"&&i==="brass_flute",p=!!o.metal&&!!o.color&&!o.tex&&o.color[0]>o.color[2]*1.5,_=s!=="out"&&i==="led_amber",v=s!=="out"&&/^(shade_glow|alabaster_glow|opal_glow|bulb|amber_bulb|rshade|lamp_amber|lens_core|lens_glow)$/.test(i),E=/^(flame|wax_glow)$/.test(i)&&!matchMedia("(prefers-reduced-motion:reduce)").matches;return a.onBeforeCompile=S=>{Object.assign(S.uniforms,Qu,s==="out"?{}:Vn.u(s),r.cut,s==="out"?zn:{},e==="A"?{uLM0:r.uLM0,uHas0:r.uHas0,uMask:r.uMask,uBox:r.uBox}:{},{uMin:{value:new W(...h.box?.[0]||h.min)},uMax:{value:new W(...h.box?.[1]||h.max)},uProbe:{value:new W(d[0],d[2],-d[1])},uSheen:{value:m}});let T=(st.lights_fragment_maps.replace("vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );",e!=="A"?"$&":`$&
      if ( uHas0 > 0. ) { vec3 mp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; vec4 mk = texture2D( uMask, vec2( mp.x - uBox.x, - mp.z - uBox.y ) / uBox.zw ); float keep = mp.y > 3.75 ? mk.g : mix( mk.r, 1., smoothstep( 1.9, 3.6, mp.y ) ); lightMapTexel = mix( texture2D( uLM0, vLightMapUv ), lightMapTexel, keep ); }`).replace("vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;",s==="out"?"$&":"vec3 lightMapIrradiance = relight( lightMapTexel.rgb ) * lightMapIntensity;").replace("iblIrradiance += getIBLIrradiance( geometryNormal );","")+(s==="out"?"":`
      if ( uOutN > 0 ) { vec3 bp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, bn = ( uCam * vec4( normal, 0. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( bp.xz, uOut[ i ].xy ) > uOut[ i ].z - .15 && dot( bn.xz, uOut[ i ].xy ) > .5 ) { irradiance = max( irradiance, vec3( 1., .93, .82 ) * uOut[ i ].w ); if ( uMood > 0. ) irradiance = lanterns( bp, bn ) * uMood; break; } } if ( bp.x > uBk.x && - bp.z > uBk.y && max( bn.x, - bn.z ) > .5 ) irradiance = max( irradiance, vec3( 1.4, 1.3, 1.15 ) ); }`)).replace("radiance += iblRadiance;",o.metal?(s==="out"?"iblRadiance *= mix( .10, 1., uDay ); ":"iblRadiance = relight( iblRadiance ); ")+(p?`radiance += mix( iblRadiance, ${s==="out"?"dot( iblRadiance, vec3( .45, .45, .1 ) )":"mix( dot( iblRadiance, vec3( .45, .45, .1 ) ), max( iblRadiance.r, max( iblRadiance.g, iblRadiance.b ) ) * .5, uMix )"} * vec3( 1.75, 1.02, .40 ), ${s==="out"?".7":"mix( .7, .45, uMix )"} ) * ${s==="out"?"1.05":b?"mix( .34, .8, uMix )":"mix( .66, .95, uMix )"};`:"radiance += iblRadiance;"):(s==="out"?"iblRadiance *= mix( .04, 1., uDay ); ":"iblRadiance = relight( iblRadiance ); ")+"radiance += iblRadiance * mix( .22, 1., smoothstep( 0., 1.1, dot( irradiance, vec3( .3, .5, .2 ) ) ) );");S.fragmentShader=(s==="out"?"":Sd)+w1+`uniform float uT, uBall, uGlow; uniform mat4 uCam; uniform vec4 uPl[8]; uniform int uN, uOutN; uniform vec2 uBk; uniform vec4 uOut[8]; uniform float uTop, uKeep; uniform vec3 uMin, uMax, uProbe, uSheen;
`+(s==="out"?`uniform float uOpen, uWall, uLow, uIn, uDay; uniform vec4 uSide;
`:"")+(e==="A"?`uniform sampler2D uLM0, uMask; uniform vec4 uBox; uniform float uHas0;
`:"")+S.fragmentShader.replace("#include <clipping_planes_fragment>",s==="out"?`if ( uOpen > 0. || uWall > 0. ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; bool nn = cp.z < .93; float fl = nn ? ( cp.x < -5.5 ? mix( 7.95, 6.45, uLow ) : 4.16 ) : mix( cp.x > -.12 ? 8.02 : 9.75, 6.45, uLow ), base = nn ? 5.55 : mix( 9.4, 5.55, uLow );
        if ( cp.x > -7.4 && cp.x < ( uSide.x > 0. ? 7.25 : 7.4 ) && cp.z > -14.86 && cp.z < ( uSide.z > 0. ? 14.6 : 14.86 ) ) { if ( cp.y > mix( 17., fl, uOpen ) ) discard; }
        else if ( cp.y > mix( 17., mix( 4.45, base, uOpen ), cp.y < 13.3 ? uWall : uOpen ) && cp.z < 16.3 && cp.z > -23. && cp.x > -7.94 && cp.x < 9.2 && ( uSide.x > 0. && cp.x >= 7.25 || uSide.y > 0. && cp.x <= -7.4 || uSide.z > 0. && cp.z >= 14.6 || uSide.w > 0. && cp.z <= -14.86 ) ) discard; }`:"if ( uTop < 90. || uN > 0 ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( cp.y > uTop ) discard; bool st = uKeep > 0. && ( cp.x > 7.95 || cp.x + cp.z > 12.84 && cp.z < 6.6 || cp.x > 6.2 && cp.x < 7.85 && cp.z > 5.7 && cp.z < 8.25 || cp.x > 5.4 && cp.x < 7.85 && cp.z > 6.6 && cp.z < 8.25 && cp.y < 4.9 ); if ( ! st ) for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( cp.y > uPl[ i ].w && dot( cp.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } }").replace("#include <alphatest_fragment>",s!=="out"&&/leaf|fern|frond|palm/.test(i)?`#include <alphatest_fragment>
	if ( uOutN > 0 ) { vec3 lp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( lp.xz, uOut[ i ].xy ) > uOut[ i ].z ) discard; } }`:"#include <alphatest_fragment>").replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>",b?`#include <emissivemap_fragment>
        { vec3 gp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, gn = ( uCam * vec4( normal, 0. ) ).xyz; if ( gp.y < 1.02 && gp.y > .06 ) { vec2 gr = normalize( ( gp.xz - vec2( 1.5, 0. ) ) / vec2( 1.9, 3.3 ) ); float gh = 1. - ( gp.y - .06 ) / .96, gs = pow( saturate( dot( normalize( gn.xz + 1e-4 ), gr ) ), 14. ); totalEmissiveRadiance += mix( vec3( 1., .012, .20 ), uL[3].rgb, uMix ) * ( .10 + .75 * gs ) * pow( clamp( gh, 0., 1. ), 1.3 ) * uGlow; } }`:E?`#include <emissivemap_fragment>
        { vec3 fp = floor( ( uCam * vec4( - vViewPosition, 1. ) ).xyz * 7. ); float ph = fract( sin( dot( fp.xz, vec2( 12.99, 78.23 ) ) ) * 43758.5 ) * 6.28; totalEmissiveRadiance *= .9 + .11 * sin( uT * 5.3 + ph ) + .08 * sin( uT * 11.7 + ph * 3. ) + .05 * sin( uT * 23. + ph * 5. ); }`:"#include <emissivemap_fragment>"+(v?`
totalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[2], uKz.z );`:_?`
totalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[3], uKz.w );`:"")).replace("#include <envmap_physical_pars_fragment>",st.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = normalize( ( uCam * vec4( reflectVec, 0. ) ).xyz );
         vec3 wp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, mm = max( ( uMax - wp ) / reflectVec, ( uMin - wp ) / reflectVec ); float tt = min( min( mm.x, mm.y ), mm.z );
         if ( tt > 0. ) reflectVec = normalize( wp + reflectVec * tt - uProbe );`)).replace("#include <lights_fragment_maps>",(f?"":`irradiance += ${s==="out"?"vColor.rgb":"relight( vColor.rgb )"} * ${(t.vrange*Math.PI).toFixed(4)};
`)+T+(s==="out"?`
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
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>[s,e,o.metal?p?2:1:0,E?1:0,b?1:0,v?1:_?2:0,/leaf|fern|frond|palm/.test(i)?1:0].join(),s0(a,i,o,s,e),await Promise.all(u),a}function C1(i){let e=i.attributes.position,t=i.attributes.color,n=new Map,s=o=>`${Math.round(e.getX(o)*500)},${Math.round(e.getY(o)*500)},${Math.round(e.getZ(o)*500)}`,r=o=>t.getX(o)+t.getY(o)+t.getZ(o);for(let o=0;o<e.count;o++){let a=s(o),l=n.get(a);(l===void 0||r(o)<r(l))&&n.set(a,o)}for(let o=0;o<e.count;o++){let a=n.get(s(o));r(o)>2.2*r(a)&&t.setXYZ(o,1.6*t.getX(a),1.6*t.getY(a),1.6*t.getZ(a))}}function P1(i){let e=i.attributes.position,t=i.attributes.color,n=[],s=[];for(let o=0;o<e.count;o++){let a=e.getY(o);a>.4055&&a<.45?s.push(o):a>.37&&a<=.4055&&n.push(o)}let r=s.map(o=>{let a=-1,l=.12;for(let c of n){let u=(e.getX(o)-e.getX(c))**2+(e.getZ(o)-e.getZ(c))**2;u<l&&(l=u,a=c)}return a});s.forEach((o,a)=>{let l=r[a];l>=0&&t.setXYZ(o,t.getX(l),t.getY(l),t.getZ(l))})}var Yd=[];function I1(i){let e=new Pa(.55,.035,8.5,28,1,!0).translate(0,4.25,0);for(let[t,n,s]of[[-4.15,16714320,0],[-2.3,7999743,1.7],[2.3,16714320,3.1],[4.15,16734740,4.6]]){let r=new vt(e,new qt({transparent:!0,depthWrite:!1,side:en,blending:Ss,uniforms:{c:{value:new Ue(n)},k:{value:1}},vertexShader:"varying float h, e; void main() { h = position.y / 8.5; vec4 v = modelViewMatrix * vec4( position, 1. ); vec3 n = normalize( normalMatrix * vec3( normal.x, 0., normal.z ) ); e = abs( dot( n, normalize( - v.xyz ) ) ); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h, e; void main() { gl_FragColor = vec4( c * k * .34 * pow( clamp( e, 0., 1. ), 1.6 ) * pow( clamp( 1. - h, 0., 1. ), 1.7 ) * smoothstep( 0., .015, h ), 1. ); }"}));r.position.set(-5.3,.56,-t),r.renderOrder=3,r.frustumCulled=!1,r.userData={p:s,s:Math.sign(t),own:new Ue(n)},i.add(r),Yd.push(r)}}var m0=2,g0=2,Ju=1,L1=new Ue;function N1(i){let e=!P0||Vn.moving,t=g.lights===2,n=Vn.rooms.hall,s=(o,a)=>(o+=((a?1:0)-o)*.06,o<.01?0:o);e&&(m0+=i,g0+=i*(n.prog==="party"?2.6*n.speed:1)),Qu.uT.value=m0,Qu.uBall.value=s(Qu.uBall.value,!t&&n.ball),Ju=s(Ju,!t&&n.beams);let r=g0;Yd.forEach((o,a)=>{let{p:l,s:c,own:u}=o.userData,f=Vn.beam(a);o.visible=Ju>0&&(!g.over||g.place!=="outside"),o.material.uniforms.c.value.copy(u),o.material.uniforms.k.value=Ju*(f?1+(f[2]-1)*f[1]:1),f&&o.material.uniforms.c.value.lerp(L1.setRGB(f[0][0],f[0][1],f[0][2]),f[1]),o.rotation.set(c*(.3+.3*Math.sin(r*.21+l)),0,-.62-.22*Math.sin(r*.17+l*2),"XYZ")})}var ih=new Set,O0=(i,e)=>{for(let t of i.needs??[]){if(ih.has(t))continue;ih.add(t);let n=new Image;n.crossOrigin="anonymous",e&&(n.fetchPriority="low"),n.src=yn(t)}},x0=0;function D1(){if(clearTimeout(x0),Xs||sh.matches||navigator.connection?.saveData)return;let i=g.place;x0=setTimeout(async()=>{for(let[e]of I0[i]??[]){let t=ft[e].room;if(g.place!==i)return;if(!(Cs[t]||t==="out"||ih.has(t))){ih.add(t);try{let n=await(await fetch(`./assets/${t}.json`,{priority:"low"})).json();O0(n,!0),await(await fetch(yn(`${t}.glb`),{priority:"low"})).arrayBuffer(),await(await fetch(yn(`${t}_probe.jpg`),{priority:"low"})).blob()}catch{}}}},6e3)}var Jo=[],Ln=null;async function zr(i){return Cs[i]?Cs[i]:Cs[i]=(async()=>{let e=await tr(async()=>{let c=await fetch(`./assets/${i}.json`);if(!c.ok)throw new Error(c.status);return c.json()});O0(e);let[t,n,s]=await Promise.all([tr(()=>ch.loadAsync(yn(`${i}.glb`),c=>c.total&&Ud(.75*c.loaded/c.total))),R1(yn(`${i}_probe.jpg`)),c0(tr)]);Ln=s;let r={},o=[],a={id:i,meta:e,env:n,mats:r,group:t.scene,cut:T1(),uLM0:{value:null},uHas0:{value:0},uMask:{value:null},uBox:{value:new nt(0,0,1,1)}};t.scene.traverse(c=>{if(!c.isMesh)return;let u=(c.name+" "+c.parent.name).match(/_(A|B|V)(?=_|\s|\d|$)/)[1],f=c.material.name.replace(/\.\d+$/,""),h=u+f;i!=="out"&&u==="V"&&/pouf|velvet|pillow|leather|walnut/.test(f)&&C1(c.geometry),i==="sky"&&u==="V"&&/pouf|velvet_(wine|rust)|pillow_cream/.test(f)&&P1(c.geometry),r[h]??=qd(f,u,e,n,i,a),o.push(r[h].then(d=>{c.material=d,d.transparent&&(c.renderOrder=2)})),c.matrixAutoUpdate=!1,c.updateMatrix()}),await Promise.all(o),i==="hall"&&I1(t.scene),Ud(.95);let l={};for(let c of e.nav)l[c.name]={...c,h:Uint8Array.from(atob(c.h),u=>u.charCodeAt(0)),b:Uint8Array.from(atob(c.b),u=>u.charCodeAt(0)),c:Uint8Array.from(atob(c.c),u=>u.charCodeAt(0)),s:Uint8Array.from(atob(c.s),u=>u.charCodeAt(0))};if(s){for(let c in s.patch[i])l[c]=h0(l[c],s.patch[i][c],i==="out"?0:void 0);i==="out"&&Object.assign(l,u0(s))}if(a.nav=l,i==="out")a.sky=await tr(()=>D0.loadAsync(yn("tex/day_sky.jpg"))),a.sky.mapping=Ar,a.sky.colorSpace=Rt;else{let c=g.room;a.crowd=jn,St.attach(a,t.scene),St.restore(),St.leave(),c?.src&&St.enter(c);let u=$i[i];a.site=new He().makeRotationY(u.turn).setPosition(u.at[0],u.at[2],-u.at[1]),a.inv=a.site.clone().invert()}if(i!=="out"){let c=jn.join(a);window.__ready||!Jo?await c:Jo.push(c)}return Fe[i]=a,g.room&&Al(),a})()}var Ud=i=>Ye("#bar i").style.width=(i*100).toFixed(0)+"%",g={back:null,goal:null,roll:0,rise:0,detour:null,side:0,balk:0,jam:0,push:null,place:null,view:null,room:null,nav:null,x:0,y:0,h:0,yaw:0,pitch:0,path:null,face:null,aim:null,steer:!1,follow:!1,body:0,pace:0,phase:0,pull:0,tour:null,eye:Wd,over:!1,lights:0,lit:1,arrange:!1,doll:!1,floor:3,level:"main",dirty:new Set},ke={t:new W,az:0,pol:1,d:10},Vt={t:1,p:new W,q:new Ot,f:66},St=Dg({scene:ji,cam:Ve,canvas:on,S:g,material:qd,tex:Xo,toast:i=>_t.toast(i),onName:(i,e)=>{i.id==="hall"&&nx(e,!0)},onChange:i=>{for(let e in ft)ft[e].room===i.id&&g.dirty.add(e);g.room===i&&g.nav&&!ci(g.x,g.y)?.free&&([g.x,g.y]=El(g.x,g.y))}}),jn=Kg({gl:ch,sure:tr,material:qd,music:{get on(){return ui.on},get style(){return ui.style},beat:()=>ui.beat()},refresh:i=>St.refresh(i)}),bn=new Set,Sl=i=>Math.atan2(Math.sin(i),Math.cos(i)),sh=matchMedia("(max-width:860px)"),sr=(i,e)=>{let t=g.nav,n=Math.floor((i-t.x0)/t.cell),s=Math.floor((e-t.y0)/t.cell);return n<0||s<0||n>=t.nx||s>=t.ny?-1:n*t.ny+s};function ci(i,e){let t=sr(i,e);return t<0?null:{free:!g.nav.b[t],h:g.nav.h[t]*.005}}var Kd=()=>g.rise>.9,Od=(i,e,t=ci(g.x,g.y))=>{if(Kd()){let s=sr(i,e);return s>=0&&!g.nav.c[s]}let n=ci(i,e);return n&&n.free&&(!t||Math.abs(n.h-t.h)<.3)};function El(i,e){for(let t=0;t<4;t+=.05)for(let n=0;n<6.283;n+=.2){let s=i+t*Math.cos(n),r=e+t*Math.sin(n);if(ci(s,r)?.free)return[s,r]}return[i,e]}var Tl=0,F0=(i,e)=>Tl&&i.g&&i.g[e]&&i.g[e]!==Tl;function U1(i,e,t,n){let s=Math.hypot(t-i,n-e),r=Math.ceil(s/.04),o=ci(i,e);for(let a=1;a<=r;a++){let l=ci(i+(t-i)*a/r,e+(n-e)*a/r);if(!l||!l.free||Math.abs(l.h-o.h)>.3||Tl&&F0(g.nav,sr(i+(t-i)*a/r,e+(n-e)*a/r)))return!1;o=l}return!0}function Zd(i,e,t=1e9){let n=g.nav,s=n.nx*n.ny,r=new Float32Array(s).fill(1e9),o=new Int32Array(s).fill(-1),a=new Uint8Array(s),l=[],[c,u]=El(g.x,g.y),f=sr(c,u),h=Math.floor(f/n.ny),d=f%n.ny,m=(i-n.x0)/n.cell,b=(e-n.y0)/n.cell,p=y=>Math.hypot(Math.floor(y/n.ny)-m,y%n.ny-b),_=(y,L)=>{let P=l.push([y,L])-1;for(;P;){let D=P-1>>1;if(l[D][0]<=l[P][0])break;[l[D],l[P]]=[l[P],l[D]],P=D}},v=()=>{let y=l[0],L=l.pop();if(l.length){l[0]=L;let P=0;for(;;){let D=2*P+1;if(D>=l.length||(D+1<l.length&&l[D+1][0]<l[D][0]&&D++,l[D][0]>=l[P][0]))break;[l[D],l[P]]=[l[P],l[D]],P=D}}return y[1]},E=f,S=p(f);for(r[f]=0,_(S,f);l.length;){let y=v();if(a[y])continue;a[y]=1;let L=p(y);if(L<S&&(S=L,E=y,L<1))break;let P=Math.floor(y/n.ny),D=y%n.ny;for(let O=-1;O<2;O++)for(let H=-1;H<2;H++){let w=P+O,C=D+H;if(!O&&!H||w<0||C<0||w>=n.nx||C>=n.ny)continue;let k=w*n.ny+C;if(a[k]||n.b[k]||F0(n,k)||Math.abs(w-h)>t||Math.abs(C-d)>t||Math.abs(n.h[k]-n.h[y])>60||O&&H&&(n.b[P*n.ny+C]||n.b[w*n.ny+D]))continue;let z=r[y]+(O&&H?1.414:1);z<r[k]&&(r[k]=z,o[k]=y,_(z+p(k),k))}}let T=[];for(let y=E;y>=0;y=o[y])T.unshift([n.x0+(Math.floor(y/n.ny)+.5)*n.cell,n.y0+(y%n.ny+.5)*n.cell]);let M=[],x=0;for(;x<T.length-1;){let y=T.length-1;for(;y>x+1&&!U1(...T[x],...T[y]);)y=x+Math.max(1,(y-x)*.7|0);M.push(T[y]),x=y}return M}function Fd(i,e,t){g.push&&g.push.ux*i+g.push.uy*e<.94&&(g.push=null),g.push||(g.push={ux:i,uy:e,x:g.x,y:g.y,far:0},g.side=g.jam=g.balk=0);let n=()=>{let s=g.push;s.far=Math.max(s.far,(g.x-s.x)*s.ux+(g.y-s.y)*s.uy)};for(g.detour&&g.detour.ux*i+g.detour.uy*e<.94&&(g.detour=null);t>1e-5;){let s=g.detour;if(s){let[d,m]=s.pts[0],b=Math.hypot(d-g.x,m-g.y),p=Math.min(t,b);b>1e-6&&(g.x+=(d-g.x)/b*p,g.y+=(m-g.y)/b*p),t-=p,p>=b-1e-6&&(s.pts.shift(),s.pts.length||(g.detour=null));continue}let r=Math.min(t,.04);if(Od(g.x+i*r,g.y+e*r)){g.x+=i*r,g.y+=e*r,t-=r,g.free=(g.free||0)+r,g.free>.3&&(g.side=g.jam=0),n();continue}if(g.free=0,n(),!Kd()&&--g.balk<0){if(g.detour=O1(i,e,g.jam>1),g.detour){g.jam=0;continue}g.jam++,g.balk=15}let o=(d,m)=>[i*Math.cos(d)-e*Math.sin(d)*m,e*Math.cos(d)+i*Math.sin(d)*m],a=d=>[.3,.6,.9,1.2,1.5].find(m=>{let[b,p]=o(m,d);return Od(g.x+b*r,g.y+p*r)})??9,l=g.side,c=l?a(l):9;if(c===9){let d=a(1),m=a(-1);c=Math.min(d,m),l=d<=m?1:-1}if(c===9)return;let[u,f]=o(c,l),h=Math.max(.25,Math.cos(c));g.side=l,g.x+=u*r*h,g.y+=f*r*h,t-=r}}function O1(i,e,t){let n=g.push,s=g.nav,r=(l,c)=>(l-n.x)*n.ux+(c-n.y)*n.uy,o=r(g.x,g.y),a=[[g.x,g.y,0]];t&&a.push([n.x,n.y,o]);for(let[l,c,u]of a){let f=0,h=-9;for(let d=.3;d<7.2&&f<8;d+=.1){let m=l+i*(u+d),b=c+e*(u+d);if(!ci(m,b)?.free||d-h<.5||r(m,b)<n.far+.25)continue;h=d,f++;let _=Zd(m,b,Math.ceil((d*.5+(t?6:4.5))/s.cell)),v=_.at(-1);if(!v||Math.hypot(v[0]-m,v[1]-b)>.15||r(...v)<n.far+.15)continue;let E=0,S=g.x,T=g.y;for(let M of _)E+=Math.hypot(M[0]-S,M[1]-T),[S,T]=M;if(E<d*2+(t?5.5:3.2))return{ux:i,uy:e,pts:_}}}return null}function F1(i){if(g.over||g.detour||g.path||Kd()||!g.nav||ci(g.x,g.y)?.free)return;let[e,t]=El(g.x,g.y),n=Math.hypot(e-g.x,t-g.y),s=Math.min(n,3*i);g.rise>.5&&(g.rise=.9),n>1e-6&&(g.x+=(e-g.x)/n*s,g.y+=(t-g.y)/n*s),g.detour=null}var Jd=()=>g.nav.z+g.h+g.eye,B1=(i,e)=>Math.atan2(-(i-g.x),e-g.y);function $d(i){return{yaw:B1(i[2],i[3]),pitch:Math.atan2(i[4]-Jd(),Math.hypot(i[2]-g.x,i[3]-g.y))}}function _0(i){[g.x,g.y]=El(i[0],i[1]),g.h=ci(g.x,g.y)?.h||0,g.rise=0,g.detour=null,g.path=g.face=g.aim=null;let e=$d(i);g.yaw=g.body=e.yaw,g.pitch=e.pitch,g.pull=0,g.follow&&k1(),B0()}function B0(){let i=Fi[g.place],e=Math.tan(21*Math.PI/180),t=e*Ve.aspect;ke.t.set(i.look[0],i.look[2],-i.look[1]),ke.az=i.az,ke.pol=i.pol,ke.d=i.r*(g.place==="outside"&&Ve.aspect<1?.84:1)/Math.min(e,t*.92)}function k1(){for(let i=0;i<40&&Bd()<.95;i++){let e=g.x-Math.sin(g.yaw)*.05,t=g.y+Math.cos(g.yaw)*.05;if(!Od(e,t))break;g.x=e,g.y=t,g.h=ci(e,t).h}g.pull=Bd()}function Bd(){let i=Math.sin(g.yaw),e=Math.cos(g.yaw),t=i*2.3+e*.42,n=-e*2.3+i*.42,s=0;for(let r=1;r<=46;r++){let o=sr(g.x+t*r/46,g.y+n*r/46);if(o<0||g.nav.c[o])break;s=r/46}return s}function $o(i,e,t=null,n=!0){g.back=null;let s=sr(i,e);Tl=s>=0&&g.nav.g?.[s]||-1,g.path=Zd(i,e),Tl=0,g.face=t,g.aim=null,g.steer=n,!g.path.length&&t&&(g.aim=$d(t))}var kd=0,Cd=null,z1=new He,kr=i=>i?.site||z1,y0=i=>$i[i?.id]?.turn||0,Et={day:1,ev:0,dip:0,view:null,snap:!0},Gt=new W;function Al(){let i=kr(g.room).clone().invert();for(let e in Fe){let t=Fe[e],n=t.group,s=t===g.room;if(n.matrixAutoUpdate=!1,s?n.matrix.identity():n.matrix.copy(i).multiply(kr(t)),t.back=n.matrix.clone().invert(),n.matrixWorldNeedsUpdate=!0,n.visible=s,n.parent||ji.add(n),e!=="out"){let r=Fi[$i[e].cut],o=s?[]:r.walls;t.cut.uOutN.value=o.length,t.cut.uBk.value.set(...!s&&g.over&&r.notch||[99,99]),o.forEach(([a,l,c],u)=>t.cut.uOut.value[u].set(a,-l,c,g.over?1.4:.1))}}}function k0(i){g.room=i,Al();let e=i.id==="out";Ve.near=e&&g.over?.1:.05,Ve.far=400,Ve.updateProjectionMatrix(),Ye("#dock [data-act=arrange]").disabled=e,q0(i)}function z0(i){let e=ft[i],t=Fe[e.room],n=g.room,s=g.place;if(!t||!t.nav[e.level])return;let r=kr(t).clone().invert().multiply(kr(n)),o=y0(n)-y0(t),a=(c,u)=>(Gt.set(c,0,-u).applyMatrix4(r),[Gt.x,-Gt.z]);Gt.set(g.x,g.nav.z+g.h,-g.y).applyMatrix4(r);let l=Gt.y;g.path&&(g.path=g.path.map(c=>a(...c))),[g.x,g.y]=a(g.x,g.y),g.yaw+=o,g.body+=o,kd=o,g.face=g.aim=g.detour=g.push=null,Vt.t<1&&(Vt.t=1),t!==n&&(n.src&&St.leave?.(),t.src&&St.enter(t),k0(t)),g.place=i,g.level=e.level,g.nav=t.nav[e.level],g.h=l-g.nav.z,g.view=Object.keys(e.views)[0],Ye("#start").hidden=!0,_t.enter().then(()=>{g.place===i&&e.label!==ft[s].label&&_t.toast(e.name||e.label)}),jo(),g.goal&&uh()}function H1(){if(g.over||g.arrange||Ps)return;let i=sr(g.x,g.y),e=i<0||!g.nav.g||g.nav.b[i]?0:g.nav.g[i];if(!e)return;let t=Ln.to[e],n=ft[t].room;if(Fe[n])return z0(t);Cd!==n&&(Cd=n,_t.toast("Opening the "+ft[t].label),zr(n).catch(()=>{Cs[n]=null,_t.toast(ft[t].label+" did not load. Try again.")}).finally(()=>{Cd=null}))}var V1=["outside","halls","upper"],H0=i=>Fe[ft[i].room]?.nav[ft[i].level];function eh(i,e,t){let n=H0(i);if(!n)return i;let s=Fe[ft[i].room],r=Rd(n);s.inv&&(Gt.set(e,0,-t).applyMatrix4(s.inv),e=Gt.x,t=-Gt.z);let o=Math.floor((e-n.x0)/n.cell),a=Math.floor((t-n.y0)/n.cell);for(let l=0;l<14;l++)for(let c=-l;c<=l;c++)for(let u=-l;u<=l;u++){if(Math.max(Math.abs(c),Math.abs(u))!==l)continue;let f=o+c,h=a+u;if(f>=0&&h>=0&&f<n.nx&&h<n.ny&&r[f*n.ny+h])return i+r[f*n.ny+h]}return i}var zd=(i,e)=>[i.x0+(Math.floor(e/i.ny)+.5)*i.cell,i.y0+(e%i.ny+.5)*i.cell];function G1(){let i=Object.keys(Fe).join();if(Ln.key===i)return Ln.links;Ln.key=i;let e=Ln.links={},t=(n,s)=>{(e[n]??=new Set).add(s),(e[s]??=new Set).add(n)};for(let n of V1){let s=H0(n),r=Rd(s);if(s.g)for(let o=0;o<r.length;o++)s.g[o]&&r[o]&&t(n+r[o],eh(Ln.to[s.g[o]],...zd(s,o)))}return e}var W1=(i,e,t)=>{let n=Fe[ft[i].room];return n?.site?(Gt.set(e,0,-t).applyMatrix4(n.site),[Gt.x,-Gt.z]):[e,t]};function uh(){let i=g.goal,e=(ft[i].views[g.goalView]||Object.values(ft[i].views)[0]).v,t=g.nav,n=kr(g.room),s=(b,p)=>(Gt.set(b,0,-p).applyMatrix4(n),[Gt.x,-Gt.z]),r=eh(i,...W1(i,e[0],e[1]));if(eh(g.place,...s(g.x,g.y))===r)return g.goal=g.goalView=null,$o(e[0],e[1],e);let o=f0(G1(),r),a=El(g.x,g.y),l=[sr(...a)],c=new Uint8Array(t.b.length),u={};c[l[0]]=1;for(let b=0;b<l.length;b++){let p=l[b],_=p%t.ny;if(t.g?.[p]){u[eh(Ln.to[t.g[p]],...s(...zd(t,p)))]??=p;continue}for(let v of[p-t.ny,p+t.ny,_?p-1:-1,_<t.ny-1?p+1:-1])v>=0&&v<c.length&&!c[v]&&!t.b[v]&&Math.abs(t.h[v]-t.h[p])<=60&&(c[v]=1,l.push(v))}let f=Object.keys(u).filter(b=>b in o).sort((b,p)=>o[b]-o[p])[0];if(!f)return g.goal=null;let h=u[f],[d,m]=zd(t,h);zr(ft[Ln.to[t.g[h]]].room),$o(d,m),g.path.push([d,m])}async function v0(i){if(i.warm)return;let e=new Set;i.group.traverse(t=>{for(let n of[t.material].flat())if(n)for(let s in n)n[s]?.isTexture&&n[s].image&&e.add(n[s])});try{await Sn.compileAsync(i.group,Ve,ji)}catch(t){console.warn(t)}for(let t of e)Sn.initTexture(t),await qo(12);i.warm=!0}var Fr=!1,X1=Xs?6:17;function V0(){if(g.over||!Ln){if(g.place!=="outside")for(let t in Fe)Fe[t].group.visible=Fe[t]===g.room;return}Gt.copy(Ve.position).applyMatrix4(kr(g.room));let i=new Set([g.room.id]),e=[];if(g.place!=="outside"||g.y>-24)for(let t of Ln.doors){let n=Math.hypot(Gt.x-t.x,(Gt.y-t.z-1.4)*2,Gt.z+t.y);if(!(n>17))for(let s of[t.a,t.b]){let r=ft[s].room;e.push([n,r]),n<13&&(Fe[r]?.warm||n<1.5)&&i.add(r),Fe[r]&&!Fe[r].warm&&!Fr&&!Ps&&(Fr=!0,v0(Fe[r]).finally(()=>{Fr=!1}))}}for(let t in Fe)Fe[t].group.visible=i.has(t);if(!Fr&&!Ps&&!Jo){let t=e.sort((n,s)=>n[0]-s[0]).find(([n,s])=>n<X1&&!Fe[s]);t&&(Fr=!0,zr(t[1]).then(v0).catch(()=>{Cs[t[1]]=null}).finally(()=>setTimeout(()=>{Fr=!1},400)))}}function q1(i){let e=Et.snap,t=c=>e?1:1-Math.exp(-i*c),n=g.nav.z+g.h,s=Math.max(0,Math.min(1,(n-.5)/3)),r=g.place==="outside"?1:ir()?1-s*s*(3-2*s):0;Et.snap=!1,Et.day+=(r-Et.day)*t(4),Et.day<.004&&(Et.day=0);let o=g.place==="outside"||ir()&&Et.day>.5?"AgX":"Neutral",a=g.room.meta.look,l=o==="AgX"?Fe.out?.meta.look.exposure??a.exposure:g.room.id==="out"?-.35:a.exposure;if(o!==Et.view?(Et.dip=e?1:Et.dip+i/.16,Et.dip>=1&&(Et.view=o,Et.ev=l,Et.dip=e?0:1,Sn.toneMapping=nh?Sr:o==="AgX"?wr:Tr)):(Et.dip=Math.max(0,Et.dip-i/.45),Et.ev+=(l-Et.ev)*t(2.5)),ji.background=Et.day>.01&&Fe.out?Fe.out.sky:L0,ji.backgroundIntensity=Et.day,zn.uDay.value=g.over&&g.place==="outside"?1:Et.day,zn.uMood.value=g.over?0:(1+1.2*Et.day)*3.2,Ln?.lamps&&!g.over){Gt.copy(Ve.position).applyMatrix4(kr(g.room));let c=Ln.lamps.map(([u,f,h])=>[u,h+.55,-f,Math.hypot(u-Gt.x,(h+1-Gt.y)*2,f+Gt.z)]).sort((u,f)=>u[3]-f[3]);zn.uLamp.value.forEach((u,f)=>c[f]?u.set(c[f][0],c[f][1],c[f][2],1):u.set(0,-99,0,0));for(let u in Fe)u!=="out"&&Fe[u].cut.uLamp.value.forEach((f,h)=>{let d=zn.uLamp.value[h];Gt.set(d.x,d.y,d.z).applyMatrix4(Fe[u].inv),f.set(Gt.x,Gt.y,Gt.z,d.w)})}for(let c in Fe)c!=="out"&&(Fe[c].cut.uMood.value=zn.uMood.value);if(g.room.id==="out")for(let c of oh)c.envMapIntensity=g.room.meta.probe.range*(.35+1.75*Et.day)}var qo=i=>new Promise(e=>setTimeout(e,i)),Ps=!1;async function Oi(i,e,t){let n=ft[i].views[e]?.to;if(n)return Oi(n,e,t);let s=ft[i],r=e&&s.views[e]?e:Object.keys(s.views)[0],o=g.room&&g.place&&Fe[s.room]===g.room&&(s.room!=="out"||!g.over&&i!=="outside"&&g.place!=="outside");if(!Ps){if(g.place===i){if(g.view=r,g.over)return _0(s.views[r].v),es("eyes");Ln&&ir()?(g.goal=i,g.goalView=r,uh()):$o(s.views[r].v[0],s.views[r].v[1],s.views[r].v);return}Ps=!0,bn.clear(),g.back=null;try{g.arrange&&s.room==="out"&&Hr(!1),Fe[s.room]?g.place&&!o&&(Ye("#fade").classList.add("on"),await qo(360)):(Ye("#msg").textContent=i==="outside"?"Walking up to the building":"Opening the "+s.label,Ud(0),Ye("#load").classList.remove("off"));let a;try{a=await zr(s.room)}catch(l){console.error(l),Cs[s.room]=null,Ye("#msg").textContent="The room did not load. Reload the page to try again.",window.__ready&&_t.toast(s.label+" did not load. Try again.");return}a.src&&St.enter(a),g.room!==a&&(K1(),k0(a)),o&&hh(),g.place=i,g.level=s.level,g.nav=a.nav[s.level],g.view=r,_0(s.views[r].v),Et.snap=!0,g.over&&ir()?es("over"):g.over&&i==="outside"&&jd(),jo(),g.arrange&&St.open(),await _t.enter(),t||_t.toast(s.name||s.label),Sn.compile(ji,Ve),window.__ready=!0,D1()}finally{Ps=!1,Ye("#fade").classList.remove("on"),window.__ready&&(Ye("#load").classList.add("off"),setTimeout(()=>document.documentElement.classList.remove("still"),700))}}}var Si=0,wi=0,js=0,Pd=(i,e,t)=>Math.max(e-i,0,i-t),rh=i=>Math.hypot(Pd(i.x,-7.93,7.93),Pd(i.y,0,13.8),Pd(i.z,-15.4,15.4));function hh(){Vt.p.copy(Ve.position),Vt.q.copy(Ve.quaternion),Vt.f=Ve.fov,Vt.t=matchMedia("(prefers-reduced-motion:reduce)").matches?1:0}function Y1(i,e,t,n){hh(),ke.t.set(i,t,-e),ke.pol=Math.min(ke.pol,.6),ke.d=n}async function jd(){let i=Object.keys($i).filter(e=>!Fe[e]);i.length&&g.doll&&_t.toast("Bringing in the rooms");try{for(let e of Object.keys($i))await zr(e)}catch(e){console.error(e);for(let t of i)Fe[t]||(Cs[t]=null);return g.doll&&_t.toast("The rooms did not load. Try again."),g.doll=!1,jo()}g.place!=="outside"||!g.over||Al()}function K1(){Si=wi=zn.uOpen.value=zn.uWall.value=0}function jo(){let i=g.over&&g.doll;Ye("#shell").hidden=g.place!=="outside",Ye("#start").classList.toggle("up",g.place==="outside"),Ye("#doll").setAttribute("aria-pressed",i),Ye("#floors").hidden=!i;for(let e of document.querySelectorAll("#floors button"))e.setAttribute("aria-pressed",+e.dataset.open===g.floor)}function G0(i){Ti(),g.doll=i,g.over?i&&jd():es("over"),i&&(ke.pol>1.1||rh(Ve.position)===0)&&(Vt.t>=1&&hh(),ke.pol=Math.min(ke.pol,.9),rh(Ve.position)===0&&(ke.d=Math.max(ke.d,16))),jo()}function W0(i){i===2&&ke.pol>.62&&(hh(),ke.pol=.62),g.floor=i,jo()}var Z1=()=>g.place==="outside"&&Object.keys($i).every(i=>Fe[i]),Hn=new It,Br={},Yo={stride:[1.24,2.3],eye:1.635};Hn.visible=!1;ji.add(Hn);var wl={uL:{value:Array.from({length:4},()=>new nt)},uKz:{value:new nt(1,1,1,1)},uMix:{value:0}},oh=[],Hd=null,X0=null,J1=()=>X0??=ch.loadAsync(yn("avatar.glb")).then(i=>{i.scene.traverse(r=>{r.userData.stride&&(Yo.stride=r.userData.stride,Yo.eye=r.userData.eye),r.isMesh&&(r.frustumCulled=!1,oh.includes(r.material)||(oh.push(r.material),r.material.onBeforeCompile=o=>{Object.assign(o.uniforms,wl),o.fragmentShader=Sd+o.fragmentShader.replace("#include <lights_fragment_maps>",st.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","iblIrradiance += relight( getIBLIrradiance( geometryNormal ) );").replace("radiance += iblRadiance;","radiance += relight( iblRadiance );"))}))}),Hd=new Ao(i.scene);for(let r of i.animations){let o=Br[r.name]=Hd.clipAction(r);o.play().setEffectiveWeight(+(r.name==="idle")),r.name!=="idle"&&o.setEffectiveTimeScale(0)}Hn.add(i.scene);let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,32);n.addColorStop(0,"rgba(0,0,0,.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new vt(new ri(.95,.95),new jt({map:new _o(e),transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.02,Hn.add(s),g.room&&q0(g.room)}).catch(i=>console.warn("Guest model unavailable",i));function q0(i){for(let e of oh)e.envMap=i.env,e.envMapIntensity=i.meta.probe.range*(i.meta.room==="out"?2.1:7.5),e.needsUpdate=!0}function $1(i){if(Hn.visible=g.follow||g.over,!Hn.visible)return;let e=g.eye/Yo.eye,t=g.pace/e,n=(o,a)=>{let l=Math.max(0,Math.min(1,(t-o)/(a-o)));return l*l*(3-2*l)},s=n(.05,.7),r=n(2,2.9);if(Hn.position.set(g.x,g.nav.z+g.h,-g.y),Hn.rotation.y=g.body,Hn.scale.setScalar(e),!!Br.walk){g.phase=(g.phase+t*i/(Yo.stride[0]+(Yo.stride[1]-Yo.stride[0])*r))%1;for(let o of["walk","stride"])Br[o].time=g.phase*Br[o].getClip().duration;Br.idle.setEffectiveWeight(1-s),Br.walk.setEffectiveWeight(s*(1-r)),Br.stride.setEffectiveWeight(s*r),Hd.update(i)}}var th={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],KeyD:[1,0]},M0={KeyC:"camera",KeyO:"over",KeyL:"arrange",KeyT:"tour",KeyN:"snap",KeyP:"people",KeyB:"guide",KeyG:"lights",KeyJ:"music",KeyM:"plan",KeyK:"color",KeyH:"fold",KeyI:"tags"},j1=()=>!!document.querySelector("dialog[open]"),Ti=()=>{g.goal=g.goalView=null,ep(),Ye("#start").hidden=!0};function fh(i){g.eye=Math.max(1.067,Math.min(2.439,Math.round(i/.0254)*.0254)),Ye("#eye output").textContent=dl(g.eye);try{localStorage.setItem("velvet-lodge-eye",g.eye)}catch{}}function es(i){if(i==="over"&&ir())g.back={place:g.place,x:g.x,y:g.y,h:g.h,yaw:g.yaw,pitch:g.pitch,body:g.body},g.doll=!0,g.floor=g.place==="upper"?3:2,b0("outside"),ke.t.set(g.x,g.h+.6,-g.y),ke.az=.72,ke.pol=.62,ke.d=24;else if(i!=="over"&&g.back){let e=g.back;g.back=null,b0(e.place),Object.assign(g,e),delete g.back,g.back=null}g.place&&(Vt.p.copy(Ve.position),Vt.q.copy(Ve.quaternion),Vt.f=Ve.fov,Vt.t=matchMedia("(prefers-reduced-motion:reduce)").matches?1:0),g.over=i==="over",g.follow=i==="follow",g.pull=0,bn.clear(),g.over&&(g.path=g.aim=null);for(let e of["eyes","follow","over"])_t.press(e,e===i);Ye("#eye").hidden=g.over,Ye("#lift").hidden=!1,g.rise=0,g.room&&(Al(),Ve.near=g.room.id==="out"&&g.over?.1:.05,Ve.updateProjectionMatrix()),g.place==="outside"&&g.over&&jd(),jo()}function b0(i){g.path=g.aim=g.detour=null,g.place=i,g.level=ft[i].level,g.nav=g.room.nav[g.level],g.view=Object.keys(ft[i].views)[0],_t.enter()}function Hr(i=!g.arrange){g.arrange=i,i?(Ti(),g.over||es("over"),St.open()):St.close(),document.body.classList.toggle("arranging",i),Ye("#arrange").hidden=!i,_t.press("arrange",i),Y0()}function Y0(){let i=innerWidth,e=innerHeight;g.arrange?sh.matches?Ve.setViewOffset(i,e,0,e*.16,i,e):Ve.setViewOffset(i,e,-164,0,i,e):Ve.clearViewOffset()}g.spot=()=>{let i=new Ms;i.setFromCamera(new xe(0,0),Ve);let e=i.ray.origin,t=i.ray.direction,n=(g.nav.z-e.y)/t.y;return g.over&&n>0?{x:e.x+t.x*n,y:-(e.z+t.z*n)}:{x:g.x-Math.sin(g.yaw)*1.6,y:g.y+Math.cos(g.yaw)*1.6}};addEventListener("keydown",i=>{if(!(j1()||/INPUT|TEXTAREA/.test(i.target.tagName))){if(g.arrange&&(i.metaKey||i.ctrlKey)&&i.code==="KeyZ")return i.preventDefault(),St.undo();if(!(i.metaKey||i.ctrlKey||i.altKey)){if(g.arrange){if(i.code==="Escape")return St.deselect()||Hr(!1);if(St.selected){if(i.code==="KeyR")return St.turn(i.shiftKey?-15:15);if(/^(Delete|Backspace)$/.test(i.code))return i.preventDefault(),St.remove();if(/^Arrow/.test(i.code)){i.preventDefault();let e=g.over?ke.az+Math.PI/2:g.yaw+Math.PI/2,t=Math.round((e+{ArrowUp:0,ArrowLeft:Math.PI/2,ArrowDown:Math.PI,ArrowRight:-Math.PI/2}[i.code])/(Math.PI/2))*Math.PI/2;return St.nudge(.05*Math.round(Math.cos(t)),.05*Math.round(Math.sin(t)))}}}if(M0[i.code]&&!i.repeat)return i.preventDefault(),ph(M0[i.code]);if(i.code==="BracketLeft"||i.code==="BracketRight")return fh(g.eye+(i.code==="BracketLeft"?-.0508:.0508));th[i.code]||/^Arrow|^Key[QE]$/.test(i.code)||/^Page(Up|Down)$/.test(i.code)?(i.preventDefault(),bn.add(i.code),g.path=g.aim=null,Ti()):/^Shift/.test(i.code)&&bn.add(i.code)}}});addEventListener("keyup",i=>bn.delete(i.code));addEventListener("blur",()=>bn.clear());var rn=null,nr=new Map,Qs=null,Q1={out:[45,.2,24,45]},Rl=()=>{let i=Xd[g.room.id],e=Q1[g.room.id],t=ke.t;e?(t.x=Math.max(-e[0],Math.min(e[0],t.x)),t.y=Math.max(e[1],Math.min(e[2],t.y)),t.z=Math.max(-e[3],Math.min(e[3],t.z))):(t.x=Math.max(i.min[0]-4,Math.min(i.max[0]+4,t.x)),t.y=Math.max(0,Math.min(i.max[1]+4,t.y)),t.z=Math.max(i.min[2]-4,Math.min(i.max[2]+4,t.z)))},K0=()=>2*Math.max(ke.d,4)*Math.tan(Ve.fov*Math.PI/360)/innerHeight,S0=(i,e)=>{let t=K0(),n=Math.sin(ke.az),s=Math.cos(ke.az),r=1/Math.max(.35,Math.abs(Math.cos(ke.pol)));ke.t.x-=i*t*s+e*t*r*n,ke.t.z-=-i*t*n+e*t*r*s,Rl()},ew=(i,e)=>{let t=K0();ke.t.x-=i*t*Math.cos(ke.az),ke.t.z+=i*t*Math.sin(ke.az),ke.t.y+=e*t,Rl()},w0=2,Id=new Ms,T0=new W,Z0=(i,e=innerWidth/2,t=innerHeight/2)=>{Id.setFromCamera(T0.set(e/innerWidth*2-1,1-t/innerHeight*2,0),Ve);let n=Id.ray.origin,s=Id.ray.direction,r=Ve.getWorldDirection(T0),o=Math.min(g.place==="outside"?90:60,ke.d*i),a=ke.t.clone().sub(n).dot(r)/Math.max(.2,s.dot(r));o>=w0?(a>0&&ke.t.lerp(n.clone().addScaledVector(s,a),1-o/ke.d),ke.d=o):(ke.t.addScaledVector(s,Math.max(ke.d,4)*(1-i)),ke.d=w0),Rl()};function tw(i,e){let t=8*Math.tan(Ve.fov*Math.PI/360)/innerHeight,n=-i*t;g.path=g.aim=g.face=null,g.steer=!1,Qd(e*t),n&&Fd(Math.cos(g.yaw)*Math.sign(n),Math.sin(g.yaw)*Math.sign(n),Math.abs(n))}on.addEventListener("contextmenu",i=>i.preventDefault());on.addEventListener("mousedown",i=>i.button===1&&i.preventDefault());on.addEventListener("auxclick",i=>i.preventDefault());on.addEventListener("pointerdown",i=>{if(g.nav){nr.set(i.pointerId,[i.clientX,i.clientY]);try{on.setPointerCapture(i.pointerId)}catch{}if(nr.size===2){St.up(),rn=null,Qs=null;return}nr.size>2||(rn={x:i.clientX,y:i.clientY,id:i.pointerId,d:0,b:i.ctrlKey?2:i.button,ctrl:i.ctrlKey,pan:i.button===1||i.shiftKey,lift:i.button===2||i.ctrlKey||i.altKey,piece:g.arrange&&i.button===0&&!i.shiftKey&&!i.altKey&&!i.ctrlKey&&St.down(i)},on.classList.add("drag"))}});on.addEventListener("pointermove",i=>{if(nr.has(i.pointerId)&&nr.set(i.pointerId,[i.clientX,i.clientY]),nr.size===2){let[s,r]=[...nr.values()],o={d:Math.hypot(s[0]-r[0],s[1]-r[1]),x:(s[0]+r[0])/2,y:(s[1]+r[1])/2};Qs&&(g.over?(Z0(Qs.d/o.d),S0(o.x-Qs.x,o.y-Qs.y)):$0((Qs.d-o.d)*.1)),Qs=o;return}if(!rn||i.pointerId!==rn.id)return;let e=i.clientX-rn.x,t=i.clientY-rn.y,n=Ve.fov*Math.PI/180/innerHeight;if(rn.d+=Math.abs(e)+Math.abs(t),rn.x=i.clientX,rn.y=i.clientY,!(rn.d<6)){if(rn.piece)return St.move(i);if(Ti(),g.over){rn.lift||i.buttons&2?ew(e,t):rn.pan?S0(e,t):(ke.az-=e*.0055,ke.pol=Math.max(.02,Math.min(2.3,ke.pol-t*.0045)));return}if(i.buttons&2||rn.ctrl)return tw(e,t);g.steer=!1,g.aim=null,g.yaw+=e*n,g.pitch=Math.max(-1.35,Math.min(1.35,g.pitch+t*n))}});var J0=i=>{if(nr.delete(i.pointerId),Qs=null,on.classList.remove("drag"),rn?.piece)St.up();else if(rn&&rn.b===0&&rn.d<6&&i.type==="pointerup"&&g.nav){if(g.arrange&&St.deselect()){rn=null;return}let e=new Ms;e.setFromCamera(new xe(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Ve);let t=e.ray.origin,n=e.ray.direction,s=(g.nav.z+g.h-t.y)/n.y;!g.arrange&&s>0&&s<(g.over||g.place==="outside"?90:18)&&(Ti(),$o(t.x+n.x*s,-(t.z+n.z*s),null,!1))}rn=null};on.addEventListener("pointerup",J0);on.addEventListener("pointercancel",J0);var $0=i=>{g.fov=Math.max(38,Math.min(80,(g.fov||66)+i))};on.addEventListener("wheel",i=>{if(i.preventDefault(),!g.nav)return;let e=i.deltaY*(i.deltaMode?16:1);if(g.over)return Z0(Math.exp(Math.max(-60,Math.min(60,e))*.0022),i.clientX,i.clientY);if(i.ctrlKey)return $0(e*.2);Math.abs(e)<Math.abs(i.deltaX)||(Ti(),g.path=g.aim=g.face=null,g.steer=!1,g.roll=Math.max(-2.5,Math.min(2.5,(g.roll*e>0?0:g.roll)-Math.max(-120,Math.min(120,e))*.006)))},{passive:!1});function Qd(i){i&&(g.rise=Math.max(.4-g.eye,Math.min(ir()?2.75-g.eye:Xd[g.room.id].max[1]-.3+(g.place==="outside"?10:0)-Jd(),g.rise+i)))}function j0(i){let e=0,t=0,n=0;for(let M of bn)th[M]&&(e+=th[M][0],t+=th[M][1]),(M==="ArrowLeft"||M==="KeyQ")&&n++,(M==="ArrowRight"||M==="KeyE")&&n--;let s=g.over&&bn.size;if(!g.over){let M=(...x)=>x.some(y=>bn.has(y))?1:0;Qd((M("PageUp","Up")-M("PageDown","Down"))*(g.place==="outside"?5:1.6)*i)}g.over&&(n=0),g.yaw+=n*1.6*i;let r=0,o=0,a=bn.has("ShiftLeft")||bn.has("ShiftRight"),l=g.x,c=g.y,u=0,f=0;if(kd=0,s){let M=(...D)=>D.some(O=>bn.has(O))?1:0;e=M("KeyD","ArrowRight")-M("KeyA","ArrowLeft");let x=M("KeyE","PageUp","Up")-M("KeyQ","PageDown","Down"),y=Math.max(3,ke.d*.4)*(a?2.5:1)*i,L=Math.sin(ke.az),P=Math.cos(ke.az);(e||t||x)&&(ke.t.x+=(e*P-t*L)*y,ke.t.z+=(-e*L-t*P)*y,ke.t.y+=x*Math.max(2,Math.min(6,ke.d*.12))*(a?2.5:1)*i,Rl()),e=t=0}let h=g.over?null:ci(g.x,g.y),d=h?.free?Math.max(.12,Math.min(1,.12/Math.abs(h.h-g.h||.01))):1;if(e||t){let M=Math.hypot(e,t),x=Math.sin(g.yaw),y=Math.cos(g.yaw),L=(a?3:1.5)*(g.place==="outside"?1.7:1);r=(e*y-t*x)/M*L,o=(e*x+t*y)/M*L,Fd(r/L,o/L,L*i*d)}else if(g.path){let M=(a?3:1.7)*(g.place==="outside"?2.4:1)*i*d;for(;M>0&&g.path.length;){let[x,y]=g.path[0],L=Math.hypot(x-g.x,y-g.y);L<=M?(g.x=x,g.y=y,M-=L,g.path.shift()):(g.x+=(x-g.x)/L*M,g.y+=(y-g.y)/L*M,M=0)}g.path.length||(g.path=null,g.face&&(g.aim=$d(g.face)),g.face=null)}if((g.over||g.path)&&(g.roll=0),g.roll){let M=Math.abs(g.roll)<.01?g.roll:g.roll*(1-Math.exp(-i*8)),x=Math.sign(M);g.roll-=M,Math.abs(g.roll)<1e-4&&(g.roll=0),Fd(-Math.sin(g.yaw)*x,Math.cos(g.yaw)*x,Math.min(Math.abs(M)*(g.place==="outside"?2:1),7*i*d))}if(!e&&!t&&!rn&&!g.roll&&(g.detour=g.push=null),F1(i),l!==g.x||c!==g.y){u=g.x-l,f=g.y-c;let M=ci(g.x,g.y);M?.free&&(g.h+=(M.h-g.h)*(1-Math.exp(-i*10)))}H1();let m=u||f?kd:0,b=u*Math.cos(m)-f*Math.sin(m),p=u*Math.sin(m)+f*Math.cos(m),_=Math.hypot(b,p),v=M=>1-Math.exp(-i*M);if(g.pace+=(_/Math.max(i,1e-4)-g.pace)*v(10),_>1e-4){let M=Math.atan2(-b,p);g.body+=Sl(M-g.body)*v(9),g.path&&g.steer&&(g.yaw+=Sl(M-g.yaw)*v(2.6),g.pitch+=(-.04-g.pitch)*v(1.6))}else if(g.aim){let M=Sl(g.aim.yaw-g.yaw),x=g.aim.pitch-g.pitch;g.yaw+=M*v(3),g.pitch+=x*v(3),g.body+=Sl(g.aim.yaw-g.body)*v(4),Math.abs(M)+Math.abs(x)<.004&&(g.aim=null)}if(!_){let M=ci(g.x,g.y);M?.free&&(g.h+=(M.h-g.h)*v(10))}let E=g.x,S=g.y;if(g.follow){let M=Math.sin(g.yaw),x=Math.cos(g.yaw),y=M*2.3+x*.42,L=-x*2.3+M*.42,P=Bd();g.pull+=(P-g.pull)*v(P<g.pull?14:3),E+=y*g.pull,S+=L*g.pull}Ve.position.set(E,Jd()+g.rise,-S),Ve.rotation.set(g.pitch,g.yaw,0);let T=g.fov||66;if(g.over){let M=Math.sin(ke.pol);Ve.position.set(ke.t.x+ke.d*M*Math.sin(ke.az),Math.max(.12,ke.t.y+ke.d*Math.cos(ke.pol)),ke.t.z+ke.d*M*Math.cos(ke.az)),Ve.lookAt(ke.t),ke.pol<.03&&(Ve.rotation.z=0),T=42}if(Vt.t<1){Vt.t=Math.min(1,Vt.t+i/.9);let M=Vt.t*Vt.t*(3-2*Vt.t);Ve.position.lerpVectors(Vt.p,Ve.position,M),Ve.quaternion.slerpQuaternions(Vt.q,Ve.quaternion,M),T=Vt.f+(T-Vt.f)*M}Ve.fov!==T&&(Ve.fov=T,Ve.updateProjectionMatrix()),Ve.updateMatrixWorld(),V0(),nw(i),q1(i),Q0(),$1(i),(g.follow&&g.pull<.5||g.over&&Vt.t<.4)&&(Hn.visible=!1)}function nw(i){let e=!!(g.over&&g.doll&&Z1()),t=matchMedia("(prefers-reduced-motion:reduce)").matches;wi=e?Math.min(1,wi+i/.9):Math.max(0,wi-i/.9),t&&(wi=e?1:0),zn.uWall.value=wi*wi*(3-2*wi);let n=e?1:0;Si=n>Si?Math.min(1,Si+i/1.5):Math.max(0,Si-i/1.1),t&&(Si=n);let s=Si*Si*(3-2*Si);if(zn.uOpen.value=s,js=(g.floor===2?1:0)>js?Math.min(1,js+i/.8):Math.max(0,js-i/.8),zn.uLow.value=js,g.place!=="outside"||!g.over)zn.uIn.value=0;else{zn.uIn.value=g.over&&rh(Ve.position)===0?1:0;for(let a in $i)Fe[a]&&(Fe[a].group.visible=(wi>0||g.over&&rh(Ve.position)<3)&&!((a==="sky"||a==="rebekah")&&js>.3&&Si>.3));let o=Ve.position;zn.uSide.value.set(o.x>7.6?1:0,o.x<-7.6?1:0,o.z>15?1:0,o.z<-15?1:0)}}var iw=new W;function E0(i,e,t,n){let s=i.cut;if(s.uKeep.value=0,s.uN.value=0,s.uTop.value=99,!!n){t.y>e.top&&(s.uTop.value=e.top);for(let[r,o,a,l]of e.walls)t.x*r-t.z*o>a&&s.uPl.value[s.uN.value++].set(r,-o,a,l)}}function Q0(){let i=Ve.position,e=g.over?Vt.t:1-Vt.t,t=g.over||Vt.t<1,n=g.place==="outside";Sn.toneMappingExposure=2**Et.ev*(1-.94*Math.min(1,Et.dip))*(Et.view==="AgX"?1:g.lit)*(1+(n?0:g.place==="sky"?.7:.2)*(t?e:0))*(nh?nh[ir()&&Et.view==="Neutral"?"halls":Et.view]??1:1),g.room.cut.uCam.value.copy(Ve.matrixWorld),E0(g.room,Fi[g.place],i,t);for(let s in Fe)Fe[s]!==g.room&&Fe[s].cut.uCam.value.multiplyMatrices(Fe[s].back,Ve.matrixWorld);if(!g.over){for(let s in Fe)Fe[s]!==g.room&&(Fe[s].cut.uN.value=0,Fe[s].cut.uTop.value=99,Fe[s].cut.uKeep.value=0);return}if(n){for(let s in $i)if(Fe[s]){E0(Fe[s],Fi[$i[s].cut],iw.copy(i).applyMatrix4(Fe[s].inv),wi>0);for(let o=0;o<Fe[s].cut.uN.value;o++)Fe[s].cut.uPl.value[o].w=Math.min(Fe[s].cut.uPl.value[o].w,.03);Fe[s].cut.uKeep.value=s==="hall"?1:0;let r=Fi[$i[s].cut].top;Fe[s].cut.uTop.value=Si===0?99:js>0&&s==="hall"?Math.min(r,6.7+(2.15-6.7)*js):r}}}function sw(i){let e=$s[i],t=innerWidth/innerHeight,n=Math.max(e.h,e.w/t),s=new oi(-n*t/2,n*t/2,n/2,-n/2,.01,30),r=ft[i].room==="hall",o=g.room.cut,a=Fi[i].plan,l=W;s.matrixAutoUpdate=!1,s.matrix.makeBasis(r?new l(0,0,-1):new l(1,0,0),r?new l(-1,0,0):new l(0,0,-1),new l(0,1,0)).setPosition(e.c[0],a+6,-e.c[1]),s.updateMatrixWorld(!0);let c=Qi.passes[0],u=Hn.visible,f=Sn.toneMappingExposure;c.camera=s,o.uCam.value.copy(s.matrixWorld),o.uN.value=0,o.uTop.value=a,Hn.visible=!1,Sn.toneMappingExposure=f*1.6,lh.pause(()=>jn.without(()=>Qi.render()));let h=document.createElement("canvas");h.height=Math.min(1200,on.height),h.width=Math.round(h.height*e.w/e.h);let d=on.width*e.w/(n*t),m=on.height*e.h/n;return h.getContext("2d").drawImage(on,(on.width-d)/2,(on.height-m)/2,d,m,0,0,h.width,h.height),c.camera=Ve,o.uCam.value.copy(Ve.matrixWorld),Hn.visible=u,Sn.toneMappingExposure=f,h}function rw(){for(let i of[...g.dirty])ft[i].room===g.room?.id&&(g.dirty.delete(i),_t.setPlan(i,St.pristine()&&!Vn.custom(g.room.id)?null:sw(i)))}var Ld=[["outside","Pearl Street"],["outside","Stained glass"],["outside","Front door"],["ballroom","Entrance"],["ballroom","The Bar"],["ballroom","Stained glass"],["ballroom","Window lounge"],["ballroom","Stage"],["mezzanine","Balcony"],["mezzanine","Card table"],["mezzanine","View from the balcony"],["sky","Entrance"],["sky","Brass tables"],["sky","Plant wall"],["sky","City windows"],["sky","Music corner"],["rebekah","Entrance"],["rebekah","Leather sofas"],["rebekah","Wing chairs"],["rebekah","Wine corner"],["pool","Entrance"],["pool","Velvet tables"],["pool","Leather lounge"],["closets","Entrance"],["closets","Closets"]];function ep(){g.tour&&(g.tour=null,_t.press("tour",!1))}async function ex(){g.arrange&&Hr(!1),g.over&&es("follow");let i=g.tour={};_t.press("tour",!0),Ye("#start").hidden=!0;let e=()=>g.tour===i,t=Math.max(0,Ld.findIndex(([n])=>n===g.place));for(let[n,s]of[...Ld.slice(t),...Ld.slice(0,t)]){if(!e())return;for(;Ps;)await qo(100);let r=n!==g.place;if(await Oi(n,s,!0),!e())return;for(_t.toast(s==="Entrance"||s==="Pearl Street"?ft[n].label:s),r&&await qo(600);e()&&(g.path||g.aim);)await qo(120);e()&&await qo(2600)}e()&&(ep(),_t.toast("Look around as long as you like"))}var ui=Qg(),ow={hall:[-6.4,0],sky:[4.7,-5]},Vn=$g({S:g,PLACES:ft,music:ui,toast:i=>_t.toast(i),changed:i=>{clearTimeout(Vn.wait),Vn.wait=setTimeout(()=>{for(let e in ft)i.includes(ft[e].room)&&!Vn.rooms[ft[e].room].prog&&g.dirty.add(e)},900)}});function aw(){if(!ui.on)return;let i=ow[g.room.id],e=Ve.position;if(!i)return ui.hear(g.place==="outside"?14:ir()?Math.max(4,Math.min(14,Math.hypot(e.x-.9,e.y-5,e.z+7)*.8)):9,0,!0);let t=i[0]-e.x,n=i[1]+e.z,s=Math.hypot(t,n),r=Ve.matrixWorld.elements;ui.hear(s,(t*r[0]-n*r[2])/(s+1.5),!1)}var tx={"Cocktail party":["Velvet",null],"Dance party":["Velvet","party"],"Show night":["Velvet",null],Dinner:["Candlelit",null],Ceremony:["Rose gold",null]},Zo=!1,Vd=i=>{ui.on!==i&&ui.toggle(),Ye("#mood [data-act=music]").setAttribute("aria-pressed",ui.on)};function nx(i,e){let t=tx[i],n=i==="Dance party";ui.style=n?"dance":"lounge",e&&(Vn.mood(...t||[]),n&&!ui.on?(Vd(!0),Zo=!0):!n&&Zo&&(Vd(!1),Zo=!1),_t.toast(t?i+(n?": music on":""):i)),dh()}var ix=()=>Object.entries(St.events("hall")).filter(([,i])=>i.tag);function dh(){let i=Fe.hall?g.room?.id==="hall"?St.name.replace(" (edited)",""):Fe.hall.lname||"As designed":"As designed";Ye("#events").replaceChildren(...[["Everyday",{all:!0}],...ix()].map(([e,t])=>{let n=document.createElement("button"),s=t.all?!tx[i]:i===e;return n.type="button",n.textContent=t.all?"No event":e,n.setAttribute("aria-pressed",s),n.onclick=()=>{n.blur(),sx(t.all?"As designed":e)},n})),Ye("#eventnote").textContent=St.events("hall")[i]?.note||"Pick an event. The furniture, guests, lights and music change together."}async function sx(i){g.room?.id!=="hall"&&await Oi("ballroom","Entrance"),g.arrange&&Hr(!1),await St.choose(i),dh()}function ph(i){if(i==="camera"&&es(g.over?"eyes":g.follow?"over":"follow"),(i==="eyes"||i==="follow"||i==="over")&&(i==="over"&&g.over&&B0(),es(i)),i==="arrange"&&(g.room.id==="out"?_t.toast("Go into a room to arrange furniture"):Hr()),i==="tour"&&(g.tour?(ep(),g.path=null):ex()),i==="people"&&jn.toggle().then(e=>{_t.press("people",e),_t.toast(["ballroom","mezzanine","sky","outside"].includes(g.place)?e?"People shown":"People hidden":"Guests are in the Ballroom and Sky Lounge: "+(e?"shown":"hidden"))}),i==="guide"&&(bn.clear(),Ye("#guide").showModal()),i==="plan"&&(bn.clear(),_t.plan()),i==="color"){let e=Ye("#corner"),t=!e.classList.contains("tucked")&&Ye("#t-color").getAttribute("aria-selected")==="true";Pl(t?"plan":"color")}if(i==="fold"&&lw(),i==="tags"&&rx(document.body.classList.contains("notags"),!0),i==="music"){Zo=!1;let e=ui.toggle();Ye("#mood [data-act=music]").setAttribute("aria-pressed",e),_t.toast(e?"Music on":"Music off")}i==="lights"&&(g.lights=(g.lights+1)%ju.length,_t.toast(g.place==="outside"?ju[g.lights][0]+" inside":ju[g.lights][0]),Ye("#mood [data-act=lights]").dataset.level=g.lights),i==="snap"&&(Qi.render(),on.toBlob(e=>{if(!e)return _t.toast("The picture could not be saved");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`odd-fellows-${g.place}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),_t.toast("Picture saved")},"image/png"))}var ah=["rooms","mood","corner","dock","eye"],Vr=document.createElement("button");Vr.className="tuck";Vr.dataset.tuck="rooms";Vr.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';Vr.setAttribute("aria-label","Collapse the room list");Vr.setAttribute("aria-expanded","true");var tp=(i,e)=>{try{localStorage.setItem("velvet-lodge-"+i,e)}catch{}},Gd=i=>{try{return localStorage.getItem("velvet-lodge-"+i)}catch{return null}},Cl=i=>Ye("#"+i).classList.contains("tucked");function Qo(i,e){let t=Ye("#"+i),n=i==="rooms"?Vr:t.querySelector(".tuck");t.classList.toggle("tucked",e),n.setAttribute("aria-expanded",!e),n.setAttribute("aria-label",n.getAttribute("aria-label").replace(/^\w+/,e?"Open":"Collapse")),tp("folded",ah.filter(Cl).join())}function lw(){let i=ah.some(e=>!Cl(e));for(let e of ah)Qo(e,i);_t.toast(i?"Controls folded. Press H to open them":"Controls open")}function rx(i,e){document.body.classList.toggle("notags",!i),_t.press("tags",i),tp("tags",i?1:0),e&&_t.toast(i?"Tags shown":"Tags hidden")}function Pl(i){for(let e of document.querySelectorAll(".tabs [data-tab]")){let t=e.dataset.tab===i;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,Ye("#p-"+e.dataset.tab).hidden=!t}Cl("corner")&&Qo("corner",!1),tp("tab",i),Vn.sync(),i==="events"&&dh()}document.addEventListener("click",i=>{let e=i.target.closest(".tuck");e&&(Qo(e.dataset.tuck,!Cl(e.dataset.tuck)),e.blur())});Ye(".tabs").addEventListener("click",i=>{let e=i.target.closest("[data-tab]");e&&(e.getAttribute("aria-selected")==="true"&&!Cl("corner")?Qo("corner",!0):Pl(e.dataset.tab))});Ye(".tabs").addEventListener("keydown",i=>{let e={ArrowRight:1,ArrowLeft:-1}[i.key],t=["plan","color","scenes","events"],n=t.indexOf(document.activeElement.dataset.tab);if(e&&n>=0){i.preventDefault();let s=t[(n+e+4)%4];Pl(s),Ye("#t-"+s).focus()}});var _t=(()=>{let i=Ye("#signs"),e=Ye("#compass"),t=e.getContext("2d"),n=Ye("#mini canvas"),s=n.getContext("2d"),r=Ye("#plan canvas"),o=r.getContext("2d"),a={},l=[],c,u=0,f=w=>a[w]??=tr(()=>new vr().loadAsync(yn($s[w].src+".jpg"))).catch(()=>null),h={},d=new W,m=(w,C,k)=>{let z=document.createElement("button");return z.textContent=w,z.onclick=C,k&&(z.className=k),z},b=()=>$s[g.place].north-(g.over?ke.az:g.yaw),p=()=>$s[g.place].north-g.body,_={},v=()=>_[g.place]||h[g.place];function E(w,C,k,z,q){w.save(),w.translate(C,k),w.rotate(q),w.beginPath(),w.moveTo(0,-z),w.lineTo(z*.72,z*.8),w.lineTo(0,z*.42),w.lineTo(-z*.72,z*.8),w.closePath(),w.fillStyle="#ffe2a8",w.strokeStyle="#210b06",w.lineWidth=z*.22,w.stroke(),w.fill(),w.restore()}function S(){let w=e.width,C=e.height,k=b(),z=760,q=1.25;t.clearRect(0,0,w,C),t.lineCap="round",t.shadowColor="rgba(0,0,0,.8)",t.shadowBlur=8;let B=(N,U)=>{let X=N*.52;return[w/2+Math.sin(X)*U,C-30-z+Math.cos(X)*U]};t.strokeStyle="#d9a65a",t.lineWidth=2,t.beginPath();for(let N=-1;N<=1.001;N+=.05){let[U,X]=B(N,z);N===-1?t.moveTo(U,X):t.lineTo(U,X)}t.stroke();for(let N=0;N<360;N+=15){let U=Sl(N*Math.PI/180-k)/q;if(Math.abs(U)>.97)continue;let X=N%90===0;t.globalAlpha=Math.min(1,(1-Math.abs(U))*3);let[J,Y]=B(U,z),[ne,he]=B(U,z-(X?0:N%45?9:16));X?(t.font=`${N?34:42}px "Iowan Old Style",Palatino,Georgia,serif`,t.textAlign="center",t.fillStyle=N?"#f6e7cb":"#ffd896",t.fillText("NESW"[N/90],J,Y-10)):(t.beginPath(),t.moveTo(J,Y),t.lineTo(ne,he),t.stroke())}t.globalAlpha=1,t.fillStyle="#ffe2a8",t.beginPath(),t.moveTo(w/2,C-24),t.lineTo(w/2+9,C-8),t.lineTo(w/2-9,C-8),t.fill()}function T(w,C,k,z){w.fillStyle="#ffd896",w.strokeStyle="#210b06",w.lineWidth=z*.4;for(let q of l)if(!q.door){let[B,N]=$s[g.place].to(q.p[0],q.p[1]);w.beginPath(),w.arc(C(B),k(N),z,0,7),w.stroke(),w.fill()}}function M(){let w=$s[g.place],C=n.width,k=C/(w.span||7.5),[z,q]=w.to(g.x,g.y);s.fillStyle="#120506",s.fillRect(0,0,C,C);let B=w.w*k,N=w.h*k,U=Y=>C/2+(Y-z)*B,X=Y=>C/2+(Y-q)*N;v()&&s.drawImage(v(),U(0),X(0),B,N),T(s,U,X,6),s.save(),s.translate(C/2,C/2),s.rotate(g.over?p():b());let J=s.createRadialGradient(0,0,0,0,0,C*.36);J.addColorStop(0,"rgba(255,226,168,.55)"),J.addColorStop(1,"rgba(255,226,168,0)"),s.fillStyle=J,s.beginPath(),s.moveTo(0,0),s.arc(0,0,C*.36,-Math.PI/2-.55,-Math.PI/2+.55),s.fill(),s.restore(),E(s,C/2,C/2,17,g.over?p():b()),s.font='30px "Iowan Old Style",Palatino,Georgia,serif',s.textAlign="center",s.lineWidth=6,s.strokeStyle="#120506",s.strokeText("N",C/2,36),s.fillStyle="#ffd896",s.fillText("N",C/2,36)}function x(){let w=$s[g.place];r.height=1200,r.width=Math.round(1200*w.w/w.h),v()&&o.drawImage(v(),0,0,r.width,r.height);let C=B=>B*r.width,k=B=>B*r.height;o.font='34px "Iowan Old Style",Palatino,Georgia,serif',o.textAlign="center";for(let B of l)if(!B.door){let[N,U]=w.to(B.p[0],B.p[1]),X=o.measureText(B.t).width/2+8,J=Math.max(X,Math.min(r.width-X,C(N))),Y=k(w.to(g.x,g.y)[1]),ne=C(w.to(g.x,g.y)[0]),he=Math.abs(ne-J)<X+24&&Math.abs(Y-k(U))<56,fe=Math.max(40,he?Y-52:k(U));o.lineWidth=9,o.strokeStyle="rgba(18,5,6,.92)",o.lineJoin="round",o.strokeText(B.t,J,fe),o.fillStyle="#ffe2a8",o.fillText(B.t,J,fe)}let[z,q]=w.to(g.x,g.y);E(o,C(z),k(q),30,b())}function y(){let w=ft[g.place],C=w.part||g.place;Ye("#plan h2").textContent=w.name||w.label,Ye("#places").replaceChildren(...Object.keys(ft[C].views).map(k=>m(k,()=>{Ye("#plan").close(),Ti(),Oi(C,k)}))),Ye("#plan").showModal(),x()}r.addEventListener("click",w=>{let C=r.getBoundingClientRect(),[k,z]=$s[g.place].from((w.clientX-C.left)/C.width,(w.clientY-C.top)/C.height);Ye("#plan").close(),Ti(),$o(k,z)});async function L(){let w=ft[g.place];h[g.place]=await f(g.place),Ye("#rooms").replaceChildren(...Object.entries(ft).map(([C,k])=>{let z=m(k.name||k.label,()=>{if(C===g.place&&!g.over&&Ye("#rooms").classList.contains("tucked"))return Qo("rooms",!1);Ti(),C!==g.place&&Oi(C)});return z.setAttribute("aria-pressed",C===g.place),z}),Vr),Vn.sync();{let C=Ye("#rooms"),k=C.querySelector("[aria-pressed=true]");k&&(C.scrollLeft=k.offsetLeft-(C.clientWidth-k.offsetWidth)/2)}l=[...Object.entries(w.views).filter(([,C])=>C.sign).map(([C,k])=>({t:C,p:k.sign,f:()=>Oi(g.place,C)})),...I0[g.place].map(([C,k,z])=>({t:z||"To the "+ft[C].label,p:k,door:!0,f:()=>Oi(C)})),...g.place==="outside"?Object.entries(M1).map(([C,k])=>({t:ft[C].label,p:k,door:!0,open:!0,fl:{ballroom:0,pool:2,closets:2}[C]??3,f:()=>{es("follow"),Oi(C)}})):[],...g.place==="outside"?Object.entries(b1).flatMap(([C,k])=>Object.entries(k).map(([z,q])=>({t:z.trim(),p:q,door:!0,open:!0,spot:!0,fl:+C,f:()=>Y1(q[0],q[1],q[2]-.8,9)}))):[]];for(let C of l)C.b=m(C.t,()=>{Ti(),C.f()},C.door?"room off":"off");i.replaceChildren(...l.map(C=>C.b));for(let C of l)C.w=C.b.offsetWidth,C.hh=C.b.offsetHeight}function P(){if(!g.place||!l.length)return;let w=innerWidth,C=innerHeight,k=sh.matches,z=H();if(g.arrange){for(let q of l)q.b.classList.add("off");St.draw(),++u%2&&(k||S(),n.offsetParent&&M());return}for(let q of l)d.set(q.p[0],q.p[2],-q.p[1]),q.d=d.distanceTo(Ve.position),d.project(Ve),q.x=(d.x+1)/2*w,q.y=(1-d.y)/2*C,q.on=d.z<1&&q.d>1.9&&!(q.d>(g.over?110:g.place==="outside"?34:k?9:15))&&(q.open?g.over&&Math.max(Si,wi)>.8&&(!q.fl||q.fl===g.floor):!(g.over&&q.door)&&!(g.place==="outside"&&wi>0));for(let q of[...l].sort((B,N)=>B.d-N.d)){let B=q.open?1:Math.max(.78,Math.min(1.06,6/q.d)),N=q.w*B/2,U=q.y-q.hh*B-14,X=[q.x-N,U,q.x+N,q.y];q.on&&(X[0]<4||X[2]>w-4||U<4||q.y>C-4||z.some(J=>X[0]<J[2]+6&&X[2]>J[0]-6&&X[1]<J[3]+6&&X[3]>J[1]-6))&&(q.on=!1),q.on&&z.push(X),q.b.classList.toggle("off",!q.on),q.on&&(q.b.style.transform=`translate(${(q.x-q.w/2).toFixed(1)}px,${(q.y-q.hh-14).toFixed(1)}px) scale(${B.toFixed(3)})`)}St.draw(),++u%2&&(k||S(),n.offsetParent&&M())}let D=[],O=0;function H(){return O++%20===0&&(D=[Ye("#toast").classList.contains("on")?"#toast":"#rooms","#rooms","#dock","#mood","#corner","#eye","#lift","#start","#shell",...sh.matches?[]:["#compass"]].map(Ye).filter(w=>w.getClientRects().length).map(w=>{let C=w.getBoundingClientRect();return[C.left,C.top,C.right,C.bottom]})),[...D]}return{enter:L,draw:P,plan:y,setPlan:(w,C)=>{_[w]=C},press:(w,C)=>Ye(`[data-act=${w}]`).setAttribute("aria-pressed",C),toast:w=>{let C=Ye("#toast");C.textContent=w,C.classList.add("on"),clearTimeout(c),c=setTimeout(()=>C.classList.remove("on"),2600)},list:()=>l}})();for(let i of["#dock","#mood"])Ye(i).addEventListener("click",e=>{let t=e.target.closest("button");t?.dataset.act&&(t.dataset.act!=="tour"&&(Ye("#start").hidden=!0),ph(t.dataset.act),t.blur())});Ye("#eye").addEventListener("click",i=>{let e=i.target.closest("button");e&&!e.dataset.tuck&&(e.dataset.d||(g.rise=0),fh(e.dataset.d?g.eye+ +e.dataset.d:Wd),e.blur())});Ye("#arrange [data-done]").onclick=()=>Hr(!1);Ye("#mini").onclick=()=>ph("plan");Ye("#walkin").onclick=()=>{if(Ti(),on.focus(),g.place==="outside"){if(!Ln||g.over)return Oi("halls");g.goal="ballroom",uh()}};Ye("#doll").onclick=i=>{G0(!(g.over&&g.doll)),i.currentTarget.blur()};Ye("#floors").addEventListener("click",i=>{let e=i.target.closest("button");e&&(e.blur(),W0(+e.dataset.open))});for(let i of document.querySelectorAll("#lift button")){let e=i.dataset.lift,t=()=>bn.delete(e);i.addEventListener("pointerdown",n=>{Ti(),bn.add(e);try{i.setPointerCapture(n.pointerId)}catch{}});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,t);i.addEventListener("contextmenu",n=>n.preventDefault()),i.addEventListener("click",n=>{if(n.detail)i.blur();else{let s=e==="Up"?.5:-.5;g.over?(ke.t.y+=s,Rl()):Qd(s)}})}Ye("#tourin").onclick=()=>ex();for(let i of document.querySelectorAll("dialog"))i.querySelector("[data-close]").onclick=()=>i.close(),i.addEventListener("click",e=>e.target===i&&i.close());function np(){let i=innerWidth,e=innerHeight;!i||!e||(Ve.aspect=i/e,Y0(),Ve.updateProjectionMatrix(),Sn.setPixelRatio(Ko),Sn.setSize(i,e,!1),Qi.setPixelRatio(Ko),Qi.setSize(i,e))}_t.press("people",jn.on);rx(Gd("tags")!=="0");{let i=Gd("tab"),e=(Gd("folded")||"").split(",");(i==="color"||i==="scenes"||i==="events")&&Pl(i);for(let t of ah)e.includes(t)&&Qo(t,!0)}addEventListener("resize",np);np();var A0=[0,0,0],bl=[],$u=0;function cw(i){if(!vl)return;let e=g.room.id,t=Vn.u(e),n=t?.uL.value,s=Fe.hall,r=g.lit;for(let o=0;o<3;o++)A0[o]=(n?n[0].getComponent(o)*.55+n[1].getComponent(o)*.25+n[2].getComponent(o)*.5:[.9,.4,.18][o])*r;if(bl.length=0,e==="hall"){if(jn.on)for(let o of jn.stage.all)for(let a of o.body.children)a.isMesh&&bl.push(a);if(jn.fest.on)for(let o of jn.fest.bodies())bl.push(o);Hn.visible&&Hn.traverse(o=>o.isSkinnedMesh&&bl.push(o))}lh.before({dt:i,indoors:g.place!=="outside",over:g.over||Vt.t<1,colors:A0,beams:Yd,casters:bl,top:9,id:e,cuts:o=>{let a=[];for(let l in Fe)Fe[l]!==g.room&&Fe[l].group.visible&&(Fe[l].group.visible=!1,a.push(Fe[l].group));for(let l in Fe){let c=Fe[l];c===g.room?c.cut.uCam.value.copy(o.matrixWorld):c.cut.uCam.value.multiplyMatrices(c.back,o.matrixWorld)}return()=>{for(let l of a)l.visible=!0;for(let l in Fe){let c=Fe[l];c===g.room?c.cut.uCam.value.copy(Ve.matrixWorld):c.cut.uCam.value.multiplyMatrices(c.back,Ve.matrixWorld)}}}})}var Nd=0,Dd=0,R0=0;window.__lodge={fx:lh,DIAL:Or,FILM:nh,bloom:N0,S:g,O:ke,SKY:Et,keys:bn,plans:St,mode:es,pass:z0,loadRoom:zr,walkThere:i=>{g.goal=i,uh()},near:V0,regroup:Al,WAY:()=>Ln,arrange:Hr,setEye:fh,cam:Ve,go:Oi,act:ph,walkTo:$o,route:Zd,renderer:Sn,step:j0,hud:_t,PLACES:ft,ready:Fe,light:Vn,tab:Pl,setDoll:G0,setFloor:W0,SHELL:zn,folk:jn,fps:0};Sn.setAnimationLoop(i=>{let e=Math.min(.05,(i-Nd)/1e3||0);if(Dd+=i-Nd,Nd=i,Vn.tick(e),N1(e),Fe.hall&&jn.on&&Fe.hall.group.visible&&jn.stage.tick(e),Fe.hall&&jn.fest.on&&Fe.hall.group.visible&&jn.fest.tick(e,g.place==="ballroom"&&!g.over?[g.x,g.y]:null),g.room){let t=Vn.u(g.room.id);if(t){for(let n=0;n<4;n++)wl.uL.value[n].copy(t.uL.value[n]);wl.uKz.value.copy(t.uKz.value),wl.uMix.value=t.uMix.value}else wl.uMix.value=0}if(g.lit+=(ju[g.lights][1]-g.lit)*(1-Math.exp(-e*3.2)),!(!g.nav||Ps&&!window.__ready)&&(j0(e),g.dirty.size&&!St.dragging&&(Ve.updateMatrixWorld(),rw(),Q0()),cw(e),Qi.render(),_t.draw(),aw(),++R0===60)){let t=Dd/60;if(window.__lodge.fps=1e3/t,R0=0,Dd=0,$u=t>22&&!document.hidden&&!Fr&&!Ps&&!Jo&&!g.over?$u+1:0,$u>2&&lh.ease()){$u=0;return}t>30&&Ko>1&&!document.hidden&&(Ko=Math.max(1,Ko*.8),np())}});var C0=(()=>{try{return+localStorage.getItem("velvet-lodge-eye")}catch{return 0}})();fh(C0>1?C0:Wd);es({eyes:"eyes",overview:"over"}[er.get("camera")]||(er.get("view")==="overview"?"over":"follow"));var uw=(()=>{try{return{hall:"ballroom",sky:"sky",rebekah:"rebekah",pool:"pool",closets:"closets"}[JSON.parse(atob(location.hash.match(/layout=([\w-]+)/)[1].replace(/-/g,"+").replace(/_/g,"/")))[0]]}catch{return null}})();await Oi(ft[er.get("room")]?er.get("room"):uw||Object.keys(ft).find(i=>ft[i].views[er.get("view")])||"ballroom",er.get("view"));Ye("#start").hidden=er.has("view")||g.over;g.place!=="outside"&&(Ye("#walkin").textContent="Look around");{let i=St.name.replace(" (edited)",""),e=ix().find(([,t])=>t.tag===er.get("event"));e?(await sx(e[0]),Zo&&(Vd(!1),Zo=!1)):g.room?.id==="hall"&&nx(i),dh()}J1();Promise.allSettled([...Jo,X0]).then(()=>{Jo=null});g.place==="outside"&&!navigator.connection?.saveData&&setTimeout(()=>zr("hall").catch(()=>{Cs.hall=null}),1500);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
