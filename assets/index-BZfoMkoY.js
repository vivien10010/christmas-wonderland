(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Al="180",Kd=0,u0=1,Qd=2,Eu=1,Tu=2,ri=3,Ui=0,nn=1,Le=2,hi=0,Li=1,Jn=2,d0=3,f0=4,tf=5,Qi=100,ef=101,nf=102,sf=103,rf=104,of=200,af=201,cf=202,lf=203,Tc=204,Ac=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,vf=213,xf=214,Rc=0,Cc=1,Pc=2,Gs=3,Lc=4,Dc=5,Ic=6,Uc=7,Au=0,_f=1,yf=2,Di=0,bf=1,Mf=2,wf=3,Ru=4,Sf=5,Ef=6,Tf=7,Cu=300,Ws=301,Xs=302,Zo=303,Nc=304,ua=306,rs=1e3,is=1001,Fc=1002,Mn=1003,Af=1004,Jr=1005,je=1006,wa=1007,$n=1008,Rf=1008,Bn=1009,Pu=1010,Lu=1011,Lr=1012,Rl=1013,Ni=1014,Yn=1015,Oi=1016,Cl=1017,Pl=1018,Dr=1020,Du=35902,Iu=35899,Uu=1021,Nu=1022,_n=1023,Ir=1026,Ur=1027,da=1028,Ll=1029,Fu=1030,Dl=1031,Il=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,Oc=35840,kc=35841,zc=35842,Bc=35843,Vc=36196,Hc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,$c=37811,Yc=37812,jc=37813,Zc=37814,Jc=37815,Kc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,ll=36285,hl=36286,Cf=3200,Pf=3201,Ou=0,Lf=1,Ri="",Ne="srgb",qs="srgb-linear",Jo="linear",_e="srgb",ms=7680,p0=519,Df=512,If=513,Uf=514,ku=515,Nf=516,Ff=517,Of=518,kf=519,m0=35044,Nr=35048,g0="300 es",jn=2e3,Ko=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let v0=1234567;const _r=Math.PI/180,Fr=180/Math.PI;function hs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ul(i,t){return(i%t+t)%t}function zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bf(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function Vf(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Hf(i,t=1){return t-Math.abs(Ul(i,t*2)-t)}function Gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qf(i,t){return i+Math.random()*(t-i)}function $f(i){return i*(.5-Math.random())}function Yf(i){i!==void 0&&(v0=i);let t=v0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jf(i){return i*_r}function Zf(i){return i*Fr}function Jf(i){return(i&i-1)===0&&i!==0}function Kf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ge={DEG2RAD:_r,RAD2DEG:Fr,generateUUID:hs,clamp:Qt,euclideanModulo:Ul,mapLinear:zf,inverseLerp:Bf,lerp:yr,damp:Vf,pingpong:Hf,smoothstep:Gf,smootherstep:Wf,randInt:Xf,randFloat:qf,randFloatSpread:$f,seededRandom:Yf,degToRad:jf,radToDeg:Zf,isPowerOfTwo:Jf,ceilPowerOfTwo:Kf,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:tp,normalize:Qe,denormalize:Ds};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*_,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const M=Math.sqrt(x),b=Math.atan2(M,g*v);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}const y=a*v;if(c=c*m+f*y,l=l*m+d*y,h=h*m+p*y,u=u*m+_*y,m===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(x0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(x0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new U,x0=new Ze;class jt{constructor(t,e,n,s,r,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],x=s[4],y=s[7],M=s[2],b=s[5],E=s[8];return r[0]=o*_+a*v+c*M,r[3]=o*m+a*x+c*b,r[6]=o*g+a*y+c*E,r[1]=l*_+h*v+u*M,r[4]=l*m+h*x+u*b,r[7]=l*g+h*y+u*E,r[2]=f*_+d*v+p*M,r[5]=f*m+d*x+p*b,r[8]=f*g+d*y+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new jt;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){const i=Qo("canvas");return i.style.display="block",i}const _0={};function Or(i){i in _0||(_0[i]=!0,console.warn(i))}function np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const y0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){const i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:y0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:y0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const ue=ip();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class sp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Qo("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rp=0;class Nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let op=0;const Aa=new U;class Oe extends Ks{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=is,s=is,r=je,o=$n,a=_n,c=Bn,l=Oe.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=hs(),this.name="",this.source=new Nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Cu;Oe.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(d+1)/2,M=(g+1)/2,b=(h+f)/4,E=(u+_)/4,C=(p+m)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=E/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Oe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ap{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bu extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cp extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Qr.subVectors(this.max,nr),vs.subVectors(t.a,nr),xs.subVectors(t.b,nr),_s.subVectors(t.c,nr),vi.subVectors(xs,vs),xi.subVectors(_s,xs),Hi.subVectors(vs,_s);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return!Ra(e,vs,xs,_s,Qr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,vs,xs,_s,Qr))?!1:(to.crossVectors(vi,xi),e=[to.x,to.y,to.z],Ra(e,vs,xs,_s,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new U,new U,new U,new U,new U,new U,new U,new U],Ln=new U,Kr=new Vn,vs=new U,xs=new U,_s=new U,vi=new U,xi=new U,Hi=new U,nr=new U,Qr=new U,to=new U,Gi=new U;function Ra(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const lp=new Vn,ir=new U,Ca=new U;class fi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Ca)),this.expandByPoint(ir.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new U,Pa=new U,eo=new U,_i=new U,La=new U,no=new U,Da=new U;class $s{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pa.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Pa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=_i.dot(this.direction),c=-_i.dot(eo),l=_i.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pa).addScaledVector(eo,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){La.subVectors(e,t),no.subVectors(n,t),Da.crossVectors(La,no);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const c=a*this.direction.dot(no.crossVectors(_i,no));if(c<0)return null;const l=a*this.direction.dot(La.cross(_i));if(l<0||c+l>o)return null;const h=-a*_i.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),yi.crossVectors(n,un),yi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),yi.crossVectors(n,un)),yi.normalize(),io.crossVectors(un,yi),s[0]=yi.x,s[4]=io.x,s[8]=un.x,s[1]=yi.y,s[5]=io.y,s[9]=un.y,s[2]=yi.z,s[6]=io.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],x=n[7],y=n[11],M=n[15],b=s[0],E=s[4],C=s[8],w=s[12],S=s[1],P=s[5],F=s[9],H=s[13],W=s[2],X=s[6],z=s[10],j=s[14],q=s[3],ot=s[7],mt=s[11],wt=s[15];return r[0]=o*b+a*S+c*W+l*q,r[4]=o*E+a*P+c*X+l*ot,r[8]=o*C+a*F+c*z+l*mt,r[12]=o*w+a*H+c*j+l*wt,r[1]=h*b+u*S+f*W+d*q,r[5]=h*E+u*P+f*X+d*ot,r[9]=h*C+u*F+f*z+d*mt,r[13]=h*w+u*H+f*j+d*wt,r[2]=p*b+_*S+m*W+g*q,r[6]=p*E+_*P+m*X+g*ot,r[10]=p*C+_*F+m*z+g*mt,r[14]=p*w+_*H+m*j+g*wt,r[3]=v*b+x*S+y*W+M*q,r[7]=v*E+x*P+y*X+M*ot,r[11]=v*C+x*F+y*z+M*mt,r[15]=v*w+x*H+y*j+M*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=u*m*l-_*f*l+_*c*d-a*m*d-u*c*g+a*f*g,x=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,y=h*_*l-p*u*l+p*a*d-o*_*d-h*a*g+o*u*g,M=p*u*c-h*_*c-p*a*f+o*_*f+h*a*m-o*u*m,b=e*v+n*x+s*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=v*E,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*g-n*f*g)*E,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*g+n*c*g)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*g+e*f*g)*E,t[6]=(p*c*r-o*m*r-p*s*l+e*m*l+o*s*g-e*c*g)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=y*E,t[9]=(p*u*r-h*_*r-p*n*d+e*_*d+h*n*g-e*u*g)*E,t[10]=(o*_*r-p*a*r+p*n*l-e*_*l-o*n*g+e*a*g)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=M*E,t[13]=(h*_*s-p*u*s+p*n*f-e*_*f-h*n*m+e*u*m)*E,t[14]=(p*a*s-o*_*s-p*n*c+e*_*c+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=c*l,x=c*h,y=c*u,M=n.x,b=n.y,E=n.z;return s[0]=(1-(_+g))*M,s[1]=(d+y)*M,s[2]=(p-x)*M,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+x)*E,s[9]=(m-v)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const l=1/r,h=1/o,u=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===jn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===jn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ko)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new U,Dn=new Ct,hp=new U(0,0,0),up=new U(1,1,1),yi=new U,io=new U,un=new U,M0=new Ct,w0=new Ze;class sn{constructor(t=0,e=0,n=0,s=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return M0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(M0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return w0.setFromEuler(this),this.setFromQuaternion(w0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dp=0;const S0=new U,bs=new Ze,ni=new Ct,so=new U,sr=new U,fp=new U,pp=new Ze,E0=new U(1,0,0),T0=new U(0,1,0),A0=new U(0,0,1),R0={type:"added"},mp={type:"removed"},Ms={type:"childadded",child:null},Ia={type:"childremoved",child:null};class De extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new U,e=new sn,n=new Ze,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new jt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(T0,t)}rotateZ(t){return this.rotateOnAxis(A0,t)}translateOnAxis(t,e){return S0.copy(t).applyQuaternion(this.quaternion),this.position.add(S0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(T0,t)}translateZ(t){return this.translateOnAxis(A0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(sr,so,this.up):ni.lookAt(so,sr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ni),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(R0),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(R0),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new U(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new U,ii=new U,Ua=new U,si=new U,ws=new U,Ss=new U,C0=new U,Na=new U,Fa=new U,Oa=new U,ka=new ge,za=new ge,Ba=new ge;class Fn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ii.subVectors(n,e),Ua.subVectors(t,e);const o=In.dot(In),a=In.dot(ii),c=In.dot(Ua),l=ii.dot(ii),h=ii.dot(Ua),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ka.setScalar(0),za.setScalar(0),Ba.setScalar(0),ka.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(za,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ii.subVectors(t,e),In.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ws.subVectors(s,n),Ss.subVectors(r,n),Na.subVectors(t,n);const c=ws.dot(Na),l=Ss.dot(Na);if(c<=0&&l<=0)return e.copy(n);Fa.subVectors(t,s);const h=ws.dot(Fa),u=Ss.dot(Fa);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ws,o);Oa.subVectors(t,r);const d=ws.dot(Oa),p=Ss.dot(Oa);if(p>=0&&d<=p)return e.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ss,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return C0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(C0,a);const g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(ws,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Ul(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Va(o,r,t+1/3),this.g=Va(o,r,t),this.b=Va(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ue.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ne){ue.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(ro);const n=yr(bi.h,ro.h,e),s=yr(bi.s,ro.s,e),r=yr(bi.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new pt;pt.NAMES=Vu;let gp=0;class Qs extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Li,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yn extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ci=vp();function vp(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function xp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ci.floatView[0]=i;const t=ci.uint32View[0],e=t>>23&511;return ci.baseTable[e]+((t&8388607)>>ci.shiftTable[e])}function _p(i){const t=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[t]+(i&1023)]+ci.exponentTable[t],ci.floatView[0]}class yp{static toHalfFloat(t){return xp(t)}static fromHalfFloat(t){return _p(t)}}const Ie=new U,oo=new at;let bp=0;class ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=m0,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==m0&&(t.usage=this.usage),t}}class Mp extends ce{constructor(t,e,n){super(new Int16Array(t),e,n)}}class Hu extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gu extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wp=0;const En=new Ct,Ha=new De,Es=new U,dn=new Vn,rr=new Vn,Be=new U;class le extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Gu:Hu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,rr.min),dn.expandByPoint(Be),Be.addVectors(dn.max,rr.max),dn.expandByPoint(Be)):(dn.expandByPoint(rr.min),dn.expandByPoint(rr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(t,l),Be.add(Es)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,h=new U,u=new U,f=new at,d=new at,p=new at,_=new U,m=new U;function g(C,w,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(_),a[w].add(_),a[S].add(_),c[C].add(m),c[w].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,w=v.length;C<w;++C){const S=v[C],P=S.start,F=S.count;for(let H=P,W=P+F;H<W;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new U,y=new U,M=new U,b=new U;function E(C){M.fromBufferAttribute(s,C),b.copy(M);const w=a[C];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(b,w);const P=y.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,w=v.length;C<w;++C){const S=v[C],P=S.start,F=S.count;for(let H=P,W=P+F;H<W;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new ce(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const P0=new Ct,Wi=new $s,ao=new fi,L0=new U,co=new U,lo=new U,ho=new U,Ga=new U,uo=new U,D0=new U,fo=new U;class ne extends De{constructor(t=new le,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ga.fromBufferAttribute(u,t),o?uo.addScaledVector(Ga,h):uo.addScaledVector(Ga.sub(e),h))}e.add(uo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(ao.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ao,L0)===null||Wi.origin.distanceToSquared(L0)>(t.far-t.near)**2))&&(P0.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(P0),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=x;y<M;y+=3){const b=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=po(this,g,t,n,l,h,u,b,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=po(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=x;y<M;y+=3){const b=y,E=y+1,C=y+2;s=po(this,g,t,n,l,h,u,b,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=m,x=m+1,y=m+2;s=po(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sp(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(fo);return l<e.near||l>e.far?null:{distance:l,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,co),i.getVertexPosition(c,lo),i.getVertexPosition(l,ho);const h=Sp(i,t,e,n,co,lo,ho,D0);if(h){const u=new U;Fn.getBarycoord(D0,co,lo,ho,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,u,new at)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,u,new at)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Fn.getNormal(co,lo,ho,f.normal),h.face=f,h.barycoord=u}return h}class gi extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(_,m,g,v,x,y,M,b,E,C,w){const S=y/E,P=M/C,F=y/2,H=M/2,W=b/2,X=E+1,z=C+1;let j=0,q=0;const ot=new U;for(let mt=0;mt<z;mt++){const wt=mt*P-H;for(let Vt=0;Vt<X;Vt++){const se=Vt*S-F;ot[_]=se*v,ot[m]=wt*x,ot[g]=W,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[g]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Vt/E),u.push(1-mt/C),j+=1}}for(let mt=0;mt<C;mt++)for(let wt=0;wt<E;wt++){const Vt=f+wt+X*mt,se=f+wt+X*(mt+1),ae=f+(wt+1)+X*(mt+1),ie=f+(wt+1)+X*mt;c.push(Vt,se,ie),c.push(se,ae,ie),q+=6}a.addGroup(d,q,w),d+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ys(i[e]);for(const s in n)t[s]=n[s]}return t}function Ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Tp={clone:Ys,merge:tn};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}let Xu=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const Mi=new U,I0=new at,U0=new at;class mn extends Xu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,I0,U0),e.subVectors(U0,I0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class qu extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new mn(Ts,As,t,e);r.layers=this.layers,this.add(r);const o=new mn(Ts,As,t,e);o.layers=this.layers,this.add(o);const a=new mn(Ts,As,t,e);a.layers=this.layers,this.add(a);const c=new mn(Ts,As,t,e);c.layers=this.layers,this.add(c);const l=new mn(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class $u extends Oe{constructor(t=[],e=Ws,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yu extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $u(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:hi});r.uniforms.tEquirect.value=e;const o=new ne(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=je),new qu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Se extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ol{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ju extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ki extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr extends ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rs=new Ct,N0=new Ct,mo=[],F0=new Vn,Pp=new Ct,or=new ne,ar=new fi;class Cn extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),F0.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(F0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ar.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),N0.multiplyMatrices(n,Rs),or.matrixWorld=N0,or.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){const c=mo[o];c.instanceId=r,c.object=this,e.push(c)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,da,Yn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new U,Lp=new U,Dp=new jt;class Ji{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xa.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new fi,Ip=new at(.5,.5),go=new U;class kl{constructor(t=new Ji,e=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],x=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,g-p,M-v).normalize(),s[1].setComponents(l+o,d+h,g+p,M+v).normalize(),s[2].setComponents(l+a,d+u,g+_,M+x).normalize(),s[3].setComponents(l-a,d-u,g-_,M-x).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,g-m,M-y).normalize();else if(s[4].setComponents(l-c,d-f,g-m,M-y).normalize(),e===jn)s[5].setComponents(l+c,d+f,g+m,M+y).normalize();else if(e===Ko)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=Ip.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Up extends Qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const O0=new Ct,ul=new $s,vo=new fi,xo=new U;class us extends De{constructor(t=new le,e=new Up){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;O0.copy(s).invert(),ul.copy(t.ray).applyMatrix4(O0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=l.getX(p);xo.fromBufferAttribute(u,m),k0(xo,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)xo.fromBufferAttribute(u,p),k0(xo,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function k0(i,t,e,n,s,r,o){const a=ul.distanceSqToPoint(i);if(a<e){const c=new U;ul.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $r extends Oe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zl extends Oe{constructor(t,e,n=Ni,s,r,o,a=Mn,c=Mn,l,h=Ir,u=1){if(h!==Ir&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Zu extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ds extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function v(){const y=new U,M=new U;let b=0;const E=(e-t)/n;for(let C=0;C<=r;C++){const w=[],S=C/r,P=S*(e-t)+t;for(let F=0;F<=s;F++){const H=F/s,W=H*c+a,X=Math.sin(W),z=Math.cos(W);M.x=P*X,M.y=-S*n+m,M.z=P*z,u.push(M.x,M.y,M.z),y.set(X,E,z).normalize(),f.push(y.x,y.y,y.z),d.push(H,1-S),w.push(p++)}_.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const S=_[w][C],P=_[w+1][C],F=_[w+1][C+1],H=_[w][C+1];(t>0||w!==0)&&(h.push(S,P,H),b+=3),(e>0||w!==r-1)&&(h.push(P,F,H),b+=3)}l.addGroup(g,b,0),g+=b}function x(y){const M=p,b=new at,E=new U;let C=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=s;F++){const W=F/s*c+a,X=Math.cos(W),z=Math.sin(W);E.x=w*z,E.y=m*S,E.z=w*X,u.push(E.x,E.y,E.z),f.push(0,S,0),b.x=X*.5+.5,b.y=z*.5*S+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){const H=M+F,W=P+F;y===!0?h.push(W,W+1,H):h.push(W+1,W,H),C+=3}l.addGroup(g,C,y===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fa extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new U,y=new U,M=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],x),d(e[b+1],y),d(e[b+2],M),c(x,y,M,v)}function c(v,x,y,M){const b=M+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const w=v.clone().lerp(y,C/b),S=x.clone().lerp(y,C/b),P=b-C;for(let F=0;F<=P;F++)F===0&&C===b?E[C][F]=w:E[C][F]=w.clone().lerp(S,F/P)}for(let C=0;C<b;C++)for(let w=0;w<2*(b-C)-1;w++){const S=Math.floor(w/2);w%2===0?(f(E[C][S+1]),f(E[C+1][S]),f(E[C][S])):(f(E[C][S+1]),f(E[C+1][S+1]),f(E[C+1][S]))}}function l(v){const x=new U;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const y=m(v)/2/Math.PI+.5,M=g(v)/Math.PI+.5;o.push(y,1-M)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],y=o[v+2],M=o[v+4],b=Math.max(x,y,M),E=Math.min(x,y,M);b>.9&&E<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){const v=new U,x=new U,y=new U,M=new U,b=new at,E=new at,C=new at;for(let w=0,S=0;w<r.length;w+=9,S+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),M.copy(v).add(x).add(y).divideScalar(3);const P=m(M);_(b,S+0,v,P),_(E,S+2,x,P),_(C,S+4,y,P)}}function _(v,x,y,M){M<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.vertices,t.indices,t.radius,t.details)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new Ct;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bl extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Np extends Bl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const _o=new U,qa=new Vl,$a=new Vl,Ya=new Vl;class zr extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_o.subVectors(s[0],s[1]).add(s[0]),l=_o);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),$a.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),Ya.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$a.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ya.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qa.calc(c),$a.calc(c),Ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function z0(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Fp(i,t){const e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function kp(i,t){return i*i*t}function br(i,t,e,n){return Fp(i,t)+Op(i,e)+kp(i,n)}function zp(i,t){const e=1-i;return e*e*e*t}function Bp(i,t){const e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function Mr(i,t,e,n,s){return zp(i,t)+Bp(i,e)+Vp(i,n)+Hp(i,s)}class Ju extends Kn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,s.x,r.x,o.x,a.x),Mr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gp extends Kn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,s.x,r.x,o.x,a.x),Mr(t,s.y,r.y,o.y,a.y),Mr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ku extends Kn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends Kn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Kn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Kn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(z0(a,c.x,l.x,h.x,u.x),z0(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var ta=Object.freeze({__proto__:null,ArcCurve:Np,CatmullRomCurve3:zr,CubicBezierCurve:Ju,CubicBezierCurve3:Gp,EllipseCurve:Bl,LineCurve:Ku,LineCurve3:Wp,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:td,SplineCurve:ed});class Xp extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ta[s.type]().fromJSON(s))}return this}}class B0 extends Xp{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ku(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Qu(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ju(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ed(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Bl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hl extends B0{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new B0().fromJSON(s))}return this}}function qp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=nd(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Jp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Br(r,o,e,a,c,l,0),o}function nd(i,t,e,n,s){let r;if(s===c1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=V0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=V0(o/n|0,i[o],i[o+1],r);return r&&js(r,r.next)&&(Hr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(js(e,e.next)||Re(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&n1(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Yp(i,n,s,r):$p(i)){t.push(c.i,i.i,l.i),Hr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jp(os(i),t),Br(i,t,e,n,s,r,2)):o===2&&Zp(i,t,e,n,s,r):Br(os(i),t,e,n,s,r,1);break}}}function $p(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&gr(s,a,r,c,o,l,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),g=dl(d,p,t,e,n),v=dl(_,m,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&gr(a,h,c,u,l,f,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&gr(a,h,c,u,l,f,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!js(n,s)&&sd(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Hr(e),Hr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Zp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r1(o,a)){let c=rd(o,a);o=os(o,o.next),c=os(c,c.next),Br(o,t,e,n,s,r,0),Br(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=nd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(s1(l))}s.sort(Kp);for(let r=0;r<s.length;r++)e=Qp(s[r],e);return e}function Kp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qp(i,t){const e=t1(i,t);if(!e)return t;const n=rd(e,i);return os(n,n.next),os(e,e.next)}function t1(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(js(i,e))return e;do{if(js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&id(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&e1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function e1(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function n1(i,t,e,n){let s=i;do s.z===0&&(s.z=dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function id(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&id(i,t,e,n,s,r,o,a)}function r1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!o1(i,t)&&(Vr(i,t)&&Vr(t,i)&&a1(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||js(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function js(i,t){return i.x===t.x&&i.y===t.y}function sd(i,t,e,n){const s=bo(Re(i,t,e)),r=bo(Re(i,t,n)),o=bo(Re(e,n,i)),a=bo(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||o===0&&yo(e,i,n)||a===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function o1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function a1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rd(i,t){const e=fl(i.i,i.x,i.y),n=fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function V0(i,t,e,n){const s=fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class l1{static triangulate(t,e,n=2){return qp(t,e,n)}}class Fs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Fs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];H0(t),G0(n,t);let o=t.length;e.forEach(H0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,G0(n,e[c]);const a=l1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function H0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function G0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pa extends le{constructor(t=new Hl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:h1;let x,y=!1,M,b,E,C;g&&(x=g.getSpacedPoints(h),y=!0,f=!1,M=g.computeFrenetFrames(h,!1),b=new U,E=new U,C=new U),f||(m=0,d=0,p=0,_=0);const w=a.extractPoints(l);let S=w.shape;const P=w.holes;if(!Fs.isClockWise(S)){S=S.reverse();for(let st=0,et=P.length;st<et;st++){const tt=P[st];Fs.isClockWise(tt)&&(P[st]=tt.reverse())}}function H(st){const tt=10000000000000001e-36;let Q=st[0];for(let gt=1;gt<=st.length;gt++){const ct=gt%st.length,vt=st[ct],Jt=vt.x-Q.x,Yt=vt.y-Q.y,D=Jt*Jt+Yt*Yt,R=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(Q.x),Math.abs(Q.y)),G=tt*R*R;if(D<=G){st.splice(ct,1),gt--;continue}Q=vt}}H(S),P.forEach(H);const W=P.length,X=S;for(let st=0;st<W;st++){const et=P[st];S=S.concat(et)}function z(st,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(et,tt)}const j=S.length;function q(st,et,tt){let Q,gt,ct;const vt=st.x-et.x,Jt=st.y-et.y,Yt=tt.x-st.x,D=tt.y-st.y,R=vt*vt+Jt*Jt,G=vt*D-Jt*Yt;if(Math.abs(G)>Number.EPSILON){const Z=Math.sqrt(R),it=Math.sqrt(Yt*Yt+D*D),J=et.x-Jt/Z,Nt=et.y+vt/Z,ft=tt.x-D/it,Dt=tt.y+Yt/it,It=((ft-J)*D-(Dt-Nt)*Yt)/(vt*D-Jt*Yt);Q=J+vt*It-st.x,gt=Nt+Jt*It-st.y;const lt=Q*Q+gt*gt;if(lt<=2)return new at(Q,gt);ct=Math.sqrt(lt/2)}else{let Z=!1;vt>Number.EPSILON?Yt>Number.EPSILON&&(Z=!0):vt<-Number.EPSILON?Yt<-Number.EPSILON&&(Z=!0):Math.sign(Jt)===Math.sign(D)&&(Z=!0),Z?(Q=-Jt,gt=vt,ct=Math.sqrt(R)):(Q=vt,gt=Jt,ct=Math.sqrt(R/2))}return new at(Q/ct,gt/ct)}const ot=[];for(let st=0,et=X.length,tt=et-1,Q=st+1;st<et;st++,tt++,Q++)tt===et&&(tt=0),Q===et&&(Q=0),ot[st]=q(X[st],X[tt],X[Q]);const mt=[];let wt,Vt=ot.concat();for(let st=0,et=W;st<et;st++){const tt=P[st];wt=[];for(let Q=0,gt=tt.length,ct=gt-1,vt=Q+1;Q<gt;Q++,ct++,vt++)ct===gt&&(ct=0),vt===gt&&(vt=0),wt[Q]=q(tt[Q],tt[ct],tt[vt]);mt.push(wt),Vt=Vt.concat(wt)}let se;if(m===0)se=Fs.triangulateShape(X,P);else{const st=[],et=[];for(let tt=0;tt<m;tt++){const Q=tt/m,gt=d*Math.cos(Q*Math.PI/2),ct=p*Math.sin(Q*Math.PI/2)+_;for(let vt=0,Jt=X.length;vt<Jt;vt++){const Yt=z(X[vt],ot[vt],ct);zt(Yt.x,Yt.y,-gt),Q===0&&st.push(Yt)}for(let vt=0,Jt=W;vt<Jt;vt++){const Yt=P[vt];wt=mt[vt];const D=[];for(let R=0,G=Yt.length;R<G;R++){const Z=z(Yt[R],wt[R],ct);zt(Z.x,Z.y,-gt),Q===0&&D.push(Z)}Q===0&&et.push(D)}}se=Fs.triangulateShape(st,et)}const ae=se.length,ie=p+_;for(let st=0;st<j;st++){const et=f?z(S[st],Vt[st],ie):S[st];y?(E.copy(M.normals[0]).multiplyScalar(et.x),b.copy(M.binormals[0]).multiplyScalar(et.y),C.copy(x[0]).add(E).add(b),zt(C.x,C.y,C.z)):zt(et.x,et.y,0)}for(let st=1;st<=h;st++)for(let et=0;et<j;et++){const tt=f?z(S[et],Vt[et],ie):S[et];y?(E.copy(M.normals[st]).multiplyScalar(tt.x),b.copy(M.binormals[st]).multiplyScalar(tt.y),C.copy(x[st]).add(E).add(b),zt(C.x,C.y,C.z)):zt(tt.x,tt.y,u/h*st)}for(let st=m-1;st>=0;st--){const et=st/m,tt=d*Math.cos(et*Math.PI/2),Q=p*Math.sin(et*Math.PI/2)+_;for(let gt=0,ct=X.length;gt<ct;gt++){const vt=z(X[gt],ot[gt],Q);zt(vt.x,vt.y,u+tt)}for(let gt=0,ct=P.length;gt<ct;gt++){const vt=P[gt];wt=mt[gt];for(let Jt=0,Yt=vt.length;Jt<Yt;Jt++){const D=z(vt[Jt],wt[Jt],Q);y?zt(D.x,D.y+x[h-1].y,x[h-1].x+tt):zt(D.x,D.y,u+tt)}}}K(),rt();function K(){const st=s.length/3;if(f){let et=0,tt=j*et;for(let Q=0;Q<ae;Q++){const gt=se[Q];Lt(gt[2]+tt,gt[1]+tt,gt[0]+tt)}et=h+m*2,tt=j*et;for(let Q=0;Q<ae;Q++){const gt=se[Q];Lt(gt[0]+tt,gt[1]+tt,gt[2]+tt)}}else{for(let et=0;et<ae;et++){const tt=se[et];Lt(tt[2],tt[1],tt[0])}for(let et=0;et<ae;et++){const tt=se[et];Lt(tt[0]+j*h,tt[1]+j*h,tt[2]+j*h)}}n.addGroup(st,s.length/3-st,0)}function rt(){const st=s.length/3;let et=0;Et(X,et),et+=X.length;for(let tt=0,Q=P.length;tt<Q;tt++){const gt=P[tt];Et(gt,et),et+=gt.length}n.addGroup(st,s.length/3-st,1)}function Et(st,et){let tt=st.length;for(;--tt>=0;){const Q=tt;let gt=tt-1;gt<0&&(gt=st.length-1);for(let ct=0,vt=h+m*2;ct<vt;ct++){const Jt=j*ct,Yt=j*(ct+1),D=et+Q+Jt,R=et+gt+Jt,G=et+gt+Yt,Z=et+Q+Yt;re(D,R,G,Z)}}}function zt(st,et,tt){c.push(st),c.push(et),c.push(tt)}function Lt(st,et,tt){be(st),be(et),be(tt);const Q=s.length/3,gt=v.generateTopUV(n,s,Q-3,Q-2,Q-1);N(gt[0]),N(gt[1]),N(gt[2])}function re(st,et,tt,Q){be(st),be(et),be(Q),be(et),be(tt),be(Q);const gt=s.length/3,ct=v.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);N(ct[0]),N(ct[1]),N(ct[3]),N(ct[1]),N(ct[2]),N(ct[3])}function be(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function N(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return u1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ta[s.type]().fromJSON(s)),new pa(n,t.options)}}const h1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-u),new at(f,1-p),new at(_,1-g)]:[new at(a,1-c),new at(h,1-u),new at(d,1-p),new at(m,1-g)]}};function u1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Gl extends fa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gl(t.radius,t.detail)}}class Wl extends le{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,f=new at,d=new U,p=new U,_=new U;let m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){const x=n+v*h*s,y=Math.sin(x),M=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);const E=c[3*b+0]*y,C=c[3*b+1],w=c[3*b+0]*M;l.push(E,C,w)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const y=x+v*t.length,M=y,b=y+t.length,E=y+t.length+1,C=y+1;r.push(M,b,C),r.push(E,C,b)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.points,t.segments,t.phiStart,t.phiLength)}}class Xl extends fa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xl(t.radius,t.detail)}}class Hn extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let x=0;x<l;x++){const y=x*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const x=v+l*g,y=v+l*(g+1),M=v+1+l*(g+1),b=v+1+l*g;d.push(x,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class pi extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,f=new U,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const v=[],x=g/n;let y=0;g===0&&o===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){const b=M/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(b+y,1-x),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const x=h[g][v+1],y=h[g][v],M=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(x,y,b),(g!==n-1||c<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fs extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(_,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ql extends le{constructor(t=new td(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new at;let h=new U;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),g()}function m(x){h=t.getPointAt(x/e,h);const y=o.normals[x],M=o.binormals[x];for(let b=0;b<=s;b++){const E=b/s*Math.PI*2,C=Math.sin(E),w=-Math.cos(E);c.x=w*y.x+C*M.x,c.y=w*y.y+C*M.y,c.z=w*y.z+C*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const M=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),E=(s+1)*x+y,C=(s+1)*(x-1)+y;p.push(M,b,C),p.push(b,E,C)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)l.x=x/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ql(new ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Pe extends Qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $l extends Pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class d1 extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class f1 extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yl extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class od extends Yl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ja=new Ct,W0=new U,X0=new U;class ad{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;W0.setFromMatrixPosition(t.matrixWorld),e.position.copy(W0),X0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(X0),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const q0=new Ct,cr=new U,Za=new U;class p1 extends ad{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(cr),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),q0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(q0,n.coordinateSystem,n.reversedDepth)}}class Ja extends Yl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new p1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ma extends Xu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class m1 extends ad{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ea extends Yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new m1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cd extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class g1 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const $0=new Ct;class v1{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($0),this}intersectObject(t,e=!0,n=[]){return pl(t,this,n,e),n.sort(Y0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,n,e);return n.sort(Y0),n}}function Y0(i,t){return i.distance-t.distance}function pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)pl(r[o],t,e,!0)}}class Ka{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}function j0(i,t,e,n){const s=x1(n);switch(e){case Uu:return i*t;case da:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case Fu:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Oc:case zc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ll:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x1(i){switch(i){case Bn:case Pu:return{byteLength:1,components:1};case Lr:case Lu:case Oi:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case Ni:case Rl:case Yn:return{byteLength:4,components:1};case Du:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);function ld(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _1(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,M1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,C1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,W1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",J1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,xm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_m=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Og=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$g=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Zg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:y1,alphahash_pars_fragment:b1,alphamap_fragment:M1,alphamap_pars_fragment:w1,alphatest_fragment:S1,alphatest_pars_fragment:E1,aomap_fragment:T1,aomap_pars_fragment:A1,batching_pars_vertex:R1,batching_vertex:C1,begin_vertex:P1,beginnormal_vertex:L1,bsdfs:D1,iridescence_fragment:I1,bumpmap_pars_fragment:U1,clipping_planes_fragment:N1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:k1,color_fragment:z1,color_pars_fragment:B1,color_pars_vertex:V1,color_vertex:H1,common:G1,cube_uv_reflection_fragment:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:q1,displacementmap_vertex:$1,emissivemap_fragment:Y1,emissivemap_pars_fragment:j1,colorspace_fragment:Z1,colorspace_pars_fragment:J1,envmap_fragment:K1,envmap_common_pars_fragment:Q1,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:vm,lights_physical_pars_fragment:xm,lights_fragment_begin:_m,lights_fragment_maps:ym,lights_fragment_end:bm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Em,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Im,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Bm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:$m,packing:Ym,premultiplied_alpha_fragment:jm,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:cg,specularmap_fragment:lg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:vg,worldpos_vertex:xg,background_vert:_g,background_frag:yg,backgroundCube_vert:bg,backgroundCube_frag:Mg,cube_vert:wg,cube_frag:Sg,depth_vert:Eg,depth_frag:Tg,distanceRGBA_vert:Ag,distanceRGBA_frag:Rg,equirect_vert:Cg,equirect_frag:Pg,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ig,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:Og,meshmatcap_frag:kg,meshnormal_vert:zg,meshnormal_frag:Bg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:$g,points_frag:Yg,shadow_vert:jg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:Kg},_t={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new pt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Wn.physical={uniforms:tn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Mo={r:0,b:0,g:0},qi=new sn,Qg=new Ct;function t2(i,t,e,n,s,r,o){const a=new pt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const M=p(x);M===null?g(a,c):M&&M.isColor&&(g(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const M=p(y);M&&(M.isCubeTexture||M.mapping===ua)?(h===void 0&&(h=new ne(new gi(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ys(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(y.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(qi)),h.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ne(new Hn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ys(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(Mo,Wu(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:_,addToRenderList:m,dispose:v}}function e2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,P,F,H,W){let X=!1;const z=u(H,F,P);r!==z&&(r=z,l(r.object)),X=d(S,H,F,W),X&&p(S,H,F,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(S,P,F,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,F){const H=F.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let z=X[H];return z===void 0&&(z=f(c()),X[H]=z),z}function f(S){const P=[],F=[],H=[];for(let W=0;W<e;W++)P[W]=0,F[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,P,F,H){const W=r.attributes,X=P.attributes;let z=0;const j=F.getAttributes();for(const q in j)if(j[q].location>=0){const mt=W[q];let wt=X[q];if(wt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function p(S,P,F,H){const W={},X=P.attributes;let z=0;const j=F.getAttributes();for(const q in j)if(j[q].location>=0){let mt=X[q];mt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor));const wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),W[q]=wt,z++}r.attributes=W,r.attributesNum=z,r.index=H}function _(){const S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function m(S){g(S,0)}function g(S,P){const F=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;F[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),W[S]!==P&&(i.vertexAttribDivisor(S,P),W[S]=P)}function v(){const S=r.newAttributes,P=r.enabledAttributes;for(let F=0,H=P.length;F<H;F++)P[F]!==S[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function x(S,P,F,H,W,X,z){z===!0?i.vertexAttribIPointer(S,P,F,W,X):i.vertexAttribPointer(S,P,F,H,W,X)}function y(S,P,F,H){_();const W=H.attributes,X=F.getAttributes(),z=P.defaultAttributeValues;for(const j in X){const q=X[j];if(q.location>=0){let ot=W[j];if(ot===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){const mt=ot.normalized,wt=ot.itemSize,Vt=t.get(ot);if(Vt===void 0)continue;const se=Vt.buffer,ae=Vt.type,ie=Vt.bytesPerElement,K=ae===i.INT||ae===i.UNSIGNED_INT||ot.gpuType===Rl;if(ot.isInterleavedBufferAttribute){const rt=ot.data,Et=rt.stride,zt=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<q.locationSize;Lt++)g(q.location+Lt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<q.locationSize;Lt++)m(q.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Lt=0;Lt<q.locationSize;Lt++)x(q.location+Lt,wt/q.locationSize,ae,mt,Et*ie,(zt+wt/q.locationSize*Lt)*ie,K)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let rt=0;rt<q.locationSize;rt++)x(q.location+rt,wt/q.locationSize,ae,mt,wt*ie,wt/q.locationSize*rt*ie,K)}}else if(z!==void 0){const mt=z[j];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(q.location,mt);break;case 3:i.vertexAttrib3fv(q.location,mt);break;case 4:i.vertexAttrib4fv(q.location,mt);break;default:i.vertexAttrib1fv(q.location,mt)}}}}v()}function M(){C();for(const S in n){const P=n[S];for(const F in P){const H=P[F];for(const W in H)h(H[W].object),delete H[W];delete P[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const F in P){const H=P[F];for(const W in H)h(H[W].object),delete H[W];delete P[F]}delete n[S.id]}function E(S){for(const P in n){const F=n[P];if(F[S.id]===void 0)continue;const H=F[S.id];for(const W in H)h(H[W].object),delete H[W];delete F[S.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function n2(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==_n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function s2(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ji,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let y=g.clippingState||null;c.value=y,y=h(p,f,x,d);for(let M=0;M!==x;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function r2(i){let t=new WeakMap;function e(o,a){return a===Zo?o.mapping=Ws:a===Nc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===Nc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Yu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Os=4,Z0=[.125,.215,.35,.446,.526,.582],ts=20,Qa=new ma,J0=new pt;let tc=null,ec=0,nc=0,ic=!1;const Ki=(1+Math.sqrt(5))/2,Cs=1/Ki,K0=[new U(-Ki,Cs,0),new U(Ki,Cs,0),new U(-Cs,0,Ki),new U(Cs,0,Ki),new U(0,Ki,-Cs),new U(0,Ki,Cs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],o2=new U;class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=o2}=r;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Oi,format:_n,colorSpace:qs,depthBuffer:!1},s=Q0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q0(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a2(r)),this._blurMaterial=c2(r,t,e)}return s}_compileMaterial(t){const e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,s,r){const c=new mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(J0),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new yn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ne(new gi,_);let g=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,g=!0):(_.color.copy(J0),g=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const M=this._cubeSize;wo(s,y*M,x>2?M:0,M,M),u.setRenderTarget(s),g&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=K0[(s-r-1)%K0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ne(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ts-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);const g=[];let v=0;for(let E=0;E<ts;++E){const C=E/_,w=Math.exp(-C*C/2);g.push(w),E===0?v+=w:E<m&&(v+=2*w)}for(let E=0;E<g.length;E++)g[E]=g[E]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const y=this._sizeLods[s],M=3*y*(s>x-Os?s-x+Os:0),b=4*(this._cubeSize-y);wo(e,M,b,3*y,2*y),c.setRenderTarget(e),c.render(u,Qa)}}function a2(i){const t=[],e=[],n=[];let s=i;const r=i-Os+1+Z0.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Os?c=Z0[o-i+Os-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,m=2,g=1,v=new Float32Array(_*p*d),x=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,C=b>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(w,_*p*b),x.set(f,m*p*b);const S=[b,b,b,b,b,b];y.set(S,g*p*b)}const M=new le;M.setAttribute("position",new ce(v,_)),M.setAttribute("uv",new ce(x,m)),M.setAttribute("faceIndex",new ce(y,g)),t.push(M),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Q0(i,t,e){const n=new di(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function c2(i,t,e){const n=new Float32Array(ts),s=new U(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function th(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function eh(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function jl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function l2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zo||c===Nc,h=c===Ws||c===Xs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ml(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ml(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function h2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function u2(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){const M=v[x+0],b=v[x+1],E=v[x+2];f.push(M,b,b,E,E,M)}}else if(p!==void 0){const v=p.array;_=p.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const M=x+0,b=x+1,E=x+2;f.push(M,b,b,E,E,M)}}else return;const m=new(zu(f)?Gu:Hu)(f,1);m.version=_;const g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function d2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,_){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v]*_[v];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function f2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p2(i,t,e){const n=new WeakMap,s=new ge;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*b*4*u),C=new Bu(E,M,b,u);C.type=Yn,C.needsUpdate=!0;const w=y*4;for(let P=0;P<u;P++){const F=g[P],H=v[P],W=x[P],X=M*b*4*P;for(let z=0;z<F.count;z++){const j=z*w;p===!0&&(s.fromBufferAttribute(F,z),E[X+j+0]=s.x,E[X+j+1]=s.y,E[X+j+2]=s.z,E[X+j+3]=0),_===!0&&(s.fromBufferAttribute(H,z),E[X+j+4]=s.x,E[X+j+5]=s.y,E[X+j+6]=s.z,E[X+j+7]=0),m===!0&&(s.fromBufferAttribute(W,z),E[X+j+8]=s.x,E[X+j+9]=s.y,E[X+j+10]=s.z,E[X+j+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new at(M,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function m2(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const hd=new Oe,nh=new zl(1,1),ud=new Bu,dd=new cp,fd=new $u,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function x2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function _2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function y2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),ze(e,n)}}function b2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),ze(e,n)}}function M2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),ze(e,n)}}function w2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function E2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function T2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function A2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function C2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function P2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function L2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=ku,r=nh):r=hd,e.setTexture2D(t||r,s)}function D2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function I2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function U2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function N2(i){switch(i){case 5126:return g2;case 35664:return v2;case 35665:return x2;case 35666:return _2;case 35674:return y2;case 35675:return b2;case 35676:return M2;case 5124:case 35670:return w2;case 35667:case 35671:return S2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return R2;case 36295:return C2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return U2}}function F2(i,t){i.uniform1fv(this.addr,t)}function O2(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function k2(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function z2(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function B2(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V2(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H2(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G2(i,t){i.uniform1iv(this.addr,t)}function W2(i,t){i.uniform2iv(this.addr,t)}function X2(i,t){i.uniform3iv(this.addr,t)}function q2(i,t){i.uniform4iv(this.addr,t)}function $2(i,t){i.uniform1uiv(this.addr,t)}function Y2(i,t){i.uniform2uiv(this.addr,t)}function j2(i,t){i.uniform3uiv(this.addr,t)}function Z2(i,t){i.uniform4uiv(this.addr,t)}function J2(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hd,r[o])}function K2(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function Q2(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fd,r[o])}function tv(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ud,r[o])}function ev(i){switch(i){case 5126:return F2;case 35664:return O2;case 35665:return k2;case 35666:return z2;case 35674:return B2;case 35675:return V2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return W2;case 35668:case 35672:return X2;case 35669:case 35673:return q2;case 5125:return $2;case 36294:return Y2;case 36295:return j2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return K2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return tv}}class nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N2(e.type)}}class iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}}class sv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){const n=i.name,s=n.length;for(sc.lastIndex=0;;){const r=sc.exec(n),o=sc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ch(e,l===void 0?new nv(a,i,t):new iv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new sv(a),ch(e,u)),e=u}}}class Xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ov=37297;let av=0;function cv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const hh=new jt;function lv(i){ue._getMatrix(hh,ue.workingColorSpace,i);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cv(i.getShaderSource(t),a)}else return r}function hv(i,t){const e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,t){let e;switch(t){case bf:e="Linear";break;case Mf:e="Reinhard";break;case wf:e="Cineon";break;case Ru:e="ACESFilmic";break;case Ef:e="AgX";break;case Tf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const So=new U;function dv(){ue.getLuminanceCoefficients(So);const i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function pv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vr(i){return i!==""}function dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(gv,xv)}const vv=new Map;function xv(i,t){let e=ee[t];if(e===void 0){const n=vv.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(_v,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Au:t="ENVMAP_BLENDING_MULTIPLY";break;case _f:t="ENVMAP_BLENDING_MIX";break;case yf:t="ENVMAP_BLENDING_ADD";break}return t}function Ev(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=bv(e),l=Mv(e),h=wv(e),u=Sv(e),f=Ev(e),d=fv(e),p=pv(r),_=s.createProgram();let m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vr).join(`
`),g.length>0&&(g+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),g=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ee.tonemapping_pars_fragment:"",e.toneMapping!==Di?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=gl(o),o=dh(o,e),o=fh(o,e),a=gl(a),a=dh(a,e),a=fh(a,e),o=ph(o),a=ph(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===g0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===g0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=v+m+o,y=v+g+a,M=lh(s,s.VERTEX_SHADER,x),b=lh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,M),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(b)||"",X=F.trim(),z=H.trim(),j=W.trim();let q=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,b);else{const mt=uh(s,M,"vertex"),wt=uh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+mt+`
`+wt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||j==="")&&(ot=!1);ot&&(P.diagnostics={runnable:q,programLog:X,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:g}})}s.deleteShader(M),s.deleteShader(b),C=new Xo(s,_),w=mv(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,ov)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}let Av=0;class Rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Cv(t),e.set(t,n)),n}}class Cv{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}}function Pv(i,t,e,n,s,r,o){const a=new Fl,c=new Rv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,P,F,H){const W=F.fog,X=H.geometry,z=w.isMeshStandardMaterial?F.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),q=j&&j.mapping===ua?j.image.height:null,ot=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=mt!==void 0?mt.length:0;let Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let se,ae,ie,K;if(ot){const fe=Wn[ot];se=fe.vertexShader,ae=fe.fragmentShader}else se=w.vertexShader,ae=w.fragmentShader,c.update(w),ie=c.getVertexShaderID(w),K=c.getFragmentShaderID(w);const rt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),zt=H.isInstancedMesh===!0,Lt=H.isBatchedMesh===!0,re=!!w.map,be=!!w.matcap,N=!!j,st=!!w.aoMap,et=!!w.lightMap,tt=!!w.bumpMap,Q=!!w.normalMap,gt=!!w.displacementMap,ct=!!w.emissiveMap,vt=!!w.metalnessMap,Jt=!!w.roughnessMap,Yt=w.anisotropy>0,D=w.clearcoat>0,R=w.dispersion>0,G=w.iridescence>0,Z=w.sheen>0,it=w.transmission>0,J=Yt&&!!w.anisotropyMap,Nt=D&&!!w.clearcoatMap,ft=D&&!!w.clearcoatNormalMap,Dt=D&&!!w.clearcoatRoughnessMap,It=G&&!!w.iridescenceMap,lt=G&&!!w.iridescenceThicknessMap,Mt=Z&&!!w.sheenColorMap,Xt=Z&&!!w.sheenRoughnessMap,Ft=!!w.specularMap,yt=!!w.specularColorMap,te=!!w.specularIntensityMap,O=it&&!!w.transmissionMap,dt=it&&!!w.thicknessMap,xt=!!w.gradientMap,Tt=!!w.alphaMap,ht=w.alphaTest>0,nt=!!w.alphaHash,Ut=!!w.extensions;let Kt=Di;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const Me={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:ae,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&H._colorsTexture!==null,instancing:zt,instancingColor:zt&&H.instanceColor!==null,instancingMorph:zt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qs,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:be,envMap:N,envMapMode:N&&j.mapping,envMapCubeUVHeight:q,aoMap:st,lightMap:et,bumpMap:tt,normalMap:Q,displacementMap:f&&gt,emissiveMap:ct,normalMapObjectSpace:Q&&w.normalMapType===Lf,normalMapTangentSpace:Q&&w.normalMapType===Ou,metalnessMap:vt,roughnessMap:Jt,anisotropy:Yt,anisotropyMap:J,clearcoat:D,clearcoatMap:Nt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Dt,dispersion:R,iridescence:G,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:Mt,sheenRoughnessMap:Xt,specularMap:Ft,specularColorMap:yt,specularIntensityMap:te,transmission:it,transmissionMap:O,thicknessMap:dt,gradientMap:xt,opaque:w.transparent===!1&&w.blending===Li&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ht,alphaHash:nt,combine:w.combine,mapUv:re&&_(w.map.channel),aoMapUv:st&&_(w.aoMap.channel),lightMapUv:et&&_(w.lightMap.channel),bumpMapUv:tt&&_(w.bumpMap.channel),normalMapUv:Q&&_(w.normalMap.channel),displacementMapUv:gt&&_(w.displacementMap.channel),emissiveMapUv:ct&&_(w.emissiveMap.channel),metalnessMapUv:vt&&_(w.metalnessMap.channel),roughnessMapUv:Jt&&_(w.roughnessMap.channel),anisotropyMapUv:J&&_(w.anisotropyMap.channel),clearcoatMapUv:Nt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ft&&_(w.specularMap.channel),specularColorMapUv:yt&&_(w.specularColorMap.channel),specularIntensityMapUv:te&&_(w.specularIntensityMap.channel),transmissionMapUv:O&&_(w.transmissionMap.channel),thicknessMapUv:dt&&_(w.thicknessMap.channel),alphaMapUv:Tt&&_(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Q||Yt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(re||Tt),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:H.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:ct&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Le,flipSided:w.side===nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function g(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const S=p[w.type];let P;if(S){const F=Wn[S];P=Tp.clone(F.uniforms)}else P=w.uniforms;return P}function M(w,S){let P;for(let F=0,H=h.length;F<H;F++){const W=h[F];if(W.cacheKey===S){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Tv(i,S,w,r),h.push(P)),P}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:C}}function Lv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,_,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=_,g.group=m),t++,g}function a(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||Dv),n.length>1&&n.sort(f||gh),s.length>1&&s.sort(f||gh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Iv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vh,i.set(n,[o])):s>=r.length?(o=new vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new pt};break;case"SpotLight":e={position:new U,direction:new U,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){const t=new Uv,e=Nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new Ct,o=new Ct;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,x=0,y=0,M=0,b=0,E=0;l.sort(Ov);for(let w=0,S=l.length;w<S;w++){const P=l[w],F=P.color,H=P.intensity,W=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*H,u+=F.g*H,f+=F.b*H;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],H);E++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=z,d++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(F).multiplyScalar(H),z.distance=W,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;const j=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,j.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=j.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=X,y++}_++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=P.shadow.matrix,x++}n.point[p]=z,p++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(H),z.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[g]=z,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=d,C.pointLength=p,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,n.version=Fv++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0;const m=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){const x=l[g];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function xh(i){const t=new kv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hv(i,t,e){let n=new kl;const s=new at,r=new at,o=new ge,a=new d1({depthPacking:Pf}),c=new f1,l={},h=e.maxTextureSize,u={[Ui]:nn,[nn]:Ui,[Le]:Le},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Bv,fragmentShader:Vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new le;p.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ne(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let g=this.type;this.render=function(b,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=g!==ri&&this.type===ri,W=g===ri&&this.type!==ri;for(let X=0,z=b.length;X<z;X++){const j=b[X],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ot=q.getFrameExtents();if(s.multiply(ot),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y)),q.map===null||H===!0||W===!0){const wt=this.type!==ri?{minFilter:Mn,magFilter:Mn}:{};q.map!==null&&q.map.dispose(),q.map=new di(s.x,s.y,wt),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const mt=q.getViewportCount();for(let wt=0;wt<mt;wt++){const Vt=q.getViewport(wt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),F.viewport(o),q.updateMatrices(j,wt),n=q.getFrustum(),y(E,C,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===ri&&v(q,C),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,P)};function v(b,E){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,d,_,null)}function x(b,E,C,w){let S=null;const P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const F=S.uuid,H=E.uuid;let W=l[F];W===void 0&&(W={},l[F]=W);let X=W[H];X===void 0&&(X=S.clone(),W[H]=X,E.addEventListener("dispose",M)),S=X}if(S.visible=E.visible,S.wireframe=E.wireframe,w===ri?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=C}return S}function y(b,E,C,w,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ri)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const H=t.update(b),W=b.material;if(Array.isArray(W)){const X=H.groups;for(let z=0,j=X.length;z<j;z++){const q=X[z],ot=W[q.materialIndex];if(ot&&ot.visible){const mt=x(b,ot,w,S);b.onBeforeShadow(i,b,E,C,H,mt,q),i.renderBufferDirect(C,null,H,mt,b,q),b.onAfterShadow(i,b,E,C,H,mt,q)}}}else if(W.visible){const X=x(b,W,w,S);b.onBeforeShadow(i,b,E,C,H,X,null),i.renderBufferDirect(C,null,H,X,b,null),b.onAfterShadow(i,b,E,C,H,X,null)}}const F=b.children;for(let H=0,W=F.length;H<W;H++)y(F[H],E,C,w,S)}function M(b){b.target.removeEventListener("dispose",M);for(const C in l){const w=l[C],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Gv={[Rc]:Cc,[Pc]:Ic,[Lc]:Uc,[Gs]:Dc,[Cc]:Rc,[Ic]:Pc,[Uc]:Lc,[Dc]:Gs};function Wv(i,t){function e(){let O=!1;const dt=new ge;let xt=null;const Tt=new ge(0,0,0,0);return{setMask:function(ht){xt!==ht&&!O&&(i.colorMask(ht,ht,ht,ht),xt=ht)},setLocked:function(ht){O=ht},setClear:function(ht,nt,Ut,Kt,Me){Me===!0&&(ht*=Kt,nt*=Kt,Ut*=Kt),dt.set(ht,nt,Ut,Kt),Tt.equals(dt)===!1&&(i.clearColor(ht,nt,Ut,Kt),Tt.copy(dt))},reset:function(){O=!1,xt=null,Tt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,xt=null,Tt=null,ht=null;return{setReversed:function(nt){if(dt!==nt){const Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;const Kt=ht;ht=null,this.setClear(Kt)}},getReversed:function(){return dt},setTest:function(nt){nt?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(nt){xt!==nt&&!O&&(i.depthMask(nt),xt=nt)},setFunc:function(nt){if(dt&&(nt=Gv[nt]),Tt!==nt){switch(nt){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){ht!==nt&&(dt&&(nt=1-nt),i.clearDepth(nt),ht=nt)},reset:function(){O=!1,xt=null,Tt=null,ht=null,dt=!1}}}function s(){let O=!1,dt=null,xt=null,Tt=null,ht=null,nt=null,Ut=null,Kt=null,Me=null;return{setTest:function(fe){O||(fe?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!O&&(i.stencilMask(fe),dt=fe)},setFunc:function(fe,Qn,Gn){(xt!==fe||Tt!==Qn||ht!==Gn)&&(i.stencilFunc(fe,Qn,Gn),xt=fe,Tt=Qn,ht=Gn)},setOp:function(fe,Qn,Gn){(nt!==fe||Ut!==Qn||Kt!==Gn)&&(i.stencilOp(fe,Qn,Gn),nt=fe,Ut=Qn,Kt=Gn)},setLocked:function(fe){O=fe},setClear:function(fe){Me!==fe&&(i.clearStencil(fe),Me=fe)},reset:function(){O=!1,dt=null,xt=null,Tt=null,ht=null,nt=null,Ut=null,Kt=null,Me=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,v=null,x=null,y=null,M=null,b=null,E=new pt(0,0,0),C=0,w=!1,S=null,P=null,F=null,H=null,W=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let ot=null,mt={};const wt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),se=new ge().fromArray(wt),ae=new ge().fromArray(Vt);function ie(O,dt,xt,Tt){const ht=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<xt;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(dt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return nt}const K={};K[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Gs),tt(!1),Q(u0),rt(i.CULL_FACE),st(hi);function rt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Et(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function zt(O,dt){return u[O]!==dt?(i.bindFramebuffer(O,dt),u[O]=dt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Lt(O,dt){let xt=d,Tt=!1;if(O){xt=f.get(dt),xt===void 0&&(xt=[],f.set(dt,xt));const ht=O.textures;if(xt.length!==ht.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Ut=ht.length;nt<Ut;nt++)xt[nt]=i.COLOR_ATTACHMENT0+nt;xt.length=ht.length,Tt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(xt)}function re(O){return p!==O?(i.useProgram(O),p=O,!0):!1}const be={[Qi]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};be[sf]=i.MIN,be[rf]=i.MAX;const N={[of]:i.ZERO,[af]:i.ONE,[cf]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[hf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function st(O,dt,xt,Tt,ht,nt,Ut,Kt,Me,fe){if(O===hi){_===!0&&(Et(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),O!==tf){if(O!==m||fe!==w){if((g!==Qi||y!==Qi)&&(i.blendEquation(i.FUNC_ADD),g=Qi,y=Qi),fe)switch(O){case Li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case d0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case f0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case d0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,x=null,M=null,b=null,E.set(0,0,0),C=0,m=O,w=fe}return}ht=ht||dt,nt=nt||xt,Ut=Ut||Tt,(dt!==g||ht!==y)&&(i.blendEquationSeparate(be[dt],be[ht]),g=dt,y=ht),(xt!==v||Tt!==x||nt!==M||Ut!==b)&&(i.blendFuncSeparate(N[xt],N[Tt],N[nt],N[Ut]),v=xt,x=Tt,M=nt,b=Ut),(Kt.equals(E)===!1||Me!==C)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Me),E.copy(Kt),C=Me),m=O,w=!1}function et(O,dt){O.side===Le?Et(i.CULL_FACE):rt(i.CULL_FACE);let xt=O.side===nn;dt&&(xt=!xt),tt(xt),O.blending===Li&&O.transparent===!1?st(hi):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Tt=O.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Q(O){O!==Kd?(rt(i.CULL_FACE),O!==P&&(O===u0?i.cullFace(i.BACK):O===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=O}function gt(O){O!==F&&(z&&i.lineWidth(O),F=O)}function ct(O,dt,xt){O?(rt(i.POLYGON_OFFSET_FILL),(H!==dt||W!==xt)&&(i.polygonOffset(dt,xt),H=dt,W=xt)):Et(i.POLYGON_OFFSET_FILL)}function vt(O){O?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Jt(O){O===void 0&&(O=i.TEXTURE0+X-1),ot!==O&&(i.activeTexture(O),ot=O)}function Yt(O,dt,xt){xt===void 0&&(ot===null?xt=i.TEXTURE0+X-1:xt=ot);let Tt=mt[xt];Tt===void 0&&(Tt={type:void 0,texture:void 0},mt[xt]=Tt),(Tt.type!==O||Tt.texture!==dt)&&(ot!==xt&&(i.activeTexture(xt),ot=xt),i.bindTexture(O,dt||K[O]),Tt.type=O,Tt.texture=dt)}function D(){const O=mt[ot];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(O){se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),se.copy(O))}function Xt(O){ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function Ft(O,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let Tt=xt.get(O);Tt===void 0&&(Tt=i.getUniformBlockIndex(dt,O.name),xt.set(O,Tt))}function yt(O,dt){const Tt=l.get(dt).get(O);c.get(dt)!==Tt&&(i.uniformBlockBinding(dt,Tt,O.__bindingPointIndex),c.set(dt,Tt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,mt={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,v=null,x=null,y=null,M=null,b=null,E=new pt(0,0,0),C=0,w=!1,S=null,P=null,F=null,H=null,W=null,se.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:zt,drawBuffers:Lt,useProgram:re,setBlending:st,setMaterial:et,setFlipSided:tt,setCullFace:Q,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:vt,activeTexture:Jt,bindTexture:Yt,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:It,texImage3D:lt,updateUBOMapping:Ft,uniformBlockBinding:yt,texStorage2D:ft,texStorage3D:Dt,texSubImage2D:Z,texSubImage3D:it,compressedTexSubImage2D:J,compressedTexSubImage3D:Nt,scissor:Mt,viewport:Xt,reset:te}}function Xv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,R){return d?new OffscreenCanvas(D,R):Qo("canvas")}function _(D,R,G){let Z=1;const it=Yt(D);if((it.width>G||it.height>G)&&(Z=G/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(Z*it.width),Nt=Math.floor(Z*it.height);u===void 0&&(u=p(J,Nt));const ft=R?p(J,Nt):u;return ft.width=J,ft.height=Nt,ft.getContext("2d").drawImage(D,0,0,J,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Nt+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function m(D){return D.generateMipmaps}function g(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,R,G,Z,it=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=R;if(R===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),R===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),R===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),R===i.RGBA){const Nt=it?Jo:ue.getTransfer(Z);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Nt===_e?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(D,R){let G;return D?R===null||R===Ni||R===Dr?G=i.DEPTH24_STENCIL8:R===Yn?G=i.DEPTH32F_STENCIL8:R===Lr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ni||R===Dr?G=i.DEPTH_COMPONENT24:R===Yn?G=i.DEPTH_COMPONENT32F:R===Lr&&(G=i.DEPTH_COMPONENT16),G}function M(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==je?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function b(D){const R=D.target;R.removeEventListener("dispose",b),C(R),R.isVideoTexture&&h.delete(R)}function E(D){const R=D.target;R.removeEventListener("dispose",E),S(R)}function C(D){const R=n.get(D);if(R.__webglInit===void 0)return;const G=D.source,Z=f.get(G);if(Z){const it=Z[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(D),Object.keys(Z).length===0&&f.delete(G)}n.remove(D)}function w(D){const R=n.get(D);i.deleteTexture(R.__webglTexture);const G=D.source,Z=f.get(G);delete Z[R.__cacheKey],o.memory.textures--}function S(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let it=0;it<R.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(R.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)i.deleteFramebuffer(R.__webglFramebuffer[Z]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=D.textures;for(let Z=0,it=G.length;Z<it;Z++){const J=n.get(G[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(D)}let P=0;function F(){P=0}function H(){const D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function W(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function X(D,R){const G=n.get(D);if(D.isVideoTexture&&vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function z(D,R){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function j(D,R){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,R);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function q(D,R){const G=n.get(D);if(D.version>0&&G.__version!==D.version){rt(G,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}const ot={[rs]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},mt={[Mn]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},wt={[Df]:i.NEVER,[kf]:i.ALWAYS,[If]:i.LESS,[ku]:i.LEQUAL,[Uf]:i.EQUAL,[Of]:i.GEQUAL,[Nf]:i.GREATER,[Ff]:i.NOTEQUAL};function Vt(D,R){if(R.type===Yn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===je||R.magFilter===wa||R.magFilter===Jr||R.magFilter===$n||R.minFilter===je||R.minFilter===wa||R.minFilter===Jr||R.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ot[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ot[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ot[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,mt[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,mt[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,wt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Mn||R.minFilter!==Jr&&R.minFilter!==$n||R.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function se(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",b));const Z=R.source;let it=f.get(Z);it===void 0&&(it={},f.set(Z,it));const J=W(R);if(J!==D.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[J].usedTimes++;const Nt=it[D.__cacheKey];Nt!==void 0&&(it[D.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(R)),D.__cacheKey=J,D.__webglTexture=it[J].texture}return G}function ae(D,R,G){return Math.floor(Math.floor(D/G)/R)}function ie(D,R,G,Z){const J=D.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,G,Z,R.data);else{J.sort((lt,Mt)=>lt.start-Mt.start);let Nt=0;for(let lt=1;lt<J.length;lt++){const Mt=J[Nt],Xt=J[lt],Ft=Mt.start+Mt.count,yt=ae(Xt.start,R.width,4),te=ae(Mt.start,R.width,4);Xt.start<=Ft+1&&yt===te&&ae(Xt.start+Xt.count-1,R.width,4)===yt?Mt.count=Math.max(Mt.count,Xt.start+Xt.count-Mt.start):(++Nt,J[Nt]=Xt)}J.length=Nt+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let lt=0,Mt=J.length;lt<Mt;lt++){const Xt=J[lt],Ft=Math.floor(Xt.start/4),yt=Math.ceil(Xt.count/4),te=Ft%R.width,O=Math.floor(Ft/R.width),dt=yt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,te,O,dt,xt,G,Z,R.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function K(D,R,G){let Z=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=i.TEXTURE_3D);const it=se(D,R),J=R.source;e.bindTexture(Z,D.__webglTexture,i.TEXTURE0+G);const Nt=n.get(J);if(J.version!==Nt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const ft=ue.getPrimaries(ue.workingColorSpace),Dt=R.colorSpace===Ri?null:ue.getPrimaries(R.colorSpace),It=R.colorSpace===Ri||ft===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=_(R.image,!1,s.maxTextureSize);lt=Jt(R,lt);const Mt=r.convert(R.format,R.colorSpace),Xt=r.convert(R.type);let Ft=x(R.internalFormat,Mt,Xt,R.colorSpace,R.isVideoTexture);Vt(Z,R);let yt;const te=R.mipmaps,O=R.isVideoTexture!==!0,dt=Nt.__version===void 0||it===!0,xt=J.dataReady,Tt=M(R,lt);if(R.isDepthTexture)Ft=y(R.format===Ur,R.type),dt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,lt.width,lt.height,0,Mt,Xt,null));else if(R.isDataTexture)if(te.length>0){O&&dt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ft,te[0].width,te[0].height);for(let ht=0,nt=te.length;ht<nt;ht++)yt=te[ht],O?xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,Mt,Xt,yt.data):e.texImage2D(i.TEXTURE_2D,ht,Ft,yt.width,yt.height,0,Mt,Xt,yt.data);R.generateMipmaps=!1}else O?(dt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ft,lt.width,lt.height),xt&&ie(R,lt,Mt,Xt)):e.texImage2D(i.TEXTURE_2D,0,Ft,lt.width,lt.height,0,Mt,Xt,lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){O&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ft,te[0].width,te[0].height,lt.depth);for(let ht=0,nt=te.length;ht<nt;ht++)if(yt=te[ht],R.format!==_n)if(Mt!==null)if(O){if(xt)if(R.layerUpdates.size>0){const Ut=j0(yt.width,yt.height,R.format,R.type);for(const Kt of R.layerUpdates){const Me=yt.data.subarray(Kt*Ut/yt.data.BYTES_PER_ELEMENT,(Kt+1)*Ut/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Kt,yt.width,yt.height,1,Mt,Me)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,lt.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Ft,yt.width,yt.height,lt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,lt.depth,Mt,Xt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Ft,yt.width,yt.height,lt.depth,0,Mt,Xt,yt.data)}else{O&&dt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ft,te[0].width,te[0].height);for(let ht=0,nt=te.length;ht<nt;ht++)yt=te[ht],R.format!==_n?Mt!==null?O?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Ft,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,Mt,Xt,yt.data):e.texImage2D(i.TEXTURE_2D,ht,Ft,yt.width,yt.height,0,Mt,Xt,yt.data)}else if(R.isDataArrayTexture)if(O){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ft,lt.width,lt.height,lt.depth),xt)if(R.layerUpdates.size>0){const ht=j0(lt.width,lt.height,R.format,R.type);for(const nt of R.layerUpdates){const Ut=lt.data.subarray(nt*ht/lt.data.BYTES_PER_ELEMENT,(nt+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,Mt,Xt,Ut)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Xt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,Mt,Xt,lt.data);else if(R.isData3DTexture)O?(dt&&e.texStorage3D(i.TEXTURE_3D,Tt,Ft,lt.width,lt.height,lt.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Xt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,Mt,Xt,lt.data);else if(R.isFramebufferTexture){if(dt)if(O)e.texStorage2D(i.TEXTURE_2D,Tt,Ft,lt.width,lt.height);else{let ht=lt.width,nt=lt.height;for(let Ut=0;Ut<Tt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ft,ht,nt,0,Mt,Xt,null),ht>>=1,nt>>=1}}else if(te.length>0){if(O&&dt){const ht=Yt(te[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ft,ht.width,ht.height)}for(let ht=0,nt=te.length;ht<nt;ht++)yt=te[ht],O?xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt,Xt,yt):e.texImage2D(i.TEXTURE_2D,ht,Ft,Mt,Xt,yt);R.generateMipmaps=!1}else if(O){if(dt){const ht=Yt(lt);e.texStorage2D(i.TEXTURE_2D,Tt,Ft,ht.width,ht.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Xt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Mt,Xt,lt);m(R)&&g(Z),Nt.__version=J.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function rt(D,R,G){if(R.image.length!==6)return;const Z=se(D,R),it=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const J=n.get(it);if(it.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const Nt=ue.getPrimaries(ue.workingColorSpace),ft=R.colorSpace===Ri?null:ue.getPrimaries(R.colorSpace),Dt=R.colorSpace===Ri||Nt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const It=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!It&&!lt?Mt[nt]=_(R.image[nt],!0,s.maxCubemapSize):Mt[nt]=lt?R.image[nt].image:R.image[nt],Mt[nt]=Jt(R,Mt[nt]);const Xt=Mt[0],Ft=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),te=x(R.internalFormat,Ft,yt,R.colorSpace),O=R.isVideoTexture!==!0,dt=J.__version===void 0||Z===!0,xt=it.dataReady;let Tt=M(R,Xt);Vt(i.TEXTURE_CUBE_MAP,R);let ht;if(It){O&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,te,Xt.width,Xt.height);for(let nt=0;nt<6;nt++){ht=Mt[nt].mipmaps;for(let Ut=0;Ut<ht.length;Ut++){const Kt=ht[Ut];R.format!==_n?Ft!==null?O?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,Kt.width,Kt.height,Ft,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,te,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,Kt.width,Kt.height,Ft,yt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,te,Kt.width,Kt.height,0,Ft,yt,Kt.data)}}}else{if(ht=R.mipmaps,O&&dt){ht.length>0&&Tt++;const nt=Yt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){O?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Ft,yt,Mt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Mt[nt].width,Mt[nt].height,0,Ft,yt,Mt[nt].data);for(let Ut=0;Ut<ht.length;Ut++){const Me=ht[Ut].image[nt].image;O?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Me.width,Me.height,Ft,yt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,te,Me.width,Me.height,0,Ft,yt,Me.data)}}else{O?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,yt,Mt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Ft,yt,Mt[nt]);for(let Ut=0;Ut<ht.length;Ut++){const Kt=ht[Ut];O?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Ft,yt,Kt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,te,Ft,yt,Kt.image[nt])}}}m(R)&&g(i.TEXTURE_CUBE_MAP),J.__version=it.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Et(D,R,G,Z,it,J){const Nt=r.convert(G.format,G.colorSpace),ft=r.convert(G.type),Dt=x(G.internalFormat,Nt,ft,G.colorSpace),It=n.get(R),lt=n.get(G);if(lt.__renderTarget=R,!It.__hasExternalTextures){const Mt=Math.max(1,R.width>>J),Xt=Math.max(1,R.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,Dt,Mt,Xt,R.depth,0,Nt,ft,null):e.texImage2D(it,J,Dt,Mt,Xt,0,Nt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,it,lt.__webglTexture,0,gt(R)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,it,lt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(D,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){const Z=R.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,J=y(R.stencilBuffer,it),Nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=gt(R);ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,J,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,D)}else{const Z=R.textures;for(let it=0;it<Z.length;it++){const J=Z[it],Nt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Dt=x(J.internalFormat,Nt,ft,J.colorSpace),It=gt(R);G&&ct(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Dt,R.width,R.height):ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Dt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),X(R.depthTexture,0);const it=Z.__webglTexture,J=gt(R);if(R.depthTexture.format===Ir)ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(R.depthTexture.format===Ur)ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function re(D){const R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){const it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=Z}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=D.texture.mipmaps;Z&&Z.length>0?Lt(R.__webglFramebuffer[0],D):Lt(R.__webglFramebuffer,D)}else if(G){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=i.createRenderbuffer(),zt(R.__webglDepthbuffer[Z],D,!1);else{const it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else{const Z=D.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),zt(R.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(D,R,G){const Z=n.get(D);R!==void 0&&Et(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&re(D)}function N(D){const R=D.texture,G=n.get(D),Z=n.get(R);D.addEventListener("dispose",E);const it=D.textures,J=D.isWebGLCubeRenderTarget===!0,Nt=it.length>1;if(Nt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=R.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)G.__webglFramebuffer[ft][Dt]=i.createFramebuffer()}else G.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<R.mipmaps.length;ft++)G.__webglFramebuffer[ft]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let ft=0,Dt=it.length;ft<Dt;ft++){const It=n.get(it[ft]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ct(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){const Dt=it[ft];G.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const It=r.convert(Dt.format,Dt.colorSpace),lt=r.convert(Dt.type),Mt=x(Dt.internalFormat,It,lt,Dt.colorSpace,D.isXRRenderTarget===!0),Xt=gt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Mt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,R);for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0)for(let Dt=0;Dt<R.mipmaps.length;Dt++)Et(G.__webglFramebuffer[ft][Dt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt);else Et(G.__webglFramebuffer[ft],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(R)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let ft=0,Dt=it.length;ft<Dt;ft++){const It=it[ft],lt=n.get(It);let Mt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),Vt(Mt,It),Et(G.__webglFramebuffer,D,It,i.COLOR_ATTACHMENT0+ft,Mt,0),m(It)&&g(Mt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Vt(ft,R),R.mipmaps&&R.mipmaps.length>0)for(let Dt=0;Dt<R.mipmaps.length;Dt++)Et(G.__webglFramebuffer[Dt],D,R,i.COLOR_ATTACHMENT0,ft,Dt);else Et(G.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ft,0);m(R)&&g(ft),e.unbindTexture()}D.depthBuffer&&re(D)}function st(D){const R=D.textures;for(let G=0,Z=R.length;G<Z;G++){const it=R[G];if(m(it)){const J=v(D),Nt=n.get(it).__webglTexture;e.bindTexture(J,Nt),g(J),e.unbindTexture()}}}const et=[],tt=[];function Q(D){if(D.samples>0){if(ct(D)===!1){const R=D.textures,G=D.width,Z=D.height;let it=i.COLOR_BUFFER_BIT;const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(D),ft=R.length>1;if(ft)for(let It=0;It<R.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Dt=D.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<R.length;It++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const lt=n.get(R[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,it,i.NEAREST),c===!0&&(et.length=0,tt.length=0,et.push(i.COLOR_ATTACHMENT0+It),D.depthBuffer&&D.resolveDepthBuffer===!1&&(et.push(J),tt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let It=0;It<R.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const lt=n.get(R[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function gt(D){return Math.min(s.maxSamples,D.samples)}function ct(D){const R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function vt(D){const R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Jt(D,R){const G=D.colorSpace,Z=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==qs&&G!==Ri&&(ue.getTransfer(G)===_e?(Z!==_n||it!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=be,this.setupRenderTarget=N,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ct}function qv(i,t){function e(n,s=Ri){let r;const o=ue.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return i.BYTE;if(n===Lu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===_n)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===da)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Fu)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===kc||n===zc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Hc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===jc||n===Zc||n===Jc||n===Kc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:$v,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends Ks{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new jv,g={},v=e.getContextAttributes();let x=null,y=null;const M=[],b=[],E=new at;let C=null;const w=new mn;w.viewport=new ge;const S=new mn;S.viewport=new ge;const P=[w,S],F=new g1;let H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=M[K];return rt===void 0&&(rt=new Wa,M[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=M[K];return rt===void 0&&(rt=new Wa,M[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=M[K];return rt===void 0&&(rt=new Wa,M[K]=rt),rt.getHandSpace()};function X(K){const rt=b.indexOf(K.inputSource);if(rt===-1)return;const Et=M[rt];Et!==void 0&&(Et.update(K.inputSource,K.frame,l||o),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let K=0;K<M.length;K++){const rt=b[K];rt!==null&&(b[K]=null,M[K].disconnect(rt))}H=null,W=null,m.reset();for(const K in g)delete g[K];t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,zt=null,Lt=null;v.depth&&(Lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?Ur:Ir,zt=v.stencil?Dr:Ni);const re={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(re),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:_n,type:Bn,depthTexture:new zl(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new di(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let rt=0;rt<K.removed.length;rt++){const Et=K.removed[rt],zt=b.indexOf(Et);zt>=0&&(b[zt]=null,M[zt].disconnect(Et))}for(let rt=0;rt<K.added.length;rt++){const Et=K.added[rt];let zt=b.indexOf(Et);if(zt===-1){for(let re=0;re<M.length;re++)if(re>=b.length){b.push(Et),zt=re;break}else if(b[re]===null){b[re]=Et,zt=re;break}if(zt===-1)break}const Lt=M[zt];Lt&&Lt.connect(Et)}}const q=new U,ot=new U;function mt(K,rt,Et){q.setFromMatrixPosition(rt.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);const zt=q.distanceTo(ot),Lt=rt.projectionMatrix.elements,re=Et.projectionMatrix.elements,be=Lt[14]/(Lt[10]-1),N=Lt[14]/(Lt[10]+1),st=(Lt[9]+1)/Lt[5],et=(Lt[9]-1)/Lt[5],tt=(Lt[8]-1)/Lt[0],Q=(re[8]+1)/re[0],gt=be*tt,ct=be*Q,vt=zt/(-tt+Q),Jt=vt*-tt;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Jt),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Lt[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Yt=be+vt,D=N+vt,R=gt-Jt,G=ct+(zt-Jt),Z=st*N/D*Yt,it=et*N/D*Yt;K.projectionMatrix.makePerspective(R,G,Z,it,Yt,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function wt(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,Et=K.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),F.near=S.near=w.near=rt,F.far=S.far=w.far=Et,(H!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,W=F.far),F.layers.mask=K.layers.mask|6,w.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const zt=K.parent,Lt=F.cameras;wt(F,zt);for(let re=0;re<Lt.length;re++)wt(Lt[re],zt);Lt.length===2?mt(F,w,S):F.projectionMatrix.copy(w.projectionMatrix),Vt(K,F,zt)};function Vt(K,rt,Et){Et===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return g[K]};let se=null;function ae(K,rt){if(h=rt.getViewerPose(l||o),p=rt,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;Et.length!==F.cameras.length&&(F.cameras.length=0,zt=!0);for(let N=0;N<Et.length;N++){const st=Et[N];let et=null;if(d!==null)et=d.getViewport(st);else{const Q=u.getViewSubImage(f,st);et=Q.viewport,N===0&&(t.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(y))}let tt=P[N];tt===void 0&&(tt=new mn,tt.layers.enable(N),tt.viewport=new ge,P[N]=tt),tt.matrix.fromArray(st.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(st.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),N===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),zt===!0&&F.cameras.push(tt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const N=u.getDepthInformation(Et[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Lt&&Lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<Et.length;N++){const st=Et[N].camera;if(st){let et=g[st];et||(et=new Zu,g[st]=et);const tt=u.getCameraImage(st);et.sourceTexture=tt}}}}for(let Et=0;Et<M.length;Et++){const zt=b[Et],Lt=M[Et];zt!==null&&Lt!==void 0&&Lt.update(zt,rt,l||o)}se&&se(K,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const ie=new ld;ie.setAnimationLoop(ae),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}}const $i=new sn,Jv=new Ct;function Kv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Wu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,x,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,x):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler($i)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));const M=x.program;n.updateUBOMapping(v,M);const b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){const x=u();v.__bindingPointIndex=x;const y=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],y=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,E=y.length;b<E;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,S=C.length;w<S;w++){const P=C[w];if(d(P,b,w,M)===!0){const F=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let X=0;X<H.length;X++){const z=H[X],j=_(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+W,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,y,M){const b=v.value,E=x+"_"+y;if(M[E]===void 0)return typeof b=="number"||typeof b=="boolean"?M[E]=b:M[E]=b.clone(),!0;{const C=M[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return M[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(v){const x=v.uniforms;let y=0;const M=16;for(let E=0,C=x.length;E<C;E++){const w=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,P=w.length;S<P;S++){const F=w[S],H=Array.isArray(F.value)?F.value:[F.value];for(let W=0,X=H.length;W<X;W++){const z=H[W],j=_(z),q=y%M,ot=q%j.boundary,mt=q+ot;y+=ot,mt!==0&&M-mt<j.storage&&(y+=M-mt),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=j.storage}}}const b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class t3{constructor(t={}){const{canvas:e=ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,g=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Ne;let b=0,E=0,C=null,w=-1,S=null;const P=new ge,F=new ge;let H=null;const W=new pt(0);let X=0,z=e.width,j=e.height,q=1,ot=null,mt=null;const wt=new ge(0,0,z,j),Vt=new ge(0,0,z,j);let se=!1;const ae=new kl;let ie=!1,K=!1;const rt=new Ct,Et=new U,zt=new ge,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function be(){return C===null?q:1}let N=n;function st(L,B){return e.getContext(L,B)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){const B="webgl2";if(N=st(B,L),N===null)throw st(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let et,tt,Q,gt,ct,vt,Jt,Yt,D,R,G,Z,it,J,Nt,ft,Dt,It,lt,Mt,Xt,Ft,yt,te;function O(){et=new h2(N),et.init(),Ft=new qv(N,et),tt=new i2(N,et,t,Ft),Q=new Wv(N,et),tt.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),gt=new f2(N),ct=new Lv,vt=new Xv(N,et,Q,ct,tt,Ft,gt),Jt=new r2(y),Yt=new l2(y),D=new _1(N),yt=new e2(N,D),R=new u2(N,D,gt,yt),G=new m2(N,R,D,gt),lt=new p2(N,tt,vt),ft=new s2(ct),Z=new Pv(y,Jt,Yt,et,tt,yt,ft),it=new Kv(y,ct),J=new Iv,Nt=new zv(et),It=new t2(y,Jt,Yt,Q,G,d,c),Dt=new Hv(y,G,tt),te=new Qv(N,gt,tt,Q),Mt=new n2(N,et,gt),Xt=new d2(N,et,gt),gt.programs=Z.programs,y.capabilities=tt,y.extensions=et,y.properties=ct,y.renderLists=J,y.shadowMap=Dt,y.state=Q,y.info=gt}O();const dt=new Zv(y,N);this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const L=et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(z,j,!1))},this.getSize=function(L){return L.set(z,j)},this.setSize=function(L,B,$=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,j=B,e.width=Math.floor(L*q),e.height=Math.floor(B*q),$===!0&&(e.style.width=L+"px",e.style.height=B+"px"),this.setViewport(0,0,L,B)},this.getDrawingBufferSize=function(L){return L.set(z*q,j*q).floor()},this.setDrawingBufferSize=function(L,B,$){z=L,j=B,q=$,e.width=Math.floor(L*$),e.height=Math.floor(B*$),this.setViewport(0,0,L,B)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(wt)},this.setViewport=function(L,B,$,Y){L.isVector4?wt.set(L.x,L.y,L.z,L.w):wt.set(L,B,$,Y),Q.viewport(P.copy(wt).multiplyScalar(q).round())},this.getScissor=function(L){return L.copy(Vt)},this.setScissor=function(L,B,$,Y){L.isVector4?Vt.set(L.x,L.y,L.z,L.w):Vt.set(L,B,$,Y),Q.scissor(F.copy(Vt).multiplyScalar(q).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){Q.setScissorTest(se=L)},this.setOpaqueSort=function(L){ot=L},this.setTransparentSort=function(L){mt=L},this.getClearColor=function(L){return L.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(L=!0,B=!0,$=!0){let Y=0;if(L){let V=!1;if(C!==null){const ut=C.texture.format;V=ut===Il||ut===Dl||ut===Ll}if(V){const ut=C.texture.type,bt=ut===Bn||ut===Ni||ut===Lr||ut===Dr||ut===Cl||ut===Pl,Pt=It.getClearColor(),St=It.getClearAlpha(),Wt=Pt.r,$t=Pt.g,Bt=Pt.b;bt?(p[0]=Wt,p[1]=$t,p[2]=Bt,p[3]=St,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=Wt,_[1]=$t,_[2]=Bt,_[3]=St,N.clearBufferiv(N.COLOR,0,_))}else Y|=N.COLOR_BUFFER_BIT}B&&(Y|=N.DEPTH_BUFFER_BIT),$&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),It.dispose(),J.dispose(),Nt.dispose(),ct.dispose(),Jt.dispose(),Yt.dispose(),G.dispose(),yt.dispose(),te.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gn),dt.removeEventListener("sessionend",r0),Bi.stop()};function xt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=gt.autoReset,B=Dt.enabled,$=Dt.autoUpdate,Y=Dt.needsUpdate,V=Dt.type;O(),gt.autoReset=L,Dt.enabled=B,Dt.autoUpdate=$,Dt.needsUpdate=Y,Dt.type=V}function ht(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function nt(L){const B=L.target;B.removeEventListener("dispose",nt),Ut(B)}function Ut(L){Kt(L),ct.remove(L)}function Kt(L){const B=ct.get(L).programs;B!==void 0&&(B.forEach(function($){Z.releaseProgram($)}),L.isShaderMaterial&&Z.releaseShaderCache(L))}this.renderBufferDirect=function(L,B,$,Y,V,ut){B===null&&(B=Lt);const bt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=qd(L,B,$,Y,V);Q.setMaterial(Y,bt);let St=$.index,Wt=1;if(Y.wireframe===!0){if(St=R.getWireframeAttribute($),St===void 0)return;Wt=2}const $t=$.drawRange,Bt=$.attributes.position;let oe=$t.start*Wt,xe=($t.start+$t.count)*Wt;ut!==null&&(oe=Math.max(oe,ut.start*Wt),xe=Math.min(xe,(ut.start+ut.count)*Wt)),St!==null?(oe=Math.max(oe,0),xe=Math.min(xe,St.count)):Bt!=null&&(oe=Math.max(oe,0),xe=Math.min(xe,Bt.count));const Ce=xe-oe;if(Ce<0||Ce===1/0)return;yt.setup(V,Y,Pt,$,St);let we,ye=Mt;if(St!==null&&(we=D.get(St),ye=Xt,ye.setIndex(we)),V.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*be()),ye.setMode(N.LINES)):ye.setMode(N.TRIANGLES);else if(V.isLine){let Ht=Y.linewidth;Ht===void 0&&(Ht=1),Q.setLineWidth(Ht*be()),V.isLineSegments?ye.setMode(N.LINES):V.isLineLoop?ye.setMode(N.LINE_LOOP):ye.setMode(N.LINE_STRIP)}else V.isPoints?ye.setMode(N.POINTS):V.isSprite&&ye.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Ee=V._multiDrawCounts,he=V._multiDrawCount,ln=St?D.get(St).bytesPerElement:1,ps=ct.get(Y).currentProgram.getUniforms();for(let hn=0;hn<he;hn++)ps.setValue(N,"_gl_DrawID",hn),ye.render(Ht[hn]/ln,Ee[hn])}else if(V.isInstancedMesh)ye.renderInstances(oe,Ce,V.count);else if($.isInstancedBufferGeometry){const Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,Ht);ye.renderInstances(oe,Ce,Ee)}else ye.render(oe,Ce)};function Me(L,B,$){L.transparent===!0&&L.side===Le&&L.forceSinglePass===!1?(L.side=nn,L.needsUpdate=!0,Zr(L,B,$),L.side=Ui,L.needsUpdate=!0,Zr(L,B,$),L.side=Le):Zr(L,B,$)}this.compile=function(L,B,$=null){$===null&&($=L),g=Nt.get($),g.init(B),x.push(g),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),L!==$&&L.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();const Y=new Set;return L.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ut=V.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){const Pt=ut[bt];Me(Pt,$,V),Y.add(Pt)}else Me(ut,$,V),Y.add(ut)}),g=x.pop(),Y},this.compileAsync=function(L,B,$=null){const Y=this.compile(L,B,$);return new Promise(V=>{function ut(){if(Y.forEach(function(bt){ct.get(bt).currentProgram.isReady()&&Y.delete(bt)}),Y.size===0){V(L);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let fe=null;function Qn(L){fe&&fe(L)}function Gn(){Bi.stop()}function r0(){Bi.start()}const Bi=new ld;Bi.setAnimationLoop(Qn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(L){fe=L,dt.setAnimationLoop(L),L===null?Bi.stop():Bi.start()},dt.addEventListener("sessionstart",Gn),dt.addEventListener("sessionend",r0),this.render=function(L,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(B),B=dt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,B,C),g=Nt.get(L,x.length),g.init(B),x.push(g),rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ae.setFromProjectionMatrix(rt,jn,B.reversedDepth),K=this.localClippingEnabled,ie=ft.init(this.clippingPlanes,K),m=J.get(L,v.length),m.init(),v.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&ba(ut,B,-1/0,y.sortObjects)}ba(L,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ot,mt),re=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,re&&It.addToRenderList(m,L),this.info.render.frame++,ie===!0&&ft.beginShadows();const $=g.state.shadowsArray;Dt.render($,L,B),ie===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,V=m.transmissive;if(g.setupLights(),B.isArrayCamera){const ut=B.cameras;if(V.length>0)for(let bt=0,Pt=ut.length;bt<Pt;bt++){const St=ut[bt];a0(Y,V,L,St)}re&&It.render(L);for(let bt=0,Pt=ut.length;bt<Pt;bt++){const St=ut[bt];o0(m,L,St,St.viewport)}}else V.length>0&&a0(Y,V,L,B),re&&It.render(L),o0(m,L,B);C!==null&&E===0&&(vt.updateMultisampleRenderTarget(C),vt.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(y,L,B),yt.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(g=x[x.length-1],ie===!0&&ft.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ba(L,B,$,Y){if(L.visible===!1)return;if(L.layers.test(B.layers)){if(L.isGroup)$=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(B);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ae.intersectsSprite(L)){Y&&zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);const bt=G.update(L),Pt=L.material;Pt.visible&&m.push(L,bt,Pt,$,zt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ae.intersectsObject(L))){const bt=G.update(L),Pt=L.material;if(Y&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),zt.copy(L.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),zt.copy(bt.boundingSphere.center)),zt.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(Pt)){const St=bt.groups;for(let Wt=0,$t=St.length;Wt<$t;Wt++){const Bt=St[Wt],oe=Pt[Bt.materialIndex];oe&&oe.visible&&m.push(L,bt,oe,$,zt.z,Bt)}}else Pt.visible&&m.push(L,bt,Pt,$,zt.z,null)}}const ut=L.children;for(let bt=0,Pt=ut.length;bt<Pt;bt++)ba(ut[bt],B,$,Y)}function o0(L,B,$,Y){const V=L.opaque,ut=L.transmissive,bt=L.transparent;g.setupLightsView($),ie===!0&&ft.setGlobalState(y.clippingPlanes,$),Y&&Q.viewport(P.copy(Y)),V.length>0&&jr(V,B,$),ut.length>0&&jr(ut,B,$),bt.length>0&&jr(bt,B,$),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function a0(L,B,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new di(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Oi:Bn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ut=g.state.transmissionRenderTarget[Y.id],bt=Y.viewport||P;ut.setSize(bt.z*y.transmissionResolutionScale,bt.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),St=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(ut),y.getClearColor(W),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),re&&It.render($);const $t=y.toneMapping;y.toneMapping=Di;const Bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),ie===!0&&ft.setGlobalState(y.clippingPlanes,Y),jr(L,$,Y),vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let xe=0,Ce=B.length;xe<Ce;xe++){const we=B[xe],ye=we.object,Ht=we.geometry,Ee=we.material,he=we.group;if(Ee.side===Le&&ye.layers.test(Y.layers)){const ln=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,c0(ye,$,Y,Ht,Ee,he),Ee.side=ln,Ee.needsUpdate=!0,oe=!0}}oe===!0&&(vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut))}y.setRenderTarget(Pt,St,Wt),y.setClearColor(W,X),Bt!==void 0&&(Y.viewport=Bt),y.toneMapping=$t}function jr(L,B,$){const Y=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ut=L.length;V<ut;V++){const bt=L[V],Pt=bt.object,St=bt.geometry,Wt=bt.group;let $t=bt.material;$t.allowOverride===!0&&Y!==null&&($t=Y),Pt.layers.test($.layers)&&c0(Pt,B,$,St,$t,Wt)}}function c0(L,B,$,Y,V,ut){L.onBeforeRender(y,B,$,Y,V,ut),L.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),V.onBeforeRender(y,B,$,Y,L,ut),V.transparent===!0&&V.side===Le&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,y.renderBufferDirect($,B,Y,V,L,ut),V.side=Ui,V.needsUpdate=!0,y.renderBufferDirect($,B,Y,V,L,ut),V.side=Le):y.renderBufferDirect($,B,Y,V,L,ut),L.onAfterRender(y,B,$,Y,V,ut)}function Zr(L,B,$){B.isScene!==!0&&(B=Lt);const Y=ct.get(L),V=g.state.lights,ut=g.state.shadowsArray,bt=V.state.version,Pt=Z.getParameters(L,V.state,ut,B,$),St=Z.getProgramCacheKey(Pt);let Wt=Y.programs;Y.environment=L.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(L.isMeshStandardMaterial?Yt:Jt).get(L.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&L.envMap===null?B.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",nt),Wt=new Map,Y.programs=Wt);let $t=Wt.get(St);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===bt)return h0(L,Pt),$t}else Pt.uniforms=Z.getUniforms(L),L.onBeforeCompile(Pt,y),$t=Z.acquireProgram(Pt,St),Wt.set(St,$t),Y.uniforms=Pt.uniforms;const Bt=Y.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),h0(L,Pt),Y.needsLights=Yd(L),Y.lightsStateVersion=bt,Y.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.directionalShadowMap.value=V.state.directionalShadowMap,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotShadowMap.value=V.state.spotShadowMap,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMap.value=V.state.pointShadowMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=$t,Y.uniformsList=null,$t}function l0(L){if(L.uniformsList===null){const B=L.currentProgram.getUniforms();L.uniformsList=Xo.seqWithValue(B.seq,L.uniforms)}return L.uniformsList}function h0(L,B){const $=ct.get(L);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function qd(L,B,$,Y,V){B.isScene!==!0&&(B=Lt),vt.resetTextureUnits();const ut=B.fog,bt=Y.isMeshStandardMaterial?B.environment:null,Pt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qs,St=(Y.isMeshStandardMaterial?Yt:Jt).get(Y.envMap||bt),Wt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,xe=!!$.morphAttributes.color;let Ce=Di;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ye=we!==void 0?we.length:0,Ht=ct.get(Y),Ee=g.state.lights;if(ie===!0&&(K===!0||L!==S)){const Je=L===S&&Y.id===w;ft.setState(Y,L,Je)}let he=!1;Y.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ee.state.version||Ht.outputColorSpace!==Pt||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==St||Y.fog===!0&&Ht.fog!==ut||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==$t||Ht.morphTargets!==Bt||Ht.morphNormals!==oe||Ht.morphColors!==xe||Ht.toneMapping!==Ce||Ht.morphTargetsCount!==ye)&&(he=!0):(he=!0,Ht.__version=Y.version);let ln=Ht.currentProgram;he===!0&&(ln=Zr(Y,B,V));let ps=!1,hn=!1,er=!1;const Te=ln.getUniforms(),wn=Ht.uniforms;if(Q.useProgram(ln.program)&&(ps=!0,hn=!0,er=!0),Y.id!==w&&(w=Y.id,hn=!0),ps||S!==L){Q.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Te.setValue(N,"projectionMatrix",L.projectionMatrix),Te.setValue(N,"viewMatrix",L.matrixWorldInverse);const rn=Te.map.cameraPosition;rn!==void 0&&rn.setValue(N,Et.setFromMatrixPosition(L.matrixWorld)),tt.logarithmicDepthBuffer&&Te.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,hn=!0,er=!0)}if(V.isSkinnedMesh){Te.setOptional(N,V,"bindMatrix"),Te.setOptional(N,V,"bindMatrixInverse");const Je=V.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(N,"boneTexture",Je.boneTexture,vt))}V.isBatchedMesh&&(Te.setOptional(N,V,"batchingTexture"),Te.setValue(N,"batchingTexture",V._matricesTexture,vt),Te.setOptional(N,V,"batchingIdTexture"),Te.setValue(N,"batchingIdTexture",V._indirectTexture,vt),Te.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(N,"batchingColorTexture",V._colorsTexture,vt));const Sn=$.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&lt.update(V,$,ln),(hn||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,Te.setValue(N,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=St,wn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),hn&&(Te.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&$d(wn,er),ut&&Y.fog===!0&&it.refreshFogUniforms(wn,ut),it.refreshMaterialUniforms(wn,Y,q,j,g.state.transmissionRenderTarget[L.id]),Xo.upload(N,l0(Ht),wn,vt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xo.upload(N,l0(Ht),wn,vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(N,"center",V.center),Te.setValue(N,"modelViewMatrix",V.modelViewMatrix),Te.setValue(N,"normalMatrix",V.normalMatrix),Te.setValue(N,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Je=Y.uniformsGroups;for(let rn=0,Ma=Je.length;rn<Ma;rn++){const Vi=Je[rn];te.update(Vi,ln),te.bind(Vi,ln)}}return ln}function $d(L,B){L.ambientLightColor.needsUpdate=B,L.lightProbe.needsUpdate=B,L.directionalLights.needsUpdate=B,L.directionalLightShadows.needsUpdate=B,L.pointLights.needsUpdate=B,L.pointLightShadows.needsUpdate=B,L.spotLights.needsUpdate=B,L.spotLightShadows.needsUpdate=B,L.rectAreaLights.needsUpdate=B,L.hemisphereLights.needsUpdate=B}function Yd(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,B,$){const Y=ct.get(L);Y.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ct.get(L.texture).__webglTexture=B,ct.get(L.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,B){const $=ct.get(L);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const jd=N.createFramebuffer();this.setRenderTarget=function(L,B=0,$=0){C=L,b=B,E=$;let Y=!0,V=null,ut=!1,bt=!1;if(L){const St=ct.get(L);if(St.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)vt.setupRenderTarget(L);else if(St.__hasExternalTextures)vt.rebindTextures(L,ct.get(L.texture).__webglTexture,ct.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Bt=L.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&ct.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(L)}}const Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);const $t=ct.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[B])?V=$t[B][$]:V=$t[B],ut=!0):L.samples>0&&vt.useMultisampledRTT(L)===!1?V=ct.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?V=$t[$]:V=$t,P.copy(L.viewport),F.copy(L.scissor),H=L.scissorTest}else P.copy(wt).multiplyScalar(q).floor(),F.copy(Vt).multiplyScalar(q).floor(),H=se;if($!==0&&(V=jd),Q.bindFramebuffer(N.FRAMEBUFFER,V)&&Y&&Q.drawBuffers(L,V),Q.viewport(P),Q.scissor(F),Q.setScissorTest(H),ut){const St=ct.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,$)}else if(bt){const St=B;for(let Wt=0;Wt<L.textures.length;Wt++){const $t=ct.get(L.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,$,St)}}else if(L!==null&&$!==0){const St=ct.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(L,B,$,Y,V,ut,bt,Pt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt]),St){Q.bindFramebuffer(N.FRAMEBUFFER,St);try{const Wt=L.textures[Pt],$t=Wt.format,Bt=Wt.type;if(!tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=L.width-Y&&$>=0&&$<=L.height-V&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pt),N.readPixels(B,$,Y,V,Ft.convert($t),Ft.convert(Bt),ut))}finally{const Wt=C!==null?ct.get(C).__webglFramebuffer:null;Q.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,B,$,Y,V,ut,bt,Pt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt]),St)if(B>=0&&B<=L.width-Y&&$>=0&&$<=L.height-V){Q.bindFramebuffer(N.FRAMEBUFFER,St);const Wt=L.textures[Pt],$t=Wt.format,Bt=Wt.type;if(!tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.bufferData(N.PIXEL_PACK_BUFFER,ut.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pt),N.readPixels(B,$,Y,V,Ft.convert($t),Ft.convert(Bt),0);const xe=C!==null?ct.get(C).__webglFramebuffer:null;Q.bindFramebuffer(N.FRAMEBUFFER,xe);const Ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await np(N,Ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ut),N.deleteBuffer(oe),N.deleteSync(Ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,B=null,$=0){const Y=Math.pow(2,-$),V=Math.floor(L.image.width*Y),ut=Math.floor(L.image.height*Y),bt=B!==null?B.x:0,Pt=B!==null?B.y:0;vt.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,bt,Pt,V,ut),Q.unbindTexture()};const Zd=N.createFramebuffer(),Jd=N.createFramebuffer();this.copyTextureToTexture=function(L,B,$=null,Y=null,V=0,ut=null){ut===null&&(V!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=V,V=0):ut=0);let bt,Pt,St,Wt,$t,Bt,oe,xe,Ce;const we=L.isCompressedTexture?L.mipmaps[ut]:L.image;if($!==null)bt=$.max.x-$.min.x,Pt=$.max.y-$.min.y,St=$.isBox3?$.max.z-$.min.z:1,Wt=$.min.x,$t=$.min.y,Bt=$.isBox3?$.min.z:0;else{const Sn=Math.pow(2,-V);bt=Math.floor(we.width*Sn),Pt=Math.floor(we.height*Sn),L.isDataArrayTexture?St=we.depth:L.isData3DTexture?St=Math.floor(we.depth*Sn):St=1,Wt=0,$t=0,Bt=0}Y!==null?(oe=Y.x,xe=Y.y,Ce=Y.z):(oe=0,xe=0,Ce=0);const ye=Ft.convert(B.format),Ht=Ft.convert(B.type);let Ee;B.isData3DTexture?(vt.setTexture3D(B,0),Ee=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(vt.setTexture2DArray(B,0),Ee=N.TEXTURE_2D_ARRAY):(vt.setTexture2D(B,0),Ee=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const he=N.getParameter(N.UNPACK_ROW_LENGTH),ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ps=N.getParameter(N.UNPACK_SKIP_PIXELS),hn=N.getParameter(N.UNPACK_SKIP_ROWS),er=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,$t),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);const Te=L.isDataArrayTexture||L.isData3DTexture,wn=B.isDataArrayTexture||B.isData3DTexture;if(L.isDepthTexture){const Sn=ct.get(L),Je=ct.get(B),rn=ct.get(Sn.__renderTarget),Ma=ct.get(Je.__renderTarget);Q.bindFramebuffer(N.READ_FRAMEBUFFER,rn.__webglFramebuffer),Q.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let Vi=0;Vi<St;Vi++)Te&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ct.get(L).__webglTexture,V,Bt+Vi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,ut,Ce+Vi)),N.blitFramebuffer(Wt,$t,bt,Pt,oe,xe,bt,Pt,N.DEPTH_BUFFER_BIT,N.NEAREST);Q.bindFramebuffer(N.READ_FRAMEBUFFER,null),Q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||L.isRenderTargetTexture||ct.has(L)){const Sn=ct.get(L),Je=ct.get(B);Q.bindFramebuffer(N.READ_FRAMEBUFFER,Zd),Q.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jd);for(let rn=0;rn<St;rn++)Te?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Sn.__webglTexture,V,Bt+rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Sn.__webglTexture,V),wn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,ut,Ce+rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,ut),V!==0?N.blitFramebuffer(Wt,$t,bt,Pt,oe,xe,bt,Pt,N.COLOR_BUFFER_BIT,N.NEAREST):wn?N.copyTexSubImage3D(Ee,ut,oe,xe,Ce+rn,Wt,$t,bt,Pt):N.copyTexSubImage2D(Ee,ut,oe,xe,Wt,$t,bt,Pt);Q.bindFramebuffer(N.READ_FRAMEBUFFER,null),Q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else wn?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Ee,ut,oe,xe,Ce,bt,Pt,St,ye,Ht,we.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,ut,oe,xe,Ce,bt,Pt,St,ye,we.data):N.texSubImage3D(Ee,ut,oe,xe,Ce,bt,Pt,St,ye,Ht,we):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ut,oe,xe,bt,Pt,ye,Ht,we.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ut,oe,xe,we.width,we.height,ye,we.data):N.texSubImage2D(N.TEXTURE_2D,ut,oe,xe,bt,Pt,ye,Ht,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ps),N.pixelStorei(N.UNPACK_SKIP_ROWS,hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,er),ut===0&&B.generateMipmaps&&N.generateMipmap(Ee),Q.unbindTexture()},this.initRenderTarget=function(L){ct.get(L).__webglFramebuffer===void 0&&vt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?vt.setTextureCube(L,0):L.isData3DTexture?vt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?vt.setTexture2DArray(L,0):vt.setTexture2D(L,0),Q.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,Q.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const on=2*Math.PI,li=i=>Math.max(0,Math.min(1,i)),ve=(i,t,e)=>i+(t-i)*e,vl=i=>i*i*(3-2*i),Zt=(i,t,e)=>vl(li((e-i)/(t-i)));function Xe(i=1){return()=>{let t=i+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const e3=Xe(66103),n3=Float32Array.from({length:65536},e3);function Eo(i,t){return n3[((t&255)<<8)+(i&255)]}function Ci(i,t){const e=Math.floor(i),n=Math.floor(t),s=vl(i-e),r=vl(t-n);return ve(ve(Eo(e,n),Eo(e+1,n),s),ve(Eo(e,n+1),Eo(e+1,n+1),s),r)}function wr(i,t){return Ci(i,t)*.52+Ci(2.04*i,2.04*t)*.26+Ci(4.22*i,4.22*t)*.14+Ci(8.38*i,8.38*t)*.08}const pd=238,Ve=pd*2+1,md=.25,To=i=>i/md+pd;class i3{surface=new Float32Array(Ve*Ve);constructor(t,e,n){const s=this.surface,r=new U,o=new Ct,a=(u,f,d)=>{if(f<.25)return;const p=Math.round(To(u)),_=Math.round(To(d));if(p<1||_<1||p>=Ve-1||_>=Ve-1)return;const m=p+Ve*_;s[m]<f&&(s[m]=f)},c=u=>{if(!(u instanceof ne)||u instanceof Cn||u.material.transparent)return;const f=u.geometry.getAttribute("position");for(let d=0;d<f.count;d++)r.fromBufferAttribute(f,d).applyMatrix4(u.matrixWorld),a(r.x,r.y,r.z)};t.updateWorldMatrix(!0,!0),t.traverse(c),n.supports.updateWorldMatrix(!0,!0),n.supports.traverse(c),n.plotClearance(a),e.traverse(u=>{if(!(u instanceof Cn)||!u.name)return;const f=!!u.geometry.attributes.litPane;for(let d=0;d<u.count;d++){u.getMatrixAt(d,o);const p=o.elements,_=p[13]+p[5]*(f?1.665:1);if(a(p[12],_,p[14]),f)for(let m=0;m<6;m++){const g=m*Math.PI/3;a(p[12]+p[0]*Math.cos(g)+p[8]*Math.sin(g),_-.4,p[14]+p[2]*Math.cos(g)+p[10]*Math.sin(g))}}}),a(0,10.74,0);for(const u of[-1,1]){const f=u>0?Ve-1:0,d=md*1.78,p=d*Math.SQRT2;for(let _=u>0?1:Ve-2;_!==f;_+=u)for(let m=u>0?1:Ve-2;m!==f;m+=u){const g=_*Ve+m,v=g-Ve*u;s[g]=Math.max(s[g],s[g-u]-d,s[v]-d,s[v-1]-p,s[v+1]-p)}}const l=new Float32Array(s.length),h=(u,f,d)=>{for(let p=4*Ve;p<u.length-4*Ve;p++)f[p]=(u[p]*6+4*(u[p-d]+u[p+d])+2*(u[p-2*d]+u[p+2*d])+(u[p-3*d]+u[p+3*d]))*.05};for(let u=0;u<3;u++)h(s,l,1),h(l,s,Ve)}height(t,e){const n=To(t),s=To(e),r=Math.floor(n),o=Math.floor(s);if(r<0||o<0||r>=Ve-1||o>=Ve-1)return 0;const a=this.surface,c=r+Ve*o;return ve(ve(a[c],a[c+1],n-r),ve(a[c+Ve],a[c+Ve+1],n-r),s-o)}lower=0;rate=0;reset(t){this.lower=t,this.rate=0}lift(t,e,n,s,r){const o=t.x-e.x,a=t.z-e.z,c=Math.hypot(o,a),l=Zt(4.2,9.9,c),h=Math.min(.42,5.2/Math.max(.01,c))*l,u=.014+.064*Zt(7.8,13,c);let f=0;for(let g=-5;g<=5;g++){const v=g*u,x=Math.cos(v),y=Math.sin(v),M=x*o-y*a,b=y*o+x*a,E=g*g*.214;for(let C=0;C<=9;C++){const w=h*C/9,S=this.height(e.x+M*(1-w),e.z+b*(1-w)),P=.58+.93*Zt(2.45,4.6,S),F=Zt(.27,.46,w),H=(S+P-e.y*w)/(1-w),W=ve(H,S,F);f=Math.max(f,W-E)}}if(f=Math.max(s,Math.min(f,13.1)),r)this.reset(f);else{const g=this.lower-f,v=g>0?9:18,x=this.rate+v*g,y=Math.exp(-v*n);this.lower=f+(g+n*x)*y,this.rate=(this.rate-n*v*x)*y}const d=this.height(t.x,t.z),p=d+.56+.78*Zt(2.51,5,d),_=Math.max(0,.56-Math.abs(this.lower-p)),m=Math.max(this.lower,p)+_*_/2.24-t.y;t.y+=m>.24?m:m<-.24?0:(m+.24)**2/.96}}function Zl(i,t,e){const n=i.index,s=i.attributes.position.count>65535?new Uint32Array(n.count+t.length+e.length):new Uint16Array(n.count+t.length+e.length);s.set(n.array,0),s.set(e,n.count),s.set(t,n.count+e.length),i.setIndex(new ce(s,1));const r=[0,n.count];i.userData.near=r,i.userData.levels=[[n.count+e.length,t.length],[n.count,e.length],r,r],i.setDrawRange(0,n.count)}function s3(i,t){i.traverse(e=>{if(!("geometry"in e))return;const n=e.geometry,s=n.userData.levels?.[t];s&&n.setDrawRange(s[0],s[1])})}function xl(i,t,e,n){const s=[];let r=0;for(let o=1;o<=t;o++){if(o!==t&&!n(o))continue;let a=0;for(let c=1;c<=i;c++){if(c!==i&&!e(c))continue;const l=r*(i+1),h=o*(i+1);s.push(l+a,h+a,l+c,h+a,h+c,l+c),a=c}r=o}return s}const On=Math.PI*2,kt=Math.PI,A={ink:1516860,coal:2236456,rail:2308162,slate:3489882,copper:3764598,snow:16054783,snowBlue:13887227,ice:12047857,rose:10757177,ruby:12789815,holly:1526328,spruce:2450252,blackwood:3612196,wood:6829867,oak:10443065,cedar:8536622,honey:13142090,butter:16772033,ivory:15718835,cream:16113596,oldBrass:12158277,brass:16039001,sun:16764531,glow:16760934},Bs=(i,t,e)=>new U(i,t,e),r3=Bs(0,1,0),_h=new gi,o3=new pi(1,14,10),yh=new pi(1,8,5),bh=new Gl(1),a3=new Xl(1),Ao=new Hn,Mh=new Map,wh=new WeakMap;function gd(i,t){let e=Mh.get(i);return e||(e=t(),Mh.set(i,e)),e}function Sh(i,t,e=!1){const n=Math.round(i*100)/100;return gd("p"+t+","+n+","+e,()=>new ds(n,1,1,t,1,e))}function c3(i){const t=wh.get(i);if(t)return t;if(!(i instanceof pi||i instanceof fs))return;const e=i instanceof pi,n=e?i.parameters.widthSegments:i.parameters.tubularSegments,s=e?i.parameters.heightSegments:i.parameters.radialSegments,r=[];for(let o=0;o<s;o+=2){const a=Math.min(o+2,s);for(let c=0;c<n;c+=2){const l=Math.min(c+2,n),h=o*(n+1)+c,u=o*(n+1)+l,f=a*(n+1)+c,d=a*(n+1)+l;e?(o>0&&r.push(u,h,d),a<s&&r.push(h,f,d)):r.push(f,h,d,h,u,d)}}return wh.set(i,r),r}let l3=class{constructor(t){this.kind=t}kind;position=[];normal=[];uv=[];colour=[];meta=[];anchors=[];index=[];reduced=[];detailed=[];add(t,e,n,s,r,o,a,c){const l=t.getAttribute("position"),h=t.getAttribute("normal"),u=t.getAttribute("uv"),f=t.getAttribute("color"),d=this.position.length/3,p=e.elements,_=new jt().getNormalMatrix(e).elements,m=new pt(n).multiplyScalar(s),g=this.kind==="illuminated"||this.kind==="spill"||this.kind==="shadow",v=e.determinant()<0;for(let b=0;b<l.count;b++){const E=l.getX(b),C=l.getY(b),w=l.getZ(b);this.position.push(p[0]*E+p[4]*C+p[8]*w+p[12],p[1]*E+p[5]*C+p[9]*w+p[13],p[2]*E+p[6]*C+p[10]*w+p[14]);const S=h.getX(b),P=h.getY(b),F=h.getZ(b),H=_[0]*S+_[3]*P+_[6]*F,W=_[1]*S+_[4]*P+_[7]*F,X=_[2]*S+_[5]*P+_[8]*F,z=1/(Math.hypot(H,W,X)||1);if(this.normal.push(H*z,W*z,X*z),this.kind==="timber"){const j=Math.hypot(p[0],p[1],p[2]),q=Math.hypot(p[4],p[5],p[6]),ot=Math.hypot(p[8],p[9],p[10]),mt=q>j&&q>ot?C*q:j>ot?E*j:w*ot;this.uv.push(mt*.58+p[14]*.29,(E*j+C*q+w*ot-mt)*1.8+p[12]*.83+p[13]*1.1)}else a?this.uv.push(a[0]+u.getX(b)*a[2],a[1]+u.getY(b)*a[3]):this.uv.push(u?.getX(b)??0,u?.getY(b)??0);f?this.colour.push(m.r*f.getX(b),m.g*f.getY(b),m.b*f.getZ(b)):this.colour.push(m.r,m.g,m.b),g&&this.meta.push(r,o),c?this.anchors.push(c[0],c[1],c[2]):this.anchors.push(0,0,0)}const x=t.getIndex(),y=c3(t),M=y?this.detailed:this.index;if(y)for(let b=0;b<y.length;b+=3)this.reduced.push(d+y[b],d+y[b+(v?2:1)],d+y[b+(v?1:2)]);if(x)for(let b=0;b<x.count;b+=3)M.push(d+x.getX(b),d+x.getX(b+(v?2:1)),d+x.getX(b+(v?1:2)));else for(let b=0;b<l.count;b+=3)M.push(d+b,d+b+(v?2:1),d+b+(v?1:2))}mesh(t){const e=new le;e.setAttribute("position",new Gt(this.position,3)),e.setAttribute("site",new Mp(this.anchors,3)),e.setAttribute("normal",new Gt(this.normal,3)),e.setAttribute("uv",new Gt(this.uv,2)),e.setAttribute("color",new Gt(this.colour,3)),this.meta.length&&e.setAttribute("village",new Gt(this.meta,2)),this.reduced.length?(e.setIndex(this.reduced.concat(this.index,this.detailed)),e.userData.near=[this.reduced.length,this.index.length+this.detailed.length],e.userData.far=[0,this.index.length+this.reduced.length],e.setDrawRange(this.reduced.length,this.index.length+this.detailed.length)):e.setIndex(this.index),e.computeBoundingSphere();const n=new ne(e,t),s=this.kind!=="spill"&&this.kind!=="shadow"&&this.kind!=="illuminated";return n.castShadow=s&&this.kind!=="ice"&&this.kind!=="paint"&&this.kind!=="floe",n.receiveShadow=s,n.name="Village • "+this.kind,this.kind==="shadow"&&(n.renderOrder=1),this.kind==="spill"&&(n.renderOrder=2),n}};function Rn(i,t,e){const n=new le;return n.setAttribute("position",new Gt(i.flat(),3)),n.setIndex(t),n.computeVertexNormals(),n}const wi=(i,t,e)=>new Ze().setFromEuler(new sn(i,t,e,"YXZ")),Eh=(i,t,e,n,s,r,o)=>new Ct().compose(Bs(i,t,e),n,Bs(s,r,o));let va=class{constructor(t,e=120843){this.finish=t,this.seed=e}finish;parts=new Map;frame=new Ct;seed;phase=.5;footprint=0;anchor;rand(t=0,e=1){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,t+(e-t)*this.seed/4294967296}pick(t){return t[Math.floor(this.rand(0,t.length))]}world(t,e,n){return Bs(t,e,n).applyMatrix4(this.frame)}pose(){return this.frame.clone()}block(t,e,n,s,r,o=0,a=0,c=1){const l=this.frame,h=this.phase,u=this.anchor;this.footprint&&!u&&(this.anchor=[Math.round(t*100),Math.round(n*100),Math.round(this.footprint*100)]),this.frame=l.clone().multiply(Eh(t,e,n,wi(o,s,a),c,c,c)),r(),this.frame=l,this.phase=h,this.anchor=u}stage(t,e,n,s,r){this.block(t,e,n,0,r,0,s)}put(t,e,n,s,r,o,a=1,c=1,l=1,h=wi(0,0,0),u=1,f=0,d){let p=this.parts.get(t);p||(p=new l3(t),this.parts.set(t,p)),p.add(n,this.frame.clone().multiply(Eh(s,r,o,h,a,c,l)),e,u,this.phase,f,d,this.anchor)}box(t,e,n,s,r,o,a,c,l=0,h=0,u=0){this.put(t,e,_h,n,s,r,o,a,c,wi(h,u,l))}ball(t,e,n,s,r,o,a=o,c=o,l=1,h=0,u=0){const f=l===2?o3:l===1?yh:l===0?bh:a3;this.put(t,e,f,n,s,r,o,a,c,wi(u,0,h))}column(t,e,n,s,r,o,a,c=o,l=12,h=0,u=0,f=1){this.put(t,e,Sh(c/o,l),n,s,r,o,a,o,wi(h,0,u),f)}beam(t,e,n,s,r,o=r,a=0,c=1){const l=Bs(...s).sub(Bs(...n)),h=l.length();if(h<1e-5)return;const u=new Ze().setFromUnitVectors(r3,l.normalize());this.put(t,e,a?Sh(c,a,!0):_h,(n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2,r,h,o,u)}wire(t,e,n,s,r=6){for(let o=1;o<n.length;o++)this.beam(t,e,n[o-1],n[o],s,s,r)}ring(t,e,n,s,r,o,a,c=0,l=24,h=0,u=On){const f=Math.round(a/o*100)*.01,d=gd("o"+f+","+l+","+u,()=>new fs(1,f,6,l,u));this.put(t,e,d,n,s,r,o,o,o,wi(c,0,h))}light(t,e,n,s,r=A.sun,o=4,a=!1){this.put("illuminated",r,a?yh:bh,t,e,n,s,s,s,void 0,o)}glass(t,e,n,s,r,o=A.glow,a=2.25,c=1){this.put("illuminated",o,Ao,t,e,n,s,r,1,void 0,a,c)}sign(t,e,n,s,r,o){this.put("paint",16777215,Ao,t,e,n,s,r,1,void 0,1,0,this.finish.rect(o))}stamp(t,e,n,s,r=.5,o=.026,a=A.ink){this.put("shadow",a,Ao,t,o,e,n,s,1,wi(-kt/2,0,0),1,r)}pool(t,e,n,s,r=.56,o=.031,a=16755273,c=0){this.put("spill",a,Ao,t,o,e,n,s,1,wi(-kt/2,0,0),r,c)}snow(t,e,n,s,r,o,a=1,c=A.snow){const l=a===2?12:a===1?6:3,h=a===2?9:a===1?5:2,u=this.rand(0,50),f=[],d=[],p=2*(l+h),_=(x,y)=>Math.cos(x*6+u)*.6+Math.sin(y*7+u)*.5+Math.cos(11*y+5*x+2*u)*.32;for(let x=0;x<(a?5:3);x++){const y=a?[.77,.96,1,.95,.65][x]:[.78,1,.82][x],M=a?[-.5,-.44,-.05,.33,.49][x]:[-.48,.06,.49][x],b=1-y,E=1-Math.min(s*.5,r*1.75)/s*b*2.9,C=1-Math.min(o*.5,r*1.75)/o*b*2.9;for(let w=0;w<p;w++){const S=w<l?-1+2*w/l:w<l+h?1:w<2*l+h?1-2*(w-l-h)/l:-1,P=w<l?-1:w<l+h?-1+2*(w-l)/h:w<2*l+h?1:1-2*(w-2*l-h)/h,F=_(S,P),H=S*S*P*P;if(f.push([S*(s*E*.5+Math.min(s*.09,r*.12)*(F*.58-H)),r*(M+(M<.1?.125:.08)*F+(M>0?.02:0)),P*(o*C*.5+Math.min(o*.12,r*.17)*(.39*_(P,-S)-H))]),x){const W=(x-1)*p+w,X=(x-1)*p+(w+1)%p;d.push(W,W+p,X,X,W+p,X+p)}}}const m=f.length-p,g=f.length;f.push([0,r*.53,0],[0,-r*.48,0]);for(let x=0;x<p;x++){const y=(x+1)%p;d.push(g,m+y,m+x,g+1,x,y)}const v=Rn(f,d);this.put("snow",c,v,t,e,n),v.dispose()}bake(t,e){const n=new Se;n.name=e;for(const[s,r]of this.parts){const o=this.finish.materials[s];n.add(r.mesh(o))}return t.add(n),this.parts.clear(),n}};const vd=(()=>{const i=[[0,0,.32],[0,0,-.18]],t=[];for(let e=0;e<10;e++){const n=e*kt/5,s=e%2?.473:1;i.push([-s*Math.sin(n),s*Math.cos(n),0]),t.push(0,2+e,2+(e+1)%10,1,2+(e+1)%10,2+e)}return Rn(i,t).toNonIndexed()})();vd.computeVertexNormals();const h3=(()=>{const i=[],t=[],e=[.015,.217,.148,.304,.189,.277,.143,.173,.004];for(let n=0;n<e.length;n++){const s=n/(e.length-1),r=e[n],o=.107*Math.sin(s*kt);if(i.push([-r,s,o*.32],[0,s,o+.011],[r,s,o*.32]),n>0)for(const a of[0,1]){const c=(n-1)*3+a;t.push(c,c+1,c+3,c+1,c+4,c+3)}}return Rn(i,t)})();function Gr(i,t,e,n,s,r,o=!1){i.stage(t,e,n,r,()=>i.put("cloth",o?3305547:1463358,h3,0,0,0,s,s,s))}function as(i,t,e,n,s,r=!0){i.put(r?"brass":"illuminated",r?A.brass:A.sun,vd,t,e,n,s,s,s,void 0,r?1.25:2.8)}function xa(i,t,e,n,s,r=A.ruby){i.block(t,e,n,0,()=>{for(const o of[-1,1])i.ball("cloth",r,.45*o,.08,0,.53,.36,.165,1,o*.24),i.ball("cloth",10228779,.45*o,.036,.066,.36,.143,.139,0,o*.19),i.box("cloth",r,.255*o,-.43,-.065,.24,1.02,.07,o*.41);i.ball("cloth",r,0,0,.134,.221,.218,.18,1)},0,0,s)}function Pi(i,t,e,n,s){i.ring("cloth",A.holly,t,e,n,s*.78,s*.187,0,16);for(let r=0;r<18;r++){const o=On*r/18,a=t+Math.cos(o)*s*.785,c=e+Math.sin(o)*s*.785;i.ball("cloth",r%2?A.holly:A.spruce,a,c,n+.1*s,.22*s,.32*s,.15*s,0,o-.41),r%3===1&&i.ball("enamel",A.ruby,a,c,n+.24*s,.12*s,.12*s,.12*s,0),r%3===0&&i.light(a,c,n+.222*s,.077*s,A.sun,2.75)}xa(i,t,e+s*.67,n+s*.24,s*.55)}function an(i,t,e,n,s,r=.19,o=12,a=!0){const c=[];for(let l=0;l<=o;l++){const h=l/o,u=t+s*(h-.5),f=e-r*Math.sin(h*kt);c.push([u,f,n]),a&&i.ball("cloth",l%2?A.holly:A.spruce,u,f,n,s/o*.91,.083,.074,0,-.43*Math.cos(h*kt)),!(l===0||l===o)&&(a&&l%3===0?i.ball("enamel",A.ruby,u,f-.013,n+.072,.05,.047,.047,0):i.light(u,f-(a?.061:.043),n+(a?.063:0),a?.037:.034,l%3?16763509:16772014,4))}i.wire("cloth",a?A.holly:A.blackwood,c,a?.041:.012,5)}function Sr(i,t,e,n,s,r,o,a=0){const[c,l]=i.pick([[A.rose,A.brass],[A.holly,A.butter],[A.honey,A.ruby],[A.cream,A.rose],[3103085,A.brass]]);i.block(t,e,n,a,()=>{i.box("cloth",c,0,r*.5,0,s,r,o),i.box("cloth",c,0,r*.912,0,s+.016,r*.2,o+.016),i.box("enamel",l,0,r*.5,0,s*.17,r+.025,o+.023),i.box("enamel",l,0,r*.5,0,s+.023,r+.024,o*.17);for(const h of[-1,1])i.ball("enamel",l,h*s*.119,r+.041,0,s*.15,r*.096,o*.069,0,h*.37)})}function na(i,t,e,n,s,r,o,a=!0){i.box("timber",A.blackwood,t,e,n,s+.079,r+.074,.115),i.box("brass",A.oldBrass,t,e,n+.047,s+.042,r+.042,.043),i.sign(t,e,n+.073,s,r,o),a&&i.snow(t,e+r*.5+.049,n,s+.121,.096,.177,0)}function rc(i,t,e=.62,n=!1){for(let s=0;s<t.length;s++){const[r,o]=t[s];if(i.box("timber",A.wood,r,e*.47,o,.123,e+.04,.123),i.box("timber",A.cedar,r,e-.04,o,.161,.086,.161),i.ball("snow",A.snow,r,e+.018,o,.106,.066,.106),s===0)continue;const[a,c]=t[s-1],l=Math.hypot(r-a,o-c);i.block((r+a)/2,0,(o+c)/2,Math.atan2(c-o,r-a),()=>{for(const h of[.21*e,.77*e])i.box("timber",A.oak,0,h,0,l-.08,.085,.076);i.snow(0,e*.77+.054,0,l-.024,.075,.13,0);for(const h of[-1,1])i.box("timber",A.wood,l*.19*h,e*.45,.048,.074,e*.75,.044);n&&an(i,0,e*.8,.091,l,.148,5,!1),i.stamp(0,0,l*1.35,.67,.27)})}}function u3(i,t,e,n=1,s=0,r=!0){i.block(t,0,e,s,()=>{i.phase=i.rand(.01,.978),i.pool(0,0,3.957,3.661,1.09,.034,16757583),i.pool(.025,.027,2.137,2.115,.73,.038,16760152),i.stamp(0,0,1.096,1.083,.721,.044),i.column("enamel",A.rail,0,.079,0,.241,.192,.236,10),i.column("brass",A.oldBrass,0,.182,0,.222,.042,.221,10),i.column("enamel",A.rail,0,.267,0,.211,.141,.131,12),i.column("enamel",A.rail,0,.541,0,.128,.444,.089,12),i.column("brass",A.oldBrass,0,.753,0,.118,.066,.11,12),i.column("enamel",A.rail,0,1.391,0,.074,1.241,.048,12),i.column("enamel",A.rail,0,1.944,0,.077,.222,.133,12);for(const o of[.875,1.649,1.866,1.983])i.column("brass",A.brass,0,o,0,o>1.86?.117:.08,.038,o>1.86?.127:.082,12);i.column("enamel",A.rail,0,2.081,0,.113,.151,.251,8),i.column("brass",A.brass,0,2.153,0,.271,.046,.271,8),i.column("illuminated",16760675,0,2.454,0,.204,.572,.289,8,0,0,2.915);for(let o=0;o<8;o++){const a=On*o/8+kt/8,c=Math.cos(a),l=Math.sin(a);i.beam("enamel",A.rail,[c*.207,2.159,l*.207],[c*.302,2.741,l*.302],.014,.014,6),i.ball("brass",A.brass,c*.307,2.779,l*.307,.028,.048,.028,0)}i.column("enamel",A.rail,0,2.731,0,.319,.068,.321,8),i.column("brass",A.brass,0,2.786,0,.343,.053,.344,8),i.column("enamel",A.rail,0,2.906,0,.351,.213,.106,8),i.column("snow",A.snow,0,2.962,0,.369,.199,.113,8),i.ball("snow",A.snow,0,3.031,0,.146,.087,.153,1),i.column("brass",A.brass,0,3.128,0,.045,.143,.032,8),i.ball("brass",A.brass,0,3.191,0,.058,.084,.058,1);for(const o of[-1,1]){const a=[];for(let c=0;c<=12;c++){const l=-kt/2+c*.351;a.push([o*(.167+.099*Math.cos(l)),1.988+.111*Math.sin(l),0])}i.wire("enamel",A.rail,a,.017),i.beam("enamel",A.rail,[.38*o,1.919,0],[.061*o,1.872,0],.029,.029,6),i.ball("brass",A.brass,.38*o,1.919,0,.042,.053,.042,1),r&&(i.beam("brass",A.brass,[o*.344,1.894,0],[o*.344,1.734,0],.007,.007,5),i.ball("enamel",A.ruby,o*.344,1.667,0,.09,.106,.09))}if(r){for(let o=0;o<9;o++){const a=o/8*kt*1.65;i.block(0,1.391+o*.054,0,a,()=>{i.ball("cloth",o%2?A.spruce:A.holly,0,0,.092,.086,.104,.076,1),Gr(i,0,.081,.142,.194,kt+.662,!!(o%2)),Gr(i,0,.073,.141,.218,kt-.561,!(o%2)),o%3===0&&i.ball("enamel",A.ruby,.016,.035,.169,.034)})}xa(i,0,1.765,.122,.198)}i.ball("snow",A.snow,-.136,.084,.066,.347,.136,.25)},0,0,n)}function oc(i,t,e,n){i.block(t,0,e,n,()=>{i.stamp(0,.023,2.744,1.221,.637);for(const s of[-1,1]){const r=s*.673;for(const o of[-1,1])i.beam("enamel",A.rail,[r,.427,o*.131],[r,.021,o*.242],.043,.043,8),i.ball("enamel",A.rail,r,.041,o*.242,.077,.037,.072,1);i.beam("enamel",A.rail,[r,.362,-.162],[r,.981,-.348],.034,.034,7),i.box("enamel",A.rail,r,.369,0,.081,.067,.571),i.block(r,0,0,kt/2,()=>{i.ring("enamel",A.rail,0,.525,0,.169,.025,0,13,0,kt*1.47),i.box("timber",A.oak,0,.704,0,.432,.051,.096),i.snow(0,.742,0,.486,.056,.136,0)})}for(let s=0;s<4;s++)i.box("timber",A.oak,0,.436,-.184+s*.119,1.701,.067,.111);for(let s=0;s<3;s++){i.box("timber",s%2?A.cedar:A.oak,0,.557+s*.146,-.204-s*.045,1.693,.128,.061,0,-.234);for(const r of[-1,1])i.ball("brass",A.oldBrass,r*.674,.557+s*.146,-.164-s*.045,.02,.02,.016,0)}i.snow(0,.969,-.333,1.773,.137,.191,1),i.snow(-.321,.489,-.07,1.047,.122,.394,0),i.snow(.501,.475,-.073,.635,.078,.251,0),Sr(i,.475,.493,.069,.269,.251,.281,.182),i.ball("snow",A.snow,-.738,.077,-.085,.307,.126,.33)})}function d3(i,t,e,n){i.block(t,0,e,n,()=>{i.stamp(0,0,1.197,1.128,.678),i.column("enamel",A.rail,0,.105,0,.262,.244,.25,20),i.column("enamel",A.rose,0,.67,0,.224,.932,.226,24);for(const s of[.254,.969,1.078])i.column("brass",A.brass,0,s,0,.236,.037,.236,20);i.column("enamel",A.ruby,0,1.149,0,.271,.127,.278,20),i.column("enamel",A.rose,0,1.246,0,.304,.096,.148,20),i.ball("snow",A.snow,0,1.291,0,.311,.131,.306,2),i.box("brass",A.brass,0,.897,.227,.332,.13,.052),i.box("enamel",A.coal,0,.894,.253,.294,.068,.034),i.box("enamel",A.ruby,0,.984,.254,.389,.044,.168,0,.252),i.snow(0,1.012,.237,.377,.063,.131,0),i.sign(0,.704,.232,.264,.091,"mail"),as(i,0,.51,.224,.101),i.box("cloth",A.cream,.043,.872,.307,.201,.021,.192,.019,.206,.197),i.ball("snow",A.snow,.167,.063,.06,.251,.127,.264)})}function f3(i,t,e,n){i.block(t,0,e,n,()=>{i.stamp(0,0,.878,.846,.629),i.box("timber",A.wood,0,.951,0,.135,1.998,.131),i.ball("snow",A.snow,0,1.968,0,.096,.067,.094);for(const[s,r]of["lake","station","north"].entries()){const o=s===1?-1:1,a=.924+s*.374;i.stage(0,a,0,s===0?.041:-.052,()=>{const c=o*.14;na(i,c,0,.111,1.014,.222,r);const l=Rn([[.51,-.151,.168],[.753,0,.168],[.51,.151,.168]],[0,1,2]);i.put("timber",r==="north"?A.rose:s===1?A.holly:A.oak,l,c,0,0,o,1,1),l.dispose(),i.box("timber",A.wood,c+o*.547,0,.117,.182,.18,.098,kt/4),i.ball("brass",A.oldBrass,c-o*.438,0,.194,.031,.031,.016,0)})}i.ball("snow",A.snow,0,.068,0,.321,.127,.299)})}function p3(i,t,e){i.block(-5.348,0,4.869,.246,()=>{i.stamp(0,.04,1.862,1.201,.649),i.ball("snow",A.snowBlue,0,.091,0,.703,.168,.563,2),i.ball("snow",A.snow,0,.431,0,.511,.488,.474,2),i.ball("snow",A.snow,-.014,1.014,0,.394,.402,.377,2);for(let n=0;n<3;n++){const s=.784+n*.184,r=.378*Math.sqrt(1-((s-1.014)/.404)**2);i.ball("enamel",A.coal,i.rand(-.027,.027),s,r+.012,.044,.046,.033,1)}for(const n of[-1,1]){const s=n>0?1.55:1.254;i.beam("timber",A.wood,[n*.287,1.03,.011],[n*.591,1.218,-.038],.032,.032,7,.864),i.beam("timber",A.wood,[n*.588,1.209,-.038],[n*.781,s,.054],.029,.029,6,.686),i.beam("timber",A.wood,[n*.493,1.15,-.015],[n*.531,1.338,-.096],.019,.019,6,.635),i.stage(n*.783,s,.063,-n*.336,()=>{i.ball("cloth",A.rose,0,.017,0,.103,.132,.074,1),i.ball("cloth",A.ruby,-n*.095,.012,.026,.061,.07,.048,1),i.column("cloth",A.butter,0,-.082,0,.092,.081,.096,10)})}i.ring("cloth",A.rose,0,1.279,0,.258,.101,kt*.5,22),i.ring("cloth",A.ruby,0,1.305,0,.283,.067,kt*.5,22),i.ring("cloth",A.cream,0,1.253,0,.344,.012,kt*.5,22);for(const[n,s,r]of[[-.105,.435,-.18],[-.238,.527,-.271]])i.stage(n,1.263,n>-.2?.367:.292,r,()=>{i.box("cloth",A.rose,0,-s*.47,0,.127,s,.062);for(let o=0;o<3;o++)i.box("cloth",o===1?A.spruce:A.butter,0,-s+o*.054+.056,.006,.129,.024,.065);for(let o=0;o<4;o++)i.box("cloth",A.ruby,(o-1.5)*.031,-s-.008,0,.014,.088,.042,i.rand(-.146,.146))});i.stage(-.018,1.546,0,-.069,()=>{i.ball("snow",A.snow,0,0,0,.326,.314,.314,2);for(const n of[-1,1])i.ball("enamel",A.coal,n*.113,.048,.284,.04,.048,.036,1),i.ball("cloth",16777215,n*.113-.007,.061,.314,.011,.012,.009,0),i.ball("cloth",16561825,n*.185,-.042,.249,.057,.031,.015);for(let n=0;n<7;n++){const s=(n-3)*.042,r=-.135+.047*((n-3)/3)**2;i.ball("enamel",A.coal,s,r,Math.sqrt(.314*.314-s*s-r*r)+.003,.016,.017,.015,1)}i.beam("enamel",15560737,[0,-.008,.301],[.07,-.041,.578],.064,.066,12,.051),i.stage(.021,.273,0,-.157,()=>{const n=new va(i.finish,117);n.column("cloth",A.coal,0,.026,0,.366,.066,.364,24),n.column("cloth",A.ink,0,.214,0,.231,.389,.249,24),n.column("cloth",A.ruby,0,.111,0,.247,.101,.248,24),n.column("brass",A.brass,0,.162,0,.249,.014,.249,24),n.ball("snow",A.snow,.011,.413,0,.263,.061,.257,2);for(const a of[-1,1])n.ball("cloth",A.holly,-.195+a*.047,.143,.177,.042,.106,.026,1,a*.947);for(let a=0;a<3;a++)n.ball("enamel",A.ruby,-.226+a*.039,.116+a%2*.037,.215,.034,.036,.031,1);const s=n.bake(t,"Snowman · top hat with holly");i.pose().decompose(s.position,s.quaternion,s.scale);const r=s.position.y,o=s.quaternion.clone();s.traverse(a=>{a.castShadow=!1}),e.animate.push(a=>{const c=a.time-e.touched.snowman,l=Math.max(0,Math.min(1,c/.77)),h=l*(1-l)*4,u=Math.max(0,Math.min(1,(c-.77)/.21));s.position.y=r+.39*h+.041*Math.sin(kt*u),s.quaternion.copy(o),s.rotateZ(-.391*h),s.rotateX(.179*h)})})})})}function m3(i){i.block(-6.639,0,5.91,.719,()=>{i.stamp(0,0,1.419,2.477,.67);for(const t of[-1,1]){const e=.286*t,n=[[e,.061,-.653],[e,.061,.463],[e,.095,.625],[e,.158,.722],[e,.294,.723],[e,.366,.618],[e,.272,.53]];i.wire("enamel",A.ruby,n,.033,7);for(const s of[-1,1])i.box("timber",A.cedar,e,.156,s*.392,.061,.201,.067);i.box("timber",A.wood,0,.236,t*.392,.703,.083,.089)}for(let t=0;t<5;t++)i.box("timber",A.oak,(t-2)*.137,.302,0,.128,.041,1.167);Sr(i,-.078,.324,-.237,.449,.329,.421,.072),Sr(i,.027,.663,-.235,.276,.272,.282,-.183),Sr(i,.085,.324,.238,.344,.284,.361,-.138)})}const qo=[[-3.501,4.317,.925,.119],[-11.017,3.432,.767,.343],[3.527,3.559,.921,-.172],[11.245,3.262,.831,-.414],[4.253,-1.341,.819,-.191],[-7.122,-5.869,.893,.197]];function g3(i,t,e){for(const[n,s,r,o]of qo)u3(i,n,s,r,o);p3(i,t,e),d3(i,-4.193,5.361,.231),f3(i,-6.892,4.764,.294),oc(i,5.184,5.004,-.417),oc(i,-2.726,-4.991,.791),oc(i,.396,-4.868,-.94),m3(i),rc(i,[[9.176,4.784],[10.002,4.183],[10.751,3.375],[11.416,2.418]],.582,!0),rc(i,[[-8.382,5.957],[-9.534,5.471],[-10.51,4.977],[-11.298,4.343]],.608,!0),rc(i,[[-2.061,-5.981],[-.531,-6.029],[.755,-5.842],[2.031,-5.531]],.672)}const lr=new U;function Tn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;lr.copy(t),lr[n]=0,lr.normalize();const l=.5*o/(o+a),h=1-lr.angleTo(i)/c;return Math.sign(lr[e])===1?h*l:a/(o+a)+l+l*(1-h)}class _a extends gi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new U,m=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[v+0]=Tn(_,l,"z","y",r,n),d[v+1]=1-Tn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-Tn(_,l,"z","y",r,n),d[v+1]=1-Tn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-Tn(_,l,"x","z",r,t),d[v+1]=Tn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Tn(_,l,"x","z",r,t),d[v+1]=1-Tn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Tn(_,l,"x","y",r,t),d[v+1]=1-Tn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=Tn(_,l,"x","y",r,t),d[v+1]=1-Tn(_,l,"y","x",r,e);break}}static fromJSON(t){return new _a(t.width,t.height,t.depth,t.segments,t.radius)}}const He=2*Math.PI,qt=new U(0,1,0),me=new U(1,0,0),At=new U(0,0,1),Ot=[-1,1];function zi(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Xn(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const I=(i=0,t=0,e=0)=>new U(i,t,e),Rt=(i,t=.63,e=.08,n=0)=>[i,t,e,n],en=(i,t)=>Rt(i,.28,.18,t),oi=i=>Rt(i,.32,.3),T={scarlet:oi(12658227),berry:oi(9507879),garnet:oi(6624549),pine:oi(937022),fir:oi(799276),sage:oi(2188628),ivory:oi(16770739),gold:Rt(15841621,.28,.78,.075),brass:Rt(14654019,.33,.76,.04),bright:Rt(16767882,.3,.58,.15),iron:Rt(2240570,.43,.64),soot:Rt(1515558,.46,.55),black:Rt(1120026,.73,.24),steel:Rt(10991298,.36,.76),tin:Rt(6845050,.49,.66),amber:en(16757591,2.1),light:en(16761963,3.4),cream:en(16771245,3.9),snow:Rt(14740985,.86,.015),frost:Rt(12112358,.91,.015),wood:Rt(10640691,.72,.015),oak:Rt(8733734,.77,.02),dark:Rt(5385760,.78,.015)};function ia(i,t=!1){const e=new Pe({vertexColors:!0,roughness:1,metalness:1}),n={value:1},s={value:Array.from({length:5},()=>new ge)};return e.name=i,e.onBeforeCompile=r=>{r.uniforms.uRidesGain=n,r.vertexShader=`attribute vec3 aFinish; varying vec3 vFinish;
`+r.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vFinish = aFinish;`),r.fragmentShader=`uniform float uRidesGain; varying vec3 vFinish;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * vFinish.z * (8. * uRidesGain);"),t&&(r.uniforms.uCar=s,r.vertexShader=`varying vec2 vGround;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGround=position.xz;`),r.fragmentShader=`varying vec2 vGround; uniform vec4 uCar[5];
`+r.fragmentShader.replace("#include <opaque_fragment>",`
          float shadow=0.;
          vec3 spill=vec3(0.);
          for(int i=0;i<5;i++){
            vec2 axis=uCar[i].zw, d=vGround-uCar[i].xy;
            float x=dot(d,axis);
            float z=abs(dot(d,vec2(-axis.y,axis.x)));
            float wheel=i==0?min(min(abs(x+.856),abs(x+.279)),min(abs(x-.298),abs(x-.934)))
              :abs(abs(x)-(i==1?.45:i==3?.581:.76));
            float car=i==0?1.04:i==1?.496:i==3?.631:.82;
            float body=1.-smoothstep(.03,1.,length(vec2(max(abs(x)-car,0.)*1.63,z*1.15)));
            float tyre=1.-smoothstep(.026,.254,length(vec2(wheel,z-.393)));
            shadow=max(shadow,.54*body+.43*tyre);
            if(i==0){
              float beam=smoothstep(1.13,1.86,x)*(1.-smoothstep(2.31,4.65,x));
              beam*=1.-smoothstep(.064,.24+.22*max(0.,x),z);
              spill+=vec3(.50,.224,.062)*beam;
            }
            if(i!=1 && i!=3) {
              vec2 offset=vec2(max(abs(x)-car*.83,0.),z-.67);
              spill+=vec3(.19,.069,.017)*exp(-4.38*dot(offset,offset));
            }
          }
          outgoingLight=outgoingLight*(1.-shadow)+spill*(diffuseColor.rgb+.106)*uRidesGain;
          #include <opaque_fragment>
        `))},e.customProgramCacheKey=()=>t?"wonderland-rail-contact":"wonderland-rides-pbr-1",{material:e,gain:n,contact:s}}const v3=new gi,Th=new Map;function Ro(i,t){let e=Th.get(i);return e||Th.set(i,e=t()),e}const Co=new Ze,Ah=new jt,Po=new Ct,ac=new Ct,cc=new U,Ps=new U,hr=new pt,Ls=new Ze,lc=new U,Rh=new U;function Vs(i,t,e=I()){const n=new Se;return n.name=t,n.position.copy(e),i.add(n),n}class We{positions=[];normals=[];colors=[];finishes=[];indices=[];world=null;at(t,e){const n=this.world;this.world=n?n.clone().multiply(t):t,e(),this.world=n}vertex(t,e,n,s){const r=1+Math.min(0,e.y)*.14;this.positions.push(t.x,t.y,t.z),this.normals.push(e.x,e.y,e.z),this.colors.push(s.r*r,s.g*r,s.b*r),this.finishes.push(Math.round(n[1]*255),Math.round(n[2]*255),Math.round((n[3]??0)*31.875))}add(t,e,n,s,r=Co){const o=t.attributes.position,a=t.attributes.normal,c=this.positions.length/3;hr.setHex(e[0]),ac.compose(n,r,s),this.world?Po.multiplyMatrices(this.world,ac):Po.copy(ac),Ah.getNormalMatrix(Po);for(let l=0;l<o.count;l++)cc.fromBufferAttribute(o,l).applyMatrix4(Po),Ps.fromBufferAttribute(a,l).applyNormalMatrix(Ah),this.vertex(cc,Ps,e,hr);if(t.index){const l=t.index.array;for(let h=0;h<l.length;h++)this.indices.push(l[h]+c)}else for(let l=0;l<o.count;l++)this.indices.push(l+c)}box(t,e,n,s,r,o,a,c=0,l=0,h=0){const u=c||l||h?Ls.setFromEuler(new sn(l,h,c,"YXZ")):Co;this.add(v3,t,I(e,n,s),I(r,o,a),u)}beveled(t,e,n,s,r,o,a,c,l=0,h=0,u=0){const f=Ro("b"+[r,o,a,c],()=>new _a(r,o,a,1,c)),d=l||h||u?Ls.setFromEuler(new sn(h,u,l,"YXZ")):Co;this.add(f,t,I(e,n,s),I(1,1,1),d)}ellipse(t,e,n,s,r,o=r,a=r,c=10,l=5,h=0,u=0){const f=Ro("s"+[c,l],()=>new pi(1,c,l)),d=h||u?Ls.setFromEuler(new sn(u,0,h)):Co;this.add(f,t,I(e,n,s),I(r,o,a),d)}rod(t,e,n,s,r=7,o=s,a=!1){const c=lc.subVectors(n,e).length();if(c<1e-6)return;const l=o/s,h=Ro("c"+[r,l,a],()=>new ds(l,1,1,r,1,!a));Ls.setFromUnitVectors(qt,lc.divideScalar(c)),this.add(h,t,Rh.addVectors(e,n).multiplyScalar(.5),I(s,c,s),Ls)}disc(t,e,n,s,r,o=16,a=s){this.rod(t,e.clone().addScaledVector(n,-r/2),e.clone().addScaledVector(n,r/2),s,o,a,!0)}hoop(t,e,n,s,r,o=24,a=5){const c=r/s,l=Ro("t"+[o,c,a],()=>new fs(1,c,a,o));this.add(l,t,e,I(s,s,s),Ls.setFromUnitVectors(At,n))}face(t,e,n,s,r){const o=this.positions.length/3,a=r?[e,n,s,r]:[e,n,s];Ps.crossVectors(lc.subVectors(n,e),Rh.subVectors(s,e)).normalize(),this.world&&Ps.transformDirection(this.world),hr.setHex(t[0]);for(const c of a)this.world?this.vertex(cc.copy(c).applyMatrix4(this.world),Ps,t,hr):this.vertex(c,Ps,t,hr);this.indices.push(o,o+1,o+2),r&&this.indices.push(o,o+2,o+3)}shell(t,e,n,s){const r=(e+1)*(n+1),o=new Float32Array(r*3),a=[];for(let l=0;l<=n;l++)for(let h=0;h<=e;h++){const u=l*(e+1)+h;s(h/e,l/n).toArray(o,u*3),h<e&&l<n&&a.push(u,u+1,u+e+2,u,u+e+2,u+e+1)}const c=new le;c.setAttribute("position",new ce(o,3)),c.setIndex(a),c.computeVertexNormals(),this.add(c,t,I(),I(1,1,1)),c.dispose()}finish(){const t=new le;return t.setAttribute("position",new Gt(this.positions,3)),t.setAttribute("normal",new Gt(this.normals,3)),t.setAttribute("color",new Gt(this.colors,3)),t.setAttribute("aFinish",new ce(new Uint8Array(this.finishes),3,!0)),t.setIndex(this.indices),t.computeBoundingSphere(),this.positions=[],this.normals=[],this.colors=[],this.finishes=[],this.indices=[],t}mesh(t,e,n,s=!1){const r=new ne(this.finish(),e.material);return r.name=n,r.castShadow=s,r.receiveShadow=!0,t.add(r),r}instances(t,e,n,s){const r=new Cn(this.finish(),e.material,s);return r.name=n,r.receiveShadow=!0,r.frustumCulled=!1,t.add(r),r}}class x3{entries=[];track(t,e,n){this.entries.push({obj:t,origin:e,max:n})}update(t){const e=[.36,.66,1,1.52][t.quality];for(const n of this.entries){const s=n.max*e*(n.obj.visible?1.04:1);n.obj.visible=t.eye.distanceToSquared(n.origin)<s*s}}}function sa(i,t,e,n,s,r=T.scarlet){for(const o of Ot)i.ellipse(r,t+o*.48*s,e+.095*s,n,.56*s,.39*s,.19*s,7,4,o*.33),i.box(r,t+o*.29*s,e-.42*s,n-.035*s,.35*s,.91*s,.086*s,o*.42);i.ellipse(r,t,e,n+.11*s,.246*s,.245*s,.192*s,7,4)}function Jl(i,t,e,n){const s=Math.atan2(e.x,e.z);i.at(new Ct().makeRotationY(s).setPosition(t),()=>{i.hoop(T.fir,I(),At,n,.197*n,16,5);for(let r=0;r<13;r++){const o=He*r/13,a=Math.cos(o)*n,c=Math.sin(o)*n;i.ellipse(r%2?T.sage:T.pine,a,c,n*.09,.25*n,.38*n,.13*n,6,3,o+.73),r%2===0&&i.ellipse(r%4?T.bright:T.scarlet,a,c,.215*n,.115*n,.115*n,.097*n,6,3)}sa(i,0,.96*n,n*.31,.66*n)})}const Ch=[T.scarlet,T.pine,T.berry,T.ivory,oi(3371894),oi(14058035),T.fir];function ra(i,t,e,n,s,r,o,a,c=0,l=!0){const h=Ch[a%Ch.length],u=a%3===0?T.scarlet:a%2?T.bright:T.ivory;i.at(new Ct().makeRotationY(c).setPosition(t,e,n),()=>{if(i.box(h,0,r*.46,0,s,r*.91,o),i.box(h,0,r*.916,0,s+.017,r*.168,o+.017),i.box(u,0,r*.507,0,s+.023,r*1.014,o*.16),i.box(u,0,r*.51,0,s*.155,r*1.021,o+.024),l)for(const f of Ot)i.ellipse(u,s*.128*f,r+s*.072,0,s*.146,s*.068,o*.109,7,4,f*.43)})}const _3={A:"0613203446 1434",B:"06003041423303 233344453606",C:"403010010513163646",D:"06002041452606",E:"40000646 0323",F:"400006 0323",G:"40301001051536454323",H:"0006 4046 0343",I:"1030 2026 1636",K:"0006 400346",L:"000646",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",R:"06003041423303 2346",S:"403010010213334445361606",T:"0040 2026",U:"000516364540",W:"0016233640",X:"0046 4006",Y:"002340 2326",2:"0110304142050646",5:"40000313334445361605",1:"112026 1636",0:"103041453616050110"};function oa(i,t,e,n,s,r,o,a=T.bright){const c=s/(t.length*6-2),l=new Ct().makeRotationY(Math.atan2(n.x,n.z)).setPosition(e);i.at(l,()=>{for(let h=0;h<t.length;h++){const u=_3[t[h]];if(u)for(const f of u.split(" ")){let d;for(let p=0;p<f.length;p+=2){const _=I(-.5*s+(h*6+Number(f[p]))*c,(.5-Number(f[p+1])/6)*r,0);if(d){const m=d.distanceTo(_);i.box(a,(d.x+_.x)*.5,(d.y+_.y)*.5,0,m+o*.44,o,o*.68,Math.atan2(d.y-_.y,d.x-_.x))}d=_}}}})}function Yr(i,t,e,n){const s=new Ct().makeRotationY(Math.atan2(e.x,e.z)).setPosition(t);i.at(s,()=>{const r=I(0,0,n*.335),o=a=>{const c=Math.PI*.5+a*He/10;return I(Math.cos(c)*n*(a%2?.462:1),Math.sin(c)*n*(a%2?.462:1),0)};for(let a=0;a<10;a++)i.face(a%2?T.bright:T.gold,r,o(a),o(a+1))})}function Kl(i,t,e,n,s=1){const r=[Rt(2175297,.56,.09,.37),Rt(7087671,.61,.06,.42),Rt(2377525,.66,.05,.41),Rt(8082215,.65,.04,.51)][n%4],o=Rt(n%3?14588776:11432015,.68,.015,.46),a=n%2?T.fir:T.berry,c=n%3===1?-1:1,l=new Ct().makeScale(s,s,s).setPosition(t);i.at(l,()=>{i.ellipse(r,0,.028,0,.088,.117,.068,8,5),i.ellipse(o,.012*c,.16,0,.056,.064,.053,10,5),i.ellipse(T.dark,-.02*c,.159,-.005*e,.038,.065,.055,8,4),i.ellipse(o,.067*c,.155,.009*e,.014,.012,.017,6,3),i.ellipse(T.black,.047*c,.171,.04*e,.006,.007,.006,6,3),i.disc(a,I(0,.102,0),qt,.061,.033,9),i.box(a,-.029*c,.064,.061*e,.029,.108,.017,-.234*c),i.ellipse(r,.046*c,.059,.056*e,.054,.025,.022,7,4,.17*c),i.ellipse(o,.097*c,.076,.058*e,.024,.021,.017,7,4),n===0?(i.disc(T.iron,I(.017,.201,0),qt,.081,.014,10),i.disc(r,I(.001,.226,0),qt,.058,.042,11,.065),i.disc(T.brass,I(.004,.212,0),qt,.061,.009,10),i.disc(T.bright,I(.061,.228,0),me,.013,.012,6)):(i.ellipse(a,0,.211,0,.063,.042,.061,8,4),i.disc(n%2?T.ivory:r,I(.009*c,.191,0),qt,.061,.024,10),i.ellipse(T.snow,-.025*c,.253,0,.023,.019,.022,7,3))})}const Is=[{name:"engine",center:0,half:1.272,bogies:[-.856,-.279,.298,.934],roof:1.81},{name:"tender",center:-2.332,half:.71,bogies:[-.45,.45],roof:1.17},{name:"saloon",center:-4.442,half:1.06,bogies:[-.76,.76],roof:1.68},{name:"parcels",center:-6.715,half:.87,bogies:[-.581,.581],roof:1.48},{name:"observation",center:-8.988,half:1.06,bogies:[-.76,.76],roof:1.68}],_l=.268,Ph=.176,xd=I(1.26,1.34,0),y3=I(.784,1.748,0),b3=I(-.214,1.54,-.173);function _d(i,t,e,n,s,r=T.fir,o=.105){const a=(c,l,h)=>{const u=(c*2-1)*n,f=.009*Math.sin(c*15+l*9)+.005*Math.sin(l*26+c*14);return I(t+(l*2-1)*s,e+o*(1-(u/n)**2)+h+(h>0?f:0),u)};i.shell(T.snow,14,8,(c,l)=>a(c,l,.078)),i.shell(r,10,1,(c,l)=>a(1-c,l,-.073));for(const c of Ot){const l=(1+c)/2,h=c*n;i.box(r,t,e-.027,h,2*s,.084,.058),i.box(T.gold,t,e-.068,h,.002+2*s,.022,.069),i.beveled(T.snow,t,e+.031,h,2*s+.022,.098,.092,.037);for(let u=0;u<10;u++){const f=c===1?(u+1)/10:u/10,d=c===1?u/10:(u+1)/10;i.face(T.snow,a(f,l,0),a(d,l,0),a(d,l,.078),a(f,l,.078)),i.face(r,a(f,l,-.073),a(d,l,-.073),a(d,l,0),a(f,l,0))}}}function M3(i,t,e){const n=e.half,s=e.name==="engine",r=s?.553:.405,o=s?T.berry:T.fir;i.box(T.iron,0,r-.12,0,n*1.93,.192,.521),i.box(o,0,r-.018,0,2*n,.123,1.028),i.box(T.brass,0,r+.045,0,2*n+.008,.023,1.046);for(const a of Ot){i.box(T.scarlet,n*a,r-.051,0,.072,.167,1.087);for(const c of Ot){const l=.528*a;if(!s){const h=e.bogies[c>0?1:0];i.box(T.iron,h,.281,.473*a,.247,.147,.046),t.box(T.steel,h,.251,.506*a,.105,.093,.025);for(let u=0;u<3;u++)t.box(T.iron,h,.346-.028*u,l,.432-u*.062,.018,.025)}(!s||c<0)&&(i.disc(T.iron,I((n+.083)*c,r-.04,.332*a),me,.051,.146,8),i.disc(T.black,I((n+.146)*c,r-.04,.332*a),me,.084,.027,10))}i.box(T.gold,0,r-.062,.524*a,1.908*n,.015,.012);for(let c=0;c<10;c++){const l=(c/9*2-1)*n*.91;t.disc(T.brass,I(l,r-.019,.522*a),At,.011,.018,6)}}}function w3(i,t,e){i.disc(Rt(2634039,.319,.59),I(.274,.91,0),me,.377,1.686,32),i.disc(T.soot,I(.928,.91,0),me,.393,.436,32);for(const r of[-.262,.103,.435,.724,1.121]){const o=r>.69?.402:.393;i.disc(T.brass,I(r,.91,0),me,o,.054,28),i.disc(T.gold,I(r,.91,0),me,o+.004,.029,28)}i.disc(T.iron,I(1.165,.91,0),me,.342,.063,28,.328),i.hoop(T.gold,I(1.197,.91,0),me,.304,.017,24,6),i.ellipse(T.soot,1.194,.91,0,.053,.284,.284,18,9),i.disc(T.gold,I(1.25,.91,0),me,.112,.044,18),i.disc(T.scarlet,I(1.277,.91,0),me,.084,.025,14),Jl(i,I(1.268,.91,0),me,.232),Yr(i,I(1.296,.91,0),me,.079);for(let r=0;r<16;r++){const o=r*He/16;t.disc(T.tin,I(1.165,.91+Math.sin(o)*.359,Math.cos(o)*.359),me,.014,.039,6)}const s=.784;i.disc(T.iron,I(s,1.266,0),qt,.174,.096,21,.119),i.disc(T.soot,I(s,1.373,0),qt,.112,.215,20,.096),i.disc(T.gold,I(s,1.447,0),qt,.12,.029,20),i.disc(T.iron,I(s,1.527,0),qt,.098,.152,21,.202),i.disc(T.soot,I(s,1.632,0),qt,.206,.091,21,.19),i.disc(T.gold,I(s,1.674,0),qt,.213,.045,23),i.disc(T.black,I(s,1.704,0),qt,.187,.023,22),i.hoop(T.iron,I(s,1.714,0),qt,.17,.026,22,6),i.ellipse(T.frost,s+.093,1.724,.1,.06,.019,.035,8,3),i.disc(T.gold,I(.091,1.267,0),qt,.191,.077,20,.147),i.disc(T.berry,I(.091,1.36,0),qt,.15,.155,21),i.ellipse(T.brass,.091,1.439,0,.153,.101,.153,18,6),i.ellipse(T.snow,.064,1.517,.002,.115,.038,.101,10,4),i.disc(T.gold,I(.436,1.367,0),qt,.093,.124,16,.057),i.ellipse(T.gold,.436,1.43,0,.059,.039,.059,10),i.disc(T.bright,I(.436,1.309,0),qt,.107,.021,14),i.disc(T.brass,I(-.214,1.393,-.173),qt,.041,.286,9),i.disc(T.bright,I(-.214,1.513,-.173),qt,.057,.049,12),i.beveled(T.scarlet,-.84,.837,0,.902,.54,1.057,.045),i.box(T.garnet,-.847,1.302,0,.903,.479,.715),i.box(T.fir,-.843,1.509,0,.947,.132,1.076),i.box(T.gold,-.84,1.062,0,.92,.041,1.082),i.box(T.pine,-.84,.642,0,.924,.115,1.072);for(const r of Ot){const o=en(16757084,1.86);i.box(o,-.834,1.285,.372*r,.793,.394,.024);for(const a of[-1.234,-.436])i.box(T.scarlet,a,1.289,.455*r,.114,.456,.186),i.box(T.brass,a,1.279,.553*r,.034,.382,.017);i.box(T.brass,-.834,1.45,.532*r,.747,.044,.038),i.box(T.dark,-.834,1.103,.433*r,.781,.047,.182),e.box(T.ivory,-.834,1.272,.548*r,.709,.344,.006),t.box(T.iron,-.531,1.154,.462*r,.081,.055,.089),t.rod(T.brass,I(-.57,1.145,.471*r),I(-.582,1.22,.471*r),.008,6),t.ellipse(T.scarlet,-.582,1.22,.471*r,.018,.019,.018,6,4),Kl(t,I(-.687,1.111,.463*r),r,0,1.07),i.box(T.garnet,-.858,1.283,.563*r,.036,.374,.026),i.box(T.berry,-.833,1.395,.563*r,.689,.029,.024),i.box(T.gold,-.833,1.089,.558*r,.771,.026,.049),i.box(T.brass,-.838,.842,.537*r,.646,.279,.031),i.box(T.pine,-.838,.842,.553*r,.61,.247,.021),oa(i,"25",I(-.838,.844,.572*r),I(0,0,r),.25,.171,.025),t.disc(T.bright,I(-1.095,.846,r*.571),At,.022,.019,7),t.disc(T.bright,I(-.583,.846,r*.571),At,.022,.019,7),i.box(T.berry,-.401,1.249,.409*r,.058,.471,.233),i.box(T.berry,-1.296,1.248,.409*r,.055,.471,.233);for(const a of[1.117,1.415])t.box(T.scarlet,-.834,a,.527*r,.712,.029,.029);i.box(T.gold,-.383,1.282,r*.305,.038,.38,.271),i.box(T.amber,-.359,1.281,r*.305,.019,.331,.222),i.box(T.dark,-1.31,1.216,r*.258,.04,.521,.422),i.box(o,-1.341,1.27,r*.258,.025,.317,.327),i.rod(T.gold,I(-.431,1.026,r*.388),I(1.052,1.026,r*.388),.021,7),i.rod(T.brass,I(-.403,.736,r*.383),I(.797,.736,r*.383),.031,9),i.rod(T.brass,I(.796,.736,r*.383),I(.891,.444,r*.429),.026,8);for(const a of[-.211,.155,.512,.891])t.rod(T.brass,I(a,.84,r*.376),I(a,.698,r*.421),.013,7),t.disc(T.gold,I(a,.694,r*.423),At,.029,.037,8);i.box(T.garnet,.251,.614,.446*r,1.592,.028,.119),i.box(T.gold,.251,.636,.48*r,1.591,.018,.029),i.rod(T.brass,I(.956,1.092,.193*r),I(1.137,1.33,.091*r),.024,7);for(const a of[-.196,.219,.672,.918])t.disc(T.brass,I(a,1.026,r*.375),At,.026,.085,7),t.disc(T.bright,I(a,1.026,r*.421),At,.021,.018,6);i.disc(T.berry,I(.867,.294,r*.493),me,.118,.344,14),i.disc(T.gold,I(.698,.294,r*.493),me,.124,.037,13),i.disc(T.brass,I(1.038,.294,r*.493),me,.122,.038,13);for(const a of[.208,.381])i.rod(T.tin,I(.297,a,r*.543),I(.805,a,r*.543),.016,6);for(const a of[.281,.407])i.box(T.iron,-1.203,a,r*.482,.202,.038,.225);i.box(T.gold,-1.271,.763,r*.547,.019,.472,.023)}_d(i,-.846,1.6,.606,.566),i.hoop(T.brass,I(1.177,1.34,0),me,.145,.025,21,6),i.disc(T.iron,I(1.149,1.34,0),me,.153,.185,22),i.disc(T.gold,I(1.228,1.34,0),me,.157,.043,22),i.disc(T.cream,I(1.254,1.34,0),me,.127,.029,21),i.ellipse(T.snow,1.129,1.483,0,.099,.031,.121,10,4),i.box(T.scarlet,1.241,.503,0,.15,.165,1.123),i.box(T.gold,1.319,.552,0,.021,.028,1.117);for(const r of Ot)i.disc(T.black,I(1.339,.493,r*.342),me,.074,.095,11),i.disc(T.berry,I(1.251,.66,r*.47),qt,.068,.164,9),i.disc(T.light,I(1.311,.67,r*.47),me,.044,.029,10),i.rod(T.berry,I(1.16,.364,r*.49),I(1.4,.096,r*.568),.045,6),i.rod(T.scarlet,I(1.405,.109,r*.557),I(1.54,.109,0),.046,7);for(let r=-5;r<=5;r++){const o=r/5;i.rod(r%2?T.gold:T.scarlet,I(1.305,.434,.466*o),I(1.54-.132*Math.abs(o),.101,.535*o),.023,6)}}function S3(i,t){i.beveled(T.pine,0,.675,0,1.391,.485,1.038,.031),i.box(T.gold,0,.909,0,1.417,.035,1.071),i.box(T.iron,0,.934,0,1.352,.05,.984);for(const n of Ot){i.box(T.brass,0,.675,n*.523,1.217,.35,.02),i.box(T.fir,0,.675,n*.535,1.162,.297,.015),i.box(T.scarlet,0,.501,n*.547,1.16,.03,.019),oa(i,"NOEL",I(0,.7,n*.548),I(0,0,n),.634,.146,.018);for(const s of Ot){i.box(T.berry,.642*s,.681,.53*n,.044,.447,.044);for(let r=0;r<5;r++)t.disc(T.gold,I(.64*s,.513+.083*r,.565*n),At,.012,.025,6)}}const e=zi(53);for(let n=0;n<7;n++)for(let s=0;s<4;s++){const r=n*.174-.522,o=(s-1.5)*.216;i.ellipse(n%3?T.soot:T.iron,r,.913+e()*.064+.075*(1-Math.abs(r)),o,.15,.098,.157,6,3,e()*.52),e()>.68&&t.ellipse(T.frost,r,1.081,o,.134,.03,.118,6,3)}}function Lh(i,t,e,n){const s=n?T.pine:T.berry,r=n?T.fir:T.garnet;i.beveled(s,0,.675,0,1.921,.47,1.027,.036),i.box(T.ivory,0,1.128,0,1.917,.474,.7),i.box(T.gold,0,.891,0,1.961,.046,1.066),i.box(r,0,1.372,0,1.968,.137,1.067),i.box(T.brass,0,1.314,0,1.972,.024,1.072),i.box(T.scarlet,0,.499,0,1.94,.075,1.058);for(const o of Ot){for(let a=0;a<5;a++){const c=(a-2)*.358;i.box(en(a%2?16758871:16762229,a%2?2.04:1.72),c,1.11,.373*o,.366,.423,.036),e.box(T.ivory,c,1.115,.548*o,.286,.364,.006);for(const l of Ot)i.box(T.dark,c+l*.152,1.113,.45*o,.026,.414,.189),i.box(T.ivory,c+l*.177,1.113,.439*o,.046,.431,.175);i.box(T.oak,c,.932,.447*o,.314,.027,.187),i.box(T.pine,c,1.291,.447*o,.315,.048,.187),i.box(T.oak,c,1.209,.55*o,.271,.021,.021),i.box(T.brass,c,.69,.518*o,.306,.233,.017),i.box(s,c,.69,.529*o,.276,.208,.014),i.disc(T.light,I(c,1.37,.544*o),At,.026,.03,7);for(const l of Ot)t.box(T.gold,c+l*.124,1.11,.551*o,.011,.332,.01);(a+(n?1:0))%2===0&&Kl(t,I(c+(a===2?.035:-.03),.969,.468*o),o,1+(a+(n?1:0))%3,.82+a*.035),a===2&&Yr(i,I(c,.695,.541*o),I(0,0,o),.086);for(const l of Ot)t.box(T.berry,c+.098*l,1.163,.425*o,.034,.243,.024,l*.116),t.box(T.gold,c+.098*l,1.153,.439*o,.041,.021,.011)}for(const a of Ot)i.box(T.pine,a*.927,1.114,.523*o,.067,.457,.046),i.rod(T.gold,I(a*1.029,.44,.508*o),I(a*1.029,1.354,.508*o),.019,6),i.box(T.iron,a*.99,.277,.472*o,.185,.031,.215);t.box(T.gold,0,.535,.542*o,1.866,.022,.008);for(let a=0;a<12;a++){const c=l=>I((l/6-1)*.921,1.36-.117*Math.abs(Math.sin(l*Math.PI/6)),o*.58);i.rod(T.pine,c(a),c(a+1),.029,6),a%2===1&&i.disc(T.light,c(a).addScaledVector(At,.026*o),At,.021,.022,7)}sa(i,0,1.329,.604*o,.111),i.box(T.ivory,.943*o,1.126,0,.051,.439,1.014),i.box(T.brass,.968*o,.917,0,.032,.932,.517),i.box(s,.987*o,.912,0,.019,.907,.47),i.box(T.dark,.998*o,1.13,0,.016,.368,.333),i.box(T.amber,1.012*o,1.13,0,.016,.337,.302)}if(_d(i,0,1.466,.602,1.093,r,.11),n){Jl(i,I(-1.029,.893,0),I(-1,0,0),.177);for(const o of Ot)i.disc(T.brass,I(-1.024,.72,.394*o),me,.081,.103,10),i.disc(en(16724261,3.2),I(-1.082,.72,.394*o),me,.064,.045,10)}}function E3(i,t){i.box(T.oak,0,.481,0,1.68,.088,1.034);for(const n of Ot){for(let s=0;s<3;s++)i.box(s===1?T.pine:T.fir,0,.553+s*.096,.51*n,1.701,.085,.067),i.box(T.pine,.828*n,.553+s*.096,0,.061,.086,.984);i.beveled(T.snow,0,.793,.51*n,1.7,.045,.086,.02);for(let s=-2;s<=2;s++)i.box(T.berry,.391*s,.628,.547*n,.05,.365,.039),t.disc(T.gold,I(.391*s,.574,.569*n),At,.015,.016,7),t.disc(T.gold,I(.391*s,.753,.569*n),At,.015,.016,7)}const e=zi(192);for(let n=0;n<4;n++)for(let s=0;s<2;s++){const r=(n-1.5)*.391,o=(s-.5)*.435,a=.399+e()*.191;ra(i,r,.525,o,.338,a,.371,n+s*4,(e()-.5)*.146,!1),n!==s*3?ra(i,r,.525+a,o,.29,.224+e()*.146,.326,((n+s)*2+1)%7,(e()-.5)*.44):t.ellipse(T.snow,r,.528+a,o,.129,.029,.132,8,4)}}function T3(i){const t=new We,e=new We,n=new We;switch(M3(t,e,i),i.name){case"engine":w3(t,e,n);break;case"tender":S3(t,e);break;case"saloon":Lh(t,e,n,!1);break;case"observation":Lh(t,e,n,!0);break;case"parcels":E3(t,e);break}return{m:t,fine:e,glass:n}}const A3=`
  uniform vec3 lamps[6], lantern, forward;
  uniform vec2 radiance;
  float mote(vec3 centre,vec3 ray,float a,float b,float radius){
    float t=dot(ray,centre);
    if(t+radius<a || t-radius>b)return 0.;
    vec3 q=centre-t*ray;
    float profile=1.-dot(q,q)/(radius*radius);
    if(profile<=0.)return 0.;
    float extent=sqrt(profile);
    float front=max(-extent,(a-t)/radius);
    float back=min(extent,(b-t)/radius);
    return max(0.,(back-front)*(profile-(back*back+back*front+front*front)/3.))*.75*profile;
  }
  vec3 haze(vec3 surface,float noise){
    vec3 ray=normalize(surface);
    float a=-planes.x/ray.z, b=length(surface);
    float light=0.;
    if(radiance.x>.005){
      for(int k=0;k<6;k++){
        light+=mote(lamps[k],ray,a,b,1.28)*.079;
      }
      light*=radiance.x;
    }
    vec3 centre=lantern+forward*1.76;
    float align=dot(centre,ray);
    vec3 delta=centre-ray*align;
    if(dot(delta,delta)<4.6 && b>align-2.1 && align+2.1>a && radiance.y>.005){
      float lo=max(a,align-2.1),hi=min(b,align+2.1),stepSize=(hi-lo)/12.;
      float scatter=0.;
      for(int i=0;i<12;i++){
        vec3 p=ray*(lo+(float(i)+noise)*stepSize)-lantern;
        float d=dot(forward,p);
        if(d<0.||d>3.56) continue;
        vec3 off=p-d*forward;
        float spread=.175+.247*d;
        float peak=.28/(1.+1.66*d);
        scatter+=exp(-2.1*dot(off,off)/(spread*spread))*peak*(1.-smoothstep(1.7,3.55,d));
      }
      light+=radiance.y*(scatter*stepSize+.18*mote(lantern,ray,a,b,.49));
    }
    return vec3(1.,.51,.152)*light;
  }
`;class R3{lamps=qo.map(()=>new U);lantern=new U;forward=new U;radiance=new at;update(t,e,n){const s=e.matrixWorldInverse;for(let r=0;r<qo.length;r++){const[o,a,c]=qo[r];this.lamps[r].set(o,2.414*c,a).applyMatrix4(s)}this.lantern.copy(xd).applyMatrix4(n).applyMatrix4(s),this.forward.setFromMatrixColumn(n,0).transformDirection(s),this.radiance.set(t.townLight,Math.max(t.townLight,Zt(11.55,12.8,t.showTime))).multiplyScalar(t.brilliance)}}const C3=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,P3=`
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 texel;
  uniform bool extract;
  vec3 tap(vec2 offset){
    vec3 c=texture2D(source, vUv+offset*texel).rgb;
    if(!extract)return c;
    float peak=max(c.r,max(c.g,c.b));
    #ifdef STANDARD_BUFFER
      return c*smoothstep(.53,.972,peak);
    #else
      return min(c,vec3(9.0))*smoothstep(.72,1.55,peak);
    #endif
  }
  void main(){
    vec3 c=tap(vec2(-.55,-.55))+tap(vec2(.55,-.55))+tap(vec2(-.55,.55))+tap(vec2(.55,.55));
    if(!extract){
      c+=.5*(tap(vec2(0,1.75))+tap(vec2(0,-1.75))+tap(vec2(1.75,0))+tap(vec2(-1.75,0)));
      c*=1./6.;
    } else c*=.25;
    gl_FragColor=vec4(c,1.);
  }
`,L3=`
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 texel;
  void main(){
    vec3 s=texture2D(source,vUv).rgb*.227027;
    s+=(texture2D(source,vUv+texel*1.384615).rgb+texture2D(source,vUv-texel*1.384615).rgb)*.316216;
    s+=(texture2D(source,vUv+texel*3.230769).rgb+texture2D(source,vUv-texel*3.230769).rgb)*.070270;
    gl_FragColor=vec4(s,1.);
  }
`,yd=`
  varying vec2 vUv;
  uniform sampler2D source, zBuffer, halo0, halo1, halo2, halo3;
  uniform vec2 texel, viewSize, planes, principal;
  ${A3}
  uniform float focus, lens, glow, aoPower, vignette;
  uniform int quality;
  uniform bool filterEdges;
  // Estimate contrast on the film curve, then smooth only along the edge tangent.
  float luma(vec3 c){
    float y=dot(c,vec3(.21,.72,.07));
    return sqrt(max(0.,y)/(.38+max(0.,y)));
  }
  vec3 edgeFilter(vec3 centre){
    float m=luma(centre);
    float nw=luma(texture2D(source,vUv+vec2(-1.,1.)*texel).rgb);
    float ne=luma(texture2D(source,vUv+texel).rgb);
    float sw=luma(texture2D(source,vUv-texel).rgb);
    float se=luma(texture2D(source,vUv+vec2(1.,-1.)*texel).rgb);
    float low=min(m,min(min(nw,ne),min(sw,se)));
    float high=max(m,max(max(nw,ne),max(sw,se)));
    if(high-low < max(.035,high*.12))return centre;
    vec2 tangent=vec2(sw+se-nw-ne,sw+nw-se-ne);
    tangent=texel*clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+.038*(nw+ne+sw+se)+.007),-6.,6.);
    vec3 inner=.5*(texture2D(source,vUv-tangent/6.).rgb+texture2D(source,vUv+tangent/6.).rgb);
    vec3 outer=.5*inner+.25*(texture2D(source,vUv-.5*tangent).rgb+texture2D(source,vUv+.5*tangent).rgb);
    float val=luma(outer);
    return mix(centre,val<low || val>high?inner:outer,.78);
  }
  float distanceAt(vec2 xy){
    float d=texture2D(zBuffer,xy).r;
    return planes.x*planes.y / max(planes.y + d*(planes.x-planes.y),.0001);
  }
  vec3 reconstruct(vec2 uv,float d){return vec3((uv-.5+principal)*viewSize,-1.)*d;}
  // Depth-based, view-space obscurance. The finite world radius prevents outlines in the sky.
  float occlusion(vec3 p, vec3 normal, float angle) {
    float sum=0.;
    float radius=min(14.*texel.y, .46/(-p.z*viewSize.y));
    vec2 turn=vec2(cos(angle),sin(angle));
    float steps=quality==3?14.:9.;
    for(int i=0; i<14;i++){
      if(float(i)>=steps)break;
      vec2 uv=vUv+turn*radius*vec2(viewSize.y/viewSize.x,1.)*(.6+float(i))/steps;
      vec3 v=reconstruct(uv,distanceAt(uv))-p;
      float len=length(v)+.0001;
      sum+=max(0.,dot(normal,v)/len-.16)*(1.-smoothstep(.04,.55,len));
      turn=mat2(-.73737,.67549,-.67549,-.73737)*turn;
    }
    return min(.58,sum/steps*2.15)*aoPower;
  }
  void main() {
    float z=distanceAt(vUv);
    vec3 p=reconstruct(vUv,z);
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float angle=grain*6.283185;
    vec3 clr=texture2D(source,vUv).rgb;
    if(filterEdges)clr=edgeFilter(clr);
    // A slight miniature lens falloff; close objects can be considerably softer.
    float coc=(1.-focus/max(1.,z));
    float blur=min(coc>0.?2.1:5.3,pow(abs(coc),1.5)*3.1) * lens;
    if(quality>0 && blur>.28 && z<planes.y*.99){
      vec2 dir=vec2(cos(angle),sin(angle));
      vec3 total=clr*2.;
      for(int i=0;i<8;i++){
        dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
        total+=texture2D(source,vUv+texel*dir*blur*sqrt((float(i)+.5)/8.)).rgb;
      }
      clr=total*.1;
    }
    if(quality>=2 && z<52. && dot(n,n)>.5){
      clr*=1.-occlusion(p,n,angle)*(1.-smoothstep(26.,52.,z));
    }
    if(quality>=1)clr+=haze(p,grain);
    vec3 glowColor=texture2D(halo0,vUv).rgb*.36+texture2D(halo1,vUv).rgb*.51+
                    texture2D(halo2,vUv).rgb*.63+texture2D(halo3,vUv).rgb*.70;
    #ifdef STANDARD_BUFFER
      // Standard 8-bit targets have clipped highlights. Extend the shoulder
      // modestly for the bulb cores before the film curve and soften the edge.
      float knee=smoothstep(.51,.99,max(clr.r,max(clr.g,clr.b)));
      float lamp=knee*smoothstep(.01,.37,clr.r-clr.b+.04);
      clr*=mix(vec3(1.),vec3(2.52,1.19,.98),lamp);
      glowColor*=vec3(2.45,1.64,1.12);
    #endif
    vec2 q=(vUv-.5)*2.;
    float edge=1.-vignette*smoothstep(.15,1.94,dot(q,q));
    // Retain a little of the warm bloom chroma after the film curve.
    clr = (clr+glow*glowColor)*edge;
    gl_FragColor=vec4(max(clr,0.),1.);
    #include <tonemapping_fragment>
    vec3 film=gl_FragColor.rgb;
    float lum=dot(film,vec3(.2126,.7152,.0722));
    film=mix(vec3(lum),film,1.055);
    film+=vec3(.0018,.004,.010)*max(0.,1.-lum*3.);
    gl_FragColor.rgb=clamp(film,0.,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)*.006;
  }
`;function Lo(i=!1,t=!0){const e=new di(1,1,{type:t?Oi:Bn,depthBuffer:i});return t||(e.texture.colorSpace=Ne),i&&(e.depthTexture=new zl(1,1,Ni)),e}function hc(i,t){const e=Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}]));return new Fe({uniforms:e,vertexShader:C3,fragmentShader:i,depthTest:!1,depthWrite:!1,toneMapped:i===yd,blending:hi})}class D3{renderer;hdr;screenCamera=new ma(-1,1,1,-1,0,1);sceneBuffer;layers;down=hc(P3,{source:null,texel:new at,extract:!0});diffuse=hc(L3,{source:null,texel:new at});haze=new R3;final=hc(yd,{lamps:this.haze.lamps,lantern:this.haze.lantern,forward:this.haze.forward,radiance:this.haze.radiance,principal:new at,source:null,zBuffer:null,halo0:null,halo1:null,halo2:null,halo3:null,planes:new at,texel:new at,viewSize:new at,focus:28,lens:1,quality:2,filterEdges:!1,glow:.68,aoPower:.79,vignette:.26});plane=new ne(new Hn(2,2),this.final);quality=2;width=1;height=1;lens=.72;glow=.48;maxSamples=0;constructor(t){const e=this.renderer=new t3({canvas:t,powerPreference:"high-performance",antialias:!1,alpha:!1,stencil:!1,preserveDrawingBuffer:!1});e.toneMapping=Ru,e.toneMappingExposure=.97,e.outputColorSpace=Ne,this.hdr=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),this.sceneBuffer=Lo(!0,this.hdr),this.layers=Array.from({length:4},()=>[Lo(!1,this.hdr),Lo(!1,this.hdr)]),this.hdr||(this.down.defines.STANDARD_BUFFER=1,this.final.defines.STANDARD_BUFFER=1);const n=e.getContext();this.hdr&&(this.maxSamples=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES)?.[0]??0),e.info.autoReset=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Tu,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,this.plane.frustumCulled=!1}resize(t,e,n,s=!0){this.width=t=Math.round(t),this.height=e=Math.round(e),this.quality=n,this.renderer.setSize(t,e,!1);const r=matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<5,o=Math.min(this.maxSamples,s&&n>=2&&t*e<=(r?233e4:935e4)?4:0);this.sceneBuffer.samples!==o&&(this.sceneBuffer.dispose(),this.sceneBuffer=Lo(!0,this.hdr),this.sceneBuffer.samples=o),this.sceneBuffer.setSize(t,e);const a=n===0?4:2;for(let c=0;c<this.layers.length;c++)for(const l of this.layers[c])l.setSize(Math.max(1,t>>(a>>1)+c),Math.max(1,e>>(a>>1)+c))}draw(t,e){this.plane.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.plane,this.screenCamera)}render(t,e,n){const{renderer:s,sceneBuffer:r,layers:o,quality:a}=this;s.info.reset(),s.setRenderTarget(r),s.render(t,e);let c=r;const l=this.final.uniforms;for(let u=0;u<o.length;u++){const[f,d]=o[u],p=this.down.uniforms;p.source.value=c.texture,p.texel.value.set(1/c.width,1/c.height),p.extract.value=u===0,this.draw(this.down,f);const _=this.diffuse.uniforms;_.source.value=f.texture,_.texel.value.set(1/f.width,0),this.draw(this.diffuse,d),_.source.value=d.texture,_.texel.value.set(0,1/d.height),this.draw(this.diffuse,f),l["halo"+u].value=f.texture,c=f}const h=Math.tan(e.fov*Math.PI/360)*2;l.planes.value.set(e.near,e.far),l.texel.value.set(1/r.width,1/r.height),l.principal.value.set(e.projectionMatrix.elements[8]*.5,e.projectionMatrix.elements[9]*.5),l.viewSize.value.set(e.aspect*h,h),l.focus.value=n,l.lens.value=this.lens*this.height/970,l.quality.value=a,l.filterEdges.value=!r.samples,l.glow.value=this.glow,l.source.value=r.texture,l.zBuffer.value=r.depthTexture,this.draw(this.final,null)}dispose(){this.sceneBuffer.dispose(),this.layers.flat().forEach(t=>t.dispose()),this.plane.geometry.dispose(),this.down.dispose(),this.diffuse.dispose(),this.final.dispose(),this.renderer.dispose()}}function I3(){const e=new Uint16Array(524288),n=yp.toHalfFloat,s=new U,r=new pt,o=new pt(.072,.145,.31),a=new pt(.18,.25,.38),c=[[-.77,.72,-.67,.052,3.1,5.4,10],[-.8,.07,.46,.028,4.5,2.15,.57],[.69,.2,.41,.013,8,4.35,1.83],[.66,.14,-.61,.071,1.1,.56,.21],[.04,.44,.73,.088,.65,.74,.88],[-.55,.04,-.84,.006,4.55,1.93,.48],[.18,-.32,.84,.036,.96,.39,.109],[.91,-.21,-.11,.049,1.3,.54,.15]].map(([h,u,f,d,p,_,m])=>({axis:new U(h,u,f).normalize(),w:d,color:new pt(p,_,m)}));for(let h=0;h<256;h++)for(let u=0;u<512;u++){const f=(u/512-.5)*Math.PI*2,d=(h/256-.5)*Math.PI;s.set(Math.cos(d)*Math.cos(f),Math.sin(d),Math.cos(d)*Math.sin(f)),r.copy(s.y<0?a:o).multiplyScalar(.58+.36*Math.abs(s.y));for(const{axis:p,color:_,w:m}of c){const g=Math.exp((s.dot(p)-1)/m);r.r+=g*_.r,r.g+=g*_.g,r.b+=g*_.b}e.set([n(r.r),n(r.g),n(r.b),n(1)],4*(u+h*512))}const l=new ki(e,512,256,_n,Oi);return l.mapping=Zo,l.magFilter=l.minFilter=je,l.needsUpdate=!0,l}class U3{constructor(t,e){if(this.scene=t,this.renderer=e,t.fog=new Ol(2375273,.0118),e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")){const n=this.generator=new ml(e),s=I3();this.env=n.fromEquirectangular(s),s.dispose(),t.environment=this.env.texture}t.environmentIntensity=.56,this.moon.position.set(-18,31,-14),this.moon.shadow.camera.left=this.moon.shadow.camera.bottom=-21,this.moon.shadow.camera.top=this.moon.shadow.camera.right=21,this.moon.shadow.camera.near=5,this.moon.shadow.camera.far=79,this.moon.shadow.camera.updateProjectionMatrix(),this.moon.castShadow=!0,this.moon.shadow.bias=-24e-5,this.moon.shadow.normalBias=.037,this.moon.shadow.radius=2.15,this.fill.position.set(9,12,18),this.heart.position.set(-1.45,3.45,3.2),this.star.position.set(.21,9.89,.24),this.lantern.position.set(3.84,2.01,3.8),t.add(this.hemi,this.moon,this.fill,this.heart,this.star,this.lantern),this.quality(2)}scene;renderer;hemi=new od(6788847,4613549,.73);moon=new ea(7973373,1.45);fill=new ea(16767934,.56);heart=new Ja(16756044,13,7.9,1.95);star=new Ja(16759906,3.7,4.2);lantern=new Ja(16755797,6,5.4);env;generator;reflection=null;quality(t){const e=[512,1024,2048,4096][t],n=this.moon.shadow;n.mapSize.x!==e&&(n.map?.dispose(),n.map=null,n.mapSize.set(e,e)),this.renderer.shadowMap.needsUpdate=!0}capture(t){if(!this.generator)return null;if(this.reflection)return this.reflection.texture;const e=new Yu(192,{type:Oi}),n=new qu(.13,210,e);t.visible=!1,n.position.set(0,4.3,0);try{return n.update(this.renderer,this.scene),this.reflection=this.generator.fromCubemap(e.texture),this.reflection.texture}finally{e.dispose(),t.visible=!0,this.renderer.shadowMap.needsUpdate=!0}}update(t){const e=t.brilliance,n=t.townLight*e,s=t.treeLight*e;this.scene.environmentIntensity=.14+.245*n,this.moon.intensity=.41+.57*n,this.hemi.intensity=(.27+.32*n)*(this.env?1:1.78),this.fill.intensity=(.09+.32*n)*(this.env?1:2.08),this.heart.intensity=8.2*s*(1+.05*Math.cos(t.time*1.29)),this.star.intensity=3.8*t.starLight*e,this.lantern.intensity=5.6*n}dispose(){this.env?.dispose(),this.reflection?.dispose(),this.generator?.dispose(),this.moon.shadow.dispose()}}function N3(){const i=Xe(1517),t=new ki(Uint8Array.from({length:65536},()=>Math.floor(i()*256)),256,256,da);return t.wrapS=t.wrapT=rs,t.magFilter=je,t.minFilter=$n,t.generateMipmaps=t.needsUpdate=!0,t}const F3=`
  varying vec3 dir;
  uniform sampler2D noiseMap;
  uniform float t, brightness, aurora, mist;
  float noise(vec2 p){return texture2D(noiseMap,(p+.5)/256.).r;}
  float clouds(vec2 uv) {
    mat2 m=mat2(1.62,1.16,-1.16,1.62);
    float n=.52*noise(uv);uv=m*uv;
    n+=.25*noise(uv);uv=m*uv;
    n+=.13*noise(uv);uv=m*uv;
    n+=.065*noise(uv);uv=m*uv;
    n+=.035*noise(uv);
    return n;
  }
  void main(){
    vec3 rd=normalize(dir);
    float h=max(rd.y,0.);
    float az=atan(rd.x,-rd.z);
    vec3 horizon=vec3(.042,.100,.232);
    vec3 base=mix(vec3(.0014,.004,.024),horizon,exp(-15.*h));
    vec3 lunar=normalize(vec3(-.305,.142,-1.));
    float d=length(rd-lunar);
    float moon=exp(-6.5*d);
    base+=vec3(.045,.082,.133)*moon*(1.-mist*.77);
    // Soft folds and pale vertical rays in the polar light.
    float x=az+sin(t*.066)*.026;
    float wave=.097+.026*sin(x*8.+t*.14)+.033*sin(15.*x+.55*sin(t*.11))+.009*sin(36.*x-t*.17);
    float v=h-wave;
    float curtain=exp(-abs(v)*15.)*smoothstep(-.012,.027,v);
    float fold=.36+noise(vec2(59.*x+v*7.,6.+t*.075))*.37 + .28*noise(vec2(x*193.+v*29.,20.+t*.13));
    float s=sin(x*5.4-.35);
    vec3 hue=mix(vec3(.009,.095,.087),vec3(.035,.029,.080),smoothstep(.02,.137,v));
    base+=hue*curtain*fold*aurora*(.5+.45*s)*smoothstep(.08,.42,d);
    vec2 xy=vec2(dot(rd,normalize(cross(lunar,vec3(0,1,0)))),rd.y-lunar.y);
    float size=.0148;
    float u=d/size;
    if(u<1.05){
      float surface=clouds(xy*330.+318.);
      float albedo=1.-.35*smoothstep(.33,.65,surface)-.25*pow(min(1.,u),5.);
      vec3 body=vec3(1.14,1.29,1.46)*albedo;
      base=mix(base,body,(1.-smoothstep(.96,1.04,u))*(1.-mist*.92));
    }
    base+=(vec3(.37,.54,.66)*exp(-1.3*u)+vec3(.33,.4,.48)*exp(-3.2*abs(1.-u)))*(1.-mist*.94);
    vec2 drift=vec2(t*.041,t*.015);
    vec2 uv=rd.xz/(.123+h)*2.45;
    float cloud=clouds(uv+drift+clouds(uv*.54-drift*.2)*1.2);
    float w=smoothstep(.487,.78,cloud)*exp(-4.*h);
    base=mix(base,vec3(.064,.117,.21)+moon*.19,w*.38);
    // Occasional, tapered meteor across the open sky.
    float cycle=floor((t+5.)/18.);
    float phase=mod(t+5.,18.);
    vec2 vp=vec2(az,h)-vec2(.48-.61*mod(cycle,2.),.225);
    vec2 along=vec2(dot(vp,vec2(-.8944,-.4472)),dot(vp,vec2(.4472,-.8944)));
    float tail=phase*.32-along.x;
    float trail=exp(-abs(along.y)*1130.-abs(tail)*21.)*smoothstep(-.003,.001,tail)*(1.-smoothstep(.45,.99,phase));
    base+=vec3(.84,1.,1.2)*trail;
    gl_FragColor=vec4(base*brightness,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class O3{root=new Se;clock={value:0};level={value:1};scale={value:1};aurora={value:1};mist={value:0};constructor(){const t=new ne(new pi(1,48,28),new Fe({uniforms:{t:this.clock,noiseMap:{value:N3()},brightness:this.level,aurora:this.aurora,mist:this.mist},vertexShader:`
        varying vec3 dir;
        void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;}
      `,fragmentShader:F3,side:nn,depthWrite:!1}));t.frustumCulled=!1,t.renderOrder=40;const e=Xe(337),n=6500,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let c=0;c<n;c++){const l=on*e(),h=Math.pow(e(),1.55),u=Math.sqrt(1-h*h);s.set([Math.sin(l)*u,h,-Math.cos(l)*u],3*c),r.set([.37+Math.pow(e(),5)*1.34,e()*10,e()],3*c)}const o=new le;o.setAttribute("position",new ce(s,3)),o.setAttribute("seed",new ce(r,3));const a=new us(o,new Fe({depthWrite:!1,transparent:!0,blending:Jn,uniforms:{t:this.clock,brightness:this.level,pixel:this.scale},vertexShader:`
        attribute vec3 seed;
        uniform float t,pixel,brightness;
        varying vec3 tint;
        varying float shine;
        void main(){
          vec3 mv=mat3(viewMatrix)*position;
          vec4 p=projectionMatrix*vec4(mv,1.);
          gl_Position=p.xyww;
          shine=seed.x;
          float pulse=.7+.3*sin(t*(1.+seed.z*1.3)+seed.y);
          tint=mix(vec3(.56,.73,1.),vec3(1.,.87,.65),seed.z)*pulse*brightness*
            (.14+pow(seed.x,2.)*.63)*smoothstep(.011,.125,position.y);
          gl_PointSize=max(2.,7.*seed.x*pixel);
        }`,fragmentShader:`
        varying vec3 tint;
        varying float shine;
        void main(){
          vec2 q=abs(gl_PointCoord-.5)*2.;
          float s=exp(-dot(q,q)*19.);
          float crossRay=exp(-min(q.x,q.y)*31.-max(q.x,q.y)*3.)*smoothstep(1.17,1.61,shine);
          gl_FragColor=vec4(tint*(s+crossRay),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));a.frustumCulled=!1,a.renderOrder=-20,this.root.add(t,a),this.root.name="Polar night · sky, aurora, passing clouds and stars"}update(t,e){this.clock.value=t.time,this.mist.value=Math.max(0,Math.min(1,(t.showTime-14)/3)),this.level.value=.77+.23*t.townLight,this.scale.value=e}}function kn(i,t){const e=Math.sqrt(i*i+t*t),n=Math.sqrt((i/16.8)**2+((t+1)/10.7)**2),s=Zt(.06,.21,Math.abs(n-1)),r=Zt(1.085,1.48,n)*Zt(14,25,e),o=Zt(18,57,e)*7.8,a=wr(i*.092+13,t*.092),c=(.009*Math.cos(i*2.5+t)+.009*Math.sin(t*2.1-i*1.5))*(.77*s+.23),l=(Ci(i*.9,t*1.6)-.45)*.065+a*.58;return c+r*(l+o*a)+s*Zt(9.75,13.7,t)*(.14+l)}function k3(){const i=document.createElement("canvas");i.width=i.height=1024;const t=i.getContext("2d"),e=i.width/42,n=Xe(715);t.fillStyle="#f9fcff",t.fillRect(0,0,i.width,i.height),t.translate(i.width/2,i.width/2),t.scale(e,e);for(const o of[-1,1]){t.save(),t.translate(0,.41*o),t.beginPath(),t.moveTo(-13,5.4),t.bezierCurveTo(-4,5.3,1,8.3,5.6,6.55),t.bezierCurveTo(10,4.85,9,4.9,11,1);for(const[a,c]of[[.25,.09],[.12,.17],[.06,.21]])t.lineWidth=a,t.strokeStyle="rgba(88,127,161,"+c+")",t.stroke();t.restore()}const s=(o,a,c,l,h)=>{for(let u=0;u<l;u++){const f=c+h*u+n()*.12,d=.365+.17*n(),p=u%2*2-1;o+=Math.sin(f)*d,a+=Math.cos(f)*d,t.save(),t.translate(o+.095*p*Math.cos(f),a-.095*p*Math.sin(f)),t.rotate(-f+p*.18);for(const[_,m]of[[1.8,.13],[1.3,.15],[1,.44]])t.save(),t.scale(_,_),t.fillStyle="rgba(84,110,148,"+m+")",t.beginPath(),t.ellipse(0,.037,.069,.092,0,0,on),t.fill(),t.beginPath(),t.ellipse(0,-.068,.058,.049,0,0,on),t.fill(),t.restore();t.restore()}};s(-8,2.7,.85,14,.068),s(3.8,-2.8,-.15,17,.026),s(7.2,6.7,-2.1,13,.082),s(-1.7,3.35,-.24,10,-.17),s(-13,2,.5,9,-.106),s(-1.7,11.43,-.43,20,.067),s(.87,11.23,.79,21,-.078);const r=new $r(i);return r.colorSpace=Ne,r.anisotropy=4,r}function bd(){const t=new Uint8Array(262144),e=Xe(125);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=4*(r+256*s);t[o]=e()*256,t[o+1]=e()*256,t[o+2]=e()*256,t[o+3]=255}const n=new ki(t,256,256);return n.wrapS=n.wrapT=rs,n.magFilter=je,n.minFilter=Rf,n.generateMipmaps=n.needsUpdate=!0,n}const z3=[[-9.4,-4,4,.15],[-8.4,.72,4,.18],[-12.5,1.2,4,.17],[-5.85,-3.1,3,.14],[-5.3,2.2,2.2,.16],[-8.3,4,3,.14],[5.3,-1.7,2.4,.13],[12,.3,3.5,.19],[1,-6.3,4,.19],[-3.4,-6.8,3,.13],[-4.15,4.35,2.3,.14],[-10.5,3.65,2.2,.11],[3.94,3.8,2,.15],[10.4,3.4,2,.15],[5.2,-2.3,2,.13],[-16,-5,3,.16],[9,-4,3,.17],[-6.205,15.49,1.59,.252],[4.755,15.49,1.59,.252],[-9.235,14.18,1.34,.13],[7.785,14.18,1.35,.13]];class B3{root=new Se;warmth={value:1};sparkle={value:1};tree={value:1};grain=bd();slopes=new Float32Array(257*257);bounce=new Float32Array(257*257*2);settle(t,e,n,s,r=0){const o=128+2*t,a=128+2*e,c=Math.ceil(n*3.1);for(let l=Math.max(0,Math.floor(a)-c);l<=Math.min(256,Math.ceil(a)+c);l++)for(let h=Math.max(0,Math.floor(o)-c);h<=Math.min(256,Math.ceil(o)+c);h++){const u=((h-o)**2+(l-a)**2)/(4*n**2),f=l*257+h,d=Math.exp(-2.8*u);this.slopes[f]=Math.max(this.slopes[f],s*d),this.bounce[2*f]+=r*d}}constructor(){const t=k3(),e=new Pe({color:11323635,roughness:.82,metalness:.035,map:t,bumpMap:t,bumpScale:.035});e.addEventListener("dispose",()=>this.grain.dispose()),e.onBeforeCompile=l=>{Object.assign(l.uniforms,{crystals:{value:this.grain},village:this.warmth,fir:this.tree,moment:this.sparkle}),l.vertexShader=`attribute vec2 bounce; attribute float shade; varying vec3 lightPatch; varying vec3 wpt;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        lightPatch = vec3(bounce,shade);
        wpt=position;
        `),l.fragmentShader=`
        uniform sampler2D crystals;
        uniform float village,fir,moment;
        varying vec3 lightPatch; varying vec3 wpt;
        `+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          vec2 uv=wpt.xz;
          vec3 powder=texture2D(crystals,uv*.24).rgb;
          float dune=texture2D(crystals,uv*.0018).g;
          float drift=texture2D(crystals,uv*.009).r;
          diffuseColor.rgb *= (.76+.22*dune+.085*drift+.095*powder.r)*(1.-lightPatch.z);
          float light=lightPatch.x*village+lightPatch.y*fir;
          diffuseColor.rgb *= 1.-.72*min(light*3.6,1.);
          `).replace("#include <opaque_fragment>",`
          float speck=smoothstep(.806,.966,powder.b);
          float fleck=pow(max(0.,cos(dot(wpt.xz,vec2(6.,17.))+moment+1.6*cameraPosition.x)),10.);
          outgoingLight+=vec3(.46,.69,1.)*speck*fleck*.94;
          outgoingLight+=vec3(1.,.453,.144)*light*(.85+.46*drift);
          #include <opaque_fragment>
          `)};const n=new Hn(128,128,256,256).rotateX(-Math.PI/2),s=n.getAttribute("position"),r=n.getAttribute("uv"),o=this.bounce;for(let l=0;l<s.count;l++){const h=s.getX(l),u=s.getZ(l);s.setY(l,kn(h,u)),r.setXY(l,h/42+.5,.5-u/42);const f=Math.sqrt(h*h+u*u);o[2*l+1]=.42*Math.exp(-(((f-2.53)/1.84)**2));for(const[d,p,_,m]of z3){const g=((h-d)**2+(u-p)**2)/(_*_);g<2.2&&(o[2*l]+=m*Math.exp(-2.13*g))}}n.computeVertexNormals();const a=(l,h,u)=>f=>{const d=Math.abs(f-128);return d<=l||d%(d<=h?2:u)===0};Zl(n,xl(256,256,a(38,54,6),a(32,52,6)),xl(256,256,a(42,84,3),a(38,80,3))),n.setAttribute("bounce",new ce(o,2)),n.setAttribute("shade",new ce(this.slopes,1));const c=new ne(n,e);c.name="Fresh powder · sleigh tracks and footprints",c.receiveShadow=!0,this.root.add(c)}update(t){this.sparkle.value=t.time*.8,this.tree.value=t.brilliance*t.treeLight,this.warmth.value=t.brilliance*t.townLight}}function V3(){const i=new Se;i.name="Dovre · glacial cirques";const t=new U(-.73,.59,.37).normalize();for(let e=0;e<2;e++){const n=e===0?823:956,s=e===0?36:58,r=[],o=[],a=[],c=new pt,l=e*87;for(let v=0;v<=s;v++){const x=v/s,y=x<=.76?x/.76:(1-x)/.24;for(let M=0;M<=n;M++){const b=on*M/n,E=Math.sin(b),C=-Math.cos(b),w=(e===0?64:29)+x*(e===0?74:57),S=E*w,P=C*w,F=wr(E*4+l,C*4),H=b+.24*F+.065*(1-y),W=.58+.21*Math.cos(H*16.2+l)+.175*Math.sin(H*23+2)+.125*Math.cos(H*42+1),X=wr(S*.083+l,P*.083),z=Math.abs(Ci(S*.19+l,P*.19)-.5),j=Math.abs(Ci(S*.48,P*.42)-.5)+.2*Ci(S*1.5,P*1.4),q=(e===0?21.8:13.2)*(.315+.664*W+.633*(X-.44)-.211*z+.13*j),ot=-2+Math.pow(li(y),1.13)*q+Math.sqrt(li(y))*(3.3*z+2.64*j+X*1.74);if(r.push(S,ot,P),M>0&&v>0){const mt=(n+1)*(v-1)+M-1,wt=mt+1,Vt=mt+n+1;a.push(mt,wt,Vt,Vt,wt,Vt+1)}}}const h=new le;h.setAttribute("position",new ce(new Float32Array(r),3)),h.setIndex(a),h.computeVertexNormals();const u=Math.round(.76*s),f=(v,x)=>xl(n,s,y=>y%v===0,y=>Math.abs(y-u)<=1||y%x===0);Zl(h,f(2,4),f(2,2));const d=h.getAttribute("normal"),p=new U;for(let v=0;v<r.length;v+=3){const x=r[v+1];p.fromBufferAttribute(d,v/3),p.y<0&&p.negate();const y=Math.max(0,p.dot(t)),M=wr(r[v]*.44,r[v+2]*.34),b=Zt(.56,1.08,p.y+.25*M)*Zt(2.5,10.7,x);c.setRGB(.012,.028,.064).lerp(new pt(.066,.112,.196),y),c.addScalar(.009*M),c.r+=b*(.055+.13*y),c.g+=b*(.078+.156*y),c.b+=b*(.111+.22*y),c.multiplyScalar(.42);const E=e===0?.59+.28*Zt(15,2,x):.4+.49*Zt(13,1,x);c.lerp(new pt(.026,.057,.139),E),o.push(c.r,c.g,c.b)}h.setAttribute("color",new ce(new Float32Array(o),3));const _=new yn({vertexColors:!0,side:Le,fog:!1}),m=bd();_.addEventListener("dispose",()=>m.dispose()),_.onBeforeCompile=v=>{v.uniforms.ice={value:m},v.vertexShader=`varying vec3 xyz;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 xyz=position;`),v.fragmentShader=`uniform sampler2D ice; varying vec3 xyz;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 t=vec2(xyz.x-.56*xyz.z+.31*xyz.y,xyz.y+.12*xyz.x+.12*xyz.z);
        float grain=texture2D(ice,t*vec2(.008,.002)).r*.59+
          texture2D(ice,t*vec2(.023,.009)).g*.27+texture2D(ice,t*vec2(.061,.03)).b*.14;
        diffuseColor.rgb *= .77+.44*grain;
        `)};const g=new ne(h,_);i.add(g)}return i}let Yi;const H3=new Hn(1,1).rotateX(-Math.PI/2);function Md(){if(Yi)return Yi;const i=new Uint8Array(16384*4);for(let t=0;t<128;t++)for(let e=0;e<128;e++){const n=((e-63.5)**2+(t-63.5)**2)/4096,s=(128*t+e)*4;i[s]=i[s+1]=i[s+2]=255,i[s+3]=Math.round(255*Math.max(0,(Math.exp(-4*n)-.0183)/.9817))}return Yi=new ki(i,128,128,_n),Yi.magFilter=Yi.minFilter=je,Yi.needsUpdate=!0,Yi}function Fi(i,t,e,n,s,r,o,a=!1,c=.032){const l=new ne(H3,new yn({map:Md(),color:r,opacity:o,transparent:!0,depthWrite:!1,blending:a?Jn:Li}));return l.position.set(t,c,e),l.scale.set(n,1,s),l.renderOrder=a?-1:-2,i.add(l),l}function G3(){try{if(typeof document>"u")return null;const i=document.getElementById?.("winter-gift");if(!i?.content||i.content.length>9e5)return null;const t=JSON.parse(decodeURIComponent(i.content));return!t||typeof t!="object"||typeof t.id!="string"||!/^[a-z0-9-]{5,44}$/.test(t.id)||!t.wishes||typeof t.wishes!="object"||!Array.isArray(t.tree?.items)?null:t}catch{return null}}const Wr=G3();function wd(i){return Wr?i+"."+Wr.id:i}function Sd(i){try{return localStorage.getItem(i)}catch{return null}}const ss=[{kind:"red",name:"绯红金属球",en:"Ruby"},{kind:"gold",name:"鎏金镜面球",en:"Gold"},{kind:"silver",name:"银白玻璃球",en:"Pearl"},{kind:"crystal",name:"水晶雪球",en:"Crystal"},{kind:"bow",name:"丝绒蝴蝶结",en:"Velvet bow"},{kind:"bell",name:"圣诞铃铛",en:"Bells"},{kind:"ginger",name:"姜饼人",en:"Gingerbread"},{kind:"cane",name:"拐杖糖",en:"Candy cane"},{kind:"flake",name:"六角雪花",en:"Snowflake"},{kind:"star",name:"小金星",en:"Star"},{kind:"deer",name:"驯鹿玩偶",en:"Reindeer"},{kind:"gift",name:"迷你礼盒",en:"Present"},{kind:"lights",name:"彩色灯串",en:"Fairy lights"},{kind:"ribbon",name:"香槟金丝带",en:"Gold ribbon"},{kind:"topper",name:"金色五角星",en:"Golden star"},{kind:"sunburst",name:"八芒星冠",en:"Sunburst"},{kind:"iceStar",name:"冰晶星冠",en:"Ice crown"}];function qn(i){return i==="topper"||i==="sunburst"||i==="iceStar"}function ks(i){return i==="ribbon"||i==="lights"}const de=Math.PI*2,aa=9.48,ya=9.92;function cs(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function vn(i,t,e){return new U(Math.sin(i)*t,e,Math.cos(i)*t)}function bn(i,t){const e=Ge.clamp((aa-i)/(aa-.86),0,1);return .116+2.88*Math.pow(e,.91)+(.03+.04*e)*(Math.sin(6*t+i*.67)*.54+Math.cos(3*t-i*.9)*.46)}const Zn={red:{radius:.215,drop:.356,offset:.194},gold:{radius:.213,drop:.354,offset:.194},silver:{radius:.203,drop:.343,offset:.184},crystal:{radius:.215,drop:.356,offset:.192},bow:{radius:.35,drop:.102,offset:.15},bell:{radius:.255,drop:.185,offset:.18},ginger:{radius:.25,drop:.3,offset:.16},cane:{radius:.24,drop:.255,offset:.16},flake:{radius:.249,drop:.298,offset:.14},star:{radius:.23,drop:.275,offset:.14},deer:{radius:.265,drop:.276,offset:.2},gift:{radius:.225,drop:.275,offset:.226},lights:{radius:.13,drop:0,offset:.2},ribbon:{radius:.16,drop:0,offset:.235},topper:{radius:.6,drop:0,offset:0},sunburst:{radius:.61,drop:0,offset:0},iceStar:{radius:.63,drop:0,offset:0}},$o=8.25,Ed=.958;function Xr(i){return 1.3+i*Ed-(.202-.013*i)*Math.cos(de*5*i-.45+Math.sin(i*de*.75)*.52)}function Dh(i){const t=Xr(i),e=i*de;return vn(e,bn(t,e)+.122-.006*i,t)}function Td(i,t){const e=t/de,n=Math.round((i-1.3)/Ed-e)+e;return n<0||n>$o?5:Math.abs(Xr(n)-i)}const Ad=wd("christmas-wonderland.tree.v1");function zn(i,t,e=new U){if(qn(i.kind))return e.set(0,ya,0);const n=t[i.site],{drop:s,offset:r,radius:o}=Zn[i.kind],a=n.r+r*i.scale,c=Math.max(.915+o*i.scale,n.y-i.scale*s);return e.set(a*Math.sin(n.a),c,a*Math.cos(n.a))}function W3(i){try{const t=Sd(Ad),e=t?JSON.parse(t):Wr?.tree;if(!e||!Array.isArray(e.items)||!["warm","rainbow","ice","rose"].includes(e.color)||!["steady","twinkle","chase","off"].includes(e.mode))return null;const n=new Set,s=new Set;let r=!1;const o=[];for(const a of e.items)if(!(!a||!Number.isSafeInteger(a.id)||a.id<1||a.id>=Number.MAX_SAFE_INTEGER||n.has(a.id)||!ss.some(c=>c.kind===a.kind)||!Number.isInteger(a.site)||!Number.isFinite(a.angle)||!Number.isFinite(a.scale))){if(qn(a.kind)){if(r)continue;r=!0}else{if(!i[a.site])continue;const c=a.site+(ks(a.kind)?i.length:0);if(s.has(c))continue;s.add(c)}n.add(a.id),o.push({id:a.id,kind:a.kind,site:a.site,scale:Ge.clamp(a.scale,.55,1.8),angle:Ge.clamp(a.angle,-180,180)})}return{color:e.color,mode:e.mode,items:o}}catch{return null}}const X3=["red","gold","red","gold","red","gold","red","bell","silver","red","star","flake","bow"],uc=["red","gold","silver","bow","ginger","bell","deer","crystal","cane","star","gift","flake","red","gold"];function Ih(i,t=!1){const e=cs(t?Math.floor(Math.random()*4294967296):3072313877),s=[{kind:t?["topper","sunburst","iceStar"][Math.floor(e()*3)]:"topper",id:1,scale:1,angle:0,site:-1}],r=[],o=new U,a=new Set;function c(h,u,f,d,p){const _=vn(u,bn(f,u)+Zn[h].offset*d,f),m={id:s.length+1,kind:h,site:0,scale:d,angle:p};let g=-1,v=.154;const x=Zn[h].radius*d;for(let y=0;y<i.length;y++){const M=i[y];if(a.has(y)||Math.abs(M.y-f-Zn[h].drop*d)>.42||(m.site=y,zn(m,i,o),o.y<1.02||o.y>8.93))continue;let b=_.distanceToSquared(o);b>v||(b+=.63*Math.max(0,x+.062-Td(o.y,M.a))**2,!(b>v||r.some(E=>E.p.distanceToSquared(o)<(x+E.r+.101)**2))&&(v=b,g=y))}g>=0&&(m.site=g,s.push(m),a.add(g),r.push({p:zn(m,i),r:x}))}if(!t)for(const[h,u,f,d]of[[-.73,1.93,1.03,-13],[.53,2.93,1.1,8],[-.23,4.1,1.1,5],[-1.03,5.23,.96,-11],[.61,6.02,.93,-6],[-.13,7.73,.83,11],[2.3,2.28,.98,9],[3.4,3.69,1.05,-7],[-1.99,5.32,1,-6],[2.52,6.94,.85,8]])c("bow",h,u,f,d);const l=t?uc:X3;for(let h=-.32;h<7.67;){const u=h*de,f=(Xr(h)+Xr(h+1))*.5+(e()-.5)*.18,d=l[Math.floor(e()*l.length)],p=(.89+.33*e())*(1-.019*f);c(d,u,f,p,Math.round((e()-.5)*32)||0),h+=(.68+.27*e())/Math.hypot(.96,de*(bn(f,u)+.22))}for(let h=0;h<37;h++){const u=t?uc[h%uc.length]:["red","gold","star","silver"][h%4];c(u,e()*de,1+e()*7.56,.7+e()*.22,e()*12-6)}if(t||q3(s,i),t)for(const[h,u]of["ribbon","lights"].entries()){const f=2.09+h*3.24+e()*1.7,d=i.findIndex(p=>Math.abs(p.y-f)<.12);d>=0&&s.push({id:s.length+1,kind:u,site:d,scale:1,angle:0})}return{items:s,color:t?["warm","rainbow","rose","ice"][Math.floor(e()*4)]:"warm",mode:t&&e()<.27?"chase":"twinkle"}}function q3(i,t){const e=[],n=["red","gold","silver","crystal"];for(const s of i){if(!["red","gold","silver"].includes(s.kind))continue;const r=zn(s,t),o=s.kind,a={red:0,gold:.045,silver:.48,crystal:.78};let c=1/0;for(const l of n){let h=a[l]+(o===l?0:.158);for(const u of e){if(u.kind!==l)continue;const f=u.pos,d=Math.hypot(f.x-r.x,f.y-r.y,(f.z-r.z)*.49);h+=Math.exp(-2*d*d)*2.53}h<c&&(c=h,s.kind=l)}e.push({pos:r,kind:s.kind})}}const k=(i=0,t=0,e=0)=>new U(i,t,e),$3=new pt,Uh=new pt,Nh=k(),Fh=k(),Y3=new Ct,Oh=new jt,j3=k(1,1,1),Z3=k(),Us=new Ze,J3=k(0,1,0);class Er{p=[];c=[];n=[];i=[];uv=[];get size(){return this.p.length/3}at(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),n&&this.n.push(n.x,n.y,n.z),s!==void 0&&r!==void 0&&this.uv.push(s,r),typeof e=="number"&&(e=Uh.setHex(e)),this.c.push(e.r,e.g,e.b),this.size-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s){this.i.push(t,e,s,e,n,s)}push(t,e=$3,n=Z3,s=Us,r=j3){const o=Y3.compose(n,s,r);Oh.getNormalMatrix(o);const a=t.attributes.position,c=t.attributes.normal,l=t.attributes.color,h=this.size;typeof e=="number"&&(e=new pt(e));for(let f=0;f<a.count;f++)Nh.fromBufferAttribute(a,f).applyMatrix4(o),Fh.fromBufferAttribute(c,f).applyMatrix3(Oh).normalize(),this.at(Nh,l?Uh.fromBufferAttribute(l,f).multiply(e):e,Fh);const u=t.index;if(u)for(let f=0;f<u.count;f++)this.i.push(u.getX(f)+h);else for(let f=0;f<a.count;f++)this.i.push(f+h)}build(){const t=new le;return t.setAttribute("position",new Gt(this.p,3)),t.setAttribute("color",new Gt(this.c,3)),this.uv.length&&t.setAttribute("uv",new Gt(this.uv,2)),t.setIndex(this.i),this.n.length===this.p.length?t.setAttribute("normal",new Gt(this.n,3)):t.computeVertexNormals(),t}}const kh=new Map;function ur(i,t){const e=kh.get(i);if(e)return e;const n=t();return kh.set(i,n),n}function cn(i=0,t=0,e=0){return new Ze().setFromEuler(new sn(i,t,e))}const K3=(i,t)=>new Ze().setFromUnitVectors(J3,t.clone().sub(i).normalize());class ls{batches=new Map;layer(t){let e=this.batches.get(t);return e||(e=new Er,this.batches.set(t,e)),e}finish(){const t=[];return this.batches.forEach((e,n)=>{e.size&&t.push({geometry:e.build(),finish:n})}),t}box(t,e,n,s,r=Us,o=!1){const a=o?ur("bevel",()=>new _a(1,1,1,1,.038)):ur("box",()=>new gi);this.layer(t).push(a,e,n,r,s)}orb(t,e,n,s,r=Us,o=10,a=Math.floor(o*.7)){const c=ur("ball"+o+"-"+a,()=>new pi(1,o,a));this.layer(t).push(c,e,n,r,typeof s=="number"?k(s,s,s):s)}bead(t,e,n,s,r=Us){this.orb(t,e,n,s,r,6,4)}pole(t,e,n,s,r,o=r,a=6,c=!1){const l=n.distanceTo(s);if(l<1e-6)return;const h="shaft"+a+"_"+o/r+"_"+c,u=ur(h,()=>new ds(o/r,1,1,a,1,!c));this.layer(t).push(u,e,n.clone().lerp(s,.5),K3(n,s),k(r,l,r))}tube(t,e,n,s,r,o=5,a=!1){const c=new zr(n,a),l=new ql(c,r,s,o,a);this.layer(t).push(l,e),l.dispose()}ring(t,e,n,s,r,o=Us,a=14,c=4){const l=ur("hoop"+a+"_"+r/s+"_"+c,()=>new fs(1,r/s,c,a));this.layer(t).push(l,e,n,o,k(s,s,s))}turned(t,e,n,s,r=Us,o=14){const a=new Wl(s.map(([c,l])=>new at(c,l)),o);this.layer(t).push(a,e,n,r),a.dispose()}silk(t,e,n,s,r,o=r,a,c=12){const l=new zr(n),h=this.layer(t),u=h.size,f=a===void 0?[-1,0,1]:[-1,-.89,-.84,0,.84,.89,1],d=typeof e=="number"?new pt(e):e,p=typeof a=="number"?new pt(a):a;for(let _=0;_<=c;_++){const m=_/c,g=l.getPointAt(m),v=l.getTangentAt(m),x=r.clone().lerp(o,m);x.addScaledVector(v,-x.dot(v)).normalize();const y=v.clone().cross(x).normalize();for(let M=0;M<f.length;M++){const b=f[M],E=Math.abs(b)>.86&&!!p,C=g.clone().addScaledVector(x,s*.5*b).addScaledVector(y,s*.125*(1-b*b)),w=y.clone().addScaledVector(x,b*.5).normalize();if(h.at(C,E?p:d.clone().multiplyScalar(.94+.06*Math.cos(b*4)),w),M&&_){const S=u+_*f.length+M;h.quad(S-1-f.length,S-1,S,S-f.length)}}}}}function Q3(){const e=document.createElement("canvas");e.width=384*2,e.height=544*2;const n=e.getContext("2d"),s=cs(23637);n.lineCap="round";function r(c,l,h,u,f,d){n.strokeStyle=d,n.lineWidth=f,n.beginPath(),n.moveTo(c,l),n.quadraticCurveTo(c+h*.55+u*.06,l+u*.55-h*.06,c+h,l+u),n.stroke()}const o=["#15513d","#164838","#165743","#287054","#1e6046","#376e57","#32664b","#477b57","#5e9174"];for(let c=0;c<4;c++){n.save(),n.translate(384*(c%2),544*Math.floor(c/2));const l=524,h=470,u=(s()-.5)*.14;r(384/2,l,0,-h,10,"#57442a");for(let f=0;f<15;f++)for(let d=-1;d<=1;d+=2){const p=(f+s()*.68)/15,_=384/2+(1-p)*Math.sin(p*Math.PI)*(s()-.5)*9,m=l-p*h*.93,g=d*(.71+s()*.29)*(384*.334)*(1-Math.pow(p,2.1))*(1+d*u),v=-(.6+s()*.4)*(92-24*p);r(_,m,g,v,8.1*(1-p*.43),"#1a4932");const x=Math.hypot(g,v),y=Math.atan2(v,g);for(let M=0;M<Math.floor(x*.62);M++){const b=s(),E=(M%2===0?-1:1)*(.18+s()*.88)*(1-b*.42),C=y+E,w=(25+s()*26)*(1-p*.36)*(1-.16*b),S=Math.floor(s()*6+.85*b+1.35*p);r(_+b*g,m+b*v,Math.cos(C)*w,Math.sin(C)*w,2.6+s()*2.5,o[S])}}for(let f=0;f<308;f++){const d=s(),p=(f%2===0?-1:1)*(.15+s()*.82),_=(28+s()*28)*(1-.35*d);r(384/2,l-d*h,Math.sin(p)*_,-Math.cos(p)*_,2.4+s()*2.2,o[Math.floor(s()*6+1.6*d)])}n.restore()}const a=new $r(e);return a.colorSpace=Ne,a.anisotropy=4,a}const Ql=k(0,1,0),zh=new pt;function ji(i,t,e,n,s,r,o){const a=n.clone().normalize(),c=Ql.clone().cross(a).normalize().applyAxisAngle(a,r),l=a.clone().cross(c).normalize(),h=Math.floor(t()*4),u=i.size,f=(.043+t()*.047)*s*2,d=k(.9+t()*.32,.94+t()*.21,.83+t()*.38),p=k(),_=k();for(let m=0;m<4;m++){const g=m/3,v=e.clone().addScaledVector(n,g);v.y-=f*Math.sin(g*Math.PI);const x=(.57+.56*g)*o;for(let y=0;y<3;y++){const M=y-1;if(p.copy(v).addScaledVector(c,M*s*.5).addScaledVector(l,s*(.051-.225*M*M)),_.copy(l).addScaledVector(c,M*.63).addScaledVector(a,.39-.32*g).normalize(),zh.setRGB(d.x*x,d.y*x,d.z*x),i.at(p,zh,_,(h%2+y/2)*.5,((h>>1)+g)*.5),m&&y){const b=u+m*3+y;i.quad(b-4,b-1,b,b-3)}}}}function Bh(i,t,e,n,s,r,o=!1){const a=n.clone().normalize(),c=Ql.clone().cross(a).normalize(),l=a.clone().cross(c),h=i.size,u=(t()-.5)*s*.94,f=.034+t()*.047,d=new pt(6719391),p=new pt(14938623),_=new pt,m=7,g=[0,.704,1,.63,-.63,-1,-.704],v=[1,.76,-.033,-.84,-.84,-.033,.76];for(let x=0;x<=6;x++){const y=x/6,M=Math.max(.002,Math.sin(y*Math.PI))**.315,b=o?y*1.78-.86:y*1.28-.33,E=e.clone().addScaledVector(n,b).addScaledVector(l,-.008+f*(y-.74)**2).addScaledVector(c,Math.sin(5*y)*u),C=s*(o?1.69:1.13)*(.742+t()*.347)*(1-.27*y),w=r*(.53+t()*.33);for(let S=0;S<m;S++){const P=t()-.5,F=g[S],H=v[S],W=C*M*Math.abs(F)*(.266+.15*P),X=E.clone().addScaledVector(c,C*M*F*(1+P*.245)).addScaledVector(l,w*M*(H+.21*P)-W).addScaledVector(a,M*P*(o?.049:.029));if(_.copy(d).lerp(p,Math.min(1,Math.max(0,.61+.48*H+.064*P))),i.at(X,_),x){const z=h+x*m,j=(S+1)%m;i.quad(z-m+S,z+S,z+j,z-m+j)}}}}function tx(i,t,e,n){const s=n.clone().normalize(),r=Ql.clone().cross(s).normalize(),o=s.clone().cross(r),a=new pt(1396536),c=new pt(5739365),l=new pt;for(let h=0;h<66;h++){const u=.58+t()*.4,f=h*2.39996,d=e.clone().addScaledVector(n,u),p=r.clone().multiplyScalar(Math.sin(f)).addScaledVector(o,Math.cos(f));d.addScaledVector(p,.015);const _=s.clone().cross(p).multiplyScalar(.003+t()*.004),m=d.clone().addScaledVector(p,.048+t()*.064).addScaledVector(s,.041+t()*.05),g=i.size;i.at(d.clone().sub(_),a,p),i.at(d.clone().add(_),a,p),i.at(m,l.copy(a).lerp(c,t()*.56+.42),p),i.tri(g,g+1,g+2)}}function Si(i,t){const{a:e,r:n,y:s,sag:r,phase:o}=i;return vn(e+Math.sin(Math.PI*t)*o,n*t,s+r*Math.pow(1-t,1.35)-.054*Math.sin(t*Math.PI))}function ex(){const i=cs(766078),t=cs(17543),e=new ls,n=new Er,s=new Er,r=new Er,o=[],a=[];e.pole("matte",6506040,k(0,-.04,0),k(0,aa,0),.245,.027,13,!0);for(let l=0;l<17;l++){const h=i()*de;e.pole("matte",l%2?4993571:7753787,vn(h,.237,0),vn(h,.19,2.4),.026,.013,4)}function c(l){const h=Math.atan2(l.x,l.z),u=Math.hypot(l.x,l.z),f=bn(l.y,h);u<f-.19||l.y<.998||l.y>9.12||o.push({a:h,y:l.y,r:Math.max(u,f-.015)})}for(let l=0;l<27;l++){const h=1-l/27,u=.94+l*.313,f=bn(u,0),d=Math.max(5,Math.round(de*f/(.47+.27*h))),p=l*2.39996+.052*i();for(let _=0;_<d;_++){const m=p+(_+.32*(i()-.5))*de/d,g=u+(i()-.5)*(.215+.13*h),v={a:m,r:bn(g,m)+(.054+.078*h)*(i()*2-1),y:g,sag:(.3+h*.48)*(.55+.65*i()),span:(.42+h*.35)*(.84+i()*.26),phase:(i()-.5)*.18},x=Si(v,0),y=Si(v,.52),M=Si(v,1),b=Si(v,.79);e.pole("matte",4469027,x,y,.014+.022*h,.014,5),e.pole("matte",3483679,y,b,.014,.009,4),e.pole("matte",3483679,b,M,.009,.0037,4),c(M);const E=Si(v,Math.max(.04,1-v.span/v.r)),C=M.clone().sub(E),w=.79+i()*.3,S=i();ji(n,i,E,C,v.span*.65,(i()-.5)*.72,w),ji(n,i,E,C,v.span*.54,(i()>.5?1:-1)*1.02,w*.95);const P=Si(v,.34),H=Si(v,.91).sub(P);if(ji(n,t,P,H,v.span*.86,(t()-.5)*.62,w*.73),ji(n,t,y,M.clone().sub(y),v.span*.71,t()-.5,w*.82),tx(r,t,E,C),S>.33){const z=E.clone().addScaledVector(C,.09+i()*.25);z.y+=.035,Bh(s,i,z,C.clone().multiplyScalar(.46+i()*.38),v.span*(.17+i()*.11),.049+.04*h+i()*.025,!0)}const W=4+Math.floor(h*4.1),X=Math.max(.025,1-1.57/v.r);for(let z=0;z<W;z++)for(let j=-1;j<=1;j+=2){const q=X+(.88-X)*(z+i()*.69)/W,ot=Si(v,q),mt=Math.min(.21+.42*h,v.r*(1-q)+.056)*(.84+i()*.32),wt=m+j*(.36+.67*i()),Vt=vn(wt,mt,-(.082+.21*i())*(.59+.5*h)),se=Math.min(mt*1.21,.265+.173*h)*(.89+.31*i());ji(n,i,ot,Vt,se,j*(i()*.69+.15),w*(.62+.5*q)),z<W-2&&z%2===0&&ji(n,i,ot,Vt,se*.91,-j*(.45+i()*.67),w*(.48+.55*q));const ae=ot.clone().add(Vt);if(c(ae),z>=W-3&&i()<.067){const ie=Math.atan2(ae.x,ae.z);a.push(vn(ie,bn(ae.y,ie)+i()*.095,ae.y))}if(z>=W-3&&i()<.162+S*.075){const ie=ot.clone().addScaledVector(Vt,.21);ie.y+=.025,Bh(s,i,ie,Vt.clone().multiplyScalar(.62+i()*.21),se*(.184+i()*.15),.04+.022*h+i()*.02)}}}}for(let l=0;l<17;l++){const h=l*2.39996,u=8.86+l*.027,f=.24-.012*l;ji(n,i,k(0,u,0),vn(h,f,.115+i()*.12),.17,i()-.5,.96)}return{trunk:e.finish()[0].geometry,needles:r.build(),foliage:n.build(),snow:s.build(),mounts:o,lamps:a}}function Vh(i){const t=i.getAttribute("position"),e=new Float32Array(t.count),n=i.getAttribute("normal"),s=new Float32Array(t.count);for(let r=0;r<t.count;r++){const o=t.getX(r),a=t.getY(r),c=t.getZ(r),l=Math.atan2(o,c),h=Math.hypot(o,c)-bn(a,l)-.1,u=Td(a,l);e[r]=Math.exp(-h*h*10.6-u*u*11.8);const f=Math.max(0,n.getY(r)),d=Math.max(0,Math.min(1,(h+.92)*1.94)),p=.55+.23*Math.sin(o*7.56+a*12+c*3.4)+.21*Math.cos(a*9.47-o*6.2+c*4.3);s[r]=f*d*p}i.setAttribute("aWarm",new Gt(e,1)),i.setAttribute("aHoar",new Gt(s,1))}function Hh(i,t){function e(n){const s=new le;for(const u of Object.keys(i.attributes))s.setAttribute(u,i.attributes[u]);const r=t?3:7,o=t?12:49,a=t?n?[0,3]:[0,2,3]:n?[0,2,4,6]:[0,1,3,5,6],c=t?[0,1,2]:n?[0,2,3,5,0]:[0,1,2,4,5,6,0],l=[],h=i.getAttribute("position").count;for(let u=0;u<h;u+=o)for(let f=1;f<a.length;f++){const d=u+r*a[f-1],p=u+r*a[f];for(let _=1;_<c.length;_++){const m=c[_-1],g=c[_];l.push(d+m,p+m,d+g,p+m,p+g,d+g)}}return s.setIndex(l),s}return[e(!0),e(!1),i]}class nx{root=new Se;mounts;lamps;tips;foliage;cap;leafLevels;snowLevels;detail=1;uniforms={uGleam:{value:new pt(16756040)},uLightFront:{value:1},uGleamGain:{value:1}};constructor(){const t=ex();this.mounts=t.mounts,this.lamps=t.lamps,this.root.name="Nordmann fir";const e=new ne(t.trunk,new Pe({vertexColors:!0,roughness:.96})),n=new Pe({vertexColors:!0,side:Le,alphaTest:.35,alphaToCoverage:!0,map:Q3(),roughness:.89}),s=new Pe({vertexColors:!0,roughness:.85});Vh(t.foliage),Vh(t.snow);for(const a of[n,s])a.customProgramCacheKey=()=>a===n?"spruce-a":"spruce-b",a.onBeforeCompile=c=>{Object.assign(c.uniforms,this.uniforms),c.vertexShader=`attribute float aWarm, aHoar; varying vec3 vBough;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBough=vec3(aWarm,position.y,aHoar);`),c.fragmentShader=`uniform vec3 uGleam;uniform float uLightFront,uGleamGain;varying vec3 vBough;
`+c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            float boughIllum = vBough.x*uGleamGain*(1.-smoothstep(uLightFront-.29,uLightFront+.3,vBough.y));
            totalEmissiveRadiance += boughIllum*uGleam*${a===n?"(.008+diffuseColor.rgb*.61)":"(.011+diffuseColor.rgb*.175)"};
          `),a===n?c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
            float hoar=smoothstep(.562,.96,vBough.z+diffuseColor.g*.9);
            diffuseColor.rgb*=vec3(.79,1.05,.96);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.735,.86),hoar*.72);
          `):(c.vertexShader=`varying vec3 snowPosition;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 snowPosition=position;`),c.fragmentShader=`varying vec3 snowPosition;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
            vec3 lattice=snowPosition*82.;
            vec3 seed=fract(floor(lattice)*vec3(.1297,.219,.1763));
            seed+=dot(seed,seed.yzx+18.18);
            float frost=fract((seed.x+seed.y)*seed.z);
            float falloff=1.-smoothstep(.44,1.35,length(fwidth(lattice)));
            vec3 fine=fract(lattice)-.5;
            float grain=smoothstep(.913,.999,frost)*exp(-14.*dot(fine,fine));
            float spec=pow(max(0.,sin(dot(snowPosition,vec3(30.,56.,81.))+cameraPosition.x*.93)),6.);
            outgoingLight*=1.+(frost-.5)*.063*falloff;
            outgoingLight+=vec3(.67,.8,1.)*spec*grain*falloff;
            #include <opaque_fragment>
          `))};this.leafLevels=Hh(t.foliage,!0),this.snowLevels=Hh(t.snow,!1);const r=this.foliage=new ne(this.leafLevels[1],n),o=this.cap=new ne(this.snowLevels[1],s);this.tips=new ne(t.needles,new Pe({vertexColors:!0,side:Le,roughness:.85})),e.castShadow=e.receiveShadow=r.castShadow=r.receiveShadow=!0,o.castShadow=o.receiveShadow=!0,r.name="Drooping boughs",o.name="Wind-settled snow",this.tips.name="Leading shoot needles",this.root.add(e,r,o,this.tips)}update(t,e,n){const s=t.eye.distanceToSquared(ix),r=t.quality===3?32:t.quality===2?16:t.quality===1?9:0,a=(t.quality===3?50:t.quality===2?34:t.quality===1?20:9)+(this.detail===0?-1:1),c=r+(this.detail===2?1:-1),l=s>a*a?0:s>c*c?1:2;l!==this.detail&&(this.detail=l,this.foliage.geometry=this.leafLevels[l],this.cap.geometry=this.snowLevels[l]),this.tips.visible=t.quality>0&&l===2,this.uniforms.uLightFront.value=t.treeLight*10,this.uniforms.uGleamGain.value=n,this.uniforms.uGleam.value.copy(e)}disposeLevels(){for(const t of[this.leafLevels,this.snowLevels])t.forEach((e,n)=>{n!==this.detail&&e.dispose()})}}const ix=k(0,4.75,0),Hs=15245884,Pn=16763734,ca=16773579,Tr=11733281,Rd=1398077,Ar=15531007,sx=12447231,Cd=cn(Math.PI/2),Zs=k();function rx(i,t,e=Pn,n=!1){i.turned("metal",e,Zs,[[.05,t-.013],[.044,t+.022],[.037,t+.032],[0,t+.033]],void 0,n?7:10),i.ring("metal",e,k(0,t+.046,0),.023,.0053,void 0,n?6:8,3)}function ox(i,t,e){const n=Zn[t].radius,s={gold:16759858,red:13633565,silver:12901096,crystal:15006463}[t];if(i.orb(t==="crystal"?"glass":"metal",s,Zs,n,void 0,e?12:18,e?8:12),rx(i,n,t==="silver"?14280694:Pn,e),t==="silver"){for(const r of[-1,1])i.ring("metal",ca,k(0,.079*r,0),.188,.0052,Cd,18,3);if(!e)for(let r=0;r<8;r++){const o=r*de/8;i.bead("metal",ca,k(.203*Math.sin(o),0,.203*Math.cos(o)),k(.016,.032,.016))}}if(t==="crystal"){if(t0(i,.148,k(0,.009,0),!1,e),i.orb("matte",Ar,k(0,-.156,0),k(.145,.058,.144)),!e)for(let r=0;r<9;r++){const o=r*de/9;i.bead("matte",16777215,k(.122*Math.sin(o),.078*Math.sin(o*2),.122*Math.cos(o)),.012)}i.ring("metal",Pn,Zs,n,.006,void 0,20,4)}}function ax(i,t){for(const e of[-1,1]){const n=[k(.019*e,.012,.06),k(.155*e,.07,.106),k(.302*e,.098,.061),k(.356*e,.055,-.024),k(.29*e,.018,-.103),k(.134*e,.012,-.085),k(.017*e,.006,-.043)];i.silk("satin",13765925,n,.222,k(0,1,-.42),k(.15*e,1,.42),15377749,t?8:14);const s=[k(.021*e,-.001,0),k(.121*e,-.112,-.008),k(.126*e,-.235,.029),k(.195*e,-.31,.084),k(.204*e,-.386-.047*e,.069)];i.silk("satin",Tr,s,.138,k(e,.51,0),k(e,-.26,.42),15646308,t?5:9)}i.orb("satin",13436444,k(0,.012,.035),k(.09,.096,.091),cn(0,.2,.15),10,7),i.silk("satin",15142953,[k(-.037,.074,.05),k(-.006,.059,.12),k(.011,-.035,.125),k(.052,-.064,.05)],.077,k(1,0,0))}function Pd(i,t,e=1){for(let n=0;n<3;n++){const s=Math.PI*(n*.54-.46),r=cn(.22,0,-s),o=t.clone().add(k(0,.057,0).applyQuaternion(r).multiplyScalar(e));i.bead("matte",n===1?3174972:Rd,o,k(.034,.076,.014).multiplyScalar(e),r)}for(let n=0;n<3;n++){const s=n*de/3,r=t.clone().add(k(.027*Math.sin(s),.027*Math.cos(s),.026).multiplyScalar(e));i.bead("metal",15408682,r,.026*e)}}function cx(i,t){for(const e of[-1,1]){const n=cn(-.22,.09,-.36*e),s=k(-.085*e,.012,.01*e);i.turned("metal",Pn,s,[[.124,-.114],[.126,-.104],[.107,-.071],[.094,-.044],[.087,.051],[.072,.081],[.048,.106],[.023,.114],[0,.117]],n,t?10:16);const r=s.clone().add(k(0,-.11,0).applyQuaternion(n));t||(i.turned("metal",8275739,s,[[.001,.053],[.062,.032],[.075,-.044],[.119,-.112]],n,12),i.pole("metal",Hs,s,r,.009)),i.ring("metal",Hs,r,.122,.009,n.clone().multiply(Cd),t?10:16,t?3:4),i.bead("metal",Hs,r,.036);const o=s.clone().add(k(0,.117,0).applyQuaternion(n));i.ring("metal",Pn,o,.032,.009,n,t?6:10,t?3:4)}Pd(i,k(0,.14,.101),1.16)}function lx(i){const t=[[.024,.243],[.061,.227],[.09,.194],[.096,.154],[.084,.121],[.067,.098],[.101,.092],[.164,.118],[.199,.115],[.217,.086],[.206,.046],[.158,.016],[.094,.005],[.084,-.043],[.152,-.148],[.157,-.186],[.131,-.217],[.092,-.221],[.068,-.207],[0,-.139]],e=[...t,...t.slice(0,-1).reverse().map(([r,o])=>[-r,o])],n=new Hl;e.forEach(([r,o],a)=>a?n.lineTo(r,o):n.moveTo(r,o)),n.closePath();const s=new pa(n,{depth:.054,bevelSize:.01,bevelThickness:.012,bevelSegments:2,steps:1});i.layer("matte").push(s,12745017,k(0,0,-.027)),s.dispose();for(const r of[-1,1])i.bead("matte",2825234,k(.041*r,.184,.041),.014),i.tube("matte",16773058,[k(.139*r,.106,.039),k(.157*r,.086,.043),k(.127*r,.06,.043),k(.146*r,.02,.039)],.011,6),i.tube("matte",16773058,[k(.124*r,-.112,.039),k(.103*r,-.144,.043),k(.066*r,-.13,.043),k(.045*r,-.172,.039)],.011,6);i.tube("matte",ca,[k(-.04,.143,.039),k(0,.117,.042),k(.04,.143,.039)],.009,7);for(let r=0;r<3;r++)i.bead("satin",r===1?Rd:Tr,k(0,.034-r*.058,.041),.018);i.bead("matte",Tr,k(.01,.079,.055),k(.116,.024,.023),cn(0,0,-.025)),i.bead("matte",Tr,k(.078,.024,.059),k(.023,.082,.015),cn(0,0,.39)),i.ring("metal",Hs,k(0,.264,0),.019,.006,void 0,8,3)}function hx(i){const t=new zr([k(-.074,-.251,0),k(-.074,.024,0),k(-.074,.124,0),k(-.054,.186,0),k(.004,.219,0),k(.071,.202,0),k(.105,.146,0),k(.109,.099,0)]),e=i.layer("satin"),n=28,s=12;for(let r=0;r<=n;r++){const o=r/n,a=t.getPointAt(o),c=t.getTangentAt(o),l=k(c.y,-c.x,0);for(let h=0;h<s;h++){for(let u=0;u<2;u++){const f=(h+u)*de/s+5*o*de,d=l.clone().multiplyScalar(Math.cos(f));d.z=Math.sin(f);const p=a.clone().addScaledVector(d,.038);e.at(p,h<5||h===8?13896481:16774365,d)}if(r){const u=e.size-2;e.quad(u-s*2,u,u+1,u-s*2+1)}}}i.bead("satin",16773849,t.getPoint(0),k(.038,.021,.038)),i.bead("satin",16773849,t.getPoint(1),k(.038,.02,.038)),Pd(i,k(-.063,.015,.048),.68)}function t0(i,t,e,n,s=!1){const r=n?"ice":"metal";for(let o=0;o<6;o++){const a=o*de/6,c=k(Math.sin(a),Math.cos(a),0),l=k(c.y,-c.x,0),h=e.clone().addScaledVector(c,t);i.pole(r,Ar,e,h,.068*t,.032*t,5),i.bead(r,Ar,h,t*.054);for(const u of[-1,1])for(let f=s?1:0;f<2;f++){const d=e.clone().addScaledVector(c,t*(.23+f*.29)),p=d.clone().addScaledVector(c,t*.228).addScaledVector(l,u*t*(.21-f*.028));i.pole(r,sx,d,p,t*.046,t*.024,4,!0)}}i.orb("metal",n?Ar:Pn,e,k(t*.157,t*.157,t*.109))}function ux(i,t,e,n,s,r,o,a){const c=i.layer(t),l=n.clone().sub(e).cross(s.clone().sub(e)).normalize(),h=c.size;c.at(e,r,l),c.at(n,o,l),c.at(s,a,l),c.tri(h,h+1,h+2)}function Do(i,t,e,n,s=!1){const r=n?s?"ice":"luminous":"metal",o=[];for(let l=0;l<t*2;l++){const h=l*Math.PI/t,u=e*(l%2===1?t===5?.447:.392:t===8&&l%4===2?.73:1);o.push(k(Math.sin(h)*u,Math.cos(h)*u,0))}const a=n?s?new pt(3.9,5.5,6.8):new pt(5.1,2.85,.44):new pt(16770473),c=n?s?new pt(.53,1.18,1.85):new pt(1.76,.73,.042):new pt(16759860);for(let l=0;l<o.length;l++){const h=o[l],u=o[(l+1)%o.length];for(const f of[-1,1]){const d=k(0,0,.29*e*f),p=f===1?u:h,_=f===1?h:u,m=l%2===0?.75:1.25;if(ux(i,r,d,p,_,a.clone().multiplyScalar(m),c.clone().multiplyScalar(m),c.clone().multiplyScalar(m)),n){const g=cn(),v=p.clone().multiplyScalar(.891).addScaledVector(d,.109),x=_.clone().multiplyScalar(.891).addScaledVector(d,.109);i.pole("metal",s?15333887:16764760,v,x,.007,.007,5),l%2===0&&i.bead("metal",s?Ar:Pn,v,.014,g)}}n&&(i.pole("metal",s?12242154:14785074,h,u,.018,.018,7),i.bead("metal",s?16645631:16761939,h,.019))}if(n&&t===8){i.ring("metal",Pn,Zs,e*.57,.016,void 0,32,6);for(let l=0;l<8;l++){const h=(l+.5)*de/8;i.bead("luminous",new pt(2.1,.94,.32),k(e*.57*Math.sin(h),e*.57*Math.cos(h),0),.027)}}s&&t0(i,e*.87,Zs,!0),n||i.ring("metal",Hs,k(0,.244,0),.021,.006,void 0,8,4)}function dx(i){i.orb("matte",11891257,k(0,.012,0),k(.167,.161,.124),void 0,14,10),i.orb("matte",11891257,k(0,-.154,-.025),k(.104,.092,.083),void 0,9,6);for(const e of[-1,1]){const n=cn(.2,0,-1.1*e);i.orb("matte",11891257,k(.175*e,.085,-.002),k(.053,.089,.031),n),i.bead("matte",16764562,k(.174*e,.083,.017),k(.029,.064,.018),n),i.orb("metal",2168081,k(.068*e,.043,.114),k(.023,.028,.016)),i.bead("matte",ca,k(.068*e+.006,.053,.127),.008),i.tube("matte",7619627,[k(.083*e,.106,0),k(.12*e,.201,0),k(.18*e,.224,.004),k(.185*e,.273,-.01)],.019,8,6),i.pole("matte",7619627,k(.119*e,.185,0),k(.091*e,.272,.011),.018,.014,6,!0),i.bead("matte",7619627,k(.186*e,.271,-.01),.018),i.bead("matte",7619627,k(.09*e,.269,.011),.014)}i.orb("matte",16173970,k(0,-.039,.105),k(.108,.077,.059)),i.orb("satin",15208736,k(0,-.017,.16),k(.053,.046,.031)),i.orb("matte",11799328,k(0,-.113,.015),k(.129,.047,.112),cn(0,0,-.12)),i.bead("matte",12916775,k(.082,-.178,.092),k(.029,.091,.024),cn(0,0,.61)),i.bead("metal",Pn,k(-.026,-.14,.119),.029)}function Ld(i,t,e,n,s,r,o=!1,a=!1,c=!1){const l=a?.04:Math.min(t,e,n)*.047,h=Math.min(t,n)*.151,u=e/2;if(i.box(o?"confetti":"matte",s,k(0,-.017*e,0),k(t*.958,e*.949,n*.957),void 0,!0),i.box(o?"confetti":"matte",s,k(0,u-e*.074,0),k(t,e*.15,n),void 0,!a),i.box("satin",r,k(0,0,0),k(h,e*1.004,n*1.003)),i.box("satin",r,k(0,.004,0),k(t*1.005,e*1.003,h)),c)return;const f=Math.min(t,n);for(const d of[-1,1]){const p=[k(.018*f*d,u+.024*f,0),k(.14*f*d,u+.161*f,.038*f),k(.247*f*d,u+.117*f,.044*f),k(.196*f*d,u+.052*f,.012*f),k(.016*f*d,u+.026*f,0)];i.silk("satin",r,p,h*.74,k(.1,.35,1),k(0,-.2,1),void 0,8),a||i.silk("satin",r,[k(0,u+f*.026,0),k(d*.12*f,u+f*.052,-.09*f),k(.241*f*d,u+f*.022,-.149*f)],h*.63,k(.32,0,d),k(.5,0,d),void 0,4)}i.bead("satin",r,k(0,u+.056*f,0),k(h*.56,.058*f,l*.9+.02))}function Gh(i,t){const e=[];for(let n=0;n<=17;n++){const s=n/17,r=k(s*1.42-.71,.18*Math.cos(s*de)-s*.24,.14*Math.sin(s*de));e.push(r),!t&&n%2===0&&i.orb("luminous",new pt([16730926,16763733,4644823,15763196][n/2%4]).multiplyScalar(2.8),r,.074)}t?i.silk("satin",Pn,e,.2,k(.2,1,.5),k(0,1,-.5),16772257,22):i.tube("metal",Hs,e,.019,23)}function fx(i,t=!1){const e=new ls;switch(i){case"red":case"gold":case"silver":case"crystal":ox(e,i,t);break;case"bow":ax(e,t);break;case"bell":cx(e,t);break;case"ginger":lx(e);break;case"cane":hx(e);break;case"flake":t0(e,.226,Zs,!1,t),e.ring("metal",Pn,k(0,.254,0),.019,.006,void 0,8,4);break;case"star":Do(e,5,.225,!1);break;case"deer":dx(e);break;case"gift":Ld(e,.317,.283,.293,Tr,Pn,!1,!0);break;case"lights":Gh(e,!1);break;case"ribbon":Gh(e,!0);break;case"topper":Do(e,5,.586,!0);break;case"sunburst":Do(e,8,.606,!0);break;case"iceStar":Do(e,6,.594,!0,!0);break}return e.finish()}const Io=[[12389411,15973712],[1591606,14527559],[15982510,12388643],[8524586,15713900],[12683830,11014944],[1394228,14933713],[11079458,15718058],[15722712,11236910]];function px(i,t,e,n,s,r,o){const a=Math.min(t,n),c=s===15973712||s===15713900?16770211:15711579,l=a*.061,h=e*.5;for(const y of[-1,1])i.box("satin",c,k(y*l,.002,0),k(.004,e+.007,n+.006)),i.box("satin",c,k(0,.003,y*l),k(t+.008,e+.008,.004));if(!o&&a>.36)for(const y of[-1,1]){const M=(b,E,C)=>k(y*b*a,h+E*a,C*a);i.silk("satin",s,[M(0,.062,.01),M(.073,.16,.074),M(.148,.184,.115),M(.198,.127,.084),M(.15,.062,.044),M(.028,.028,.015)],.085*a,k(.49,.17,-y),k(.31,.13,-y),void 0,9)}if(a<.39||r%3===1)return;const u=r%2?1:-1,f=.184*t*u,d=n*.5+.011,p=k(f,h-.13,d),_=cn(0,0,.38*u);i.box("matte",14989160,p,k(.099,.132,.007),_),i.box("matte",16773065,p.clone().add(k(0,0,.003)),k(.087,.119,.006),_);const m=k(0,.041,.007).applyQuaternion(_).add(p);i.ring("metal",13799746,m,.0085,.003,void 0,8,3);const g=k(.054*u,h+.008,n*.5+.012);i.pole("satin",15977076,g,m,.003,.003,4),i.pole("satin",15977076,g,k(0,h+.015,.02),.003,.003,4);const v=k(0,-.018,.008).applyQuaternion(_).add(p),x=r%2?10162208:1921855;i.bead("satin",x,v,k(.024,.024,.006));for(let y=0;y<3;y++)i.box("satin",16768914,v.clone().add(k(0,0,.006)),k(.032,.004,.002),cn(0,0,de*y/6))}function mx(i){const t=new Se;t.name="Parcels for the village";const e=cs(176787),n=new ls,s=new Er,r=new Hn(1,1).rotateX(-Math.PI/2);function o(c,l,h,u,f,d,p,_,m=!1){const g=new ls,[v,x]=Io[p];Ld(g,u,f,d,v,x,p%3===0||p===7,!1,m),px(g,u,f,d,x,p+Math.round(c*42),m);const y=vn(c,l,h+f*.5),M=cn(0,c+_,0),b=g.finish();for(const E of b)n.layer(E.finish).push(E.geometry,16777215,y,M),E.geometry.dispose();h===0&&(s.push(r,1909827,vn(c,l,.036),M,k(u*2.4,1,d*2.4)),s.uv.push(0,1,1,1,0,0,1,0))}for(let c=0;c<19;c++){const l=(c-.43)*de/19+(e()-.5)*.032,h=2.79+e()*.183,u=.59+e()*.215,f=.34+e()*.31,d=.49+e()*.21,p=(e()-.5)*.46,_=(7*c+Math.floor(e()*3))%Io.length,m=c%3===0||c===1;o(l,h,0,u,f,d,_,p,m),m&&o(l+.016,h+.043,f+.006,u*.6,.242,d*.72,(_+2)%Io.length,p+.32),c%3!==2&&o(l+.154+.023*Math.cos(4.1*c),3.42+.024*Math.sin(3.84*c),0,.276+e()*.074,.241+e()*.18,.246,(_+5)%Io.length,-p)}r.dispose();for(const{geometry:c,finish:l}of n.finish()){const h=new ne(c,i.materials[l]);h.castShadow=h.receiveShadow=!0,t.add(h)}const a=new ne(s.build(),new yn({map:Md(),vertexColors:!0,transparent:!0,depthWrite:!1,opacity:.71}));return a.renderOrder=-2,t.add(a),t}const Dd=k(0,1,0),gx=k(0,0,1),vx=k(1,0,0),Rr=k(),Wh=k(),dc=new Ze,Xh=new Ze,xx=new Ct,_x=Math.PI*2,yx={red:.275,gold:.273,silver:.263,crystal:.275,bow:.058,bell:.172,ginger:.274,cane:.239,flake:.268,star:.257,deer:.14,gift:.197},Uo=k(),No=k(),fc=k(),pc=k(),qh=k(),$h=k(),bx=new Ct,Yh=new Ze;function jh(i,t,e,n){pc.subVectors(n,e),$h.set(1,pc.length(),1),Yh.setFromUnitVectors(Dd,pc.normalize()),qh.lerpVectors(e,n,.5),i.setMatrixAt(t,bx.compose(qh,Yh,$h))}function Id(i,t,e,n=1){const s=qn(i.kind),r=s?0:.045*Math.sin(i.id*11+e*1.41),o=s?0:t[i.site].a;return zn(i,t,Rr),dc.setFromAxisAngle(Dd,o+r*.71).multiply(Xh.setFromAxisAngle(gx,i.angle*_x/360+r)),s||dc.multiply(Xh.setFromAxisAngle(vx,-.041+.04*Math.sin(e*1.29+i.id*13.41))),Wh.setScalar(i.scale*n),xx.compose(Rr,dc,Wh)}class Mx{constructor(t,e){this.shop=t,this.sites=e,this.root.name="Hanging ornaments";const n=new ls;n.turned("metal",16763734,k(),[[.047,-.594],[.051,-.53],[.024,-.429],[.018,0]],void 0,12),n.ring("metal",15245884,k(0,-.537,0),.052,.012,cn(Math.PI/2)),this.socket=new ne(n.finish()[0].geometry,t.materials.metal),this.socket.position.y=ya,this.root.add(this.ring,this.socket),this.ring.visible=!1}shop;sites;root=new Se;racks=new Map;compact=!1;newID=-1;born=0;socket;cord=new ds(.0056,.0065,1,5,1,!0);wire;ring=new ne(new fs(1,.017,4,64),new yn({color:new pt(2.3,1.43,.52),transparent:!0,opacity:.96,depthWrite:!1}));sync(t){if(!this.wire||this.wire.instanceMatrix.count<t.length*2){this.wire&&(this.wire.removeFromParent(),this.wire.dispose());const n=2**Math.ceil(Math.log2(Math.max(t.length*2,32)));this.wire=new Cn(this.cord,this.shop.materials.metal,n),this.wire.name="Brass hanging thread",this.wire.instanceColor=null;const s=new pt(15510588);for(let r=0;r<n;r++)this.wire.setColorAt(r,s);this.wire.instanceMatrix.setUsage(Nr),this.wire.boundingSphere=new fi(k(0,5,0),6.1),this.root.add(this.wire)}const e=new Map;for(const n of t)ks(n.kind)||(e.has(n.kind)||e.set(n.kind,[]),e.get(n.kind).push(n));this.racks.forEach(n=>{n.items=[]}),e.forEach((n,s)=>{let r=this.racks.get(s);if(!r||r.capacity<n.length){r&&r.meshes.forEach(c=>{c.removeFromParent(),c.dispose()});const o=2**Math.ceil(Math.log2(Math.max(n.length,4)));r={meshes:this.shop.parts(s,this.compact).map(({geometry:c,finish:l})=>{const h=new Cn(c,this.shop.materials[l],o);return h.name="Ornaments · "+s,h.instanceMatrix.setUsage(Nr),h.boundingSphere=new fi(k(0,5,0),6.1),this.root.add(h),h}),capacity:o,items:[]},this.racks.set(s,r)}r.items=n})}lod(t,e){const s=e>(t===0?8:t===1?14:t===2?36:55)+(this.compact?-1:1);s!==this.compact&&(this.compact=s,this.racks.forEach((r,o)=>{const a=this.shop.parts(o,s);r.meshes.forEach((c,l)=>{c.geometry=a[l].geometry})}))}bounce(t,e){this.newID=t,this.born=e}update(t,e,n,s){let r=0;this.socket.visible=!1,this.racks.forEach(o=>{const a=o.items.length;let c=0;for(let l=0;l<a;l++){const h=o.items[l];if(h.id===s)continue;const u=t-this.born,f=h.id===this.newID&&u>=0&&u<1?1-.62*Math.exp(-6.41*u)*Math.cos(12.76*u):1,d=Id(h,this.sites,t,f);for(const p of o.meshes)p.setMatrixAt(c,d);if(qn(h.kind))this.socket.visible=!0;else{const p=this.sites[h.site];Uo.set(0,yx[h.kind]??.18,0).applyMatrix4(d);const _=p.r-.046;fc.set(Math.sin(p.a)*_,Math.max(p.y+.04,Uo.y+.035),Math.cos(p.a)*_),No.lerpVectors(Uo,fc,.32),No.y+=.031*h.scale,jh(this.wire,r++,Uo,No),jh(this.wire,r++,No,fc)}c++}for(const l of o.meshes)l.visible=c>0,l.count=c,c&&(l.instanceMatrix.needsUpdate=!0)}),this.wire.count=r,this.wire.visible=r>0,this.wire.instanceMatrix.needsUpdate=!0,this.ring.visible=!!n&&n.id!==s,this.ring.visible&&n&&(zn(n,this.sites,this.ring.position),this.ring.lookAt(e),this.ring.scale.setScalar((Zn[n.kind].radius+.062)*n.scale*(1.08+.03*Math.sin(t*4.1))))}pick(t,e){let n=null,s=e;for(const r of this.racks.values())for(const o of r.items){zn(o,this.sites,Rr);const a=Zn[o.kind].radius*o.scale+.037,c=t.ray.distanceSqToPoint(Rr);if(c>a*a)continue;const l=t.ray.origin.distanceTo(Rr)-Math.sqrt(a*a-c);l<s&&l>0&&(n=o,s=l)}return{item:n,depth:s}}dispose(){this.racks.forEach(t=>t.meshes.forEach(e=>e.dispose())),this.wire.dispose(),this.cord.dispose(),this.socket.geometry.dispose(),this.ring.material.dispose(),this.ring.geometry.dispose()}}const wx={warm:0,rainbow:1,ice:2,rose:3},Sx={steady:0,twinkle:1,chase:2,off:3},Ex={warm:new pt(16755774),rainbow:new pt(16750939),ice:new pt(7133183),rose:new pt(16738690)};function Tx(){return new Fe({uniforms:{uTime:{value:0},uMode:{value:1},uPalette:{value:0},uFront:{value:1},uEnergy:{value:1}},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
      attribute vec3 aPoint;
      attribute vec4 aData;
      varying vec2 p;
      varying vec3 lamp;
      varying float ray;
      uniform float uTime, uMode, uPalette, uFront, uEnergy;
      vec3 festive(float k) {
        if (k<1.) return vec3(1.,.045,.055);
        if (k<2.) return vec3(1.,.57,.11);
        if (k<3.) return vec3(.055,.98,.41);
        if (k<4.) return vec3(.096,.49,1.);
        return vec3(.89,.18,.56);
      }
      void main() {
        p=position.xy*2.;
        float r=aData.x, s=aData.y, rnd=aData.z;
        float front=1.-smoothstep(uFront-.23,uFront+.23,aPoint.y);
        float f=1.;
        if(uMode==1.) f=.84+.19*sin(uTime*(1.4+1.9*rnd)+s*153.)+.07*cos(5.*uTime+s*81.);
        if(uMode==2.) f=.34+.97*pow(max(0.,.5+.5*cos(s*167.-3.5*uTime)),3.);
        float palette=(aData.w>.5 && uPalette==0.)?1.:uPalette;
        vec3 c=mix(vec3(1.,.304,.043),vec3(1.,.531,.154),rnd);
        if (palette==1.) c=festive(mod(floor(s*560.),5.));
        if (palette==2.) c=mix(vec3(.21,.69,1.),vec3(.71,.95,1.),rnd);
        if (palette==3.) c=mix(vec3(1.,.128,.17),vec3(1.,.65,.45),rnd);
        ray=smoothstep(.87,.98,rnd)*pow(max(0.,.5+.5*cos(uTime*1.46+34.*rnd)),3.);
        lamp=c*(f+ray*.36)*front*uEnergy;
        vec4 center=modelViewMatrix*vec4(aPoint,1.);
        center.xy += p*r*7.6;
        center.z += r*.45;
        gl_Position=projectionMatrix*center;
      }
    `,fragmentShader:`
      varying vec2 p;
      varying vec3 lamp;
      varying float ray;
      void main() {
        float d=length(p);
        float width=clamp(fwidth(d)*.68,.016,.135);
        float core=(1.-smoothstep(.119-width,.119+width,d))*4.24;
        float halo=(.462*exp(-5.86*d)+.39*exp(-11.*d))*(1.-smoothstep(.69,1.,d));
        float crosshair=ray*exp(-min(abs(p.x),abs(p.y))*40.)*pow(max(0.,1.-d),2.6);
        gl_FragColor=vec4(lamp*(core+halo+crosshair),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Zh(i){const t=[],e=[],n=cs(218707);for(const{point:o,size:a,path:c,multi:l}of i)t.push(o.x,o.y,o.z),e.push(a,c,n(),l?1:0);const s=new Hn(1,1),r=new cd;return r.setIndex(s.index),r.setAttribute("position",s.attributes.position),r.setAttribute("aPoint",new kr(new Float32Array(t),3)),r.setAttribute("aData",new kr(new Float32Array(e),4)),r.instanceCount=i.length,r}function Ax(){const i=new Fe({uniforms:{energy:{value:1},tint:{value:new pt(16757066)}},transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
      varying vec2 p;
      void main() {
        p=position.xy*2.;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelMatrix[0].xyz)*3.68;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      uniform vec3 tint; uniform float energy;
      varying vec2 p;
      void main(){
        float d=length(p);
        float rays=exp(-abs(p.x)*61.)+exp(-abs(p.y)*69.);
        rays += .45*(exp(-abs(p.x+p.y)*49.)+exp(-abs(p.x-p.y)*49.));
        float glimmer=(.81*exp(-5.5*d)+rays*.38*exp(-3.1*d))*(1.-smoothstep(.78,1.,d));
        gl_FragColor=vec4(tint*glimmer*energy,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new ne(new Hn(1,1),i);return t.position.y=ya,t.frustumCulled=!1,t}function Jh(i,t,e){const n=i.a+e*de+t.angle*Math.PI/180,s=Math.min(.142,bn(i.y,i.a)*.088)*t.scale,r=i.y+s*(Math.cos(e*de*5+.62)-.81)+.035*Math.sin(e*de*2);return vn(n,bn(r,n)+(t.kind==="ribbon"?.154:.19),r)}function Kh(i,t,e,n=!1){const s=new ls,r=Array.from({length:100},(l,h)=>Jh(i,t,h/100)),o=[];if(t.kind==="lights"){s.tube("metal",9986601,r,.015*t.scale,96,5,!0);const l=Math.max(15,Math.round(bn(i.y,i.a)*de/.212));for(let h=0;h<l;h++){const u=Jh(i,t,h/l);o.push({point:u,size:.059*t.scale,path:h/560,multi:!0}),n&&s.bead("metal",[16742170,9106431,15956379,16768616][h%4],u,.078*t.scale)}}else{const l=s.layer("satin"),h=[-1,-.88,-.76,0,.76,.88,1],u=[16768391,16770708,13074723,16761922,14193196,16770978,16768121],f=k();for(let d=0;d<=r.length;d++){const p=d/r.length,_=r[d%r.length],m=i.a+de*p+t.angle*Math.PI/180,g=vn(m,1,.32*Math.cos(p*de*6)).normalize(),v=k(0,1,0).addScaledVector(g,.32*Math.sin(p*de*4));for(let x=0;x<h.length;x++){const y=h[x];if(f.copy(_).addScaledVector(v,.074*y*t.scale).addScaledVector(g,.012*(1-y*y)*t.scale),l.at(f,u[x],g.clone().add(k(0,y*.21,0)).normalize()),x&&d){const M=d*h.length+x;l.quad(M-h.length-1,M-1,M,M-h.length)}}}}const a=s.finish()[0],c=new ne(a.geometry,n?e.ghost:e.materials[a.finish]);return c.name="Hand-wrapped "+t.kind,{model:c,lights:o,points:r}}class Rx{constructor(t,e,n){this.shop=t,this.sites=e,this.root.name="Eight-turn champagne lights";const s=new ls,r=Array.from({length:421},(l,h)=>Dh($o*h/420));s.tube("metal",10512938,r,.011,420,4);const o=s.finish()[0],a=this.coreCord=new ne(o.geometry,t.materials.metal);this.root.add(a);const c=cs(1034874);for(let l=0;l<$o;){const h=Dh(l);this.base.push({point:h,size:(this.base.length%6===0?.054:.041)*(1+c()*.11-.024*l),path:l/$o,multi:!1}),l+=.159/Math.hypot(de*(bn(Xr(l),l*de)+.1),1.1)}n.forEach(l=>this.base.push({point:l,size:.029+c()*.016,path:c(),multi:!1})),this.lightMesh=new ne(Zh(this.base),this.luminous),this.lightMesh.frustumCulled=!1,this.lightMesh.renderOrder=2,this.root.add(this.lightMesh,this.star)}shop;sites;root=new Se;base=[];rings=new Map;luminous=Tx();star=Ax();lightMesh;coreCord;frameGain=1;frameColor="warm";get bounce(){return Ex[this.frameColor]}get gain(){return this.frameGain}preview(t){return Kh(this.sites[t.site],t,this.shop,!0).model}sync(t,e){let n=!1;const s=new Set(this.rings.keys());for(const r of t){if(r.id===e||r.kind!=="ribbon"&&r.kind!=="lights")continue;const o=this.rings.get(r.id),a=[r.kind,r.site,r.angle,r.scale].join(":");if(s.delete(r.id),o&&o.key===a)continue;o&&(o.model.removeFromParent(),o.model.geometry.dispose());const c=Kh(this.sites[r.site],r,this.shop);this.rings.set(r.id,{...c,key:a,p:r}),this.root.add(c.model),n=!0}for(const r of s){const o=this.rings.get(r);this.rings.delete(r),o.model.removeFromParent(),o.model.geometry.dispose(),n=!0}if(n){const r=this.base.concat(...[...this.rings.values()].map(o=>o.lights));this.lightMesh.geometry.dispose(),this.lightMesh.geometry=Zh(r)}}pick(t,e){let n=null;const s=k();for(const{points:r,p:o}of this.rings.values()){const a=(o.kind==="ribbon"?.105:.088)*o.scale;for(let c=0;c<r.length;c++){if(t.distanceSqToSegment(r[c],r[(c+1)%r.length],s)>a*a)continue;const h=s.distanceTo(t.origin);h<e&&(e=h,n=o)}}return n}update(t,e,n,s){const r=t.showTime>=0,o=this.luminous.uniforms;this.frameColor=r?"warm":e,this.frameGain=!r&&n==="off"?0:t.brilliance,this.coreCord.visible=r||n!=="off",this.lightMesh.visible=this.frameGain>0&&t.treeLight>.001,o.uTime.value=t.time,o.uMode.value=r?1:Sx[n],o.uPalette.value=wx[this.frameColor];const a=t.showTime>=3.08;o.uFront.value=a?1.12+8.88*t.treeLight:t.treeLight*10;const c=a?Math.min(1,(t.showTime-3.08)*3.35):1;o.uEnergy.value=this.frameGain*.77*c;const l=.924*t.starLight*t.brilliance*(1+.049*Math.sin(t.time*2.38));this.shop.updateCrown(s?l:0),this.star.visible=!!s&&l>.001,s&&(this.star.material.uniforms.energy.value=l*.86,this.star.material.uniforms.tint.value.setHex(s.kind==="iceStar"?9166847:16756278),this.star.scale.setScalar(s.scale))}}function Cx(){const i=new $l({vertexColors:!0,metalness:.78,roughness:.147,clearcoat:.92,clearcoatRoughness:.1,envMapIntensity:1.64});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eyeToPaint=normalize(vViewPosition);
      vec3 reflection=inverseTransformDirection(reflect(-eyeToPaint,normal),viewMatrix);
      float line=dot(reflection,normalize(vec3(-.38,.69,.61)));
      float goldGlint=pow(max(line,0.),76.);
      float coolGlint=pow(max(dot(reflection,normalize(vec3(.57,.40,.72))),0.),132.);
      outgoingLight += goldGlint*vec3(1.55,1.14,.66) + coolGlint*vec3(.61,.79,1.08);
      outgoingLight += diffuseColor.rgb*.082;
      #include <opaque_fragment>
    `)},i}function Px(){const i=new Pe({vertexColors:!0,roughness:.62,metalness:.14});return i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vWrapPosition;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWrapPosition=position;`),t.fragmentShader=`varying vec3 vWrapPosition;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 p=vec2(vWrapPosition.x-vWrapPosition.z,vWrapPosition.y)*7.0;
        p.x += .5*floor(p.y);
        float filterWidth=max(fwidth(p.x),fwidth(p.y));
        vec2 u=abs(fract(p)-.5);
        float stamp=1.-smoothstep(.095,.16+filterWidth*.36,min(u.x,u.y)*2.3+max(u.x,u.y));
        float diagonal=abs(fract((vWrapPosition.x-vWrapPosition.z+vWrapPosition.y)*7.92)-.5);
        float stripe=1.-smoothstep(.088,.12+filterWidth*.31,diagonal);
        stripe+=.6*(1.-smoothstep(.014,.033+filterWidth*.25,abs(diagonal-.209)));
        bool pale=diffuseColor.b>.22&&diffuseColor.g>.34;
        vec3 foil=pale?vec3(.53,.027,.044):vec3(1.,.64,.16);
        float printMask=pale?stripe*.87:stamp;
        diffuseColor.rgb=mix(diffuseColor.rgb,foil,.85*printMask*(1.-smoothstep(.32,.76,filterWidth)));
      `)},i}const Zi={vertexColors:!0};class Lx{cache=new Map;smallCache=new Map;materials={metal:Cx(),matte:new Pe({...Zi,roughness:.78}),satin:new Pe({...Zi,side:Le,roughness:.33,metalness:.28,envMapIntensity:1.2}),glass:new $l({...Zi,side:Le,transparent:!0,opacity:.28,depthWrite:!1,metalness:.18,roughness:.07,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2.2,specularIntensity:1,ior:1.49}),luminous:new yn({...Zi,side:Le}),ice:new yn({...Zi,side:Le}),confetti:Px()};ghost=new yn({...Zi,transparent:!0,opacity:.53,depthWrite:!1,side:Le});lit=new yn({...Zi,side:Le});constructor(){this.ghost.forceSinglePass=!0,this.materials.glass.forceSinglePass=!0}setReflection(t){for(const e of[this.materials.metal,this.materials.glass])e.envMap=t,e.needsUpdate=!0}parts(t,e=!1){const n=e&&["red","gold","silver","crystal","bow","bell","flake"].includes(t),s=n?this.smallCache:this.cache;let r=s.get(t);return r||(r=fx(t,n),s.set(t,r)),r}model(t,e=!1){const n=new Se;for(const s of this.parts(t)){const r=e?this.ghost:s.finish==="luminous"||s.finish==="ice"?this.lit:this.materials[s.finish];n.add(new ne(s.geometry,r))}return n}thumbnail(t){const e=new Se,n=this.model(t),s=new Vn().setFromObject(n,!0);n.position.copy(s.getCenter(k())).multiplyScalar(-1);const r=s.getSize(k());return e.add(n),e.scale.setScalar(1.8/Math.max(r.x,r.y)),e}reflect(t){const e=.205+.795*t;this.materials.metal.envMapIntensity=1.64*e,this.materials.glass.envMapIntensity=2.2*e}updateCrown(t){this.materials.luminous.color.setScalar(.054+t),this.materials.ice.color.setScalar(.064+t)}dispose(){for(const t of[this.cache,this.smallCache])t.forEach(e=>e.forEach(n=>n.geometry.dispose())),t.clear();Object.values(this.materials).forEach(t=>t.dispose()),this.ghost.dispose(),this.lit.dispose()}}function Dx(){const i=[],t=[];for(let s=0;s<=30;s++){const r=.5+(aa-.5)*s/30;for(let o=0;o<48;o++){const a=o*de/48,c=bn(r,a)+(s===0?-.14:.132);if(i.push(vn(a,c,r)),s){const l=(s-1)*48+o,h=(s-1)*48+(o+1)%48;t.push(l,h,l+48,h,h+48,l+48)}}}const n=new le().setFromPoints(i);return n.setIndex(t),new ne(n,new yn({side:Le}))}const Ix=new U(0,4.7,0),Qh=new fi(new U(0,ya,0),.68),tu={kind:"topper",id:-1,scale:1,site:-1,angle:0};class Ux{root=new Se;spruce=new nx;shop=new Lx;sites=this.spruce.mounts;hanging=new Mx(this.shop,this.sites);garlands=new Rx(this.shop,this.sites,this.spruce.lamps);parcels=mx(this.shop);test=Dx();shade=Fi(this.root,0,0,8.38,8.38,1121592,.78,!1,.038);state=W3(this.sites)??Ih(this.sites);history=[this.state];cursor=0;focus=null;previewID=null;ghost=null;ghostKey="";time=0;eye=new U(0,8.2,28);substitute=!1;constructor(){this.root.name="The village Christmas tree",this.root.add(this.spruce.root,this.parcels,this.garlands.root,this.hanging.root),this.sync()}snapshot(){return{...this.state,items:this.state.items.map(t=>({...t}))}}get color(){return this.state.color}get mode(){return this.state.mode}get selected(){return this.find(this.focus)??null}get canUndo(){return this.cursor>0}get canRedo(){return this.cursor<this.history.length-1}get count(){return this.state.items.length}get hasTopper(){return!!this.crown()}find(t){return t===null?void 0:this.state.items.find(e=>e.id===t)}crown(){return this.state.items.find(t=>qn(t.kind))}sync(){const t=this.substitute&&!this.hasTopper?[...this.state.items,tu]:this.state.items;this.hanging.sync(t),this.hanging.update(this.time,this.eye,this.find(this.focus),this.previewID),this.garlands.sync(t,this.previewID)}change(t,e=!0){this.state=t,this.find(this.focus)||(this.focus=null),this.sync(),!(!e||JSON.stringify(this.history[this.cursor])===JSON.stringify(t))&&(this.history.splice(this.cursor+1),this.history.push(t),this.history.length>81&&this.history.shift(),this.cursor=this.history.length-1,this.save())}restoreAt(t){this.cancelPreview(),this.cursor=t,this.state=this.history[t],this.find(this.focus)||(this.focus=null),this.sync(),this.save()}thumbnail(t){return this.shop.thumbnail(t)}setReflection(t){this.shop.setReflection(t)}select(t){this.focus=this.find(t)?.id??null}hit(t){return t.ray.intersectsSphere(Qh)||t.intersectObject(this.test,!1).length>0||!!this.pick(t)}pick(t){const e=t.intersectObject(this.test,!1)[0],{item:n,depth:s}=this.hanging.pick(t,e?e.distance+.24:t.far);return this.garlands.pick(t.ray,s)??n}snap(t,e,n){const s=n===void 0?void 0:this.find(n),r=t.intersectObject(this.test,!1)[0],o={id:s?.id??0,kind:e,site:-1,scale:s?.scale??1,angle:s?.angle??0};if(qn(e))return r||t.ray.intersectsSphere(Qh)?o:null;if(!r)return null;const a=ks(e),c=[],l=new Set,h=[];for(const _ of this.state.items){if(_.id===n||qn(_.kind)||ks(_.kind)!==a)continue;l.add(_.site);const m=zn(_,this.sites),g=(_.kind==="bow"?.27:Zn[_.kind].radius)*_.scale;a?h.push({y:m.y,span:g}):r.point.distanceToSquared(m)<7.1&&c.push({pos:m,r:g})}let u=1/0,f=-1;const d=new U,p=(e==="bow"?.27:Zn[e].radius)*o.scale;for(let _=0;_<this.sites.length;_++){const m=this.sites[_];if(Math.abs(r.point.y-m.y)>1.37||l.has(_)||(o.site=_,zn(o,this.sites,d),!a&&m.y-Zn[e].drop*o.scale<.86+p)||a&&(d.y<1.18||d.y>8.76||h.some(x=>Math.abs(x.y-d.y)<.67*(x.span+p))))continue;const g=r.point.distanceToSquared(d);if(g>1.94)continue;let v=t.ray.distanceSqToPoint(d)+.11*g;if(!(v>u)){for(const x of c){const y=x.r+p-x.pos.distanceTo(d);if(y>.016){v=1/0;break}y>-.081&&(v+=(y+.081)**2*4)}v<u&&(u=v,f=_)}}return f<0?null:(o.site=f,o)}preview(t,e,n){const s=this.snap(t,e,n);if(!s)return this.cancelPreview(),null;const r=[e,s.site,s.scale,s.angle,n].join("/");if(r!==this.ghostKey){this.clearGhost(),this.ghostKey=r,this.previewID=n??(qn(e)?this.crown()?.id??null:null);const o=ks(e)?this.garlands.preview(s):this.shop.model(e,!0);ks(e)||(o.matrixAutoUpdate=!1,o.matrix.copy(Id(s,this.sites,this.time))),this.ghost=o,o.renderOrder=6,this.root.add(o),this.sync()}return zn(s,this.sites)}clearGhost(){this.ghost&&(this.ghost.removeFromParent(),this.ghost instanceof ne&&this.ghost.geometry.dispose(),this.ghost=null,this.ghostKey="",this.previewID=null)}cancelPreview(){this.ghost&&(this.clearGhost(),this.sync())}place(t,e,n){const s=this.snap(t,e,n);if(!s)return this.cancelPreview(),null;this.clearGhost();const r=this.state.items;if(s.id&&this.find(s.id)?.site===s.site)return this.focus=s.id,this.sync(),zn(s,this.sites);s.id||(s.id=r.reduce((a,c)=>Math.max(a,c.id),0)+1);const o=r.filter(a=>a.id!==s.id&&!(qn(s.kind)&&qn(a.kind)));return o.push(s),this.focus=s.id,this.hanging.bounce(s.id,this.time),this.change({...this.state,items:o,mode:e==="lights"&&this.mode==="off"?"twinkle":this.mode}),zn(s,this.sites)}transform(t,e,n=!0){const s=this.find(this.focus);if(!s||!Number.isFinite(t)||!Number.isFinite(e))return;const r={...s,scale:Ge.clamp(t,.55,1.8),angle:Ge.clamp(e,-180,180)};this.change({...this.state,items:this.state.items.map(o=>o.id===s.id?r:o)},n)}remove(){this.cancelPreview(),this.find(this.focus)&&this.change({...this.state,items:this.state.items.filter(t=>t.id!==this.focus)})}randomize(){this.cancelPreview(),this.focus=null,this.change(Ih(this.sites,!0))}clear(){this.cancelPreview(),this.focus=null,this.change({items:[],mode:"off",color:this.color})}undo(){this.canUndo&&this.restoreAt(this.cursor-1)}redo(){this.canRedo&&this.restoreAt(this.cursor+1)}setLights(t,e){this.change({...this.state,color:t,mode:e})}save(){try{return localStorage.setItem(Ad,JSON.stringify(this.state)),!0}catch{return!1}}update(t){this.time=t.time,this.eye.copy(t.eye);const e=this.crown();this.shop.reflect(t.brilliance*(.71*t.townLight+.29*t.treeLight));const n=!e&&t.showTime>=0;n!==this.substitute&&(this.substitute=n,this.sync()),this.garlands.update(t,this.color,this.mode,n?tu:e?.id===this.previewID?void 0:e),this.spruce.update(t,this.garlands.bounce,this.garlands.gain),this.hanging.lod(t.quality,t.eye.distanceTo(Ix)),this.hanging.update(t.time,t.eye,t.showTime>=0?void 0:this.find(this.focus),this.previewID)}dispose(){this.cancelPreview(),this.test.geometry.dispose(),this.test.material.dispose(),this.hanging.dispose(),this.spruce.disposeLevels(),this.shop.dispose();const t=[this.spruce.root,this.parcels,this.garlands.root];for(const e of t)e.traverse(n=>{n instanceof ne&&(n.geometry.dispose(),e===this.spruce.root&&n.material.map?.dispose(),Object.values(this.shop.materials).includes(n.material)||n.material.dispose())});this.shade.material.dispose(),this.root.removeFromParent()}}function Ud(i){const t=i.onBeforeCompile,e=i.customProgramCacheKey();i.customProgramCacheKey=()=>e+"-courtyard",i.onBeforeCompile=(n,s)=>{t.call(i,n,s),n.vertexShader=`
      attribute vec3 site;
      varying float estate;
    `+n.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      estate=1.;
      float lensNear=projectionMatrix[3][2]/(projectionMatrix[2][2]-1.);
      if(lensNear>.16 && site.z>.01){
        // Site positions and the footprint radius are stored in centimetres.
        vec3 bounds=site*.01;
        vec4 centre=viewMatrix*vec4(bounds.x,bounds.z,bounds.y,1.);
        estate=smoothstep(bounds.z*.83,bounds.z*1.25,-centre.z-lensNear);
        if(estate<.001)gl_Position=vec4(3.,3.,3.,1.);
      }
    `),n.fragmentShader=`varying float estate;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if(estate<.999 && estate<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)}}function Nx(){const t=new Uint8Array(65536);let e=117;for(let s=0;s<t.length;s++)e=e*16807%2147483647,t[s]=s%4===3?255:e%256;const n=new ki(t,128,128);return n.magFilter=je,n.minFilter=$n,n.wrapS=n.wrapT=rs,n.generateMipmaps=n.needsUpdate=!0,n}function Fx(i){const t=new Pe({vertexColors:!0,roughness:.31,metalness:.28,envMapIntensity:.782}),e=Nx();return t.addEventListener("dispose",()=>e.dispose()),t.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{surfaceNoise:{value:e}}),n.vertexShader=`
      varying vec3 pond;
    `+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      pond=(modelMatrix*vec4(position,1.)).xyz;
    `),n.fragmentShader=`
      varying vec3 pond;
      uniform sampler2D surfaceNoise;
      uniform float vNight;
      uniform float vStrength;
      uniform float vWheel;
    `+n.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 area=(pond.xz-vec2(7.2,2.))/vec2(3.2,2.17);
      vec3 coarse=texture2D(surfaceNoise,pond.xz*.017).rgb-.5;
      vec3 fine=texture2D(surfaceNoise,pond.xz*.21).rgb-.5;
      vec2 grain=texture2D(surfaceNoise,pond.xz*vec2(.036,.154)).rg-.5;
      float crystals=smoothstep(.65,1.06,length(area)+coarse.g*.16+.086*fine.x);
      diffuseColor.rgb*=.79+.19*coarse.r+.091*fine.b;
      diffuseColor.rgb+=vec3(.33,.39,.51)*crystals;
    `).replace("#include <opaque_fragment>",`
      vec3 waterN=normalize(vec3(.021*grain.x+.014*coarse.z,1.,.033*grain.y+.027*fine.y));
      vec3 mirrorRay=normalize(reflect(pond-cameraPosition,waterN));
      float spark=0.;
      if (abs(mirrorRay.z)>.015) {
        float walk=(.662-pond.z)/mirrorRay.z;
        if(walk>0. && walk<9.) {
          vec3 lit=pond+mirrorRay*walk;
          float x=lit.x-7.2;
          float section=fract((x+2.711)/.90367);
          float arch=.637+.438*(1.-x*x*.136)-.193*sin(section*3.14159);
          float dy=lit.y-arch;
          float width=.164+.059*walk;
          float beads=.624-.374*cos(section*31.416);
          float mask=1.-smoothstep(2.54,2.795,abs(x));
          spark+=.38*exp(-dy*dy/(width*width))*beads*mask*vNight;
          float rail=1.-smoothstep(.22,.44,abs(dy+.355));
          outgoingLight*=1.-.28*mask*rail;
        }
      }
      vec3 axle=vec3(9.3,5.25,-5.7);
      vec3 axis=vec3(-.267,0.,.964);
      float facing=dot(mirrorRay,axis);
      if(facing<-.05) {
        float beyond=dot(axle-pond,axis)/facing;
        vec3 tangent=pond+mirrorRay*beyond-axle;
        float radius=length(tangent);
        float rim=exp(-pow(abs(radius-4.25)*2.43,2.))+.62*exp(-pow(abs(radius-3.83)*2.87,2.));
        spark+=rim*.118*vWheel;
      }
      outgoingLight+=vec3(1.,.47,.116)*spark*(.89+.74*fine.g)*(1.-crystals)*vStrength;
      outgoingLight+=vec3(.016,.042,.073)*crystals*(.5+.5*vNight);
      #include <opaque_fragment>
    `)},t}const Ox={coffee:["CAFÉ  NOËL","#633328","#ffda88"],gifts:["GAVER","#244138","#ffdc91"],ginger:["BAGERI","#83352d","#ffebc5"],lodge:["FJORD","#2c4454","#ffd999"],cocoa:["HOT  COCOA","#8d2f32","#ffedc7"],treats:["PEPPERKAKE","#5e3425","#ffdf9b"],garlands:["JULEBOD","#24473c","#ffedba"],north:["NORTH  POLE","#8b2530","#fff1c9"],station:["STATION","#315040","#ffe6a4"],lake:["SKØYTER","#704132","#ffdf96"],mail:["POST","#ac2330","#ffe197"],menu:["KAKAO    •    5 kr","#183529","#fbe6c8"]};function kx(i){if(typeof document>"u")return new ki(new Uint8Array([255,255,255,255]),1,1);const t=document.createElement("canvas");t.height=t.width=1024;const e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle";function n(a,c,l,h,u){i.set(a,[(c+1)/1024,1-(l+u-1)/1024,(h-2)/1024,(u-2)/1024])}n("clock",0,0,512,512),e.save(),e.translate(256,256);const s=e.createRadialGradient(0,0,26,0,0,248);s.addColorStop(0,"#ffefbb"),s.addColorStop(.72,"#ffdb92"),s.addColorStop(1,"#d2934d"),e.fillStyle=s,e.beginPath(),e.arc(0,0,246,0,Math.PI*2),e.fill(),e.strokeStyle="#56301f";for(const a of[17,104,109,121,193,224,230,240])e.lineWidth=a===224?5:2,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();e.fillStyle="#432128",e.font="bold 55px Georgia, serif";for(let a=0;a<60;a++){e.rotate(Math.PI/30);const c=a%5===4;e.fillRect(c?-3:-1,-222,c?6:2,c?24:16),c&&(e.fillText(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][Math.floor(a/5)],0,-155),e.strokeStyle="#ab6b32",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-25),e.lineTo(-9,-48),e.lineTo(0,-88),e.lineTo(9,-48),e.closePath(),e.stroke())}e.restore();let r=0;for(const[a,[c,l,h]]of Object.entries(Ox)){const u=r<8?512:0,f=r<8?r*128:(r-4)*128;n(a,u,f,512,128),e.fillStyle=l,e.fillRect(u,f,512,128),e.strokeStyle=h,e.lineWidth=3,e.strokeRect(u+10,f+10,492,108),e.lineWidth=1,e.strokeRect(u+15,f+15,482,98);const d=Math.min(76,Math.round(625/c.length));e.font="600 "+d+"px Georgia, serif",e.fillStyle=h,e.fillText(c,u+256,f+66,420);for(const p of[-1,1])e.save(),e.translate(u+256+p*224,f+64),e.rotate(Math.PI/4),e.fillRect(-5,-5,10,10),e.restore();r++}const o=new $r(t);return o.name="Painted signs & clock",o.colorSpace=Ne,o.anisotropy=4,o}function zx(){const e=new Uint8Array(131072);let n=2406;const s=()=>(n=n*16807%2147483647,n/2147483647);for(let o=0;o<128;o++){const a=s()*15;for(let c=0;c<256;c++){const l=c/256*Math.PI*2,h=o/128*Math.PI*2,u=Math.sin(h*15+Math.sin(h*3+.4*Math.sin(l))*1.3+Math.sin(l+Math.sin(h))),f=Math.cos(h*39+Math.sin(l*2+h)*1.9),d=Math.cos(8*Math.hypot((c-119)*.017,(o-37)*.085))*Math.exp(-Math.hypot((c-119)*.018,(o-37)*.094)),p=Math.max(0,Math.min(255,200+15*u+13*f+a+s()*14+37*d)),_=(o*256+c)*4;e[_]=e[_+1]=e[_+2]=p,e[_+3]=255}}const r=new ki(e,256,128);return r.wrapS=r.wrapT=rs,r.generateMipmaps=!0,r.magFilter=je,r.minFilter=$n,r.needsUpdate=!0,r}class Bx{materials;rects=new Map;uniforms={vClock:{value:0},vNight:{value:1},vStrength:{value:1},vWheel:{value:1}};paint;constructor(){const t=kx(this.rects),e=zx();this.paint=new Pe({map:t,emissiveMap:t,emissive:new pt(.77,.54,.28),roughness:.62,alphaTest:.38});const n=s=>{const r=s!=="illuminated",o=new yn({vertexColors:!0,transparent:r,depthWrite:!r,fog:!r,...s==="spill"?{blending:Jn}:{}});return o.customProgramCacheKey=()=>"village:"+s,o.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms),a.vertexShader=`
          attribute vec2 village;
          varying vec2 vPane;
          varying vec2 vSignal;
        `+a.vertexShader.replace("#include <uv_vertex>",`
          #include <uv_vertex>
          vPane=uv;
          vSignal=village;
        `);const c=s==="illuminated"?`
          // Window panels have a deeper amber shade under the lintel,
          // fine fabric pleats, and a pair of breathing curtains.
          if (vSignal.y>.5) {
            vec2 q=vPane;
            float edge=abs(q.x-.5)*2.;
            float valance=.71+.13*sin(3.6*q.y+.22*sin(vClock*.73+10.*vSignal.x))+.036*sin(11.*q.y);
            float drape=smoothstep(valance-.03,valance+.02,edge);
            vec3 linen=vec3(.44,.21,.16)*(.74+.26*cos(q.x*58.+q.y*4.));
            vec3 amber=mix(vec3(1.22,1.08,.96),vec3(.53,.27,.14),q.y*q.y);
            amber*=1.-.4*smoothstep(.83,1.,edge);
            if (vSignal.y<1.5) amber*=mix(vec3(1.),linen,drape);
            float candle=1.-smoothstep(0.,.22,length((q-vec2(.55,.22))*vec2(1.,.79)));
            diffuseColor.rgb*=amber+vec3(.48,.31,.12)*candle;
          }
          diffuseColor.rgb *= mix(.035,1.,windowOn);
        `:`
          vec2 q=(vPane-.5)*2.;
          float d=dot(q,q);
          float shade=pow(max(0.,1.-d),2.8);
          ${s==="shadow"?"diffuseColor.a*=shade*vSignal.y;":"diffuseColor.a*=shade*windowOn;"}
        `;a.fragmentShader=`
          uniform float vClock;
          uniform float vNight;
          uniform float vStrength;
          varying vec2 vPane;
          varying vec2 vSignal;
        `+a.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float windowOn=smoothstep(vSignal.x*.84,vSignal.x*.84+.16,vNight)*vStrength;
          windowOn*=1.+.038*sin(vClock*1.25+vSignal.x*35.)+.013*sin(vClock*3.8+vSignal.x*14.);
          ${c}
        `)},o};this.materials={timber:new Pe({vertexColors:!0,map:e,bumpMap:e,bumpScale:.024,roughness:.77}),enamel:new Pe({vertexColors:!0,roughness:.46,metalness:.23}),cloth:new Pe({vertexColors:!0,roughness:.89}),snow:new Pe({vertexColors:!0,roughness:.78}),brass:new Pe({vertexColors:!0,metalness:.78,roughness:.28}),ice:new Pe({vertexColors:!0,roughness:.26,metalness:.31}),floe:Fx(this.uniforms),paint:this.paint,illuminated:n("illuminated"),shadow:n("shadow"),spill:n("spill")}}rect(t){return this.rects.get(t)??[0,0,1,1]}update(t){this.uniforms.vClock.value=t.time,this.uniforms.vNight.value=t.townLight,this.uniforms.vWheel.value=t.wheelLight,this.uniforms.vStrength.value=t.brilliance,this.paint.emissiveIntensity=.08+t.townLight*t.brilliance}}function Nd(i){const t=new Hl;t.moveTo(-.38,-.153),t.lineTo(.38,-.153),t.lineTo(.35,.721),t.lineTo(.767,.814),t.lineTo(0,1),t.lineTo(-.767,.814),t.lineTo(-.35,.721),t.closePath();const e=new pa(t,{depth:.008,bevelEnabled:!1}),n=new Cn(e,new Pe({metalness:.17,roughness:.442}),i.length*3),s=new Ct,r=new Ct,o=new Ct,a=[43200,3600,60],c=[.703,.871,.932],l=[.093,.066,.023];for(let f=0;f<i.length*3;f++)n.setColorAt(f,new pt(f%3===2?10887212:2365469));let h=-1;const u=f=>{const d=36507+Math.floor(f);if(h!==d){h=d;for(let p=0;p<i.length;p++){const{frame:_,r:m}=i[p];for(let g=0;g<3;g++)s.makeRotationZ(-Math.PI*2*(d%a[g])/a[g]),s.setPosition(0,0,g*.013),o.makeScale(l[g],c[g]*m,1),r.copy(_).multiply(s).multiply(o),n.setMatrixAt(p*3+g,r)}n.instanceMatrix.needsUpdate=!0}};return u(0),{needles:n,tick:u}}class Vx{touched={snowman:-20,deer:-20,clock:-20};positions=[];seeds=[];dials=[];clock={value:0};size={value:768};animate=[];seed=51883;hash(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}dial(t,e){this.dials.push({frame:t,r:e})}clockwork(t){const{needles:e,tick:n}=Nd(this.dials),s=e.geometry;s.setAttribute("site",new Gt(Array.from({length:s.getAttribute("position").count},()=>[-945,-435,246]).flat(),3)),Ud(e.material),e.name="Clockwork • four synchronized dials",this.animate.push(r=>n(r.time)),t.add(e)}plume(t,e){const n=e==="chimney"?25:e==="cocoa"?12:14,s=this.hash();for(let r=0;r<n;r++)this.positions.push(t.x,t.y,t.z),this.seeds.push(e==="chimney"?0:e==="cocoa"?1:2,r/n,this.hash(),s)}attach(t){this.clockwork(t);const e=new le;e.setAttribute("position",new Gt(this.positions,3)),e.setAttribute("seed",new Gt(this.seeds,4));const n=new Fe({uniforms:{tick:this.clock,pixels:this.size},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 seed;
        uniform float tick;
        uniform float pixels;
        varying vec4 vapor;
        void main() {
          float beverage=step(.5,seed.x);
          float t=fract(tick*mix(.189,.54,beverage)+seed.y+seed.w);
          float phi=6.283*(seed.z+.48*t);
          float sway=sin(phi+.6*tick);
          vec3 p=position;
          p.x+=mix(.09,.016,beverage)*sway
            +mix(1.01,.14,beverage)*t*t*(.84+.27*sin(tick*.73+seed.w));
          p.y+=mix(2.8,.49,beverage)*t;
          p.z+=mix(.17,.039,beverage)*cos(phi)*t;
          float width=mix(.33+1.0*t,.076+.16*t,beverage)*(.8+.38*seed.z);
          float opacity=pow(1.-t,1.59)*smoothstep(0.,.105,t)*mix(.147,.23,beverage);
          if (seed.x>1.5) {
            float start=fract(tick*.063+seed.w);
            float s=(start-.009*seed.y)*11.;
            p=position;
            p.y-=5.3*s*s;
            p.x+=(seed.z-.5)*.41+.27*s;
            p.z+=.18*s;
            width=.024+.064*seed.y;
            opacity=step(.0,s)*step(0.,p.y)*(1.-smoothstep(.72,1.,s))*.62;
          }
          vapor=vec4(opacity,phi,seed.z,seed.x);
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(.5*pixels*projectionMatrix[1][1]*width/max(1.,-eye.z),1.,235.);
        }`,fragmentShader:`
        varying vec4 vapor;
        void main() {
          vec2 p=2.*gl_PointCoord-1.;
          float x=cos(vapor.y)*p.x-sin(vapor.y)*p.y;
          float y=cos(vapor.y)*p.y+sin(vapor.y)*p.x;
          float d=length(p)+.061*sin(9.*x+sin(6.*y))+.053*cos(9.*y+sin(8.*x));
          float a=(1.-smoothstep(.13,.97,d))*vapor.x;
          if (a<.002) discard;
          vec3 color=mix(vec3(.326,.395,.516),vec3(.91,.931,1.),step(1.5,vapor.w));
          gl_FragColor=vec4(color,a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),s=new us(e,n),r=new at;s.name="Chimneys • steam • falling eave snow",s.renderOrder=3,s.frustumCulled=!1,s.onBeforeRender=o=>{this.size.value=o.getRenderTarget()?.height??o.getDrawingBufferSize(r).height},t.add(s)}update(t){this.clock.value=t.time;for(const e of this.animate)e(t)}}function xn(i,t,e,n,s,r,o,a=1){i.box("timber",A.blackwood,t,e,n+.014,s+.16,r+.16,.09),i.box("timber",o,t,e,n+.047,s+.083,r+.083,.084),i.glass(t,e,n+.092,s,r,i.pick([16756817,16761195,16755787]),i.rand(1.63,2.69),a?1:2);const c=s>.84?3:2;for(let l=1;l<c;l++)i.box("timber",A.wood,t-s*.5+l*s/c,e,n+.102,.034,r,.034);for(const l of r>.91?[-.167,.167]:[.089])i.box("timber",A.wood,t,e+l*r,n+.102,s,.034,.034);if(i.box("timber",A.wood,t,e-r*.5-.064,n+.076,s+.232,.077,.177),a&&(i.snow(t,e-r*.5-.013,n+.127,s+.28,.072,.156,0),a>=2))for(const l of[-1,1]){const h=t+l*(s*.5+.165);i.box("timber",A.holly,h,e,n+.052,.197,r+.128,.051);for(const u of[-1,1])i.box("brass",A.oldBrass,h,e+u*r*.34,n+.089,.21,.038,.027)}}function yl(i,t,e,n,s,r=!1){const o=r?.855:.725;i.box("timber",A.blackwood,t,n*.5,e+.061,o+.19,n+.125,.145),i.box("timber",s,t,n*.5,e+.094,o+.127,n+.065,.097),i.box("timber",A.holly,t,n*.5,e+.117,o,n,.084),i.glass(t,n*.685,e+.164,o*.705,n*.431,16757588,1.82);for(const a of[-.25,.25])i.box("timber",A.spruce,t+a*o,n*.269,e+.166,o*.412,n*.29,.043),i.box("timber",A.holly,t+a*o,n*.269,e+.19,o*.317,n*.251,.021);i.box("timber",A.wood,t,n*.685,e+.173,.036,n*.431,.031),i.box("timber",A.wood,t,n*.685,e+.173,o*.715,.037,.031),i.ball("brass",A.brass,t+o*.368,n*.462,e+.251,.049),i.box("timber",A.wood,t,.067,e+.246,o+.311,.134,.516),i.snow(t,.138,e+.434,o+.39,.092,.256,0),Pi(i,t,n*.663,e+.231,.228)}function Fd(i,t,e,n,s,r,o){for(const c of[-1,1])i.block(0,n,e*.5*c,c<0?kt:0,()=>{const l=Math.ceil(s/.2);for(let h=0;h<l;h++){const u=s/l;i.box("timber",r,0,u*(h+.5),-.048,t*(1-h/l),u-.006,.09)}i.box("timber",A.blackwood,0,.028,.025,t+.062,.122,.098),i.box("timber",A.wood,0,s*.464,.025,.096,s*.967,.088);for(const h of[-1,1])i.beam("timber",A.wood,[h*.44*t,0,.021],[0,s*.729,.021],.082,.093);if(o==="round"){const h=Math.min(.409,s*.205);i.column("timber",A.blackwood,0,s*.373,.074,h*1.19,.141,h*1.19,24,kt/2),i.column("illuminated",A.glow,0,s*.373,.144,h,.054,h,24,kt/2),i.ring("brass",A.brass,0,s*.373,.178,h,.032,0,22);for(const u of[0,kt*.5])i.box("timber",A.wood,0,s*.373,.195,h*1.95,.038,.04,u)}else if(o==="porch"||o==="chapel"){const h=s*.091,u=s*.321,f=o==="porch"?2:3;for(let d=0;d<f;d++){const p=(d-(f-1)*.5)*h*2.424,_=d===1&&f===3?.207:0;xn(i,p,u+_,.072,h*1.561,h*2.676,A.ivory,0),i.column("illuminated",A.glow,p,u+h*1.333+_,.161,h*.799,.027,h*.795,16,kt*.5,0,1.98),i.ring("timber",A.ivory,p,u+h*1.313+_,.183,h*.881,.033,0,12,0,kt)}if(o==="porch"){Hx(i,0,u-h*1.481,.229,t*.54);for(const d of[-1,1])i.beam("timber",A.ivory,[d*.41*t,.14,.137],[0,s*.813,.137],.067,.068)}else as(i,0,s*.711,.217,.13,!1)}else{xn(i,0,s*.341,.079,Math.min(.587,s*.408),s*.362,A.honey,0);for(const h of[-1,1]){const u=h*.261*t;i.box("timber",A.honey,u,s*.222,.103,.068,s*.437,.039)}}});const a=Rn([[-.5,0,0],[.5,0,0],[0,1,0]],[0,1,2]);i.put("timber",A.blackwood,a,0,n,e*.5-.118,t,s,1),i.put("timber",A.blackwood,a,0,n,-e*.5+.118,-t,s,1),a.dispose()}function Cr(i,t,e,n,s){i.box("timber",A.cedar,t,e,n,s,.133,.238),i.box("timber",A.honey,t,e+.046,n+.051,s+.063,.052,.202);const r=Math.max(5,Math.ceil(s/.105));for(let o=0;o<r;o++){const a=t+s*((o+.5)/r-.5),c=e+i.rand(.108,.17);i.ball("cloth",o%2?A.holly:A.spruce,a,c,n+.015,.106,.082,.142,0,i.rand(-.48,.48)),o%3===1&&i.ball("enamel",A.ruby,a,c+.016,n+.136,.043,.043,.041,0),o%4===2&&i.ball("snow",A.snow,a,c+.063,n+.036,.151,.064,.103,1)}}function Hx(i,t,e,n,s){i.block(t,e,n,0,()=>{i.box("timber",A.blackwood,0,-.093,.174,s+.096,.109,.563);for(const r of[-1,1])i.beam("timber",A.wood,[r*s*.409,-.427,-.023],[r*s*.409,-.076,.403],.082,.085),i.box("timber",A.honey,r*s*.469,.166,.379,.092,.519,.094),i.box("timber",A.oak,r*s*.469,.379,.172,.082,.081,.473);for(let r=0;r<8;r++)i.box("timber",A.honey,(r-3.5)*s*.103,.151,.382,.054,.399,.059);i.box("timber",A.cedar,0,.377,.386,s,.079,.103),i.snow(0,.439,.373,s+.037,.083,.136,0),an(i,0,.396,.477,s-.043,.182,10),Pi(i,0,.194,.489,.168)})}function Od(i,t,e){const{w:n,d:s,h:r,rise:o,roof:a,ginger:c,rear:l}=e,h=n*.5+.238,u=r+o,f=Math.atan2(o,n*.5),d=h*Math.tan(f),p=h/Math.cos(f),_=l?.168:.237;for(const m of[-1,1]){i.stage(m*h*.5,u-d*.5,0,-m*f,()=>{i.box("timber",a,0,0,0,p+.062,.192,s+.495);for(const x of[-1,1])if(i.box("timber",A.blackwood,0,-.074,x*(s*.5+.239),p+.128,.242,.131),i.box("timber",c?A.ivory:e.beam,0,-.036,x*(s*.5+.274),p+.12,.155,.124),i.box("timber",c?A.ruby:A.honey,0,-.022,x*(s*.5+.345),p+.156,.037,.031),x>0||!l){const y=Math.ceil(p/.226);for(let M=0;M<y;M++){const b=((M+.5)/y-.5)*p;i.light(b,-.088,x*(s*.5+.361),.038,c&&M%3===0?16737602:A.sun,3.72),c&&x>0&&i.ball("cloth",A.cream,b,-.145,s*.5+.327,p/y*.567,.114,.074,1)}}i.snow(0,.104+_*.38,0,p+.192,_*1.3,s+.729,l?1:2)});const g=m*h,v=u-d;for(let x=0;x<=4;x++){const y=(x/4-.5)*(s-.105);i.box("timber",A.wood,g-m*.128,v-.125,y,.355,.146,.108)}for(let x=0;x<(l?4:16);x++){const y=i.rand(-s*.5-.2,s*.5+.2),M=i.rand(.11,.427);i.column("ice",A.ice,g+m*.053,v-M*.5-.072,y,.0028,M,i.rand(.021,.047),6)}l||t.plume(i.world(g+m*.143,v+.094,s*.5*.82),"drift")}i.snow(0,u+.206,0,.523,.263,s+.69,1),e.dormer&&Gx(i,e.dormer,n,s,r,o,a,e.wall)}function Gx(i,t,e,n,s,r,o,a){const c=s+r*.376,l=Math.min(1.06,n*.39);i.block(t*e*.349,c,-.187*n,t*kt/2,()=>{i.box("timber",a,0,.313,-.21,l,.689,.72),xn(i,0,.352,.15,l*.535,.438,A.ivory,0);for(const u of[-1,1])i.stage(u*l*.287,.808,-.165,-u*.612,()=>{i.box("timber",o,0,0,0,l*.778,.123,1.064),i.snow(0,.091,0,l*.84,.147,1.125,0)});const h=Rn([[-l*.5,.633,.149],[l*.5,.633,.149],[0,1.03,.149]],[0,1,2]);i.put("timber",a,h,0,0,0),h.dispose()})}function Wx(i,t,e){const n=-e.w*.301,s=e.d*.213,r=e.h+e.rise-.126,o=e.rise*.628;i.box("timber",8666419,n,r-o*.5,s,.402,o,.402);for(let a=0;a<Math.floor(o/.146);a++){const c=r-a*.146;i.box("cloth",11372141,n,c,s,.412,.015,.412),i.box("cloth",10187101,n+(a%2?-.068:.095),c-.073,s+.201,.015,.146,.009)}i.box("timber",A.wood,n,r-.079,s,.532,.164,.532),i.snow(n,r+.023,s,.584,.135,.57,1),i.column("enamel",A.coal,n,r+.091,s,.133,.154,.132,12),t.plume(i.world(n,r+.129,s),"chimney")}function Xx(i,t,e,n,s){const o=t/11;i.block(0,e,n+.343,0,()=>{for(let a=0;a<11;a++){const c=a%2===0?s?A.ruby:A.holly:A.ivory,l=(a+.5-11*.5)*o;i.box("cloth",c,l,0,0,o+.001,.053,.761),i.box("cloth",c,l,-.066,.36,o,.177,.044),i.ball("cloth",c,l,-.149,.365,o*.497,.069,.028,1)}i.snow(0,.064,-.189,t+.084,.11,.479,1)},.272);for(const a of[-1,1]){const c=a*(t*.5-.101);i.beam("brass",A.oldBrass,[c,e-.525,n+.035],[c,e-.174,n+.691],.021,.021,6)}}function qx(i,t,e){const{x:n,z:s,yaw:r,w:o,d:a,h:c,rise:l,wall:h,beam:u,shop:f,rear:d,ginger:p}=e;i.block(n,0,s,r,()=>{i.phase=i.rand(.047,.99),i.stamp(0,0,o*2.07,a*1.91,.72),i.box("cloth",6706264,0,.124,0,o+.181,.379,a+.181),i.box("timber",A.blackwood,0,c*.5,0,o-.021,c,a-.024);const _=Math.ceil(c/.203);for(let m=0;m<_;m++)i.box("timber",h,0,c/_*(m+.5),0,o+(m%2?.015:0),c/_-.008,a+(m%2?0:.015));for(const m of[-1,1])for(const g of[-1,1]){if(i.box("timber",u,o*.493*m,c*.5,a*.493*g,.156,c+.047,.156),p)for(let v=0;v<10;v++)i.box("enamel",v%2?A.cream:A.ruby,o*.498*m,(v+.5)*c/10,a*.498*g,.17,c/10,.17);i.ball("snow",A.snowBlue,o*.501*m,.034,a*.493*g,.501,.121,.315)}for(const m of[-1,1])i.block(m*o*.5,0,0,m*kt/2,()=>{const g=a>2.3?2:1;for(let v=0;v<g;v++){const x=(v+.5-g*.5)*a*.442;xn(i,x,1.372,0,.619,.814,u,d?0:1),i.pool(x,.417,1.49,1.88,.249),c>3.24?xn(i,x,c-.774,0,.497,.538,A.ivory,0):!d&&(m===1||f==="gifts")&&Cr(i,x,.848,.147,.727)}if(c>3.24){i.box("timber",A.cream,0,2.316,.052,a,.073,.072),i.box("timber",A.cream,0,2.909,.048,.096,1.253,.071);for(const v of[-1,1])i.beam("timber",A.cream,[0,2.371,.063],[v*.096*a,3.397,.063],.056,.056)}d||(i.box("timber",A.wood,0,c-.293,.048,a,.109,.068),an(i,0,c-.314,.116,a,.212,12,m===1&&f!=="coffee"),m===-1&&e.shape!=="cross"&&Pi(i,0,c-.534,.173,.216))}),i.block(0,0,m*a*.5,m===1?0:kt,()=>{if(f&&m>0){const g=Math.min(.765,(o-1.397)*.415);for(const v of[-1,1])xn(i,v*o*.311,1.242,0,g,1.01,p?A.cream:u,e.shutters?2:1),i.pool(o*.31*v,.632,2.254,2.081,.324),p||Cr(i,v*o*.311,.632,.167,g+.172);if(yl(i,0,0,1.861,u),na(i,0,Math.min(c-.198,2.496),.219,1.468,.346,f,!1),e.porch&&Xx(i,o-.272,2.119,0,f!=="lodge"),e.porch||an(i,0,2.174,.196,o-.193,.128,15),f==="coffee"||f==="gifts")for(const v of[-1,1])Pi(i,v*o*.374,2.452,.187,.216);if(p)for(const v of[-1,1])i.ball("enamel",A.ruby,v*o*.373,2.428,.152,.153,.153,.117,1),i.ball("enamel",A.cream,v*o*.373,2.428,.232,.104,.104,.058,1);i.pool(0,.943,3.16,2.761,.371)}else{const g=(m<0||d)&&o>2.67,v=g?o*.308:o*.243,x=g?o*.181:o*.209;for(const y of[-1,1])xn(i,y*v,1.273,0,x,.834,u,d?0:1);if(i.pool(0,.743,3.21,2.49,.341),m>0&&!d&&Pi(i,0,1.514,.128,.31),(m<0||d)&&(o>2.67?yl(i,0,0,1.879,A.oak):Pi(i,0,1.443,.128,.248),!d||m===1)){for(const y of[-1,1])Cr(i,y*v,.768,.152,x+.129);an(i,0,2.179,.161,o-.069,.123,15,!1)}if(c>3.23&&e.shape!=="cross"){i.box("timber",A.honey,0,2.468,.085,o,.123,.096);for(const y of[-1,1])xn(i,y*o*.217,2.874,.076,.526,.492,A.ivory,0),i.beam("timber",A.honey,[y*o*.459,2.442,.086],[y*o*.321,3.416,.086],.084,.061)}}if(!d&&m>0)for(const g of[-1,1]){const v=g*(o*.5-.193);i.box("timber",u,v,2.09,.073,.098,1.141,.114)}});e.shape==="cross"?Zx(i,t,e):e.shape==="hip"?Jx(i,e):(Fd(i,o,a,c,l,h,e.shape),Od(i,t,e)),e.chimney&&Wx(i,t,e),(p||e.shape==="porch")&&as(i,0,c+l*.764,a*.5+.259,.143,!1)})}function $x(i,t,e,n,s,r){i.column("timber",A.blackwood,e,n,s,r*1.205,.172,r*1.196,36,kt*.5),i.column("enamel",A.rail,e,n,s+.081,r*1.14,.092,r*1.088,36,kt*.5),i.ring("brass",A.brass,e,n,s+.128,r*1.028,r*.069,0,36),i.sign(e,n,s+.151,r*2.123,r*2.123,"clock"),i.block(e,n,s+.174,0,()=>t.dial(i.pose(),r)),i.ball("brass",A.brass,e,n,s+.213,.077,.077,.048);for(let o=0;o<12;o++){const a=e+1.154*r*Math.sin(o*kt/6),c=n+1.154*r*Math.cos(o*kt/6);i.light(a,c,s+.111,.024,A.sun,2.45)}}function Yx(i,t){i.block(-9.45,0,-4.35,.246,()=>{i.phase=.088,i.stamp(0,0,4.97,4.97,.84),i.box("timber",A.wood,0,3.255,0,2.138,6.604,2.138);for(const[n,s,r,o]of[[.29,2.322,.581,A.slate],[2.835,2.331,.259,A.blackwood],[4.812,2.319,.226,A.wood],[6.806,2.411,.199,A.blackwood]])i.box("timber",o,0,n,0,s,r,s),i.box("brass",A.oldBrass,0,n+.46*r,0,s+.054,.041,s+.054),i.snow(0,n+.715*r,0,s+.142,.139,s+.142,1);for(let n=0;n<4;n++)i.block(0,0,0,n*kt*.5,()=>{i.box("timber",10770234,0,3.511,1.069,1.859,6.172,.073);for(const s of[-1,1])i.box("timber",A.blackwood,s*.988,3.39,1.07,.147,6.611,.173),i.box("timber",A.ivory,s*.94,5.852,1.153,.082,1.912,.073),i.beam("timber",A.cream,[s*.925,4.945,1.165],[s*.524,5.327,1.165],.091,.075),i.beam("timber",A.cream,[s*.925,6.732,1.165],[s*.551,6.327,1.165],.091,.075),xn(i,s*.476,3.872,1.105,.519,.945,A.honey,0),i.ring("timber",A.ivory,s*.476,4.338,1.196,.283,.044,0,16,0,kt),i.column("illuminated",16761187,s*.476,4.338,1.123,.255,.071,.255,18,kt*.5);$x(i,t,0,5.816,1.127,.697),n===0?yl(i,0,1.092,2.181,A.ivory,!0):xn(i,0,1.476,1.101,.902,1.182,A.honey,0),an(i,0,4.899,1.27,2.21,.168,12,!1),an(i,0,6.861,1.293,2.46,.141,14,!1),i.pool(0,1.919,2.745,2.604,.335)});const e=[[6.913,1.387,2644059],[7.137,1.137,2974563],[7.419,.691,3567983],[8.014,.395,3436918],[9.031,.078,3106152]];for(let n=1;n<e.length;n++){const[s,r]=e[n-1],[o,a,c]=e[n];i.block(0,0,0,kt*.25,()=>{i.column("enamel",c,0,(s+o)*.5,0,r*Math.SQRT2,o-s,a*Math.SQRT2,4)});for(const l of[-1,1])for(const h of[-1,1])i.beam("brass",A.oldBrass,[l*r,s,h*r],[l*a,o,h*a],.031,.031,6);(n===1||n===3)&&i.block(0,0,0,kt*.25,()=>{i.column("snow",A.snow,0,s+.037,0,(r+.046)*Math.SQRT2,.085,(r-.015)*Math.SQRT2,4)})}for(let n=0;n<4;n++)i.block(0,0,0,n*kt*.5,()=>{i.snow(0,7.031,1.295,2.751,.148,.305,1);for(let s=0;s<11;s++){const r=i.rand(.082,.304);i.column("ice",A.ice,i.rand(-1.28,1.28),6.924-r*.5,1.341,.003,r,.029,5)}i.snow(.014,7.528,.64,1.371,.129,.257,0),i.light(.011,8.131,.364,.061,16768395,3)});i.column("brass",A.brass,0,9.212,0,.043,.622,.017),i.ball("brass",A.brass,0,9.046,0,.133,.151,.133,2),i.ball("brass",A.brass,0,9.328,0,.067),as(i,0,9.503,0,.156,!1)})}function jx(i,t){Yx(i,t);const e=[{x:-11.976,z:-4.035,yaw:.201,w:2.703,d:2.554,h:3.557,rise:2.275,wall:8733482,beam:A.cream,roof:A.slate,shape:"chapel"},{x:-5.657,z:-3.649,yaw:.079,w:3.126,d:2.683,h:2.721,rise:2.377,wall:11163952,beam:A.ivory,roof:9654839,ginger:!0,shop:"ginger",chimney:!0,dormer:1,shape:"round"},{x:-8.471,z:.052,yaw:.062,w:3.213,d:2.613,h:3.728,rise:1.119,wall:10237231,beam:15718324,roof:A.copper,shop:"coffee",chimney:!0,porch:!0,shape:"cross"},{x:-12.858,z:.327,yaw:.728,w:3.049,d:2.521,h:2.908,rise:1.691,wall:3692107,beam:A.honey,roof:7486001,shop:"gifts",shutters:!0,chimney:!0,shape:"hip"},{x:12.447,z:-.272,yaw:-.491,w:3.256,d:2.767,h:2.983,rise:2.473,wall:9518902,beam:A.ivory,roof:A.copper,shop:"lodge",chimney:!0,porch:!0,dormer:-1,shape:"porch"},{x:-4.044,z:-7.763,yaw:-.152,w:2.679,d:2.147,h:2.674,rise:1.391,wall:A.holly,beam:A.honey,roof:A.wood,rear:!0,shape:"hip"},{x:-.345,z:-7.519,yaw:.087,w:3.242,d:2.479,h:3.069,rise:2.026,wall:8866356,beam:A.ivory,roof:A.slate,rear:!0,chimney:!0,shape:"cross"},{x:3.016,z:-7.865,yaw:-.143,w:2.381,d:2.013,h:2.181,rise:1.537,wall:9646382,beam:A.honey,roof:A.wood,rear:!0,shape:"round"}];for(const n of e)qx(i,t,n)}function kd(i,t,e,n,s,r,o,a=!1){i.block(t,e,n,0,()=>{i.box("timber",o,0,r*.438,-.391,s,r*.918,1.077);const c=Rn([[-s*.51,r*.881,.149],[s*.51,r*.881,.149],[0,r*.94+s*.386,.149]],[0,1,2]);i.put("timber",o,c,0,0,0),c.dispose();for(const l of[-1,1])i.box("timber",A.ivory,l*s*.449,r*.462,.139,.066,r*.938,.077),i.stage(l*s*.285,r*.939+s*.159,-.292,-l*.624,()=>{i.box("timber",a?A.rose:A.holly,0,0,0,s*.769,.108,1.307),i.box("timber",A.ivory,0,-.029,.664,s*.804,.093,.091),i.snow(0,.102,-.015,s*.831,.153,1.45,1)});if(s>1.131){for(const l of[-1,1])xn(i,l*s*.196,r*.467,.157,s*.287,r*.646,A.honey,0);Cr(i,0,-.027,.231,s*.862)}else xn(i,0,r*.459,.157,s*.573,r*.648,A.ivory,0),i.snow(0,.019,.213,s*.887,.087,.23,0)})}function Zx(i,t,e){const{w:n,d:s,h:r,rise:o,wall:a,rear:c}=e;if(i.block(0,0,0,kt/2,()=>{Fd(i,s,n,r,o,a),Od(i,t,{...e,w:s,d:n})}),!c)for(const l of[-1,1])kd(i,l*n*.227,r+.182,s*.5+.099,.892,.793,a),i.block(0,0,l*s*.5,l<0?kt:0,()=>{for(const h of[-1,1])xn(i,h*n*.237,3.102,.051,.531,.475,A.ivory,0),l>0&&Cr(i,h*n*.237,2.784,.155,.826),i.box("timber",A.ivory,h*n*.407,3.086,.065,.061,.89,.046),i.beam("timber",A.ivory,[h*n*.108,2.774,.085],[0,3.494,.085],.052,.057);i.box("timber",A.ivory,0,3.093,.067,.075,.843,.058),i.box("timber",A.ivory,0,2.691,.044,n,.071,.074),an(i,0,r-.152,.419,n+.398,.122,17,!1)})}function Jx(i,t){const{w:e,d:n,h:s,rise:r,roof:o}=t,a=e*.5+.286,c=n*.5+.292,l=[[a,c,s-.108],[a+.026,c+.021,s+.089],[a-.394,c-.39,s+r*.21],[a*.548,c*.481,s+r*.726],[a*.214,.04,s+r]],h=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let u=0;u<4;u++){const[f,d]=h[u],[p,_]=h[(u+1)%4],m=[];for(let v=1;v<l.length;v++){const[x,y,M]=l[v],[b,E,C]=l[v-1],w=[[f*b,C,d*E],[p*b,C,_*E],[f*x,M,d*y],[p*x,M,_*y]],S=Rn(w,[0,1,2,2,1,3]);i.put(v===1?"timber":"snow",v===1?o:A.snow,S,0,0,0),S.dispose(),m.push([f*x,M+.012,d*y])}i.wire("snow",A.snow,m,.043);const g=u%2===0;i.block(0,s-.084,0,u*kt/2,()=>{const v=g?a:c,x=g?c:a;i.box("timber",A.blackwood,0,-.011,x-.048,v*2,.175,.137),i.box("timber",A.honey,0,-.084,x+.018,v*2+.041,.041,.032),i.snow(0,.137,x-.061,v*2+.161,.179,.316,1),an(i,0,.022,x+.064,v*2-.067,.079,14,!1)})}i.snow(0,s+r,0,a*.551,.19,.316,1),t.rear||(kd(i,0,s+.239,n*.5-.079,1.403,.956,t.wall,!0),i.column("brass",A.brass,0,s+r+.151,0,.038,.382,.032),i.ball("brass",A.brass,0,s+r+.351,0,.094))}function Kx(i,t,e,n,s,r=!1){const o=i.pick([A.rose,A.butter,A.holly]);i.column("enamel",o,e,n+.09,s,.064,.172,.082,10),i.column("cloth",7289125,e,n+.18,s,.066,.011,.066,10),i.ring("enamel",o,e+.081,n+.092,s,.046,.015,0,9),i.ring("brass",A.brass,e,n+.177,s,.078,.008,kt/2,12);for(const a of[-1,1])i.box("cloth",A.cream,e+a*.027,n+.193,s,.048,.035,.042,.54*a);r&&t.plume(i.world(e,n+.188,s),"cocoa")}function mc(i,t,e,n){i.column("timber",A.oak,t,e+.028,n,.217,.059,.244,12);for(let s=0;s<6;s++){const r=s*On/6,o=t+Math.cos(r)*.128,a=n+Math.sin(r)*.128;i.ball("cloth",A.honey,o,e+.091,a,.094,.053,.083,1),i.box("cloth",A.cream,o,e+.141,a,.018,.01,.094,.143,0,.23),i.box("cloth",A.cream,o,e+.141,a,.093,.011,.021,.052,0,.23)}}function Qx(i,t,e,n){i.ball("cloth",A.honey,t,e+.189,n,.084,.136,.037,1),i.ball("cloth",A.honey,t,e+.318,n,.081,.084,.047,1);for(const s of[-1,1])i.ball("cloth",A.honey,t+s*.053,e+.058,n,.045,.096,.031,1,s*.346),i.ball("cloth",A.honey,t+s*.081,e+.216,n,.091,.038,.031,1,s*.234),i.light(t+s*.03,e+.334,n+.046,.008,A.butter,1.52),i.ball("cloth",A.ruby,t,e+.19+s*.032,n+.038,.013,.013,.013,0)}function t_(i,t,e,n){i.column("brass",A.oldBrass,t,e+.056,n,.167,.11,.131,12),i.column("brass",14255951,t,e+.275,n,.174,.362,.197,12),i.column("brass",A.brass,t,e+.472,n,.202,.059,.116,12),i.ball("brass",A.brass,t,e+.513,n,.041),i.beam("brass",A.brass,[t,e+.164,n+.144],[t,e+.164,n+.264],.026,.026,6),i.beam("brass",A.brass,[t,e+.164,n+.24],[t,e+.114,n+.248],.022,.022,6)}function gc(i,t,e,n,s,r){i.block(e,0,n,s,()=>{i.phase=i.rand(.04,.95);const o=r==="treats"?2.139:2.281,a=1.242,c=o*.5,l=a*.5,h=r==="treats"?A.holly:A.rose;i.stamp(0,0,o*1.976,a*2.718,.689),i.pool(0,.933,3.882,2.737,.521),i.box("timber",A.wood,0,.099,0,o+.123,.209,a+.139);for(let d=0;d<8;d++){const p=d===7?.139:.103;i.box("timber",d%2?A.cedar:A.oak,0,.181+d*.108,.5,o-.056,p,.127)}i.box("timber",A.wood,0,.576,.548,o-.141,.663,.051);for(let d=0;d<9;d++)i.box("timber",d%2?A.oak:A.cedar,(d-4)*o/9,.545,.583,o/9-.009,.645,.044);i.box("timber",A.blackwood,0,.921,.486,o+.135,.082,.554),i.box("timber",A.honey,0,.964,.48,o+.162,.042,.574),i.snow(0,.983,.742,o+.176,.071,.123,0),i.box("timber",A.wood,0,1.078,-l+.045,o-.096,1.91,.112),i.block(0,0,-l-.016,kt,()=>{for(const d of[-1,1]){const p=d*o*.263;i.box("timber",A.oak,d*(c-.073),1.081,.012,.117,1.914,.096),i.box("timber",A.blackwood,p,1.283,.053,.623,.847,.084),i.box("timber",A.honey,p,1.282,.094,.534,.772,.061),i.glass(p,1.277,.132,.459,.691,16756824,1.842),i.box("timber",A.wood,p,1.282,.142,.032,.702,.028),i.box("timber",A.wood,p,1.321,.142,.471,.031,.027),i.box("timber",A.cedar,p,.842,.12,.693,.085,.201),i.snow(p,.905,.172,.733,.073,.152,0),i.pool(p,.212,1.821,1.522,.275),i.beam("timber",A.oak,[d*(c-.131),.262,.06],[d*.048,.691,.06],.092,.078),i.ball("snow",A.snow,d*(c-.14),.087,.041,.328,.141,.259)}i.box("timber",A.oak,0,.717,.051,o-.058,.085,.081),i.box("timber",A.cedar,0,.252,.051,o,.116,.077),i.box("timber",A.oak,0,1.86,.061,o,.106,.078),Pi(i,0,1.409,.151,.254),an(i,0,.698,.121,o-.137,.187,11)});for(let d=0;d<2;d++){const p=1.117+d*.429;i.box("timber",A.oak,0,p,-l+.174,o-.076,.068,.243);for(let _=0;_<7;_++){const m=(_-3)*o*.116,g=i.rand(.108,.216),v=i.pick([A.ruby,A.cream,A.holly,A.honey,A.copper,A.rose]);i.column("enamel",v,m,p+g*.5+.041,-l+.193,.07,g,.065,7),i.column("brass",A.brass,m,p+g+.063,-l+.193,.067,.036,.071,7),i.box("cloth",A.butter,m,p+.129,-l+.251,.076,.072,.016)}}for(const d of[-1,1]){i.box("timber",A.cedar,d*(c-.042),.54,-.043,.108,.796,a-.038),i.box("timber",A.wood,d*(c-.042),.961,.041,.144,.073,a+.062),i.block(d*c,0,0,d*kt*.5,()=>{i.box("timber",A.oak,0,.231,.02,a,.073,.076);for(const p of[-1,1])i.box("timber",A.wood,p*(l-.061),.572,.041,.089,.798,.085),i.beam("timber",A.oak,[p*.446,.269,.069],[-p*.446,.899,.069],.062,.065);as(i,0,.589,.128,.127)});for(const p of[-1,1]){const _=d*(c-.086),m=p*(l-.065);if(i.box("timber",A.blackwood,_,1.198,m,.121,2.421,.121),i.box("timber",A.honey,_,1.998,m,.163,.121,.163),i.beam("timber",A.wood,[_,1.773,m],[_-d*.332,2.183,m],.077,.077),p>0)for(let g=0;g<5;g++)i.light(_,1.109+g*.168,m+.072,.029,A.sun,3)}i.snow(d*c,.084,.4,.362,.238,.906,0)}const u=11,f=(o+.409)/u;for(const d of[-1,1])i.block(0,2.372,d*.428,0,()=>{for(let p=0;p<u;p++){const _=(p-(u-1)/2)*f,m=p%2?A.cream:h;i.box("cloth",m,_,0,0,f+.001,.112,1.013),i.box("cloth",m,_,-.083,d*.463,f,.18,.063),i.ball("cloth",m,_,-.167,d*.461,f*.496,.092,.042,1)}i.snow(0,.102,-d*.092,o+.509,.164,.923,1)},d*.427),an(i,0,2.035,d*.843,o+.208,.147,14,!1);na(i,0,2.367,.777,1.497,.337,r);for(const d of[-1,1])i.beam("brass",A.oldBrass,[d*.59,2.317,.745],[d*.59,2.709,-.011],.023,.023,6),xa(i,d*(c-.049),1.934,.872,.132);if(an(i,0,.897,.717,o-.067,.153,13),Pi(i,0,.527,.709,.229),r==="cocoa"){t_(i,-.739,.993,.388);for(let d=0;d<3;d++)Kx(i,t,-.314+.268*d,.994,.494,d!==1);mc(i,.658,.993,.476),na(i,-.69,.536,.678,.621,.162,"menu",!1)}else if(r==="treats"){mc(i,-.673,.991,.48),mc(i,.648,.991,.492);for(const d of[-1,1])Qx(i,d*.211,1.013,.502)}else{for(let d=0;d<5;d++)Sr(i,(d-2)*.379,.993,.419,.284,i.rand(.213,.363),.319,i.rand(-.19,.19));for(const d of[-1,1])as(i,d*.544,1.643,.631,.147)}},0,0,r==="treats"?.947:1)}function e_(i,t){gc(i,t,-5.161,1.551,-.114,"cocoa"),gc(i,t,-9.142,3.666,.212,"treats"),gc(i,t,5.936,-2.321,-.242,"garlands")}const n_=7.2,i_=2,Fo=(i,t,e)=>{const n=1+.046*Math.cos(i*3+.33)+.031*Math.sin(i*5)+.023*Math.cos(i*9-.41);return[3.197*t*n*Math.cos(i),e,2.17*t*n*Math.sin(i)]};function s_(i){const e=[[0,.068,0]],n=[];for(let l=0;l<104;l++){const h=l/104*On;e.push(Fo(h,1.057,.064+.001*Math.sin(4*h))),n.push(0,1+(l+1)%104,1+l)}const s=Rn(e,n);i.put("floe",7839675,s,0,0,0),s.dispose();const r=[],o=[],a=[[.923,.042],[.945,.099],[.988,.162],[1.035,.189],[1.091,.126],[1.183,-.045]];for(let l=0;l<a.length;l++){const[h,u]=a[l];for(let f=0;f<104;f++){const d=f/104*On,p=u*(1+.22*Math.cos(7*d)+.11*Math.sin(19*d))+i.rand(-.013,.013);if(r.push(Fo(d,h,p)),l>0){const _=(l-1)*104+f,m=(l-1)*104+(f+1)%104;o.push(_,m,_+104,m,m+104,_+104)}}}const c=Rn(r,o);i.put("snow",A.snow,c,0,0,0),c.dispose();for(let l=0;l<21;l++){const h=i.rand(0,On),[u,f,d]=Fo(h,1.077,.103);i.ball("snow",l%4?A.snow:A.snowBlue,u,f,d,i.rand(.241,.472),i.rand(.093,.166),i.rand(.206,.363),1)}for(let l=0;l<10;l++){const h=i.rand(-1.454,1.473),u=i.rand(-.722,.615),f=i.rand(.37,.895),d=i.rand(0,On),p=i.rand(1.449,4.534);for(let _=0;_<(l%3===0?2:1);_++){const m=[],g=[];for(let x=0;x<=18;x++){const y=d+p*x/18,M=21e-5+.008*Math.sin(x/18*kt);for(const b of[-1,1]){const E=f+_*.072+M*b;m.push([h+E*Math.cos(y),.071+l*2e-4,u+E*Math.sin(y)])}if(x){const b=(x-1)*2;g.push(b,b+2,b+1,b+2,b+3,b+1)}}const v=Rn(m,g);i.put("ice",11588072,v,0,0,0),v.dispose()}}for(let l=0;l<66;l++){const h=i.rand(0,On),[u,f,d]=Fo(h,i.rand(.681,.948),.073);i.ball("snow",13361906,u,f,d,.033,.006,.017,-1)}}function r_(i){const s=o=>.103+.438*Math.max(0,1-(o/2.711)**2);i.block(0,0,-1.858,.028,()=>{for(let o=0;o<28;o++){const a=-2.711+.19364285714285714*(o+.5),c=s(a),l=Math.atan(-a*.116);i.box("timber",o%3?A.oak:A.cedar,a,c,0,5.422/28-.007,.117,.982+.161,l);for(const h of[-1,1])i.ball("brass",A.oldBrass,a,c+.069,h*.374,.014,.008,.014,-1),i.box("timber",A.blackwood,a,c-.091,h*(.982*.5-.103),5.422/28+.012,.168,.125,l),i.ball("snow",A.snow,a,c+.072,h*.982*.506,.153,.041,.079,0)}for(const o of[-1,1]){const a=.458594*o,c=6;for(let l=0;l<=c;l++){const h=-2.711+5.422*l/c,u=s(h);if(i.box("timber",A.rose,h,u+.277,a,.121,.785,.123),i.box("brass",A.oldBrass,h,u+.621,a,.163,.051,.164),i.ball("snow",A.snow,h,u+.691,a,.101,.077,.107,1),l===0)continue;const f=-2.711+5.422*(l-1)/c,d=s(f),p=Math.hypot(h-f,u-d),_=Math.atan2(u-d,h-f);i.stage((f+h)*.5,(u+d)*.5,a,_,()=>{i.box("timber",A.rose,0,.568,0,p+.072,.09,.084),i.box("timber",A.wood,0,.227,0,p+.049,.061,.068),i.snow(0,.628,0,p+.022,.088,.134,0);for(const m of[-1,1])i.box("timber",A.wood,m*.149,.397,0,.051,.35,.061);an(i,0,.539,.075*o,p,.193,5,!1)}),o>0&&l<6&&i.pool(h,.715,.716,1.234,.105,.082)}}for(const o of[-1,1])i.box("timber",A.blackwood,o*1.76,.146,0,.249,.389,.919),i.stamp(o*1.76,0,.936,1.68,.58,.075),i.ball("snow",A.snow,o*2.644,.047,0,.621,.144,.721);i.stamp(0,0,6.469,2.359,.519,.076)})}function o_(i){i.block(n_,0,i_,0,()=>{i.phase=.693,s_(i),r_(i)})}function vc(i,t,e,n=16){const s=[],r=[],o=[],[a,c,l]=e.map(p=>new pt(p)),h=new pt,u=(t.length-1)*3,f=(p,_,m,g,v)=>_+.5*v*(m-p+v*(2*p-5*_+4*m-g+v*(3*_-p-3*m+g)));for(let p=0;p<=u;p++){const _=Math.min(t.length-2,Math.floor(p/3)),m=p/3-_,[g,v,x,y]=t[_].map((M,b)=>f(t[Math.max(0,_-1)][b],M,t[_+1][b],t[Math.min(_+2,t.length-1)][b],m));for(let M=0;M<n;M++){const b=On*M/n,E=Math.cos(b),C=Math.sin(b);if(s.push([g,v+Math.max(1e-4,x)*E,Math.max(1e-4,y)*C]),h.copy(c).lerp(a,Math.max(0,E)*.83).lerp(l,Math.max(0,Math.min(1,(-E-.48)*2.31))),o.push(h.r,h.g,h.b),p){const w=(p-1)*n,S=w+M,P=w+(M+1)%n;r.push(S,P,S+n,P,P+n,S+n)}}}const d=Rn(s,r);d.setAttribute("color",new Gt(o,3)),i.put("cloth",16777215,d,0,0,0),d.dispose()}function a_(i,t){for(const e of[-1,1])for(const n of[-1,1]){const s=n===1,r=s?.306:-.357,o=e*(s?.119:.128),a=e*(s?.072:-.096),c=r+(s?-.054:.091)+a*.306,l=r+(s?.018:-.106)+a*.61,h=r+(s?.022:-.054)+a;i.ball("cloth",t,r,.694,o,s?.116:.142,.224,.091,2,s?-.112:.288),i.beam("cloth",t,[r,.727,o],[c,.491,o],s?.102:.129,.089,10,.678),i.ball("cloth",t,c,.486,o,.071,.083,.068,1),i.beam("cloth",t,[c,.491,o],[l,.282,o],.069,.067,10,.589),i.ball("cloth",7291178,l,.278,o,.049,.052,.046),i.beam("cloth",7094061,[l,.279,o],[h,.1,o],.042,.04,9,.678),i.ball("cloth",5649190,h,.109,o,.043,.039,.042),i.beam("cloth",4794409,[h,.119,o],[h+.028,.059,o],.036,.034,8,1.29),i.ball("enamel",A.coal,h+.033,.044,o,.065,.056,.05),i.stamp(h+.026,o,.273,.221,.884,.043),i.ball("snow",A.snowBlue,h-.028,.028,o,.084,.034,.087,1)}}function c_(i,t){const e=(r,o,a)=>{for(let c=1;c<r.length;c++){const l=(c-1)/(r.length-1),h=o*(1-l)+a*l,u=c===r.length-1?12618577:9986104;i.beam("cloth",u,r[c-1],r[c],h,h,7,Math.max(.102,1-(o-a)/((r.length-1)*h))),c<r.length-1&&i.ball("cloth",u,...r[c],h*.903,h*.917,h*.903,1)}},n=t,s=[[-.022,.096,n*.061],[-.029,.187,n*.094],[-.087,.273,n*.171],[-.143,.325,n*.244],[-.166,.386,n*.286],[-.127,.475,n*.324]];e(s,.033,.006),e([s[1],[.036,.242,n*.119],[.076,.309,n*.131]],.023,.005),e([s[2],[-.071,.372,n*.178],[-.025,.434,n*.16]],.022,.005),e([s[3],[-.196,.389,n*.221],[-.215,.431,n*.201]],.018,.004),e([s[4],[-.092,.408,n*.251],[-.049,.441,n*.229]],.017,.004),i.ball("cloth",11698e3,-.027,.133,n*.074,.044,.042,.043)}function eu(i,t,e,n,s,r,o,a){const c=a?11036734:12418632,l=a?7620143:9787191,h=[l,c,15783079],u=new Se;u.name=a?"Stag • neck rig":"Fawn • neck rig",i.block(n,0,s,r,()=>{if(i.stamp(0,0,1.797,1.018,.536),vc(i,[[-.542,.794,.003,.003],[-.503,.79,.132,.119],[-.38,.785,.218,.198],[-.185,.777,.201,.184],[.045,.762,.211,.179],[.28,.798,.233,.186],[.394,.824,.199,.158],[.472,.839,.111,.094],[.51,.843,.005,.004]],h),a_(i,c),i.ball("cloth",14797988,-.508,.833,0,.081,.118,.115,1,-.41),i.ball("cloth",l,-.553,.889,0,.062,.119,.077,1,-.523),!a){const m=[[-.313,.348,.032],[-.302,.798,.021],[-.241,.224,.022],[-.203,.653,.032],[-.126,.42,.026],[-.08,.804,.019],[-.038,.189,.019],[.019,.56,.028],[.061,.943,.021],[.098,.281,.024],[.143,.651,.027],[.201,.43,.021]];for(const[g,v,x]of m)for(const y of[-1,1])i.ball("cloth",16771262,g,.777+.197*Math.sin(v),y*.184*Math.cos(v),x,x*.722,.019,0)}i.pose().decompose(u.position,u.quaternion,u.scale)},0,0,o),t.add(u);const f=new va(i.finish,a?178:691);vc(f,[[-.117,0,.099,.097],[.022,.001,.188,.157],[.183,.021,.153,.129],[.334,.018,.115,.104],[.454,.009,.109,.099],[.536,0,.089,.08]],[l,c,16048058]),f.column("cloth",A.rose,.36,.014,0,.132,.084,.126,16,0,-kt/2),f.column("brass",A.brass,.334,.014,0,.135,.014,.135,16,0,-kt/2),f.ball("brass",A.brass,.338,-.142,0,.046,.059,.046);const d=f.bake(u,"Chest and neck");d.position.set(.307,.812,0),vc(f,[[-.143,.02,.016,.016],[-.09,.018,.122,.109],[.014,.023,.143,.137],[.106,.008,.122,.108],[.189,-.032,.078,.085],[.254,-.046,.071,.08],[.288,-.052,.036,.056]],[l,c,16246473]),f.ball("enamel",2432286,.283,-.031,0,.047,.053,.074,2,-.196);for(const m of[-1,1])f.ball("cloth",7358259,.294,-.04,m*.052,.021,.011,.019),f.ball("cloth",10975570,.093,.046,m*.112,.054,.049,.031,1,-.079),f.ball("enamel",2234133,.102,.052,m*.127,.044,.043,.032,2,-.153),f.ball("cloth",16774356,.118,.067,m*.154,.011,.011,.006),f.ball("cloth",l,-.091,.118,m*.169,.062,.061,.143,2,.24,-m*.421),f.ball("cloth",15844756,-.052,.122,m*.178,.035,.038,.109,1,.154,-m*.421),a&&c_(f,m);const p=f.bake(d,"Muzzle, eyes and ears");p.position.set(.508,.006,0),a||p.scale.setScalar(1.093),d.traverse(m=>{m.castShadow=!1});const _=a?.121:4.389;e.animate.push(m=>{const g=m.time+_,v=Math.max(0,Math.sin(g*(a?.451:.617)-1.114)),x=m.time-e.touched.deer-(a?.13:0),y=Zt(0,.51,x)*(1-Zt(1.67,2.83,x)),M=v*v*(3-2*v)*(1-y);d.rotation.z=1.036-1.861*M+.023*Math.sin(g*2.057)+.081*Math.sin(g*.691),d.rotation.y=.114*Math.sin(.812*g+_),p.rotation.order="ZYX",p.rotation.z=-d.rotation.z-.117-1.105*M+.046*Math.sin(g*1.139),p.rotation.y=(a?.351:-.41)+.181*Math.sin(g*.829+.267),p.rotation.x=.076*Math.cos(g*1.542+_)+.24*y*(a?1:-1),p.rotation.y+=y*(a?.41:-.38),p.rotation.z+=.135*y})}function l_(i,t,e){eu(i,t,e,8.175,5.378,-2.718,1.014,!0),eu(i,t,e,6.574,5.918,-.631,.747,!1)}function h_(i){i.column("brass",A.oldBrass,0,.706,0,.179,.052,.157,8),i.column("enamel",A.rail,0,.77,0,.124,.081,.104,8),i.column("brass",A.brass,0,.831,0,.139,.042,.177,8),i.column("illuminated",16759636,0,1.014,0,.136,.34,.167,8,0,0,2.19);for(let t=0;t<8;t++){const e=(t+.5)*kt/4,n=Math.cos(e),s=Math.sin(e);i.beam("enamel",A.rail,[n*.144,.845,s*.144],[n*.175,1.17,s*.175],.014,.012,6)}i.column("brass",A.oldBrass,0,1.19,0,.205,.052,.211,8),i.column("enamel",A.spruce,0,1.272,0,.22,.141,.045,8),i.ball("snow",A.snow,0,1.295,.011,.227,.095,.222),i.column("brass",A.brass,0,1.369,0,.038,.108,.019,8),i.ball("brass",A.brass,0,1.443,0,.042,.047,.042),i.pool(0,0,2.1,2.15,.77,.065,16753755)}function u_(i){for(const t of[-1,1]){const e=[5.48,6.49,7.5,8.51,9.52,10.46,11.31].map((n,s)=>{const r=n*t-.725,o=[15.49,15.21,14.79,14.18,13.42,12.54,11.48][s];return{x:r,y:kn(r,o)-.038,z:o}});for(const[n,{x:s,y:r,z:o}]of e.entries()){const a=n===0?.915:n===3?.82:.88,c=n===0||n===3;if(i.block(s,r,o,t*.34,()=>{i.phase=.18+n*.064,i.box("timber",A.blackwood,0,.247,0,.21,.84,.21),i.box("timber",A.cedar,0,.603,0,.272,.105,.272),i.box("brass",A.oldBrass,0,.564,0,.267,.027,.267),c?h_(i):i.ball("snow",A.snow,0,.684,0,.18,.073,.176),n<5&&(Gr(i,-.021,.521,.123,.185,-.61,!0),Gr(i,.029,.495,.124,.19,.51,!0),xa(i,0,.461,.16,.15))},0,0,a),n===0)continue;const l=e[n-1],h=s-l.x,u=o-l.z,f=r-l.y,d=Math.hypot(h,u,f),p=Math.atan2(-t*u,t*h);i.block(s-h*.5,r-f*.5,o-u*.5,p,()=>{i.phase=.23+n*.093,i.box("timber",A.oak,0,.17,0,d-.1,.111,.124),i.box("timber",A.cedar,0,.439,0,d-.1,.101,.137),i.snow(0,.525,0,d-.114,.138,.172,1),an(i,0,.454,.106,d-.074,.146,8,!0)},0,Math.asin(t*f/d))}}}function Oo(i,t,e,n){i.block(t,0,e,n,()=>{i.stamp(0,0,1.848,.93,.523),i.box("timber",A.wood,0,.101,0,1.119,.113,.405);for(const s of[-1,1])i.box("timber",A.cedar,.504*s,.364,0,.073,.603,.369);for(let s=0;s<4;s++){const r=7-s%2;for(let o=0;o<r;o++){const a=(o-(r-1)*.5)*.131,c=.219+s*.118,l=i.rand(.172,.243),h=i.rand(.055,.068);i.column("timber",A.blackwood,a,c,0,h,.374,h,7,kt/2),i.column("timber",o%2?A.oak:A.honey,a,c,l-.03,h*.813,.072,h*.821,7,kt/2)}}i.snow(.023,.691,0,1.194,.162,.49,1)})}function xc(i,t,e,n,s=!1){i.block(t,0,e,i.rand(-kt,kt),()=>{const r=s?.411:.114;if(i.stamp(0,0,1.228,1.151,.542),s){i.column("timber",A.oak,0,.223,0,.201,.452,.274,12);for(const o of[.102,.352])i.column("brass",A.oldBrass,0,o,0,.21+.164*o,.051,.22+.164*o,12);i.ball("snow",A.snow,0,r,0,.296,.074,.29,1)}for(let o=0;o<12;o++){const a=o*2.4,c=Math.sin(a),l=Math.cos(a),h=o<7?.223:.118,u=o<7?i.rand(.042,.167):i.rand(.171,.236);i.ball("cloth",o%2?A.holly:A.spruce,c*h,r+u,l*h,.171,.219,.155,o<7?1:0,c*-.581,l*.571),o<7&&i.block(0,r+u,0,a,()=>Gr(i,0,-.026,.364,.202,o%2?-.439:.547,!!(o%2))),(o%3===0||o===11)&&i.ball("snow",A.snow,c*h,r+u+.159,l*h,.188,.091,.159,1),o%3===1&&(i.ball("enamel",A.ruby,c*(h+.1),r+u+.119,l*(h+.1),.039,.043,.038,0),i.ball("enamel",A.ruby,c*(h+.121),r+u+.181,l*(h+.1),.033,.037,.034,0))}},0,0,n)}function nu(i,t,e,n){i.block(t,.063,e,n,()=>{for(const s of[-1,1])i.stage(s*.119,.696,0,.173*s,()=>{i.box("timber",A.oak,0,0,0,.109,1.39,.051),i.box("enamel",s>0?A.ruby:A.holly,0,.234,.027,.084,.914,.013),i.box("brass",A.oldBrass,0,-.135,.05,.121,.063,.073),i.box("brass",A.oldBrass,0,-.261,.05,.113,.06,.069),i.ball("timber",A.oak,0,.716,.014,.056,.082,.037,1,0,.226),i.box("cloth",A.cream,0,.552,.036,.081,.06,.011,.133)});i.stamp(0,0,.943,.517,.422,-.036),i.ball("snow",A.snow,.061,0,.039,.355,.095,.17)},-.104)}function d_(i){const t=[];for(let e=0;e<=21;e++){const n=e/21,s=-4.227+2.245*n,r=2.547-.452*Math.sin(kt*n),o=-4.814-1.491*n;t.push([s,r,o]),e%7===3?(i.beam("brass",A.oldBrass,[s,r,o],[s,r-.197,o],.008,.008,5),as(i,s,r-.261,o,.106,!1)):i.light(s,r-.011,o,.029,A.sun,3.179)}i.wire("timber",A.blackwood,t,.012,5);for(const[e,n,s]of[t[0],t[t.length-1]])i.column("timber",A.wood,e,n*.491,s,.062,n+.131,.058,10),i.ball("brass",A.brass,e,n+.105,s,.079),i.ball("snow",A.snow,e,.051,s,.181,.09,.199)}function f_(i,t,e){i.block(-1.23,0,-4.412,0,()=>{i.phase=.299,i.pool(0,0,3.622,3.254,.712,.033,16744743),i.stamp(0,0,1.345,1.13,.698,.042);for(let a=0;a<4;a++){const c=kt*.5*a+kt*.25,l=Math.cos(c),h=Math.sin(c);i.beam("enamel",A.rail,[l*.34,.028,h*.34],[l*.208,.329,h*.208],.037,.037,6)}i.column("enamel",A.rail,0,.339,0,.243,.228,.443,18),i.ring("brass",A.oldBrass,0,.454,0,.442,.024,kt*.5,24),i.column("illuminated",16746791,0,.452,0,.379,.033,.376,18,0,0,1.446);for(let a=0;a<5;a++){const c=On*a/5;i.beam("timber",4400679,[.33*Math.sin(c),.467,.33*Math.cos(c)],[.094*Math.cos(c),.573,-.094*Math.sin(c)],.058,.061,7)}e.plume(i.world(0,.614,0),"chimney")});const r=new Se;r.position.set(-1.23,.463,-4.412),r.name="Village fire bowl",t.add(r);const o=new va(i.finish,110);o.phase=.299;for(let a=0;a<4;a++){const c=a*kt*.5;o.column("illuminated",a%2?16751400:16736798,0,.146,0,.087,.308,.006,9,.117,-.14,2.763),o.column("illuminated",16760418,.041,.087,.026,.06,.203,.005,8,-.121,.063,3.915);const l=o.bake(r,"Hearth flame");l.position.set(.132*Math.cos(c),0,.132*Math.sin(c)),e.animate.push(h=>{const u=h.time*5.111+c;l.scale.y=.82+.289*Math.sin(u)+.164*Math.cos(1.717*u),l.rotation.z=.19*Math.sin(u*.782)+.17,l.rotation.x=.112*Math.cos(u*1.191)})}}function p_(i,t,e){Oo(i,-14.527,-.362,3.869),Oo(i,-13.651,-3.819,-1.353),Oo(i,-1.339,-9.16,3.229),Oo(i,14.114,-.224,1.079);for(const[n,s,r]of[[-12.556,2.602,.871],[-7.194,1.939,.924],[-6.911,-1.877,.766],[10.785,1.054,1.063],[13.109,1.809,.914],[-3.079,-6.155,.889],[1.636,-5.881,.877]])xc(i,n,s,r,!0);for(const[n,s,r]of[[-12.232,3.641,1.198],[-12.64,3.358,.711],[-8.399,-2.662,.961],[-7.635,4.901,.828],[9.591,3.967,.798],[10.129,3.626,.615],[10.938,2.736,.794],[3.924,.902,.767],[4.118,1.167,.569],[4.033,-4.025,.832],[-3.19,-8.968,.856],[2.811,-9.298,.786],[.431,-9.135,.784]])xc(i,n,s,r);nu(i,11.119,.856,-.491),nu(i,-7.369,1.643,.061),d_(i),f_(i,t,e),u_(i);for(const[n,s,r]of[[-6.81,15.97,1.24],[-7.52,15.61,.79],[5.25,15.92,1.07],[6.03,15.7,.76],[6.48,15.38,1]])i.block(n,kn(n,s)-.05,s,0,()=>xc(i,0,0,r))}class m_{root=new Se;finish=new Bx;life=new Vx;detail=[];reduced=!1;constructor(t){this.root.name="Nordic village";const e=new va(this.finish);for(const n of Object.values(this.finish.materials))Ud(n);e.footprint=2.46,jx(e,this.life),e.footprint=1.61,e_(e,this.life),e.footprint=0,o_(e),g3(e,this.root,this.life),l_(e,this.root,this.life),e.bake(this.root,"Timber quarter and frozen pond"),p_(e,this.root,this.life),e.bake(this.root,"Courtyards and wintry hedges"),t&&this.life.plume(t,"chimney"),this.life.attach(this.root),this.root.traverse(n=>{n instanceof ne&&n.geometry.userData.far&&this.detail.push(n.geometry)})}update(t){this.finish.update(t),this.life.update(t);const n=Math.hypot(Math.max(0,Math.abs(t.eye.x)-13),Math.max(0,t.eye.y-6),Math.max(0,Math.abs(t.eye.z)-7))>[5,13,29,54][t.quality]+(this.reduced?-1:1);if(n!==this.reduced){this.reduced=n;for(const s of this.detail){const[r,o]=n?s.userData.far:s.userData.near;s.setDrawRange(r,o)}}}interact(t,e){const n=this.life.touched;return e-n[t]<1.18?!1:(n[t]=e,!0)}dispose(){const t=new Set,e=new Set;this.root.traverse(n=>{(n instanceof ne||n instanceof us)&&(n.geometry.dispose(),n instanceof Cn&&n.dispose(),t.add(n.material))});for(const n of t){for(const s of Object.values(n))s instanceof Oe&&e.add(s);n.dispose()}for(const n of e)n.dispose();this.life.animate.length=this.detail.length=0,this.root.clear()}}const Ue=.184,Pr=.786,gn=31.48,bl=61.44,Ii=15.78,_c=I(),yc=I(),ko=I(),iu=I(),bc=I(),g_=new Ct;class v_{curve;length;constructor(){const t=[];for(let s=0;s<192;s++){const r=He*s/192;t.push(I(16.8*Math.sin(r),Ue,10.7*Math.cos(r)-1))}this.curve=new zr(t,!0),this.curve.arcLengthDivisions=1536;const n=this.curve.getLengths(1536);for(let s=0;s<192;s++){const r=Math.abs(n[s*8]-Ii);t[s].y+=.485*(1-Xn(2.09,8.45,r))}this.curve.updateArcLengths(),this.length=this.curve.getLength()}distance(t,e){const n=(t-e)/this.length;return(n-Math.round(n))*this.length}point(t,e=I()){const n=t/this.length;return this.curve.getPointAt(n-Math.floor(n),e)}frame(t,e=.025,n=new Ct){return this.point(t-e,_c),this.point(t+e,yc),ko.subVectors(yc,_c).normalize(),bc.crossVectors(ko,qt).normalize(),iu.crossVectors(bc,ko),n.makeBasis(ko,iu,bc).setPosition(_c.lerp(yc,.5))}at(t,e=0,n=0){return I(0,e,n).applyMatrix4(this.frame(t,.025,g_))}build(t,e,n){const s=new We,r=zi(19827),o=320,a=264,c=12,l=Array.from({length:c},()=>new We),h=[T.oak,Rt(6830367),Rt(7426105),Rt(5255716)],u=[Rt(5523786),Rt(4740196),Rt(7500925),Rt(7697019),Rt(13031398)],f=Rt(12108753,.413,.69),d=Rt(10466506,.85,.04),p=Rt(6837062,.59,.51),_=new Ct,m=new Ct;for(let x=0;x<o;x++){const y=this.length*x/o;this.frame(y,.025,_),this.frame(this.length*(x+1)/o,.025,m);const M=(b,E,C,w,S,P=w,F=S,H=E,W=C)=>{s.face(b,I(0,C-Ue,E).applyMatrix4(_),I(0,S-Ue,w).applyMatrix4(_),I(0,F-Ue,P).applyMatrix4(m),I(0,W-Ue,H).applyMatrix4(m))};M(d,-.717,.053,-.59,.045),M(u[1],-.59,.045,.59,.045),M(d,.59,.045,.717,.053);for(const b of Ot){const E=b*Pr/2;M(p,E-.052,.107,E-.016,.122),M(T.tin,E-.016,.122,E-.016,.152),M(T.iron,E-.016,.152,E-.034,.159),M(T.steel,E-.034,.159,E-.031,.182),M(f,E-.031,.182,E+.031,.182),M(T.steel,E+.031,.182,E+.034,.159),M(T.iron,E+.034,.159,E+.016,.152),M(T.tin,E+.016,.152,E+.016,.122),M(p,E+.016,.122,E+.052,.107)}}for(let x=0;x<a;x++){const y=x*this.length/a,M=l[Math.floor(x*c/a)],b=this.frame(y);s.at(b,()=>{s.box(h[Math.floor(r()*h.length)],0,.077-Ue,0,.146,.065,1.415);for(const E of Ot)if(r()>.66){const C=.067+r()*.075;s.ellipse(T.snow,.016*(r()-.5),.112-Ue,E*(.731-C*.91),.07+.036*r(),.031+.026*r(),C,7,4)}}),M.at(b,()=>{for(const E of Ot){M.box(T.iron,0,.112-Ue,E*Pr/2,.116,.017,.196);for(const C of Ot)M.box(T.tin,0,.128-Ue,E*Pr/2+C*.069,.033,.023,.036)}for(let E=0;E<19;E++){const C=.088+r()*.151,w=(r()-.5)*1.25,S=.034+r()*.045,P=I(C,.054+r()*.026-Ue,w),F=u[Math.floor(r()*u.length)],H=He*r(),W=.64+r()*.64;let X=I(C+S*Math.cos(H),.04-Ue,w+W*S*Math.sin(H));for(let z=1;z<=5;z++){const j=H-He*z/5,q=I(C+S*Math.cos(j),.04-Ue,w+W*S*Math.sin(j));M.face(F,X,q,P),X=q}}r()>.46&&M.ellipse(r()>.5?T.frost:d,.144,.039-Ue,(r()-.5)*.376,.075+r()*.059,.033+r()*.042,.081+r()*.087,8,4)})}const g=Ii+1.91,v=this.length-3.82;for(const x of Ot){s.shell(T.snow,9,456,(y,M)=>{const b=g+M*v,E=x>0?y:1-y,C=He*b/this.length,w=.5+.25*Math.sin(17*C+x*13)+.16*Math.cos(40*C)+.09*Math.sin(77*C+x),S=this.point(b).y-Ue,P=.499+.176*w+.022*Math.sin(5.1*b),F=1.064+.492*w+.707*S+.07*Math.sin(31*C+x),H=.084+.231*w+.019*Math.sin(113*C)*Math.cos(19*C+x),W=.031-.069*E+H*Math.sin(Math.sqrt(E)*Math.PI)-S*Xn(.195,.99,E);return this.at(b,W-Ue,x*(P+(F-P)*E))});for(let y=0;y<53;y++){const M=g+1.19+(v-2.38)*(y+r())/53;if(Math.abs(M-gn)<2.32||Math.abs(M-Ii)<3.69)continue;const b=.197+.469*r(),E=.095+.113*r(),C=.884+.262*r();s.at(this.frame(M),()=>{s.ellipse(T.snow,0,-Ue-.019,x*C,b,E,.163+.213*r(),9,4)})}}s.mesh(t,e,"Continuous steel rails, timber and windrows",!1);for(let x=0;x<c;x++){const y=l[x].mesh(t,e,"Ballast and fishplates "+x);n.track(y,this.point(this.length*(x+.5)/c),19)}}}const x_={chase:0,steady:1,sparkle:2,off:3},__=new ge;class qr{vertices=[];attrs=[];colors=[];rand=zi(638722);uniforms={uViewHeight:{value:900},uProgress:{value:1},uGain:{value:1},uMode:{value:0},uTime:{value:0}};bulb(t,e,n=0,s=0,r=1,o=16760938){const a=new pt(o).multiplyScalar(4.35*r);this.vertices.push(t.x,t.y,t.z),this.colors.push(a.r,a.g,a.b),this.attrs.push(e,n,s,this.rand())}attach(t,e){const n=new le;n.setAttribute("position",new Gt(this.vertices,3)),n.setAttribute("aFilament",new Gt(this.colors,3)),n.setAttribute("aBulb",new Gt(this.attrs,4));const s=new Fe({transparent:!0,depthWrite:!1,blending:Jn,uniforms:this.uniforms,vertexShader:`
        uniform float uViewHeight, uProgress, uGain, uMode, uTime;
        attribute vec3 aFilament;
        attribute vec4 aBulb;
        varying vec3 vFlame;
        void main(){
          vec4 eye = modelViewMatrix * vec4(position,1.);
          gl_Position = projectionMatrix * eye;
          float z = max(.05,-eye.z);
          float phase = 6.28318*aBulb.y;
          float chase = pow( max(0.,.5+.5*cos(phase*4.-uTime*2.15)), 2.6 );
          float twinkle = pow(max(0.,.5+.5*sin(aBulb.w*374.+uTime*(2.+aBulb.w*1.8))), 4.);
          float power = uMode<.5? .60+chase*.69 : uMode<1.5 ? .94 : .42+1.11*twinkle;
          power *= smoothstep(aBulb.z,aBulb.z+.10,uProgress);
          vFlame = aFilament * power * uGain * exp(-z*z*.000078);
          float diameter = uViewHeight * projectionMatrix[1][1]*aBulb.x/z;
          gl_PointSize = clamp(diameter*4.75,4.7,185.);
          vFlame *= min(1.,diameter*1.3);
          if(eye.z>-.06 || uMode>2.5 || power<=0.) gl_Position=vec4(3.,3.,3.,1.);
        }`,fragmentShader:`
        varying vec3 vFlame;
        void main(){
          vec2 q = gl_PointCoord*2.-1.;
          float d2=dot(q,q);
          float bulb=1.-smoothstep(.017,.076,d2);
          float glow=.195*exp(-d2*5.3)+.20*exp(-d2*19.);
          gl_FragColor=vec4(vFlame,bulb+glow);
        }`}),r=new us(n,s);return r.name=e,r.onBeforeRender=o=>{this.uniforms.uViewHeight.value=o.getCurrentViewport(__).w},t.add(r),this.attrs=[],this.vertices=[],this.colors=[],r}update(t,e="steady",n=t.townLight,s=t.brilliance){this.uniforms.uProgress.value=n,this.uniforms.uMode.value=x_[e],this.uniforms.uTime.value=t.time,this.uniforms.uGain.value=s}}const zd=64,su=()=>new kr(new Float32Array(zd*4),4).setUsage(Nr);class y_{daylight={value:1};cloud;poses=su();shapes=su();puffs=[];rng=zi(237);delay=0;jet=0;jetDelay=0;next=0;constructor(t){this.cloud=new cd,this.cloud.setAttribute("position",new Gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),this.cloud.setAttribute("aPose",this.poses),this.cloud.setAttribute("aShape",this.shapes),this.cloud.setIndex([0,1,2,0,2,3]),this.cloud.instanceCount=0;const e=new Fe({transparent:!0,depthWrite:!1,uniforms:{daylight:this.daylight},vertexShader:`
        attribute vec4 aPose;
        attribute vec4 aShape;
        varying vec2 vUv, vSmoke;
        varying float vAlpha;
        void main(){
          vUv=position.xy;
          vSmoke=aShape.zw;
          vec4 pos=modelViewMatrix*vec4(aPose.xyz,1.);
          float a=aShape.y;
          mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
          pos.xy+=turn*position.xy*aPose.w;
          gl_Position=projectionMatrix*pos;
          vAlpha=aShape.x*smoothstep(.55,2.8,-pos.z);
        }`,fragmentShader:`
        uniform float daylight;
        varying vec2 vUv, vSmoke;
        varying float vAlpha;
        float hash(vec2 q){
          vec3 p=fract(vec3(q.xyx)*vec3(.1731,.1597,.1413));
          p+=dot(p,p.yzx+19.19);
          return fract((p.x+p.y)*p.z);
        }
        float noise(vec2 p){
          vec2 uv=fract(p);
          uv=uv*uv*(3.-2.*uv);
          vec2 i=floor(p);
          return mix(mix(hash(i),hash(i+vec2(1,0)),uv.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),uv.x),uv.y);
        }
        void main(){
          float dist=dot(vUv,vUv);
          if (dist>=1.) discard;
          vec2 p=3.8*vUv+vSmoke.x;
          float air=noise(p)*.60+noise(p*2.41+vSmoke.y)*.29+noise(p*5.9)*.11;
          float density=1.-smoothstep(.055,.78,dist+.58*(.44-air));
          vec3 tint=mix(vec3(.48,.57,.68),vec3(1.12,1.04,.99),clamp(air+.18*vUv.y,0.,1.));
          gl_FragColor=vec4(tint*mix(vec3(.29,.4,.63),vec3(1.),daylight),vAlpha*density*(.55+.70*air));
        }`}),n=new ne(this.cloud,e);n.name="Chimney • steam and whistle jets",n.frustumCulled=!1,n.renderOrder=2,t.add(n)}whistle(){this.jet=1.18}clear(){this.puffs.length=0,this.jet=0,this.delay=0,this.next=0}emit(t,e,n){const s=this.rng,r={age:0,duration:e?.77+s()*.24:1.48+s()*.82,point:t.clone().add(I((s()-.5)*.055,0,(s()-.5)*.055)),velocity:I(-.24+s()*.32,e?1.9+s()*.7:.85+s()*.36,(s()-.5)*.28),size:e?.23+s()*.06:.62+s()*.22,alpha:e?.57:.35+s()*.15,swirl:s()*19,heightLimit:n};this.puffs[this.next]=r,this.next=(this.next+1)%zd}update(t,e,n,s,r){this.daylight.value=Math.min(1.15,t.townLight*(.56+.44*t.brilliance)),this.delay-=t.dt,this.jetDelay-=t.dt;const o=r>.001?e.y+.03+.42*(1-r):100;this.delay<=0&&(this.emit(e,!1,o),this.delay=Math.max(.052,.155-.048*s)+(this.rng()-.5)*.012),this.jet>0&&(this.jetDelay<=0&&(this.jet>.54||this.jet<.38)&&(this.emit(n,!0,o),this.jetDelay=.025),this.jet-=t.dt);let a=0;for(const c of this.puffs){if(c.age>=c.duration)continue;c.age+=t.dt;const l=Math.min(1,c.age/c.duration),h=c.point;h.addScaledVector(c.velocity,t.dt),h.x-=t.dt*l*.24,h.z+=Math.cos(l*5+c.swirl)*l*t.dt*.19;const u=.103+c.size*l**.75,f=c.alpha*(1-l)**1.55*Xn(0,.05,c.age)*Xn(0,.28,c.heightLimit-h.y);f>.002&&(this.poses.setXYZW(a,h.x,h.y,h.z,u),this.shapes.setXYZW(a,f,c.swirl+l*Math.sin(c.swirl)*1.45,c.swirl*6,l*1.22),a++)}this.poses.needsUpdate=!0,this.shapes.needsUpdate=!0,this.cloud.instanceCount=a}}function b_(i,t,e,n){const s=Vs(i,"North Pole Halt");s.applyMatrix4(t.frame(bl));const r=new We,o=new We,a=new qr,c=zi(87),l=Rt(9516076,.72,.035),h=Rt(1394745,.63,.1),u=Rt(16768942,.72,.03),f=Rt(6972777,.81,.03),d=en(16758881,1.34),p=I(0,0,-1),_=(b,E,C)=>{const w=Math.atan2(C,b),S=Math.hypot(b,C);for(const P of Ot){const F=-w*P;r.box(T.dark,P*b*.5,C*.5,0,S+.103,.135,E,F),r.box(h,P*b*.5,C*.5+.075,0,S+.123,.117,E+.033,F),r.beveled(T.snow,P*b*.5,C*.5+.195,0,S+.174,.221,E+.143,.1,F),r.rod(T.snow,I(b*P,.18,-E*.5),I(b*P,.18,E*.5),.135,10);for(const H of Ot)r.box(T.oak,P*b*.5,C*.5,H*(E*.5+.041),S+.109,.13,.09,F),r.box(u,P*b*.5,C*.5-.045,H*(E*.5+.093),S+.078,.045,.023,F)}r.rod(T.snow,I(0,C+.18,-E*.5),I(0,C+.18,E*.5),.137,10,.137,!0)};r.beveled(f,0,-.048,2.49,7.31,.431,3.35,.035),r.box(T.oak,0,.165,2.49,7.36,.104,3.367),r.beveled(T.snow,0,.229,2.476,7.38,.061,3.394,.03),r.box(T.wood,0,.257,1.593,5.611,.035,1.17);for(let b=0;b<28;b++)o.box(b%2?T.oak:T.wood,-2.694+b*.199,.275,1.591,.188,.032,1.156);for(let b=0;b<19;b++)o.box(b%2?Rt(8287347):f,-3.43+b*.381,.036,.815,.369,.197,.061),r.box(T.gold,-3.45+b*.384,.177,.783,.226,.038,.036);r.box(l,0,1.19,3.015,4.733,1.861,2.03),r.box(T.dark,0,.426,3.015,4.831,.314,2.081);for(const b of Ot){const E=3.015+b*1.028;for(let w=-11;w<=11;w++){const S=w*.204;r.box(w%2?Rt(10501681):l,S,1.327,E,.197,1.493,.037),w%4===0&&r.box(T.dark,S,1.23,E+.046*b,.08,1.912,.097)}r.box(T.oak,0,1.936,E,4.844,.155,.155),r.box(u,0,.565,E+.041*b,4.759,.075,.08);for(const w of Ot){const S=w*1.414;r.box(T.oak,S,1.236,E+.05*b,1.061,1.161,.129),r.beveled(d,S,1.25,E+.115*b,.907,.943,.083,.035),r.box(u,S,1.29,E+.166*b,.957,.046,.045);for(const P of Ot)r.box(T.wood,S+P*.167,1.264,E+.168*b,.039,.97,.039);r.box(h,S,.745,E+.123*b,1.146,.081,.246),r.beveled(T.snow,S,.793,E+.193*b,1.119,.065,.133,.026),r.box(u,2.342*w,1.199,E,.122,1.868,.153)}r.box(u,0,1.054,E+b*.079,.986,1.649,.111),r.box(h,0,1.032,E+b*.126,.873,1.573,.104),r.box(T.gold,0,1.357,E+b*.178,.582,.737,.035),r.box(d,0,1.357,E+b*.207,.509,.671,.025),r.box(h,0,1.393,E+b*.224,.534,.032,.026),r.box(T.oak,0,.625,E+b*.196,.654,.431,.039),r.disc(T.brass,I(-.311,.967,E+b*.206),At,.045,.11,9),r.box(l,b*2.363,2.057,3.01,.065,.237,2.062),r.face(T.oak,I(2.371*b,2.037,3.01+b),I(2.371*b,2.037,3.01-b),I(2.371*b,3.082,3.01)),r.box(T.oak,b*2.362,1.231,3.01,.139,1.165,1.06),r.box(d,b*2.44,1.248,3.01,.032,.962,.892),r.box(u,b*2.471,1.283,3.01,.061,.044,1.019),r.box(T.wood,b*2.475,1.264,3.01,.042,.978,.054);const C=new Ct().makeRotationY(Math.PI*.5*b).setPosition(2.468*b,0,3.01);o.at(C,()=>{for(let w=-6;w<=6;w++){const S=1.316+w*.119;for(const P of Ot)o.box(w%2?l:Rt(10436911),.757*P,S,-.091,.45,.112,.073)}for(const w of Ot){o.box(u,.486*w,1.275,.026,.056,1.025,.074),o.box(h,.581*w,1.273,-.028,.096,1.133,.059);for(let S=-3;S<=3;S++)o.box(T.sage,.581*w,1.274+.127*S,.011,.106,.083,.027,0,-.18);o.box(T.wood,.231*w,1.29,.028,.023,.954,.048),o.box(T.oak,w*.844,1.628,-.082,.13,.752,.107)}o.box(T.oak,0,1.849,0,1.357,.105,.164),o.box(u,0,1.792,.039,1.125,.066,.092),o.beveled(T.snow,0,1.91,.021,1.343,.092,.187,.042),o.box(T.fir,0,.766,.071,1.21,.166,.229),o.box(T.brass,0,.81,.19,1.23,.027,.021);for(let w=-5;w<=5;w++)o.ellipse(w%2?T.fir:T.sage,w*.108,.869,.108,.115,.098+c()*.052,.102,7,4,c()-.5),o.ellipse(w%2?T.berry:T.scarlet,w*.108+.026,.912+c()*.025,.201,.034,.033,.034,7,3),w%2&&o.ellipse(T.snow,w*.109-.031,.953,.118,.109,.047,.081,8,4);o.box(u,0,2.108,-.062,2.205,.057,.159);for(const w of Ot)o.box(h,.632*w,2.315,-.074,.097,.648,.091,-w*.66),o.box(T.brass,.578*w,2.518,-.027,1.32,.051,.043,-w*.734),o.box(T.oak,.293*w,2.384,-.046,.079,.511,.087);o.disc(T.gold,I(0,2.456,.023),At,.268,.063,24),o.disc(T.garnet,I(0,2.456,.06),At,.239,.034,24),oa(o,"25",I(0,2.448,.095),At,.276,.211,.028,en(16767628,.68)),Yr(o,I(0,2.841,.049),At,.119)});for(let w=-10;w<=10;w++){const S=3.01+.118*w;a.bulb(I(2.736*b,3.203-.108*Math.abs(w),S),.022,w/21,.58,.77),w%3!==0&&o.rod(T.frost,I(b*2.697,3.222-.108*Math.abs(w),S),I(b*2.697,3.117-c()*.184-.108*Math.abs(w),S+.027*c()),.022,6,.003)}}r.at(new Ct().makeRotationY(Math.PI/2).setPosition(0,1.944,3.012),()=>_(1.423,5.372,1.294)),r.box(T.oak,1.612,2.96,3.303,.356,1.052,.363),r.box(T.dark,1.612,3.477,3.303,.442,.135,.427),r.beveled(T.snow,1.612,3.573,3.303,.467,.117,.46,.039),r.disc(T.soot,I(1.612,3.638,3.303),qt,.131,.155,12);for(let b=0;b<4;b++)o.box(T.dark,1.612,3.02+.097*b,3.303,.367,.017,.373);o.disc(T.brass,I(1.612,3.709,3.303),qt,.155,.049,12);const m=s.localToWorld(I(1.612,3.74,3.303));for(let b=0;b<27;b++){const E=-2.59+b*.196;Math.abs(E)<1.09||(o.ellipse(T.snow,E,2.155,1.552,.16+.16*c(),.06+.041*c(),.131+.061*c(),9,4),b%4&&o.rod(T.frost,I(E,2.055,1.481),I(E-.006,1.91-c()*.097,1.474),.024,7,.002))}r.box(h,0,2.025,1.568,5.287,.137,1.274),r.beveled(T.snow,0,2.144,1.574,5.354,.161,1.343,.074),r.box(T.oak,0,1.988,.935,5.332,.179,.143),r.box(u,0,1.912,.897,5.303,.041,.076);for(const b of Ot){const E=2.406*b;r.box(T.dark,E,1.125,1.134,.132,1.748,.143),r.box(u,E,.455,1.134,.193,.375,.201),r.box(h,E,.647,1.134,.212,.073,.215),r.box(T.wood,E-.279*b,1.715,1.134,.748,.079,.092,-.772*b),r.box(T.oak,E,1.704,1.422,.079,.099,.798,0,-.68),r.box(T.ivory,E,1.683,1.134,.163,.095,.16),r.box(l,E,1.131,.997,.041,.756,.041),r.disc(T.amber,I(E,1.271,.959),At,.083,.087,10),sa(o,E,1.513,.98,.176)}r.box(l,0,2.381,1.604,1.724,.756,1.739),r.face(T.oak,I(.856,2.706,.733),I(-.856,2.706,.733),I(0,3.448,.733)),r.at(new Ct().makeTranslation(0,2.568,1.619),()=>_(1.006,2.125,.934)),r.disc(T.iron,I(0,2.779,.691),At,.333,.091,32),r.disc(T.gold,I(0,2.779,.627),At,.301,.07,30),r.disc(en(16764290,.898),I(0,2.779,.586),At,.266,.033,48);for(let b=0;b<12;b++){const E=He*b/12;r.box(T.soot,.226*Math.cos(E),2.779+.226*Math.sin(E),.557,.045,.019,.017,E)}const g=I(0,2.779,.548);o.hoop(T.dark,I(0,2.779,.563),At,.257,.011,40);for(let b=0;b<60;b++){if(b%5===0)continue;const E=He*b/60;o.box(T.dark,.231*Math.cos(E),2.779+.231*Math.sin(E),.558,.016,.006,.011,E)}const v=new Ct().makeRotationY(Math.PI).scale(I(.44,.44,.44)).setPosition(g),{needles:x,tick:y}=Nd([{frame:v,r:.519}]);x.name="Station clock • escapement",s.add(x),r.disc(T.brass,I(0,2.779,.523),At,.022,.049,12),r.beveled(T.brass,0,2.193,.761,2.164,.461,.139,.044),r.box(T.garnet,0,2.193,.68,2.067,.378,.035),oa(r,"NORTH POLE",I(0,2.192,.643),p,1.811,.221,.023,en(16767886,.81));for(const b of Ot){const E=P=>I(b*(.066+P*.206),1.931-.195*Math.sin(Math.PI*P/12),.833);for(let P=0;P<12;P++)r.rod(T.pine,E(P),E(P+1),.051,7),a.bulb(E(P).add(I(0,-.056,-.031)),.028,P/24,.521+P*.014,.86);for(let P=0;P<11;P++){a.bulb(I(b*(.03+P*.1),3.443-.093*P,.495),.025,P/33,.433+.011*P,.84);const F=b*(1.24+P*.136);o.rod(T.frost,I(F,2.064,.915),I(F,1.948-c()*.147,.915),.025,6,.002)}r.disc(T.iron,I(3.19*b,.954,1.23),qt,.046,1.451,9),r.disc(T.brass,I(3.19*b,1.556,1.23),qt,.129,.087,8),r.disc(en(16762226,2.142),I(3.19*b,1.737,1.23),qt,.101,.296,8,.135),r.disc(T.fir,I(3.19*b,1.93,1.23),qt,.181,.116,8,.041),r.ellipse(T.snow,3.19*b,1.97,1.23,.141,.067,.137,8,4);const C=3.19*b;o.disc(T.iron,I(C,.4,1.23),qt,.108,.274,10,.062);for(const P of[.3,.57,1.17,1.43])o.disc(T.gold,I(C,P,1.23),qt,P<.4?.126:.069,.029,12);o.disc(T.iron,I(C,1.896,1.23),qt,.164,.039,8),o.disc(T.brass,I(C,1.926,1.23),qt,.179,.023,8),o.disc(T.brass,I(C,2.044,1.23),qt,.027,.112,7),o.ellipse(T.gold,C,2.096,1.23,.043,.046,.043,8,4);for(let P=0;P<6;P++){const F=P*He/6;o.rod(T.iron,I(C+.109*Math.cos(F),1.586,1.23+.109*Math.sin(F)),I(C+.139*Math.cos(F),1.886,1.23+.139*Math.sin(F)),.013,5)}for(let P=0;P<11;P++)o.ellipse(P%2?T.sage:T.pine,C+.055*Math.cos(P*1.38),1.206+P*.031,1.23+.055*Math.sin(P*1.38),.051,.065,.052,6,3,P*.19);sa(o,C,1.466,1.137,.129),a.bulb(I(C,1.723,1.102),.061,.03,.55,.59);const w=new Ct().makeRotationY(Math.PI*.5*b).setPosition(2.995*b,0,2.91);r.at(w,()=>{for(let P=-1;P<=1;P++)r.box(P?T.oak:T.wood,0,.568,P*.126,1.29,.061,.116),r.box(P?T.wood:T.oak,0,.782+P*.113,-.195,1.29,.103,.05);for(const P of Ot)r.box(T.iron,.503*P,.416,0,.063,.32,.289),r.box(T.iron,.503*P,.718,-.2,.058,.497,.08);r.beveled(T.snow,0,.956,-.189,1.312,.058,.105,.026)}),o.at(w,()=>{for(const P of Ot){const F=P*.535;o.rod(T.iron,I(F,.756,-.18),I(F,.715,.132),.021,8),o.rod(T.iron,I(F,.719,.109),I(F,.586,.084),.02,8),o.disc(T.brass,I(F,.711,.136),At,.034,.065,9);for(let H=-1;H<=1;H++)o.disc(T.brass,I(F,.782+H*.113,-.162),At,.013,.014,6)}o.ellipse(T.snow,-.248,.595,.032,.311,.036,.148,9,4),o.ellipse(T.snow,-.364,.593,.057,.26,.041,.123,9,4)});const S=Rt(b===1?9388070:4676943,.62,.06);o.at(new Ct().makeRotationY(b*1.06).setPosition(3.014*b,.26,3.774),()=>{o.beveled(S,0,.196,0,.583,.385,.271,.035),o.box(T.dark,0,.282,0,.592,.026,.285);for(const P of Ot){o.box(T.oak,.169*P,.194,0,.065,.396,.283),o.box(T.gold,.17*P,.241,.154,.083,.071,.022),o.box(T.dark,.17*P,.239,.169,.044,.036,.008),o.box(T.brass,.081*P,.407,0,.036,.062,.052);for(const F of[.054,.336])o.box(T.brass,.248*P,F,.124,.081,.076,.037)}o.box(T.dark,0,.438,0,.19,.042,.048),o.box(u,.065,.316,.159,.078,.119,.012,-.41)}),ra(o,2.92*b,.257,1.847,.361,.34,.44,b+2,.14),ra(o,3.337*b,.257,1.84,.316,.479,.377,b+4,-.22)}Jl(o,I(0,1.419,1.713),p,.235),r.mesh(s,e,"Ticket office, bell clock, timber canopy",!0),n.track(o.mesh(s,e,"Platform planks, icicles and passenger luggage"),t.at(bl,1.3,1.4),34),a.attach(s,"Station garlands"),Fi(s,0,1.323,9,6,1516860,.56,!1,.031-Ue);const M=Fi(s,0,.388,7.89,3.66,16755792,.391,!0,.156-Ue);return{bulbs:a,glow:M,flue:m,tick:y}}const Ti=[Rt(7630448,.77),Rt(8943474,.82),Rt(8419195,.81),Rt(6711667,.73)],Ml=Rt(12551770,.59),ru=Rt(11574151,.72),es=Rt(4739166,.72,.13),ou=Rt(5328466,.88),M_=Rt(7685436,.83),wl=Rt(11247766,.72),w_=Rt(6264499,.24,.31);function Nn(i,t,e,n,s,r,o){e>0?i.face(t,n,s,r,o):i.face(t,o,r,s,n)}function S_(i,t,e,n){const s=zi(797),r=(h,u,f)=>i.at(Ii+h,u,f),o=2.23,a=h=>-.718+.365*Math.sqrt(Math.max(0,1-(h/1.04)**2));for(let h=0;h<36;h++){const u=o*(h/18-1),f=o*((h+1)/18-1);t.face(es,r(u,a(u),1.125),r(u,a(u),-1.125),r(f,a(f),-1.125),r(f,a(f),1.125)),t.face(Ti[2],r(u,-.145,-1.125),r(u,-.145,1.125),r(f,-.145,1.125),r(f,-.145,-1.125));for(const d of Ot){const p=1.125*d;Nn(t,es,d,r(u,a(u),p),r(f,a(f),p),r(f,-.14,p),r(u,-.14,p)),t.rod(T.wood,r(u,-.136,p),r(f,-.136,p),.062,6)}}for(const h of Ot){const u=1.041*h,f=d=>{const p=Math.PI*(1-d/15);return[Math.cos(p),Math.sin(p)]};for(let d=0;d<15;d++){const[p,_]=f(d+.03),[m,g]=f(d+.97),v=d===7?1.282:1.222;Nn(t,d===7?Ml:wl,h,r(p*1.043,-.707+_*.362,u*1.093),r(m*1.043,-.707+g*.362,u*1.093),r(m*v,-.707+g*.501,u*1.093),r(p*v,-.707+_*.501,u*1.093))}for(const d of Ot)for(let p=0;p<3;p++)for(let _=0;_<3;_++){const m=(1.372+_*.323)*d;t.at(i.frame(Ii+m),()=>{t.box(Ti[(p+_)%4],0,-.581+p*.168,h*1.086,.312,.157,.121)})}for(let d=0;d<=8;d++){const p=o*(d/4-1),_=r(p,-.111,u);if(t.rod(T.berry,_,r(p,.415,u),.053,7),t.disc(T.gold,r(p,.355,u),qt,.068,.053,8),t.ellipse(T.snow,...r(p,.453,u).toArray(),.071,.052,.071,8,4),(d===8||d===0)&&(t.rod(T.fir,r(p,.346,u),r(p,1.105,u),.052,8,.036),t.disc(T.brass,r(p,1.079,u),qt,.128,.077,8),t.disc(T.light,r(p,1.246,u),qt,.092,.277,8,.13),t.disc(T.fir,r(p,1.444,u),qt,.17,.131,8,.036),t.ellipse(T.snow,...r(p,1.484,u).toArray(),.14,.057,.139,8,4),n.bulb(r(p,1.234,u+h*.126),.071,.41,.53,.84)),d===8)continue;const m=p+o/4;t.rod(T.berry,r(p,.388,u),r(m,.388,u),.047,6),t.rod(T.snow,r(p,.433,u),r(m,.433,u),.056,7),t.rod(T.wood,r(p,-.029,u),r(m,.313,u),.033,6),t.rod(T.wood,r(p,.313,u),r(m,-.029,u),.033,6),t.rod(T.brass,r(p,-.035,u),r(m,-.035,u),.025,6);for(let g=0;g<3;g++){const v=g/3;n.bulb(r(p+(m-p)*v,.317-.065*Math.sin(v*Math.PI),u+h*.057),.028,(d+v)/9,.53+d*.021,.79)}}}const c=-.485-Ue+.029,l=i.frame(Ii);t.at(l,()=>{t.ellipse(w_,0,c-.025,0,1.037,.024,2.89,24,4),t.ellipse(Rt(8761026,.3,.17),.07,c-.023,.02,1.182,.018,3.021,23,4);for(const h of Ot)for(let u=0;u<9;u++){const f=h*(1.13+u*.212);for(const d of Ot){const p=d*(.98+.095*s())*Math.sqrt(Math.max(.1,1-(f/3)**2));t.ellipse(T.snow,p,c-.031,f,.257+s()*.19,.121+s()*.065,.28,8,4)}}for(const h of Ot)t.ellipse(T.snow,0,c-.023,h*2.918,.674,.114,.308,9,4)}),e.at(l,()=>{const h=Rt(11194076,.51,.13);for(const u of Ot)for(let f=0;f<7;f++){const d=s()-.5,p=u*(1.3+1.26*s());e.rod(h,I(d,c+.002,p),I(d+.08,c+.002,p-.19),.006,4)}})}function E_(i,t,e,n){const c=(v,x,y)=>i.at(gn+v,x,y),l=(v,x,y=0)=>c(v,1.436+(1.029+y)*Math.sin(x),(1.135+y)*Math.cos(x)),f=Rt(3420993,.85,.02,.046),d=Rt(2959926,.91,.02,.053),p=[2,5,8].map(v=>2.098*(2*v/10-1)),_=(v,x)=>{const y=Math.min(...p.map(M=>(v-M)**2));return Math.exp(-2.03*(y+(1.22-x)**2))},m=(v,x,y)=>{const M=_(v,x),b=M>.27?y?6768701:6573123:y?4276561:4802135;return Rt(b,.836,.076,.156+M*1.37)};for(const v of Ot){const x=1.123*v;for(let y=0;y<6;y++){const M=1.436-(6-y)*.248;for(let b=0;b<10;b++){const E=-2.098-.244*(y%2)+b*.486,C=Math.max(-2.098,E)+.005,w=Math.min(2.098,E+.486)-.005;if(w-C<.07)continue;const S=m((C+w)/2,M+.124,(b+y)%3>0);Nn(e,S,-v,c(C,M+.006,x),c(w,M+.006,x),c(w,M+.241,x),c(C,M+.241,x))}}}for(let v=0;v<10;v++){const x=2.098*(2*v/10-1),y=2.098*(2*(v+1)/10-1);for(let M=0;M<16;M++){const b=Math.PI*M/16,E=Math.PI*(M+1)/16;t.face((v+M)%3?f:d,l(x,b),l(x,E),l(y,E),l(y,b));const C=m((x+y)/2,1.436+1.029*Math.sin((b+E)/2),(v+M)%3===0);e.face(C,l(x+.009,b+.005,-.018),l(x+.009,E-.005,-.018),l(y-.009,E-.005,-.018),l(y-.009,b+.005,-.018)),t.face(Ti[(v+M)%4],l(x,b,.378),l(y,b,.378),l(y,E,.378),l(x,E,.378))}for(const M of Ot){const b=M*1.135;if(Nn(t,d,M,c(x,-.239,b),c(x,1.436,b),c(y,1.436,b),c(y,-.239,b)),Nn(t,Ti[v%4],M,c(x,-.239,b+M*.378),c(y,-.239,b+M*.378),c(y,1.436,b+M*.378),c(x,1.436,b+M*.378)),t.rod(es,c(x,.135,b*.93),c(y,.135,b*.93),.069,6),t.rod(M_,c(x,.89,b*.98),c(y,.89,b*.98),.048,6),v%2===0)for(let E=0;E<5;E++){const C=.123+E*.281,w=b+M*.386;Nn(e,Ti[((v>>1)+E)%4],M,c(x+.013,C-.131,w),c(y+.407,C-.131,w),c(y+.407,C+.131,w),c(x+.013,C+.131,w))}}if(v===2||v===5||v===8){for(let M=0;M<16;M++){const b=Math.PI*M/16,E=Math.PI*(M+1)/16;t.rod(es,l(x,b,-.013),l(x,E,-.013),.057,5)}for(const M of Ot){const b=M*1.074;t.rod(es,c(x,-.212,b),c(x,1.436,b),.072,6),t.disc(T.gold,c(x,1.088,b*.912),qt,.098,.063,8),t.disc(en(16755799,2.58),c(x,1.238,b*.904),qt,.084,.255,12),t.disc(T.fir,c(x,1.378,b*.904),qt,.12,.082,9,.064),t.disc(T.gold,c(x,1.338,b*.904),qt,.094,.032,11),t.rod(T.brass,c(x,1.099,b*.904),c(x,1.099,b*1.042),.03,7);for(const E of Ot){const C=b*.855,w=.067*E;e.rod(T.brass,c(x+w,1.116,C),c(x+w,1.353,C),.009,5)}}}}for(const v of Ot){const x=2.098*v;for(const y of Ot)t.at(i.frame(gn+x),()=>{const M=y*1.329;t.box(ou,0,.619,M,.164,1.654,.417);for(let b=0;b<7;b++)t.box(b%2?ru:wl,.092*v,-.071+.226*b,M,.188,.216,.426);t.box(Ml,.021*v,1.435,M,.384,.126,.511),t.beveled(T.snow,.051*v,1.515,M,.364,.091,.504,.04),t.box(es,.081*v,.003,M,.309,.268,.498),t.disc(T.dark,I(.254*v,.994,M),qt,.102,.332,8),t.disc(T.light,I(.255*v,1.03,M),qt,.107,.221,8),t.disc(T.iron,I(.255*v,1.17,M),qt,.149,.131,8,.058)}),n.bulb(c(x+.36*v,1.04,y*1.323),.071,.4,.51,.79);for(let y=0;y<19;y++){const M=W=>Math.PI*W/19,b=M(y),E=M(y+1);Nn(t,ou,v,l(x,b),l(x,E),l(x,E,.389),l(x,b,.389));const C=x+v*(y===9?.233:.167),w=y===9?.438:.363,S=(W,X)=>l(C,W,X),P=M(y+.026),F=M(y+.974);Nn(t,y===9?Ml:y%2?wl:ru,v,S(P,-.022),S(F,-.022),S(F,w),S(P,w)),Nn(t,es,v,l(x,P,-.022),l(x,F,-.022),S(F,-.022),S(P,-.022)),Nn(t,Ti[0],v,l(x,P,w),S(P,w),S(F,w),l(x,F,w));const H=l(x+.233*v,(b+E)/2,.166);n.bulb(H,.037,y/19,.429+y*.014,.86),y>=2&&y<=16&&t.rod(T.snow,S(P,w+.023),S(F,w+.023),.064,7)}t.at(i.frame(gn+x),()=>{t.disc(T.berry,I(.241*v,2.678,0),me,.197,.082,19),t.disc(T.gold,I(.293*v,2.678,0),me,.153,.045,21),t.disc(T.berry,I(.323*v,2.678,0),me,.128,.021,18),Yr(t,I(.34*v,2.678,0),I(v,0,0),.109)})}t.shell(T.snow,26,18,(v,x)=>{const y=(x*2-1)*2.143,M=(.977-.954*v)*Math.PI,b=.494+.084*Math.sin(x*Math.PI)+.03*Math.sin(v*13+x*16);return l(y,M,b)}),t.shell(T.frost,12,17,(v,x)=>{const y=(x*2-1)*2.037,M=1.632+.04*Math.cos(12*x)-1.883*v+.147*Math.sin(v*6+x*4);return c(y,M,1.493+v*(2.451+.223*Math.sin(12*x)))});for(const v of Ot){const x=v*2.036,y=[c(x,-.24,1.429),c(x,1.584,1.426),c(x,1.223,2.273),c(x,-.219,4.06)];Nn(t,Ti[0],v,y[0],y[1],y[2],y[3])}const g=zi(5717);for(let v=0;v<19;v++){const x=(g()-.5)*4.12,y=1.595+g()*1.919,M=c(x,1.41-.72*(y-1.53),y);t.ellipse(Ti[v%4],M.x,M.y,M.z,.459,.417,.49,8,4),t.ellipse(T.snow,M.x-.027,M.y+.246,M.z,.425,.224,.415,8,4)}}function T_(i,t,e,n){const s=new We,r=new We,o=new qr;S_(t,s,r,o),n.track(r.mesh(i,e,"Crystals on the creek"),t.point(Ii),28),E_(t,s,r,o),n.track(r.mesh(i,e,"Tunnel masonry"),t.point(gn),28),s.mesh(i,e,"The Snow Pass • viaduct and vaulted tunnel",!0),o.attach(i,"Railway lanterns");const a=Fi(i,0,0,8.8,5.62,926266,.53);return a.position.copy(t.at(gn,-Ue+.029,.288)),a.quaternion.setFromRotationMatrix(t.frame(gn)),o}const Mc=1.35,la=.135,au=.504,A_=I(),Bd=I(),Vd=new Ct,cu=new Ct,lu=new Ze,hu=I(),R_=Is.map(i=>new Vn(I(-i.half-.06,0,-.58),I(i.half+.12,i.roof,.58)));function uu(i){const t=new We,e=i===_l;t.disc(T.iron,I(),At,.049,Pr+.039,9);for(const n of Ot){const s=n*Pr*.5,r=s+n*.054;t.disc(T.iron,I(0,0,s),At,i,.096,22),t.disc(T.steel,I(0,0,s-.046*n),At,i+.019,.021,22),t.disc(T.soot,I(0,0,r),At,i*.86,.028,19),t.hoop(T.steel,I(0,0,r),At,i*.93,.016,22,5),t.hoop(e?T.scarlet:T.brass,I(0,0,r+.014*n),At,i*.79,.017,18,5);const o=e?6:5;for(let a=0;a<o;a++)t.box(e?T.berry:T.iron,0,0,r+.025*n,i*1.58,.026,.02,Math.PI*a/o);if(t.disc(T.brass,I(0,0,r+.026*n),At,i*.267,.048,10),t.disc(T.black,I(0,0,r+.056*n),At,i*.108,.018,8),e){const a=n>0?la:0,c=n<0?la:0;t.disc(T.scarlet,I(-a,-c,r+.018*n),At,.075,.047,10),t.disc(T.gold,I(a,c,r+.051*n),At,.05,.084,10),t.disc(T.steel,I(a,c,r+.107*n),At,.03,.054,8)}}return t}function dr(i,t,e,n){const s=Bd.subVectors(n,e),r=s.length();lu.setFromUnitVectors(me,s.normalize()),hu.set(r,1,1),i.setMatrixAt(t,Vd.compose(e,lu,hu))}class C_{constructor(t,e,n,s){this.path=e,this.railFinish=s;const r=Vs(t,"Nord Express • No. 25");this.mist=new y_(r);const o=new $l({color:9747921,roughness:.19,metalness:.12,clearcoat:1,clearcoatRoughness:.13,envMapIntensity:1.57,transparent:!0,opacity:.133,depthWrite:!1});for(const h of Is){const u=Vs(r,h.name);u.matrixAutoUpdate=!1;const f=I();this.train.push({pose:u.matrix,group:u,center:f});const{m:d,fine:p,glass:_}=T3(h);if(h.name==="engine"||h.name==="saloon"||h.name==="observation"){const m=new ne(_.finish(),o);m.name="Reflective carriage glazing",u.add(m)}d.mesh(u,this.finish,h.name+" • coachwork"),n.track(p.mesh(u,this.finish,h.name+" • fittings"),f,28),(h.name==="engine"||h.name==="saloon"||h.name==="observation")&&this.under.push(Fi(u,0,0,h.half*2.62,4.15,16746028,.215,!0,-.105))}this.bulbs.bulb(xd.clone().addScaledVector(me,.016),.104,.1,0,.62,16767889),this.bulbs.attach(this.train[0].group,"Headlamp • warm beam"),this.beam=Fi(r,0,0,4.13,2.78,16755535,.49,!0),this.beam.matrixAutoUpdate=!1,this.axle=uu(_l).instances(r,this.finish,"Driving wheels",3),this.bogie=uu(Ph).instances(r,this.finish,"Bogie wheelsets",9);const a=new We;a.box(T.iron,.5,0,0,1,.063,.082),this.couplings=a.instances(r,this.finish,"Couplings",4);const c=new We;c.box(T.steel,.5,0,0,1,.051,.031),c.box(T.brass,.5,0,0,.826,.023,.041),this.levers=c.instances(r,this.finish,"Coupled crank pins",4);const l=new We;l.box(T.steel,.5,0,0,1,.039,.032),l.box(T.bright,.5,0,0,.77,.017,.036),this.rods=l.instances(r,this.finish,"Crosshead pistons",4),this.pose()}path;railFinish;finish=ia("No. 25 • enamel, brass, windows");bulbs=new qr;mist;train=[];axle;bogie;levers;rods;couplings;pins=Array.from({length:6},()=>I());wheel=new Ct;sweep=new Ct;beam;under=[];previousShow=-1;s=-3.2;velocity=Mc;get position(){return this.train[0].center}get engineTransform(){return this.train[0].pose}pose(){let t=0,e=0;for(let n=0;n<Is.length;n++){const s=Is[n],r=this.train[n],o=this.s+s.center;if(this.path.frame(o,s.bogies[s.bogies.length-1],r.pose),r.group.matrixWorldNeedsUpdate=!0,r.center.setFromMatrixPosition(r.pose),this.railFinish.contact.value[n].set(r.center.x,r.center.z,r.pose.elements[0],r.pose.elements[2]),n){const a=I(Is[n].half-.009,.346,0).applyMatrix4(r.pose),c=I(-Is[n-1].half+.009,.346,0).applyMatrix4(this.train[n-1].pose);dr(this.couplings,n-1,a,c)}for(const a of s.bogies){const c=!n&&a<.7,l=c?_l:Ph;this.path.frame(o+a,.025,this.wheel),cu.makeRotationZ(-this.s/l).setPosition(0,l,0),this.wheel.multiply(cu),c?(this.axle.setMatrixAt(t,this.wheel),this.pins[t].set(la,0,au).applyMatrix4(this.wheel),this.pins[t+3].set(0,la,-au).applyMatrix4(this.wheel),t++):this.bogie.setMatrixAt(e++,this.wheel)}}for(let n=0;n<2;n++){const s=n*3,r=n?-1:1;dr(this.levers,n*2,this.pins[s],this.pins[s+1]),dr(this.levers,n*2+1,this.pins[s+1],this.pins[s+2]);const o=A_.copy(this.pins[s+1]),a=Bd.copy(o).applyMatrix4(Vd.copy(this.train[0].pose).invert()),c=a.x+Math.sqrt(.803**2-(a.y-.294)**2),l=I(c,.294,.557*r).applyMatrix4(this.train[0].pose),h=I(.874,.294,.557*r).applyMatrix4(this.train[0].pose);o.z+=.042*r*this.train[0].pose.elements[10],o.x+=.042*r*this.train[0].pose.elements[8],dr(this.rods,n*2,o,l),dr(this.rods,n*2+1,l,h)}for(const n of[this.axle,this.bogie,this.levers,this.rods,this.couplings])n.instanceMatrix.needsUpdate=!0;this.path.frame(this.s+2.69,.55,this.beam.matrix),this.beam.matrix.multiply(this.sweep.makeTranslation(0,-.04,0)),this.beam.matrixWorldNeedsUpdate=!0}whistle(){this.mist.whistle()}update(t,e,n){const s=t.showTime,r=4.15;if(s>=r){this.previousShow<r&&this.mist.clear();const c=Math.max(0,s-12.65),l=1.24,h=Math.exp(-c/l);this.s=-13.03+1.42*(c-l*(1-h)),this.velocity=1.42*(1-h)}else{const c=(e?n:0)*Mc,l=this.velocity;this.velocity+=(c-this.velocity)*(1-Math.exp(-t.dt*(c>l?1.14:1.66))),this.velocity<.003&&(this.velocity=0),this.s+=t.dt*(this.velocity+l)/2}this.previousShow=s,this.pose();const o=s>=0?Math.max(t.townLight,Xn(11.55,12.8,s)):t.townLight;this.railFinish.gain.value=this.finish.gain.value=o*t.brilliance,this.bulbs.update(t,"steady",o),this.beam.material.opacity=.157*o*t.brilliance;for(const c of this.under)c.material.opacity=.086*o*t.brilliance;const a=1-Xn(2.48,3.45,Math.abs(this.path.distance(this.s+.73,gn)));this.mist.update(t,y3.clone().applyMatrix4(this.train[0].pose),b3.clone().applyMatrix4(this.train[0].pose),this.velocity,a)}gateway(t,e,n){const s=Mc*n,r=s>this.velocity?1.14:1.66,o=s*e+(this.velocity-s)*(1-Math.exp(-r*e))/r,a=this.s,c=u=>t==="train"?.291:4.47-1.17*(1-Xn(4.38,10.65,Math.abs(this.path.distance(u,gn)+2.03))),l=a+o,h=this.path.distance(l+c(l),gn);if(!(h<-2.82||h>3.05+o*.35))return(u,f)=>{const d=e>0?this.s:a,p=d+c(d),_=(3.14-this.path.distance(p,gn))*f,m=this.path.point(p+_).sub(this.path.point(p));return{eye:u.eye.clone().add(m),target:u.target.clone().add(m),fov:u.fov}}}shot(t){if(t==="train"){const _=I(.291,2.041,-.484).applyMatrix4(this.train[0].pose),m=this.path.at(this.s+4.67,1.099,-.11);return{eye:_,target:m,fov:65}}const e=this.path.distance(this.s,gn),n=1-Xn(4.38,10.65,Math.abs(e+2.03)),s=this.s+4.47-n*1.17,r=(_,m,g)=>1-Xn(m,g,Math.abs(this.path.distance(s,_))),o=r(0,3.72,9.76),a=r(this.path.length*.5,7.85,13.67),c=r(Ii,1.29,4.63),l=r(bl,3.68,8.33),h=(1-n)*(.131+3.23*o-2.2*a+1.265*c),u=Xn(2.69,7.1,this.path.distance(s,gn)),f=3.16-1.76*n+l*1.1+a*1.28*u+c*.58,d=this.path.at(s,f,h),p=this.path.at(this.s-1.186+.72*n,.843+.175*n);return{eye:d,target:p,fov:52+n*7}}pick(t){const e=new $s,n=new Ct,s=I();let r=1/0;for(let o=0;o<this.train.length;o++){const a=this.train[o];if(e.copy(t.ray).applyMatrix4(n.copy(a.pose).invert()),!e.intersectBox(R_[o],s))continue;const c=s.distanceTo(e.origin);c<t.near||c>t.far||(r=Math.min(c,r))}return isFinite(r)?r:null}}const pn=14,Ye=4.25,fn=5.25,Ke=He/pn,ha=-.27,du=He/83,xr=1.72,fu=I(9.3-.74*Math.sin(ha),0,-5.7-.74*Math.cos(ha)),P_=new Vn(I(-.46,-.831,-.46),I(.46,.031,.46));function pu(i,t){return .5*(i+t+Math.hypot(i-t,.029))}function pe(i,t,e){return I(Math.cos(t)*i,Math.sin(t)*i,e)}function L_(i,t,e,n,s,r){const a=I(t,e,n+r*.32*s);function c(l){const h=l*Math.PI/8,u=s*(l%2===0?1:.41);return I(t+u*Math.cos(h),e+u*Math.sin(h),n)}for(let l=0;l<16;l++)i.face(l%2?T.bright:T.brass,a,c(l),c(l+r))}function D_(i){const t=new We,e=i?Rt(16770740,.349,.21,.244):Rt(14625593,.336,.23,.267),n=i?T.berry:T.garnet,s=i?Rt(13311532,.361,.18,.271):Rt(16770741,.342,.21,.387);t.box(T.fir,0,-.79,0,.69,.07,.73),t.box(e,0,-.66,0,.77,.25,.8),t.box(T.gold,0,-.771,0,.786,.029,.815),t.box(n,0,-.539,0,.803,.073,.831),t.box(T.bright,0,-.5,0,.81,.019,.84),t.box(Rt(7419941,.7,.08),0,-.485,0,.74,.038,.758);for(const r of Ot){const o=r*.402;t.box(n,0,-.666,o,.57,.142,.016),t.box(s,0,-.666,o+r*.011,.535,.112,.017),t.disc(T.gold,I(0,-.655,r*.431),At,.075,.017,10),t.disc(en(16758094,2.05),I(0,-.655,r*.443),At,.055,.014,9);for(const a of[-.208,.208])Yr(t,I(a,-.669,.428*r),I(0,0,r),.053);t.box(T.gold,.392*r,-.67,0,.013,.045,.81),t.box(T.brass,r*.394,-.322,0,.027,.385,.031),t.box(T.bright,r*.388,-.423,0,.023,.016,.8),t.box(T.gold,0,-.424,r*.4,.79,.019,.022);for(const a of Ot)t.rod(T.gold,I(.35*a,-.508,.354*r),I(.34*a,-.19,.255*r),.018,5),t.box(n,.35*a,-.648,r*.406,.042,.235,.021),t.disc(T.light,I(.349*a,-.538,.423*r),At,.026,.026,6)}t.box(T.garnet,0,-.423,-.249,.602,.081,.247),t.box(en(16758360,.663),0,-.36,-.359,.598,.183,.055),i&&Kl(t,I(.096,-.393,-.215),1,3,.714),t.box(en(16760677,1.57),0,-.201,0,.657,.035,.752),t.box(n,0,-.154,0,.883,.062,.892),t.beveled(T.gold,0,-.184,0,.888,.024,.903,.01),t.box(T.scarlet,0,-.122,0,.766,.076,.832),t.beveled(T.snow,0,-.085,0,.922,.097,.94,.046),t.ellipse(T.snow,.037,-.051,-.019,.353,.06,.414,10,4),t.disc(T.iron,I(0,-.02,0),At,.054,1.085,8);for(const r of Ot){t.box(n,0,-.09,.47*r,.11,.166,.04),t.disc(T.brass,I(0,-.026,.494*r),At,.07,.024,9);for(const o of Ot)t.disc(T.light,I(.35*o,-.16,.47*r),At,.042,.019,8),t.disc(T.light,I(.174*o,-.16,.47*r),At,.03,.019,7)}return t}class I_{constructor(t){this.phase=t}phase;angle=0;omega=0;matrix=new Ct;update(t,e,n,s,r){const o=t+this.phase,a=Math.sin(o),c=Math.cos(o),l=-Ye*(c*e*e+a*n),h=.117*Math.sin(1.63*r+this.phase*5)+.046*Math.sin(3.3*r+this.phase);this.omega+=((-9.81*Math.sin(this.angle)-l+h)/.54-this.omega*1.42)*s,this.angle+=this.omega*s,this.matrix.makeRotationZ(this.angle).setPosition(Ye*c,Ye*a,xr)}}class U_{center=fu.clone().addScaledVector(qt,fn);base;frame;moving;facing=new Ct().makeRotationY(ha).setPosition(this.center);inverse=this.facing.clone().invert();coating=ia("Etoile • wheel enamel and brass");lights=new qr;marquee=new qr;cabins=[];suspensions=[];rotation=.123;speed=du;passenger=0;entry=0;entryCorrection=0;glow;plotClearance(t){const e=I();for(let n=-Ye-.51;n<=Ye+.51;n+=.2){const s=Math.sqrt(Math.max(0,Ye**2-Math.max(0,Math.abs(n)-.52)**2));for(let r=-.78;r<xr+.61;r+=.31)e.set(n,s+.12,r).applyMatrix4(this.facing),t(e.x,e.y,e.z)}}constructor(t,e){this.base=Vs(t,"Étoile • Ferris wheel",fu),this.base.rotation.y=ha,this.frame=Vs(this.base,"Main axle",I(0,fn)),this.moving=Vs(this.frame,"Rotating rims and spokes"),this.glow=Fi(this.base,0,.72,8,5,16755784,.32,!0),Fi(this.base,0,0,7.8,3.9,1583426,.47),this.buildPlatform(),this.buildRotor(e),this.marquee.attach(this.frame,"Stationary arc lights"),this.lights.attach(this.moving,"Four chase circuits");for(let n=0;n<2;n++)this.cabins.push(D_(n===1).instances(this.frame,this.coating,"Snow-topped cabin "+(n+1),pn/2));for(let n=0;n<pn;n++)this.suspensions.push(new I_(Ke*n));this.move(0,0,0),this.board()}buildPlatform(){const t=new We;t.beveled(T.tin,0,.028,.607,6.6,.17,3.814,.068),t.box(T.oak,0,.106,.607,6.395,.034,3.634),t.beveled(T.snow,0,.088,2.456,6.54,.099,.255,.047),t.beveled(T.snow,0,.088,-1.242,6.54,.099,.255,.047);for(const e of Ot){const n=e*.895;for(const s of Ot){const r=s*2.305;t.beveled(Rt(8029075),r,.248,n,.66,.305,.63,.035),t.beveled(T.snow,r,.415,n,.674,.065,.64,.027),t.disc(T.berry,I(r,.486,n),qt,.218,.155,12,.178),t.disc(T.gold,I(r,.56,n),qt,.188,.036,12);const o=I(r,.531,n),a=I(.012*s,fn,n);t.rod(T.berry,o,a,.139,11,.095),t.rod(T.ivory,o.clone().addScaledVector(At,e*.103),a.clone().addScaledVector(At,e*.093),.061,9,.05);for(let l=1;l<8;l++){const h=o.clone().lerp(a,l/8),u=a.clone().sub(o).normalize();t.disc(T.gold,h,u,.155-.006*l,.043,10)}const c=n+e*.165;for(let l=0;l<25;l++){const h=l/25;this.marquee.bulb(I(r*(1-h),(.596-fn)*(1-h),c),.028,.24*h,.04+.56*h,.86)}for(let l=0;l<3;l++){const h=s*(.88+.46*l);t.disc(T.fir,I(h,.353,n),qt,.032,.47,6),t.ellipse(T.gold,h,.593,n,.055,.055,.055,7,4)}t.rod(T.brass,I(s*.88,.534,n),I(s*1.81,.534,n),.025),t.rod(T.gold,I(s*.88,.316,n),I(s*1.81,.316,n),.012),t.rod(T.berry,I(r,.393,n),I(r,.393,0),.082,7),t.rod(T.gold,I(r,.435,n),I(s*1.79,1.54,n),.045)}t.disc(T.berry,I(0,fn,n),At,.413,.31,34),t.disc(T.gold,I(0,fn,e*1.05),At,.376,.066,34),t.disc(T.garnet,I(0,fn,e*1.09),At,.315,.03,32),L_(t,0,fn,e*1.107,.306,e),t.disc(T.light,I(0,fn,e*1.2),At,.091,.021,16);for(let s=0;s<23;s++){const r=s/23;this.marquee.bulb(pe(.349,r*He,e*1.101),.025,r,.01+.09*r,.92)}}t.disc(T.brass,I(0,fn,0),At,.256,1.86,26),t.beveled(T.wood,0,.051,2.596,1.58,.092,.36,.022),t.box(T.scarlet,0,.101,2.603,1.3,.014,.338),t.mesh(this.base,this.coating,"A-frame, station, brass centre",!0)}buildRotor(t){const e=new We,n=new We;for(const s of Ot){const r=.602*s;e.hoop(T.berry,I(0,0,r),At,4.184,.074,112,7),e.hoop(T.ivory,I(0,0,r),At,3.877,.043,112,6),e.hoop(T.brass,I(0,0,r+.056*s),At,4.249,.026,112,5),e.hoop(T.gold,I(0,0,r),At,.812,.047,56,6),e.hoop(T.ivory,I(0,0,r),At,1.143,.032,70,5),e.disc(T.berry,I(0,0,r),At,.462,.128,40),e.hoop(T.bright,I(0,0,r+.068*s),At,.45,.018,42,5);const o=r+.083*s;for(let a=0;a<pn;a++){const c=a*Ke,l=pe(.4,c,r),h=pe(Ye,c,r);e.rod(T.ivory,l,h,.034,7,.044),e.rod(T.gold,pe(.785,c+Ke*.5,r),h,.017,5),e.rod(T.brass,pe(.785,c-Ke*.5,r),h,.017,5);for(const f of Ot)e.rod(T.berry,pe(.44,c,r),pe(1.14,c+f*.5*Ke,r),.026,6),e.rod(T.brass,pe(3.876,c,r),pe(4.18,c+f*.25*Ke,r),.026,6),e.rod(T.berry,pe(4.18,c+f*.25*Ke,r),pe(3.876,c+f*.5*Ke,r),.021,6),n.rod(T.iron,pe(1.14,c,r),pe(4.18,c+f*Ke,r),.0085,4);if(e.disc(T.gold,h,At,.104,.155,11),e.disc(T.berry,pe(Ye,c,r+.092*s),At,.067,.045,9),this.lights.bulb(pe(Ye,c,r+.126*s),.048,a/pn,.79+.1*a/pn,.95),s>0){e.rod(T.brass,h,pe(Ye,c,xr+.1),.053,9),e.rod(T.berry,pe(Ye,c,r+.06),pe(Ye,c,xr-.53),.076,10,.053),e.disc(T.gold,pe(Ye,c,xr-.56),At,.088,.085,12),e.rod(T.iron,pe(Ye,c,-r),h,.038,7),n.rod(T.berry,pe(3.88,c+Ke*.5,-r),pe(3.88,c+Ke*.5,r),.024,6),n.rod(T.gold,pe(4.18,c,-r),pe(4.18,c+Ke*.5,r),.016,5),n.rod(T.gold,pe(4.18,c,r),pe(4.18,c+Ke*.5,-r),.016,5);for(let f=0;f<16;f++){const d=f/16;this.lights.bulb(pe(.7+3.08*d,c,r+.049),.024,a/pn+d*.15,.105+.39*d,.8,16763254)}for(let f=0;f<8;f++){const d=(a+f/8)/pn;this.lights.bulb(pe(3.878,He*d,r+.052),.029,d,.51+.09*d,.92)}}const u=s===1?12:8;for(let f=0;f<u;f++){const d=(a+f/u)/pn;this.lights.bulb(pe(4.182,d*He,o),s===1?.038:.029,d,.6+.23*d,s===1?1:.72,f%3===1?16768145:16759125)}for(let f=0;f<4;f++){const d=(a+f/4)/pn;this.lights.bulb(pe(1.14,d*He,r+.043*s),.028,d,.08+.135*d,s===1?.98:.63)}}}e.mesh(this.moving,this.coating,"Rolling rims and carriage pins"),t.track(n.mesh(this.moving,this.coating,"Tension wires and braces"),this.center,42)}move(t,e,n){for(let s=0;s<pn;s++){const r=this.suspensions[s];r.update(this.rotation,this.speed,e,t,n),this.cabins[s%2].setMatrixAt(Math.floor(s/2),r.matrix)}for(const s of this.cabins)s.instanceMatrix.needsUpdate=!0;this.moving.rotation.z=this.rotation}update(t,e,n,s){this.entry=Math.max(0,this.entry-t.dt/2.6);const r=t.showTime>=0,o=(r?.88:e?n:0)*du,a=this.speed;this.speed+=(o-this.speed)*(1-Math.exp(-t.dt*2.24)),Math.abs(this.speed)<1e-5&&(this.speed=0);const c=(this.speed-a)/Math.max(1e-4,t.dt);this.rotation=(this.rotation+t.dt*(a+this.speed)*.5)%He,this.move(t.dt,c,t.time);const l=r?"chase":s,h=(l==="off"?0:t.wheelLight)*t.brilliance;this.coating.gain.value=h,this.glow.material.opacity=h*.283,this.lights.update(t,l,t.wheelLight),this.marquee.update(t,l,t.wheelLight)}board(){this.passenger=Math.round((He-.435-this.rotation)/Ke+pn)%pn;const t=fn+Ye*Math.sin(this.rotation+this.passenger*Ke)-.311;this.entryCorrection=Math.max(2.88,Math.min(3.53,t))-t,this.entry=1}shot(){const t=this.suspensions[this.passenger],e=I(-.367,-.311,.394).applyMatrix4(t.matrix).applyMatrix4(this.facing);e.y+=this.entryCorrection*this.entry*this.entry*(3-2*this.entry);const n=Math.max(0,Math.min(1,(2.9-e.y)/2.19)),s=I(-.75,4.18+1.15*n*n,.81-2.4*n*n),r=Math.hypot(e.x,e.z),o=Math.atan2(10.73-e.y,r),a=Math.atan2(-.18-e.y,r),c=pu(65*Math.PI/180,1.16*(o-a)),l=Math.hypot(s.x-e.x,s.z-e.z),h=pu(Math.atan2(s.y-e.y,l),o-.434*c);return s.y=e.y+l*Math.tan(h),{eye:e,target:s,fov:c*180/Math.PI}}pick(t){const e=new $s().copy(t.ray).applyMatrix4(this.inverse),n=I();let s=1/0;if(Math.abs(e.direction.z)>1e-4)for(const a of[-.719,0,.719]){const c=(a-e.origin.z)/e.direction.z;c<t.near||c>t.far||c>=s||(e.at(c,n),(Math.hypot(n.x,n.y)<Ye+.188||Math.abs(n.x)<2.8&&n.y<-fn+1.18&&n.y>-fn)&&(s=c))}const r=new $s,o=new Ct;for(const a of this.suspensions){if(r.copy(e).applyMatrix4(o.copy(a.matrix).invert()),!r.intersectBox(P_,n))continue;const c=r.origin.distanceTo(n);c>=t.near&&c<=t.far&&(s=Math.min(s,c))}return Number.isFinite(s)?s:null}}class N_{root=new Se;supports=new Se;trainRunning=!0;wheelRunning=!0;trainSpeed=1;wheelSpeed=1;wheelMode="chase";detail=new x3;track=new v_;coating=ia("Railway • metal and timber");railFinish=ia("Rails • moving shadows",!0);wheel;train;station;crossings;constructor(){this.root.name="North Pole railway & Étoile",this.wheel=new U_(this.root,this.detail),this.supports.name="North Pole • landscape",this.root.add(this.supports),this.track.build(this.supports,this.railFinish,this.detail),this.station=b_(this.supports,this.track,this.coating,this.detail),this.crossings=T_(this.supports,this.track,this.coating,this.detail),this.train=new C_(this.root,this.track,this.detail,this.railFinish)}plotClearance(t){this.wheel.plotClearance(t);for(let e=0;e<this.track.length;e+=.2){const n=this.track.point(e);t(n.x,n.y+1.86,n.z)}}get stationFlue(){return this.station.flue}get engineTransform(){return this.train.engineTransform}get trainPosition(){return this.train.position}get trainVelocity(){return this.train.velocity}get wheelPosition(){return this.wheel.center}board(){this.wheel.board()}whistle(){this.train.whistle()}gateway(t,e){return t==="wheel"?(n,s)=>{const r=n.eye.clone();return r.x-=.36*s,r.z+=.29*s,{...n,eye:r}}:this.train.gateway(t,e,this.trainSpeed)}shot(t){return t==="wheel"?this.wheel.shot():this.train.shot(t)}update(t){this.coating.gain.value=t.townLight*t.brilliance,this.station.tick(t.time),this.station.bulbs.update(t),this.station.glow.material.opacity=.387*t.townLight*t.brilliance,this.crossings.update(t),this.wheel.update(t,this.wheelRunning,this.wheelSpeed,this.wheelMode),this.train.update(t,this.trainRunning,this.trainSpeed),this.detail.update(t)}pick(t){const e=this.train.pick(t),n=this.wheel.pick(t);return e!==null&&(n===null||e<n)?{kind:"train",distance:e}:n!==null?{kind:"wheel",distance:n}:null}}function F_(){const i=[],t=[],e=[],n=[],s=new pt,r=8080198,o=5126197,a=15325631,c=12571880,l=7423539,h=(_,m,g=0)=>{const v=i.length/3;s.setHex(_);for(const x of m)i.push(...x),t.push(s.r,s.g,s.b),e.push(g);n.push(v,v+1,v+2),m.length===4&&n.push(v+2,v+3,v)};function u(_,m,g,v,x,y,M){const[b,E,C,w,S,P]=[m-x/2,m+x/2,g-y/2,g+y/2,v+M/2,v-M/2];h(_,[[b,C,S],[E,C,S],[E,w,S],[b,w,S]]),h(_,[[E,C,P],[b,C,P],[b,w,P],[E,w,P]]),h(_,[[E,C,S],[E,C,P],[E,w,P],[E,w,S]]),h(_,[[b,C,P],[b,C,S],[b,w,S],[b,w,P]]),h(_,[[b,w,S],[E,w,S],[E,w,P],[b,w,P]])}u(r,0,.19,0,1.38,1.52,1.22),u(o,.395,1.175,-.134,.164,.627,.157),u(a,.395,1.443,-.134,.19,.065,.188),u(c,.395,1.519,-.134,.206,.095,.196);const f=[[.391,.585,.23,.252],[-.391,.585,.23,.252],[0,1.136,.176,.183]];for(const _ of[-1,1]){const m=_*.834,g=_*.786;h(r,[[-.69,.947,_*.61],[.69,.947,_*.61],[0,1.52,_*.61]]),h(c,[[m,.99,-.786],[m,.99,.786],[0,1.639,.786],[0,1.639,-.786]]),h(8427181,[[m,.885,-.786],[m,.885,.786],[m,.99,.786],[m,.99,-.786]]),h(c,[[-.834,.916,g],[0,1.561,g],[0,1.64,g],[-.834,.99,g]]),h(c,[[0,1.561,g],[.834,.916,g],[.834,.99,g],[0,1.64,g]]),h(o,[[m,.88,-.786],[m,.88,.786],[0,1.53,.786],[0,1.53,-.786]]),h(o,[[m,.84,.786],[m,.84,-.786],[m,.886,-.786],[m,.886,.786]]);for(const[v,x,y,M]of f){const b=_*.629;h(l,[[v-y*.5,x-M*.5,b],[v+y*.5,x-M*.5,b],[v+y*.5,x+M*.5,b],[v-y*.5,x+M*.5,b]],x>1?.47:.81)}for(const v of[-.262,.262]){const x=_*.701;h(l,[[x,.422,v-.085],[x,.422,v+.085],[x,.651,v+.085],[x,.651,v-.085]],.57)}}const d=n.length;for(const _ of[-1,1]){const m=_*.638;h(o,[[-.132,.08,m],[.132,.08,m],[.132,.727,m],[-.132,.727,m]]),h(a,[[-.704,.846,m],[.704,.846,m],[.704,.895,m],[-.704,.895,m]]),h(a,[[-.048,.514,m+_*.006],[.048,.514,m+_*.006],[.048,.646,m+_*.006],[-.048,.646,m+_*.006]],.39);for(const[g,v,x,y]of f){const M=v-y*.5,b=v+y*.5,E=g-x*.5,C=g+x*.5;h(o,[[g-.011,M,m],[g+.011,M,m],[g+.011,b,m],[g-.011,b,m]]),h(o,[[E,v-.009,m],[C,v-.009,m],[C,v+.009,m],[E,v+.009,m]]),h(c,[[E-.025,M-.035,m],[C+.025,M-.035,m],[C+.025,M,m],[E-.025,M,m]])}for(const g of[-1,1]){const v=.653*g;h(o,[[v-.03,.075,m],[v+.03,.075,m],[v+.03,.864,m],[v-.03,.864,m]]),h(a,[[v,.863,m],[v+.044*g,.863,m],[g*.028,.416,m],[0,.421,m]])}}const p=new le;for(const[_,m,g]of[["position",i,3],["color",t,3],["litPane",e,1]])p.setAttribute(_,new ce(new Float32Array(m),g));return p.setIndex(n),p.computeVertexNormals(),{geo:p,essential:d}}function O_(){const i=Xe(4217),t=[];for(let e=0;e<22;e++){const n=on*e/22+.082*i(),s=32+i()*11;for(let r=0;r<6;r++){const o=.95+i()*.667,a=o*(.938+.28*i()),c=o*(.93+.16*i());for(let l=0;l<14;l++){const h=n+.36*(i()-.5),u=s+(i()-.42)*8.26,f=Math.sin(h)*u,d=-Math.cos(h)*u;if(u<30||t.some(_=>(f-_.x)**2+(d-_.z)**2<(1.223*(c+_.w))**2))continue;const p=kn(f,d);if(!(Math.abs(kn(f-c,d)-kn(f+c,d))>1||Math.abs(kn(f,d-a)-kn(f,d+a))>1)){t.push({x:f,z:d,y:p-.081,yaw:-h+.85*(i()-.5),h:o,w:c,depth:a,tone:i()});break}}}}return t}class k_{root=new Se;plots=O_();mesh;low;clear(t,e){return!this.plots.some(n=>(t-n.x)**2+(e-n.z)**2<(n.w*1.26+.23)**2)}detail(t){this.mesh.geometry.setDrawRange(0,t?this.low:1/0)}constructor(t,e,n){const{geo:s,essential:r}=F_();this.low=r;const o=new Pe({side:Le,vertexColors:!0,roughness:.98});o.onBeforeCompile=p=>{p.uniforms.villageGain=e,p.vertexShader=`attribute float litPane; varying float furnace;
`+p.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        furnace=litPane*(.71+.26*cos(instanceMatrix[3].x*2.54));
      `),p.fragmentShader=`uniform float villageGain; varying float furnace;
`+p.fragmentShader.replace("#include <emissivemap_fragment>",`
         #include <emissivemap_fragment>
         totalEmissiveRadiance+=vec3(1.67,.644,.164)*furnace*villageGain;
      `)};const a=this.mesh=new Cn(s,o,this.plots.length),c=new De,l=new pt,h=[];this.plots.forEach(({x:p,y:_,z:m,h:g,w:v,depth:x,yaw:y,tone:M},b)=>{c.position.set(p,_,m),c.rotation.y=y,c.scale.set(v,g,x),c.updateMatrix(),a.setMatrixAt(b,c.matrix),n.settle(p,m,1.94*v,.94),n.settle(p+v*.632,m+v*.32,2.15*v,.42);const E=new U(0,0,.92).applyMatrix4(c.matrix);n.settle(E.x,E.z,1.97*v,0,.126*(.82+.31*M)),a.setColorAt(b,l.setRGB(.4+.53*M,.68+.12*M,.98-.12*M));for(const w of[-1,1]){const S=new U(.391*w,.58,.666).applyMatrix4(c.matrix);h.push(...S.toArray())}const C=new U(0,1.136,.666).applyMatrix4(c.matrix);h.push(...C.toArray())}),a.name="Gables above the tree line",this.root.add(a);const u=new le,f=Xe(1289);u.setAttribute("position",new ce(new Float32Array(h),3)),u.setAttribute("phase",new ce(Float32Array.from({length:h.length/3},f),1));const d=new Fe({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{time:t,gain:e},vertexShader:`
        uniform float time,gain; attribute float phase;varying vec3 colorV;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(615./-p.z,3.,19.);
          colorV=vec3(1.28,.62,.176)*(.46+.4*phase+.075*sin(time+phase*91.))*gain;
        }`,fragmentShader:`varying vec3 colorV;
        void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(colorV*(exp(-dot(d,d)*106.)+.25*exp(-dot(d,d)*18.)),1.);}`});this.root.add(new us(u,d)),this.root.name="Hillside hamlets"}}function z_(){const i=document.createElement("canvas");i.width=384,i.height=480;const t=i.getContext("2d"),e=Xe(1257);t.lineCap="round";function n(o,a,c,l,h,u){t.beginPath(),t.moveTo(o,a),t.lineTo(c,l),t.lineWidth=h,t.strokeStyle=u,t.stroke()}n(192,480,189,18,11,"#42544b");const s=["#133430","#0f332d","#0e3932","#264d44","#295f4f","#377064"];for(let o=0;o<39;o++){const a=(o+e())/39,c=o%2===0?-1:1,l=193,h=474-419*a,u=(54+122*(1-a)**.66)*(.7+.29*e()),f=c*u,d=-50-u*.26,p=.65*(.56+e()*.68);n(l,h,l+f,h+d,8,"#133736");for(let _=0;_<42;_++){const m=_/42,g=l+f*m,v=h+d*m,x=(e()*.85+.15)*(_%2===0?1:-1),y=(1-m*.64)*(18+e()*42),M=g+c*(.4+x)*y,b=v+(-.8+x*.7)*y;n(g,v,M,b,3+5*e(),s[Math.floor(e()*6)]);for(let E=0;E<5;E++){const C=e(),w=ve(g,M,C),S=ve(v,b,C);n(w,S,w+c*(e()*21-6),S-e()*20,1+e()*2,s[Math.floor(e()*6)])}e()<p*.34&&n(g,v-7,(g+M)/2,(v+b)/2-7,5+e()*7,"#6a8797")}if(o%3===0||e()<.59){const _=e()*.4,m=.57+e()*.39;for(let g=0;g<21;g++){const v=ve(_,m,g/21),x=l+f*v,y=h+d*v-7,M=(.4+e()*.54)*Math.sin(g*Math.PI/21)**.5;n(x,y,x+c*(16+e()*25),y-12-e()*20,30*M+.1,"#849db5"),n(x,y-8,x+c*(16+e()*22),y-16-e()*19,19*M+.1,e()<.4?"#b6c8d6":"#dceaf3")}}}const r=new $r(i);return r.colorSpace=Ne,r.anisotropy=4,r}function B_(){const i=Xe(711),t=[],e=[],n=[],s=[];for(let a=0;a<16;a++){const c=a/16,l=Math.floor(11-5*c);for(let h=0;h<l;h++){const u=on*(h+i()*.4)/l+a*1.781,f=.19+c*.8+i()*.033,d=(.206*(1-c)**.89+.005)*(.84+.25*i()),p=(.083+.071*i())*(1-.7*c),_=.62+i()*.21,m=.48+.4*i()+.12*c,g=.13*(i()-.5),v=t.length/3;for(let x=0;x<=3;x++)for(let y=0;y<=2;y++){const M=x/3,b=y-1,E=M+.035,C=d*(E-.19*Math.abs(b)*M),w=(b*_*(.29+E*.6)+g*E)*d,S=f-p*(M*.88+.19*Math.sin(M*3.24))-.28*p*Math.abs(b)+.015*M*M;t.push(C*Math.sin(u)+w*Math.cos(u),S,C*Math.cos(u)-w*Math.sin(u));const P=m*(.48+.62*M);if(s.push(P*.9,P*.98,P),e.push(y/2,M),x*y===0)continue;const F=v+x*3+y;n.push(F-4,F-1,F,F-4,F,F-3)}}}const r=new le;r.setAttribute("position",new ce(new Float32Array(t),3)),r.setAttribute("uv",new ce(new Float32Array(e),2)),r.setAttribute("color",new ce(new Float32Array(s),3)),r.setIndex(n),r.computeVertexNormals();const o=a=>{const c=[];for(let l=0;l<t.length/3;l+=12)for(const[h,u]of[[0,2],[2,3]])for(let f=1;f<a.length;f++){const d=h*3+l,p=u*3+l,_=a[f-1],m=a[f];c.push(d+_,p+_,p+m,d+_,p+m,d+m)}return c};return Zl(r,o([0,2]),o([0,1,2])),r}function V_(i){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=Xe(1785);e.fillStyle="#293840",e.fillRect(123,8,10,480),e.lineCap="round";for(let d=0;d<18;d++){const p=(d+n()*.36)/18;for(const _ of[-1,1]){const m=(.66+.34*n())*117*(1-p)**.86+4,g=411-407*p,v=_*m,x=(.62+.47*n())*(27+(1-p)*31);e.fillStyle="#0f2938",e.beginPath(),e.moveTo(128,g-16),e.lineTo(128+v*.78,g+x),e.lineTo(128,g+54),e.fill();for(let y=0;y<29;y++){const M=y/29,b=128+M*v,E=M*x+(1-p)*13*Math.sin(3*M),C=(.5+.5*n())*(1.16-.7*M)*(.82+.18*(1-p));e.strokeStyle=n()<.43?"#204051":"#143243",e.lineWidth=n()*5+3,e.beginPath(),e.moveTo(b,g+E-7),e.quadraticCurveTo(b+_*11,g+E+8,b+_*14*C,g+E+(n()*21+11)*C),e.stroke(),n()<.78&&(e.strokeStyle=n()<.36?"#8faabe":"#486681",e.lineWidth=(1-M*.56)*10,e.beginPath(),e.moveTo(b,g+E-10*n()),e.lineTo(b+_*6,g+E+n()*11-7),e.stroke())}}}const s=[],r=[],o=[];for(let d=0;d<3;d++){const p=.252*Math.sin(d*on/3),_=.252*Math.cos(d*on/3);s.push(-p,0,-_,p,0,_,p*.85,1,_*.85,-p*.85,1,-_*.85),r.push(0,0,1,0,1,1,0,1),o.push(4*d,d*4+1,d*4+2,d*4+2,d*4+3,4*d)}const a=new le,c=new $r(t);c.colorSpace=Ne,a.setAttribute("position",new ce(new Float32Array(s),3)),a.setAttribute("uv",new ce(new Float32Array(r),2)),a.setIndex(o);const l=new yn({map:c,alphaTest:.46,side:Le,alphaToCoverage:!0});l.onBeforeCompile=d=>{d.vertexShader=`varying float treeEdge;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 treeEdge=position.y;`),d.fragmentShader=`varying float treeEdge;
`+d.fragmentShader.replace("#include <fog_fragment>",`
      float altitude=.15+.38*(1.-treeEdge);
      float veil=smoothstep(17.,71.,vFogDepth)*.62;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.025,.061,.135),.055+altitude*veil+.46*veil);
    `)};const h=new Cn(a,l,i.length),u=new De,f=new pt;return i.forEach(({x:d,z:p,h:_,a:m,w:g},v)=>{u.position.set(d,kn(d,p)-.25,p),u.scale.set(g*_,_,_*g),u.rotation.y=m,u.updateMatrix(),h.setMatrixAt(v,u.matrix);const x=.64+n()*.65;h.setColorAt(v,f.setRGB(x*.74,x*.86,x))}),h.name="Blue ridgeline · distant spruce",h}function H_(i){const t=new ds(.004,.019,.94,7).translate(0,.465,0),e=new Pe({color:4535600,roughness:1}),n=new Pe({vertexColors:!0,roughness:.94,metalness:0,side:Le,map:z_(),alphaTest:.37,alphaToCoverage:!0}),s=new Cn(B_(),n,i.length),r=new Cn(t,e,i.length),o=new De,a=new pt,c=Xe(88);for(let l=0;l<i.length;l++){const{x:h,z:u,h:f,a:d,w:p}=i[l];o.scale.set(p*f,f,f*p),o.rotation.y=d,o.position.set(h,kn(h,u)-.12,u),o.updateMatrix(),s.setMatrixAt(l,o.matrix),r.setMatrixAt(l,o.matrix);const _=.66+c()*.39;s.setColorAt(l,a.setRGB(_*.78,_*.92,_))}return s.castShadow=r.castShadow=s.receiveShadow=!0,s.name="Frost-laden silver firs",[s,r]}class G_{root=new Se;clock={value:0};gain={value:1};hamlets;constructor(t){this.hamlets=new k_(this.clock,this.gain,t);const e=Xe(13776),n=[[-18.95,-10.82,6.9],[-14,-10.9,8.1],[-16.3,-12.3,6.1],[-12,-11.9,7.5],[-10.4,-13.5,6.5],[-7.5,-14.3,7.3],[-5.8,-14.35,8.26],[-3.7,-14.7,6.9],[-.8,-15.3,5.7],[1.4,-13.95,6.5],[3.25,-14.79,8.7],[5.62,-14.2,6.4],[7.71,-13.82,7.1],[10.4,-13.7,6.4],[15.2,-10.66,6.9],[17.72,-7.73,7.9],[18.4,-5.8,6.6],[19.46,-1.2,8.8],[16.7,6.4,6.4],[-17.3,4.4,5.6],[-19.38,2.27,8.1],[13.3,1.9,4.4],[-12.79,3.36,3.92],[-10.45,10.7,5.2],[-9.56,12,3.65],[-8.29,13.8,2.85],[10.53,11.3,5.9],[9.36,12.25,3.85],[7.75,13.1,3.25],[-14,-1.89,4.35],[-7.54,-1.83,3.04],[-11.51,2.36,2.64],[10.36,-1.045,3.18],[3.62,-4.28,3.7],[-6.53,-7.58,4.46],[-14.1,10.25,5.2],[-16,12,6.6],[-13.35,12.24,4.98],[-12,14,5.37],[14,13.3,5.1],[16.3,11.5,6.5],[17.25,8,5.6],[-8.25,16.4,1.95],[-6.87,17.2,1.28],[7.45,16.3,1.87],[-15,8.6,3.7],[15.4,9.8,6.3]].map(([r,o,a])=>({x:r,z:o,h:a,w:.88+.32*e(),a:e()*on})),s=[];for(let r=0;r<2400;r++){const o=on*e(),a=16+e()**.89*36,c=Math.sin(o)*a,l=-Math.cos(o)*a;if((c/20)**2+((l+1)/15)**2<1||c<-14&&l<0&&l>-9&&c>-21.8||Math.abs(c)<.72*l+7&&l>0&&l<21)continue;const h=wr(c*.14,l*.14);if(h+.43*e()<.53||!this.hamlets.clear(c,l))continue;const u=(1.45+Math.pow(e(),1.6)*4.5+h)*(l>0&&Math.abs(c)<.72*l+7?.39+.61*Zt(22,36,l):1);s.push({x:c,z:l,h:u,w:.91+.44*e(),a:e()*on})}for(const{x:r,z:o,h:a,w:c}of[...n,...s])t.settle(r,o,.52*a*c,.71),t.settle(r+.264*a,o+.155*a,.62*a*c,.26);this.root.add(V_(s),...H_(n),this.hamlets.root),this.root.name="Tree line & lights on the pass"}update(t){this.hamlets.detail(t.quality<2),this.clock.value=t.time,this.gain.value=t.townLight*t.brilliance}}class W_{geo=new le;settings={t:{value:0},drift:{value:0},capacity:{value:46500},pixelHeight:{value:900},density:{value:.345},gust:{value:.72},warm:{value:1},tree:{value:1},engine:{value:new U},size:{value:1}};root;amount=2;wind=.58;constructor(){const e=Xe(61272),n=new Float32Array(3*46500),s=new Float32Array(4*46500);for(let o=0;o<46500;o++)n.set([e()*82-41,e()*28,e()*82-41],o*3),s.set([e(),e(),e(),e()],o*4);this.geo.setAttribute("position",new ce(n,3)),this.geo.setAttribute("seed",new ce(s,4));const r=new Fe({transparent:!0,blending:Li,depthWrite:!1,uniforms:this.settings,vertexShader:`
        attribute vec4 seed;
        uniform float t, drift, capacity, pixelHeight, density, gust, warm, tree, size;
        uniform vec3 engine;
        varying vec3 hue;
        varying float fade,angle,blur;
        float lit(vec3 p,vec3 q,float r){return exp(-dot(p-q,p-q)/r);}
        void main(){
          float phase=seed.w*16.;
          float fall=.305+.44*seed.z+.186*seed.x;
          vec3 p=position;
          p.y=mod(position.y-t*fall,28.);
          float a=.73*t+phase+p.y*.133;
          float breeze=.35*sin(.35*t+p.z*.23)+.64*cos(.127*t+p.y*.4);
          p.x=mod(p.x+drift+41.+breeze*gust,82.)-41.+sin(a)*.33;
          p.z+=.48*cos(a*.51)+.23*sin(phase+t*.83);
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          float d=-mv.z;
          float swelling=pow(seed.x,2.26);
          float width=(.013+swelling*.047)*(.91+.095*sin(a*1.57))*size;
          float point=width*pixelHeight*projectionMatrix[1][1]*.5/max(.05,d);
          blur=1.-smoothstep(2.,12.,d);
          gl_PointSize=clamp(point+blur*14.,1.24,52.)+1.;
          float opacity=(.31+.62*seed.y)*(.84+.16*sin(a*2.4));
          float warmth=tree*exp(-pow(max(0.,length(p.xz)-2.),2.)*.34)*(1.-smoothstep(8.,11.,p.y));
          float nearby=lit(p,engine+vec3(0.,1.,0.),6.)+lit(p,vec3(-3.50,2.26,4.32),4.)
                 +lit(p,vec3(3.53,2.26,3.56),4.)+.7*lit(p,vec3(-8.,2.,1.),15.)
                 +.7*lit(p,vec3(10.,3.,-4.),17.);
          hue=mix(vec3(.8,1.,1.52),vec3(3.5,1.97,.69),clamp(warm*nearby+warmth,0.,1.));
          angle=phase+t*(seed.z-.46)*2.85;
          float order=float(gl_VertexID)/capacity;
          fade=opacity*min(1.,point*.86)*(1.-blur*.59)*(.14+.86*(1.-smoothstep(18.,61.,d)))
               *smoothstep(.38,2.4,d)*smoothstep(0.,.33,p.y)
               *(1.-smoothstep(27.6,28.,p.y))*smoothstep(order,order+.031,density);
        }
      `,fragmentShader:`
        varying vec3 hue;
        varying float fade, angle, blur;
        void main(){
          vec2 v=gl_PointCoord*2.-1.;
          float r=length(v);
          if(r>.99)discard;
          float a=atan(v.y,v.x)+angle;
          float branches=pow(.5+.5*cos(a*6.),3.);
          float extent=.61+.23*branches;
          float core=1.-smoothstep(extent*.37,extent+.2,r);
          float airy=exp(-r*r*3.)*(1.-smoothstep(.84,1.,r));
          float f=mix(core,airy,blur);
          gl_FragColor=vec4(hue,f*fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.root=new us(this.geo,r),this.root.name="Drifting snow · GPU",this.root.frustumCulled=!1,this.root.renderOrder=12}update(t,e,n){const s=this.settings,r=t.showTime>2,o=r?.39:[0,.15,.36,1][this.amount],a=t.time===0?1:1-Math.exp(-t.dt*4);s.density.value+=(o-s.density.value)*a,s.gust.value+=(this.wind*1.58-s.gust.value)*a;const c=t.dt*(r?.56:1);s.t.value+=c,s.drift.value=(s.drift.value+c*.238*s.gust.value)%82,s.warm.value=t.brilliance*t.townLight,s.tree.value=t.brilliance*t.treeLight,s.engine.value.copy(n),s.pixelHeight.value=e,s.size.value=(t.quality===0?1.12:1)*(.98+.365*s.density.value),s.capacity.value=this.geo.attributes.position.count*(t.quality===0?.58:1),this.geo.setDrawRange(0,Math.round(s.capacity.value*s.density.value)),this.root.visible=s.density.value>.002}}const Ns=[4.4,1.84,.37],zo=[5.4,.187,.113],Yo=[4.15,3.03,1.5],Hd=[{at:17.28,x:-11.8,y:14.7,z:-14,r:4.7,color:Ns},{at:17.91,x:13.8,y:15.2,z:-17,r:5.9,color:zo},{at:18.56,x:-6.7,y:16.25,z:-19,r:3.2,color:zo},{at:19.12,x:8.3,y:13.65,z:-16,r:3.25,color:Yo},{at:19.94,x:-16.1,y:11.2,z:-16.4,r:3.15,color:Ns},{at:20.48,x:16.3,y:14.5,z:-12,r:3.4,color:Ns},{at:21.51,x:-12.6,y:15.4,z:-15.8,r:5.26,color:zo},{at:21.73,x:11.88,y:15.65,z:-16.8,r:5.52,color:Ns},{at:22.41,x:-17.84,y:14.94,z:-17.7,r:3.5,color:Yo},{at:23.08,x:17.58,y:13.61,z:-16,r:4.26,color:zo},{at:23.69,x:-10.3,y:14.74,z:-15.2,r:4.91,color:Ns},{at:23.89,x:10.4,y:13.43,z:-14.6,r:4.21,color:Yo}],X_=`
 varying vec3 glow;
 varying float shape;
 void main(){
    vec2 v=abs(gl_PointCoord*2.-1.);
    float k=dot(v,v);
    float halo=exp(-k*5.);
    float core=exp(-k*28.);
    float star=exp(-min(v.x,v.y)*21.-max(v.x,v.y)*3.4);
    gl_FragColor=vec4(glow*(core+halo*.114+star*shape),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }
`;function e0(i,t,e,n){const s=new us(t,new Fe({vertexShader:n,uniforms:e,fragmentShader:X_,blending:Jn,depthWrite:!1,transparent:!0}));return s.frustumCulled=!1,s.renderOrder=13,s.name=i,s}function n0(i,t){const e=new le;e.setAttribute("position",new ce(Float32Array.from(i),3));for(const[n,[s,r]]of Object.entries(t))e.setAttribute(n,new ce(Float32Array.from(s),r));return e}function q_(i){const t=Xe(43496),e=[],n=[],s=[],r=[];for(const a of Hd){const c=Math.round(94+17*a.r);for(let l=0;l<c;l++){const h=l*2.39996+t()*.26,u=(l+.5)*2/c-1,f=Math.sqrt(1-u*u),d=(.58+.55*t())*(t()<.2?.61:1),p=1.37+t()*1.47,_=l%8===0?Yo:a.color,m=t();for(let g=0;g<23;g++){const v=g===0?0:(g+t()*.9)*.022;e.push(a.x,a.y,a.z),n.push(a.r*Math.cos(h)*f*d,a.r*u*d,a.r*Math.sin(h)*f*d),s.push(..._),r.push(a.at,v,p,m)}}for(let l=0;l<45;l++)e.push(a.x,a.y,a.z),n.push(0,0,0),s.push(...Ns),r.push(a.at,l*.009,-1,t())}const o=n0(e,{emission:[s,3],velocity:[n,3],timing:[r,4]});return e0("Fireworks · brocade crowns",o,i,`
    attribute vec3 emission,velocity;
    attribute vec4 timing;
    uniform float t,dpi,narrow;
    varying vec3 glow;
    varying float shape;
    void main(){
      float age=t-timing.x, lag=timing.y;
      float a=age-lag;
      float end=timing.z;
      float gain=1.;
      vec3 pos=position;
      pos.x*=narrow;
      if(end<0.) {
        if(a<-.92||a>0.){gl_Position=vec4(3.,3.,3.,1.);return;}
        pos.y=position.y+(position.y-4.)*a;
        pos.x+=a*sign(pos.x)*.96;
        gain=(1.-lag*2.)*(1.-lag*2.)*smoothstep(-.91,-.15,a);
      } else {
        if(a<0.||a>end||age>3.){gl_Position=vec4(3.,3.,3.,1.);return;}
        float radius=1.-exp(-a*2.36);
        pos+=velocity*radius;
        pos.y-=1.15*a*a;
        pos.x+=.171*a*a;
        float f=timing.w;
        float flicker=.82+.18*cos(f*772.+91.*a);
        gain=(1.-smoothstep(end*.36,end,age))*exp(-4.*lag)*flicker;
        if(lag>0.)gain*=.67;
      }
      if(gain<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      glow=mix(emission,vec3(3.8,1.5,.21),min(1.,lag*1.35))*gain;
      float fire=exp(-max(0.,age)*15.);
      if(end>0.)glow+=vec3(2.,1.37,.5)*fire*gain;
      shape=lag==0.?.69:.0;
      gl_PointSize=clamp((lag==0.?10.4:5.25)*dpi*(.53+.61*gain),1.15,24.);
    }`)}function $_(i){const t=Xe(96125),e=[],n=[];for(let r=0;r<2420;r++){const o=r<2130;e.push(t()*2-1,t()*2-1,t()*2-1),n.push(t(),t(),t(),o?0:1)}const s=n0(e,{seed:[n,4]});return e0("Ascending golden dust",s,i,`
    attribute vec4 seed;
    uniform float t,dpi;
    varying vec3 glow;
    varying float shape;
    void main(){
      float age=t-(7.06+seed.x*4.78);
      float q=age/(2.82+seed.z*.91);
      float sun=t-7.41-seed.x*.33;
      vec3 p;
      float strength;
      if(seed.w<.5){
        float a=q*16.2+seed.x*14.+(seed.y<.5?0.:3.14159);
        float radius=(1.-q)*3.03+.82;
        p=vec3(cos(a)*radius,.65+q*9.53,sin(a)*radius)+position*(.12+.67*seed.z*seed.z);
        strength=smoothstep(.0,.08,q)*(1.-smoothstep(.6,.99,q));
      } else {
        p=vec3(0.,9.92,0.)+normalize(position)*sun*(1.73+seed.z*1.67);
        p.y-=sun*sun*.86;
        strength=smoothstep(0.,.05,sun)*(1.-smoothstep(.32,2.1,sun));
      }
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      float pulse=.5+.5*cos(t*10.+seed.z*80.);
      glow=vec3(4.6,2.23,.45)*strength*(.36+.78*pulse);
      shape=seed.y>.78?1.:.17;
      gl_PointSize=(4.4+seed.y*seed.y*11.)*dpi*(.77+.35*pulse);
    }`)}class Y_{root=new Se;uniforms={t:{value:0},clock:{value:0},dpi:{value:1},narrow:{value:1}};shells=q_(this.uniforms);flight=$_(this.uniforms);notes;born=new Float32Array(288).fill(-50);places=new Float32Array(288*3);cursor=0;last=-20;constructor(){const t=[],e=Xe(462);for(let s=0;s<this.born.length;s++){const r=e()*on;t.push(Math.cos(r)*e(),Math.sin(r)*e()+.29,e()-.5,e())}const n=n0([],{seed:[t,4]});n.setAttribute("position",new ce(this.places,3).setUsage(Nr)),n.setAttribute("birth",new ce(this.born,1).setUsage(Nr)),this.notes=e0("Ornament sparks",n,this.uniforms,`
      uniform float clock,dpi;
      attribute float birth;
      attribute vec4 seed;
      varying vec3 glow;
      varying float shape;
      void main(){
        float t=clock-birth;
        if(t<0.||t>1.1){gl_Position=vec4(3.,3.,3.,1.);return;}
        float amp=1.-smoothstep(.1,.65+seed.w*.4,t);
        vec3 p=position+seed.xyz*(.03+.77*(1.-exp(-4.8*t)));
        p.y-=.74*t*t;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        shape=1.7;
        glow=vec3(4.2,2.05,.32)*amp;
        gl_PointSize=clamp((9.+15.*seed.w)*dpi*amp*15./max(1.,-eye.z),.1,48.);
      }`),this.root.add(this.notes,this.flight,this.shells)}place(t,e){for(let n=0;n<48;n++)this.born[this.cursor]=e+.19*(n/48)**2,t.toArray(this.places,3*this.cursor),this.cursor=(this.cursor+1)%this.born.length;this.notes.geometry.attributes.birth.needsUpdate=!0,this.notes.geometry.attributes.position.needsUpdate=!0,this.last=e}update(t,e,n){this.uniforms.clock.value=t.time,this.uniforms.t.value=t.showTime,this.uniforms.dpi.value=e/878,this.uniforms.narrow.value=ve(.62,1,li((n-.35)/.8)),this.notes.visible=this.last+1.34>t.time,this.flight.visible=t.showTime>7&&t.showTime<16.2,this.shells.visible=t.showTime>16.1&&t.showTime<26.95}}const j_=new U(-1.25,.86,-4.42),Z_=new U(0,5,0),J_="./audio/winter-nocturne.mp3",mu={whistle:"./audio/whistle.mp3",firework:"./audio/firework.mp3",fireplace:"./audio/fireplace.mp3",carriage:"./audio/carriage.mp3"};function wc(i,t,e,n){const s=Math.min(Math.floor(t.sampleRate*n),Math.floor(t.length/4));for(let o=0;o<t.numberOfChannels;o++){const a=t.getChannelData(o);for(let c=0;c<s;c++){const l=c/s*Math.PI/2;a[t.length-s+c]=a[t.length-s+c]*Math.cos(l)+a[c]*Math.sin(l)}}const r=i.createBufferSource();return r.buffer=t,r.loop=!0,r.loopStart=s/t.sampleRate,r.loopEnd=t.duration,r.connect(e),r.start(),r}async function gu(i,t){const e=await fetch(t);if(!e.ok)throw new Error("Missing sound");return i.decodeAudioData(await e.arrayBuffer())}function Ei(i,t,e,n=.084){i.setTargetAtTime(t,e.currentTime,n)}class K_{constructor(t){this.prefs=t}prefs;ctx;master;fx;room;music;recording;ambience;wheels;rolling;samples={};train;stove;trainBus;fireBus;trainHiss;random=Xe(618257);bed;beat=0;side=0;pop=0;nextBell=16;previousUpdate=-1;relative=new U;right=new U;distance=new U;musicPending=!1;showVolume=1;error="";get playing(){return this.ctx?.state==="running"}get scoreLoaded(){return!!this.recording}unlock(){if(!this.ctx)try{this.setup()}catch{this.error="此浏览器未能启动音频";return}this.resume(),!this.recording&&!this.musicPending&&this.prefs.music&&!this.error&&this.loadScore()}async loadScore(){this.musicPending=!0;const t=this.ctx;try{const e=await gu(t,J_);t.state!=="closed"&&(this.recording=wc(t,e,this.music,1.18))}catch{this.error="未能读取冬夜配乐，请使用完整版或启动 Vite"}finally{this.musicPending=!1}}async loadEffects(t){await Promise.all(Object.keys(mu).map(async e=>{try{const n=await gu(t,mu[e]);if(t.state==="closed")return;if(this.samples[e]=n,e==="carriage"&&(this.wheels=wc(t,n,this.rolling,.43)),e==="fireplace"){const s=t.createGain();s.gain.value=.91,s.connect(this.fireBus),wc(t,n,s,.62)}}catch{}}))}play(t,e,n,s=1){const r=this.samples[t];if(!r)return!1;const o=this.ctx,a=o.createBufferSource(),c=o.createGain();return a.buffer=r,a.playbackRate.value=s,c.gain.value=n,a.connect(c),c.connect(e),a.start(),!0}setup(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.master=t.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=14,e.ratio.value=3,e.attack.value=.015,e.release.value=.28,e.connect(t.destination);const n=this.fx=t.createGain(),s=this.music=t.createGain();n.connect(e),s.connect(e),this.room=t.createConvolver();const r=t.createBuffer(2,Math.floor(t.sampleRate*1.55),t.sampleRate);for(let l=0;l<2;l++){const h=r.getChannelData(l);for(let u=0;u<h.length;u++)h[u]=(2*this.random()-1)*(1-u/h.length)**4}this.room.buffer=r;const o=t.createGain();o.gain.value=.17,this.room.connect(o),o.connect(n);const a=(l,h)=>{l.connect(h),h.connect(n),h.connect(this.room)};this.train=t.createStereoPanner(),this.stove=t.createStereoPanner(),this.fireBus=t.createGain(),this.trainBus=t.createGain(),this.trainBus.gain.value=.36,this.fireBus.gain.value=.13,a(this.trainBus,this.train),a(this.fireBus,this.stove),this.bed=t.createBuffer(1,Math.round(t.sampleRate*4.1),t.sampleRate);const c=this.bed.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=this.random()*2-1;this.ambience=this.noise(this.fx,285,.063,0,0,0,.74,"lowpass"),this.noise(this.fx,568,.011,0,0,0,.74,"bandpass"),this.noise(this.fireBus,740,.071,0,0,0,.65,"lowpass"),this.trainHiss=this.noise(this.trainBus,1860,.015,0,0,0,.78,"bandpass"),this.rolling=t.createGain(),this.rolling.gain.value=0,this.rolling.connect(this.trainBus),this.apply(),this.loadEffects(t)}apply(){const t=this.ctx;t&&(Ei(this.fx.gain,this.prefs.sounds?this.prefs.soundVolume*.89:0,t),Ei(this.music.gain,this.prefs.music?this.prefs.musicVolume*1.64*this.showVolume:0,t,.19))}noise(t,e,n,s,r=0,o=.009,a=1,c="bandpass"){const l=this.ctx,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain();h.buffer=this.bed,h.loop=!0,u.type=c,u.frequency.value=e,u.Q.value=a;const d=l.currentTime+r;return s>0?(f.gain.setValueAtTime(1e-5,d),f.gain.linearRampToValueAtTime(n,d+o),f.gain.exponentialRampToValueAtTime(1e-5,d+s)):f.gain.value=n,h.connect(u),u.connect(f),f.connect(t),h.start(d,this.random()*3.3),s>0&&h.stop(d+s+.012),f}tone(t,e,n,s,r,o=0,a=.005){const c=this.ctx,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+o;l.frequency.setValueAtTime(e,u),l.frequency.exponentialRampToValueAtTime(n,u+r),h.gain.setValueAtTime(1e-5,u),h.gain.linearRampToValueAtTime(s,u+a),h.gain.exponentialRampToValueAtTime(1e-5,u+r),l.connect(h),h.connect(t),l.start(u),l.stop(u+r+.03)}spot(t){const e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.fx),e.connect(this.room),e}bell(t,e,n,s=0){if(!this.ctx||!this.prefs.sounds)return;const r=this.spot(n);for(const[o,a,c]of[[1,.12,2.17],[2.007,.038,1.22],[2.71,.027,.96],[4.181,.012,.97],[5.35,.012,.45]])this.tone(r,o*t,o*t*.999,e*a,c,s);this.noise(r,3700,e*.051,.071,s)}place(t){this.bell(1143+this.random()*148,.41,this.relative.copy(t).sub(this.distance).normalize().dot(this.right)*.67)}chime(t){const e=this.relative.copy(t).sub(this.distance).normalize().dot(this.right);this.bell(432,.69,e),this.bell(432,.51,e,.826)}whistle(){const t=this.ctx;if(!t||!this.prefs.sounds)return;const e=this.trainBus;if(!this.play("whistle",e,.86,.996+this.random()*.023))for(const[n,s]of[[0,.78],[.94,.37]]){const r=t.currentTime+n;for(const[o,a]of[[443,.153],[549,.099],[670,.069],[893,.024],[1326,.009]]){const c=t.createGain(),l=t.createOscillator();l.frequency.setValueAtTime(o*.84,r),l.frequency.exponentialRampToValueAtTime(o,r+.11),l.frequency.linearRampToValueAtTime(o*1.015,r+s*.72),l.frequency.exponentialRampToValueAtTime(o*.91,r+s),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(a,r+.09),c.gain.linearRampToValueAtTime(a*.83,r+s*.76),c.gain.exponentialRampToValueAtTime(1e-5,r+s+.095),l.connect(c),c.connect(e),l.start(r),l.stop(r+s+.14)}this.noise(e,2260,.21,s+.31,n,.065)}}cue(t,e=0){if(!(!this.ctx||!this.prefs.sounds)){if(t==="whistle"){this.whistle();return}if(t==="burst"){const n=this.spot(e/20),s=this.play("firework",n,.34+this.random()*.17,.79+this.random()*.53);this.noise(n,179+this.random()*85,s?.25:.54,2.12,.012,.044,.8,"lowpass"),this.noise(n,1540,s?.087:.16,.43,0,.005),this.tone(n,82+this.random()*24,36,s?.055:.099,1.24);for(let r=0;r<9;r++)this.noise(n,2200+this.random()*4120,.018+this.random()*.046,.07+this.random()*.16,.15+this.random()*.79)}else if(t==="lift"){const n=this.spot(e/21);this.noise(n,1260+this.random()*712,.045,.76,0,.27),this.noise(n,3760,.018,.59,.12,.14)}else{this.bell(t==="star"?922:731,t==="star"?.6:.33,0);for(let n=0;n<8;n++)this.bell(1280+this.random()*1940,.069,(this.random()-.5)*1.54,this.random()*.81)}}}update(t,e,n,s,r,o){const a=this.ctx;if(!a||a.state!=="running")return;const c=o>=0&&o<26?1.25:1;if(c!==this.showVolume&&(this.showVolume=c,this.apply()),!this.prefs.sounds)return;this.distance.copy(t.position),this.right.setFromMatrixColumn(t.matrixWorld,0);const l=a.currentTime;if(l-this.previousUpdate>.063){this.previousUpdate=l;for(const[h,u,f,d]of[[e,this.trainBus,this.train,10],[j_,this.fireBus,this.stove,5.2]]){const p=this.relative.copy(h).sub(t.position);Ei(u.gain,Math.min(1.1,d/(d*.44+p.length())),a),Ei(f.pan,p.normalize().dot(this.right)*.86,a)}Ei(this.ambience.gain,.067+.025*Math.sin(.34*r)+.012*Math.sin(r*1.51),a,.32),Ei(this.trainHiss.gain,.011+.01*n,a,.21),this.wheels&&(Ei(this.wheels.playbackRate,Math.max(.35,4*n/(6*Math.PI*.268)),a,.064),Ei(this.rolling.gain,Math.min(.52,(o>=0?.205:.266)*n),a,.064))}if(this.beat+=s*n,this.beat>.474){this.beat%=.474,this.side=1-this.side;const h=Math.min(1,n*.95)*(this.wheels?.21:1);this.noise(this.trainBus,731+this.random()*124,.13*h,.36,.02,.042,.6,"lowpass"),this.noise(this.trainBus,2045,.073*h,.124,.03,.009),this.tone(this.trainBus,this.side?156:176,93,.051*h,.123,.064),this.noise(this.trainBus,1359,.054*h,.09,.11)}this.pop-=s,this.nextBell-=s,this.pop<=0&&(this.pop=.042+this.random()**2*.53,this.samples.fireplace||this.noise(this.fireBus,1300+this.random()*4470,.16+this.random()*.21,.043+this.random()*.18,0,.002,.52)),this.nextBell<0&&o<0&&(this.nextBell=18+this.random()*22,this.bell(866,.12,this.relative.copy(Z_).sub(t.position).normalize().dot(this.right)))}pause(){this.ctx?.state==="running"&&this.ctx.suspend()}resume(){const t=this.ctx;t&&t.state!=="running"&&t.state!=="closed"&&t.resume().catch(()=>{})}dispose(){this.recording?.stop(),this.master?.disconnect(),this.ctx?.close()}}const ai=(i=0,t=0,e=0)=>new U(i,t,e);function Un(i,t,e,n,s,r,o=36){return{eye:ai(i,t,e),target:ai(n,s,r),fov:o}}function Q_(i,t,e,n,s,r){const o=i.eye.clone().lerp(t.eye,e);o.y+=n;const a=i.target.clone().lerp(t.target,e),c=Math.atan2(i.target.x-i.eye.x,i.target.z-i.eye.z),l=Math.atan2(t.target.x-t.eye.x,t.target.z-t.eye.z),h=s.heading=l+on*Math.round(((s.heading??c)-l)/on),u=Math.hypot(i.target.x-i.eye.x,i.target.z-i.eye.z),f=Math.hypot(t.target.x-t.eye.x,t.target.z-t.eye.z),d=Zt(0,1,r),p=Ge.clamp((f-u)/Math.max(1,f+u),-.71,.71),_=ve(c,h,d+p*d*(1-d)),m=Math.hypot(a.x-o.x,a.z-o.z),g=Math.hypot(m,1.52*d*(1-d)*ve(u,f,d));return a.x=o.x+Math.sin(_)*g,a.z=o.z+Math.cos(_)*g,{eye:o,target:a,fov:ve(i.fov??36,t.fov??36,e)}}function Bo(i,t,e){const n=t.x-i.x,s=t.z-i.z,r=n*n+s*s;if(r<32)return e;let o=e;for(const[a,c,l,h,u]of[[0,0,3.4,3.4,11.7],[-9,-4,2,2,10.1],[-8.5,-1.6,7.1,5.6,7.4],[8.9,-5.65,5.6,2.9,10.7],[12.45,-.3,2.88,2.71,6.75],[-1,-7.3,6.1,3.1,6.55],[-17.9,-5.1,3,4.5,5.2],[3.7,-4.28,1.3,1.3,4.6]]){const f=li(((a-i.x)*n+(c-i.z)*s)/r),d=Math.hypot((a-i.x-n*f)/l,(c-i.z-s*f)/h),p=Math.max(0,u-ve(i.y,t.y,f));o=Math.max(o,p*(1-Zt(.78,1.32,d)))}return o}function Sl(i,t,e){return Math.min(e,Ge.radToDeg(2*Math.atan(Math.tan(Ge.degToRad(.5*i))*Math.max(1,1.388/t)**.74)))}function fr(i){return i==="train"||i==="chase"||i==="wheel"}function vu(i,t){const e=t<.91,n=(s,r=78)=>Sl(s,t,r);switch(i){case"home":return e?Un(-2,6.45,26.6,0,3.94,0,n(35,53)):Un(-1.65,6.26,29.55,0,4.02,0,n(36.6));case"tree":return e||t<=1?Un(0,5.8,17.3,0,4.78,0,innerHeight<720?61:56):Un(1.8,5.8,18.6,0,5.05,0,39.6);case"aerial":return Un(13,18.7,28,0,2.2,-.35,n(42));case"market":return Un(-2.27,3.83,11.6,-7.68,3.35,1.55,n(48));case"lake":return Un(2.97,3.14,10.75,8.33,2.55,-.4,n(52));case"station":return Un(-16.53,3.34,1.63,-17.55,1.71,-6.04,n(53));case"square":return Un(-.72,2.55,12.13,0,4.41,0,n(61.6,75));case"orbit":return Un(-11,10.65,24,0,3.96,0,n(37))}}function xu(i,t){const e=t<.9,n=Zt(1.7,8.65,i),s=Zt(6.8,14.25,i),r=Zt(11.25,24.7,i),o=Zt(16.45,22.7,i),a=ve(-3.9,3.05,s)-2.96*r,c=3.45+2.35*n+1.78*r,l=15.55+3.45*n+12.82*r,h=(e?54:43.2)-5.5*n+2.62*r,u=Zt(3.88,6.72,i),f=Zt(4.08,7.72,i),d=Math.min(e?63:Sl(38.5,t,54),Ge.radToDeg(2*Math.atan(.427/t)));return Un(ve(-.564,a,f),ve(2.23+2.15*u,c,f),ve(5.96,l,f),ve(-.21,0,f),ve(1.71+4.22*u,4.35+.82*n-1.3*r+o*2.35,f),2.17*(1-f),ve(d,e?h+6:Sl(h,t,62),f))}class ty{constructor(t,e){this.rides=t,this.skyline=e,this.actual=vu("home",this.camera.aspect),this.resetOrbit(this.actual),this.apply(this.actual)}rides;skyline;camera=new mn(37,innerWidth/innerHeight,.065,238);actual;desired=new Ka;orbit=new Ka;centre=new U;aim=new U;transition=null;offset=new at;look=new at;baseFov=37;previous=null;viewOffset=0;editPanel=0;editBottom=0;verticalShift=0;tourAngle=0;focused=!1;clearance=0;mode="home";focus=29;get travelling(){return!!this.transition}get riding(){return fr(this.mode)}get target(){return this.actual.target}resetOrbit(t){this.desired.setFromVector3(t.eye.clone().sub(t.target)),this.orbit.copy(this.desired),this.aim.copy(t.target),this.centre.copy(t.target),this.baseFov=t.fov??37}animate(t,e,n,s=!1){const r=n&&this.rides.gateway(n,s?0:t);this.transition={from:this.actual,elapsed:0,duration:t,lift:e,clearance:this.clearance,passage:r,departing:s},this.look.set(0,0),this.offset.set(0,0)}preset(t,e=!1){this.mode=t,this.focused=t==="tree";const n=vu(t,this.camera.aspect),s=this.actual.eye.distanceTo(n.eye);if(this.resetOrbit(n),this.tourAngle=this.orbit.theta,e)this.transition=null,this.clearance=+this.focused,this.apply(n);else{const r=Bo(this.actual.eye,n.eye,Math.min(3,s*.132));this.animate(Math.min(2.7,1.01+s*.026+r*.05),r)}}ride(t){!fr(this.mode)&&this.mode!=="show"&&(this.previous={mode:this.mode,orbit:this.orbit.clone(),centre:this.centre.clone(),fov:this.baseFov,focus:this.focused,aspect:this.camera.aspect}),this.focused=!1,this.mode=t,t==="wheel"?(this.rides.board(),this.rides.wheelRunning=!0):this.rides.trainRunning=!0;const e=this.rides.shot(t).eye,n=this.actual.eye.distanceTo(e),s=t!=="wheel"&&e.z<.8,r=Bo(this.actual.eye,e,s?11.82:t==="wheel"?7.3:n>12?6:3);this.animate(Math.min(3.35,1.56+n*.031+r*.062),r,t)}leave(){if(!fr(this.mode))return;const t=this.mode,e=this.previous;if(this.previous=null,!e){this.preset("home");return}if(e.mode!=="free"&&e.mode!=="orbit"&&Math.abs(e.aspect-this.camera.aspect)>.01){this.preset(e.mode);return}this.orbit.copy(e.orbit),this.desired.copy(e.orbit),this.centre.copy(e.centre),this.aim.copy(e.centre),this.tourAngle=this.orbit.theta,this.mode=e.mode,this.baseFov=e.fov,this.focused=e.focus;const n=ai().setFromSpherical(e.orbit).add(e.centre),s=this.actual.eye.distanceTo(n),r=t!=="wheel"&&this.actual.eye.z<.8,o=Bo(this.actual.eye,n,r?11.82:Math.min(6.3,s*.27));this.animate(Math.min(2.85,1.74+.018*s+.054*o),o,t,!0)}startShow(){this.focused=!1,this.mode="show",this.editPanel=this.editBottom=0;const t=xu(3.35,this.camera.aspect),e=Bo(this.actual.eye,t.eye,this.actual.eye.z<2?8:1.85);this.animate(3.35,e)}setPanel(t,e=0){this.editPanel=t,this.editBottom=e}resize(t,e){const n=t/e;this.camera.aspect=n,!fr(this.mode)&&this.mode!=="show"&&this.mode!=="free"&&this.mode!=="orbit"&&this.preset(this.mode,!0),this.camera.updateProjectionMatrix()}interrupt(){this.mode==="show"||this.riding||((this.mode!=="free"||this.transition)&&this.skyline.reset(this.actual.eye.y-.6),(this.transition||this.mode==="orbit")&&this.resetOrbit(this.actual),this.transition=null,this.mode="free")}drag(t,e,n=!1){if(this.mode==="show")return;const s=1/Math.max(280,Math.min(innerHeight,innerWidth));if(this.riding){this.offset.x=Ge.clamp(this.offset.x-t*s*2.1,-1.44,1.44),this.offset.y=Ge.clamp(this.offset.y+e*s*2.1,-.74,.74);return}if(this.interrupt(),n){const r=this.desired.radius*2*Math.tan(Ge.degToRad(this.camera.fov*.5))/innerHeight;this.aim.addScaledVector(ai(1,0,0).applyQuaternion(this.camera.quaternion),-t*r),this.aim.addScaledVector(ai(0,1,0).applyQuaternion(this.camera.quaternion),e*r),this.aim.clamp(ai(-16,.24,-12),ai(16,11,12))}else this.desired.theta-=t*s*3.55,this.desired.phi=Ge.clamp(this.desired.phi-e*s*2.66,.16,1.96)}zoom(t){this.mode==="show"||this.riding||(this.interrupt(),this.desired.radius=Ge.clamp(this.desired.radius*t,3.8,51))}apply(t){const e=this.camera;this.actual=t,e.position.copy(t.eye),e.lookAt(t.target),e.fov=t.fov??37;const n=t.eye,s=e.getWorldDirection(ai()),r=-n.dot(s),o=Math.hypot(s.x,s.z),a=s.y*.75-o*3.95,c=s.y*10.42-o*.93,l=1-n.z/Math.max(.1,Math.hypot(n.x,n.z)),h=this.clearance*Zt(.015,.19,l);e.near=Math.max(.065,(r+Math.min(a,c)-.4)*h);const u=e.aspect;if(this.viewOffset>.5||this.verticalShift>.5){const p=1e3*u;e.setViewOffset(p,1e3,-this.viewOffset*1e3/innerHeight*.5,this.verticalShift*1e3/innerHeight*.5,p,1e3)}else e.view?.enabled&&e.clearViewOffset();e.updateProjectionMatrix(),e.updateMatrixWorld();const f=e.position.distanceTo(t.target);this.focus=this.mode==="train"?4.6:Math.max(1,f-(f>9?1.83:.15))}update(t,e){const n=1-Math.exp(-t*12.4);this.viewOffset=ve(this.viewOffset,this.editPanel,1-Math.exp(-t*5)),this.verticalShift=ve(this.verticalShift,this.editBottom,1-Math.exp(-t*5));let s;if(this.mode==="show")s=xu(e,this.camera.aspect);else if(fr(this.mode)){s=this.rides.shot(this.mode),this.look.lerp(this.offset,n);const r=s.target.sub(s.eye),o=new Ka().setFromVector3(r);o.theta+=this.look.x,o.phi=Ge.clamp(o.phi-this.look.y,.25,Math.PI-.24),r.setFromSpherical(o).add(s.eye)}else{this.mode==="orbit"&&(this.tourAngle+=t*.068,this.desired.theta=this.tourAngle,this.desired.phi=1.247+.083*Math.sin(this.tourAngle*1.86+.13));const r=this.orbit,o=this.desired;r.theta=ve(r.theta,o.theta,n),r.phi=ve(r.phi,o.phi,n),r.radius=ve(r.radius,o.radius,n),this.centre.lerp(this.aim,n);const a=ai().setFromSpherical(r).add(this.centre);a.y=Math.max(.59+kn(a.x,a.z),a.y);const c=1-Math.cos(r.theta),l=this.centre.clone();let h=this.baseFov;if(this.focused){const u=1-.365*Zt(.085,.935,c)*Zt(6,17,r.radius);a.x=l.x+(a.x-l.x)*u,a.z=l.z+(a.z-l.z)*u,a.y+=.78*(1-u),h=Ge.radToDeg(2*Math.atan(Math.tan(Ge.degToRad(h*.5))/u))}else if(this.mode==="free"||this.mode==="orbit"){const u=Math.hypot(a.x,a.z),f=Zt(11.7,21,u)*(1-Zt(5,13,Math.hypot(l.x,l.z))),d=Zt(.017,.465,c)*(13.65+2.75*Zt(.74,1.66,c)+Math.max(0,u-28)*.215);this.skyline.lift(a,l,t,d*f,!!this.transition)}s={eye:a,target:l,fov:h}}if(this.clearance=+this.focused,this.transition){const r=this.transition;r.elapsed=this.mode==="show"?e:r.elapsed+t;const o=li(r.elapsed/r.duration);let a=r.from,c=o;if(r.passage){const d=this.mode==="wheel"||r.departing?.16:.275;r.departing?(a=r.passage(a,Zt(0,d,o)),c=li((o-d)/(1-d))):(s=r.passage(s,1-Zt(1-d,1,o)),c=li(o/(1-d)))}const l=r.lift>=3.15,h=l?li((c-.089)/.822):c,u=h*h*h*(10+h*(-15+6*h)),f=l?Zt(0,.39,c)*Zt(0,.39,1-c):Math.sin(u*Math.PI);this.clearance=ve(r.clearance,this.clearance,u),s=Q_(a,s,u,r.lift*f,r,c),o===1&&(this.transition=null)}this.apply(s)}}const Gd=wd("wonderland.preferences.v1");function ey(){const t={quality:matchMedia("(pointer: coarse)").matches||navigator.hardwareConcurrency<=4?1:2,snowfall:2,wind:.54,aurora:!0,brightness:1,bloom:.485,music:!0,sounds:!0,musicVolume:.48,soundVolume:.53,name:"",wish:""};try{const e=JSON.parse(Sd(Gd)??"null")??Wr?.wishes??{};for(const n of Object.keys(t)){const s=e[n];typeof s==typeof t[n]&&((n==="snowfall"||n==="quality")&&(!Number.isInteger(s)||s<0||s>3)||typeof s=="number"&&(!Number.isFinite(s)||s<0||s>3)||(n==="wind"||n==="soundVolume"||n==="musicVolume"||n==="bloom")&&s>1||n==="brightness"&&(s<.32||s>1.4)||(n==="name"||n==="wish"?t[n]=s.slice(0,n==="name"?24:72):Object.assign(t,{[n]:s})))}}catch{}return t}function _u(i){try{return localStorage.setItem(Gd,JSON.stringify(i)),!0}catch{return!1}}const El=26;function ny(i,t,e,n,s,r){const o=i.showTime;if(i.brilliance=s,o<0){i.starLight=+n,i.treeLight=+e,i.wheelLight=i.townLight=1;return}i.brilliance=ve(s,1,Zt(0,2.4,o));const a=1-Zt(.12,2.79,o);i.treeLight=a*+e+Zt(3.08,7.5,o),i.starLight=a*+n+Zt(7.25,7.94,o)*(1+.83*Math.exp(-((o-7.93)**2)/.29)),i.wheelLight=a+Zt(9.3,12.45,o),i.townLight=a+Zt(13.81,17.44,o);const c=(l,h,u)=>{t<l&&o>=l&&r(h,u)};c(3.08,"start"),c(7.4,"star"),c(12.99,"whistle"),c(14.24,"lamp");for(const l of Hd)c(l.at-.72,"lift",l.x),c(l.at+.19,"burst",l.x)}const iy=()=>new Promise(i=>requestAnimationFrame(()=>i()));function sy(i){const t=[83e4,148e4,29e5,58e5][i],e=[.81,1,1.27,1.67][i];return Math.min(e*Math.min(1.28,window.devicePixelRatio),Math.sqrt(t/(innerWidth*innerHeight)))}class ry{constructor(t){this.canvas=t,this.optics=new D3(t)}canvas;prefs=ey();scene=new ju;optics;sound=new K_(this.prefs);light;rides;director;tree;village;forest;snow;sparks;field;sky;peaks;frame={time:0,dt:0,eye:new U,brilliance:1,townLight:1,treeLight:1,wheelLight:1,starLight:1,quality:this.prefs.quality,showTime:-1};handle=0;last=0;count=0;span=0;readyAt=0;reflections=!1;adaptive=1;highSamples=0;lateFrames=0;previous=-1;active=!0;tick=0;level=0;fps=0;ready=!1;onFrame;get showing(){return this.frame.showTime>=0}get finale(){return this.frame.showTime>=El}get camera(){return this.director.camera}async start(t){const e=async(s,r)=>{t(s,r),await iy()},n=this.scene;await e(.08,"铺开冬夜的星空"),this.light=new U3(n,this.optics.renderer),this.sky=new O3,this.field=new B3,this.peaks=V3(),n.add(this.sky.root,this.field.root,this.peaks),await e(.23,"为松林覆上新雪"),this.forest=new G_(this.field),this.snow=new W_,n.add(this.forest.root,this.snow.root),await e(.36,"让小火车驶入车站"),this.rides=new N_,await e(.49,"为木屋挂上花环"),this.village=new m_(this.rides.stationFlue),n.add(this.village.root,this.rides.root),this.director=new ty(this.rides,new i3(this.village.root,this.forest.root,this.rides)),await e(.66,"装点广场上的圣诞树"),this.tree=new Ux,this.sparks=new Y_,n.add(this.tree.root,this.sparks.root),this.setQuality(this.prefs.quality,!1),this.sync(!1),await e(.81,"点亮橱窗和街灯"),this.update(0),this.render(),await e(.94,"擦亮每一颗圣诞球"),this.cacheReflection(),this.update(0),this.render(),t(1,"圣诞快乐"),this.ready=!0,this.readyAt=this.last=performance.now(),this.handle=requestAnimationFrame(this.animate)}cacheReflection(){if(this.reflections||this.frame.quality<1||!this.scene.environment)return;const t=this.snow.root.visible;this.snow.root.visible=!1;try{this.sky.update(this.frame,.19),this.tree.setReflection(this.light.capture(this.tree.root)),this.reflections=!0}finally{this.snow.root.visible=t,this.sky.update(this.frame,this.optics.height/930)}}resize(){this.reframe(),this.director.resize(innerWidth,innerHeight)}reframe(){const t=this.frame.quality,e=sy(t)*this.adaptive;this.optics.resize(Math.max(2,innerWidth*e),Math.max(2,innerHeight*e),t,this.adaptive>=.85),this.level=e}sync(t=!0){const e=this.prefs;this.snow.amount=e.snowfall,this.snow.wind=e.wind,this.optics.glow=e.bloom,this.sky.aurora.value=+e.aurora,this.sound.apply(),t&&_u(e)}setQuality(t,e=!0){this.adaptive=1,this.highSamples=this.lateFrames=this.span=this.count=0,this.prefs.quality=this.frame.quality=t,s3(this.scene,t),this.light.quality(t),this.ready?this.reframe():this.resize(),this.ready&&this.cacheReflection(),e&&_u(this.prefs)}trackRate(t){if(t>.35||t<=0||(this.span+=Math.min(.1,t),this.count++,t>.026&&this.lateFrames++,this.span<.68))return;this.fps=this.count/this.span;const e=this.fps<45&&this.lateFrames>=Math.max(5,this.count*.23),n=this.fps>55&&this.lateFrames<=2;if(this.span=this.count=this.lateFrames=0,this.tick<1.35)return;this.highSamples=n?this.highSamples+1:0;const s=[.76,.74,.7,.64][this.frame.quality];if(e&&this.adaptive>s+.015){const r=this.fps<28?.226:.123;this.adaptive=Math.max(s,this.adaptive-r),this.reframe()}else this.highSamples>=12&&this.adaptive<.99&&!this.director.travelling&&(this.highSamples=0,this.adaptive=Math.min(1,this.adaptive+.08),this.reframe())}update(t){const e=this.frame;e.dt=t,e.time+=t,ny(e,this.previous,this.tree.mode!=="off",this.tree.hasTopper,this.prefs.brightness,(n,s)=>{n==="whistle"&&this.rides.whistle(),this.sound.cue(n,s)}),this.previous=e.showTime,this.rides.wheelMode==="off"&&!this.showing&&(e.wheelLight=0),this.rides.update(e),this.director.update(t,e.showTime),e.eye.copy(this.camera.position),this.light.update(e),this.field.update(e),this.tree.update(e),this.village.update(e),this.forest.update(e),this.sky.update(e,this.optics.height/930),this.snow.update(e,this.optics.height,this.rides.trainPosition),this.sparks.update(e,this.optics.height,this.camera.aspect),this.sound.update(this.camera,this.rides.trainPosition,this.rides.trainVelocity,t,e.time,e.showTime)}render(){this.optics.haze.update(this.frame,this.camera,this.rides.engineTransform),this.optics.render(this.scene,this.camera,this.director.focus)}animate=t=>{if(!this.active)return;const e=Math.max(0,(t-this.last)*.001);this.last=t;const n=Math.min(e,.085);this.showing&&(this.frame.showTime+=Math.min(.18,e)),this.trackRate(e),this.tick+=n,this.update(n),this.onFrame?.(),this.render(),this.handle=requestAnimationFrame(this.animate)};visibility(t){this.ready&&(t&&this.active?(this.active=!1,cancelAnimationFrame(this.handle),this.sound.pause()):!t&&!this.active&&(this.last=performance.now(),this.active=!0,this.sound.resume(),this.handle=requestAnimationFrame(this.animate)))}enter(t){this.director.ride(t)}preset(t){this.director.preset(t)}whistle(){this.rides.whistle(),this.sound.whistle()}lightUp(){this.tree.cancelPreview(),this.tree.select(null),this.previous=-1,this.frame.showTime=0,this.director.startShow()}exit(){this.showing?(this.frame.showTime=-1,this.director.preset("home")):this.director.leave()}sparkle(t){this.sparks.place(t,this.frame.time),this.sound.place(t)}still(t,e,n=!1,s=0){const{optics:r,canvas:o}=this,a=r.width,c=r.height,l=r.quality,h=document.createElement("canvas");h.width=t,h.height=e;const u=h.getContext("2d"),f=this.camera,d=f.view&&{...f.view};try{if(s>0){const _=f.aspect*1e3;f.setViewOffset(_,1e3,0,-1e3*s,_,1e3)}r.resize(t,e,Math.min(3,Math.max(2,l))),this.sky.update(this.frame,e/930);const p={...this.frame,dt:0};this.sparks.update(n?{...p,showTime:22.35}:p,e,t/e),this.snow.update(p,e,this.rides.trainPosition),this.render(),u.drawImage(o,0,0)}finally{s>0&&(f.view=d,f.updateProjectionMatrix()),r.resize(a,c,l,this.adaptive>=.85),this.sky.update(this.frame,c/930),this.sparks.update(this.frame,c,a/c),this.snow.update({...this.frame,dt:0},c,this.rides.trainPosition),this.render(),this.last=performance.now()}return h}info(){const t=this.optics.renderer.info;return{fps:Math.round(this.fps*10)/10,quality:this.frame.quality,ratio:this.level.toFixed(2),size:[this.optics.width,this.optics.height],mode:this.director.mode,time:this.frame.time,show:this.frame.showTime,cpuStart:Math.round(this.readyAt),camera:this.camera.position.toArray(),objects:this.tree.count,selected:this.tree.selected?.id??null,moving:this.rides.trainVelocity,train:this.rides.trainPosition.toArray(),audio:[this.sound.playing,this.sound.scoreLoaded,this.sound.error],memory:t.memory,stats:t.render}}advance(t){for(let e=0;e<t*60;e++)this.showing&&(this.frame.showTime+=1/60),this.update(1/60);this.last=performance.now(),this.onFrame?.(),this.render()}dispose(){cancelAnimationFrame(this.handle),this.active=!1,this.sound.dispose(),this.tree.dispose();const t=new Set,e=new Set,n=new Set;this.scene.traverse(s=>{if(!(s instanceof ne)&&!("geometry"in s&&"material"in s))return;const r=s;r instanceof Cn&&r.dispose(),n.add(r.geometry);for(const o of Array.isArray(r.material)?r.material:[r.material])if(!t.has(o)){t.add(o);for(const a of Object.values(o))a instanceof Oe&&e.add(a);if(o instanceof Fe)for(const{value:a}of Object.values(o.uniforms))a instanceof Oe&&e.add(a);o.dispose()}}),n.forEach(s=>s.dispose()),e.forEach(s=>s.dispose()),this.light.dispose(),this.optics.dispose()}}const oy=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const ay=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8"}]];const cy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const ly=[["path",{d:"M20 6 9 17l-5-5"}]];const hy=[["path",{d:"m15 18-6-6 6-6"}]];const uy=[["path",{d:"m9 18 6-6-6-6"}]];const dy=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];const fy=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];const py=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const my=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const gy=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const vy=[["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M12 2v4"}],["path",{d:"m6.8 15-3.5 2"}],["path",{d:"m20.7 7-3.5 2"}],["path",{d:"M6.8 9 3.3 7"}],["path",{d:"m20.7 17-3.5-2"}],["path",{d:"m9 22 3-8 3 8"}],["path",{d:"M8 22h8"}],["path",{d:"M18 18.7a9 9 0 1 0-12 0"}]];const xy=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];const _y=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];const yy=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const by=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const My=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];const wy=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];const Sy=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const Ey=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Ty=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z"}]];const Ay=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const Ry=[["path",{d:"M18 5h4"}],["path",{d:"M20 3v4"}],["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Cy=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];const Py=[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]];const Ly=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const Dy=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Iy=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const Uy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Ny=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Fy=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];const Oy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const ky=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const zy=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];const By=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];const Vy=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const Hy=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Gy=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Wy=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Xy=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const qy=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const $y=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];const Yy=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const jy=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const Zy=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];const Jy=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Ky=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];const Qy=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],tb={close:Jy,hide:my,eye:gy,expand:Ey,shrink:Ay,trainRide:xy,spin:Ly,wheel:vy,cloud:fy,snow:Gy,lights:Sy,camera:cy,audio:Py,play:Uy,pause:Dy,repeat:Oy,quiet:jy,sound:Yy,home:yy,forest:qy,moon:Ry,undo:$y,redo:Fy,shuffle:Vy,delete:Xy,save:zy,bell:ay,check:ly,settings:Hy,left:hy,right:uy,sparks:Wy,wind:Zy,back:oy,album:My,heart:_y,photo:by,download:py,zoom:Ky,zoomout:Qy,edit:Iy,plus:Ny,reset:ky,scene:Cy,leaf:wy,help:dy,tool:By,message:Ty},jo='<path fill="currentColor" stroke="none" d="M12 0C13.2 9.3 14.7 10.8 24 12 14.7 13.2 13.2 14.7 12 24 10.8 14.7 9.3 13.2 0 12 9.3 10.8 10.8 9.3 12 0Z"/>',eb={tree:`<path d="m12 1 1 2 2.2.32-1.63 1.56.4 2.2L12 6l-2 1.08.4-2.2-1.62-1.56L11 3Z"/>
    <path d="M9 7.1 5.9 11h2.54l-4 4h3.17l-4.08 4H20.5l-4-4h3l-3.9-4h2.6L15 7.1M10.5 19v3H14v-3"/><path d="M9.5 11.6c1.98 1.48 3.29 1.72 6.1 1.68M8.15 16.55c2.6-.24 4.67-.94 6.1-1.85" stroke-width=".92"/>`,train:`<path d="M2 16.1h20l-1-2h-1.25V11a1.6 1.6 0 0 0-1.6-1.6h-7.6V6.1H3.4v10M2.2 6.1h9.25M5.8 9h2.45v3H5.8zM10.6 9v6.9M13 9.4V7.6h2V9m1.2 0V5.6h2.25v3.8M15.5 5.6h3.7M20.6 16.1l1.85 3.5h-2.32M15.4 3.25c-1.9-.14-1.5-1.46-3.55-1.17"/>
    <circle cx="6.5" cy="18.8" r="2.25"/><circle cx="12.1" cy="18.8" r="2.25"/><circle cx="17.4" cy="18.8" r="1.8"/><path d="M6.5 18.8h5.6"/>`,wheel:`<circle cx="12" cy="10.4" r="8"/><circle cx="12" cy="10.4" r="1.4"/><path d="M7 22h10m-9 0 4-10.2L16 22M12 2.5V9M4 10.4h6.3m3.4 0H20m-13.7-5.7 4.5 4.5m2.4 2.4 4.45 4.45M6.3 16.05l4.5-4.45m2.4-2.4 4.45-4.5"/>
    `+Array.from({length:8},(i,t)=>'<circle transform="rotate('+t*45+' 12 10.4)" cx="12" cy="2.4" r="1.23" fill="var(--deep,#102037)" stroke-width="1.1"/>').join(""),garland:`<path d="M1 5c6.8 5.75 14.9 5.6 22 0M5 7.7l-1.4 3.12M12 9.35v4M19 7.7l1.4 3.12"/>
    <path d="M4.6 11.4c2.33 1.42-.46 5.1-3.22 5.6-.89-2.76.13-7.22 3.22-5.6ZM19.4 11.4c-2.33 1.42.46 5.1 3.22 5.6.89-2.76-.13-7.22-3.22-5.6ZM12 13.5c-3.86 0-1.97 5.85 0 7.34 1.97-1.49 3.86-7.34 0-7.34Z"/>`,mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 6.5 4.55m11.5-4.5-6.5 4.5M4 17l4.5-3.5m11.5 3.5-4.5-3.5"/><path d="M12 11c-2.8-3.1-4.7.78 0 3.58 4.7-2.8 2.8-6.68 0-3.58Z" fill="currentColor" stroke-width=".6"/>',glint:jo,shine:`<path d="M9 3Q9.8 11 17 12Q9.8 12.8 9 21Q8.1 12.8 1 12Q8.1 11 9 3Z" fill="currentColor" stroke="none"/>
    <path d="M18 1q.5 4 4.5 4.5Q18.5 6 18 10q-.5-4-4.4-4.5Q17.5 5 18 1ZM18.6 14.5q.5 3.4 3.8 3.9-3.3.5-3.8 4-.5-3.5-3.8-4 3.3-.5 3.8-3.9Z" stroke-width="1.15"/>`};function mi(i,t=""){const e=eb[i]??tb[i]?.map(([n,s])=>"<"+n+" "+Object.entries(s).map(([r,o])=>r+'="'+o+'"').join(" ")+"/>").join("");if(!e)throw new Error("Missing icon "+i);return'<svg aria-hidden="true" class="glyph '+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function yu(i){return'<svg class="flourish '+i+'" aria-hidden="true" viewBox="0 0 108 46" fill="none"><path d="M2 27q12 2 35-1M65 25q17-1 36-15M65 25q15 .5 24-2" stroke="currentColor" stroke-width=".8"/><g transform="translate(39,14) scale(.9)">'+jo+'</g><g transform="translate(64,6) scale(.36)">'+jo+'</g><g transform="translate(22,17) scale(.22)">'+jo+'</g><circle cx="34" cy="35" r="1.2" fill="currentColor"/><circle cx="57" cy="4" r="1" fill="currentColor"/></svg>'}function nb(i){const t=i.optics.renderer,e=new ju,n=5,s=Math.ceil(ss.length/n),r=146,o=n*r,a=s*r,c=new ma(0,n*2.46,s*2.46,0,.01,46);c.position.z=14,e.environment=i.scene.environment,e.environmentIntensity=.93;const l=new ea(16772048,2.16);l.position.set(-3,6,5);const h=new ea(12245247,1.6);h.position.set(4,3,-2),e.add(l,h,new od(16772307,11320028,1.18)),ss.forEach(({kind:y},M)=>{const b=i.tree.thumbnail(y);b.position.set((M%n+.5)*2.46,(s-Math.floor(M/n)-.5)*2.46,0),y!=="lights"&&y!=="ribbon"&&b.rotation.set(.16,-.28,-.07),e.add(b)});const u=new di(o,a,{colorSpace:Ne,samples:4}),f=t.getRenderTarget(),d=t.getClearColor(new pt),p=t.getClearAlpha(),_=new Uint8Array(o*a*4);try{t.setRenderTarget(u),t.setClearColor(0,0),t.render(e,c),t.readRenderTargetPixels(u,0,0,o,a,_)}finally{t.setRenderTarget(f),t.setClearColor(d,p),u.dispose()}const m=document.createElement("canvas");m.width=m.height=r;const g=m.getContext("2d"),v=g.createImageData(r,r),x={};return ss.forEach(({kind:y},M)=>{for(let b=0;b<r;b++){const E=((a-1-r*Math.floor(M/n)-b)*o+r*(M%n))*4;v.data.set(_.subarray(E,E+r*4),b*r*4)}g.putImageData(v,0,0),x[y]=m.toDataURL("image/webp",.95)}),e.clear(),x}const i0="愿这个冬夜，所有的灯火都为你亮起。";function bu(i,t,e,n,s,r=400){i.font=r+" "+n+"px "+s;const o=i.measureText(t).width,a=n*Math.min(1,e/Math.max(.1,o));return i.font=r+" "+a+"px "+s,a}function ib(i,t,e){const n=[];for(const s of t.split(/\r?\n/)){const o=(s.trim().match(/[a-z\d][a-z\d'’-]*|[^\s]|\s+/giu)??[]).flatMap(c=>i.measureText(c).width>e?Array.from(c):[c]);let a="";for(const c of o){const l=/^[，。！？、：）》’”.,!?]$/u.test(c);a&&i.measureText(a+c).width>e&&!l&&(n.push(a.trim()),a=""),(a||c.trim())&&(a+=c)}a.trim()&&n.push(a.trim())}return n}function Mu(i,t,e,n){i.save(),i.translate(t,e),i.fillStyle="#ffe2a5",i.beginPath();for(let s=0;s<8;s++){const r=n*(s%2?.24:1);i.lineTo(r*Math.cos(Math.PI*s/4),r*Math.sin(Math.PI*s/4))}i.closePath(),i.fill(),i.restore()}function sb(i,t,e,n,s){const r=document.createElement("canvas").getContext("2d"),o=Math.min(i,t),a=i/t,c=a<1,l=i*.5,h="Merry Christmas",u='"Great Vibes",cursive',f='Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif',d=c||s,p=e&&d?"To  "+e:"",_=!d&&e?"To  "+e+"   ·   "+n:n,m=c?i*.876:s?t*.483:i*.68,g=c?4:s?3:2;let v=o*(c?Math.min(.037,.025/a):s?.0205:.019),x=[];for(let z=0;z<14&&(r.font="400 "+v+"px "+f,x=ib(r,z>=3?_.replace(/\s+/g," "):_,m),!(x.length<=g&&x.every(j=>r.measureText(j).width<=m*1.03)));z++)v*=.966;const y=x.length>=3,M=bu(r,h,i*.76,o*(c?Math.min(y?.106:.122,.081/a):s?.088:.078),u),b=r.measureText(h).width*.5+M*.37,E=p?bu(r,p,m,o*(c?Math.min(.044,.029/a):.024),f):0,C=v*(c?1.34:1.43),w=M*(d?.816:.74),S=w+(p?(E+v)*.727:0),P=S+Math.max(0,x.length-1)*C+v*.6,F=t*(c?s?.183:.203:s?.261:.144),H=t*(c?.128:s?.093:.071),W=Math.max((c?.041:.019)*t+M*.59,Math.min(H,F-P));return{headroom:Math.min(.163,Math.max(0,(W+P-F)/t)),draw(z){z.save();const j=W+P+o*.085,q=z.createLinearGradient(0,0,0,j);q.addColorStop(0,"rgba(2,10,25,.49)"),q.addColorStop(1,"rgba(6,17,36,0)"),z.fillStyle=q,z.fillRect(0,0,i,j),z.shadowColor="rgba(3,9,26,.96)",z.shadowBlur=o*.012,z.fillStyle="#fff0c9",z.textAlign="center",z.textBaseline="middle",z.font="400 "+M+"px "+u,z.fillText(h,l,W);for(const ot of[-1,1])Mu(z,l+b*ot,W-.03*M,.094*M),Mu(z,l+(b+.19*M)*ot,W-.13*M,.035*M);p&&(z.fillStyle="#ffdb97",z.font="400 "+E+"px "+f,z.fillText(p,l,W+w,m)),z.fillStyle="#fff5dd",z.font="400 "+v+"px "+f;for(const[ot,mt]of x.entries())z.fillText(mt,l,W+S+ot*C,m);z.restore()}}}async function rb(i,t){await document.fonts.ready,await document.fonts.load('48px "Great Vibes"');const e=i.camera.aspect,s=matchMedia("(pointer: coarse)").matches?2560:3840,r=Math.round(Math.min(s,s*e)),o=Math.round(r/e);let a;const c=t&&i.finale,l=(u,f)=>{const d=t?sb(u,f,i.prefs.name.trim(),i.prefs.wish.trim()||i0,c):void 0,p=i.still(u,f,c,d?.headroom||0);return d?.draw(p.getContext("2d")),p};try{a=l(r,o)}catch{a=l(Math.floor(r*.67),Math.floor(o*.67))}const h=await new Promise(u=>a.toBlob(u,"image/png"));if(!h)throw Error("导出失败");return Wd(h,"Christmas-Wonderland-"+(t?"Card-":"")+a.width+"x"+a.height+".png"),a.width+" × "+a.height}function Wd(i,t){const e=URL.createObjectURL(i),n=document.createElement("a");n.download=t,n.href=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}async function ob(i){const{name:t,wish:e,snowfall:n,wind:s,brightness:r,aurora:o,bloom:a}=i.prefs,c={id:Date.now().toString(36),tree:i.tree.snapshot(),wishes:{name:t.trim(),wish:e.trim(),snowfall:n,wind:s,brightness:r,aurora:o,bloom:a}},l=encodeURIComponent(JSON.stringify(c));let h;const u=document.getElementById("winter-code"),f=u?.dataset.template;if(u&&f){const d=document.getElementById("winter-css")?.textContent;if(!d||!u.textContent)throw Error("Missing runtime");h=decodeURIComponent(f).replace("{FRAME}",()=>f).replace("{SCENE}",()=>l).replace("{STYLE}",()=>d).replace("{SCRIPT}",()=>u.textContent)}else{const d=await fetch("./postcard.cw");if(!d.ok)throw Error("Missing postcard template");const p=await d.text(),_='<meta id="winter-gift" content="">';if(!p.includes(_)||!p.includes('id="winter-code"'))throw Error("Unexpected postcard template");h=p.replace(_,()=>'<meta id="winter-gift" content="'+l+'">')}Wd(new Blob([h],{type:"text/html;charset=UTF-8"}),"Christmas-Wonderland-Gift.html")}const Xd=[["decorate","tree","Decorate","装扮圣诞树","装扮"],["train","train","Train","圣诞火车","火车"],["wheel","wheel","Ferris Wheel","摩天轮","摩天轮"],["snow","snow","Snowfall","降雪","降雪"],["lights","garland","Lights","灯光","灯光"],["camera","camera","Camera","摄影模式","摄影"],["audio","audio","Sound","声音","声音"]],ab=[...Xd,["card","mail","Christmas Wishes","圣诞祝福","祝福"],["settings","settings","Settings","设置与操作","设置"]],An=(i,t,e,n="",s=!1)=>`<button type="button" class="round ${n}" data-act="${i}" aria-label="${e}" data-tip="${e}" ${s?"disabled":""}>${mi(t)}</button>`,Ae=(i,t,e,n="",s=!1)=>`<button type="button" class="pill ${n}" data-act="${i}" ${s?"disabled":""}>${t?mi(t):""}<span>${e}</span></button>`,Sc=(i,t,e,n)=>`<button class="switch" data-act="switch:${i}" role="switch" aria-checked="${e}"><span>${mi(n)}${t}</span><b></b></button>`;function Ai(i,t,e,n,s,r,o){return`<label class="range"><span>${t}<output>${o}</output></span>
    <input aria-label="${t}" type="range" min="${n}" max="${s}" step="${r}" value="${e}" data-range="${i}" style="--range:${(e-n)/(s-n)*100}%"></label>`}const ns=i=>Math.round(i*100)+"%";function s0(i,t){return i==="angle"?Math.round(t)+"°":i==="speed"?t.toFixed(1)+" ×":ns(t)}function pr(i,t,e,n=""){return`<div class="choices ${n}">${t.map(([s,r,o])=>`<button data-act="${i}:${s}" class="choice" aria-pressed="${s===e}">${o?mi(o):""}${r}</button>`).join("")}</div>`}function wu(){return`<div class="inscription" aria-label="Merry Christmas">${yu("first")}<span>Merry Christmas</span>${yu("last")}</div>`}function cb(){return`<div class="header">
    <div class="corner left">${An("panel:card","mail","写下祝福","glass")}${An("panel:settings","settings","设置与操作","glass")}</div>
    ${wu()}
    <div class="corner right">${An("hide","hide","隐藏界面 · H","glass")}${An("fullscreen","expand","全屏","glass")}</div>
  </div>
  <div class="dock">
    <nav class="strip glass" aria-label="小镇工具">
      ${Xd.map(([i,t,e,n,s])=>`<button class="tool tool-${i}" data-act="panel:${i}" aria-expanded="false" aria-label="${e} · ${n}" data-tip="${n}">${mi(t)}<span class="en">${e}</span><span class="cn">${s}</span></button>`).join("")}
    </nav>
    <button data-act="light" class="light-up" aria-label="Light Up Christmas · 点亮圣诞">${mi("shine")}<span>Light Up Christmas<small>点亮圣诞</small></span></button>
  </div>
  <aside class="sheet glass" id="sheet" role="region" hidden></aside>
  <div class="ride-bar glass" hidden>${Ae("leave","back","返回小镇","bare")}<i></i><span></span>${An("ride-toggle","pause","暂停")}${An("horn","bell","鸣笛")}${An("save-photo","camera","保存高清照片")}</div>
  <div class="show-actions">${An("replay","repeat","重新播放","glass")}${An("show-exit","close","退出演出","glass")}</div>
  <div class="progress"><div></div></div>
  <section class="dedication" aria-live="polite">${wu()}<div class="recipient"></div><p></p></section>
  <div class="ending glass">${Ae("replay","repeat","重新播放")}${Ae("save-card","download","保存纪念图","gold")}${Ae("show-exit","back","回到小镇")}</div>
  <div class="status glass" role="status" aria-live="polite"></div>
  <img class="drag-chip" alt="" draggable="false" hidden>
  `}function lb(i,t,e){const{tree:n}=i,s=n.selected,r=a=>ss.find(c=>c.kind===a),o=a=>{const c=r(a);return`<button class="bauble" aria-label="${c.name}" aria-pressed="${a===t}" data-kind="${a}" data-act="item:${a}" title="${c.name}"><img draggable="false" src="${e[a]}" alt="${c.name}"></button>`};return`<div class="edit-menu">
      ${An("undo","undo","撤销","",!n.canUndo)}${An("redo","redo","重做","",!n.canRedo)}
      ${Ae("shuffle","shuffle","随机","mini")}${Ae("clear","delete","清空","mini",!n.count&&n.mode==="off")}${Ae("save","save","保存","mini gold")}
    </div>
    <div class="palette">
      <div class="ornament-grid">${ss.slice(0,12).map(a=>o(a.kind)).join("")}</div>
      <div class="ornament-grid extras">${ss.slice(12).map(a=>o(a.kind)).join("")}</div>
    </div>
    <div class="instructions">${t?`<b>${r(t).name}</b> · 点按树枝挂上，或再次点选取消`:s?`<b>${r(s.kind).name}</b> · 拖动可更换位置`:"将饰品拖到树上，或选好后点按树枝"}</div>
    ${s&&!t?`<div class="adjust">
        ${Ai("size","大小",s.scale,.55,1.8,.05,ns(s.scale))}
        ${Ai("angle","角度",s.angle,-180,180,1,s0("angle",s.angle))}
        <div class="row">${Ae("deselect","check","完成","gold")}${Ae("remove","delete","取下","danger")}</div>
      </div>`:`<div class="edit-footer">${Ae("panel:lights","garland","灯串样式","bare")}${Ae("centre","tree","对准树心","bare")}</div>`}`}function hb(i,t,e,n){const{prefs:s,rides:r,tree:o}=t,[,a,c,l]=ab.find(f=>f[0]===i),h=`<header class="sheet-title"><div>${mi(a)}<div><h2>${c}</h2><small>${l}</small></div></div>${An("close","close","收起面板")}</header>`;let u="";if(i==="decorate"&&(u=lb(t,e,n)),i==="train"||i==="wheel"){const f=i==="train",d=f?r.trainRunning:r.wheelRunning,p=f?r.trainSpeed:r.wheelSpeed;u=`<div class="row">
      ${Ae("toggle",d?"pause":"play",d?f?"停车":"暂停":"启动","gold")}
      ${f?Ae("horn","bell","鸣笛"):Ae("enter:wheel","wheel","乘坐摩天轮")}
      </div>
      ${Ai("speed",f?"行驶速度":"旋转速度",p,.4,2,.1,s0("speed",p))}
      ${f?`<h3>乘车视角</h3><div class="row">${Ae("enter:train","train","车头视角")}${Ae("enter:chase","camera","跟拍视角")}</div>`:`<h3>轮廓灯</h3>${pr("wheel-mode",[["chase","追逐"],["steady","常亮"],["sparkle","闪烁"],["off","关闭"]],r.wheelMode)}`}`}return i==="snow"&&(u=`<h3>雪量</h3>${pr("snow",[["0","无雪"],["1","小雪"],["2","中雪"],["3","浪漫大雪"]],String(s.snowfall),"snow-modes")}
      ${Ai("wind","风力",s.wind,0,1,.01,ns(s.wind))}
      ${Sc("aurora","极光",s.aurora,"moon")}`),i==="lights"&&(u=`<h3>圣诞树灯色</h3>
      <div class="swatches">${[["warm","香槟金"],["rainbow","缤纷"],["ice","冰蓝"],["rose","玫瑰"]].map(([d,p])=>`<button class="swatch" aria-pressed="${o.color===d}" data-act="color:${d}"><b class="${d}"></b>${p}</button>`).join("")}</div>
      <h3>灯串节奏</h3>${pr("light-mode",[["steady","常亮"],["twinkle","闪烁"],["chase","流动"],["off","关闭"]],o.mode)}
      ${Ai("brightness","小镇亮度",s.brightness,.35,1.4,.01,ns(s.brightness))}
      ${Ai("bloom","柔光",s.bloom,0,1,.01,ns(s.bloom))}
      ${Ae("panel:decorate","tree","装扮圣诞树","wide")}`),i==="camera"&&(u=`<h3>选择机位</h3>
      ${pr("preset",[["home","小镇全景","home"],["tree","树前特写","tree"],["aerial","高空俯瞰","scene"],["market","圣诞集市","home"],["lake","冰湖木桥","wheel"],["station","火车站","train"],["square","广场漫步","forest"],["orbit","自动环绕","spin"]],t.director.mode,"views")}
      <div class="row">${Ae("save-photo","camera","高清照片","gold")}${Ae("panel:card","mail","圣诞贺卡")}</div>
      <p class="note">照片只保留三维画面，贺卡可写入名字和祝福。</p>`),i==="audio"&&(u=`${Sc("music","冬夜序曲",s.music,"audio")}
      ${Ai("musicVolume","音乐音量",s.musicVolume,0,1,.01,ns(s.musicVolume))}
      ${Sc("sounds","环境与动作音效",s.sounds,"sound")}
      ${Ai("soundVolume","音效音量",s.soundVolume,0,1,.01,ns(s.soundVolume))}
      <p class="note">${t.sound.error||"沿铁轨靠近火车，或到树后听听炉火声。"}</p>`),i==="settings"&&(u=`<h3>渲染画质</h3>${pr("quality",[["0","低"],["1","中"],["2","高"],["3","极致"]],String(s.quality))}
      <dl class="shortcuts">
        <div><dt>旋转镜头</dt><dd>拖动</dd></div>
        <div><dt>远近</dt><dd>滚轮 · 双指缩放</dd></div>
        <div><dt>平移</dt><dd>右键拖动 · 双指滑动</dd></div>
        <div><dt>隐藏或显示界面</dt><dd>H · 轻点恢复</dd></div>
        <div><dt>退出乘坐或演出</dt><dd>Esc</dd></div>
      </dl>
      <p class="note">点红邮筒写祝福，轻点钟面、雪人和小鹿，看看小镇的回应。</p>
      ${Ae("home","home","返回初始机位","wide")}`),i==="card"&&(u=`<label class="field">送给<input type="text" id="sender" placeholder="名字（选填）" autocomplete="off" maxlength="24"></label>
      <label class="field">祝福<textarea id="wish" rows="3" placeholder="${i0}" maxlength="72"></textarea></label>
      <p class="note">祝福将在演出尾声浮现。互动贺卡会把你的树、雪景和祝福装入一个可离线打开的文件。</p>
      <div class="row">${Ae("light","shine","点亮圣诞","gold")}${Ae("save-card","camera","保存图片")}</div>
      ${Ae("postcard","mail","保存互动贺卡 · HTML","wide")}`),h+u}function mr(i,t,e,n,s,r,o){const a=new U(t,e,n),c=new Vn().setFromCenterAndSize(a,new U(s,r,o));return{kind:i,box:c,p:a}}const ub=[mr("card",-4.193,.71,5.383,.73,1.49,.77),mr("snowman",-5.35,1.15,4.87,1.23,2.34,1.04),mr("deer",8.11,.863,5.47,1.83,1.94,1.07),mr("deer",6.69,.6,5.94,1.34,1.24,1.01),mr("clock",-9.45,5.816,-4.35,2.84,1.78,2.84)],db=new U;function Su(i,t){let e=null,n=1/0;for(const s of ub){const r=i.ray.intersectBox(s.box,db);if(!r)continue;const o=r.distanceTo(i.ray.origin);o<n&&o>=t.camera.near&&(n=o,e=s)}return e?{...e,distance:n}:null}function fb(i,t){const{kind:e,p:n}=t;if(!(e==="card"||!i.village.interact(e,i.frame.time)))if(e==="clock"){i.sound.chime(n);const s=i.frame.eye.clone().sub(n);s.y=0,s.normalize().multiplyScalar(1.38).add(n),i.sparks.place(s,i.frame.time)}else{const s=n.clone();s.y=e==="snowman"?1.98:n.y+.42,i.sparkle(s)}}function pb(i,t,e){const{canvas:n,tree:s,director:r}=i,o=new Map,a=new v1,c=new at;let l=null,h=!1,u=0;const f=t.host.querySelector(".drag-chip");function d(v,x){const y=n.getBoundingClientRect();return c.set((v-y.left)/y.width*2-1,1-(x-y.top)/y.height*2),a.setFromCamera(c,r.camera),a}function p(v,x,y,M,b){const E=M&&s.preview(d(v,x),y,b)!==null;M||s.cancelPreview(),n.style.cursor=E?"copy":b?"grabbing":"crosshair",f.hidden=E||b!==void 0,f.hidden||(f.src=t.images[y],f.style.transform=`translate(${v-31}px,${x-31}px)`)}function _(v,x,y,M){const b=s.place(d(v,x),y,M);if(f.hidden=!0,!b){t.notify("请把饰品放在松枝上");return}i.sparkle(b),t.kit=null,t.refresh(!0)}function m(){t.host.classList.remove("dragging"),s.cancelPreview(),o.clear(),l=null,f.hidden=!0,h=!1,n.style.cursor=""}const g=()=>i.sound.unlock();window.addEventListener("pointerdown",g,{capture:!0,signal:e}),window.addEventListener("pointerup",g,{capture:!0,signal:e}),window.addEventListener("keydown",g,{capture:!0,signal:e}),window.addEventListener("blur",m,{signal:e}),n.addEventListener("contextmenu",v=>v.preventDefault(),{signal:e}),n.addEventListener("dblclick",v=>v.preventDefault(),{signal:e}),n.addEventListener("wheel",v=>{if(v.preventDefault(),!i.showing){const x=v.deltaMode===1?.031:.00118;r.zoom(Math.exp(Math.max(-.45,Math.min(.45,v.deltaY*x)))),t.kit&&s.cancelPreview()}},{passive:!1,signal:e}),t.host.addEventListener("pointerdown",v=>{const x=v.target.closest("[data-kind]");if(!x||l||v.button!==0||i.showing||t.hidden)return;l={kind:x.dataset.kind,id:v.pointerId,x:v.clientX,y:v.clientY,moved:!1},x.setPointerCapture(v.pointerId)},{signal:e}),t.host.addEventListener("click",v=>{performance.now()<u&&v.detail>0&&v.target.closest("[data-kind]")&&(v.preventDefault(),v.stopImmediatePropagation())},{capture:!0,signal:e}),n.addEventListener("pointerdown",v=>{if(l||i.showing&&!t.hidden)return;const x=v.clientX,y=v.clientY,M=v.shiftKey||v.button===2||v.button===1,b=!M&&!t.kit&&!t.hidden&&t.panel==="decorate"?s.pick(d(x,y)):null;if(n.setPointerCapture(v.pointerId),o.set(v.pointerId,{x,y,sx:x,sy:y,touch:v.pointerType==="touch",pan:M,dragged:!1,item:b}),o.size>1){h=!0,s.cancelPreview();for(const E of o.values())E.dragged=!0,E.item=null}},{signal:e}),window.addEventListener("pointermove",v=>{const{clientX:x,clientY:y}=v;if(l?.id===v.pointerId){const C=l;!C.moved&&Math.hypot(C.x-x,C.y-y)>5&&(l.moved=!0,t.host.classList.add("dragging")),C.moved&&p(x,y,C.kind,document.elementFromPoint(x,y)===n);return}if(i.showing)return;const M=o.get(v.pointerId);if(!M){if(v.pointerType==="touch"||l)return;if(v.target!==n||t.hidden||r.riding){t.kit&&s.cancelPreview(),n.style.cursor="";return}const C=d(x,y);if(t.panel==="decorate"&&t.kit)n.style.cursor=s.preview(C,t.kit)?"copy":"crosshair";else{const w=t.panel==="decorate"&&s.pick(C);n.style.cursor=w?"grab":s.hit(C)||i.rides.pick(C)||t.panel!=="decorate"&&Su(C,i)?"pointer":"grab"}return}const b=x-M.x,E=y-M.y;if(o.size===2){const C=[...o.values()].find(P=>P!==M),w=Math.hypot(M.x-C.x,M.y-C.y),S=Math.hypot(x-C.x,y-C.y);w>4&&S>4&&r.zoom(w/S),r.drag(b*.5,E*.5,!0),M.x=x,M.y=y;return}h||(Math.hypot(x-M.sx,y-M.sy)>(M.touch?7:4)&&(M.dragged=!0),M.dragged&&(M.item&&t.panel==="decorate"?p(x,y,M.item.kind,document.elementFromPoint(x,y)===n,M.item.id):t.kit&&!M.pan&&t.panel==="decorate"&&s.hit(d(M.sx,M.sy))?p(x,y,t.kit,!0):(s.cancelPreview(),n.style.cursor="grabbing",r.drag(b,E,M.pan)),M.x=x,M.y=y))},{signal:e}),window.addEventListener("pointercancel",m,{signal:e}),window.addEventListener("pointerup",v=>{const{clientX:x,clientY:y}=v;if(l?.id===v.pointerId){const S=l;l=null,t.host.classList.remove("dragging"),f.hidden=!0,S.moved&&(u=performance.now()+55,document.elementFromPoint(x,y)===n?_(x,y,S.kind):s.cancelPreview());return}const M=o.get(v.pointerId);if(!M)return;if(o.delete(v.pointerId),o.size===0&&h){h=!1;return}if(o.size>0||h||M.pan)return;if(n.style.cursor="grab",f.hidden=!0,t.hidden){M.dragged||t.hide(!1);return}if(i.showing||r.riding)return;if(document.elementFromPoint(x,y)!==n){s.cancelPreview();return}const b=d(x,y);if(M.dragged){M.item&&t.panel==="decorate"?_(x,y,M.item.kind,M.item.id):t.kit&&t.panel==="decorate"&&s.hit(d(M.sx,M.sy))&&_(x,y,t.kit);return}if(t.panel==="decorate"){if(t.kit){_(x,y,t.kit);return}const S=s.pick(b);if(S||s.selected){s.select(S?.id??null),t.refresh(!0);return}if(s.hit(b))return;t.open(null);return}const E=i.rides.pick(b),C=Su(b,i),w=s.hit(b)?b.ray.origin.distanceTo(i.tree.root.position)-2:1/0;E&&E.distance<w&&E.distance<(C?.distance??1/0)?t.open(E.kind):C&&C.distance<w?(t.open(C.kind==="card"?"card":null),fb(i,C)):w<1/0?t.open("decorate"):t.panel&&t.open(null)},{signal:e})}class mb{constructor(t){this.w=t;const{host:e}=this;if(e.dataset.panel="",e.innerHTML=cb(),Wr&&t.prefs.name.trim()){const s=t.prefs.name.trim(),r=Array.from(s);this.el(".light-up small").textContent="为 "+r.slice(0,9).join("")+(r.length>9?"…":"")+" 点亮"}this.sheet=this.el("#sheet"),this.ride=this.el(".ride-bar"),this.bar=this.el(".progress div"),this.toast=this.el(".status"),this.note=this.el(".dedication");const n=this.abort.signal;pb(t,this,n),e.addEventListener("click",s=>{const r=s.target.closest("[data-act]");r&&!r.disabled&&this.action(r.dataset.act)},{signal:n}),e.addEventListener("input",s=>this.input(s,!1),{signal:n}),e.addEventListener("change",s=>this.input(s,!0),{signal:n}),window.addEventListener("keydown",this.press,{signal:n}),window.addEventListener("resize",()=>{t.resize(),this.inset(),t.showing&&this.fitMessage()},{signal:n}),document.addEventListener("visibilitychange",()=>t.visibility(document.hidden),{signal:n}),document.addEventListener("fullscreenchange",()=>this.fullscreenIcon(),{signal:n}),this.fullscreenIcon(),t.onFrame=this.frame}w;host=document.querySelector("#hud");sheet;ride;bar;toast;note;timer=0;busy=!1;finish=!1;previouslyHome=!0;abort=new AbortController;returning=!1;images={};panel=null;kit=null;hidden=!1;el(t){return this.host.querySelector(t)}button(t){return this.el('[data-act="'+t+'"]')}fullscreenIcon(){const t=this.button("fullscreen"),e=!!document.fullscreenElement;t.hidden=!document.fullscreenEnabled;const n=e?"退出全屏":"全屏";t.dataset.tip=n,t.setAttribute("aria-label",n),t.innerHTML=mi(e?"shrink":"expand")}fullscreen(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>this.notify("请用浏览器的全屏选项"))}notify(t){window.clearTimeout(this.timer),this.toast.textContent=t,this.toast.classList.add("visible"),this.timer=window.setTimeout(()=>this.toast.classList.remove("visible"),2200)}hide(t=!0){this.hidden=t,this.host.classList.toggle("hidden",t),this.host.inert=t,t&&(this.open(null),this.w.canvas.focus({preventScroll:!0}))}open(t){const{tree:e,director:n}=this.w,s=this.panel;if(!(t===s&&t!==null)){e.cancelPreview(),e.select(null),this.kit=null,this.panel=t,this.host.dataset.panel=t||"",s==="decorate"&&this.returning&&n.mode==="tree"&&!this.w.showing&&!n.riding&&!this.hidden&&n.preset("home"),t==="decorate"&&(this.images.red||(this.images=nb(this.w)),this.returning=n.mode!=="tree",this.returning&&n.preset("tree"));for(const r of this.host.querySelectorAll('button[data-act^="panel:"]')){const o=r.dataset.act==="panel:"+t;r.classList.toggle("chosen",o),r.setAttribute("aria-expanded",String(o))}this.refresh(),this.inset()}}inset(){const t=this.panel==="decorate",e=innerWidth>=790||innerWidth>innerHeight,n=t&&e?this.sheet.getBoundingClientRect().width+Math.min(34,innerWidth*.035):0,s=t?e?innerHeight<=540?Math.min(47,innerHeight*.115):0:Math.min(innerHeight*.3,240):0;this.w.director.setPanel(n,s)}refresh(t=!1){const{panel:e,w:n,sheet:s}=this;if(!e){s.hidden=!0,s.replaceChildren();return}const r=t?s.querySelector(".palette")?.scrollLeft:0,o=t?s.scrollTop:0,a=document.activeElement?.dataset.act;s.hidden=!1,s.dataset.name=e,s.innerHTML=hb(e,n,this.kit,this.images);const c=s.querySelector("h2").textContent;s.setAttribute("aria-label",c??e),e==="card"&&(this.el("#sender").value=n.prefs.name,this.el("#wish").value=n.prefs.wish),s.scrollTop=o,r&&(this.el(".palette").scrollLeft=r),a&&t&&s.querySelector('[data-act="'+a+'"]')?.focus({preventScroll:!0})}updateRide(){const{director:t,rides:e}=this.w;if(this.host.classList.toggle("aboard",t.riding),this.ride.hidden=!t.riding,!t.riding)return;const n=t.mode!=="wheel",s=n?e.trainRunning:e.wheelRunning;this.el(".ride-bar > span").textContent=t.mode==="train"?"车头视角":n?"火车跟拍":"摩天轮观景";const r=this.button("ride-toggle");r.innerHTML=mi(s?"pause":"play"),r.dataset.tip=s?"暂停":"启动",r.setAttribute("aria-label",r.dataset.tip),this.ride.querySelector('[data-act="horn"]').hidden=!n}input(t,e){const n=t.target,{prefs:s,tree:r,rides:o}=this.w;if(n.id==="sender"||n.id==="wish"){n.id==="sender"?s.name=n.value:s.wish=n.value,this.w.sync();return}const a=n.dataset.range;if(!a)return;const c=Number(n.value);if(n.style.setProperty("--range",(c-Number(n.min))/(Number(n.max)-Number(n.min))*100+"%"),n.closest("label").querySelector("output").textContent=s0(a,c),a==="speed")this.panel==="train"?o.trainSpeed=c:o.wheelSpeed=c;else if((a==="size"||a==="angle")&&r.selected){if(r.transform(a==="size"?c:r.selected.scale,a==="angle"?c:r.selected.angle,e),e){const l=this.button("undo");l&&(l.disabled=!r.canUndo);const h=this.button("redo");h&&(h.disabled=!r.canRedo)}}else(a==="wind"||a==="brightness"||a==="bloom"||a==="musicVolume"||a==="soundVolume")&&(s[a]=c,this.w.sync(e))}history(t){const{tree:e}=this.w;e.cancelPreview(),this.kit=null,t==="shuffle"?(e.randomize(),this.notify("已换上新装扮")):(e[t](),t==="clear"&&this.notify("已清空装饰，可撤销恢复")),this.refresh(!0)}action(t){const[e,n]=t.split(":"),s=this.w,{prefs:r,tree:o,rides:a,director:c}=s;switch(e){case"panel":this.open(this.panel===n?null:n);return;case"close":this.open(null);return;case"hide":this.hide();return;case"fullscreen":this.fullscreen();return;case"undo":case"redo":case"shuffle":case"clear":case"remove":this.history(e);return;case"item":o.cancelPreview(),this.kit=this.kit===n?null:n,o.select(null);break;case"deselect":o.select(null);break;case"save":this.notify(o.save()?"装扮已保存在此浏览器":"浏览器未允许本地存储");return;case"toggle":case"ride-toggle":this.panel==="wheel"||c.mode==="wheel"?a.wheelRunning=!a.wheelRunning:a.trainRunning=!a.trainRunning,this.updateRide();break;case"horn":s.whistle(),this.notify("汽笛响起");return;case"enter":this.open(null),s.enter(n),this.updateRide();return;case"leave":s.exit(),this.updateRide();return;case"wheel-mode":a.wheelMode=n;break;case"snow":r.snowfall=Number(n);break;case"quality":s.setQuality(Number(n));break;case"color":o.setLights(n,o.mode==="off"?"twinkle":o.mode);break;case"light-mode":o.setLights(o.color,n);break;case"switch":(n==="aurora"||n==="music"||n==="sounds")&&(r[n]=!r[n]),s.sound.unlock();break;case"preset":this.open(null),s.preset(n);return;case"centre":c.preset("tree");return;case"home":this.open(null),c.preset("home");return;case"light":case"replay":this.show();return;case"show-exit":this.stop();return;case"postcard":this.wrap();return;case"save-card":case"save-photo":this.download(e==="save-card");return}s.sync(),this.refresh(!0)}async wrap(){if(!this.busy){this.busy=!0;try{await ob(this.w),this.notify("互动贺卡已生成，可离线打开")}catch{this.notify("请用完整版打开后再保存互动贺卡")}finally{this.busy=!1}}}async download(t){if(!this.busy){this.busy=!0,this.notify("正在冲印高清照片…");try{const e=await rb(this.w,t);this.notify("已生成 "+e+" 纪念图")}catch{this.notify("照片未能导出，请降低画质后重试")}finally{this.busy=!1}}}show(){this.open(null),this.w.lightUp(),this.finish=!1,this.host.classList.remove("finished","aboard"),this.host.classList.add("performing"),this.toast.classList.remove("visible");const{name:t,wish:e}=this.w.prefs;this.el(".recipient").textContent=t.trim()?"To  "+t.trim():"",this.el(".dedication p").textContent=e.trim().split(/\n+/).map(n=>n.trim()).join(e.split(/\n+/).length>3?" ":`
`)||i0,this.note.style.opacity="0",this.fitMessage(),this.updateRide()}fitMessage(){const t=innerWidth/innerHeight>1,e=this.note;e.classList.remove("extended","flow");let n=innerHeight*(t?.253:.246);(e.offsetHeight>n||!t&&e.offsetHeight>innerHeight*.176)&&(e.classList.add("extended"),n=innerHeight*(t?.273:.272),e.offsetHeight>n&&e.classList.add("flow"));const s=Math.min(1,n/Math.max(1,e.offsetHeight));this.note.style.scale=String(s)}stop(){this.host.classList.remove("performing","finished"),this.w.exit(),this.finish=!1,this.note.style.opacity="0",this.bar.style.transform="scaleX(0)"}frame=()=>{const{w:t}=this,e=t.director.mode==="home"||t.director.mode==="aerial"||t.director.mode==="orbit";if(e!==this.previouslyHome&&(this.host.classList.toggle("closeup",!e),this.previouslyHome=e),!t.showing||this.finish)return;const n=t.frame.showTime,s=Zt(21.95,24.76,n);this.bar.style.transform="scaleX("+Math.min(1,n/El)+")",this.note.style.opacity=String(s),this.note.style.transform="translateY("+(1-s)*24+"px)",n>=El&&(this.finish=!0,this.host.classList.add("finished"))};press=t=>{const{w:e}=this,{director:n}=e,s=t.key.toLowerCase();if(s==="escape"){this.hidden?this.hide(!1):e.showing?this.stop():n.riding?(e.exit(),this.updateRide()):this.kit||e.tree.selected?(e.tree.cancelPreview(),this.kit=null,e.tree.select(null),this.refresh()):this.panel&&this.open(null);return}if(!t.target?.matches("input,textarea,[contenteditable=true]")){if(t.metaKey||t.ctrlKey){if(e.showing||n.riding||this.hidden||this.panel!=="decorate"&&this.panel!=="lights")return;s==="z"||s==="y"?(t.preventDefault(),this.history(t.shiftKey||s==="y"?"redo":"undo")):s==="s"&&this.panel==="decorate"&&(t.preventDefault(),this.action("save"));return}if(s==="h"){this.hide(!this.hidden);return}e.showing||this.hidden||(s==="f"&&document.fullscreenEnabled?this.fullscreen():s==="0"?(n.riding&&this.action("leave"),this.action("home")):s==="delete"||s==="backspace"?this.panel==="decorate"&&e.tree.selected&&(t.preventDefault(),this.history("remove")):s===" "&&!t.target?.matches("button")&&(n.riding||this.panel==="wheel"||this.panel==="train")?(t.preventDefault(),this.action("toggle")):s==="+"||s==="="?n.zoom(.89):s==="-"?n.zoom(1.12):s.startsWith("arrow")&&(t.preventDefault(),n.drag(s==="arrowleft"?32:s==="arrowright"?-32:0,s==="arrowup"?24:s==="arrowdown"?-24:0,t.shiftKey)))}};dispose(){this.abort.abort(),clearTimeout(this.timer),this.w.onFrame=void 0}}const Ec=document.querySelector("#view"),Js=document.querySelector("#intro"),Tl=Js.querySelector(".caption"),gb=Js.querySelector(".light-track i");function vb(i){console.error(i),Js.classList.remove("alight"),Js.dataset.error="true",Tl.textContent="无法开启三维画面。请启用硬件加速，并使用支持 WebGL 2 的浏览器。"}async function xb(){const i=new ry(Ec),t=new AbortController,{signal:e}=t,n=()=>i.sound.unlock();window.addEventListener("pointerdown",n,{once:!0,signal:e}),window.addEventListener("pointerup",n,{once:!0,signal:e}),await i.start((s,r)=>{gb.style.width=100*s+"%",Tl.textContent=r}),window.removeEventListener("pointerdown",n),window.removeEventListener("pointerup",n),new mb(i),Object.assign(window,{wonderland:i}),Js.classList.add("alight"),Ec.addEventListener("webglcontextlost",s=>{s.preventDefault(),i.visibility(!0),Js.classList.remove("alight"),Tl.textContent="显卡连接中断，正在恢复画面…"},{signal:e}),Ec.addEventListener("webglcontextrestored",()=>location.reload(),{once:!0,signal:e})}xb().catch(vb);
