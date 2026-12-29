(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Wc="180",xh=0,Sl=1,yh=2,Qf=1,eu=2,pi=3,Oi=0,vn=1,gt=2,Ni=0,Ds=1,Ht=2,wl=3,bl=4,Mh=5,$i=100,Sh=101,wh=102,bh=103,Th=104,Eh=200,Ah=201,Ch=202,Rh=203,Za=204,Ka=205,Ph=206,Ih=207,Lh=208,Dh=209,Uh=210,Nh=211,Fh=212,Oh=213,zh=214,ja=0,$a=1,Ja=2,zs=3,Qa=4,ec=5,tc=6,nc=7,tu=0,Bh=1,kh=2,Fi=0,Hh=1,Gh=2,Vh=3,nu=4,Wh=5,Xh=6,qh=7,iu=300,Bs=301,ks=302,ic=303,sc=304,Xo=306,Hs=1e3,Qi=1001,rc=1002,Xn=1003,Yh=1004,kr=1005,Qn=1006,oa=1007,es=1008,si=1009,su=1010,ru=1011,vr=1012,Xc=1013,ss=1014,vi=1015,Ir=1016,qc=1017,Yc=1018,_r=1020,ou=35902,au=35899,cu=1021,lu=1022,Vn=1023,xr=1026,yr=1027,fu=1028,Zc=1029,uu=1030,Kc=1031,jc=1033,yo=33776,Mo=33777,So=33778,wo=33779,oc=35840,ac=35841,cc=35842,lc=35843,fc=36196,uc=37492,hc=37496,dc=37808,pc=37809,mc=37810,gc=37811,vc=37812,_c=37813,xc=37814,yc=37815,Mc=37816,Sc=37817,wc=37818,bc=37819,Tc=37820,Ec=37821,Ac=36492,Cc=36494,Rc=36495,Pc=36283,Ic=36284,Lc=36285,Dc=36286,Zh=3200,Kh=3201,hu=0,jh=1,Li="",gn="srgb",Gs="srgb-linear",Lo="linear",Et="srgb",hs=7680,Tl=519,$h=512,Jh=513,Qh=514,du=515,ed=516,td=517,nd=518,id=519,Uc=35044,El="300 es",ei=2e3,Do=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const ur=Math.PI/180,Mr=180/Math.PI;function ni(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function sd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function rd(n,e,t){return n!==e?(t-n)/(e-n):0}function hr(n,e,t){return(1-t)*n+t*e}function od(n,e,t,i){return hr(n,e,1-Math.exp(-t*i))}function ad(n,e=1){return e-Math.abs($c(n,e*2)-e)}function cd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ld(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function fd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ud(n,e){return n+Math.random()*(e-n)}function hd(n){return n*(.5-Math.random())}function dd(n){n!==void 0&&(Al=n);let e=Al+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pd(n){return n*ur}function md(n){return n*Mr}function gd(n){return(n&n-1)===0&&n!==0}function vd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xd(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),f=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),h=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*f,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*p,c*h,a*l);break;case"YXY":n.set(c*h,a*f,c*p,a*l);break;case"ZYZ":n.set(c*p,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const yd={DEG2RAD:ur,RAD2DEG:Mr,generateUUID:ni,clamp:pt,euclideanModulo:$c,mapLinear:sd,inverseLerp:rd,lerp:hr,damp:od,pingpong:ad,smoothstep:cd,smootherstep:ld,randInt:fd,randFloat:ud,randFloatSpread:hd,seededRandom:dd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:vd,floorPowerOfTwo:_d,setQuaternionFromProperEuler:xd,normalize:wt,denormalize:Gn};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3];const d=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==d||l!==h||f!==p){let g=1-a;const m=c*d+l*h+f*p+u*_,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const I=Math.sqrt(y),E=Math.atan2(I,m*S);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}const x=a*S;if(c=c*g+d*x,l=l*g+h*x,f=f*g+p*x,u=u*g+_*x,g===1-a){const I=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=I,l*=I,f*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+f*u+c*h-l*d,e[t+1]=c*p+f*d+l*u-a*h,e[t+2]=l*p+f*h+a*d-c*u,e[t+3]=f*p-a*u-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),u=a(r/2),d=c(i/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*f*u+l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u-d*h*p;break;case"YXZ":this._x=d*f*u+l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u+d*h*p;break;case"ZXY":this._x=d*f*u-l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u-d*h*p;break;case"ZYX":this._x=d*f*u-l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u+d*h*p;break;case"YZX":this._x=d*f*u+l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u-d*h*p;break;case"XZY":this._x=d*f*u-l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u+d*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>u){const h=2*Math.sqrt(1+i-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){const h=2*Math.sqrt(1+a-i-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+u-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),f=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*f,this.y=i+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new P,Cl=new Lr;class ht{constructor(e,t,i,s,r,o,a,c,l){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],h=i[5],p=i[8],_=s[0],g=s[3],m=s[6],S=s[1],y=s[4],x=s[7],I=s[2],E=s[5],A=s[8];return r[0]=o*_+a*S+c*I,r[3]=o*g+a*y+c*E,r[6]=o*m+a*x+c*A,r[1]=l*_+f*S+u*I,r[4]=l*g+f*y+u*E,r[7]=l*m+f*x+u*A,r[2]=d*_+h*S+p*I,r[5]=d*g+h*y+p*E,r[8]=d*m+h*x+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*r,h=l*r-o*c,p=t*u+i*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*l-f*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=h*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new ht;function pu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Md(){const n=Uo("canvas");return n.style.display="block",n}const Rl={};function Sr(n){n in Rl||(Rl[n]=!0,console.warn(n))}function Sd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Pl=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const n={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gs]:{primaries:e,whitePoint:i,transfer:Lo,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const xt=wd();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ds;class bd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ds===void 0&&(ds=Uo("canvas")),ds.width=e.width,ds.height=e.height;const s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Uo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Td=0;class Jc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function la(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ed=0;const fa=new P;class _n extends Zs{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=Qi,s=Qi,r=Qn,o=es,a=Vn,c=si,l=_n.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ni(),this.name="",this.source=new Jc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=iu;_n.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],h=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(h+1)/2,I=(m+1)/2,E=(f+d)/4,A=(u+_)/4,F=(p+g)/4;return y>x&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):x>I?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=F/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-_)/S,this.z=(d-f)/S,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ad extends Zs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new _n(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class mu extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Gr.subVectors(this.max,Js),ps.subVectors(e.a,Js),ms.subVectors(e.b,Js),gs.subVectors(e.c,Js),bi.subVectors(ms,ps),Ti.subVectors(gs,ms),Wi.subVectors(ps,gs);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!ua(t,ps,ms,gs,Gr)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,ps,ms,gs,Gr))?!1:(Vr.crossVectors(bi,Ti),t=[Vr.x,Vr.y,Vr.z],ua(t,ps,ms,gs,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new P,new P,new P,new P,new P,new P,new P,new P],Bn=new P,Hr=new Dr,ps=new P,ms=new P,gs=new P,bi=new P,Ti=new P,Wi=new P,Js=new P,Gr=new P,Vr=new P,Xi=new P;function ua(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xi.fromArray(n,r);const a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),f=i.dot(Xi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Rd=new Dr,Qs=new P,ha=new P;class qo{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Rd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ha)),this.expandByPoint(Qs.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const fi=new P,da=new P,Wr=new P,Ei=new P,pa=new P,Xr=new P,ma=new P;class Qc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){da.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(da);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=Ei.dot(this.direction),c=-Ei.dot(Wr),l=Ei.lengthSq(),f=Math.abs(1-o*o);let u,d,h,p;if(f>0)if(u=o*c-a,d=o*a-c,p=r*f,u>=0)if(d>=-p)if(d<=p){const _=1/f;u*=_,d*=_,h=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(da).addScaledVector(Wr,d),h}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,s,r){pa.subVectors(t,e),Xr.subVectors(i,e),ma.crossVectors(pa,Xr);let o=this.direction.dot(ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);const c=a*this.direction.dot(Xr.crossVectors(Ei,Xr));if(c<0)return null;const l=a*this.direction.dot(pa.cross(Ei));if(l<0||c+l>o)return null;const f=-a*Ei.dot(ma);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,s,r,o,a,c,l,f,u,d,h,p,_,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,f,u,d,h,p,_,g)}set(e,t,i,s,r,o,a,c,l,f,u,d,h,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=d,m[3]=h,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*f,h=o*u,p=a*f,_=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=h+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+h*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,h=c*u,p=l*f,_=l*u;t[0]=d+_*a,t[4]=p*a-h,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,h=c*u,p=l*f,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*f,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,h=o*u,p=a*f,_=a*u;t[0]=c*f,t[4]=p*l-h,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=h*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,h=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=_-d*u,t[8]=p*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,h=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+_,t[5]=o*f,t[9]=h*u-p,t[2]=p*u-h,t[6]=a*f,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,i){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ai.crossVectors(i,Tn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ai.crossVectors(i,Tn)),Ai.normalize(),qr.crossVectors(Tn,Ai),s[0]=Ai.x,s[4]=qr.x,s[8]=Tn.x,s[1]=Ai.y,s[5]=qr.y,s[9]=Tn.y,s[2]=Ai.z,s[6]=qr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],h=i[13],p=i[2],_=i[6],g=i[10],m=i[14],S=i[3],y=i[7],x=i[11],I=i[15],E=s[0],A=s[4],F=s[8],b=s[12],M=s[1],D=s[5],R=s[9],z=s[13],B=s[2],H=s[6],G=s[10],j=s[14],K=s[3],he=s[7],U=s[11],X=s[15];return r[0]=o*E+a*M+c*B+l*K,r[4]=o*A+a*D+c*H+l*he,r[8]=o*F+a*R+c*G+l*U,r[12]=o*b+a*z+c*j+l*X,r[1]=f*E+u*M+d*B+h*K,r[5]=f*A+u*D+d*H+h*he,r[9]=f*F+u*R+d*G+h*U,r[13]=f*b+u*z+d*j+h*X,r[2]=p*E+_*M+g*B+m*K,r[6]=p*A+_*D+g*H+m*he,r[10]=p*F+_*R+g*G+m*U,r[14]=p*b+_*z+g*j+m*X,r[3]=S*E+y*M+x*B+I*K,r[7]=S*A+y*D+x*H+I*he,r[11]=S*F+y*R+x*G+I*U,r[15]=S*b+y*z+x*j+I*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],h=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*h-i*c*h)+_*(+t*c*h-t*l*d+r*o*d-s*o*h+s*l*f-r*c*f)+g*(+t*l*u-t*a*h-r*o*u+i*o*h+r*a*f-i*l*f)+m*(-s*a*f-t*c*u+t*a*d+s*o*u-i*o*d+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],h=e[11],p=e[12],_=e[13],g=e[14],m=e[15],S=u*g*l-_*d*l+_*c*h-a*g*h-u*c*m+a*d*m,y=p*d*l-f*g*l-p*c*h+o*g*h+f*c*m-o*d*m,x=f*_*l-p*u*l+p*a*h-o*_*h-f*a*m+o*u*m,I=p*u*c-f*_*c-p*a*d+o*_*d+f*a*g-o*u*g,E=t*S+i*y+s*x+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=S*A,e[1]=(_*d*r-u*g*r-_*s*h+i*g*h+u*s*m-i*d*m)*A,e[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*m+i*c*m)*A,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*h-i*c*h)*A,e[4]=y*A,e[5]=(f*g*r-p*d*r+p*s*h-t*g*h-f*s*m+t*d*m)*A,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*A,e[7]=(o*d*r-f*c*r+f*s*l-t*d*l-o*s*h+t*c*h)*A,e[8]=x*A,e[9]=(p*u*r-f*_*r-p*i*h+t*_*h+f*i*m-t*u*m)*A,e[10]=(o*_*r-p*a*r+p*i*l-t*_*l-o*i*m+t*a*m)*A,e[11]=(f*a*r-o*u*r-f*i*l+t*u*l+o*i*h-t*a*h)*A,e[12]=I*A,e[13]=(f*_*s-p*u*s+p*i*d-t*_*d-f*i*g+t*u*g)*A,e[14]=(p*a*s-o*_*s-p*i*c+t*_*c+o*i*g-t*a*g)*A,e[15]=(o*u*s-f*a*s+f*i*c-t*u*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,u=a+a,d=r*l,h=r*f,p=r*u,_=o*f,g=o*u,m=a*u,S=c*l,y=c*f,x=c*u,I=i.x,E=i.y,A=i.z;return s[0]=(1-(_+m))*I,s[1]=(h+x)*I,s[2]=(p-y)*I,s[3]=0,s[4]=(h-x)*E,s[5]=(1-(d+m))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(p+y)*A,s[9]=(g-S)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);const l=1/r,f=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ei,c=!1){const l=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Do)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ei,c=!1){const l=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ei)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Do)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const vs=new P,kn=new It,Pd=new P(0,0,0),Id=new P(1,1,1),Ai=new P,qr=new P,Tn=new P,Ll=new It,Dl=new Lr;class ri{constructor(e=0,t=0,i=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const Ul=new P,_s=new Lr,ui=new It,Yr=new P,er=new P,Dd=new P,Ud=new Lr,Nl=new P(1,0,0),Fl=new P(0,1,0),Ol=new P(0,0,1),zl={type:"added"},Nd={type:"removed"},xs={type:"childadded",child:null},ga={type:"childremoved",child:null};class Kt extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new P,t=new ri,i=new Lr,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new ht}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Fl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Fl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(er,Yr,this.up):ui.lookAt(Yr,er,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ui),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Kt.DEFAULT_UP=new P(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new P,hi=new P,va=new P,di=new P,ys=new P,Ms=new P,Bl=new P,_a=new P,xa=new P,ya=new P,Ma=new At,Sa=new At,wa=new At;class Un{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),hi.subVectors(i,t),va.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(hi),c=Hn.dot(va),l=hi.dot(hi),f=hi.dot(va),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,h=(l*c-a*f)*d,p=(o*f-a*c)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ma.setScalar(0),Sa.setScalar(0),wa.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,i),wa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(wa,r.z),o}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),hi.subVectors(e,t),Hn.cross(hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;ys.subVectors(s,i),Ms.subVectors(r,i),_a.subVectors(e,i);const c=ys.dot(_a),l=Ms.dot(_a);if(c<=0&&l<=0)return t.copy(i);xa.subVectors(e,s);const f=ys.dot(xa),u=Ms.dot(xa);if(f>=0&&u<=f)return t.copy(s);const d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ys,o);ya.subVectors(e,r);const h=ys.dot(ya),p=Ms.dot(ya);if(p>=0&&h<=p)return t.copy(r);const _=h*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Ms,a);const g=f*p-h*u;if(g<=0&&u-f>=0&&h-p>=0)return Bl.subVectors(r,s),a=(u-f)/(u-f+(h-p)),t.copy(s).addScaledVector(Bl,a);const m=1/(g+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function ba(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=$c(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ba(o,r,e+1/3),this.g=ba(o,r,e),this.b=ba(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return xt.workingToColorSpace(fn.copy(this),e),Math.round(pt(fn.r*255,0,255))*65536+Math.round(pt(fn.g*255,0,255))*256+Math.round(pt(fn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(fn.copy(this),t);const i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=gn){xt.workingToColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,s=fn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Zr);const i=hr(Ci.h,Zr.h,t),s=hr(Ci.s,Zr.s,t),r=hr(Ci.l,Zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new je;je.NAMES=gu;let Fd=0;class ls extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ds,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ka,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==Ka&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mt extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new P,Kr=new xe;let Od=0;class un{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}}class vu extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _u extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}let zd=0;const Ln=new It,Ta=new Kt,Ss=new P,En=new Dr,tr=new Dr,Qt=new P;class Bt extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?_u:vu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(En.min,tr.min),En.expandByPoint(Qt),Qt.addVectors(En.max,tr.max),En.expandByPoint(Qt)):(En.expandByPoint(tr.min),En.expandByPoint(tr.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Qt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),Qt.add(Ss)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new P,c[F]=new P;const l=new P,f=new P,u=new P,d=new xe,h=new xe,p=new xe,_=new P,g=new P;function m(F,b,M){l.fromBufferAttribute(i,F),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,F),h.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),f.sub(l),u.sub(l),h.sub(d),p.sub(d);const D=1/(h.x*p.y-p.x*h.y);isFinite(D)&&(_.copy(f).multiplyScalar(p.y).addScaledVector(u,-h.y).multiplyScalar(D),g.copy(u).multiplyScalar(h.x).addScaledVector(f,-p.x).multiplyScalar(D),a[F].add(_),a[b].add(_),a[M].add(_),c[F].add(g),c[b].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,b=S.length;F<b;++F){const M=S[F],D=M.start,R=M.count;for(let z=D,B=D+R;z<B;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new P,x=new P,I=new P,E=new P;function A(F){I.fromBufferAttribute(s,F),E.copy(I);const b=a[F];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),x.crossVectors(E,b);const D=x.dot(c[F])<0?-1:1;o.setXYZW(F,y.x,y.y,y.z,D)}for(let F=0,b=S.length;F<b;++F){const M=S[F],D=M.start,R=M.count;for(let z=D,B=D+R;z<B;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,f=new P,u=new P;if(e)for(let d=0,h=e.count;d<h;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f);let h=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let m=0;m<f;m++)d[p++]=l[h++]}return new un(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const d=l[f],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){const h=l[u];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kl=new It,qi=new Qc,jr=new qo,Hl=new P,$r=new P,Jr=new P,Qr=new P,Ea=new P,eo=new P,Gl=new P,to=new P;class ze extends Kt{constructor(e=new Bt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],u=r[c];f!==0&&(Ea.fromBufferAttribute(u,e),o?eo.addScaledVector(Ea,f):eo.addScaledVector(Ea.sub(t),f))}t.add(eo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(jr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(jr,Hl)===null||qi.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(kl.copy(r).invert(),qi.copy(e.ray).applyMatrix4(kl),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],S=Math.max(g.start,h.start),y=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let x=S,I=y;x<I;x+=3){const E=a.getX(x),A=a.getX(x+1),F=a.getX(x+2);s=no(this,m,e,i,l,f,u,E,A,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=p,m=_;g<m;g+=3){const S=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=no(this,o,e,i,l,f,u,S,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],S=Math.max(g.start,h.start),y=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let x=S,I=y;x<I;x+=3){const E=x,A=x+1,F=x+2;s=no(this,m,e,i,l,f,u,E,A,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=p,m=_;g<m;g+=3){const S=g,y=g+1,x=g+2;s=no(this,o,e,i,l,f,u,S,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Bd(n,e,t,i,s,r,o,a){let c;if(e.side===vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;to.copy(a),to.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:n}}function no(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,$r),n.getVertexPosition(c,Jr),n.getVertexPosition(l,Qr);const f=Bd(n,e,t,i,$r,Jr,Qr,Gl);if(f){const u=new P;Un.getBarycoord(Gl,$r,Jr,Qr,u),s&&(f.uv=Un.getInterpolatedAttribute(s,a,c,l,u,new xe)),r&&(f.uv1=Un.getInterpolatedAttribute(r,a,c,l,u,new xe)),o&&(f.normal=Un.getInterpolatedAttribute(o,a,c,l,u,new P),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};Un.getNormal($r,Jr,Qr,d.normal),f.face=d,f.barycoord=u}return f}class Y extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let d=0,h=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(u,2));function p(_,g,m,S,y,x,I,E,A,F,b){const M=x/A,D=I/F,R=x/2,z=I/2,B=E/2,H=A+1,G=F+1;let j=0,K=0;const he=new P;for(let U=0;U<G;U++){const X=U*D-z;for(let ue=0;ue<H;ue++){const fe=ue*M-R;he[_]=fe*S,he[g]=X*y,he[m]=B,l.push(he.x,he.y,he.z),he[_]=0,he[g]=0,he[m]=E>0?1:-1,f.push(he.x,he.y,he.z),u.push(ue/A),u.push(1-U/F),j+=1}}for(let U=0;U<F;U++)for(let X=0;X<A;X++){const ue=d+X+H*U,fe=d+X+H*(U+1),Re=d+(X+1)+H*(U+1),ae=d+(X+1)+H*U;c.push(ue,fe,ae),c.push(fe,Re,ae),K+=6}a.addGroup(h,K,b),h+=K,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Y(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function mn(n){const e={};for(let t=0;t<n.length;t++){const i=Vs(n[t]);for(const s in i)e[s]=i[s]}return e}function kd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const Hd={clone:Vs,merge:mn};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class yu extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new P,Vl=new xe,Wl=new xe;class An extends yu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Wl),t.subVectors(Wl,Vl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,bs=1;class Wd extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(ws,bs,e,t);s.layers=this.layers,this.add(s);const r=new An(ws,bs,e,t);r.layers=this.layers,this.add(r);const o=new An(ws,bs,e,t);o.layers=this.layers,this.add(o);const a=new An(ws,bs,e,t);a.layers=this.layers,this.add(a);const c=new An(ws,bs,e,t);c.layers=this.layers,this.add(c);const l=new An(ws,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Mu extends _n{constructor(e=[],t=Bs,i,s,r,o,a,c,l,f){super(e,t,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Ni});r.uniforms.tEquirect.value=t;const o=new ze(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=Qn),new Wd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Ce extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,p=.005;l.inputState.pinching&&d>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class tl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=i}clone(){return new tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yd extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new P;class No{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new No(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ur extends ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ts;const nr=new P,Es=new P,As=new P,Cs=new xe,ir=new xe,Su=new It,io=new P,sr=new P,so=new P,Xl=new xe,Ca=new xe,ql=new xe;class Yo extends Kt{constructor(e=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zd(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new No(i,3,0,!1)),Ts.setAttribute("uv",new No(i,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Su.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ro(io.set(-.5,-.5,0),As,o,Es,s,r),ro(sr.set(.5,-.5,0),As,o,Es,s,r),ro(so.set(.5,.5,0),As,o,Es,s,r),Xl.set(0,0),Ca.set(1,0),ql.set(1,1);let a=e.ray.intersectTriangle(io,sr,so,!1,nr);if(a===null&&(ro(sr.set(-.5,.5,0),As,o,Es,s,r),Ca.set(0,1),a=e.ray.intersectTriangle(io,so,sr,!1,nr),a===null))return;const c=e.ray.origin.distanceTo(nr);c<e.near||c>e.far||t.push({distance:c,point:nr.clone(),uv:Un.getInterpolation(nr,io,sr,so,Xl,Ca,ql,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ro(n,e,t,i,s,r){Cs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ir.x=r*Cs.x-s*Cs.y,ir.y=s*Cs.x+r*Cs.y):ir.copy(Cs),n.copy(e),n.x+=ir.x,n.y+=ir.y,n.applyMatrix4(Su)}const Ra=new P,Kd=new P,jd=new ht;class gi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ra.subVectors(i,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ra),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||jd.getNormalMatrix(e),s=this.coplanarPoint(Ra).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new qo,$d=new xe(.5,.5),oo=new P;class nl{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],d=r[6],h=r[7],p=r[8],_=r[9],g=r[10],m=r[11],S=r[12],y=r[13],x=r[14],I=r[15];if(s[0].setComponents(l-o,h-f,m-p,I-S).normalize(),s[1].setComponents(l+o,h+f,m+p,I+S).normalize(),s[2].setComponents(l+a,h+u,m+_,I+y).normalize(),s[3].setComponents(l-a,h-u,m-_,I-y).normalize(),i)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,h-d,m-g,I-x).normalize();else if(s[4].setComponents(l-c,h-d,m-g,I-x).normalize(),t===ei)s[5].setComponents(l+c,h+d,m+g,I+x).normalize();else if(t===Do)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=$d.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nr extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yl=new It,Nc=new Qc,ao=new qo,co=new P;class Zo extends Kt{constructor(e=new Bt,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Yl.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(Yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let p=d,_=h;p<_;p++){const g=l.getX(p);co.fromBufferAttribute(u,g),Zl(co,g,c,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let p=d,_=h;p<_;p++)co.fromBufferAttribute(u,p),Zl(co,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zl(n,e,t,i,s,r,o){const a=Nc.distanceSqToPoint(n);if(a<t){const c=new P;Nc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class wu extends _n{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bu extends _n{constructor(e,t,i=ss,s,r,o,a=Xn,c=Xn,l,f=xr,u=1){if(f!==xr&&f!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Tu extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new P,f=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const h=i+u/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class be extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],d=[],h=[];let p=0;const _=[],g=i/2;let m=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function S(){const x=new P,I=new P;let E=0;const A=(t-e)/i;for(let F=0;F<=r;F++){const b=[],M=F/r,D=M*(t-e)+e;for(let R=0;R<=s;R++){const z=R/s,B=z*c+a,H=Math.sin(B),G=Math.cos(B);I.x=D*H,I.y=-M*i+g,I.z=D*G,u.push(I.x,I.y,I.z),x.set(H,A,G).normalize(),d.push(x.x,x.y,x.z),h.push(z,1-M),b.push(p++)}_.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){const M=_[b][F],D=_[b+1][F],R=_[b+1][F+1],z=_[b][F+1];(e>0||b!==0)&&(f.push(M,D,z),E+=3),(t>0||b!==r-1)&&(f.push(D,R,z),E+=3)}l.addGroup(m,E,0),m+=E}function y(x){const I=p,E=new xe,A=new P;let F=0;const b=x===!0?e:t,M=x===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*M,0),d.push(0,M,0),h.push(.5,.5),p++;const D=p;for(let R=0;R<=s;R++){const B=R/s*c+a,H=Math.cos(B),G=Math.sin(B);A.x=b*G,A.y=g*M,A.z=b*H,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=H*.5+.5,E.y=G*.5*M+.5,h.push(E.x,E.y),p++}for(let R=0;R<s;R++){const z=I+R,B=D+R;x===!0?f.push(B,B+1,z):f.push(B+1,B,z),F+=3}l.addGroup(m,F,x===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ke extends be{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ke(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ko extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new P,x=new P,I=new P;for(let E=0;E<t.length;E+=3)h(t[E+0],y),h(t[E+1],x),h(t[E+2],I),c(y,x,I,S)}function c(S,y,x,I){const E=I+1,A=[];for(let F=0;F<=E;F++){A[F]=[];const b=S.clone().lerp(x,F/E),M=y.clone().lerp(x,F/E),D=E-F;for(let R=0;R<=D;R++)R===0&&F===E?A[F][R]=b:A[F][R]=b.clone().lerp(M,R/D)}for(let F=0;F<E;F++)for(let b=0;b<2*(E-F)-1;b++){const M=Math.floor(b/2);b%2===0?(d(A[F][M+1]),d(A[F+1][M]),d(A[F][M])):(d(A[F][M+1]),d(A[F+1][M+1]),d(A[F+1][M]))}}function l(S){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function f(){const S=new P;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const x=g(S)/2/Math.PI+.5,I=m(S)/Math.PI+.5;o.push(x,1-I)}p(),u()}function u(){for(let S=0;S<o.length;S+=6){const y=o[S+0],x=o[S+2],I=o[S+4],E=Math.max(y,x,I),A=Math.min(y,x,I);E>.9&&A<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function h(S,y){const x=S*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){const S=new P,y=new P,x=new P,I=new P,E=new xe,A=new xe,F=new xe;for(let b=0,M=0;b<r.length;b+=9,M+=6){S.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),F.set(o[M+4],o[M+5]),I.copy(S).add(y).add(x).divideScalar(3);const D=g(I);_(E,M+0,S,D),_(A,M+2,y,D),_(F,M+4,x,D)}}function _(S,y,x,I){I<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=I/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.vertices,e.indices,e.radius,e.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const f=i[s],d=i[s+1]-f,h=(o-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],o=[],a=new P,c=new It;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(pt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(pt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class il extends oi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*f-h*u+this.aX,l=d*u+h*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jd extends il{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sl(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,h*=f,s(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const lo=new P,Pa=new sl,Ia=new sl,La=new sl;class Eu extends oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),l=lo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Pa.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,p,_,g),Ia.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,p,_,g),La.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,p,_,g)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),Ia.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),La.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(Pa.calc(c),Ia.calc(c),La.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Qd(n,e){const t=1-n;return t*t*e}function e0(n,e){return 2*(1-n)*n*e}function t0(n,e){return n*n*e}function dr(n,e,t,i){return Qd(n,e)+e0(n,t)+t0(n,i)}function n0(n,e){const t=1-n;return t*t*t*e}function i0(n,e){const t=1-n;return 3*t*t*n*e}function s0(n,e){return 3*(1-n)*n*n*e}function r0(n,e){return n*n*n*e}function pr(n,e,t,i,s){return n0(n,e)+i0(n,t)+s0(n,i)+r0(n,s)}class Au extends oi{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class o0 extends oi{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y),pr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cu extends oi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class a0 extends oi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends oi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends oi{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Kl(a,c.x,l.x,f.x,u.x),Kl(a,c.y,l.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var Fo=Object.freeze({__proto__:null,ArcCurve:Jd,CatmullRomCurve3:Eu,CubicBezierCurve:Au,CubicBezierCurve3:o0,EllipseCurve:il,LineCurve:Cu,LineCurve3:a0,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Pu,SplineCurve:Iu});class c0 extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Fo[s.type]().fromJSON(s))}return this}}class jl extends c0{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Cu(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Ru(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Au(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Iu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){const l=new il(e,t,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fn extends jl{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new jl().fromJSON(s))}return this}}function l0(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Lu(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=p0(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const h=n[d],p=n[d+1];h<a&&(a=h),p<c&&(c=p),h>f&&(f=h),p>u&&(u=p)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return wr(r,o,t,a,c,l,0),o}function Lu(n,e,t,i,s){let r;if(s===T0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=$l(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=$l(o/i|0,n[o],n[o+1],r);return r&&Ws(r,r.next)&&(Tr(r),r=r.next),r}function os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ws(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&x0(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?u0(n,i,s,r):f0(n)){e.push(c.i,n.i,l.i),Tr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=h0(os(n),e),wr(n,e,t,i,s,r,2)):o===2&&d0(n,e,t,i,s,r):wr(os(n),e,t,i,s,r,1);break}}}function f0(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,f=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),h=Math.max(a,c,l);let p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=u&&p.y<=h&&or(s,a,r,c,o,l,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function u0(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,d=o.y,h=Math.min(a,c,l),p=Math.min(f,u,d),_=Math.max(a,c,l),g=Math.max(f,u,d),m=Fc(h,p,e,t,i),S=Fc(_,g,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=m&&x&&x.z<=S;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&or(a,f,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&or(a,f,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&or(a,f,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=h&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&or(a,f,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function h0(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Ws(i,s)&&Uu(i,t,t.next,s)&&br(i,s)&&br(s,i)&&(e.push(i.i,t.i,s.i),Tr(t),Tr(t.next),t=n=s),t=t.next}while(t!==n);return os(t)}function d0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let c=Nu(o,a);o=os(o,o.next),c=os(c,c.next),wr(o,e,t,i,s,r,0),wr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p0(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Lu(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(M0(l))}s.sort(m0);for(let r=0;r<s.length;r++)t=g0(s[r],t);return t}function m0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function g0(n,e){const t=v0(n,e);if(!t)return e;const i=Nu(t,n);return os(i,i.next),os(t,t.next)}function v0(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(Ws(n,t))return t;do{if(Ws(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Du(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);br(t,n)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&_0(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function _0(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function x0(n,e,t,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Fc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function M0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Du(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function or(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Du(n,e,t,i,s,r,o,a)}function S0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w0(n,e)&&(br(n,e)&&br(e,n)&&b0(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Ws(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ws(n,e){return n.x===e.x&&n.y===e.y}function Uu(n,e,t,i){const s=uo(Ot(n,e,t)),r=uo(Ot(n,e,i)),o=uo(Ot(t,i,n)),a=uo(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&fo(n,t,e)||r===0&&fo(n,i,e)||o===0&&fo(t,n,i)||a===0&&fo(t,e,i))}function fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uo(n){return n>0?1:n<0?-1:0}function w0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function br(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function b0(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Nu(n,e){const t=Oc(n.i,n.x,n.y),i=Oc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $l(n,e,t,i){const s=Oc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class E0{static triangulate(e,t,i=2){return l0(e,t,i)}}class _i{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return _i.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Jl(e),Ql(i,e);let o=e.length;t.forEach(Jl);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ql(i,t[c]);const a=E0.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ql(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ks extends Bt{constructor(e=new Fn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:A0;let y,x=!1,I,E,A,F;m&&(y=m.getSpacedPoints(f),x=!0,d=!1,I=m.computeFrenetFrames(f,!1),E=new P,A=new P,F=new P),d||(g=0,h=0,p=0,_=0);const b=a.extractPoints(l);let M=b.shape;const D=b.holes;if(!_i.isClockWise(M)){M=M.reverse();for(let pe=0,ce=D.length;pe<ce;pe++){const oe=D[pe];_i.isClockWise(oe)&&(D[pe]=oe.reverse())}}function z(pe){const oe=10000000000000001e-36;let re=pe[0];for(let Te=1;Te<=pe.length;Te++){const me=Te%pe.length,Ee=pe[me],ct=Ee.x-re.x,ot=Ee.y-re.y,C=ct*ct+ot*ot,w=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(re.x),Math.abs(re.y)),q=oe*w*w;if(C<=q){pe.splice(me,1),Te--;continue}re=Ee}}z(M),D.forEach(z);const B=D.length,H=M;for(let pe=0;pe<B;pe++){const ce=D[pe];M=M.concat(ce)}function G(pe,ce,oe){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(ce,oe)}const j=M.length;function K(pe,ce,oe){let re,Te,me;const Ee=pe.x-ce.x,ct=pe.y-ce.y,ot=oe.x-pe.x,C=oe.y-pe.y,w=Ee*Ee+ct*ct,q=Ee*C-ct*ot;if(Math.abs(q)>Number.EPSILON){const te=Math.sqrt(w),de=Math.sqrt(ot*ot+C*C),ne=ce.x-ct/te,qe=ce.y+Ee/te,Se=oe.x-C/de,Ve=oe.y+ot/de,We=((Se-ne)*C-(Ve-qe)*ot)/(Ee*C-ct*ot);re=ne+Ee*We-pe.x,Te=qe+ct*We-pe.y;const ve=re*re+Te*Te;if(ve<=2)return new xe(re,Te);me=Math.sqrt(ve/2)}else{let te=!1;Ee>Number.EPSILON?ot>Number.EPSILON&&(te=!0):Ee<-Number.EPSILON?ot<-Number.EPSILON&&(te=!0):Math.sign(ct)===Math.sign(C)&&(te=!0),te?(re=-ct,Te=Ee,me=Math.sqrt(w)):(re=Ee,Te=ct,me=Math.sqrt(w/2))}return new xe(re/me,Te/me)}const he=[];for(let pe=0,ce=H.length,oe=ce-1,re=pe+1;pe<ce;pe++,oe++,re++)oe===ce&&(oe=0),re===ce&&(re=0),he[pe]=K(H[pe],H[oe],H[re]);const U=[];let X,ue=he.concat();for(let pe=0,ce=B;pe<ce;pe++){const oe=D[pe];X=[];for(let re=0,Te=oe.length,me=Te-1,Ee=re+1;re<Te;re++,me++,Ee++)me===Te&&(me=0),Ee===Te&&(Ee=0),X[re]=K(oe[re],oe[me],oe[Ee]);U.push(X),ue=ue.concat(X)}let fe;if(g===0)fe=_i.triangulateShape(H,D);else{const pe=[],ce=[];for(let oe=0;oe<g;oe++){const re=oe/g,Te=h*Math.cos(re*Math.PI/2),me=p*Math.sin(re*Math.PI/2)+_;for(let Ee=0,ct=H.length;Ee<ct;Ee++){const ot=G(H[Ee],he[Ee],me);Ne(ot.x,ot.y,-Te),re===0&&pe.push(ot)}for(let Ee=0,ct=B;Ee<ct;Ee++){const ot=D[Ee];X=U[Ee];const C=[];for(let w=0,q=ot.length;w<q;w++){const te=G(ot[w],X[w],me);Ne(te.x,te.y,-Te),re===0&&C.push(te)}re===0&&ce.push(C)}}fe=_i.triangulateShape(pe,ce)}const Re=fe.length,ae=p+_;for(let pe=0;pe<j;pe++){const ce=d?G(M[pe],ue[pe],ae):M[pe];x?(A.copy(I.normals[0]).multiplyScalar(ce.x),E.copy(I.binormals[0]).multiplyScalar(ce.y),F.copy(y[0]).add(A).add(E),Ne(F.x,F.y,F.z)):Ne(ce.x,ce.y,0)}for(let pe=1;pe<=f;pe++)for(let ce=0;ce<j;ce++){const oe=d?G(M[ce],ue[ce],ae):M[ce];x?(A.copy(I.normals[pe]).multiplyScalar(oe.x),E.copy(I.binormals[pe]).multiplyScalar(oe.y),F.copy(y[pe]).add(A).add(E),Ne(F.x,F.y,F.z)):Ne(oe.x,oe.y,u/f*pe)}for(let pe=g-1;pe>=0;pe--){const ce=pe/g,oe=h*Math.cos(ce*Math.PI/2),re=p*Math.sin(ce*Math.PI/2)+_;for(let Te=0,me=H.length;Te<me;Te++){const Ee=G(H[Te],he[Te],re);Ne(Ee.x,Ee.y,u+oe)}for(let Te=0,me=D.length;Te<me;Te++){const Ee=D[Te];X=U[Te];for(let ct=0,ot=Ee.length;ct<ot;ct++){const C=G(Ee[ct],X[ct],re);x?Ne(C.x,C.y+y[f-1].y,y[f-1].x+oe):Ne(C.x,C.y,u+oe)}}}J(),se();function J(){const pe=s.length/3;if(d){let ce=0,oe=j*ce;for(let re=0;re<Re;re++){const Te=fe[re];Le(Te[2]+oe,Te[1]+oe,Te[0]+oe)}ce=f+g*2,oe=j*ce;for(let re=0;re<Re;re++){const Te=fe[re];Le(Te[0]+oe,Te[1]+oe,Te[2]+oe)}}else{for(let ce=0;ce<Re;ce++){const oe=fe[ce];Le(oe[2],oe[1],oe[0])}for(let ce=0;ce<Re;ce++){const oe=fe[ce];Le(oe[0]+j*f,oe[1]+j*f,oe[2]+j*f)}}i.addGroup(pe,s.length/3-pe,0)}function se(){const pe=s.length/3;let ce=0;we(H,ce),ce+=H.length;for(let oe=0,re=D.length;oe<re;oe++){const Te=D[oe];we(Te,ce),ce+=Te.length}i.addGroup(pe,s.length/3-pe,1)}function we(pe,ce){let oe=pe.length;for(;--oe>=0;){const re=oe;let Te=oe-1;Te<0&&(Te=pe.length-1);for(let me=0,Ee=f+g*2;me<Ee;me++){const ct=j*me,ot=j*(me+1),C=ce+re+ct,w=ce+Te+ct,q=ce+Te+ot,te=ce+re+ot;$e(C,w,q,te)}}}function Ne(pe,ce,oe){c.push(pe),c.push(ce),c.push(oe)}function Le(pe,ce,oe){Oe(pe),Oe(ce),Oe(oe);const re=s.length/3,Te=S.generateTopUV(i,s,re-3,re-2,re-1);O(Te[0]),O(Te[1]),O(Te[2])}function $e(pe,ce,oe,re){Oe(pe),Oe(ce),Oe(re),Oe(ce),Oe(oe),Oe(re);const Te=s.length/3,me=S.generateSideWallUV(i,s,Te-6,Te-3,Te-2,Te-1);O(me[0]),O(me[1]),O(me[3]),O(me[1]),O(me[2]),O(me[3])}function Oe(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function O(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return C0(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fo[s.type]().fromJSON(s)),new Ks(i,e.options)}}const A0={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],f=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,f)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],f=e[i*3+1],u=e[i*3+2],d=e[s*3],h=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-u),new xe(d,1-p),new xe(_,1-m)]:[new xe(a,1-c),new xe(f,1-u),new xe(h,1-p),new xe(g,1-m)]}};function C0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Nn extends Ko{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nn(e.radius,e.detail)}}class xn extends Ko{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xn(e.radius,e.detail)}}class Dt extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,u=e/a,d=t/c,h=[],p=[],_=[],g=[];for(let m=0;m<f;m++){const S=m*d-o;for(let y=0;y<l;y++){const x=y*u-r;p.push(x,-S,0),_.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const y=S+l*m,x=S+l*(m+1),I=S+1+l*(m+1),E=S+1+l*m;h.push(y,x,E),h.push(x,I,E)}this.setIndex(h),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.width,e.height,e.widthSegments,e.heightSegments)}}class zi extends Bt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let u=e;const d=(t-e)/s,h=new P,p=new xe;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const m=r+g/i*o;h.x=u*Math.cos(m),h.y=u*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,f.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){const g=_*(i+1);for(let m=0;m<i;m++){const S=m+g,y=S,x=S+i+1,I=S+i+2,E=S+1;a.push(y,x,E),a.push(x,I,E)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class jo extends Bt{constructor(e=new Fn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(o,2));function l(f){const u=s.length/3,d=f.extractPoints(t);let h=d.shape;const p=d.holes;_i.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=p.length;g<m;g++){const S=p[g];_i.isClockWise(S)===!0&&(p[g]=S.reverse())}const _=_i.triangulateShape(h,p);for(let g=0,m=p.length;g<m;g++){const S=p[g];h=h.concat(S)}for(let g=0,m=h.length;g<m;g++){const S=h[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,m=_.length;g<m;g++){const S=_[g],y=S[0]+u,x=S[1]+u,I=S[2]+u;i.push(y,x,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return R0(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];i.push(o)}return new jo(i,e.curveSegments)}}function R0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class ge extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new P,d=new P,h=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){const S=[],y=m/i;let x=0;m===0&&o===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){const E=I/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+x,1-y),S.push(l++)}f.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const y=f[m][S+1],x=f[m][S],I=f[m+1][S],E=f[m+1][S+1];(m!==0||o>0)&&h.push(y,x,E),(m!==i-1||c<Math.PI)&&h.push(x,I,E)}this.setIndex(h),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ge(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ye extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new P,u=new P,d=new P;for(let h=0;h<=i;h++)for(let p=0;p<=s;p++){const _=p/s*r,g=h/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let p=1;p<=s;p++){const _=(s+1)*h+p-1,g=(s+1)*(h-1)+p-1,m=(s+1)*(h-1)+p,S=(s+1)*h+p;o.push(_,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rl extends Bt{constructor(e=new Pu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new xe;let f=new P;const u=[],d=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),S(),m()}function g(y){f=e.getPointAt(y/t,f);const x=o.normals[y],I=o.binormals[y];for(let E=0;E<=s;E++){const A=E/s*Math.PI*2,F=Math.sin(A),b=-Math.cos(A);c.x=b*x.x+F*I.x,c.y=b*x.y+F*I.y,c.z=b*x.z+F*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){const I=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),A=(s+1)*y+x,F=(s+1)*(y-1)+x;p.push(I,E,F),p.push(E,A,F)}}function S(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rl(new Fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Zt extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class P0 extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I0 extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ol extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class L0 extends ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Da=new It,ef=new P,tf=new P;class Fu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nf=new It,rr=new P,Ua=new P;class D0 extends Fu{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),rr.setFromMatrixPosition(e.matrixWorld),i.position.copy(rr),Ua.copy(i.position),Ua.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ua),i.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),nf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf,i.coordinateSystem,i.reversedDepth)}}class U0 extends ol{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new D0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ou extends yu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N0 extends Fu{constructor(){super(new Ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sf extends ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new N0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class F0 extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class O0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const rf=new It;class z0{constructor(e,t,i=0,s=1/0){this.ray=new Qc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(e,t=!0,i=[]){return zc(e,this,i,t),i.sort(of),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,i,t);return i.sort(of),i}}function of(n,e){return n.distance-e.distance}function zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)zc(r[o],e,t,!0)}}function af(n,e,t,i){const s=B0(i);switch(t){case cu:return n*e;case fu:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case uu:return n*e*2/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case lu:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case jc:return n*e*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(n,8)*Math.max(e,8)/2;case fc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(n){switch(n){case si:case su:return{byteLength:1,components:1};case vr:case ru:case Ir:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case ss:case Xc:case vi:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);function zu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function k0(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<u.length;h++){const p=u[d],_=u[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let h=0,p=u.length;h<p;h++){const _=u[h];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,kp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:K0,batching_vertex:j0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:Q0,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:cp,color_vertex:lp,common:fp,cube_uv_reflection_fragment:up,defaultnormal_vertex:hp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:vp,colorspace_pars_fragment:_p,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:wp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:zp,lights_physical_pars_fragment:Bp,lights_fragment_begin:kp,lights_fragment_maps:Hp,lights_fragment_end:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Kp,map_particle_pars_fragment:jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Qp,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:cm,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:hm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:vm,dithering_fragment:_m,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:wm,shadowmap_vertex:bm,shadowmask_pars_fragment:Tm,skinbase_vertex:Em,skinning_pars_vertex:Am,skinning_vertex:Cm,skinnormal_vertex:Rm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:Bm,background_vert:km,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:Zm,distanceRGBA_frag:Km,equirect_vert:jm,equirect_frag:$m,linedashed_vert:Jm,linedashed_frag:Qm,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:cg,meshphong_frag:lg,meshphysical_vert:fg,meshphysical_frag:ug,meshtoon_vert:hg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:vg,sprite_vert:_g,sprite_frag:xg},Ie={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Jn={basic:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:mn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:mn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:mn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:mn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:mn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:mn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:mn([Ie.common,Ie.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:mn([Ie.lights,Ie.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Jn.physical={uniforms:mn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const ho={r:0,b:0,g:0},Zi=new ri,yg=new It;function Mg(n,e,t,i,s,r,o){const a=new je(0);let c=r===!0?0:1,l,f,u=null,d=0,h=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1;const I=p(y);I===null?m(a,c):I&&I.isColor&&(m(I,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){const I=p(x);I&&(I.isCubeTexture||I.mapping===Xo)?(f===void 0&&(f=new ze(new Y(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Vs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,A,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Zi)),f.material.toneMapped=xt.getTransfer(I.colorSpace)!==Et,(u!==I||d!==I.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,u=I,d=I.version,h=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new ze(new Dt(2,2),new Yn({name:"BackgroundMaterial",uniforms:Vs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xt.getTransfer(I.colorSpace)!==Et,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=I,d=I.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(ho,xu(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,x,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:g,dispose:S}}function Sg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(M,D,R,z,B){let H=!1;const G=u(z,R,D);r!==G&&(r=G,l(r.object)),H=h(M,z,R,B),H&&p(M,z,R,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(M,D,R,z),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function u(M,D,R){const z=R.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let H=B[D.id];H===void 0&&(H={},B[D.id]=H);let G=H[z];return G===void 0&&(G=d(c()),H[z]=G),G}function d(M){const D=[],R=[],z=[];for(let B=0;B<t;B++)D[B]=0,R[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:R,attributeDivisors:z,object:M,attributes:{},index:null}}function h(M,D,R,z){const B=r.attributes,H=D.attributes;let G=0;const j=R.getAttributes();for(const K in j)if(j[K].location>=0){const U=B[K];let X=H[K];if(X===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(M,D,R,z){const B={},H=D.attributes;let G=0;const j=R.getAttributes();for(const K in j)if(j[K].location>=0){let U=H[K];U===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));const X={};X.attribute=U,U&&U.data&&(X.data=U.data),B[K]=X,G++}r.attributes=B,r.attributesNum=G,r.index=z}function _(){const M=r.newAttributes;for(let D=0,R=M.length;D<R;D++)M[D]=0}function g(M){m(M,0)}function m(M,D){const R=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;R[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),B[M]!==D&&(n.vertexAttribDivisor(M,D),B[M]=D)}function S(){const M=r.newAttributes,D=r.enabledAttributes;for(let R=0,z=D.length;R<z;R++)D[R]!==M[R]&&(n.disableVertexAttribArray(R),D[R]=0)}function y(M,D,R,z,B,H,G){G===!0?n.vertexAttribIPointer(M,D,R,B,H):n.vertexAttribPointer(M,D,R,z,B,H)}function x(M,D,R,z){_();const B=z.attributes,H=R.getAttributes(),G=D.defaultAttributeValues;for(const j in H){const K=H[j];if(K.location>=0){let he=B[j];if(he===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const U=he.normalized,X=he.itemSize,ue=e.get(he);if(ue===void 0)continue;const fe=ue.buffer,Re=ue.type,ae=ue.bytesPerElement,J=Re===n.INT||Re===n.UNSIGNED_INT||he.gpuType===Xc;if(he.isInterleavedBufferAttribute){const se=he.data,we=se.stride,Ne=he.offset;if(se.isInstancedInterleavedBuffer){for(let Le=0;Le<K.locationSize;Le++)m(K.location+Le,se.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Le=0;Le<K.locationSize;Le++)g(K.location+Le);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Le=0;Le<K.locationSize;Le++)y(K.location+Le,X/K.locationSize,Re,U,we*ae,(Ne+X/K.locationSize*Le)*ae,J)}else{if(he.isInstancedBufferAttribute){for(let se=0;se<K.locationSize;se++)m(K.location+se,he.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let se=0;se<K.locationSize;se++)g(K.location+se);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let se=0;se<K.locationSize;se++)y(K.location+se,X/K.locationSize,Re,U,X*ae,X/K.locationSize*se*ae,J)}}else if(G!==void 0){const U=G[j];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(K.location,U);break;case 3:n.vertexAttrib3fv(K.location,U);break;case 4:n.vertexAttrib4fv(K.location,U);break;default:n.vertexAttrib1fv(K.location,U)}}}}S()}function I(){F();for(const M in i){const D=i[M];for(const R in D){const z=D[R];for(const B in z)f(z[B].object),delete z[B];delete D[R]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const R in D){const z=D[R];for(const B in z)f(z[B].object),delete z[B];delete D[R]}delete i[M.id]}function A(M){for(const D in i){const R=i[D];if(R[M.id]===void 0)continue;const z=R[M.id];for(const B in z)f(z[B].object),delete z[B];delete R[M.id]}}function F(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function wg(n,e,t){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let h=0;for(let p=0;p<u;p++)h+=f[p];t.update(h,i,1)}function c(l,f,u,d){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],f[p],d[p]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=f[_]*d[_];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const F=A===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!F)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:I,maxSamples:E}}function Tg(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new gi,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||i!==0||s;return s=d,i=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):l();else{const S=r?0:i,y=S*4;let x=m.clippingState||null;c.value=x,x=f(p,d,y,h);for(let I=0;I!==y;++I)x[I]=t[I];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=h+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=h;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Eg(n){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=Bs:a===sc&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ic||a===sc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xd(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Is=4,cf=[.125,.215,.35,.446,.526,.582],Ji=20,Na=new Ou,lf=new je;let Fa=null,Oa=0,za=0,Ba=!1;const ji=(1+Math.sqrt(5))/2,Rs=1/ji,ff=[new P(-ji,Rs,0),new P(ji,Rs,0),new P(-Rs,0,ji),new P(Rs,0,ji),new P(0,ji,-Rs),new P(0,ji,Rs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ag=new P;class uf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Ag}=r;Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fa,Oa,za),this._renderer.xr.enabled=Ba,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Ir,format:Vn,colorSpace:Gs,depthBuffer:!1},s=hf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Rg(r,e,t)}return s}_compileMaterial(e){const t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,i,s,r){const c=new An(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(lf),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Mt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new ze(new Y,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(lf),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[y]));const I=this._cubeSize;po(s,x*I,y>2?I:0,I,I),u.setRenderTarget(s),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Bs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;po(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Na)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ze(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ji-1),_=r/p,g=isFinite(r)?1+Math.floor(f*_):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);const m=[];let S=0;for(let A=0;A<Ji;++A){const F=A/_,b=Math.exp(-F*F/2);m.push(b),A===0?S+=b:A<g&&(S+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;const x=this._sizeLods[s],I=3*x*(s>y-Is?s-y+Is:0),E=4*(this._cubeSize-x);po(t,I,E,3*x,2*x),c.setRenderTarget(t),c.render(u,Na)}}function Cg(n){const e=[],t=[],i=[];let s=n;const r=n-Is+1+cf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Is?c=cf[o-n+Is-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,p=6,_=3,g=2,m=1,S=new Float32Array(_*p*h),y=new Float32Array(g*p*h),x=new Float32Array(m*p*h);for(let E=0;E<h;E++){const A=E%3*2/3-1,F=E>2?0:-1,b=[A,F,0,A+2/3,F,0,A+2/3,F+1,0,A,F,0,A+2/3,F+1,0,A,F+1,0];S.set(b,_*p*E),y.set(d,g*p*E);const M=[E,E,E,E,E,E];x.set(M,m*p*E)}const I=new Bt;I.setAttribute("position",new un(S,_)),I.setAttribute("uv",new un(y,g)),I.setAttribute("faceIndex",new un(x,m)),e.push(I),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hf(n,e,t){const i=new rs(n,e,t);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Rg(n,e,t){const i=new Float32Array(Ji),s=new P(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:al(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function df(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function pf(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function Pg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ic||c===sc,f=c===Bs||c===ks;if(l||f){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new uf(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(t===null&&(t=new uf(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ig(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lg(n,e,t,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(u){const d=[],h=u.index,p=u.attributes.position;let _=0;if(h!==null){const S=h.array;_=h.version;for(let y=0,x=S.length;y<x;y+=3){const I=S[y+0],E=S[y+1],A=S[y+2];d.push(I,E,E,A,A,I)}}else if(p!==void 0){const S=p.array;_=p.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const I=y+0,E=y+1,A=y+2;d.push(I,E,E,A,A,I)}}else return;const g=new(pu(d)?_u:vu)(d,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function f(u){const d=r.get(u);if(d){const h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Dg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function l(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*o,p),t.update(h,i,p))}function f(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];t.update(g,i,1)}function u(d,h,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,h[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,_,0,p);let m=0;for(let S=0;S<p;S++)m+=h[S]*_[S];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Ug(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ng(n,e,t){const i=new WeakMap,s=new At;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let M=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var h=M;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let I=a.attributes.position.count*x,E=1;I>e.maxTextureSize&&(E=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*E*4*u),F=new mu(A,I,E,u);F.type=vi,F.needsUpdate=!0;const b=x*4;for(let D=0;D<u;D++){const R=m[D],z=S[D],B=y[D],H=I*E*4*D;for(let G=0;G<R.count;G++){const j=G*b;p===!0&&(s.fromBufferAttribute(R,G),A[H+j+0]=s.x,A[H+j+1]=s.y,A[H+j+2]=s.z,A[H+j+3]=0),_===!0&&(s.fromBufferAttribute(z,G),A[H+j+4]=s.x,A[H+j+5]=s.y,A[H+j+6]=s.z,A[H+j+7]=0),g===!0&&(s.fromBufferAttribute(B,G),A[H+j+8]=s.x,A[H+j+9]=s.y,A[H+j+10]=s.z,A[H+j+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:F,size:new xe(I,E)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Fg(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Bu=new _n,mf=new bu(1,1),ku=new mu,Hu=new Cd,Gu=new Mu,gf=[],vf=[],_f=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);function js(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $o(n,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Og(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),$t(t,i)}}function Gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),$t(t,i)}}function Vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,i))return;_f.set(i),n.uniformMatrix4fv(this.addr,!1,_f),$t(t,i)}}function Wg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Zg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function $g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Jg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=du,r=mf):r=Bu,t.setTexture2D(e||r,s)}function Qg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hu,s)}function ev(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gu,s)}function tv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ku,s)}function nv(n){switch(n){case 5126:return Og;case 35664:return zg;case 35665:return Bg;case 35666:return kg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Kg;case 36295:return jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(n,e){n.uniform1fv(this.addr,e)}function sv(n,e){const t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function rv(n,e){const t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function ov(n,e){const t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function av(n,e){const t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cv(n,e){const t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lv(n,e){const t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fv(n,e){n.uniform1iv(this.addr,e)}function uv(n,e){n.uniform2iv(this.addr,e)}function hv(n,e){n.uniform3iv(this.addr,e)}function dv(n,e){n.uniform4iv(this.addr,e)}function pv(n,e){n.uniform1uiv(this.addr,e)}function mv(n,e){n.uniform2uiv(this.addr,e)}function gv(n,e){n.uniform3uiv(this.addr,e)}function vv(n,e){n.uniform4uiv(this.addr,e)}function _v(n,e,t){const i=this.cache,s=e.length,r=$o(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bu,r[o])}function xv(n,e,t){const i=this.cache,s=e.length,r=$o(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hu,r[o])}function yv(n,e,t){const i=this.cache,s=e.length,r=$o(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gu,r[o])}function Mv(n,e,t){const i=this.cache,s=e.length,r=$o(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ku,r[o])}function Sv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return fv;case 35667:case 35671:return uv;case 35668:case 35672:return hv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}class wv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}}class bv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}}class Tv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function Mf(n,e){n.seq.push(e),n.map[e.id]=e}function Ev(n,e,t){const i=n.name,s=i.length;for(ka.lastIndex=0;;){const r=ka.exec(i),o=ka.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mf(t,l===void 0?new wv(a,n,e):new bv(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Tv(a),Mf(t,u)),t=u}}}class bo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ev(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Sf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Av=37297;let Cv=0;function Rv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const wf=new ht;function Pv(n){xt._getMatrix(wf,xt.workingColorSpace,n);const e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Lo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rv(n.getShaderSource(e),a)}else return r}function Iv(n,e){const t=Pv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(n,e){let t;switch(e){case Hh:t="Linear";break;case Gh:t="Reinhard";break;case Vh:t="Cineon";break;case nu:t="ACESFilmic";break;case Xh:t="AgX";break;case qh:t="Neutral";break;case Wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mo=new P;function Dv(){xt.getLuminanceCoefficients(mo);const n=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Nv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ar(n){return n!==""}function Tf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(n){return n.replace(Ov,Bv)}const zv=new Map;function Bv(n,e){let t=dt[e];if(t===void 0){const i=zv.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}const kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(kv,Hv)}function Hv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Vv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case ks:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(e="ENVMAP_MODE_REFRACTION"),e}function Xv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case Bh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function qv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Gv(t),l=Vv(t),f=Wv(t),u=Xv(t),d=qv(t),h=Uv(t),p=Nv(r),_=s.createProgram();let g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(g=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=Bc(o),o=Tf(o,t),o=Ef(o,t),a=Bc(a),a=Tf(a,t),a=Ef(a,t),o=Af(o),a=Af(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+g+o,x=S+m+a,I=Sf(s,s.VERTEX_SHADER,y),E=Sf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,I),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(I)||"",B=s.getShaderInfoLog(E)||"",H=R.trim(),G=z.trim(),j=B.trim();let K=!0,he=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,E);else{const U=bf(s,I,"vertex"),X=bf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+U+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||j==="")&&(he=!1);he&&(D.diagnostics={runnable:K,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(I),s.deleteShader(E),F=new bo(s,_),b=Fv(s,_)}let F;this.getUniforms=function(){return F===void 0&&A(this),F};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Av)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=E,this}let Zv=0;class Kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new jv(e),t.set(e,i)),i}}class jv{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}}function $v(n,e,t,i,s,r,o){const a=new el,c=new Kv,l=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let h=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,D,R,z){const B=R.fog,H=z.geometry,G=b.isMeshStandardMaterial?R.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),K=j&&j.mapping===Xo?j.image.height:null,he=p[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const U=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,X=U!==void 0?U.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let fe,Re,ae,J;if(he){const St=Jn[he];fe=St.vertexShader,Re=St.fragmentShader}else fe=b.vertexShader,Re=b.fragmentShader,c.update(b),ae=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);const se=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ne=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,$e=!!b.map,Oe=!!b.matcap,O=!!j,pe=!!b.aoMap,ce=!!b.lightMap,oe=!!b.bumpMap,re=!!b.normalMap,Te=!!b.displacementMap,me=!!b.emissiveMap,Ee=!!b.metalnessMap,ct=!!b.roughnessMap,ot=b.anisotropy>0,C=b.clearcoat>0,w=b.dispersion>0,q=b.iridescence>0,te=b.sheen>0,de=b.transmission>0,ne=ot&&!!b.anisotropyMap,qe=C&&!!b.clearcoatMap,Se=C&&!!b.clearcoatNormalMap,Ve=C&&!!b.clearcoatRoughnessMap,We=q&&!!b.iridescenceMap,ve=q&&!!b.iridescenceThicknessMap,Fe=te&&!!b.sheenColorMap,it=te&&!!b.sheenRoughnessMap,Ze=!!b.specularMap,De=!!b.specularColorMap,ut=!!b.specularIntensityMap,k=de&&!!b.transmissionMap,Me=de&&!!b.thicknessMap,Ae=!!b.gradientMap,ke=!!b.alphaMap,_e=b.alphaTest>0,le=!!b.alphaHash,Xe=!!b.extensions;let lt=Fi;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Rt={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:Re,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&z.instanceColor!==null,instancingMorph:Ne&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Gs,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:Oe,envMap:O,envMapMode:O&&j.mapping,envMapCubeUVHeight:K,aoMap:pe,lightMap:ce,bumpMap:oe,normalMap:re,displacementMap:d&&Te,emissiveMap:me,normalMapObjectSpace:re&&b.normalMapType===jh,normalMapTangentSpace:re&&b.normalMapType===hu,metalnessMap:Ee,roughnessMap:ct,anisotropy:ot,anisotropyMap:ne,clearcoat:C,clearcoatMap:qe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ve,dispersion:w,iridescence:q,iridescenceMap:We,iridescenceThicknessMap:ve,sheen:te,sheenColorMap:Fe,sheenRoughnessMap:it,specularMap:Ze,specularColorMap:De,specularIntensityMap:ut,transmission:de,transmissionMap:k,thicknessMap:Me,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:ke,alphaTest:_e,alphaHash:le,combine:b.combine,mapUv:$e&&_(b.map.channel),aoMapUv:pe&&_(b.aoMap.channel),lightMapUv:ce&&_(b.lightMap.channel),bumpMapUv:oe&&_(b.bumpMap.channel),normalMapUv:re&&_(b.normalMap.channel),displacementMapUv:Te&&_(b.displacementMap.channel),emissiveMapUv:me&&_(b.emissiveMap.channel),metalnessMapUv:Ee&&_(b.metalnessMap.channel),roughnessMapUv:ct&&_(b.roughnessMap.channel),anisotropyMapUv:ne&&_(b.anisotropyMap.channel),clearcoatMapUv:qe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&_(b.sheenRoughnessMap.channel),specularMapUv:Ze&&_(b.specularMap.channel),specularColorMapUv:De&&_(b.specularColorMap.channel),specularIntensityMapUv:ut&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:Me&&_(b.thicknessMap.channel),alphaMapUv:ke&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(re||ot),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&($e||ke),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gt,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(S(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const M=p[b.type];let D;if(M){const R=Jn[M];D=Hd.clone(R.uniforms)}else D=b.uniforms;return D}function I(b,M){let D;for(let R=0,z=f.length;R<z;R++){const B=f[R];if(B.cacheKey===M){D=B,++D.usedTimes;break}}return D===void 0&&(D=new Yv(n,M,b,r),f.push(D)),D}function E(b){if(--b.usedTimes===0){const M=f.indexOf(b);f[M]=f[f.length-1],f.pop(),b.destroy()}}function A(b){c.remove(b)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:I,releaseProgram:E,releaseShaderCache:A,programs:f,dispose:F}}function Jv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,h,p,_,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:h,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=h,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,h,p,_,g){const m=o(u,d,h,p,_,g);h.transmission>0?i.push(m):h.transparent===!0?s.push(m):t.push(m)}function c(u,d,h,p,_,g){const m=o(u,d,h,p,_,g);h.transmission>0?i.unshift(m):h.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||Qv),i.length>1&&i.sort(d||Rf),s.length>1&&s.sort(d||Rf)}function f(){for(let u=e,d=n.length;u<d;u++){const h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function e1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Pf,n.set(i,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function t1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new je};break;case"SpotLight":t={position:new P,direction:new P,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function n1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let i1=0;function s1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r1(n){const e=new t1,t=n1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new It,o=new It;function a(l){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,p=0,_=0,g=0,m=0,S=0,y=0,x=0,I=0,E=0,A=0;l.sort(s1);for(let b=0,M=l.length;b<M;b++){const D=l[b],R=D.color,z=D.intensity,B=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=R.r*z,u+=R.g*z,d+=R.b*z;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],z);A++}else if(D.isDirectionalLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,K=t.get(D);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,i.directionalShadow[h]=K,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=D.shadow.matrix,S++}i.directional[h]=G,h++}else if(D.isSpotLight){const G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(R).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[_]=G;const j=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,j.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[_]=j.matrix,D.castShadow){const K=t.get(D);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=H,x++}_++}else if(D.isRectAreaLight){const G=e.get(D);G.color.copy(R).multiplyScalar(z),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=G,g++}else if(D.isPointLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const j=D.shadow,K=t.get(D);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=G,p++}else if(D.isHemisphereLight){const G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(z),G.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[m]=G,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const F=i.hash;(F.directionalLength!==h||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==S||F.numPointShadows!==y||F.numSpotShadows!==x||F.numSpotMaps!==I||F.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,F.directionalLength=h,F.pointLength=p,F.spotLength=_,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=S,F.numPointShadows=y,F.numSpotShadows=x,F.numSpotMaps=I,F.numLightProbes=A,i.version=i1++)}function c(l,f){let u=0,d=0,h=0,p=0,_=0;const g=f.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const y=l[m];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(y.isRectAreaLight){const x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function If(n){const e=new r1(n),t=[],i=[];function s(f){l.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o1(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new If(n),e.set(s,[a])):r>=o.length?(a=new If(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`;function l1(n,e,t){let i=new nl;const s=new xe,r=new xe,o=new At,a=new P0({depthPacking:Kh}),c=new I0,l={},f=t.maxTextureSize,u={[Oi]:vn,[vn]:Oi,[gt]:gt},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:a1,fragmentShader:c1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const p=new Bt;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ze(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let m=this.type;this.render=function(E,A,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ni),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const z=m!==pi&&this.type===pi,B=m===pi&&this.type!==pi;for(let H=0,G=E.length;H<G;H++){const j=E[H],K=j.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const he=K.getFrameExtents();if(s.multiply(he),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/he.x),s.x=r.x*he.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/he.y),s.y=r.y*he.y,K.mapSize.y=r.y)),K.map===null||z===!0||B===!0){const X=this.type!==pi?{minFilter:Xn,magFilter:Xn}:{};K.map!==null&&K.map.dispose(),K.map=new rs(s.x,s.y,X),K.map.texture.name=j.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();const U=K.getViewportCount();for(let X=0;X<U;X++){const ue=K.getViewport(X);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(o),K.updateMatrices(j,X),i=K.getFrustum(),x(A,F,K.camera,j,this.type)}K.isPointLightShadow!==!0&&this.type===pi&&S(K,F),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,D)};function S(E,A){const F=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new rs(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,F,d,_,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,F,h,_,null)}function y(E,A,F,b){let M=null;const D=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=F.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=M.uuid,z=A.uuid;let B=l[R];B===void 0&&(B={},l[R]=B);let H=B[z];H===void 0&&(H=M.clone(),B[z]=H,A.addEventListener("dispose",I)),M=H}if(M.visible=A.visible,M.wireframe=A.wireframe,b===pi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=n.properties.get(M);R.light=F}return M}function x(E,A,F,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);const z=e.update(E),B=E.material;if(Array.isArray(B)){const H=z.groups;for(let G=0,j=H.length;G<j;G++){const K=H[G],he=B[K.materialIndex];if(he&&he.visible){const U=y(E,he,b,M);E.onBeforeShadow(n,E,A,F,z,U,K),n.renderBufferDirect(F,null,z,U,E,K),E.onAfterShadow(n,E,A,F,z,U,K)}}}else if(B.visible){const H=y(E,B,b,M);E.onBeforeShadow(n,E,A,F,z,H,null),n.renderBufferDirect(F,null,z,H,E,null),E.onAfterShadow(n,E,A,F,z,H,null)}}const R=E.children;for(let z=0,B=R.length;z<B;z++)x(R[z],A,F,b,M)}function I(E){E.target.removeEventListener("dispose",I);for(const F in l){const b=l[F],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const f1={[ja]:$a,[Ja]:tc,[Qa]:nc,[zs]:ec,[$a]:ja,[tc]:Ja,[nc]:Qa,[ec]:zs};function u1(n,e){function t(){let k=!1;const Me=new At;let Ae=null;const ke=new At(0,0,0,0);return{setMask:function(_e){Ae!==_e&&!k&&(n.colorMask(_e,_e,_e,_e),Ae=_e)},setLocked:function(_e){k=_e},setClear:function(_e,le,Xe,lt,Rt){Rt===!0&&(_e*=lt,le*=lt,Xe*=lt),Me.set(_e,le,Xe,lt),ke.equals(Me)===!1&&(n.clearColor(_e,le,Xe,lt),ke.copy(Me))},reset:function(){k=!1,Ae=null,ke.set(-1,0,0,0)}}}function i(){let k=!1,Me=!1,Ae=null,ke=null,_e=null;return{setReversed:function(le){if(Me!==le){const Xe=e.get("EXT_clip_control");le?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Me=le;const lt=_e;_e=null,this.setClear(lt)}},getReversed:function(){return Me},setTest:function(le){le?se(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(le){Ae!==le&&!k&&(n.depthMask(le),Ae=le)},setFunc:function(le){if(Me&&(le=f1[le]),ke!==le){switch(le){case ja:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=le}},setLocked:function(le){k=le},setClear:function(le){_e!==le&&(Me&&(le=1-le),n.clearDepth(le),_e=le)},reset:function(){k=!1,Ae=null,ke=null,_e=null,Me=!1}}}function s(){let k=!1,Me=null,Ae=null,ke=null,_e=null,le=null,Xe=null,lt=null,Rt=null;return{setTest:function(St){k||(St?se(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(St){Me!==St&&!k&&(n.stencilMask(St),Me=St)},setFunc:function(St,ci,Zn){(Ae!==St||ke!==ci||_e!==Zn)&&(n.stencilFunc(St,ci,Zn),Ae=St,ke=ci,_e=Zn)},setOp:function(St,ci,Zn){(le!==St||Xe!==ci||lt!==Zn)&&(n.stencilOp(St,ci,Zn),le=St,Xe=ci,lt=Zn)},setLocked:function(St){k=St},setClear:function(St){Rt!==St&&(n.clearStencil(St),Rt=St)},reset:function(){k=!1,Me=null,Ae=null,ke=null,_e=null,le=null,Xe=null,lt=null,Rt=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let f={},u={},d=new WeakMap,h=[],p=null,_=!1,g=null,m=null,S=null,y=null,x=null,I=null,E=null,A=new je(0,0,0),F=0,b=!1,M=null,D=null,R=null,z=null,B=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=j>=2);let he=null,U={};const X=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),fe=new At().fromArray(X),Re=new At().fromArray(ue);function ae(k,Me,Ae,ke){const _e=new Uint8Array(4),le=n.createTexture();n.bindTexture(k,le),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<Ae;Xe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Me+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return le}const J={};J[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(zs),oe(!1),re(Sl),se(n.CULL_FACE),pe(Ni);function se(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function we(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Ne(k,Me){return u[k]!==Me?(n.bindFramebuffer(k,Me),u[k]=Me,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Le(k,Me){let Ae=h,ke=!1;if(k){Ae=d.get(Me),Ae===void 0&&(Ae=[],d.set(Me,Ae));const _e=k.textures;if(Ae.length!==_e.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Xe=_e.length;le<Xe;le++)Ae[le]=n.COLOR_ATTACHMENT0+le;Ae.length=_e.length,ke=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,ke=!0);ke&&n.drawBuffers(Ae)}function $e(k){return p!==k?(n.useProgram(k),p=k,!0):!1}const Oe={[$i]:n.FUNC_ADD,[Sh]:n.FUNC_SUBTRACT,[wh]:n.FUNC_REVERSE_SUBTRACT};Oe[bh]=n.MIN,Oe[Th]=n.MAX;const O={[Eh]:n.ZERO,[Ah]:n.ONE,[Ch]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[Uh]:n.SRC_ALPHA_SATURATE,[Lh]:n.DST_COLOR,[Ph]:n.DST_ALPHA,[Rh]:n.ONE_MINUS_SRC_COLOR,[Ka]:n.ONE_MINUS_SRC_ALPHA,[Dh]:n.ONE_MINUS_DST_COLOR,[Ih]:n.ONE_MINUS_DST_ALPHA,[Nh]:n.CONSTANT_COLOR,[Fh]:n.ONE_MINUS_CONSTANT_COLOR,[Oh]:n.CONSTANT_ALPHA,[zh]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(k,Me,Ae,ke,_e,le,Xe,lt,Rt,St){if(k===Ni){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),k!==Mh){if(k!==g||St!==b){if((m!==$i||x!==$i)&&(n.blendEquation(n.FUNC_ADD),m=$i,x=$i),St)switch(k){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,I=null,E=null,A.set(0,0,0),F=0,g=k,b=St}return}_e=_e||Me,le=le||Ae,Xe=Xe||ke,(Me!==m||_e!==x)&&(n.blendEquationSeparate(Oe[Me],Oe[_e]),m=Me,x=_e),(Ae!==S||ke!==y||le!==I||Xe!==E)&&(n.blendFuncSeparate(O[Ae],O[ke],O[le],O[Xe]),S=Ae,y=ke,I=le,E=Xe),(lt.equals(A)===!1||Rt!==F)&&(n.blendColor(lt.r,lt.g,lt.b,Rt),A.copy(lt),F=Rt),g=k,b=!1}function ce(k,Me){k.side===gt?we(n.CULL_FACE):se(n.CULL_FACE);let Ae=k.side===vn;Me&&(Ae=!Ae),oe(Ae),k.blending===Ds&&k.transparent===!1?pe(Ni):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ke=k.stencilWrite;a.setTest(ke),ke&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function re(k){k!==xh?(se(n.CULL_FACE),k!==D&&(k===Sl?n.cullFace(n.BACK):k===yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),D=k}function Te(k){k!==R&&(G&&n.lineWidth(k),R=k)}function me(k,Me,Ae){k?(se(n.POLYGON_OFFSET_FILL),(z!==Me||B!==Ae)&&(n.polygonOffset(Me,Ae),z=Me,B=Ae)):we(n.POLYGON_OFFSET_FILL)}function Ee(k){k?se(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function ct(k){k===void 0&&(k=n.TEXTURE0+H-1),he!==k&&(n.activeTexture(k),he=k)}function ot(k,Me,Ae){Ae===void 0&&(he===null?Ae=n.TEXTURE0+H-1:Ae=he);let ke=U[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},U[Ae]=ke),(ke.type!==k||ke.texture!==Me)&&(he!==Ae&&(n.activeTexture(Ae),he=Ae),n.bindTexture(k,Me||J[k]),ke.type=k,ke.texture=Me)}function C(){const k=U[he];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(k){fe.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function it(k){Re.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Re.copy(k))}function Ze(k,Me){let Ae=l.get(Me);Ae===void 0&&(Ae=new WeakMap,l.set(Me,Ae));let ke=Ae.get(k);ke===void 0&&(ke=n.getUniformBlockIndex(Me,k.name),Ae.set(k,ke))}function De(k,Me){const ke=l.get(Me).get(k);c.get(Me)!==ke&&(n.uniformBlockBinding(Me,ke,k.__bindingPointIndex),c.set(Me,ke))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},he=null,U={},u={},d=new WeakMap,h=[],p=null,_=!1,g=null,m=null,S=null,y=null,x=null,I=null,E=null,A=new je(0,0,0),F=0,b=!1,M=null,D=null,R=null,z=null,B=null,fe.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:we,bindFramebuffer:Ne,drawBuffers:Le,useProgram:$e,setBlending:pe,setMaterial:ce,setFlipSided:oe,setCullFace:re,setLineWidth:Te,setPolygonOffset:me,setScissorTest:Ee,activeTexture:ct,bindTexture:ot,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:We,texImage3D:ve,updateUBOMapping:Ze,uniformBlockBinding:De,texStorage2D:Se,texStorage3D:Ve,texSubImage2D:te,texSubImage3D:de,compressedTexSubImage2D:ne,compressedTexSubImage3D:qe,scissor:Fe,viewport:it,reset:ut}}function h1(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,f=new WeakMap;let u;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return h?new OffscreenCanvas(C,w):Uo("canvas")}function _(C,w,q){let te=1;const de=ot(C);if((de.width>q||de.height>q)&&(te=q/Math.max(de.width,de.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ne=Math.floor(te*de.width),qe=Math.floor(te*de.height);u===void 0&&(u=p(ne,qe));const Se=w?p(ne,qe):u;return Se.width=ne,Se.height=qe,Se.getContext("2d").drawImage(C,0,0,ne,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ne+"x"+qe+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,w,q,te,de=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=w;if(w===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),w===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),w===n.RGBA){const qe=de?Lo:xt.getTransfer(te);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=qe===Et?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(C,w){let q;return C?w===null||w===ss||w===_r?q=n.DEPTH24_STENCIL8:w===vi?q=n.DEPTH32F_STENCIL8:w===vr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ss||w===_r?q=n.DEPTH_COMPONENT24:w===vi?q=n.DEPTH_COMPONENT32F:w===vr&&(q=n.DEPTH_COMPONENT16),q}function I(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xn&&C.minFilter!==Qn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){const w=C.target;w.removeEventListener("dispose",E),F(w),w.isVideoTexture&&f.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),M(w)}function F(C){const w=i.get(C);if(w.__webglInit===void 0)return;const q=C.source,te=d.get(q);if(te){const de=te[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(C),Object.keys(te).length===0&&d.delete(q)}i.remove(C)}function b(C){const w=i.get(C);n.deleteTexture(w.__webglTexture);const q=C.source,te=d.get(q);delete te[w.__cacheKey],o.memory.textures--}function M(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let de=0;de<w.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(w.__webglFramebuffer[te][de]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=C.textures;for(let te=0,de=q.length;te<de;te++){const ne=i.get(q[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(q[te])}i.remove(C)}let D=0;function R(){D=0}function z(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function B(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function H(C,w){const q=i.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function G(C,w){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){J(q,C,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function j(C,w){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){J(q,C,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function K(C,w){const q=i.get(C);if(C.version>0&&q.__version!==C.version){se(q,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const he={[Hs]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},U={[Xn]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[kr]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[oa]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},X={[$h]:n.NEVER,[id]:n.ALWAYS,[Jh]:n.LESS,[du]:n.LEQUAL,[Qh]:n.EQUAL,[nd]:n.GEQUAL,[ed]:n.GREATER,[td]:n.NOTEQUAL};function ue(C,w){if(w.type===vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qn||w.magFilter===oa||w.magFilter===kr||w.magFilter===es||w.minFilter===Qn||w.minFilter===oa||w.minFilter===kr||w.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,he[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,he[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,he[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,U[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,U[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xn||w.minFilter!==kr&&w.minFilter!==es||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function fe(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const te=w.source;let de=d.get(te);de===void 0&&(de={},d.set(te,de));const ne=B(w);if(ne!==C.__cacheKey){de[ne]===void 0&&(de[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),de[ne].usedTimes++;const qe=de[C.__cacheKey];qe!==void 0&&(de[C.__cacheKey].usedTimes--,qe.usedTimes===0&&b(w)),C.__cacheKey=ne,C.__webglTexture=de[ne].texture}return q}function Re(C,w,q){return Math.floor(Math.floor(C/q)/w)}function ae(C,w,q,te){const ne=C.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,te,w.data);else{ne.sort((ve,Fe)=>ve.start-Fe.start);let qe=0;for(let ve=1;ve<ne.length;ve++){const Fe=ne[qe],it=ne[ve],Ze=Fe.start+Fe.count,De=Re(it.start,w.width,4),ut=Re(Fe.start,w.width,4);it.start<=Ze+1&&De===ut&&Re(it.start+it.count-1,w.width,4)===De?Fe.count=Math.max(Fe.count,it.start+it.count-Fe.start):(++qe,ne[qe]=it)}ne.length=qe+1;const Se=n.getParameter(n.UNPACK_ROW_LENGTH),Ve=n.getParameter(n.UNPACK_SKIP_PIXELS),We=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ve=0,Fe=ne.length;ve<Fe;ve++){const it=ne[ve],Ze=Math.floor(it.start/4),De=Math.ceil(it.count/4),ut=Ze%w.width,k=Math.floor(Ze/w.width),Me=De,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,ut,k,Me,Ae,q,te,w.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function J(C,w,q){let te=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=n.TEXTURE_3D);const de=fe(C,w),ne=w.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+q);const qe=i.get(ne);if(ne.version!==qe.__version||de===!0){t.activeTexture(n.TEXTURE0+q);const Se=xt.getPrimaries(xt.workingColorSpace),Ve=w.colorSpace===Li?null:xt.getPrimaries(w.colorSpace),We=w.colorSpace===Li||Se===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ve=_(w.image,!1,s.maxTextureSize);ve=ct(w,ve);const Fe=r.convert(w.format,w.colorSpace),it=r.convert(w.type);let Ze=y(w.internalFormat,Fe,it,w.colorSpace,w.isVideoTexture);ue(te,w);let De;const ut=w.mipmaps,k=w.isVideoTexture!==!0,Me=qe.__version===void 0||de===!0,Ae=ne.dataReady,ke=I(w,ve);if(w.isDepthTexture)Ze=x(w.format===yr,w.type),Me&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ze,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,Ze,ve.width,ve.height,0,Fe,it,null));else if(w.isDataTexture)if(ut.length>0){k&&Me&&t.texStorage2D(n.TEXTURE_2D,ke,Ze,ut[0].width,ut[0].height);for(let _e=0,le=ut.length;_e<le;_e++)De=ut[_e],k?Ae&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,De.width,De.height,Fe,it,De.data):t.texImage2D(n.TEXTURE_2D,_e,Ze,De.width,De.height,0,Fe,it,De.data);w.generateMipmaps=!1}else k?(Me&&t.texStorage2D(n.TEXTURE_2D,ke,Ze,ve.width,ve.height),Ae&&ae(w,ve,Fe,it)):t.texImage2D(n.TEXTURE_2D,0,Ze,ve.width,ve.height,0,Fe,it,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,Ze,ut[0].width,ut[0].height,ve.depth);for(let _e=0,le=ut.length;_e<le;_e++)if(De=ut[_e],w.format!==Vn)if(Fe!==null)if(k){if(Ae)if(w.layerUpdates.size>0){const Xe=af(De.width,De.height,w.format,w.type);for(const lt of w.layerUpdates){const Rt=De.data.subarray(lt*Xe/De.data.BYTES_PER_ELEMENT,(lt+1)*Xe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,lt,De.width,De.height,1,Fe,Rt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,De.width,De.height,ve.depth,Fe,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,Ze,De.width,De.height,ve.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,De.width,De.height,ve.depth,Fe,it,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,Ze,De.width,De.height,ve.depth,0,Fe,it,De.data)}else{k&&Me&&t.texStorage2D(n.TEXTURE_2D,ke,Ze,ut[0].width,ut[0].height);for(let _e=0,le=ut.length;_e<le;_e++)De=ut[_e],w.format!==Vn?Fe!==null?k?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,De.width,De.height,Fe,De.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,Ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Ae&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,De.width,De.height,Fe,it,De.data):t.texImage2D(n.TEXTURE_2D,_e,Ze,De.width,De.height,0,Fe,it,De.data)}else if(w.isDataArrayTexture)if(k){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,Ze,ve.width,ve.height,ve.depth),Ae)if(w.layerUpdates.size>0){const _e=af(ve.width,ve.height,w.format,w.type);for(const le of w.layerUpdates){const Xe=ve.data.subarray(le*_e/ve.data.BYTES_PER_ELEMENT,(le+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ve.width,ve.height,1,Fe,it,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Fe,it,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,ve.width,ve.height,ve.depth,0,Fe,it,ve.data);else if(w.isData3DTexture)k?(Me&&t.texStorage3D(n.TEXTURE_3D,ke,Ze,ve.width,ve.height,ve.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Fe,it,ve.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,ve.width,ve.height,ve.depth,0,Fe,it,ve.data);else if(w.isFramebufferTexture){if(Me)if(k)t.texStorage2D(n.TEXTURE_2D,ke,Ze,ve.width,ve.height);else{let _e=ve.width,le=ve.height;for(let Xe=0;Xe<ke;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,Ze,_e,le,0,Fe,it,null),_e>>=1,le>>=1}}else if(ut.length>0){if(k&&Me){const _e=ot(ut[0]);t.texStorage2D(n.TEXTURE_2D,ke,Ze,_e.width,_e.height)}for(let _e=0,le=ut.length;_e<le;_e++)De=ut[_e],k?Ae&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Fe,it,De):t.texImage2D(n.TEXTURE_2D,_e,Ze,Fe,it,De);w.generateMipmaps=!1}else if(k){if(Me){const _e=ot(ve);t.texStorage2D(n.TEXTURE_2D,ke,Ze,_e.width,_e.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,it,ve)}else t.texImage2D(n.TEXTURE_2D,0,Ze,Fe,it,ve);g(w)&&m(te),qe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function se(C,w,q){if(w.image.length!==6)return;const te=fe(C,w),de=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);const ne=i.get(de);if(de.version!==ne.__version||te===!0){t.activeTexture(n.TEXTURE0+q);const qe=xt.getPrimaries(xt.workingColorSpace),Se=w.colorSpace===Li?null:xt.getPrimaries(w.colorSpace),Ve=w.colorSpace===Li||qe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const We=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,Fe=[];for(let le=0;le<6;le++)!We&&!ve?Fe[le]=_(w.image[le],!0,s.maxCubemapSize):Fe[le]=ve?w.image[le].image:w.image[le],Fe[le]=ct(w,Fe[le]);const it=Fe[0],Ze=r.convert(w.format,w.colorSpace),De=r.convert(w.type),ut=y(w.internalFormat,Ze,De,w.colorSpace),k=w.isVideoTexture!==!0,Me=ne.__version===void 0||te===!0,Ae=de.dataReady;let ke=I(w,it);ue(n.TEXTURE_CUBE_MAP,w);let _e;if(We){k&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ut,it.width,it.height);for(let le=0;le<6;le++){_e=Fe[le].mipmaps;for(let Xe=0;Xe<_e.length;Xe++){const lt=_e[Xe];w.format!==Vn?Ze!==null?k?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,0,0,lt.width,lt.height,Ze,lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,ut,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,0,0,lt.width,lt.height,Ze,De,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,ut,lt.width,lt.height,0,Ze,De,lt.data)}}}else{if(_e=w.mipmaps,k&&Me){_e.length>0&&ke++;const le=ot(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ut,le.width,le.height)}for(let le=0;le<6;le++)if(ve){k?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe[le].width,Fe[le].height,Ze,De,Fe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ut,Fe[le].width,Fe[le].height,0,Ze,De,Fe[le].data);for(let Xe=0;Xe<_e.length;Xe++){const Rt=_e[Xe].image[le].image;k?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,0,0,Rt.width,Rt.height,Ze,De,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,ut,Rt.width,Rt.height,0,Ze,De,Rt.data)}}else{k?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ze,De,Fe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ut,Ze,De,Fe[le]);for(let Xe=0;Xe<_e.length;Xe++){const lt=_e[Xe];k?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,0,0,Ze,De,lt.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,ut,Ze,De,lt.image[le])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),ne.__version=de.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function we(C,w,q,te,de,ne){const qe=r.convert(q.format,q.colorSpace),Se=r.convert(q.type),Ve=y(q.internalFormat,qe,Se,q.colorSpace),We=i.get(w),ve=i.get(q);if(ve.__renderTarget=w,!We.__hasExternalTextures){const Fe=Math.max(1,w.width>>ne),it=Math.max(1,w.height>>ne);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ne,Ve,Fe,it,w.depth,0,qe,Se,null):t.texImage2D(de,ne,Ve,Fe,it,0,qe,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,de,ve.__webglTexture,0,Te(w)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,de,ve.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(C,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){const te=w.depthTexture,de=te&&te.isDepthTexture?te.type:null,ne=x(w.stencilBuffer,de),qe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=Te(w);me(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,ne,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,ne,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qe,n.RENDERBUFFER,C)}else{const te=w.textures;for(let de=0;de<te.length;de++){const ne=te[de],qe=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),Ve=y(ne.internalFormat,qe,Se,ne.colorSpace),We=Te(w);q&&me(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ve,w.width,w.height):me(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ve,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(w.depthTexture);te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const de=te.__webglTexture,ne=Te(w);if(w.depthTexture.format===xr)me(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(w.depthTexture.format===yr)me(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function $e(C){const w=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){const de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",de)};te.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=te}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const te=C.texture.mipmaps;te&&te.length>0?Le(w.__webglFramebuffer[0],C):Le(w.__webglFramebuffer,C)}else if(q){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=n.createRenderbuffer(),Ne(w.__webglDepthbuffer[te],C,!1);else{const de=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ne)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ne(w.__webglDepthbuffer,C,!1);else{const de=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(C,w,q){const te=i.get(C);w!==void 0&&we(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&$e(C)}function O(C){const w=C.texture,q=i.get(C),te=i.get(w);C.addEventListener("dispose",A);const de=C.textures,ne=C.isWebGLCubeRenderTarget===!0,qe=de.length>1;if(qe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=w.version,o.memory.textures++),ne){q.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[Se]=[];for(let Ve=0;Ve<w.mipmaps.length;Ve++)q.__webglFramebuffer[Se][Ve]=n.createFramebuffer()}else q.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)q.__webglFramebuffer[Se]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(qe)for(let Se=0,Ve=de.length;Se<Ve;Se++){const We=i.get(de[Se]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&me(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){const Ve=de[Se];q.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Se]);const We=r.convert(Ve.format,Ve.colorSpace),ve=r.convert(Ve.type),Fe=y(Ve.internalFormat,We,ve,Ve.colorSpace,C.isXRRenderTarget===!0),it=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Fe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,q.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),ue(n.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ve=0;Ve<w.mipmaps.length;Ve++)we(q.__webglFramebuffer[Se][Ve],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve);else we(q.__webglFramebuffer[Se],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(w)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Se=0,Ve=de.length;Se<Ve;Se++){const We=de[Se],ve=i.get(We);let Fe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ve.__webglTexture),ue(Fe,We),we(q.__webglFramebuffer,C,We,n.COLOR_ATTACHMENT0+Se,Fe,0),g(We)&&m(Fe)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,te.__webglTexture),ue(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Ve=0;Ve<w.mipmaps.length;Ve++)we(q.__webglFramebuffer[Ve],C,w,n.COLOR_ATTACHMENT0,Se,Ve);else we(q.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,Se,0);g(w)&&m(Se),t.unbindTexture()}C.depthBuffer&&$e(C)}function pe(C){const w=C.textures;for(let q=0,te=w.length;q<te;q++){const de=w[q];if(g(de)){const ne=S(C),qe=i.get(de).__webglTexture;t.bindTexture(ne,qe),m(ne),t.unbindTexture()}}}const ce=[],oe=[];function re(C){if(C.samples>0){if(me(C)===!1){const w=C.textures,q=C.width,te=C.height;let de=n.COLOR_BUFFER_BIT;const ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=i.get(C),Se=w.length>1;if(Se)for(let We=0;We<w.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);const Ve=C.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let We=0;We<w.length;We++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);const ve=i.get(w[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,q,te,0,0,q,te,de,n.NEAREST),c===!0&&(ce.length=0,oe.length=0,ce.push(n.COLOR_ATTACHMENT0+We),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ce.push(ne),oe.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let We=0;We<w.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);const ve=i.get(w[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function me(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(C){const w=o.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function ct(C,w){const q=C.colorSpace,te=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Gs&&q!==Li&&(xt.getTransfer(q)===Et?(te!==Vn||de!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=Oe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=we,this.useMultisampledRTT=me}function d1(n,e){function t(i,s=Li){let r;const o=xt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===su)return n.BYTE;if(i===ru)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===cu)return n.ALPHA;if(i===lu)return n.RGB;if(i===Vn)return n.RGBA;if(i===xr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===uu)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===yo||i===Mo||i===So||i===wo)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===ac||i===cc||i===lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===uc||i===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fc||i===uc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===yc||i===Mc||i===Sc||i===wc||i===bc||i===Tc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Cc||i===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`;class g1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Dt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v1 extends Zs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,h=null,p=null;const _=typeof XRWebGLBinding<"u",g=new g1,m={},S=t.getContextAttributes();let y=null,x=null;const I=[],E=[],A=new xe;let F=null;const b=new An;b.viewport=new At;const M=new An;M.viewport=new At;const D=[b,M],R=new F0;let z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=I[J];return se===void 0&&(se=new Aa,I[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=I[J];return se===void 0&&(se=new Aa,I[J]=se),se.getGripSpace()},this.getHand=function(J){let se=I[J];return se===void 0&&(se=new Aa,I[J]=se),se.getHandSpace()};function H(J){const se=E.indexOf(J.inputSource);if(se===-1)return;const we=I[se];we!==void 0&&(we.update(J.inputSource,J.frame,l||o),we.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let J=0;J<I.length;J++){const se=E[J];se!==null&&(E[J]=null,I[J].disconnect(se))}z=null,B=null,g.reset();for(const J in m)delete m[J];e.setRenderTarget(y),h=null,d=null,u=null,s=null,x=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,Le=null;S.depth&&(Le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?yr:xr,Ne=S.stencil?_r:ss);const $e={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new rs(d.textureWidth,d.textureHeight,{format:Vn,type:si,depthTexture:new bu(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new rs(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let se=0;se<J.removed.length;se++){const we=J.removed[se],Ne=E.indexOf(we);Ne>=0&&(E[Ne]=null,I[Ne].disconnect(we))}for(let se=0;se<J.added.length;se++){const we=J.added[se];let Ne=E.indexOf(we);if(Ne===-1){for(let $e=0;$e<I.length;$e++)if($e>=E.length){E.push(we),Ne=$e;break}else if(E[$e]===null){E[$e]=we,Ne=$e;break}if(Ne===-1)break}const Le=I[Ne];Le&&Le.connect(we)}}const K=new P,he=new P;function U(J,se,we){K.setFromMatrixPosition(se.matrixWorld),he.setFromMatrixPosition(we.matrixWorld);const Ne=K.distanceTo(he),Le=se.projectionMatrix.elements,$e=we.projectionMatrix.elements,Oe=Le[14]/(Le[10]-1),O=Le[14]/(Le[10]+1),pe=(Le[9]+1)/Le[5],ce=(Le[9]-1)/Le[5],oe=(Le[8]-1)/Le[0],re=($e[8]+1)/$e[0],Te=Oe*oe,me=Oe*re,Ee=Ne/(-oe+re),ct=Ee*-oe;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ct),J.translateZ(Ee),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Le[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const ot=Oe+Ee,C=O+Ee,w=Te-ct,q=me+(Ne-ct),te=pe*O/C*ot,de=ce*O/C*ot;J.projectionMatrix.makePerspective(w,q,te,de,ot,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function X(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,we=J.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(we=g.depthFar)),R.near=M.near=b.near=se,R.far=M.far=b.far=we,(z!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,B=R.far),R.layers.mask=J.layers.mask|6,b.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const Ne=J.parent,Le=R.cameras;X(R,Ne);for(let $e=0;$e<Le.length;$e++)X(Le[$e],Ne);Le.length===2?U(R,b,M):R.projectionMatrix.copy(b.projectionMatrix),ue(J,R,Ne)};function ue(J,se,we){we===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let fe=null;function Re(J,se){if(f=se.getViewerPose(l||o),p=se,f!==null){const we=f.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Ne=!1;we.length!==R.cameras.length&&(R.cameras.length=0,Ne=!0);for(let O=0;O<we.length;O++){const pe=we[O];let ce=null;if(h!==null)ce=h.getViewport(pe);else{const re=u.getViewSubImage(d,pe);ce=re.viewport,O===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let oe=D[O];oe===void 0&&(oe=new An,oe.layers.enable(O),oe.viewport=new At,D[O]=oe),oe.matrix.fromArray(pe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(pe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ce.x,ce.y,ce.width,ce.height),O===0&&(R.matrix.copy(oe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ne===!0&&R.cameras.push(oe)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const O=u.getDepthInformation(we[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<we.length;O++){const pe=we[O].camera;if(pe){let ce=m[pe];ce||(ce=new Tu,m[pe]=ce);const oe=u.getCameraImage(pe);ce.sourceTexture=oe}}}}for(let we=0;we<I.length;we++){const Ne=E[we],Le=I[we];Ne!==null&&Le!==void 0&&Le.update(Ne,se,l||o)}fe&&fe(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}const ae=new zu;ae.setAnimationLoop(Re),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}}const Ki=new ri,_1=new It;function x1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,S,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),y=S.envMap,x=S.envMapRotation;y&&(g.envMap.value=y,Ki.copy(x),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Ki)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function y1(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const x=y.program;i.uniformBlockBinding(S,x)}function l(S,y){let x=s[S.id];x===void 0&&(p(S),x=f(S),s[S.id]=x,S.addEventListener("dispose",g));const I=y.program;i.updateUBOMapping(S,I);const E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function f(S){const y=u();S.__bindingPointIndex=y;const x=n.createBuffer(),I=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=s[S.id],x=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){const F=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,M=F.length;b<M;b++){const D=F[b];if(h(D,E,b,I)===!0){const R=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let H=0;H<z.length;H++){const G=z[H],j=_(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,R+B,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,y,x,I){const E=S.value,A=y+"_"+x;if(I[A]===void 0)return typeof E=="number"||typeof E=="boolean"?I[A]=E:I[A]=E.clone(),!0;{const F=I[A];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return I[A]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function p(S){const y=S.uniforms;let x=0;const I=16;for(let A=0,F=y.length;A<F;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,D=b.length;M<D;M++){const R=b[M],z=Array.isArray(R.value)?R.value:[R.value];for(let B=0,H=z.length;B<H;B++){const G=z[B],j=_(G),K=x%I,he=K%j.boundary,U=K+he;x+=he,U!==0&&I-U<j.storage&&(x+=I-U),R.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=j.storage}}}const E=x%I;return E>0&&(x+=I-E),S.__size=x,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){const y=S.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class M1{constructor(e={}){const{canvas:t=Md(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let I=!1;this._outputColorSpace=gn;let E=0,A=0,F=null,b=-1,M=null;const D=new At,R=new At;let z=null;const B=new je(0);let H=0,G=t.width,j=t.height,K=1,he=null,U=null;const X=new At(0,0,G,j),ue=new At(0,0,G,j);let fe=!1;const Re=new nl;let ae=!1,J=!1;const se=new It,we=new P,Ne=new At,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function Oe(){return F===null?K:1}let O=i;function pe(T,V){return t.getContext(T,V)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wc}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){const V="webgl2";if(O=pe(V,T),O===null)throw pe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ce,oe,re,Te,me,Ee,ct,ot,C,w,q,te,de,ne,qe,Se,Ve,We,ve,Fe,it,Ze,De,ut;function k(){ce=new Ig(O),ce.init(),Ze=new d1(O,ce),oe=new bg(O,ce,e,Ze),re=new u1(O,ce),oe.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Te=new Ug(O),me=new Jv,Ee=new h1(O,ce,re,me,oe,Ze,Te),ct=new Eg(x),ot=new Pg(x),C=new k0(O),De=new Sg(O,C),w=new Lg(O,C,Te,De),q=new Fg(O,w,C,Te),ve=new Ng(O,oe,Ee),Se=new Tg(me),te=new $v(x,ct,ot,ce,oe,De,Se),de=new x1(x,me),ne=new e1,qe=new o1(ce),We=new Mg(x,ct,ot,re,q,h,c),Ve=new l1(x,q,oe),ut=new y1(O,Te,oe,re),Fe=new wg(O,ce,Te),it=new Dg(O,ce,Te),Te.programs=te.programs,x.capabilities=oe,x.extensions=ce,x.properties=me,x.renderLists=ne,x.shadowMap=Ve,x.state=re,x.info=Te}k();const Me=new v1(x,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(G,j,!1))},this.getSize=function(T){return T.set(G,j)},this.setSize=function(T,V,$=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,j=V,t.width=Math.floor(T*K),t.height=Math.floor(V*K),$===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(G*K,j*K).floor()},this.setDrawingBufferSize=function(T,V,$){G=T,j=V,K=$,t.width=Math.floor(T*$),t.height=Math.floor(V*$),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(X)},this.setViewport=function(T,V,$,Q){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,V,$,Q),re.viewport(D.copy(X).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,V,$,Q){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,V,$,Q),re.scissor(R.copy(ue).multiplyScalar(K).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){re.setScissorTest(fe=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){U=T},this.getClearColor=function(T){return T.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,$=!0){let Q=0;if(T){let W=!1;if(F!==null){const ye=F.texture.format;W=ye===jc||ye===Kc||ye===Zc}if(W){const ye=F.texture.type,Ue=ye===si||ye===ss||ye===vr||ye===_r||ye===qc||ye===Yc,He=We.getClearColor(),Be=We.getClearAlpha(),nt=He.r,rt=He.g,Je=He.b;Ue?(p[0]=nt,p[1]=rt,p[2]=Je,p[3]=Be,O.clearBufferuiv(O.COLOR,0,p)):(_[0]=nt,_[1]=rt,_[2]=Je,_[3]=Be,O.clearBufferiv(O.COLOR,0,_))}else Q|=O.COLOR_BUFFER_BIT}V&&(Q|=O.DEPTH_BUFFER_BIT),$&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),We.dispose(),ne.dispose(),qe.dispose(),me.dispose(),ct.dispose(),ot.dispose(),q.dispose(),De.dispose(),ut.dispose(),te.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Zn),Me.removeEventListener("sessionend",gl),Gi.stop()};function Ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=Te.autoReset,V=Ve.enabled,$=Ve.autoUpdate,Q=Ve.needsUpdate,W=Ve.type;k(),Te.autoReset=T,Ve.enabled=V,Ve.autoUpdate=$,Ve.needsUpdate=Q,Ve.type=W}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){const V=T.target;V.removeEventListener("dispose",le),Xe(V)}function Xe(T){lt(T),me.remove(T)}function lt(T){const V=me.get(T).programs;V!==void 0&&(V.forEach(function($){te.releaseProgram($)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,$,Q,W,ye){V===null&&(V=Le);const Ue=W.isMesh&&W.matrixWorld.determinant()<0,He=dh(T,V,$,Q,W);re.setMaterial(Q,Ue);let Be=$.index,nt=1;if(Q.wireframe===!0){if(Be=w.getWireframeAttribute($),Be===void 0)return;nt=2}const rt=$.drawRange,Je=$.attributes.position;let mt=rt.start*nt,Tt=(rt.start+rt.count)*nt;ye!==null&&(mt=Math.max(mt,ye.start*nt),Tt=Math.min(Tt,(ye.start+ye.count)*nt)),Be!==null?(mt=Math.max(mt,0),Tt=Math.min(Tt,Be.count)):Je!=null&&(mt=Math.max(mt,0),Tt=Math.min(Tt,Je.count));const kt=Tt-mt;if(kt<0||kt===1/0)return;De.setup(W,Q,He,$,Be);let Lt,Ct=Fe;if(Be!==null&&(Lt=C.get(Be),Ct=it,Ct.setIndex(Lt)),W.isMesh)Q.wireframe===!0?(re.setLineWidth(Q.wireframeLinewidth*Oe()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(W.isLine){let Qe=Q.linewidth;Qe===void 0&&(Qe=1),re.setLineWidth(Qe*Oe()),W.isLineSegments?Ct.setMode(O.LINES):W.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else W.isPoints?Ct.setMode(O.POINTS):W.isSprite&&Ct.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Qe=W._multiDrawStarts,Ut=W._multiDrawCounts,_t=W._multiDrawCount,wn=Be?C.get(Be).bytesPerElement:1,us=me.get(Q).currentProgram.getUniforms();for(let bn=0;bn<_t;bn++)us.setValue(O,"_gl_DrawID",bn),Ct.render(Qe[bn]/wn,Ut[bn])}else if(W.isInstancedMesh)Ct.renderInstances(mt,kt,W.count);else if($.isInstancedBufferGeometry){const Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,Qe);Ct.renderInstances(mt,kt,Ut)}else Ct.render(mt,kt)};function Rt(T,V,$){T.transparent===!0&&T.side===gt&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Br(T,V,$),T.side=Oi,T.needsUpdate=!0,Br(T,V,$),T.side=gt):Br(T,V,$)}this.compile=function(T,V,$=null){$===null&&($=T),m=qe.get($),m.init(V),y.push(m),$.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const Q=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let Ue=0;Ue<ye.length;Ue++){const He=ye[Ue];Rt(He,$,W),Q.add(He)}else Rt(ye,$,W),Q.add(ye)}),m=y.pop(),Q},this.compileAsync=function(T,V,$=null){const Q=this.compile(T,V,$);return new Promise(W=>{function ye(){if(Q.forEach(function(Ue){me.get(Ue).currentProgram.isReady()&&Q.delete(Ue)}),Q.size===0){W(T);return}setTimeout(ye,10)}ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let St=null;function ci(T){St&&St(T)}function Zn(){Gi.stop()}function gl(){Gi.start()}const Gi=new zu;Gi.setAnimationLoop(ci),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){St=T,Me.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},Me.addEventListener("sessionstart",Zn),Me.addEventListener("sessionend",gl),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(V),V=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,V,F),m=qe.get(T,y.length),m.init(V),y.push(m),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Re.setFromProjectionMatrix(se,ei,V.reversedDepth),J=this.localClippingEnabled,ae=Se.init(this.clippingPlanes,J),g=ne.get(T,S.length),g.init(),S.push(g),Me.enabled===!0&&Me.isPresenting===!0){const ye=x.xr.getDepthSensingMesh();ye!==null&&sa(ye,V,-1/0,x.sortObjects)}sa(T,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(he,U),$e=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,$e&&We.addToRenderList(g,T),this.info.render.frame++,ae===!0&&Se.beginShadows();const $=m.state.shadowsArray;Ve.render($,T,V),ae===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,W=g.transmissive;if(m.setupLights(),V.isArrayCamera){const ye=V.cameras;if(W.length>0)for(let Ue=0,He=ye.length;Ue<He;Ue++){const Be=ye[Ue];_l(Q,W,T,Be)}$e&&We.render(T);for(let Ue=0,He=ye.length;Ue<He;Ue++){const Be=ye[Ue];vl(g,T,Be,Be.viewport)}}else W.length>0&&_l(Q,W,T,V),$e&&We.render(T),vl(g,T,V);F!==null&&A===0&&(Ee.updateMultisampleRenderTarget(F),Ee.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(x,T,V),De.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],ae===!0&&Se.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function sa(T,V,$,Q){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Re.intersectsSprite(T)){Q&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(se);const Ue=q.update(T),He=T.material;He.visible&&g.push(T,Ue,He,$,Ne.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Re.intersectsObject(T))){const Ue=q.update(T),He=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ne.copy(Ue.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(se)),Array.isArray(He)){const Be=Ue.groups;for(let nt=0,rt=Be.length;nt<rt;nt++){const Je=Be[nt],mt=He[Je.materialIndex];mt&&mt.visible&&g.push(T,Ue,mt,$,Ne.z,Je)}}else He.visible&&g.push(T,Ue,He,$,Ne.z,null)}}const ye=T.children;for(let Ue=0,He=ye.length;Ue<He;Ue++)sa(ye[Ue],V,$,Q)}function vl(T,V,$,Q){const W=T.opaque,ye=T.transmissive,Ue=T.transparent;m.setupLightsView($),ae===!0&&Se.setGlobalState(x.clippingPlanes,$),Q&&re.viewport(D.copy(Q)),W.length>0&&zr(W,V,$),ye.length>0&&zr(ye,V,$),Ue.length>0&&zr(Ue,V,$),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function _l(T,V,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new rs(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ir:si,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const ye=m.state.transmissionRenderTarget[Q.id],Ue=Q.viewport||D;ye.setSize(Ue.z*x.transmissionResolutionScale,Ue.w*x.transmissionResolutionScale);const He=x.getRenderTarget(),Be=x.getActiveCubeFace(),nt=x.getActiveMipmapLevel();x.setRenderTarget(ye),x.getClearColor(B),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),$e&&We.render($);const rt=x.toneMapping;x.toneMapping=Fi;const Je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ae===!0&&Se.setGlobalState(x.clippingPlanes,Q),zr(T,$,Q),Ee.updateMultisampleRenderTarget(ye),Ee.updateRenderTargetMipmap(ye),ce.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Tt=0,kt=V.length;Tt<kt;Tt++){const Lt=V[Tt],Ct=Lt.object,Qe=Lt.geometry,Ut=Lt.material,_t=Lt.group;if(Ut.side===gt&&Ct.layers.test(Q.layers)){const wn=Ut.side;Ut.side=vn,Ut.needsUpdate=!0,xl(Ct,$,Q,Qe,Ut,_t),Ut.side=wn,Ut.needsUpdate=!0,mt=!0}}mt===!0&&(Ee.updateMultisampleRenderTarget(ye),Ee.updateRenderTargetMipmap(ye))}x.setRenderTarget(He,Be,nt),x.setClearColor(B,H),Je!==void 0&&(Q.viewport=Je),x.toneMapping=rt}function zr(T,V,$){const Q=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){const Ue=T[W],He=Ue.object,Be=Ue.geometry,nt=Ue.group;let rt=Ue.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),He.layers.test($.layers)&&xl(He,V,$,Be,rt,nt)}}function xl(T,V,$,Q,W,ye){T.onBeforeRender(x,V,$,Q,W,ye),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(x,V,$,Q,T,ye),W.transparent===!0&&W.side===gt&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,x.renderBufferDirect($,V,Q,W,T,ye),W.side=Oi,W.needsUpdate=!0,x.renderBufferDirect($,V,Q,W,T,ye),W.side=gt):x.renderBufferDirect($,V,Q,W,T,ye),T.onAfterRender(x,V,$,Q,W,ye)}function Br(T,V,$){V.isScene!==!0&&(V=Le);const Q=me.get(T),W=m.state.lights,ye=m.state.shadowsArray,Ue=W.state.version,He=te.getParameters(T,W.state,ye,V,$),Be=te.getProgramCacheKey(He);let nt=Q.programs;Q.environment=T.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(T.isMeshStandardMaterial?ot:ct).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,nt===void 0&&(T.addEventListener("dispose",le),nt=new Map,Q.programs=nt);let rt=nt.get(Be);if(rt!==void 0){if(Q.currentProgram===rt&&Q.lightsStateVersion===Ue)return Ml(T,He),rt}else He.uniforms=te.getUniforms(T),T.onBeforeCompile(He,x),rt=te.acquireProgram(He,Be),nt.set(Be,rt),Q.uniforms=He.uniforms;const Je=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Je.clippingPlanes=Se.uniform),Ml(T,He),Q.needsLights=mh(T),Q.lightsStateVersion=Ue,Q.needsLights&&(Je.ambientLightColor.value=W.state.ambient,Je.lightProbe.value=W.state.probe,Je.directionalLights.value=W.state.directional,Je.directionalLightShadows.value=W.state.directionalShadow,Je.spotLights.value=W.state.spot,Je.spotLightShadows.value=W.state.spotShadow,Je.rectAreaLights.value=W.state.rectArea,Je.ltc_1.value=W.state.rectAreaLTC1,Je.ltc_2.value=W.state.rectAreaLTC2,Je.pointLights.value=W.state.point,Je.pointLightShadows.value=W.state.pointShadow,Je.hemisphereLights.value=W.state.hemi,Je.directionalShadowMap.value=W.state.directionalShadowMap,Je.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Je.spotShadowMap.value=W.state.spotShadowMap,Je.spotLightMatrix.value=W.state.spotLightMatrix,Je.spotLightMap.value=W.state.spotLightMap,Je.pointShadowMap.value=W.state.pointShadowMap,Je.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=rt,Q.uniformsList=null,rt}function yl(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=bo.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Ml(T,V){const $=me.get(T);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function dh(T,V,$,Q,W){V.isScene!==!0&&(V=Le),Ee.resetTextureUnits();const ye=V.fog,Ue=Q.isMeshStandardMaterial?V.environment:null,He=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gs,Be=(Q.isMeshStandardMaterial?ot:ct).get(Q.envMap||Ue),nt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Je=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Tt=!!$.morphAttributes.color;let kt=Fi;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(kt=x.toneMapping);const Lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=Lt!==void 0?Lt.length:0,Qe=me.get(Q),Ut=m.state.lights;if(ae===!0&&(J===!0||T!==M)){const dn=T===M&&Q.id===b;Se.setState(Q,T,dn)}let _t=!1;Q.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ut.state.version||Qe.outputColorSpace!==He||W.isBatchedMesh&&Qe.batching===!1||!W.isBatchedMesh&&Qe.batching===!0||W.isBatchedMesh&&Qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Qe.instancing===!1||!W.isInstancedMesh&&Qe.instancing===!0||W.isSkinnedMesh&&Qe.skinning===!1||!W.isSkinnedMesh&&Qe.skinning===!0||W.isInstancedMesh&&Qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Qe.instancingMorph===!1&&W.morphTexture!==null||Qe.envMap!==Be||Q.fog===!0&&Qe.fog!==ye||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Se.numPlanes||Qe.numIntersection!==Se.numIntersection)||Qe.vertexAlphas!==nt||Qe.vertexTangents!==rt||Qe.morphTargets!==Je||Qe.morphNormals!==mt||Qe.morphColors!==Tt||Qe.toneMapping!==kt||Qe.morphTargetsCount!==Ct)&&(_t=!0):(_t=!0,Qe.__version=Q.version);let wn=Qe.currentProgram;_t===!0&&(wn=Br(Q,V,W));let us=!1,bn=!1,$s=!1;const Nt=wn.getUniforms(),Pn=Qe.uniforms;if(re.useProgram(wn.program)&&(us=!0,bn=!0,$s=!0),Q.id!==b&&(b=Q.id,bn=!0),us||M!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(O,"projectionMatrix",T.projectionMatrix),Nt.setValue(O,"viewMatrix",T.matrixWorldInverse);const Mn=Nt.map.cameraPosition;Mn!==void 0&&Mn.setValue(O,we.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&Nt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Nt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,bn=!0,$s=!0)}if(W.isSkinnedMesh){Nt.setOptional(O,W,"bindMatrix"),Nt.setOptional(O,W,"bindMatrixInverse");const dn=W.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Nt.setValue(O,"boneTexture",dn.boneTexture,Ee))}W.isBatchedMesh&&(Nt.setOptional(O,W,"batchingTexture"),Nt.setValue(O,"batchingTexture",W._matricesTexture,Ee),Nt.setOptional(O,W,"batchingIdTexture"),Nt.setValue(O,"batchingIdTexture",W._indirectTexture,Ee),Nt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Nt.setValue(O,"batchingColorTexture",W._colorsTexture,Ee));const In=$.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ve.update(W,$,wn),(bn||Qe.receiveShadow!==W.receiveShadow)&&(Qe.receiveShadow=W.receiveShadow,Nt.setValue(O,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Pn.envMap.value=Be,Pn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Pn.envMapIntensity.value=V.environmentIntensity),bn&&(Nt.setValue(O,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&ph(Pn,$s),ye&&Q.fog===!0&&de.refreshFogUniforms(Pn,ye),de.refreshMaterialUniforms(Pn,Q,K,j,m.state.transmissionRenderTarget[T.id]),bo.upload(O,yl(Qe),Pn,Ee)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(bo.upload(O,yl(Qe),Pn,Ee),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Nt.setValue(O,"center",W.center),Nt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Nt.setValue(O,"normalMatrix",W.normalMatrix),Nt.setValue(O,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const dn=Q.uniformsGroups;for(let Mn=0,ra=dn.length;Mn<ra;Mn++){const Vi=dn[Mn];ut.update(Vi,wn),ut.bind(Vi,wn)}}return wn}function ph(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function mh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,V,$){const Q=me.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=V,me.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){const $=me.get(T);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const gh=O.createFramebuffer();this.setRenderTarget=function(T,V=0,$=0){F=T,E=V,A=$;let Q=!0,W=null,ye=!1,Ue=!1;if(T){const Be=me.get(T);if(Be.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)Ee.setupRenderTarget(T);else if(Be.__hasExternalTextures)Ee.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Je=T.depthTexture;if(Be.__boundDepthTexture!==Je){if(Je!==null&&me.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(T)}}const nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ue=!0);const rt=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(rt[V])?W=rt[V][$]:W=rt[V],ye=!0):T.samples>0&&Ee.useMultisampledRTT(T)===!1?W=me.get(T).__webglMultisampledFramebuffer:Array.isArray(rt)?W=rt[$]:W=rt,D.copy(T.viewport),R.copy(T.scissor),z=T.scissorTest}else D.copy(X).multiplyScalar(K).floor(),R.copy(ue).multiplyScalar(K).floor(),z=fe;if($!==0&&(W=gh),re.bindFramebuffer(O.FRAMEBUFFER,W)&&Q&&re.drawBuffers(T,W),re.viewport(D),re.scissor(R),re.setScissorTest(z),ye){const Be=me.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Be.__webglTexture,$)}else if(Ue){const Be=V;for(let nt=0;nt<T.textures.length;nt++){const rt=me.get(T.textures[nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+nt,rt.__webglTexture,$,Be)}}else if(T!==null&&$!==0){const Be=me.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(T,V,$,Q,W,ye,Ue,He=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){re.bindFramebuffer(O.FRAMEBUFFER,Be);try{const nt=T.textures[He],rt=nt.format,Je=nt.type;if(!oe.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Q&&$>=0&&$<=T.height-W&&(T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+He),O.readPixels(V,$,Q,W,Ze.convert(rt),Ze.convert(Je),ye))}finally{const nt=F!==null?me.get(F).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(T,V,$,Q,W,ye,Ue,He=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(V>=0&&V<=T.width-Q&&$>=0&&$<=T.height-W){re.bindFramebuffer(O.FRAMEBUFFER,Be);const nt=T.textures[He],rt=nt.format,Je=nt.type;if(!oe.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+He),O.readPixels(V,$,Q,W,Ze.convert(rt),Ze.convert(Je),0);const Tt=F!==null?me.get(F).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,Tt);const kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sd(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(mt),O.deleteSync(kt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,$=0){const Q=Math.pow(2,-$),W=Math.floor(T.image.width*Q),ye=Math.floor(T.image.height*Q),Ue=V!==null?V.x:0,He=V!==null?V.y:0;Ee.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ue,He,W,ye),re.unbindTexture()};const vh=O.createFramebuffer(),_h=O.createFramebuffer();this.copyTextureToTexture=function(T,V,$=null,Q=null,W=0,ye=null){ye===null&&(W!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=W,W=0):ye=0);let Ue,He,Be,nt,rt,Je,mt,Tt,kt;const Lt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if($!==null)Ue=$.max.x-$.min.x,He=$.max.y-$.min.y,Be=$.isBox3?$.max.z-$.min.z:1,nt=$.min.x,rt=$.min.y,Je=$.isBox3?$.min.z:0;else{const In=Math.pow(2,-W);Ue=Math.floor(Lt.width*In),He=Math.floor(Lt.height*In),T.isDataArrayTexture?Be=Lt.depth:T.isData3DTexture?Be=Math.floor(Lt.depth*In):Be=1,nt=0,rt=0,Je=0}Q!==null?(mt=Q.x,Tt=Q.y,kt=Q.z):(mt=0,Tt=0,kt=0);const Ct=Ze.convert(V.format),Qe=Ze.convert(V.type);let Ut;V.isData3DTexture?(Ee.setTexture3D(V,0),Ut=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ee.setTexture2DArray(V,0),Ut=O.TEXTURE_2D_ARRAY):(Ee.setTexture2D(V,0),Ut=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const _t=O.getParameter(O.UNPACK_ROW_LENGTH),wn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),us=O.getParameter(O.UNPACK_SKIP_PIXELS),bn=O.getParameter(O.UNPACK_SKIP_ROWS),$s=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,nt),O.pixelStorei(O.UNPACK_SKIP_ROWS,rt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);const Nt=T.isDataArrayTexture||T.isData3DTexture,Pn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){const In=me.get(T),dn=me.get(V),Mn=me.get(In.__renderTarget),ra=me.get(dn.__renderTarget);re.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let Vi=0;Vi<Be;Vi++)Nt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.get(T).__webglTexture,W,Je+Vi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.get(V).__webglTexture,ye,kt+Vi)),O.blitFramebuffer(nt,rt,Ue,He,mt,Tt,Ue,He,O.DEPTH_BUFFER_BIT,O.NEAREST);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||me.has(T)){const In=me.get(T),dn=me.get(V);re.bindFramebuffer(O.READ_FRAMEBUFFER,vh),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,_h);for(let Mn=0;Mn<Be;Mn++)Nt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,W,Je+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,W),Pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,ye,kt+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,ye),W!==0?O.blitFramebuffer(nt,rt,Ue,He,mt,Tt,Ue,He,O.COLOR_BUFFER_BIT,O.NEAREST):Pn?O.copyTexSubImage3D(Ut,ye,mt,Tt,kt+Mn,nt,rt,Ue,He):O.copyTexSubImage2D(Ut,ye,mt,Tt,nt,rt,Ue,He);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Pn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ut,ye,mt,Tt,kt,Ue,He,Be,Ct,Qe,Lt.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,ye,mt,Tt,kt,Ue,He,Be,Ct,Lt.data):O.texSubImage3D(Ut,ye,mt,Tt,kt,Ue,He,Be,Ct,Qe,Lt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,mt,Tt,Ue,He,Ct,Qe,Lt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,mt,Tt,Lt.width,Lt.height,Ct,Lt.data):O.texSubImage2D(O.TEXTURE_2D,ye,mt,Tt,Ue,He,Ct,Qe,Lt);O.pixelStorei(O.UNPACK_ROW_LENGTH,_t),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,us),O.pixelStorei(O.UNPACK_SKIP_ROWS,bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$s),ye===0&&V.generateMipmaps&&O.generateMipmap(Ut),re.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&Ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ee.setTextureCube(T,0):T.isData3DTexture?Ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ee.setTexture2DArray(T,0):Ee.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){E=0,A=0,F=null,re.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}function an(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function cn(n,{repeat:e=!1,srgb:t=!0}={}){const i=new wu(n);return t&&(i.colorSpace=gn),e&&(i.wrapS=Hs,i.wrapT=Hs),i.anisotropy=8,i.needsUpdate=!0,i}function Wn(n,e,t,i,s,r="#1c1238"){n.save(),n.translate(t,i),n.fillStyle=r,e==="diamond"?(n.beginPath(),n.moveTo(0,-s*1.02),n.quadraticCurveTo(s*.55,-s*.3,s*.72,0),n.quadraticCurveTo(s*.55,s*.3,0,s*1.02),n.quadraticCurveTo(-s*.55,s*.3,-s*.72,0),n.quadraticCurveTo(-s*.55,-s*.3,0,-s*1.02),n.fill()):e==="heart"||e==="spade"?(n.save(),e==="spade"&&n.rotate(Math.PI),n.beginPath(),n.moveTo(0,s*.82),n.bezierCurveTo(-s*1.3,s*.08,-s*1.12,-s*.82,-s*.5,-s*.82),n.bezierCurveTo(-s*.16,-s*.82,0,-s*.5,0,-s*.28),n.bezierCurveTo(0,-s*.5,s*.16,-s*.82,s*.5,-s*.82),n.bezierCurveTo(s*1.12,-s*.82,s*1.3,s*.08,0,s*.82),n.fill(),n.restore(),e==="spade"&&(n.beginPath(),n.moveTo(-s*.09,-s*.12),n.lineTo(s*.09,-s*.12),n.quadraticCurveTo(s*.06,s*.55,s*.38,s*.98),n.lineTo(-s*.38,s*.98),n.quadraticCurveTo(-s*.06,s*.55,-s*.09,-s*.12),n.fill())):e==="club"&&(n.beginPath(),n.arc(0,-s*.4,s*.44,0,Math.PI*2),n.arc(-s*.48,s*.12,s*.42,0,Math.PI*2),n.arc(s*.48,s*.12,s*.42,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(-s*.08,s*.05),n.quadraticCurveTo(-s*.06,s*.62,-s*.36,s*.98),n.lineTo(s*.36,s*.98),n.quadraticCurveTo(s*.06,s*.62,s*.08,s*.05),n.fill()),n.restore()}const Lf={spade:"#251a54",heart:"#e63c80",diamond:"#22b9e8",club:"#27a867"};function S1(n,e=!1){return Lf[n]}function w1(){const n=an(512,512),e=n.getContext("2d"),t=8,i=512/t;for(let s=0;s<t;s++)for(let r=0;r<t;r++){const o=(r+s)%2===0;e.fillStyle=o?"#2d1e69":"#231657",e.fillRect(r*i,s*i,i,i),o&&(e.fillStyle="rgba(255,255,255,0.035)",e.fillRect(r*i+3,s*i+3,i-6,3),e.fillRect(r*i+3,s*i+3,3,i-6))}e.strokeStyle="rgba(126,82,224,0.24)",e.lineWidth=2;for(let s=0;s<=t;s++)e.beginPath(),e.moveTo(s*i,0),e.lineTo(s*i,512),e.stroke(),e.beginPath(),e.moveTo(0,s*i),e.lineTo(512,s*i),e.stroke();e.fillStyle="rgba(169,130,255,0.35)";for(let s=0;s<=t;s++)for(let r=0;r<=t;r++)e.save(),e.translate(r*i,s*i),e.rotate(Math.PI/4),e.fillRect(-3,-3,6,6),e.restore();return cn(n,{repeat:!0})}function Vu(){const n=an(512,512),e=n.getContext("2d"),t=10,i=512/t;for(let s=0;s<t;s++)for(let r=0;r<t;r++){const o=(r+s)%2===0;e.fillStyle=o?"#6657c9":"#8c55c8",e.fillRect(r*i,s*i,i,i);const a=e.createLinearGradient(r*i,s*i,r*i+i,s*i+i);a.addColorStop(0,"rgba(255,255,255,0.16)"),a.addColorStop(1,"rgba(30,10,80,0.18)"),e.fillStyle=a,e.fillRect(r*i,s*i,i,i)}e.strokeStyle="rgba(255,230,255,0.26)",e.lineWidth=2;for(let s=0;s<=t;s++)e.beginPath(),e.moveTo(s*i,0),e.lineTo(s*i,512),e.stroke(),e.beginPath(),e.moveTo(0,s*i),e.lineTo(512,s*i),e.stroke();return cn(n,{repeat:!0})}function b1(){const n=an(256,256),e=n.getContext("2d"),t=6,i=256/t;for(let s=0;s<t;s++)for(let r=0;r<t;r++){const o=(r+s)%2===0;e.fillStyle=o?"#5140a8":"#3f2f8d",e.fillRect(r*i,s*i,i,i)}e.strokeStyle="rgba(214,190,255,0.3)",e.lineWidth=2;for(let s=0;s<=t;s++)e.beginPath(),e.moveTo(s*i,0),e.lineTo(s*i,256),e.stroke(),e.beginPath(),e.moveTo(0,s*i),e.lineTo(256,s*i),e.stroke();return cn(n,{repeat:!0})}function Wu(n="rgba(255,255,255,1)",e="rgba(120,220,255,0.45)",t="rgba(80,150,255,0)"){const i=an(256,256),s=i.getContext("2d"),r=s.createRadialGradient(128,128,0,128,128,128);return r.addColorStop(0,n),r.addColorStop(.35,e),r.addColorStop(1,t),s.fillStyle=r,s.fillRect(0,0,256,256),cn(i)}function Xs(n="#56f0ff"){const e=an(512,512),t=e.getContext("2d"),i=t.createRadialGradient(256,256,10,256,256,256);return i.addColorStop(0,n),i.addColorStop(.35,n+"88"),i.addColorStop(.7,n+"22"),i.addColorStop(1,n+"00"),t.fillStyle=i,t.fillRect(0,0,512,512),cn(e)}function T1(){const n=an(1024,1024),e=n.getContext("2d"),t=512,i=512;e.clearRect(0,0,1024,1024),e.strokeStyle="rgba(236,226,255,0.85)",e.lineWidth=10,e.beginPath(),e.arc(t,i,420,0,Math.PI*2),e.stroke(),e.lineWidth=4,e.setLineDash([18,16]),e.beginPath(),e.arc(t,i,380,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(255,150,220,0.75)",e.lineWidth=7,e.beginPath(),e.arc(t,i,275,0,Math.PI*2),e.stroke();const s=[];for(let r=0;r<6;r++){const o=r%2===0?235:92,a=-Math.PI/2+r*Math.PI/3;s.push([t+Math.cos(a)*o,i+Math.sin(a)*o])}e.fillStyle="rgba(255,246,255,0.92)",e.beginPath(),s.forEach(([r,o],a)=>a?e.lineTo(r,o):e.moveTo(r,o)),e.closePath(),e.fill(),e.fillStyle="#4a35a8",e.beginPath(),e.arc(t,i,54,0,Math.PI*2),e.fill(),e.fillStyle="#8ef4ff",e.beginPath(),e.arc(t,i,26,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(190,240,255,0.8)",e.lineWidth=9;for(const r of[-1,1])for(let o=0;o<4;o++){e.beginPath();const a=t+r*265,c=i-40+o*36;e.moveTo(a,c),e.quadraticCurveTo(a+r*(130+o*26),c-95,a+r*(205+o*28),c-25+o*16),e.stroke()}e.fillStyle="rgba(255,255,255,0.9)";for(let r=0;r<16;r++){const o=r*Math.PI/8;e.beginPath(),e.arc(t+Math.cos(o)*420,i+Math.sin(o)*420,9,0,Math.PI*2),e.fill()}return cn(n)}function Er(n="spade",e="#fff4fb",t=null){const i=an(360,512),s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,360,512),s.strokeStyle="rgba(35,20,80,0.9)",s.lineWidth=10,s.strokeRect(14,14,332,484),s.lineWidth=3,s.strokeStyle="rgba(255,110,190,0.65)",s.strokeRect(28,28,304,456);const r=t||S1(n);Wn(s,n,180,250,104,r),Wn(s,n,62,70,22,r),Wn(s,n,298,442,22,r);const o=s.createRadialGradient(150,200,10,180,250,220);return o.addColorStop(0,"rgba(255,255,255,0.18)"),o.addColorStop(1,"rgba(110,60,180,0.12)"),s.fillStyle=o,s.fillRect(2,2,356,508),cn(i)}function E1(n="#5b2aa8",e="#ff6fbd"){const t=an(360,512),i=t.getContext("2d");i.fillStyle=n,i.fillRect(0,0,360,512),i.strokeStyle=e,i.lineWidth=14,i.strokeRect(18,18,324,476),i.lineWidth=4,i.strokeStyle="rgba(255,255,255,0.55)",i.strokeRect(36,36,288,440),i.save(),i.translate(180,256),i.rotate(Math.PI/4),i.strokeStyle=e,i.lineWidth=10;for(const s of[150,104,58])i.strokeRect(-s/2,-s/2,s,s);return i.fillStyle="rgba(255,255,255,0.85)",i.beginPath(),i.arc(0,0,22,0,Math.PI*2),i.fill(),i.restore(),cn(t)}function A1(n="#ff6fb5",e="#fff0fa"){const t=an(256,256),i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.fillStyle=n,i.beginPath();for(let s=0;s<60;s++){const r=s*.42,o=4+s*2.25;s===0?i.moveTo(Math.cos(r)*o,Math.sin(r)*o):i.lineTo(Math.cos(r)*o,Math.sin(r)*o)}for(let s=59;s>=0;s--){const r=s*.42+.24,o=4+s*2.25;i.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return i.closePath(),i.fill(),cn(t)}function Df(n="#ff5aa8",e="#ffe8f4"){const t=an(512,256),i=t.getContext("2d"),s=12;for(let o=0;o<s;o++)i.fillStyle=o%2?n:e,i.fillRect(o*(512/s),0,512/s+1,256);const r=i.createLinearGradient(0,0,0,256);return r.addColorStop(0,"rgba(255,255,255,0.25)"),r.addColorStop(1,"rgba(60,20,90,0.25)"),i.fillStyle=r,i.fillRect(0,0,512,256),cn(t,{repeat:!0})}function C1(){const n=an(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#15133f"),t.addColorStop(1,"#22145a"),e.fillStyle=t,e.fillRect(0,0,512,512),e.strokeStyle="rgba(72,235,255,0.5)",e.lineWidth=2;for(let i=0;i<=16;i++)e.beginPath(),e.moveTo(i*32,0),e.lineTo(i*32,512),e.stroke(),e.beginPath(),e.moveTo(0,i*32),e.lineTo(512,i*32),e.stroke();return e.strokeStyle="rgba(255,90,200,0.75)",e.lineWidth=6,e.strokeRect(4,4,504,504),cn(n,{repeat:!0})}function R1(n=0){const e=an(256,192),t=e.getContext("2d");t.fillStyle="#0b0b2e",t.fillRect(0,0,256,192),t.fillStyle="rgba(60,240,255,0.12)";for(let i=0;i<192;i+=4)t.fillRect(0,i,256,2);return n===0?Wn(t,"heart",128,96,46,"#ff5c9d"):n===1?Wn(t,"spade",128,96,50,"#6cf3ff"):n===2?Wn(t,"diamond",128,96,52,"#ffe45c"):Wn(t,"club",128,96,50,"#9bff6a"),t.fillStyle="#fff",t.font="bold 22px monospace",t.textAlign="center",t.fillText(n%2?"PLAYER 2":"INSERT SOUL",128,176),cn(e)}function P1(n="spade",e="#5e2bb8",t="#ffe9a8"){const i=an(192,384),s=i.getContext("2d");return s.fillStyle=e,s.fillRect(0,0,192,384),s.fillStyle=t,s.fillRect(0,0,192,16),s.fillRect(0,368,192,16),s.fillRect(8,16,8,352),s.fillRect(176,16,8,352),Wn(s,n,96,170,52,t),s.strokeStyle="rgba(255,255,255,0.35)",s.lineWidth=4,s.strokeRect(28,250,136,84),Wn(s,n,96,292,22,"rgba(255,255,255,0.8)"),s.globalCompositeOperation="destination-out",s.beginPath(),s.moveTo(0,384),s.lineTo(96,330),s.lineTo(192,384),s.closePath(),s.fill(),s.globalCompositeOperation="source-over",cn(i)}function Oo(n,e="#3b1d8d",t="#fff3ff",i="#56ecff"){const s=an(768,192),r=s.getContext("2d");return r.fillStyle=e,r.fillRect(0,0,768,192),r.strokeStyle=i,r.lineWidth=10,r.strokeRect(10,10,748,172),r.fillStyle=t,r.font='32px "Press Start 2P", monospace',r.textAlign="center",r.textBaseline="middle",r.fillText(n,384,100),cn(s)}function I1(){const n=an(256,128),e=n.getContext("2d");e.clearRect(0,0,256,128),e.fillStyle="rgba(190,160,255,0.55)";for(let t=0;t<9;t++){const i=30+t*53%196,s=56+Math.sin(t*1.9)*20,r=24+t*17%26;e.beginPath(),e.ellipse(i,s,r*1.5,r*.72,0,0,Math.PI*2),e.fill()}return cn(n)}function L1(){const n=an(512,512),e=n.getContext("2d"),t=256,i=256,s=e.createRadialGradient(t,i,10,t,i,250);s.addColorStop(0,"#fff7c7"),s.addColorStop(.28,"#ff7fc5"),s.addColorStop(.6,"#7b50ff"),s.addColorStop(1,"#1a0f52"),e.fillStyle=s,e.fillRect(0,0,512,512),e.strokeStyle="#ffd875",e.lineWidth=16,e.beginPath(),e.arc(t,i,238,0,Math.PI*2),e.stroke(),e.strokeStyle="#3b1c86",e.lineWidth=8,e.beginPath(),e.arc(t,i,214,0,Math.PI*2),e.stroke();for(let r=0;r<8;r++){const o=r/8*Math.PI*2+Math.PI/8;e.save(),e.translate(t,i),e.rotate(o),e.fillStyle=r%2?"rgba(110,245,255,0.65)":"rgba(255,110,190,0.65)",e.beginPath(),e.ellipse(0,-142,38,74,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,255,255,0.7)",e.lineWidth=5,e.stroke(),Wn(e,r%2?"diamond":"heart",0,-142,20,"#fff5ff"),e.restore()}for(let r=0;r<16;r++){const o=r/16*Math.PI*2;e.strokeStyle="rgba(255,221,130,0.9)",e.lineWidth=5,e.beginPath(),e.moveTo(t+Math.cos(o)*76,i+Math.sin(o)*76),e.lineTo(t+Math.cos(o)*200,i+Math.sin(o)*200),e.stroke()}return e.fillStyle="#fff3b8",e.beginPath(),e.arc(t,i,68,0,Math.PI*2),e.fill(),e.strokeStyle="#ff8bcf",e.lineWidth=10,e.stroke(),Wn(e,"spade",t,i,34,"#5a2fc0"),cn(n)}function D1(n="#9ff4ff"){const e=an(128,128),t=e.getContext("2d");return t.clearRect(0,0,128,128),t.fillStyle=n,t.font="bold 108px serif",t.textAlign="center",t.textBaseline="middle",t.fillText("♪",64,64),cn(e)}function Uf(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Bt;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let p=0;p<h.count;++p)u.push(h.getX(p)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(const f in r){const u=Nf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){const h=[];for(let _=0;_<o[f].length;++_)h.push(o[f][_][d]);const p=Nf(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function Nf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new un(o,t,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let d=0,h=f.count;d<h;d++)for(let p=0;p<t;p++){const _=f.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const Z=(n,e={})=>new Zt({color:n,roughness:.62,metalness:.06,flatShading:!0,...e}),ie=(n,e=1.4,t={})=>new Zt({color:n,emissive:n,emissiveIntensity:e,roughness:.35,metalness:.1,flatShading:!0,...t}),Mi=(n,e={})=>new Mt({color:n,...e});function v(n,e,t,i=0,s=0,r=0,o=0,a=0,c=0,l=1,f=1,u=1){const d=new ze(e,t);return d.position.set(i,s,r),d.rotation.set(o,a,c),d.scale.set(l,f,u),n.add(d),d}function ki(n,e=!0,t=!1){return n.traverse(i=>{i.isMesh&&(i.castShadow=e,i.receiveShadow=t)}),n}const Ha=new Map;function Jo(){return Ha.has("soft")||Ha.set("soft",Wu("rgba(255,255,255,1)","rgba(255,255,255,0.55)","rgba(255,255,255,0)")),Ha.get("soft")}function at(n="#7df4ff",e=3,t=.8){const i=new Ur({map:Jo(),color:n,transparent:!0,opacity:t,blending:Ht,depthWrite:!1,fog:!1}),s=new Yo(i);return s.scale.set(e,e,1),s}const U1=n=>({depth:n,bevelEnabled:!0,bevelThickness:Math.min(.045,n*.28),bevelSize:.045,bevelSegments:2,curveSegments:16});function Ff(n){const e=new Fn;return e.moveTo(0,-n*.9),e.bezierCurveTo(-n*.35,-n*.55,-n*1.05,-n*.1,-n*1.05,n*.35),e.bezierCurveTo(-n*1.05,n*.95,-n*.25,n*1.05,0,n*.45),e.bezierCurveTo(n*.25,n*1.05,n*1.05,n*.95,n*1.05,n*.35),e.bezierCurveTo(n*1.05,-n*.1,n*.35,-n*.55,0,-n*.9),e}function N1(n){const e=new Fn;return e.moveTo(0,n*1.02),e.quadraticCurveTo(n*.55,n*.3,n*.72,0),e.quadraticCurveTo(n*.55,-n*.3,0,-n*1.02),e.quadraticCurveTo(-n*.55,-n*.3,-n*.72,0),e.quadraticCurveTo(-n*.55,n*.3,0,n*1.02),e}function Ps(n,e,t){const i=new Ks(n,U1(t*e));return i.translate(0,0,-t*e*.5),i}function Ft(n,e=1,t=.25){if(n==="heart"){const a=Ps(Ff(e),1,t);return a.computeVertexNormals(),a}if(n==="diamond"){const a=Ps(N1(e),1,t);return a.computeVertexNormals(),a}if(n==="spade"){const a=Ps(Ff(e),1,t);a.rotateZ(Math.PI);const c=new Fn;c.moveTo(-e*.14,-e*.25),c.quadraticCurveTo(-e*.1,-e*.95,-e*.42,-e*1.3),c.lineTo(e*.42,-e*1.3),c.quadraticCurveTo(e*.1,-e*.95,e*.14,-e*.25);const l=Ps(c,1,t),f=Uf([a,l],!1);return f.translate(0,e*.19,0),f.computeVertexNormals(),f}const i=[],s=(a,c,l)=>{const f=new Fn;return f.absarc(a,c,l,0,Math.PI*2,!1),Ps(f,1,t)};i.push(s(0,e*.42,e*.42)),i.push(s(-e*.46,e*.02,e*.4)),i.push(s(e*.46,e*.02,e*.4));const r=new Fn;r.moveTo(-e*.13,e*.05),r.quadraticCurveTo(-e*.08,e*-.55,-e*.42,e*-1.02),r.lineTo(e*.42,e*-1.02),r.quadraticCurveTo(e*.08,e*-.55,e*.13,e*.05),i.push(Ps(r,1,t));const o=Uf(i,!1);return o.translate(0,e*.1,0),o.computeVertexNormals(),o}function ii(n=1,e=.45,t=.28,i=5){const s=new Fn;for(let o=0;o<i*2;o++){const a=o%2===0?n:e,c=Math.PI/2+o*Math.PI/i,l=Math.cos(c)*a,f=Math.sin(c)*a;o===0?s.moveTo(l,f):s.lineTo(l,f)}s.closePath();const r=new Ks(s,{depth:t,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});return r.translate(0,0,-t/2),r.computeVertexNormals(),r}const ai=["kris","susie","ralsei"],hn={kris:{name:"KRIS",title:"The Human",color:"#4d9bff",accent:"#ff5cae",maxHp:120,speed:8.8,damage:24,weapon:"sword",suit:"heart"},susie:{name:"SUSIE",title:"The Brawler",color:"#b56be8",accent:"#ffd447",maxHp:150,speed:7.7,damage:38,weapon:"axe",suit:"spade"},ralsei:{name:"RALSEI",title:"The Mage",color:"#4fce8b",accent:"#ff77b7",maxHp:100,speed:8.1,damage:20,weapon:"orb",suit:"heart"}};function cl(){const n=new Ce,e=new Ce;return n.add(e),{group:n,visual:e,parts:{}}}function F1(n){return n==="susie"?z1():n==="ralsei"?B1():O1()}function O1(){const n=cl(),e=n.visual,t=n.parts,i=Z("#5db6ff",{roughness:.55});Z("#4389e0");const s=Z("#14204c",{roughness:.75}),r=Z("#2d6fe0",{roughness:.4,metalness:.4}),o=ie("#a9dcff",.35,{roughness:.3,metalness:.5}),a=Z("#1b2457"),c=Z("#14122f",{roughness:.5}),l=Z("#e63f9f",{roughness:.7,side:gt}),f=Z("#ffd45c",{roughness:.35,metalness:.5});for(const _ of[-1,1]){const g=new Ce;g.position.set(_*.27,1.02,0),v(g,new Y(.36,.76,.42),a,0,-.36,0),v(g,new Y(.4,.24,.58),c,0,-.8,.09),v(g,new Y(.42,.07,.16),ie("#57e6ff",.9),0,-.9,.34),v(g,new Y(.32,.08,.34),o,0,-.58,.04),e.add(g),_<0?t.legL=g:t.legR=g}const u=new Ce;u.position.set(0,1.5,0),v(u,new Y(.98,.9,.6),r,0,0,0),v(u,new Y(.68,.52,.14),o,0,.1,.31),v(u,new Y(.32,.1,.06),ie("#ffe27a",1.2),0,.2,.39),v(u,new Y(1.04,.14,.66),Z("#17245b"),0,-.42,0),v(u,new Y(.2,.18,.1),f,0,-.42,.33),e.add(u),t.body=u;const d=new Ce;d.position.set(0,1.94,-.31),v(d,new Y(1,1.3,.07),l,0,-.62,-.12,.14),v(d,new Y(1.02,.12,.08),Z("#ff86c8",{roughness:.6}),0,-1.25,-.21,.14),v(d,new Y(.22,.9,.04),Z("#b82a86"),-.3,-.6,-.17,.14),v(d,new Y(.22,.9,.04),Z("#b82a86"),.3,-.6,-.17,.14),e.add(d),t.cape=d;for(const _ of[-1,1]){const g=new Ce;g.position.set(_*.64,1.88,0),g.rotation.z=_*.09,v(g,new ge(.27,10,8),r,0,0,0,0,0,0,1,.9,1),v(g,new Y(.26,.72,.3),r,0,-.37,0),v(g,new Y(.28,.16,.34),o,0,-.6,0),v(g,new ge(.19,10,8),i,0,-.8,.02),e.add(g),_<0?t.armL=g:t.armR=g}const h=new Ce;h.position.set(0,2.62,0),v(h,new ge(.54,18,14),i,0,0,0,0,0,0,.98,.98,.94),v(h,new ge(.58,16,12,0,Math.PI*2,0,Math.PI*.62),s,0,.1,-.04,.08,0,0,1.02,.98,1),v(h,new ge(.5,14,10),s,0,-.08,-.26,0,0,0,1.08,.93,.72),v(h,new Y(.82,.24,.2),s,-.04,.34,.38,-.28,0,-.18),v(h,new Y(.32,.4,.2),s,-.4,.14,.32,-.1,.15,.2),v(h,new Y(.3,.36,.2),s,.42,.16,.3,-.1,-.15,-.22),v(h,new Y(.2,.2,.22),s,.16,.3,.48,-.2,0,.35);for(const _ of[-1,1])v(h,new ge(.085,10,8),Z("#0d1230"),_*.2,0,.475,0,0,0,.8,1.35,.45),v(h,new ge(.03,8,6),Mi("#ffffff"),_*.2-.025,.045,.515),v(h,new Yt(.085,10),Mi("#ff7cb7",{transparent:!0,opacity:.55}),_*.34,-.16,.44,0,_*.35,0,1,.55,1);v(h,new Y(.11,.03,.03),Z("#1d3d85"),0,-.23,.5),v(h,new Ye(.4,.13,8,18),l,0,-.5,0,Math.PI/2),e.add(h),t.head=h;const p=new Ce;return p.position.set(.02,-.82,.08),v(p,new be(.06,.06,.46,8),Z("#30235c"),0,0,0),v(p,new ge(.09,8,6),f,0,-.28,0),v(p,new Y(.54,.12,.2),f,0,.26,0),v(p,new Y(.15,1.62,.28),ie("#dff5ff",.45,{metalness:.55,roughness:.22}),0,1.12,0),v(p,new Y(.035,1.55,.3),ie("#ff7cc9",1.5),0,1.12,0),v(p,new Ke(.105,.3,4),ie("#dff5ff",.45,{metalness:.55,roughness:.22}),0,2.07,0,0,Math.PI/4,0),t.armR.add(p),t.weapon=p,t.armR.rotation.x=-.12,ki(n.group),n.height=3.5,n.id="kris",n}function z1(){const n=cl(),e=n.visual;e.scale.setScalar(1.1);const t=n.parts,i=Z("#a354d8",{roughness:.6}),s=Z("#be76ec",{roughness:.55}),r=Z("#33174f",{roughness:.78}),o=Z("#a13a91",{roughness:.7}),a=Z("#291947",{roughness:.55}),c=Z("#47306f",{roughness:.5}),l=Z("#1d152f"),f=Z("#100d20",{roughness:.45}),u=Z("#ffd24a",{metalness:.55,roughness:.35});for(const S of[-1,1]){const y=new Ce;y.position.set(S*.3,1.14,0),v(y,new Y(.4,.82,.44),l,0,-.38,0),v(y,new Y(.46,.3,.66),f,0,-.86,.1),v(y,new Y(.48,.1,.22),u,0,-.74,.36),v(y,new Y(.36,.08,.42),Z("#7a3cc0"),0,-.56,.03),e.add(y),S<0?t.legL=y:t.legR=y}const d=new Ce;d.position.set(0,1.68,0),v(d,new Y(1.08,.98,.64),a,0,0,0),v(d,new Y(.5,.56,.09),Z("#f06d72",{roughness:.6}),0,.12,.32),v(d,new Y(1.12,.15,.7),f,0,-.45,0),v(d,new Y(.24,.2,.12),u,0,-.45,.37);for(const S of[-1,1]){for(let y=0;y<2;y++)v(d,new ge(.055,8,6),u,S*.36,.14-y*.26,.34);v(d,new Y(.16,.66,.07),c,S*.42,.1,.34,0,0,S*.16)}for(const S of[-1,1]){const y=v(d,new Ke(.25,.42,4),Z("#3d256b",{metalness:.3}),S*.67,.5,0,0,0,-S*.55);y.rotation.y=Math.PI/4}e.add(d),t.body=d;for(const S of[-1,1]){const y=new Ce;y.position.set(S*.72,2.04,0),y.rotation.z=S*.12,v(y,new ge(.3,10,8),a,0,0,0),v(y,new Y(.31,.82,.34),a,0,-.42,0),v(y,new Y(.34,.14,.38),u,0,-.76,0),v(y,new Y(.31,.16,.36),c,0,-.58,0),v(y,new ge(.22,10,8),i,0,-.9,.02,0,0,0,.95,1.1,1),e.add(y),S<0?t.armL=y:t.armR=y}const h=new Ce;h.position.set(0,2.9,0),v(h,new ge(.57,18,14),i,0,0,0,0,0,0,1,.98,.97),v(h,new ge(.4,14,10),s,0,-.2,.42,0,0,0,1.12,.74,.9),v(h,new ge(.035,6,5),Z("#57258c"),-.11,-.15,.78),v(h,new ge(.035,6,5),Z("#57258c"),.11,-.15,.78),v(h,new Ke(.055,.16,4),Z("#fff8ee",{roughness:.4}),-.3,-.33,.6,.1,0,.1),v(h,new Ke(.055,.16,4),Z("#fff8ee",{roughness:.4}),.3,-.33,.6,.1,0,-.1);for(const S of[-1,1])v(h,new ge(.115,10,8),Z("#ffe45e"),S*.25,.08,.46,0,S*.25,0,.72,1.12,.42),v(h,new ge(.04,8,6),Z("#1a0b2e"),S*.25,.08,.53,0,0,0,.55,1.5,.4),v(h,new Y(.3,.065,.1),r,S*.26,.26,.45,0,0,-S*.28);v(h,new ge(.63,14,10),r,0,.18,-.08,.1,0,0,1.04,.9,1.02),v(h,new Y(.86,.3,.24),r,-.05,.48,.3,-.32,0,-.22),v(h,new Y(.34,.44,.24),r,-.46,.25,.28,-.15,.2,.24),v(h,new Y(.3,.44,.24),r,.5,.28,.22,-.15,-.2,-.3),v(h,new Ke(.18,.42,5),r,-.3,.72,.02,0,0,.42),v(h,new Ke(.18,.42,5),r,.28,.72,.04,0,0,-.35);const p=new Ce;p.position.set(0,.35,-.5),v(p,new ge(.4,10,8),r,0,-.1,-.12,.25,0,0,1,1.3,.76),v(p,new ge(.38,10,8),r,0,-.66,-.28,.32,0,0,.95,1.45,.74),v(p,new ge(.34,10,8),r,.06,-1.25,-.38,.2,0,.1,.86,1.45,.7),v(p,new ge(.2,8,6),r,.1,-1.75,-.4,.08,0,.15,.75,1.3,.6),v(p,new Y(.16,1.4,.14),o,.22,-.8,-.48,.28,0,.06),h.add(p),t.pony=p,e.add(h),t.head=h;const _=new Ce;_.position.set(.02,-.92,.06),v(_,new be(.075,.085,2.25,8),Z("#3d2a63",{roughness:.5}),0,.68,0),v(_,new be(.11,.11,.22,8),u,0,1.15,0),v(_,new be(.105,.105,.14,8),u,0,.05,0);const g=new Fn;g.moveTo(0,.34),g.quadraticCurveTo(.85,.66,1.05,.18),g.quadraticCurveTo(1.2,0,1.05,-.18),g.quadraticCurveTo(.85,-.66,0,-.34),g.lineTo(.16,0),g.closePath();const m=new Ks(g,{depth:.17,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2});return m.translate(.18,1.86,-.085),v(_,m,ie("#d7dcf6",.18,{metalness:.6,roughness:.28})),v(_,new Y(.07,1.2,.2),ie("#ff5fb4",1.5),1.2,1.86,0),v(_,new Ke(.1,.3,5),u,0,1.95,0,0,0,0),t.armR.add(_),t.weapon=_,t.armR.rotation.x=-.1,ki(n.group),n.height=4.05,n.id="susie",n}function B1(){const n=cl(),e=n.visual;e.scale.setScalar(.98);const t=n.parts,i=Z("#221c38",{roughness:.8}),s=Z("#342c54",{roughness:.78}),r=Z("#2e9e67",{roughness:.68}),o=Z("#1d7a50",{roughness:.7}),a=Z("#ff78b5",{roughness:.6}),c=Z("#ffa4cf",{roughness:.55}),l=Z("#ffd767",{metalness:.45,roughness:.38}),f=Z("#0e0b1a");for(const y of[-1,1]){const x=new Ce;x.position.set(y*.32,.22,0),v(x,new ge(.27,10,8),i,0,0,.08,0,0,0,.95,.7,1.3),e.add(x),y<0?t.legL=x:t.legR=x}const u=new Ce;u.position.set(0,0,0),v(u,new be(.4,.92,1.8,18,1,!1),r,0,1.02,0),v(u,new be(.95,.98,.18,18),o,0,.18,0),v(u,new Ye(.815,.055,6,20),l,0,.36,0,Math.PI/2);const d=Ft("heart",.24,.14);v(u,d,ie("#ff6fb2",1),0,1.42,.59,-.1,0,0,1,1,1),v(u,new be(.42,.45,.14,16),Z("#11182f"),0,1.93,0),e.add(u),t.body=u;for(const y of[-1,1]){const x=new Ce;x.position.set(y*.52,1.68,.05),x.rotation.z=y*.26,v(x,new be(.2,.3,.9,10),r,0,-.4,0),v(x,new be(.31,.31,.12,10),l,0,-.83,0),v(x,new ge(.19,10,8),i,0,-.95,.02,0,0,0,.95,.9,1.08),e.add(x),y<0?t.armL=x:t.armR=x}v(e,new Ye(.43,.18,10,20),a,0,2.02,.02,Math.PI/2);const h=v(e,new Y(.3,.9,.12),a,-.44,1.55,-.34,.22,0,.2);t.scarfTail=h,v(e,new Y(.3,.12,.14),c,-.44,1.08,-.45,.22,0,.2);const p=new Ce;p.position.set(0,2.58,0),v(p,new ge(.54,18,14),i,0,0,0,0,0,0,1.03,.94,.96);for(const y of[-1,1])v(p,new Ke(.19,.46,5),i,y*.52,-.14,.02,0,0,y*-1.2),v(p,new Ke(.16,.38,5),s,y*.5,.12,.02,0,0,y*-1.05),v(p,new Ke(.18,.5,5),i,y*.42,.38,-.1,-.15,0,y*-.55),v(p,new Ke(.1,.32,5),c,y*.43,.4,-.02,-.15,0,y*-.55);v(p,new ge(.24,12,9),s,0,-.14,.42,0,0,0,1.05,.74,.85),v(p,new ge(.075,8,6),f,0,-.08,.62,0,0,0,1.15,.8,.7);for(const y of[-1,1])v(p,new ge(.115,10,8),Z("#f9fbff"),y*.22,.06,.445,0,y*.22,0,.75,1.15,.4),v(p,new ge(.05,8,6),Z("#172a2a"),y*.22,.04,.5,0,0,0,.65,1.25,.4),v(p,new ge(.02,6,5),Mi("#ffffff"),y*.205,.085,.535),v(p,new Ye(.135,.018,6,16),l,y*.22,.06,.5),v(p,new Yt(.07,10),Mi("#ff86bd",{transparent:!0,opacity:.55}),y*.36,-.13,.41,0,y*.4,0,1,.5,1);for(const y of[-1,1]){const x=new Ce;x.position.set(y*.26,.42,.04),x.rotation.z=y*-.34,v(x,new be(.035,.115,.34,8),a,0,.14,0),v(x,new be(.025,.06,.28,8),c,y*.03,.4,.02,0,0,y*-.25),p.add(x)}v(p,new Ke(.13,.34,5),i,0,.58,-.02,0,0,.18),e.add(p),t.head=p;const _=new Ce;_.position.set(0,-1.12,.18);const g=ie("#ffe27a",2);v(_,new ge(.19,14,10),g);const m=v(_,ii(.3,.13,.1),ie("#fff3b0",2.2),0,0,.04);m.rotation.z=.2;const S=at("#ffd76a",1.6,.8);return _.add(S),v(_,new Ye(.36,.025,6,24),ie("#ff9fd4",1.5),0,0,0,1.1,.2,0),t.weapon=_,t.orb=g,t.armL.add(_),t.armL.rotation.x=-.45,t.armL.rotation.z=-.15,ki(n.group),n.group.traverse(y=>{y.isSprite&&(y.castShadow=!1)}),n.height=3.45,n.id="ralsei",n}function ll(n,e,t={}){const i=n.parts;if(!i)return;const s=t.speed||0,r=Math.min(1,s/5.5),o=t.grounded!==!1,a=e*(8+r*5),c=Math.sin(a)*.72*r,l=Math.sin(e*2.2+(n.id==="susie"?1.4:0));n.visual.position.y=o?Math.abs(Math.sin(a))*.07*r+l*.015:0,n.visual.rotation.x=r*.09+(o?0:.06),n.visual.rotation.z=Math.sin(a)*.035*r,i.legL&&(i.legL.rotation.x=o?c:-.5),i.legR&&(i.legR.rotation.x=o?-c:.35);const f=-.12*l,u=-.12*l;let d=f-c*.75,h=u+c*.75,p=n.id==="ralsei"?-.2:-.09,_=.09,g=Math.sin(a)*.09*r;if(o||(d=-1.15,h=-.95,p=-.45,_=.45,g=0),i.orb&&(i.orb.emissiveIntensity=1.4+Math.sin(e*5)*.45,i.weapon&&(i.weapon.rotation.y=e*1.4,i.weapon.rotation.z=Math.sin(e*2.6)*.25,i.weapon.children.forEach(m=>{m.isMesh&&m.geometry.type==="TorusGeometry"&&(m.rotation.z=e*.9)})),i.scarfTail&&(i.scarfTail.rotation.x=.22+Math.sin(e*2.8)*.12+r*.3)),i.cape&&(i.cape.rotation.x=.08+Math.sin(e*2.6)*.05+r*.34),i.pony&&(i.pony.rotation.x=.06+Math.sin(e*2.4)*.06+r*.22),i.head&&(i.head.rotation.y=Math.sin(e*.9+1)*.07,i.head.rotation.x=l*.02),t.attack!==null&&t.attack!==void 0){const m=yd.clamp(t.attack,0,1),S=1-Math.pow(1-m,2.2);n.id==="ralsei"?(d=-1.35-Math.sin(m*Math.PI)*.55,p=-.05,g=-.2+m*.4):(h=-2.65+S*3.25,_=.25-S*.45,g=-.45+S*.95,n.id==="susie"&&t.attack>.86&&(h+=.25))}if(t.cheer){const m=Math.sin(e*9);d=-2.75+m*.18,h=-2.75-m*.18,p=-.35,_=.35}i.armL.rotation.x=d,i.armR.rotation.x=h,i.armL.rotation.z=p,i.armR.rotation.z=_,i.body&&(i.body.rotation.y=g*.45),i.head&&(i.head.rotation.y+=g*.4)}function k1(){const n=new Ce,e=new Ce;n.add(e),e.scale.setScalar(1.02);const t=Z("#2f83ee",{roughness:.55}),i=Z("#6ec0ff",{roughness:.5}),s=Z("#1a2c7a",{roughness:.62}),r=Z("#fff8ff",{roughness:.45}),o=Z("#111433"),a=Z("#ffd55c",{metalness:.4,roughness:.35});for(const l of[-1,1])v(e,new be(.22,.25,.36,8),o,l*.3,.18,.05),v(e,new ge(.24,10,8),t,l*.3,.34,.08,0,0,0,1,.8,1.25);v(e,new ge(.76,18,14),t,0,1.08,0,0,0,0,1.06,.94,.86),v(e,new ge(.47,14,10),i,0,1.02,.38,0,0,0,1,1.05,.62),v(e,Ft("spade",.3,.1),r,0,1.08,.72);for(const l of[-1,1])v(e,new Y(.14,.09,.06),a,l*.24,.66,.61),v(e,new ge(.24,10,8),t,l*.84,1.16,.1,0,0,l*-.5,1,.9,1.2),v(e,new ge(.19,8,6),r,l*1.02,1.02,.26);v(e,Ft("spade",.92,.28),s,0,2.16,-.25,-.06,0,0),v(e,Ft("spade",.28,.08),i,0,2.5,0),v(e,new ge(.67,18,14),i,0,2.08,.08,0,0,0,1,.95,.9);for(const l of[-1,1])v(e,new ge(.14,10,8),r,l*.24,2.18,.62,0,0,0,.82,1.15,.45),v(e,new ge(.06,8,6),o,l*.22,2.16,.7,0,0,0,.85,1.15,.45),v(e,new ge(.022,6,5),Mi("#ffffff"),l*.22-.02,2.2,.735),v(e,new Yt(.09,10),Mi("#ff7aa8",{transparent:!0,opacity:.55}),l*.42,1.98,.53,0,l*.55,0,1,.5,1);v(e,new Y(.58,.12,.08),r,0,1.86,.68,.06);for(const l of[-.17,0,.17])v(e,new Y(.025,.13,.09),o,l,1.86,.69,.06);const c=new Ce;return c.position.set(1.1,.78,.4),c.rotation.z=-.25,v(c,new be(.045,.045,1.2,6),r,0,.3,0),v(c,Ft("spade",.22,.08),r,0,1,0),e.add(c),ki(n),{group:n,visual:e,name:"Lancer",kind:"lancer",height:3.2,parts:{}}}function H1(){const n=new Ce,e=new Ce;n.add(e),e.scale.setScalar(1.06);const t=Z("#77aaff",{roughness:.55}),i=Z("#1c3390",{roughness:.5}),s=Z("#3558c9",{roughness:.45}),r=Z("#ffd866",{metalness:.5,roughness:.35}),o=Z("#ece6ff",{roughness:.5}),a=Z("#191638"),c=Z("#fff7ff");for(const f of[-1,1])v(e,new Y(.28,1.15,.32),a,f*.24,.58,0),v(e,new Y(.32,.2,.56),Z("#22194d"),f*.24,.1,.1),v(e,new Y(.3,.07,.35),r,f*.24,1.08,0);v(e,new Y(.92,1.15,.5),i,0,1.62,0,0,0,0,.9,1,1),v(e,new Y(.34,.92,.06),s,.22,1.68,.27,0,0,-.08),v(e,Ft("diamond",.14,.07),r,-.2,1.9,.28);for(const f of[1.6,1.38])v(e,new ge(.055,8,6),r,-.21,f,.29);v(e,new be(.4,.3,.32,10,1,!0),i,0,2.25,0,0,0,0,1,1,.9),v(e,new Ye(.37,.06,6,16),r,0,2.38,0,Math.PI/2);for(const f of[-1,1]){const u=new Ce;if(u.position.set(f*.53,2.05,0),u.rotation.z=f*.12,v(u,new ge(.24,10,8),s,0,0,0,0,0,0,1.15,.8,1),v(u,new Y(.25,.9,.28),i,0,-.45,0),v(u,new Y(.26,.13,.3),r,0,-.82,0),v(u,new ge(.17,10,8),t,0,-.95,.02),e.add(u),f>0){const d=v(u,new Y(.5,.5,.5),ie("#ff6fba",.6,{roughness:.3}),0,-1.25,.25,.5,.6,0);d.userData.puzzle=!0}}const l=new Ce;l.position.set(0,2.84,0),v(l,new ge(.46,16,12),t,0,0,0,0,0,0,.94,1.08,.92),v(l,new ge(.5,14,10),o,0,.26,-.12,.02,0,0,1.02,.84,1.04),v(l,new Ke(.3,1.15,8),o,0,.05,-.58,1.75,0,0),v(l,new Ke(.2,.7,6),o,-.3,.3,-.4,1.2,0,.5),v(l,new Ke(.2,.7,6),o,.3,.3,-.4,1.2,0,-.5),v(l,new Ke(.14,.62,5),o,.4,-.02,.2,3,0,-.2);for(const f of[-1,1])v(l,new ge(.1,10,8),c,f*.18,.03,.4,0,f*.2,0,.9,.76,.45),v(l,new ge(.045,8,6),Z("#202b68"),f*.17,.03,.45,0,0,0,.9,.8,.45),v(l,new Y(.28,.055,.08),o,f*.19,.2,.41,0,0,-f*.22);return v(l,new Y(.24,.05,.05),Z("#2a316c"),0,-.23,.4,0,0,-.18),e.add(l),ki(n),{group:n,visual:e,name:"Rouxls Kaard",kind:"rouxls",height:3.8,parts:{head:l}}}function G1(){const n=new Ce,e=new Ce;n.add(e),e.scale.setScalar(1.05);const t=ie("#ff5e97",.32,{roughness:.42}),i=Z("#ff9bc4",{roughness:.5}),s=Z("#fff8ff"),r=Z("#2a0d35"),o=Z("#ffd760",{metalness:.5,roughness:.35}),a=new Ce;a.position.set(0,1.75,0),v(a,Ft("heart",.78,.42),t,0,0,0,-.08,0,0);for(const c of[-1,1])v(a,new ge(.11,10,8),s,c*.22,.14,.3,0,0,0,.85,1.15,.45),v(a,new ge(.05,8,6),r,c*.21,.13,.35,0,0,0,.85,1.2,.4),v(a,new Yt(.075,10),Mi("#ffd0e2",{transparent:!0,opacity:.7}),c*.36,-.02,.3,0,c*.35,0,1,.55,1);v(a,new Ye(.11,.025,6,12,Math.PI),r,0,-.02,.33,0,0,Math.PI),v(a,new Ke(.19,.36,4),o,-.22,.72,.12,0,0,Math.PI/2+.25),v(a,new Ke(.19,.36,4),o,.22,.72,.12,0,0,-Math.PI/2-.25),v(a,new ge(.11,8,6),s,0,.7,.14);for(const c of[-1,1])v(a,new ge(.16,8,6),i,c*.86,-.05,.05,0,0,0,.8,1.2,.8);return v(e,new Ke(.2,1,6),i,-.26,.62,-.08,Math.PI+.3,0,.25),v(e,new Ke(.2,.85,6),i,.27,.7,-.08,Math.PI-.2,0,-.25),e.add(a),ki(n),{group:n,visual:e,name:"Hathy",kind:"hathy",height:2.9,parts:{body:a}}}const kc={spade:{name:"Spade Scout",hp:64,speed:2.7,damage:9,color:"#ff62c8",suit:"spade",barHeight:3.35,radius:.9},diamond:{name:"Diamond Drifter",hp:78,speed:3.2,damage:10,color:"#55e8ff",suit:"diamond",barHeight:3.5,radius:.9},heart:{name:"Heart Hopper",hp:76,speed:2.8,damage:11,color:"#ff5f85",suit:"heart",barHeight:3.15,radius:.95},club:{name:"Club Crusher",hp:112,speed:2.1,damage:15,color:"#9cff68",suit:"club",barHeight:3.8,radius:1.2},knight:{name:"Shadow Knight",hp:280,speed:2.6,damage:18,color:"#ff66d4",suit:"spade",barHeight:5.7,radius:1.5,boss:!0}};function cr(n,e=1.25){const t=new Ce,i=v(t,new Ye(e,.055,6,32),ie(n,1.7),0,0,0,Math.PI/2),s=v(t,new Ye(e*.72,.035,6,24),ie(n,1.4),0,.12,0,Math.PI/2),r=at(n,e*4.5,.26);return t.add(r),t.userData.ring=i,t.userData.ring2=s,t}function V1(n){const e=kc[n]||kc.spade,t=new Ce,i=new Ce;t.add(i);const s={},r=Z("#1b1238",{roughness:.78,emissive:"#2a105c",emissiveIntensity:.55}),o=Z("#2a1a57",{roughness:.7,emissive:"#3c1480",emissiveIntensity:.45}),a=ie(e.color,1.9),c=ie(e.color,.8),l=Mi("#ffffff");if(n==="diamond"){v(i,Ft("diamond",.95,.55),r,0,1.85,0,0,0,.08),v(i,Ft("diamond",.52,.3),a,0,1.85,.3),v(i,Ft("diamond",.22,.2),Z("#eaffff",{emissive:"#b9fbff",emissiveIntensity:.8}),0,1.85,.48);for(const u of[-1,1]){v(i,new ge(.11,8,6),l,u*.36,2.02,.35,0,0,0,.8,1.3,.4),v(i,new Ke(.16,.64,4),o,u*.86,1.5,0,0,0,u*-.8);const d=v(i,new xn(.23,0),c,u*1.35,2.2,.1);d.userData.orbit={side:u,speed:1.5+u*.2,radius:1.35,y:2.15}}v(i,new Ke(.55,1.3,6),o,0,.45,0,0,0,.1).scale.set(1,1,.6);const f=cr(e.color,1.35);f.position.y=1.5,i.add(f),s.aura=f,s.body=i,s.height=3.2}else if(n==="heart"){v(i,Ft("heart",.95,.62),r,0,1.85,0,0,0,0),v(i,Ft("heart",.5,.3),a,0,1.86,.34);for(const u of[-1,1])v(i,new ge(.1,8,6),l,u*.34,2.12,.38,0,0,0,.75,1.35,.4),v(i,new Ke(.42,.95,4),o,u*.86,2.1,-.12,0,0,u*1,1,1,.45);v(i,new Ke(.42,1.15,6),o,0,.55,0,0,0,.05).scale.set(1,1,.6);for(const u of[-.3,0,.3])v(i,new Ke(.11,.34,4),c,u,2.86-Math.abs(u)*.35,0);const f=cr(e.color,1.25);f.position.y=1.55,i.add(f),s.aura=f,s.height=3}else if(n==="club"){v(i,new ge(1.08,14,10),r,0,1.7,0,0,0,0,1,.92,.95);for(const u of[-1,1])v(i,new Ke(.42,1,5),o,u*.95,2.32,0,0,0,u*-.7),v(i,new ge(.34,8,6),o,u*1,1.35,.1);v(i,Ft("club",.62,.36),a,0,1.78,.88);for(const u of[-1,1])v(i,new ge(.13,8,6),l,u*.36,2.2,.85,0,0,0,.8,1.25,.4);v(i,new Ke(.72,1.25,7),o,0,.4,0).scale.set(1,1,.6);for(let u=0;u<3;u++)v(i,new Ke(.16,.55,4),c,-.5+u*.5,2.88-Math.abs(u-1)*.12,0);const f=cr(e.color,1.6);f.position.y=1.5,i.add(f),s.aura=f,s.height=3.8}else if(n==="knight")W1(i,s,e),s.height=5.6;else{v(i,new ge(.86,14,10),r,0,1.55,0,0,0,0,1,.96,.9),v(i,Ft("spade",.98,.36),o,0,1.68,-.42,.06,0,0),v(i,Ft("spade",.46,.26),a,0,1.52,.76);for(const u of[-1,1])v(i,new ge(.12,8,6),l,u*.34,1.86,.68,0,0,0,.8,1.25,.45),v(i,new ge(.05,8,6),Z("#1b1238"),u*.34,1.85,.75,0,0,0,.8,1.3,.4),v(i,new Ke(.24,.7,4),o,u*.82,1.25,0,0,0,u*-.95);v(i,new Ke(.55,1.35,6),o,0,.35,0,0,0,.08).scale.set(1,1,.65);const f=cr(e.color,1.25);f.position.y=1.5,i.add(f),s.aura=f,s.height=3.25}return ki(t),s.visual=i,s.neon=a,{group:t,visual:i,parts:s,type:n,def:e}}function W1(n,e,t){const i=Z("#1d153f",{roughness:.5,metalness:.35,emissive:"#33116e",emissiveIntensity:.35}),s=Z("#33246f",{roughness:.45,metalness:.4}),r=ie(t.color,2),o=ie("#59e8ff",1.5),a=Z("#0e0b22");for(const p of[-1,1])v(n,new Y(.72,1.55,.82),i,p*.5,.95,0),v(n,new Y(.82,.4,1.18),a,p*.5,.22,.16),v(n,new Y(.8,.16,.1),o,p*.5,.42,.62),v(n,new ge(.55,10,8),s,p*.5,1.62,.48,0,0,0,1,.7,.9);v(n,new Y(1.7,.42,.9),a,0,2,0),v(n,Ft("spade",.24,.1),r,0,2,.48),v(n,new Y(2,1.75,1.16),i,0,3,0),v(n,new Y(1.3,.95,.14),s,0,3.12,.6),v(n,Ft("spade",.44,.18),r,0,3.14,.69),v(n,new Y(2.08,.16,1.22),o,0,2.22,0);for(const p of[-1,1])v(n,new ge(.68,10,8),s,p*1.26,3.8,0,0,0,0,1.06,.78,1.05),v(n,new Ke(.36,1.2,5),o,p*1.5,4.35,0,0,0,p*-.6),v(n,new Ke(.24,.85,5),i,p*1.08,4.25,0,0,0,p*-.25);const c=new Ce;c.position.set(-1.36,3.65,0),c.rotation.z=-.14,v(c,new Y(.5,1.2,.58),i,0,-.62,0),v(c,new Y(.54,.22,.62),o,0,-1.12,0),v(c,new ge(.33,8,6),a,0,-1.4,.04),n.add(c),e.armL=c;const l=new Ce;l.position.set(1.36,3.65,0),l.rotation.z=.16,l.rotation.x=-.25,v(l,new Y(.5,1.2,.58),i,0,-.62,0),v(l,new Y(.54,.22,.62),o,0,-1.12,0),v(l,new ge(.33,8,6),a,0,-1.4,.04);const f=new Ce;f.position.set(0,-1.4,.1),v(f,new be(.09,.09,.9,8),a,0,-.1,0),v(f,new Y(.95,.2,.28),r,0,.34,0),v(f,new Y(.34,2.85,.2),s,0,1.86,0),v(f,new Y(.1,2.7,.24),r,0,1.86,0),v(f,new Y(.58,.26,.26),s,0,1.45,0),v(f,new Ke(.24,.7,4),s,0,3.6,0,0,Math.PI/4,0),l.add(f),e.armR=l,e.weapon=f;const u=new Ce;u.position.set(0,4.46,.05),v(u,new ge(.74,14,10),i,0,0,0,0,0,0,1,1.05,1),v(u,new Y(1.16,.42,.42),s,0,-.08,.5),v(u,new Y(.88,.15,.1),r,0,-.03,.73);for(const p of[-1,1])v(u,new ge(.09,8,6),Mi("#ffffff"),p*.27,-.02,.77,0,0,0,1.1,.7,.4),v(u,new Ke(.2,.7,5),s,p*.72,.35,0,0,0,p*-.6);v(u,Ft("spade",.82,.32),r,0,.72,0,-.08,0,0),v(u,Ft("spade",.36,.2),Z("#2a155e",{emissive:"#1b0d43"}),0,.64,.2,-.08,0,0),n.add(u),e.head=u;const d=new Ce;d.position.set(0,3.9,-.62),v(d,new Y(2.15,2.9,.1),Z("#31145f",{roughness:.8,side:gt}),0,-1.4,-.5,.22),v(d,new Y(2.2,.2,.12),r,0,-2.86,-.82,.22),n.add(d),e.cape=d;const h=cr(t.color,2.1);h.position.y=2.6,n.add(h),e.aura=h}function X1(n=!1){const e=new Ce,t=new Ce;e.add(t);const i=n?"#5fe9ff":"#ff7ac6",s=n?"#ffe36a":"#ffd568",r=v(t,new ge(.34,12,10),ie(i,1,{roughness:.25}),0,0,0,0,0,0,1.15,.95,.95),o=Z(s,{roughness:.45,emissive:s,emissiveIntensity:.25});v(t,new be(.27,.03,.42,8),o,-.5,0,0,0,0,Math.PI/2),v(t,new be(.27,.03,.42,8),o,.5,0,0,0,0,-Math.PI/2),v(t,new Ye(.36,.045,6,20),ie("#fff2b0",1.6),0,0,0,0,Math.PI/2,0);const a=v(t,new Ye(.68,.025,6,28),ie(s,1.5),0,0,0,Math.PI/2,0,0),c=at(i,2.9,.6);return t.add(c),t.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),e.userData={core:r,halo:a,glow:c,baseY:0},e}function Qo(n,e="#ff5fa2",t=0){const i=new Ce,s=new Ce;i.add(s),new je(e);const r=Z("#24164f",{roughness:.6}),o=ie(e,n==="crystal"?1.35:.9,{roughness:.4});if(n==="star"){v(s,new be(.62,.82,.32,8),r,0,.16,0),v(s,new be(.5,.62,.12,8),Z("#3a2a86"),0,.36,0);const a=v(s,ii(.78,.36,.32),o,0,1.32,0);v(s,ii(.38,.18,.25),ie("#fff6c7",2),0,1.32,.1);const c=at(e,3.4,.45);c.position.y=1.32,s.add(c),i.userData={type:n,spin:a,baseY:0,glow:c}}else if(n==="tree"){v(s,new be(.22,.36,2.2,8),Z("#53316f"),0,1.1,0),v(s,new be(.3,.34,.32,8),Z("#ffd76a",{emissive:"#ffd76a",emissiveIntensity:.3}),0,.16,0);const a=Z(e,{roughness:.75,emissive:e,emissiveIntensity:.18}),c=Z(new je(e).lerp(new je("#ffffff"),.35),{roughness:.8});v(s,new Nn(.95,1),a,0,2.75,0),v(s,new Nn(.62,1),c,.58,3.12,.16),v(s,new Nn(.55,1),a,-.6,2.98,-.1),v(s,new Nn(.46,1),c,.12,2.68,.62);for(let l=0;l<5;l++){const f=l*1.3;v(s,new ge(.1,8,6),ie("#fff2a8",1.8),Math.cos(f)*.65,2.6+Math.sin(f*2.2)*.45,Math.sin(f)*.62)}}else if(n==="card"){v(s,new be(.62,.72,.2,8),r,0,.1,0),v(s,new be(.12,.15,.58,8),Z("#4c2e9e"),0,.5,0),v(s,new ge(.17,8,6),ie("#ffe079",1.2),0,.82,0);const c=["spade","heart","diamond","club"][t%4],l=Er(c,"#fff5fc"),f=Er(c,"#ffd9f1"),u=Z(e,{roughness:.4,metalness:.3,emissive:e,emissiveIntensity:.25}),d=new Zt({map:l,roughness:.45,emissive:"#ffffff",emissiveMap:l,emissiveIntensity:.22}),h=new Zt({map:f,roughness:.45,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:.22}),p=new Ce;p.position.y=2.25,v(p,new Y(1.08,1.52,.1),u),v(p,new Dt(.96,1.38),d,0,0,.056),v(p,new Dt(.96,1.38),h,0,0,-.056,0,Math.PI,0),s.add(p);const _=at(e,2.6,.3);_.position.y=2.25,s.add(_),i.userData={type:n,spin:p,baseY:0,glow:_}}else if(n==="crystal"){v(s,new Nn(.62,0),Z("#261850"),0,.22,0,0,0,0,1.15,.55,1.15);const a=[[0,1.15,0,.46,2.1,.5,.05,.1,0],[.52,.85,.18,.3,1.5,.32,.1,.4,-.35],[-.48,.72,-.12,.28,1.35,.3,-.1,-.3,.35],[.12,.62,.5,.24,1.15,.25,.55,.1,.1],[-.2,.55,-.46,.22,1,.22,-.55,.2,.15]],c=ie(e,1.4,{roughness:.2,metalness:.15}),l=ie(new je(e).lerp(new je("#ffffff"),.4),2,{roughness:.2});a.forEach(([u,d,h,p,_,g,m,S,y],x)=>{v(s,new xn(1,0),x===0?c:o,u,d,h,m,S,y,p,_*.62,g),v(s,new Ke(p*.55,_*.34,4),l,u+Math.sin(y)*.38,d+_*.5,h+Math.sin(m)*.25,m,S+Math.PI/4,y)});const f=at(e,3.2,.5);f.position.y=1.2,s.add(f),i.userData={type:n,glow:f}}else if(n==="boombox"){const a=Z(e,{roughness:.42,metalness:.3,emissive:e,emissiveIntensity:.14});v(s,new Y(1.82,1.08,.76),a,0,.72,0),v(s,new Y(1.88,.24,.82),r,0,.24,0),v(s,new Y(1.36,.72,.08),r,0,.82,.4);for(const l of[-1,1])v(s,new be(.34,.34,.12,18),Z("#15102e",{roughness:.4}),l*.5,.82,.41,Math.PI/2),v(s,new Ye(.34,.045,6,22),o,l*.5,.82,.49),v(s,new be(.15,.2,.08,14),Z("#3a2b78"),l*.5,.82,.48,Math.PI/2);v(s,new Y(.46,.34,.06),o,0,.86,.44);const c=[];for(let l=0;l<3;l++){const f=v(s,new Y(.09,.32,.08),ie("#fff28a",1.8),(l-1)*.14,.86,.48);c.push(f)}v(s,new Ye(.6,.075,8,18,Math.PI),r,0,1.28,0,0,0,0,1,.7,1),v(s,new be(.035,.035,.9,6),Z("#d8d3ff"),.72,1.65,-.1,0,0,-.3),i.userData={type:n,eq:c}}else if(n==="bounce"){v(s,new be(.92,1.04,.32,22),r,0,.16,0),v(s,new Ye(.96,.15,10,30),o,0,.38,0,Math.PI/2);const a=new Zt({color:"#23174f",emissive:e,emissiveIntensity:.75,roughness:.35,side:gt});v(s,new Yt(.9,28),a,0,.36,0,-Math.PI/2);for(let l=0;l<6;l++){const f=l/6*Math.PI*2;v(s,new Y(.09,.04,.34),ie("#fff3a8",1.8),Math.cos(f)*.55,.39,Math.sin(f)*.55,0,-f+Math.PI/2,0)}v(s,ii(.32,.15,.08),o,0,.4,0,-Math.PI/2,0,0);const c=at(e,2.6,.35);c.position.y=.5,s.add(c),i.userData={type:n,glow:c,top:a,bounceRadius:1.15}}return ki(i,!0,!1),i.traverse(a=>{a.isSprite&&(a.castShadow=!1)}),i}const qs=[{id:"star",name:"Star Block",icon:"star",desc:"A glowing wish upon a block."},{id:"tree",name:"Cotton Tree",icon:"tree",desc:"Fluffy, pastel and slightly magical."},{id:"card",name:"Card Keeper",icon:"card",desc:"A floating playing-card totem."},{id:"crystal",name:"Dark Crystal",icon:"crystal",desc:"Crackling crystal cluster."},{id:"boombox",name:"Boombox",icon:"boombox",desc:"Pumps out silent neon beats."},{id:"bounce",name:"Star Bouncer",icon:"bounce",desc:"Launch yourself sky-high!"}],Ar=["#ff5fa2","#49e8ff","#b8ff5c","#ffd34d","#b07cff","#ff8a4c"],rn=Math.PI*2,st=(n,e)=>n+Math.random()*(e-n);function as(n,e,t){const i=n.clone();return i.wrapS=i.wrapT=Hs,i.repeat.set(e,t),i.needsUpdate=!0,i}function qt(n,e,t,i){n.colliders.push({type:"circle",x:e,z:t,r:i})}function zo(n,e,t,i,s){n.colliders.push({type:"box",minX:e,maxX:t,minZ:i,maxZ:s})}function $n(n,e,t,i,s,r=7){const o=new P(...e),a=new P(...t),c=a.clone().sub(o),l=c.length(),f=new ze(new be(i,i,l,r),s);return f.position.copy(o).add(a).multiplyScalar(.5),f.quaternion.setFromUnitVectors(new P(0,1,0),c.normalize()),n.add(f),f}function Fr(n,e=!0,t=!1){return n.traverse(i=>{i.isMesh&&(i.castShadow=e,i.receiveShadow=t)}),n}function xi(n,e,{amp:t=.25,speed:i=1,phase:s=Math.random()*rn,spin:r=0,spinAxis:o="y",baseRot:a=0}={}){n.floaters.push({obj:e,baseY:e.position.y,amp:t,speed:i,phase:s,spin:r,spinAxis:o,baseRot:a,baseX:e.position.x,baseZ:e.position.z})}function q1(n,e,t,i,s,r,o=0,a=0){const c=new ze(new xn(1,0),n);return c.position.set(e,t,i),c.rotation.set(o,0,a),c.scale.set(s,r,s),c}const Y1=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Z1=`
  uniform float uTime;
  uniform float uMood;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uLow;
  varying vec3 vDir;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(uLow, uHorizon, smoothstep(-0.14, 0.015, h));
    col = mix(col, uMid, smoothstep(0.0, 0.28, h));
    col = mix(col, uZenith, smoothstep(0.2, 0.82, h));
    // glowing horizon band
    float band = exp(-abs(h - 0.02) * 12.0);
    col += vec3(1.0, 0.32, 0.62) * band * 0.55;
    col += vec3(0.25, 0.5, 1.0) * exp(-abs(h - 0.12) * 8.0) * 0.18;
    // aurora ribbons
    float ribbon = sin(dir.x * 6.0 + sin(dir.z * 3.0 + uTime * 0.12) * 1.8 + uTime * 0.04);
    float bandV = smoothstep(0.08, 0.34, h) * smoothstep(0.78, 0.3, h);
    float aur = smoothstep(0.62, 1.0, ribbon) * bandV;
    col += vec3(0.18, 0.94, 0.82) * aur * 0.28 * (0.65 + 0.35 * sin(uTime * 0.4 + dir.z * 4.0));
    col += vec3(0.95, 0.35, 0.9) * smoothstep(0.72, 1.0, sin(dir.z * 5.0 - dir.x * 2.2 + uTime * 0.07)) * bandV * 0.12;
    // procedural stars
    vec3 sd = dir * 135.0;
    vec3 cell = floor(sd);
    vec3 f = fract(sd) - 0.5;
    float rnd = hash(cell);
    float star = smoothstep(0.24, 0.0, length(f)) * step(0.984, rnd);
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + rnd * 80.0);
    float starMask = smoothstep(0.02, 0.22, h);
    col += vec3(0.86, 0.92, 1.0) * star * twinkle * starMask * 1.7;
    // charged golden mood
    col = mix(col, vec3(1.0, 0.72, 0.34), uMood * band * 0.55);
    col += vec3(1.0, 0.35, 0.55) * uMood * bandV * 0.14;
    gl_FragColor = vec4(col, 1.0);
  }
`;function K1(n,e){const t={uTime:{value:0},uMood:{value:0},uZenith:{value:new je("#07031f")},uMid:{value:new je("#3a1a92")},uHorizon:{value:new je("#e957a6")},uLow:{value:new je("#150b3b")}},i=new Yn({uniforms:t,vertexShader:Y1,fragmentShader:Z1,side:vn,depthWrite:!1,fog:!1,toneMapped:!1}),s=new ze(new ge(320,40,24),i);s.frustumCulled=!1,s.renderOrder=-10,n.add(s),e.sky=s,e.skyUniforms=t;const r=(A,F,b,M=1)=>{const D=new ze(A,new Mt({color:F,fog:!1,transparent:M<1,opacity:M}));return D.position.set(...b),n.add(D),D},o=r(new Nn(13,4),"#ffe3f6",[-66,67,-185]);o.rotation.z=.3;const a=at("#ff8fd4",74,.55);a.position.copy(o.position),n.add(a);const c=new Mt({color:"#e8b9e2",fog:!1,transparent:!0,opacity:.55});for(const[A,F,b]of[[-4,3,2.8],[4,-2,2.1],[-1,-5,1.6],[5,5,1.2]]){const M=new ze(new Yt(b,16),c);M.position.set(o.position.x+A,o.position.y+F,o.position.z+12.4),n.add(M)}const l=r(new Nn(5.5,3),"#9af3ff",[87,78,-195]);at("#6fe8ff",34,.5).position.copy(l.position),n.add(l);const u=new Ce;u.position.set(48,82,-238);const d=new ze(new Nn(17,3),new Mt({color:"#d47bd8",fog:!1}));u.add(d);const h=new Mt({color:"#ffc67c",fog:!1,transparent:!0,opacity:.8,side:gt}),p=new ze(new zi(23,29,56),h);p.rotation.set(1.25,.1,.42);const _=new ze(new zi(31,32.4,56),h);_.rotation.set(1.25,.1,.42),u.add(p,_);const g=at("#e98bff",78,.3);u.add(g),n.add(u),e.planet=u;const m=new Bt,S=[];for(let A=0;A<170;A++){const F=st(0,Math.PI*2),b=st(.08,.98),M=Math.sqrt(1-b*b);S.push(Math.cos(F)*M*290,b*290,Math.sin(F)*M*290)}m.setAttribute("position",new vt(S,3));const y=new Nr({map:Wu("rgba(255,255,255,1)","rgba(255,220,255,0.7)","rgba(180,140,255,0)"),color:"#fff2ff",size:3.2,transparent:!0,opacity:.85,depthWrite:!1,blending:Ht,fog:!1,sizeAttenuation:!0}),x=new Zo(m,y);x.frustumCulled=!1,n.add(x),e.starPoints=x;const I=I1();e.clouds=[];const E=[[-60,34,-110,46,23,"#b89aff"],[55,30,-125,52,26,"#ff9ad0"],[-20,42,-170,64,32,"#8a76ff"],[95,48,-150,58,29,"#7bd8ff"],[-105,52,-160,62,31,"#ff9ad0"],[8,24,-118,42,21,"#6e5be0"]];for(const[A,F,b,M,D,R]of E){const z=new Ur({map:I,color:R,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),B=new Yo(z);B.position.set(A,F,b),B.scale.set(M,D,1),n.add(B),e.clouds.push({sprite:B,baseX:A,speed:st(.015,.04),phase:st(0,6)})}return j1(n,e),s}function j1(n,e){const t=Z("#2c1c68",{roughness:.85}),i=Z("#3c2990",{roughness:.8}),s=Z("#2c6e8f",{roughness:.8}),r=Z("#d23b98",{roughness:.5,emissive:"#7a125c",emissiveIntensity:.4}),o=ie("#54ecff",1.2),a=ie("#ff69c4",1.2),c=new Ce;c.position.set(-64,34,-104),c.rotation.z=.06;const l=new ze(new be(12,1.4,24,9,3),t);l.position.y=-6;const f=new ze(new be(12.4,11.6,2,9),s);f.position.y=6.4,c.add(l,f);for(let m=0;m<7;m++){const S=q1(m%2?a:o,st(-7,7),10+st(0,2),st(-4,4),st(.7,1.4),st(2.4,5.2),st(-.25,.25),st(-.3,.3));c.add(S)}const u=new ze(new Dt(2.6,16),new Mt({color:"#73f1ff",transparent:!0,opacity:.6,blending:Ht,depthWrite:!1,fog:!1,side:gt}));u.position.set(2,-2,9.2),u.rotation.x=-.25,c.add(u);const d=at("#71e9ff",34,.25);d.position.y=7,c.add(d),n.add(c),c.userData.float=!0,e.floaters.push({obj:c,baseY:34,amp:1.4,speed:.35,phase:.5,spin:.006,spinAxis:"y",baseRot:0,isIsland:!0});const h=new Ce;h.position.set(64,42,-116),h.rotation.z=-.05;const p=new ze(new be(10.5,1.2,22,9,3),i);p.position.y=-6;const _=new ze(new be(10.8,10,1.8,9),s);_.position.y=5.6,h.add(p,_);for(const[m,S,y,x]of[[-3,1,2.3,10],[3,-2,1.8,7.5],[4.8,3,1.5,6]]){const I=new ze(new be(y,y*1.15,x,10),i);I.position.set(m,6.5+x/2,S),h.add(I);const E=new ze(new Ke(y*1.5,y*2.6,10),r);E.position.set(m,6.5+x+y*1.2,S),h.add(E);const A=new ze(new Dt(.8,1.5),new Mt({color:"#ffe68f",fog:!1}));A.position.set(m,6.5+x*.62,S+y+.03),h.add(A)}const g=at("#ff9bd8",28,.22);g.position.y=8,h.add(g),n.add(h),e.floaters.push({obj:h,baseY:42,amp:1.6,speed:.3,phase:2.1,spin:-.004,spinAxis:"y",baseRot:0,isIsland:!0})}function $1(n,e){const t=new L0("#b4ccff","#3b1c64",1.15);n.add(t),e.hemiLight=t;const i=new sf("#ffe6fb",2.35);i.position.set(-26,48,24),i.target.position.set(0,0,-8),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.camera.left=-48,i.shadow.camera.right=48,i.shadow.camera.top=50,i.shadow.camera.bottom=-48,i.shadow.camera.near=1,i.shadow.camera.far=150,i.shadow.bias=-5e-4,i.shadow.normalBias=.04,n.add(i,i.target),e.keyLight=i;const s=new sf("#62dfff",.85);s.position.set(30,26,-38),n.add(s),e.rimLight=s;const r=(o,a,c,l,f,u,d=2)=>{const h=new U0(o,a,c,d);return h.position.set(l,f,u),n.add(h),h};e.fountainLight=r("#57eeff",520,46,0,8,-34,1.7),e.plazaLight=r("#ff6ac9",180,26,0,7,0,2),e.groveLight=r("#79ffd2",170,26,-29,6,1,2),e.carnivalLight=r("#ffd36a",210,28,29,7,2,2),e.arcadeLight=r("#ff5fd2",240,30,0,7,34,2),e.castleLight=r("#b885ff",260,36,0,16,-50,2)}const J1=`
  uniform float uTime;
  varying vec2 vUv;
  varying float vH;
  void main() {
    vUv = uv;
    vH = clamp((position.y + 12.0) / 24.0, 0.0, 1.0);
    vec3 p = position;
    float sway = 0.1 + vH * 0.95;
    p.x += sin(uTime * 1.9 + vH * 8.5) * sway + sin(uTime * 3.2 + vH * 21.0) * sway * 0.32;
    p.z += cos(uTime * 1.6 + vH * 7.5) * sway + cos(uTime * 2.7 + vH * 18.0) * sway * 0.3;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,Q1=`
  uniform float uTime;
  uniform float uEnergy;
  uniform float uFade;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec2 vUv;
  varying float vH;
  void main() {
    float seam = abs(sin(vUv.x * 3.14159265 * 16.0));
    float wave = sin(vUv.x * 6.2831853 * 20.0 + vH * 30.0 - uTime * 3.1 + sin(vH * 11.0 - uTime * 1.5) * 2.6);
    float streak = smoothstep(-0.25, 0.78, wave) * (0.35 + 0.65 * seam);
    float fade = pow(1.0 - vH, 1.32) * smoothstep(0.0, 0.025, vH);
    float alpha = (0.2 + 0.8 * streak) * fade;
    vec3 col = mix(uA, uB, smoothstep(0.0, 0.58, vH));
    col = mix(col, uC, pow(streak, 2.0) * (1.0 - vH * 0.55));
    col += vec3(1.0, 0.82, 0.55) * uEnergy * 0.22;
    gl_FragColor = vec4(col, alpha * 0.94 * uFade);
  }
`,e_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,t_=`
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uBright;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float ang = atan(p.y, p.x);
    float ripples = sin(r * 35.0 - uTime * 3.0) * 0.5 + 0.5;
    float swirl = sin(ang * 8.0 + r * 9.0 - uTime * 1.3 + sin(r * 7.0 + uTime * 0.6) * 2.0) * 0.5 + 0.5;
    float star = pow(ripples * swirl, 2.3);
    vec3 col = mix(uDeep, uMid, smoothstep(0.0, 0.92, r));
    col = mix(col, uBright, star * 0.8);
    // bright rim near the basin wall
    col += vec3(0.55, 0.95, 1.0) * smoothstep(0.84, 0.98, r) * 0.22;
    col += vec3(1.0, 0.8, 0.55) * uEnergy * (0.16 + star * 0.3);
    gl_FragColor = vec4(col, 1.0);
  }
`;function n_(n,e){const t=new Ce;t.position.set(0,0,-35),n.add(t);const i=Z("#2e1f76",{roughness:.62,metalness:.18});Z("#4936a6",{roughness:.55,metalness:.2});const s=Z("#7e6fe6",{roughness:.32,metalness:.28,emissive:"#5b3cff",emissiveIntensity:.38}),r=Z("#ffd36e",{roughness:.3,metalness:.55,emissive:"#ffb13d",emissiveIntensity:.3}),o=Z("#141b50",{roughness:.4,metalness:.2,side:gt}),a=new Zt({map:as(Vu(),3.4,3.4),roughness:.72,metalness:.08,color:"#c9b7ff"}),c=new ze(new Yt(15.6,56),a);c.rotation.x=-Math.PI/2,c.position.set(0,.028,-35),c.receiveShadow=!0,n.add(c);const l=v(n,new Ye(15.45,.12,8,72),ie("#ff7bcf",1.1),0,.05,-35,Math.PI/2);l.material.emissiveIntensity=.9;const f=new ze(new Yt(19,48),new Mt({map:Xs("#42e9ff"),transparent:!0,opacity:.34,blending:Ht,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(0,.045,-2),t.add(f),v(t,new be(9.95,10.55,.34,48),i,0,.17,0),v(t,new Ye(9.55,.12,8,64),ie("#63f1ff",1.3),0,.35,0,Math.PI/2),v(t,new be(8.55,8.95,1.15,56,1,!0),Z("#3b2890",{roughness:.55,metalness:.2,side:gt}),0,.9,0),v(t,new be(8.2,8.45,1.05,56,1,!0),o,0,.9,0),v(t,new Ye(8.76,.1,8,64),r,0,1.08,0,Math.PI/2),v(t,new Ye(8.62,.33,10,72),s,0,1.48,0,Math.PI/2),v(t,new Ye(8.32,.055,6,72),ie("#9af8ff",1.7),0,1.82,0,Math.PI/2),v(t,new Ye(8.95,.08,6,72),ie("#ff7bd0",1.2),0,.38,0,Math.PI/2);const u=["spade","heart","diamond","club"],d=["#64f1ff","#ff77c8","#ffd868","#b999ff"];for(let U=0;U<12;U++){const X=U/12*Math.PI*2+Math.PI/12,ue=8.83,fe=u[U%4],Re=v(t,Ft(fe,.36,.13),ie(d[U%4],1.25),Math.sin(X)*ue,1.16,Math.cos(X)*ue,0,X,0);Re.castShadow=!1}const h={uTime:{value:0},uEnergy:{value:0},uDeep:{value:new je("#0a2a72")},uMid:{value:new je("#1a65c8")},uBright:{value:new je("#a6faff")}},p=new Yn({uniforms:h,vertexShader:e_,fragmentShader:t_,toneMapped:!1}),_=new ze(new Yt(8.28,64),p);_.rotation.x=-Math.PI/2,_.position.y=1.28,t.add(_);const g=new Mt({map:Xs("#7ff6ff"),transparent:!0,opacity:.38,blending:Ht,depthWrite:!1}),m=new ze(new Yt(4.2,40),g);m.rotation.x=-Math.PI/2,m.position.y=1.31,t.add(m),e.fountainWaterSwirl=m;const S={uTime:{value:0},uEnergy:{value:0},uFade:{value:1},uA:{value:new je("#47ecff")},uB:{value:new je("#5f63ff")},uC:{value:new je("#fff0ff")}},y=new Yn({uniforms:S,vertexShader:J1,fragmentShader:Q1,transparent:!0,depthWrite:!1,side:gt,blending:Ht,toneMapped:!1}),x=new ze(new be(2.5,1.05,24,36,24,!0),y);x.position.y=1.35+12,x.renderOrder=3,t.add(x);const I=new Mt({color:"#e5fdff",transparent:!0,opacity:.62,blending:Ht,depthWrite:!1,side:gt,toneMapped:!1}),E=new ze(new be(.82,.42,19,18,1,!0),I);E.position.y=1.4+9.5,E.renderOrder=2,t.add(E);const A=v(t,new Ye(1.55,.2,8,40),ie("#a6faff",1.8),0,1.44,0,Math.PI/2),F=v(t,new Ye(2.55,.11,8,40),ie("#ff84d6",1.5),0,1.46,0,Math.PI/2),b=at("#5cecff",17,.6);b.position.y=2.2,t.add(b);const M=at("#7a8cff",12,.3);M.position.y=10,t.add(M);const D=at("#aef7ff",16,.42);D.position.y=24.5,t.add(D);const R=[],z=[{r:2.7,y:6.2,tube:.07,col:"#68f2ff",rx:.2,rz:.12,speed:.5},{r:3.5,y:11.4,tube:.06,col:"#ff84d8",rx:-.25,rz:.2,speed:-.36},{r:2.3,y:16.6,tube:.055,col:"#ffe37d",rx:.3,rz:-.22,speed:.62},{r:4.3,y:21,tube:.05,col:"#8fefff",rx:.1,rz:.3,speed:-.28}];for(const U of z){const X=new ze(new Ye(U.r,U.tube,6,48),ie(U.col,1.8));X.position.y=U.y,X.rotation.set(Math.PI/2+U.rx,0,U.rz),t.add(X),R.push({mesh:X,...U,phase:Math.random()*6})}const B=190,H=new Float32Array(B*3),G=[];for(let U=0;U<B;U++)G.push({a:st(0,Math.PI*2),r:st(.2,2.5),speed:st(.045,.11),off:Math.random(),wob:st(.1,.5),wobS:st(.8,2.2),size:st(.6,1.4)});const j=new Bt;j.setAttribute("position",new un(H,3));const K=new Nr({map:Jo(),color:"#c8fbff",size:.52,transparent:!0,opacity:.95,blending:Ht,depthWrite:!1,sizeAttenuation:!0,fog:!1,toneMapped:!1}),he=new Zo(j,K);he.frustumCulled=!1,he.position.y=1.4,t.add(he);for(let U=0;U<10;U++){const X=U/10*Math.PI*2;v(t,new ge(.14,8,6),ie(U%2?"#ff8ddb":"#8ff6ff",2.2),Math.cos(X)*7.9,1.44,Math.sin(X)*7.9)}return Fr(t,!1,!1),c.receiveShadow=!0,e.colliders.push({type:"circle",x:0,z:-35,r:10.62}),e.fountain={group:t,waterUniforms:h,geyserUniforms:S,geyserMat:y,geyser:x,waterMat:p,orbits:R,points:he,pdata:G,pgeo:j,baseGlow:b,midGlow:M,topGlow:D,core:E,coreMat:I,splash1:A,splash2:F,swirl:m,energy:0,target:0},t}function i_(n,e){const t=new Ce;n.add(t),e.bannerSway=[];const i=Z("#1f1252",{roughness:.72,metalness:.12}),s=Z("#170c40",{roughness:.78,metalness:.1}),r=Z("#2b1a6d",{roughness:.68,metalness:.14}),o=Z("#3d2b93",{roughness:.6,metalness:.18}),a=Z("#ffd067",{roughness:.32,metalness:.55,emissive:"#ffae38",emissiveIntensity:.3}),c=Z("#c23290",{roughness:.48,metalness:.18,emissive:"#6f1159",emissiveIntensity:.3}),l=Z("#4d34c4",{roughness:.48,metalness:.2,emissive:"#231173",emissiveIntensity:.35}),f=Z("#7436cf",{roughness:.5,metalness:.18,emissive:"#3a147d",emissiveIntensity:.3}),u=ie("#ffe190",1.35),d=ie("#86f3ff",1.3),h=ie("#ff86d8",1.3);v(t,new Y(22,24,12),i,0,12,-62),v(t,new Y(23.2,.8,13.2),o,0,24.1,-62),v(t,new Y(22.6,.5,12.6),o,0,12.4,-62);for(const R of[-10.3,-3.95+0,10.3])R!==0&&(v(t,new Y(1.5,24,1.1),r,R,12,-55.85),v(t,new Y(1.8,1,1.3),o,R,24.2,-55.85),v(t,new Y(1.8,.6,1.3),a,R,23.6,-55.85));for(const R of[-9.2,-7,-4.6,-2.2,2.2,4.6,7,9.2])Math.abs(R)<4||v(t,new Y(1.25,1.35,1.05),r,R,25.1,-56.4);for(const R of[-9.8,-5.9,0,5.9,9.8])v(t,new Y(1.35,1.5,1.1),r,R,25.15,-56.3);v(t,new Ke(11.2,8.5,4),l,0,24.5+4.25,-62.2,0,Math.PI/4,0),v(t,new be(2.9,3.6,6.5,10),r,0,28.4,-62.2),v(t,new Ye(3.15,.28,8,24),a,0,31.65,-62.2,Math.PI/2),v(t,new Ke(4.15,10.5,10),f,0,31.8+5.25,-62.2),v(t,new ge(.62,10,8),a,0,42.45,-62.2),v(t,new be(.06,.06,3.2,6),a,0,44.2,-62.2);const p=v(t,ii(1.25,.55,.35),ie("#ffe68a",2.2),0,46.2,-62.2),_=at("#ffd66f",12,.55);_.position.set(0,46.2,-62.2),t.add(_),e.topStar=p;for(const R of[-1,1]){const z=R*21;v(t,new Y(9,15,9),s,z,7.5,-62),v(t,new Y(9.8,.7,9.8),o,z,15.05,-62),v(t,new Y(9.4,.45,9.4),a,z,14.55,-62);for(const B of[-3.4,0,3.4])v(t,new Y(1.3,1.3,1),r,z+B,16,-57.6);v(t,new Ke(5.6,5.5,4),R<0?c:l,z,18.4,-62.4,0,Math.PI/4,0);for(const B of[-2.2,2.2])for(const H of[7.4,11.2])v(t,new Y(1.25,2.55,.24),o,z+B,H,-57.46),v(t,new Dt(.82,2.05),H>9?d:u,z+B,H,-57.31)}const g=new Fn;g.moveTo(-4.05,0),g.lineTo(-4.05,5.6),g.absarc(0,5.6,4.05,Math.PI,0,!0),g.lineTo(4.05,0),g.closePath();const m=new Ks(g,{depth:.45,bevelEnabled:!1,curveSegments:24});v(t,m,Z("#090617",{roughness:.85}),0,0,-56.1);const S=new Mt({color:"#2a0d64",toneMapped:!1});v(t,new Dt(6.9,8.2),S,0,5.35,-55.58),v(t,new Yt(3.45,32,0,Math.PI),S,0,9.45,-55.57);const y=ie("#ff59c5",1.8);for(const R of[-2.3,-1.15,0,1.15,2.3]){const z=Math.sqrt(Math.max(.1,11.902500000000002-R*R))+9.45,B=1.3;v(t,new Y(.13,z-B,.12),y,R,(z+B)/2,-55.5)}for(const[R,z]of[[2.4,3.25],[5.2,3.25],[7.6,3.05],[10,2.35]])v(t,new Y(z*2,.13,.12),y,0,R,-55.49);v(t,Ft("spade",.72,.16),ie("#ffe57c",2),0,6.9,-55.34),v(t,new Ye(4.48,.32,8,30,Math.PI),a,0,5.6,-55.62);for(const R of[-1,1])v(t,new Y(.64,5.6,.62),a,R*4.48,2.8,-55.62),v(t,new Y(.94,.45,.86),o,R*4.48,.22,-55.62),v(t,new Y(1,.5,.9),o,R*4.48,5.6,-55.62);v(t,new Ye(4.5,.22,8,32,Math.PI),o,0,5.6,-55.88);const x=L1(),I=new Zt({map:x,emissiveMap:x,emissive:"#ffffff",emissiveIntensity:1.05,roughness:.3,metalness:.1}),E=new ze(new Yt(2.95,40),I);E.position.set(0,17.4,-55.84),t.add(E),v(t,new Ye(3.15,.3,10,44),a,0,17.4,-55.78),v(t,new Ye(3.62,.2,8,44),o,0,17.4,-55.86),e.roseWindow=E;const A=at("#ff9fdf",14,.4);A.position.set(0,17.4,-55.2),t.add(A);for(const R of[-1,1])v(t,new Y(1.5,3.9,.26),o,R*7.7,18,-55.88),v(t,new Y(.94,3.2,.1),h,R*7.7,18,-55.72),v(t,new Ke(.68,.85,4),o,R*7.7,20.25,-55.9,0,Math.PI/4,0),v(t,new Y(1.5,2.6,.24),o,R*6.9,10.4,-55.9),v(t,new Y(.92,2,.1),u,R*6.9,10.4,-55.74);for(let R=0;R<5;R++){const z=.22*(R+1),B=-50.7-R*1.1;v(t,new Y(14.9,z,1.1),R%2?r:o,0,z/2,B),v(t,new Y(15.06,.05,.1),R%2?a:ie("#64edff",.92),0,z+.01,B+.5)}for(const R of[-1,1])$n(t,[R*7.65,.32,-50.1],[R*7.65,1.2,-55.7],.085,ie("#65efff",1.35)),$n(t,[R*8.25,.15,-50.1],[R*8.25,1,-55.7],.24,o);function F(R,z,B,H,G,j,K,he=0){const U=new Ce;U.position.set(R,0,z),t.add(U),v(U,new be(B*1.16,B*1.3,3.2,14),s,0,1.6,0),v(U,new be(B,B*1.08,H,14),r,0,H/2,0),v(U,new be(B*1.12,B*1.04,.6,14),o,0,H-4.8,0),v(U,new Ye(B*1.16,.3,8,24),o,0,H,0,Math.PI/2),v(U,new Ye(B*1.15,.12,6,24),a,0,H-.65,0,Math.PI/2),v(U,new Ke(B*1.34,G,14),j,0,H+G/2-.15,0),v(U,new Ye(B*1.31,.14,6,24),a,0,H+.05,0,Math.PI/2),v(U,new ge(B*.28,8,6),a,0,H+G*.86,0),v(U,new be(.05,.05,G*.6,6),a,0,H+G+G*.18,0);const X=new Fn;X.moveTo(0,.7),X.lineTo(2.1,.15),X.lineTo(0,-.45),X.closePath();const ue=new ze(new jo(X),new Zt({color:j===l?"#ff6ac0":"#ffd86a",side:gt,roughness:.55,emissive:j===l?"#b12685":"#b27a18",emissiveIntensity:.4}));ue.position.set(.05,H+G+G*.36,0),U.add(ue),e.bannerSway.push({obj:ue,phase:st(0,6),axis:"y",amp:.28});for(const fe of K){const Re=fe.a,ae=fe.y,J=fe.w||.82,se=fe.h||2,we=Math.sin(Re)*(B*(ae>H*.6?.93:1.01)+.03),Ne=Math.cos(Re)*(B*(ae>H*.6?.93:1.01)+.03);v(U,new Y(J+.32,se+.34,.2),o,we,ae,Ne,0,Re,0),v(U,new Dt(J,se),fe.mat||u,we+Math.sin(Re)*.11,ae,Ne+Math.cos(Re)*.11,0,Re,0),v(U,new Y(.08,se,.06),s,we+Math.sin(Re)*.17,ae,Ne+Math.cos(Re)*.17,0,Re,0),v(U,new Ke(J*.72,.72,4),o,we+Math.sin(Re)*.06,ae+se/2+.34,Ne+Math.cos(Re)*.06,0,Re+Math.PI/4,0)}return U}for(const R of[-1,1])F(R*14.5,-56.7,3.1,27,9.6,c,[{a:0,y:13.4,mat:u},{a:0,y:19.4,mat:d},{a:R*-.62,y:16.2,mat:u},{a:R*.62,y:16.2,mat:h},{a:R*-.55,y:22.4,mat:u,w:.7,h:1.6}]);F(-23.5,-63.8,2.75,37,11,l,[{a:.25,y:20.5,mat:d,w:.75,h:2.3},{a:.25,y:27.2,mat:u,w:.75,h:2.1},{a:.25,y:32.8,mat:h,w:.65,h:1.7}]),F(23.5,-63.8,2.75,37,11,c,[{a:-.25,y:20.5,mat:u,w:.75,h:2.3},{a:-.25,y:27.2,mat:d,w:.75,h:2.1},{a:-.25,y:32.8,mat:u,w:.65,h:1.7}]);for(const R of[-1,1])F(R*31,-59.5,2.25,21,8.2,R<0?f:c,[{a:0,y:11.2,mat:d},{a:0,y:16.4,mat:u}]);function b(R,z,B,H,G,j,K,he){const U=new Ce;U.position.set(z,B,H);const X=P1(R,K,he),ue=new Zt({map:X,transparent:!0,alphaTest:.25,side:gt,roughness:.7,emissive:"#ffffff",emissiveMap:X,emissiveIntensity:.16}),fe=new ze(new Dt(G,j),ue);fe.position.set(0,-j/2-.1,.1),U.add(fe);const Re=new ze(new be(.09,.09,G+.55,8),a);Re.rotation.z=Math.PI/2,Re.position.y=.02,U.add(Re);for(const ae of[-1,1]){const J=new ze(new ge(.16,8,6),a);J.position.set(ae*(G/2+.32),.02,0),U.add(J)}t.add(U),e.bannerSway.push({obj:U,phase:st(0,6),axis:"x",amp:.055})}b("heart",-5.75,10.6,-55.84,2,5,"#a4297f","#ffe3a0"),b("spade",5.75,10.6,-55.84,2,5,"#3d2bb0","#ffe3a0"),b("diamond",-21,14.3,-57.42,2.3,5.4,"#5a279e","#9ff5ff"),b("club",21,14.3,-57.42,2.3,5.4,"#9b286f","#ffe3a0"),b("club",-24.2,16.4,-57.25,1.5,3.8,"#3b2a9e","#a6ffaf"),b("heart",24.2,16.4,-57.25,1.5,3.8,"#3b2a9e","#ffe3a0"),[["diamond",-11.2,36.2,-64.8,-.48,"#d4f8ff"],["heart",-5.8,39.2,-65.3,-.24,"#ffe5f4"],["spade",0,40.8,-65.7,0,"#fff2dc"],["club",5.8,39.2,-65.3,.24,"#e7dcff"],["diamond",11.2,36.2,-64.8,.48,"#ffe2f3"]].forEach(([R,z,B,H,G,j],K)=>{const he=Er(R,j),U=new Mt({map:he,side:gt,toneMapped:!1}),X=new Mt({map:E1("#4a279e","#ff86d6"),side:gt,toneMapped:!1}),ue=new ze(new Dt(5.5,7.8),U);ue.position.set(z,B,H),ue.rotation.z=G,t.add(ue);const fe=new ze(new Y(5.65,7.95,.16),X);fe.position.copy(ue.position),fe.rotation.copy(ue.rotation),fe.position.z-=.12,t.add(fe),e.floaters.push({obj:ue,baseY:B,amp:.35,speed:.5+K*.07,phase:2.2+K*1.1,spin:0,spinAxis:"z",baseRot:G})}),[["spade",-18.5,19.2,-51,.4,"#ffe0f5",2.1,2.9],["heart",18.2,23.5,-52.5,-.35,"#ffe8cc",2.3,3.2],["diamond",-11.6,30.2,-51,.22,"#d6f8ff",1.8,2.5],["club",12.4,30.6,-51,-.25,"#e8dcff",1.8,2.5],["heart",-25.5,13,-51.5,.5,"#ffe4f6",1.5,2.1],["spade",26.8,15.8,-52.5,.25,"#fff0dd",1.6,2.2],["diamond",6.4,24.2,-50.4,-.2,"#e2faff",1.3,1.8],["heart",-6.7,23.6,-50.6,.3,"#ffe4f6",1.3,1.8]].forEach(([R,z,B,H,G,j,K,he],U)=>{const X=Er(R,j),ue=new Mt({map:X,side:gt,toneMapped:!1}),fe=new ze(new Dt(K,he),ue);fe.position.set(z,B,H),fe.rotation.set(st(-.15,.15),st(-.3,.3),G),t.add(fe),xi(e,fe,{amp:.45,speed:.7+U*.08,phase:U*1.7,spin:(U%2?1:-1)*.35,spinAxis:"y",baseRot:fe.rotation.y}),e.floaters[e.floaters.length-1].cardTilt=G});for(const R of[-1,1]){v(t,new Y(2.1,1.6,2.1),s,R*10.6,.8,-55.5),v(t,new Y(2.4,.3,2.4),o,R*10.6,1.7,-55.5);const z=new Ce;z.position.set(R*10.6,4,-55.5),v(z,Ft("spade",1.05,.42),ie(R<0?"#ff6bcb":"#68efff",1.5),0,0,0),v(z,new Ye(1.55,.06,6,28),ie(R<0?"#68efff":"#ff6bcb",1.5),0,0,0,1.15,.2,0);const B=at(R<0?"#ff6bcb":"#68efff",6.5,.4);z.add(B),t.add(z),xi(e,z,{amp:.35,speed:1.1,phase:R,spin:.55,spinAxis:"y",baseRot:0}),qt(e,R*10.6,-55.5,1.5)}for(const R of[-1,1]){const z=R*9.2,B=-49.4;v(t,new be(.85,1.05,.45,8),s,z,.225,B),v(t,new be(.17,.24,3.8,8),r,z,2.3,B),v(t,new Ye(.46,.1,6,16),a,z,4.25,B,Math.PI/2),v(t,new xn(.5,0),ie(R<0?"#6bf0ff":"#ff6fc8",2.1),z,4.65,B);const H=at(R<0?"#6bf0ff":"#ff6fc8",5.4,.55);H.position.set(z,4.65,B),t.add(H),v(t,new Ke(.5,.55,4),o,z,5.35,B,0,Math.PI/4,0),qt(e,z,B,1.15)}return zo(e,-34,34,-82,-55.15),qt(e,-14.5,-56.7,3.7),qt(e,14.5,-56.7,3.7),Fr(t,!0,!1),t.traverse(R=>{R.isMesh&&R.material&&R.material.isMeshBasicMaterial&&(R.castShadow=!1)}),e.castle=t,t}function s_(n,e){const t=new Ce;t.position.set(-29,0,1),n.add(t);const i=ie("#7cffd8",1.4),s=ie("#ff79c8",1.4),r=new ze(new Yt(17.5,48),new Mt({map:Xs("#45efd0"),transparent:!0,opacity:.3,blending:Ht,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.045,t.add(r),v(t,new Ye(16.2,.09,6,72),ie("#8cffe2",1.2),0,.06,0,Math.PI/2);const o=new Ce;o.position.set(8.2,0,1);const a=Z("#ff6fb7",{roughness:.35,emissive:"#ff2f96",emissiveIntensity:.45,metalness:.1}),c=[new P(0,0,-2.9),new P(0,2.4,-2.9),new P(0,4.8,-2.5),new P(0,5.8,-1.3),new P(0,6.2,0),new P(0,5.8,1.3),new P(0,4.8,2.5),new P(0,2.4,2.9),new P(0,0,2.9)],l=new Eu(c),f=new ze(new rl(l,56,.27,9,!1),a);o.add(f);for(let M=0;M<16;M++){const D=l.getPointAt(M/15),R=M%2?"#fff4ff":"#8dffe3",z=new ze(new ge(.33,10,8),ie(R,1.3));z.position.copy(D),o.add(z)}const u=at("#ff7cc9",9,.28);u.position.set(0,6,0),o.add(u),o.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),t.add(o),qt(e,-20.8,1-2.9,.65),qt(e,-20.8,1+2.9,.65);const d=new Ce;d.position.set(-1.2,0,-.4),v(d,new be(.55,.95,5,10),Z("#5a3786",{roughness:.65}),0,2.5,0);for(let M=0;M<4;M++)v(d,new Ye(.66+M*.05,.09,6,16),M%2?i:s,0,.9+M*1,0,Math.PI/2);const h=[[0,6.6,0,2.45,"#ff86ca"],[-1.8,5.9,.5,1.75,"#67e8ff"],[1.75,6.1,-.35,1.7,"#b190ff"],[.25,8.2,.15,1.45,"#ffb0dd"],[-.35,5.1,1.6,1.25,"#8df4d6"],[.45,5.7,-1.55,1.15,"#ffd76a"]];for(const[M,D,R,z,B]of h){const H=Z(B,{roughness:.78,emissive:B,emissiveIntensity:.2});v(d,new Nn(z,2),H,M,D,R,st(0,3),st(0,3),0)}for(let M=0;M<26;M++){const D=M*2.39996,R=2.5+Math.sin(M*1.7)*.7;v(d,new ge(.11,8,6),ie(M%3===0?"#fff6b0":M%3===1?"#9afbe4":"#ffb4e2",2.2),Math.cos(D)*R,6.3+Math.sin(M*2.1)*1.5,Math.sin(D)*R)}const p=at("#ff8fd4",15,.34);p.position.set(0,6.3,0),d.add(p),d.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),t.add(d),qt(e,-30.2,.6,1.7);const _=[[5.6,8.4,"#ff69b8"],[-2.2,10.2,"#5fe6ff"],[-9.4,6.6,"#b07cff"],[-10,-4,"#ff7ac6"],[-4.5,-9,"#7dffd6"],[3.6,-8.4,"#ffd65c"],[6.4,-3.6,"#ff77d0"]];for(const[M,D,R]of _){const z=new Ce;z.position.set(M,0,D),z.rotation.y=st(-.4,.4);const B=st(3.3,4.1);v(z,new be(.15,.2,B,8),Z("#fff0fb",{roughness:.45}),0,B/2,0);for(let U=0;U<4;U++)v(z,new Ye(.2+U*.005,.045,6,14),ie(R,1.1),0,.7+U*(B/5),0,Math.PI/2);const H=A1(R,"#fff3fc"),G=new Zt({map:H,roughness:.36,emissive:"#ffffff",emissiveMap:H,emissiveIntensity:.22}),j=new ze(new be(1.24,1.24,.3,28),[Z(R),G,G]);j.position.y=B+.7,j.rotation.x=Math.PI/2,z.add(j);const K=new ze(new Ye(1.27,.13,8,32),ie(R,1.25));K.position.y=B+.7,z.add(K);const he=at(R,5.4,.3);he.position.y=B+.7,z.add(he),z.traverse(U=>{U.isMesh&&(U.castShadow=!0)}),t.add(z),qt(e,-29+M,1+D,.72),xi(e,he,{amp:.12,speed:1.2,phase:st(0,6)})}const g=[["#ff8bd0","#69e9ff","#b896ff"],["#6fe6ff","#b58cff","#ff9bd5"],["#ff9ccf","#ffe083","#ff6fb5"],["#93f4dc","#ff8bd0","#7ddcff"]];[[6.4,12.2],[-1.2,13.8],[-11.4,10.6],[-12,-6.2],[.8,-12.4],[7.2,-10]].forEach(([M,D],R)=>{const z=new Ce;z.position.set(M,0,D),v(z,new be(.32,.58,3.3,8),Z("#4a2c78",{roughness:.7}),0,1.65,0);const B=g[R%g.length],H=[[0,4.5,0,1.55,B[0]],[-1,4.15,.35,1.15,B[1]],[1,4.3,-.2,1.2,B[2]],[.15,5.35,.15,1.05,B[1]]];for(const[j,K,he,U,X]of H)v(z,new Nn(U,2),Z(X,{roughness:.8,emissive:X,emissiveIntensity:.16}),j,K,he,st(0,3),st(0,3),0);const G=at(B[0],7.5,.25);G.position.y=4.6,z.add(G),z.traverse(j=>{j.isMesh&&(j.castShadow=!0)}),t.add(z),qt(e,-29+M,1+D,1.05)});const S=[[3.2,3.6,"#ff5c98"],[-4.6,4.2,"#8f6bff"],[2.8,-4.2,"#ff7b6b"],[-6.8,-1.8,"#49d9e8"]];for(const[M,D,R]of S){const z=new Ce;z.position.set(M,0,D),v(z,new be(.24,.4,1.15,10),Z("#ffe8f7",{roughness:.55}),0,.575,0),v(z,new ge(1.02,16,10,0,rn,0,Math.PI/2),Z(R,{roughness:.45,emissive:R,emissiveIntensity:.35}),0,1.08,0,0,0,0,1,.72,1);const B=G=>{const j=Math.sin(G*91.7+M*13.1)*43758.5453;return j-Math.floor(j)};for(let G=0;G<6;G++){const j=B(G)*rn,K=.25+B(G+9)*.58;v(z,new ge(.11+B(G+4)*.05,8,6),Z("#fff4fb",{emissive:"#ffffff",emissiveIntensity:.3}),Math.cos(j)*K,1.08+Math.sqrt(Math.max(.05,1-K*K))*.72,Math.sin(j)*K,0,0,0,1,.45,1)}const H=at(R,4,.22);H.position.y=1.4,z.add(H),z.traverse(G=>{G.isMesh&&(G.castShadow=!0)}),t.add(z),qt(e,-29+M,1+D,.65)}[[-7.6,2.6,"#5fe8ff"],[4.4,-6.4,"#ff6fc8"],[-7.2,-7.6,"#b98cff"],[8.8,1.6,"#8dffd4"],[-2.4,-6.6,"#ffd45c"]].forEach(([M,D,R],z)=>{const B=Qo("crystal",R);B.position.set(-29+M,0,1+D),B.scale.setScalar(.85+z%2*.2),B.rotation.y=z*1.3,t.add(B)});for(let M=0;M<36;M++){const D=st(0,rn),R=st(3.5,15),z=Math.cos(D)*R,B=Math.sin(D)*R;if(Math.abs(z-8.2)<1.2)continue;const H=["#ff9bd5","#8ff4dd","#ffe487","#bda2ff"][M%4],G=new Ce;G.position.set(z,0,B),v(G,new be(.025,.03,.5,5),Z("#7d5ab5"),0,.25,0),v(G,new ge(.13,8,6),ie(H,1.9),0,.56,0),t.add(G)}const x=90,I=new Float32Array(x*3),E=[];for(let M=0;M<x;M++)E.push({x:st(-15,15),y:st(.8,8.5),z:st(-15,15),p:st(0,rn),s:st(.3,.9),r:st(.2,.8)}),I[M*3]=E[M].x,I[M*3+1]=E[M].y,I[M*3+2]=E[M].z;const A=new Bt;A.setAttribute("position",new un(I,3));const F=new Nr({map:Jo(),color:"#d8ffe9",size:.5,transparent:!0,opacity:.95,blending:Ht,depthWrite:!1,sizeAttenuation:!0,fog:!1}),b=new Zo(A,F);return b.frustumCulled=!1,t.add(b),e.groveFireflies={points:b,seeds:E,positions:I,geometry:A},Fr(t,!0,!1),t.traverse(M=>{(M.isSprite||M.isPoints)&&(M.castShadow=!1)}),t}function r_(n,e){const t=new Ce;n.add(t);const i=Z("#ffd25e",{metalness:.5,roughness:.32,emissive:"#ffad2e",emissiveIntensity:.3}),s=Z("#281556",{roughness:.65,metalness:.15}),r=Z("#45289c",{roughness:.6,metalness:.15}),o=Z("#6a4ad0",{roughness:.55,metalness:.15}),a=new ze(new Yt(18.5,48),new Mt({map:Xs("#ffc94d"),transparent:!0,opacity:.3,blending:Ht,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(29,.046,2),t.add(a),v(t,new Ye(17.2,.09,6,76),ie("#ffd35f",1.15),29,.06,2,Math.PI/2);const c=new Ce;c.position.set(20.2,0,2);for(const U of[-3.15,3.15]){v(c,new be(.34,.46,6.1,10),Z("#4b289e",{roughness:.5}),0,3.05,U),v(c,new be(.52,.6,.45,10),i,0,.225,U),v(c,new be(.5,.42,.3,10),i,0,4.9,U);for(let X=0;X<4;X++)v(c,new Ye(.38+X*.01,.06,6,16),ie(X%2?"#ff6cc4":"#6cefff",1.2),0,.9+X*1.05,U,Math.PI/2)}const l=Oo("CARD CARNIVAL","#421779","#fff4fd","#ffd35f"),f=new Mt({map:l,side:gt,toneMapped:!1}),u=new ze(new Dt(7.9,1.98),f);u.position.set(-.25,6.35,0),u.rotation.y=-Math.PI/2,c.add(u),v(c,new Y(.2,2.12,8.1),i,-.08,6.05,0);for(let U=0;U<11;U++){const X=-3.75+U*.75;for(const ue of[5.26,7.44]){const fe=(U+(ue>6?1:0))%2?"#ffe889":"#ff7dd1";v(c,new ge(.11,8,6),ie(fe,2.2),-.3,ue,X)}}const d=at("#ffd35f",11,.28);d.position.set(-.4,6.35,0),c.add(d),t.add(c),qt(e,20.2,2-3.15,.7),qt(e,20.2,2+3.15,.7);const h=new Ce;h.position.set(40.6,9.4,3),h.rotation.y=-Math.PI/2,t.add(h);const p=new Ce;h.add(p);const _=6.4;v(p,new Ye(_,.24,8,60),ie("#ffd35f",1.5)),v(p,new Ye(4.1,.075,6,44),ie("#6fe9ff",1.35)),v(p,new Ye(2.2,.06,6,32),ie("#ff86d6",1.3));for(let U=0;U<8;U++){const X=U/8*rn;$n(p,[0,0,0],[Math.cos(X)*_,Math.sin(X)*_,0],.065,Z("#9a8bff",{roughness:.45,metalness:.3}),6),$n(p,[Math.cos(X)*2.2,Math.sin(X)*2.2,0],[Math.cos(X)*4.1,Math.sin(X)*4.1,0],.04,Z("#6b58d8"),6)}v(p,new be(.85,.85,.7,18),i,0,0,0,Math.PI/2),v(p,new be(.42,.42,.95,12),s,0,0,0,Math.PI/2);const g=v(p,ii(.95,.42,.26),ie("#fff2ac",2),0,0,.6),m=["#ffe27a","#ff7fd4","#74efff"];for(let U=0;U<24;U++){const X=U/24*rn;v(p,new ge(.14,8,6),ie(m[U%3],2.2),Math.cos(X)*_,Math.sin(X)*_,.26)}const S=at("#ffcf66",20,.22);S.position.set(0,0,.3),p.add(S);const y=Z("#4a2d9b",{roughness:.5,metalness:.25});for(const U of[-.95,.95])$n(h,[4.8,-9.4,U],[0,-.3,U],.2,y,8),$n(h,[-4.8,-9.4,U],[0,-.3,U],.2,y,8),$n(h,[2.35,-4.85,U],[-2.35,-4.85,U],.11,y,7),$n(h,[0,-4.85,U],[0,0,U],.1,y,7);$n(h,[0,0,-1.1],[0,0,1.1],.3,y,8),v(h,new Y(10.6,.55,3.1),s,0,-9.28,0),v(h,new Y(8.2,.16,.2),ie("#ffd35f",1.1),4.9,-8.85,1.45),v(h,new Y(8.2,.16,.2),ie("#ffd35f",1.1),4.9,-8.85,-1.45);const x=[],I=["#ff5fa8","#56e6ff","#ffd65c","#b07cff","#ff8c5a","#6ff2c2","#ff6ed0","#7a9bff"];for(let U=0;U<8;U++){const X=new Ce,ue=U/8*rn+Math.PI/8,fe=I[U];v(X,new be(.035,.035,.55,6),i,0,-.2,0),v(X,new Y(1.15,.82,.95),Z(fe,{roughness:.5,emissive:fe,emissiveIntensity:.18}),0,-.78,0),v(X,new Y(1.2,.16,1),s,0,-.36,0),v(X,new Ke(.8,.55,4),Z(U%2?"#ffe17b":"#ff7ac8",{roughness:.45}),0,-.2,0,0,Math.PI/4,0),v(X,new Y(.62,.36,.06),Z("#fff5bd",{emissive:"#ffe27a",emissiveIntensity:.5}),0,-.72,.49),X.position.set(Math.cos(ue)*_,Math.sin(ue)*_,0),X.rotation.z=-ue,h.add(X),x.push({obj:X,angle:ue})}e.ferris={fg:h,wheel:p,gondolas:x,speed:.24,hubStar:g},zo(e,38.7,42.5,-2.5,8.5);const E={x:28.2,z:-6.4},A=new Ce;A.position.set(E.x,0,E.z);const F=as(Df("#ff58a6","#fff0fa"),3,1),b=as(Df("#ffcf52","#a94bd6"),4,1),M=new Zt({map:F,roughness:.62,side:gt}),D=new Zt({map:b,roughness:.55,side:gt,emissive:"#ffffff",emissiveMap:b,emissiveIntensity:.08});v(A,new be(4.3,4.45,2.9,44,1,!0),M,0,1.45,0),v(A,new be(4.5,4.6,.36,44,1,!0),Z("#2a145e",{roughness:.6}),0,.18,0),v(A,new Ke(5.45,4.7,44,1,!0),D,0,5.25,0),v(A,new Ye(4.38,.17,8,48),i,0,2.95,0,Math.PI/2),v(A,new Ye(5.42,.12,8,52),i,0,2.94,0,Math.PI/2);for(let U=0;U<18;U++){const X=U/18*rn;v(A,new ge(.13,8,6),ie(U%2?"#fff2a0":"#ff8ad8",2),Math.cos(X)*4.95,3.14,Math.sin(X)*4.95)}v(A,new be(.07,.09,2,8),i,0,8.4,0),v(A,new ge(.22,10,8),ie("#ffe475",2),0,9.45,0);const R=new Fn;R.moveTo(0,.62),R.lineTo(1.9,.14),R.lineTo(0,-.4),R.closePath();const z=new ze(new jo(R),Z("#ff5cae",{side:gt,emissive:"#ff2c90",emissiveIntensity:.4}));z.position.set(.06,9,0),A.add(z),e.bannerSway.push({obj:z,phase:1.3,axis:"y",amp:.3}),v(A,new Y(2.15,2.35,.22),Z("#1a0a3a",{roughness:.8}),0,1.2,4.26);for(const U of[-1,1])v(A,new Ke(.92,2.3,3),ie(U<0?"#ff78c8":"#ffd86a",.55),U*.95,1.22,4.42,0,0,U*-.2),v(A,new be(.12,.12,2.7,8),i,U*1.3,1.35,4.36);v(A,ii(.55,.25,.2),ie("#ffe078",2),0,3.72,4.38);const B=at("#ffd36a",9,.25);B.position.set(0,4.3,4.2),A.add(B),A.traverse(U=>{U.isMesh&&(U.castShadow=!0)}),t.add(A),qt(e,E.x,E.z,4.85);function H(U,X,ue,fe,Re){const ae=new Ce;ae.position.set(U,0,X),ae.rotation.y=ue,ae.scale.setScalar(.98),v(ae,new Y(3.4,1.75,2),r,0,.88,0),v(ae,new Y(3.46,.72,.12),Z("#23134e"),0,.86,1.02),v(ae,new Y(3.8,.22,2.35),o,0,1.3,.14),v(ae,new Y(3.84,.09,2.42),ie(fe,1.2),0,1.18,.16),v(ae,new Y(3.84,.09,2.42),i,0,1.42,.16);for(const Oe of[-1.72,1.72])v(ae,new be(.1,.1,3,8),i,Oe,2.5,-.92);v(ae,new Y(4.05,.24,2.55),s,0,3.86,-.08),v(ae,new Y(4.1,.12,2.6),ie(fe,.8),0,4.02,-.08);const J=8;for(let Oe=0;Oe<J;Oe++)v(ae,new Y(.5,.07,1.7),Z(Oe%2?fe:"#fff2fb",{roughness:.55,emissive:Oe%2?fe:"#ffffff",emissiveIntensity:.12}),-1.75+Oe*.5+.25,3.42,1.13,.26,0,0);for(let Oe=0;Oe<J;Oe++)v(ae,new be(.25,.25,.07,12,1,!1,0,Math.PI),Z(Oe%2?fe:"#fff2fb"),-1.5+Oe*.5,3.27,1.95,Math.PI/2,0,Math.PI);const se=["#ff7dcb","#64e9ff","#ffe27b"];for(let Oe=0;Oe<3;Oe++)v(ae,new be(.015,.015,.42,5),Z("#e8dcff"),-1+Oe,2.98,.72),v(ae,new ge(.24,10,8),Z(se[Oe],{roughness:.5,emissive:se[Oe],emissiveIntensity:.22}),-1+Oe,2.6,.72),v(ae,new Ke(.11,.2,4),Z(se[Oe]),-1+Oe,2.37,.72);const we=Oo(Re,"#2b1468","#fff4ff",fe),Ne=new Mt({map:we,side:gt,toneMapped:!1}),Le=new ze(new Dt(3.35,.86),Ne);Le.position.set(0,4.35,.98),ae.add(Le),v(ae,new Y(3.5,.98,.16),s,0,4.33,.88),v(ae,new Y(3.56,.07,.22),i,0,4.86,.9),v(ae,new Y(3.56,.07,.22),i,0,3.82,.9);const $e=at(fe,5.5,.25);return $e.position.set(0,2.5,1.3),ae.add($e),ae.traverse(Oe=>{Oe.isMesh&&(Oe.castShadow=!0)}),t.add(ae),zo(e,U-2.25,U+2.25,X-1.7,X+1.7),ae}H(23.4,10.8,Math.PI,"#ff64bd","LOVE TAROT"),H(34.4,11.2,Math.PI*.86,"#5fe8ff","PRIZE BOOTH");function G(U,X,ue){const fe=new Ce;fe.position.set(U,0,X),v(fe,new be(.2,.32,.42,8),s,0,.21,0),v(fe,new ge(.17,8,6),i,0,.48,0),ue.forEach((ae,J)=>{const se=J/ue.length*rn+.4,we=J===0?.1:.95,Ne=Math.cos(se)*we,Le=Math.sin(se)*we,$e=4.3+J%2*.75;$n(fe,[0,.5,0],[Ne,$e-.55,Le],.018,Z("#fff2ff"),4);const Oe=Z(ae,{roughness:.25,metalness:.15,emissive:ae,emissiveIntensity:.25});v(fe,new ge(.48,14,12),Oe,Ne,$e,Le,0,0,0,.92,1.12,.92),v(fe,new Ke(.12,.18,6),Oe,Ne,$e-.58,Le,Math.PI),v(fe,new ge(.16,8,6),j(),Ne-.16,$e+.17,Le+.34,0,0,0,.6,1,.5)});const Re=at(ue[0],5.2,.22);Re.position.set(0,4.6,0),fe.add(Re),fe.traverse(ae=>{ae.isMesh&&(ae.castShadow=!0)}),t.add(fe),xi(e,fe,{amp:.12,speed:.9,phase:st(0,6)}),e.floaters[e.floaters.length-1].noSpin=!0,qt(e,U,X,.45)}const j=()=>new Mt({color:"#ffffff"});G(23.2,5.6,["#ff67bd","#62e8ff","#ffd760"]),G(35.2,5.7,["#b488ff","#ff7acb","#74efff"]),G(29.6,14.4,["#ff8bd0","#ffe076","#9a8bff"]),G(22.9,-2.8,["#64e9ff","#ff6dc9","#b58cff"]),[["heart",24.4,10.4,-2.6,.25,2.5,3.5,"#ffe2f3"],["spade",33.2,12.2,-2.4,-.2,2.8,3.9,"#fff0df"],["diamond",28.8,14,2.2,.1,2.2,3.1,"#d9f9ff"],["club",23.2,11.6,8.4,-.35,2.3,3.2,"#e9deff"],["heart",35.8,11,8.9,.3,2.2,3.1,"#ffe4f4"],["diamond",30.6,12.8,-.8,-.12,1.9,2.7,"#e8fbff"]].forEach(([U,X,ue,fe,Re,ae,J,se],we)=>{const Ne=Er(U,se),Le=new Mt({map:Ne,side:gt,toneMapped:!1}),$e=new ze(new Dt(ae,J),Le);$e.position.set(X,ue,fe),$e.rotation.set(st(-.2,.2),st(-.5,.5),Re),t.add($e),xi(e,$e,{amp:.5,speed:.7+we*.09,phase:we*1.4,spin:(we%2?1:-1)*.42,spinAxis:"y",baseRot:$e.rotation.y}),e.floaters[e.floaters.length-1].cardTilt=Re});const he=[[21.6,12.6,"#ff6cc8"],[37.3,12.6,"#69ecff"],[38.2,-.2,"#ffe07a"],[21,-8.6,"#b78cff"]];for(const[U,X,ue]of he){v(t,new be(.28,.42,.42,8),s,U,.21,X),v(t,new be(.11,.15,4.3,8),r,U,2.35,X),v(t,new Ye(.52,.07,6,18),i,U,4.58,X,Math.PI/2);for(let Re=0;Re<4;Re++){const ae=Re/4*rn+.4;v(t,new ge(.2,10,8),ie(Re%2?ue:"#fff0a8",1.9),U+Math.cos(ae)*.46,4.6,X+Math.sin(ae)*.46)}const fe=at(ue,4.8,.42);fe.position.set(U,4.7,X),t.add(fe),v(t,new Ke(.42,.5,8),s,U,5.05,X),qt(e,U,X,.55)}return Fr(t,!0,!1),t.traverse(U=>{U.isMesh&&U.material&&U.material.isMeshBasicMaterial&&(U.castShadow=!1)}),t.traverse(U=>{U.isSprite&&(U.castShadow=!1)}),t}function o_(n,e){const t=new Ce;n.add(t);const i=Z("#1a1048",{roughness:.55,metalness:.25}),s=Z("#2e1c7a",{roughness:.5,metalness:.25}),r=Z("#4833a8",{roughness:.45,metalness:.3}),o=new ze(new Yt(20,48),new Mt({map:Xs("#ff47b8"),transparent:!0,opacity:.28,blending:Ht,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(0,.05,34),t.add(o);const a=as(C1(),2.2,1.45),c=new ze(new Dt(27,17),new Zt({map:a,roughness:.42,metalness:.35,color:"#bcb6ff",emissive:"#4a2cff",emissiveIntensity:.24}));c.rotation.x=-Math.PI/2,c.position.set(0,.04,34),c.receiveShadow=!0,t.add(c);const l=[[-13.55,34,.16,17.3,"#ff4fc3"],[13.55,34,.16,17.3,"#53efff"],[0,25.45,27.25,.16,"#53efff"],[0,42.55,27.25,.16,"#ff4fc3"]];for(const[U,X,ue,fe,Re]of l)v(t,new Y(ue,.1,fe),ie(Re,1.5),U,.09,X);const f=22.9,u=ie("#ff53c7",1.8),d=5.4,h=2.8;v(t,new Ye(d,.22,10,48,Math.PI),u,0,h,f),v(t,new Ye(d-.42,.06,8,40,Math.PI),ie("#62f1ff",1.5),0,h,f+.04);for(let U=0;U<=12;U++){const X=U/12*Math.PI,ue=U%2?"#ffe77f":"#7df3ff";v(t,new ge(.13,8,6),ie(ue,2.3),Math.cos(X)*d,h+Math.sin(X)*d,f+.02)}for(const U of[-1,1]){v(t,new be(.26,.34,h+.1,12),s,U*d,h/2,f),v(t,new be(.56,.72,.55,8),i,U*d,.275,f);for(let ue=0;ue<3;ue++)v(t,new Ye(.3,.07,6,16),ie(ue%2?"#62f1ff":"#ff6bd2",1.6),U*d,.7+ue*.65,f,Math.PI/2);const X=at(U<0?"#ff5fce":"#66f0ff",5.5,.42);X.position.set(U*d,2.8,f+.2),t.add(X),qt(e,U*d,f,.8)}const p=Oo("NEON ARCADE","#140a45","#9bf8ff","#ff5ecb"),_=new ze(new Dt(7.2,1.75),new Mt({map:p,side:gt,toneMapped:!1}));_.position.set(0,6.05,f-.12),_.rotation.y=Math.PI,t.add(_),v(t,new Y(7.4,1.95,.16),i,0,6.05,f+0);const g=v(t,new xn(.46,0),ie("#ffe57b",2.1),0,7.85,f);xi(e,g,{amp:.1,speed:2,phase:0,spin:0,spinAxis:"z",baseRot:.78}),e.floaters[e.floaters.length-1].noSpin=!0;const m=at("#ff6ad5",14,.26);m.position.set(0,5.8,f+.4),t.add(m);const S=["#ff4fa3","#45e8ff","#ffd64a","#9c6bff"],y=[],x=0,I=30.9;for(let U=0;U<4;U++)for(let X=0;X<4;X++){const ue=S[(X+U*2+X*U%3)%4],fe=new je(ue),Re=new Zt({color:fe.clone().multiplyScalar(.28),emissive:fe.clone(),emissiveIntensity:.55,roughness:.28,metalness:.32}),ae=x-3.525+X*2.35,J=I-3.525+U*2.35,se=v(t,new Y(2.14,.14,2.14),Re,ae,.12,J),we=new Zt({color:fe.clone().multiplyScalar(.18),emissive:fe.clone(),emissiveIntensity:.35,roughness:.4,metalness:.2});v(t,new Y(1.7,.03,1.7),we,ae,.2,J),y.push({mesh:se,inset:we,mat:Re,x:ae,z:J,base:.55,insetBase:.35,hit:0,col:fe.clone(),phase:(X+U)*.7})}v(t,new Y(9.8,.12,.2),ie("#ff5ac9",1.5),0,.12,I-4.82),v(t,new Y(9.8,.12,.2),ie("#ff5ac9",1.5),0,.12,I+4.82),v(t,new Y(.2,.12,9.8),ie("#5cefff",1.5),-4.82,.12,I),v(t,new Y(.2,.12,9.8),ie("#5cefff",1.5),4.82,.12,I),e.danceTiles=y;function E(U,X,ue,fe){const ae=new Ce;ae.position.set(U,0,41.55),ae.rotation.y=Math.PI,ae.scale.setScalar(1.2),v(ae,new Y(2.1,2.95,1.2),i,0,1.475,0),v(ae,new Y(2.3,.5,1.32),s,0,.25,0),v(ae,new Y(1.55,1.3,.07),Z("#120b33",{roughness:.4}),0,.92,.62);for(const Oe of[-1,1])v(ae,new Y(.09,2.75,1.26),ie(ue,1.25),Oe*1.09,1.6,.02),v(ae,new Y(.07,1.25,.85),r,Oe*1.07,2,.2);v(ae,new Y(1.8,1.22,.14),Z("#0d0828",{roughness:.4}),0,2.25,.6);const J=R1(X),se=new Zt({map:J,emissive:"#ffffff",emissiveMap:J,emissiveIntensity:1.4,roughness:.2});v(ae,new Dt(1.56,.98),se,0,2.25,.68),v(ae,new Y(2.14,.44,.3),ie(ue,.9),0,3.36,.5);const we=Oo(fe,"#1b0e4f","#fff2ff",ue),Ne=new Mt({map:we,toneMapped:!1}),Le=new ze(new Dt(1.95,.38),Ne);Le.position.set(0,3.36,.66),ae.add(Le),v(ae,new Y(1.95,.25,.68),Z("#24155e"),0,1.5,.95,.22),v(ae,new Y(.05,.3,.05),Z("#e9e2ff"),-.52,1.77,1.04),v(ae,new ge(.13,10,8),ie("#ff5b8f",1.3),-.52,1.94,1.06);for(let Oe=0;Oe<3;Oe++)v(ae,new be(.09,.09,.07,10),ie(Oe===0?"#ffe06b":Oe===1?"#5eefff":"#ff78d0",1.3),.05+Oe*.32,1.67,1.1,.25,0,0);v(ae,new Y(.34,.13,.08),ie("#ffe27a",1.4),-.52,1,.67),v(ae,new Y(.16,.3,.06),Z("#09061c"),-.52,.78,.68);const $e=at(ue,4.8,.24);$e.position.set(0,2.35,.9),ae.add($e),ae.traverse(Oe=>{Oe.isMesh&&(Oe.castShadow=!0)}),ae.traverse(Oe=>{Oe.isSprite&&(Oe.castShadow=!1)}),t.add(ae),zo(e,U-1.55,U+1.55,41.55-1,41.55+1.2)}E(-8.8,0,"#ff5fc6","HEART BEAT"),E(0,1,"#5de9ff","SPADE RUN"),E(8.8,2,"#ffd65c","STAR DASH");const A=Qo("boombox","#ff4fa3");A.scale.setScalar(2),A.position.set(10.3,0,36.2),A.rotation.y=-.55,t.add(A),e.boombox=A,e.danceEq=A.userData.eq||[],qt(e,10.3,36.2,2.35);const F=new ze(new zi(2.2,2.45,40),new Mt({color:"#ff6ccf",transparent:!0,opacity:.65,side:gt,blending:Ht,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.set(10.3,.07,36.2),t.add(F);const b=-12.2,M=12.2,D=41.9;for(const[U,X]of[[b,"#5be9ff"],[M,"#ff6ccf"]])v(t,new be(.15,.24,5.6,8),s,U,2.8,D),v(t,new be(.42,.55,.42,8),i,U,.21,D),v(t,new Ye(.34,.07,6,16),ie(X,1.5),U,5.3,D,Math.PI/2),qt(e,U,D,.65);const R=v(t,Ft("heart",1.22,.34),ie("#ff56b4",1.85),b,6.9,D-.1,0,Math.PI,0),z=v(t,ii(1.35,.6,.34),ie("#ffe45f",1.85),M,7.2,D-.1,0,Math.PI,.2),B=at("#ff5dc0",8,.46);B.position.set(b,6.9,D),t.add(B);const H=at("#ffe36a",8,.46);H.position.set(M,7.2,D),t.add(H),xi(e,R,{amp:.14,speed:1.6,phase:.5,spin:0,spinAxis:"z",baseRot:0}),e.floaters[e.floaters.length-1].noSpin=!0,xi(e,z,{amp:.14,speed:1.4,phase:2.1,spin:0,spinAxis:"z",baseRot:.2}),e.floaters[e.floaters.length-1].noSpin=!0;for(const[U,X]of[[-11,"#5be9ff"],[11,"#ff6ccf"]]){v(t,new be(.45,.62,.45,8),i,U,.225,26.4),v(t,new be(.16,.2,3.8,8),s,U,2.2,26.4),v(t,new xn(.55,0),ie(X,2),U,4.65,26.4),v(t,new Ke(.48,.5,4),i,U,5.4,26.4,0,Math.PI/4,0);const fe=at(X,5.5,.45);fe.position.set(U,4.65,26.4),t.add(fe),qt(e,U,26.4,.65)}const G=["#ff68cf","#62ecff","#ffe37b","#b087ff","#74ffcf","#ff8f6b"];[[-6.2,6.4,28],[6.4,7.4,28.6],[-7.4,8.2,35.4],[7,6.8,36.4],[.4,9,32.6],[-3,5.6,39.4],[3.6,5.9,39]].forEach(([U,X,ue],fe)=>{const Re=new Ce;Re.position.set(U,X,ue);const ae=G[fe%G.length];v(Re,new xn(.52,0),ie(ae,1.9),0,0,0,0,0,0,1,1.35,1),v(Re,new Ye(.85,.04,6,24),ie(ae,1.4),0,0,0,Math.PI/2,0,0);const J=at(ae,3.2,.35);Re.add(J),t.add(Re),xi(e,Re,{amp:.35,speed:1.1+fe*.1,phase:fe*1.3,spin:.8,spinAxis:"y"})});const K=D1("#ffffff"),he=["#a3f8ff","#ff8ddb","#fff09a","#c3a6ff"];e.notes=[];for(let U=0;U<9;U++){const X=new Ur({map:K,color:he[U%4],transparent:!0,opacity:.8,depthWrite:!1,blending:Ht,fog:!1}),ue=new Yo(X),fe=10.3+st(-2.6,2.6),Re=36.2+st(-2.2,2.2);ue.position.set(fe,3,Re),ue.scale.set(1.15,1.15,1),t.add(ue),e.notes.push({sprite:ue,mat:X,phase:U/9,x0:fe,z0:Re,wob:st(.5,1.2),wobS:st(.7,1.6)})}return Fr(t,!0,!1),t.traverse(U=>{(U.isSprite||U.isPoints)&&(U.castShadow=!1)}),t}const Xt=n=>new je(n),en={geyserA0:Xt("#47ecff"),geyserB0:Xt("#5f63ff"),geyserC0:Xt("#fff0ff"),geyserA1:Xt("#ffe36a"),geyserB1:Xt("#ff6cbc"),geyserC1:Xt("#fff8e0"),waterDeep0:Xt("#0a2a72"),waterMid0:Xt("#1a65c8"),waterBright0:Xt("#a6faff"),waterDeep1:Xt("#7a3218"),waterMid1:Xt("#ff8f3a"),waterBright1:Xt("#fff6b8"),lighting0:Xt("#57eeff"),lighting1:Xt("#ffc95a"),key0:Xt("#ffe6fb"),key1:Xt("#fff0d4")};function a_(n){n.fog=new tl(2363998,52,175);const e={colliders:[],floaters:[],bannerSway:[],bounds:{minX:-50,maxX:50,minZ:-54.5,maxZ:47.5},energy:0,targetEnergy:0,scene:n};K1(n,e),$1(n,e),c_(n),l_(n,e),n_(n,e),i_(n,e),s_(n,e),r_(n,e),o_(n,e),f_(n,e),u_(n),e.groundHeightAt=(s,r)=>s*s+r*r<9.05*9.05?.37:Math.abs(s)<7.45&&r<-50.15&&r>-56?.22*(Math.min(4,Math.max(0,Math.floor((-r-50.15)/1.1)))+1):0,e.resolveCollisions=(s,r)=>{for(let a=0;a<2;a++)for(const c of e.colliders)if(c.type==="circle"){const l=s.x-c.x,f=s.z-c.z,u=c.r+r,d=l*l+f*f;if(d<u*u){const h=Math.sqrt(d);h<1e-4?s.z=c.z+u:(s.x=c.x+l/h*u,s.z=c.z+f/h*u)}}else{const l=Math.max(c.minX,Math.min(s.x,c.maxX)),f=Math.max(c.minZ,Math.min(s.z,c.maxZ));let u=s.x-l,d=s.z-f;const h=u*u+d*d;if(h<r*r)if(h>1e-6){const p=Math.sqrt(h);s.x=l+u/p*r,s.z=f+d/p*r}else{const p=s.x-c.minX,_=c.maxX-s.x,g=s.z-c.minZ,m=c.maxZ-s.z,S=Math.min(p,_,g,m);S===p?s.x=c.minX-r:S===_?s.x=c.maxX+r:S===g?s.z=c.minZ-r:s.z=c.maxZ+r}}const o=e.bounds;s.x=Math.max(o.minX,Math.min(o.maxX,s.x)),s.z=Math.max(o.minZ,Math.min(o.maxZ,s.z))},e.setFountainOvercharged=s=>{e.targetEnergy=s?1:0};const t=new je;new je;const i=new P;return e.update=(s,r,o={})=>{const a=o.camera,c=e.fountain;a&&(a.getWorldPosition(i),e.sky.position.x=i.x,e.sky.position.z=i.z,e.starPoints.position.x=i.x,e.starPoints.position.z=i.z,e.starPoints.rotation.y=r*.004),e.skyUniforms.uTime.value=r,e.planet.rotation.y+=s*.012,e.energy+=(e.targetEnergy-e.energy)*Math.min(1,s*1.15);const l=e.energy;if(e.skyUniforms.uMood.value=l,e.hemiLight.intensity=1.15-l*.05,e.keyLight.color.copy(en.key0).lerp(en.key1,l),e.rimLight.color.copy(en.lighting0).lerp(en.lighting1,l),c){const p=i.x,_=i.z+35;let g=Math.min(1,Math.max(0,(Math.hypot(p,_)-8.6)/3.2));g=g*g*(3-2*g),i.y>30&&(g=1);const m=g>.01;c.geyserUniforms.uFade.value=g,c.geyser.visible=m,c.core.visible=m,c.baseGlow.visible=m,c.midGlow.visible=m,c.topGlow.visible=m,c.points.visible=m;for(const E of c.orbits)E.mesh.visible=m;c.points.material.opacity=.95*g,c.midGlow.material.opacity=.3*g,c.topGlow.material.opacity=.42*g,c.waterUniforms.uTime.value=r,c.geyserUniforms.uTime.value=r,c.waterUniforms.uEnergy.value=l,c.geyserUniforms.uEnergy.value=l;const S=c.geyserUniforms;S.uA.value.copy(en.geyserA0).lerp(en.geyserA1,l),S.uB.value.copy(en.geyserB0).lerp(en.geyserB1,l),S.uC.value.copy(en.geyserC0).lerp(en.geyserC1,l);const y=c.waterUniforms;y.uDeep.value.copy(en.waterDeep0).lerp(en.waterDeep1,l),y.uMid.value.copy(en.waterMid0).lerp(en.waterMid1,l),y.uBright.value.copy(en.waterBright0).lerp(en.waterBright1,l),e.fountainLight.color.copy(en.lighting0).lerp(en.lighting1,l),e.fountainLight.intensity=520+l*260,e.castleLight.intensity=260+l*180,c.swirl.rotation.z=r*.22+l*.3,c.core.scale.set(1+Math.sin(r*5)*.09+l*.2,1,1+Math.cos(r*4.3)*.09+l*.2),c.coreMat.color.setRGB(.9+l*.1,.99,1-l*.35),c.coreMat.opacity=(.58+Math.sin(r*5.2)*.08+l*.15)*g,c.baseGlow.material.opacity=(.56+Math.sin(r*3.1)*.06+l*.12)*g,c.topGlow.scale.setScalar(16+Math.sin(r*2.1)*2.2+l*5),c.splash1.scale.setScalar(1+Math.sin(r*2.6)*.08),c.splash2.scale.setScalar(1+Math.sin(r*2.1+1)*.1),c.splash1.scale.z=1,c.splash2.scale.z=1,c.splash1.material.emissive.setRGB(.65,.95,1).lerp(t.set("#ffd36a"),l);for(const E of c.orbits){E.mesh.rotation.z=E.rz+Math.sin(r*E.speed+E.phase)*.18,E.mesh.rotation.x=Math.PI/2+E.rx+Math.cos(r*E.speed*.7+E.phase)*.12;const A=1+Math.sin(r*1.4+E.phase)*.04+l*.08;E.mesh.scale.set(A,A,1)}const x=c.pgeo.attributes.position.array,I=c.pdata.length;for(let E=0;E<I;E++){const A=c.pdata[E],F=(r*A.speed+A.off)%1,b=A.a+r*.32+Math.sin(F*6+A.a)*.35,M=A.r*(.35+F*.95)+Math.sin(r*A.wobS+A.a*3)*A.wob*F;x[E*3]=Math.cos(b)*M,x[E*3+1]=F*(25.5+l*2.5),x[E*3+2]=Math.sin(b)*M}c.pgeo.attributes.position.needsUpdate=!0,c.points.material.color.setRGB(.78+l*.22,.98,1-l*.3)}for(const p of e.floaters){const _=p.obj;_.position.y=p.baseY+Math.sin(r*p.speed+p.phase)*p.amp,!(_.isSprite||p.noSpin)&&(p.spin&&(p.spinAxis==="y"?_.rotation.y=p.baseRot+r*p.spin:p.spinAxis==="z"&&(_.rotation.z=p.baseRot+Math.sin(r*p.speed+p.phase)*.15)),p.cardTilt!==void 0&&(_.rotation.z=p.cardTilt+Math.sin(r*.6+p.phase)*.12))}for(const p of e.bannerSway)p.obj.rotation[p.axis]=Math.sin(r*1.9+p.phase)*p.amp+Math.sin(r*4.1+p.phase)*p.amp*.3;e.topStar&&(e.topStar.rotation.y=r*.5),e.roseWindow&&(e.roseWindow.material.emissiveIntensity=1.05+Math.sin(r*2.3)*.15+l*.4);const f=e.plazaCenter;f&&(f.star.rotation.y=r*.85,f.star.position.y=4.35+Math.sin(r*1.6)*.22,f.ring1.rotation.z=r*.55,f.ring2.rotation.z=-r*.4,f.orbiters.rotation.y=r*.65,f.glow.material.opacity=.3+Math.sin(r*2.2)*.06+l*.12);const u=e.ferris;if(u){u.wheel.rotation.z+=s*(u.speed+l*.5),u.hubStar.rotation.z=-u.wheel.rotation.z*2;for(const p of u.gondolas){const _=p.angle+u.wheel.rotation.z;p.obj.position.set(Math.cos(_)*6.4,Math.sin(_)*6.4,0),p.obj.rotation.z=-_+Math.sin(r*2.2+p.angle*3)*.06}}if(e.danceTiles){const p=o.playerPos;for(const _ of e.danceTiles){const g=p&&(p.x-_.x)**2+(p.z-_.z)**2<2.7224999999999997;_.hit=Math.max(0,_.hit-s*2.3),g&&(_.hit=1);const m=.5+.5*Math.sin(r*3.2+_.phase);_.mat.emissiveIntensity=.5+m*.3+_.hit*1.5+l*.15,_.inset.emissiveIntensity=.32+m*.25+_.hit*1.2;const S=1+_.hit*.035;_.mesh.scale.y=S}}if(e.danceEq)for(let p=0;p<e.danceEq.length;p++)e.danceEq[p].scale.y=1+Math.abs(Math.sin(r*7.5+p*1.5))*1.6;if(e.boombox&&(e.boombox.position.y=Math.sin(r*7.5)*.035,e.boombox.rotation.z=Math.sin(r*3.75)*.015),e.notes)for(const p of e.notes){const _=(r*.14+p.phase)%1;p.sprite.position.set(p.x0+Math.sin(r*p.wobS+p.phase*9)*p.wob,3+_*6,p.z0+Math.cos(r*p.wobS*.7+p.phase*5)*p.wob*.5),p.mat.opacity=Math.sin(Math.min(1,_*1.2)*Math.PI)*.85}const d=e.groveFireflies;if(d){const p=d.positions;for(let _=0;_<d.seeds.length;_++){const g=d.seeds[_];p[_*3]=g.x+Math.sin(r*g.s*.5+g.p)*g.r*1.8,p[_*3+1]=g.y+Math.sin(r*g.s+g.p*2)*.7,p[_*3+2]=g.z+Math.cos(r*g.s*.4+g.p*1.3)*g.r*1.8}d.geometry.attributes.position.needsUpdate=!0}const h=e.motes;if(h){const p=h.positions;for(let _=0;_<h.seeds.length;_++){const g=h.seeds[_];p[_*3]=g.x+Math.sin(r*g.s+g.p)*1.6,p[_*3+1]=g.y+Math.sin(r*g.s*1.5+g.p*2.2)*.9,p[_*3+2]=g.z+Math.cos(r*g.s*.8+g.p)*1.6}h.geometry.attributes.position.needsUpdate=!0,h.points.material.opacity=.66+Math.sin(r*1.3)*.1}for(const p of e.clouds)p.sprite.position.x=p.baseX+Math.sin(r*p.speed+p.phase)*12,p.sprite.position.y+=Math.sin(r*.2+p.phase)*.0015},e}function c_(n,e){const t=as(w1(),24,24),i=new ze(new Dt(260,260),new Zt({map:t,roughness:.92,metalness:.06,color:"#b9a8ff"}));i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);const s=b1();function r(l,f,u,d,h,p,_){const g=new Zt({map:as(s,h,p),roughness:.7,metalness:.12,color:"#c5b4ff"}),m=new Dt(u,d);m.rotateX(-Math.PI/2);const S=new ze(m,g);S.position.set(l,.018,f),n.add(S),S.receiveShadow=!0}r(0,-15.4,5.2,14.4,2,5.5),Pi(n,-2.74,.055,-15.4,.1,14.2,"#5cecff"),Pi(n,2.74,.055,-15.4,.1,14.2,"#ff6bc8"),r(0,-24.7,6.2,2.8,2.2,1.1),r(0,15.2,5,15.4,2,5.8),Pi(n,-2.64,.055,15.2,.1,15,"#ff5bc8"),Pi(n,2.64,.055,15.2,.1,15,"#5cecff"),r(-15.4,2,14.4,3.8,5.5,1.5),Pi(n,-15.4,.055,2-2.04,14.2,.1,"#7cffd8"),Pi(n,-15.4,.055,2+2.04,14.2,.1,"#ff7bd0"),r(15.4,2,14.4,3.8,5.5,1.5),Pi(n,15.4,.055,2-2.04,14.2,.1,"#ffd35f"),Pi(n,15.4,.055,2+2.04,14.2,.1,"#ff7bd0");for(const[l,f,u,d]of[[-9.6,2,Math.PI/2,"#8dffe2"],[9.6,2,-Math.PI/2,"#ffe07b"]]){const h=new Ce;h.position.set(l,.07,f),h.rotation.y=u,v(h,new Ke(.3,.75,4),ie(d,1.4),0,.02,0,0,0,0,1,1,.25),n.add(h)}const o=Z("#2a1a66",{roughness:.55,metalness:.2,emissive:"#2d1280",emissiveIntensity:.35});let a=7;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let l=0;l<44;l++){const f=c()*rn,u=30+c()*18,d=Math.cos(f)*u,h=Math.sin(f)*u*.96;if(Math.abs(d)<6&&Math.abs(h)<24||Math.abs(d)>17&&Math.abs(h)<10||h<-42&&Math.abs(d)<36||d<-18&&d>-44&&h>-14&&h<16||d>18&&d<46&&h>-12&&h<15||Math.abs(d)<15&&h>24&&h<44)continue;const p=.7+c()*1.7,_=v(n,new Ke(.35+c()*.45,p,5),o,d,p/2,h,(c()-.5)*.4,c()*rn,(c()-.5)*.4);if(_.castShadow=!0,l%3===0){const g=v(n,new xn(.22,0),ie(l%2?"#6cecff":"#ff6ac8",1.6),d,p*.72,h);g.castShadow=!1}}}function Pi(n,e,t,i,s,r,o){const a=v(n,new Y(s,.045,r),ie(o,.95),e,t,i);return a.material.roughness=.4,a.receiveShadow=!1,a.castShadow=!1,a}function l_(n,e){const t=Z("#32217d",{roughness:.55,metalness:.22});v(n,new be(9,9.22,.36,72),t,0,.18,0).receiveShadow=!0;const i=new Zt({map:as(Vu(),2.4,2.4),roughness:.6,metalness:.15,color:"#d8c8ff"}),s=new ze(new Yt(8.98,72),i);s.rotation.x=-Math.PI/2,s.position.y=.365,s.receiveShadow=!0,n.add(s),v(n,new Ye(8.92,.15,8,80),ie("#ff6ecb",1.25),0,.36,0,Math.PI/2),v(n,new Ye(8.55,.06,6,80),ie("#6ceeff",1.5),0,.385,0,Math.PI/2);const r=new Mt({map:T1(),transparent:!0,opacity:.88,blending:Ht,depthWrite:!1,toneMapped:!1}),o=new ze(new Dt(15.6,15.6),r);o.rotation.x=-Math.PI/2,o.position.y=.385,o.renderOrder=1,n.add(o);const a=new Ce,c=new ze(ii(.82,.36,.34),ie("#ffe27a",2.1));c.position.y=4.35,c.castShadow=!1,a.add(c);const l=new ze(ii(.36,.16,.18),ie("#fff7cf",2.6));l.position.z=.1,c.add(l);const f=new ze(new Ye(1.58,.055,6,44),ie("#63efff",1.6));f.position.y=4.35,f.rotation.x=1.15;const u=new ze(new Ye(2,.042,6,44),ie("#ff72c8",1.5));u.position.y=4.35,u.rotation.set(1,.4,.4),a.add(f,u);const d=at("#ff86d5",8.5,.32);d.position.y=4.35,a.add(d);const h=new Ce;for(let S=0;S<4;S++){const y=S/4*rn,x=v(h,new xn(.22,0),ie(["#67efff","#ff7bd0","#ffe27b","#b48cff"][S],2),Math.cos(y)*2.6,4.35+Math.sin(y*2.1)*.7,Math.sin(y)*2.6,0,0,0,1,1.45,1);x.castShadow=!1}a.add(h),n.add(a),e.plazaCenter={group:a,star:c,ring1:f,ring2:u,glow:d,orbiters:h};const p=new ze(new Yt(7.4,40),new Mt({map:Xs("#ffc56a"),transparent:!0,opacity:.2,blending:Ht,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.39,n.add(p);const _=Z("#3d2b93",{roughness:.58,metalness:.22}),g=Z("#2a1b6c",{roughness:.65,metalness:.18}),m=["#6cecff","#ff6fc9","#ffe17a","#b58cff"];[45,135,225,315].forEach((S,y)=>{const x=S*Math.PI/180,I=Math.cos(x)*12.6,E=Math.sin(x)*12.6,A=m[y];v(n,new be(1,1.25,.55,8),g,I,.275,E),v(n,new be(.86,.95,.24,8),ie(A,.65),I,.66,E),v(n,new be(.5,.64,3.8,10),_,I,2.65,E),v(n,new Ye(.58,.09,6,18),ie(A,1.2),I,4.42,E,Math.PI/2),v(n,new Y(1.36,.36,1.36),_,I,4.78,E),v(n,new xn(.52,0),ie(A,2),I,5.62,E,0,0,0,1,1.35,1);const F=at(A,5.8,.48);F.position.set(I,5.62,E),n.add(F),v(n,new Ke(.36,.55,4),_,I,6.48,E,0,Math.PI/4,0),qt(e,I,E,1.22);const b=x+.12;v(n,new Y(.55,.06,.55),ie(A,1.25),Math.cos(b)*10.9,.05,Math.sin(b)*10.9,0,Math.PI/4,0)})}function f_(n,e){const i=[],s=new Float32Array(720),r=new Float32Array(720),o=[Xt("#ff9bdc"),Xt("#8ff4ff"),Xt("#ffe79a"),Xt("#c4a8ff")];for(let f=0;f<240;f++){const u={x:st(-52,52),y:st(.8,16),z:st(-62,48),p:st(0,rn),s:st(.25,.7)};i.push(u),s[f*3]=u.x,s[f*3+1]=u.y,s[f*3+2]=u.z;const d=o[f%o.length];r[f*3]=d.r,r[f*3+1]=d.g,r[f*3+2]=d.b}const a=new Bt;a.setAttribute("position",new un(s,3)),a.setAttribute("color",new un(r,3));const c=new Nr({map:Jo(),vertexColors:!0,size:.42,transparent:!0,opacity:.72,blending:Ht,depthWrite:!1,sizeAttenuation:!0,fog:!1}),l=new Zo(a,c);l.frustumCulled=!1,n.add(l),e.motes={points:l,seeds:i,positions:s,geometry:a}}function u_(n,e){const t=Z("#261861",{roughness:.78,metalness:.1,flatShading:!0}),i=Z("#342189",{roughness:.7,metalness:.12,flatShading:!0});let s=31;const r=()=>(s=s*48271%2147483647,s/2147483647);for(let o=0;o<26;o++){const a=o/26*rn+r()*.12;if(Math.abs(a-Math.PI*1.5)<.42)continue;const c=60+r()*16,l=Math.cos(a)*c,f=Math.sin(a)*c,u=7+r()*16,d=2.4+r()*3.8,h=v(n,new Ke(d,u,5),o%2?t:i,l,u/2-.5,f,(r()-.5)*.2,r()*rn,(r()-.5)*.2);if(h.castShadow=!1,o%3===0){const p=o%2?"#ff6fca":"#63ecff",_=v(n,new xn(.8+r()*.6,0),ie(p,1.6),l,u*.83,f,0,0,0,1,1.6,1);_.castShadow=!1;const g=at(p,9+r()*5,.3);g.position.set(l,u*.9,f),n.add(g)}}}const Kn=n=>440*Math.pow(2,(n-69)/12),h_=[{root:38,chord:[50,53,57]},{root:34,chord:[46,50,53]},{root:41,chord:[53,57,60]},{root:36,chord:[48,52,55]},{root:38,chord:[50,53,57]},{root:34,chord:[46,50,53]},{root:41,chord:[53,57,60]},{root:36,chord:[48,52,55]}],d_=[[74,null,69,null,77,null,76,74,null,72,null,69,null,65,null,69],[70,null,74,null,77,76,74,null,72,null,70,69,70,null,74,null],[72,null,77,76,74,72,69,null,72,null,74,72,69,null,72,74],[76,null,79,null,76,74,72,76,74,null,72,70,69,67,69,null],[74,77,81,77,79,77,74,72,74,null,69,72,74,77,76,74],[70,null,74,77,79,77,74,null,70,72,74,null,77,76,74,70],[69,72,77,76,74,72,69,72,74,null,77,74,72,74,77,79],[76,79,84,79,76,74,72,74,76,72,69,67,69,72,74,76]],p_=[0,1,2,3,1,0,2,1,0,2,3,2,1,0,1,2];class m_{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.delay=null,this.noiseBuffer=null,this.musicEnabled=!0,this.sfxEnabled=!0,this.step=0,this.stepDur=60/134/4,this.nextTime=0,this.timer=null,this.scheduler=this.scheduler.bind(this)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.86,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicEnabled?.5:0,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.62,this.sfxBus.connect(this.master),this.delay=this.ctx.createDelay(.7),this.delay.delayTime.value=this.stepDur*3;const t=this.ctx.createGain();t.gain.value=.24;const i=this.ctx.createGain();i.gain.value=.18;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=2600,this.delay.connect(s),s.connect(t),t.connect(this.delay),this.delay.connect(i),i.connect(this.master),this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=1,this.delaySend.connect(this.delay);const r=this.ctx.sampleRate,o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let c=0;c<r;c++)a[c]=Math.random()*2-1;this.noiseBuffer=o}catch(t){console.warn("Audio unavailable",t),this.ctx=null}}startMusic(){this.init(),this.ctx&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.timer&&(this.nextTime=this.ctx.currentTime+.08,this.timer=setInterval(this.scheduler,40)))}scheduler(){if(this.ctx)for(;this.nextTime<this.ctx.currentTime+.28;)this.scheduleStep(this.step,this.nextTime),this.step=(this.step+1)%128,this.nextTime+=this.stepDur}setMusicEnabled(e){this.musicEnabled=e,this.musicBus&&this.ctx&&this.musicBus.gain.setTargetAtTime(e?.5:0,this.ctx.currentTime,.08)}setSfxEnabled(e){this.sfxEnabled=e,this.sfxBus&&this.ctx&&this.sfxBus.gain.setTargetAtTime(e?.62:0,this.ctx.currentTime,.04)}scheduleStep(e,t){const i=Math.floor(e/16)%8,s=e%16,{root:r,chord:o}=h_[i];if(s===0)for(const d of o)this.mNote(Kn(d),t,this.stepDur*15,.032,"triangle",this.musicBus,.06,.25);const c=[0,null,0,7,null,0,12,null,0,null,0,7,null,0,12,7][s];if(c!==null){const d=Kn(r+c);this.mNote(d,t,this.stepDur*1.7,.25,"triangle",this.musicBus,.006,.08),this.mNote(d*2,t,this.stepDur*.8,.045,"square",this.musicBus,.004,.04)}const l=Kn(o[p_[s]%o.length]+12),f=s%4===0?.075:.045;this.mNote(l,t,this.stepDur*.9,f,"triangle",this.musicBus,.004,.05),s%8===4&&this.send(this.mNote(l*2,t,this.stepDur*.7,.018,"sine",this.musicBus,.002,.03),.5);const u=d_[i][s];if(u!==null){const d=this.mNote(Kn(u),t,this.stepDur*(s%2===0?1.6:1),.09,"square",this.musicBus,.006,.07,1500);this.send(d,.35)}(s===0||s===8||s===10)&&this.kick(t,s===0?.22:.13),(s===4||s===12)&&this.hat(t,.075,.13),s%2===1&&this.hat(t,.018,.08),(s===2||s===6||s===14)&&this.snare(t,.055)}mNote(e,t,i,s,r="square",o=null,a=.005,c=.08,l=0){if(!this.ctx)return null;const f=this.ctx.createOscillator(),u=this.ctx.createGain();f.type=r,f.frequency.setValueAtTime(e,t);let d=f;if(l){const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.value=l,h.Q.value=1.2,f.connect(h),d=h}return u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+a),u.gain.setValueAtTime(Math.max(2e-4,s),t+Math.max(a,i-c)),u.gain.exponentialRampToValueAtTime(1e-4,t+i+c),d.connect(u),u.connect(o||this.musicBus),f.start(t),f.stop(t+i+c+.03),u}send(e,t=.4){if(!e||!this.delaySend||!this.ctx)return;const i=this.ctx.createGain();i.gain.value=t,e.connect(i),i.connect(this.delaySend)}kick(e,t=.2){const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(130,e),i.frequency.exponentialRampToValueAtTime(42,e+.12),s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.17),i.connect(s),s.connect(this.musicBus),i.start(e),i.stop(e+.2)}hat(e,t=.04,i=.05){if(!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=6200;const o=this.ctx.createGain();o.gain.setValueAtTime(t,e),o.gain.exponentialRampToValueAtTime(1e-4,e+i),s.connect(r),r.connect(o),o.connect(this.musicBus),s.start(e,Math.random()*.6,i+.02)}snare(e,t=.06){if(!this.noiseBuffer)return;const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=1700,s.Q.value=.7;const r=this.ctx.createGain();r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.11),i.connect(s),s.connect(r),r.connect(this.musicBus),i.start(e,Math.random()*.5,.12)}tone(e,t=.12,{type:i="square",vol:s=.16,slideTo:r=0,delay:o=0,dest:a=null,attack:c=.005,release:l=.06}={}){if(!this.ctx||this.ctx.state==="suspended")return;const f=this.ctx.currentTime+o,u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type=i,u.frequency.setValueAtTime(e,f),r&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r),f+t),d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(Math.max(3e-4,s),f+c),d.gain.setValueAtTime(Math.max(3e-4,s),f+Math.max(c,t-l)),d.gain.exponentialRampToValueAtTime(1e-4,f+t+l),u.connect(d),d.connect(a||this.sfxBus),u.start(f),u.stop(f+t+l+.03)}noise(e=.15,{vol:t=.12,freq:i=1200,q:s=.8,type:r="bandpass",slideTo:o=1200,delay:a=0}={}){if(!this.ctx||!this.noiseBuffer||this.ctx.state==="suspended")return;const c=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const f=this.ctx.createBiquadFilter();f.type=r,f.Q.value=s,f.frequency.setValueAtTime(i,c),o!==i&&f.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+e);const u=this.ctx.createGain();u.gain.setValueAtTime(t,c),u.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(f),f.connect(u),u.connect(this.sfxBus),l.start(c,Math.random()*.5,e+.03)}play(e,t={}){if(this.ctx)switch(e){case"ui":this.tone(620,.06,{type:"square",vol:.07}),this.tone(930,.07,{delay:.045,type:"square",vol:.06});break;case"start":[62,65,69,74,77,81].forEach((i,s)=>this.tone(Kn(i),.16,{delay:s*.075,type:"square",vol:.11})),this.noise(.5,{vol:.09,freq:400,slideTo:4e3});break;case"jump":this.tone(330,.16,{type:"square",vol:.11,slideTo:720});break;case"dash":this.noise(.22,{vol:.16,freq:500,slideTo:2800,q:1.4}),this.tone(180,.16,{type:"sawtooth",vol:.06,slideTo:420});break;case"slash":case"slash1":this.noise(.12,{vol:.15,freq:1500,slideTo:520,q:1.1}),this.tone(520,.1,{type:"triangle",vol:.08,slideTo:240});break;case"slash2":this.noise(.12,{vol:.16,freq:1900,slideTo:650,q:1.1}),this.tone(640,.1,{type:"triangle",vol:.08,slideTo:280});break;case"slash3":this.noise(.2,{vol:.2,freq:2400,slideTo:380,q:1.2}),this.tone(330,.22,{type:"sawtooth",vol:.1,slideTo:130});break;case"cast":this.tone(880,.2,{type:"sine",vol:.1,slideTo:1760}),this.tone(1320,.25,{type:"triangle",vol:.06,delay:.04,slideTo:2200});break;case"hit":this.noise(.1,{vol:.2,freq:900,q:.7}),this.tone(150,.12,{type:"square",vol:.16,slideTo:70});break;case"hurt":this.tone(240,.24,{type:"sawtooth",vol:.17,slideTo:80}),this.noise(.16,{vol:.13,freq:600,slideTo:200});break;case"enemyDown":[72,68,63,56].forEach((i,s)=>this.tone(Kn(i),.14,{delay:s*.07,type:"square",vol:.1})),this.noise(.3,{vol:.12,freq:1400,slideTo:180});break;case"pickup":[81,85,88,93].forEach((i,s)=>this.tone(Kn(i),.12,{delay:s*.055,type:"triangle",vol:.15}));break;case"heal":this.tone(523,.2,{type:"sine",vol:.12}),this.tone(784,.3,{type:"sine",vol:.1,delay:.09});break;case"talk":{const i=480+Math.random()*220;this.tone(i,.045,{type:"square",vol:.035});break}case"advance":this.tone(720,.06,{type:"triangle",vol:.07});break;case"place":this.tone(392,.08,{type:"triangle",vol:.14}),this.tone(587,.12,{type:"triangle",vol:.13,delay:.06}),this.noise(.08,{vol:.06,freq:2200});break;case"remove":this.tone(440,.1,{type:"triangle",vol:.11,slideTo:180}),this.noise(.1,{vol:.08,freq:1100,slideTo:400});break;case"bounce":this.tone(190,.24,{type:"sine",vol:.2,slideTo:720});break;case"deny":this.tone(160,.11,{type:"square",vol:.1}),this.tone(130,.14,{type:"square",vol:.1,delay:.09});break;case"talkOpen":this.tone(520,.08,{type:"triangle",vol:.08}),this.tone(700,.1,{type:"triangle",vol:.07,delay:.06});break;case"fanfare":[62,66,69,74,78,81,86].forEach((i,s)=>this.tone(Kn(i),.3,{delay:s*.11,type:"square",vol:.11})),[50,57,62].forEach(i=>this.tone(Kn(i),1,{delay:.78,type:"triangle",vol:.12})),this.noise(.7,{vol:.08,freq:900,slideTo:5e3});break;case"fountain":this.noise(.9,{vol:.14,freq:220,slideTo:2800,q:.5}),[50,57,62,66,69,74,78,81,86].forEach((i,s)=>this.tone(Kn(i),.5,{delay:.25+s*.07,type:"triangle",vol:.1}));break;case"confirm":this.tone(660,.08,{type:"square",vol:.08}),this.tone(990,.12,{type:"square",vol:.08,delay:.07});break}}}const Pe=new m_,Ge=n=>document.getElementById(n),Dn=Math.PI*2,Sn=(n,e,t)=>Math.max(e,Math.min(t,n)),on=(n,e)=>n+Math.random()*(e-n),cs=(n,e,t)=>{let i=e-n;return i=Math.atan2(Math.sin(i),Math.cos(i)),n+i*t},Of={kris:"♥",susie:"♠",ralsei:"✦"},g_={star:"★",tree:"♣",card:"♠",crystal:"◆",boombox:"♫",bounce:"⤒"},fl={star:.9,tree:1.05,card:.76,crystal:.82,boombox:1.05,bounce:1.16},zf=80,Xu={plaza:{name:"RADIANT PLAZA",sub:"Where every path begins",color:"#ffe08a"},fountain:{name:"FOUNTAIN COURTYARD",sub:"A geyser of pure wishlight",color:"#7fefff"},castle:{name:"CARD CASTLE GATES",sub:"Five ribbons seal the way within",color:"#d3b3ff"},grove:{name:"COTTON-CANDY GROVE",sub:"Sweet trees and softer thoughts",color:"#9bffe2"},carnival:{name:"CARD CARNIVAL",sub:"Games, fortunes and a sky-wheel",color:"#ffd980"},arcade:{name:"NEON ARCADE",sub:"Dance floor hums, cabinets sing",color:"#ff8bd8"}},ul=[{title:"HEART BEAT",color:"#ff5fc6",speed:.8,zone:.27,desc:"Stop the pulse right in the glowing pocket!"},{title:"SPADE RUN",color:"#5de9ff",speed:.94,zone:.22,desc:"A quicker dash — catch the cyan sweet spot!"},{title:"STAR DASH",color:"#ffd65c",speed:1.08,zone:.18,desc:"Fastest needle in the arcade. Precision pays!"}],v_=[["spade",-6.5,15.5],["diamond",7.2,16],["heart",-14,-15],["club",15,-14],["spade",-25.5,1.5],["diamond",24.5,-.5],["heart",31.5,8],["club",-35,6.5],["club",33.5,.5],["spade",-6.8,36.6],["heart",5.8,20.5],["diamond",-3.5,43.2],["knight",-8.4,-45.5]],__=[[-5.8,6.2,1],[6,5.2,1],[-6.8,-5.8,1],[6.8,-5.8,1],[0,10.4,1],[.8,-13.5,1],[-3.2,-20.5,1],[-4,-23.3,1],[4.2,-23.3,1],[-13.6,-31,2],[13.6,-31,2],[-6.4,-44.6,1],[6.4,-44.6,1],[-19.5,-47,2],[19.5,-47,2],[-27,-44,2],[27,-44,2],[-24,3.5,1],[-33.5,-6.5,1],[-34.5,9.5,1],[-25.5,10.5,1],[-29,5.4,1],[-29,-4.2,1],[-23,-4,1],[25,-.5,1],[33,4.4,1],[27,7.5,1],[36,-1.5,1],[22.5,8.2,1],[30.5,10,2],[-7.2,28,1],[7.2,28,1],[-6.5,37.8,1],[5.8,37.5,1],[0,34.5,1],[-11,31.5,1],[11,31.5,1],[-3.5,25.8,1],[3.5,25.8,1]],x_=[[5.5,7.2],[-6.5,-11],[7.6,-43.4],[-25.5,8.4],[31,4],[6.8,27.6],[-6.5,38.2]],Bf=[["THE STAR","A wish you have not spoken yet is already listening. Keep a few Star Shards handy for the road."],["THE FOUNTAIN","Something luminous waits for a friendly nudge. Head north past the plaza and say hello to the water."],["THE SPADE","A round hero with a big heart is closer than you think. Kindness is the best cheat code."],["THE MOON","Tonight the sky is on your side. Drag the camera upward now and then — the moons are watching."],["THE WHEEL","Fortune favours those who build. Press B and leave a little starlight in your wake."]],y_=Ge("game"),On=new M1({antialias:!0,powerPreference:"high-performance"});On.setPixelRatio(Math.min(window.devicePixelRatio||1,2));On.setSize(window.innerWidth,window.innerHeight);On.shadowMap.enabled=!0;On.shadowMap.type=eu;On.toneMapping=nu;On.toneMappingExposure=1.18;On.outputColorSpace=gn;y_.appendChild(On.domElement);const mi=On.domElement,Gt=new Yd,nn=new An(55,window.innerWidth/window.innerHeight,.1,520),bt=a_(Gt),L={started:!1,paused:!1,menuHero:"kris",activeId:"kris",mode:"play",buildIndex:0,colorIndex:0,variant:0,shards:0,kills:0,placedTotal:0,visited:new Set,currentRegion:null,locationTime:0,flags:{fountain:!1,arcadeWin:!1,dance:!1,tarot:!1,prize:!1,gate:!1,allDone:!1,builtHint:!1,firstBlood:!1},arcade:{active:!1,phase:"idle",kind:0,value:0,dir:1,speed:.85,tries:0,hits:0,pauseT:0,zoneStart:.55,zoneEnd:.82},danceTime:0,danceNoteT:0,danceResetT:0,danceCombo:0,followerSpeed:{},followerYaw:{},pickupRespawnT:12,uiPulse:{}},zn={};for(const n of ai)zn[n]={hp:hn[n].maxHp,maxHp:hn[n].maxHp};const N={pos:new P(0,.37,7),yaw:Math.PI,vy:0,grounded:!0,speed:0,kx:0,kz:0,dashT:0,dashCd:0,dashDirX:0,dashDirZ:-1,jumpCd:0,attackT:0,attackCd:0,invuln:0,cheerT:0,switchCd:0},ft={yaw:0,pitch:.38,dist:13.5,look:new P(0,2.4,7)};let Bo=!0;const jn=new P,Bi={};for(const n of ai){const e=F1(n);Gt.add(e.group),Bi[n]=e,L.followerSpeed[n]=0,L.followerYaw[n]=Math.PI}const hl=[],ko=[],fs=[],ns=[],qn=[],Ns=[],To=[];let Eo=0;const sn=new Set,zt={x:0,y:0,joyId:null};let Ho=null;const yt=new P;let tn=null,Cr=!1;const Ga=new xe;let Fs=!1;const Va=new z0;new gi(new P(0,1,0),0);const Ii=new P;let Pt=0,Wa=1;const M_=new O0,ee={menu:Ge("menu"),hud:Ge("hud"),heroCard:Ge("heroCard"),heroSuit:Ge("heroSuit"),heroName:Ge("heroName"),heroTitle:Ge("heroTitle"),hpFill:Ge("hpFill"),hpText:Ge("hpText"),partyPips:Ge("partyPips"),shardsVal:Ge("shardsVal"),shadowCount:Ge("shadowCount"),buildCount:Ge("buildCount"),danceCount:Ge("danceCount"),questList:Ge("questList"),questToggle:Ge("questToggle"),questPanel:Ge("questPanel"),locationBanner:Ge("locationBanner"),locationName:Ge("locationName"),locationSub:Ge("locationSub"),toast:Ge("toast"),minimap:Ge("minimap"),btnMusic:Ge("btnMusic"),btnSfx:Ge("btnSfx"),btnHelp:Ge("btnHelp"),prompt:Ge("prompt"),promptText:Ge("promptText"),hintBar:Ge("hintBar"),buildPanel:Ge("buildPanel"),buildTypeLabel:Ge("buildTypeLabel"),buildPrev:Ge("buildPrev"),buildNext:Ge("buildNext"),buildItems:Ge("buildItems"),buildColors:Ge("buildColors"),buildPlace:Ge("buildPlace"),buildUndo:Ge("buildUndo"),buildExit:Ge("buildExit"),dialog:Ge("dialog"),dialogBadge:Ge("dialogBadge"),dialogSpeaker:Ge("dialogSpeaker"),dialogText:Ge("dialogText"),dialogNext:Ge("dialogNext"),damageFlash:Ge("damageFlash"),arcade:Ge("arcade"),arcadeTitle:Ge("arcadeTitle"),arcadeDesc:Ge("arcadeDesc"),arcadeZone:Ge("arcadeZone"),arcadeMarker:Ge("arcadeMarker"),arcadeTries:Ge("arcadeTries"),arcadeHits:Ge("arcadeHits"),arcadeResult:Ge("arcadeResult"),arcadeStop:Ge("arcadeStop"),arcadeClose:Ge("arcadeClose"),pause:Ge("pause"),pauseResume:Ge("pauseResume"),pauseMusic:Ge("pauseMusic"),pauseSfx:Ge("pauseSfx"),pauseHome:Ge("pauseHome"),joyBase:Ge("joyBase"),joyKnob:Ge("joyKnob"),startBtn:Ge("startBtn")},Di=document.createElement("div");Di.className="combo hidden";ee.hud.appendChild(Di);const Rr=[];let Ao=0,go=0;function Vt(n,e=""){Rr.length>4||Rr.push({html:n,icon:e})}function kf(){const n=Rr.shift();n&&(ee.toast.innerHTML=(n.icon?`<span style="color:var(--gold)">${n.icon}</span> `:"")+n.html,ee.toast.classList.add("show"),Ao=2.6)}function S_(n){Ao>0?(Ao-=n,Ao<=0&&(ee.toast.classList.remove("show"),go=.28)):go>0?(go-=n,go<=0&&Rr.length&&kf()):Rr.length&&kf()}const et={active:!1,queue:[],line:null,shown:0,onClose:null,blipAcc:0};function Cn(n,e=null){!n||!n.length||(et.queue=n.map(t=>typeof t=="string"?{speaker:"",color:"#ffd76a",text:t}:t),et.onClose=e,et.active=!0,N.attackT=0,N.dashT=0,N.cheerT=0,sn.clear(),document.body.classList.add("talking"),ee.dialog.classList.remove("hidden"),qu())}function qu(){const n=et.queue.shift();if(!n){Go();return}et.line=n,et.shown=0,et.blipAcc=0,dl(),Pe.play("talkOpen")}function dl(){const n=et.line;if(!n)return;const e=n.speaker||"";ee.dialogSpeaker.textContent=e||" ",ee.dialogSpeaker.style.setProperty("--sp",n.color),ee.dialogBadge.textContent=e?e[0]:"✦",ee.dialogBadge.style.background=`linear-gradient(135deg, ${n.color}, #ff8ad0)`;const t=Math.floor(et.shown);ee.dialogText.textContent=n.text.slice(0,t),ee.dialogNext.style.opacity=t>=n.text.length?"1":"0.25"}function w_(n){if(!et.active||!et.line)return;const e=et.line.text;et.shown<e.length&&(et.shown=Math.min(e.length,et.shown+n*64),et.blipAcc-=n,et.blipAcc<=0&&(et.blipAcc=.085,Pe.play("talk")),dl())}function Co(){if(et.active){if(!et.line){Go();return}if(et.shown<et.line.text.length){et.shown=et.line.text.length,dl(),Pe.play("advance");return}Pe.play("advance"),et.queue.length?qu():Go()}}function Go(){et.active=!1,et.line=null,et.onClose=null,et.queue=[],ee.dialog.classList.add("hidden"),document.body.classList.remove("talking")}function ea(n){n&&(n.classList.remove("pulse"),n.offsetWidth,n.classList.add("pulse"))}function b_(n=!1){ee.shardsVal.textContent=L.shards,n&&ea(ee.shardsVal)}function Si(n){L.shards=Math.max(0,L.shards+n),b_(n>0)}function Hi(){const n=hn[L.activeId],e=zn[L.activeId];ee.heroName.textContent=n.name,ee.heroTitle.textContent=n.title,ee.heroSuit.textContent=Of[L.activeId]||"♥",ee.heroSuit.style.setProperty("--c",n.color);const t=Sn(e.hp/e.maxHp*100,0,100);ee.hpFill.style.width=t+"%",ee.hpFill.classList.toggle("low",t<30),ee.hpText.textContent=`${Math.ceil(e.hp)} / ${e.maxHp}`,ee.partyPips.innerHTML=ai.map(i=>{const s=hn[i],r=zn[i],o=Sn(r.hp/r.maxHp*100,0,100);return`<div class="pip ${i===L.activeId?"active":""}" data-hero="${i}" style="--c:${s.color}" title="${s.name} · ${Math.ceil(r.hp)}/${r.maxHp} HP"><span>${Of[i]}</span><div class="pip-bar"><i style="width:${o}%"></i></div></div>`}).join("")}function ta(){ee.shadowCount.textContent=L.kills,ee.buildCount.textContent=L.placedTotal,ee.danceCount.textContent=L.danceCombo}function na(n){for(const e of ai){const t=zn[e];t.hp=Math.min(t.maxHp,t.hp+n)}Hi()}function T_(){ee.damageFlash.classList.add("hit"),ee.heroCard.classList.remove("shake"),ee.heroCard.offsetWidth,ee.heroCard.classList.add("shake"),window.setTimeout(()=>ee.damageFlash.classList.remove("hit"),130)}const Vo=[{id:"explore",label:"Visit all 6 districts",max:6,get:()=>L.visited.size,reward:8},{id:"fountain",label:"Attune to the fountain",max:1,get:()=>L.flags.fountain?1:0,reward:6},{id:"build",label:"Place 3 creations in build mode",max:3,get:()=>Math.min(3,L.placedTotal),reward:6},{id:"shadows",label:"Banish 5 shadow enemies",max:5,get:()=>Math.min(5,L.kills),reward:8},{id:"arcade",label:"Win a round at the arcade",max:1,get:()=>L.flags.arcadeWin?1:0,reward:5},{id:"dance",label:"Groove on the neon dance floor",max:1,get:()=>L.flags.dance?1:0,reward:5}];function wi(n=!0){let e="";const t=[];for(const i of Vo){const s=Math.min(i.max,i.get()),r=s>=i.max;r&&!i.done&&(i.done=!0,n&&t.push(i)),e+=`<li class="${r?"done":""}"><span class="q-check">${r?"✔":"○"}</span><span class="q-label">${i.label}</span><span class="q-count">${s}/${i.max}</span></li>`}if(ee.questList.innerHTML=e,n&&t.length){const i=t.reduce((s,r)=>s+r.reward,0);Si(i),Pe.play("pickup"),Vt(`Wish granted! <b>+${i} ✦</b>`,"✦")}n&&Vo.every(i=>i.done)&&!L.flags.allDone&&(L.flags.allDone=!0,Si(10),Pe.play("fanfare"),Vt("Every wish complete! <b>+10 ✦</b> — the castle seal is listening...","★"))}function E_(n){const e=Xu[n];e&&(ee.locationName.textContent=e.name,ee.locationSub.textContent=e.sub,ee.locationName.style.color=e.color,ee.locationBanner.classList.add("show"),L.locationTime=3.4)}function A_(n){L.locationTime>0&&(L.locationTime-=n,L.locationTime<=0&&ee.locationBanner.classList.remove("show"))}function Ys(){const n=Pe.musicEnabled,e=Pe.sfxEnabled;ee.btnMusic.textContent=n?"♪ MUSIC":"♪ MUTED",ee.btnMusic.classList.toggle("off",!n),ee.btnSfx.textContent=e?"SFX":"SFX OFF",ee.btnSfx.classList.toggle("off",!e),ee.pauseMusic.textContent=`MUSIC: ${n?"ON":"OFF"}`,ee.pauseSfx.textContent=`SFX: ${e?"ON":"OFF"}`,ee.pauseMusic.classList.toggle("off",!n),ee.pauseSfx.classList.toggle("off",!e)}function Xa(n){Pe.init();const e=!Pe.musicEnabled;Pe.setMusicEnabled(e),e&&Pe.startMusic(),Ys(),e&&Pe.play("ui"),L.started&&Vt(e?"Music on — enjoy the dark-world waltz.":"Music muted.","♪")}function qa(n){Pe.init();const e=!Pe.sfxEnabled;Pe.setSfxEnabled(e),Ys(),e&&Pe.play("ui"),L.started&&Vt(e?"Sound effects on.":"Sound effects muted.","♪")}function Yu(){document.querySelectorAll(".hero-pick").forEach(n=>{n.classList.toggle("selected",n.dataset.hero===L.menuHero)})}function C_(){const n=[{id:"lancer",name:"LANCER",build:k1,x:-5.2,z:6.9,yaw:2,r:.95,lines:()=>[{speaker:"LANCER",color:"#6ec0ff",text:"Hah! Another wanderer enters the dark! I am Lancer — soon-to-be-famous, extremely round prince of mischief!"},{speaker:"LANCER",color:"#6ec0ff",text:"The Fountain up north is leaking pure wishlight into the sky. Very dramatic. Very sparkly. You should go poke it!"},{speaker:"LANCER",color:"#6ec0ff",text:"If spooky shadows bounce at you, give 'em a bonk with F! And press Q to swap leaders whenever you like."}]},{id:"rouxls",name:"ROUXLS KAARD",build:H1,x:5.1,z:-24.3,yaw:-.6,r:.85,lines:()=>[{speaker:"ROUXLS KAARD",color:"#ffd36e",text:"Halt! Thou standest before the majestic Card Castle, whose gates are bound by five ribbons of light!"},{speaker:"ROUXLS KAARD",color:"#ffd36e",text:"To break the seal? Oh, 'tis simple. Complete every wish upon thy list and the ribbons shall sing for thee. Probably. I am a puzzle master, not a locksmith."},{speaker:"ROUXLS KAARD",color:"#ffd36e",text:"Now shoo! I must practice mine heroic pose in private. ...Thou mayest tell everyone it looked effortless."}]},{id:"hathy",name:"HATHY",build:G1,x:-23.7,z:6.2,yaw:2.5,r:.9,lines:()=>[{speaker:"HATHY",color:"#ff9ad6",text:"Hathy likes this grove. The big fluffy tree hums when the fireflies come out."},{speaker:"HATHY",color:"#ff9ad6",text:"If you are tired, rest under its branches. Hathy will make sure nobody sneezes on you."},{speaker:"HATHY",color:"#ff9ad6",text:"Also... the lollipop trees are not for licking. Hathy learned that the hard way."}]}];for(const e of n){const t=e.build(),i=bt.groundHeightAt(e.x,e.z);t.group.position.set(e.x,i,e.z),t.group.rotation.y=e.yaw,Gt.add(t.group),bt.colliders.push({type:"circle",x:e.x,z:e.z,r:e.r,npc:!0});const s={...e,rig:t,baseY:i,phase:Math.random()*6,playerYaw:e.yaw,rigYaw:e.yaw};hl.push(s),ko.push({id:"npc_"+e.id,x:e.x,z:e.z,r:3.8,label:()=>`Talk to ${e.name}`,action:()=>{Pe.play("talkOpen"),Cn(e.lines())}})}}function Zu(n){for(const e of hl){const t=N.pos.x-e.x,i=N.pos.z-e.z,s=Math.hypot(t,i);L.started&&s<7.5?(e.playerYaw=Math.atan2(t,i),e.rigYaw=cs(e.rigYaw,e.playerYaw,1-Math.exp(-n*4.5))):e.rigYaw=cs(e.rigYaw,e.yaw,1-Math.exp(-n*1.5)),e.rig.group.rotation.y=e.rigYaw,e.rig.visual&&(e.rig.visual.position.y=Math.sin(Pt*1.7+e.phase)*.045)}}function R_(){const n=bt.targetEnergy<.5;bt.setFountainOvercharged(n);const e=!L.flags.fountain;L.flags.fountain=!0,na(999),Pe.play(n?"fountain":"confirm"),yn(new P(0,1.8,-35),n?"#ffe27a":"#7fefff",2,15,.9),Jt(new P(0,7.5,-33),n?"#ffe27a":"#8ff4ff",20,8,1,1.7),Cn(n?[{speaker:"THE FOUNTAIN",color:"#ffe27a",text:e?"The geyser swells and turns liquid gold! Warm wishlight washes over the courtyard — and every ache in your party melts away.":"Liquid gold surges upward again. The whole plaza glows warmer, and your party is fully healed."},{speaker:"THE FOUNTAIN",color:"#ffe27a",text:"The sky blushes amber and rose. Somewhere beyond the clouds, the sealed castle gates seem to hum a little louder."}]:[{speaker:"THE FOUNTAIN",color:"#7fefff",text:"The Fountain settles back into cool cyan ripples. It still hums softly, as if waiting for your next wish."}]),wi(),ta()}function P_(){if(Vo.every(t=>t.done)&&!L.flags.gate){L.flags.gate=!0,Si(10),Pe.play("fountain"),Jt(new P(0,8,-55.5),"#ffe27a",24,9,1.2,1.9),yn(new P(0,3.2,-55.5),"#ffd76a",2,15,.9),Cn([{speaker:"THE SEALED GATE",color:"#ff8bd8",text:"The five ribbons shimmer, recognise your completed wishes, and unravel into starlight! +10 ✦"},{speaker:"THE SEALED GATE",color:"#ff8bd8",text:'"The way within is not quite ready," whispers a warm voice from beyond the gate. "You already carry a world worth shaping. Go and build it."'},{speaker:"NARRATOR",color:"#ffd76a",text:"Free to roam forever, you are! Keep exploring, keep building, and keep dancing under the moons."}]);return}if(L.flags.gate){Cn([{speaker:"THE SEALED GATE",color:"#ff8bd8",text:"The gate glows softly, content. Starlight still drifts from where the ribbons used to be."}]);return}const e=Vo.filter(t=>!t.done).length;Cn([{speaker:"THE SEALED GATE",color:"#ff8bd8",text:"Five ribbons of pink light bind the Card Castle gate. They pulse when you come near, like they are reading your wishes."},{speaker:"THE SEALED GATE",color:"#ff8bd8",text:`${e} wish${e===1?"":"es"} still shimmer${e===1?"s":""} on your Wish List. Complete them all and return — the ribbons will know what to do.`}])}function I_(){na(999),Pe.play("heal"),Jt(new P(-28.6,5.6,1),"#9fffe1",14,4.5,.9,1.4),yn(new P(-29,.4,1),"#ff9ad6",1.5,7,.8),Cn([{speaker:"COTTON TREE",color:"#ff9ad6",text:"You lean against the giant fluffy trunk. It smells faintly of strawberry clouds, and every worry loosens its grip."},{speaker:"COTTON TREE",color:"#ff9ad6",text:"A warm breeze drifts through the grove. Your whole party is fully healed. Hathy nods approvingly."}])}function L_(){const n=Bf[Math.floor(Math.random()*Bf.length)];let e=!1;L.flags.tarot?Pe.play("confirm"):(L.flags.tarot=!0,e=!0,Si(3),Pe.play("pickup"));const t=[{speaker:"LOVE TAROT",color:"#ff7ac8",text:`The cards whisper: ${n[0]}! ${n[1]}`}];e?t.push({speaker:"LOVE TAROT",color:"#ff7ac8",text:"A first-reading gift! Three Star Shards slip out of the deck sleeve. Spend them well, darling."}):t.push({speaker:"LOVE TAROT",color:"#ff7ac8",text:"The cards are fond of repeat visitors. Come back whenever you need a nudge in the right direction!"}),Cn(t)}function D_(){if(L.flags.prize){Cn([{speaker:"PRIZE BOOTH",color:"#5fe8ff",text:"The Lucky Charm already sparkles on your whole party! Wear it proudly — and tell your friends!"}]);return}if(L.shards<3){Pe.play("deny"),Cn([{speaker:"PRIZE BOOTH",color:"#5fe8ff",text:`Ooh, so close! Come back with 3 ✦ and I'll trade you the Lucky Charm — plus 15 max HP for every hero, permanently. You have ${L.shards} ✦.`}]);return}Si(-3),L.flags.prize=!0;for(const n of ai)zn[n].maxHp+=15,zn[n].hp+=15;Hi(),Pe.play("fanfare"),Jt(new P(N.pos.x,N.pos.y+2.2,N.pos.z),"#ffe27a",16,6,.8,1.4),Cn([{speaker:"PRIZE BOOTH",color:"#5fe8ff",text:"One Lucky Charm, fresh off the top shelf! Every hero in your party gains +15 max HP — permanently!"},{speaker:"PRIZE BOOTH",color:"#5fe8ff",text:"Look at those shiny health bars! That was 3 ✦ very well spent."}])}function U_(){Cn([{speaker:"BIG TOP",color:"#ffd36a",text:"You peek through the curtain. Inside the big top, paper stars hang from invisible strings and a tiny carousel turns all by itself."},{speaker:"BIG TOP",color:"#ffd36a",text:'A sign reads: "Out to lunch — back after the Ferris wheel stops spinning." It is definitely still spinning.'}])}function N_(){et.active||(N.cheerT=1.5,L.flags.dance=!0,Pe.play("confirm"),yn(new P(N.pos.x,N.pos.y+.2,N.pos.z),"#ff7ac8",.5,3.6,.5),wi(),Vt("Dance moves activated!","♫"))}function F_(){Pe.init();const n=!Pe.musicEnabled;Pe.setMusicEnabled(n),n&&Pe.startMusic(),Ys(),Pe.play("ui"),Vt(n?"The giant boombox drops the beat!":"Boombox on standby — music muted.","♫")}function O_(){ko.push({id:"fountain",x:0,z:-35,r:14.2,label:()=>"Attune to the Fountain",action:R_},{id:"castle",x:0,z:-52,r:4.8,label:()=>"Inspect the sealed gate",action:P_},{id:"tree",x:-30.2,z:.6,r:5,label:()=>"Rest under the cotton tree",action:I_},{id:"tent",x:28.2,z:-1.2,r:3,label:()=>"Peek inside the big top",action:U_},{id:"tarot",x:23.4,z:10.2,r:4.9,label:()=>"Get a reading at Love Tarot",action:L_},{id:"prize",x:34.4,z:10.6,r:4.9,label:()=>L.flags.prize?"Chat with the prize clerk":"Trade 3 ✦ for the Lucky Charm",action:D_},{id:"dance",x:0,z:30.9,r:5.2,label:()=>"Bust a dance move",action:N_},{id:"boombox",x:10.3,z:36.2,r:3.8,label:()=>Pe.musicEnabled?"Toggle the boombox music":"Wake the boombox music",action:F_});const n=[-8.8,0,8.8];ul.forEach((e,t)=>{ko.push({id:"arcade"+t,x:n[t],z:39.5,r:3.3,label:()=>`Play ${e.title}`,action:()=>nh(t)})})}function Jt(n,e,t=8,i=5,s=.5,r=1){for(let o=0;o<t;o++){const a=at(e,r,.95);a.position.copy(n);const c=Math.random()*Dn,l=on(-.35,1),f=Math.sqrt(Math.max(.05,1-l*l)),u=i*on(.45,1.15),d=new P(Math.cos(c)*f*u,l*u+1.2,Math.sin(c)*f*u);Gt.add(a),Ns.push({kind:"sprite",obj:a,vel:d,life:s*on(.75,1.15),maxLife:s,size:r,opacity:.95,gravity:-3.2})}}function yn(n,e,t=.5,i=3,s=.45){const r=new Mt({color:e,transparent:!0,opacity:.85,side:gt,blending:Ht,depthWrite:!1,toneMapped:!1}),o=new ze(new zi(.93,1,48),r);o.position.copy(n),o.rotation.x=-Math.PI/2,o.scale.setScalar(t),Gt.add(o),Ns.push({kind:"ring",obj:o,life:s,maxLife:s,startScale:t,endScale:i,opacity:.85})}function Ku(n){for(let e=Ns.length-1;e>=0;e--){const t=Ns[e];t.life-=n;const i=Sn(1-t.life/t.maxLife,0,1);if(t.life<=0){Gt.remove(t.obj),t.kind==="slash"?t.obj.traverse(s=>{s.isMesh&&(s.geometry.dispose(),s.material.dispose())}):(t.obj.material&&t.obj.material.dispose(),t.kind==="ring"&&t.obj.geometry&&t.obj.geometry.dispose()),Ns.splice(e,1);continue}if(t.kind==="sprite")t.vel.y+=t.gravity*n,t.obj.position.addScaledVector(t.vel,n),t.obj.scale.setScalar(t.size*(.65+i*.8)),t.obj.material.opacity=t.opacity*Math.pow(1-i,1.25);else if(t.kind==="slash"){const s=1-Math.pow(1-i,2.2);t.obj.scale.setScalar(.78+s*.42),t.obj.position.y+=n*.8,t.obj.traverse(r=>{r.isMesh&&r.material&&(r.material.opacity=t.opacity*(1-i))})}else{const s=1-Math.pow(1-i,2.4);t.obj.scale.setScalar(t.startScale+(t.endScale-t.startScale)*s),t.obj.material.opacity=t.opacity*(1-i)}}}function z_(n){const e=document.createElement("canvas");e.width=128,e.height=28;const t=new wu(e);t.colorSpace=gn;const i=new Ur({map:t,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}),s=new Yo(i);return s.renderOrder=12,n.barCanvas=e,n.barCtx=e.getContext("2d"),n.barTex=t,n.bar=s,s}function pl(n){const e=n.barCtx;if(!e)return;e.clearRect(0,0,128,28);const s=(o,a,c,l,f)=>{e.beginPath(),e.moveTo(o+f,a),e.arcTo(o+c,a,o+c,a+l,f),e.arcTo(o+c,a+l,o,a+l,f),e.arcTo(o,a+l,o,a,f),e.arcTo(o,a,o+c,a,f),e.closePath()};s(3,5,122,18,9),e.fillStyle="rgba(10,5,30,0.86)",e.fill(),e.lineWidth=2,e.strokeStyle=n.def.boss?"#ffd76a":"rgba(255,255,255,0.65)",e.stroke();const r=Sn(n.hp/n.maxHp,0,1);r>0&&(s(7,9,114*r,10,5),e.fillStyle=n.def.boss?"#ffcf4d":n.def.color,e.fill(),s(9,11,Math.max(0,110*r-4),3,1.5),e.fillStyle="rgba(255,255,255,0.34)",e.fill()),n.barTex&&(n.barTex.needsUpdate=!0)}function B_(){for(const[n,e,t]of v_){const i=kc[n],s=V1(n),r=bt.groundHeightAt(e,t);s.group.position.set(e,r,t),bt.resolveCollisions(s.group.position,i.radius*.7),s.group.position.y=bt.groundHeightAt(s.group.position.x,s.group.position.z),Gt.add(s.group);const o={type:n,def:i,rig:s,hp:i.hp,maxHp:i.hp,alive:!0,aggro:!1,attackCd:on(.4,1.4),windup:0,windupMax:.42,hitFlash:0,phase:Math.random()*6,respawnT:0,radius:i.radius,spawn:new P().copy(s.group.position),pos:s.group.position,bar:null,barCanvas:null,barCtx:null,barTex:null},a=z_(o);a.position.y=i.barHeight+.65,a.scale.set(i.boss?3.1:2.15,i.boss?.68:.47,1),s.group.add(a),a.visible=!!i.boss,pl(o),fs.push(o)}}function k_(n){n.alive=!0,n.hp=n.maxHp,n.aggro=!1,n.windup=0,n.hitFlash=0,n.attackCd=on(.5,1.3),n.respawnT=0,n.pos.copy(n.spawn),n.rig.group.visible=!0,n.rig.visual.scale.setScalar(1),n.rig.visual.position.set(0,0,0),n.rig.visual.rotation.set(0,0,0),n.rig.group.rotation.set(0,0,0),n.bar.visible=!!n.def.boss,pl(n),yn(new P(n.pos.x,n.pos.y+.25,n.pos.z),n.def.color,.5,3.6,.6),Jt(new P(n.pos.x,n.pos.y+1.6,n.pos.z),n.def.color,9,4.5,.5,1.1)}function H_(n){n.alive=!1,n.aggro=!1,n.windup=0,n.respawnT=n.def.boss?34:17,n.rig.group.visible=!1,n.bar.visible=!1,Pe.play("enemyDown");const e=new P(n.pos.x,n.pos.y+1.8,n.pos.z);if(Jt(e,n.def.color,n.def.boss?30:16,n.def.boss?10:7.5,n.def.boss?1.2:.8,n.def.boss?1.9:1.35),yn(new P(n.pos.x,n.pos.y+.3,n.pos.z),n.def.color,.7,n.def.boss?11:6,n.def.boss?.9:.6),L.kills++,ee.shadowCount.textContent=L.kills,ea(ee.shadowCount),wi(),n.def.boss){for(let t=0;t<12;t++)Ui("shard",n.spawn.x+on(-3,3),3,n.spawn.z+on(-3,3),2,!0);Ui("candy",n.spawn.x-1.5,3,n.spawn.z+1.5,35,!0),Ui("candy",n.spawn.x+1.5,3,n.spawn.z-1.5,35,!0)}else{const t=2+(Math.random()<.5?1:0);for(let i=0;i<t;i++)Ui("shard",n.spawn.x+on(-1.4,1.4),2.6,n.spawn.z+on(-1.4,1.4),1,!0);Math.random()<.34&&Ui("candy",n.spawn.x+on(-1,1),2.6,n.spawn.z+on(-1,1),30,!0)}Vt(`${n.def.name} banished!`,n.def.boss?"★":"✦")}function ju(n,e,t,i){n.hp=Math.max(0,n.hp-e),n.hitFlash=.2,n.aggro=!0;const s=Math.hypot(t,i)||1,r=n.def.boss?.28:.75;n.pos.x+=t/s*r,n.pos.z+=i/s*r,bt.resolveCollisions(n.pos,n.radius*.8),pl(n),n.bar.visible=!0;const o=new P(n.pos.x,n.pos.y+n.def.barHeight*.62,n.pos.z);Jt(o,n.def.color,6,4.8,.35,.95),yn(new P(n.pos.x,n.pos.y+.25,n.pos.z),n.def.color,.5,2.4,.28),Pe.play("hit"),n.hp<=0&&H_(n)}const Hc=[],G_=new xn(.28,0),V_=new xn(.14,0);function W_(n=1){const e=new Ce,t=n>=2?"#ffe27a":"#ff8bd8",i=v(e,G_,ie(t,1.9,{roughness:.2,metalness:.25}),0,0,0,0,0,0,1,1.5,1);v(e,V_,ie("#fff6cf",2.2),0,0,.05,0,0,0,1,1.4,1);const s=new ze(new Ye(.42,.03,6,20),ie(t,1.7));s.rotation.x=Math.PI/2,e.add(s);const r=at(t,n>=2?2.7:1.9,.55);return e.add(r),e.userData={halo:s,oct:i,glow:r},e}function Ui(n,e,t,i,s=1,r=!1,o=null,a=!1){const l=bt.groundHeightAt(e,i)+Math.max(.4,t||1.15),f=n==="shard"?W_(s):X1(a);f.position.set(e,l,i),Gt.add(f);const u={kind:n,x:e,z:i,y:l,value:s,mesh:f,temp:r,spot:o,alt:a,phase:Math.random()*Dn,age:0,homing:!1,collected:!1};return ns.push(u),u}function X_(){__.forEach(([n,e,t])=>{const i={kind:"shard",x:n,y:1.25,z:e,value:t,alt:!1,timer:0,active:!0};Hc.push(i),Ui("shard",n,i.y,e,t,!1,i,!1)}),x_.forEach(([n,e],t)=>{const i=t%2===1,s={kind:"candy",x:n,y:1.05,z:e,value:32,alt:i,timer:0,active:!0};Hc.push(s),Ui("candy",n,s.y,e,32,!1,s,i)})}function q_(n){for(const e of Hc)e.active||(e.timer-=n,e.timer<=0&&(e.active=!0,Ui(e.kind,e.x,e.y,e.z,e.value,!1,e,e.alt)))}function Y_(n,e){if(n.collected=!0,n.kind==="shard")Si(n.value),Pe.play("pickup");else{const t=K_(n.value);Pe.play(t>0?"heal":"pickup"),t>0&&Vt(`Yum! <b>+${Math.round(t)} HP</b> for ${hn[L.activeId].name}.`,"♥")}Jt(n.mesh.position.clone(),n.kind==="shard"?n.value>=2?"#ffe27a":"#ff9bd9":"#ff9ad6",5,3.2,.35,.8),n.spot&&(n.spot.active=!1,n.spot.timer=n.kind==="candy"?26:15),Gt.remove(n.mesh),ns.splice(e,1)}function Z_(n){q_(n);const e=L.started&&!et.active&&!L.arcade.active&&!L.paused,t=N.pos.x,i=N.pos.y+1.35,s=N.pos.z;for(let r=ns.length-1;r>=0;r--){const o=ns[r];o.age+=n,o.mesh.rotation.y+=n*1.9,o.mesh.userData&&o.mesh.userData.halo&&(o.mesh.userData.halo.rotation.z+=n*2.4);const a=Math.sin(Pt*2.3+o.phase)*.16;if(o.homing){const c=t-o.mesh.position.x,l=i-o.mesh.position.y,f=s-o.mesh.position.z,u=Math.hypot(c,l,f);if(u<.85){Y_(o,r);continue}const d=Math.min(u,(13+o.age*16)*n);o.mesh.position.x+=c/u*d,o.mesh.position.y+=l/u*d,o.mesh.position.z+=f/u*d}else{if(o.mesh.position.y=o.y+a,e){const c=t-o.mesh.position.x,l=s-o.mesh.position.z;c*c+l*l<3.4*3.4&&(o.homing=!0)}o.temp&&o.age>100&&(Gt.remove(o.mesh),ns.splice(r,1))}}}function K_(n){const e=zn[L.activeId];if(!e)return 0;const t=e.hp;return e.hp=Math.min(e.maxHp,e.hp+n),e.hp!==t&&Hi(),e.hp-t}const Gc=.4,Ro=[],ti={comboCount:0,comboTimer:0};let ts=0;function $u(){ti.comboCount++,ti.comboTimer=2.4,ti.comboCount>=2&&(Di.textContent=`${ti.comboCount} HIT COMBO!`,Di.classList.remove("hidden"),Di.style.animation="none",Di.offsetWidth,Di.style.animation="")}function j_(n){ti.comboTimer>0&&(ti.comboTimer-=n,ti.comboTimer<=0&&(ti.comboCount=0,Di.classList.add("hidden")))}function $_(n,e,t,i){const s=new Ce;s.position.set(n.x,n.y+1.25,n.z),s.rotation.y=e;const r=new zi(i*.3,i,22,1,Math.PI/2-1.05,2.1),o=new Mt({color:t,transparent:!0,opacity:.92,side:gt,blending:Ht,depthWrite:!1,toneMapped:!1}),a=new ze(r,o);a.rotation.x=Math.PI/2-.18,s.add(a),Gt.add(s),Ns.push({kind:"slash",obj:s,life:.26,maxLife:.26,opacity:.92})}function Hf(){if(L.mode==="build"||et.active||L.arcade.active||L.paused||N.attackCd>0)return;const n=L.activeId;if(N.attackT=Gc,N.attackCd=n==="susie"?.62:n==="kris"?.46:.58,N.attackPending=!0,N.attackSeq=(N.attackSeq||0)+1,n==="ralsei")Pe.play("cast");else{const e=["slash1","slash2","slash3"];Pe.play(e[(N.attackSeq-1)%e.length]);const t=n==="susie"?4.2:3.4;$_(N.pos,N.yaw,hn[n].accent,t*.95)}}function J_(){const n=L.activeId,e=hn[n],t=Math.sin(N.yaw),i=Math.cos(N.yaw),s=n==="susie"?4.2:3.4,r=e.damage+Math.floor(ti.comboCount/3)*2;let o=!1;for(const a of fs){if(!a.alive)continue;const c=a.pos.x-N.pos.x,l=a.pos.z-N.pos.z,f=Math.hypot(c,l);f>s+a.radius||(c*t+l*i)/(f||1)<.12&&f>1.6||(ju(a,r,c,l),$u(),o=!0)}o&&(ts=Math.max(ts,.14))}function Q_(){const n=Math.sin(N.yaw),e=Math.cos(N.yaw),t=new Ce;v(t,new ge(.28,12,10),ie("#a9ffd6",2.2),0,0,0,0,0,0,1,1,1.5);const i=v(t,new Ye(.44,.05,6,22),ie("#ffb0e6",1.8),0,0,0,Math.PI/2,0,0),s=at("#a9ffd6",2.8,.7);t.add(s),t.position.set(N.pos.x+n*1.05,N.pos.y+2,N.pos.z+e*1.05),Gt.add(t),Ro.push({mesh:t,spin:i,vx:n*24,vz:e*24,life:1.05,dmg:hn.ralsei.damage+Math.floor(ti.comboCount/3)*2}),Jt(t.position.clone(),"#a9ffd6",6,2.5,.3,.85)}function ex(){L.activeId==="ralsei"?Q_():J_()}function tx(n){for(let e=Ro.length-1;e>=0;e--){const t=Ro[e];t.life-=n,t.mesh.position.x+=t.vx*n,t.mesh.position.z+=t.vz*n,t.spin.rotation.y+=n*9;let i=t.life<=0;if(!i)for(const s of fs){if(!s.alive)continue;const r=s.pos.x-t.mesh.position.x,o=s.pos.z-t.mesh.position.z,a=s.radius+1;if(r*r+o*o<a*a){ju(s,t.dmg,t.vx,t.vz),$u(),Jt(t.mesh.position.clone(),"#9effd0",10,5,.45,1.1),na(4),i=!0;break}}i&&(Gt.remove(t.mesh),t.mesh.traverse(s=>{s.isMesh&&(s.geometry.dispose(),s.material.dispose())}),Ro.splice(e,1))}}function nx(n,e,t){if(!L.started||et.active||L.paused||L.arcade.active||L.mode==="build"||N.invuln>0||N.dashT>0)return;const i=zn[L.activeId];if(!i||i.hp<=0)return;i.hp=Math.max(0,i.hp-n),N.invuln=.9;const s=N.pos.x-e,r=N.pos.z-t,o=Math.hypot(s,r)||1;N.kx+=s/o*8.5,N.kz+=r/o*8.5,T_(),Pe.play("hurt"),ts=.35,Jt(new P(N.pos.x,N.pos.y+1.6,N.pos.z),"#ff6b8f",8,5,.45,1),Hi(),i.hp<=0&&ix()}function ix(){const n=L.activeId,e=ai.filter(t=>t!==n&&zn[t].hp>0);e.length?(Vt(`${hn[n].name} needs a breather — ${hn[e[0]].name} steps up!`,"♥"),Ju(e[0],!1)):(Vt("The party regroups at the Radiant Plaza...","✦"),na(999),N.invuln=1.6,ia(0,.37,7,Math.PI),Pe.play("fountain"))}function Ju(n,e=!1){if(L.activeId===n)return;L.activeId=n,L.switchCd=.45;const i=Bi[n];if(i.group.visible=!0,i.group.position.copy(N.pos),i.group.rotation.y=N.yaw,L.followerYaw[n]=N.yaw,L.followerSpeed[n]=0,Hi(),!e){const s=hn[n];yn(new P(N.pos.x,N.pos.y+.25,N.pos.z),s.color,.6,3.4,.45),Jt(new P(N.pos.x,N.pos.y+1.7,N.pos.z),s.color,10,5,.5,1.1),Pe.play("confirm")}}function Qu(n){if(!L.started||et.active||L.arcade.active||L.paused||!n||n===L.activeId||L.switchCd>0)return;const e=zn[n];if(!e||e.hp<=0){Pe.play("deny"),Vt(`${hn[n].name} is taking a breather!`,"♥");return}Ju(n,!1)}function Gf(){if(!L.started||et.active||L.arcade.active||L.paused)return;const n=ai.filter(e=>e!==L.activeId&&zn[e].hp>0);if(!n.length){Pe.play("deny"),Vt("No one else is ready to step in!","♥");return}Qu(n[0])}function sx(){const n=Bi[L.activeId];n.group.position.copy(N.pos),n.group.rotation.y=N.yaw;const e=[Math.sin(N.yaw),Math.cos(N.yaw)],t=[Math.cos(N.yaw),-Math.sin(N.yaw)];let i=0;for(const s of ai){if(s===L.activeId)continue;const r=i===0?-1:1,o=1.9+i*.35,a=N.pos.x-e[0]*o+t[0]*r*1.45,c=N.pos.z-e[1]*o+t[1]*r*1.45,l=new P(a,0,c);bt.resolveCollisions(l,.45);const f=Bi[s];f.group.position.set(l.x,bt.groundHeightAt(l.x,l.z),l.z),f.group.rotation.y=N.yaw,f.group.visible=!0,L.followerYaw[s]=N.yaw,L.followerSpeed[s]=0,i++}}function ia(n,e,t,i=Math.PI){N.pos.set(n,e,t),N.yaw=i,N.vx=0,N.vz=0,N.vy=0,N.kx=0,N.kz=0,N.dashT=0,N.grounded=!0,N.speed=0,Bo=!0,sx()}const vo=new P;function rx(n){const e=[Math.sin(N.yaw),Math.cos(N.yaw)],t=[Math.cos(N.yaw),-Math.sin(N.yaw)];let i=0;for(const s of ai){if(s===L.activeId)continue;const r=i===0?-1:1,o=1.9+i*.35,a=N.pos.x-e[0]*o+t[0]*r*1.45,c=N.pos.z-e[1]*o+t[1]*r*1.45,l=Bi[s],f=l.group.position,u=f.x,d=f.z,h=a-u,p=c-d,_=Math.hypot(h,p),g=1-Math.exp(-n*(_>7?8:5.2));vo.set(u+h*g,0,d+p*g),bt.resolveCollisions(vo,.45),f.x=vo.x,f.z=vo.z,f.y=bt.groundHeightAt(f.x,f.z);const m=Math.hypot(f.x-u,f.z-d)/Math.max(n,.001);L.followerSpeed[s]+=(Math.min(m,13)-L.followerSpeed[s])*Math.min(1,n*10);let S=L.followerYaw[s];m>.7?S=Math.atan2(f.x-u,f.z-d):N.speed<1&&(S=N.yaw),L.followerYaw[s]=cs(L.followerYaw[s],S,1-Math.exp(-n*8)),l.group.rotation.y=L.followerYaw[s],l.group.visible=!0,ll(l,Pt,{speed:L.followerSpeed[s],grounded:!0,cheer:N.cheerT>0}),i++}}function eh(){let n=0,e=0;(sn.has("KeyW")||sn.has("ArrowUp"))&&(n+=1),(sn.has("KeyS")||sn.has("ArrowDown"))&&(n-=1),(sn.has("KeyD")||sn.has("ArrowRight"))&&(e+=1),(sn.has("KeyA")||sn.has("ArrowLeft"))&&(e-=1),zt.joyId!==null&&(n-=zt.y,e+=zt.x),n=Sn(n,-1,1),e=Sn(e,-1,1);const t=-Math.sin(ft.yaw),i=-Math.cos(ft.yaw),s=Math.cos(ft.yaw),r=-Math.sin(ft.yaw);let o=t*n+s*e,a=i*n+r*e;const c=Math.hypot(o,a);return c>1&&(o/=c,a/=c),{x:o,z:a,mag:Math.min(1,c)}}function Vf(){!L.started||et.active||L.arcade.active||L.paused||L.mode==="build"||!N.grounded||N.jumpCd>0||(N.vy=9.4,N.grounded=!1,N.jumpCd=.18,Pe.play("jump"))}function Wf(){if(!L.started||et.active||L.arcade.active||L.paused||L.mode==="build"||N.dashCd>0||N.dashT>0)return;const n=eh();let e=n.x,t=n.z;if(Math.hypot(e,t)<.15)e=Math.sin(N.yaw),t=Math.cos(N.yaw);else{const i=Math.hypot(e,t);e/=i,t/=i}N.dashDirX=e,N.dashDirZ=t,N.dashT=.24,N.dashCd=.82,N.yaw=Math.atan2(e,t),Eo=0,Pe.play("dash"),yn(new P(N.pos.x,N.pos.y+.25,N.pos.z),hn[L.activeId].accent,.5,2.8,.3)}function ox(n){N.attackCd>0&&(N.attackCd=Math.max(0,N.attackCd-n)),N.dashCd>0&&(N.dashCd=Math.max(0,N.dashCd-n)),N.jumpCd>0&&(N.jumpCd=Math.max(0,N.jumpCd-n)),N.invuln>0&&(N.invuln=Math.max(0,N.invuln-n)),N.cheerT>0&&(N.cheerT=Math.max(0,N.cheerT-n)),N.switchCd>0&&(N.switchCd=Math.max(0,N.switchCd-n)),N.bounceCd>0&&(N.bounceCd=Math.max(0,N.bounceCd-n)),N.attackT>0&&(N.attackT=Math.max(0,N.attackT-n),N.attackPending&&N.attackT<=Gc*.46&&(N.attackPending=!1,ex()),N.attackT<=0&&(N.attackT=0));const t=!et.active&&!L.arcade.active&&!L.paused&&L.mode!=="build"?eh():{x:0,z:0,mag:0};let s=hn[L.activeId].speed;N.attackT>0&&(s*=.55);let r=0,o=0;if(N.dashT>0)N.dashT=Math.max(0,N.dashT-n),r=N.dashDirX*26,o=N.dashDirZ*26,N.vx=N.dashDirX*10,N.vz=N.dashDirZ*10,Eo-=n,Eo<=0&&(Eo=.035,hx());else{const l=1-Math.exp(-n*(t.mag>.05?12:9));N.vx=(N.vx||0)+(t.x*s*t.mag-(N.vx||0))*l,N.vz=(N.vz||0)+(t.z*s*t.mag-(N.vz||0))*l,t.mag>.08&&(N.yaw=cs(N.yaw,Math.atan2(t.x,t.z),1-Math.exp(-n*13))),r=N.vx,o=N.vz}r+=N.kx,o+=N.kz,N.kx*=Math.exp(-n*7),N.kz*=Math.exp(-n*7),Math.abs(N.kx)<.02&&(N.kx=0),Math.abs(N.kz)<.02&&(N.kz=0),N.pos.x+=r*n,N.pos.z+=o*n,bt.resolveCollisions(N.pos,.55);const a=bt.groundHeightAt(N.pos.x,N.pos.z);if(N.grounded?(N.pos.y=a,N.vy=0):(N.vy-=26*n,N.pos.y+=N.vy*n,N.pos.y<=a&&N.vy<=0&&(N.pos.y=a,N.vy=0,N.grounded=!0)),N.bounceCd<=0)for(const l of qn){if(l.type!=="bounce")continue;const f=N.pos.x-l.x,u=N.pos.z-l.z;if(f*f+u*u<1.15*1.15&&N.pos.y<=l.y+.65&&N.vy<=.6){N.vy=16.4,N.grounded=!1,N.pos.y=l.y+.12,N.bounceCd=.25,l.pulse=1,Pe.play("bounce"),yn(new P(l.x,l.y+.25,l.z),l.color,.6,3.1,.42),Jt(new P(l.x,l.y+.7,l.z),l.color,8,4.2,.5,1);break}}N.speed=Math.hypot(r,o);const c=Bi[L.activeId];c.group.visible=!0,c.group.position.copy(N.pos),c.group.rotation.y=N.yaw,ll(c,Pt,{speed:N.speed,grounded:N.grounded,vy:N.vy,attack:N.attackT>0?1-N.attackT/Gc:null,cheer:N.cheerT>0})}const ax=.08,cx=1.16,lx=6.5,fx=22;function th(n){Bo?(ft.look.set(N.pos.x,N.pos.y+2.05,N.pos.z),Bo=!1):(ft.look.x+=(N.pos.x-ft.look.x)*(1-Math.exp(-n*9)),ft.look.y+=(N.pos.y+2.05-ft.look.y)*(1-Math.exp(-n*4.5)),ft.look.z+=(N.pos.z-ft.look.z)*(1-Math.exp(-n*9)));const e=Math.cos(ft.pitch),t=Math.sin(ft.pitch);jn.set(ft.look.x+Math.sin(ft.yaw)*e*ft.dist,Math.max(.7,ft.look.y+t*ft.dist),ft.look.z+Math.cos(ft.yaw)*e*ft.dist);const i=(r,o,a)=>r>-37&&r<37&&a<-54.75&&a>-92&&o<44;let s=1;if(i(jn.x,jn.y,jn.z)){const r=jn.x-ft.look.x,o=jn.y-ft.look.y,a=jn.z-ft.look.z;for(let c=1;c<=28;c++){const l=1-c/28;if(!i(ft.look.x+r*l,ft.look.y+o*l,ft.look.z+a*l)){s=l;break}}}if(nn.position.set(ft.look.x+(jn.x-ft.look.x)*s,Math.max(.7,ft.look.y+(jn.y-ft.look.y)*s),ft.look.z+(jn.z-ft.look.z)*s),ts>0){ts=Math.max(0,ts-n*1.7);const r=ts*.35;nn.position.x+=on(-r,r),nn.position.y+=on(-r,r),nn.position.z+=on(-r,r)}nn.lookAt(ft.look)}function ux(n){const e=et.active||L.arcade.active||L.paused||L.mode==="build";for(const t of fs){if(!t.alive){t.respawnT-=n,t.respawnT<=0&&k_(t);continue}t.hitFlash>0&&(t.hitFlash=Math.max(0,t.hitFlash-n)),t.attackCd>0&&(t.attackCd=Math.max(0,t.attackCd-n));const i=N.pos.x-t.pos.x,s=N.pos.z-t.pos.z,r=Math.hypot(i,s),o=L.started&&!e&&zn[L.activeId].hp>0;o&&r<(t.def.boss?15:10.5)&&(t.aggro=!0),r>28&&(t.aggro=!1);const a=t.radius+1.25;let c=!1;if(t.aggro&&o){const d=Math.atan2(i,s);if(t.rig.group.rotation.y=cs(t.rig.group.rotation.y,d,1-Math.exp(-n*6)),t.windup>0){t.windup-=n;const h=1-Sn(t.windup/t.windupMax,0,1);if(t.rig.visual.rotation.x=-Math.sin(h*Math.PI*.5)*.32,t.windup<=0){t.windup=0;const p=N.pos.x-t.pos.x,_=N.pos.z-t.pos.z,g=Math.hypot(p,_),m=t.def.boss?5:a+1.35;yn(new P(t.pos.x,t.pos.y+.25,t.pos.z),t.def.color,t.radius*.8,m,.35),Jt(new P(t.pos.x+Math.sin(t.rig.group.rotation.y)*1.2,t.pos.y+1.4,t.pos.z+Math.cos(t.rig.group.rotation.y)*1.2),t.def.color,7,4.5,.4,.95),g<m&&nx(t.def.damage,t.pos.x,t.pos.z),t.attackCd=t.def.boss?1.5:on(.9,1.4),t.rig.visual.rotation.x=0}}else if(r>a){const h=t.def.speed;t.pos.x+=i/r*h*n,t.pos.z+=s/r*h*n,bt.resolveCollisions(t.pos,t.radius*.7),c=!0}else t.attackCd<=0&&(t.windup=t.windupMax=t.def.boss?.62:.42,yn(new P(t.pos.x,t.pos.y+.22,t.pos.z),t.def.color,t.radius*.7,a+(t.def.boss?3.2:1.35),t.windup))}else{t.rig.visual.rotation.x*=Math.exp(-n*6);const d=Math.atan2(-t.spawn.x,-t.spawn.z);t.rig.group.rotation.y=cs(t.rig.group.rotation.y,d,1-Math.exp(-n*1.4)),t.windup>0&&(t.windup=0,t.rig.visual.rotation.x=0)}const l=bt.groundHeightAt(t.pos.x,t.pos.z);t.pos.y=l;const f=c?Math.abs(Math.sin(Pt*(t.def.boss?5:8)+t.phase))*.16:Math.sin(Pt*1.8+t.phase)*.08;t.rig.visual.position.y=f,t.windup<=0&&(t.rig.visual.rotation.z=Math.sin(Pt*2.1+t.phase)*.035),t.rig.visual.scale.setScalar(1+(t.hitFlash>0?t.hitFlash*1.25:0));const u=t.rig.parts;u.aura&&(u.aura.rotation.y=Pt*1.4+t.phase,u.aura.scale.setScalar(1+Math.sin(Pt*3+t.phase)*.06+(t.windup>0?.16:0))),t.rig.visual.traverse(d=>{if(d.userData&&d.userData.orbit){const h=d.userData.orbit;d.position.set(Math.cos(Pt*h.speed+t.phase)*h.radius,h.y+Math.sin(Pt*2+h.side)*.16,Math.sin(Pt*h.speed+t.phase)*h.radius)}}),t.bar.visible=t.def.boss?!0:t.hp<t.maxHp&&(t.aggro||r<18)}}function hx(){const n=hn[L.activeId],e=at(n.accent,2.3,.5);e.position.set(N.pos.x,N.pos.y+1.45,N.pos.z),Gt.add(e),To.push({obj:e,life:.26,maxLife:.26,opacity:.5})}function dx(n){for(let e=To.length-1;e>=0;e--){const t=To[e];if(t.life-=n,t.life<=0){Gt.remove(t.obj),t.obj.material.dispose(),To.splice(e,1);continue}const i=Sn(t.life/t.maxLife,0,1);t.obj.material.opacity=t.opacity*i,t.obj.scale.setScalar(2.3*(1.35-i*.35))}}function px(n){for(const e of qn){const t=e.group.userData||{};if(e.spin)e.type==="card"?(e.spin.rotation.y=Pt*.9+e.seed,e.spin.position.y=2.25+Math.sin(Pt*1.6+e.seed)*.12):e.spin.rotation.y=Pt*1.2+e.seed;else if(e.type==="bounce"){t.top&&(t.top.emissiveIntensity=.6+(.5+.5*Math.sin(Pt*3.2+e.seed))*.6+e.pulse*1.2);const i=t.glow;i&&(i.material.opacity=.3+.15*Math.sin(Pt*3+e.seed)+e.pulse*.4)}else if(e.type==="boombox"){if(t.eq)for(let i=0;i<t.eq.length;i++)t.eq[i].scale.y=.55+Math.abs(Math.sin(Pt*6+i*1.4+e.seed))*1.45}else e.type==="crystal"?t.glow&&(t.glow.material.opacity=.42+.14*Math.sin(Pt*2.4+e.seed)):e.type==="star"&&t.glow&&(t.glow.material.opacity=.38+.12*Math.sin(Pt*2.2+e.seed));e.pulse>0&&(e.pulse=Math.max(0,e.pulse-n*3.5))}}function mx(){const n=L.arcade,e=n.zoneEnd-n.zoneStart;n.zoneStart=on(.12,.88-e),n.zoneEnd=n.zoneStart+e}function gx(){const n=L.arcade;ee.arcadeTries.textContent=n.tries,ee.arcadeHits.textContent=n.hits,ee.arcadeZone.style.left=n.zoneStart*100+"%",ee.arcadeZone.style.width=(n.zoneEnd-n.zoneStart)*100+"%",ee.arcadeMarker.style.left=n.value*100+"%"}function nh(n){if(et.active||L.paused)return;Pe.init();const e=ul[n],t=L.arcade;t.active=!0,t.kind=n,t.phase="aim",t.speed=e.speed,t.zoneEnd=e.zone||.22,t.zoneStart=0,mx(),t.value=on(.05,.35),t.dir=Math.random()<.5?-1:1,t.tries=0,t.hits=0,t.pauseT=0,ee.arcadeTitle.textContent=e.title,ee.arcadeTitle.style.color=e.color,ee.arcadeDesc.textContent=e.desc,ee.arcadeResult.textContent="",ee.arcadeResult.className="arcade-result",ee.arcadeStop.textContent="STOP!",ee.arcadeStop.disabled=!1,ee.arcade.classList.remove("hidden"),sn.clear(),zt.x=0,zt.y=0,zt.joyId=null,ee.joyKnob&&(ee.joyKnob.style.transform=""),gx(),Pe.play("talkOpen")}function vx(n){const e=L.arcade;e.active&&(e.phase==="aim"?(e.value+=e.dir*e.speed*n,e.value>=1?(e.value=1,e.dir=-1):e.value<=0&&(e.value=0,e.dir=1),ee.arcadeMarker.style.left=e.value*100+"%"):e.phase==="result"&&(e.pauseT-=n,e.pauseT<=0&&(e.tries>=3?_x():(e.phase="aim",e.value=0,e.dir=1,ee.arcadeResult.textContent="",ee.arcadeResult.className="arcade-result",ee.arcadeStop.disabled=!1,ee.arcadeMarker.style.left="0%"))))}function Po(){const n=L.arcade;if(!n.active)return;if(n.phase==="done"){nh(n.kind);return}if(n.phase!=="aim")return;const e=n.value>=n.zoneStart&&n.value<=n.zoneEnd;if(n.tries++,e){n.hits++,Si(3),Pe.play("pickup"),ee.arcadeResult.textContent="PERFECT! +3 ✦",ee.arcadeResult.className="arcade-result good";const t=ul[n.kind];Jt(new P(N.pos.x,N.pos.y+2.2,N.pos.z),t.color,10,4,.45,1)}else Pe.play("deny"),ee.arcadeResult.textContent=n.value<n.zoneStart?"Too early!":"Too late!",ee.arcadeResult.className="arcade-result bad";ee.arcadeTries.textContent=n.tries,ee.arcadeHits.textContent=n.hits,n.phase="result",n.pauseT=.95,ee.arcadeStop.disabled=!0}function _x(){const n=L.arcade;if(n.phase="done",ee.arcadeStop.disabled=!1,ee.arcadeStop.textContent="PLAY AGAIN",n.hits>0){const e=!L.flags.arcadeWin;L.flags.arcadeWin=!0,n.hits===3?(Si(6),Pe.play("fanfare"),ee.arcadeResult.textContent="JACKPOT! 3/3 — bonus +6 ✦",Vt("Arcade jackpot! <b>+6 ✦</b>","★")):(Pe.play("confirm"),ee.arcadeResult.textContent=`You did it! ${n.hits}/3 hits`),ee.arcadeResult.className="arcade-result good",e&&wi()}else Pe.play("deny"),ee.arcadeResult.textContent="No hits — give it another go!",ee.arcadeResult.className="arcade-result bad"}function Xf(){const n=L.arcade;n.active&&(n.active=!1,n.phase="idle",ee.arcade.classList.add("hidden"),Pe.play("ui"),sn.clear())}const qf=["#ff5fc6","#5de9ff","#ffe36a","#b58cff"];function xx(n){if(!L.started)return;if(Math.abs(N.pos.x)<4.7&&Math.abs(N.pos.z-30.9)<4.7&&L.mode!=="build"&&!et.active&&!L.arcade.active&&!L.paused&&(N.speed>2||N.cheerT>0)){if(L.danceResetT=2.4,L.danceTime+=n,L.danceNoteT-=n,L.danceNoteT<=0){L.danceNoteT=1,L.danceCombo++,ee.danceCount.textContent=L.danceCombo,ea(ee.danceCount);const i=qf[L.danceCombo%qf.length];yn(new P(N.pos.x,N.pos.y+.22,N.pos.z),i,.5,2.6,.45),Jt(new P(N.pos.x,N.pos.y+2.2,N.pos.z),i,5,3,.5,.9),L.danceCombo%5===0&&Pe.play("ui"),L.danceCombo===5&&!L.flags.dance&&(L.flags.dance=!0,Pe.play("fanfare"),Vt("Dance floor unlocked! Groove on!","♫"),wi()),L.danceCombo>0&&L.danceCombo%12===0&&(Si(1),Vt(`Dance combo x${L.danceCombo}! <b>+1 ✦</b>`,"♫"))}}else L.danceResetT>0&&(L.danceResetT-=n,L.danceResetT<=0&&(L.danceCombo>=5&&Vt(`Dance combo ended at x${L.danceCombo}.`,"♫"),L.danceCombo=0,L.danceTime=0,L.danceNoteT=0,ee.danceCount.textContent="0"))}function yx(n,e){return e<-49?"castle":Math.hypot(n,e+35)<18.5?"fountain":e>24&&Math.abs(n)<16?"arcade":n<-16?"grove":n>16?"carnival":"plaza"}function ml(){if(!L.started)return;const n=yx(N.pos.x,N.pos.z);if(n===L.currentRegion)return;L.currentRegion=n;const e=!L.visited.has(n);L.visited.add(n),E_(n),e&&(Jt(new P(N.pos.x,N.pos.y+2.2,N.pos.z),Xu[n].color,8,4.5,.6,1),wi())}function ih(){Ho=null,ee.prompt.classList.add("hidden")}function sh(){if(!L.started||et.active||L.paused||L.arcade.active||L.mode==="build"){ih();return}let n=null,e=1/0;for(const t of ko){const i=Math.hypot(N.pos.x-t.x,N.pos.z-t.z);i<=t.r&&i<e&&(n=t,e=i)}if(Ho=n,n){const t=typeof n.label=="function"?n.label():n.label;ee.promptText.textContent!==t&&(ee.promptText.textContent=t),ee.prompt.classList.remove("hidden")}else ee.prompt.classList.add("hidden")}function Ya(){if(L.started){if(et.active){Co();return}if(L.arcade.active){(L.arcade.phase==="aim"||L.arcade.phase==="done")&&Po();return}if(!L.paused){if(L.mode==="build"){Wo();return}Ho&&Ho.action()}}}function Yf(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Mx(n){if(Wa+=n,Wa<.08)return;Wa=0;const e=ee.minimap.getContext("2d");if(!e)return;const t=320,i=320,s=2.55,r=t/2,o=i/2+8,a=S=>r+S*s,c=S=>o+S*s;e.clearRect(0,0,t,i);const l=e.createRadialGradient(r,o,20,r,o,162);l.addColorStop(0,"#24145f"),l.addColorStop(1,"#0b0626"),e.fillStyle=l,e.beginPath(),e.arc(r,o,158,0,Dn),e.fill(),e.save(),e.beginPath(),e.arc(r,o,156,0,Dn),e.clip(),e.strokeStyle="rgba(165,145,255,0.22)",e.lineWidth=5,e.lineCap="round",e.beginPath(),e.moveTo(a(0),c(2)),e.lineTo(a(0),c(-26)),e.moveTo(a(0),c(2)),e.lineTo(a(0),c(25)),e.moveTo(a(-24),c(2)),e.lineTo(a(24),c(2)),e.stroke();const f=(S,y,x,I,E)=>{e.beginPath(),e.arc(a(S),c(y),x*s,0,Dn),e.fillStyle=I,e.fill(),e.strokeStyle=E,e.lineWidth=1.5,e.stroke()};f(0,2,9,"rgba(255,110,203,0.10)","rgba(255,110,203,0.45)"),f(0,-35,10.4,"rgba(90,230,255,0.14)","rgba(90,230,255,0.55)"),f(-29,1,8.2,"rgba(120,255,210,0.10)","rgba(120,255,210,0.42)"),f(30,3,8.8,"rgba(255,210,110,0.10)","rgba(255,210,110,0.45)"),e.fillStyle="rgba(255,90,200,0.13)",e.strokeStyle="rgba(255,90,200,0.5)",e.lineWidth=1.5,Yf(e,a(-13.5),c(25.5),27*s,17*s,5),e.fill(),e.stroke(),e.fillStyle="rgba(170,130,255,0.18)",e.strokeStyle="rgba(170,130,255,0.55)",Yf(e,a(-16),c(-58),32*s,10*s,4),e.fill(),e.stroke(),e.fillStyle="rgba(255,225,170,0.72)",e.font="700 9px system-ui, sans-serif",e.textAlign="center",e.fillText("CASTLE",a(0),c(-57.2)),e.fillText("FOUNTAIN",a(0),c(-30.4)),e.fillText("ARCADE",a(0),c(40.9)),e.fillText("GROVE",a(-29),c(8.6)),e.fillText("CARNIVAL",a(30),c(11.6));for(const S of qn)e.fillStyle=S.color,e.beginPath(),e.arc(a(S.x),c(S.z),2.2,0,Dn),e.fill();for(const S of ns)e.fillStyle=S.kind==="candy"?"#ff9ad6":"#ffe27a",e.beginPath(),e.arc(a(S.mesh.position.x),c(S.mesh.position.z),S.kind==="candy"?2.5:1.7,0,Dn),e.fill();for(const S of hl)e.fillStyle=S.id==="lancer"?"#6ec0ff":S.id==="rouxls"?"#ffd36e":"#ff9ad6",e.beginPath(),e.arc(a(S.x),c(S.z),3,0,Dn),e.fill();for(const S of fs){if(!S.alive)continue;const y=a(S.spawn.x),x=c(S.spawn.z);e.fillStyle="#ff5b7f",e.beginPath(),e.arc(y,x,S.def.boss?4.5:2.8,0,Dn),e.fill(),S.def.boss&&(e.strokeStyle="rgba(255,220,120,0.9)",e.lineWidth=1.5,e.beginPath(),e.arc(y,x,6.8,0,Dn),e.stroke())}const u=a(N.pos.x),d=c(N.pos.z),h=N.yaw,p=Math.sin(h),_=Math.cos(h),g=Math.cos(h),m=-Math.sin(h);e.save(),e.translate(u,d),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=1.5,e.beginPath(),e.arc(0,0,7.5+Math.sin(Pt*4)*1.5,0,Dn),e.stroke(),e.shadowColor="#ffe27a",e.shadowBlur=12,e.fillStyle="#fff6cc",e.beginPath(),e.moveTo(p*8.5,_*8.5),e.lineTo(-p*5+g*4.8,-_*5+m*4.8),e.lineTo(-p*2.5,-_*2.5),e.lineTo(-p*5-g*4.8,-_*5-m*4.8),e.closePath(),e.fill(),e.restore(),e.restore(),e.strokeStyle="rgba(180,150,255,0.55)",e.lineWidth=2,e.beginPath(),e.arc(r,o,157,0,Dn),e.stroke()}const mr={ghostRing:null},_o=new gi(new P(0,1,0),0),Sx={star:"★",tree:"♣",card:"♠",crystal:"◆",boombox:"♫",bounce:"⤒"};function Or(){return qs[L.buildIndex%qs.length]}function rh(){return Ar[L.colorIndex%Ar.length]}function is(){ee.buildItems.innerHTML=qs.map((n,e)=>`<button class="build-item${e===L.buildIndex?" selected":""}" data-idx="${e}" type="button" title="${n.name} — ${n.desc}">${g_[n.icon]||Sx[n.id]||"★"}</button>`).join(""),ee.buildColors.innerHTML=Ar.map((n,e)=>`<button class="swatch${e===L.colorIndex?" selected":""}" data-idx="${e}" type="button" style="--sw:${n}" aria-label="Colour ${e+1}"></button>`).join(""),ee.buildTypeLabel.textContent=Or().name}function oh(){if(!mr.ghostRing){const n=new Mt({color:"#7dffb0",transparent:!0,opacity:.9,side:gt,blending:Ht,depthWrite:!1,toneMapped:!1}),e=new ze(new zi(.86,1,48),n);e.rotation.x=-Math.PI/2,e.visible=!1,Gt.add(e),mr.ghostRing=e}return mr.ghostRing}function Os(){tn&&Gt.remove(tn);const n=Or();tn=Qo(n.id,rh(),L.variant),tn.traverse(t=>{t.isMesh?(t.material=t.material.clone(),t.material.transparent=!0,t.material.opacity=.55,t.material.depthWrite=!1,t.castShadow=!1,t.receiveShadow=!1):t.isSprite&&(t.material=t.material.clone(),t.material.opacity=.32)}),tn.visible=!1,Gt.add(tn);const e=oh();e.visible=!1}function wx(n,e,t){if(!L.started)return!1;const i=bt.bounds;if(n<i.minX+t+.6||n>i.maxX-t-.6||e<i.minZ+t+.6||e>i.maxZ-t-.6||Math.hypot(n-N.pos.x,e-N.pos.z)<t+.95)return!1;for(const s of bt.colliders)if(s.type==="circle"){if(Math.hypot(n-s.x,e-s.z)<s.r+t+.12)return!1}else{const r=Sn(n,s.minX,s.maxX),o=Sn(e,s.minZ,s.maxZ);if(Math.hypot(n-r,e-o)<t+.1)return!1}for(const s of qn)if(Math.hypot(n-s.x,e-s.z)<t+s.r+.04)return!1;return!0}function Rn(){if(!tn)return;const n=Or(),e=fl[n.id]||.9,t=bt.bounds;yt.x=Sn(yt.x,t.minX+e+.6,t.maxX-e-.6),yt.z=Sn(yt.z,t.minZ+e+.6,t.maxZ-e-.6);const i=bt.groundHeightAt(yt.x,yt.z);tn.position.set(yt.x,i,yt.z),tn.rotation.y=Math.atan2(nn.position.x-yt.x,nn.position.z-yt.z),tn.visible=L.mode==="build",Cr=wx(yt.x,yt.z,e);const s=oh();s.position.set(yt.x,i+.06,yt.z),s.scale.setScalar(e),s.material.color.set(Cr?"#7dffb0":"#ff6b7f"),s.visible=L.mode==="build"}function ah(){const e=2.8+(fl[Or().id]||.9),t=[0,.55,-.55,1.1,-1.1,1.65,-1.65,Math.PI];for(const r of[1,1.45])for(const o of t){const a=N.yaw+o;if(yt.set(N.pos.x+Math.sin(a)*e*r,0,N.pos.z+Math.cos(a)*e*r),Rn(),Cr)return}const i=Math.sin(N.yaw),s=Math.cos(N.yaw);yt.set(N.pos.x+i*e,0,N.pos.z+s*e),Rn()}function gr(){if(!tn)return!1;const n=mi.getBoundingClientRect();Ga.x=(tt.clientX-n.left)/n.width*2-1,Ga.y=-((tt.clientY-n.top)/n.height)*2+1,Va.setFromCamera(Ga,nn),_o.constant=-.37;let e=Va.ray.intersectPlane(_o,Ii);return(!e||Ii.x*Ii.x+Ii.z*Ii.z>9.05*9.05)&&(_o.constant=0,e=Va.ray.intersectPlane(_o,Ii)),e?(yt.set(Ii.x,0,Ii.z),Rn(),!0):!1}function Ls(n){if(!L.started||et.active||L.arcade.active||L.paused)return;const e=typeof n=="boolean"?n:L.mode!=="build";e!==(L.mode==="build")&&(e?(L.mode="build",document.body.classList.add("building"),ee.buildPanel.classList.remove("hidden"),ih(),sn.clear(),zt.x=0,zt.y=0,zt.joyId=null,ee.joyKnob&&(ee.joyKnob.style.transform=""),is(),tn?tn.visible=!0:Os(),tt.clientX=window.innerWidth/2,tt.clientY=window.innerHeight/2,Fs&&tt.hasMouse?gr():ah(),Rn(),Pe.play("talkOpen")):(L.mode="play",document.body.classList.remove("building"),ee.buildPanel.classList.add("hidden"),tn&&(tn.visible=!1),mr.ghostRing&&(mr.ghostRing.visible=!1),Cr=!1,sn.clear(),Pe.play("ui")))}function xo(n){L.mode==="build"&&(L.buildIndex=(L.buildIndex+n+qs.length)%qs.length,Os(),is(),Rn(),Pe.play("ui"))}function bx(n){L.mode==="build"&&(L.colorIndex=(L.colorIndex+n+Ar.length)%Ar.length,Os(),is(),Rn(),Pe.play("ui"))}function Wo(){if(L.mode!=="build"||!tn)return;Rn();const n=Or(),e=rh(),t=fl[n.id]||.9;if(!Cr){Pe.play("deny"),Vt("Can't build there — find a little more room!","▣");return}if(qn.length>=zf){Pe.play("deny"),Vt(`Build limit reached (${zf}). Remove something first!`,"▣");return}const i=bt.groundHeightAt(yt.x,yt.z),s=Qo(n.id,e,L.variant);s.position.set(yt.x,i,yt.z),s.rotation.y=tn.rotation.y,Gt.add(s);let r=null;n.id!=="bounce"&&(r={type:"circle",x:yt.x,z:yt.z,r:Math.max(.55,t*.78),build:!0},bt.colliders.push(r));const o={group:s,type:n.id,color:e,x:yt.x,z:yt.z,y:i,r:t,collider:r,spin:s.userData.spin||null,pulse:0,seed:Math.random()*6};qn.push(o),L.placedTotal++,L.variant=(L.variant+1)%4,ta(),ea(ee.buildCount),Pe.play("place"),yn(new P(yt.x,i+.15,yt.z),e,.5,t*2.4,.45),Jt(new P(yt.x,i+1.2,yt.z),e,10,4.2,.5,1.1),wi(),ah()}function ch(n){if(Gt.remove(n.group),n.collider){const e=bt.colliders.indexOf(n.collider);e>=0&&bt.colliders.splice(e,1)}yn(new P(n.x,n.y+.15,n.z),n.color,n.r*1.6,.4,.35),Jt(new P(n.x,n.y+.9,n.z),n.color,6,3.2,.4,.9),Pe.play("remove")}function Zf(){if(L.mode!=="build")return;const n=qn.pop();if(!n){Pe.play("deny");return}ch(n),Vt("Last creation undone.","▣"),Rn()}function Tx(){if(L.mode!=="build")return;const n=Fs&&tt.hasMouse,e=n?yt.x:N.pos.x,t=n?yt.z:N.pos.z,i=n?2.8:4.2;let s=null,r=1/0;for(const a of qn){const c=Math.hypot(a.x-e,a.z-t);c<r&&(r=c,s=a)}if(!s||r>i){Pe.play("deny"),Vt("No creation close enough to remove.","▣");return}const o=qn.indexOf(s);o>=0&&qn.splice(o,1),ch(s),Rn()}let Pr=0,Kf=!1;function lh(){const n=Pr*.055;nn.position.set(Math.sin(n)*26,12.5+Math.sin(Pr*.16)*1.3,8+Math.cos(n)*26),nn.lookAt(0,6.4,-10)}function fh(n=!1,e=.016){[L.menuHero,...ai.filter(i=>i!==L.menuHero)].forEach((i,s)=>{const r=Bi[i],o=s===0?0:s===1?-2.3:2.3,a=s===0?4.8:7.1,c=bt.groundHeightAt(o,a),l=r.group;if(n)l.position.set(o,c,a);else{const h=1-Math.exp(-e*3.5);l.position.x+=(o-l.position.x)*h,l.position.z+=(a-l.position.z)*h,l.position.y=c}const f=nn.position.x-l.position.x,u=nn.position.z-l.position.z,d=Math.atan2(f,u)+(s===0?0:s===1?.22:-.22);n?l.rotation.y=d:l.rotation.y=cs(l.rotation.y,d,1-Math.exp(-e*2.6)),l.visible=!0,ll(r,Pt,{speed:0,grounded:!0,cheer:s===0&&Math.sin(Pr*.85)>.93})})}function Ex(n){Pr+=n,lh(),fh(!1,n),Zu(n),Ku(n)}function lr(n){L.started||!hn[n]||(L.menuHero=n,L.activeId=n,Yu(),Hi(),Pe.init(),Pe.play("ui"))}function Vc(){if(!L.started){L.started=!0,L.paused=!1,L.mode="play",L.activeId=L.menuHero,document.body.classList.remove("paused","building","talking"),document.body.classList.add("playing"),ee.menu.classList.add("hidden"),ee.hud.setAttribute("aria-hidden","false"),Pe.init(),Pe.startMusic(),Pe.play("start"),ft.yaw=0,ft.pitch=.38,ft.dist=13.5,Bo=!0,Hi(),ta(),Ys(),ia(0,.37,7,Math.PI),th(.016),wi(!1),L.currentRegion=null,ml(),sh();for(const n of fs)n.aggro=!1;Kf||(Kf=!0,window.setTimeout(uh,620))}}function uh(){if(L.started){if(L.paused||L.arcade.active||et.active){window.setTimeout(uh,500);return}Cn([{speaker:"NARRATOR",color:"#ffd76a",text:"The Fountain of Wishes hums across the dark world, and its light has chosen you."},{speaker:"NARRATOR",color:"#ffd76a",text:"Follow the glowing paths: befriend the locals, banish rowdy shadows with F, complete your Wish List — and press B whenever you want to build something wonderful."}])}}function Io(n){if(!L.started||L.arcade.active||et.active)return;const e=typeof n=="boolean"?n:!L.paused;e!==L.paused&&(e&&L.mode==="build"&&Ls(!1),L.paused=e,document.body.classList.toggle("paused",e),ee.pause.classList.toggle("hidden",!e),sn.clear(),zt.x=0,zt.y=0,zt.joyId=null,ee.joyKnob&&(ee.joyKnob.style.transform=""),Pe.play("ui"))}function Ax(){ia(0,.37,7,Math.PI),L.currentRegion=null,ml(),Io(!1),Vt("Returned to the Radiant Plaza.","✦"),Pe.play("confirm")}const tt={down:!1,id:null,button:0,type:"mouse",x:0,y:0,lastX:0,lastY:0,moved:!1,clientX:window.innerWidth/2,clientY:window.innerHeight/2,hasMouse:!1};function fr(){document.body.classList.contains("touch")||document.body.classList.add("touch")}function jf(n){const e=ee.joyBase.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2;let s=n.clientX-t,r=n.clientY-i;const o=e.width*.34,a=Math.hypot(s,r);a>o&&(s=s/a*o,r=r/a*o),zt.x=s/o,zt.y=r/o,ee.joyKnob.style.transform=`translate(${s}px, ${r}px)`}function $f(n){zt.joyId===n.pointerId&&(zt.joyId=null,zt.x=0,zt.y=0,ee.joyKnob.style.transform="")}function Cx(){document.querySelectorAll(".hero-pick").forEach(e=>{e.addEventListener("click",()=>lr(e.dataset.hero))}),ee.startBtn.addEventListener("click",Vc),ee.btnMusic.addEventListener("click",()=>Xa()),ee.btnSfx.addEventListener("click",()=>qa()),ee.btnHelp.addEventListener("click",()=>Io(!0)),ee.questToggle.addEventListener("click",()=>{const e=ee.questPanel.classList.toggle("collapsed");ee.questToggle.textContent=e?"+":"–",Pe.init(),Pe.play("ui")}),ee.partyPips.addEventListener("click",e=>{const t=e.target.closest(".pip");t&&t.dataset.hero&&Qu(t.dataset.hero)}),ee.prompt.addEventListener("click",()=>Ya()),ee.dialog.addEventListener("click",()=>{et.active&&Co()}),ee.pauseResume.addEventListener("click",()=>Io(!1)),ee.pauseMusic.addEventListener("click",()=>Xa()),ee.pauseSfx.addEventListener("click",()=>qa()),ee.pauseHome.addEventListener("click",Ax),ee.arcadeStop.addEventListener("click",Po),ee.arcadeClose.addEventListener("click",Xf),ee.buildPrev.addEventListener("click",()=>xo(-1)),ee.buildNext.addEventListener("click",()=>xo(1)),ee.buildItems.addEventListener("click",e=>{const t=e.target.closest(".build-item");!t||L.mode!=="build"||(L.buildIndex=Number(t.dataset.idx)||0,Os(),is(),Rn(),Pe.play("ui"))}),ee.buildColors.addEventListener("click",e=>{const t=e.target.closest(".swatch");!t||L.mode!=="build"||(L.colorIndex=Number(t.dataset.idx)||0,Os(),is(),Rn(),Pe.play("ui"))}),ee.buildPlace.addEventListener("click",Wo),ee.buildUndo.addEventListener("click",Zf),ee.buildExit.addEventListener("click",()=>Ls(!1)),window.addEventListener("keydown",e=>{const t=e.code;if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&sn.add(t),!e.repeat){if(t==="Tab"){L.started&&L.mode==="build"&&(e.preventDefault(),xo(e.shiftKey?-1:1));return}if(t==="Space"&&L.started&&!L.paused&&e.preventDefault(),(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight")&&L.started&&e.preventDefault(),!L.started){t==="Enter"||t==="Space"?(e.preventDefault(),Vc()):t==="Digit1"?lr("kris"):t==="Digit2"?lr("susie"):t==="Digit3"&&lr("ralsei");return}if(t==="Escape"){if(L.arcade.active){Xf();return}if(et.active){Go();return}if(L.mode==="build"){Ls(!1);return}Io();return}if(t==="KeyM"){Xa();return}if(t==="KeyN"){qa();return}if(!L.paused){if(L.arcade.active){(t==="Space"||t==="KeyE"||t==="Enter")&&(L.arcade.phase==="aim"||L.arcade.phase==="done")&&Po();return}if(et.active){(t==="KeyE"||t==="Space"||t==="Enter")&&Co();return}if(t==="KeyB"){Ls();return}if(t==="KeyQ"){Gf();return}if(t==="KeyF"){Hf();return}if(t==="KeyE"||t==="Enter"){Ya();return}if(t==="Space"){Vf();return}if(t==="ShiftLeft"||t==="ShiftRight"){Wf();return}L.mode==="build"&&(t==="KeyR"?xo(1):t==="KeyC"?bx(1):t==="KeyX"||t==="Delete"||t==="Backspace"?Tx():t==="KeyU"?Zf():(t==="Digit1"||t==="Digit2"||t==="Digit3"||t==="Digit4"||t==="Digit5"||t==="Digit6")&&(L.buildIndex=Math.min(qs.length-1,Number(t.slice(5))-1),Os(),is(),Rn()))}}}),window.addEventListener("keyup",e=>{sn.delete(e.code)}),window.addEventListener("blur",()=>{sn.clear(),tt.down=!1,zt.joyId=null,zt.x=0,zt.y=0}),mi.addEventListener("contextmenu",e=>e.preventDefault()),mi.addEventListener("pointerdown",e=>{if(L.started){e.pointerType==="mouse"?tt.hasMouse=!0:(fr(),tt.hasMouse=!1),Fs=!0,tt.down=!0,tt.id=e.pointerId,tt.button=e.button,tt.type=e.pointerType,tt.x=e.clientX,tt.y=e.clientY,tt.lastX=e.clientX,tt.lastY=e.clientY,tt.clientX=e.clientX,tt.clientY=e.clientY,tt.moved=!1;try{mi.setPointerCapture(e.pointerId)}catch{}L.mode==="build"&&!L.paused&&!L.arcade.active&&e.pointerType==="mouse"&&e.button===0&&gr()}}),mi.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"?(tt.hasMouse=!0,Fs=!0,tt.clientX=e.clientX,tt.clientY=e.clientY,L.started&&L.mode==="build"&&!L.paused&&!L.arcade.active&&gr()):e.buttons&&fr(),!tt.down||e.pointerId!==tt.id)return;const t=e.clientX-tt.lastX,i=e.clientY-tt.lastY;tt.lastX=e.clientX,tt.lastY=e.clientY,!tt.moved&&Math.hypot(e.clientX-tt.x,e.clientY-tt.y)>7&&(tt.moved=!0);const s=L.mode==="build";let r=!0;s&&(tt.type==="mouse"?r=tt.button!==0||tt.moved:r=tt.moved),r&&L.started&&!L.paused&&!L.arcade.active&&(ft.yaw-=t*.0055,ft.pitch=Sn(ft.pitch+i*.004,ax,cx))});const n=e=>{if(!tt.down||e.pointerId!==tt.id)return;const t=!tt.moved,i=tt.button,s=tt.type;if(tt.down=!1,tt.id=null,L.started&&!L.paused&&!L.arcade.active&&L.mode==="build"&&t){if(s==="mouse"&&i!==0)return;tt.clientX=e.clientX,tt.clientY=e.clientY,gr(),Wo()}};mi.addEventListener("pointerup",n),mi.addEventListener("pointercancel",()=>{tt.down=!1,tt.id=null}),mi.addEventListener("pointerleave",()=>{tt.down||(Fs=!1)}),mi.addEventListener("wheel",e=>{e.preventDefault(),L.started&&!L.paused&&!L.arcade.active&&(ft.dist=Sn(ft.dist+e.deltaY*.012,lx,fx))},{passive:!1}),ee.joyBase.addEventListener("pointerdown",e=>{if(!(!L.started||L.paused||L.arcade.active)){e.preventDefault(),fr(),zt.joyId=e.pointerId;try{ee.joyBase.setPointerCapture(e.pointerId)}catch{}jf(e)}}),ee.joyBase.addEventListener("pointermove",e=>{zt.joyId===e.pointerId&&jf(e)}),ee.joyBase.addEventListener("pointerup",$f),ee.joyBase.addEventListener("pointercancel",$f),document.querySelectorAll(".tbtn").forEach(e=>{e.addEventListener("pointerdown",t=>{if(t.preventDefault(),!L.started)return;fr();const i=e.dataset.act;if(et.active){(i==="interact"||i==="attack"||i==="jump")&&Co();return}if(L.arcade.active){(i==="interact"||i==="attack"||i==="jump")&&(L.arcade.phase==="aim"||L.arcade.phase==="done")&&Po();return}L.paused||(i==="attack"?Hf():i==="jump"?Vf():i==="dash"?Wf():i==="build"?Ls():i==="swap"?Gf():i==="interact"&&Ya())}),e.addEventListener("contextmenu",t=>t.preventDefault())}),window.addEventListener("resize",()=>{nn.aspect=window.innerWidth/window.innerHeight,nn.updateProjectionMatrix(),On.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),On.setSize(window.innerWidth,window.innerHeight)})}function Rx(n){if(!L.started){Ex(n),bt.update(n,Pt,{camera:nn,playerPos:N.pos});return}L.paused||(L.arcade.active&&vx(n),et.active&&w_(n),j_(n),ox(n),rx(n),ux(n),tx(n),Z_(n),px(n),Ku(n),dx(n),Zu(n),xx(n),ml(),sh(),S_(n),A_(n),th(n),L.mode==="build"&&tn&&(Fs&&tt.hasMouse?gr():Rn()),Mx(n),bt.update(n,Pt,{camera:nn,playerPos:N.pos}))}let Jf=!1;function hh(){requestAnimationFrame(hh);const n=Math.min(M_.getDelta(),.05);!L.started||!L.paused?Pt+=n:Pt+=0,Rx(n),On.render(Gt,nn)}function Px(){L.paused=!1,L.mode="play",C_(),B_(),X_(),O_(),Cx(),is(),Hi(),ta(),Ys(),Yu(),wi(!1),Ys(),window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&fr(),Pr=0,lh(),fh(!0),Jf||(Jf=!0,hh())}Px();window.__game={state:L,player:N,cam:ft,world:bt,scene:Gt,camera:nn,enemies:fs,placed:qn,pickups:ns,rigs:Bi,startGame:Vc,selectMenuHero:lr,toggleBuild:Ls,placeItem:Wo,teleportPlayerTo:ia};
